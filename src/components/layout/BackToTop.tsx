"use client";

import type { ReactElement } from "react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/Icon";

export function BackToTop(): ReactElement {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={t("actions.backToTop")}
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-[5.25rem] end-4 z-40 hidden h-11 w-11 items-center justify-center rounded-sm border border-gray-200 bg-white text-dark shadow-card transition-all duration-300 ease-premium hover:bg-gray-100 lg:bottom-24 lg:end-6 lg:flex ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <Icon name="chevron-up" className="h-5 w-5" />
    </button>
  );
}
