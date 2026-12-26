import type { MetadataRoute } from "next";
import { SERVICE_PAGES } from "@/data/service-pages";
import { SITE } from "@/lib/constants";

export const dynamic = "force-static";

// Fixed dates, updated by hand when a page's content really changes. (A "now" date on every
// build teaches Google to ignore lastmod.)
const UPDATED = "2026-12-26";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    ...SERVICE_PAGES.map((p) => `/services/${p.slug}`),
    "/privacy-policy",
    "/terms",
  ];
  return pages.map((path) => ({
    url: `${SITE.url}${path || "/"}`,
    lastModified: UPDATED,
  }));
}
