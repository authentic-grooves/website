// ESLint's recommended JavaScript rules, and eslint-plugin-astro's recommended rules for .astro files
// (https://ota-meshi.github.io/eslint-plugin-astro/user-guide/). The site's code runs in Node at build time; only the
// accessibility scan also runs code in the browser, inside page.evaluate.
import js from '@eslint/js';
import eslintPluginAstro from 'eslint-plugin-astro';
import globals from 'globals';

export default [
  { ignores: ['dist/', 'dist-sample/', '.astro/', '.wrangler/', 'playwright-report/', 'test-results/'] },
  js.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
  { languageOptions: { globals: globals.node } },
  { files: ['tests/accessibility/**'], languageOptions: { globals: globals.browser } },
];
