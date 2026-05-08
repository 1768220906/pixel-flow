import { defineConfig } from "eslint/config";
import baseConfig from "@pixel-flow/config/eslint/base";
import reactConfig from "@pixel-flow/config/eslint/react";
import nodeConfig from "@pixel-flow/config/eslint/node";

const ignores = [
  "**/node_modules/**",
  "**/dist/**",
  "**/.turbo/**",
  ".*",
  "scripts/**",
  "**/.d.ts",
];

export default defineConfig([
  {
    ignores,
    extends: baseConfig,
  },
  {
    ignores,
    files: [
      "apps/web/**/*.{js,ts,jsx,tsx}",
      "apps/admin/**/*.{js,ts,jsx,tsx}",
      "packages/components/**/*.{js,ts,jsx,tsx}",
    ],
    extends: reactConfig,
  },
  {
    ignores,
    files: ["apps/server/**/*.{js,ts}"],
    extends: nodeConfig,
  },
]);
