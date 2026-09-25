import { createFileRoute } from "@tanstack/react-router";
import { SystemNotFound } from "../components/system-not-found";

export const Route = createFileRoute("/404")({
  head: () => ({ meta: [
    { title: "System Not Found — Aoki Labs" },
    { name: "description", content: "This Aoki Labs page could not be found." },
    { property: "og:title", content: "System Not Found — Aoki Labs" },
    { property: "og:description", content: "This Aoki Labs page could not be found." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex" },
  ] }),
  component: Missing,
});

function Missing() {
  return <SystemNotFound />;
}
