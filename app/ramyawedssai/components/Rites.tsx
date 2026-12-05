"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState, useSyncExternalStore, type ComponentType, type SVGProps } from "react";
import { BetelLeaf, Kalasham, Mangalyam, Saptapadi, Talambralu } from "./ornaments";
import { ChapterMark, Reveal, TELUGU_NUMERALS } from "./primitives";

type Rite = {
  te: string;
  en: string;
  gloss: string;
  body: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  highlight?: string;
};

/** The rites of a Telugu kalyanam — tradition, not a printed schedule. */
const RITES: Rite[] = [
  {
    te: "కన్యాదానం",
    en: "Kanyadanam",
    gloss: "The giving of the bride",
    body: "The bride’s parents place her hand in the groom’s as water is poured from the kalasham — the most tender offering of the day.",
    Icon: Kalasham,
  },
  {
    te: "జీలకర్ర బెల్లం",
    en: "Jeelakarra Bellam",
    gloss: "Cumin and jaggery",
    body: "The curtain between them is lowered, and each places a paste of cumin and jaggery on the other’s head — bitter and sweet, inseparable.",
    Icon: BetelLeaf,
    highlight: "This is the muhurtham — 10:30 a.m.",
  },
  {
    te: "మాంగల్య ధారణ",
    en: "Mangalya Dharana",
    gloss: "The sacred thread",
    body: "The groom ties the mangalasutram — a turmeric thread bearing two gold discs — with three knots, as the nadaswaram rises.",
    Icon: Mangalyam,
  },
  {
    te: "తలంబ్రాలు",
    en: "Talambralu",
    gloss: "A shower of blessed rice",
    body: "Bride and groom pour turmeric-washed rice over each other’s heads, turn after turn — the most joyful, most competitive moment.",
    Icon: Talambralu,
  },
  {
    te: "సప్తపది",
    en: "Saptapadi",
    gloss: "Seven steps",
    body: "Together they take seven steps around the sacred fire, one vow for each step, and walk on as husband and wife.",
    Icon: Saptapadi,
  },
];

/** Tailwind's `lg` breakpoint, the width at which the rites switch to the horizontal procession. */
const DESKTOP = "(min-width: 64rem)";

function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Only one of the two layouts is ever in the page. (Both used to be rendered, with CSS hiding
 * one, so the chapter appeared twice wherever that CSS didn't apply, and `rites-title` was
 * duplicated.) The server renders the phone layout; on a wide screen the procession replaces
 * it at hydration, while the guest is still at the closed doors.
 */
export function Rites() {
  const desktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );
  return (
    <section id="rites" className="paper relative" aria-labelledby="rites-title">
      {desktop ? <Horizontal /> : <Vertical />}
    </section>
  );
}

function Intro({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <ChapterMark n={4} label="The Rites" labelTe="వివాహ ఘట్టాలు" className="lg:items-start" />
      <Reveal className="mt-8">
        <h2 id="rites-title" className="font-display text-[2rem] leading-tight text-burgundy md:text-5xl">
          What you will <span className="foil foil-shadow italic">witness</span>
        </h2>
      </Reveal>
    </div>
  );
}

/* Desktop: the rites pass by like a procession as you scroll. */
function Horizontal() {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 26, restDelta: 0.0005 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const thread = useTransform(smooth, [0, 1], ["0%", "100%"]);

  return (
    <div ref={outer} className="relative hidden lg:block" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-gold/20">
          <motion.div className="h-full bg-gold" style={{ width: thread }} />
        </div>
        <motion.div ref={track} style={{ x }} className="relative flex items-center gap-[6vw] pr-[10vw] pl-[8vw]">
          <Intro className="w-[34vw] max-w-[520px] shrink-0" />
          {RITES.map((r, i) => (
            <article
              key={r.en}
              className="patrika-frame relative flex h-[68vh] max-h-[600px] w-[30vw] max-w-[440px] min-w-[340px] shrink-0 flex-col items-center justify-center bg-ivory px-10 text-center shadow-[0_30px_70px_-40px_rgba(15,58,46,.5)]"
            >
              <span aria-hidden className="te-display absolute top-8 text-3xl text-gold/50">
                {TELUGU_NUMERALS[i + 1]}
              </span>
              <r.Icon className="h-24 w-24" aria-hidden />
              <h3 className="mt-6">
                <span lang="te" className="te-display block text-[2rem] text-burgundy">
                  {r.te}
                </span>
                <span className="mt-1 block font-display text-xl text-gold-dark italic">{r.en}</span>
              </h3>
              <p className="eyebrow mt-3 text-[0.6rem] text-ink/50">{r.gloss}</p>
              <p className="mt-5 font-serif text-lg leading-relaxed text-ink/80">{r.body}</p>
              {r.highlight && (
                <p className="mt-5 border-t border-gold/40 pt-4 font-sans text-[0.68rem] font-medium tracking-[0.2em] text-kumkum uppercase">
                  {r.highlight}
                </p>
              )}
            </article>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* Phones & tablets: a vertical thread, each rite knotted onto it. */
function Vertical() {
  return (
    <div className="px-6 py-28 lg:hidden">
      <Intro className="mx-auto max-w-md text-center" />
      <ol className="relative mx-auto mt-16 max-w-md">
        <span aria-hidden className="absolute top-2 bottom-2 left-[27px] w-px bg-gradient-to-b from-gold/0 via-gold/60 to-gold/0" />
        {RITES.map((r, i) => (
          <Reveal as="li" key={r.en} className="relative grid grid-cols-[56px_1fr] gap-5 pb-14 last:pb-0">
            <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-gold/50 bg-ivory">
              <r.Icon className="h-9 w-9" aria-hidden />
            </span>
            <div className="pt-1">
              <span aria-hidden className="te-display text-lg text-gold/70">
                {TELUGU_NUMERALS[i + 1]}
              </span>
              <h3>
                <span lang="te" className="te-display block text-[1.6rem] leading-snug text-burgundy">
                  {r.te}
                </span>
                <span className="block font-display text-lg text-gold-dark italic">{r.en}</span>
              </h3>
              <p className="mt-3 font-serif text-[1.08rem] leading-relaxed text-ink/80">{r.body}</p>
              {r.highlight && (
                <p className="mt-3 font-sans text-[0.65rem] font-medium tracking-[0.2em] text-kumkum uppercase">{r.highlight}</p>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
