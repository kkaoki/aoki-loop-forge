import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/page-shell";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "Terms — Aoki Labs" },
    { name: "description", content: "Our engagements are governed by the scope, responsibilities, timelines, and commercial terms agreed in writing for each project." },
    { property: "og:title", content: "Terms — Aoki Labs" },
    { property: "og:description", content: "Our engagements are governed by the scope, responsibilities, timelines, and commercial terms agreed in writing for each project." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Terms,
});

function Terms() {
  return <PageShell index="08" eyebrow="Policy / Terms" title="Clear terms. No fog." intro="Our engagements are governed by the scope, responsibilities, timelines, and commercial terms agreed in writing for each project." accent="cobalt"></PageShell>;
}
