/**
 * Posters for holidays and observances, shown on /observances.
 *
 * A poster is featured from `start` to `end` (inclusive, Eastern time), then
 * moves to the Past observances section. Drop the image in
 * public/images/observances and add an entry here.
 */
export interface Observance {
  id: string;
  /** e.g. "Native American Heritage Month" */
  title: string;
  /** Shown under the title, e.g. "November 2026" or "Thursday, November 26, 2026". */
  when: string;
  /** First and last day it is featured (YYYY-MM-DD). */
  start: string;
  end: string;
  image: string;
  width: number;
  height: number;
  /** Describes the poster for screen readers, including any text on it. */
  alt: string;
  /** Optional short message from the chapter, shown with the poster. */
  message?: string;
}

export const observances: Observance[] = [];

function todayEastern(now: Date) {
  return now.toLocaleDateString("en-CA", { timeZone: "America/New_York" });
}

/** Observances happening now, soonest-ending first. */
export function currentObservances(now: Date = new Date()): Observance[] {
  const today = todayEastern(now);
  return observances
    .filter((o) => o.start <= today && today <= o.end)
    .sort((a, b) => a.end.localeCompare(b.end));
}

/** Observances that have ended, most recent first. */
export function pastObservances(now: Date = new Date()): Observance[] {
  const today = todayEastern(now);
  return observances.filter((o) => o.end < today).sort((a, b) => b.end.localeCompare(a.end));
}
