"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { PROCESS_STEPS } from "@/data/process";
import { FestiveCap } from "@/components/festive/FestiveCap";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function Process(): ReactElement {
  const { t } = useTranslation();
  return (
    <section
      id="process"
      className="scroll-mt-20 bg-gradient-to-b from-white to-primary-50 py-12 sm:py-24"
    >
      <Container>
        <SectionHeading title={t("process.title")}>{t("process.intro")}</SectionHeading>

        <ol className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal
              as="li"
              key={step.id}
              delay={index * 0.08}
              className="relative rounded-2xl bg-white p-6 pt-7 shadow-card ring-1 ring-dark/5 before:absolute before:inset-x-0 before:top-0 before:rounded-t-2xl before:h-1.5 before:bg-primary-600"
            >
              <FestiveCap />
              <span className="font-display text-6xl font-semibold leading-none text-primary-600/25">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-dark">
                {t(`process.steps.${step.id}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t(`process.steps.${step.id}.description`)}
              </p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
