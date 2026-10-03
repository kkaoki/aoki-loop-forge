import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/page-shell";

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
  return <PageShell index="07" eyebrow="Policy / Cookies" title="Small files. Clear purpose." intro="We use essential cookies to keep this website reliable. Any optional measurement tools will be disclosed and offered with a clear choice." accent="apricot"></PageShell>;
}
