"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { Monogram } from "@/components/Monogram";
import { wedding } from "@/lib/wedding";
import { useExperience } from "./ExperienceProvider";
import { TELUGU_NUMERALS } from "./primitives";

const CHAPTERS = [
  { id: "invocation", label: "Welcome", n: 0 },
  { id: "shloka", label: "The Invocation", n: 1 },
  { id: "families", label: "Two Families", n: 2 },
  { id: "muhurtham", label: "The Moment", n: 3 },
  { id: "rites", label: "The Rites", n: 4 },
  { id: "celebrations", label: "The Celebrations", n: 5 },
  { id: "patrika", label: "The Patrika", n: 6 },
  { id: "blessings", label: "With Blessings", n: 7 },
  { id: "finale", label: "Akshintalu", n: 8 },
];

/** Everything that floats above the story: progress, chapters, music. */
export function Chrome() {
  const { opened } = useExperience();
  const [active, setActive] = useState("invocation");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const pastHero = active !== "invocation";
  const dark = ["shloka", "muhurtham", "patrika", "finale"].includes(active);

  return (
    <AnimatePresence>
      {opened && (
        <motion.div key="chrome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 2.6 }}>
          {/* reading progress, a single gold hairline */}
          <motion.div aria-hidden className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-gold-dark via-gold-light to-gold" style={{ scaleX: progress }} />

          {/* home seal */}
          <AnimatePresence>
            {pastHero && (
              <motion.a
                href="#invocation"
                aria-label="Back to the beginning"
                className="fixed top-3 left-3 z-50 grid h-12 w-12 place-items-center rounded-full bg-maroon/90 shadow-[0_6px_20px_-6px_rgba(0,0,0,.5)] ring-1 ring-gold/40 backdrop-blur-sm md:top-5 md:left-5 md:h-14 md:w-14"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <Monogram className="h-[86%] w-[86%]" title="" />
              </motion.a>
            )}
          </AnimatePresence>

          {/* chapter rail, desktop only */}
          <nav aria-label="Chapters" className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 lg:block">
            <ul className="flex flex-col items-end gap-3">
              {CHAPTERS.map((c) => {
                const on = c.id === active;
                return (
                  <li key={c.id}>
                    <a href={`#${c.id}`} className="group flex items-center gap-3" aria-current={on ? "true" : undefined}>
                      <span
                        className={`eyebrow pointer-events-none text-[0.58rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                          dark ? "text-gold-light" : "text-burgundy"
                        }`}
                      >
                        {c.label}
                      </span>
                      <span
                        className={`te-display grid w-6 place-items-center text-sm transition-all duration-500 ${
                          on ? "scale-125 text-gold" : dark ? "text-ivory/35" : "text-burgundy/35"
                        }`}
                      >
                        {c.n === 0 || c.n === 8 ? <span className="block h-1.5 w-1.5 rotate-45 bg-current" /> : TELUGU_NUMERALS[c.n]}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <MusicControl />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MusicControl() {
  const { playing, muted, audioAvailable, togglePlay, toggleMute } = useExperience();
  if (!audioAvailable) return null;
  const sounding = playing && !muted;
  return (
    <div
      className="fixed right-3 z-50 flex items-center gap-2 md:right-5"
      style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <button
        type="button"
        onClick={toggleMute}
        className="grid h-10 w-10 place-items-center rounded-full bg-maroon/85 text-gold-light ring-1 ring-gold/35 backdrop-blur-sm transition hover:ring-gold/70"
        aria-label={muted ? "Unmute music" : "Mute music"}
        aria-pressed={muted}
      >
        {muted ? <VolumeX className="h-4 w-4" strokeWidth={1.5} /> : <Volume2 className="h-4 w-4" strokeWidth={1.5} />}
      </button>
      <button
        type="button"
        onClick={togglePlay}
        className="relative grid h-12 w-12 place-items-center rounded-full bg-maroon/90 ring-1 ring-gold/50 backdrop-blur-sm transition hover:ring-gold"
        aria-label={playing ? "Pause music" : "Play music"}
        aria-pressed={playing}
        title={wedding.music.title}
      >
        {sounding && <span aria-hidden className="absolute inset-0 animate-ping rounded-full ring-1 ring-gold/30 [animation-duration:3s]" />}
        <span aria-hidden className="flex h-4 items-end gap-[3px]">
          {[0.55, 1, 0.7, 0.85].map((h, i) => (
            <motion.span
              key={i}
              className="block w-[2px] rounded-full bg-gold-light"
              style={{ height: `${h * 100}%`, originY: 1 }}
              animate={sounding ? { scaleY: [h, 1, h * 0.5, 0.9, h] } : { scaleY: 0.25 }}
              transition={sounding ? { duration: 1.6 + i * 0.25, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
            />
          ))}
        </span>
      </button>
    </div>
  );
}
