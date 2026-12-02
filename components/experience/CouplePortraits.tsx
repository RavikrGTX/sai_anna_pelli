"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Monogram } from "@/components/Monogram";
import { wedding } from "@/lib/wedding";

type Photo = (typeof wedding.photos)[number];

/**
 * Two portraits set in temple-arch frames, leaning gently towards each other and
 * joined by the couple's seal — the place the akshintalu fall. Until real
 * photographs are added in lib/wedding.ts, each arch holds a framed placeholder.
 */
export function CouplePortraits({ onArrive }: { onArrive?: () => void }) {
  const reduce = useReducedMotion();
  const [left, right] = wedding.photos;

  return (
    <motion.div
      className="relative mt-14 w-full max-w-[30rem]"
      onViewportEnter={onArrive}
      viewport={{ once: true, amount: 0.55 }}
    >
      {/* warm light behind the pair */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-[8%] bottom-[12%] -z-0"
        style={{ background: "radial-gradient(55% 50% at 50% 45%, rgba(216,182,106,.22), transparent 72%)" }}
      />

      <div className="relative flex items-start justify-center">
        <Portrait photo={left} side="left" reduce={!!reduce} />
        <Portrait photo={right} side="right" reduce={!!reduce} />

        {/* the seal that joins them */}
        <motion.div
          className="absolute bottom-[38%] left-1/2 z-10 grid h-16 w-16 -translate-x-1/2 place-items-center rounded-full md:h-20 md:w-20"
          style={{
            background: "radial-gradient(circle at 40% 35%, #6e2233, #3b101b 60%, #22070e)",
            boxShadow: "0 0 0 1px rgba(216,182,106,.55), 0 0 0 4px rgba(59,16,27,.95), 0 0 0 5px rgba(216,182,106,.3), 0 14px 30px -10px rgba(0,0,0,.8)",
          }}
          initial={reduce ? false : { scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Monogram className="h-[84%] w-[84%]" title="" />
        </motion.div>
      </div>
    </motion.div>
  );
}

function Portrait({ photo, side, reduce }: { photo: Photo; side: "left" | "right"; reduce: boolean }) {
  const tilt = side === "left" ? -3.5 : 3.5;
  const src: string = photo.src;

  return (
    <motion.figure
      className={`relative w-[47%] ${side === "left" ? "-mr-[3%] mt-0" : "-ml-[3%] mt-10 md:mt-12"}`}
      initial={reduce ? false : { opacity: 0, y: 40, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.3, delay: side === "left" ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* brass frame: metal rim, a maroon reveal, then an inner gold hairline */}
      <div
        className="rounded-t-[999px] p-[5px] shadow-[0_28px_50px_-22px_rgba(0,0,0,.9)]"
        style={{ background: "linear-gradient(150deg, #f4e2a6 0%, #b8924a 22%, #7d5c24 45%, #d8b66a 62%, #fff3c8 74%, #a07c3a 100%)" }}
      >
        <div className="rounded-t-[999px] bg-maroon-deep p-[5px]">
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] ring-1 ring-gold/50">
            {src ? (
              <Image src={src} alt={photo.alt} fill sizes="(min-width: 768px) 16rem, 46vw" className="object-cover" />
            ) : (
              <Placeholder initial={photo.caption.charAt(0)} />
            )}
            {/* glass sheen across the arch */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(160deg, rgba(255,243,200,.14), transparent 38%, transparent 70%, rgba(0,0,0,.25))" }}
            />
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-center">
        <span className="foil foil-shadow-dark block font-serif text-2xl leading-tight font-medium italic md:text-[1.7rem]">
          {photo.caption}
        </span>
        <span lang="te" className="te block text-sm text-ivory/55">
          {photo.captionTe}
        </span>
      </figcaption>
    </motion.figure>
  );
}

function Placeholder({ initial }: { initial: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-start pt-[30%]" style={{ background: "radial-gradient(80% 60% at 50% 35%, #641c2b, #3b101b 60%, #250910)" }}>
      <div aria-hidden className="muggu absolute inset-0 opacity-[0.12]" />
      <span aria-hidden className="foil foil-shadow-dark relative font-serif text-[5rem] leading-none italic md:text-[6rem]">
        {initial}
      </span>
    </div>
  );
}
