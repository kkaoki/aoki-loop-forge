import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef, type MouseEvent } from "react";

import logoAsset from "../../assets/aoki-labs-logo.svg.asset.json";

const fragments = [
  { label: "EMAIL", left: 5, top: 9, depth: 10 },
  { label: "DATA", left: 68, top: 8, depth: -14 },
  { label: "DOCUMENT", left: 8, top: 78, depth: 16 },
  { label: "REPORT", left: 70, top: 80, depth: -9 },
  { label: "EMAIL / COPY", left: 1, top: 43, depth: 7 },
  { label: "DATA / COPY", left: 77, top: 44, depth: -17 },
  { label: "DOCUMENT / COPY", left: 30, top: 18, depth: 12 },
  { label: "REPORT / COPY", left: 43, top: 70, depth: -11 },
];

function TaskFragment({
  fragment,
  pointerX,
  pointerY,
  progress,
  index,
}: {
  fragment: (typeof fragments)[number];
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  progress: MotionValue<number>;
  index: number;
}) {
  const left = useTransform(progress, [0.05, 0.7], [`${fragment.left}%`, `${8 + index * 0.5}%`]);
  const top = useTransform(progress, [0.05, 0.7], [`${fragment.top}%`, `${45 + index * 1.2}%`]);
  const x = useTransform(pointerX, [-1, 1], [-fragment.depth, fragment.depth]);
  const y = useTransform(pointerY, [-1, 1], [-fragment.depth * 0.6, fragment.depth * 0.6]);
  const opacity = useTransform(progress, [0.55, 0.86], [1, index === 0 ? 0.8 : 0]);
  const scale = useTransform(progress, [0, 0.7], [1, 0.82]);

  return (
    <motion.span
      className="absolute whitespace-nowrap border border-foreground bg-background px-2 py-1 font-mono text-[8px] uppercase will-change-[transform,left,top,opacity]"
      style={{ left, top, x, y, opacity, scale }}
    >
      {fragment.label}
    </motion.span>
  );
}

