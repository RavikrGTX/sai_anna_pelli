"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { Paisley } from "@/components/ornaments";
import { wedding } from "@/lib/wedding";

const ease = [0.22, 1, 0.36, 1] as const;

/** Rises gently into place the first time it enters the viewport. */
export function Reveal({
  delay = 0,
  y = 28,
  className,
  children,
  as = "div",
  ...rest
}: { delay?: number; y?: number; as?: "div" | "p" | "h2" | "h3" | "li" | "span" } & HTMLMotionProps<"div">) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, delay, ease }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export const TELUGU_NUMERALS = ["౦", "౧", "౨", "౩", "౪", "౫", "౬", "౭", "౮", "౯"];

/** "౩ · The Moment" — the running chapter mark, numbered like pages of a patrika. */
export function ChapterMark({
  n,
  label,
  labelTe,
  dark = false,
  className = "",
}: {
  n: number;
  label: string;
  labelTe: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={`flex flex-col items-center gap-3 ${className}`}>
      <span className={`te-display foil text-5xl leading-none md:text-6xl ${dark ? "foil-shadow-dark" : "foil-shadow"}`} aria-hidden>
        {TELUGU_NUMERALS[n]}
      </span>
      <span className={`flex items-center gap-3 ${dark ? "text-gold-gloss" : "text-gold-dark"}`}>
        <Paisley className="h-4 w-3 -scale-x-100" />
        <span className="eyebrow">
          <span className="sr-only">Chapter {n}: </span>
          {label}
        </span>
        <Paisley className="h-4 w-3" />
      </span>
      <span className={`te text-sm ${dark ? "text-ivory/60" : "text-burgundy/60"}`} lang="te">
        {labelTe}
      </span>
    </Reveal>
  );
}

/**
 * The couple's tag, set like a small engraved cartouche: a gold hairline frame,
 * diamond terminals and the name in foil, with a slow light passing across it.
 */
export function CoupleTag({ dark = false, size = "md", className = "" }: { dark?: boolean; size?: "sm" | "md" | "lg"; className?: string }) {
  const text = size === "lg" ? "text-[2rem] md:text-[2.6rem]" : size === "sm" ? "text-[1.25rem]" : "text-[1.6rem] md:text-[1.9rem]";
  return (
    <span className={`couple-tag inline-flex items-center gap-2.5 ${className}`} >
      <span className="sr-only">#{wedding.hashtag}</span>
      <span aria-hidden className="couple-tag-wing" />
      <span
        aria-hidden
        className={`relative inline-flex items-baseline px-4 py-0.5 ${dark ? "couple-tag-plate-dark" : "couple-tag-plate"}`}
      >
        <span className={`font-display ${text} leading-[1.15] italic ${dark ? "text-gold/60" : "text-gold-dark/60"}`}>#</span>
        <span className={`foil ${dark ? "foil-shadow-dark" : "foil-shadow"} font-display ${text} leading-[1.15] font-semibold italic`}>
          {wedding.hashtag}
        </span>
      </span>
      <span aria-hidden className="couple-tag-wing couple-tag-wing-r" />
    </span>
  );
}
