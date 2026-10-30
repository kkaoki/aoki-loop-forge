import { createFileRoute, Link } from "@tanstack/react-router";
import { LoopBreaker } from "../components/loop-breaker";
import { SystemMatrix } from "../components/system-matrix";
import { FrictionMatrix } from "../components/friction-matrix";
import { capabilities as systems, positioning } from "../lib/capabilities";

const stages = ["Discover", "Trace", "Reduce", "Design", "Build", "Control", "Handoff"];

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

      <LoopBreaker />

      <section className="border-b border-border">
        <div className="grid lg:grid-cols-[.38fr_1fr]">
          <div className="border-b border-border p-5 md:p-8 lg:border-b-0 lg:border-r">
            <p className="font-mono text-[9px] font-semibold text-coral">02 / RAW INPUT</p>
            <h2 className="mt-8 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">Eight tasks.<br />One drag.</h2>
            <p className="mt-8 max-w-sm leading-relaxed">Enterprise friction is architectural. Disconnected data, brittle dependencies, and fragmented control compound across every node of an operation.</p>
          </div>
          <div className="grid place-items-center">
            <FrictionMatrix />
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="flex flex-col justify-between gap-8 border-b border-border p-5 md:flex-row md:items-end md:p-8">
          <div><p className="font-mono text-[9px] font-semibold text-jade">03 / STRUCTURE → AUTOMATION</p><h2 className="mt-6 font-display text-5xl font-semibold uppercase md:text-7xl">The Aoki Approach</h2></div>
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
            <p className="font-mono text-[9px] font-semibold">04 / 30-DAY EXIT PLAN</p>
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
        <div className="flex justify-between font-mono text-[9px] font-semibold"><span>05 / CONTROL → CONFIDENCE → HANDOFF</span><span>OUTPUT READY</span></div>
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