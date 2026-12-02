"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Divider } from "@/components/ornaments";
import { wedding } from "@/lib/wedding";
import { ChapterMark, Reveal } from "./primitives";

const WIDE = "(min-width: 768px)";
const subscribeWide = (cb: () => void) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const RASHIS = ["మేషం", "వృషభం", "మిథునం", "కర్కాటకం", "సింహం", "కన్య", "తుల", "వృశ్చికం", "ధనుస్సు", "మకరం", "కుంభం", "మీనం"];
const DHANUS = 8;
const SHRAVANA = 21; // 22nd of the 27 nakshatras

/**
 * The card does not merely give a time; it gives the sky. The year, month, tithi,
 * star and lagnam were read to choose 10:30 on a Sunday morning. As the guest
 * scrolls, the zodiac turns until Dhanussu lagnam rises to the pointer.
 */
export function Muhurtham() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 70%"] });
  const p = useSpring(scrollYProgress, { stiffness: 50, damping: 22, restDelta: 0.0005 });
  const dialRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: dialProgress } = useScroll({ target: dialRef, offset: ["start 95%", "center 50%"] });
  const dp = useSpring(dialProgress, { stiffness: 50, damping: 22, restDelta: 0.0005 });
  const desktop = useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => true);
  const rotateWide = useTransform(p, [0, 0.85], [45, -255]);
  const rotateNarrow = useTransform(dp, [0, 1], [45, -255]);
  const sealedWide = useTransform(p, [0.78, 0.9], [0, 1]);
  const sealedNarrow = useTransform(dp, [0.85, 1], [0, 1]);
  const rotate = desktop ? rotateWide : rotateNarrow;
  const sealed = desktop ? sealedWide : sealedNarrow;

  return (
    <section id="muhurtham" className="relative overflow-clip bg-maroon-deep text-ivory" aria-labelledby="muhurtham-title">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 50% at 30% 40%, rgba(100,28,43,.75), transparent 70%), radial-gradient(60% 40% at 80% 100%, rgba(216,182,106,.12), transparent 70%)",
        }}
      />
      <Stars />

      <div ref={ref} className="relative md:h-[240vh]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-28 pb-10 md:sticky md:top-0 md:h-svh md:grid-cols-[1.05fr_1fr] md:gap-16 md:py-0">
          <div ref={dialRef} className="relative mx-auto w-[min(86vw,420px)] md:w-full md:max-w-[520px]">
            <Dial rotate={rotate} sealed={sealed} />
          </div>

          <div>
            <ChapterMark n={3} label="The Moment" labelTe="సుముహూర్తం" dark className="md:items-start" />
            <Reveal className="mt-6 text-center md:text-left">
              <h2 id="muhurtham-title" className="font-display text-3xl leading-tight md:text-4xl">
                A moment read <span className="foil italic">from the stars</span>
              </h2>
            </Reveal>

            <dl className="mt-6 divide-y divide-gold/15 border-y border-gold/15">
              {wedding.panchangam.map((row, i) => (
                <Row key={row.label} row={row} i={i} n={wedding.panchangam.length} progress={p} />
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-4xl px-6 pt-10 pb-28 text-center md:pt-6 md:pb-36">
        <Reveal>
          <Divider className="mx-auto w-52" />
          <p lang="te" className="te mx-auto mt-8 max-w-3xl text-[0.98rem] leading-[2] text-ivory/60 md:text-lg">
            {wedding.panchangamTe}
          </p>
        </Reveal>
        <Countdown />
      </div>
    </section>
  );
}

function Row({
  row,
  i,
  n,
  progress,
}: {
  row: (typeof wedding.panchangam)[number];
  i: number;
  n: number;
  progress: MotionValue<number>;
}) {
  const at = 0.1 + (i / n) * 0.7;
  const opacity = useTransform(progress, [at - 0.08, at], [0.3, 1]);
  const x = useTransform(progress, [at - 0.08, at], [-8, 0]);
  return (
    <motion.div style={{ opacity, x }} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-3 py-2.5 md:grid-cols-[9rem_1fr] md:py-2">
      <dt className="eyebrow text-[0.6rem] text-gold/80">
        {row.label}
        <span lang="te" className="te mt-0.5 block text-xs tracking-normal text-ivory/40 normal-case">
          {row.labelTe}
        </span>
      </dt>
      <dd>
        <span className="font-serif text-xl text-ivory md:text-2xl">{row.value}</span>
        <span lang="te" className="te ml-3 text-sm text-gold-light/60">
          {row.valueTe}
        </span>
      </dd>
    </motion.div>
  );
}

function Dial({ rotate, sealed }: { rotate: MotionValue<number>; sealed: MotionValue<number> }) {
  const seg = (i: number, r1: number, r2: number, span: number) => {
    const a0 = ((i * span - 90) * Math.PI) / 180;
    const a1 = (((i + 1) * span - 90) * Math.PI) / 180;
    const pt = (r: number, a: number) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
    return `M${pt(r1, a0)} A${r1} ${r1} 0 0 1 ${pt(r1, a1)} L${pt(r2, a1)} A${r2} ${r2} 0 0 0 ${pt(r2, a0)} Z`;
  };
  const glow = useTransform(sealed, [0, 1], [0, 0.9]);

  return (
    <svg viewBox="-210 -224 420 440" className="w-full overflow-visible" role="img" aria-label="Zodiac dial with Dhanussu lagnam at the pointer and Shravana nakshatra highlighted">
      <motion.circle r="200" fill="url(#halo)" style={{ opacity: glow }} />

      {/* pointer: fixed, the rotating sky comes to it */}
      <g>
        <path d="M0 -190 L-7 -206 L7 -206 Z" fill="url(#foil)" />
        <text y="-212" textAnchor="middle" className="te" fontSize="11" fill="#d8b66a">
          లగ్నం
        </text>
      </g>

      <motion.g style={{ rotate }}>
        <circle r="186" fill="none" stroke="#c6a15b" strokeWidth="1.2" />
        <circle r="182" fill="none" stroke="#c6a15b" strokeWidth=".4" opacity=".6" />
        <circle r="148" fill="none" stroke="#c6a15b" strokeWidth=".8" />
        {RASHIS.map((name, i) => {
          const mid = i * 30 + 15;
          return (
            <g key={name}>
              <path d={seg(i, 182, 148, 30)} fill={i === DHANUS ? "rgba(216,182,106,.22)" : "transparent"} stroke="#c6a15b" strokeOpacity=".35" strokeWidth=".6" />
              <g transform={`rotate(${mid}) translate(0 -165)`}>
                <text
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={i === DHANUS ? 13 : 11.5}
                  fill={i === DHANUS ? "#f1dca0" : "#faf4e8"}
                  fillOpacity={i === DHANUS ? 1 : 0.55}
                  style={{ fontFamily: "var(--font-noto-telugu)" }}
                >
                  {name}
                </text>
              </g>
            </g>
          );
        })}

        {/* 27 nakshatras */}
        <circle r="140" fill="none" stroke="#c6a15b" strokeWidth=".5" opacity=".6" />
        <circle r="116" fill="none" stroke="#c6a15b" strokeWidth=".5" opacity=".6" />
        {Array.from({ length: 27 }).map((_, i) => (
          <g key={i}>
            {i === SHRAVANA && <path d={seg(i, 140, 116, 360 / 27)} fill="rgba(219,165,42,.35)" stroke="#dba52a" strokeWidth=".8" />}
            <line
              x1="0"
              y1="-140"
              x2="0"
              y2="-132"
              stroke="#c6a15b"
              strokeWidth=".7"
              opacity=".7"
              transform={`rotate(${(i * 360) / 27})`}
            />
            <circle
              cy="-128"
              r={i === SHRAVANA ? 2.6 : 1.3}
              fill={i === SHRAVANA ? "#fff1c2" : "#c6a15b"}
              transform={`rotate(${(i + 0.5) * (360 / 27)})`}
            />
          </g>
        ))}
        <g transform={`rotate(${(SHRAVANA + 0.5) * (360 / 27)}) translate(0 -104)`}>
          <text textAnchor="middle" fontSize="10" fill="#f1dca0" style={{ fontFamily: "var(--font-noto-telugu)" }}>
            శ్రవణం
          </text>
        </g>

        {/* inner rays */}
        {Array.from({ length: 36 }).map((_, i) => (
          <line key={i} x1="0" y1="-92" x2="0" y2={i % 3 ? "-86" : "-80"} stroke="#c6a15b" strokeWidth=".6" opacity=".5" transform={`rotate(${i * 10})`} />
        ))}
      </motion.g>

      {/* stationary heart of the dial */}
      <circle r="74" fill="#250910" stroke="#c6a15b" strokeWidth="1" />
      <circle r="68" fill="none" stroke="#c6a15b" strokeWidth=".4" strokeDasharray="1 4" />
      <text y="-12" textAnchor="middle" fontSize="11" fill="#d8b66a" letterSpacing="3" style={{ fontFamily: "var(--font-inter)" }}>
        SUMUHURTHAM
      </text>
      <text y="22" textAnchor="middle" fontSize="34" fill="url(#foil)" style={{ fontFamily: "var(--font-playfair)" }}>
        10:30
      </text>
      <text y="44" textAnchor="middle" fontSize="11" fill="#faf4e8" fillOpacity=".6" style={{ fontFamily: "var(--font-noto-telugu)" }}>
        ధనుస్సు లగ్నం
      </text>
    </svg>
  );
}

function Stars() {
  // deterministic, so server and client agree
  const stars = Array.from({ length: 70 }, (_, i) => {
    const a = Math.sin(i * 127.1) * 43758.5453;
    const b = Math.sin(i * 311.7) * 12345.6789;
    return { x: (a - Math.floor(a)) * 100, y: (b - Math.floor(b)) * 100, r: i % 7 === 0 ? 1.4 : 0.7, d: (i % 9) * 0.6 };
  });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {stars.map((s, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-gold-light"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.r * 2, height: s.r * 2 }}
          animate={{ opacity: [0.15, 0.7, 0.15] }}
          transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: s.d }}
        />
      ))}
    </div>
  );
}

