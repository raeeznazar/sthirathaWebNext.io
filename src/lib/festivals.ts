/**
 * Seasonal decorations are chosen in the visitor's browser from today's date (India time), so a
 * statically exported site shows the right festival without a rebuild at the time.
 *
 * Dates come from Google's public "Holidays in India" calendar. scripts/fetch-festival-dates.mjs
 * downloads it before every build and saves src/data/festival-dates.json (a browser cannot call
 * Google's calendar directly: it needs a key and is blocked by CORS). The saved file covers years
 * ahead, so a rebuild is only needed about once a year to extend it.
 *
 * If the file has no dates for the current period, fixed rules (Christmas, New Year, Vishu) and the
 * browser's Islamic calendar (Ramadan, Eid) take over. Onam has no fallback.
 */

import festivalDates from "@/data/festival-dates.json";

export type FestivalId = "newYear" | "christmas" | "ramadan" | "eid" | "onam" | "vishu";

export const FESTIVAL_IDS: readonly FestivalId[] = [
  "newYear",
  "christmas",
  "eid",
  "ramadan",
  "onam",
  "vishu",
];

const TIME_ZONE = "Asia/Kolkata";
const MS_PER_DAY = 86_400_000;

/** Window around each Google date, in days: [days before, days after]. */
const WINDOW = {
  /** 31 December (New Year's Eve) to 2 January. */
  newYear: [1, 1],
  /** 25 December to 30 December; New Year takes over on the 31st. */
  christmas: [0, 5],
  /** Google marks some Eid dates "tentative" and Kerala's moon sighting can differ by a day. */
  eid: [1, 2],
  /** Atham (ten days before Thiruvonam) to the day after. */
  onam: [9, 1],
  /** Vishu is 14 or 15 April depending on the year; sources differ. */
  vishu: [1, 1],
} as const satisfies Record<string, readonly [number, number]>;

/** Used only when the saved Google data has nothing for this year. */
const FIXED_FALLBACK = {
  newYear: { month: 1, day: 1 },
  christmas: { month: 12, day: 25 },
  vishu: { month: 4, day: 14 },
} as const;

const RAMADAN_MONTH = 9;
const SHAWWAL_MONTH = 10;
const RAMADAN_LENGTH_DAYS = 30;

interface IDateParts {
  year: number;
  month: number;
  day: number;
}

function indiaDate(date: Date): IDateParts {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(date);
  const read = (type: string): number => Number(parts.find((part) => part.type === type)?.value);
  return { year: read("year"), month: read("month"), day: read("day") };
}

function dayNumber({ year, month, day }: IDateParts): number {
  return Date.UTC(year, month - 1, day) / MS_PER_DAY;
}

function isoDayNumber(iso: string): number {
  const [year, month, day] = iso.split("-").map(Number);
  return dayNumber({ year, month, day });
}

/** Google's dates for a festival, or the fixed rule for this year and its neighbours. */
function datesFor(kind: "newYear" | "christmas" | "vishu", today: IDateParts): number[] {
  const saved = festivalDates[kind].map(isoDayNumber);
  const todayNumber = dayNumber(today);
  const covered = saved.some((value) => Math.abs(value - todayNumber) < 366);
  if (covered) return saved;
  const { month, day } = FIXED_FALLBACK[kind];
  return [today.year - 1, today.year, today.year + 1].map((year) =>
    dayNumber({ year, month, day }),
  );
}

function isWithin(
  todayNumber: number,
  dates: readonly number[],
  window: readonly [number, number],
): boolean {
  return dates.some((value) => {
    const offset = todayNumber - value;
    return offset >= -window[0] && offset <= window[1];
  });
}

function islamicMonthAndDay(date: Date): { month: number; day: number } | null {
  try {
    const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
      timeZone: TIME_ZONE,
      month: "numeric",
      day: "numeric",
    }).formatToParts(date);
    const month = Number(parts.find((part) => part.type === "month")?.value);
    const day = Number(parts.find((part) => part.type === "day")?.value);
    return Number.isFinite(month) && Number.isFinite(day) ? { month, day } : null;
  } catch {
    // Browsers without this calendar simply get no Ramadan or Eid decoration.
    return null;
  }
}

/** Ramadan or Eid: from Google's dates when they cover today, otherwise the Islamic calendar. */
function islamicFestival(date: Date, todayNumber: number): "ramadan" | "eid" | null {
  const eids = festivalDates.eid.map(isoDayNumber);
  const starts = festivalDates.ramadanStart.map(isoDayNumber);
  const covered = eids.some((value) => Math.abs(value - todayNumber) < 366);

  if (covered) {
    if (isWithin(todayNumber, eids, WINDOW.eid)) return "eid";
    const inRamadan = starts.some((start) => {
      const eid = eids.find((value) => value >= start) ?? start + RAMADAN_LENGTH_DAYS;
      return todayNumber >= start && todayNumber < eid - WINDOW.eid[0];
    });
    return inRamadan ? "ramadan" : null;
  }

  const islamic = islamicMonthAndDay(date);
  if (islamic?.month === SHAWWAL_MONTH && islamic.day <= 3) return "eid";
  if (islamic?.month === RAMADAN_MONTH) return "ramadan";
  return null;
}

/** The festival to decorate for on this date, or null on ordinary days. */
export function getActiveFestival(date: Date): FestivalId | null {
  const today = indiaDate(date);
  const todayNumber = dayNumber(today);

  if (isWithin(todayNumber, datesFor("newYear", today), WINDOW.newYear)) return "newYear";
  if (isWithin(todayNumber, datesFor("christmas", today), WINDOW.christmas)) return "christmas";

  const islamic = islamicFestival(date, todayNumber);
  if (islamic) return islamic;

  if (isWithin(todayNumber, festivalDates.onam.map(isoDayNumber), WINDOW.onam)) return "onam";
  if (isWithin(todayNumber, datesFor("vishu", today), WINDOW.vishu)) return "vishu";
  return null;
}

export function isFestivalId(value: string | null | undefined): value is FestivalId {
  return FESTIVAL_IDS.some((id) => id === value);
}
