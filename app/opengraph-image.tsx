import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * 1200x630 social card.
 *
 * The four project accents are laid out as four lit chambers on the near-black
 * ground, which is the same idea as the opening image without needing to ship
 * a 1.7MB PNG through the OG renderer. Uses the system font stack: no network
 * font fetch at build time.
 */

export const alt = `${site.name} · Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SYSTEM_FONT = '-apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif';

const CHAMBERS = [
  { name: "Camp Burnt Gin", accent: "#6fcb9f" },
  { name: "Wyncrest", accent: "#f2a93b" },
  { name: "Pathfinder-X", accent: "#4fc8f0" },
  { name: "FutureYou", accent: "#f5c452" },
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08090b",
          backgroundImage:
            "radial-gradient(900px 620px at 22% -10%, rgba(255,214,140,0.16), rgba(8,9,11,0) 62%), " +
            "radial-gradient(800px 560px at 88% 110%, rgba(79,200,240,0.12), rgba(8,9,11,0) 62%)",
          fontFamily: SYSTEM_FONT,
          padding: "70px 76px",
          color: "#f2efe9",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: "0.06em" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#f5c452" }} />
          <span style={{ color: "rgba(242,239,233,0.72)" }}>ELTON SAKYI</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 74, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.02 }}>
            I&rsquo;m at my best where the blueprint ends.
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 27,
              lineHeight: 1.45,
              color: "rgba(242,239,233,0.78)",
              maxWidth: 900,
            }}
          >
            Four systems built around the rules that had to hold.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {CHAMBERS.map((c) => (
            <div
              key={c.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 11,
                padding: "12px 20px",
                borderRadius: 999,
                border: `1px solid ${c.accent}59`,
                fontSize: 21,
                color: "rgba(242,239,233,0.86)",
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: 999, background: c.accent }} />
              {c.name}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
