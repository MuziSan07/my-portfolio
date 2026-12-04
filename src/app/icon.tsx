import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

// Loaded once at build time: a bold serif for the monogram.
async function serif() {
  const css = await fetch("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@800&display=swap", {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  const url = css.match(/src: url\(([^)]+)\) format\('(?:truetype|opentype|woff)'\)/)?.[1] ?? css.match(/url\(([^)]+\.(?:ttf|otf|woff))\)/)?.[1];
  if (!url) return null;
  return fetch(url).then((r) => r.arrayBuffer());
}

export default async function Icon() {
  const font = await serif();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
        <div style={{ width: 512, height: 512, borderRadius: 9999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "baseline", fontFamily: font ? "Playfair" : "serif", fontSize: 280, fontWeight: 800, letterSpacing: -16, color: "#0a0a0a", marginTop: -20 }}>
            A<span style={{ color: "#19c37d" }}>B</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Playfair", data: font, weight: 800, style: "normal" }] : [] },
  );
}
