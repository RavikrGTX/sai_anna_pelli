import { coupleLine, mapsUrl, type WeddingEvent } from "./wedding";

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

/** Builds an .ics file for one event and hands it to the browser. */
export function downloadIcs(event: WeddingEvent) {
  const start = new Date(event.start);
  const end = new Date(start.getTime() + event.calendarHours * 3600_000);
  const location = `${event.venue}, ${event.address.join(", ")}`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ramya & Sai Kumar//Wedding//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${event.id}-20261213@ramya-sai-wedding`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${event.title} · ${coupleLine}`,
    `LOCATION:${location.replace(/,/g, "\\,")}`,
    `DESCRIPTION:${event.dayLabel}\\, ${event.dateLabel} · ${event.timeLabel}${event.note ? ` · ${event.note}` : ""}\\n${mapsUrl(event.mapsQuery)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT3H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${event.title} · ${coupleLine}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${event.id}-ramya-sai-kumar.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
