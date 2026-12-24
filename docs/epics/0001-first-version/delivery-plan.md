# Delivery plan: first version

Status: In progress

The epic replaces the WordPress site at authenticgrooves.com with the site [docs/design.md](../../design.md)
describes. The new site is built while the old one keeps running, and the two run side by side until cutover, the new
one public at redesign.authenticgrooves.com once increment 3 lands
([decision record 0004](../../decisions/0004-both-sites-side-by-side.md)).

At the AG team's meeting on 5 November 2026, the maintainer set a goal of a new site ready by December 2026, and the
plan then suggested a cut-off of Friday 18 December 2026. Nothing was built by the cut-off. On 22 December 2026 the
maintainer reported that the AG team was fine with the dates passing, and the cut-off was dropped. Previews &
Pairings, on 9 and 10 January 2027, takes free registrations through a Google Form linked from the old site's events
page and sells no tickets, and the AG team may announce the new site there. No show uses Tickera
([decision record 0005](../../decisions/0005-previews-and-pairings-without-tickera.md)).

Cutover comes once all of these hold: the launch set is published; the content lead, the company owner and the
maintainer agree the new site is ready; and it is not the final week of any show's ticket sales or registrations,
whoever takes them. For Previews & Pairings that rules out 3 to 10 January 2027 (*Inferred*: its registrations stay
open until the show), and cutover is expected after the show in any case, because the launch set cannot be ready
before then (*Inferred*).

Moving to the company's own 501(c)(3), once it arrives, is not part of this epic. It gets an epic of its own, and the
design describes what changes then ([decision record 0001](../../decisions/0001-not-yet-a-501c3.md)).

Each "Needs from you" item, and each item under "Now", starts with the person it asks: the maintainer, the content
lead, the company owner, or the AG team, which means all three people who edit the site. Anyone looking for their own
tasks can search for their role. The agent means the AI agent the maintainer builds with. Create, Collaborate and
Connect are the three parts of the site that its tagline names: the company's own shows, its community performances,
and its classes. Cutover is the moment authenticgrooves.com switches to the new site. The DNS move is increment 3,
which puts the domain's DNS on Cloudflare. The preview site is the new site before cutover: at its workers.dev address,
the address Cloudflare gives it, from increment 1, and also at redesign.authenticgrooves.com once the DNS move lands.
After cutover the workers.dev addresses stay, kept out of search engines. The new-site banner is a fixed banner in
the preview site's layout, separate from the editors' announcement banner, that says it is the new site in progress
and links to authenticgrooves.com. Draft preview is the page that shows signed-in editors their unpublished changes.
The launch set is the pages that must be published before cutover: the home page, the Create, Collaborate and Connect
pages, the pay-or-give page, about, merch and contact. The code increments are 1, 5, 6 and 7, and increment 9's
redirect file is code too.

## Increments

