"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { Monogram } from "./Monogram";
import { Lotus } from "./ornaments";
import { wedding } from "../lib/wedding";
import { ChapterMark, CoupleTag, Reveal } from "./primitives";

type Person = typeof wedding.groom | typeof wedding.bride;

/**
 * Two houses, named the way the bride's card names them: her family first. A thread
 * runs from one family to the other and is knotted at the centre with the couple's
 * seal — the way the mangalasutram, too, is a thread before it is a bond.
 */
export function Families() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "center 50%"] });
  const draw = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 60, damping: 20 });
  const knot = useTransform(draw, [0.75, 1], [0.6, 1]);
  const knotOpacity = useTransform(draw, [0.65, 0.95], [0, 1]);

  return (
    <section id="families" className="paper relative overflow-hidden px-5 py-28 md:py-40" aria-labelledby="families-title">
      <div className="mx-auto max-w-6xl">
        <ChapterMark n={2} label="Two Families" labelTe="రెండు కుటుంబాలు" />

        <Reveal className="mx-auto mt-10 max-w-2xl text-center">
          <h2 id="families-title" className="font-display text-[1.65rem] leading-snug text-burgundy md:text-4xl">
            We solicit your gracious presence
            <span className="block font-serif text-[0.8em] text-gold-dark italic">with family and friends</span>
          </h2>
          <p className="mt-5 font-serif text-lg leading-relaxed text-ink/75 md:text-xl">
            on the auspicious occasion of the marriage of our eldest daughter
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-16 grid items-center gap-y-6 lg:mt-24 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-6">
          <PersonCard person={wedding.bride} align="right" />

          {/* the thread */}
          <div className="relative flex flex-col items-center justify-center lg:w-56">
            {/* horizontal on desktop */}
            <svg aria-hidden viewBox="0 0 220 40" className="absolute inset-x-0 top-1/2 hidden w-full -translate-y-1/2 overflow-visible lg:block">
              <motion.path d="M0 20 C 40 20, 60 6, 110 20 S 180 34, 220 20" fill="none" stroke="#c6a15b" strokeWidth="1.4" style={{ pathLength: draw }} />
              <motion.path d="M0 20 C 40 20, 60 6, 110 20 S 180 34, 220 20" fill="none" stroke="#dba52a" strokeWidth=".6" strokeDasharray="2 6" style={{ pathLength: draw }} />
            </svg>
            {/* vertical on mobile: the thread comes down to the knot… */}
            <svg aria-hidden viewBox="0 0 40 56" className="h-14 w-10 overflow-visible lg:hidden">
              <motion.path d="M20 0 C 20 20, 8 30, 20 56" fill="none" stroke="#c6a15b" strokeWidth="1.4" style={{ pathLength: draw }} />
            </svg>
            <motion.div
              style={{ scale: knot, opacity: knotOpacity }}
              className="relative grid h-24 w-24 place-items-center rounded-full bg-ivory shadow-[0_10px_40px_-12px_rgba(15,58,46,.45)] lg:h-32 lg:w-32"
            >
              <Monogram className="h-[88%] w-[88%]" title="" />
            </motion.div>
            <motion.div style={{ opacity: knotOpacity }} className="relative mt-4 lg:absolute lg:top-[calc(50%+5.25rem)] lg:mt-0">
              <CoupleTag size="sm" className="whitespace-nowrap" />
            </motion.div>
            {/* …and continues on to his family */}
            <svg aria-hidden viewBox="0 0 40 56" className="mt-3 h-14 w-10 overflow-visible lg:hidden">
              <motion.path d="M20 0 C 32 26, 20 36, 20 56" fill="none" stroke="#c6a15b" strokeWidth="1.4" style={{ pathLength: draw }} />
            </svg>
          </div>

          <PersonCard person={wedding.groom} align="left" />
        </div>

        <Lotus className="mx-auto mt-16 w-14 md:mt-24" />
      </div>
    </section>
  );
}

function PersonCard({ person, align }: { person: Person; align: "left" | "right" }) {
  // The card speaks for the bride's parents: "మా ప్రథమ పుత్రిక" for her, the groom's parents named for him.
  const isHostChild = person === wedding.bride;
  return (
    <Reveal
      y={36}
      className={`relative flex flex-col items-center text-center ${align === "right" ? "lg:items-end lg:text-right" : "lg:items-start lg:text-left"}`}
    >
      {/* the family name, watermarked in Telugu behind the person */}
      <span
        aria-hidden
        lang="te"
        className={`te-display pointer-events-none absolute -top-10 text-[5.5rem] leading-none text-gold/[0.13] select-none lg:-top-14 lg:text-[8rem] ${
          align === "right" ? "lg:right-0" : "lg:left-0"
        }`}
      >
        {person.familyTe}
      </span>

      <span className="eyebrow relative text-gold-dark">The {person.family} family</span>
      <p className="relative mt-5 font-serif text-lg text-burgundy/80 italic">{person.honorific}</p>
      <h3 className="relative">
        <span className="foil foil-shadow font-serif text-6xl leading-[1.05] font-medium italic lg:text-7xl">{person.name}</span>
      </h3>
      <p className="relative mt-2 font-sans text-[0.7rem] font-medium tracking-[0.3em] text-burgundy/70">{person.qualification}</p>
      <p lang="te" className="te relative mt-3 text-lg text-burgundy">
        {person.honorificTe} {person.nameTe}
      </p>

      <div className="rule-gold relative my-6 w-28" />

      <p className="relative font-sans text-[0.68rem] tracking-[0.24em] text-gold-dark uppercase">{person.relation}</p>
      <p className="relative mt-2 max-w-sm font-display text-lg leading-snug text-ink lg:text-xl">
        {person.parents}
      </p>
      <p lang="te" className="te relative mt-1 text-[0.95rem] text-ink/60">
        {isHostChild ? person.relationTe : `${person.parentsTe} ${person.relationTe}`}
      </p>
    </Reveal>
  );
}
