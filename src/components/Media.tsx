"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type MediaItem = { type: "image" | "video"; src: string; poster?: string; alt: string; caption?: string };

/** Image, or click-to-play video that downloads nothing until pressed. */
export function Media({ item, priority = false, className = "" }: { item: MediaItem; priority?: boolean; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  if (item.type === "image") {
    return (
      <figure className={className}>
        <Image src={item.src} alt={item.alt} width={1600} height={900} priority={priority} className="w-full rounded-lg border border-border" />
        {item.caption && <figcaption className="mt-2 text-sm text-fg-muted">{item.caption}</figcaption>}
      </figure>
    );
  }

  return (
    <figure className={className}>
      <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-surface">
        <video ref={ref} src={item.src} poster={item.poster} preload="none" controls={playing} playsInline onEnded={() => setPlaying(false)} className="h-full w-full object-cover" />
        {!playing && (
          <button
            type="button"
            onClick={() => {
              setPlaying(true);
              ref.current?.play().catch(() => setPlaying(false));
            }}
            aria-label={`Play: ${item.alt}`}
            className="group absolute inset-0 flex items-end justify-start p-4"
          >
            <span className="flex items-center gap-2 rounded-md bg-fg px-3 py-2 text-sm font-semibold text-bg transition group-hover:bg-accent">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
              Play
            </span>
          </button>
        )}
      </div>
      {item.caption && <figcaption className="mt-2 text-sm text-fg-muted">{item.caption}</figcaption>}
    </figure>
  );
}
