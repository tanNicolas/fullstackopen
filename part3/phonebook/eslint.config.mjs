import globals from "globals"
import { defineConfig } from "eslint/config"
import js from "@eslint/js"
import stylisticJs from '@stylistic/eslint-plugin'

// with pnpm pnpm dlx @eslint/create-config@latest instead of npx eslint --init
export default defineConfig([
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      ecmaVersion: 'latest',
      globals: { ...globals.node }
    },
    plugins: {
      '@stylistic/js': stylisticJs,
    },
    rules: {
      '@stylistic/js/indent': ['error', 2],
      '@stylistic/js/linebreak-style': ['error', 'unix'],
      '@stylistic/js/quotes': ['error', 'single'],
      '@stylistic/js/semi': ['error', 'never'],
    },
  },
])
