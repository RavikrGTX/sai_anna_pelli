"use client";

import { Corner, Divider, Paisley } from "@/components/ornaments";
import { wedding } from "@/lib/wedding";
import { ChapterMark, Reveal } from "./primitives";

/** The hosts, and the circle of family whose compliments close the card. */
export function Blessings() {
  const { invitedBy, compliments } = wedding;
  return (
    <section id="blessings" className="paper relative px-6 py-28 md:py-40" aria-labelledby="blessings-title">
      <div className="patrika-frame relative mx-auto max-w-3xl px-6 py-16 text-center md:px-16 md:py-20">
        <Corner className="absolute top-0 left-0 w-14 md:w-20" />
        <Corner className="absolute top-0 right-0 w-14 -scale-x-100 md:w-20" />
        <Corner className="absolute bottom-0 left-0 w-14 -scale-y-100 md:w-20" />
        <Corner className="absolute right-0 bottom-0 w-14 -scale-100 md:w-20" />

        <ChapterMark n={7} label="With Blessings" labelTe="ఆశీస్సులతో" />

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
              Sangani Anjamma
            </span>
            <span className="my-1 block font-serif text-2xl text-rose italic">&amp;</span>
            <span className="foil foil-shadow block font-display text-[2rem] leading-tight md:text-5xl">Venkatesham</span>
          </h2>
          <p lang="te" className="te mt-4 text-base text-burgundy">
            {invitedBy.namesTe}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <Divider className="mx-auto w-52" />
          <p className="eyebrow mt-8 text-gold-dark">{compliments.label}</p>
          <ul className="mt-6 space-y-4">
            {compliments.names.map((n) => (
              <li key={n.en} className="flex flex-col items-center">
                <span className="font-display text-lg text-ink md:text-xl">{n.en}</span>
                <span lang="te" className="te text-sm text-ink/50">
                  {n.te}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center justify-center gap-3 font-serif text-xl text-burgundy italic">
            <Paisley className="h-4 w-3 -scale-x-100" />
            {compliments.closing}
            <span lang="te" className="te text-sm not-italic text-burgundy/60">
              · {compliments.closingTe}
            </span>
            <Paisley className="h-4 w-3" />
          </p>
        </Reveal>
      </div>
    </section>
  );
}
