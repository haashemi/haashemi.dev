//@ts-ignore The package should release an update regarding the issue
import { defineConfig } from "@fullstacksjs/eslint-config";
import astro from "eslint-plugin-astro";

// eslint-disable-next-line @typescript-eslint/no-unsafe-call
export default defineConfig(
  {
    esm: true,
    strict: true,
    typescript: { tsconfigRootDir: import.meta.dirname },
    tailwind: { entryPoint: "./src/styles/globals.css" },
  },
  ...astro.configs["flat/recommended"],
  {
    files: ["**/*.astro"],
    rules: {
      "astro/no-set-html-directive": "off",
      "@stylistic/jsx-self-closing-comp": "off",
    },
  },
);
