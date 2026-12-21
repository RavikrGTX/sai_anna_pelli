import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Cormorant_Garamond, Inter, Noto_Serif_Telugu, Playfair_Display } from "next/font/google";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/site";
import { orders, testimonials, type Order } from "@/lib/showcase";
import styles from "./page.module.css";

const TITLE = "Join Our Marriage · Wedding Invitation Websites";
const DESCRIPTION =
  "We turn your printed wedding card into a beautiful invitation website that your guests open like a door, on any phone.";

// The same type families as the invitations, so the landing page feels like their first page.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});
const notoTelugu = Noto_Serif_Telugu({
  variable: "--font-noto-telugu",
  subsets: ["telugu"],
  weight: ["400", "600"],
  display: "swap",
});
const inter = Inter({
  variable: "--font-inter",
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
  themeColor: "#250910",
  width: "device-width",
  initialScale: 1,
};

/** What a guest moves through inside every invitation, in the patrika's own order. */
const CHAPTERS = [
  { n: "౦", title: "The doors", text: "Carved doors under a mango-leaf toranam. One tap opens them and the music begins." },
  { n: "౧", title: "Invocation & shloka", text: "Vinayaka, the blessings and your shloka, lighting up word by word." },
  { n: "౨", title: "Two families", text: "Both houses and their elders, joined by a single thread." },
  { n: "౩", title: "The muhurtham", text: "A panchangam dial turns to your lagnam, then counts down to the moment." },
  { n: "౪", title: "The rites", text: "Kanyadanam to Saptapadi, explained for every guest." },
  { n: "౫", title: "Celebrations", text: "Each event with its venue, directions and a save-to-calendar button." },
  { n: "౬", title: "Your printed card", text: "Both sides of the real card, to view full size or download." },
  { n: "౭", title: "Akshintalu", text: "Guests shower blessings by the deepam, then pass the invitation on." },
];

const ORDER_STEPS = [
  { n: "౧", title: "Send us your card", text: "A photo or PDF of your printed patrika, with your photos and favourite song." },
  { n: "౨", title: "We bring it to life", text: "Every word, date and name from your card, set into its chapters." },
  { n: "౩", title: "Share one link", text: "joinourmarriage.com/your-names, ready for every guest, near and far." },
];

export default function Landing() {
  // Drafts are layout placeholders: visible while developing, never on the live site.
  const shownTestimonials = testimonials.filter((t) => !t.draft || process.env.NODE_ENV === "development");

  return (
    <div
      className={`${styles.page} ${playfair.variable} ${cormorant.variable} ${notoTelugu.variable} ${inter.variable}`}
    >
      {/* ── Threshold ─────────────────────────────────────────── */}
      <header className={styles.hero}>
        <Toranam id="toranam-top" />
        <div className={styles.heroInner}>
          <p className={styles.brand}>
            <RingsMark />
            Join Our Marriage
          </p>

          <div className={styles.arch}>
            <p lang="te" className={styles.blessing}>
              శ్రీరస్తు · శుభమస్తు · అవిఘ్నమస్తు
            </p>
            <h1 className={styles.headline}>
              Your wedding card,
              <br />
              <em>opened like a door.</em>
            </h1>
            <p lang="te" className={styles.heroTelugu}>
              మీ శుభలేఖ — ఒక అందమైన వెబ్‌సైట్‌గా
            </p>
            <p className={styles.heroLede}>
              We turn your printed patrika into an invitation your guests step into: they hear the music, walk
              through the rites and count down to your muhurtham, from anywhere in the world.
            </p>
          </div>

          <div className={styles.actions}>
            {/* Plain links on purpose: an invitation loads fresh with only its own styles. */}
            <a href="#orders" className={styles.primary}>
              See our previous orders
            </a>
            <InstagramButton variant="ghost" />
          </div>
        </div>
        <a href="#story" className={styles.scrollCue} aria-label="Read our story">
          <span />
        </a>
      </header>

      <main>
        {/* ── ౧ The card ─────────────────────────────────────────── */}
        <section id="story" className={`${styles.section} ${styles.ivory}`}>
          <div className={`${styles.split} ${styles.reveal}`}>
            <div className={styles.cardStack} aria-hidden>
              <Image
                src="/sairamyam/card/card2.jpg"
                alt=""
                width={1400}
                height={1958}
                sizes="(min-width: 56rem) 18rem, 55vw"
                className={styles.cardBack}
              />
              <Image
                src="/sairamyam/card/card1.jpg"
                alt=""
                width={1400}
                height={1898}
                sizes="(min-width: 56rem) 18rem, 55vw"
                className={styles.cardFront}
              />
            </div>
            <div className={styles.copy}>
              <ChapterMark n="౧" label="It begins with your card" />
              <h2 className={styles.title}>
                Every word on your patrika was <em>chosen</em> by your family.
              </h2>
              <p className={styles.body}>
                The shloka, the muhurtham, the names of the elders, the order of the blessings. A printed card
                carries all of it, but it reaches only the guests it can be handed to, and then it stays in an
                envelope.
              </p>
              <p className={styles.body}>
                We keep every line exactly as your family wrote it, and give it somewhere to live.
              </p>
            </div>
          </div>
        </section>

        {/* ── ౨ The chapters ─────────────────────────────────────── */}
        <section className={`${styles.section} ${styles.ivoryDeep}`}>
          <div className={`${styles.centered} ${styles.reveal}`}>
            <ChapterMark n="౨" label="We turn its pages into chapters" />
            <h2 className={styles.title}>
              Not a picture of your card. <em>A journey through it.</em>
            </h2>
            <p className={styles.body}>
              Like the numbered pages of a patrika, every invitation unfolds in chapters as your guest scrolls.
            </p>
          </div>
          <ol className={styles.chapters}>
            {CHAPTERS.map((c) => (
              <li key={c.n} className={`${styles.chapter} ${styles.reveal}`}>
                <span lang="te" className={styles.chapterNumeral} aria-hidden>
                  {c.n}
                </span>
                <h3 className={styles.chapterTitle}>{c.title}</h3>
                <p className={styles.chapterText}>{c.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── ౩ The guests ───────────────────────────────────────── */}
        <section className={`${styles.section} ${styles.maroon}`}>
          <Lotus />
          <div className={`${styles.centered} ${styles.reveal}`}>
            <ChapterMark n="౩" label="Your guests step inside" />
            <h2 className={styles.title}>
              The aunt in America and the neighbour next door <em>open the same doors.</em>
            </h2>
          </div>
          <ul className={styles.gifts}>
            <li className={styles.reveal}>
              <h3>On every phone</h3>
              <p>Made for the screen your guests already hold. Nothing to install, nothing to sign up for.</p>
            </li>
            <li className={styles.reveal}>
              <h3>Directions in one tap</h3>
              <p>Every venue opens in maps, and every event saves straight to their calendar.</p>
            </li>
            <li className={styles.reveal}>
              <h3>Shared on WhatsApp</h3>
              <p>A rich preview with your names, so the invitation travels from family group to family group.</p>
            </li>
          </ul>
        </section>

        {/* ── ౪ Previous orders ──────────────────────────────────── */}
        <section id="orders" className={`${styles.section} ${styles.ivory}`}>
          <div className={`${styles.centered} ${styles.reveal}`}>
            <ChapterMark n="౪" label="Our previous orders" />
            <h2 className={styles.title}>
              Families who <em>opened their doors</em> with us.
            </h2>
            <p className={styles.body}>Each one began as a printed card. Tap to step inside.</p>
          </div>
          <ul className={styles.orders}>
            {orders.map((o) => (
              <OrderCard key={o.slug} order={o} />
            ))}
          </ul>
        </section>

        {/* ── ౫ Testimonials ─────────────────────────────────────── */}
        {shownTestimonials.length > 0 && (
          <section className={`${styles.section} ${styles.ivoryDeep}`}>
            <div className={`${styles.centered} ${styles.reveal}`}>
              <ChapterMark n="౫" label="Words from our families" />
              <h2 className={styles.title}>
                Blessings, <em>in their words.</em>
              </h2>
            </div>
            <ul className={styles.testimonials}>
              {shownTestimonials.map((t, i) => (
                <li key={i} className={`${styles.testimonial} ${styles.reveal}`}>
                  {t.draft && <span className={styles.draftBadge}>Sample · dev only</span>}
                  <blockquote>
                    <p>“{t.quote}”</p>
                  </blockquote>
                  <p className={styles.testimonialName}>{t.name}</p>
                  <p className={styles.testimonialDetail}>{t.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ── Close: how to order ────────────────────────────────── */}
        <section id="order" className={`${styles.section} ${styles.maroon} ${styles.close}`}>
          <Toranam id="toranam-close" />
          <div className={`${styles.centered} ${styles.reveal}`}>
            <p lang="te" className={styles.blessing}>
              శుభస్య శీఘ్రం
            </p>
            <h2 className={styles.title}>
              Let&rsquo;s open <em>your</em> doors.
            </h2>
          </div>
          <ol className={styles.steps}>
            {ORDER_STEPS.map((s) => (
              <li key={s.n} className={styles.reveal}>
                <span lang="te" className={styles.stepNumeral} aria-hidden>
                  {s.n}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className={`${styles.closeAction} ${styles.reveal}`}>
            <InstagramButton variant="gold" />
            <p className={styles.closeNote}>
              {INSTAGRAM_HANDLE ? `Order your card: DM @${INSTAGRAM_HANDLE}` : "Orders open on Instagram"}
            </p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <RingsMark />
        <span>© joinourmarriage.com</span>
      </footer>
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  return (
    <li className={styles.reveal}>
      <a href={`/${order.slug}`} className={styles.order}>
        <div className={styles.orderCover}>
          <Image
            src={order.card.src}
            alt={`The printed wedding card of ${order.couple}`}
            width={order.card.width}
            height={order.card.height}
            sizes="(min-width: 56rem) 24rem, 90vw"
          />
          <div className={styles.portraits} aria-hidden>
            {order.portraits.map((src) => (
              <Image key={src} src={src} alt="" width={900} height={1200} sizes="5rem" />
            ))}
          </div>
        </div>
        <div className={styles.orderBody}>
          <p lang="te" className={styles.orderTelugu}>
            {order.coupleTe}
          </p>
          <h3 className={styles.orderCouple}>{order.couple}</h3>
          <p className={styles.orderMeta}>
            {order.side}
            <br />
            {order.date}
          </p>
          <span className={styles.orderLink}>
            Open the invitation <span aria-hidden>→</span>
          </span>
        </div>
      </a>
    </li>
  );
}

function InstagramButton({ variant }: { variant: "ghost" | "gold" }) {
  const cls = variant === "gold" ? styles.gold : styles.ghost;
  if (!INSTAGRAM_URL) {
    return (
      <span className={`${cls} ${styles.disabled}`} aria-disabled>
        <InstagramGlyph />
        Instagram link coming soon
      </span>
    );
  }
  return (
    <a href={INSTAGRAM_URL} className={cls} target="_blank" rel="noopener noreferrer">
      <InstagramGlyph />
      Order on Instagram
    </a>
  );
}

function ChapterMark({ n, label }: { n: string; label: string }) {
  return (
    <p className={styles.chapterMark}>
      <span lang="te" aria-hidden>
        {n}
      </span>
      {label}
    </p>
  );
}

/** A string of mango leaves and marigolds, as hung over a doorway. */
function Toranam({ id }: { id: string }) {
  return (
    <svg className={styles.toranam} aria-hidden preserveAspectRatio="none">
      <defs>
        <pattern id={id} width="44" height="58" patternUnits="userSpaceOnUse">
          <path d="M0 4 Q11 9 22 4 T44 4" fill="none" stroke="#c6a15b" strokeWidth="1.2" />
          <path d="M11 6 C4 20 6 36 11 50 C16 36 18 20 11 6Z" fill="#3f6b4f" />
          <path d="M11 9 L11 46" stroke="#6f9a72" strokeWidth="0.8" />
          <circle cx="33" cy="15" r="7" fill="#dba52a" />
          <circle cx="33" cy="15" r="4.2" fill="#e9b84a" />
          <circle cx="33" cy="15" r="1.6" fill="#a8162f" />
          <circle cx="33" cy="26" r="1.6" fill="#c6a15b" />
        </pattern>
      </defs>
      <rect width="100%" height="58" fill={`url(#${id})`} />
    </svg>
  );
}

function Lotus() {
  return (
    <svg viewBox="0 0 120 40" className={styles.lotus} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.1">
        <path d="M60 36 C50 26 50 12 60 4 C70 12 70 26 60 36Z" />
        <path d="M60 36 C46 32 38 22 38 12 C50 14 58 24 60 36Z" />
        <path d="M60 36 C74 32 82 22 82 12 C70 14 62 24 60 36Z" />
        <path d="M60 36 C42 38 28 32 22 24 C38 22 52 28 60 36Z" />
        <path d="M60 36 C78 38 92 32 98 24 C82 22 68 28 60 36Z" />
        <path d="M4 38 H44 M76 38 H116" />
      </g>
    </svg>
  );
}

function RingsMark() {
  return (
    <svg viewBox="0 0 40 24" className={styles.rings} aria-hidden>
      <circle cx="14" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="26" cy="12" r="9" fill="none" stroke="#dba52a" strokeWidth="1.6" />
    </svg>
  );
}

function InstagramGlyph() {
  return (
    <svg viewBox="0 0 24 24" className={styles.glyph} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
