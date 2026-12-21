"use client";

import { useSyncExternalStore } from "react";

/** A demo countdown: always 47 days away, ticking down to midnight, so it is never "over". */
const DEMO_DAYS = 47;

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}
const nowInSeconds = () => Math.floor(Date.now() / 1000);
const onServer = () => null;

export function Countdown({ className, unitClassName }: { className?: string; unitClassName?: string }) {
  const now = useSyncExternalStore(subscribe, nowInSeconds, onServer);

  let parts: [string, string][] = [
    [String(DEMO_DAYS), "days"],
    ["--", "hrs"],
    ["--", "min"],
    ["--", "sec"],
  ];
  if (now !== null) {
    const d = new Date(now * 1000);
    const left = 86400 - (d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds());
    const pad = (n: number) => String(n).padStart(2, "0");
    parts = [
      [String(DEMO_DAYS), "days"],
      [pad(Math.floor(left / 3600)), "hrs"],
      [pad(Math.floor((left % 3600) / 60)), "min"],
      [pad(left % 60), "sec"],
    ];
  }

  return (
    <div className={className} role="timer" aria-label={`${DEMO_DAYS} days to go`}>
      {parts.map(([value, label]) => (
        <span key={label} className={unitClassName}>
          <b suppressHydrationWarning>{value}</b>
          <small>{label}</small>
        </span>
      ))}
    </div>
  );
}
