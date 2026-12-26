import type { ReactNode, ReactElement } from "react";
import { Reveal } from "@/components/motion/Reveal";

export function SectionHeading({
  title,
  children,
  align = "center",
  light = false,
  className = "",
}: {
  title: ReactNode;
  children?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}): ReactElement {
  const alignment = align === "center" ? "mx-auto text-center" : "text-start";
  return (
    <Reveal className={`mb-10 max-w-2xl sm:mb-14 ${alignment} ${className}`}>
      <h2 className={`section-title ${light ? "!text-white" : ""}`}>{title}</h2>
      {children && (
        <p className={`mt-4 text-base leading-relaxed ${light ? "text-white/70" : "text-muted"}`}>
          {children}
        </p>
      )}
    </Reveal>
  );
}
