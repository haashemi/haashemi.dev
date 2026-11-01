import { createFileRoute } from "@tanstack/react-router";

import { NotFound } from "@/components/not-found";
import { site } from "@/config/site";
import { seo } from "@/lib/seo";

// Prerendered to /404.html so static hosts can serve it as the error page.
export const Route = createFileRoute("/404")({
  head: () => ({ meta: seo({ title: `404 | ${site.title}`, description: "Page not found." }) }),
  component: NotFound,
});
