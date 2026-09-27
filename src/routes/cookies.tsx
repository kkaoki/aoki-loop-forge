import { createFileRoute } from "@tanstack/react-router";
import { OPEN_COOKIE_PREFERENCES } from "../components/cookie-consent";
import { LegalDocument, type LegalSection } from "../components/legal-document";
import { PageShell } from "../components/page-shell";
import { Button } from "../components/ui/button";

const sections: LegalSection[] = [
  { id: "necessary", number: "01", title: "Necessary storage", content: <p>A small number of essential entries keep this site reliable: your cookie preferences themselves, and technical state required for security and load balancing. These cannot be switched off because the site cannot function without them.</p> },
  { id: "analytics", number: "02", title: "Analytics", content: <p>Audience measurement helps us understand which pages are useful. Analytics storage is off by default and activates only if you choose it in the consent banner. No analytics tools are currently active on this site.</p> },
  { id: "marketing", number: "03", title: "Marketing", content: <p>Marketing storage would support campaign relevance and remarketing. It is off by default, optional, and no marketing tools are currently active on this site.</p> },
  { id: "manage", number: "04", title: "Managing your choice", content: <p>Your preferences are stored locally on your device and can be changed at any time. Use the control below to reopen the preference panel, or clear your browser storage to reset the choice entirely.</p> },
];

export const Route = createFileRoute("/cookies")({
  head: () => ({ meta: [
    { title: "Cookies — Aoki Labs" },
    { name: "description", content: "We use essential cookies to keep this website reliable. Any optional measurement tools will be disclosed and offered with a clear choice." },
    { property: "og:title", content: "Cookies — Aoki Labs" },
    { property: "og:description", content: "We use essential cookies to keep this website reliable. Any optional measurement tools will be disclosed and offered with a clear choice." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Cookies,
});

function Cookies() {
  return <PageShell index="07" eyebrow="Policy / Cookies" title="Small files. Clear purpose." intro="We use essential cookies to keep this website reliable. Any optional measurement tools will be disclosed and offered with a clear choice." accent="apricot">
    <LegalDocument documentId="AOKI-POL-COOKIES" sections={sections}>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-apricot/40 p-5 md:p-6">
        <p className="font-mono text-[9px] font-semibold">CONTROL / YOUR CURRENT CHOICE IS STORED ON THIS DEVICE</p>
        <Button type="button" variant="outline" className="rounded-none border-foreground font-mono text-[9px]" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_PREFERENCES))}>OPEN COOKIE PREFERENCES</Button>
      </div>
    </LegalDocument>
  </PageShell>;
}
