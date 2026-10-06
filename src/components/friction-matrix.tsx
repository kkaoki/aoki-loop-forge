import { useEffect, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

const processes = [
  { index: "01", label: "DATA ENTRY", tag: "[LATENCY: HIGH]" },
  { index: "02", label: "DOCUMENTS", tag: "[HUMAN_TOUCHPOINTS: 14]" },
  { index: "03", label: "SPREADSHEETS", tag: "[ERRORS: COMPOUNDING]" },
  { index: "04", label: "REPORTING", tag: "[CYCLE_TIME: 6H]" },
  { index: "05", label: "CLIENT UPDATES", tag: "[LATENCY: 2D]" },
  { index: "06", label: "ADDRESSING", tag: "[MISROUTES: RECURRING]" },
  { index: "07", label: "SCHEDULING", tag: "[CONFLICTS: DAILY]" },
  { index: "08", label: "HANDOFFS", tag: "[CONTEXT_LOSS: 40%]" },
];

export function FrictionMatrix() {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { margin: "-30% 0px" });
  const reduceMotion = useReducedMotion();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (inView) setCollapsed(true);
  }, [inView]);

  return (
    <div ref={rootRef} className="flex w-full flex-col gap-6 p-5 md:p-10">
      <AnimatePresence mode="wait">
        {collapsed ? (
          <motion.div
            key="collapsed"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-2 gap-px border border-jade bg-jade/40 md:grid-cols-4"
            aria-hidden={false}
          >
            {processes.map((process, index) => (
              <motion.div
                key={process.index}
                initial={reduceMotion ? false : { opacity: 1 }}
                animate={{ opacity: [1, 0.35, 1, 0] }}
                transition={{ duration: 0.9, delay: index * 0.08, times: [0, 0.4, 0.7, 1] }}
                className="flex min-h-28 flex-col justify-between bg-background p-4"
              >
                <span className="font-mono text-[9px] font-semibold text-muted-foreground">{process.index} / {process.label}</span>
                <span className="font-mono text-[9px] text-coral">{process.tag}</span>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
            className="grid grid-cols-2 gap-px border border-jade bg-jade/40 md:grid-cols-4"
          >
            {processes.map((process) => (
              <div
                key={process.index}
                className="group flex min-h-28 cursor-crosshair flex-col justify-between bg-background p-4 transition-colors duration-200 hover:bg-coral"
              >
                <span className="font-mono text-[9px] font-semibold text-muted-foreground group-hover:text-primary-foreground">{process.index} / {process.label}</span>
                <span className="font-mono text-[9px] text-coral group-hover:text-primary-foreground">
                  <span className="group-hover:hidden">{process.tag}</span>
                  <span className="hidden font-semibold group-hover:inline">→ AOKI ENGINE MAPPED</span>
                </span>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setCollapsed((value) => !value)}
        className="flex items-center justify-center gap-3 self-center border border-foreground bg-foreground px-6 py-4 text-primary-foreground transition-colors hover:bg-coral hover:border-coral"
      >
        <span className="size-2 bg-coral" />
        <span className="font-mono text-[9px] font-semibold">
          {collapsed ? "[AOKI SYSTEM LAYER: RUNNING]" : "[SYSTEM REDUCTION / 8 → 1]"}
        </span>
      </button>
    </div>
  );
}
