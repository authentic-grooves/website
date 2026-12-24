# Authentic: Grooves website

The website for Authentic: Grooves, a performance-based dance collective in Denver. It replaces the WordPress site at
[authenticgrooves.com](https://authenticgrooves.com) with a fast, mobile-first site that the company's own people can
keep up to date without touching layout or code.

The new site is being built. So far it has a list of upcoming events and a page for each one, and
authenticgrooves.com is still the WordPress site.

## How it will work

An [Astro](https://astro.build) site, built from content that editors manage in [Sanity](https://www.sanity.io) and
served by [Cloudflare](https://www.cloudflare.com). Tickets, merch, donations and sign-ups go through services built
for them, [Zeffy](https://www.zeffy.com) among them once it is in place, so no payment or personal data passes through
this code.

## Running it locally

You need [Node.js](https://nodejs.org) 24.24.0, the version named in `site/.nvmrc` and `studio/.nvmrc`. With
[fnm](https://github.com/Schniz/fnm), `fnm use` in either folder picks it up.

The site and the Studio are separate npm packages, each with its own lockfile. Install each one once:

```sh
cd site
npm ci
cd ../studio
npm ci
```

In `site/`:

- `npm run dev` serves the site at http://localhost:4321/events/, with the events published in Sanity.
- `npm run dev:sample` serves the same address with the made-up sample events from `site/tests/fixtures/` instead.
- `npm run build` builds the site from Sanity into `site/dist/`, which is what Cloudflare serves.
- `npm run lint` runs ESLint over the code, and fails on any warning.
- `npm test` builds the site from the sample events into `site/dist-sample/`, then checks the built pages, the header
  and redirect files, and the Worker configuration.
- `npm run test:headers` serves the sample build with `wrangler dev`, with no Cloudflare sign-in, and checks that each
  preview address gets the noindex header and authenticgrooves.com and www do not.
- `npm run test:accessibility` scans the sample build with axe at 360 px and 1280 px wide. Run
  `npx playwright install chromium` once before the first scan, which downloads the browser it uses.

In `studio/`:

- `npm run dev` runs the Studio at http://localhost:3333, where you sign in with your Sanity account.
- `npm run lint` runs ESLint over the Studio's code, and fails on any warning.
- `npm test` checks the Event form's own rules: the web address pattern, and the flyer description whenever there is
  a flyer.
- `npm run schema:validate` checks the content types with Sanity's schema check, with no sign-in.
- `npm run build` builds the Studio into `studio/dist/`, with no sign-in.

GitHub runs the same checks, and the Studio build, on every push.

## How it gets online

Cloudflare builds the site from `site/` on every push to `main`, and again whenever something is published in
Sanity. It serves the result at https://website.authentic-grooves.workers.dev, kept out of search engines. Domains are
attached to the site in Cloudflare's dashboard, never in `site/wrangler.jsonc`.

The Studio is hosted by Sanity at https://authentic-grooves.sanity.studio. A signed-in Sanity administrator deploys it
with `npx sanity deploy` from `studio/`.

## Where things are

- [docs/design.md](docs/design.md) says what is being built, why, and what has to be true.
- `docs/epics/` holds a delivery plan for each body of work, and the record of what is done.
- `docs/decisions/` holds dated records of choices made along the way.
- [AGENTS.md](AGENTS.md) holds the rules for this repository, which the AI agents helping to build it follow too.

## License

The code is under the MIT License in [LICENSE](LICENSE).

The Authentic: Grooves name and logo, and the company's photographs, videos and writing, are not covered by that
license. They belong to Authentic: Grooves and are not licensed for reuse. Fonts carry their own licenses, kept beside
the font files. The working-practice files that came from the agentic engineering bootstrap carry their own MIT notice
in [NOTICE.md](NOTICE.md).

## Contributing and reporting problems

[CONTRIBUTING.md](CONTRIBUTING.md) covers proposing a change. Report security problems privately, as
[SECURITY.md](SECURITY.md) describes, and anything else as an issue.
