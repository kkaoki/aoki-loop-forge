import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";

const STORAGE_KEY = "aoki-cookie-preferences";
export const OPEN_COOKIE_PREFERENCES = "aoki:open-cookie-preferences";

type Preferences = { necessary: true; analytics: boolean; marketing: boolean };
const defaults: Preferences = { necessary: true, analytics: false, marketing: false };

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [preferences, setPreferences] = useState<Preferences>(defaults);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<Preferences>;
        setPreferences({ necessary: true, analytics: parsed.analytics === true, marketing: parsed.marketing === true });
      } else {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }

    const reopen = () => {
      setExpanded(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_PREFERENCES, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_PREFERENCES, reopen);
  }, []);

  const save = (next: Preferences) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setPreferences(next);
    setOpen(false);
    setExpanded(false);
  };

  if (!open) return null;

  return (
    <aside aria-label="Cookie consent" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-4xl border border-foreground bg-background shadow-lg md:inset-x-6 md:bottom-6">
      <div className="flex items-center justify-between border-b border-border px-4 py-3 font-mono text-[9px] font-semibold">
        <span>COOKIE CONTROL / CONSENT REQUIRED</span><span>LOCAL / DEVICE</span>
      </div>
      <div className="p-4 md:p-5">
        <p className="max-w-2xl text-sm leading-6">Necessary storage keeps this site reliable. Analytics and marketing remain off unless you choose them.</p>
        {expanded && (
          <div className="mt-4 grid border-l border-t border-border sm:grid-cols-3">
            <Preference label="Necessary" detail="Core site choices" checked disabled onChange={() => undefined} />
            <Preference label="Analytics" detail="Audience measurement" checked={preferences.analytics} onChange={(checked) => setPreferences((current) => ({ ...current, analytics: checked }))} />
            <Preference label="Marketing" detail="Campaign relevance" checked={preferences.marketing} onChange={(checked) => setPreferences((current) => ({ ...current, marketing: checked }))} />
          </div>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" className="rounded-none border-foreground font-mono text-[9px]" onClick={() => save(defaults)}>REJECT OPTIONAL</Button>
          <Button type="button" variant="outline" className="rounded-none border-foreground font-mono text-[9px]" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>{expanded ? "HIDE OPTIONS" : "PREFERENCES"}</Button>
          {expanded && <Button type="button" className="rounded-none bg-jade font-mono text-[9px] text-foreground hover:bg-jade/80" onClick={() => save(preferences)}>SAVE PREFERENCES</Button>}
          <Button type="button" className="rounded-none bg-coral font-mono text-[9px] text-primary-foreground hover:bg-coral/90" onClick={() => save({ necessary: true, analytics: true, marketing: true })}>ACCEPT ALL</Button>
          <Link to="/cookies" className="ml-auto font-mono text-[9px] underline underline-offset-4">COOKIE POLICY ↗</Link>
        </div>
      </div>
    </aside>
  );
}

function Preference({ label, detail, checked, disabled = false, onChange }: { label: string; detail: string; checked: boolean; disabled?: boolean; onChange: (checked: boolean) => void }) {
  const id = `cookie-${label.toLowerCase()}`;
  return <div className="flex min-h-24 items-start justify-between gap-4 border-b border-r border-border p-4"><label htmlFor={id}><span className="block font-display text-base font-semibold uppercase">{label}</span><span className="mt-2 block font-mono text-[8px] text-muted-foreground">{detail}</span></label><Switch id={id} checked={checked} disabled={disabled} onCheckedChange={onChange} aria-label={`${label} cookies`} /></div>;
}