// Checks the files that tell Cloudflare how to serve the site. The rules come from the delivery plan's standing
// constraints and increment 1, and decision record 0004: noindex on every workers.dev address of the new site, on
// redesign.authenticgrooves.com and on the rehearsal address, never on authenticgrooves.com or www.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { siteRoot } from './build-sample.js';

const read = (name) => readFileSync(join(siteRoot, name), 'utf8');

// A _headers file is blocks of a URL pattern followed by indented "Name: value" lines, with # comments.
// https://developers.cloudflare.com/workers/static-assets/headers/
function parseHeaders(text) {
  const rules = [];
  for (const line of text.split(/\r?\n/)) {
    if (line.trim() === '' || line.trim().startsWith('#')) continue;
    if (/^\s/.test(line)) rules.at(-1).headers.push(line.trim());
    else rules.push({ pattern: line.trim(), headers: [] });
  }
  return rules;
}

// Removes // and /* */ comments outside strings, so a JSONC file can go through JSON.parse.
function stripJsonComments(text) {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      let j = i + 1;
      while (j < text.length && text[j] !== '"') j += text[j] === '\\' ? 2 : 1;
      out += text.slice(i, j + 1);
      i = j;
    } else if (ch === '/' && text[i + 1] === '/') {
      while (i < text.length && text[i] !== '\n') i++;
      out += '\n';
    } else if (ch === '/' && text[i + 1] === '*') {
      i = text.indexOf('*/', i + 2) + 1;
    } else {
      out += ch;
    }
  }
  return out;
}

// These two read the file. tests/served-headers/ checks the responses wrangler dev gives for each address.
test('the _headers file gives noindex rules for exactly the preview addresses', () => {
  const rules = parseHeaders(read('public/_headers'));
  const noindex = rules.filter((rule) => rule.headers.some((h) => /^X-Robots-Tag:\s*noindex$/i.test(h)));
  assert.deepEqual(noindex.map((rule) => rule.pattern).sort(), [
    'https://:version.:subdomain.workers.dev/*',
    'https://redesign.authenticgrooves.com/*',
    'https://test.authenticgrooves.com/*',
  ]);
});

test('the _headers file has no rule that could follow the site onto authenticgrooves.com or www', () => {
  for (const { pattern } of parseHeaders(read('public/_headers'))) {
    assert.ok(pattern.startsWith('https://'), `a path-only rule such as ${pattern} applies on every domain`);
    const host = new URL(pattern.replace(/:\w+/g, 'x')).hostname;
    assert.notEqual(host, 'authenticgrooves.com');
    assert.notEqual(host, 'www.authenticgrooves.com');
  }
});

test('_redirects sends / to /events/ with a temporary 302 and nothing else', () => {
  const rules = read('public/_redirects')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));
  assert.deepEqual(rules.map((line) => line.split(/\s+/)), [['/', '/events/', '302']]);
});

test('wrangler.jsonc keeps workers.dev and version addresses on and declares no routes', () => {
  const config = JSON.parse(stripJsonComments(read('wrangler.jsonc')));
  assert.equal(config.name, 'website');
  assert.equal(config.workers_dev, true);
  assert.equal(config.preview_urls, true);
  assert.equal(config.assets?.directory, './dist');
  assert.equal(config.main, undefined, 'an assets-only Worker has no main');
  assert.match(config.compatibility_date, /^\d{4}-\d{2}-\d{2}$/);
  const keys = JSON.stringify(config).match(/"routes?"\s*:/g);
  assert.equal(keys, null, 'domains are attached in the dashboard, never with route or routes');
});

test('there is no robots.txt, because blocking crawlers stops them reading the noindex header', () => {
  assert.throws(() => read('public/robots.txt'), { code: 'ENOENT' });
});
