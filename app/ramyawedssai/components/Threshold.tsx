"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Monogram } from "./Monogram";
import { CoupleTag } from "./primitives";
import { LotusMandala, Toranam } from "./ornaments";
import { wedding } from "../lib/wedding";
import { useExperience } from "./ExperienceProvider";

const ease = [0.65, 0, 0.35, 1] as const;

/**
 * The threshold. A Telugu home on a wedding day greets you with a toranam over
 * carved doors; here the doors are sealed with the couple's monogram, and the
 * guest is the one who opens them.
 */
export function Threshold() {
  const { opened, open } = useExperience();
  const reduce = useReducedMotion();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (gone) {
      document.body.classList.remove("is-locked");
      return;
    }
    document.body.classList.add("is-locked");
    window.scrollTo(0, 0);
    return () => document.body.classList.remove("is-locked");
  }, [gone]);

  useEffect(() => {
    if (!opened) return;
    const t = setTimeout(() => setGone(true), reduce ? 700 : 2900);
    return () => clearTimeout(t);
  }, [opened, reduce]);

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          key="threshold"
          className="fixed inset-0 z-[60] overflow-hidden"
          style={{ perspective: "1800px" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Wedding invitation of ${wedding.bride.name} and ${wedding.groom.name}`}
        >
          {/* warm light that spills through the seam as the doors part */}
          <motion.div
            aria-hidden
            className="absolute inset-y-0 left-1/2 w-[60vw] -translate-x-1/2"
            style={{
              background:
                "radial-gradient(50% 60% at 50% 50%, rgba(255,236,190,.95), rgba(216,182,106,.5) 40%, transparent 75%)",
            }}
            initial={{ opacity: 0, scaleX: 0.02 }}
            animate={opened ? { opacity: [0, 1, 0.9], scaleX: [0.02, 0.15, 1.6] } : {}}
            transition={{ duration: 2.2, times: [0, 0.4, 1], ease: "easeInOut" }}
          />

          <Door side="left" opened={opened} reduce={!!reduce} />
          <Door side="right" opened={opened} reduce={!!reduce} />

          {/* toranam across the lintel */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-20 md:h-28"
            animate={opened ? { y: -140, opacity: 0 } : {}}
            transition={{ duration: 1.2, delay: 1.4, ease }}
          >
            <Toranam units={14} className="h-full w-full" />
          </motion.div>

          {/* the seal and its words */}
          <motion.div
            className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center"
            animate={opened ? { opacity: 0, scale: 0.94, filter: "blur(6px)" } : {}}
            transition={{ duration: 0.7, ease }}
          >
            <motion.p
              lang="te"
              className="te text-sm text-gold-light/85 md:text-base"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.3 }}
            >
              {wedding.blessings.map((b) => b.te).join("  ·  ")}
            </motion.p>

            <motion.button
              type="button"
              onClick={open}
              disabled={opened}
              className="group relative mt-8 grid h-40 w-40 place-items-center rounded-full md:h-48 md:w-48"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Open the invitation"
            >
              <span
                aria-hidden
                className="absolute inset-0 rounded-full"
                style={{
                  background: "radial-gradient(circle at 40% 35%, #23654e, #0f3a2e 60%, #061e16)",
                  boxShadow:
                    "0 0 0 1px rgba(216,182,106,.45), 0 0 0 7px rgba(15,58,46,.9), 0 0 0 8px rgba(216,182,106,.25), 0 30px 60px -20px rgba(0,0,0,.8), inset 0 2px 10px rgba(255,220,170,.12)",
                }}
              />
              <span aria-hidden className="absolute -inset-6 rounded-full border border-gold/20 transition-transform duration-1000 group-hover:scale-105" />
              <Monogram className="relative h-[86%] w-[86%]" title="" />
            </motion.button>

            <motion.h1
              className="mt-9"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.9 }}
            >
              <span className="foil foil-shadow-dark block font-serif text-4xl font-medium italic md:text-5xl">
                {wedding.bride.name} <span className="font-light text-rose not-italic">&amp;</span> {wedding.groom.name}
              </span>
              <span className="eyebrow mt-4 block text-gold-gloss/80">Sunday · 13 December 2026</span>
            </motion.h1>
            <motion.div
              className="mt-5"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <CoupleTag dark />
            </motion.div>

            <motion.div
              className="mt-8 flex flex-col items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, delay: 1.4 }}
            >
              <button type="button" onClick={open} disabled={opened} className="btn-gold">
                Open the invitation
              </button>
              <span lang="te" className="te text-sm text-ivory/55">
                ఆహ్వానాన్ని తెరవండి
              </span>
              <span className="mt-2 font-sans text-[0.68rem] tracking-[0.18em] text-ivory/35 uppercase">
                Best experienced with sound
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Door({ side, opened, reduce }: { side: "left" | "right"; opened: boolean; reduce: boolean }) {
  const left = side === "left";
  return (
    <motion.div
      aria-hidden
      className={`absolute inset-y-0 z-10 w-1/2 overflow-hidden ${left ? "left-0" : "right-0"}`}
      style={{
        transformOrigin: left ? "left center" : "right center",
        background: left
          ? "linear-gradient(90deg, #051a13 0%, #0f3a2e 30%, #164a39 78%, #0a291f 100%)"
          : "linear-gradient(270deg, #051a13 0%, #0f3a2e 30%, #164a39 78%, #0a291f 100%)",
        boxShadow: left ? "inset -18px 0 30px -18px rgba(0,0,0,.7)" : "inset 18px 0 30px -18px rgba(0,0,0,.7)",
      }}
      animate={
        opened
          ? reduce
            ? { opacity: 0 }
            : { rotateY: left ? -104 : 104, filter: "brightness(.55)" }
          : {}
      }
      transition={{ duration: 2.1, delay: reduce ? 0 : 0.55, ease }}
    >
      <div className="velvet absolute inset-0 opacity-60 mix-blend-soft-light" />
      {/* frame */}
      <div className="absolute inset-3 border border-gold/40 md:inset-5" />
      <div className="absolute inset-5 border border-gold/20 md:inset-8" />
      {/* arched upper panel with lotus medallion */}
      <div className="absolute inset-x-[14%] top-[13%] h-[36%] rounded-t-full border border-gold/45">
        <div className="absolute inset-2 rounded-t-full border border-gold/20" />
        <LotusMandala className="absolute top-[38%] left-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2 opacity-70" />
      </div>
      {/* lower panel */}
      <div className="absolute inset-x-[14%] bottom-[8%] h-[30%] border border-gold/40">
        <div className="absolute inset-2 border border-gold/20" />
        <div className="muggu absolute inset-4 opacity-40" />
      </div>
      {/* brass studs along the meeting edge */}
      <div
        className={`absolute inset-y-[6%] hidden w-2 md:block ${left ? "right-[6px]" : "left-[6px]"}`}
        style={{
          backgroundImage: "radial-gradient(circle, #f1dca0 0 1.4px, #8c6a2e 2.2px, transparent 2.8px)",
          backgroundSize: "8px 26px",
          // the studs give way where the seal and the names sit
          maskImage: "linear-gradient(to bottom, #000 0 14%, transparent 20% 82%, #000 88%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 0 14%, transparent 20% 82%, #000 88%)",
        }}
      />
    </motion.div>
  );
}
