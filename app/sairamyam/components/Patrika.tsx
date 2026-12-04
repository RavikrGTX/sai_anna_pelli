"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Download, Expand, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { wedding } from "../lib/wedding";
import { ChapterMark, Reveal } from "./primitives";

type Side = "telugu" | "english";

/**
 * The printed card itself — the real artefact the family chose, kept exactly as
 * it is. Both sides rest on the table; tap to bring the other to the top.
 */
export function Patrika() {
  const [front, setFront] = useState<Side>("telugu");
  const [zoom, setZoom] = useState(false);
  const back: Side = front === "telugu" ? "english" : "telugu";
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (zoom && !d.open) d.showModal();
    if (!zoom && d.open) d.close();
  }, [zoom]);

  const card = wedding.card[front];

  return (
    <section id="patrika" className="velvet relative overflow-hidden px-6 py-28 md:py-36" aria-labelledby="patrika-title">
      <div className="muggu absolute inset-0 opacity-[0.06]" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1fr_1.1fr] md:gap-20">
        <div className="text-center md:text-left">
          <ChapterMark n={6} label="The Patrika" labelTe="శుభ పత్రిక" dark className="md:items-start" />
          <Reveal className="mt-8">
            <h2 id="patrika-title" className="font-display text-[2rem] leading-tight md:text-5xl">
              The <span className="foil foil-shadow-dark italic">card</span>
            </h2>
          </Reveal>

          <Reveal delay={0.15} className="mt-9 flex flex-col items-center gap-6 md:items-start">
            <div role="tablist" aria-label="Card side" className="inline-flex border border-gold/40 p-1">
              {(["telugu", "english"] as const).map((s) => (
                <button
                  key={s}
                  role="tab"
                  aria-selected={front === s}
                  onClick={() => setFront(s)}
                  className={`min-h-11 px-5 py-2 transition-colors duration-500 ${
                    front === s ? "bg-gold text-maroon" : "text-gold-light/80 hover:text-gold-light"
                  }`}
                >
                  {s === "telugu" ? (
                    <span lang="te" className="te text-[0.95rem]">
                      తెలుగు
                    </span>
                  ) : (
                    <span className="font-sans text-[0.7rem] tracking-[0.22em] uppercase">English</span>
                  )}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
              <button type="button" className="btn-gold whitespace-nowrap" onClick={() => setZoom(true)}>
                <Expand className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                View full card
              </button>
              <a className="btn-line whitespace-nowrap text-gold-light" href={card.src} download={`sai-kumar-ramya-patrika-${front}.jpg`}>
                <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                Download
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal y={50} className="relative mx-auto aspect-[1400/1930] w-[min(78vw,460px)]">
          {/* the card underneath */}
          <motion.button
            type="button"
            onClick={() => setFront(back)}
            aria-label={`Show the ${back} side`}
            className="absolute inset-0"
            animate={{ rotate: 7, x: 26, y: 12 }}
            transition={{ type: "spring", stiffness: 70, damping: 16 }}
          >
            <CardImage side={back} className="opacity-80 brightness-[.7]" />
          </motion.button>
          {/* the card on top */}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.button
              key={front}
              type="button"
              onClick={() => setZoom(true)}
              aria-label="View the card full size"
              className="absolute inset-0"
              initial={{ rotate: 7, x: 26, y: 12, opacity: 0.6 }}
              animate={{ rotate: -3, x: 0, y: 0, opacity: 1 }}
              exit={{ rotate: 12, x: 60, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 70, damping: 16 }}
              whileHover={{ rotate: -1.5, y: -6 }}
            >
              <CardImage side={front} />
            </motion.button>
          </AnimatePresence>
        </Reveal>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setZoom(false)}
        onClick={(e) => e.target === e.currentTarget && setZoom(false)}
        className="m-0 h-full max-h-none w-full max-w-none bg-maroon-deep/95 p-0 backdrop:bg-black/70"
        aria-label="Invitation card, full size"
      >
        <div className="flex h-full w-full items-start justify-center overflow-auto p-4 md:p-10">
          <Image
            src={card.src}
            alt={card.alt}
            width={card.width}
            height={card.height}
            sizes="(min-width: 768px) 900px, 100vw"
            className="h-auto w-full max-w-[900px] shadow-2xl"
          />
        </div>
        <button
          type="button"
          onClick={() => setZoom(false)}
          className="fixed top-4 right-4 grid h-12 w-12 place-items-center rounded-full border border-gold/50 bg-maroon text-gold-light"
          aria-label="Close"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </dialog>
    </section>
  );
}

function CardImage({ side, className = "" }: { side: Side; className?: string }) {
  const c = wedding.card[side];
  return (
    <span className={`block h-full w-full bg-ivory p-[3%] shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)] ${className}`}>
      <Image
        src={c.src}
        alt={c.alt}
        width={c.width}
        height={c.height}
        sizes="(min-width: 768px) 460px, 78vw"
        className="h-full w-full object-cover"
      />
    </span>
  );
}
