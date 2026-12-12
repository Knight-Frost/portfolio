import { ImageResponse } from "next/og";

// The gold ES monogram on navy, as a favicon. Vector only, no font fetch.

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0d1727", borderRadius: 7 }}>
        <svg width="24" height="20" viewBox="0 0 40 32" fill="none" stroke="#d99d54" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 5H5v22h11M5 16h9" />
          <path d="M35 8.5C33.5 5.8 30.6 5 28.2 5c-3.4 0-6 1.9-6 5.2 0 6.8 13 4.4 13 11.3 0 3.5-2.9 5.5-6.6 5.5-2.9 0-5.4-1.1-6.8-3.4" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
