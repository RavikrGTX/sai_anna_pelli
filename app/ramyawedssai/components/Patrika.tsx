"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Download, Expand, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { wedding } from "../lib/wedding";
import { ChapterMark, Reveal } from "./primitives";

/**
 * The printed card itself — the real artefact the family chose, kept exactly as it
 * is. The bride's family printed one side, in Telugu; it rests on its envelope.
 */
export function Patrika() {
  const [zoom, setZoom] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const card = wedding.card;

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (zoom && !d.open) d.showModal();
    if (!zoom && d.open) d.close();
  }, [zoom]);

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
            <p lang="te" className="te mt-3 text-base text-ivory/60">
              వధువు కుటుంబం వారి శుభ పత్రిక
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-9 flex flex-wrap justify-center gap-3 md:justify-start">
            <button type="button" className="btn-gold whitespace-nowrap" onClick={() => setZoom(true)}>
              <Expand className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              View full card
            </button>
            <a className="btn-line whitespace-nowrap text-gold-light" href={card.src} download="ramya-sai-kumar-patrika.jpg">
              <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              Download
            </a>
          </Reveal>
        </div>

        <Reveal y={50} className="relative mx-auto w-[min(78vw,460px)]" style={{ aspectRatio: `${card.width} / ${card.height}` }}>
          {/* the envelope underneath */}
          <div
            aria-hidden
            className="absolute inset-0 border border-gold/40 bg-gradient-to-br from-gold-light via-gold-gloss to-gold-dark opacity-80 shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)]"
            style={{ transform: "rotate(6deg) translate(22px, 12px)" }}
          />
          {/* the card on top */}
          <motion.button
            type="button"
            onClick={() => setZoom(true)}
            aria-label="View the card full size"
            className="absolute inset-0"
            initial={{ rotate: 0 }}
            animate={{ rotate: -3 }}
            transition={{ type: "spring", stiffness: 70, damping: 16 }}
            whileHover={{ rotate: -1.5, y: -6 }}
          >
            <span className="block h-full w-full bg-ivory p-[3%] shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)]">
              <Image
                src={card.src}
                alt={card.alt}
                width={card.width}
                height={card.height}
                sizes="(min-width: 768px) 460px, 78vw"
                className="h-full w-full object-cover"
              />
            </span>
          </motion.button>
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
