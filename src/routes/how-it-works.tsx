import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/page-shell";

const process = [
  { stage: "Discover", day: "01", action: "Define the operational objective, proprietary logic, hardware context, and constraints that architecture must respect.", artifact: "ENGINEERING BRIEF" },
  { stage: "Observe", day: "03", action: "Trace data flows, platform dependencies, human decisions, and edge-device interactions across the existing ecosystem.", artifact: "ECOSYSTEM TRACE" },
  { stage: "Reduce", day: "06", action: "Remove redundant dependencies and isolate the essential state transitions before adding intelligence or infrastructure.", artifact: "SYSTEM BOUNDARIES" },
  { stage: "Architect", day: "09", action: "Design API contracts, data models, deployment boundaries, permission gates, and deterministic recovery paths.", artifact: "ARCHITECTURE MODEL" },
  { stage: "Prototype", day: "13", action: "Validate critical assumptions with an end-to-end proof spanning software, reasoning engines, or spatial interfaces as required.", artifact: "TECHNICAL PROOF" },
  { stage: "Build", day: "17", action: "Engineer bespoke software, integrate enterprise platforms, and instrument private infrastructure for controlled operation.", artifact: "DEPLOYABLE ECOSYSTEM" },
  { stage: "Prove", day: "25", action: "Evaluate outputs, failure recovery, and operational behavior against agreed acceptance criteria and representative edge cases.", artifact: "VALIDATION EVIDENCE" },
  { stage: "Handoff", day: "30", action: "Transfer source, deployment controls, architecture documentation, and the knowledge to operate the ecosystem independently.", artifact: "CUSTOMER OWNERSHIP" },
];

export const Route = createFileRoute("/how-it-works")({ head: () => ({ meta: [{ title: "The 30-Day Ecosystem Engineering Method — Aoki Labs" }, { name: "description", content: "Aoki Labs' eight-stage engineering method: trace enterprise complexity, architect private infrastructure, validate bespoke systems, and transfer ownership." }, { property: "og:title", content: "The 30-Day Ecosystem Engineering Method — Aoki Labs" }, { property: "og:description", content: "From engineering brief to customer-owned ecosystem: eight stages of architecture, prototyping, deployment, and validation." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Method });

function Method() {
  return (
    <PageShell index="01" eyebrow="Engineering method / 01—08" title="Architect the unknown." intro="Complexity is the starting material. We trace the enterprise ecosystem, test novel interactions, and engineer private software and infrastructure around the operational reality—not a prebuilt template." accent="cobalt">
      <div className="mt-16 grid border border-border bg-cobalt text-primary-foreground md:grid-cols-[.75fr_1.25fr]">
        <div className="border-b border-primary-foreground/30 p-6 md:border-b-0 md:border-r md:p-8">
          <p className="font-mono text-[9px] font-semibold">30-DAY EXIT PLAN</p>
          <p className="mt-16 font-display text-4xl font-semibold uppercase leading-[.9] md:text-6xl">Built to run.<br /><span className="text-apricot">Designed to leave.</span></p>
        </div>
        <div className="grid grid-cols-3 divide-x divide-primary-foreground/30">
          {[{ label: "DISCOVER", range: "01—06" }, { label: "ENGINEER", range: "09—25" }, { label: "HANDOFF", range: "30" }].map((phase) => <div key={phase.label} className="flex min-h-48 flex-col justify-between p-4 md:p-6"><span className="font-mono text-[8px]">DAYS / {phase.range}</span><span className="font-display text-[clamp(12px,2vw,24px)] font-semibold uppercase">{phase.label}</span></div>)}
        </div>
      </div>

      <ol className="mt-10 border-l border-t border-border">
        {process.map((item, index) => (
          <li key={item.stage} className="group grid border-b border-r border-border transition-colors hover:bg-apricot md:grid-cols-[100px_.8fr_1.3fr_.8fr]">
            <div className="border-b border-border p-5 md:border-b-0 md:border-r"><span className="font-mono text-[10px] font-semibold">0{index + 1}</span></div>
            <div className="border-b border-border p-5 md:border-b-0 md:border-r"><h2 className="font-display text-2xl font-semibold uppercase md:text-3xl">{item.stage}</h2></div>
            <div className="border-b border-border p-5 md:border-b-0 md:border-r"><p className="max-w-md text-sm leading-relaxed">{item.action}</p></div>
            <div className="flex items-end justify-between p-5"><div><p className="font-mono text-[8px] text-muted-foreground">OUTPUT</p><p className="mt-3 font-mono text-[9px] font-semibold">{item.artifact}</p></div><span className="font-mono text-[9px]">DAY {item.day}</span></div>
          </li>
        ))}
      </ol>
      <div className="mt-16 grid gap-8 border-t border-border pt-8 md:grid-cols-2">
        <h2 className="font-display text-4xl font-semibold uppercase md:text-6xl">Confidence is an output.</h2>
        <p className="max-w-lg text-lg leading-relaxed">You own the architecture, understand the intelligence boundaries, and can operate, inspect, and extend the system without us. Handoff is not a closing meeting. It is the final engineering requirement.</p>
      </div>
    </PageShell>
  );
}