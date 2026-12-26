import type { ReactElement } from "react";
import type { Metadata, Viewport } from "next";
import {
  Poppins,
  Source_Serif_4,
  Noto_Sans_Devanagari,
  Noto_Sans_Malayalam,
  Noto_Sans_Arabic,
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { ActionBar } from "@/components/layout/ActionBar";
import { SkipLink } from "@/components/layout/SkipLink";
import { LANGUAGES, STORAGE_KEY } from "@/i18n/config";
import { I18nProvider } from "@/i18n/I18nProvider";
import { CONTACT, SITE } from "@/lib/constants";
import { assetPath } from "@/lib/asset-path";
import { serializeJsonLd } from "@/lib/jsonLd";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

// Headline serif: gives the brand an editorial, print-house voice. Latin only.
const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

// Script fonts for the non-Latin languages. They are split by unicode-range and set to
// preload:false, so a browser only downloads one when that script is actually on screen.
const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-dv",
  display: "swap",
  preload: false,
});
const notoMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  variable: "--font-ml",
  display: "swap",
  preload: false,
});
const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-ar",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Digital & Offset Printing in Kozhikode`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  icons: {
    icon: assetPath("/favicon.ico"),
  },
  keywords: [
    "printing press Kozhikode",
    "printing press Calicut",
    "digital printing Kozhikode",
    "offset printing Kerala",
    "ID card printing Calicut",
    "pre inked stamp Kozhikode",
    "lamination Calicut",
    "hard binding",
    "spiral binding",
    "photocopy Kozhikode",
    "pre ink stamps",
    "DTP services",
    "Sthiratha",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Digital & Offset Printing in Kozhikode`,
    description: SITE.description,
    locale: "en_IN",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sthiratha: printing, binding and ID cards in Kozhikode",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-image.jpg"],
    title: `${SITE.name} | Digital & Offset Printing in Kozhikode`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const BOOT_SCRIPT = `(function(d){d.classList.add('js');try{var l=localStorage.getItem(${JSON.stringify(
  STORAGE_KEY,
)});if(l&&${JSON.stringify(
  LANGUAGES.map((language) => language.code),
)}.indexOf(l)>-1){d.lang=l;d.dir=l==='ar'?'rtl':'ltr'}}catch(e){}})(document.documentElement)`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "PrintShop",
      "@id": `${SITE.url}/#business`,
      name: SITE.fullName,
      alternateName: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/images/sthiratha-logo.png`,
      image: `${SITE.url}/images/og-image.jpg`,
      description: SITE.description,
      foundingDate: String(SITE.founded),
      telephone: "+91 98471 66333",
      email: CONTACT.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "S.K. Arcade, Kannur Road, West Nadakkave, Vandipetta, West Hill",
        addressLocality: "Kozhikode",
        addressRegion: "Kerala",
        postalCode: "673011",
        addressCountry: "IN",
      },
      areaServed: { "@type": "City", name: "Kozhikode" },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:30",
        closes: "19:30",
      },
      // Deliberately omitted until real data exists: aggregateRating, review, geo, priceRange, sameAs.
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.fullName,
      publisher: { "@id": `${SITE.url}/#business` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }): ReactElement {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${serif.variable} ${notoDevanagari.variable} ${notoMalayalam.variable} ${notoArabic.variable}`}
    >
      <head>
        {/* Enables scroll-reveal styles only when JavaScript is running. */}
        <script
          dangerouslySetInnerHTML={{
            // Adds html.js, and applies a saved language/direction before first paint so
            // Arabic never flashes left-to-right.
            __html: BOOT_SCRIPT,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white font-sans text-dark antialiased">
        <I18nProvider>
          <SkipLink />
          <script
            type="application/ld+json"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
          />
          <ScrollProgress />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <ActionBar />
        </I18nProvider>
      </body>
    </html>
  );
}
