"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import landDots from "@/content/land-dots.json";

const R = 1;
const GILGIT = { lat: 35.92, lon: 74.31 };
// Hubs in the time zones most clients work from. Not a claim about specific clients.
const HUBS: { lat: number; lon: number }[] = [
  { lat: 40.71, lon: -74.0 }, // New York
  { lat: 37.77, lon: -122.42 }, // San Francisco
  { lat: 51.51, lon: -0.13 }, // London
  { lat: 52.52, lon: 13.4 }, // Berlin
  { lat: 25.2, lon: 55.27 }, // Dubai
  { lat: 1.35, lon: 103.82 }, // Singapore
  { lat: -33.87, lon: 151.21 }, // Sydney
  { lat: 33.59, lon: -7.62 }, // Casablanca
];

function toVec(lat: number, lon: number, r = R) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

/* Land as points. Far-side points fade out so the sphere reads as solid. */
const landVert = /* glsl */ `
  uniform float uPixelRatio;
  uniform float uSize;
  varying float vFacing;
  void main() {
    vec3 n = normalize(normalMatrix * normalize(position));
    vFacing = n.z;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = uSize * uPixelRatio * (3.2 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;
const landFrag = /* glsl */ `
  uniform vec3 uColor;
  varying float vFacing;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    if (length(c) > 0.5) discard;
    float a = smoothstep(-0.05, 0.45, vFacing);
    gl_FragColor = vec4(uColor, a * 0.95);
  }
`;

function Land() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const dpr = useThree((s) => s.viewport.dpr);
  const positions = useMemo(() => {
    const src = landDots as number[];
    const arr = new Float32Array(src.length / 2 * 3);
    for (let i = 0; i < src.length; i += 2) {
      const v = toVec(src[i], src[i + 1], R * 1.003);
      const j = (i / 2) * 3;
      arr[j] = v.x;
      arr[j + 1] = v.y;
      arr[j + 2] = v.z;
    }
    return arr;
  }, []);
  const uniforms = useMemo(() => ({ uPixelRatio: { value: 1 }, uSize: { value: 2.2 }, uColor: { value: new THREE.Color("#d9d9d6") } }), []);
  useFrame(() => {
    if (mat.current) mat.current.uniforms.uPixelRatio.value = dpr;
  });
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <shaderMaterial ref={mat} vertexShader={landVert} fragmentShader={landFrag} uniforms={uniforms} transparent depthWrite={false} />
    </points>
  );
}

/* Soft rim so the sphere separates from a black page. Neutral, low alpha. */
const rimVert = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() {
    vN = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;
const rimFrag = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() {
    float f = pow(1.0 - max(dot(vN, vV), 0.0), 4.0);
    gl_FragColor = vec4(vec3(0.55, 0.75, 0.68), f * 0.35);
  }
`;
function Rim() {
  return (
    <mesh scale={1.035}>
      <sphereGeometry args={[R, 64, 64]} />
      <shaderMaterial vertexShader={rimVert} fragmentShader={rimFrag} transparent depthWrite={false} side={THREE.BackSide} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

function Arcs({ reduced }: { reduced: boolean }) {
  const from = useMemo(() => toVec(GILGIT.lat, GILGIT.lon), []);
  const curves = useMemo(
    () =>
      HUBS.map((h) => {
        const to = toVec(h.lat, h.lon);
        const dist = from.distanceTo(to);
        const mid = from.clone().add(to).multiplyScalar(0.5).normalize().multiplyScalar(R + 0.08 + dist * 0.2);
        return new THREE.QuadraticBezierCurve3(from, mid, to);
      }),
    [from],
  );
  const lines = useMemo(
    () =>
      curves.map((c) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(c.getPoints(80)), new THREE.LineBasicMaterial({ color: "#f5f5f4", transparent: true, opacity: 0.45 }))),
    [curves],
  );
  // One "packet" travels along each arc, staggered.
  const packets = useRef<THREE.Mesh[]>([]);
  useFrame((state) => {
    if (reduced) return;
    const t = state.clock.elapsedTime;
    packets.current.forEach((m, i) => {
      if (!m) return;
      const u = ((t * 0.18 + i * 0.13) % 1 + 1) % 1;
      m.position.copy(curves[i].getPointAt(u));
      const s = Math.sin(u * Math.PI);
      m.scale.setScalar(0.6 + s * 0.8);
      (m.material as THREE.MeshBasicMaterial).opacity = 0.35 + s * 0.65;
    });
  });
  return (
    <group>
      {lines.map((l, i) => (
        <primitive key={i} object={l} />
      ))}
      {curves.map((_, i) => (
        <mesh
          key={`p${i}`}
          ref={(el) => {
            if (el) packets.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.012, 10, 10]} />
          <meshBasicMaterial color="#19c37d" transparent />
        </mesh>
      ))}
      {HUBS.map((h, i) => (
        <mesh key={`h${i}`} position={toVec(h.lat, h.lon, R * 1.006)}>
          <sphereGeometry args={[0.013, 12, 12]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}

function Home({ reduced }: { reduced: boolean }) {
  const pos = useMemo(() => toVec(GILGIT.lat, GILGIT.lon, R * 1.008), []);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ring.current || reduced) return;
    const u = (state.clock.elapsedTime * 0.7) % 1;
    ring.current.scale.setScalar(1 + u * 2.6);
    (ring.current.material as THREE.MeshBasicMaterial).opacity = (1 - u) * 0.6;
  });
  const quat = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize()), [pos]);
  return (
    <group position={pos} quaternion={quat}>
      <mesh>
        <sphereGeometry args={[0.02, 16, 16]} />
        <meshBasicMaterial color="#19c37d" />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.028, 0.034, 48]} />
        <meshBasicMaterial color="#19c37d" transparent opacity={0.6} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Scene({ reduced }: { reduced: boolean }) {
  // Start with Gilgit facing the camera.
  const initialY = useMemo(() => -THREE.MathUtils.degToRad(GILGIT.lon + 180) + Math.PI / 2, []);
  return (
    <group rotation={[0.3, initialY, 0]}>
      <mesh>
        <sphereGeometry args={[R, 96, 96]} />
        <meshStandardMaterial color="#0a0a0c" roughness={1} metalness={0} />
      </mesh>
      <Rim />
      <Land />
      <Arcs reduced={reduced} />
      <Home reduced={reduced} />
    </group>
  );
}

export default function Globe({ reduced = false }: { reduced?: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0.15, 3.35], fov: 40 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }} frameloop={reduced ? "demand" : "always"} aria-hidden style={{ cursor: "grab" }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 2, 3]} intensity={1.4} />
      <Scene reduced={reduced} />
      <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08} rotateSpeed={0.5} autoRotate={!reduced} autoRotateSpeed={0.55} minPolarAngle={Math.PI * 0.3} maxPolarAngle={Math.PI * 0.7} />
    </Canvas>
  );
}
