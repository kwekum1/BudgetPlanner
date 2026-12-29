import pluginVue from "eslint-plugin-vue";
import vueParser from "vue-eslint-parser";
import tsParser from "@typescript-eslint/parser";

export default [
  {
    ignores: ["dist/**", "node_modules/**", "public/**"]
  },
  ...pluginVue.configs["flat/essential"],
  {
    files: ["**/*.{js,mjs,cjs,ts,vue}"],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tsParser,
        ecmaVersion: "latest",
        sourceType: "module"
      }
    },
    rules: {
      "no-var": "off",
      "prefer-const": "off",
      "prefer-spread": "off",
      "no-unused-vars": "off",
      "vue/multi-word-component-names": "off",
      "vue/no-unused-components": "warn",
      "vue/no-mutating-props": "off"
    }
  }
];
