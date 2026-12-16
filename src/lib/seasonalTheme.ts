/**
 * Seasonal theme picker. No toggle: the date decides.
 *
 * Dates are evaluated in South African time (Africa/Johannesburg, UTC+2, no DST),
 * so a visitor in London on 31 Dec 23:30 UTC still sees SA's 1 Jan.
 *
 * getSeasonalTheme is deliberately self-contained (no outside references) so it
 * can be stringified into an inline <head> script. That matters on a statically
 * generated / CDN-cached site: a server-set theme would freeze at build time.
 */

export type ThemeId = "default" | "womens" | "christmas" | "new-year" | "valentines";

export function getSeasonalTheme(now: Date = new Date()): ThemeId {
  // --- Date in SAST -------------------------------------------------------
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Johannesburg",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  const m = get("month");
  const d = get("day");

  // month*100 + day sorts correctly within a year
  const md = m * 100 + d;
  const inRange = (from: number, to: number) =>
    from <= to ? md >= from && md <= to : md >= from || md <= to; // wraps year end

  // --- Fixed-date windows --------------------------------------------------
  if (inRange(805, 810)) return "womens"; //       9 Aug
  if (inRange(1201, 1226)) return "christmas"; //  incl. Day of Goodwill (26 Dec)
  if (inRange(1227, 103)) return "new-year"; //    27 Dec - 3 Jan
  if (inRange(210, 215)) return "valentines"; //   14 Feb

  return "default";
}

/** Paste into <head> so the theme is set before first paint (no flash). */
export const themeInitScript = `(function(){try{var t=(${getSeasonalTheme.toString()})();document.documentElement.setAttribute('data-theme',t)}catch(e){}})()`;
