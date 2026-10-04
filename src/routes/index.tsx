import { createFileRoute, Link } from "@tanstack/react-router";
import logoAsset from "../assets/aoki-labs-logo.svg.asset.json";
import { LoopBreaker } from "../components/loop-breaker";

const tasks = ["Data Entry", "Documents", "Spreadsheets", "Reporting", "Client Updates", "Approvals", "Scheduling", "Handoffs"];
const systems = [
  { index: "01", title: "Workflow Automation", copy: "Remove repetitive actions across teams, tools, and decisions.", color: "group-hover:bg-jade" },
  { index: "02", title: "AI-Powered Ops", copy: "Apply intelligence where context matters—not where theatre sells.", color: "group-hover:bg-apricot" },
  { index: "03", title: "System Integration", copy: "Connect fragmented tools into one observable operating layer.", color: "group-hover:bg-cobalt group-hover:text-primary-foreground" },
  { index: "04", title: "Custom Automation", copy: "Build the missing logic around the way your business actually works.", color: "group-hover:bg-coral group-hover:text-primary-foreground" },
];
const stages = ["Discover", "Trace", "Reduce", "Design", "Build", "Control", "Handoff"];

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Aoki Labs — Private Automation Systems" },
    { name: "description", content: "Aoki Labs engineers private automation for the work your team should never have to repeat." },
    { property: "og:title", content: "Aoki Labs — Private Automation Systems" },
    { property: "og:description", content: "Repetition is a systems problem. We engineer private automation built to run and designed to leave." },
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
          <div className="flex justify-between gap-3 font-mono text-[8px] font-semibold text-muted-foreground sm:text-[9px]"><span>REPETITION / 001</span><span className="text-right">INPUT ACTIVE</span></div>
          <div className="py-16 lg:py-24">
            <p className="font-mono text-[10px] font-semibold uppercase text-cobalt">Private automation systems / Aoki Labs</p>
            <h1 className="signal-in mt-8 max-w-5xl font-display text-[clamp(3.15rem,9.5vw,9.5rem)] font-semibold uppercase leading-[0.82]">Repetition is a <span className="text-coral">systems</span> problem.</h1>
            <p className="mt-10 max-w-xl text-lg leading-relaxed md:text-xl">We engineer private automation for the work your team should never have to repeat.</p>
          </div>
          <div className="flex items-center justify-between border-t border-border pt-5 font-mono text-[9px]"><span>SCROLL TO TRACE THE LOOP</span><span>↓ 07 STATES</span></div>
        </div>

        <div className="relative flex min-h-[560px] items-center justify-center bg-jade p-6 md:p-12">
          <div className="absolute left-6 top-6 font-mono text-[9px] font-semibold">LIVE SYSTEM / RESTRUCTURING</div>
          <div className="relative aspect-square w-full max-w-[560px] border border-foreground/35">
            <div className="absolute inset-[15%] rounded-full border border-foreground/30" />
            <div className="absolute inset-[31%] rounded-full border border-foreground/50" />
            <div className="system-pulse absolute inset-[41%] flex items-center justify-center bg-foreground">
              <img src={logoAsset.url} alt="Aoki Labs" className="size-full mix-blend-screen" />
            </div>
            {tasks.slice(0, 6).map((task, index) => {
              const positions = [[5,8],[66,7],[7,76],[68,78],[1,43],[76,44]] as const;
              const position = positions[index];
              if (!position) return null;
              const [left, top] = position;
              return <span key={task} className="task-flow absolute border border-foreground bg-background px-2 py-1 font-mono text-[8px] uppercase" style={{ left: `${left}%`, top: `${top}%`, "--task-x": `${46-left}cqw`, "--task-y": `${46-top}cqw`, animationDelay: `${index * -0.65}s` } as React.CSSProperties}>{task}</span>;
            })}
            <span className="absolute bottom-3 right-3 font-mono text-[8px]">CHAOS → STRUCTURE</span>
          </div>
        </div>
      </section>

      <LoopBreaker />

      <section className="border-b border-border">
        <div className="grid lg:grid-cols-[.38fr_1fr]">
          <div className="border-b border-border p-5 md:p-8 lg:border-b-0 lg:border-r">
            <p className="font-mono text-[9px] font-semibold text-coral">02 / RAW INPUT</p>
            <h2 className="mt-8 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">Eight tasks.<br />One drag.</h2>
            <p className="mt-8 max-w-sm leading-relaxed">Unstructured work compounds. Every handoff adds delay, every copy creates risk, every repeat drains attention.</p>
          </div>
          <div className="relative grid min-h-[620px] place-items-center overflow-hidden p-5 md:p-10">
            <div className="absolute inset-0 grid grid-cols-8 opacity-40">{tasks.map(task => <div key={task} className="border-r border-border" />)}</div>
            <div className="relative h-[480px] w-full max-w-3xl">
              {tasks.map((task, index) => (
                <div key={task} className="absolute left-1/2 flex h-16 w-[min(90%,520px)] -translate-x-1/2 items-center justify-between border border-foreground bg-background px-5 shadow-[8px_8px_0_var(--apricot)] transition-all duration-500 hover:z-20 hover:-translate-y-3 hover:bg-apricot" style={{ top: `${index * 45}px`, transform: `translateX(-50%) rotate(${(index % 2 ? 1 : -1) * index * .5}deg)`, width: `${90-index*4}%` }}>
                  <span className="font-mono text-[9px]">INPUT / 0{index + 1}</span><span className="font-display text-lg font-semibold uppercase">{task}</span>
                </div>
              ))}
              <div className="absolute bottom-0 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 bg-foreground px-6 py-4 text-primary-foreground"><span className="size-2 bg-coral" /><span className="font-mono text-[9px] font-semibold">SYSTEM REDUCTION / 8 → 1</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="flex flex-col justify-between gap-8 border-b border-border p-5 md:flex-row md:items-end md:p-8">
          <div><p className="font-mono text-[9px] font-semibold text-jade">03 / STRUCTURE → AUTOMATION</p><h2 className="mt-6 font-display text-5xl font-semibold uppercase md:text-7xl">The Aoki Approach</h2></div>
          <p className="max-w-md leading-relaxed">Four coordinated subsystems. One controlled operating layer.</p>
        </div>
        <div className="grid md:grid-cols-2">
          {systems.map((system) => (
            <article key={system.title} className={`group min-h-72 border-b border-border p-6 transition-colors duration-300 md:border-r md:p-8 ${system.color}`}>
              <div className="flex justify-between font-mono text-[9px] font-semibold"><span>SUBSYSTEM / {system.index}</span><span className="transition-transform group-hover:rotate-45">↗</span></div>
              <h3 className="mt-20 font-display text-3xl font-semibold uppercase md:text-4xl">{system.title}</h3>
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
            <p className="mt-8 max-w-sm leading-relaxed opacity-80">Your system should outlive our involvement. The final stage is not dependence. It is confidence.</p>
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
            <p className="max-w-md text-lg leading-relaxed">Start with the friction. Leave with a system your team owns.</p>
            <Link to="/contact" className="group flex items-center gap-5 font-mono text-[11px] font-bold"><span className="flex size-14 items-center justify-center bg-coral text-primary-foreground transition-transform group-hover:rotate-45">↗</span>START WITH A PROBLEM ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}