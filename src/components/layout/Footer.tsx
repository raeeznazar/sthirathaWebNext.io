"use client";

import type { ReactElement } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/Icon";
import { CmykStripe } from "@/components/ui/CmykStripe";
import { BackToTop } from "@/components/layout/BackToTop";
import {
  CONTACT,
  FOOTER_LEGAL_LINKS,
  NAV_LINKS,
  QUOTE_MESSAGE,
  whatsappLink,
} from "@/lib/constants";
import { SERVICE_PAGES } from "@/data/service-pages";
import { assetPath } from "@/lib/asset-path";

const linkClass =
  "inline-flex min-h-[44px] items-center text-sm text-white/70 transition-colors hover:text-white";
const headingClass = "text-[11px] font-semibold uppercase tracking-[0.2em] text-white";

const LEGAL_KEYS: Record<string, string> = {
  "/terms": "footer.terms",
  "/privacy-policy": "footer.privacy",
  "/#contact": "footer.contactUs",
};

export function Footer(): ReactElement {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  // The credit line is one translatable sentence; split around the name so it can be a link.
  const [creditBefore, creditAfter] = t("footer.credit", { name: "\u0000" }).split("\u0000");

  return (
    <footer className="relative overflow-hidden bg-dark text-white">
      <CmykStripe />

      <div className="mx-auto max-w-8xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-block bg-white px-3 py-2">
              <Image
                src={assetPath("/images/sthiratha-logo.png")}
                alt=""
                width={110}
                height={52}
                loading="lazy"
                className="h-10 w-auto"
              />
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {t("footer.about")}
            </p>
            <a
              href={whatsappLink(QUOTE_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-5"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              {t("actions.chatWhatsapp")}
            </a>
          </div>

          <nav aria-label={t("footer.services")} className="lg:col-span-3 sm:col-span-1">
            <h2 className={headingClass}>{t("footer.services")}</h2>
            <ul className="mt-2">
              {SERVICE_PAGES.map((page) => (
                <li key={page.slug}>
                  <Link href={`/services/${page.slug}`} className={linkClass}>
                    {t(page.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("footer.explore")} className="lg:col-span-2">
            <h2 className={headingClass}>{t("footer.explore")}</h2>
            <ul className="mt-2">
              {NAV_LINKS.map((l) => (
                <li key={l.key}>
                  <Link href={l.href} className={linkClass}>
                    {t(`nav.${l.key}`)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#faq" className={linkClass}>
                  {t("nav.faq")}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={headingClass}>{t("footer.visit")}</h2>
            <address className="mt-4 space-y-3 text-sm not-italic text-white/70">
              <p>
                <bdi dir="ltr">{t("footer.address")}</bdi>
              </p>
              <p>{t("contact.hoursValue")}</p>
              <p>
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex min-h-[44px] items-center font-semibold text-white hover:underline"
                >
                  <bdi dir="ltr">{CONTACT.phone}</bdi>
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex min-h-[44px] items-center hover:text-white"
                >
                  <bdi dir="ltr">{CONTACT.email}</bdi>
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row">
          <p>{t("footer.rights", { year })}</p>
          <ul className="flex flex-wrap justify-center gap-x-5">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-white"
                >
                  {t(LEGAL_KEYS[link.href])}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            {creditBefore}
            <a
              href="https://raeeznazar.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-white/75 transition-colors hover:text-white"
            >
              Raeez Nazar
            </a>
            {creditAfter}
          </p>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}
