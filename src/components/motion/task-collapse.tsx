import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { usePrefersReducedMotion } from "../../hooks/use-prefers-reduced-motion";

function TaskCard({ task, index, progress }: { task: string; index: number; progress: ReturnType<typeof useTransform<number, number>> }) {
  const spreadY = index * 45;
  const y = useTransform(progress, [0, 0.82, 1], [spreadY, 206 + index * 2, 206]);
  const x = useTransform(progress, [0, 1], [(index % 2 ? 1 : -1) * index * 4, 0]);
  const rotate = useTransform(progress, [0, 1], [(index % 2 ? 1 : -1) * index * 0.5, 0]);
  const scale = useTransform(progress, [0, 1], [1 - index * 0.035, 0.74]);
  const opacity = useTransform(progress, [0, 0.84, 1], [1, 1, index === 0 ? 1 : 0]);
  return <motion.div className="premium-glow absolute inset-x-0 mx-auto flex h-16 w-[min(90%,520px)] items-center justify-between border border-foreground bg-background px-5 shadow-[8px_8px_0_var(--apricot)]" style={{ y, x, rotate, scale, opacity, zIndex: 10 - index, willChange: "transform, opacity" }}><span className="font-mono text-[9px]">INPUT / 0{index + 1}</span><span className="font-display text-lg font-semibold uppercase">{task}</span></motion.div>;
}

export function TaskCollapse({ tasks }: { tasks: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 86%", "end 30%"] });
  const progress = useTransform(scrollYProgress, reduced ? [0, 1] : [0.08, 0.92], reduced ? [0, 0] : [0, 1]);
  const streamScale = useTransform(progress, [0.76, 1], [0, 1]);

  return (
    <div ref={ref} className="relative min-h-[720px] overflow-hidden p-5 md:p-10">
      <div className="absolute inset-0 grid grid-cols-8 opacity-40">{tasks.map((task) => <div key={task} className="border-r border-border" />)}</div>
      <div className="sticky top-28 mx-auto h-[500px] w-full max-w-3xl">
        {tasks.map((task, index) => <TaskCard key={task} task={task} index={index} progress={progress} />)}
        <motion.div className="absolute bottom-0 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 bg-foreground px-6 py-4 text-primary-foreground" style={{ scaleX: streamScale, transformOrigin: "center" }}><span className="size-2 bg-coral" /><span className="whitespace-nowrap font-mono text-[9px] font-semibold">SYSTEM STREAM / 8 → 1</span></motion.div>
      </div>
    </div>
  );
}