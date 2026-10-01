import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "../../hooks/use-prefers-reduced-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function MotionLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const reduced = usePrefersReducedMotion();

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.65, ease }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24, clipPath: "inset(0 0 8% 0)" }}
          animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
          exit={reduced ? { opacity: 1 } : { opacity: 0, y: -12, clipPath: "inset(5% 0 0 0)" }}
          transition={{ duration: reduced ? 0 : 0.55, ease }}
          className="will-change-[transform,opacity,clip-path]"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}