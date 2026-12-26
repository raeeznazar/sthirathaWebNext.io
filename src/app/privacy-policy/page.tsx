import type { ReactElement } from "react";
import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { pageMeta } from "@/lib/seo";
import { CONTACT, SITE } from "@/lib/constants";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy | Sthiratha",
  description: `How ${SITE.name} collects and uses the information you share with us.`,
  path: "/privacy-policy",
});

export default function PrivacyPage(): ReactElement {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        {SITE.fullName} (&quot;Sthiratha&quot;, &quot;we&quot;) respects your privacy. This page
        explains what information we collect through this website and how we use it.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Enquiry details.</strong> If you use our contact form, we receive your name, phone
          number, optional email address and the message you write.
        </li>
        <li>
          <strong>Files and artwork.</strong> If you send us files for printing by WhatsApp, email
          or in person, we use them only to complete your job.
        </li>
        <li>
          <strong>Basic technical data.</strong> Like most websites, our hosting may record standard
          technical information such as browser type and pages visited.
        </li>
      </ul>

      <h2>How we use it</h2>
      <p>
        We use your details to reply to your enquiry, prepare quotes and deliver the printing
        services you request. We do not sell your information.
      </p>

      <h2>Keeping your files and data</h2>
      <p>
        We keep enquiry details and job files only as long as needed to serve you and for our
        business records. Contact us if you would like your details removed.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>{" "}
        or call <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>.
      </p>
    </LegalPage>
  );
}
