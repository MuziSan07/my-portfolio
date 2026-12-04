"use client";

import { useRef, useState } from "react";

export function VideoTestimonial({
  src,
  poster,
  name,
  role,
  caption,
}: {
  src: string;
  poster: string;
  name: string;
  role: string;
  caption: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function play() {
    const v = ref.current;
    if (!v) return;
    setPlaying(true);
    v.play().catch(() => setPlaying(false));
  }

  return (
    <figure className="card overflow-hidden">
      <div className="relative aspect-video bg-black">
        {/* Nothing downloads until the visitor presses play. */}
        <video
          ref={ref}
          src={src}
          poster={poster}
          preload="none"
          controls={playing}
          playsInline
          onEnded={() => setPlaying(false)}
          className="h-full w-full object-cover"
        />
        {!playing && (
          <button
            type="button"
            onClick={play}
            aria-label={`Play video review from ${name}`}
            className="group absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/70 via-black/10 to-transparent"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-fg text-bg transition group-hover:bg-accent">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className="p-5">
        <p className="text-fg">{caption}</p>
        <p className="mt-2 text-sm text-fg-muted">
          <span className="font-medium text-fg">{name}</span> · {role}
        </p>
      </figcaption>
    </figure>
  );
}
