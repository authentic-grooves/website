// @ts-check
import { defineConfig } from 'astro/config';
import { chooseContentSource } from './src/events/source.js';

// Static output, no adapter: Cloudflare serves the built files as Workers static assets.
// A build from the sample fixtures goes to dist-sample/, so it can never be the dist/ that Wrangler uploads.
export default defineConfig({
  outDir: chooseContentSource(process.env) === 'sample-fixtures' ? './dist-sample' : './dist',
  trailingSlash: 'always',
});
