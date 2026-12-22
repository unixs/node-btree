import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import globals from "globals";

export default defineConfig(
  {
    name: "node-btree/ignores",
    ignores: ["build/**", "coverage/**", "lib/**", "types/**"],
  },
  {
    name: "node-btree/config",
    files: ["vitest.config.mts"],
    extends: [js.configs.recommended, tseslint.configs.recommended, eslintPluginPrettierRecommended],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
  {
    name: "node-btree/tests",
    files: ["test/**/*.{js,ts,mts}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      eslintPluginPrettierRecommended,
    ],
    languageOptions: {
      ecmaVersion: 2022,
      globals: {
        ...globals.node,
      },
    },
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "all",
          argsIgnorePattern: "^_",
          caughtErrors: "all",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
      "no-extra-boolean-cast": "error",
      "no-case-declarations": "off",
      "no-return-assign": "off",
      "no-console": "off",
      "no-empty": ["error", { allowEmptyCatch: true }],
      "one-var": ["error", { const: "never", var: "always", let: "always" }],
      "no-fallthrough": ["error", { commentPattern: "break[\\s\\w]*omitted" }],
      curly: "error",
      "vars-on-top": "error",
      "prefer-arrow-callback": ["warn", { allowNamedFunctions: true }],
    },
  },
  {
    name: "node-btree/tests-js",
    files: ["test/**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
    },
  },
  {
    name: "node-btree/tests-ts",
    files: ["test/**/*.ts"],
    languageOptions: {
      sourceType: "module",
    },
  },
);
