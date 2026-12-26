"use client";

import type { ReactElement } from "react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/Icon";
import { prefetchLanguage, setLanguage } from "@/i18n/client";
import { LANGUAGES, STORAGE_KEY, languageMeta, type LanguageCode } from "@/i18n/config";

/**
 * Accessible language picker (button + listbox). Lists languages by their own name,
 * with no flags, and supports full keyboard use.
 */
export function LanguageSwitcher({ className = "" }: { className?: string }): ReactElement {
  const { t, i18n } = useTranslation();
  const current = languageMeta(i18n.language);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [announce, setAnnounce] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  async function choose(code: LanguageCode) {
    close();
    if (code === current.code) return;
    setLoading(true);
    const ok = await setLanguage(code);
    setLoading(false);
    if (ok) {
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch {
        /* localStorage can be blocked (private mode): the choice just will not persist. */
      }
      setAnnounce(languageMeta(code).label);
    }
  }

  function openMenu() {
    setActiveIndex(
      Math.max(
        0,
        LANGUAGES.findIndex((l) => l.code === current.code),
      ),
    );
    setOpen(true);
  }

  function onButtonKey(e: React.KeyboardEvent) {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      openMenu();
    }
  }

  function onListKey(e: React.KeyboardEvent) {
    const last = LANGUAGES.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((i) => (i >= last ? 0 : i + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((i) => (i <= 0 ? last : i - 1));
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        e.preventDefault();
        setActiveIndex(last);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        void choose(LANGUAGES[activeIndex].code);
        break;
      case "Escape":
        e.preventDefault();
        close();
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  }

  const listRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (open) listRef.current?.focus();
  }, [open]);

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`${t("language.choose")}: ${current.label}`}
        onClick={() => (open ? close(false) : openMenu())}
        onKeyDown={onButtonKey}
        onPointerEnter={() => LANGUAGES.forEach((l) => prefetchLanguage(l.code))}
        onFocus={() => LANGUAGES.forEach((l) => prefetchLanguage(l.code))}
        className="flex h-11 items-center gap-1.5 rounded-sm px-2.5 text-sm font-semibold text-dark transition-colors hover:bg-gray-100"
      >
        <Icon name="globe" className="h-5 w-5 text-primary-600" />
        <span className="uppercase" aria-hidden="true">
          {loading ? "…" : current.code}
        </span>
        <Icon
          name="chevron-down"
          className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-label={t("language.choose")}
          aria-activedescendant={`${listId}-${LANGUAGES[activeIndex].code}`}
          onKeyDown={onListKey}
          className="absolute end-0 top-full z-[70] mt-2 w-48 max-w-[calc(100vw-2rem)] overflow-hidden rounded-sm border border-gray-200 bg-white py-1 shadow-card-hover focus:outline-none"
        >
          {LANGUAGES.map((lang, index) => {
            const selected = lang.code === current.code;
            return (
              <li
                key={lang.code}
                id={`${listId}-${lang.code}`}
                role="option"
                aria-selected={selected}
                lang={lang.code}
                dir={lang.dir}
                onClick={() => void choose(lang.code)}
                onPointerEnter={() => setActiveIndex(index)}
                className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-3 px-4 text-base ${
                  index === activeIndex ? "bg-gray-50" : ""
                } ${selected ? "font-semibold text-primary-600" : "text-dark"}`}
              >
                {lang.label}
                {selected && <Icon name="check" className="h-4 w-4" />}
              </li>
            );
          })}
        </ul>
      )}

      <span className="sr-only" role="status" aria-live="polite">
        {announce}
      </span>
    </div>
  );
}
