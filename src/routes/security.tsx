import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/page-shell";

export const Route = createFileRoute("/security")({
  head: () => ({ meta: [
    { title: "Security — Aoki Labs" },
    { name: "description", content: "Systems are designed around least privilege, traceable actions, deliberate access, and practical handover—not hidden dependencies." },
    { property: "og:title", content: "Security — Aoki Labs" },
    { property: "og:description", content: "Systems are designed around least privilege, traceable actions, deliberate access, and practical handover—not hidden dependencies." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Security,
});

function Security() {
  return <PageShell index="09" eyebrow="Control / Security" title="Control is the feature." intro="Systems are designed around least privilege, traceable actions, deliberate access, and practical handover—not hidden dependencies." accent="jade"></PageShell>;
}
