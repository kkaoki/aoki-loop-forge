import { Link } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { usePrefersReducedMotion } from "../../hooks/use-prefers-reduced-motion";

export function MagneticCta({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 24, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 280, damping: 24, mass: 0.45 });

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - bounds.left - bounds.width / 2) * 0.16);
    rawY.set((event.clientY - bounds.top - bounds.height / 2) * 0.16);
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      style={{ x, y }}
      onPointerMove={move}
      onPointerLeave={reset}
      onBlur={reset}
      className="inline-flex will-change-transform"
    >
      <Link to="/contact" className={className}>{children}</Link>
    </motion.div>
  );
}