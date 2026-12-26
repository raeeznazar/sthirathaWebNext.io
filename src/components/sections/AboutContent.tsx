"use client";

import type { ReactElement } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { tArray } from "@/i18n/tArray";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { assetPath } from "@/lib/asset-path";

type Milestone = { year: string; title: string; text: string };

export function AboutContent(): ReactElement {
  const { t } = useTranslation();
  const milestones = tArray<Milestone>(t("about.milestones", { returnObjects: true }));

  return (
    <>
      <section className="relative flex min-h-[44vh] items-center justify-center overflow-hidden bg-dark pt-24 text-center">
        <div className="absolute inset-0">
          <Image
            src={assetPath("/images/blog/sthiratha-news.webp")}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-dark/20" />
        </div>
        <Container className="relative z-10 pb-10">
          <h1 className="font-display text-3xl font-medium text-white sm:text-4xl lg:text-5xl">
            {t("about.heroA")}{" "}
            <span className="font-semibold text-[#ffd400]">{t("about.heroB")}</span>
          </h1>
          <Breadcrumbs
            items={[{ label: t("about.crumbHome"), href: "/" }, { label: t("about.crumbStory") }]}
          />
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-20">
        <Container>
          <div className="mx-auto grid max-w-5xl items-start gap-10 lg:grid-cols-2">
            <Reveal className="overflow-hidden border-t-2 border-dark">
              <Image
                src={assetPath("/images/blog/sthiratha-news.webp")}
                alt={t("about.imageAlt")}
                width={1400}
                height={1400}
                sizes="(min-width: 1024px) 480px, 100vw"
                className="h-auto w-full"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-title">{t("about.title")}</h2>
              <p className="mt-4 leading-relaxed text-muted">
                <strong className="text-dark">STHIRATHA</strong> {t("about.p1")}
              </p>
              <p className="mt-4 leading-relaxed text-muted">{t("about.p2")}</p>
              <blockquote className="mt-8 border-s-4 border-brand-red ps-5">
                <p className="font-display text-xl font-semibold text-dark">
                  {t("about.qualityTitle")}
                </p>
                <p className="mt-1 text-muted">{t("about.qualityText")}</p>
              </blockquote>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-12 sm:py-20">
        <Container>
          <SectionHeading title={t("about.journeyTitle")} />
          <ol className="mx-auto max-w-2xl">
            {milestones.map((m, index) => (
              <Reveal
                as="li"
                key={m.title}
                delay={index * 0.05}
                className="relative flex gap-5 pb-10 last:pb-0"
              >
                {index < milestones.length - 1 && (
                  <span
                    className="absolute start-[1.65rem] top-14 h-[calc(100%-3rem)] w-px bg-dark/20"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center bg-dark text-center text-xs font-bold leading-tight text-white ring-4 ring-paper">
                  {m.year}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-display text-xl font-semibold text-dark">{m.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
