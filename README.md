# Authentic: Grooves website

The website for Authentic: Grooves, a performance-based dance collective in Denver. It replaces the WordPress site at
[authenticgrooves.com](https://authenticgrooves.com) with a fast, mobile-first site that the company's own people can
keep up to date without touching layout or code.

The new site is still being planned. Nothing here runs yet, and authenticgrooves.com is still the WordPress site.

## How it will work

An [Astro](https://astro.build) site, built from content that editors manage in [Sanity](https://www.sanity.io) and
served by [Cloudflare](https://www.cloudflare.com). Tickets, merch, donations and sign-ups go through services built
for them, [Zeffy](https://www.zeffy.com) among them once it is in place, so no payment or personal data passes through
this code.

How to run the site locally and how to run its checks arrive with the first code.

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
