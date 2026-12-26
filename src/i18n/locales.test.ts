import { describe, expect, it } from "vitest";

import ar from "./locales/ar.json";
import en from "./locales/en.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";
import hi from "./locales/hi.json";
import ml from "./locales/ml.json";

const flatKeys = (value: unknown, prefix = ""): string[] =>
  Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    typeof child === "object" && child !== null
      ? flatKeys(child, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );

const placeholders = (text: string): string[] => (text.match(/\{\{\w+\}\}/g) ?? []).sort();

describe("locale files", () => {
  const englishKeys = flatKeys(en).sort();

  it.each([
    ["ar", ar],
    ["es", es],
    ["fr", fr],
    ["hi", hi],
    ["ml", ml],
  ])("%s has exactly the keys of en", (_code, locale) => {
    expect(flatKeys(locale).sort()).toEqual(englishKeys);
  });

  it.each([
    ["ar", ar],
    ["es", es],
    ["fr", fr],
    ["hi", hi],
    ["ml", ml],
  ])("%s keeps the same {{placeholders}} as en", (_code, locale) => {
    const english = JSON.stringify(en);
    const other = JSON.stringify(locale);
    expect(placeholders(other)).toEqual(placeholders(english));
  });

  it("has no unconfirmed Aadhaar or licence claim in English", () => {
    expect(JSON.stringify(en)).not.toMatch(/aadhaar|licen[cs]e/i);
  });
});
