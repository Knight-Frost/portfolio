import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

/**
 * 1200x630 social card: the hero, as a link preview. The building photo is
 * read from disk at build time and inlined, so there is no network fetch.
 */

export const alt = `${site.name}, software engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/media/hero-building.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0d1727", color: "#efe7dc", fontFamily: "Georgia, serif" }}>
        <img src={src} alt="" width={760} height={630} style={{ position: "absolute", right: 0, top: 0, width: 760, height: 630, objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(90deg, #0d1727 38%, rgba(13,23,39,0.55) 62%, rgba(13,23,39,0) 100%)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", width: 760 }}>
          <div style={{ display: "flex", fontFamily: "Helvetica, Arial, sans-serif", fontSize: 20, letterSpacing: 6, color: "#d99d54" }}>SOFTWARE ENGINEER</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 70, lineHeight: 1.05, marginTop: 24 }}>
            <span>I build scalable software</span>
            <span style={{ display: "flex" }}>
              that solves&nbsp;<span style={{ color: "#d99d54", fontStyle: "italic" }}>real problems.</span>
            </span>
          </div>
          <div style={{ display: "flex", marginTop: 34, fontFamily: "Helvetica, Arial, sans-serif", fontSize: 28, color: "rgba(239,231,220,0.8)" }}>{site.name}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
