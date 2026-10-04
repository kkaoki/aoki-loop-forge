import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, RotateCcw, Terminal } from "lucide-react";
import { Button } from "./ui/button";

const workflows = [
  { name: "Copying invoices to ERP", input: "INVOICE.COPY", output: "ERP / INVOICE_SYNC", field: "invoice_id · amount · ledger" },
  { name: "Syncing CRM data", input: "CRM.RECONCILE", output: "CRM / RECORD_SYNC", field: "contact_id · account · updated_at" },
  { name: "Formatting weekly status reports", input: "REPORT.REFORMAT", output: "REPORT / WEEKLY_STREAM", field: "week · progress · exceptions" },
] as const;
type Phase = "idle" | "duplicate" | "compress" | "success";
const statuses: Record<Phase, string> = {
  idle: "AWAITING INPUT", duplicate: "WARNING: MANUAL LOOP MULTIPLYING", compress: "AOKI SYSTEM: REDUCING REPETITION", success: "SUCCESS: REPETITION REMOVED",
};

export function LoopBreaker() {
  const [selected, setSelected] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [run, setRun] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const reduced = useReducedMotion();
  const workflow = workflows[selected] ?? workflows[0];
  const busy = phase === "duplicate" || phase === "compress";
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const start = (index: number) => {
    timers.current.forEach(clearTimeout);
    setSelected(index);
    setRun((value) => value + 1);
    setPhase("duplicate");
    timers.current = [
      setTimeout(() => setPhase("compress"), reduced ? 150 : 850),
      setTimeout(() => setPhase("success"), reduced ? 300 : 1650),
    ];
  };

  return (
    <section aria-labelledby="loop-breaker-title" className="border-b border-border px-5 py-12 md:px-8 md:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><p className="font-mono text-[9px] font-semibold text-coral">02.1 / INTERACTIVE SYSTEM</p><h2 id="loop-breaker-title" className="mt-4 font-display text-3xl font-semibold uppercase md:text-5xl">The Loop Breaker</h2></div>
        <span className="font-mono text-[9px] text-muted-foreground">MANUAL INPUT → STRUCTURED OUTPUT</span>
      </div>
      <div className="overflow-hidden border border-foreground bg-lab-background text-lab-foreground">
        <div className="flex items-center justify-between border-b border-lab-foreground/20 px-5 py-4 font-mono text-[9px]"><span className="flex items-center gap-2"><Terminal className="size-3" /> AOKI_ENGINE / V.01</span><span className="text-lab-signal">SANDBOX</span></div>
        <div className="grid lg:grid-cols-[.38fr_1fr]">
          <div className="border-b border-lab-foreground/20 p-5 lg:border-b-0 lg:border-r md:p-7">
            <p className="mb-5 font-mono text-[9px] text-lab-signal">SELECT INPUT / 03 LOOPS</p>
            <div className="flex flex-col gap-2">
              {workflows.map((item, index) => <Button key={item.input} variant="ghost" disabled={busy} onClick={() => start(index)} aria-pressed={selected === index && phase !== "idle"} className={`h-auto min-h-16 justify-between gap-3 whitespace-normal rounded-none border px-4 py-4 text-left font-mono text-[11px] leading-5 transition-colors hover:bg-lab-foreground/10 hover:text-lab-foreground ${selected === index && phase !== "idle" ? "border-lab-signal bg-lab-signal/10 text-lab-signal" : "border-lab-foreground/20 text-lab-foreground"}`}><span className="text-[9px] opacity-50">0{index + 1}</span><span className="flex-1">{item.name}</span><ArrowUpRight className="size-4 shrink-0" /></Button>)}
            </div>
            <div className="mt-7 flex items-center justify-between font-mono text-[9px] text-lab-signal"><span>EXECUTIONS / {String(run).padStart(2, "0")}</span><Button variant="ghost" size="icon" disabled={busy || phase === "idle"} onClick={() => start(selected)} aria-label="Replay selected loop" title="Replay selected loop" className="rounded-none text-lab-signal hover:bg-lab-foreground/10 hover:text-lab-foreground"><RotateCcw /></Button></div>
          </div>
          <div className="min-w-0 p-5 md:p-7">
            <div className="flex justify-between font-mono text-[8px] text-lab-foreground/60"><span>TRACE / {phase === "idle" ? "STANDBY" : workflow.input}</span><span>SIMULATION</span></div>
            <div className="loop-stage relative mt-4 h-64 overflow-hidden border border-lab-foreground/15 sm:h-72">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <motion.div animate={{ scale: phase === "compress" && !reduced ? [1, 1.12, 1] : 1 }} transition={{ duration: .35 }} className={`relative z-10 flex h-16 w-44 items-center justify-center gap-3 border font-mono text-[11px] ${phase === "success" ? "border-lab-signal bg-lab-signal text-lab-background" : "border-lab-signal/60 bg-lab-background text-lab-signal"}`}>{phase === "success" ? <Check className="size-4" /> : <Terminal className="size-4" />}AOKI SYSTEM</motion.div>
                <ArrowDown className="size-4 text-lab-signal/60" />
                <div className="h-12 w-[min(85%,360px)] text-center">
                  <AnimatePresence mode="wait">
                    {phase === "success" ? <motion.div key={`output-${run}`} initial={{ opacity: 0, y: reduced ? 0 : -12 }} animate={{ opacity: 1, y: 0 }} className="border border-lab-signal/50 bg-lab-signal/10 px-3 py-3 font-mono"><p className="text-[10px] text-lab-signal">{workflow.output}</p><p className="mt-2 text-[8px] text-lab-foreground/60">{workflow.field}</p></motion.div> : <motion.span key="empty" className="font-mono text-[8px] text-lab-foreground/40">{phase === "idle" ? "OUTPUT / WAITING" : "OUTPUT / PROCESSING"}</motion.span>}
                  </AnimatePresence>
                </div>
              </div>
              <AnimatePresence>
                {(phase === "duplicate" || phase === "compress") && Array.from({ length: 12 }, (_, index) => {
                  const x = ((index % 4) - 1.5) * 72;
                  const y = (Math.floor(index / 4) - 1) * 76;
                  return <motion.div key={`${run}-${index}`} initial={{ opacity: 0, x: 0, y: 0, scale: .4 }} animate={phase === "compress" ? { opacity: 0, x: 0, y: -30, scale: .1, rotate: 0 } : { opacity: 1, x: reduced ? 0 : x, y: reduced ? 0 : y, scale: 1, rotate: reduced ? 0 : (index % 2 ? 5 : -5) }} exit={{ opacity: 0, scale: .1 }} transition={{ duration: reduced ? .01 : .3, delay: phase === "duplicate" ? index * .025 : 0, type: "tween" }} className="absolute left-1/2 top-1/2 z-20 -ml-16 -mt-4 flex h-8 w-32 items-center justify-between border border-coral bg-lab-background px-2 font-mono text-[8px] text-coral"><span>{workflow.input}</span><span>↻</span></motion.div>;
                })}
              </AnimatePresence>
            </div>
            <div role="status" aria-live="polite" className={`mt-5 flex min-h-10 items-center gap-3 font-mono text-[9px] sm:text-[10px] ${phase === "duplicate" ? "text-coral" : "text-lab-signal"}`}><span className="shrink-0">{phase === "success" ? "✓" : ">"}</span><AnimatePresence mode="wait"><motion.span key={phase} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .1 }}>{statuses[phase]}</motion.span></AnimatePresence></div>
          </div>
        </div>
      </div>
    </section>
  );
}