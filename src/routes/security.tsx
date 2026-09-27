import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LegalDocument, type LegalSection } from "../components/legal-document";
import { PageShell } from "../components/page-shell";
import { Button } from "../components/ui/button";

const sections: LegalSection[] = [
  { id: "principles", number: "01", title: "Operating principles", content: <p>Systems are designed around least privilege, traceable actions, deliberate access, and practical handover. Permission is explicit, scoped, and revocable; movement of data is purpose-bound; failure is visible, contained, and recoverable.</p> },
  { id: "architecture", number: "02", title: "Control architecture", content: <p>The interactive trace below shows the shape every engagement takes: customer data passes a permission gate, receives minimum required access, and produces customer-owned output. Select any node to inspect its status.</p> },
  { id: "handoff", number: "03", title: "Handoff and ownership", content: <p>On completion, results, documentation, credentials, and operating control return to your team. We retain no standing access to customer systems after the agreed support window closes.</p> },
  { id: "reporting", number: "04", title: "Reporting a concern", content: <p>Security or privacy concerns can be raised through the <a href="/complaints" className="underline underline-offset-4">complaints channel</a> or by writing to <a href="mailto:security@aoki-labs.com" className="underline underline-offset-4">security@aoki-labs.com</a>. Verified reports receive a response within a reasonable window.</p> },
];

const architecture = [
  { name: "Customer Data", label: "SOURCE / 01", detail: "Information remains inside the environment and services you approve.", status: "CUSTOMER CONTROLLED" },
  { name: "Permission Gate", label: "BOUNDARY / 02", detail: "Every connection receives an explicit, reviewable scope before it can act.", status: "ACCESS DECLARED" },
  { name: "Minimum Required Access", label: "LOGIC / 03", detail: "The workflow receives only the fields and actions needed for its defined job.", status: "SCOPE REDUCED" },
  { name: "Customer-Owned Output", label: "OUTPUT / 04", detail: "Results, documentation, credentials, and operating control return to your team.", status: "OWNERSHIP COMPLETE" },
];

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
  const [active, setActive] = useState(0);
  const selected = architecture[active] ?? architecture[0];

  return <PageShell index="09" eyebrow="Privacy / Control architecture" title="Control is the feature." intro="Privacy is not a claim added after the build. It is the shape of the system: deliberate boundaries, minimum access, traceable movement, and customer ownership." accent="jade">
    <LegalDocument documentId="AOKI-POL-SECURITY" sections={sections}>
    <div className="border-b border-border">
      <div className="flex items-center justify-between border-b border-border p-4 font-mono text-[9px] font-semibold"><span>ARCHITECTURE / LIVE TRACE</span><span>ACCESS / MINIMISED</span></div>
      <div className="relative grid md:grid-cols-4">
        <div className="flow-track absolute left-[12.5%] right-[12.5%] top-[72px] hidden h-px bg-foreground/25 md:block"><span /></div>
        {architecture.map((node, index) => (
          <Button key={node.name} type="button" variant="ghost" onClick={() => setActive(index)} aria-pressed={active === index} className={`group relative block h-auto min-h-52 whitespace-normal rounded-none border-b border-border p-5 text-left shadow-none transition-colors md:border-b-0 md:border-r ${active === index ? "bg-jade" : "bg-background hover:bg-apricot hover:text-foreground"}`}>
            <span className={`relative z-10 block size-5 border border-foreground ${active >= index ? "bg-coral" : "bg-background"}`} />
            <span className="mt-12 block font-mono text-[8px] font-semibold">{node.label}</span>
            <span className="mt-4 block font-display text-xl font-semibold uppercase leading-tight">{node.name}</span>
          </Button>
        ))}
      </div>
      <div className="grid border-t border-border bg-foreground text-primary-foreground md:grid-cols-[.7fr_1.3fr]">
        <div className="border-b border-primary-foreground/20 p-5 md:border-b-0 md:border-r md:p-7"><p className="font-mono text-[9px]">ACTIVE NODE / {String(active + 1).padStart(2, "0")}</p><p className="mt-8 font-display text-2xl font-semibold uppercase text-apricot">{selected?.status}</p></div>
        <p className="p-5 text-lg leading-relaxed md:p-7">{selected?.detail}</p>
      </div>
    </div>
    <div className="grid border-b border-border sm:grid-cols-2">
      {[{ label: "PERMISSION", value: "Explicit, scoped, revocable" }, { label: "MOVEMENT", value: "Purpose-bound and traceable" }, { label: "FAILURE", value: "Visible, contained, recoverable" }, { label: "HANDOFF", value: "Credentials and control transferred" }].map(item => <div key={item.label} className="min-h-36 border-r border-border p-5 last:border-r-0 sm:[&:nth-child(-n+2)]:border-b"><p className="font-mono text-[9px] text-muted-foreground">{item.label}</p><p className="mt-9 font-display text-xl font-semibold uppercase">{item.value}</p></div>)}
    </div>
    </LegalDocument>
  </PageShell>;
}
