/**
 * Observances & Holidays shown on /observances, from the chapter's content
 * calendar (NCMA_MetroMD_Content_Calendar_2026-2027).
 *
 * Only observances happening today are shown: a month-long or multi-day one
 * from `start` to `end`, a single-day one on that day (Eastern time). Nothing
 * upcoming or past is listed, except entries marked `pinned`, which stay up
 * permanently.
 *
 * To show a poster, put the image in public/images/observances and add a
 * `poster` to that entry; without one, the observance shows as a dated card.
 * Chapter events from the calendar are left out (they live on /events).
 */
export interface Observance {
  id: string;
  title: string;
  /** First and last day (YYYY-MM-DD); the same for a single-day observance. */
  start: string;
  end: string;
  category: string;
  federalHoliday?: boolean;
  /** Shown to readers, e.g. "Begins at sundown Dec 4". */
  note?: string;
  poster?: {
    image: string;
    width: number;
    height: number;
    /** Describes the poster for screen readers, including any text on it. */
    alt: string;
  };
  /** Optional short message from the chapter, shown with the observance. */
  message?: string;
  /** Optional button under the observance, e.g. to the Donate page. */
  action?: { label: string; href: string };
  /** Keep this observance on the page permanently, regardless of its dates. */
  pinned?: boolean;
}

