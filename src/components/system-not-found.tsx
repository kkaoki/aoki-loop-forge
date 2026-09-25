import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

const pathNodes = ["REQUEST", "RESOLVE", "VALIDATE", "AOKI"];

export function SystemNotFound() {
  const [reconnecting, setReconnecting] = useState(false);

  useEffect(() => {
    if (!reconnecting) return;
    const timer = window.setTimeout(() => setReconnecting(false), 2600);
    return () => window.clearTimeout(timer);
  }, [reconnecting]);

  return (
    <main className="mx-auto min-h-[calc(100vh-5rem)] max-w-[1600px] overflow-hidden border-x border-border">
      <section className="grid min-h-[calc(100vh-5rem)] lg:grid-cols-[.78fr_1.22fr]">
        <div className="flex flex-col justify-between border-b border-border p-5 md:p-8 lg:border-b-0 lg:border-r">
          <div className="flex justify-between font-mono text-[9px] font-semibold text-coral">
            <span>ERROR / 404</span><span>PATH INVALID</span>
          </div>
          <div className="py-16">
            <h1 className="max-w-4xl font-display text-[clamp(3.5rem,9vw,8.5rem)] font-semibold uppercase leading-[.82]">
              System not found.
            </h1>
            <p className="mt-10 max-w-lg text-lg leading-relaxed">
              This request reached a broken path. Reconnect it to the Aoki system or return to a known route.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 border-t border-border pt-6">
            <Button
              type="button"
              onClick={() => setReconnecting(true)}
              className="h-auto rounded-none bg-coral px-5 py-4 font-mono text-[10px] font-bold text-primary-foreground shadow-none hover:bg-foreground"
            >
              TRACE VALID PATH ↗
            </Button>
            <Link to="/" className="border-b border-foreground pb-1 font-mono text-[10px] font-bold hover:text-coral">
              RETURN TO AOKI
            </Link>
          </div>
        </div>

        <div className="relative flex min-h-[560px] items-center bg-apricot p-5 md:p-10">
          <div className="absolute left-5 top-5 font-mono text-[9px] font-semibold md:left-10 md:top-8">
            WORKFLOW / {reconnecting ? "SEARCHING" : "DISCONNECTED"}
          </div>
          <div className="w-full">
            <div className="relative grid grid-cols-4 items-center gap-2 md:gap-5">
              <div className="absolute left-[12.5%] right-[12.5%] top-1/2 h-px -translate-y-1/2 bg-foreground/25" />
              <div className={`reconnect-line absolute left-[12.5%] right-[12.5%] top-1/2 h-0.5 -translate-y-1/2 bg-coral ${reconnecting ? "is-active" : ""}`} />
              {pathNodes.map((node, index) => (
                <div key={node} className="relative z-10 flex flex-col items-center gap-4">
                  <div className={`grid aspect-square w-full max-w-28 place-items-center border bg-apricot transition-all duration-500 ${index === 2 && !reconnecting ? "translate-y-12 rotate-6 border-coral" : "border-foreground"} ${reconnecting && index === 3 ? "system-pulse bg-jade" : ""}`}>
                    <span className="font-mono text-[clamp(7px,1vw,10px)] font-semibold">0{index + 1}</span>
                  </div>
                  <span className="font-mono text-[clamp(6px,1vw,9px)] font-semibold">{node}</span>
                </div>
              ))}
            </div>
            <div className="mt-20 grid grid-cols-2 border border-foreground/30 font-mono text-[8px] sm:text-[9px]">
              <span className="border-r border-foreground/30 p-3">SIGNAL / {reconnecting ? "RESTORED" : "NULL"}</span>
              <span className="p-3 text-right">DESTINATION / {reconnecting ? "AOKI LABS" : "UNKNOWN"}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}