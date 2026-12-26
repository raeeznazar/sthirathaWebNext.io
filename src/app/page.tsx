import type { ReactElement } from "react";
import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { Contact } from "@/components/sections/Contact";
import { FAQS } from "@/data/faq";
import { serializeJsonLd } from "@/lib/jsonLd";
import { pageMeta } from "@/lib/seo";

const TITLE = "Printing Press in Kozhikode (Calicut) | Sthiratha Since 1980";
const DESCRIPTION =
  "Digital & offset printing, binding, lamination, ID cards and pre-inked stamps in Kozhikode (Calicut). Trusted since 1980. Send your file on WhatsApp.";

export const metadata: Metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: "/" });

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage(): ReactElement {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      <Hero />
      <Services />
      <WhyUs />
      <Process />
      <CtaBand />
      <Faq />
      <Contact />
    </>
  );
}
