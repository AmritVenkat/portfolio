"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/site";

const MINUTE = 60_000;

function subscribe(update: () => void) {
  const id = setInterval(update, 5_000);
  return () => clearInterval(id);
}

/** Minutes that a time zone is ahead of UTC at a given moment. */
function offsetOf(date: Date, timeZone?: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone,
      dateStyle: "short",
      timeStyle: "medium",
    })
      .formatToParts(date)
      .map(({ type, value }) => [type, Number(value)]),
  );
  const wall = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
  return Math.round((wall - Math.floor(date.getTime() / MINUTE) * MINUTE) / MINUTE);
}

export function LocalTime() {
  const minute = useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / MINUTE),
    () => null,
  );
  // Holds its space until the browser's clock is known.
  if (minute === null) return <p className="h-5" />;

  const now = new Date(minute * MINUTE);
  const time = now.toLocaleTimeString("en-US", {
    timeZone: site.timeZone,
    hour: "numeric",
    minute: "2-digit",
  });
  const hours = (offsetOf(now, site.timeZone) - offsetOf(now)) / 60;
  const gap = Number(Math.abs(hours).toFixed(2));
  const compared =
    hours === 0 ? "same time as you" : `${gap}h ${hours > 0 ? "ahead of" : "behind"} you`;

  return (
    <p className="h-5 text-sm text-soft">
      {time.toLowerCase()} <span className="text-dim">{`// ${compared}`}</span>
    </p>
  );
}
