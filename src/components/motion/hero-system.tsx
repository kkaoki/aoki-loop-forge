import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type PointerEvent } from "react";
import { usePrefersReducedMotion } from "../../hooks/use-prefers-reduced-motion";
import logoAsset from "../../assets/aoki-labs-logo.svg.asset.json";

const signals = ["EMAIL", "DATA", "DOCUMENT", "REPORT"];
const branches = [
  { left: 7, top: 12, depth: 1 }, { left: 66, top: 8, depth: -1 },
  { left: 3, top: 43, depth: -0.8 }, { left: 74, top: 40, depth: 0.8 },
  { left: 12, top: 76, depth: 0.6 }, { left: 62, top: 80, depth: -0.6 },
  { left: 34, top: 4, depth: 0.45 }, { left: 38, top: 88, depth: -0.45 },
];

function Signal({ index, pointerX, pointerY, progress }: { index: number; pointerX: ReturnType<typeof useSpring>; pointerY: ReturnType<typeof useSpring>; progress: ReturnType<typeof useTransform<number, number>> }) {
  const branch = branches[index] ?? branches[0];
  const safeBranch = branch ?? { left: 50, top: 50, depth: 0 };
  const driftX = useTransform(pointerX, (value) => value * safeBranch.depth);
  const driftY = useTransform(pointerY, (value) => value * safeBranch.depth);
  const convergeX = useTransform(progress, [0, 1], [0, (50 - safeBranch.left) * 4.1]);
  const convergeY = useTransform(progress, [0, 1], [0, (50 - safeBranch.top) * 4.1]);
  const opacity = useTransform(progress, [0, 0.72, 1], [0.82, 0.72, index < 4 ? 1 : 0]);
  const scale = useTransform(progress, [0, 1], [index >= 4 ? 0.82 : 1, index < 4 ? 0.8 : 0.4]);

  return (
    <motion.span
      aria-hidden="true"
      className="absolute border border-foreground bg-background px-2 py-1 font-mono text-[8px] font-semibold"
      style={{ left: `${safeBranch.left}%`, top: `${safeBranch.top}%`, x: useTransform(() => driftX.get() + convergeX.get()), y: useTransform(() => driftY.get() + convergeY.get()), opacity, scale, willChange: "transform, opacity" }}
    >
      {signals[index % signals.length]} / {String(index + 1).padStart(2, "0")}
    </motion.span>
  );
}

export function HeroSystem() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 22 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const progress = useTransform(scrollYProgress, reduced ? [0, 1] : [0.05, 0.82], reduced ? [0, 0] : [0, 1]);
  const railScale = useTransform(progress, [0.55, 1], [0, 1]);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left - bounds.width / 2) * 0.1);
    pointerY.set((event.clientY - bounds.top - bounds.height / 2) * 0.1);
  };

  const reset = () => { pointerX.set(0); pointerY.set(0); };

  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={reset} className="relative flex min-h-[560px] items-center justify-center overflow-hidden bg-jade p-6 [container-type:inline-size] md:p-12">
      <div className="absolute left-6 top-6 z-20 font-mono text-[9px] font-semibold">LIVE SYSTEM / <motion.span>{reduced ? "STRUCTURED" : "RESTRUCTURING"}</motion.span></div>
      <div className="relative aspect-square w-full max-w-[560px] border border-foreground/35">
        <motion.div className="absolute inset-[15%] rounded-full border border-foreground/30" style={{ scale: useTransform(progress, [0, 1], [1, 0.58]), borderRadius: useTransform(progress, [0, 1], ["50%", "0%"]), willChange: "transform" }} />
        <motion.div className="absolute inset-[31%] rounded-full border border-foreground/50" style={{ scale: useTransform(progress, [0, 1], [1, 1.48]), borderRadius: useTransform(progress, [0, 1], ["50%", "0%"]), willChange: "transform" }} />
        <motion.div className="absolute left-[8%] right-[8%] top-1/2 h-px origin-left bg-foreground/40" style={{ scaleX: railScale }} />
        <motion.span className="absolute left-[5%] top-[46%] bg-jade px-1 font-mono text-[7px]" style={{ opacity: railScale }}>INPUT</motion.span>
        <motion.span className="absolute right-[3%] top-[46%] bg-jade px-1 font-mono text-[7px]" style={{ opacity: railScale }}>OUTPUT</motion.span>
        <motion.div className="absolute inset-[41%] z-10 flex items-center justify-center bg-foreground" style={{ rotate: useTransform(progress, [0, 1], [0, 45]), scale: useTransform(progress, [0, 1], [0.84, 1]) }}>
          <img src={logoAsset.url} alt="Aoki system" className="size-full mix-blend-screen" />
        </motion.div>
        {branches.map((_, index) => <Signal key={index} index={index} pointerX={smoothX} pointerY={smoothY} progress={progress} />)}
        <span className="absolute bottom-3 right-3 font-mono text-[8px]">CHAOS → STRUCTURE</span>
      </div>
    </div>
  );
}