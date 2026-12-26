"use client";

import type { ReactElement } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { SERVICES, SERVICE_GROUPS, type Service } from "@/data/services";
import { FestiveCap } from "@/components/festive/FestiveCap";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { pageForService } from "@/data/service-pages";
import { whatsappLink } from "@/lib/constants";
import { assetPath } from "@/lib/asset-path";

/** Product cut-outs shot on white: shown whole on a tinted backdrop instead of cropped. */
const CUTOUTS = new Set([
  "hard-binding",
  "id-card-printing",
  "pre-ink-seal",
  "spiral-wiro-binding",
]);

const TILE_THEMES = [
  "from-primary-600 via-primary-700 to-[#1b2f86]",
  "from-brand-red via-[#b51f27] to-[#7d1219]",
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { t, i18n } = useTranslation();
  const title = t(`services.items.${service.id}.title`);
  const page = pageForService(service.id);
  const cutout = CUTOUTS.has(service.id);
  // The WhatsApp text is always English: it is read by shop staff.
  const message = `Hi Sthiratha, I'd like a quote for: ${service.title}.`;

  return (
    <Reveal
      as="article"
      delay={(index % 4) * 0.06}
      className="group relative flex h-full flex-col rounded-2xl bg-white shadow-card ring-1 ring-dark/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div id={`service-${service.id}`} className="scroll-mt-24" />
      <FestiveCap />
      <div
        className={`relative aspect-[16/10] overflow-hidden rounded-t-2xl sm:aspect-[4/3] ${
          service.image
            ? cutout
              ? "bg-gradient-to-br from-primary-50 via-white to-primary-100"
              : "bg-primary-50"
            : `bg-gradient-to-br ${TILE_THEMES[index % 2]}`
        }`}
      >
        {service.image ? (
          <Image
            src={assetPath(service.image)}
            alt={i18n.language === "en" ? (service.alt ?? title) : title}
            fill
            loading="lazy"
            sizes="(min-width: 1280px) 280px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className={`transition-transform duration-500 ease-premium group-hover:scale-[1.05] ${
              cutout
                ? "object-contain p-3 mix-blend-multiply"
                : service.id === "graphic-designing"
                  ? "object-cover object-top"
                  : "object-cover"
            }`}
          />
        ) : (
          <>
            <div className="bg-halftone-light absolute inset-0 opacity-60" aria-hidden="true" />
            <div
              className="absolute -end-10 -top-10 h-40 w-40 rounded-full bg-white/10"
              aria-hidden="true"
            />
            <div className="relative flex h-full w-full items-center justify-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30 backdrop-blur-sm">
                <Icon name={service.icon} className="h-10 w-10 text-white" />
              </span>
            </div>
          </>
        )}
        {service.tag && (
          <span className="absolute start-3 top-3 rounded-full bg-brand-red px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-md">
            {t("services.popular")}
          </span>
        )}
        <span
          className="absolute bottom-3 end-3 flex gap-1 rounded-full bg-white/90 px-2 py-1 shadow-sm"
          aria-hidden="true"
        >
          <i className="h-2 w-2 rounded-full bg-cmyk-c" />
          <i className="h-2 w-2 rounded-full bg-cmyk-m" />
          <i className="h-2 w-2 rounded-full bg-cmyk-y" />
          <i className="h-2 w-2 rounded-full bg-cmyk-k" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-display text-xl font-semibold leading-snug text-dark">
          {page ? (
            <Link
              href={`/services/${page.slug}`}
              className="transition-colors after:absolute after:inset-0 after:z-0 hover:text-primary-600"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h4>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {t(`services.items.${service.id}.description`)}
        </p>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("services.quoteAria", { service: title })}
          className="relative z-10 mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
        >
          <Icon name="whatsapp" className="h-4 w-4" />
          {t("services.quote")}
        </a>
      </div>
    </Reveal>
  );
}

function MoreCard() {
  const { t } = useTranslation();
  return (
    <Reveal
      as="article"
      className="relative flex h-full min-h-[260px] flex-col items-center justify-center gap-6 overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 via-primary-700 to-[#1b2f86] p-6 text-center text-white shadow-card"
    >
      <div className="bg-halftone-light absolute inset-0 opacity-50" aria-hidden="true" />
      <Icon
        name="whatsapp"
        className="pointer-events-none absolute -bottom-8 -end-8 h-44 w-44 text-white/10"
      />
      <div className="relative">
        <h4 className="font-display text-2xl font-semibold leading-snug">
          {t("services.moreTitle")}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-white/80">{t("services.moreText")}</p>
      </div>
      <a
        href={whatsappLink("Hi Sthiratha, I need some help with a printing job.")}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp relative w-full"
      >
        <Icon name="whatsapp" className="h-5 w-5" />
        {t("actions.whatsappUs")}
      </a>
    </Reveal>
  );
}

export function Services(): ReactElement {
  const { t } = useTranslation();
  return (
    <section
      id="services"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-primary-50 via-white to-primary-50/60 py-12 sm:py-24"
    >
      <div
        className="bg-halftone pointer-events-none absolute inset-x-0 top-0 h-64 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <SectionHeading title={t("services.title")}>{t("services.intro")}</SectionHeading>

        <div className="space-y-14">
          {SERVICE_GROUPS.map((group, gi) => {
            const items = SERVICES.filter((s) => s.group === group.id);
            const filler = group.id === "id-stamps";
            return (
              <div key={group.id}>
                <Reveal className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="font-display text-2xl font-semibold text-dark sm:text-3xl">
                    {t(`services.groups.${group.id}.label`)}
                  </h3>
                  <p className="w-full text-sm text-muted sm:ms-1 sm:w-auto">
                    {t(`services.groups.${group.id}.blurb`)}
                  </p>
                </Reveal>
                <div
                  className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
                    group.id === "print" ? "lg:grid-cols-4" : "lg:grid-cols-3"
                  }`}
                >
                  {items.map((service, index) => (
                    <ServiceCard key={service.id} service={service} index={gi + index} />
                  ))}
                  {filler && <MoreCard />}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
