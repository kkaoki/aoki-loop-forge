import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument, type LegalSection } from "../components/legal-document";
import { PageShell } from "../components/page-shell";

const sections: LegalSection[] = [
  { id: "scope", number: "01", title: "Scope of work", content: <p>Each engagement is governed by the scope, responsibilities, timelines, and commercial terms agreed in writing for that project. This website describes our approach generally; the signed agreement for your engagement always takes precedence.</p> },
  { id: "responsibilities", number: "02", title: "Responsibilities", content: <p>We are responsible for delivering the agreed system with reasonable skill and care. You are responsible for timely access to the people, information, and systems the work depends on, and for decisions that only your organisation can make.</p> },
  { id: "ownership", number: "03", title: "Ownership and handoff", content: <p>On completion and settlement, deliverables, documentation, credentials, and operating control transfer to you. Our systems are built to run and designed to leave: no hidden dependencies, no lock-in by design.</p> },
  { id: "liability", number: "04", title: "Liability", content: <p>Liability limits, warranties, and remedies are defined in each written agreement. Nothing on this page excludes liability that cannot be excluded by law.</p> },
  { id: "changes", number: "05", title: "Changes to these terms", content: <p>We may update this document as our practice evolves. The version and effective date above identify the current draft; material changes will be noted on this page.</p> },
];

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "Terms — Aoki Labs" },
    { name: "description", content: "Our engagements are governed by the scope, responsibilities, timelines, and commercial terms agreed in writing for each project." },
    { property: "og:title", content: "Terms — Aoki Labs" },
    { property: "og:description", content: "Our engagements are governed by the scope, responsibilities, timelines, and commercial terms agreed in writing for each project." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Terms,
});

function Terms() {
  return <PageShell index="08" eyebrow="Policy / Terms" title="Clear terms. No fog." intro="Our engagements are governed by the scope, responsibilities, timelines, and commercial terms agreed in writing for each project." accent="cobalt">
    <LegalDocument documentId="AOKI-POL-TERMS" sections={sections} />
  </PageShell>;
}
