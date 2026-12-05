"use client";

import { Corner } from "./ornaments";
import { wedding } from "../lib/wedding";
import { ChapterMark, Reveal } from "./primitives";

/** The elders whose blessings the card carries, and the hosts who invite the guests. */
export function Blessings() {
  const { elders, invitedBy } = wedding;
  return (
    <section id="blessings" className="paper relative px-6 py-28 md:py-40" aria-labelledby="blessings-title">
      <div className="patrika-frame relative mx-auto max-w-3xl px-6 py-16 text-center md:px-16 md:py-20">
        <Corner className="absolute top-0 left-0 w-14 md:w-20" />
        <Corner className="absolute top-0 right-0 w-14 -scale-x-100 md:w-20" />
        <Corner className="absolute bottom-0 left-0 w-14 -scale-y-100 md:w-20" />
        <Corner className="absolute right-0 bottom-0 w-14 -scale-100 md:w-20" />

        <ChapterMark n={7} label="With Blessings" labelTe="ఆశీస్సులతో" />

        {/* the card's opening dedication to the grandparents */}
        <Reveal className="mt-10">
          <p className="eyebrow text-gold-dark">{elders.label}</p>
          <p className="mt-3 font-display text-xl leading-snug text-burgundy md:text-2xl">{elders.names}</p>
          <p lang="te" className="te mt-2 text-base text-burgundy/80 md:text-lg">
            {elders.namesTe}
          </p>
          <div className="rule-gold mx-auto mt-10 w-28" />
        </Reveal>

        <Reveal className="mt-10">
          <p lang="te" className="te mx-auto max-w-2xl text-[1.02rem] leading-[2.05] text-burgundy/85 md:text-lg">
            {wedding.inviteTe}
          </p>
          <p className="mx-auto mt-5 max-w-xl font-serif text-lg leading-relaxed text-ink/65 italic md:text-xl">
            Come with your family, bless the newly-weds, and stay to share a meal and tambulam with us.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <p lang="te" className="te text-sm text-gold-dark">
            {invitedBy.labelTe}
          </p>
          <p className="eyebrow mt-1 text-gold-dark">{invitedBy.label}</p>
          <h2 id="blessings-title" className="mt-5">
            <span className="block font-serif text-lg text-burgundy/80 italic">Smt. &amp; Sri</span>
            <span className="foil foil-shadow mt-1 block font-display text-[2rem] leading-tight md:text-5xl">
              {invitedBy.lines[0]}
            </span>
            <span className="my-1 block font-serif text-2xl text-rose italic">&amp;</span>
            <span className="foil foil-shadow block font-display text-[2rem] leading-tight md:text-5xl">{invitedBy.lines[1]}</span>
          </h2>
          <p lang="te" className="te mt-4 text-base text-burgundy">
            {invitedBy.namesTe}
          </p>
        </Reveal>

      </div>
    </section>
  );
}
