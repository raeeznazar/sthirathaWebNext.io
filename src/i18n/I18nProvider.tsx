"use client";

import type { ReactElement } from "react";
import { useEffect, type ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import i18n, { setLanguage } from "@/i18n/client";
import { DEFAULT_LANGUAGE, STORAGE_KEY, isSupported, languageMeta } from "@/i18n/config";

function applyDocumentLanguage(code: string) {
  const meta = languageMeta(code);
  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.dir;
}

export function I18nProvider({ children }: { children: ReactNode }): ReactElement {
  useEffect(() => {
    const onChange = (code: string) => applyDocumentLanguage(code);
    i18n.on("languageChanged", onChange);

    // First render is always English (matches the static HTML). After hydration we switch to
    // the visitor's saved choice, or their browser language if we support it.
    let preferred: string | null = null;
    try {
      preferred = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* storage can be blocked: ignore */
    }
    if (!isSupported(preferred)) {
      const browser = (navigator.languages?.[0] ?? navigator.language ?? "")
        .slice(0, 2)
        .toLowerCase();
      preferred = isSupported(browser) ? browser : DEFAULT_LANGUAGE;
    }
    if (preferred !== DEFAULT_LANGUAGE && isSupported(preferred)) void setLanguage(preferred);

    return () => {
      i18n.off("languageChanged", onChange);
    };
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
