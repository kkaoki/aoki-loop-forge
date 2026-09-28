import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";

import { cn } from "../../lib/utils";

export function MagneticCta({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 340, damping: 24, mass: 0.45 });
  const y = useSpring(0, { stiffness: 340, damping: 24, mass: 0.45 });

  const move = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="w-fit will-change-transform"
      style={{ x, y }}
      onMouseMove={move}
      onMouseLeave={reset}
      onBlur={reset}
    >
      <Link to="/contact" className={cn("group/magnetic inline-flex items-center", className)}>
        {children}
      </Link>
    </motion.div>
  );
}