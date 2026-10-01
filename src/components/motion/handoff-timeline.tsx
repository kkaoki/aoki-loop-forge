import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { usePrefersReducedMotion } from "../../hooks/use-prefers-reduced-motion";

const phases = [
  { day: "01", label: "DISCOVER" }, { day: "06", label: "REDUCE" },
  { day: "13", label: "PROTOTYPE" }, { day: "25", label: "PROVE" }, { day: "30", label: "HANDOFF" },
];

export function HandoffTimeline({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 32%"] });
  const progress = useTransform(scrollYProgress, reduced ? [0, 1] : [0.05, 0.95], reduced ? [1, 1] : [0, 1]);
  const aokiX = useTransform(progress, [0, 0.72, 1], [0, 118, 170]);
  const aokiOpacity = useTransform(progress, [0, 0.7, 1], [1, 1, 0]);
  const aokiScale = useTransform(progress, [0, 0.72, 0.84, 1], [1, 1, 1.18, 0.7]);
  const coreScale = useTransform(progress, [0, 1], [0.12, 1]);

  return (
    <div ref={ref} className={`border border-primary-foreground/30 ${compact ? "mt-10" : "mt-12"}`}>
      <div className="flex items-center justify-between border-b border-primary-foreground/30 p-4 font-mono text-[8px]"><span>OWNERSHIP TRANSFER / LIVE</span><span>DEPENDENCY / 100 → 0</span></div>
      <div className="relative overflow-hidden p-5 md:p-8">
        <div className="relative h-40 md:h-48">
          <div className="absolute left-[8%] right-[8%] top-1/2 h-px bg-primary-foreground/30" />
          <motion.div className="absolute left-[8%] right-[8%] top-1/2 h-0.5 origin-left bg-apricot" style={{ scaleX: coreScale }} />
          <div className="absolute inset-x-[8%] top-[calc(50%-14px)] flex justify-between">
            {phases.map((phase, index) => <div key={phase.day} className="relative z-10 flex flex-col items-center"><span className="grid size-7 place-items-center border border-primary-foreground bg-cobalt font-mono text-[7px]">{index + 1}</span><span className="mt-4 font-mono text-[7px] md:text-[8px]">{phase.label}</span><span className="mt-1 font-mono text-[7px] text-apricot">DAY {phase.day}</span></div>)}
          </div>
          <motion.div className="absolute left-[8%] top-[calc(50%-58px)] z-20 flex items-center gap-2 bg-coral px-3 py-2 font-mono text-[7px] font-semibold" style={{ x: aokiX, opacity: aokiOpacity, scale: aokiScale, willChange: "transform, opacity" }}><span className="size-1.5 bg-primary-foreground" />AOKI EMBEDDED</motion.div>
        </div>
        <div className="grid grid-cols-2 border-t border-primary-foreground/30 pt-4 font-mono text-[8px]"><span>DAY 01 / TEAM + SYSTEM</span><span className="text-right">DAY 30 / CUSTOMER-OWNED</span></div>
      </div>
    </div>
  );
}