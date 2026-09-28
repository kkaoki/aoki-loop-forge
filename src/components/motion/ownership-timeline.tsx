import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const milestones = ["01", "06", "13", "25", "30"];

export function OwnershipTimeline() {
  const section = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [day, setDay] = useState(1);
  const { scrollYProgress: rawProgress } = useScroll({ target: section, offset: ["start 80%", "end 20%"] });
  const progress = useSpring(rawProgress, { stiffness: 75, damping: 22 });
  const aokiOpacity = useTransform(progress, [0.48, 0.82], [1, 0]);
  const aokiX = useTransform(progress, [0.48, 0.9], [0, 150]);
  const aokiScale = useTransform(progress, [0.55, 0.82], [1, 1.18]);
  const progressScale = useTransform(progress, [0, 1], [0.03, 1]);

  useMotionValueEvent(progress, "change", (latest) => {
    if (!reduceMotion) setDay(Math.max(1, Math.round(latest * 29) + 1));
  });

  return (
    <section ref={section} className="relative mt-16 min-h-[170vh] border border-border bg-cobalt text-primary-foreground">
      <div className="sticky top-20 flex min-h-[calc(100vh-5rem)] flex-col p-5 md:p-8">
        <div className="flex items-start justify-between gap-6 border-b border-primary-foreground/30 pb-5 font-mono text-[9px]">
          <span>OWNERSHIP TRANSFER / DAY {String(reduceMotion ? 30 : day).padStart(2, "0")}</span>
          <span className="text-right">AOKI EMBEDDED → CUSTOMER OWNED</span>
        </div>

        <div className="relative flex flex-1 items-center overflow-hidden py-12">
          <div className="absolute left-[8%] right-[8%] top-1/2 h-px bg-primary-foreground/25" />
          <motion.div className="absolute left-[8%] right-[8%] top-1/2 h-[3px] origin-left bg-apricot will-change-transform" style={{ scaleX: progressScale }} />

          <div className="relative grid w-full grid-cols-5 items-center">
            {milestones.map((milestone, index) => (
              <div key={milestone} className="relative flex min-h-56 flex-col items-center justify-center">
                <motion.div
                  className="core-node relative z-10 flex size-16 items-center justify-center border border-primary-foreground bg-cobalt font-mono text-[9px] md:size-24"
                  {...(!reduceMotion ? { animate: { scale: [1, 1.04, 1] } } : {})}
                  transition={{ duration: 2.4, delay: index * 0.22, repeat: Infinity, ease: "easeInOut" }}
                >
                  CORE {index + 1}
                </motion.div>
                {index < 4 && (
                  <motion.div
                    className="absolute left-1/2 top-[20%] z-20 flex size-10 items-center justify-center bg-coral font-mono text-[8px] font-semibold text-primary-foreground md:size-14"
                    style={{ opacity: aokiOpacity, x: aokiX, scale: aokiScale }}
                  >
                    AOKI
                  </motion.div>
                )}
                <span className="mt-7 font-mono text-[9px]">DAY {milestone}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 border-t border-primary-foreground/30 pt-6 md:grid-cols-2">
          <p className="font-display text-4xl font-semibold uppercase leading-none md:text-6xl">The system stays.<br /><span className="text-apricot">We step out.</span></p>
          <p className="max-w-md self-end text-sm leading-relaxed opacity-80">Aoki begins inside the workflow—mapping, controlling, and proving every path. By Day 30, the operating knowledge and control belong entirely to your team.</p>
        </div>
      </div>
    </section>
  );
}