import globals from "globals"
import { defineConfig } from "eslint/config"
import js from 'eslint/js'

// with pnpm pnpm dlx @eslint/create-config@latest instead of npx eslint --init
export default defineConfig([
  js.configs.recommended,
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
  { files: ["**/*.{js,mjs,cjs}"], languageOptions: { globals: globals.node } },
]);
