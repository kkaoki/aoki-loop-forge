import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/page-shell";
import { Kinetic, Reveal } from "../components/motion";

const process = [
  { stage: "Discover", action: "Define the workflow, the data it touches, and the constraints your security team requires.", artifact: "ENGINEERING BRIEF" },
  { stage: "Map", action: "Trace the data flows, systems, and human decisions the workflow depends on across your environment.", artifact: "SYSTEM MAP" },
  { stage: "Build", action: "Deploy the private stack as code inside your VPC: inference, redaction, retrieval, and your keys.", artifact: "DEPLOYED STACK" },
  { stage: "Test", action: "Evaluate outputs, failure recovery, and operational behavior against agreed acceptance criteria.", artifact: "VALIDATION EVIDENCE" },
  { stage: "Deploy", action: "Run one real workflow end to end against your live data, inside your audited boundary.", artifact: "LIVE WORKFLOW" },
  { stage: "30-day support", action: "We stand beside the system for 30 days, resolving whatever the real workload exposes.", artifact: "HYPERCARE LOG" },
  { stage: "Handoff", action: "Source, deployment controls, and the knowledge to operate the system transfer to your team.", artifact: "CUSTOMER OWNERSHIP" },
  { stage: "Managed operations or paid recheck", action: "Stay on our managed operations, or take it in-house and book a paid recheck when you need us again.", artifact: "YOUR DECISION" },
];

export const Route = createFileRoute("/how-it-works")({ head: () => ({ meta: [{ title: "The Aoki Method — Aoki Labs" }, { name: "description", content: "The Aoki method in eight stages: discover, map, build, test, deploy, 30-day support, handoff, and managed operations or a paid recheck." }, { property: "og:title", content: "The Aoki Method — Aoki Labs" }, { property: "og:description", content: "From engineering brief to customer-owned ecosystem: eight stages of architecture, deployment, validation, and handoff." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Method });

function Method() {
  return (
    <PageShell index="01" eyebrow="Engineering method / 01—08" title="Architect the unknown." intro="Complexity is the starting material. We trace the enterprise ecosystem, test novel interactions, and engineer private software and infrastructure around the operational reality—not a prebuilt template." accent="cobalt">
      <div className="mt-16 grid border border-border bg-cobalt text-primary-foreground md:grid-cols-[.75fr_1.25fr]">
        <div className="border-b border-primary-foreground/30 p-6 md:border-b-0 md:border-r md:p-8">
          <p className="font-mono text-xs font-semibold">THE AOKI METHOD / 01—08</p>
          <p className="mt-16 font-display text-4xl font-semibold uppercase leading-[.9] md:text-6xl">Built to run.<br /><span className="text-apricot">Yours to keep.</span></p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4">
          {process.map((item, index) => <div key={item.stage} className="flex min-h-32 min-w-0 flex-col justify-between border-b border-r border-primary-foreground/30 p-4 md:p-5"><span className="font-mono text-xs">0{index + 1}</span><span className="break-words font-display text-xs font-semibold uppercase leading-[1.2]">{item.stage}</span></div>)}
        </div>
      </div>

      <ol className="mt-10 border-l border-t border-border">
        {process.map((item, index) => (
          <Reveal as="li" key={item.stage} delay={Math.min(index * 0.04, 0.2)} className="group grid border-b border-r border-border transition-colors hover:bg-apricot md:grid-cols-[100px_.8fr_1.3fr_.8fr]">
            <div className="border-b border-border p-5 md:border-b-0 md:border-r"><span className="font-mono text-xs font-semibold">0{index + 1}</span></div>
            <div className="border-b border-border p-5 md:border-b-0 md:border-r"><h2 className="break-words font-display text-2xl font-semibold uppercase md:text-3xl">{item.stage}</h2></div>
            <div className="border-b border-border p-5 md:border-b-0 md:border-r"><p className="max-w-md text-sm leading-relaxed">{item.action}</p></div>
            <div className="flex items-end p-5"><div><p className="font-mono text-xs text-muted-foreground">OUTPUT</p><p className="mt-3 font-mono text-xs font-semibold">{item.artifact}</p></div></div>
          </Reveal>
        ))}
      </ol>

      <div className="mt-16 grid gap-8 border-t border-border pt-8 md:grid-cols-2">
        <Kinetic as="h2" className="font-display text-4xl font-semibold uppercase md:text-6xl">Confidence is an output.</Kinetic>
        <p className="max-w-lg text-lg leading-relaxed">You own the architecture, understand the intelligence boundaries, and can operate, inspect, and extend the system without us. Handoff is not a closing meeting. It is the final engineering requirement.</p>
      </div>
    </PageShell>
  );
}
