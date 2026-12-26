import { ImageResponse } from "next/og";

export const alt = "ShiftBy — Enterprise Knowledge & AI Architecture Advisory";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#f7f7ff",
          color: "#10111a",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "72px 80px",
          width: "100%"
        }}
      >
        <div style={{ color: "#554fc0", display: "flex", fontSize: 30, fontWeight: 700 }}>ShiftBy</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 1000 }}>
          <div style={{ color: "#554fc0", fontSize: 22, fontWeight: 700, letterSpacing: "0.16em" }}>ENTERPRISE KNOWLEDGE &amp; AI ARCHITECTURE ADVISORY</div>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.05 }}>Execution changes. Understanding preserves confidence.</div>
          <div style={{ color: "#5b6070", fontSize: 28 }}>We help enterprises preserve understanding and build further value from knowledge and AI, with Governance by Design.</div>
        </div>
        <div style={{ borderTop: "2px solid #d8d9e5", color: "#10111a", display: "flex", fontSize: 22, paddingTop: 22 }}>shiftby.sg</div>
      </div>
    ),
    size
  );
}
