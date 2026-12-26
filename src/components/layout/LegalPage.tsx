import type { ReactNode, ReactElement } from "react";
import { Container } from "@/components/ui/Container";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}): ReactElement {
  return (
    <section className="bg-white pb-20 pt-32">
      <Container>
        <article lang="en" dir="ltr" className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold text-dark sm:text-4xl">{title}</h1>
          <div className="mt-8 space-y-6 leading-relaxed text-muted [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-dark [&_a]:font-medium [&_a]:text-primary-600 [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:ps-6">
            {children}
          </div>
        </article>
      </Container>
    </section>
  );
}
