import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument, type LegalSection } from "../components/legal-document";
import { PageShell } from "../components/page-shell";
import { AccessTrace } from "../components/access-trace";
import { Button } from "../components/ui/button";

export const Route = createFileRoute("/security")({
  head: () => ({ meta: [
    { title: "Security — Aoki Labs" },
    { name: "description", content: "See how Aoki Labs structures customer data, permission gates, minimum access, and customer-owned automation outputs." },
    { property: "og:title", content: "Security — Aoki Labs" },
    { property: "og:description", content: "Systems are designed around least privilege, traceable actions, deliberate access, and practical handover—not hidden dependencies." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Security,
});

function Security() {
  const sections: LegalSection[] = [
    { id: "architecture", number: "01", title: "Control architecture", content: <p>Every system follows the same path: customer data, a permission gate, minimum required access, and customer-owned output. Select a node above to inspect it.</p> },
    { id: "access", number: "02", title: "Access management", content: <p>Access is explicit, scoped to the job, reviewable, and revocable. Credentials are transferred at handoff.</p> },
    { id: "incidents", number: "03", title: "Failure handling", content: <p>Failures are designed to be visible, contained, and recoverable, with logs your team can read.</p> },
    { id: "disclosure", number: "04", title: "Reporting a concern", content: <p>Report security concerns to security@aoki-labs.com. Security concerns are acknowledged within 24 hours and prioritized based on severity.</p> },
  ];

  return <PageShell index="09" eyebrow="Privacy / Control architecture" title="Control is the feature." intro="Privacy is not a claim added after the build. It is the shape of the system: deliberate boundaries, minimum access, traceable movement, and customer ownership." accent="jade">
    <LegalDocument documentId="AOKI-SEC-001" sections={sections}>
    <AccessTrace />
    <div className="grid border-t border-border sm:grid-cols-2">
      {[{ label: "PERMISSION", value: "Explicit, scoped, revocable" }, { label: "MOVEMENT", value: "Purpose-bound and traceable" }, { label: "FAILURE", value: "Visible, contained, recoverable" }, { label: "HANDOFF", value: "Credentials and control transferred" }].map(item => <div key={item.label} className="min-h-32 border-b border-r border-border p-5"><p className="font-mono text-[9px] text-muted-foreground">{item.label}</p><p className="mt-8 font-display text-xl font-semibold uppercase">{item.value}</p></div>)}
    </div>
    </LegalDocument>
  </PageShell>;
}
