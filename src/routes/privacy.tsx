import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/page-shell";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy — Aoki Labs" },
    { name: "description", content: "We collect only what is needed to communicate, deliver our work, and maintain secure systems. We do not sell personal information." },
    { property: "og:title", content: "Privacy — Aoki Labs" },
    { property: "og:description", content: "We collect only what is needed to communicate, deliver our work, and maintain secure systems. We do not sell personal information." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Privacy,
});

function Privacy() {
  return <PageShell index="06" eyebrow="Policy / Privacy" title="Your data stays yours." intro="We collect only what is needed to communicate, deliver our work, and maintain secure systems. We do not sell personal information." accent="jade"></PageShell>;
}
