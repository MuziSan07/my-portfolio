"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const Globe = dynamic(() => import("./Globe"), { ssr: false });

const mq = () => window.matchMedia("(prefers-reduced-motion: reduce)");
const subscribe = (cb: () => void) => {
  const m = mq();
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const getReduced = () => mq().matches;
const getServerReduced = () => false;

/** three.js is ~240 KB. It is fetched only when this box comes within a screen of the viewport. */
export function GlobeCanvas({ className }: { className?: string }) {
  const reduced = useSyncExternalStore(subscribe, getReduced, getServerReduced);
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setReady(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}>
      {ready && <Globe reduced={reduced} />}
    </div>
  );
}