- [ ] 1. One real event, end to end (open: the content lead's Sanity test, and a second person on each account)
- [ ] 2. The pay-or-give page on the old site
- [ ] 3. DNS on Cloudflare
- [ ] 4. Old content copied and sorted
- [ ] 5. The look
- [ ] 6. Events, classes and the home page
- [ ] 7. People, repertory, supporters and the remaining pages
- [ ] 8. Tickets and merch on Zeffy
- [ ] 9. Ready for cutover
- [ ] 10. Cutover
- [ ] 11. Old site retired
- [ ] 12. Email at the domain

Increments 2, 3 and 4 run alongside the code increments. Increment 3 lands either by Monday 4 January 2027, so the AG
team can give redesign.authenticgrooves.com at Previews & Pairings, or after Sunday 10 January 2027, and not in the
five days before the show. The content is frozen, so increment 4 can start now, and increments 6 and 7 import from its
copy. Increment 5's mock-ups live on the maintainer's computer, so they can start before increment 1 is done.
Increment 8 can start now and take money, apart from the store, because Zeffy has accepted the company
([decision record 0006](../../decisions/0006-zeffys-approval-counts-as-its-yes.md)), and its tickets have to be ready
before the next show that sells them goes on sale. Increment 12 can land any time after increment 3, once the AG team
has chosen.

From 23 December 2026 to about 5 January 2027 the AG team is away, and it has given the maintainer permission to do
its parts of the work meanwhile. He does the old site's items on the Now list, increment 3, increment 4's copy with a
proposed decision for each page for the AG team to confirm, and increment 5's mock-ups. What measures the AG team, or
is its own choice, waits for it: the content lead's Sanity test, a second person on each account, the walkthrough's
decisions, the choice of a design direction, and each person's check of the content about them. Increment 6 starts
after the content lead's test and the AG team's choice of direction. Her session, with the company owner, is planned
for about a week after their return: the Sanity test first, unaided and timed, then the design directions and a short
list of yes-or-no questions.

## Now

These need doing whatever else is under way, most of them before Previews & Pairings.

- Content lead: on the old site's Why Support AG page (/support/), drop the words "Tax Deductible" from the "Tax
  Deductible Donation" button, which leads to the Stripe donation link, or point it at Fractured Atlas, whose button
  is on the separate Support AG page (/support-ag/). It was unchanged on 22 December 2026.
- Content lead: on the old site's events page, replace or remove the "Collections Tix HERE" link, which on
  22 December 2026 still led to AXS's page for Collections 2026.
- Maintainer: delete every Tickera check-in key, in Tickera's settings in WordPress. No show uses Tickera, so none is
  needed. The keys let an app read ticket buyers' details.
- AG team: who sells the tickets for Collections, on 21 March 2027, and when they go on sale (design open question 5).
- AG team: whether a merch table runs at Previews & Pairings. If one does and the lawyer has not answered, the content
  lead tells whoever runs it that merch is sold at a price and gifts go through Fractured Atlas.
- AG team: whether and how to announce the new site at Previews & Pairings, decided on the AG team's return, about
  5 January 2027. It is announced as coming, with redesign.authenticgrooves.com only if increment 3 has landed, and
  never with the workers.dev address.
- Maintainer: the Elementor Pro and Tickera renewal dates, recorded in the prerequisites, and a decision with the AG
  team on whether to renew each or let it lapse. No show uses Tickera, so nothing needs it renewed. An expired
  Tickera licence keeps the site's events, orders and attendees, and stops check-in through its app and its updates
  ([Tickera](https://tickera.com/tickera-documentation/happens-licence-expires/)).
- Maintainer: in Sanity's Manage, whether the project sits in an Authentic: Grooves organization, moving it into one if
  not, and when the Growth trial ends, recorded in the prerequisites.

## Prerequisites

Checked on 2 November 2026, updated on 5 November 2026 after the AG team's meeting and the maintainer's read, and
on 22 December 2026 after the maintainer set up the accounts. The Zeffy rows were updated on 23 December 2026.

| Prerequisite | Needed by | State |
|---|---|---|
| Git | 1 | Installed, version 2.52.0 |
| Node.js and npm | 1 | Installed, Node 24.12.0 and npm 11.6.2 |
| This repository's commit email set to the GitHub noreply address | 1 | Done |
| The AG team agrees to publish the code under the MIT License | 1 | Agreed on 5 November 2026. The company's legal name for the copyright line is still to come (design open question 2) |
| A GitHub organization for Authentic: Grooves, with two owners | 1 | Created by 22 December 2026 as `authentic-grooves`, with the maintainer as owner. The second owner, from the AG team, is added during increment 1 |
| A public repository in that organization, with push protection and private vulnerability reporting turned on | 1 | Created on 22 December 2026 as `authentic-grooves/website`, public and empty, with both turned on. This checkout's `origin` points at it, and nothing has been pushed |
| A Cloudflare account belonging to the company, with the maintainer as administrator and a second person. It will hold the site, the domain's DNS and, later, its registration | 1 | Created by 22 December 2026: a separate Authentic: Grooves account under the maintainer's login, with the workers.dev subdomain `authentic-grooves`. It belongs to the company once a second Super Administrator from the AG team is added, during increment 1 |
| A Sanity organization and project | 1 | Created by 22 December 2026: project `lqlc3564`, with its dataset `production`, which is public. Whether the project sits in an Authentic: Grooves organization is not yet confirmed (see Now). Sanity starts every new project on a Growth trial, whose end date is not recorded. Every editor is invited as Administrator, because other roles become Viewer when the trial ends ([Sanity](https://www.sanity.io/docs/growth-plan-trial)), and nothing in this epic relies on the trial's extra features |
| A second person who can get into each account: GitHub, Cloudflare, Sanity, Zeffy and any payment app, GoDaddy and Google Search Console | 1, 3, 8, 10 | Not added yet. GitHub, Cloudflare and Sanity get theirs during increment 1. Design open question 7 |
| Access to the Stripe and PayPal dashboards | 2, 11 | Not checked |
| The GoDaddy login for the domain works | 3, 11 | Not checked. Check it early, because increment 3 cannot start without it |
| The full DNS zone as DigitalOcean lists it | 3 | Not exported. Public lookups on 22 December 2026 showed DigitalOcean's nameservers still in charge, A records for the bare domain and www, an IPv6 (AAAA) record for www, all pointing at the droplet, no CAA records, and nothing at redesign.authenticgrooves.com |
| How the droplet renews its certificate | 3 | Not checked. A renewal through DigitalOcean's DNS would stop working once the nameservers move |
| DNSSEC off for the domain | 3 | Off. The registry reports no signed delegation |
| The old site's content frozen | 4 | Frozen by 22 December 2026. Only urgent changes go there |
| WordPress administrator access | 4, 10 | The maintainer has it |
| File access to the droplet, such as SSH or SFTP, for the media download, the certificate check and the final backup | 3, 4, 10 | Not checked |
| A folder on the maintainer's computer, outside this repository, for the copy, the photo archive and the pages left behind, which the agent may read | 4 | Not set up |
| A separate folder on the maintainer's computer for the records about people and the final backup, which the agent never reads, with its one backup copy held by the company owner | 10 | Not set up |
| Zeffy's yes, that it takes the company as an LLC working toward 501(c)(3) status | 8 | Met on 23 December 2026. The account was set up by 22 December 2026, and its bank and identity check said it could accept payments. On 23 December 2026 the maintainer read its organization information: the legal name includes "LLC", supplied when the account was created, the organization type is "Nonprofit organization that cannot emit tax receipts", and Zeffy has approved the account. That approval counts as Zeffy's yes ([decision record 0006](../../decisions/0006-zeffys-approval-counts-as-its-yes.md)). It has no campaign yet. Design open question 6 |
| The choice of an alternative, if Zeffy later says it cannot take the company, pauses or closes the account, or takes it only through another organization's 501(c)(3) and the AG team holds off | 8 | Not needed unless one of those happens. Design open question 6 |
| Who sells the tickets for Collections, on 21 March 2027, and when they go on sale | 8 | Not answered (see Now). Design open question 5 |
| The lawyer's answers on merch given for gifts, and on Colorado registration and sales tax | 8 | Not asked. Needed before the store opens and before the next merch table. Design open questions 8 and 9 |
| The Elementor Pro and Tickera renewal dates | 9, 11 | Not recorded (see Now). If cutover has not happened by the first of them, the freeze is decided again |
| Fractured Atlas's approval of the new site's wording about gifts | 7 | Due at least five business days before the giving pages are published on the preview site, which is public |

## If something never arrives

- If Zeffy later says it cannot take the company, pauses or closes the account, or takes it only through another
  organization's 501(c)(3) and the AG team holds off, the maintainer and the AG team choose an alternative, with
  Ticket Tailor and Square as the first candidates, in time for the next show that sells tickets, and increment 8 is
  replanned around it.
- If Zeffy's store cannot keep stock for each size and color pair, each color becomes an item of its own with sizes
  as its one variant, or the content lead counts stock by hand. A store that fails its test stays shut.
- If Zeffy's store is not open by cutover, the online shop closes a few days before it, and merch is sold in person
  until the store opens.
- If the lawyer has not answered by the next merch table, it sells merch at a price and gifts go separately through
  Fractured Atlas, for the lawyer to confirm later.
- If the content lead's Sanity test in increment 1 fails, EmDash gets the same test on the same Astro site within a
  week.
- If increment 3 has not landed when the AG team announces the new site, it is announced as coming, without an
  address.
- If cutover has not happened by the first Elementor Pro or Tickera renewal date, the content lead and the maintainer
  decide whether to keep the freeze, so the old site's content keeps ageing, or lift it, so the AG team edits the old
  site as usual again and the last pass grows.
- If Fractured Atlas has not approved the new wording about gifts when the giving pages are ready, they are published
  with the wording the old site already uses until it has (*Inferred*: that wording was approved when it went up).
- If email is still undecided at cutover, increment 12 moves to an epic of its own and this epic closes without it.

## Standing constraints

- One branch per increment, in this checkout. The agent shows each commit message before committing and pushes only
  when asked.
- Previews & Pairings never depends on the new site.
- The old site keeps running beside the new one until cutover. Its content is frozen, so it gets only urgent changes.
  The content lead tells the maintainer of each one, he reruns the import for the changed pages within a week, and
  she publishes the new draft. Until cutover the pay-or-give page and the ticket and store links live in both places,
  and everything else is entered once, on the old site. Before cutover the old site otherwise changes only through
  the steps in this epic: the pay-or-give page in increment 2, the DNS move in increment 3, the links to Zeffy or the
  alternative and the WooCommerce shop closing in increment 8, the checkout closing in increment 9, the Now list, and
  security updates to WordPress and its plugins, which the maintainer applies as they come, after a backup.
- No show uses Tickera, for sales, registrations or checking people in.
- No records about people enter this repository or the agent's workspace: orders, attendee lists, donor records,
  sign-ups and form entries. The maintainer exports them straight onto his own computer, outside this repository, into
  a folder the agent never reads, and the company owner holds the one backup copy.
- Design work is shown to the AG team as it goes: mock-ups on the maintainer's computer with real text and photos, in
  A, B and C versions where a choice is open. The mock-ups stay outside the repository, because their content does.
- Until the company's own 501(c)(3) arrives, no tax receipt goes out in the company's name. The site calls a gift
  tax-deductible only when it goes through Fractured Atlas, in Fractured Atlas's approved wording.
- No interim payment service is set up before Zeffy is in place
  ([decision record 0002](../../decisions/0002-zeffy-without-interim-services.md)).
- The repository is public. Credentials live in each service's own settings, or in a git-ignored file on the
  maintainer's computer, and never in a file the repository tracks. Every diff is read for secrets before it is
  committed.
- The build reads published content only, and the token that can read drafts lives only with the draft preview.
- From increment 1, header rules keep every workers.dev address of the new site, version addresses included, and
  redesign.authenticgrooves.com out of search engines until cutover, so the rules never follow the site onto
  authenticgrooves.com, and the preview site carries the new-site banner. Both come off at cutover, apart from the
  rules for the workers.dev addresses, which stay.
- Sample content stays out of Sanity's production dataset. It lives in the repository's test fixtures and on the
  style sample page, labelled as sample, so the public preview site never shows a show that does not exist.
- Every increment that changes a page checks it at 360 px first and against WCAG 2.2 AA, with an automated
  accessibility scan and a keyboard-only pass.
- Speed is checked in the lab before cutover and on real visits after it. A lab test cannot measure the response to
  input, so lab checks cover how fast the main content appears and how much the layout shifts, with Total Blocking Time
  standing in for responsiveness. The lab limits are the main content within 2.5 seconds, layout shift of 0.1 or less,
  and Total Blocking Time under 200 milliseconds ([web.dev](https://web.dev/articles/tbt)).
- Dependencies are pinned to exact versions with the lockfile committed, and an unfamiliar package name is looked up
  before it is installed.
- Every behavior an increment adds gets an automated check that runs on each push. Checks run against the built site,
  so they survive a rewrite of the code behind it.
- Nothing moves onto a paid plan without the maintainer's approval.
- Cloud accounts follow `AGENTS.md`: scoped tokens, read-only by default, and the maintainer's approval before any
  change to DNS, hosting or account settings.
- Each Done entry records its review: which reviewers ran against which sources, how many findings there were, and
  every rejected finding with its reason.

## 1. One real event, end to end

### Delivers

- The public repository, holding an Astro site and a Sanity Studio, with the design document, the decision records,
  the delivery plan and the public-repository files as its first pushed commits.
- A Sanity project with one content type, Event: title, start date and time, venue, description, flyer image with
  required alt text, and an optional ticket link.
- Sanity Studio hosted by Sanity, deployed by the maintainer from his own signed-in command line, with the content
  lead, the company owner, the company member and the maintainer able to sign in.
- The preview site: the site, built by Cloudflare from the repository and served at the web address Cloudflare gives
  it, listing upcoming events with a page for each, under the new-site banner.
- Header rules for every workers.dev address of the site, version addresses included, through the placeholder pattern
  Cloudflare documents ([Cloudflare](https://developers.cloudflare.com/workers/static-assets/headers/)), and for
  redesign.authenticgrooves.com and the rehearsal address increment 9 uses, which can be named before they exist.
- The Worker's configuration setting the workers.dev address and version addresses on explicitly, and a decision,
  recorded in the Done entry, on where redesign.authenticgrooves.com will be declared. Cloudflare's builds deploy
  from the repository's configuration every time, routes there replace the dashboard's, and adding a route switches
  workers.dev off unless it is set
  ([Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)).
- A rebuild whenever something is published in Sanity, through a webhook that calls a Cloudflare deploy hook. Sanity's
  free plan allows two webhooks ([Sanity pricing](https://www.sanity.io/pricing)), and this uses one. The deploy hook's
  web address is itself a credential, so it lives in Sanity's settings and nowhere in the repository. The build reads
  published content only.
- A first automated check, run on every push, that builds the site from sample content in the repository's test
  fixtures and confirms an event's title, date and venue, and its ticket link when it has one, appear as text on its
  page.
- A "This repository" section in `AGENTS.md`, and instructions in the README for running the site and its checks.

### Deliberately not

- The real look. Pages use the palette and system fonts and nothing more.
- Any content type besides events, the home page, or any page besides the event list and the event pages.
- Past events, featured events, PDF programs, the cancelled box and draft preview.
- The editors' announcement banner, which comes with site settings in increment 6.
- Any change to the old site or the domain.
- A GitHub workflow started by the webhook. It would need a token able to change the code, stored where every Sanity
  administrator can read it.

### Why this shape

One real event goes through every layer at once: Sanity, the repository, Cloudflare's build and the published page.
It also tests the design's biggest risk first, which is whether the content lead finds Sanity Studio easier than
Elementor. If she does not, EmDash gets the same test on the same Astro site within a week.

### How you know it worked

- The content lead publishes a real upcoming event in Sanity Studio while the maintainer watches without helping. It
  takes her under fifteen minutes, and whatever she stumbled on is written down.
- Part of the event's description is pasted from her own Word document, and the Done entry notes which Word she used
  and whether its bold and italics survived.
- A draft saved in Studio stays off the preview site until it is published.
- Within a few minutes of publishing, the event appears on the preview site, and it reads properly on her own phone.
- The maintainer changes the event's title in Sanity and sees the new title on the preview site after the rebuild.
- The preview site's responses, at its workers.dev address and at a version address, carry the header that keeps
  search engines away, and its pages show the new-site banner.
- The automated check passes on GitHub.
- A second person from the AG team signs in to GitHub, Cloudflare and Sanity as an owner or administrator.
- A deliberately broken build leaves the previous version of the preview site live (*Inferred*: Cloudflare's
  documentation implies this without stating it, so it gets confirmed here).

### Needs from you

- Maintainer: the prerequisites marked for increment 1. By 22 December 2026 all were in place apart from the second
  person on each account, the Sanity organization check in Now, and the company's legal name, which the first push
  does not wait for.
- Maintainer: the Worker connected to the repository, the deploy hook and Sanity's webhook, made by the maintainer in
  the dashboards from steps the agent writes, so the agent holds no token that can change an account.
- Maintainer: the Studio deployed with `sanity deploy` from his own signed-in command line, so the agent never holds
  his Sanity login.
- Maintainer: the content lead invited to Sanity as Administrator before her test.
- Content lead: forty-five minutes, with a real upcoming event, its flyer and a paragraph about it written in Word,
  once the maintainer says the code is pushed.
- AG team: one person, who becomes the second on each account, makes a GitHub, a Cloudflare and a Sanity login with
  two-step sign-in turned on. The maintainer invites them as GitHub owner, Cloudflare Super Administrator and Sanity
  Administrator during this increment (design open question 7).
- AG team: the company's legal name for the license (design open question 2), whenever it is to hand.

### Done, 23 December 2026, with two checks open

Everything below was on main by 23 December 2026. Two checks wait for the AG team, which is away until about
5 January 2027: the content lead's own test in Sanity, and a second person on each account. The checkbox stays
unticked until both are done.

What landed:

- An Astro static site in `site/` and a Sanity Studio in `studio/`, with one content type, Event: a title; a web
  address, generated from the title; the start date and time, shown in Denver time and stored in UTC; the venue and
  the venue address; a description, which takes three levels of heading, bold, italics, lists and links; an optional
  flyer with required alt text; and an optional ticket link. The venue address is a field of its own because the
  design asks for one, though this increment's Delivers named only the venue.
- `/events/`, listing upcoming events soonest first, each with a page of its own. An event is upcoming through the
  whole of its start day in Denver, judged when the site is built, as the maintainer decided on 22 December 2026.
  `/` redirects to `/events/` with a temporary 302 until the home page exists.
- The Worker `website`, with static assets and no Worker code, at website.authentic-grooves.workers.dev. Cloudflare's
  Workers Builds builds it from `main`, with the root directory `/site/`, the build command `npm run build`, the
  deploy command `npx wrangler deploy` and preview builds off. Each package pins Node 24.24.0 in its `.nvmrc` and npm
  11.21.3 through `packageManager`. npm 11.21 runs a dependency's install script only when `allowScripts` approves
  it, so esbuild and workerd are approved by exact version.
- `site/wrangler.jsonc`, which sets `workers_dev` and `preview_urls` to `true` and has no `route` or `routes`.
- Header rules in `_headers` that send `X-Robots-Tag: noindex` for `https://:version.:subdomain.workers.dev/*`,
  `https://redesign.authenticgrooves.com/*` and `https://test.authenticgrooves.com/*`, and nothing for the bare
  domain or www. There is no robots.txt, because a robots.txt that blocks crawlers stops them reading the header.
- The new-site banner on every page, as an ordinary block at the top rather than pinned over the content.
- The Studio, hosted by Sanity at https://authentic-grooves.sanity.studio and deployed by the maintainer with
  `npx sanity deploy` from his own signed-in command line on 22 December 2026. Its appId is in `studio/sanity.cli.js`,
  and auto-updates are on.
- A Sanity webhook that calls a Cloudflare deploy hook named `sanity-publish` on create, update and delete, with
  drafts off, a filter leaving out image and file uploads (`!(_type in ["sanity.imageAsset", "sanity.fileAsset"])`)
  and the projection `{_id}`. The hook's address lives only in Sanity's webhook settings.
- Checks on every push, in GitHub Actions with a read-only token and no secrets: lint in both packages; the site's
  tests over the HTML built from made-up sample events in `site/tests/fixtures/`, covering titles, dates, venues,
  ticket links, the banner, past events left out and hostile description content; a check that `wrangler dev` sends
  the noindex header for each preview host and not for authenticgrooves.com or www; an axe scan at 360 px and
  1280 px; and the Studio's rule tests, Sanity's schema check and a Studio build. Sample events build only into
  `site/dist-sample/`, which is never uploaded, and a Cloudflare build refuses them.

Decisions made in this increment:

- redesign.authenticgrooves.com, and at cutover the main domain, are attached in Cloudflare's dashboard, never in the
  repository's configuration. Once the Worker configuration has any routes, a deploy replaces the dashboard's
  ([Cloudflare](https://developers.cloudflare.com/workers/wrangler/deprecations/#other-deprecated-behavior)), and this
  plan makes cutover and rollback dashboard changes. Cloudflare's pages do not say whether a deploy leaves a
  dashboard custom domain in place, so increment 3 confirms it after the next rebuild.
- Wrangler rather than Cloudflare's newer `cf` command line. Workers Builds runs Wrangler by default and the pages
  this increment relied on document Wrangler, while `cf` reached 1.0 on 8 December 2026. It gets another look in
  increment 6, when the nightly job adds Worker code.

How you know it worked, item by item, with times in Denver:

- The content lead's test: open. At the AG team's wish and with its permission, the maintainer published the first
  real event himself instead: Previews & Pairings, with its real details, which stays on the site. Her test, with her
  own Word document and her own phone, follows her return, with another real event such as Collections.
- Pasting from Word: open, part of her test. The maintainer's event used text pasted from elsewhere, and its blank
  lines became line breaks inside one paragraph.
- A draft stays off the site: observed on 23 December 2026 at 12:54 pm. Edits saved as a draft, to the title, the
  description and the flyer description, started no Cloudflare build, and the live page and Sanity's published
  content were unchanged.
- Within a few minutes of publishing: the maintainer published at 12:44 pm on 23 December 2026, and the build the
  deploy hook started was live about a minute later. The page read well on his phone. The design had guessed a
  minute or two. Her phone is open, part of her test.
- The title change: published at 12:55 pm. At 12:56 pm the list and the page showed "Previews & Pairings 2027", and
  the web address stayed `previews-and-pairings`.
- The header and the banner: on 22 December 2026, requests with a descriptive User-Agent to
  website.authentic-grooves.workers.dev and to the version address 1c5ed3f3-website.authentic-grooves.workers.dev
  answered `/` with a 302 to `/events/`, `/events/` with a 200 and a missing page with a 404, each with
  `X-Robots-Tag: noindex`, and the pages showed the banner. The dashboard shows a version's ID but no address. The
  version address is the ID's first 8 characters before `-website`, which was observed and not found in Cloudflare's
  pages.
- The automated check on GitHub: 7 runs of the Checks workflow between 05:15 and 22:28 UTC on 23 December 2026, on
  commits d33699d, 4b72eb0, 07573cb and 48e23b1 across the branches, and all succeeded.
- A second person from the AG team: open while the AG team is away.
- A broken build leaves the previous version live: on 22 December 2026 the build command was set to
  `npm run build && exit 1` and the last build retried. It failed before deploying, the site answered byte for byte
  as before, the dashboard still showed version 1c5ed3f3 active, and the command was put back. That confirms what
  this check marked *Inferred*.

Deviations and stumbles:

- The first Cloudflare build ran at the top of the repository and failed with "Could not read package.json", because
  the root directory setting had not taken. Setting it to `/site/` and retrying the build fixed it.
- The maintainer made the first event himself, as above.
- The flyer is optional, with its alt text required whenever there is one, as the maintainer approved on
  22 December 2026. This increment's Delivers can be read as asking for a flyer on every event.
- His event first showed the Sunday performance time only on the flyer, against the design's rule that a flyer never
  holds the only copy of a detail. The description now carries it. The event's reservation link led to a Google Form,
  which corrected the records about Tickera
  ([decision record 0005](../../decisions/0005-previews-and-pairings-without-tickera.md)).

Still unverified, and notes for later increments:

- The webhook's delete trigger has not fired.
- A real flyer has loaded from Sanity's image CDN at 400, 800 and 1200 px; how it looks on her phone is open.
- An address with no page, an event's page the day after included, is a blank 404 with no banner: increment 5 or 6.
- "Get tickets" reads oddly for a free reservation: increment 6, with the price in words.
- Times show without "Denver", and the venue address is not a map link: increment 5.
- Description headings show a size smaller than the editor picked: increment 5.
- A two-night show needs two events until increment 6's end time, and then when it stops being upcoming is open.
- An event stays listed after its day until the next publish, until increment 6's nightly rebuild.
- `npm audit` finds 5 build-time advisories in the site, through astro to svgo; its only fix downgrades astro.
- `npm audit` finds 17 build-time advisories in the Studio's command-line tools.

Review:

- Six reviewers ran on 22 December 2026 over the code at d33699d, each against a different source: current
  documentation for Astro, Sanity, Cloudflare, npm and GitHub Actions (GPT-5.6 Sol); every cited source and the run
  logs (Kimi K3); a senior engineer's read of the whole repository (GPT-5.6 Sol); a cold read as the maintainer, the
  content lead and a phone visitor (Kimi K3); a red team against the plan (GPT-5.6 Sol); and a fresh clone of the
  branch, run by hand, with the header rules served locally by host and a browser pass against chosen WCAG 2.2 AA
  checks: keyboard use, visible focus, reflow at 320 px, text spacing, contrast, target sizes, headings, page titles
  and language (Claude Opus 5.5). No screen reader and no browser zoom were tried. They raised 21 findings,
  0 blocking, 8 should fix and 13 notes, of which 19 were distinct. None was rejected. One was re-rated from should
  fix to note: a test building from published and draft events, because sample fixtures cannot imitate Sanity's own
  draft handling, so the client settings test and the live draft check stand together. The reviewers dropped 41
  leads after checking them.
- The fixes, in commit 4b72eb0, added `npm run dev:sample`, plainer help in the Studio, tests for hostile content and
  for the Studio's rules, the served-header test, ESLint in both packages, and CI steps for them. A follow-up review
  on GPT-5.6 Sol found 10 of the 11 fixes landed and 1 partly, the Studio's lint globals, which was finished before
  the commit. It also made one note on the fix report's wording, which the commit message did not repeat.
- This entry, the paragraph about the AG team's absence, decision record 0006 and the documentation changes made
  with them were reviewed on 23 December 2026 by two reviewers: one against the sources, meaning the run logs, git
  history, GitHub's public API, the live site and the Cloudflare and Zeffy pages cited (GPT-5.6 Sol), and one reading
  cold as the maintainer and as a fresh session, against AGENTS.md's writing rules (Kimi K3). They raised 0 blocking,
  1 should fix and 6 notes. The should fix, that "a WCAG 2.2 AA browser pass" overstated the checks that ran, and 5
  notes were applied. One note was rejected: 3 table rows over 120 characters, which were over before and cannot
  wrap. The reviewers dropped 14 leads after checking them.

## 2. The pay-or-give page on the old site

### Delivers

- The pay-or-give page on the old site, at authenticgrooves.com/support, made from its Why Support AG page by the
  content lead: every way to buy a ticket, buy merch or give as things stand, with a QR code for print. It lists only
  accounts that belong to the company. Only the button leading to Fractured Atlas says tax-deductible, and any wording
  that mentions Fractured Atlas or asks for gifts has Fractured Atlas's approval first. The separate Support AG page
  (/support-ag/), which holds the Fractured Atlas button, either merges into it or links to it, as the content lead
  prefers.
- A static QR code that encodes the page's own address, made with a generator that adds no tracking link of its own.
- A count, made by the maintainer in Stripe's dashboard, of the donations that repeat every month through the Stripe
  donation link, without copying any donor's details.

### Deliberately not

- Zeffy's links, which the page gains in increment 8.
- Any new payment service
  ([decision record 0002](../../decisions/0002-zeffy-without-interim-services.md)).
- Tax receipts in the company's name, or moving gifts off Fractured Atlas. Both wait for the company's own 501(c)(3).
- Any code. The page is made in WordPress, like the rest of the old site.

### Why this shape

Flyers and the merch table will carry the page's QR code, so the page has to work before the next ones are printed,
whatever sells the next show's tickets. Its web address never changes, so it can list today's ways to pay now and
Zeffy's later without a flyer being reprinted. It replaces the Linktree page that, the content lead said, made paying
or giving much easier at a recent festival. The count of monthly donations helps answer design open question 4, on
whether the Stripe donation link stays.

### How you know it worked

- The QR code, scanned with a phone, opens authenticgrooves.com/support on the old site, and every option on it works.
- A QR reader shows the code's text as the company's own address, with no other site in between.
- Only the button leading to Fractured Atlas says tax-deductible.
- The maintainer has counted how many donations repeat every month through the Stripe donation link.

### Needs from you

- Content lead: the pay-or-give page, with any wording that mentions Fractured Atlas or asks for gifts sent to
  Fractured Atlas at least five business days before it goes up.
- AG team: the answer on Fractured Atlas and the Stripe donation link (design open question 4), which decides what
  the page offers for giving.
- Maintainer: the count of monthly Stripe donations.

## 3. DNS on Cloudflare

### Delivers

- The domain's DNS served by Cloudflare's free plan, in the company's Cloudflare account, with every record copied
  exactly from DigitalOcean's zone and the nameservers changed at GoDaddy. "Proxy imported DNS records" is cleared
  during the import, because Cloudflare otherwise routes the old site through its proxy by default
  ([Cloudflare](https://developers.cloudflare.com/dns/manage-dns-records/how-to/import-and-export/)).
- Cloudflare Web Analytics on the old site, if the maintainer chooses to route it through Cloudflare's proxy.
- The preview site at redesign.authenticgrooves.com, attached as a custom domain of its Worker once the zone is
  active, which a custom domain needs
  ([Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)), declared where
  increment 1 decided, with increment 1's header rule and new-site banner already in place.
- The move made either by Monday 4 January 2027 or after Sunday 10 January 2027, and not in the five days before
  Previews & Pairings, on two quiet days.
- The way back written down: setting GoDaddy's nameservers back to DigitalOcean's, whose zone stays untouched until
  increment 11, which takes as long as the move.

### Deliberately not

- Cutover. authenticgrooves.com and www still point at the droplet.
- Routing the old site through Cloudflare's proxy before Previews & Pairings is over. The show's reservation link
  lives on the old site's events page until then, and a wrong proxy setting can break WordPress's pages or its admin
  (*Inferred*).
- A Web Analytics snippet in WordPress, which would be one more change to the old site.
- Moving the registration away from GoDaddy, which waits for increment 11.
- Any mail record. The old site may send ticket and order emails from the domain, and a strict SPF or DMARC record
  could block them (*Inferred*). Mail records wait for increment 12.

### Why this shape

It takes DigitalOcean out of the domain's path before anything depends on that, it turns the eventual cutover into a
few changes in one Cloudflare dashboard, and it lets the registration move later, which Cloudflare allows only once
the domain's DNS is active there. It also gives the preview site its public address, so the AG team can see the new
site there while it is built. If the old site is routed through the proxy, its visits from this point test the
design's guess that most visitors use phones.

### How you know it worked

- A public lookup shows Cloudflare's nameservers for authenticgrooves.com.
- The old site loads exactly as before at authenticgrooves.com and www, including its checkout, its events page and
  the reservation link on it, and the WordPress admin.
- If the old site is proxied, a week of its visits in Web Analytics shows the split between phones and desktops.
- redesign.authenticgrooves.com loads the preview site over HTTPS, under the new-site banner, and its responses carry
  the header that keeps search engines away. The workers.dev address still answers after the next rebuild.
- The old site's security certificate keeps renewing itself. On 22 December 2026 it was valid until 21 March 2027.
  Let's Encrypt no longer sends warning emails, so the maintainer checks the date again in late February 2027
  ([Let's Encrypt](https://letsencrypt.org/2025/01/22/ending-expiration-emails/)).

### Needs from you

- Maintainer: the GoDaddy login, and the full zone exported from DigitalOcean's control panel. GoDaddy's steps for
  changing nameservers list no unlock ([GoDaddy](https://www.godaddy.com/help/change-my-domain-nameservers-664)),
  though the domain carries registrar locks. If the domain has GoDaddy's Domain Protection, the change also asks for a
  one-time code, from two-step verification if that has been on for at least 24 hours, and otherwise sent to the
  GoDaddy account's email address.
- Maintainer: a decision on the old site, after Previews & Pairings. Routing it through Cloudflare's proxy adds
  analytics and some protection without touching WordPress, but puts Cloudflare between visitors and WordPress, where
  a wrong setting can break the admin, the checkout or the certificate renewal (*Inferred*). Leaving it as DNS only
  changes nothing and gives no phone-or-desktop answer before cutover.
- Maintainer: how the droplet renews its certificate, checked over file access before the move, because a renewal
  through DigitalOcean's DNS would stop working once the nameservers move.
- Maintainer: two quiet days, by Monday 4 January 2027 or after Sunday 10 January 2027, because GoDaddy says a
  nameserver change can take up to 48 hours to reach everyone
  ([GoDaddy](https://www.godaddy.com/help/change-my-domain-nameservers-664)).

## 4. Old content copied and sorted

### Delivers

- Now that the content is frozen, a copy of the old site's public content, taken from the website as visitors see
  it and from the lists of pages, media and products that WordPress publishes for other software to read: the text,
  HTML and stylesheets of every page, the product list and the media list. Elementor keeps some background images
  only in a page's stylesheet.
- The media library's originals, downloaded by the maintainer over file access to the droplet, from its year and
  month folders only. Where WordPress lists a scaled-down copy of a large upload, the original upload is the one kept.
- A walkthrough of every old page by the maintainer with the AG team, deciding for each one: ported and published,
  ported but held back as an unpublished draft until it is updated, or left behind. It also decides which events come
  across, the community performances page's list of past collaborations included, and which event each printed
  program belongs to. Authentic: Creations and the class-photo page are expected to be left behind. Everything left
  behind stays in the copy on the maintainer's computer.
- The media sorted in two, one decision per media item rather than per file: photos used on a page that comes across,
  background images included, and the PDF programs and videos that come across, which can be imported; and the rest,
  photos used only on pages left behind among them, which go into the archive and are not imported.
- A list of every web address in the old sitemap's pages, products, product categories, Tickera events and ticket
  templates, plus one for each PDF program, with each page's decision from the walkthrough and a column for its new
  home. Increment 9 builds the redirects from it.
- All of it on the maintainer's computer, outside this repository, in the folder the agent may read.

### Deliberately not

- Anything from the folders plugins keep beside the media library, which can hold form attachments and order files.
- Author pages and Tickera's key entries, which get no row and no redirect.
- Entering anything into Sanity. The content goes in one kind at a time, in increments 6 and 7.

### Why this shape

The freeze gives the copy a known starting point, and the AG team asked for unused photos to be cleaned out rather
than carried over. The walkthrough comes straight after the copy, so the AG team settles what comes across, pages and
events alike, before anything is imported.

### How you know it worked

- The address list has as many rows as the old sitemap's covered addresses and PDF programs on the day of the copy.
  On 2 November that was 64 addresses and 3 public PDFs, 67 rows.
- Every page in the address list has the walkthrough's decision, and the Done entry lists the pages held back, the
  pages left behind and the number of events kept from each page.
- Every media item, photos, PDFs, videos and the Word document alike, is on exactly one side of the split.
- The repository's history contains none of the copied content or media.

### Needs from you

- Maintainer: file access to the droplet, and the media download.
- AG team and maintainer: the walkthrough of pages and events, roughly an hour (*Inferred*).

## 5. The look

### Delivers

- Mock-ups on the maintainer's computer, made with real text and photos from the old site, shown to the AG team as
  they come: two or three directions for the home page and an event page on a phone, and A, B and C versions of any
  other part where a choice is open. The AG team chooses a direction before increment 6 builds pages in it, and one
  round of changes follows. The mock-ups stay off the repository, because the text and photos in them do.
- Web fonts chosen as part of that design for how well they read on a phone, openly licensed and served from the
  site.
- The colors the design keeps, lavender among them, and its type sizes and spacing, each defined once and used by
  name.
- The site's components, built on the preview site from the chosen direction and designed for 360 px first: the
  header with the logo and a menu that stays within reach on a phone, the footer, the buttons, the event card, the
  page header, the short list of what is coming up, the carousel, and the background video with its pause button,
  served so that an iPhone can play it.
- Colors that stay the same when a visitor's device is in dark mode, with the page declaring itself light-only.
- A style sample page on the preview site showing all of it, with sample content labelled as sample, from the
  repository rather than from Sanity.
- The event pages from increment 1, in the new look.

### Deliberately not

- A copy of the current site's header, buttons or layouts
  ([decision record 0003](../../decisions/0003-a-fresh-design.md)).
- New content types or pages.
- Copied text or photos in the repository or on the preview site, which wait for increments 6 and 7.
- Photography or illustration beyond what the sample needs.
- A redrawn logo. The best existing file is used.
- A dark version of the colors.
- Full designs for pages beyond the home page and the event page, which follow the chosen direction.

### Why this shape

The look is agreed before many pages exist, so each page is built once. Mock-ups on the maintainer's computer are a
quick and cheap way to show the AG team the design as it is built, with their own text and photos, and to agree it
before code depends on it. They asked for upcoming events to be easier to see on a phone, and choosing between real
designs is easier than describing one.

### How you know it worked

- The AG team chooses a direction, and approves the style sample, before increment 6 starts.
- In the chosen design, the home page links straight to the next show and its tickets, the classes, the pay-or-give
  page and the way to get in touch, each one tap away.
- Every text and background pair in use reaches 4.5:1 contrast, checked by the automated scan.
- In a lab test at 360 px, the sample page, background video included, stays within the lab limits in the standing
  constraints and loads no font from another site.
- The background video plays on an iPhone, stops when its pause button is pressed, and does not play at all when the
  device asks for less motion.
- Moving through the sample page with only a keyboard, the item in focus is never entirely hidden behind the header.
- On a phone, with each browser's own darkening setting switched on, Samsung Internet's included, the sample page
  keeps its own colors (*Inferred*: some browsers may still darken it).

### Needs from you

- AG team: time to look at mock-ups as they come, and the choice of a direction before increment 6 starts.
- AG team: the answer on the logo, including a version for a light background (design open question 3).
- AG team: the original files of the background videos, from whoever made them or runs the company's YouTube channel.

## 6. Events, classes and the home page

### Delivers

- The full Event type from the design: its kind, either the company's own show, listed under Create, or a community
  performance, listed under Collaborate; end time; summary; price in words; PDF program with its description;
  cancelled box; the date until which it stays featured on the home page; a ticket link, wherever the tickets sell,
  which can stay empty until they go on sale, when an upcoming show of the company's own that is not cancelled says
  tickets are coming; and an optional thank-you message and photos for after it happens.
- The Create and Collaborate pages: upcoming events first, then past ones as a record, newest first, decided by the
  date in Denver. When nothing is coming up, they show the message from site settings.
- A small scheduled job on Cloudflare that rebuilds the site every night, so a past event leaves the upcoming list even
  when nobody publishes, and exports the content to private storage in the company's Cloudflare account. Its schedule
  runs on UTC, so it is set to run after midnight in Denver. A failed run alerts the maintainer and a second person
  from the AG team.
- A second, empty Sanity dataset for restore tests. A dataset is Sanity's name for one complete copy of the content,
  and the free plan allows two.
- Draft preview: a page rendered on request that shows editors their unpublished changes, reading drafts with a token
  kept in Cloudflare's settings and nowhere else, and sending its own header that keeps search engines away, because
  header rules do not reach pages rendered on request.
- Structured event data on every event page.
- The Class or program type, listed on the Connect page, with the company class and the Authentic: Movers Program,
  each with its sign-up link, a Google Form until a Zeffy registration replaces it.
- The events and classes the walkthrough kept, imported by the maintainer from the copy as unpublished drafts, with
  the photos they use. Each item carries a key made from its old page's address and its title or name, with an
  event's date, using its place on the page only when it has neither. The event from increment 1 is keyed by hand,
  and the import keeps a record of what it wrote, so a rerun never brings anything across twice or overwrites an
  editor's change. A rerun first copies again the pages WordPress marks as changed, and publishing an imported item
  without changing it does not count as an editor's change. Details that sit only in a flyer image are typed into the
  fields by the agent. The agent also drafts alt text for every imported image, and the content lead checks both and
  publishes each item once she has reviewed it in the draft preview.
- Site settings: menu, footer, contact email, social links, the link to the store, tagline, announcement banner, and
  the message shown when nothing is coming up.
- The home page: what is coming up near the top, featured events and thank-yous until their dates, the tagline, the
  background video, and ways in to tickets and classes. Its ways in to giving, merch and contact follow in increment 7,
  with the pages they lead to.

### Deliberately not

- People, repertory, supporters and the other pages, and their content, which come in increment 7.
- Running the nightly job on GitHub. In a public repository, GitHub switches scheduled jobs off after 60 days without
  activity ([GitHub](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)),
  and anyone signed in to GitHub can download what they produce
  ([GitHub](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts)).

### Why this shape

Events and classes are what most visitors come for, and the home page is where most visits start. The nightly job
matters because a static site only changes when it is rebuilt, and the design promises that past events retire by
themselves, which also ends the content lead's chore of moving past community performances down the page. The events
and classes come in with their real content, so the event card, the lists and the home page are checked against what
the AG team actually posts. The export and draft preview land here because this is when real work starts going into
Sanity.

### How you know it worked

- An event dated yesterday sits under past events and not under upcoming, after a night when nobody published
  anything.
- A community performance appears on the Collaborate page and not on the Create page.
- A thank-you stays on the home page until its featured-until date, and leaves by itself after it.
- With nothing upcoming, the events pages show the message from site settings rather than an empty list.
- An upcoming show of the company's own with no ticket link says that tickets are coming, and a past, cancelled or
  community event without one does not.
- Google's Rich Results Test, given an event page's code, recognizes it as an event. The preview site is kept out of
  search engines, so the test cannot fetch the page itself.
- The content lead creates an event with a PDF program and its description, pastes text into it from Word and from
  Google Docs, previews it as a draft, and edits the menu, unaided.
- The number of events imported from each kept page matches the walkthrough's count, no event appears twice in
  Sanity, the real event from increment 1 included, and every imported image has alt text or is marked decorative.
- Running the import a second time changes nothing. With a new event added at the top of a copied list, a rerun
  brings in that one event as a new draft and changes nothing else.
- A night's export exists in the company's Cloudflare storage, and importing it into the second dataset brings an
  event back.
- A deliberately failed run of the nightly job reaches both people it should alert.

### Needs from you

- AG team: the current class details and sign-up links, and the second person the nightly job alerts.
- Content lead: thirty minutes to try the new event form and draft preview.
- Content lead: the review of the imported events and classes, their typed-in details and their alt text, with the
  maintainer, roughly an hour (*Inferred*).

## 7. People, repertory, supporters and the remaining pages

### Delivers

- The launch-set pages built here, the pay-or-give page, about, merch and contact, built first. The rest of the
  launch set, the home page and the Create, Collaborate and Connect pages, comes from increment 6.
- The Person, Work and Supporter types.
- The general Page type, with its fixed set of sections, carousel and button among them.
- Pages for the company, performers, guest artists, the Movers program, repertory, supporting AG, becoming a
  collaborator, merch and contact, with performers and the repertory in carousels and background videos on the
  performers and guest artists pages.
- The people, works, supporters and pages the walkthrough kept, imported by the maintainer as unpublished drafts, keyed
  and recorded as in increment 6. The agent drafts their alt text, and the content lead checks it and publishes each
  page once she has reviewed it in the draft preview. A held-back page stays unpublished, and increment 9 gives its
  old address a temporary redirect.
- The pay-or-give page on the new site, at the same web address, authenticgrooves.com/support, so the QR codes already
  printed keep working once the domain moves, with Zeffy's links if increment 8 has landed.
- The merch page, linking to the store through the store link in site settings, and saying that merch is sold at
  shows while that link is empty.
- The contact page, which the old site does not have, showing the contact email and social links from site settings,
  and whatever else the AG team asks for.
- The home page's ways in to giving, merch and contact.
- Repertory videos that load YouTube only when someone presses play, so a page with many videos stays fast.
- The new site's wording about gifts, in Fractured Atlas's standard text, approved by Fractured Atlas before the
  giving pages are published, because the preview site is public. Until then the giving pages carry the wording the
  old site already uses.

### Deliberately not

- Pages and photos left behind in increment 4's walkthrough.
- New photos, which the AG team will add later.
- Embedding the Zeffy store, which waits until after cutover, and then only if the products' photos still show.
- A blog, comments, or anything else the design rules out.

### Why this shape

These pages change less often than events, and they share the same pieces: lists of people, works and supporters,
laid out with the components from increment 5. Building them together keeps those pieces consistent, and bringing in
their real content as they are built means every page is checked with what it will actually say. The launch-set pages
come first, so that whatever runs late is a page cutover does not need.

### How you know it worked

- Every page the walkthrough kept is in Sanity, published or held back, on a page type that carries it.
- The pay-or-give page, opened on a phone at its preview address, leads where each option says. The printed QR code
  reaches it only after cutover, which increment 10 checks.
- In a lab test, the repertory page holding sixteen sample videos stays within the lab limits in the standing
  constraints.
- A keyboard-only pass reaches every link and button on every page, every carousel slide included, with focus visible
  throughout, and nothing on any page moves by itself without a way to pause it.
- The number of people, works and supporters imported from each kept page matches the copy, nothing appears twice in
  Sanity, and every image on the preview site has alt text or is marked decorative, confirmed by the automated scan.

### Needs from you

- Content lead: the ways to pay in person to list on the pay-or-give page.
- Content lead: the new site's wording about gifts, sent to Fractured Atlas at least five business days before the
  giving pages are published.
- AG team: what else the contact page should carry, which the maintainer checks with them during this increment.
- Content lead: the review of the imported pages, and their alt text, with the maintainer, roughly an evening
  (*Inferred*).
- AG team: the company owner and the company member check the pages about them and their work in the draft preview,
  before they are published.

## 8. Tickets and merch on Zeffy

### Delivers

The setup can start now, and campaigns can take money, because Zeffy has accepted the company as it is now, a
prerequisite above ([decision record 0006](../../decisions/0006-zeffys-approval-counts-as-its-yes.md)). The store
waits for the lawyer, and the tickets for the next show that sells them are ready before they go on sale:

- The account the company owner owns, on which the maintainer was already a user with full access by 22 December
  2026, when its bank and identity check said it could accept payments. By 23 December 2026 Zeffy had approved it,
  with a legal name that includes "LLC" and the organization type "Nonprofit organization that cannot emit tax
  receipts".
- Tickets for the next show that sells them, set up on Zeffy by the content lead, unless a venue sells them. Tickets
  can go live before the store.
- A user on the company's Zeffy account, added by the company owner, for each person who takes payments at the door
  or the merch table, each with permission to check guests in from the app on each show's campaign. The maintainer
  helps each of them set up Zeffy's Tap to Pay app on the phone they will carry, which on an iPhone asks for its
  Apple ID, and check-in is tested.
- The merch store, set up by the content lead with the products the AG team keeps, with their sizes, colors and stock,
  after a test with one item that has both a size and a color. If Zeffy keeps stock only for each size or each color,
  each color becomes an item of its own with sizes as its one variant. The store opens once it passes, and once the
  lawyer has answered on merch given for gifts.
- Registrations for classes and programs, where the AG team wants them in place of Google Forms, set up by the
  content lead.
- Tax receipts left off, until the company's own 501(c)(3).
- Zeffy's links in place of the old site's ticket and merch links and on its pay-or-give page, put there by the
  content lead. On the new site, the store link goes into site settings and each ticket link into its event, once
  increments 6 and 7 have built them.
- The WooCommerce shop closed once the store opens, its shop page linking to the new store, so the same stock is never
  sold in two places.

If Zeffy later takes the company only through another organization's 501(c)(3), the AG team decides by its test of
5 November: simple to set up now and simple to switch away from later, with that
organization's agreement in writing. The account is then in that organization's name, the one exception to the
company owning every account. Fractured Atlas cannot be that organization.

If Zeffy later says it cannot take the company, or pauses or closes the account, or the AG team holds off on that
route, the maintainer and the AG team choose an alternative, with Ticket Tailor and Square as the first candidates,
in time for the next show that sells tickets. This increment is then replanned around it.

Either way, gifts keep going through Fractured Atlas, and a show never switches service once its sales have started.

### Deliberately not

- An interim service before Zeffy is in place
  ([decision record 0002](../../decisions/0002-zeffy-without-interim-services.md)).
- Tax receipts in the company's name, or moving gifts off Fractured Atlas. Both wait for the company's own 501(c)(3).
- Zeffy through Fractured Atlas, which Fractured Atlas does not allow.
- Deleting WooCommerce or Tickera. Their records leave with the old site, at cutover.
- Closing the Stripe account.
- Raffles, which Colorado does not license the company to run.
- Any code. Zeffy is set up in its own dashboard.

### Why this shape

Zeffy does not depend on the new site, because the old site can link to it as easily as the new one, so it lands
whenever its setup is done and nothing in the code waits for it. Moving tickets and merch to it takes them off WordPress
plugins before cutover and ends card fees on them. Tickets come before the store because they race the on-sale date,
and the store waits on its stock test and the lawyer. No show uses Tickera, so whatever sells the next show's
tickets has to be ready before they go on sale.

### How you know it worked

- The first payment through Zeffy is the maintainer's own test purchase, with his own card, from a ticket campaign or
  from the store test item with a size and a color, made for the purpose. It is refunded, and the campaign is closed
  or unpublished afterwards, because Zeffy publishes a campaign as soon as its setup is finished
  ([Zeffy](https://support.zeffy.com/understanding-campaign-visibility-and-privacy-38obv)).
- A test ticket bought on one phone appears on the door list and scans as checked in on the door phone. It is refunded
  afterwards, and its fees, and any Zeffy tip, are written off as the cost of the test.
- The test item shows whether Zeffy keeps stock for each size and color pair, and the Done entry records the answer.
- The store shows each product's sizes and colors, and an option with no stock left cannot be bought.
- A Tap to Pay sale of a store item lowers the same stock as an online sale.
- The door phone takes a test card payment by tap, and it shows up in Zeffy's dashboard.
- No payment produces a tax receipt in the company's name.
- The old site's pay-or-give page leads to Zeffy for tickets and merch.
- The WooCommerce shop is closed, and its shop page links to the new store.
- The account's organization information still shows the legal name with "LLC", the type "Nonprofit organization
  that cannot emit tax receipts" and Zeffy's approval, and the Done entry notes the date it was read.
- On the alternative path, the Done entry records the alternative chosen and why, and the replanned increment carries
  its own checks.

### Needs from you

- AG team: the lawyer's answers on merch given for gifts, and on Colorado registration and sales tax (design open
  questions 8 and 9), before the store opens and before the next merch table.
- Content lead: the list of products to carry over, the tickets and the store set up in Zeffy, and the old site's
  links pointed at them.
- Content lead: a count of the merch in stock, by size and color, roughly an evening (*Inferred*).
- Company owner: a Zeffy user for each person who takes payments at the door or the merch table.
- AG team: a door phone that passes the setup checks of Zeffy's Tap to Pay app: an iPhone XS or later on iOS 17 or
  newer, or a recent Android phone, and not a tablet.
- Maintainer: his own card for the first test purchase, which is refunded.
- AG team: who sells the tickets for Collections, and when they go on sale (design open question 5).
- AG team and maintainer: if it comes to it, the research and the choice of an alternative.

## 9. Ready for cutover

### Delivers

- The last pass over the old site: the maintainer compares it with the freeze copy, using the dates WordPress's
  public lists give each page and file, and brings across whatever changed, with photos from their original uploads.
  A change goes in as a new draft over any item nobody has edited in Sanity, an item changed on both sides is listed
  for the content lead to settle, and any address made since the freeze, such as a new event page, joins the address
  list. The Done entry lists the changes.
- The address list's new-home column complete, pages left behind included, and each old web address with where it
  leads committed to the repository, without the walkthrough's notes.
- The redirect file, written by the build from those addresses and from what is published: a permanent (301) redirect
  for each address that moves, stated as 301 in each rule, because Cloudflare's redirect file otherwise defaults to a
  temporary one ([Cloudflare](https://developers.cloudflare.com/pages/configuration/redirects/)); a temporary (302)
  redirect for a held-back page until it is published; and no rule for an address the new site keeps, such as
  /support/. Pages go to their new pages, products and product categories to the merch page, events to their new page
  or the Create or Collaborate page, ticket templates to the Create page, PDF programs to their new home, and pages
  left behind to the nearest new page. Addresses end in a slash, as WordPress's do. www goes to the bare domain
  through a Cloudflare redirect rule, which the redirect file cannot do.
- A second Cloudflare redirect rule, written down and ready to switch on at cutover, that sends every address on
  redesign.authenticgrooves.com to the same page on authenticgrooves.com: temporary (302) during the rollback window
  and permanent (301) after it, with redesign.authenticgrooves.com left attached to the site so the rule can act
  before the site does. The header rule for redesign.authenticgrooves.com and the new-site banner come off with it.
- A note, for the maintainer to decide in the Done entry, on whether the old addresses' redirects are also temporary
  during the rollback window, because a browser can remember a permanent redirect after a rollback
  ([RFC 9110](https://www.rfc-editor.org/rfc/rfc9110#section-15.4.2)).
- An automated check, run against redesign.authenticgrooves.com, or with a descriptive User-Agent at the workers.dev
  address, where Cloudflare's browser check turns away some default user agents, that every row of the address list
  answers as it should: a 301 to a page that loads for an address that moves, a 302 for a held-back page, and the
  page itself for an address the new site keeps.
- The WooCommerce checkout closed a few days before the cutover date, if Zeffy's store has not replaced it already,
  so every open order is sent before the switch.
- An accessibility audit of every page: the automated scan, a keyboard-only pass, and a screen reader pass on a phone.
- A lab test of the main pages at 360 px, against the limits in the standing constraints.
- The cutover and rollback steps, written down and rehearsed on a throwaway web address on the domain, such as
  test.authenticgrooves.com, which increment 1's header rules already cover. Cutover attaches the new site to the
  bare domain and www and switches the redesign rule on. Rolling back removes the new site again, switches the
  redesign rule off and restores the old server's records, their values written down beforehand, www's IPv6 record
  included. The rehearsal proves the switching steps, including that the redesign rule acts while
  redesign.authenticgrooves.com stays attached. WordPress itself can only be checked at its own address (*Inferred*).
- A written export checklist for the maintainer: what to export from WordPress, how to take the final backup of the
  WordPress files and database, and where each goes.
- The caching time on every record for the bare domain and www, www's IPv6 record included, lowered to five minutes
  at least a day before the cutover date (*Inferred*).
- Fractured Atlas's approval of the new site's wording about gifts.
- A phone check that the content lead, the company owner and the maintainer each do on their own phone before
  agreeing: find the next show and its ticket link, open the pay-or-give page at its preview address and follow each
  option, find a class and how to sign up, read the about page, and check their own content reads right.
- Written agreement to cut over from all three.

### Deliberately not

- Any change to what authenticgrooves.com points at.
- A cutover in the final week of any show's ticket sales or registrations, whoever takes them, so none from 3 to
  10 January 2027.
- A cutover with any launch-set page unpublished.

### Why this shape

Everything that could make cutover go wrong gets checked while the old site is still the live one, so nothing has to
be fixed under pressure.

### How you know it worked

- The redirect check passes for every row of the address list.
- After the last pass, no page, event or photo appears twice in Sanity, the preview site shows no sample entries, and
  every launch-set page is published.
- The audit finds no WCAG 2.2 AA failure that is still unfixed.
- The rehearsal on the throwaway address switches and rolls back within an hour (*Inferred*).
- Fractured Atlas's approval is in writing.
- The three agreements are recorded in the Done entry, with their dates.

### Needs from you

- AG team: the cutover date, after Previews & Pairings and away from the final week of any show's ticket sales or
  registrations.
- Content lead, company owner and maintainer: the phone check and the agreement.

## 10. Cutover

### Delivers

- As the first step of the switch, the old site's shop pages put into WooCommerce's coming-soon mode, so nobody whose
  internet provider still has the old address can order there. Rolling back turns it off again.
- authenticgrooves.com and www serving the new site, with the old web addresses redirecting.
- The new sitemap submitted to Google Search Console.
- Once the old records' caching time has passed, the maintainer's exports of order histories, attendee lists and form
  entries from WordPress onto his own computer, beside a final backup of the WordPress files and database, in the
  folder the agent never reads, with the one backup copy of both given to the company owner. He follows the checklist
  from increment 9 and reaches the old site's admin through a hosts-file entry on his own computer.
- redesign.authenticgrooves.com redirecting temporarily to the same page on authenticgrooves.com, through the rule
  from increment 9, its header rule and the new-site banner removed. The workers.dev addresses stay, kept out of
  search engines.
- The droplet left running and untouched as the rollback window, for about a week, ending at least a week before the
  certificate it last renewed expires.

### Deliberately not

- Deleting or cancelling anything.
- Making the old site browsable at another web address. WordPress builds its links from its configured address, so it
  cannot be browsed properly at any other one.

### Why this shape

Cutover and rollback each take a few rehearsed changes in one Cloudflare dashboard, so cutover gets an increment of its
own with nothing else riding on it. Keeping the droplet for a week means the switch can still be undone. The exports
come straight after the switch, because once visitors no longer reach the old site it stops taking orders, so the
exports are complete (*Inferred*). That leaves the retirement in increment 11 as a short checklist.

### How you know it worked

- authenticgrooves.com and www load the new site over HTTPS, on a phone and on a desktop.
- Old web addresses from social media posts and printed QR codes land on the right new pages, and a link to a page
  on redesign.authenticgrooves.com lands on the same page at authenticgrooves.com.
- With his own card, the maintainer buys a ticket from the live site if one is on sale, and a merch item if the store
  is open, and refunds them, writing off their fees as the cost of the test. Every link for giving leads to its page.
- Web Analytics counts visits to the live site.
- The maintainer confirms the exports and the backup open from his computer, and the company owner confirms her copy
  opens. The agent never sees them.

### Needs from you

- Maintainer: approval at the moment of the change, and his time straight after it for the exports and the backup.
- Maintainer: a Google account, with one other person added, to own the site in Search Console.
- Company owner: a safe place for the backup copy.
- AG team: someone to try the live site on the day.

## 11. Old site retired

### Delivers

Once the rollback window has closed, with nothing needing rolling back:

- The Elementor Pro and Tickera renewals cancelled by the maintainer.
- The Stripe and PayPal keys and webhooks the old plugins used, revoked by the maintainer.
- The redesign.authenticgrooves.com redirect made permanent (301).
- The droplet deleted, which takes WordPress and Tickera with it.
- The DigitalOcean DNS zone removed.
- The domain's registration transferred from GoDaddy to Cloudflare Registrar by the maintainer, after unlocking it at
  GoDaddy, whose transfer steps also turn off its domain privacy and any Domain Protection
  ([GoDaddy](https://www.godaddy.com/help/transfer-my-domain-away-from-godaddy-3560)), and the GoDaddy account closed
  once the transfer completes.

### Deliberately not

- Retiring Fractured Atlas, which stays the route for tax-deductible gifts until the company's own 501(c)(3).
- Closing the Stripe account, which is the AG team's call.

### Why this shape

Nothing gets deleted while a rollback might still need it. The records about people and the final backup were taken
at cutover, so retiring the old site is a short checklist. The registration moves last, to keep the run-up to cutover
quiet, and it can only move once the domain's DNS is active on Cloudflare, which increment 3 made true.

### How you know it worked

- DigitalOcean's next bill carries only part of a month for the droplet, and the bill after that carries none.
- Neither the Elementor Pro nor the Tickera renewal gets charged.
- Stripe's dashboard shows none of the old plugins' keys or webhooks still active.
- A public lookup shows Cloudflare as the domain's registrar, with the registration a year longer than before, because
  most transfers add a year
  ([Cloudflare](https://developers.cloudflare.com/registrar/get-started/transfer-domain-to-cloudflare/)).
- After a month of real visits, Web Analytics shows at least 75% of page views within the Core Web Vitals thresholds.

### Needs from you

- Maintainer: approval for each deletion, and the GoDaddy login, to unlock the domain and get its transfer code. With
  Domain Protection, the transfer also asks for a one-time code, as the nameserver change did in increment 3.
- Maintainer: a payment method on the company's Cloudflare account, and no change to the registrant's name,
  organization or email in the 60 days before the transfer, because such a change starts a 60-day lock on transfers
  ([Cloudflare](https://developers.cloudflare.com/registrar/get-started/transfer-domain-to-cloudflare/)).

## 12. Email at the domain

### Delivers

- Cloudflare Email Routing, forwarding an address such as hello@authenticgrooves.com to the Gmail inbox, if the AG
  team chooses it.

### Deliberately not

- Google Workspace for Nonprofits mailboxes, which need the company's own 501(c)(3)
  ([Google](https://support.google.com/nonprofits/answer/3215869)) and belong to that epic.
- Closing the Gmail account, which keeps working while people switch.

### Why this shape

Forwarding depends only on DNS being on Cloudflare and on the AG team's decision, so it can land any time after
increment 3. If it lands before increment 11, its records also have to leave room for whatever mail the old site still
sends (*Inferred*). If nobody has chosen by cutover, it moves to an epic of its own.

### How you know it worked

- A message from an outside account to the new address arrives in the Gmail inbox.

### Needs from you

- AG team: the choice (design open question 1).
