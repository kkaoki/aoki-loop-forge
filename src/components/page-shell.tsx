import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Kinetic, Reveal } from "./motion";

export function PageShell({
  index,
  eyebrow,
  title,
  intro,
  accent = "jade",
  children,
}: {
  index: string;
  eyebrow: string;
  title: string;
  intro: string;
  accent?: "jade" | "cobalt" | "coral" | "apricot";
  children?: ReactNode;
}) {
  const accentClass = {
    jade: "bg-jade",
    cobalt: "bg-cobalt",
    coral: "bg-coral",
    apricot: "bg-apricot",
  }[accent];

  return (
    <main className="min-h-[calc(100vh-5rem)]">
      <section className="mx-auto grid max-w-[1600px] border-x border-border lg:grid-cols-[minmax(180px,0.28fr)_1fr]">
        <aside className="border-b border-border p-5 lg:border-b-0 lg:border-r lg:p-8">
          <p className="font-mono text-xs font-semibold text-muted-foreground">{index} / AOKI LABS</p>
          <div className={`mt-5 h-2 w-2 ${accentClass}`} />
        </aside>
        <div className="min-h-[65vh] min-w-0 px-5 py-12 md:px-10 md:py-20 lg:px-16">
          <p className="font-mono text-xs font-semibold uppercase text-muted-foreground">{eyebrow}</p>
          <Kinetic as="h1" immediate delay={0.1} className="mt-7 max-w-5xl break-words font-display text-5xl font-semibold uppercase leading-[0.82] text-foreground md:text-7xl xl:text-9xl">
            {title}
          </Kinetic>
          <Reveal as="p" delay={0.35} y={18} className="mt-10 max-w-2xl text-lg leading-relaxed text-foreground md:text-xl">{intro}</Reveal>
          {children}
        </div>
      </section>
      <footer className="mx-auto flex max-w-[1600px] flex-col justify-between gap-4 border-x border-t border-border px-5 py-6 font-mono text-xs text-muted-foreground md:flex-row md:px-8">
        <span>CREATIVE TECHNOLOGY / PRIVATE ECOSYSTEM ENGINEERING / 2026</span>
        <div className="flex flex-wrap gap-4">
          <Link to="/privacy">PRIVACY</Link>
          <Link to="/terms">TERMS</Link>
          <Link to="/cookies">COOKIES</Link>
          <Link to="/complaints">COMPLAINTS</Link>
        </div>
      </footer>
    </main>
  );
}

export function MetaGrid({ items }: { items: Array<{ label: string; value: string }> }) {
  return (
    <div className="mt-16 grid border-l border-t border-border sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <Reveal key={item.label} className="min-h-32 border-b border-r border-border p-5">
          <p className="font-mono text-xs font-semibold text-muted-foreground">{item.label}</p>
          <p className="mt-8 font-display text-xl font-semibold uppercase text-foreground">{item.value}</p>
        </Reveal>
      ))}
    </div>
  );
}
