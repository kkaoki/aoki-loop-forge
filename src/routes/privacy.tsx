import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument, type LegalSection } from "../components/legal-document";
import { PageShell } from "../components/page-shell";

const sections: LegalSection[] = [
  { id: "collection", number: "01", title: "What we collect", content: <p>We collect only what is needed to communicate with you, deliver our work, and maintain secure systems: contact details you provide, project materials you share, and basic technical logs required to keep this website reliable.</p> },
  { id: "use", number: "02", title: "How we use it", content: <p>Information is used to respond to enquiries, scope and deliver engagements, operate and secure our systems, and meet legal obligations. We do not sell personal information, and we do not use your data to train third-party models.</p> },
  { id: "access", number: "03", title: "Access and minimisation", content: <p>Access to customer information follows the same principle as our automation work: minimum required access. Team members and systems receive only the fields and permissions needed for their defined job, and access is reviewed and revoked when the job ends.</p> },
  { id: "retention", number: "04", title: "Retention and deletion", content: <p>We retain project information for the duration of the engagement and any agreed support window, then delete or return it. You may request a copy, correction, or deletion of your personal information at any time by writing to us.</p> },
  { id: "contact", number: "05", title: "Contact", content: <p>Questions about this document or your data: <a href="mailto:privacy@aoki-labs.com" className="underline underline-offset-4">privacy@aoki-labs.com</a>. We respond to verified requests within a reasonable statutory window.</p> },
];

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy — Aoki Labs" },
    { name: "description", content: "We collect only what is needed to communicate, deliver our work, and maintain secure systems. We do not sell personal information." },
    { property: "og:title", content: "Privacy — Aoki Labs" },
    { property: "og:description", content: "We collect only what is needed to communicate, deliver our work, and maintain secure systems. We do not sell personal information." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Privacy,
});

function Privacy() {
  return <PageShell index="06" eyebrow="Policy / Privacy" title="Your data stays yours." intro="We collect only what is needed to communicate, deliver our work, and maintain secure systems. We do not sell personal information." accent="jade">
    <LegalDocument documentId="AOKI-POL-PRIVACY" sections={sections} />
  </PageShell>;
}
