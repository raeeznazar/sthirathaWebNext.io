// Design note: pages call useTranslation(), so most sections are client components. That costs
// roughly 30 kB of first-load JS (i18next + English strings) and is the price of switching
// language instantly without separate URLs. Keep the first-load budget near 150 kB.
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "@/i18n/locales/en.json";
import { DEFAULT_LANGUAGE, LANGUAGES, isSupported, type LanguageCode } from "@/i18n/config";

// English ships in the main bundle (so the static HTML is English and indexable).
// Every other language is its own async chunk, downloaded only when a visitor picks it.
const LOADERS: Record<Exclude<LanguageCode, "en">, () => Promise<{ default: unknown }>> = {
  hi: () => import("@/i18n/locales/hi.json"),
  ml: () => import("@/i18n/locales/ml.json"),
  ar: () => import("@/i18n/locales/ar.json"),
  fr: () => import("@/i18n/locales/fr.json"),
  es: () => import("@/i18n/locales/es.json"),
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: { en: { translation: en } },
    partialBundledLanguages: true,
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: LANGUAGES.map((l) => l.code),
    load: "languageOnly",
    ns: ["translation"],
    defaultNS: "translation",
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });
}

/** Warms a language chunk (called on hover/focus of the switcher). */
export function prefetchLanguage(code: LanguageCode): void {
  if (code !== "en" && !i18n.hasResourceBundle(code, "translation")) {
    void LOADERS[code]().catch(() => undefined);
  }
}

/** Loads (if needed) and activates a language. Falls back to English if the chunk fails. */
export async function setLanguage(code: LanguageCode): Promise<boolean> {
  if (!isSupported(code)) return false;
  try {
    if (code !== "en" && !i18n.hasResourceBundle(code, "translation")) {
      const mod = await LOADERS[code]();
      i18n.addResourceBundle(code, "translation", mod.default, true, true);
    }
    await i18n.changeLanguage(code);
    return true;
  } catch (error: unknown) {
    console.warn(`Could not load language "${code}"; falling back to English.`, error);
    await i18n.changeLanguage(DEFAULT_LANGUAGE);
    return false;
  }
}

export default i18n;
