import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

// "AB" monogram: green on black, matching the site accent.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000000",
          borderRadius: 112,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", color: "#19c37d", fontSize: 250, fontWeight: 800, letterSpacing: -18 }}>
          A<span style={{ color: "#f5f5f4" }}>B</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
