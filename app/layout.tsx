import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Noto_Serif_Telugu, Playfair_Display, Ramaraja } from "next/font/google";
import "./globals.css";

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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

const title = "Sai Kumar & Ramya · Wedding Invitation · 13 December 2026";
const description =
  "Srirasthu · Shubhamasthu · Avighnamasthu. You are invited to the wedding of Chi. Sai Kumar & Chi. La. Sow. Ramya — Sumuhurtham on Sunday, 13 December 2026 at 10:30 a.m., Indrasena Reddy Gardens, Jinnaram.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Sai Kumar & Ramya",
  openGraph: {
    title: "Sai Kumar & Ramya · శుభ పత్రిక",
    description: "Sumuhurtham · Sunday, 13 December 2026 · 10:30 a.m. · Indrasena Reddy Gardens, Jinnaram",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#3b101b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${notoTelugu.variable} ${ramaraja.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
