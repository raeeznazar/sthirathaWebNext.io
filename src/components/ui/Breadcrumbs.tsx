import type { ReactElement } from "react";
import Link from "next/link";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({
  items,
  align = "center",
}: {
  items: Crumb[];
  align?: "center" | "start";
}): ReactElement {
  return (
    <nav aria-label="Breadcrumb" className="mt-4">
      <ol
        className={`flex flex-wrap items-center ${align === "center" ? "justify-center" : "justify-start"} gap-2 text-sm text-white/70`}
      >
        {items.map((item, index) => (
          <li
            key={item.label}
            className="flex items-center gap-2 [&:not(:first-child)]:before:content-['/']"
          >
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-white">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-white">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
