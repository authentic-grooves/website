// Turns an event's description, which Sanity stores as Portable Text, into HTML.
import { escapeHTML, toHTML } from '@portabletext/to-html';

// Links may use only these schemes, the same ones the Studio accepts. Anything else renders as plain text.
// @portabletext/to-html leaves the href to the caller ("Make sure you sanitize/validate the href",
// https://github.com/portabletext/to-html#readme).
const SAFE_LINK = /^(https?:|mailto:)/i;

// Editors pick Heading 1 to 3, the names Word uses, so pasted headings keep their level. The event title is the
// page's only h1, so each heading moves down one level to keep the page's heading order (WCAG 2.2 SC 1.3.1,
// https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html).
const heading = (tag) => ({ children }) => `<${tag}>${children}</${tag}>`;

const components = {
  block: {
    h1: heading('h2'),
    h2: heading('h3'),
    h3: heading('h4'),
  },
  marks: {
    link: ({ children, value }) => {
      const href = value?.href ?? '';
      return SAFE_LINK.test(href) ? `<a href="${escapeHTML(href)}">${children}</a>` : children;
    },
  },
};

export function descriptionHtml(description) {
  return description?.length ? toHTML(description, { components }) : '';
}
