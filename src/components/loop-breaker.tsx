import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, RotateCcw, Terminal } from "lucide-react";
import { Button } from "./ui/button";

const workflows = [
  { name: "Multi-Node ERP & Supply Chain Sync", input: "ERP_NODES / SUPPLY_CHAIN_EVENTS", output: "ECOSYSTEM / DISTRIBUTED_STATE_SYNCED", field: "node_id · inventory_delta · reconciliation_state" },
  { name: "Spatial / Gesture Command Data Ingestion", input: "EDGE_SENSOR / SPATIAL_GESTURE_STREAM", output: "INTERFACE / SPATIAL_COMMAND_ROUTED", field: "pose_vector · gesture_intent · device_context" },
  { name: "Automated Document Reasoning & Compliance Audit", input: "DOCUMENT_CORPUS / POLICY_CONSTRAINTS", output: "REASONING / AUDIT_EVIDENCE_STRUCTURED", field: "document_id · policy_match · evidence_trace" },
] as const;
type Phase = "idle" | "input" | "routing" | "success";
const statuses: Record<Phase, string> = {
  idle: "AWAITING INPUT", input: "INPUT RECEIVED", routing: "AOKI SYSTEM: ROUTING", success: "SUCCESS: REPETITION REMOVED",
};

export function LoopBreaker() {
  const [selected, setSelected] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [run, setRun] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const reduced = useReducedMotion();
  const workflow = workflows[selected] ?? workflows[0];
  const busy = phase === "input" || phase === "routing";
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const start = (index: number) => {
    timers.current.forEach(clearTimeout);
    setSelected(index);
    setRun((value) => value + 1);
    setPhase("input");
    timers.current = [
      setTimeout(() => setPhase("routing"), reduced ? 100 : 650),
      setTimeout(() => setPhase("success"), reduced ? 200 : 1350),
    ];
  };

  return (
    <section aria-labelledby="loop-breaker-title" className="border-b border-border px-5 py-12 md:px-8 md:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><p className="font-mono text-[9px] font-semibold text-coral">02.1 / INTERACTIVE SYSTEM</p><h2 id="loop-breaker-title" className="mt-4 font-display text-3xl font-semibold uppercase md:text-5xl">The Loop Breaker</h2></div>
        <span className="font-mono text-[9px] text-muted-foreground">DISTRIBUTED INPUT → DETERMINISTIC OUTPUT</span>
      </div>
      <div className="grid overflow-hidden border border-foreground bg-ivory md:grid-cols-[.85fr_1.15fr]">
        <div className="min-w-0 p-5 md:p-7">
          <p className="mb-5 font-mono text-[10px] font-semibold text-muted-foreground">SELECT INPUT / 03 LOOPS</p>
          <div className="flex flex-col divide-y divide-border border-y border-border">
            {workflows.map((item, index) => <Button key={item.input} variant="ghost" disabled={busy} onClick={() => start(index)} aria-pressed={selected === index && phase !== "idle"} className={`h-auto min-h-20 justify-between gap-3 whitespace-normal rounded-none px-1 py-4 text-left font-mono text-xs font-semibold leading-5 hover:bg-jade/10 hover:text-foreground ${selected === index && phase !== "idle" ? "text-coral" : "text-foreground"}`}><span className="text-[10px] text-muted-foreground">0{index + 1}</span><span className="flex-1">{item.name}</span><ArrowUpRight className="size-4 shrink-0" /></Button>)}
          </div>
          <div className="mt-5 flex items-center justify-between font-mono text-[10px] text-muted-foreground"><span>EXECUTIONS / {String(run).padStart(2, "0")}</span><Button variant="ghost" size="icon" disabled={busy || phase === "idle"} onClick={() => start(selected)} aria-label="Replay selected loop" title="Replay selected loop" className="rounded-none text-foreground hover:bg-jade/10 hover:text-foreground"><RotateCcw /></Button></div>
        </div>
        <div aria-label="Loop Breaker terminal" className="flex min-w-0 flex-col border-t border-jade/40 bg-matrix-background p-5 text-lab-foreground md:border-l md:border-t-0 md:p-7">
          <div className="flex items-center justify-between gap-3 border-b border-lab-foreground/20 pb-4 font-mono text-[10px]"><span className="flex items-center gap-2"><Terminal className="size-3" /> AOKI_ENGINE / V.01</span><span className="text-lab-signal">SIMULATION</span></div>
          <div className="flex flex-1 flex-col justify-center gap-5 py-7 font-mono text-xs leading-6">
            <div><p className="mb-1 text-[10px] text-lab-foreground/60">01 / RAW INPUT</p><p className="break-words">{phase === "idle" ? "— AWAITING_SELECTION" : `> ${workflow.input}`}</p></div>
            <div><p className="mb-1 text-[10px] text-lab-foreground/60">02 / DETERMINISTIC ROUTING</p><AnimatePresence mode="wait" initial={false}><motion.p key={`${run}-${phase}`} initial={{ opacity: 0, y: reduced ? 0 : 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .12 }} className="text-lab-signal">{phase === "idle" ? "— STANDBY" : phase === "input" ? "> READING_INPUT…" : phase === "routing" ? "> MAPPING_FIELDS…" : "> VERIFIED"}</motion.p></AnimatePresence></div>
            <div className="min-h-20"><p className="mb-1 text-[10px] text-lab-foreground/60">03 / STRUCTURED OUTPUT</p><AnimatePresence mode="wait" initial={false}><motion.div key={phase === "success" ? `output-${run}` : "waiting"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .15 }}><p className="break-words text-lab-signal">{phase === "success" ? `> ${workflow.output}` : "— PENDING"}</p><p className="mt-1 break-words text-[10px] text-lab-foreground/70">{phase === "success" ? workflow.field : "\u00a0"}</p></motion.div></AnimatePresence></div>
          </div>
          <div role="status" aria-live="polite" className="min-h-10 border-t border-lab-foreground/20 pt-4 font-mono text-[10px] font-semibold leading-5 text-lab-signal">{"> "}{statuses[phase]}</div>
        </div>
      </div>
    </section>
  );
}
