import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { site } from "./src/config/site.ts";

const excludeFromSitemap = { sitemap: { exclude: true } };

export default defineConfig({
  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        onSuccess: ({ page }) => (page.path.startsWith("/urls/") ? excludeFromSitemap : undefined),
      },
      sitemap: { host: site.url },
      pages: [
        { path: "/" },
        { path: "/404", prerender: { outputPath: "/404.html" }, ...excludeFromSitemap },
        { path: "/rss.xml", prerender: { outputPath: "/rss.xml" }, ...excludeFromSitemap },
        ...Object.keys(site.urls).map((key) => ({ path: `/urls/${key}/` })),
      ],
    }),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  css: { transformer: "lightningcss" },
  resolve: { tsconfigPaths: true },

  server: { host: true, port: 3000, strictPort: true },
  build: { cssMinify: "lightningcss", emptyOutDir: true },
  preview: { host: true, port: 3000, strictPort: true },
});
