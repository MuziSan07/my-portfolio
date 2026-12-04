import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#000000", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "baseline", color: "#19c37d", fontSize: 88, fontWeight: 800, letterSpacing: -6 }}>
          A<span style={{ color: "#f5f5f4" }}>B</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
