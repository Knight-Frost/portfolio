import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * 1200x630 social card: the headline on the green desk with a sheet of paper
 * peeking in from the right, so the link preview looks like the site it opens.
 * System fonts only, so the build makes no network font request.
 */

export const alt = `${site.name}, software engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#1d3a2e",
          color: "#f1eadb",
          fontFamily: '-apple-system, "Helvetica Neue", Arial, sans-serif',
          padding: "72px 80px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -60,
            top: 120,
            width: 380,
            height: 460,
            background: "#f8f3e8",
            transform: "rotate(6deg)",
            boxShadow: "0 30px 60px rgba(0,0,0,0.45)",
            display: "flex",
            flexDirection: "column",
            padding: "48px 40px",
            gap: 18,
          }}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} style={{ display: "flex", height: 2, background: "rgba(35,36,31,0.18)", width: n === 5 ? 160 : 300 }} />
          ))}
          <div style={{ display: "flex", marginTop: 20, height: 2, width: 300, background: "#23241f" }} />
          <div style={{ display: "flex", marginTop: -14, height: 2, width: 300, background: "#23241f" }} />
        </div>
        <div
          style={{
            position: "absolute",
            right: 140,
            top: 100,
            width: 130,
            height: 34,
            background: "rgba(242,169,58,0.7)",
            transform: "rotate(-4deg)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 760 }}>
          <div style={{ fontSize: 30, fontWeight: 800 }}>{site.name}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 68, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.04 }}>
              I build the parts of software that have to be right the first time.
            </div>
            <div style={{ display: "flex", marginTop: 14, height: 6, width: 300, background: "#f2a93a", borderRadius: 4 }} />
          </div>
          <div style={{ fontSize: 26, color: "rgba(241,234,219,0.75)" }}>Backend engineer, Atlanta</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
