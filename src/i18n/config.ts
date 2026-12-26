export const LANGUAGES = [
  { code: "en", label: "English", dir: "ltr", english: "English" },
  { code: "hi", label: "हिन्दी", dir: "ltr", english: "Hindi" },
  { code: "ml", label: "മലയാളം", dir: "ltr", english: "Malayalam" },
  { code: "ar", label: "العربية", dir: "rtl", english: "Arabic" },
  { code: "fr", label: "Français", dir: "ltr", english: "French" },
  { code: "es", label: "Español", dir: "ltr", english: "Spanish" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];

export const DEFAULT_LANGUAGE: LanguageCode = "en";
export const STORAGE_KEY = "sthiratha-lang";

export function isSupported(code: string | null | undefined): code is LanguageCode {
  return LANGUAGES.some((l) => l.code === code);
}

export function languageMeta(code: string) {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}
