import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

const OG_IMAGE = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Sthiratha: printing, binding and ID cards in Kozhikode",
};

/** Full OpenGraph + Twitter metadata for a page (Next.js does not deep-merge these from the layout). */
export function pageMeta({
  title,
  description,
  path,
  socialTitle,
}: {
  title: string;
  description: string;
  path: string;
  socialTitle?: string;
}): Metadata {
  const shown = socialTitle ?? title;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`,
      siteName: SITE.name,
      locale: "en_IN",
      title: shown,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: shown, description, images: [OG_IMAGE.url] },
  };
}