export const observances: Observance[] = [
  { id: "halloween-2026", title: "Halloween", start: "2026-10-31", end: "2026-10-31", category: "Cultural" },
  { id: "veterans-military-families-month-2026", title: "Veterans & Military Families Month", start: "2026-11-01", end: "2026-11-30", category: "Heritage / Awareness Month" },
  { id: "native-american-heritage-month-2026", title: "Native American Heritage Month", start: "2026-11-01", end: "2026-11-30", category: "Heritage / Awareness Month" },
  { id: "election-day-2026", title: "Election Day", start: "2026-11-03", end: "2026-11-03", category: "Maryland State Holiday" },
  { id: "u-s-marine-corps-birthday-2026", title: "U.S. Marine Corps Birthday", start: "2026-11-10", end: "2026-11-10", category: "Military" },
  { id: "veterans-day-2026", title: "Veterans Day", start: "2026-11-11", end: "2026-11-11", category: "Federal Holiday", federalHoliday: true },
  { id: "thanksgiving-day-2026", title: "Thanksgiving Day", start: "2026-11-26", end: "2026-11-26", category: "Federal Holiday", federalHoliday: true },
  { id: "american-indian-heritage-day-2026", title: "American Indian Heritage Day", start: "2026-11-27", end: "2026-11-27", category: "Maryland State Holiday" },
  { id: "small-business-saturday-2026", title: "Small Business Saturday", start: "2026-11-28", end: "2026-11-28", category: "Business / GovCon" },
  {
    id: "giving-tuesday-2026",
    title: "Giving Tuesday",
    start: "2026-12-01",
    end: "2026-12-01",
    category: "Business / GovCon",
    poster: {
      image: "/images/observances/giving-tuesday-2026.webp",
      width: 1333,
      height: 2000,
      alt: "NCMA Metro Maryland Giving Tuesday poster: Support our $100,000 giving campaign. Invest in people. Create opportunity. Build our community. Since our founding in 2024, NCMA MetroMD has grown into an energized, community-driven chapter uniting federal leaders, industry, small business, veterans and emerging professionals through learning, leadership and opportunity. Your donation will directly support professional development and education; career transition and mentoring programs; and student and young professional access to networking and training. December 1, this Giving Tuesday: donate today at ncmametromd.org/donate, or scan the QR code to donate via PayPal. Every gift, $50, $100, $500 or more, moves us closer to a future where the MetroMD chapter reflects the full potential and heart of our community.",
    },
    message: "Support our $100,000 giving campaign. Invest in people. Create opportunity. Build our community.",
    action: { label: "Donate today", href: "/donate" },
    // Kept up year-round as the chapter's giving campaign.
    pinned: true,
  },
  { id: "hanukkah-2026", title: "Hanukkah", start: "2026-12-04", end: "2026-12-12", category: "Religious / Cultural", note: "Begins at sundown Dec 4" },
  { id: "pearl-harbor-remembrance-day-2026", title: "Pearl Harbor Remembrance Day", start: "2026-12-07", end: "2026-12-07", category: "Military" },
  { id: "national-guard-birthday-2026", title: "National Guard Birthday", start: "2026-12-13", end: "2026-12-13", category: "Military" },
  { id: "u-s-space-force-birthday-2026", title: "U.S. Space Force Birthday", start: "2026-12-20", end: "2026-12-20", category: "Military" },
  { id: "christmas-day-2026", title: "Christmas Day", start: "2026-12-25", end: "2026-12-25", category: "Federal Holiday", federalHoliday: true },
  { id: "kwanzaa-2026", title: "Kwanzaa", start: "2026-12-26", end: "2027-01-01", category: "Cultural" },
  { id: "new-year-s-eve-2026", title: "New Year's Eve", start: "2026-12-31", end: "2026-12-31", category: "Cultural" },
  { id: "new-year-s-day-2027", title: "New Year's Day", start: "2027-01-01", end: "2027-01-01", category: "Federal Holiday", federalHoliday: true },
  { id: "martin-luther-king-jr-day-2027", title: "Martin Luther King Jr. Day", start: "2027-01-18", end: "2027-01-18", category: "Federal Holiday", federalHoliday: true },
  { id: "black-history-month-2027", title: "Black History Month", start: "2027-02-01", end: "2027-02-28", category: "Heritage / Awareness Month" },
  { id: "lunar-new-year-2027", title: "Lunar New Year", start: "2027-02-06", end: "2027-02-06", category: "Cultural" },
  { id: "ramadan-2027", title: "Ramadan", start: "2027-02-08", end: "2027-03-09", category: "Religious / Cultural", note: "Dates are approximate" },
  { id: "valentine-s-day-2027", title: "Valentine's Day", start: "2027-02-14", end: "2027-02-14", category: "Cultural" },
  { id: "presidents-day-washington-s-birthday-2027", title: "Presidents Day (Washington's Birthday)", start: "2027-02-15", end: "2027-02-15", category: "Federal Holiday", federalHoliday: true },
  { id: "women-s-history-month-2027", title: "Women's History Month", start: "2027-03-01", end: "2027-03-31", category: "Heritage / Awareness Month" },
  { id: "international-women-s-day-2027", title: "International Women's Day", start: "2027-03-08", end: "2027-03-08", category: "Cultural" },
  { id: "eid-al-fitr-2027", title: "Eid al-Fitr", start: "2027-03-09", end: "2027-03-09", category: "Religious / Cultural", note: "Dates are approximate" },
  { id: "st-patrick-s-day-2027", title: "St. Patrick's Day", start: "2027-03-17", end: "2027-03-17", category: "Cultural" },
  { id: "maryland-day-2027", title: "Maryland Day", start: "2027-03-25", end: "2027-03-25", category: "Maryland State Holiday" },
  { id: "good-friday-2027", title: "Good Friday", start: "2027-03-26", end: "2027-03-26", category: "Religious / Cultural" },
  { id: "easter-2027", title: "Easter", start: "2027-03-28", end: "2027-03-28", category: "Religious / Cultural" },
  { id: "administrative-professionals-day-2027", title: "Administrative Professionals Day", start: "2027-04-21", end: "2027-04-21", category: "Business / GovCon" },
  { id: "passover-2027", title: "Passover", start: "2027-04-21", end: "2027-04-29", category: "Religious / Cultural", note: "Begins at sundown Apr 21" },
  { id: "earth-day-2027", title: "Earth Day", start: "2027-04-22", end: "2027-04-22", category: "Cultural" },
  { id: "military-appreciation-month-2027", title: "Military Appreciation Month", start: "2027-05-01", end: "2027-05-31", category: "Heritage / Awareness Month" },
  { id: "asian-american-pacific-islander-heritage-month-2027", title: "Asian American & Pacific Islander Heritage Month", start: "2027-05-01", end: "2027-05-31", category: "Heritage / Awareness Month" },
  { id: "mental-health-awareness-month-2027", title: "Mental Health Awareness Month", start: "2027-05-01", end: "2027-05-31", category: "Heritage / Awareness Month" },
  { id: "public-service-recognition-week-2027", title: "Public Service Recognition Week", start: "2027-05-02", end: "2027-05-08", category: "Business / GovCon" },
  { id: "military-spouse-appreciation-day-2027", title: "Military Spouse Appreciation Day", start: "2027-05-07", end: "2027-05-07", category: "Military" },
  { id: "mother-s-day-2027", title: "Mother's Day", start: "2027-05-09", end: "2027-05-09", category: "Cultural" },
  { id: "armed-forces-day-2027", title: "Armed Forces Day", start: "2027-05-15", end: "2027-05-15", category: "Military" },
  { id: "memorial-day-2027", title: "Memorial Day", start: "2027-05-31", end: "2027-05-31", category: "Federal Holiday", federalHoliday: true },
  { id: "pride-month-2027", title: "Pride Month", start: "2027-06-01", end: "2027-06-30", category: "Heritage / Awareness Month" },
  { id: "flag-day-u-s-army-birthday-2027", title: "Flag Day & U.S. Army Birthday", start: "2027-06-14", end: "2027-06-14", category: "Military" },
  { id: "juneteenth-observed-2027", title: "Juneteenth (observed)", start: "2027-06-18", end: "2027-06-18", category: "Federal Holiday", federalHoliday: true, note: "Actual date Sat Jun 19" },
  { id: "father-s-day-2027", title: "Father's Day", start: "2027-06-20", end: "2027-06-20", category: "Cultural" },
  { id: "independence-day-2027", title: "Independence Day", start: "2027-07-04", end: "2027-07-04", category: "Cultural", note: "Federal observance is Mon Jul 5" },
  { id: "independence-day-observed-2027", title: "Independence Day (observed)", start: "2027-07-05", end: "2027-07-05", category: "Federal Holiday", federalHoliday: true, note: "Actual date Sun Jul 4" },
  { id: "u-s-coast-guard-birthday-2027", title: "U.S. Coast Guard Birthday", start: "2027-08-04", end: "2027-08-04", category: "Military" },
  { id: "labor-day-2027", title: "Labor Day", start: "2027-09-06", end: "2027-09-06", category: "Federal Holiday", federalHoliday: true },
  { id: "patriot-day-2027", title: "Patriot Day", start: "2027-09-11", end: "2027-09-11", category: "Military" },
  { id: "hispanic-heritage-month-2027", title: "Hispanic Heritage Month", start: "2027-09-15", end: "2027-10-15", category: "Heritage / Awareness Month" },
  { id: "u-s-air-force-birthday-2027", title: "U.S. Air Force Birthday", start: "2027-09-18", end: "2027-09-18", category: "Military" },
  { id: "end-of-federal-fiscal-year-2027-2027", title: "End of Federal Fiscal Year 2027", start: "2027-09-30", end: "2027-09-30", category: "Business / GovCon" },
  { id: "start-of-federal-fiscal-year-2028-2027", title: "Start of Federal Fiscal Year 2028", start: "2027-10-01", end: "2027-10-01", category: "Business / GovCon" },
  { id: "rosh-hashanah-2027", title: "Rosh Hashanah", start: "2027-10-01", end: "2027-10-03", category: "Religious / Cultural", note: "Begins at sundown Oct 1" },
  { id: "yom-kippur-2027", title: "Yom Kippur", start: "2027-10-10", end: "2027-10-11", category: "Religious / Cultural", note: "Begins at sundown Oct 10" },
  { id: "columbus-day-indigenous-peoples-day-2027", title: "Columbus Day / Indigenous Peoples' Day", start: "2027-10-11", end: "2027-10-11", category: "Federal Holiday", federalHoliday: true },
  { id: "u-s-navy-birthday-2027", title: "U.S. Navy Birthday", start: "2027-10-13", end: "2027-10-13", category: "Military" },
  { id: "diwali-2027", title: "Diwali", start: "2027-10-29", end: "2027-10-29", category: "Religious / Cultural", note: "Dates are approximate" },
  { id: "halloween-2027", title: "Halloween", start: "2027-10-31", end: "2027-10-31", category: "Cultural" },
  { id: "veterans-military-families-month-2027", title: "Veterans & Military Families Month", start: "2027-11-01", end: "2027-11-30", category: "Heritage / Awareness Month" },
  { id: "native-american-heritage-month-2027", title: "Native American Heritage Month", start: "2027-11-01", end: "2027-11-30", category: "Heritage / Awareness Month" },
  { id: "u-s-marine-corps-birthday-2027", title: "U.S. Marine Corps Birthday", start: "2027-11-10", end: "2027-11-10", category: "Military" },
  { id: "veterans-day-2027", title: "Veterans Day", start: "2027-11-11", end: "2027-11-11", category: "Federal Holiday", federalHoliday: true },
  { id: "thanksgiving-day-2027", title: "Thanksgiving Day", start: "2027-11-25", end: "2027-11-25", category: "Federal Holiday", federalHoliday: true },
  { id: "american-indian-heritage-day-2027", title: "American Indian Heritage Day", start: "2027-11-26", end: "2027-11-26", category: "Maryland State Holiday" },
  { id: "small-business-saturday-2027", title: "Small Business Saturday", start: "2027-11-27", end: "2027-11-27", category: "Business / GovCon" },
  { id: "giving-tuesday-2027", title: "Giving Tuesday", start: "2027-11-30", end: "2027-11-30", category: "Business / GovCon" },
  { id: "pearl-harbor-remembrance-day-2027", title: "Pearl Harbor Remembrance Day", start: "2027-12-07", end: "2027-12-07", category: "Military" },
  { id: "national-guard-birthday-2027", title: "National Guard Birthday", start: "2027-12-13", end: "2027-12-13", category: "Military" },
  { id: "u-s-space-force-birthday-2027", title: "U.S. Space Force Birthday", start: "2027-12-20", end: "2027-12-20", category: "Military" },
  { id: "christmas-day-observed-2027", title: "Christmas Day (observed)", start: "2027-12-24", end: "2027-12-24", category: "Federal Holiday", federalHoliday: true, note: "Actual date Sat Dec 25" },
  { id: "hanukkah-2027", title: "Hanukkah", start: "2027-12-24", end: "2028-01-01", category: "Religious / Cultural", note: "Begins at sundown Dec 24" },
  { id: "christmas-day-2027", title: "Christmas Day", start: "2027-12-25", end: "2027-12-25", category: "Religious / Cultural", note: "Federal observance is Fri Dec 24" },
  { id: "kwanzaa-2027", title: "Kwanzaa", start: "2027-12-26", end: "2028-01-01", category: "Cultural" },
  { id: "new-year-s-day-2028-observed-new-year-s-eve-2027", title: "New Year's Day 2028 (observed) / New Year's Eve", start: "2027-12-31", end: "2027-12-31", category: "Federal Holiday", federalHoliday: true, note: "Jan 1, 2028 is a Saturday" },
];

