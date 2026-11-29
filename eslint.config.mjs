import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".claude/**",
    // Generated output.
    "storybook-static/**",
    "test-results/**",
    "playwright-report/**",
    ".agents/**",
    ".impeccable/**",
    ".open-next/**",
    ".wrangler/**",
    // Separate packages with their own tooling (v3 session B).
    "studio/**",
    "api/**",
    "supabase/**",
  ]),
]);

export default eslintConfig;
