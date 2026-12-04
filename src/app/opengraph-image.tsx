import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#000000", color: "#f5f5f4", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#19c37d", letterSpacing: 3 }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#19c37d" }} />
          TOP RATED ON UPWORK · 100% JOB SUCCESS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>AI apps, agents, and the backend behind them.</div>
          <div style={{ fontSize: 30, color: "#a3a3a0" }}>FastAPI · Next.js · Claude · Ollama · Docker</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, borderTop: "1px solid #232326", paddingTop: 24 }}>
          <span style={{ fontWeight: 700 }}>{site.name}</span>
          <span style={{ color: "#a3a3a0" }}>{site.role} · {site.location}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
