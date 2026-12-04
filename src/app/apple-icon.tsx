import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

async function serif() {
  const css = await fetch("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@800&display=swap", {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  const url = css.match(/src: url\(([^)]+)\) format\('(?:truetype|opentype|woff)'\)/)?.[1] ?? css.match(/url\(([^)]+\.(?:ttf|otf|woff))\)/)?.[1];
  if (!url) return null;
  return fetch(url).then((r) => r.arrayBuffer());
}

// iOS squares the icon itself, so this one is a white square with the same monogram.
export default async function AppleIcon() {
  const font = await serif();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
        <div style={{ display: "flex", alignItems: "baseline", fontFamily: font ? "Playfair" : "serif", fontSize: 100, fontWeight: 800, letterSpacing: -6, color: "#0a0a0a", marginTop: -8 }}>
          A<span style={{ color: "#19c37d" }}>B</span>
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Playfair", data: font, weight: 800, style: "normal" }] : [] },
  );
}
