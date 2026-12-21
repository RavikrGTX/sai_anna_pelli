import { ImageResponse } from "next/og";

export const alt = "Join Our Marriage — your wedding card, opened like a door";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The landing page's link preview. Each couple's folder has its own. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 50% 45%, #641c2b, #250910 70%)",
          color: "#faf4e8",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, letterSpacing: 8, textTransform: "uppercase", color: "#f1dca0" }}>
          <svg width="64" height="40" viewBox="0 0 40 24">
            <circle cx="14" cy="12" r="9" fill="none" stroke="#f1dca0" strokeWidth="1.6" />
            <circle cx="26" cy="12" r="9" fill="none" stroke="#dba52a" strokeWidth="1.6" />
          </svg>
          Join Our Marriage
        </div>
        <div style={{ display: "flex", marginTop: 48, fontSize: 68, lineHeight: 1.15, textAlign: "center", maxWidth: 960 }}>
          Your wedding card, opened like a door.
        </div>
        <div style={{ display: "flex", marginTop: 44, fontSize: 30, color: "#c6a15b" }}>joinourmarriage.com</div>
      </div>
    ),
    size,
  );
}
