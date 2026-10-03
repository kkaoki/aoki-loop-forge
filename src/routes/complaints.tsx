import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/page-shell";

export const Route = createFileRoute("/complaints")({
  head: () => ({ meta: [
    { title: "Complaints — Aoki Labs" },
    { name: "description", content: "We take concerns seriously. Tell us what happened, what you expected, and how we can put it right." },
    { property: "og:title", content: "Complaints — Aoki Labs" },
    { property: "og:description", content: "We take concerns seriously. Tell us what happened, what you expected, and how we can put it right." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Complaints,
});

function Complaints() {
  return <PageShell index="05" eyebrow="Complaints / Resolution" title="Something off? Say it plainly." intro="We take concerns seriously. Tell us what happened, what you expected, and how we can put it right." accent="coral"><a href="mailto:complaints@aoki-labs.com" className="mt-14 inline-flex border-b-2 border-coral pb-2 font-display text-2xl font-semibold uppercase">complaints@aoki-labs.com ↗</a></PageShell>;
}
