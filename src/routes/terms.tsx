import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument, type LegalSection } from "../components/legal-document";
import { PageShell } from "../components/page-shell";

const sections: LegalSection[] = [
  { id: "site", number: "01", title: "Use of this site", content: <p>This website provides information about Aoki Labs. Content is general and does not form an offer or agreement.</p> },
  { id: "engagements", number: "02", title: "Engagements", content: <p>Each project is governed by the scope, responsibilities, timelines, and commercial terms agreed in writing for that project.</p> },
  { id: "ownership", number: "03", title: "Ownership", content: <p>Unless agreed otherwise in writing, delivered systems, documentation, and credentials transfer to the client at handoff.</p> },
  { id: "liability", number: "04", title: "Liability", content: <p>Liability terms and operational scope limits are strictly governed by individual client master service agreements.</p> },
  { id: "changes", number: "05", title: "Changes", content: <p>We may update these terms. The version and effective date above identify the current document.</p> },
  { id: "contact", number: "06", title: "Contact", content: <p>Questions about these terms: hello@aoki-labs.com.</p> },
];

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "Terms — Aoki Labs" },
    { name: "description", content: "Terms for using the Aoki Labs website and how project engagements, ownership, and changes are handled." },
    { property: "og:title", content: "Terms — Aoki Labs" },
    { property: "og:description", content: "Clear terms for the Aoki Labs website and project engagements." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Terms,
});

function Terms() {
  return <PageShell index="08" eyebrow="Policy / Terms" title="Clear terms. No fog." intro="Our engagements are governed by the scope, responsibilities, timelines, and commercial terms agreed in writing for each project." accent="cobalt"><LegalDocument documentId="AOKI-TRM-001" sections={sections} /></PageShell>;
}
