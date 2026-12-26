"use client";

import type { ReactElement } from "react";

import { CORNER_ART } from "./FestiveArt";
import { useFestival } from "./useFestival";

/**
 * A small festive ornament (Santa hat, crescent, pookalam or konna flowers) that sits on the
 * top corner of the box it is placed in. The parent must be `relative` and must not clip overflow.
 * Renders nothing outside festival dates.
 */
export function FestiveCap({ className = "" }: { className?: string }): ReactElement | null {
  const festival = useFestival();
  if (!festival) return null;
  const Art = CORNER_ART[festival];
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -end-3 -top-7 z-20 block h-14 w-14 rotate-12 drop-shadow-sm sm:h-16 sm:w-16 rtl:-rotate-12 rtl:-scale-x-100 ${className}`}
    >
      <Art />
    </span>
  );
}
