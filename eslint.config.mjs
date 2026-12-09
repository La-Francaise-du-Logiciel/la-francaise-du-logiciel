import eslintPluginAstro from 'eslint-plugin-astro'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist/**', '.vercel/**', '.astro/**', 'node_modules/**', 'design/**', '.council/**']),
  ...tseslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
])
