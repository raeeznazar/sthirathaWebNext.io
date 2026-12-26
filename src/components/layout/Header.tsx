"use client";

import type { ReactElement } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/Icon";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { CONTACT, NAV_LINKS, QUOTE_MESSAGE, whatsappLink } from "@/lib/constants";
import { assetPath } from "@/lib/asset-path";

const SECTION_IDS = ["home", "services", "process", "contact"];

export function Header(): ReactElement {
  const { t } = useTranslation();
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const isAboutPage = pathname === "/about" || pathname === "/about/";
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    if (!isMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const activeKey = isAboutPage ? "about" : isHome ? activeSection : "";
  const closeMenu = () => setIsMenuOpen(false);
  const wa = whatsappLink(QUOTE_MESSAGE);

  return (
    <header
      id="navbar"
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white transition-shadow duration-300 ${
        isSticky ? "border-gray-200 shadow-soft" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-8xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-h-[44px] shrink-0 items-center"
          onClick={closeMenu}
          aria-label={t("nav.homeAria")}
        >
          <Image
            src={assetPath("/images/sthiratha-logo.png")}
            alt="Sthiratha Press & Digital Printing logo"
            width={110}
            height={52}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </Link>

        <div className="flex items-center gap-1 lg:gap-0">
          <nav className="hidden lg:flex lg:items-center" aria-label={t("nav.primary")}>
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => {
                const isActive = activeKey === link.key;
                return (
                  <li key={link.key}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`group relative block py-2 text-sm font-medium transition-colors ${
                        isActive ? "text-primary-600" : "text-dark hover:text-primary-600"
                      }`}
                    >
                      {t(`nav.${link.key}`)}
                      <span
                        className={`absolute -bottom-0.5 inset-x-0 h-0.5 origin-left bg-brand-red transition-transform duration-300 ease-premium rtl:origin-right ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="ms-7 flex items-center gap-4 border-s border-gray-200 ps-7">
              <a
                href={CONTACT.phoneHref}
                className="flex items-center gap-2 text-sm font-semibold text-dark transition-colors hover:text-primary-600"
              >
                <Icon name="phone" className="h-4 w-4 text-primary-500" />
                <bdi dir="ltr">{CONTACT.phone}</bdi>
              </a>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp !min-h-[42px] !px-4"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
                {t("actions.whatsappUs")}
              </a>
            </div>
          </nav>

          <LanguageSwitcher className="lg:ms-3" />

          <button
            ref={menuButtonRef}
            type="button"
            className="-me-2 flex h-11 w-11 items-center justify-center rounded-sm text-dark transition-colors hover:bg-gray-100 lg:hidden"
            aria-controls="primary-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <Icon name={isMenuOpen ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="fixed inset-x-0 bottom-0 top-[3.9rem] z-[-1] bg-dark/40 lg:hidden"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
      {isMenuOpen && (
        <nav
          id="primary-navigation"
          aria-label={t("nav.mobile")}
          className="animate-menuIn absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-gray-100 bg-white px-4 pb-5 pt-2 shadow-card lg:hidden"
        >
          <ul>
            {NAV_LINKS.map((link) => {
              const isActive = activeKey === link.key;
              return (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-[48px] items-center border-b border-gray-100 px-1 text-base font-medium transition-colors ${
                      isActive ? "text-primary-600" : "text-dark"
                    }`}
                  >
                    {t(`nav.${link.key}`)}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href={CONTACT.phoneHref} onClick={closeMenu} className="btn-outline">
              <Icon name="phone" className="h-4 w-4" />
              {t("actions.call")}
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="btn-whatsapp"
            >
              <Icon name="whatsapp" className="h-4 w-4" />
              {t("actions.whatsapp")}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
