/**
 * Fetches festival dates from Google's public "Holidays in India" calendar and writes
 * src/data/festival-dates.json. Runs before every build (npm run build) so the dates always come
 * from Google. If Google cannot be reached, the build continues with the committed file.
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const SOURCE_URL =
  "https://calendar.google.com/calendar/ical/en.indian%23holiday%40group.v.calendar.google.com/public/basic.ics";
const OUTPUT = fileURLToPath(new URL("../src/data/festival-dates.json", import.meta.url));
const TIMEOUT_MS = 20_000;
/** Older dates are never needed; keep the file small. */
const OLDEST_YEAR = String(new Date().getFullYear() - 1);

/** Google's event title -> the key used by the site. */
const EVENTS = [
  { key: "christmas", pattern: /^Christmas$/ },
  { key: "newYear", pattern: /^New Year's Day$/ },
  { key: "onam", pattern: /^Onam$/ },
  { key: "vishu", pattern: /^Vishu$/ },
  { key: "ramadanStart", pattern: /^Ramadan Start/ },
  { key: "eid", pattern: /^Ramzan Id/ },
];

function parseIcs(text) {
  const unfolded = text.replace(/\r?\n[ \t]/g, "");
  const dates = Object.fromEntries(EVENTS.map(({ key }) => [key, new Set()]));
  for (const block of unfolded.split("BEGIN:VEVENT").slice(1)) {
    const summary = /^SUMMARY:(.*)$/m.exec(block)?.[1]?.trim();
    const start = /^DTSTART(?:;VALUE=DATE)?:(\d{4})(\d{2})(\d{2})/m.exec(block);
    if (!summary || !start) continue;
    const match = EVENTS.find(({ pattern }) => pattern.test(summary));
    if (match && start[1] >= OLDEST_YEAR) dates[match.key].add(`${start[1]}-${start[2]}-${start[3]}`);
  }
  return Object.fromEntries(Object.entries(dates).map(([key, set]) => [key, [...set].sort()]));
}

async function main() {
  const response = await fetch(SOURCE_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const dates = parseIcs(await response.text());

  const empty = Object.entries(dates).filter(([, list]) => list.length === 0);
  if (empty.length > 0) throw new Error(`no dates found for ${empty.map(([key]) => key).join(", ")}`);

  const output = { source: "Google Calendar: Holidays in India", fetchedOn: new Date().toISOString().slice(0, 10), ...dates };
  const previous = await readFile(OUTPUT, "utf8").catch(() => "");
  const next = `${JSON.stringify(output, null, 2)}\n`;
  // Only rewrite when the dates changed, so builds do not touch the file for nothing.
  const strip = text => text.replace(/"fetchedOn": "[^"]*",?\n?/, "");
  if (strip(previous) !== strip(next)) await writeFile(OUTPUT, next);
  console.log(`festival dates: updated from Google (${Object.values(dates).flat().length} dates)`);
}

main().catch(error => {
  console.warn(`festival dates: could not fetch from Google (${error.message}); using the saved file.`);
});
