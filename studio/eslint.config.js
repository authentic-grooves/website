// ESLint's recommended JavaScript rules. The Studio's configuration and schema run in the editor's browser, and the
// command line settings, this file and the tests run in Node. Each group gets only its own globals, so a browser name
// in a Node file, or the reverse, is reported.
import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist/', '.sanity/'] },
  js.configs.recommended,
  { files: ['sanity.config.js', 'schemaTypes/**'], languageOptions: { globals: globals.browser } },
  { files: ['sanity.cli.js', 'eslint.config.js', 'tests/**'], languageOptions: { globals: globals.node } },
];
