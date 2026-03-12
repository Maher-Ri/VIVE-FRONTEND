import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // Vendor CSS files live in /public/css/ and reference fonts/images via relative
      // paths. Bundling them would break those paths, so they must stay as <link> tags.
      "@next/next/no-css-tags": "off",
    },
  },
]);

export default eslintConfig;
