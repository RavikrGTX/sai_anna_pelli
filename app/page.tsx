import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Cormorant_Garamond, Great_Vibes, Inter, Playfair_Display } from "next/font/google";
import {
  CalendarPlus,
  FileDown,
  Images,
  Languages,
  MapPin,
  Music,
  Share2,
  Sparkles,
  Timer,
} from "lucide-react";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/site";
import { orders, testimonials, type Order } from "@/lib/showcase";
import { Countdown } from "./_landing/Countdown";
import styles from "./page.module.css";

const TITLE = "Join Our Marriage · Your wedding invitation, brought to life";
const DESCRIPTION =
  "We turn your wedding invitation card into a living website, with animation, music, maps and a countdown, so the first moment of your wedding is one your guests remember.";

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
const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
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
  themeColor: "#1c1a2e",
  width: "device-width",
  initialScale: 1,
};

/** Falling petals and gold flecks in the hero. Fixed values, so server and client agree. */
const PETALS = Array.from({ length: 22 }, (_, i) => ({
  x: (i * 37) % 100,
  delay: -((i * 1.7) % 14),
  dur: 11 + ((i * 3) % 8),
  size: 0.55 + ((i * 7) % 5) * 0.14,
  sway: (i % 2 ? 1 : -1) * (2 + (i % 4)),
  gold: i % 3 === 0,
}));

const MAGIC = [
  { title: "An opening worth waiting for", text: "Envelopes unseal, curtains part, petals fall. Your guests' first tap feels like an event." },
  { title: "Your names, written in light", text: "Lettering that draws itself, monograms that shimmer, photos that drift into place." },
  { title: "Music from the first moment", text: "The song you choose begins as the invitation opens." },
  { title: "Your story, as they scroll", text: "How you met, the families, the day's events, each one arriving with its own motion." },
];

const ESSENTIALS = [
  { Icon: MapPin, title: "Directions in one tap", text: "Every venue opens straight in maps. No more \"where exactly is it?\" calls." },
  { Icon: CalendarPlus, title: "Save to calendar", text: "Each event lands in your guests' calendars with the time and place." },
  { Icon: Music, title: "Your song", text: "Background music with a simple on/off, so it never surprises anyone." },
  { Icon: Images, title: "Photos & your story", text: "Your portraits and moments, framed and animated." },
  { Icon: FileDown, title: "Your printed card, too", text: "The original card stays inside, to view full size or download." },
  { Icon: Share2, title: "Share anywhere", text: "One link with a rich preview for WhatsApp, Instagram, SMS or email." },
];

const STYLES = [
  { name: "Classic ivory", colors: ["#f6efe2", "#c9a45c", "#2b2a3a"] },
  { name: "Garden florals", colors: ["#f3d9dc", "#8fa58c", "#b5646b"] },
  { name: "Royal gold", colors: ["#3b101b", "#d8b66a", "#f1dca0"] },
  { name: "Modern minimal", colors: ["#ffffff", "#111111", "#bdbdbd"] },
  { name: "Sunset & beach", colors: ["#f7c59f", "#ef8354", "#2a6f97"] },
  { name: "Vintage lace", colors: ["#efe6da", "#a68a64", "#6b4f3a"] },
  { name: "Bold & colourful", colors: ["#e63973", "#ffb703", "#219ebc"] },
  { name: "Midnight & stars", colors: ["#14213d", "#e5e5e5", "#fca311"] },
  { name: "Two languages", colors: ["#fbf7f1", "#7a5c99", "#c9a45c"] },
  { name: "Rustic charm", colors: ["#d4c4a8", "#6a7b53", "#7f5539"] },
];

const STEPS = [
  { title: "Message us on Instagram", text: "Send a photo or PDF of your card, a few pictures and the song you love." },
  { title: "We bring it to life", text: "We design your invitation from your card, with the motion and details to match." },
  { title: "Share one link", text: "joinourmarriage.com/your-names, ready for every guest, near and far." },
];

