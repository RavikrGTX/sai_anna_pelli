"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import { Divider, LotusMandala, Toranam } from "./ornaments";
import { wedding } from "../lib/wedding";
import { useExperience } from "./ExperienceProvider";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * What waits behind the doors: the patrika's own first lines, set large. The
 * blessings, Vinayaka, the title — then the two names, revealed as if the ink
 * were still settling.
 */
export function Invocation() {
  const { opened } = useExperience();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mandalaRotate = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const mandalaScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const namesY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const base = 1.1; // the doors are still swinging when the page begins to speak
  const show = (d: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: opened ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.4, delay: base + d, ease },
  });

  return (
    <section
      id="invocation"
      ref={ref}
      className="paper relative flex min-h-svh flex-col items-center overflow-hidden px-5 pb-20 text-center"
      aria-labelledby="names"
    >
      <Toranam units={14} className="pointer-events-none relative z-10 h-16 w-[140%] max-w-none shrink-0 md:h-24 md:w-full" />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 w-[150vw] max-w-[1100px] -translate-x-1/2 -translate-y-1/2 opacity-[0.13] md:w-[90vw]"
        style={{ rotate: mandalaRotate, scale: mandalaScale }}
      >
        <LotusMandala className="slow-spin w-full" />
      </motion.div>

      <motion.div style={{ y: namesY, opacity: fade }} className="relative z-10 flex flex-1 flex-col items-center justify-center pt-6 md:pt-2">
        <motion.ul {...show(0)} className="flex max-w-full items-start justify-center gap-3 px-2 sm:gap-8 md:gap-12" aria-label="Blessings">
          {wedding.blessings.map((b) => (
            <li key={b.en} className="flex flex-col items-center">
              <span lang="te" className="te text-[0.95rem] text-burgundy md:text-lg">
                {b.te}
              </span>
              <span className="mt-0.5 font-sans text-[0.55rem] font-medium tracking-[0.12em] whitespace-nowrap text-gold-dark/80 uppercase sm:text-[0.62rem] sm:tracking-[0.24em]">{b.en}</span>
            </li>
          ))}
        </motion.ul>

        <motion.div {...show(0.25)} className="mt-6 md:mt-8">
          <Image
            src="/ramyawedssai/art/ganesha-emerald.png"
            alt="Sri Vinayaka, as drawn on the invitation"
            width={333}
            height={422}
            preload
            className="h-auto w-[64px] md:w-[84px]"
          />
        </motion.div>

        <motion.p {...show(0.45)} lang="te" className="te-display mt-5 text-[1.35rem] text-burgundy md:text-3xl">
          {wedding.titleTe}
        </motion.p>
        <motion.p {...show(0.55)} className="mt-1 font-display text-base text-gold-dark italic md:text-lg">
          {wedding.titleEn}
        </motion.p>

        <h2 id="names" className="mt-6 flex flex-col items-center md:mt-7">
          <span className="sr-only">
            {wedding.bride.name} and {wedding.groom.name}
          </span>
          <Name delay={base + 0.8} opened={opened} text={wedding.bride.name} />
          <motion.span
            aria-hidden
            className="my-1 flex items-center gap-4 md:my-2"
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={opened ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 1.6, delay: base + 1.4, ease }}
          >
            <span className="rule-gold block w-12 md:w-24" />
            <span className="font-serif text-3xl font-light text-rose italic md:text-4xl">&amp;</span>
            <span className="rule-gold block w-12 md:w-24" />
          </motion.span>
          <Name delay={base + 1.2} opened={opened} text={wedding.groom.name} />
        </h2>

        <motion.p {...show(1.9)} lang="te" className="te mt-4 text-base text-burgundy/75 md:text-lg">
          {wedding.bride.nameTe} &nbsp;·&nbsp; {wedding.groom.nameTe}
        </motion.p>

        <motion.div {...show(2.1)} className="mt-8 flex flex-col items-center gap-4">
          <Divider className="w-56 md:w-72" />
          <p className="eyebrow flex flex-col items-center gap-1.5 text-burgundy sm:flex-row sm:gap-3">
            <span className="whitespace-nowrap">Sunday · 13 December 2026</span>
            <span aria-hidden className="hidden sm:inline">·</span>
            <span className="whitespace-nowrap">10:30 a.m.</span>
          </p>
          <p className="font-serif text-lg text-burgundy/80 italic md:text-xl">
            {wedding.events[0].venue}, {wedding.events[0].address[0].replace("Vill. & Mdl. ", "")}
          </p>
        </motion.div>
      </motion.div>

      <ScrollHint show={opened} delay={base + 2.6} />
    </section>
  );
}

function Name({ text, delay, opened }: { text: string; delay: number; opened: boolean }) {
  return (
    <motion.span
      aria-hidden
      className="block px-2 font-serif leading-[1.02] font-medium italic"
      style={{ fontSize: "clamp(3.4rem, 14vw, 7.25rem)" }}
      initial={{ opacity: 0, y: 30, clipPath: "inset(0% 0% 100% 0%)", filter: "blur(10px)" }}
      animate={opened ? { opacity: 1, y: 0, clipPath: "inset(-10% -10% -20% -10%)", filter: "blur(0px)" } : {}}
      transition={{ duration: 1.9, delay, ease }}
    >
      <span className="foil foil-shadow inline-block pr-[0.08em]">{text}</span>
    </motion.span>
  );
}

/**
 * Many guests open the link, see the names and stop. This floats above the
 * fold, impossible to miss, and bows out for good once they begin to scroll.
 */
function ScrollHint({ show, delay }: { show: boolean; delay: number }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [gone, setGone] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    if (y > 60) setGone(true);
  });

  return (
    <AnimatePresence>
      {show && !gone && (
        <motion.a
          key="hint"
          href="#shloka"
          className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 z-40 w-max md:bottom-10 md:left-1/2 md:-translate-x-1/2"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 1, delay, ease } }}
          exit={{ opacity: 0, y: 12, transition: { duration: 0.5 } }}
          aria-label="Scroll down to read the invitation"
        >
          <span className="relative flex items-center gap-2.5 rounded-full bg-maroon/95 py-2 pr-2 pl-4 whitespace-nowrap md:py-2.5 md:pl-5 shadow-[0_12px_30px_-10px_rgba(8,34,25,.8)] ring-1 ring-gold/60 backdrop-blur-sm">
            {!reduce && <span aria-hidden className="absolute -inset-1 animate-ping rounded-full ring-2 ring-gold/40 [animation-duration:2.4s]" />}
            <span className="flex flex-col items-start leading-tight">
              <span className="font-sans text-[0.66rem] font-semibold tracking-[0.16em] text-gold-light uppercase md:tracking-[0.22em]">Scroll down</span>
              <span lang="te" className="te text-[0.72rem] leading-snug text-ivory/75">
                కిందకు స్క్రోల్ చేయండి
              </span>
            </span>
            <motion.span
              aria-hidden
              className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-b from-gold-light via-gold-gloss to-gold-dark text-maroon"
              animate={reduce ? {} : { y: [0, 4, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="h-4.5 w-4.5" strokeWidth={2.25} />
            </motion.span>
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
