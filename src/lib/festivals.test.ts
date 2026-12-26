import { describe, expect, it } from "vitest";

import festivalDates from "@/data/festival-dates.json";

import { getActiveFestival } from "./festivals";

/** Noon in India (06:30 UTC), so the date is unambiguous in Asia/Kolkata. */
const noonIst = (isoDate: string): Date => new Date(`${isoDate}T06:30:00Z`);

describe("saved Google dates", () => {
  it.each(["christmas", "newYear", "onam", "vishu", "ramadanStart", "eid"] as const)(
    "%s has dates for the next two years",
    (key) => {
      const years = new Set(festivalDates[key].map((date) => date.slice(0, 4)));
      const thisYear = new Date().getFullYear();
      expect(years.has(String(thisYear)) || years.has(String(thisYear + 1))).toBe(true);
    },
  );
});

describe("getActiveFestival", () => {
  it.each([
    ["2026-12-25", "christmas"],
    ["2026-12-28", "christmas"],
    ["2026-12-30", "christmas"],
    ["2026-12-31", "newYear"],
    ["2027-01-01", "newYear"],
    ["2027-01-02", "newYear"],
  ])("%s is %s", (date, festival) => {
    expect(getActiveFestival(noonIst(date))).toBe(festival);
  });

  it.each(["2026-12-24", "2027-01-03", "2027-06-10"])("%s has no festival", (date) => {
    expect(getActiveFestival(noonIst(date))).toBeNull();
  });

  it("covers Vishu's 14 and 15 April", () => {
    expect(getActiveFestival(noonIst("2027-04-12"))).toBeNull();
    expect(getActiveFestival(noonIst("2027-04-13"))).toBe("vishu");
    expect(getActiveFestival(noonIst("2027-04-15"))).toBe("vishu");
    expect(getActiveFestival(noonIst("2027-04-16"))).toBeNull();
  });

  it("runs Onam from Atham to the day after Thiruvonam, using Google's dates", () => {
    expect(getActiveFestival(noonIst("2027-09-02"))).toBeNull();
    expect(getActiveFestival(noonIst("2027-09-03"))).toBe("onam");
    expect(getActiveFestival(noonIst("2027-09-12"))).toBe("onam");
    expect(getActiveFestival(noonIst("2027-09-13"))).toBe("onam");
    expect(getActiveFestival(noonIst("2027-09-14"))).toBeNull();
  });

  it("has Onam beyond 2027 from the saved data", () => {
    expect(getActiveFestival(noonIst("2029-08-22"))).toBe("onam");
  });

  it("shows Ramadan, then Eid al-Fitr, then nothing (2026)", () => {
    expect(getActiveFestival(noonIst("2026-03-01"))).toBe("ramadan");
    expect(getActiveFestival(noonIst("2026-03-21"))).toBe("eid");
    expect(getActiveFestival(noonIst("2026-04-25"))).toBeNull();
  });

  it("uses India's calendar date, not UTC", () => {
    // 20:00 UTC on 24 Dec is already 01:30 on 25 Dec in India.
    expect(getActiveFestival(new Date("2026-12-24T20:00:00Z"))).toBe("christmas");
  });
});