export function MotionHero() {
  const section = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, { stiffness: 110, damping: 24 });
  const pointerY = useSpring(rawY, { stiffness: 110, damping: 24 });
  const { scrollYProgress: rawProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const progress = useSpring(rawProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const geometryOpacity = useTransform(progress, [0.26, 0.62], [0.15, 1]);
  const lineScale = useTransform(progress, [0.32, 0.75], [0, 1]);
  const systemScale = useTransform(progress, [0.25, 0.68], [0.82, 1]);

  const trackPointer = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    rawY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const clearPointer = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      ref={section}
      onMouseMove={trackPointer}
      onMouseLeave={clearPointer}
      className="relative min-h-[145vh] border-b border-border lg:min-h-[165vh]"
    >
      <div className="sticky top-0 grid min-h-[calc(100vh-5rem)] overflow-hidden bg-background lg:top-20 lg:grid-cols-[1.08fr_.92fr]">
        <div className="flex flex-col justify-between border-b border-border p-5 md:p-8 lg:border-b-0 lg:border-r">
          <div className="flex justify-between gap-3 font-mono text-[8px] font-semibold text-muted-foreground sm:text-[9px]"><span>REPETITION / 001</span><span className="text-right">INPUT ACTIVE</span></div>
          <div className="py-12 lg:py-20">
            <p className="font-mono text-[10px] font-semibold uppercase text-cobalt">Private automation systems / Aoki Labs</p>
            <h1 className="signal-in mt-8 max-w-5xl font-display text-[clamp(3.15rem,9.5vw,9.5rem)] font-semibold uppercase leading-[0.82]">Repetition is a <span className="text-coral">systems</span> problem.</h1>
            <p className="mt-10 max-w-xl text-lg leading-relaxed md:text-xl">We engineer private automation for the work your team should never have to repeat.</p>
          </div>
          <div className="flex items-center justify-between border-t border-border pt-5 font-mono text-[9px]"><span>SCROLL TO COLLAPSE THE LOOP</span><span>↓ INPUT → OUTPUT</span></div>
        </div>

        <div className="relative flex min-h-[540px] items-center justify-center overflow-hidden bg-jade p-5 md:p-10">
          <div className="absolute left-5 top-5 z-20 font-mono text-[9px] font-semibold">LIVE SYSTEM / CURSOR + SCROLL</div>
          <div className="relative aspect-square w-full max-w-[560px] [container-type:size]">
            <div className="absolute inset-[8%] border border-foreground/30" />
            <div className="absolute inset-[23%] rounded-full border border-foreground/35" />
            {fragments.map((fragment, index) => (
              <TaskFragment key={`${fragment.label}-${index}`} fragment={fragment} pointerX={pointerX} pointerY={pointerY} progress={progress} index={index} />
            ))}

            <motion.div className="absolute inset-[18%_6%] grid grid-cols-[1fr_auto_1fr] items-center" style={{ opacity: geometryOpacity }}>
              <div className="font-mono text-[9px] font-semibold">INPUT / 08</div>
              <motion.div className="h-px w-[clamp(28px,8cqw,72px)] origin-left bg-foreground" style={{ scaleX: lineScale }} />
              <motion.div className="system-pulse flex aspect-square w-[clamp(80px,23cqw,132px)] items-center justify-center bg-foreground p-1 will-change-transform" style={{ scale: systemScale }}>
                <img src={logoAsset.url} alt="Aoki Labs system" className="size-full mix-blend-screen" />
              </motion.div>
              <div />
              <motion.div className="h-px w-[clamp(28px,8cqw,72px)] origin-left bg-foreground" style={{ scaleX: lineScale }} />
              <div className="text-right font-mono text-[9px] font-semibold">OUTPUT / 01</div>
            </motion.div>
            <motion.span className="absolute bottom-2 right-2 font-mono text-[8px]" style={{ opacity: geometryOpacity }}>CHAOS → CONTROLLED GEOMETRY</motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}

const problemTasks = ["Data Entry", "Documents", "Spreadsheets", "Reporting", "Client Updates", "Approvals", "Scheduling", "Handoffs"];

function CollapseCard({ label, index, progress }: { label: string; index: number; progress: MotionValue<number> }) {
  const x = useTransform(progress, [0.08, 0.8], [(index % 2 ? 1 : -1) * (index + 1) * 9, 0]);
  const y = useTransform(progress, [0.08, 0.8], [index * 45, 312 + index * 1.5]);
  const rotate = useTransform(progress, [0.08, 0.8], [(index % 2 ? 1 : -1) * index * 0.65, 0]);
  const scale = useTransform(progress, [0.08, 0.8], [1 - index * 0.025, 0.76]);
  const opacity = useTransform(progress, [0.68, 0.9], [1, index === 0 ? 1 : 0.15]);

  return (
    <motion.div
      className="absolute left-1/2 flex h-16 w-[min(90%,520px)] -translate-x-1/2 items-center justify-between border border-foreground bg-background px-5 shadow-[8px_8px_0_var(--apricot)] will-change-transform"
      style={{ x, y, rotate, scale, opacity }}
    >
      <span className="font-mono text-[9px]">INPUT / 0{index + 1}</span>
      <span className="font-display text-lg font-semibold uppercase">{label}</span>
    </motion.div>
  );
}

export function MotionProblem() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start 85%", "end 30%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const streamOpacity = useTransform(progress, [0.65, 0.9], [0, 1]);
  const streamScale = useTransform(progress, [0.65, 0.9], [0.2, 1]);

  return (
    <section ref={section} className="relative min-h-[145vh] border-b border-border">
      <div className="sticky top-20 grid min-h-[calc(100vh-5rem)] overflow-hidden lg:grid-cols-[.38fr_1fr]">
        <div className="border-b border-border p-5 md:p-8 lg:border-b-0 lg:border-r">
          <p className="font-mono text-[9px] font-semibold text-coral">02 / RAW INPUT</p>
          <h2 className="mt-8 font-display text-5xl font-semibold uppercase leading-[.88] md:text-7xl">Eight tasks.<br />One drag.</h2>
          <p className="mt-8 max-w-sm leading-relaxed">Unstructured work compounds. Every handoff adds delay, every copy creates risk, every repeat drains attention.</p>
        </div>
        <div className="relative min-h-[620px] overflow-hidden p-5 md:p-10">
          <div className="absolute inset-0 grid grid-cols-8 opacity-40">{problemTasks.map((task) => <div key={task} className="border-r border-border" />)}</div>
          <div className="relative mx-auto h-[520px] w-full max-w-3xl">
            {problemTasks.map((task, index) => <CollapseCard key={task} label={task} index={index} progress={progress} />)}
            <motion.div className="absolute bottom-10 left-1/2 z-30 flex w-[min(86%,470px)] -translate-x-1/2 items-center justify-between bg-foreground px-6 py-4 text-primary-foreground will-change-transform" style={{ opacity: streamOpacity, scaleX: streamScale }}>
              <span className="size-2 bg-coral" />
              <span className="font-mono text-[9px] font-semibold">CONTROLLED STREAM / 8 → 1</span>
              <span className="h-px w-12 bg-jade" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}