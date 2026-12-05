import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Noto_Serif_Telugu, Playfair_Display, Ramaraja } from "next/font/google";
import { SLUG } from "./lib/wedding";
import "./ramyawedssai.css";

/* ───────────── Couple-specific values (Stage 2: these move to the couple's data file) ───────────── */
const TITLE = "Ramya & Sai Kumar · Wedding Invitation · 13 December 2026";
const DESCRIPTION =
  "Srirasthu · Shubhamasthu · Avighnamasthu. You are invited to the wedding of Chi. La. Sow. Ramya & Chi. Sai Kumar — Sumuhurtham on Sunday, 13 December 2026 at 10:30 a.m., Indrasena Reddy Gardens, Jinnaram.";
const OG_TITLE = "Ramya & Sai Kumar · శుభ పత్రిక";
const OG_DESCRIPTION = "Sumuhurtham · Sunday, 13 December 2026 · 10:30 a.m. · Indrasena Reddy Gardens, Jinnaram";
const APP_NAME = "Ramya & Sai Kumar";
const THEME_COLOR = "#0f3a2e";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const notoTelugu = Noto_Serif_Telugu({
  variable: "--font-noto-telugu",
  subsets: ["telugu"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const ramaraja = Ramaraja({
  variable: "--font-ramaraja",
  subsets: ["telugu"],
  weight: "400",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// metadataBase (https://joinourmarriage.com) comes from the root layout, so these resolve
// to https://joinourmarriage.com/ramyawedssai and its opengraph-image.jpg.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  applicationName: APP_NAME,
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: `/${SLUG}`,
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR,
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/**
 * The root layout owns <html> and <body>, so the font variables sit on a wrapper with
 * `display: contents` (see .ramyawedssai-root): it carries the fonts and generates no box.
 */
export default function RamyaWedsSaiLayout({ children }: LayoutProps<"/ramyawedssai">) {
  return (
    <div
      className={`ramyawedssai-root ${playfair.variable} ${cormorant.variable} ${notoTelugu.variable} ${ramaraja.variable} ${inter.variable}`}
    >
      {children}
    </div>
  );
}