/* ───────────────────────── Countdown ───────────────────────── */

const UNITS = [
  { key: "d", en: "Days", te: "రోజులు" },
  { key: "h", en: "Hours", te: "గంటలు" },
  { key: "m", en: "Minutes", te: "నిమిషాలు" },
  { key: "s", en: "Seconds", te: "క్షణాలు" },
] as const;

function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const target = new Date(wedding.muhurtham).getTime();
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const parts =
    left === null
      ? null
      : {
          d: Math.floor(left / 86_400_000),
          h: Math.floor(left / 3_600_000) % 24,
          m: Math.floor(left / 60_000) % 60,
          s: Math.floor(left / 1000) % 60,
        };

  return (
    <Reveal className="mt-16 md:mt-20">
      {left === 0 ? (
        <div>
          <p lang="te" className="te-display foil text-4xl md:text-5xl">
            శుభం
          </p>
          <p className="mt-3 font-serif text-xl text-ivory/80 italic">The muhurtham has arrived. Thank you for your blessings.</p>
        </div>
      ) : (
        <>
          <p className="eyebrow text-gold-gloss">Until the muhurtham</p>
          <div className="mt-6 flex items-start justify-center gap-2 sm:gap-3 md:gap-8" role="timer" aria-live="off">
            {UNITS.map((u, i) => (
              <div key={u.key} className="flex items-start gap-2 sm:gap-3 md:gap-8">
                <div className="flex w-[3.75rem] flex-col items-center sm:w-[4.2rem] md:w-28">
                  <span className="font-display text-[2.3rem] leading-none tabular-nums sm:text-[2.6rem] md:text-7xl">
                    <span className="foil foil-shadow-dark">{parts ? String(parts[u.key]).padStart(2, "0") : "··"}</span>
                  </span>
                  <span className="mt-3 font-sans text-[0.55rem] font-medium tracking-[0.18em] text-ivory/60 uppercase md:text-[0.65rem] md:tracking-[0.3em]">{u.en}</span>
                  <span lang="te" className="te text-[0.7rem] text-ivory/35">
                    {u.te}
                  </span>
                </div>
                {i < UNITS.length - 1 && <span aria-hidden className="mt-4 hidden h-1.5 w-1.5 rotate-45 bg-gold/60 min-[380px]:block md:mt-7" />}
              </div>
            ))}
          </div>
        </>
      )}
    </Reveal>
  );
}
