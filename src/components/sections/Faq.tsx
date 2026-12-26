"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { tArray } from "@/i18n/tArray";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { CONTACT } from "@/lib/constants";

type Item = { q: string; a: string };

/** Native <details>: accessible and keyboard-friendly with zero extra JavaScript. */
export function Faq(): ReactElement {
  const { t } = useTranslation();
  const items = tArray<Item>(
    t("faq.items", {
      returnObjects: true,
      phone: CONTACT.phone,
      email: CONTACT.email,
      address: t("footer.address"),
      hours: t("contact.hoursValue"),
    }),
  );

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-gradient-to-b from-white to-primary-50 py-12 sm:py-24"
    >
      <Container>
        <SectionHeading title={t("faq.title")}>{t("faq.intro")}</SectionHeading>
        <Reveal className="mx-auto max-w-3xl space-y-3">
          {items.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl bg-white px-5 shadow-soft ring-1 ring-dark/5 open:shadow-card open:ring-primary-200"
            >
              <summary className="flex min-h-[60px] cursor-pointer items-center justify-between gap-4 py-4 text-start text-base font-semibold text-dark transition-colors hover:text-primary-600">
                {item.q}
                <Icon
                  name="chevron-down"
                  className="faq-chevron h-5 w-5 flex-shrink-0 text-primary-600 transition-transform duration-300"
                />
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
