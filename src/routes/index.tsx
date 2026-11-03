import { createFileRoute, Link } from "@tanstack/react-router";
import { LoopBreaker } from "../components/loop-breaker";
import { SystemMatrix } from "../components/system-matrix";
import { AccessTrace } from "../components/access-trace";
import { SovereignStack } from "../components/sovereign-stack";
import { positioning } from "../lib/capabilities";

const blockers = [
  { name: "Blocked", copy: "Security review stops the project before it starts." },
  { name: "Unmanaged", copy: "Staff use public tools anyway, outside any control." },
  { name: "Stuck", copy: "The work that AI could take off the team stays manual." },
];

const stackCards = [
  { label: "CAPABILITY / 01", title: "Private inference", copy: "An open model served on GPU nodes you control." },
  { label: "CAPABILITY / 02", title: "PII redaction first", copy: "Sensitive fields are removed before text reaches the model." },
  { label: "CAPABILITY / 03", title: "Local knowledge layer", copy: "Retrieval runs on a vector database inside your perimeter." },
  { label: "CAPABILITY / 04", title: "Your keys", copy: "Your KMS holds the root encryption keys." },
];

const controlRows = [
  { label: "ACCESS", copy: "Just-in-time, short-lived, approved by you." },
  { label: "EVIDENCE", copy: "Every session recorded and reviewable." },
  { label: "EXIT", copy: "Credentials and control transfer to your team." },
];

const fitRows = [
  { name: "Document intelligence", copy: "Read, extract and compare across contracts, filings and case files." },
  { name: "Decision support", copy: "Summaries and drafts with personal data scrubbed before the model sees it." },
  { name: "Internal knowledge", copy: "Ask questions across your own documents without them leaving your cloud." },
];

const pilotColumns = [
  { name: "Scope and access", days: "DAYS 1 TO 5", copy: "We map one workflow and agree access rules with your security team." },
  { name: "Build the stack", days: "DAYS 6 TO 20", copy: "The stack is deployed as code inside your VPC." },
  { name: "Connect the workflow", days: "DAYS 21 TO 32", copy: "One real workflow runs end to end against your live data." },
  { name: "Security review", days: "DAYS 33 TO 45", copy: "Your team tests it, reviews the evidence, and decides." },
];

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Aoki Labs — Private Ecosystems & Bespoke Infrastructure" },
    { name: "description", content: positioning },
    { property: "og:title", content: "Aoki Labs — Private Ecosystems & Bespoke Infrastructure" },
    { property: "og:description", content: positioning },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Homepage,
});

