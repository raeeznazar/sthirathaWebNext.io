"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { Container } from "@/components/ui/Container";
import { CmykStripe } from "@/components/ui/CmykStripe";
import { Icon } from "@/components/ui/Icon";
import { CONTACT, whatsappLink } from "@/lib/constants";

export function CtaBand(): ReactElement {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-primary-700 via-primary-600 to-[#1b2f86] text-white">
      <CmykStripe />
      <div className="bg-halftone-light absolute inset-0 opacity-50" aria-hidden="true" />
      <Container className="relative py-14 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              {t("cta.title")}
            </h2>
            <p className="mt-3 text-white/85">{t("cta.text")}</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={whatsappLink("Hi Sthiratha, I have a file to print. Can you share a quote?")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp !px-7 text-base"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              {t("actions.whatsappUs")}
            </a>
            <a href={CONTACT.phoneHref} className="btn-ghost-light !px-7 text-base">
              <Icon name="phone" className="h-4 w-4" />
              <bdi dir="ltr">{CONTACT.phone}</bdi>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
