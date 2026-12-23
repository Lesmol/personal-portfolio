"use client";

import { useSyncExternalStore } from "react";

// The New Year banner's words change with the date (South African time):
//   27-31 Dec  before - the countdown
//   1 Jan      the day - Happy New Year
//   2-3 Jan    after   - settling into the new year
// Read on the client so a statically built page never shows stale text. The
// snapshot is a string so React can compare it; the server snapshot is the
// "day" wording with no year, so hydration matches.

const subscribe = () => () => {};

function snapshot(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Johannesburg",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const [y, m, d] = [get("year"), get("month"), get("day")];
  if (m === 12) return `before|${31 - d}|${y + 1}`;
  if (d === 1) return `day|0|${y}`;
  return `after|${d}|${y}`;
}

export default function NewYearCopy() {
  const snap = useSyncExternalStore(subscribe, snapshot, () => "day|0|");
  const [phase, n, year] = snap.split("|");
  const left = Number(n);

  let eyebrow: string;
  let title: string;
  let sub: string;
  let hint: string;

  if (phase === "before") {
    eyebrow =
      left === 0 ? "Tonight's the night" : `${left} ${left === 1 ? "sleep" : "sleeps"} to go`;
    title = `Nearly ${year}!`;
    sub = "Last deploy of the year? Please don't. Go home and watch the fireworks.";
    hint = "Tap anywhere to start the party early";
  } else if (phase === "after") {
    eyebrow = `Day ${n} of ${year}`;
    title = `Welcome to ${year}!`;
    sub = "Resolutions loading... 3% complete. Same energy, new commits.";
    hint = "The fireworks are still on. Tap anywhere.";
  } else {
    eyebrow = `Cheers to ${year}`;
    title = "Happy New Year!";
    sub = "May your builds be green and your deploys boring.";
    hint = "Tap anywhere for fireworks";
  }

  return (
    <>
      <p data-ny="eyebrow" className="mb-4 font-mono text-[13px] text-accent">
        {eyebrow}
      </p>
      <h2
        id="new-year-heading"
        data-ny="title"
        className="glitter-text pb-2 font-display text-[clamp(52px,12vw,140px)] leading-[0.95] font-bold tracking-[-0.03em]"
      >
        {title}
      </h2>
      <p data-ny="sub" className="mx-auto mt-5 max-w-[48ch] text-lg text-soft md:text-xl">
        {sub}
      </p>
      <p data-ny="hint" className="mt-3 font-mono text-xs text-muted">
        {hint}
      </p>
    </>
  );
}
