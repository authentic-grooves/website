# Contributing

This repository holds the code and the planning documents for the Authentic: Grooves website. The site's words,
photos and events are edited by the company in Sanity, so a correction to what the site says goes to the company
through the contact address on authenticgrooves.com.

To propose a change to the code or the documents:

1. Open an issue first for anything bigger than a typo, so the change is agreed before anyone spends time on it.
2. Keep each pull request to one change. A request that bundles several changes cannot be reviewed properly.
3. Follow [AGENTS.md](AGENTS.md). Its rules apply to people as well as to AI agents.
4. Write commit subjects in the [Conventional Commits](https://www.conventionalcommits.org/) style, such as
   `feat:`, `fix:` or `docs:`.
5. Never commit secrets, tokens or anyone's personal data. Credentials live in each service's own settings.

How to run the site and its checks locally is in the [README](README.md#running-it-locally). GitHub runs the same
checks on every push.
