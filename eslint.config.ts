//@ts-ignore The package should release an update regarding the issue
import { defineConfig } from "@fullstacksjs/eslint-config";

// eslint-disable-next-line @typescript-eslint/no-unsafe-call
export default defineConfig(
  {
    esm: true,
    strict: true,
    react: true,
    ignores: ["src/routeTree.gen.ts", ".output/**", ".tanstack/**", "dist/**"],
    tailwind: { entryPoint: "./src/styles/globals.css" },
  },
  { rules: { "@typescript-eslint/only-throw-error": "off" } },
  { files: ["src/routes/**"], rules: { "react-refresh/only-export-components": "off" } },
  { ignores: [".agents/**"] },
);
