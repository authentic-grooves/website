// Builds the site from the sample fixtures into dist-sample/, never into dist/, which is what Cloudflare uploads.
// Run directly with `node tests/build-sample.js`, or import buildSample() from a test.
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const siteRoot = fileURLToPath(new URL('..', import.meta.url));
export const sampleOutDir = join(siteRoot, 'dist-sample');

export function buildSample() {
  const astro = join(siteRoot, 'node_modules', 'astro', 'bin', 'astro.mjs');
  const result = spawnSync(process.execPath, [astro, 'build'], {
    cwd: siteRoot,
    env: { ...process.env, AG_CONTENT_SOURCE: 'sample-fixtures' },
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    throw new Error(`The sample build failed.\n${result.stdout}\n${result.stderr}`);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  buildSample();
}
