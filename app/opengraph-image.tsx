import { ImageResponse } from "next/og";

export const alt = "Join Our Marriage — your wedding card, as a beautiful website";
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
          background: "#f6efe4",
          color: "#1f3b34",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, letterSpacing: 8, textTransform: "uppercase" }}>
          <svg width="64" height="40" viewBox="0 0 40 24">
            <circle cx="14" cy="12" r="9" fill="none" stroke="#1f3b34" strokeWidth="1.6" />
            <circle cx="26" cy="12" r="9" fill="none" stroke="#d9822b" strokeWidth="1.6" />
          </svg>
          Join Our Marriage
        </div>
        <div style={{ display: "flex", marginTop: 48, fontSize: 68, lineHeight: 1.15, textAlign: "center", maxWidth: 960 }}>
          Your wedding card, as a beautiful website.
        </div>
        <div style={{ display: "flex", marginTop: 44, fontSize: 30, color: "#d9822b" }}>joinourmarriage.com</div>
      </div>
    ),
    size,
  );
}
