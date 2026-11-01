//@ts-ignore The package should release an update regarding the issue
import { defineConfig } from "@fullstacksjs/eslint-config";

// eslint-disable-next-line @typescript-eslint/no-unsafe-call
export default defineConfig(
  {
    esm: true,
    strict: true,
    react: true,
    typescript: { tsconfigRootDir: import.meta.dirname },
    tailwind: { entryPoint: "./src/styles/globals.css" },
    ignores: ["src/routeTree.gen.ts", ".output", ".tanstack"],
  },
  {
    rules: {
      // TanStack Router's `throw notFound()` / `throw redirect()` idiom.
      "@typescript-eslint/only-throw-error": "off",
    },
  },
  {
    // Route files export a `Route` object; the router plugin handles their HMR.
    files: ["src/routes/**"],
    rules: { "react-refresh/only-export-components": "off" },
  },
);
