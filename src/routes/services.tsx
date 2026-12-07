import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { PageShell } from "../components/page-shell";
import { capabilities } from "../lib/capabilities";
import { Kinetic, Reveal } from "../components/motion";

const services = [
  ...capabilities.map((capability) => ({ ...capability, outcome: capability.copy })),
  { title: "Advanced Operational Interfaces", type: "HUMAN / MACHINE CONTROL", outcome: "Purpose-built command surfaces make complex systems operable across software, devices, and physical environments.", signal: "CONTROL MADE TANGIBLE" },
  { title: "Data Architecture & Orchestration", type: "SCHEMAS / EVENT STREAMS", outcome: "Custom data models, event-driven orchestration, and traceable transformations give distributed operations a coherent foundation.", signal: "DATA CONTRACTS ALIGNED" },
  { title: "Reliability & System Observability", type: "FAILURE / RECOVERY / EVIDENCE", outcome: "Instrumented systems expose failure paths, reconcile state, and recover through deliberate, testable engineering.", signal: "RESILIENCE ENGINEERED" },
  { title: "Infrastructure Handoff & Enablement", type: "OPERATING KNOWLEDGE / OWNERSHIP", outcome: "Source, deployment controls, architecture documentation, and operating knowledge transfer to your team—not into a permanent agency dependency.", signal: "CUSTOMER CONTROL" },
];

export const Route = createFileRoute("/services")({ head: () => ({ meta: [{ title: "Enterprise Ecosystems & Engineering Capabilities — Aoki Labs" }, { name: "description", content: "Private automation ecosystems, AI and computer vision, bespoke operating platforms, and secure infrastructure engineered by Aoki Labs." }, { property: "og:title", content: "Enterprise Ecosystems & Engineering Capabilities — Aoki Labs" }, { property: "og:description", content: "Four core engineering disciplines. Eight capabilities spanning distributed systems, advanced interfaces, and customer-owned infrastructure." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Services });

function Services() {
  return (
    <PageShell index="02" eyebrow="Engineering capabilities / 01—08" title="Engineer the ecosystem." intro="A creative-technology laboratory for complex enterprise operations. Four core engineering disciplines—extended through advanced interfaces, data architecture, reliability, and infrastructure handoff." accent="jade">
      <div className="mt-16 border-l border-t border-border">
        {services.map((service, index) => (
          <Reveal as="article" key={service.title} delay={Math.min(index * 0.04, 0.2)} className="group grid min-h-48 border-b border-r border-border transition-colors hover:bg-jade md:grid-cols-[90px_1fr_1fr]">
            <div className="flex items-start justify-between border-b border-border p-5 md:border-b-0 md:border-r">
              <span className="font-mono text-xs font-semibold">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-mono text-xs transition-transform group-hover:rotate-45 md:hidden">↗</span>
            </div>
            <div className="border-b border-border p-5 md:border-b-0 md:border-r md:p-7">
              <p className="font-mono text-xs font-semibold text-muted-foreground group-hover:text-foreground">INPUT / {service.type}</p>
              <h2 className="mt-8 break-words font-display text-2xl font-semibold uppercase md:text-3xl">{service.title}</h2>
            </div>
            <div className="flex flex-col justify-between gap-8 p-5 md:p-7">
              <p className="max-w-md text-sm leading-relaxed">{service.outcome}</p>
              <p className="font-mono text-xs font-semibold">OUTPUT / {service.signal}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-16 flex flex-col justify-between gap-8 border-t border-border pt-8 md:flex-row md:items-end">
        <p className="max-w-lg font-display text-3xl font-semibold uppercase md:text-5xl">Complex operations deserve purpose-built architecture.</p>
        <Link to="/contact" className="w-fit border-b-2 border-coral pb-2 font-mono text-xs font-bold">BOOK A PILOT ↗</Link>
      </div>
    </PageShell>
  );
}