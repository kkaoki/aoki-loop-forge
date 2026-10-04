import { useEffect, useState } from "react";

const indicators = ["SYS: SECURE_VPC", "ZDR: ENFORCED", "AOKI_INTELLIGENCE: READY", "STATUS: 30_DAY_HYPERCARE"];

export function AokiTelemetry() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setTime(new Date().toISOString().slice(11, 19));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <aside aria-label="Aoki lab telemetry" className="aoki-telemetry fixed inset-x-0 bottom-0 z-40 border-t border-lab-signal/30 bg-lab-background text-lab-foreground">
      <div className="mx-auto flex h-full max-w-[1600px] items-center gap-5 px-5 font-mono text-[9px] md:px-8">
        <span className="hidden shrink-0 items-center gap-2 lg:flex" title="Illustrative brand readout; not a live infrastructure or security certification."><span className="telemetry-beacon size-1.5 bg-lab-signal" />AOKI / DEMO</span>
        <div className="grid min-w-0 flex-1 grid-cols-2 gap-x-3 gap-y-2 sm:flex sm:items-center sm:justify-between">
          {indicators.map((indicator) => <span key={indicator} className="flex items-center gap-2 whitespace-nowrap text-[7px] sm:text-[8px] xl:text-[9px]"><span className="size-1 shrink-0 bg-lab-signal" />[{indicator}]</span>)}
        </div>
        <span className="hidden shrink-0 border-l border-lab-foreground/20 pl-5 text-lab-signal xl:block">{time} UTC</span>
        <span className="shrink-0 text-[7px] text-lab-signal lg:hidden" title="Illustrative brand readout, not live infrastructure telemetry">DEMO</span>
      </div>
    </aside>
  );
}