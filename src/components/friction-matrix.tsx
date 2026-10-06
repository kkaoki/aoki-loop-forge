import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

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

type Phase = "grid" | "collapsing" | "done";

export function FrictionMatrix() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const buttonNear = useInView(buttonRef, { margin: "-42% 0px -42% 0px" });
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("grid");

  useEffect(() => {
    if (buttonNear && phase === "grid") setPhase("collapsing");
  }, [buttonNear, phase]);

  const toggle = () => setPhase((current) => (current === "grid" ? "collapsing" : "grid"));

  return (
    <div className="flex w-full flex-col gap-6 p-5 md:p-10">
      {phase !== "done" && (
        <motion.div
          layout
          className="grid grid-cols-2 gap-px border border-jade bg-jade/40 md:grid-cols-4"
        >
          {processes.map((process, index) => (
            <motion.div
              key={process.index}
              animate={
                phase === "collapsing"
                  ? reduceMotion
                    ? { opacity: 0 }
                    : { opacity: [1, 0.3, 1, 0] }
                  : { opacity: 1 }
              }
              transition={
                phase === "collapsing"
                  ? { duration: reduceMotion ? 0.3 : 0.8, delay: reduceMotion ? 0 : index * 0.07 }
                  : { duration: 0.3 }
              }
              onAnimationComplete={() => {
                if (phase === "collapsing" && index === processes.length - 1) setPhase("done");
              }}
              className="group flex min-h-28 cursor-crosshair flex-col justify-between bg-background p-4 transition-colors duration-200 hover:bg-coral"
            >
              <span className="font-mono text-[9px] font-semibold text-muted-foreground group-hover:text-primary-foreground">
                {process.index} / {process.label}
              </span>
              <span className="font-mono text-[9px] text-coral group-hover:text-primary-foreground">
                <span className="group-hover:hidden">{process.tag}</span>
                <span className="hidden font-semibold group-hover:inline">→ AOKI ENGINE MAPPED</span>
              </span>
            </motion.div>
          ))}
        </motion.div>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        className="flex items-center justify-center gap-3 self-center border border-foreground bg-foreground px-6 py-4 text-primary-foreground transition-colors hover:border-coral hover:bg-coral"
      >
        <span className="size-2 bg-coral" />
        <span className="font-mono text-[9px] font-semibold">
          {phase === "done" ? "[AOKI SYSTEM LAYER: RUNNING]" : "[SYSTEM REDUCTION / 8 → 1]"}
        </span>
      </button>
    </div>
  );
}
