"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Link2, Share2 } from "lucide-react";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";

const noop = () => () => {};
import { Monogram } from "@/components/Monogram";
import { Deepam, Toranam } from "@/components/ornaments";
import { coupleLine, wedding } from "@/lib/wedding";
import { CoupleTag, Reveal } from "./primitives";
import { CouplePortraits } from "./CouplePortraits";

type Grain = { id: number; x: number; drift: number; rot: number; dur: number; delay: number; kind: "rice" | "petal" | "kumkum"; size: number };

/**
 * The ending is a gesture, not a footer. At a Telugu wedding every guest blesses
 * the couple with akshintalu — turmeric rice — and the lamp is kept burning.
 * Guests who cannot travel can still shower them here, then pass the invitation on.
 */
export function Finale() {
  const reduce = useReducedMotion();
  const [grains, setGrains] = useState<Grain[]>([]);
  const [showered, setShowered] = useState(false);
  const [fall, setFall] = useState(900);
  const seq = useRef(0);
  const stage = useRef<HTMLDivElement>(null);

  const pour = useCallback(
    (count: number) => {
      if (stage.current) setFall(stage.current.offsetHeight + 40);
      const batch: Grain[] = Array.from({ length: count }, () => {
        const r = Math.random();
        return {
          id: seq.current++,
          x: 4 + Math.random() * 92,
          drift: (Math.random() - 0.5) * 60,
          rot: (Math.random() - 0.5) * 720,
          dur: 2.2 + Math.random() * 1.8,
          delay: Math.random() * 0.9,
          kind: r < 0.72 ? "rice" : r < 0.9 ? "petal" : "kumkum",
          size: 0.8 + Math.random() * 0.6,
        };
      });
      setGrains((g) => [...g.slice(-140), ...batch]);
    },
    [],
  );

  const shower = useCallback(() => {
    pour(reduce ? 18 : 60);
    setShowered(true);
  }, [pour, reduce]);

  const retire = (id: number) => setGrains((g) => g.filter((x) => x.id !== id));

  return (
    <section id="finale" className="velvet relative overflow-hidden px-6 pt-16 pb-14 text-center" aria-labelledby="finale-title">
      <Toranam units={14} className="pointer-events-none absolute inset-x-0 top-0 h-16 w-[140%] max-w-none md:h-24 md:w-full" />
      <div className="muggu absolute inset-0 opacity-[0.06]" aria-hidden />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center pt-20 md:pt-28">
        <Reveal className="flex flex-col items-center">
          <p lang="te" className="te-display text-xl text-gold-light/80">
            అక్షింతలు
          </p>
          <h2 id="finale-title" className="mt-3 font-display text-[2rem] leading-tight md:text-5xl">
            Bless them, <span className="foil foil-shadow-dark italic">from wherever you are</span>
          </h2>
        </Reveal>

        <div ref={stage} className="relative mt-10 flex w-full flex-col items-center">
          {/* falling akshintalu — they pour from the lamp onto the couple */}
          <div aria-hidden className="pointer-events-none absolute inset-x-[-1.5rem] top-0 bottom-[-2.5rem] z-20 overflow-hidden">
            {grains.map((g) => (
              <motion.span
                key={g.id}
                className="absolute top-0 block"
                style={{ left: `${g.x}%` }}
                initial={{ y: 40, x: 0, rotate: 0, opacity: 0 }}
                animate={{ y: fall, x: g.drift, rotate: g.rot, opacity: [0, 1, 1, 0] }}
                transition={{ duration: g.dur, delay: g.delay, ease: [0.3, 0.1, 0.6, 1], opacity: { duration: g.dur, delay: g.delay, times: [0, 0.08, 0.85, 1] } }}
                onAnimationComplete={() => retire(g.id)}
              >
                <GrainShape kind={g.kind} size={g.size} />
              </motion.span>
            ))}
          </div>

          <Reveal delay={0.15} className="relative flex flex-col items-center">
            <Deepam className="h-48 w-28 md:h-56 md:w-32" title="A lit brass deepam" />
            <button type="button" onClick={shower} className="btn-gold mt-6">
              Shower akshintalu
            </button>
            <AnimatePresence>
              {showered && (
                <motion.p
                  lang="te"
                  className="te mt-4 text-base text-gold-light"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  శుభమస్తు · <span className="font-serif italic">may it be auspicious</span>
                </motion.p>
              )}
            </AnimatePresence>
          </Reveal>

          <CouplePortraits onArrive={() => !reduce && pour(28)} />
        </div>

        <Share />

        <Reveal className="mt-24 flex flex-col items-center">
          <Monogram className="h-24 w-24" title="" />
          <p className="mt-5 font-serif text-2xl italic">
            <span className="foil foil-shadow-dark">{coupleLine}</span>
          </p>
          <CoupleTag dark size="sm" className="mt-4" />
          <p className="eyebrow mt-4 text-gold-gloss/70">13 · XII · MMXXVI</p>
          <p lang="te" className="te mt-6 text-sm text-ivory/45">
            {wedding.blessings.map((b) => b.te).join(" · ")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function GrainShape({ kind, size }: { kind: Grain["kind"]; size: number }) {
  if (kind === "rice")
    return (
      <svg width={10 * size} height={5 * size} viewBox="0 0 10 5">
        <ellipse cx="5" cy="2.5" rx="4.6" ry="2" fill="url(#brass)" />
      </svg>
    );
  const fill = kind === "petal" ? "#c58c87" : "#a8162f";
  return (
    <svg width={13 * size} height={13 * size} viewBox="0 0 12 12">
      <path d="M6 0C10 3 10 8 6 12C2 8 2 3 6 0Z" fill={fill} opacity=".9" />
    </svg>
  );
}

function shareText(url: string) {
  const [k, r] = wedding.events;
  return [
    wedding.blessings.map((b) => b.en).join(" · "),
    "",
    "You are warmly invited to the wedding of",
    `${wedding.groom.honorific} ${wedding.groom.name} & ${wedding.bride.honorific} ${wedding.bride.name}`,
    "",
    `Sumuhurtham: ${k.dayLabel}, ${k.dateLabel}, ${k.timeLabel} (${k.note})`,
    `${k.venue}, ${k.address.join(", ")}`,
    "",
    `Reception: ${r.dayLabel}, ${r.dateLabel}, ${r.timeLabel}`,
    `${r.venue}, ${r.address.join(", ")}`,
    "",
    `#${wedding.hashtag}`,
    url,
  ].join("\n");
}

function Share() {
  const [copied, setCopied] = useState(false);
  const canShare = useSyncExternalStore(noop, () => typeof navigator.share === "function", () => false);

  const url = () => window.location.origin + window.location.pathname;

  const whatsapp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText(url()))}`, "_blank", "noopener,noreferrer");
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked — nothing to do */
    }
  };
  const native = () => {
    navigator.share?.({ title: `${coupleLine} · Wedding Invitation`, text: shareText(""), url: url() }).catch(() => {});
  };

  return (
    <Reveal className="mt-20 w-full">
      <div className="rule-gold mx-auto w-40" />
      <p className="eyebrow mt-8 text-gold-gloss">Pass the invitation on</p>
      <p lang="te" className="te mt-1 text-sm text-ivory/50">
        ఆహ్వానాన్ని పంచుకోండి
      </p>
      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button type="button" onClick={whatsapp} className="btn-gold w-full sm:w-auto">
          <WhatsAppGlyph />
          Share on WhatsApp
        </button>
        <button type="button" onClick={copy} className="btn-line w-full text-gold-light sm:w-auto" aria-live="polite">
          {copied ? <Check className="h-4 w-4" strokeWidth={1.5} aria-hidden /> : <Link2 className="h-4 w-4" strokeWidth={1.5} aria-hidden />}
          {copied ? "Link copied" : "Copy link"}
        </button>
        {canShare && (
          <button type="button" onClick={native} className="btn-line w-full text-gold-light sm:w-auto">
            <Share2 className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            More
          </button>
        )}
      </div>
    </Reveal>
  );
}

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3Z" />
    </svg>
  );
}
