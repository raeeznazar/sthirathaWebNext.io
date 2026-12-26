"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { tArray } from "@/i18n/tArray";
import { FestiveBanner } from "@/components/festive/FestiveBanner";
import { Icon } from "@/components/ui/Icon";
import { CONTACT, QUOTE_MESSAGE, whatsappLink } from "@/lib/constants";
import { assetPath } from "@/lib/asset-path";

type Fact = { value: string; label: string };

/**
 * Static hero: a single image (the LCP element) with one fixed <h1>.
 * Followed by a plain, factual trust strip.
 */
export function Hero(): ReactElement {
  const { t } = useTranslation();
  const facts = tArray<Fact>(t("hero.facts", { returnObjects: true }));
  const delay = (s: number) => ({ "--rise-delay": `${s}s` }) as React.CSSProperties;

  return (
    <>
      <section
        id="home"
        className="relative isolate overflow-hidden bg-dark pt-[4.5rem] text-white"
        aria-labelledby="hero-title"
      >
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet={assetPath("/images/home/digital-printing-hero-960.webp")}
          />
          {/* Plain <img>: next/image cannot express this art-directed, preloaded LCP <picture>. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/images/home/digital-printing-hero.webp")}
            alt="Wide-format digital printer printing colourful posters"
            width={1920}
            height={1234}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
        </picture>
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-dark/80 via-dark/60 to-dark/85 md:bg-transparent md:bg-gradient-to-r md:from-dark/90 md:via-dark/55 md:to-transparent rtl:md:bg-gradient-to-l"
          aria-hidden="true"
        />

        {/* Crop marks: the corners of a printed sheet */}
        {[
          "start-5 top-24 border-s border-t",
          "end-5 top-24 border-e border-t",
          "start-5 bottom-5 border-s border-b",
          "end-5 bottom-5 border-e border-b",
        ].map((pos) => (
          <span
            key={pos}
            className={`pointer-events-none absolute h-6 w-6 border-white/50 ${pos}`}
            aria-hidden="true"
          />
        ))}

        <div className="mx-auto flex min-h-[min(78svh,720px)] max-w-8xl flex-col justify-center px-4 py-10 max-lg:landscape:min-h-0 max-lg:landscape:py-6 sm:py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1
              id="hero-title"
              className="rise mt-5 font-display text-[1.9rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
              style={delay(0.08)}
            >
              {t("hero.titleMain")} <span className="text-[#ffd400]">{t("hero.titleAccent")}</span>
            </h1>

            <p
              className="rise mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
              style={delay(0.16)}
            >
              {t("hero.description")}
            </p>

            <div className="rise mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row" style={delay(0.24)}>
              <a
                href={whatsappLink(QUOTE_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp !px-7 text-base"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
                {t("hero.cta")}
              </a>
              <a
                href={CONTACT.phoneHref}
                className="btn-ghost-light !px-7 hidden text-base sm:inline-flex"
              >
                <Icon name="phone" className="h-4 w-4" />
                <bdi dir="ltr">{t("hero.callPhone", { phone: CONTACT.phone })}</bdi>
              </a>
            </div>
          </div>
        </div>
        <FestiveBanner />
      </section>

      <section aria-label="Sthiratha" className="border-b border-gray-200 bg-white">
        <dl className="mx-auto grid max-w-8xl grid-cols-3 divide-x divide-gray-200 px-2 sm:px-6 lg:px-8 rtl:divide-x-reverse">
          {facts.map((fact) => (
            <div key={fact.value} className="px-2 py-4 text-center sm:px-4 sm:py-5">
              <dt className="font-display text-sm font-semibold text-dark sm:text-xl">
                {fact.value}
              </dt>
              <dd className="mt-0.5 text-[10px] uppercase leading-tight tracking-wider text-muted sm:text-xs sm:tracking-widest">
                {fact.label}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
