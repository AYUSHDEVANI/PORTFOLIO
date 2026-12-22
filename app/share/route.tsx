import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "linear-gradient(115deg,#05080e 30%,#0a3540)",
        color: "#f5fbff",
        padding: 80,
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <svg
        width="600"
        height="630"
        viewBox="0 0 600 630"
        style={{ position: "absolute", top: 0, right: -95 }}
      >
        {Array.from({ length: 25 }, (_, i) => (
          <ellipse
            key={i}
            cx={450 + i * 4}
            cy={322}
            rx={122 + i * 9}
            ry={275 + i * 7}
            transform={"rotate(" + (i * 3 - 50) + " 450 322)"}
            stroke="#67ebff"
            strokeOpacity={0.72 - i * 0.022}
            strokeWidth="2"
            fill="none"
          />
        ))}
      </svg>
      <div style={{ fontSize: 26, letterSpacing: 6, color: "#70eeff" }}>
        AI / ML ENGINEER
      </div>
      <div style={{ display: "flex", fontSize: 130, letterSpacing: -8 }}>
        Ayush Devani<span style={{ color: "#70eeff" }}>.</span>
      </div>
      <div style={{ fontSize: 30, color: "#b3c7d3" }}>
        AI agents · Multimodal search · Retrieval
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
