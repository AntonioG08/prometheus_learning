// ESLint (linter): catches likely bugs and bad patterns. Formatting is Prettier's job.
import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import prettier from "eslint-config-prettier";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  // Never lint generated or installed code.
  { ignores: ["dist", "node_modules"] },

  // App code: runs in the browser.
  {
    files: ["src/**/*.{ts,tsx}"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: { globals: globals.browser },
    plugins: { "react-hooks": reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
    },
  },

  // Config files (webpack, eslint, postcss): run in Node.
  {
    files: ["*.{js,mjs}"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["webpack.config.js"],
    languageOptions: { sourceType: "commonjs" },
  },

  // Must be last: turns off rules that would fight with Prettier's formatting.
  prettier,
);
