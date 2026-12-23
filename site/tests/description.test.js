// The description goes into the page with set:html, so whatever an editor types or pastes must come out as text, and
// only http, https and mailto links may become links (src/events/description.js). Values are hostile on purpose.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from 'node-html-parser';
import { descriptionHtml } from '../src/events/description.js';

// One paragraph whose spans are plain text, or [text, href] for a linked span.
function paragraph(...spans) {
  const markDefs = [];
  const children = spans.map((span, i) => {
    if (typeof span === 'string') return { _key: `s${i}`, _type: 'span', marks: [], text: span };
    const [text, href] = span;
    markDefs.push({ _key: `l${i}`, _type: 'link', href });
    return { _key: `s${i}`, _type: 'span', marks: [`l${i}`], text };
  });
  return [{ _key: 'p', _type: 'block', style: 'normal', markDefs, children }];
}

const render = (...spans) => parse(descriptionHtml(paragraph(...spans)));

test('HTML-looking text comes out as text, not markup', () => {
  const text = '<img src=x onerror=alert(1)> and <script>alert(1)</script>';
  const html = descriptionHtml(paragraph(text));
  const root = parse(html);
  assert.equal(root.querySelectorAll('img, script').length, 0, html);
  assert.equal(root.textContent, text);
});

test('javascript: and data: links render as plain text', () => {
  const unsafe = ['javascript:alert(1)', 'JavaScript:alert(1)', ' javascript:alert(1)', 'data:text/html,<b>x</b>'];
  for (const href of unsafe) {
    const root = render(['click here', href]);
    assert.equal(root.querySelectorAll('a').length, 0, href);
    assert.equal(root.textContent, 'click here', href);
  }
});

test('an href holding quotes cannot break out of the attribute', () => {
  const href = 'https://example.com/"><script>alert(1)</script><a href="x" onmouseover="alert(1)';
  const root = render(['a link', href]);
  const links = root.querySelectorAll('a');
  assert.equal(links.length, 1);
  assert.equal(links[0].getAttribute('href'), href);
  assert.deepEqual(Object.keys(links[0].attributes), ['href']);
  assert.equal(root.querySelectorAll('script').length, 0);
});

test('an https link and a mailto link still render as links', () => {
  const root = render(['Tickets', 'https://example.com/tickets'], ' or ', ['email us', 'mailto:hello@example.com']);
  assert.deepEqual(
    root.querySelectorAll('a').map((a) => [a.textContent, a.getAttribute('href')]),
    [
      ['Tickets', 'https://example.com/tickets'],
      ['email us', 'mailto:hello@example.com'],
    ],
  );
});
