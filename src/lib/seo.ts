import { site } from "@/config/site";

interface SeoOptions {
  title?: string;
  description?: string;
}

const ogImage = `${site.url}/open-graph.jpg`;

export function seo({ title = site.title, description = site.description }: SeoOptions = {}) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: site.url },
    { property: "og:title", content: title },
    { property: "og:image", content: ogImage },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:image", content: ogImage },
  ];
}
