import {
  Children,
  Fragment,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactElement,
  type ReactNode,
} from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";

/**
 * Motion layer for Aoki Labs.
 * Every component here wraps existing markup and only adds movement.
 * All of it is disabled for visitors who prefer reduced motion.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

export function usePrefersReduced() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

const tags = {
  div: motion.div,
  li: motion.li,
  p: motion.p,
  section: motion.section,
  article: motion.article,
} as const;
type RevealTag = keyof typeof tags;

/** Fade and rise into place when scrolled into view. */
export function Reveal({
  as = "div",
  className,
  delay = 0,
  y = 28,
  children,
}: {
  as?: RevealTag;
  className?: string;
  delay?: number;
  y?: number;
  children: ReactNode;
}) {
  const reduced = usePrefersReduced();
  if (reduced) {
    const Plain = as as ElementType;
    return <Plain className={className}>{children}</Plain>;
  }
  const Comp = tags[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

type KineticProps = {
  as?: "h1" | "h2" | "h3";
  className?: string;
  children: ReactNode;
  /** Play on load instead of waiting for scroll (use for the page's main headline). */
  immediate?: boolean;
  delay?: number;
  step?: number;
};

/**
 * Kinetic headline: each word rises out of a mask, one after another.
 * The text stays real text in the DOM, so search and screen readers are unaffected.
 */
export function Kinetic({ as = "h2", className, children, immediate = false, delay = 0, step = 0.07 }: KineticProps) {
  const reduced = usePrefersReduced();
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const Tag = as as ElementType;

  if (reduced) return <Tag className={className}>{children}</Tag>;

  const go = immediate || seen;
  const counter = { i: 0 };

  const split = (node: ReactNode): ReactNode => {
    if (typeof node === "string") {
      return node.split(/(\s+)/).map((part, k) => {
        if (!part) return null;
        if (/^\s+$/.test(part)) return " ";
        const index = counter.i++;
        return (
          <span key={k} className="-mb-[.12em] -mt-[.04em] inline-block overflow-hidden pb-[.12em] pt-[.04em] align-top">
            <motion.span
              className="inline-block"
              initial={{ y: "118%" }}
              animate={go ? { y: "0%" } : { y: "118%" }}
              transition={{ duration: 0.9, delay: delay + index * step, ease: EASE }}
            >
              {part}
            </motion.span>
          </span>
        );
      });
    }
    if (isValidElement(node)) {
      const element = node as ReactElement<{ children?: ReactNode }>;
      return cloneElement(element, undefined, renderAll(element.props.children));
    }
    return node;
  };
  const renderAll = (nodes: ReactNode) =>
    Children.toArray(nodes).map((child, index) => <Fragment key={index}>{split(child)}</Fragment>);

  return (
    <Tag ref={ref} className={className}>
      {renderAll(children)}
    </Tag>
  );
}

/** Pulls a button slightly toward the pointer, then springs back. */
export function Magnetic({ children, className = "w-fit", strength = 0.22 }: { children: ReactNode; className?: string; strength?: number }) {
  const reduced = usePrefersReduced();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      style={{ x: sx, y: sy }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - box.left - box.width / 2) * strength);
        y.set((event.clientY - box.top - box.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Thin coral bar across the top that fills as the page is read. */
export function ScrollProgress() {
  const reduced = usePrefersReduced();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  if (reduced) return null;
  return <motion.div aria-hidden="true" style={{ scaleX }} className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-coral" />;
}

/** Soft ring that trails the mouse and grows over links and buttons. Mouse devices only. */
export function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 42, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 520, damping: 42, mass: 0.3 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target as Element | null;
      setActive(Boolean(target?.closest("a, button, [role='button'], summary, input, select, textarea, label")));
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      animate={{ scale: active ? 1.9 : 1, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      className={`pointer-events-none fixed left-0 top-0 z-[90] -ml-[14px] -mt-[14px] size-7 rounded-full border border-coral ${active ? "bg-coral/15" : ""}`}
    />
  );
}

/** Two-layer curtain that wipes away each time the visitor moves to another page. */
export function RouteTransition() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const reduced = usePrefersReduced();
  const previous = useRef(pathname);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (!reduced) setRun((value) => value + 1);
  }, [pathname, reduced]);

  if (run === 0) return null;
  const transition = { duration: 0.75, ease: [0.76, 0, 0.24, 1] as const };
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      <motion.div key={`a-${run}`} className="absolute inset-0 origin-top bg-coral" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ ...transition, delay: 0.07 }} />
      <motion.div key={`b-${run}`} className="absolute inset-0 origin-top bg-foreground" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={transition} />
    </div>
  );
}
