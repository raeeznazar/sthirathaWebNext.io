import type { ReactElement } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServiceActions } from "@/components/sections/ServiceActions";
import { SERVICE_PAGES, getServicePage } from "@/data/service-pages";
import { SERVICES } from "@/data/services";
import { CONTACT, MAPS_DIRECTIONS_HREF, SITE } from "@/lib/constants";
import { serializeJsonLd } from "@/lib/jsonLd";
import { pageMeta } from "@/lib/seo";
import { assetPath } from "@/lib/asset-path";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  return pageMeta({
    title: page.title,
    description: page.description,
    path: `/services/${page.slug}`,
  });
}

export default async function ServicePageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ReactElement> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const url = `${SITE.url}/services/${page.slug}`;
  const covered = SERVICES.filter((s) => page.serviceIds.includes(s.id));
  const related = SERVICE_PAGES.filter((p) => page.related.includes(p.slug));
  const quoteText = `Hi Sthiratha, I'd like a quote for: ${covered.map((s) => s.title).join(" / ")}.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: page.h1, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.h1,
        description: page.description,
        serviceType: covered.map((s) => s.title).join(", "),
        provider: { "@id": `${SITE.url}/#business` },
        areaServed: { "@type": "City", name: "Kozhikode" },
        url,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-dark via-[#1a2748] to-primary-800 pb-14 pt-28 text-white sm:pt-32">
        <div className="bg-halftone-light absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: page.h1 }]} align="start" />
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            {page.h1}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {page.intro}
          </p>
          <ServiceActions message={quoteText} />
        </Container>
      </section>

      <article className="bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="order-2 space-y-10 lg:order-none lg:col-span-7">
              {page.sections.map((section) => (
                <Reveal as="section" key={section.h2}>
                  <h2 className="font-display text-2xl font-semibold text-dark sm:text-3xl">
                    {section.h2}
                  </h2>
                  {section.paragraphs?.map((p) => (
                    <p key={p} className="mt-3 leading-relaxed text-muted">
                      {p}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-4 space-y-2.5 text-muted">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <Icon
                            name="check"
                            className="mt-1 h-4 w-4 flex-shrink-0 text-whatsapp-dark"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              ))}

              <section>
                <h2 className="font-display text-2xl font-semibold text-dark sm:text-3xl">
                  Questions
                </h2>
                <div className="mt-4 space-y-3">
                  {page.faqs.map((f) => (
                    <details
                      key={f.q}
                      className="group rounded-xl bg-primary-50 px-5 ring-1 ring-primary-100 open:bg-white open:shadow-card"
                    >
                      <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-4 py-3 text-start font-semibold text-dark">
                        {f.q}
                        <Icon
                          name="chevron-down"
                          className="faq-chevron h-5 w-5 flex-shrink-0 text-brand-red transition-transform duration-300"
                        />
                      </summary>
                      <p className="pb-4 text-sm leading-relaxed text-muted">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            </div>

            <aside className="contents lg:col-span-5 lg:block lg:space-y-8">
              <div className="order-1 overflow-hidden rounded-2xl bg-primary-50 shadow-card ring-1 ring-dark/5 lg:order-none">
                <Image
                  src={assetPath(page.image)}
                  alt={page.imageAlt}
                  width={900}
                  height={675}
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="h-auto w-full"
                />
              </div>

              <div className="order-3 rounded-2xl bg-primary-50 p-6 ring-1 ring-primary-100 lg:order-none">
                <h2 className="font-display text-xl font-semibold text-dark">
                  Visit our print shop in West Nadakkave, Kozhikode
                </h2>
                <address className="mt-3 text-sm not-italic leading-relaxed text-muted">
                  <bdi dir="ltr">{CONTACT.address}</bdi>
                  <br />
                  {CONTACT.hours}
                  <br />
                  <a
                    className="font-semibold text-dark hover:text-primary-600"
                    href={CONTACT.phoneHref}
                  >
                    <bdi dir="ltr">{CONTACT.phone}</bdi>
                  </a>
                </address>
                <a
                  href={MAPS_DIRECTIONS_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[44px] items-center text-sm font-semibold text-primary-600 hover:text-primary-700"
                >
                  Get directions
                </a>
              </div>

              <div className="order-4 lg:order-none">
                <h2 className="font-display text-xl font-semibold text-dark">Related services</h2>
                <ul className="mt-3 divide-y divide-primary-100 overflow-hidden rounded-xl bg-white ring-1 ring-primary-100">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={`/services/${r.slug}`}
                        className="flex min-h-[48px] items-center px-4 text-dark transition-colors hover:bg-primary-50 hover:text-primary-600"
                      >
                        {r.h1}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/#services"
                      className="flex min-h-[48px] items-center px-4 text-dark transition-colors hover:bg-primary-50 hover:text-primary-600"
                    >
                      All services
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </article>

      <CtaBand />
    </>
  );
}
