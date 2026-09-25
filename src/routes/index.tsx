import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Aoki Labs — Creative Technology & Automation" },
    { name: "description", content: "Aoki Labs designs automation systems and creative technology for ambitious teams." },
    { property: "og:title", content: "Aoki Labs — Creative Technology & Automation" },
    { property: "og:description", content: "Systems that remove loops, sharpen operations, and make room for better work." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  return (
    <main className="mx-auto max-w-[1600px] border-x border-border">
      <section className="relative min-h-[calc(100vh-8rem)] overflow-hidden">
        <div className="grid min-h-[calc(100vh-8rem)] grid-rows-[auto_1fr_auto]">
          <div className="flex justify-between border-b border-border px-5 py-4 font-mono text-[9px] font-semibold text-muted-foreground md:px-8">
            <span>INPUT / 08 LOOPS</span><span className="hidden sm:block">STATUS / SYSTEMS ONLINE</span><span>LDN—WORLDWIDE</span>
          </div>

          <div className="relative flex flex-col justify-center px-5 py-12 md:px-8 md:py-16">
            <div className="absolute right-[8%] top-[10%] size-24 border border-jade md:size-40">
              <div className="absolute left-1/2 top-0 h-full w-px bg-jade" />
              <div className="absolute left-0 top-1/2 h-px w-full bg-jade" />
            </div>
            <p className="signal-in relative z-10 max-w-sm font-mono text-[10px] font-semibold uppercase leading-relaxed text-cobalt">
              Creative technology and automation<br />for teams allergic to wasted motion.
            </p>
            <h1 className="signal-in relative z-10 mt-8 font-display text-[clamp(4.3rem,15vw,14rem)] font-semibold uppercase leading-[0.76] text-foreground [animation-delay:100ms]">
              Kill<br /><span className="text-coral">The</span> Loop.
            </h1>
            <div className="mt-10 flex flex-col items-start gap-7 md:flex-row md:items-end md:justify-between">
              <p className="max-w-md text-base leading-relaxed md:text-lg">We find the repetitive work hiding in your business, then design systems to make it disappear.</p>
              <Link to="/contact" className="group flex items-center gap-5 font-mono text-[11px] font-bold">
                <span className="flex size-12 items-center justify-center bg-coral text-primary-foreground transition-transform group-hover:rotate-45">↗</span>
                SHOW US THE LOOP
              </Link>
            </div>
          </div>

          <div className="grid border-t border-border sm:grid-cols-3">
            {[['01 / OBSERVE','Map the friction.'],['02 / REWIRE','Build the system.'],['03 / RELEASE','Hand back control.']].map(([label,value], index) => (
              <Link key={label} to={index === 0 ? "/how-it-works" : "/services"} className="border-b border-border p-5 transition-colors hover:bg-apricot sm:border-b-0 sm:border-r md:p-7">
                <span className="font-mono text-[9px] font-semibold text-muted-foreground">{label}</span>
                <span className="mt-4 block font-display text-xl font-semibold uppercase">{value}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}