import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { site } from "./src/config/site.ts";

const excludeFromSitemap = { sitemap: { exclude: true } };

export default defineConfig({
  resolve: { tsconfigPaths: true },
  server: { port: 4321 },
  // The prerenderer crawls through the preview server; pin it to IPv4 so `localhost` can't resolve to an unreachable ::1.
  preview: { host: "127.0.0.1" },

  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        // Crawled short links (e.g. `/urls/telegram` from post bodies) are redirects, not pages.
        onSuccess: ({ page }) => (page.path.startsWith("/urls/") ? { sitemap: { exclude: true } } : undefined),
      },
      sitemap: { host: site.url },
      pages: [
        { path: "/" },
        { path: "/404", prerender: { outputPath: "/404.html" }, ...excludeFromSitemap },
        { path: "/rss.xml", prerender: { outputPath: "/rss.xml" }, ...excludeFromSitemap },
        ...Object.keys(site.urls).map((key) => ({ path: `/urls/${key}/` })),
      ],
    }),
    viteReact(),
  ],
});
