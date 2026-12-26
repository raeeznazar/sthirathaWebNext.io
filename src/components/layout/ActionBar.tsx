"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/Icon";
import { CONTACT, QUOTE_MESSAGE, whatsappLink } from "@/lib/constants";

/**
 * Always-visible contact actions.
 * - Mobile: sticky bottom bar (Call + WhatsApp).
 * - Desktop: a floating WhatsApp button.
 */
export function ActionBar(): ReactElement {
  const { t } = useTranslation();
  const href = whatsappLink(QUOTE_MESSAGE);
  return (
    <>
      <div
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-gray-200 bg-white px-3 pt-2.5 lg:hidden"
        style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }}
      >
        <a
          href={CONTACT.phoneHref}
          className="btn-outline !min-h-[46px] whitespace-nowrap !px-2 text-[14px]"
        >
          <Icon name="phone" className="h-4 w-4" />
          {t("actions.callNow")}
        </a>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp !min-h-[46px] whitespace-nowrap !px-2 text-[14px]"
        >
          <Icon name="whatsapp" className="h-5 w-5" />
          {t("actions.whatsapp")}
        </a>
      </div>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("actions.chatAria")}
        className="fixed bottom-6 end-6 z-40 hidden h-14 items-center gap-2 rounded-sm bg-whatsapp px-5 text-sm font-semibold text-white shadow-card-hover transition-colors hover:bg-whatsapp-dark lg:flex"
      >
        <Icon name="whatsapp" className="h-6 w-6" />
        {t("actions.chatWhatsapp")}
      </a>
    </>
  );
}