function Homepage() {
  return (
    <main className="mx-auto max-w-[1600px] overflow-hidden border-x border-border">
      <section className="grid min-h-[calc(100vh-5rem)] border-b border-border lg:grid-cols-[1.08fr_.92fr]">
        <div className="flex flex-col justify-between border-b border-border p-5 md:p-8 lg:border-b-0 lg:border-r">
          <div className="flex justify-between gap-3 font-mono text-[8px] font-semibold text-muted-foreground sm:text-[9px]"><span>PRIVATE AI INFRASTRUCTURE / 001</span><span className="text-right">INPUT ACTIVE</span></div>
          <div className="py-16 lg:py-24">
            <p className="font-mono text-[10px] font-semibold uppercase text-cobalt">Private AI infrastructure / Aoki Labs</p>
            <h1 className="signal-in mt-8 max-w-5xl font-display text-[clamp(3.15rem,9.5vw,9.5rem)] font-semibold uppercase leading-[0.82]">AI that <span className="text-coral">never leaves</span> your cloud.</h1>
            <p className="mt-10 max-w-xl text-lg leading-relaxed md:text-xl">We build private, single-tenant AI inside your own AWS or Azure environment. No public AI APIs. You hold the keys.</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link to="/contact" className="group flex items-center gap-4 bg-coral px-6 py-4 font-mono text-[11px] font-bold text-primary-foreground transition-colors hover:bg-foreground">BOOK A PILOT<span className="transition-transform group-hover:rotate-45">↗</span></Link>
              <Link to="/security" className="border-b border-foreground/40 pb-1 font-mono text-[10px] font-semibold text-muted-foreground transition-colors hover:text-coral">REQUEST THE SECURITY OVERVIEW</Link>
            </div>
            <p className="mt-8 font-mono text-[9px] font-semibold text-muted-foreground">SINGLE-TENANT / YOUR VPC / YOUR KEYS / ZERO DATA RETENTION OUTSIDE YOUR PERIMETER</p>
          </div>
          <div className="flex items-center justify-between border-t border-border pt-5 font-mono text-[9px]"><span>SCROLL TO TRACE THE LOOP</span><span>↓ 07 STATES</span></div>
        </div>

        <div className="flex min-w-0 items-center justify-center p-5 md:p-8">
          <SystemMatrix />
        </div>
      </section>

      <section className="border-b border-border">
        <div className="grid lg:grid-cols-[.38fr_1fr]">
          <div className="border-b border-border p-5 md:p-8 lg:border-b-0 lg:border-r">
            <p className="font-mono text-[9px] font-semibold text-coral">01 / THE BLOCKER</p>
            <h2 className="mt-8 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">Your client data was never meant for a shared API.</h2>
            <p className="mt-8 max-w-sm leading-relaxed">Contracts, case files and account records cannot be pasted into someone else&rsquo;s model. So most regulated teams either block AI or use it quietly and hope nobody asks. Both cost you.</p>
          </div>
          <ol className="divide-y divide-border">
            {blockers.map((blocker, index) => (
              <li key={blocker.name} className="grid gap-2 px-5 py-8 md:grid-cols-[64px_minmax(0,1.05fr)_minmax(0,1fr)] md:items-baseline md:gap-6 md:px-8">
                <span className="font-mono text-[9px] font-semibold text-muted-foreground">0{index + 1}</span>
                <span className="font-display text-3xl font-semibold uppercase md:text-5xl lg:text-6xl">{blocker.name}</span>
                <p className="max-w-md leading-relaxed">{blocker.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <LoopBreaker />

      <section className="border-b border-border">
        <div className="flex flex-col justify-between gap-8 border-b border-border p-5 md:flex-row md:items-end md:p-8">
          <div><p className="font-mono text-[9px] font-semibold text-jade">02 / ARCHITECTURE</p><h2 className="mt-6 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">Sovereign by design.</h2></div>
          <p className="max-w-md leading-relaxed">One standard stack, deployed as code into your cloud. Your applications call it like any other AI API. Nothing leaves.</p>
        </div>
        <SovereignStack />
        <div className="grid border-t border-border sm:grid-cols-2 xl:grid-cols-4">
          {stackCards.map((card) => (
            <div key={card.label} className="min-h-44 border-b border-r border-border p-5 md:p-7">
              <p className="font-mono text-[9px] font-semibold text-muted-foreground">{card.label}</p>
              <h3 className="mt-10 break-words font-display text-2xl font-semibold uppercase leading-tight md:text-3xl">{card.title}</h3>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{card.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-border">
        <div className="flex flex-col justify-between gap-8 border-b border-border p-5 md:flex-row md:items-end md:p-8">
          <div><p className="font-mono text-[9px] font-semibold text-coral">03 / CONTROL</p><h2 className="mt-6 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">Control is the feature.</h2></div>
          <p className="max-w-md leading-relaxed">We do not keep a standing login to your environment. When our engineers need in, you approve it, it is short-lived, and the session is recorded.</p>
        </div>
        <AccessTrace />
        <div className="grid border-t border-border sm:grid-cols-3">
          {controlRows.map((row) => (
            <div key={row.label} className="min-h-36 border-b border-r border-border p-5 md:p-7">
              <p className="font-mono text-[9px] font-semibold text-jade">{row.label}</p>
              <p className="mt-8 max-w-xs font-display text-xl font-semibold uppercase leading-snug md:text-2xl">{row.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-border">
        <div className="flex flex-col justify-between gap-8 border-b border-border p-5 md:flex-row md:items-end md:p-8">
          <div><p className="font-mono text-[9px] font-semibold text-jade">04 / STRUCTURE → AUTOMATION</p><h2 className="mt-6 font-display text-5xl font-semibold uppercase md:text-7xl">The Aoki Approach</h2></div>
          <p className="max-w-md leading-relaxed">Four engineering disciplines. One private ecosystem—from distributed infrastructure to intelligence and novel interaction interfaces.</p>
        </div>
        <div className="grid md:grid-cols-2">
          {systems.map((system) => (
            <article key={system.title} className={`group min-h-72 border-b border-border p-6 transition-colors duration-300 md:border-r md:p-8 ${system.color}`}>
              <div className="flex justify-between font-mono text-[9px] font-semibold"><span>SUBSYSTEM / {system.index}</span><span className="transition-transform group-hover:rotate-45">↗</span></div>
              <h3 className="mt-20 break-words font-display text-3xl font-semibold uppercase md:text-4xl">{system.title}</h3>
              <p className="mt-5 max-w-md text-sm leading-relaxed opacity-75">{system.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-border bg-cobalt text-primary-foreground">
        <div className="grid lg:grid-cols-[.4fr_1fr]">
          <div className="border-b border-primary-foreground/30 p-5 md:p-8 lg:border-b-0 lg:border-r">
            <p className="font-mono text-[9px] font-semibold">05 / 30-DAY EXIT PLAN</p>
            <h2 className="mt-10 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">Built to run.<br /><span className="text-apricot">Designed to leave.</span></h2>
            <p className="mt-8 max-w-sm leading-relaxed opacity-80">Architecture, deployment, observability, and operational knowledge belong to you. We engineer for continuity—not permanent dependence on the lab.</p>
          </div>
          <ol className="divide-y divide-primary-foreground/30">
            {stages.map((stage, index) => (
              <li key={stage} className="group grid grid-cols-[54px_1fr_auto] items-center gap-4 px-5 py-6 transition-colors hover:bg-primary-foreground hover:text-foreground md:grid-cols-[90px_1fr_auto] md:px-8">
                <span className="font-mono text-[9px]">0{index+1}</span>
                <span className="font-display text-2xl font-semibold uppercase md:text-4xl">{stage}</span>
                <span className="font-mono text-[9px]">{index === 0 ? "DAY 01" : index === 6 ? "DAY 30" : `DAY ${String(index*5).padStart(2,"0")}`}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative min-h-[82vh] overflow-hidden bg-apricot p-5 md:p-8">
        <div className="flex justify-between font-mono text-[9px] font-semibold"><span>06 / CONTROL → CONFIDENCE → HANDOFF</span><span>OUTPUT READY</span></div>
        <div className="flex min-h-[68vh] flex-col justify-center">
          <h2 className="max-w-6xl font-display text-[clamp(4rem,11vw,10rem)] font-semibold uppercase leading-[.82]">What do you repeat every day?</h2>
          <div className="mt-12 flex flex-col items-start justify-between gap-10 border-t border-foreground/30 pt-8 md:flex-row md:items-end">
            <p className="max-w-md text-lg leading-relaxed">Bring the operational complexity. Leave with a private ecosystem engineered around your business—and owned by your team.</p>
            <Link to="/contact" className="group flex items-center gap-5 font-mono text-[11px] font-bold"><span className="flex size-14 items-center justify-center bg-coral text-primary-foreground transition-transform group-hover:rotate-45">↗</span>START WITH A PROBLEM ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
