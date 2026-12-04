"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { animate, createTimeline } from "animejs";
import { Cat, Dog } from "./Critters";

type Edge = "left" | "right" | "bottom";
type Visit = { id: number; edge: Edge; pos: number; who: "cat" | "dog" };

const mq = () => window.matchMedia("(prefers-reduced-motion: reduce)");
const subscribe = (cb: () => void) => {
  const m = mq();
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const getReduced = () => mq().matches;
const getServerReduced = () => true; // render nothing on the server and until hydrated

const EDGE_TRANSFORM: Record<Edge, string> = {
  bottom: "rotate(0deg)",
  left: "rotate(90deg)",
  right: "rotate(-90deg)",
};

/**
 * Experiment: a cat or dog peeks in from a random screen edge every few seconds,
 * blinks, looks around, and slides back out. Click it and it ducks away.
 * Pure anime.js on SVG. Respects prefers-reduced-motion (renders nothing).
 */
export function Peekers({ minGap = 5000, maxGap = 10000 }: { minGap?: number; maxGap?: number }) {
  const [visit, setVisit] = useState<Visit | null>(null);
  const enabled = !useSyncExternalStore(subscribe, getReduced, getServerReduced);
  const elRef = useRef<HTMLDivElement>(null);
  const leaving = useRef(false);

  // Schedule the next visit whenever the stage is empty.
  useEffect(() => {
    if (!enabled || visit) return;
    const t = window.setTimeout(() => {
      const edges: Edge[] = ["left", "right", "bottom"];
      setVisit({
        id: Date.now(),
        edge: edges[Math.floor(Math.random() * edges.length)],
        pos: 15 + Math.random() * 70, // percent along the edge
        who: Math.random() < 0.5 ? "cat" : "dog",
      });
    }, minGap + Math.random() * (maxGap - minGap));
    return () => window.clearTimeout(t);
  }, [enabled, visit, minGap, maxGap]);

  // Run the peek timeline for the current visit.
  useEffect(() => {
    const el = elRef.current;
    if (!el || !visit) return;
    leaving.current = false;
    const axis = visit.edge === "bottom" ? "translateY" : "translateX";
    const dir = visit.edge === "right" ? 1 : visit.edge === "left" ? -1 : 1;
    const hidden = 130 * dir;
    const peek = 36 * dir;
    const eyes = el.querySelectorAll<SVGGElement>(".eye");

    const tl = createTimeline({ defaults: { ease: "outBack" } });
    tl.add(el, { [axis]: [hidden, peek], duration: 700 })
      .add(el, { [axis]: peek - 10 * dir, duration: 500, ease: "inOutSine" }, "+=200")
      .add(eyes, { scaleY: [1, 0.1, 1], duration: 220, ease: "inOutQuad" }, "+=300")
      .add(el, { rotate: visit.edge === "bottom" ? [0, -6, 6, 0] : [0, 4, -4, 0], duration: 900, ease: "inOutSine" }, "+=200")
      .add(eyes, { scaleY: [1, 0.1, 1], duration: 220, ease: "inOutQuad" }, "+=500")
      .add(el, { [axis]: hidden, duration: 450, ease: "inBack" }, "+=900")
      .call(() => setVisit(null));
    return () => {
      tl.pause();
    };
  }, [visit]);

  function duck() {
    const el = elRef.current;
    if (!el || !visit || leaving.current) return;
    leaving.current = true;
    const axis = visit.edge === "bottom" ? "translateY" : "translateX";
    const dir = visit.edge === "right" ? 1 : visit.edge === "left" ? -1 : 1;
    animate(el, { [axis]: 130 * dir, scale: [1, 0.85], duration: 260, ease: "inBack", onComplete: () => setVisit(null) });
  }

  if (!enabled || !visit) return null;

  const style: React.CSSProperties =
    visit.edge === "bottom"
      ? { left: `${visit.pos}%`, bottom: 0, transformOrigin: "50% 100%" }
      : visit.edge === "left"
        ? { left: 0, top: `${visit.pos}%`, transformOrigin: "0% 50%" }
        : { right: 0, top: `${visit.pos}%`, transformOrigin: "100% 50%" };

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden>
      <div style={{ position: "absolute", ...style }}>
        <div style={{ transform: EDGE_TRANSFORM[visit.edge] }}>
          <div
            ref={elRef}
            key={visit.id}
            onClick={duck}
            className="pointer-events-auto cursor-pointer drop-shadow-[0_6px_12px_rgba(0,0,0,0.6)]"
            style={{ transform: visit.edge === "bottom" ? "translateY(130px)" : `translateX(${visit.edge === "right" ? 130 : -130}px)` }}
          >
            {visit.who === "cat" ? <Cat /> : <Dog />}
          </div>
        </div>
      </div>
    </div>
  );
}
