import type { ReactElement } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { assetPath } from "@/lib/asset-path";

// Legacy URL kept alive for old links and search results. Static hosting can't send
// HTTP redirects from Next, so this page redirects in the browser (Netlify also 301s it).
export const metadata: Metadata = {
  title: "About Us",
  robots: { index: false, follow: true },
  alternates: { canonical: "/about" },
};

export default function LegacyAboutRedirect(): ReactElement {
  const target = assetPath("/about/");
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <p className="px-4 py-32 text-center">
        This page has moved to{" "}
        <Link href="/about" className="font-semibold text-primary-600 underline">
          Our story
        </Link>
        .
      </p>
    </>
  );
}
