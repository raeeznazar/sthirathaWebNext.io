"use client";

import type { ReactElement } from "react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Direction the content travels in from. */
  direction?: "up" | "left" | "right";
  /** Delay in seconds, handy for staggering grid items. */
  delay?: number;
  as?: "div" | "li" | "article" | "section" | "ul";
};

// One shared observer for every Reveal on the page (cheaper than one per element).
let sharedObserver: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            sharedObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
  }
  return sharedObserver;
}

/** Lightweight CSS-based scroll reveal. Replaces framer-motion to cut JS payload. */
export function Reveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  as = "div",
}: RevealProps): ReactElement {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = getObserver();
    observer.observe(el);
    return () => observer.unobserve(el);
  }, []);

  const Tag = as as "div";
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`reveal ${className}`}
      data-dir={direction}
      style={{ "--reveal-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
