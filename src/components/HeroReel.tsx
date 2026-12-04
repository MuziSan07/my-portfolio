"use client";

import { useEffect, useRef } from "react";

/** Muted, looping product reel. Autoplays only when visible; pauses off-screen to save battery. */
export function HeroReel() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="relative overflow-hidden rounded-xl border border-border bg-surface">
      <video ref={ref} src="/reel/hero.mp4" poster="/reel/hero-poster.jpg" muted loop playsInline preload="metadata" className="aspect-[8/5] w-full object-cover" aria-label="Short reel of products I built: an AI video pipeline, an AI interview platform and an AI tutoring LMS" />
      <figcaption className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs text-fg-muted">
        <span>Real footage from three shipped products.</span>
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Muted, loops</span>
      </figcaption>
    </figure>
  );
}
