"use client";

import type { ReactElement } from "react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

/** Shop hours: Mon–Sat, 09:30–19:30 India time. Computed client-side so it never goes stale. */
function isOpenNow(date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  if (get("weekday") === "Sun") return false;
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  return minutes >= 9 * 60 + 30 && minutes < 19 * 60 + 30;
}

export function OpenNow({ className = "" }: { className?: string }): ReactElement | null {
  const { t } = useTranslation();
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    setOpen(isOpenNow());
    const id = setInterval(() => setOpen(isOpenNow()), 60_000);
    return () => clearInterval(id);
  }, []);

  if (open === null) return null;
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold ${
        open ? "text-emerald-700" : "text-gray-500"
      } ${className}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${open ? "bg-emerald-500" : "bg-gray-400"}`}
        aria-hidden="true"
      />
      {open ? t("contact.open") : t("contact.closed")}
    </span>
  );
}
