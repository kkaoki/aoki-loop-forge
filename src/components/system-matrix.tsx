import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const inputs = ["42_INVOICES.CSV", "18_CRM_RECORDS.JSON", "07_STATUS_REPORTS.CSV"] as const;
const outputs = ["ERP_SYNC_COMPLETE", "CRM_SYNC_COMPLETE", "REPORT_STREAM_COMPLETE"] as const;
const cycleDuration = 6400;

export function SystemMatrix() {
  const panel = useRef<HTMLDivElement>(null);
  const visible = useInView(panel, { amount: 0.15 });
  const initialReduced = useReducedMotion();
  const [reduced, setReduced] = useState(Boolean(initialReduced));
  const [clock, setClock] = useState({ elapsed: 0, batch: 0 });

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!visible || reduced) return;
    const timer = window.setInterval(() => {
      setClock((previous) => {
        const elapsed = previous.elapsed + 80;
        return elapsed >= cycleDuration
          ? { elapsed: 0, batch: previous.batch + 1 }
          : { ...previous, elapsed };
      });
    }, 80);
    return () => window.clearInterval(timer);
  }, [visible, reduced]);

  const index = clock.batch % inputs.length;
  const elapsed = reduced ? 5000 : clock.elapsed;
  const lines = [
    { label: "INGEST", text: `[RAW_INPUT: ${inputs[index] ?? inputs[0]}]`, start: 160 },
    { label: "VERIFY", text: "[DETERMINISTIC_ROUTING: VERIFIED]", start: 2000 },
    { label: "DELIVER", text: `[OUTPUT: ${outputs[index] ?? outputs[0]}]`, start: 3600 },
  ];
  const complete = elapsed >= 4800;

  return (
    <div ref={panel} role="region" aria-label="Aoki System Matrix" className="w-full border border-jade/60 bg-matrix-background font-mono text-lab-foreground">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-jade/30 px-5 py-5 sm:px-7">
        <h2 className="text-[11px] font-semibold">AOKI SYSTEM MATRIX</h2>
        <span className="flex items-center gap-2 text-[8px] text-lab-signal"><span className="size-1 bg-lab-signal" />VPC / SANDBOX</span>
      </div>
      <div className="matrix-blueprint px-5 py-7 sm:px-7 sm:py-9">
        <div className="mb-7 flex items-center justify-between text-[8px] text-lab-signal"><span>PIPELINE / PRIVATE_OPS</span><span>SEQ / {String(clock.batch + 1).padStart(4, "0")}</span></div>
        <ol className="m-0 list-none p-0">
          {lines.map((line, stage) => {
            const count = Math.max(0, Math.floor((elapsed - line.start) / 28));
            const done = count >= line.text.length;
            const active = elapsed >= line.start && !done;
            return (
              <li key={line.label}>
                <div className="grid min-h-20 grid-cols-[24px_minmax(0,1fr)] gap-3 border border-jade/30 bg-matrix-background px-3 py-4 sm:gap-4 sm:px-4">
                  <span className="pt-0.5 text-[9px] text-lab-signal/70">0{stage + 1}</span>
                  <div className="min-w-0">
                    <div className="mb-3 flex justify-between text-[8px] text-lab-signal/70"><span>{line.label}</span><span>{done ? "VERIFIED" : active ? "PROCESSING" : "QUEUED"}</span></div>
                    <div className="min-h-8 break-all text-[10px] leading-5 sm:text-[11px]" aria-label={line.text}>
                      <span aria-hidden="true">{line.text.slice(0, count)}</span>
                      {active && <motion.span aria-hidden="true" animate={{ opacity: [1, 0.35, 1] }} transition={{ duration: .45, repeat: Infinity }} className="ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-lab-signal" />}
                    </div>
                  </div>
                </div>
                {stage < 2 && <div className="flex h-12 items-center gap-3 pl-6 text-lab-signal/70"><ArrowDown className="size-3 shrink-0" /><span className="text-[8px]">{stage === 0 ? "PROCESSED VIA AOKI INTELLIGENCE" : "DETERMINISTIC HANDOFF"}</span></div>}
              </li>
            );
          })}
        </ol>
      </div>
      <div className="flex min-h-14 items-center justify-between gap-4 border-t border-jade/30 px-5 text-[8px] sm:px-7">
        <motion.span key={`${clock.batch}-${complete}`} initial={{ opacity: reduced ? 1 : .4 }} animate={{ opacity: 1 }} transition={{ duration: .15 }} className="text-lab-signal">{complete ? "STREAM / COMPLETE" : "STREAM / PROCESSING"}</motion.span>
        <span className="text-lab-foreground/60">ISOLATED / DEMO DATA</span>
      </div>
    </div>
  );
}