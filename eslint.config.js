import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import pluginVue from "eslint-plugin-vue";
import globals from "globals";

export default [
  {
    name: "mixora/ignores",
    ignores: ["dist/**", "node_modules/**"],
  },
  js.configs.recommended,
  ...pluginVue.configs["flat/recommended"],
  {
    name: "mixora/language-options",
    files: ["**/*.{js,vue}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
  },
  {
    name: "mixora/browser",
    files: ["src/**/*.{js,vue}"],
    ignores: ["src/**/*.test.js"],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    name: "mixora/node",
    files: ["**/*.test.js", "*.config.js"],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    name: "mixora/rules",
    files: ["**/*.{js,vue}"],
    rules: {
      "vue/multi-word-component-names": ["error", { ignores: ["App"] }],
    },
  },
  eslintConfigPrettier,
];
