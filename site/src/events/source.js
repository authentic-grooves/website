// Where the build gets its events. Sanity, unless the checks ask for the sample fixtures by name.
// Sample content must never reach the public preview site (docs/design.md, "What has to be true"), so anything other
// than an empty value or the exact name "sample-fixtures" stops the build, and a Cloudflare build refuses the
// fixtures outright. Workers Builds injects WORKERS_CI=1 by default, and a build variable can override it
// (https://developers.cloudflare.com/workers/ci-cd/builds/configuration/, "Default variables"). The second guard is
// that a sample build goes to its own folder, dist-sample/, which Wrangler never uploads (astro.config.mjs).
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fetchPublishedEvents } from './sanity.js';

const SAMPLE_FIXTURES = 'sample-fixtures';

export function chooseContentSource(env) {
  const asked = env.AG_CONTENT_SOURCE ?? '';
  if (asked === '') return 'sanity';
  if (asked !== SAMPLE_FIXTURES) {
    throw new Error(`AG_CONTENT_SOURCE is "${asked}". Leave it unset for Sanity, or set "${SAMPLE_FIXTURES}".`);
  }
  if (env.WORKERS_CI) {
    throw new Error('Sample fixtures were asked for on a Cloudflare build. The preview site only shows Sanity content.');
  }
  return SAMPLE_FIXTURES;
}

// Read from disk at build time, from the site folder the build runs in, so the fixtures are never bundled into the
// site's own code.
async function readSampleEvents() {
  const file = join(process.cwd(), 'tests', 'fixtures', 'events.json');
  return JSON.parse(await readFile(file, 'utf8')).events;
}

let loading;

// Every event, past and upcoming. Pages pick the upcoming ones.
export function loadEvents() {
  loading ??= chooseContentSource(process.env) === SAMPLE_FIXTURES ? readSampleEvents() : fetchPublishedEvents();
  return loading;
}
