"use client";

import { CalendarPlus, MapPin } from "lucide-react";
import { Divider, MorningSun, NightSky } from "@/components/ornaments";
import { downloadIcs } from "@/lib/calendar";
import { directionsUrl, wedding, type WeddingEvent } from "@/lib/wedding";
import { ChapterMark, Reveal } from "./primitives";

/**
 * Two days, two lights. The kalyanam belongs to the morning; the reception to the
 * night. The panels are lit accordingly — ivory sun, maroon moon.
 */
export function Celebrations() {
  return (
    <section id="celebrations" className="relative" aria-labelledby="celebrations-title">
      <div className="paper px-6 pt-28 pb-14 text-center md:pt-36" style={{ backgroundImage: "none" }}>
        <ChapterMark n={5} label="The Celebrations" labelTe="వేడుకలు" />
        <Reveal>
          <h2 id="celebrations-title" className="mt-8 font-display text-[2rem] leading-tight text-burgundy md:text-5xl">
            Morning vows, <span className="foil foil-shadow italic">evening lights</span>
          </h2>
        </Reveal>
      </div>
      <div className="grid md:grid-cols-2">
        {wedding.events.map((e) => (
          <EventPanel key={e.id} event={e} />
        ))}
      </div>
    </section>
  );
}

function EventPanel({ event }: { event: WeddingEvent }) {
  const night = event.kind === "night";
  const [day, ...rest] = event.dateLabel.split(" ");
  const Art = night ? NightSky : MorningSun;

  return (
    <article
      className={`relative flex min-h-[88svh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center md:min-h-[96vh] ${
        night ? "velvet" : "paper"
      }`}
      aria-labelledby={`${event.id}-title`}
    >
      {night ? (
        <div className="muggu absolute inset-0 opacity-[0.07]" aria-hidden />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "radial-gradient(60% 45% at 50% 18%, rgba(241,220,160,.55), transparent 70%)" }}
        />
      )}

      <Reveal className="relative flex flex-col items-center">
        <Art className="h-20 w-20 md:h-24 md:w-24" aria-hidden />
        <p lang="te" className={`te-display mt-5 text-2xl ${night ? "text-gold-light" : "text-burgundy"}`}>
          {event.titleTe}
        </p>
        <h3 id={`${event.id}-title`} className={`eyebrow mt-1 ${night ? "text-gold-gloss" : "text-gold-dark"}`}>
          {event.title}
        </h3>
      </Reveal>

      <Reveal delay={0.15} className="relative mt-8 flex flex-col items-center">
        <span className={`font-sans text-[0.7rem] tracking-[0.35em] uppercase ${night ? "text-ivory/70" : "text-burgundy/70"}`}>
          {event.dayLabel}
        </span>
        <span className="font-display text-[7.5rem] leading-[0.95] md:text-[10rem]">
          <span className={`foil ${night ? "foil-shadow-dark" : "foil-shadow"}`}>{day}</span>
        </span>
        <span className={`font-serif text-2xl italic ${night ? "text-ivory" : "text-burgundy"}`}>{rest.join(" ")}</span>
        <span className={`mt-4 font-display text-xl ${night ? "text-gold-light" : "text-ink"}`}>
          {event.timeLabel}
          {event.note && <span className="text-gold-dark"> · {event.note}</span>}
        </span>
        <span lang="te" className={`te mt-1 text-sm ${night ? "text-ivory/50" : "text-ink/50"}`}>
          {event.dayLabelTe} · {event.dateTe} · {event.timeTe}
        </span>
      </Reveal>

      <Reveal delay={0.3} className="relative mt-10 flex flex-col items-center">
        <Divider className="w-44" />
        <p className={`mt-6 font-display text-2xl md:text-3xl ${night ? "text-ivory" : "text-burgundy"}`}>{event.venue}</p>
        <p className={`mt-2 font-serif text-lg ${night ? "text-ivory/70" : "text-ink/70"}`}>{event.address.join(", ")}</p>
        <p lang="te" className={`te mt-1 text-sm ${night ? "text-ivory/45" : "text-ink/45"}`}>
          {event.venueTe}, {event.addressTe.join(", ")}
        </p>

        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row">
          <a className="btn-gold" href={directionsUrl(event.mapsQuery)} target="_blank" rel="noopener noreferrer">
            <MapPin className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            Directions
          </a>
          <button
            type="button"
            className={`btn-line ${night ? "text-gold-light" : "text-burgundy"}`}
            onClick={() => downloadIcs(event)}
          >
            <CalendarPlus className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            Save the date
          </button>
        </div>
      </Reveal>
    </article>
  );
}