export default function Landing() {
  // Dummy testimonials are marked draft: they show while developing, never on the live site.
  const shownTestimonials = testimonials.filter((t) => !t.draft || process.env.NODE_ENV === "development");

  return (
    <div
      className={`${styles.page} ${playfair.variable} ${cormorant.variable} ${greatVibes.variable} ${inter.variable}`}
    >
      {/* ── Hero ─────────────────────────────────────────────── */}
      <header className={styles.hero}>
        <div className={styles.petals} aria-hidden>
          {PETALS.map((p, i) => (
            <span
              key={i}
              className={p.gold ? styles.fleck : styles.petal}
              style={
                {
                  "--x": `${p.x}%`,
                  "--delay": `${p.delay}s`,
                  "--dur": `${p.dur}s`,
                  "--size": p.size,
                  "--sway": `${p.sway}rem`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <nav className={styles.nav}>
          <span className={styles.brand}>
            <RingsMark />
            Join Our Marriage
          </span>
          <InstagramLink className={styles.navLink} label="Message us" />
        </nav>

        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Wedding invitation websites</p>
            <h1 className={styles.headline}>
              Your invitation card, <em>brought to life.</em>
            </h1>
            <p className={styles.lede}>
              We turn your wedding card into a living invitation, with animation, music, maps and a countdown, so the
              very first moment of your wedding is one your guests remember.
            </p>
            <div className={styles.actions}>
              <a href="#projects" className={styles.primary}>
                See our work
              </a>
              <InstagramLink className={styles.ghost} label="Message us on Instagram" />
            </div>
          </div>

          <EnvelopeScene />
        </div>

        <a href="#story" className={styles.scrollCue} aria-label="Read our story">
          <span />
        </a>
      </header>

      <main>
        {/* ── 01 The card ──────────────────────────────────────── */}
        <section id="story" className={`${styles.section} ${styles.light}`}>
          <div className={styles.split}>
            <div className={`${styles.copy} ${styles.reveal}`}>
              <Eyebrow n="01" label="Where it begins" />
              <h2 className={styles.title}>
                Every wedding begins with <em>an invitation.</em>
              </h2>
              <p className={styles.body}>
                It is the first thing your guests ever see of your wedding. You chose every word, every colour, every
                detail on it.
              </p>
              <p className={styles.body}>
                And then it is glanced at once, the directions get sent in a separate message, the date gets
                forgotten, and the card ends up in a drawer.
              </p>
            </div>
            <div className={styles.paperStage} aria-hidden>
              <div className={styles.paper}>
                <span className={styles.paperSmall}>Together with their families</span>
                <span className={styles.paperNames}>Aria &amp; Sam</span>
                <span className={styles.paperSmall}>request the pleasure of your company</span>
                <span className={styles.paperRule} />
                <span className={styles.paperSmall}>Saturday · the fourteenth of February</span>
              </div>
              <p className={styles.paperCaption}>Beautiful. But still.</p>
            </div>
          </div>
        </section>

        {/* ── 02 We add life ───────────────────────────────────── */}
        <section className={`${styles.section} ${styles.dark}`}>
          <div className={styles.glow} aria-hidden />
          <div className={styles.split}>
            <PhoneScene />
            <div className={`${styles.copy} ${styles.reveal}`}>
              <Eyebrow n="02" label="We add life to it" />
              <h2 className={styles.title}>
                Same card. Now it <em>moves, sings and shines.</em>
              </h2>
              <ul className={styles.magic}>
                {MAGIC.map((m) => (
                  <li key={m.title} className={styles.reveal}>
                    <Sparkles className={styles.magicIcon} aria-hidden />
                    <div>
                      <h3>{m.title}</h3>
                      <p>{m.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── 03 Essentials ────────────────────────────────────── */}
        <section className={`${styles.section} ${styles.light}`}>
          <div className={`${styles.centered} ${styles.reveal}`}>
            <Eyebrow n="03" label="Everything in one link" />
            <h2 className={styles.title}>
              Everything your guests need, <em>one tap away.</em>
            </h2>
          </div>
          <div className={styles.essentials}>
            <div className={`${styles.countdownTile} ${styles.reveal}`}>
              <Timer className={styles.tileIcon} aria-hidden />
              <h3>A live countdown</h3>
              <p>Ticking down to your big day, every time a guest opens the link.</p>
              <Countdown className={styles.countdown} unitClassName={styles.countUnit} />
            </div>
            {ESSENTIALS.map(({ Icon, title, text }) => (
              <div key={title} className={`${styles.tile} ${styles.reveal}`}>
                <Icon className={styles.tileIcon} aria-hidden />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 04 Every celebration ─────────────────────────────── */}
        <section className={`${styles.section} ${styles.blush}`}>
          <div className={`${styles.centered} ${styles.reveal}`}>
            <Eyebrow n="04" label="Made for every celebration" />
            <h2 className={styles.title}>
              Your wedding, your traditions, <em>your style.</em>
            </h2>
            <p className={styles.body}>
              Grand or intimate, traditional or modern, in English or your mother tongue. Every invitation is designed
              from your own card, so it looks like you and no one else.
            </p>
          </div>
          <div className={styles.marquee} aria-label="Some of the styles we design">
            {[0, 1].map((copy) => (
              <ul key={copy} className={styles.marqueeTrack} aria-hidden={copy === 1}>
                {STYLES.map((s) => (
                  <li key={s.name} className={styles.styleChip}>
                    <span className={styles.swatches}>
                      {s.colors.map((c) => (
                        <i key={c} style={{ background: c }} />
                      ))}
                    </span>
                    {s.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <p className={`${styles.languagesNote} ${styles.reveal}`}>
            <Languages aria-hidden /> Any language, or two side by side.
          </p>
        </section>

        {/* ── 05 Previous projects ─────────────────────────────── */}
        <section id="projects" className={`${styles.section} ${styles.light}`}>
          <div className={`${styles.centered} ${styles.reveal}`}>
            <Eyebrow n="05" label="Our previous projects" />
            <h2 className={styles.title}>
              Cards we have <em>brought to life.</em>
            </h2>
            <p className={styles.body}>Each one began as a printed card. Tap to open the real invitation.</p>
          </div>
          <ul className={styles.projects}>
            {orders.map((o) => (
              <ProjectCard key={o.slug} order={o} />
            ))}
          </ul>
        </section>

        {/* ── 06 Testimonials ──────────────────────────────────── */}
        {shownTestimonials.length > 0 && (
          <section className={`${styles.section} ${styles.cream}`}>
            <div className={`${styles.centered} ${styles.reveal}`}>
              <Eyebrow n="06" label="Kind words" />
              <h2 className={styles.title}>
                What our couples <em>say.</em>
              </h2>
            </div>
            <ul className={styles.testimonials}>
              {shownTestimonials.map((t, i) => (
                <li key={i} className={`${styles.testimonial} ${styles.reveal}`}>
                  {t.draft && <span className={styles.draftBadge}>Dummy · dev only</span>}
                  <span className={styles.stars} aria-hidden>
                    ★★★★★
                  </span>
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

        {/* ── Close ────────────────────────────────────────────── */}
        <section id="order" className={`${styles.section} ${styles.dark} ${styles.close}`}>
          <div className={styles.glow} aria-hidden />
          <div className={`${styles.centered} ${styles.reveal}`}>
            <p className={styles.script}>Let&rsquo;s begin</p>
            <h2 className={styles.title}>
              Make the first moment of your wedding <em>unforgettable.</em>
            </h2>
          </div>
          <ol className={styles.steps}>
            {STEPS.map((s, i) => (
              <li key={s.title} className={styles.reveal}>
                <span className={styles.stepNumber}>{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className={`${styles.closeAction} ${styles.reveal}`}>
            <InstagramLink className={styles.primary} label="Message us on Instagram" />
            {INSTAGRAM_HANDLE && <p className={styles.handle}>@{INSTAGRAM_HANDLE}</p>}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <RingsMark />
        <span>© joinourmarriage.com</span>
        {INSTAGRAM_URL && (
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <InstagramGlyph />
          </a>
        )}
      </footer>
    </div>
  );
}

/** The hero's opening: an envelope unseals, the card rises, and its details come alive around it. */
function EnvelopeScene() {
  return (
    <div className={styles.scene} aria-hidden>
      <div className={styles.halo} />
      <div className={styles.envelope}>
        <div className={styles.envBack} />
        {/* Clips the card at the envelope's bottom edge only, so it can rise out of the top. */}
        <div className={styles.cardWrap}>
          <div className={styles.card}>
            <span className={styles.cardSmall}>Together with their families</span>
            <span className={styles.cardNames}>Aria &amp; Sam</span>
            <span className={styles.cardSmall}>are getting married</span>
            <span className={styles.cardRule} />
            <span className={styles.cardDate}>14 · 02 · 2027</span>
            <span className={styles.shine} />
          </div>
        </div>
        <div className={styles.envFront} />
        <div className={styles.flap}>
          <span className={styles.seal}>
            <RingsMark />
          </span>
        </div>
      </div>
      <span className={`${styles.badge} ${styles.badge1}`}>
        <MapPin /> Directions
      </span>
      <span className={`${styles.badge} ${styles.badge2}`}>
        <CalendarPlus /> Save the date
      </span>
      <span className={`${styles.badge} ${styles.badge3}`}>
        <Music /> Music on
      </span>
      <span className={`${styles.badge} ${styles.badge4}`}>
        <Timer /> 47 days to go
      </span>
    </div>
  );
}

/** A phone playing a looping, animated invitation. */
function PhoneScene() {
  return (
    <div className={`${styles.phoneStage} ${styles.reveal}`} aria-hidden>
      <div className={styles.phone}>
        <div className={styles.screen}>
          <div className={styles.screenSky} />
          <span className={styles.screenSpark} style={{ left: "18%", top: "14%" }} />
          <span className={styles.screenSpark} style={{ left: "78%", top: "22%", animationDelay: "-1.2s" }} />
          <span className={styles.screenSpark} style={{ left: "62%", top: "8%", animationDelay: "-2.1s" }} />
          <svg viewBox="0 0 100 100" className={styles.monogram}>
            <circle cx="50" cy="50" r="44" />
            <circle cx="50" cy="50" r="38" />
            <text x="50" y="60" textAnchor="middle">
              A&amp;S
            </text>
          </svg>
          <p className={styles.screenNames}>Aria &amp; Sam</p>
          <p className={styles.screenSub}>are getting married</p>
          <div className={styles.screenCount}>
            <span>
              <b>47</b>days
            </span>
            <span>
              <b>09</b>hrs
            </span>
            <span>
              <b>26</b>min
            </span>
          </div>
          <div className={styles.screenButtons}>
            <span>
              <MapPin /> Directions
            </span>
            <span>
              <CalendarPlus /> Save
            </span>
          </div>
          <div className={styles.screenPetals}>
            {Array.from({ length: 8 }, (_, i) => (
              <i key={i} style={{ left: `${8 + i * 12}%`, animationDelay: `${-i * 0.9}s` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ order }: { order: Order }) {
  return (
    <li className={styles.reveal}>
      <a href={`/${order.slug}`} className={styles.project}>
        <div className={styles.projectCover}>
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
        <div className={styles.projectBody}>
          <h3 className={styles.projectCouple}>{order.couple}</h3>
          <p className={styles.projectMeta}>
            {order.side} · {order.date}
          </p>
          <span className={styles.projectLink}>
            Open the invitation <span aria-hidden>→</span>
          </span>
        </div>
      </a>
    </li>
  );
}

function InstagramLink({ className, label }: { className: string; label: string }) {
  if (!INSTAGRAM_URL) {
    return (
      <span className={`${className} ${styles.disabled}`} aria-disabled>
        <InstagramGlyph />
        Instagram coming soon
      </span>
    );
  }
  return (
    <a href={INSTAGRAM_URL} className={className} target="_blank" rel="noopener noreferrer">
      <InstagramGlyph />
      {label}
    </a>
  );
}

function Eyebrow({ n, label }: { n: string; label: string }) {
  return (
    <p className={styles.eyebrowNumbered}>
      <span>{n}</span>
      {label}
    </p>
  );
}

function RingsMark() {
  return (
    <svg viewBox="0 0 40 24" className={styles.rings} aria-hidden>
      <circle cx="14" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="26" cy="12" r="9" fill="none" stroke="#c9a45c" strokeWidth="1.6" />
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
