import { ImageResponse } from "next/og";
import { OG_ICON } from "./og-icon";

export const runtime = "edge";
export const alt = "Ayokunle Shittu — Software Engineer | Ayostack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PROFILE_URL = new URL("/profile.jpg", "https://www.ayostack.dev").href;

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #071026 0%, #0b1733 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 48 }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 28 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={OG_ICON}
              alt="Ayostack"
              width={72}
              height={72}
              style={{ borderRadius: 20, marginRight: 20 }}
            />
            <div style={{ fontSize: 26, color: "#60a5fa", letterSpacing: 4, textTransform: "uppercase" }}>
              Ayostack
            </div>
          </div>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.1, marginBottom: 18 }}>
            Ayokunle Shittu
          </div>
          <div style={{ fontSize: 30, color: "#93c5fd", marginBottom: 20 }}>
            Software Engineer
          </div>
          <div style={{ fontSize: 24, color: "#cbd5e1", maxWidth: 760, lineHeight: 1.35 }}>
            Backend engineering, distributed systems, and intelligent software products.
          </div>
        </div>

        <div style={{ display: "flex", width: 340, height: 340, borderRadius: 170, overflow: "hidden", border: "6px solid #1d4ed8" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PROFILE_URL} alt="Ayokunle Shittu" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
    ),
    size
  );
}