import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function MotionRoute({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={reduceMotion ? false : { opacity: 0, y: 18, clipPath: "inset(0 0 8% 0)" }}
          animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
          exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10, clipPath: "inset(0 0 5% 0)" }}
          transition={{ duration: reduceMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="will-change-[transform,opacity,clip-path]"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}