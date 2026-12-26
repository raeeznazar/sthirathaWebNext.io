"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";

import type { FestivalId } from "@/lib/festivals";

import { CrescentStar, Firework, KonnaBlossoms, Pookalam, Santa } from "./FestiveArt";
import { useFestival } from "./useFestival";

interface IBannerStyle {
  surface: string;
  text: string;
  start: () => ReactElement;
  end: () => ReactElement;
}

const BANNERS: Record<FestivalId, IBannerStyle> = {
  newYear: {
    surface: "bg-gradient-to-r from-[#0b1230] via-[#1d2d78] to-[#0b1230]",
    text: "text-white",
    start: Firework,
    end: Firework,
  },
  christmas: {
    surface: "bg-gradient-to-r from-[#8f1a21] via-brand-red to-[#8f1a21]",
    text: "text-white",
    start: Santa,
    end: Santa,
  },
  ramadan: {
    surface: "bg-gradient-to-r from-[#0f2a47] via-[#14506a] to-[#0f2a47]",
    text: "text-white",
    start: CrescentStar,
    end: CrescentStar,
  },
  eid: {
    surface: "bg-gradient-to-r from-[#0f2a47] via-[#14506a] to-[#0f2a47]",
    text: "text-white",
    start: CrescentStar,
    end: CrescentStar,
  },
  onam: {
    surface: "bg-gradient-to-r from-[#f59e0b] via-[#fcd34d] to-[#f59e0b]",
    text: "text-[#5b2a06]",
    start: Pookalam,
    end: Pookalam,
  },
  vishu: {
    surface: "bg-gradient-to-r from-[#facc15] via-[#fde68a] to-[#facc15]",
    text: "text-[#5b3a06]",
    start: KonnaBlossoms,
    end: KonnaBlossoms,
  },
};

/** A festive greeting pill, shown over the bottom of the hero on festival dates only. */
export function FestiveBanner(): ReactElement | null {
  const { t } = useTranslation();
  const festival = useFestival();
  if (!festival) return null;
  const { surface, text, start: Start, end: End } = BANNERS[festival];

  return (
    <div className="pointer-events-none absolute inset-x-4 bottom-3 z-10 mx-auto max-w-8xl max-lg:landscape:hidden sm:inset-x-6 lg:inset-x-8">
      <div
        className={`relative flex h-11 items-center justify-center gap-3 rounded-xl px-14 shadow-card ring-1 ring-white/30 ${surface} ${text}`}
      >
        <span aria-hidden="true" className="absolute -top-5 start-2 block h-14 w-14">
          <Start />
        </span>
        <p className="truncate text-center font-display text-base font-semibold sm:text-lg">
          {t(`festive.${festival}`)}
        </p>
        <span aria-hidden="true" className="absolute -top-5 end-2 block h-14 w-14 -scale-x-100">
          <End />
        </span>
      </div>
    </div>
  );
}
