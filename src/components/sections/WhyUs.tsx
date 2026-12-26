"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { tArray } from "@/i18n/tArray";
import { FestiveCap } from "@/components/festive/FestiveCap";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";

const ICONS: IconName[] = ["book", "layers", "printer", "check"];

type Reason = { title: string; text: string };

export function WhyUs(): ReactElement {
  const { t } = useTranslation();
  const items = tArray<Reason>(t("why.items", { returnObjects: true }));

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-dark via-[#1a2748] to-primary-800 py-16 text-white sm:py-24"
      aria-labelledby="why-title"
    >
      <div
        className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#fff_1.2px,transparent_1.4px)] [background-size:14px_14px]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              light
              align="left"
              title={<span id="why-title">{t("why.title")}</span>}
              className="!mb-0"
            />
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {items.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 0.07}
                className="relative rounded-2xl bg-white/[0.07] p-7 ring-1 ring-white/15 backdrop-blur-sm transition-colors hover:bg-white/[0.11]"
              >
                <FestiveCap />
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-cmyk-y ring-1 ring-white/20">
                  <Icon name={ICONS[index % ICONS.length]} className="h-6 w-6" />
                </span>
                <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
