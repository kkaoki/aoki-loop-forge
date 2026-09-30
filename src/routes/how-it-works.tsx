import { createFileRoute } from "@tanstack/react-router";
import { HandoffTimeline } from "../components/motion/handoff-timeline";
import { PageShell } from "../components/page-shell";

const process = [
  { stage: "Discover", day: "01", action: "Name the repetition, risk, and result worth changing.", artifact: "PROBLEM FRAME" },
  { stage: "Observe", day: "03", action: "Watch the work as it happens—not as the process map claims.", artifact: "REAL WORK TRACE" },
  { stage: "Reduce", day: "06", action: "Remove waste before any automation makes it permanent.", artifact: "MINIMUM LOOP" },
  { stage: "Architect", day: "09", action: "Set permissions, boundaries, failure paths, and ownership.", artifact: "CONTROL MODEL" },
  { stage: "Prototype", day: "13", action: "Test the smallest complete system against live edge cases.", artifact: "WORKING PROOF" },
  { stage: "Build", day: "17", action: "Engineer, connect, monitor, and document the production system.", artifact: "CONTROLLED SYSTEM" },
  { stage: "Prove", day: "25", action: "Run alongside the old workflow until the output earns trust.", artifact: "EVIDENCE LOG" },
  { stage: "Handoff", day: "30", action: "Transfer access, operating knowledge, and full control.", artifact: "CUSTOMER OWNERSHIP" },
];

export const Route = createFileRoute("/how-it-works")({ head: () => ({ meta: [{ title: "The 30-Day Automation Method — Aoki Labs" }, { name: "description", content: "Aoki Labs' eight-stage process turns repetitive operations into a controlled, customer-owned system in 30 days." }, { property: "og:title", content: "The 30-Day Automation Method — Aoki Labs" }, { property: "og:description", content: "Discover, reduce, build, prove, and hand off in eight controlled stages." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Method });

function Method() {
  return (
    <PageShell index="01" eyebrow="Method / 01—08" title="Trace every loop." intro="No transformation theatre. We follow the real work, remove what should not exist, and build the smallest complete system that closes the loop." accent="cobalt">
      <div className="mt-16 grid border border-border bg-cobalt text-primary-foreground md:grid-cols-[.75fr_1.25fr]">
        <div className="border-b border-primary-foreground/30 p-6 md:border-b-0 md:border-r md:p-8">
          <p className="font-mono text-[9px] font-semibold">30-DAY EXIT PLAN</p>
          <p className="mt-16 font-display text-4xl font-semibold uppercase leading-[.9] md:text-6xl">Built to run.<br /><span className="text-apricot">Designed to leave.</span></p>
        </div>
        <div className="grid grid-cols-3 divide-x divide-primary-foreground/30">
          {[{ label: "DISCOVER", range: "01—06" }, { label: "ENGINEER", range: "09—25" }, { label: "HANDOFF", range: "30" }].map((phase) => <div key={phase.label} className="flex min-h-48 flex-col justify-between p-4 md:p-6"><span className="font-mono text-[8px]">DAYS / {phase.range}</span><span className="font-display text-[clamp(12px,2vw,24px)] font-semibold uppercase">{phase.label}</span></div>)}
        </div>
      </div>

      <div className="bg-cobalt text-primary-foreground"><HandoffTimeline compact /></div>
      <ol className="mt-10 border-l border-t border-border">
        {process.map((item, index) => (
          <li key={item.stage} className="premium-glow group grid border-b border-r border-border transition-colors hover:bg-apricot md:grid-cols-[100px_.8fr_1.3fr_.8fr]">
            <div className="border-b border-border p-5 md:border-b-0 md:border-r"><span className="font-mono text-[10px] font-semibold">0{index + 1}</span></div>
            <div className="border-b border-border p-5 md:border-b-0 md:border-r"><h2 className="font-display text-2xl font-semibold uppercase md:text-3xl">{item.stage}</h2></div>
            <div className="border-b border-border p-5 md:border-b-0 md:border-r"><p className="max-w-md text-sm leading-relaxed">{item.action}</p></div>
            <div className="flex items-end justify-between p-5"><div><p className="font-mono text-[8px] text-muted-foreground">OUTPUT</p><p className="mt-3 font-mono text-[9px] font-semibold">{item.artifact}</p></div><span className="font-mono text-[9px]">DAY {item.day}</span></div>
          </li>
        ))}
      </ol>
      <div className="mt-16 grid gap-8 border-t border-border pt-8 md:grid-cols-2">
        <h2 className="font-display text-4xl font-semibold uppercase md:text-6xl">Confidence is an output.</h2>
        <p className="max-w-lg text-lg leading-relaxed">You see what the system does, where it can act, how it fails, and how to run it without us. Handoff is not a closing meeting. It is the final engineering requirement.</p>
      </div>
    </PageShell>
  );
}