function todayEastern(now: Date) {
  return now.toLocaleDateString("en-CA", { timeZone: "America/New_York" });
}

/** Observances happening today, plus pinned ones: pinned first, then posters, then by date. */
export function currentObservances(now: Date = new Date()): Observance[] {
  const today = todayEastern(now);
  return observances
    .filter((o) => o.pinned || (o.start <= today && today <= o.end))
    .sort(
      (a, b) =>
        Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) ||
        Number(Boolean(b.poster)) - Number(Boolean(a.poster)) ||
        b.end.localeCompare(a.end) ||
        a.title.localeCompare(b.title),
    );
}

const day = (iso: string) => new Date(`${iso}T12:00:00Z`);
const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  day(iso).toLocaleDateString("en-US", { timeZone: "UTC", ...opts });

/** "Thursday, November 26, 2026", "November 1–30, 2026" or "Dec 26, 2026 – Jan 1, 2027". */
export function observanceDates(o: Observance): string {
  if (o.start === o.end) return fmt(o.start, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const [sy, sm] = o.start.split("-");
  const [ey, em] = o.end.split("-");
  if (sy === ey && sm === em)
    return `${fmt(o.start, { month: "long", day: "numeric" })}\u2013${fmt(o.end, { day: "numeric" })}, ${ey}`;
  if (sy === ey)
    return `${fmt(o.start, { month: "long", day: "numeric" })} \u2013 ${fmt(o.end, { month: "long", day: "numeric" })}, ${ey}`;
  return `${fmt(o.start, { month: "short", day: "numeric", year: "numeric" })} \u2013 ${fmt(o.end, { month: "short", day: "numeric", year: "numeric" })}`;
}
