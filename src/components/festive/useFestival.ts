"use client";

import { useSyncExternalStore } from "react";

import { getActiveFestival, isFestivalId, type FestivalId } from "@/lib/festivals";

let cached: FestivalId | null | undefined;

function readFestival(): FestivalId | null {
  if (cached === undefined) {
    // `?festival=onam` previews a festival at any time of year (handy for the owner).
    const preview = new URLSearchParams(window.location.search).get("festival");
    cached = isFestivalId(preview) ? preview : getActiveFestival(new Date());
  }
  return cached;
}

const subscribe = (): (() => void) => () => undefined;

/**
 * The festival to decorate for, or null. Always null on the server and on the first render, so the
 * static HTML never contains decorations and hydration stays identical.
 */
export function useFestival(): FestivalId | null {
  return useSyncExternalStore(subscribe, readFestival, () => null);
}
