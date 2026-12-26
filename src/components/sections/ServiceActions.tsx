"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/Icon";
import { CONTACT, whatsappLink } from "@/lib/constants";

export function ServiceActions({ message }: { message: string }): ReactElement {
  const { t } = useTranslation();
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp !px-7 text-base"
      >
        <Icon name="whatsapp" className="h-5 w-5" />
        {t("hero.cta")}
      </a>
      <a href={CONTACT.phoneHref} className="btn-ghost-light !px-7 text-base">
        <Icon name="phone" className="h-4 w-4" />
        <bdi dir="ltr">{t("hero.callPhone", { phone: CONTACT.phone })}</bdi>
      </a>
    </div>
  );
}
