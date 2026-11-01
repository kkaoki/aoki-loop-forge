import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const layers = [
  { label: "LAYER / 01", name: "Your applications", tag: "CALLED LIKE ANY AI API" },
  { label: "LAYER / 02", name: "Sanitization and inference", tag: "PII REMOVED BEFORE THE MODEL" },
  { label: "LAYER / 03", name: "Your VPC or bare-metal hardware", tag: "NOTHING LEAVES" },
];

function Connector({ active, reduced }: { active: boolean; reduced: boolean }) {
  return (
    <div aria-hidden="true" className="relative flex h-14 justify-center">
      <motion.span className="w-px bg-foreground/40" style={{ transformOrigin: "top" }} initial={{ scaleY: 0 }} animate={active ? { scaleY: 1 } : { scaleY: 0 }} transition={{ duration: reduced ? 0 : 0.6, ease: "easeOut" }} />
      {active && !reduced && (
        <motion.span className="absolute left-1/2 top-0 -ml-[3px] size-1.5 bg-coral" initial={{ y: -6, opacity: 0 }} animate={{ y: [-6, 60], opacity: [0, 1, 1, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "linear", times: [0, 0.1, 0.9, 1] }} />
      )}
    </div>
  );
}

export function SovereignStack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-18% 0px -18% 0px" });
  const reduced = useReducedMotion();
  const active = inView || reduced === true;

  return (
    <div ref={ref} className="p-5 md:p-8">
      <div className="mx-auto max-w-4xl border border-foreground bg-ivory">
        <div className="flex items-center justify-between border-b border-border p-4 font-mono text-[9px] font-semibold"><span>STACK / DEPLOYED AS CODE</span><span>SINGLE-TENANT</span></div>
        {layers.map((layer, index) => (
          <div key={layer.label}>
            {index > 0 && <Connector active={active} reduced={reduced === true} />}
            <motion.div initial={{ opacity: 0, y: reduced ? 0 : 14 }} animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: reduced ? 0 : 14 }} transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : index * 0.18 }} className="grid items-center gap-2 px-5 py-6 sm:grid-cols-[96px_1fr] md:px-7 md:py-8">
              <span className="font-mono text-[9px] font-semibold text-muted-foreground">{layer.label}</span>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="break-words font-display text-2xl font-semibold uppercase leading-[.9] md:text-4xl">{layer.name}</h3>
                <span className="font-mono text-[9px] font-semibold text-jade">{layer.tag}</span>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
