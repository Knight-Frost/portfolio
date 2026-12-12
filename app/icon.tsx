import { ImageResponse } from "next/og";

// A marigold "e" on desk green. Vector only, no font fetch at build time.

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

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
          background: "#1d3a2e",
          borderRadius: 6,
          color: "#f2a93a",
          fontSize: 24,
          fontWeight: 800,
          fontFamily: "Georgia, serif",
          paddingBottom: 3,
        }}
      >
        e
      </div>
    ),
    { ...size },
  );
}
