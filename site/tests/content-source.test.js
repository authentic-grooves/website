// Sample content must never reach the public preview site (docs/design.md, "What has to be true"), and the build
// reads published content only (delivery plan, standing constraints).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chooseContentSource } from '../src/events/source.js';
import { sanityClient } from '../src/events/sanity.js';

test('the content source is Sanity unless something says otherwise', () => {
  assert.equal(chooseContentSource({}), 'sanity');
  assert.equal(chooseContentSource({ AG_CONTENT_SOURCE: '' }), 'sanity');
});

test('sample fixtures are used only when asked for by their exact name', () => {
  assert.equal(chooseContentSource({ AG_CONTENT_SOURCE: 'sample-fixtures' }), 'sample-fixtures');
  assert.throws(() => chooseContentSource({ AG_CONTENT_SOURCE: 'fixtures' }), /AG_CONTENT_SOURCE/);
  assert.throws(() => chooseContentSource({ AG_CONTENT_SOURCE: 'sanity' }), /AG_CONTENT_SOURCE/);
});

test('a Cloudflare build refuses sample fixtures', () => {
  assert.throws(
    () => chooseContentSource({ AG_CONTENT_SOURCE: 'sample-fixtures', WORKERS_CI: '1' }),
    /Cloudflare/,
  );
});

test('the Sanity client reads published content with no token and no cache', () => {
  const config = sanityClient.config();
  assert.equal(config.projectId, 'lqlc3564');
  assert.equal(config.dataset, 'production');
  assert.equal(config.perspective, 'published');
  assert.equal(config.useCdn, false);
  assert.equal(config.token, undefined);
  assert.equal(config.withCredentials, false);
});
