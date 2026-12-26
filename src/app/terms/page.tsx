import type { ReactElement } from "react";
import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { pageMeta } from "@/lib/seo";
import { CONTACT, SITE } from "@/lib/constants";

export const metadata: Metadata = pageMeta({
  title: "Terms & Conditions | Sthiratha",
  description: `Terms for using the ${SITE.name} website and ordering our printing services.`,
  path: "/terms",
});

export default function TermsPage(): ReactElement {
  return (
    <LegalPage title="Terms & Conditions">
      <p>
        By using this website and ordering from {SITE.fullName}, you agree to the following terms.
      </p>

      <h2>Quotes and orders</h2>
      <p>
        Quotes are based on the details you give us (quantity, size, paper, finishing). If the
        requirements change, the price and timeline may change. We will confirm these with you
        before starting work.
      </p>

      <h2>Artwork and proofs</h2>
      <p>
        You are responsible for the content, spelling and accuracy of the files you supply. Please
        check proofs carefully before approving. Once approved and printed, errors in approved
        content cannot be reprinted free of charge.
      </p>

      <h2>Copyright and content</h2>
      <p>
        By sending us a file, you confirm you have the right to have it printed. We may decline jobs
        that are unlawful or infringe someone else&apos;s rights.
      </p>

      <h2>Colour and finish</h2>
      <p>
        Printed colours can differ slightly from what you see on a screen, and from batch to batch.
        Ask us if colour accuracy is critical for your job.
      </p>

      <h2>Collection and payment</h2>
      <p>
        Jobs are ready for collection once we notify you. Payment terms are confirmed when your
        order is accepted.
      </p>

      <h2>Contact</h2>
      <p>
        For anything related to these terms, email{" "}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call{" "}
        <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>.
      </p>
    </LegalPage>
  );
}
