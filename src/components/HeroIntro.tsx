"use client";

import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

export function HeroIntro({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>("[data-hero]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((t) => (t.style.opacity = "1"));
      return;
    }
    animate(targets, {
      opacity: [0, 1],
      translateY: [14, 0],
      duration: 700,
      delay: stagger(70, { start: 40 }),
      ease: "outCubic",
    });
  }, []);
  return (
    <div ref={ref} className="[&_[data-hero]]:opacity-0">
      {children}
    </div>
  );
}
