import { ImageResponse } from "next/og";

// The header's amber dot, which is the site's only standing mark: one lit
// chamber on the near-black ground. Pure vector, no network font fetch.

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
          background: "#08090b",
        }}
      >
        <div style={{ width: 15, height: 15, borderRadius: 999, background: "#f5c452" }} />
      </div>
    ),
    { ...size },
  );
}
