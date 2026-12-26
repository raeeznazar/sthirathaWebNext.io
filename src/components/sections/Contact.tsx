"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { Icon, type IconName } from "@/components/ui/Icon";
import { FestiveCap } from "@/components/festive/FestiveCap";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";
import { OpenNow } from "@/components/ui/OpenNow";
import { Reveal } from "@/components/motion/Reveal";
import {
  CONTACT,
  MAPS_DIRECTIONS_HREF,
  MAPS_EMBED_SRC,
  QUOTE_MESSAGE,
  whatsappLink,
} from "@/lib/constants";

function Row({
  icon,
  label,
  children,
}: {
  icon: IconName;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="relative flex items-start gap-4 rounded-2xl bg-white p-5 shadow-soft ring-1 ring-dark/5">
      <FestiveCap />
      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <div className="min-w-0 text-sm">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">{label}</p>
        <div className="mt-1 text-base text-dark">{children}</div>
      </div>
    </li>
  );
}

const linkClass =
  "inline-flex min-h-[44px] items-center break-words py-2 transition-colors hover:text-primary-600";

export function Contact(): ReactElement {
  const { t } = useTranslation();
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-gradient-to-b from-primary-50 to-white py-12 sm:py-24"
    >
      <Container>
        <SectionHeading title={t("contact.title")}>{t("contact.intro")}</SectionHeading>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <a
                href={whatsappLink(QUOTE_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
                {t("actions.whatsapp")}
              </a>
              <a href={CONTACT.phoneHref} className="btn-primary">
                <Icon name="phone" className="h-4 w-4" />
                {t("actions.call")}
              </a>
            </div>

            <ul className="mt-6 space-y-3">
              <Row icon="phone" label={t("contact.phoneLabel")}>
                <a href={CONTACT.phoneHref} className={linkClass}>
                  <bdi dir="ltr">{CONTACT.phone}</bdi>
                </a>
              </Row>
              <Row icon="clock" label={t("contact.hoursLabel")}>
                <p>{t("contact.hoursValue")}</p>
                <OpenNow className="mt-1.5" />
              </Row>
              <Row icon="map-pin" label={t("contact.visitLabel")}>
                <p>
                  <bdi dir="ltr">{t("footer.address")}</bdi>
                </p>
                <a
                  href={MAPS_DIRECTIONS_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700"
                >
                  {t("contact.directions")}
                  <Icon name="arrow-up-right" className="h-4 w-4" />
                </a>
              </Row>
              <Row icon="email" label={t("contact.emailLabel")}>
                <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                  <bdi dir="ltr">{CONTACT.email}</bdi>
                </a>
              </Row>
            </ul>
          </Reveal>

          <Reveal direction="right" delay={0.1} className="lg:col-span-7">
            <div className="relative rounded-2xl bg-white p-6 shadow-card ring-1 ring-dark/5 sm:p-8">
              <FestiveCap />
              <h3 className="font-display text-2xl font-semibold text-dark">
                {t("contact.formTitle")}
              </h3>
              <p className="mb-5 mt-1 text-sm text-muted">{t("contact.formIntro")}</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10 overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-dark/5">
          <iframe
            title={t("contact.mapTitle")}
            src={MAPS_EMBED_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[300px] w-full border-0 sm:h-[360px]"
            allowFullScreen
          />
        </Reveal>
      </Container>
    </section>
  );
}
