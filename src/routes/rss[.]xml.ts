import { createFileRoute } from "@tanstack/react-router";

import { site } from "@/config/site";
import { blogPosts } from "@/content/collections";

const escapeXml = (value: string) =>
  value.replace(
    /["&'<>]/g,
    (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[char] ?? char,
  );

export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: () => {
        const items = blogPosts.map((post) => {
          const link = new URL(`/post/${post.id}/`, site.url).href;
          return `<item><title>${escapeXml(post.data.title)}</title><link>${link}</link><guid isPermaLink="true">${link}</guid><description>${escapeXml(post.data.description)}</description><pubDate>${post.data.pubDate.toUTCString()}</pubDate></item>`;
        });

        const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(site.title)}</title><description>${escapeXml(site.description)}</description><link>${site.url}/</link>${items.join("")}</channel></rss>`;

        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
