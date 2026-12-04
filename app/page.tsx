import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, Tiro_Telugu } from "next/font/google";
import { PHONE } from "@/lib/site";
import styles from "./page.module.css";

const TITLE = "Join Our Marriage · Wedding Invitation Websites";
const DESCRIPTION =
  "We turn your printed wedding card into a beautiful, mobile-first invitation website to share with your guests on WhatsApp.";
const SAMPLE_INVITE = "/sairamyam";
const WHATSAPP_ORDER = `https://wa.me/91${PHONE}?text=Hi%2C%20I%20want%20a%20wedding%20invitation%20website`;

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const tiroTelugu = Tiro_Telugu({
  variable: "--font-tiro-telugu",
  subsets: ["telugu"],
  weight: "400",
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Join Our Marriage",
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Join Our Marriage",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: "#f6efe4",
  width: "device-width",
  initialScale: 1,
};

export default function Landing() {
  return (
    <div className={`${styles.page} ${fraunces.variable} ${tiroTelugu.variable} ${manrope.variable}`}>
      <div aria-hidden className={styles.garland} />

      <main className={styles.main}>
        <p className={styles.brand}>
          <RingsMark />
          Join Our Marriage
        </p>

        <h1 className={styles.headline}>
          Your wedding card, as a <em>beautiful</em> website.
        </h1>
        <p lang="te" className={styles.telugu}>
          మీ శుభలేఖ — ఒక అందమైన వెబ్‌సైట్‌గా
        </p>

        <div className={styles.actions}>
          {/* A plain link on purpose: the invitation loads fresh with only its own styles. */}
          <a href={SAMPLE_INVITE} className={styles.primary}>
            See a live invitation
          </a>
          <a href={WHATSAPP_ORDER} className={styles.secondary} target="_blank" rel="noopener noreferrer">
            <WhatsAppGlyph />
            Order on WhatsApp
          </a>
        </div>
      </main>

      <footer className={styles.footer}>© joinourmarriage.com</footer>
    </div>
  );
}

function RingsMark() {
  return (
    <svg viewBox="0 0 40 24" className={styles.rings} aria-hidden>
      <circle cx="14" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="26" cy="12" r="9" fill="none" stroke="#d9822b" strokeWidth="1.6" />
    </svg>
  );
}

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" className={styles.glyph} aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3Z" />
    </svg>
  );
}
