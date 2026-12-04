/* Simple, friendly SVG characters. Each is drawn facing "up" as if peeking over a bottom edge;
   the Peeker component rotates them for the side edges. */

export function Cat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" width="120" height="110" className={className} aria-hidden>
      {/* paws on the edge */}
      <g fill="#f3e9d9" stroke="#2b2b2b" strokeWidth="3">
        <ellipse cx="34" cy="100" rx="14" ry="9" />
        <ellipse cx="86" cy="100" rx="14" ry="9" />
      </g>
      {/* ears */}
      <g fill="#f3e9d9" stroke="#2b2b2b" strokeWidth="3" strokeLinejoin="round">
        <path d="M22 44 L18 8 L48 30 Z" />
        <path d="M98 44 L102 8 L72 30 Z" />
      </g>
      <g fill="#f4a8b3" opacity="0.9">
        <path d="M26 38 L25 18 L42 32 Z" />
        <path d="M94 38 L95 18 L78 32 Z" />
      </g>
      {/* head */}
      <ellipse cx="60" cy="60" rx="42" ry="36" fill="#f3e9d9" stroke="#2b2b2b" strokeWidth="3" />
      {/* stripes */}
      <g stroke="#d9b88c" strokeWidth="4" strokeLinecap="round">
        <path d="M52 27 l4 10" />
        <path d="M60 25 l0 11" />
        <path d="M68 27 l-4 10" />
      </g>
      {/* eyes */}
      <g className="eye">
        <ellipse cx="44" cy="58" rx="6" ry="7" fill="#2b2b2b" />
        <ellipse cx="76" cy="58" rx="6" ry="7" fill="#2b2b2b" />
        <circle cx="46" cy="55" r="2" fill="#fff" />
        <circle cx="78" cy="55" r="2" fill="#fff" />
      </g>
      {/* nose + mouth */}
      <path d="M56 70 L64 70 L60 75 Z" fill="#e88a9a" />
      <path d="M60 75 q-5 6 -10 2 M60 75 q5 6 10 2" fill="none" stroke="#2b2b2b" strokeWidth="2.5" strokeLinecap="round" />
      {/* whiskers */}
      <g stroke="#2b2b2b" strokeWidth="2" strokeLinecap="round">
        <path d="M20 66 l18 2 M20 74 l18 -2 M100 66 l-18 2 M100 74 l-18 -2" />
      </g>
    </svg>
  );
}

export function Dog({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" width="120" height="110" className={className} aria-hidden>
      <g fill="#c98a4b" stroke="#2b2b2b" strokeWidth="3">
        <ellipse cx="34" cy="100" rx="14" ry="9" />
        <ellipse cx="86" cy="100" rx="14" ry="9" />
      </g>
      {/* floppy ears */}
      <g fill="#8a5a2b" stroke="#2b2b2b" strokeWidth="3" strokeLinejoin="round">
        <path d="M24 40 q-18 10 -12 48 q14 6 22 -10 Z" />
        <path d="M96 40 q18 10 12 48 q-14 6 -22 -10 Z" />
      </g>
      {/* head */}
      <ellipse cx="60" cy="62" rx="40" ry="36" fill="#c98a4b" stroke="#2b2b2b" strokeWidth="3" />
      {/* muzzle */}
      <ellipse cx="60" cy="76" rx="20" ry="14" fill="#f1d7b5" stroke="#2b2b2b" strokeWidth="3" />
      {/* eyes */}
      <g className="eye">
        <ellipse cx="45" cy="56" rx="6" ry="7" fill="#2b2b2b" />
        <ellipse cx="75" cy="56" rx="6" ry="7" fill="#2b2b2b" />
        <circle cx="47" cy="53" r="2" fill="#fff" />
        <circle cx="77" cy="53" r="2" fill="#fff" />
      </g>
      {/* nose + tongue */}
      <ellipse cx="60" cy="70" rx="7" ry="5" fill="#2b2b2b" />
      <path d="M60 76 q-6 8 -12 2 M60 76 q6 8 12 2" fill="none" stroke="#2b2b2b" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M54 80 q6 12 12 0 Z" fill="#e8738a" stroke="#2b2b2b" strokeWidth="2" />
      {/* eyebrow spots */}
      <circle cx="45" cy="44" r="3" fill="#f1d7b5" />
      <circle cx="75" cy="44" r="3" fill="#f1d7b5" />
    </svg>
  );
}
