import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "./ui/button";

const processes = [
  { index: "01", label: "DATA SILOS", tag: "[STATE: FRAGMENTED]" },
  { index: "02", label: "DOCUMENT REASONING", tag: "[CONTEXT: UNSTRUCTURED]" },
  { index: "03", label: "DISTRIBUTED STATE", tag: "[DRIFT: COMPOUNDING]" },
  { index: "04", label: "COMPLIANCE AUDITS", tag: "[EVIDENCE: DISCONNECTED]" },
  { index: "05", label: "EDGE SIGNALS", tag: "[LATENCY: HIGH]" },
  { index: "06", label: "COMMAND ROUTING", tag: "[MISROUTES: RECURRING]" },
  { index: "07", label: "PLATFORM DEPENDENCIES", tag: "[CONTRACTS: BRITTLE]" },
  { index: "08", label: "SYSTEM HANDOFFS", tag: "[CONTEXT: LOST]" },
];

export function FrictionMatrix() {
  const reduceMotion = useReducedMotion();
  const [automated, setAutomated] = useState(false);

  return (
    <div className="flex w-full flex-col gap-6 p-5 md:p-8">
      <div id="friction-process-grid" className="grid grid-cols-2 gap-2 xl:grid-cols-4">
        {processes.map((process, index) => (
          <motion.div key={process.index} animate={{ opacity: 1 }} className={`group flex min-h-40 min-w-0 flex-col justify-between border p-3 transition-[border-color,box-shadow,background-color] duration-300 md:p-4 ${automated ? "friction-automated border-jade bg-jade/5" : "border-jade/60 bg-background hover:bg-coral"}`}>
            <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-muted-foreground"><span>{process.index} /</span><span className={automated ? "text-foreground" : "group-hover:text-primary-foreground"}>{automated ? "●" : "↗"}</span></div>
            <motion.p key={automated ? "automated" : "manual"} initial={{ opacity: reduceMotion ? 1 : .4 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : .3, delay: reduceMotion ? 0 : index * .04 }} className={`my-4 break-words font-mono text-[13px] font-bold leading-6 ${automated ? "text-foreground" : "text-foreground group-hover:text-primary-foreground"}`}>{automated ? "[PROCESS: AUTOMATED]" : process.label}</motion.p>
            <div className={`min-h-10 break-words font-mono text-[10px] font-semibold leading-5 ${automated ? "text-foreground" : "text-coral group-hover:text-primary-foreground"}`}>
              {automated ? process.label : <><span className="group-hover:hidden">{process.tag}</span><span className="hidden group-hover:inline">→ AOKI ENGINE MAPPED</span></>}
            </div>
          </motion.div>
        ))}
      </div>
      <Button type="button" variant="outline" aria-pressed={automated} aria-controls="friction-process-grid" onClick={() => setAutomated((value) => !value)} className="h-auto min-h-14 max-w-full gap-3 self-center whitespace-normal rounded-none border-foreground bg-foreground px-5 py-4 text-primary-foreground hover:border-jade hover:bg-jade hover:text-primary-foreground">
        <span aria-hidden="true" className={`size-2 shrink-0 ${automated ? "bg-primary-foreground" : "bg-coral"}`} />
        <span className="font-mono text-[10px] font-semibold leading-5">{automated ? "[AOKI SYSTEM LAYER: RUNNING]" : "[ENTER SYSTEM LEVEL: HARDWARE]"}</span>
      </Button>
      <span role="status" className="sr-only">{automated ? "All eight processes automated. Simulation running." : "Eight manual processes. Simulation ready."}</span>
    </div>
  );
}
