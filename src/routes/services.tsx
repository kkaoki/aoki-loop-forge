import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { MagneticCta } from "../components/motion/magnetic-cta";
import { PageShell } from "../components/page-shell";

const services = [
  { title: "Workflow Automation", type: "REPETITION", outcome: "Multi-step work runs on rules, not reminders.", signal: "TIME RETURNED" },
  { title: "AI-Powered Operations", type: "JUDGEMENT", outcome: "Context-heavy work gets a controlled intelligence layer.", signal: "DECISIONS ASSISTED" },
  { title: "System Integration", type: "CONNECTION", outcome: "Fragmented tools exchange the minimum information required.", signal: "TOOLS ALIGNED" },
  { title: "Custom Automation", type: "LOGIC", outcome: "Your edge cases become deliberate operating logic.", signal: "GAPS CLOSED" },
  { title: "Internal Tools", type: "INTERFACE", outcome: "Teams control complex workflows through one usable surface.", signal: "CONTROL VISIBLE" },
  { title: "Data Orchestration", type: "MOVEMENT", outcome: "Information arrives clean, traceable, and ready to act on.", signal: "INPUTS NORMALISED" },
  { title: "System Recovery", type: "RESILIENCE", outcome: "Failed steps surface clearly and recover without hidden damage.", signal: "FAILURES CONTAINED" },
  { title: "Handoff & Enablement", type: "OWNERSHIP", outcome: "Your team receives the keys, operating guide, and confidence.", signal: "DEPENDENCY REMOVED" },
];

export const Route = createFileRoute("/services")({ head: () => ({ meta: [{ title: "Automation Systems & Services — Aoki Labs" }, { name: "description", content: "Eight connected automation capabilities for private, controlled operations—from workflow design and AI operations to handoff." }, { property: "og:title", content: "Automation Systems & Services — Aoki Labs" }, { property: "og:description", content: "Eight connected capabilities for work that should run itself." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Services });

function Services() {
  return (
    <PageShell index="02" eyebrow="Systems / 01—08" title="Work that runs itself." intro="We engineer the operating layer between repetitive work and human judgement. Every system is private, observable, and built for your team to own." accent="jade">
      <div className="mt-16 border-l border-t border-border">
        {services.map((service, index) => (
          <article key={service.title} className="premium-glow group grid min-h-48 border-b border-r border-border transition-colors hover:bg-jade md:grid-cols-[90px_1fr_1fr]">
            <div className="flex items-start justify-between border-b border-border p-5 md:border-b-0 md:border-r">
              <span className="font-mono text-[10px] font-semibold">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-mono text-[9px] transition-transform group-hover:rotate-45 md:hidden">↗</span>
            </div>
            <div className="border-b border-border p-5 md:border-b-0 md:border-r md:p-7">
              <p className="font-mono text-[9px] font-semibold text-muted-foreground group-hover:text-foreground">INPUT / {service.type}</p>
              <h2 className="mt-8 font-display text-2xl font-semibold uppercase md:text-3xl">{service.title}</h2>
            </div>
            <div className="flex flex-col justify-between gap-8 p-5 md:p-7">
              <p className="max-w-md text-sm leading-relaxed">{service.outcome}</p>
              <p className="font-mono text-[9px] font-semibold">OUTPUT / {service.signal}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-16 flex flex-col justify-between gap-8 border-t border-border pt-8 md:flex-row md:items-end">
        <p className="max-w-lg font-display text-3xl font-semibold uppercase md:text-5xl">The right system starts with the drag—not the software.</p>
        <MagneticCta className="w-fit border-b-2 border-coral pb-2 font-mono text-[10px] font-bold">SHOW US THE LOOP ↗</MagneticCta>
      </div>
    </PageShell>
  );
}