// Builds the site from the sample fixtures and reads the built HTML, so these checks hold whatever code makes the
// pages. What they check comes from the delivery plan, increment 1, "How you know it worked" and "Delivers".
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { buildSample, sampleOutDir } from './build-sample.js';

const BANNER_TEXT =
  'This is the new Authentic: Grooves website, still being built. For everything else, visit authenticgrooves.com.';

const winter = {
  title: 'Sample: Winter Showcase',
  path: 'events/sample-winter-showcase',
  when: 'Friday, January 9, 2099, 7:00 pm',
  datetime: '2099-01-09T19:00:00-07:00',
  venueName: 'Sample Theater',
  venueAddress: ['123 Example Street', 'Denver, CO 80202'],
  ticketLink: 'https://example.com/sample-tickets',
  flyerAlt: 'Sample flyer: dancers in lavender light, with the words Winter Showcase.',
};

const spring = {
  title: 'Sample: Spring Open Rehearsal',
  path: 'events/sample-spring-open-rehearsal',
  when: 'Friday, April 17, 2099, 7:30 pm',
  datetime: '2099-04-17T19:30:00-06:00',
  venueName: 'Sample Studio Two',
};

const hostile = {
  title: 'Sample: Hostile Description Check',
  path: 'events/sample-hostile-description-check',
  text:
    'Sample text that looks like code: <img src=x onerror=alert(1)> <script>alert(1)</script> a javascript link, ' +
    'a data link and a link with quotes.',
};

const textOf = (element) => element.textContent.replace(/\s+/g, ' ').trim();

function insideMain(element) {
  for (let node = element.parentNode; node; node = node.parentNode) {
    if (node.rawTagName === 'main') return true;
  }
  return false;
}

function readPage(path) {
  const file = join(sampleOutDir, path, 'index.html');
  assert.ok(existsSync(file), `expected a page at /${path}/`);
  return parse(readFileSync(file, 'utf8'));
}

function builtPages(folder = sampleOutDir) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const full = join(folder, entry.name);
    if (entry.isDirectory()) return builtPages(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

before(() => {
  buildSample();
});

test('each upcoming sample event has a page showing its title, date and time, and venue as text', () => {
  for (const event of [winter, spring]) {
    const page = readPage(event.path);
    const main = page.querySelector('main');
    assert.equal(textOf(main.querySelector('h1')), event.title);
    const time = main.querySelector('time');
    assert.equal(textOf(time), event.when);
    assert.equal(time.getAttribute('datetime'), event.datetime);
    assert.match(textOf(main), new RegExp(event.venueName));
  }
});

test('the venue address, description and flyer appear on the event page', () => {
  const main = readPage(winter.path).querySelector('main');
  for (const line of winter.venueAddress) assert.match(textOf(main), new RegExp(line));
  assert.equal(textOf(main.querySelector('h2')), 'About the sample show');
  assert.equal(textOf(main.querySelector('strong')), 'new work');
  assert.equal(textOf(main.querySelector('em')), 'guest dancers');
  assert.equal(main.querySelectorAll('ul li').length, 2);
  assert.ok(main.querySelector('a[href="mailto:sample@example.com"]'), 'the description keeps its mailto link');

  const flyer = main.querySelector('img');
  assert.equal(flyer.getAttribute('alt'), winter.flyerAlt);
  assert.match(flyer.getAttribute('src'), /^https:\/\/cdn\.sanity\.io\/images\/lqlc3564\/production\//);
  assert.match(flyer.getAttribute('width'), /^\d+$/);
  assert.match(flyer.getAttribute('height'), /^\d+$/);
});

test('an event with a ticket link shows it as a real link', () => {
  const main = readPage(winter.path).querySelector('main');
  const link = main.querySelector(`a[href="${winter.ticketLink}"]`);
  assert.ok(link, 'expected the ticket link');
  assert.match(textOf(link), /ticket/i);
});

test('an event without a ticket link shows none', () => {
  const main = readPage(spring.path).querySelector('main');
  const ticketish = main.querySelectorAll('a').filter((a) => /ticket/i.test(textOf(a) + a.getAttribute('href')));
  assert.deepEqual(ticketish, []);
});

test('the event list shows upcoming events, soonest first, each with its date and venue', () => {
  const main = readPage('events').querySelector('main');
  const items = main.querySelectorAll('li');
  assert.deepEqual(
    items.map((item) => textOf(item.querySelector('a'))),
    [winter.title, spring.title, hostile.title],
  );
  assert.equal(items[0].querySelector('a').getAttribute('href'), `/${winter.path}/`);
  assert.equal(textOf(items[0].querySelector('time')), winter.when);
  assert.match(textOf(items[1]), new RegExp(spring.venueName));
});

// The description goes into the page with set:html (src/pages/events/[slug].astro), so an editor's text must arrive as
// text and only http, https and mailto links may become links (src/events/description.js).
test('a description holding HTML-looking text and hostile links shows them as text, with nothing executable', () => {
  const page = readPage(hostile.path);
  const description = page.querySelector('main .description');
  assert.equal(textOf(description), hostile.text);
  assert.equal(page.querySelectorAll('script, img, iframe, object, embed').length, 0);
  for (const element of page.querySelectorAll('*')) {
    const handlers = Object.keys(element.attributes).filter((name) => /^on/i.test(name));
    assert.deepEqual(handlers, [], `event handler attribute on <${element.rawTagName}>`);
  }
  for (const link of page.querySelectorAll('[href]')) {
    assert.match(link.getAttribute('href'), /^(https?:|mailto:|\/|#)/, 'only web, email and same-site links');
  }
  const [quoted] = description.querySelectorAll('a');
  assert.equal(quoted.getAttribute('href'), 'https://example.com/" onmouseover="alert(1)');
  assert.equal(description.querySelectorAll('a').length, 1, 'the javascript: and data: links are plain text');
});

test('a past sample event is neither listed nor given a page', () => {
  assert.ok(!existsSync(join(sampleOutDir, 'events', 'sample-past-performance')));
  for (const file of builtPages()) {
    assert.doesNotMatch(readFileSync(file, 'utf8'), /Sample: Past Performance/, file);
  }
});

test('every page carries the new-site banner and its link to authenticgrooves.com', () => {
  const pages = builtPages();
  assert.ok(pages.length >= 3, 'expected the list page and two event pages');
  for (const file of pages) {
    const page = parse(readFileSync(file, 'utf8'));
    const banner = page.querySelectorAll('p').find((p) => textOf(p) === BANNER_TEXT);
    assert.ok(banner, `banner missing on ${file}`);
    assert.ok(banner.querySelector('a[href="https://authenticgrooves.com/"]'), `banner link missing on ${file}`);
    assert.ok(!insideMain(banner), `the banner sits outside the main content on ${file}`);
  }
});

test('every page sets its language and starts with a skip link to the main content', () => {
  for (const file of builtPages()) {
    const page = parse(readFileSync(file, 'utf8'));
    assert.equal(page.querySelector('html').getAttribute('lang'), 'en');
    const firstLink = page.querySelector('body a');
    assert.equal(firstLink.getAttribute('href'), '#main');
    assert.ok(page.querySelector('main#main'), `main#main missing on ${file}`);
  }
});

test('the build carries the header and redirect files to Cloudflare', () => {
  assert.ok(existsSync(join(sampleOutDir, '_headers')));
  assert.ok(existsSync(join(sampleOutDir, '_redirects')));
});
