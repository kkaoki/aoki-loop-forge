import { createFileRoute } from "@tanstack/react-router";
import { OPEN_COOKIE_PREFERENCES } from "../components/cookie-consent";
import { LegalDocument, type LegalSection } from "../components/legal-document";
import { PageShell } from "../components/page-shell";
import { Button } from "../components/ui/button";

const sections: LegalSection[] = [
  { id: "what", number: "01", title: "What cookies are", content: <p>Small files or local storage entries that help a website remember choices and work reliably.</p> },
  { id: "necessary", number: "02", title: "Necessary", content: <p>Always on. Used for core site behaviour, including remembering your cookie choice.</p> },
  { id: "analytics", number: "03", title: "Analytics", content: <p>Off by default. If enabled, used to understand how the site is used in aggregate. No analytics tools are currently active.</p> },
  { id: "marketing", number: "04", title: "Marketing", content: <p>Off by default. If enabled, used to measure campaign relevance. No marketing tools are currently active.</p> },
  { id: "control", number: "05", title: "Your control", content: <p>You can change your choice at any time using the preferences control above, or by clearing site data in your browser.</p> },
];

export const Route = createFileRoute("/cookies")({
  head: () => ({ meta: [
    { title: "Cookies — Aoki Labs" },
    { name: "description", content: "How Aoki Labs uses necessary, analytics, and marketing cookies, and how to change your preferences." },
    { property: "og:title", content: "Cookies — Aoki Labs" },
    { property: "og:description", content: "Necessary, analytics, and marketing cookies explained, with clear controls." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Cookies,
});

function Cookies() {
  return <PageShell index="07" eyebrow="Policy / Cookies" title="Small files. Clear purpose." intro="We use essential cookies to keep this website reliable. Optional categories stay off unless you choose them." accent="apricot">
    <LegalDocument documentId="AOKI-CKE-001" sections={sections}>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-apricot/40 p-5 md:p-8">
        <p className="font-mono text-[9px] font-semibold">PREFERENCES / STORED ON THIS DEVICE</p>
        <Button type="button" className="rounded-none bg-coral font-mono text-[9px] text-primary-foreground hover:bg-coral/90" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_PREFERENCES))}>MANAGE PREFERENCES ↗</Button>
      </div>
    </LegalDocument>
  </PageShell>;
}
