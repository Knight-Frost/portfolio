import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Elton Sakyi · Software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#fafaf7",
          padding: 96,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#18181b",
          fontFamily: "serif",
        }}
      >
        {/* top meta */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#71717a",
            fontSize: 18,
            letterSpacing: 4,
            textTransform: "uppercase",
            fontFamily: "monospace",
          }}
        >
          <div style={{ width: 36, height: 2, background: "#b8763d" }} />
          i. Letter
        </div>

        {/* name + role */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 144,
              fontWeight: 500,
              lineHeight: 1,
              letterSpacing: -4,
              display: "flex",
            }}
          >
            Elton Sakyi<span style={{ color: "#b8763d" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#52525b",
              maxWidth: 1000,
              lineHeight: 1.4,
              display: "flex",
              fontStyle: "italic",
            }}
          >
            Software engineer. Backend, schemas, permissions, ledgers, and the
            machinery that runs when nobody is watching.
          </div>
        </div>

        {/* bottom */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            color: "#71717a",
            fontSize: 18,
            letterSpacing: 3,
            textTransform: "uppercase",
            fontFamily: "monospace",
          }}
        >
          <div style={{ display: "flex" }}>Winthrop University · B.S. CS</div>
          <div style={{ display: "flex", color: "#b8763d" }}>
            elton-sakyi-portfolio.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
