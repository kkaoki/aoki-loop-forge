import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "../components/page-shell";

export const Route = createFileRoute("/404")({
  head: () => ({ meta: [
    { title: "404 — Signal Lost — Aoki Labs" },
    { name: "description", content: "This Aoki Labs page could not be found." },
    { property: "og:title", content: "404 — Signal Lost — Aoki Labs" },
    { property: "og:description", content: "This Aoki Labs page could not be found." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex" },
  ] }),
  component: Missing,
});

function Missing() {
  return <PageShell index="00" eyebrow="Error / No signal" title="Wrong loop." intro="That address leads nowhere. The system is intact; this page simply is not part of it." accent="coral"><Link to="/" className="mt-14 inline-flex border-b-2 border-coral pb-2 font-display text-2xl font-semibold uppercase">Return to system ↗</Link></PageShell>;
}
