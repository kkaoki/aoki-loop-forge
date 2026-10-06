import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument, type LegalSection } from "../components/legal-document";
import { PageShell } from "../components/page-shell";

const sections: LegalSection[] = [
  { id: "scope", number: "01", title: "Scope", content: <p>This notice explains how Aoki Labs handles personal information when you visit this website, contact us, or work with us.</p> },
  { id: "collected", number: "02", title: "What we collect", content: <><p>Information you send us: name, email, company, and the workflow details you choose to share.</p><p>Technical information needed to run the site securely, such as basic request logs.</p></> },
  { id: "use", number: "03", title: "How we use it", content: <p>To reply to you, scope and deliver work, maintain secure systems, and meet legal obligations. We do not sell personal information.</p> },
  { id: "client-data", number: "04", title: "Client system data", content: <p>Data processed inside client automations stays within the environments and permissions the client approves, under minimum required access.</p> },
  { id: "retention", number: "05", title: "Retention", content: <p>Data is retained only for the duration of the active engagement plus 30 days post-handoff, after which client logs are purged.</p> },
  { id: "rights", number: "06", title: "Your rights", content: <p>You can request access, correction, or deletion of your information by emailing privacy@aoki-labs.com.</p> },
];

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy — Aoki Labs" },
    { name: "description", content: "How Aoki Labs collects, uses, and protects personal information. We do not sell personal information." },
    { property: "og:title", content: "Privacy — Aoki Labs" },
    { property: "og:description", content: "How Aoki Labs collects, uses, and protects personal information." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Privacy,
});

function Privacy() {
  return <PageShell index="06" eyebrow="Policy / Privacy" title="Your data stays yours." intro="We collect only what is needed to communicate, deliver our work, and maintain secure systems. We do not sell personal information." accent="jade"><LegalDocument documentId="AOKI-PRV-001" sections={sections} /></PageShell>;
}
