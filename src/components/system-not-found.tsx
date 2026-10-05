import { Link } from "@tanstack/react-router";
import { useRef, useState, type PointerEvent } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowDownRight, RotateCcw } from "lucide-react";
import { Button } from "./ui/button";

const trace = [
  ["00.001", "RESOLVE_COORDINATE", "FAILED"],
  ["00.004", "QUERY_ROUTE_TABLE", "NO_MATCH"],
  ["00.008", "RETRY_HANDSHAKE", "REFUSED"],
  ["00.404", "AWAIT_RESTART", "STANDBY"],
] as const;

export function SystemNotFound() {
  const panel = useRef<HTMLDivElement>(null);
  const visible = useInView(panel, { amount: .2 });
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const magnetic = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    setOffset({ x: (event.clientX - bounds.left - bounds.width / 2) * .12, y: (event.clientY - bounds.top - bounds.height / 2) * .18 });
  };
  const glitch = visible && !reduced;

  return (
    <main className="mx-auto max-w-[1600px] overflow-hidden border-x border-border">
      <section className="grid min-h-[calc(100svh-8rem)] lg:grid-cols-[1fr_1.05fr]">
        <div className="flex flex-col justify-between border-b border-border p-5 md:p-8 lg:border-b-0 lg:border-r lg:p-10">
          <div className="flex items-center justify-between font-mono text-[9px] font-semibold">
            <span className="text-coral">EXCEPTION / 404</span><span>COORDINATE UNKNOWN</span>
          </div>
          <div className="py-16 lg:py-20">
            <div aria-hidden="true" className="mb-8 flex items-center gap-4 text-coral"><span className="h-px w-12 bg-coral" /><ArrowDownRight className="size-5" /></div>
            <h1 className="font-display text-6xl font-semibold uppercase leading-[.88] sm:text-7xl xl:text-8xl">
              System<br />not found<span className="text-coral">.</span>
            </h1>
            <p className="mt-8 max-w-md text-base leading-7 sm:text-lg">
              Dead ends are just unoptimized loops. The Aoki System cannot map this coordinate.
            </p>
            <motion.div animate={reduced ? { x: 0, y: 0 } : offset} transition={{ type: "spring", stiffness: 340, damping: 22 }} className="mt-10 w-fit">
              <Button asChild className="restart-system h-14 rounded-none bg-coral px-5 font-mono text-[11px] font-semibold text-primary-foreground shadow-none hover:bg-foreground">
                <Link to="/" onPointerMove={magnetic} onPointerLeave={() => setOffset({ x: 0, y: 0 })} onBlur={() => setOffset({ x: 0, y: 0 })}>
                  <RotateCcw aria-hidden="true" /><span>[RESTART_SYSTEM ↗]</span>
                </Link>
              </Button>
            </motion.div>
          </div>
          <div className="flex justify-between gap-4 border-t border-border pt-5 font-mono text-[8px] text-muted-foreground">
            <span>RECOVERY / RETURN TO ORIGIN</span><span>AOKI LABS</span>
          </div>
        </div>

        <div ref={panel} role="region" aria-label="Aoki Telemetry error terminal" className="relative flex min-h-[520px] flex-col border-jade/40 bg-matrix-background font-mono text-lab-foreground lg:min-h-0">
          <div className="flex items-center justify-between gap-4 border-b border-jade/30 px-5 py-6 md:px-8">
            <h2 className="text-[10px] font-semibold">AOKI TELEMETRY</h2>
            <span className="flex items-center gap-2 text-[8px] text-coral"><span className="size-1.5 bg-coral" />SIGNAL LOST</span>
          </div>
          <div className="matrix-blueprint flex flex-1 flex-col justify-center px-5 py-12 md:px-8">
            <div className="mb-9 flex justify-between text-[8px] text-lab-signal"><span>FAULT TRACE / 0x0404</span><span>READ_ONLY</span></div>
            <motion.div animate={glitch ? { x: [0, -2, 2, 0], opacity: [1, .75, 1, 1] } : { x: 0, opacity: 1 }} transition={{ duration: .22, repeat: glitch ? Infinity : 0, repeatDelay: 4.5 }} className="border-l-2 border-coral pl-4">
              <p className="break-words text-sm leading-7 text-coral sm:text-base">[SYS_ERROR]: ROUTE_NOT_MAPPED</p>
              <p className="mt-4 break-words text-xs leading-6 text-lab-foreground sm:text-sm">AOKI_INTELLIGENCE: DISCONNECTED</p>
            </motion.div>
            <ol className="mt-10 space-y-4 text-[9px] sm:text-[10px]">
              {trace.map(([time, action, result]) => <li key={action} className="grid grid-cols-[48px_minmax(0,1fr)_auto] gap-2 sm:gap-4"><span className="text-lab-signal/60">{time}</span><span className="break-all text-lab-foreground/75">{action}</span><span className={result === "STANDBY" ? "text-lab-signal" : "text-coral"}>{result}</span></li>)}
            </ol>
            <div className="mt-10 flex items-center gap-3 border-t border-jade/30 pt-5 text-[9px] text-lab-signal"><span aria-hidden="true">&gt;</span><span>WAITING_FOR_OPERATOR</span><motion.span aria-hidden="true" animate={{ opacity: glitch ? [1, .3, 1] : 1 }} transition={{ duration: 1.6, repeat: glitch ? Infinity : 0 }} className="h-3 w-1.5 bg-lab-signal" /></div>
          </div>
          <div className="flex justify-between gap-3 border-t border-jade/30 px-5 py-5 text-[8px] text-lab-signal/70 md:px-8"><span>CONNECTION / NULL</span><span>LOCAL / ROUTE DIAGNOSTIC</span></div>
        </div>
      </section>
    </main>
  );
}