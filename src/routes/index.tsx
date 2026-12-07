import { createFileRoute, Link } from "@tanstack/react-router";
import { LoopBreaker } from "../components/loop-breaker";
import { SystemMatrix } from "../components/system-matrix";
import { AccessTrace } from "../components/access-trace";
import { SovereignStack } from "../components/sovereign-stack";
import { positioning } from "../lib/capabilities";
import { Kinetic, Magnetic, Reveal } from "../components/motion";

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
          <div className="flex justify-between gap-3 font-mono text-xs font-semibold text-muted-foreground sm:text-xs"><span>PRIVATE AI INFRASTRUCTURE / 001</span><span className="text-right">INPUT ACTIVE</span></div>
          <div className="py-16 lg:py-24">
            <p className="font-mono text-xs font-semibold uppercase text-cobalt">Private AI infrastructure / Aoki Labs</p>
            <Kinetic as="h1" immediate delay={0.15} step={0.09} className="mt-8 max-w-5xl font-display text-[clamp(3.15rem,9.5vw,9.5rem)] font-semibold uppercase leading-[0.82]">AI that <span className="text-coral">never leaves</span> your cloud.</Kinetic>
            <Reveal as="p" delay={0.55} y={18} className="mt-10 max-w-xl text-lg leading-relaxed md:text-xl">We build private, single-tenant AI inside your own AWS or Azure environment. No public AI APIs. You hold the keys.</Reveal>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Magnetic><Link to="/contact" className="group flex items-center gap-4 bg-coral px-6 py-4 font-mono text-xs font-bold text-primary-foreground transition-colors hover:bg-foreground">BOOK A PILOT<span className="transition-transform group-hover:rotate-45">↗</span></Link></Magnetic>
              <Link to="/security" className="border-b border-foreground/40 pb-1 font-mono text-xs font-semibold text-muted-foreground transition-colors hover:text-coral">REQUEST THE SECURITY OVERVIEW</Link>
            </div>
            <p className="mt-8 font-mono text-xs font-semibold text-muted-foreground">SINGLE-TENANT / YOUR VPC / YOUR KEYS / ZERO DATA RETENTION OUTSIDE YOUR PERIMETER</p>
          </div>
          <div className="flex items-center justify-between border-t border-border pt-5 font-mono text-xs"><span>SCROLL TO TRACE THE LOOP</span><span>↓ 07 STATES</span></div>
        </div>

        <div className="flex min-w-0 items-center justify-center p-5 md:p-8">
          <Reveal className="w-full" delay={0.35} y={48}><SystemMatrix /></Reveal>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="grid lg:grid-cols-[.38fr_1fr]">
          <div className="border-b border-border p-5 md:p-8 lg:border-b-0 lg:border-r">
            <p className="font-mono text-xs font-semibold text-coral">01 / THE BLOCKER</p>
            <Kinetic as="h2" className="mt-8 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">Your client data was never meant for a shared API.</Kinetic>
            <Reveal as="p" delay={0.2} className="mt-8 max-w-sm leading-relaxed">Contracts, case files and account records cannot be pasted into someone else&rsquo;s model. So most regulated teams either block AI or use it quietly and hope nobody asks. Both cost you.</Reveal>
          </div>
          <ol className="divide-y divide-border">
            {blockers.map((blocker, index) => (
              <Reveal as="li" key={blocker.name} delay={index * 0.1} className="group grid gap-2 px-5 py-8 transition-colors duration-300 hover:bg-muted/60 md:grid-cols-[64px_minmax(0,1.05fr)_minmax(0,1fr)] md:items-baseline md:gap-6 md:px-8">
                <span className="font-mono text-xs font-semibold text-muted-foreground transition-colors group-hover:text-coral">0{index + 1}</span>
                <span className="font-display text-3xl font-semibold uppercase transition-transform duration-300 group-hover:translate-x-2 md:text-5xl lg:text-6xl">{blocker.name}</span>
                <p className="max-w-md leading-relaxed">{blocker.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <LoopBreaker />

      <section className="border-b border-border">
        <div className="flex flex-col justify-between gap-8 border-b border-border p-5 md:flex-row md:items-end md:p-8">
          <div><p className="font-mono text-xs font-semibold text-jade">02 / ARCHITECTURE</p><Kinetic as="h2" className="mt-6 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">Sovereign by design.</Kinetic></div>
          <Reveal as="p" delay={0.2} className="max-w-md leading-relaxed">One standard stack, deployed as code into your cloud. Your applications call it like any other AI API. Nothing leaves.</Reveal>
        </div>
        <SovereignStack />
        <div className="grid border-t border-border sm:grid-cols-2 xl:grid-cols-4">
          {stackCards.map((card, index) => (
            <Reveal key={card.label} delay={(index % 4) * 0.09} className="min-h-44 border-b border-r border-border p-5 transition-colors duration-300 hover:bg-muted/60 md:p-7">
              <p className="font-mono text-xs font-semibold text-muted-foreground">{card.label}</p>
              <h3 className="mt-10 break-words font-display text-2xl font-semibold uppercase leading-tight md:text-3xl">{card.title}</h3>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{card.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-b border-border">
        <div className="flex flex-col justify-between gap-8 border-b border-border p-5 md:flex-row md:items-end md:p-8">
          <div><p className="font-mono text-xs font-semibold text-coral">03 / CONTROL</p><Kinetic as="h2" className="mt-6 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">Control is the feature.</Kinetic></div>
          <Reveal as="p" delay={0.2} className="max-w-md leading-relaxed">We do not keep a standing login to your environment. When our engineers need in, you approve it, it is short-lived, and the session is recorded.</Reveal>
        </div>
        <AccessTrace />
        <div className="grid border-t border-border sm:grid-cols-3">
          {controlRows.map((row, index) => (
            <Reveal key={row.label} delay={index * 0.1} className="min-h-36 border-b border-r border-border p-5 transition-colors duration-300 hover:bg-muted/60 md:p-7">
              <p className="font-mono text-xs font-semibold text-jade">{row.label}</p>
              <p className="mt-8 max-w-xs font-display text-xl font-semibold uppercase leading-snug md:text-2xl">{row.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-b border-border">
        <div className="flex flex-col justify-between gap-8 border-b border-border p-5 md:flex-row md:items-end md:p-8">
          <div><p className="font-mono text-xs font-semibold text-jade">04 / FIT</p><Kinetic as="h2" className="mt-6 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">Built for regulated work.</Kinetic></div>
          <Reveal as="p" delay={0.2} className="max-w-md leading-relaxed">We work with mid-market US financial services firms and legal technology teams, where the data cannot leave and the answer still has to be fast.</Reveal>
        </div>
        <ol className="divide-y divide-border">
          {fitRows.map((row, index) => (
            <Reveal as="li" key={row.name} delay={index * 0.1} className="group grid gap-2 px-5 py-8 transition-colors duration-300 hover:bg-muted/60 md:grid-cols-[64px_minmax(0,1.05fr)_minmax(0,1fr)] md:items-baseline md:gap-6 md:px-8">
              <span className="font-mono text-xs font-semibold text-muted-foreground transition-colors group-hover:text-coral">0{index + 1}</span>
              <span className="font-display text-3xl font-semibold uppercase transition-transform duration-300 group-hover:translate-x-2 md:text-5xl lg:text-6xl">{row.name}</span>
              <p className="max-w-md leading-relaxed">{row.copy}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="border-b border-border bg-cobalt text-primary-foreground">
        <div className="flex flex-col justify-between gap-8 border-b border-primary-foreground/30 p-5 md:flex-row md:items-end md:p-8">
          <div><p className="font-mono text-xs font-semibold">05 / START SMALL</p><Kinetic as="h2" className="mt-6 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">45 days. One workflow. Your VPC.</Kinetic></div>
          <Reveal as="p" delay={0.2} className="max-w-md leading-relaxed opacity-80">A fixed-scope paid pilot. We deploy the stack inside your cloud, run one real workflow, and give your security team everything they need to test it. Then you decide.</Reveal>
        </div>
        <div className="grid border-b border-primary-foreground/30 sm:grid-cols-2 xl:grid-cols-4">
          {pilotColumns.map((column, index) => (
            <Reveal key={column.name} delay={(index % 4) * 0.1} className="min-h-64 border-b border-r border-primary-foreground/30 p-5 transition-colors duration-300 hover:bg-primary-foreground/10 md:p-7">
              <div className="flex justify-between font-mono text-xs font-semibold"><span>0{index + 1}</span><span>{column.days}</span></div>
              <h3 className="mt-14 break-words font-display text-2xl font-semibold uppercase leading-tight md:text-3xl">{column.name}</h3>
              <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-75">{column.copy}</p>
            </Reveal>
          ))}
        </div>
        <div className="flex flex-col items-start justify-between gap-6 p-5 md:flex-row md:items-center md:p-8">
          <p className="font-mono text-xs font-semibold">FIXED SCOPE / PAID PILOT / THEN YOU DECIDE</p>
          <Magnetic><Link to="/contact" className="group flex items-center gap-4 bg-coral px-6 py-4 font-mono text-xs font-bold text-primary-foreground transition-colors hover:bg-foreground">BOOK A PILOT<span className="transition-transform group-hover:rotate-45">↗</span></Link></Magnetic>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="grid lg:grid-cols-[.38fr_1fr]">
          <div className="border-b border-border p-5 md:p-8 lg:border-b-0 lg:border-r">
            <p className="font-mono text-xs font-semibold text-cobalt">06 / COMPLIANCE</p>
            <Kinetic as="h2" className="mt-8 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">Built to run inside your audited boundary.</Kinetic>
          </div>
          <div className="flex flex-col justify-between gap-10 p-5 md:p-8">
            <Reveal as="p" delay={0.2} className="max-w-2xl text-lg leading-relaxed">The system runs inside the security perimeter you already audit, so your existing controls apply to it. The design is aligned with GLBA, NYDFS Part 500, PCI DSS v4.0 and ABA Model Rule 1.6.</Reveal>
            <Link to="/security" className="border-b border-foreground/40 pb-1 font-mono text-xs font-semibold text-muted-foreground transition-colors hover:text-coral">ALIGNED, NOT CERTIFIED. ASK FOR THE SECURITY OVERVIEW.</Link>
          </div>
        </div>
      </section>

      <section className="relative min-h-[82vh] overflow-hidden bg-apricot p-5 md:p-8">
        <div className="flex justify-between font-mono text-xs font-semibold"><span>07 / START</span><span>OUTPUT READY</span></div>
        <div className="flex min-h-[68vh] flex-col justify-center">
          <p className="font-mono text-xs font-semibold uppercase">BUILT TO RUN. YOURS TO KEEP.</p>
          <Kinetic as="h2" step={0.12} className="mt-6 max-w-6xl font-display text-[clamp(4rem,11vw,10rem)] font-semibold uppercase leading-[.82]">Book a pilot.</Kinetic>
          <Reveal as="p" delay={0.3} className="mt-10 max-w-xl text-lg leading-relaxed">Stay on managed operations or take it in-house. Either way, you hold the keys.</Reveal>
          <div className="mt-12 flex flex-col items-start justify-between gap-10 border-t border-foreground/30 pt-8 md:flex-row md:items-end">
            <p className="max-w-md text-lg leading-relaxed">Tell us the workflow your team cannot send to a public AI. We will tell you if a 45-day pilot fits.</p>
            <Magnetic><Link to="/contact" className="group flex items-center gap-5 font-mono text-xs font-bold"><span className="flex size-14 items-center justify-center bg-coral text-primary-foreground transition-transform group-hover:rotate-45">↗</span>BOOK A PILOT ↗</Link></Magnetic>
          </div>
        </div>
      </section>
    </main>
  );
}
