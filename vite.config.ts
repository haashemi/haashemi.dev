import { defineOxlintConfig } from "@fullstacksjs/oxlint-config";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

import { site } from "./src/config/site.ts";

type OxlintConfig = ReturnType<typeof defineOxlintConfig>;

// Oxlint drops `settings` declared inside `extends`, which hides the preset's Tailwind entry point from its plugin.
function hoistExtendedSettings(config: OxlintConfig): OxlintConfig {
  const settings: NonNullable<OxlintConfig["settings"]> = {};
  for (const entry of [...(config.extends ?? []), config]) Object.assign(settings, entry.settings);
  return { ...config, settings };
}

const ignorePatterns = [
  ".agents/**",
  ".claude/**",
  ".output/**",
  ".tanstack/**",
  "dist/**",
  "public/**",
  "src/routeTree.gen.ts",
];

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

  fmt: {
    printWidth: 120,
    sortTailwindcss: { stylesheet: "./src/styles/globals.css", functions: ["cn"] },
    ignorePatterns,
  },
  lint: hoistExtendedSettings(
    defineOxlintConfig({
      modules: {
        react: true,
        tailwind: { entryPoint: "./src/styles/globals.css" },
      },
      options: { esm: true, strict: true, typeAware: true, typeCheck: true },
      rules: {
        "better-tailwindcss/enforce-logical-properties": "off",
        "better-tailwindcss/no-unknown-classes": ["warn", { ignore: ["cursor-on", "markdown-renderer"] }],
        "import/extensions": "off",
        "init-declarations": "off",
        "max-lines-per-function": ["warn", 150],
        "oxc/no-map-spread": "off",
        "prefer-named-capture-group": "off",
        "react/no-danger": "off",
        "react/only-export-components": "off",
        "require-unicode-regexp": "off",
        "typescript/explicit-module-boundary-types": "off",
        "typescript/no-unsafe-type-assertion": "off",
        // TanStack Router's `notFound()` and `redirect()` are thrown but aren't errors.
        "typescript/only-throw-error": "off",
      },
      ignorePatterns,
    }),
  ),
});
