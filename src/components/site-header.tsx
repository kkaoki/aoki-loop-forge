import { Link } from "@tanstack/react-router";
import logoAsset from "../assets/aoki-labs-logo.svg.asset.json";
import { MagneticCta } from "./motion/magnetic-cta";

const links = [
  { label: "METHOD", to: "/how-it-works" as const },
  { label: "SYSTEMS", to: "/services" as const },
  { label: "CONTROL", to: "/security" as const },
  { label: "ABOUT", to: "/" as const },
];

export function SiteHeader() {
  return (
    <header className="relative z-20 border-b border-border bg-background">
      <div className="mx-auto grid min-h-20 max-w-[1600px] grid-cols-[1fr_auto] items-center px-5 md:grid-cols-[minmax(190px,1fr)_auto_minmax(190px,1fr)] md:px-8">
        <Link to="/" aria-label="Aoki Labs home" className="flex w-fit items-center gap-3 text-foreground">
          <img src={logoAsset.url} alt="" className="size-9 mix-blend-multiply" />
          <span className="font-display text-lg font-semibold uppercase tracking-normal">Aoki Labs</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              activeProps={{ className: "text-coral" }}
              className="font-mono text-[11px] font-semibold text-foreground transition-colors hover:text-coral"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="justify-self-end">
          <MagneticCta className="border-b border-coral pb-1 font-mono text-[10px] font-bold text-foreground transition-colors hover:text-coral md:text-[11px]">
            SHOW US THE LOOP ↗
          </MagneticCta>
        </div>

        <nav aria-label="Mobile navigation" className="col-span-2 flex gap-5 overflow-x-auto border-t border-border py-3 md:hidden">
          {links.map((link) => (
            <Link key={link.label} to={link.to} className="shrink-0 font-mono text-[10px] font-semibold text-muted-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
