"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Corner, Divider } from "@/components/ornaments";
import { wedding } from "@/lib/wedding";
import { ChapterMark, Reveal } from "./primitives";

/**
 * Every Telugu patrika opens with a prayer to the navagrahas. Here the shloka
 * is lit word by word as the guest scrolls — read aloud, at the guest's own pace.
 */
export function Shloka() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const words = wedding.shloka.lines.flatMap((line, li) =>
    line.split(" ").map((w, wi) => ({ w, li, key: `${li}-${wi}` }))
  );

  return (
    <section id="shloka" className="velvet relative overflow-hidden px-6 py-28 md:py-40">
      <div className="muggu absolute inset-0 opacity-[0.07]" aria-hidden />
      <Corner className="absolute top-4 left-4 w-16 md:top-8 md:left-8 md:w-24" />
      <Corner className="absolute top-4 right-4 w-16 -scale-x-100 md:top-8 md:right-8 md:w-24" />
      <Corner className="absolute bottom-4 left-4 w-16 -scale-y-100 md:bottom-8 md:left-8 md:w-24" />
      <Corner className="absolute right-4 bottom-4 w-16 -scale-100 md:right-8 md:bottom-8 md:w-24" />

      <div className="relative mx-auto max-w-4xl text-center">
        <ChapterMark n={1} label="The Invocation" labelTe="ప్రార్థన" dark />

        <div ref={ref} className="mt-14 md:mt-20" lang="te">
          <span className="te mb-4 block text-sm tracking-widest text-gold/70">శ్లో॥</span>
          {wedding.shloka.lines.map((_, li) => (
            <p key={li} className="te-display text-[1.6rem] leading-[1.9] md:text-[2.6rem] md:leading-[1.8]">
              {words
                .filter((x) => x.li === li)
                .map((x) => {
                  const i = words.indexOf(x);
                  return <Word key={x.key} progress={scrollYProgress} i={i} n={words.length} text={x.w} />;
                })}
            </p>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-14 flex flex-col items-center gap-6">
          <Divider className="w-48 md:w-64" />
          <p className="max-w-2xl font-serif text-xl leading-relaxed text-ivory/90 md:text-2xl">
            “{wedding.shloka.meaning}”
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Word({ progress, i, n, text }: { progress: MotionValue<number>; i: number; n: number; text: string }) {
  const start = i / n;
  const end = start + 1.6 / n;
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  const y = useTransform(progress, [start, end], [6, 0]);
  return (
    <motion.span style={{ opacity, y }} className="foil foil-shadow-dark mx-[0.18em] inline-block">
      {text}
    </motion.span>
  );
}
