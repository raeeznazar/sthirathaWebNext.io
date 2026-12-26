"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";

export function SkipLink(): ReactElement {
  const { t } = useTranslation();
  return (
    <a
      href="#main"
      className="sr-only z-[70] rounded-sm bg-white px-4 py-2 font-semibold text-primary-600 shadow-card focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
    >
      {t("nav.skip")}
    </a>
  );
}
