import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Software Engineer — Ayostack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #071026 0%, #0b1733 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#60a5fa", marginBottom: 16, letterSpacing: 4, textTransform: "uppercase" }}>
          Ayostack
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, marginBottom: 24 }}>
          Software Engineer
        </div>
        <div style={{ fontSize: 28, color: "#cbd5e1", maxWidth: 900, lineHeight: 1.4 }}>
          Backend engineering, distributed systems, and intelligent software products.
        </div>
      </div>
    ),
    size
  );
}
