# Changelog

## 22 December 2026

### Added

- A list of upcoming events at /events/, soonest first, and a page for each upcoming event with its date and time in
  Denver, venue, description, flyer and ticket link. The site's front page sends visitors to the list until the home
  page arrives.
- The new-site banner on every page, saying the site is still being built and linking to authenticgrooves.com.
- Header rules that keep the new site's workers.dev addresses, redesign.authenticgrooves.com and
  test.authenticgrooves.com out of search engines.
- The Cloudflare Worker configuration, which serves the built site with its workers.dev and version addresses on.
- A Sanity Studio with one content type, Event.
- Checks on every push: the pages built from sample events, the Cloudflare files, an accessibility scan at 360 px
  and 1280 px wide, and a Studio build.
- Checks that an event description holding HTML-looking text or unsafe links shows them as text, on its own and in
  the built page.
- A check that serves the sample build with `wrangler dev` and confirms each preview address gets the noindex header
  and authenticgrooves.com and www do not.
- Tests for the Event form's own rules, the web address pattern and the flyer description, and Sanity's schema check,
  on every push.
- ESLint in the site and the Studio, run on every push with `npm run lint`.
- `npm run dev:sample`, which serves the site with the sample events without changing anything for the next command.
