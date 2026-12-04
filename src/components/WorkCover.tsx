"use client";

import Image from "next/image";
import { useRef } from "react";
import type { MediaItem } from "@/content/projects";

/** Card cover: a still that plays a short muted preview on hover when the item is a video. */
export function WorkCover({ item, large = false }: { item: MediaItem; large?: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  const sizes = large ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 30vw, 100vw";
  if (item.type === "image") {
    return <Image src={item.src} alt={item.alt} width={1600} height={900} sizes={sizes} className="aspect-video w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]" />;
  }
  return (
    <div
      className="relative aspect-video"
      onMouseEnter={() => {
        const el = v.current;
        if (!el) return;
        el.currentTime = 0;
        el.play().catch(() => {});
      }}
      onMouseLeave={() => v.current?.pause()}
    >
      <video ref={v} src={item.src} poster={item.poster} muted loop playsInline preload="none" className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]" aria-hidden />
      <span className="absolute bottom-3 left-3 hidden rounded-md bg-black/70 px-2 py-1 text-[11px] font-medium text-fg [@media(hover:hover)]:block">Hover to preview</span>
    </div>
  );
}
