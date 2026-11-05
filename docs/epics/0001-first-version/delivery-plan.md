# Delivery plan: first version

Status: Proposed

The epic replaces the WordPress site at authenticgrooves.com with the site [docs/design.md](../../design.md)
describes. The new site is built while the old one keeps running, and the two are not meant to overlap for long.
Cutover follows as soon as the content lead, the company owner and the maintainer agree the new site is ready.

At the AG team's meeting on 5 November 2026, the maintainer set a goal of a new site ready and working by December
2026, and the AG team's first thought was to have it live for Previews & Pairings on 9 and 10 January 2027. The
maintainer suggests a cut-off of Friday 18 December 2026, for the AG team to agree by Friday 20 November 2026. If the
site cannot cut over by the cut-off, the show runs on the old site and cutover follows it.

Moving to the company's own 501(c)(3), once it arrives, is not part of this epic. It gets an epic of its own, and the
design describes what changes then ([decision record 0001](../../decisions/0001-not-yet-a-501c3.md)).

Each "Needs from you" item starts with the person it asks: the maintainer, the content lead, the company owner, or the
AG team, which means all three people who edit the site. Anyone looking for their own tasks can search for their role.
The agent means the AI agent the maintainer builds with. Create, Collaborate and Connect are the three parts of the
site's Happenings menu: the company's own shows, its community performances, and its classes.

## Increments

- [ ] 1. One real event, end to end
- [ ] 2. Money off the old site
- [ ] 3. DNS on Cloudflare
- [ ] 4. Old content copied
- [ ] 5. The look
- [ ] 6. Events, classes and the home page
- [ ] 7. People, repertory, supporters and the remaining pages
- [ ] 8. Content moved into Sanity
- [ ] 9. Ready for cutover
- [ ] 10. Cutover
- [ ] 11. Old site retired
- [ ] 12. Email at the domain

Increments 2, 3 and 4 can run alongside the code increments, and are best started in November so that nothing waits
on them in December. Increment 12 can land any time after increment 3, once the AG team has chosen.

## Prerequisites

Checked on 2 November 2026, and updated after the AG team's meeting on 5 November 2026.

| Prerequisite | Needed by | State |
|---|---|---|
| Git | 1 | Installed, version 2.52.0 |
| Node.js and npm | 1 | Installed, Node 24.12.0 and npm 11.6.2 |
| This repository's commit email set to the GitHub noreply address | 1 | Done |
| The AG team agrees to publish the code under the MIT License | 1 | Agreed on 5 November 2026. The company's legal name for the copyright line is still to come (design open question 2) |
| A GitHub organization for Authentic: Grooves, with two owners | 1 | Not created. The maintainer told the AG team he would create it, and a second owner comes from the AG team |
| A public repository in that organization, with push protection and private vulnerability reporting turned on | 1 | Not created. Push protection is off by default for a repository |
| A Cloudflare account belonging to the company, with the maintainer as administrator and a second person. It will hold the site, the domain's DNS and, later, its registration | 1 | Not created |
| A Sanity account and project | 1 | Not created |
| A second person who can get into each account: GitHub, Cloudflare, Sanity, Zeffy, the interim services and payment apps, GoDaddy and Google Search Console | 1, 2, 3, 10 | Not decided. Design open question 7 |
| The maintainer deletes unused Tickera check-in keys, in Tickera's settings in WordPress. The keys let an app read ticket buyers' details | Now | Not done |
| The content lead checks the donate buttons on the old site's Why Support AG page, so that only one leading to Fractured Atlas says tax-deductible | Now | Not done |
| The AG team's free Zeffy account, and Zeffy's answer on taking the company as an LLC | 2 | The company owner is opening it, to report back by Friday 20 November 2026. Design open question 6 |
| The AG team's agreement to the cut-off | 2 | Suggested by the maintainer: Friday 18 December 2026, for agreement by Friday 20 November 2026. Design open question 10 |
| The lawyer's answers on merch given for gifts, and on Colorado registration and sales tax | 2 | Not asked. Needed before the store opens and before Previews & Pairings. Design open questions 8 and 9 |
| Access to the Stripe and PayPal dashboards | 2, 11 | Not checked |
| The GoDaddy login for the domain works | 3, 11 | Not checked. Check it early, because increment 3 cannot start without it |
| The full DNS zone as DigitalOcean lists it | 3 | Not exported. Public lookups show A records for the bare domain and www, and an IPv6 (AAAA) record for www, all pointing at the droplet |
| DNSSEC off for the domain | 3 | Off. The registry reports no signed delegation |
| The content lead's freeze date | 4 | Not set. She hoped to finish her updates over the weekend after the meeting, and the maintainer offered up to two weeks, so no later than Friday 20 November 2026 |
| WordPress administrator access | 4, 10 | The maintainer has it |
| A folder on the maintainer's computer, outside this repository, for the copied content, the photo archive, the pages left behind, the records about people and the final backup, with its one backup copy held by the company owner | 4, 10 | Not set up |
| Fractured Atlas's approval of the new site's wording about gifts | 9 | Due at least five business days before cutover: sent by Friday 11 December 2026 for an 18 December cutover |

## If something never arrives

- If Zeffy will not take the company yet, or has not answered when the tickets for Previews & Pairings go on sale,
  Ticket Tailor sells tickets, Square Online sells merch, Square's app takes payments in person, and gifts keep going
  through Fractured Atlas, until Zeffy says yes or the company's own 501(c)(3) makes it possible.
- If Square Online's free plan cannot stop a sold-out size from being bought, merch waits for Zeffy, or the content
  lead counts stock by hand.
- If the content lead's Sanity test in increment 1 fails, EmDash gets the same test on the same Astro site within a
  week, and cutover moves past Previews & Pairings.
- If the new site is not ready to cut over by the cut-off date, Previews & Pairings runs on the old site and cutover
  follows the show. If the show's tickets sell through Tickera, cutover follows the show whatever else is ready.
- If the freeze date slips, the maintainer copies the old site when increment 8 starts, and the last pass in
  increment 9 catches anything changed after that.
- If Fractured Atlas has not approved the new wording about gifts by cutover, the new site keeps the wording the old
  site already uses until it has (*Inferred*: that wording was approved when it went up).
- If email is still undecided at cutover, increment 12 moves to an epic of its own and this epic closes without it.

## Standing constraints

- One branch per increment, in this checkout. The agent shows each commit message before committing and pushes only
  when asked.
- Previews & Pairings never depends on the new site.
- The old site keeps running, and the AG team keeps editing it as usual until the content lead's freeze date. After
  that it gets only urgent changes, which the maintainer's last pass carries across, so nothing is entered twice.
  Before cutover it otherwise changes only through the steps in this epic: the pay-or-give page, the links to the new
  payment services and the WooCommerce shop closing, all in increment 2, the DNS move in increment 3, and deleting
  unused Tickera check-in keys.
- No records about people enter this repository or the agent's workspace: orders, attendee lists, donor records,
  sign-ups and form entries. The maintainer exports them straight onto his own computer, outside this repository, and
  the company owner holds the one backup copy.
- Until the company's own 501(c)(3) arrives, no tax receipt goes out in the company's name. The site calls a gift
  tax-deductible only when it goes through Fractured Atlas, in Fractured Atlas's approved wording.
- The repository is public. Credentials live in each service's own settings, or in a git-ignored file on the
  maintainer's computer, and never in a file the repository tracks. Every diff is read for secrets before it is
  committed.
- The build reads published content only, and the token that can read drafts lives only with the draft preview.
- The preview site lives at the web address Cloudflare gives it, kept out of search engines by a header rule that
  applies to that address alone, so the rule never follows the site onto authenticgrooves.com.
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
  required alt text, and ticket link.
- Sanity Studio hosted by Sanity, with the content lead, the company owner, the company member and the maintainer able
  to sign in.
- The preview site: the site, built by Cloudflare from the repository and served at the web address Cloudflare gives
  it, listing upcoming events with a page for each, and kept out of search engines by a header rule for that address
  alone.
- A rebuild whenever something is published in Sanity, through a webhook that calls a Cloudflare deploy hook. Sanity's
  free plan allows two webhooks ([Sanity pricing](https://www.sanity.io/pricing)), and this uses one. The deploy hook's
  web address is itself a credential, so it lives in Sanity's settings and nowhere in the repository. The build reads
  published content only.
- A first automated check, run on every push, that builds the site from sample content and confirms an event's
  title, date, venue and ticket link appear as text on its page.
- A "This repository" section in `AGENTS.md`, and instructions in the README for running the site and its checks.

### Deliberately not

- The real look. Pages use the palette and system fonts and nothing more.
- Any content type besides events, the home page, or any page besides the event list and the event pages.
- Past events, featured events, PDF programs, the cancelled box and draft preview.
- Any change to the old site or the domain.
- A GitHub workflow started by the webhook. It would need a token able to change the code, stored where every Sanity
  administrator can read it.

### Why this shape

One real event goes through every layer at once: Sanity, the repository, Cloudflare's build and the published page.
It also tests the design's biggest risk first, which is whether the content lead finds Sanity Studio easier than
Elementor. If she does not, EmDash gets the same test on the same Astro site within a week, and cutover moves past
Previews & Pairings.

### How you know it worked

- The content lead publishes a real upcoming event in Sanity Studio while the maintainer watches without helping. It
  takes her under fifteen minutes, and whatever she stumbled on is written down.
- Part of the event's description is pasted from her own Word document, and the Done entry notes which Word she used
  and whether its bold and italics survived.
- A draft saved in Studio stays off the preview site until it is published.
- Within a few minutes of publishing, the event appears on the preview site, and it reads properly on her own phone.
- The maintainer changes the event's title in Sanity and sees the new title on the preview site after the rebuild.
- The preview site's responses carry the header that keeps search engines away.
- The automated check passes on GitHub.
- A deliberately broken build leaves the previous version of the preview site live (*Inferred*: Cloudflare's
  documentation implies this without stating it, so it gets confirmed here).

### Needs from you

- Maintainer: the prerequisites marked for increment 1. The AG team agreed to the license on 5 November 2026, so the
  first push waits only on the organization and the repository.
- Maintainer: the company's Cloudflare account, with you as administrator and a second person who can get in.
- Content lead: forty-five minutes, with a real upcoming event, its flyer and a paragraph about it written in Word,
  once the maintainer says the code is pushed.
- Maintainer: approval before the agent creates the Cloudflare project, the Sanity project and the webhook.

## 2. Money off the old site

### Delivers

- Zeffy's answer, from the free Zeffy account the company owner opens, with the company described accurately as an
  LLC working toward 501(c)(3) status and bank details entered only into Zeffy: yes as the company is now, yes only
  through another organization's 501(c)(3), or not until the company has its own.
- The pay-or-give page on the old site, at authenticgrooves.com/support, made from its Why Support AG page by the
  content lead: every way to buy a ticket, buy merch or give, with a QR code for print. Only the button leading to
  Fractured Atlas says tax-deductible, and any wording that mentions Fractured Atlas has Fractured Atlas's approval
  first.
- If Zeffy says yes as the company is now:
  - the account verified, with the maintainer added as a user;
  - the merch store, set up by the content lead with the products the AG team keeps, with their sizes, colors and
    stock;
  - Zeffy's Tap to Pay app on the phone that works the door and the merch table, set up by the maintainer, with
    check-in tested;
  - tickets for the next show on Zeffy, Previews & Pairings included if its tickets are not already on sale
    elsewhere;
  - tax receipts left off, until the company's own 501(c)(3).
- If Zeffy says yes only through another organization's 501(c)(3), the AG team decides by its test of 5 November,
  simple to set up now and simple to switch away from later, with that organization's agreement in writing. Fractured
  Atlas cannot be that organization. The interim services carry the money until the AG team has decided.
- If Zeffy says no, or has not answered when tickets have to go on sale:
  - tickets through Ticket Tailor, with its door list and check-in app on the door phone;
  - merch through Square Online, once a test shows its free plan stops a sold-out size from being bought;
  - payments in person through Square's free app;
  - each account opened by the company owner in the company's name, with the maintainer and one other person added.
- Either way:
  - gifts keep going through Fractured Atlas;
  - the old site's ticket and merch links point at the new services, and its WooCommerce shop closes once the new
    store opens, its shop page carrying a link to the new store, both done by the content lead, so the same stock is
    never sold in two places;
  - Previews & Pairings sells on whichever service is chosen, without switching once sales have started;
  - nothing sells through WordPress by cutover.

### Deliberately not

- Tax receipts in the company's name, or moving gifts off Fractured Atlas. Both wait for the company's own 501(c)(3).
- Zeffy through Fractured Atlas, which Fractured Atlas does not allow.
- Deleting WooCommerce or Tickera. Their records leave with the old site, at cutover.
- Closing the Stripe account.
- Raffles, which Colorado does not license the company to run.
- Any code. Each service is set up in its own dashboard.

### Why this shape

The payment services do not depend on the new site, because the old site can link to them as easily as the new one.
Moving them first takes the money off WordPress plugins before cutover and, if Zeffy takes the company, ends card fees
on tickets and merch. The pay-or-give page comes first because the flyers for Previews & Pairings will carry its QR
code, and whatever sells that show's tickets has to be ready before they go on sale.

### How you know it worked

- The QR code, scanned with a phone, opens authenticgrooves.com/support on the old site, and every option on it works.
- A test ticket bought on one phone appears on the door list and scans as checked in on the door phone. It is refunded
  afterwards, and its fees, and any Zeffy tip, are written off as the cost of the test.
- The store shows each product's sizes and colors, and a size and color pair with no stock left cannot be bought. On
  Square Online's free plan, this is the test that decides whether Square sells the merch.
- The door phone takes a test card payment by tap, through Zeffy or Square, and it shows up in the dashboard.
- No payment produces a tax receipt in the company's name.
- The maintainer has counted, in Stripe's dashboard, how many donations repeat every month through the Stripe donation
  link, without copying any donor's details.
- The WooCommerce shop is closed, and its shop page links to the new store.

### Needs from you

- Company owner: the free Zeffy account and Zeffy's answer, by Friday 20 November 2026 (design open question 6), and,
  if Zeffy says yes, the EIN and bank account entered straight into Zeffy.
- Company owner: if Zeffy says no, the interim accounts, opened in the company's name.
- AG team: answers on Previews & Pairings and on Fractured Atlas (design open questions 5 and 4), and agreement to the
  cut-off (design open question 10), by Friday 20 November 2026.
- AG team: the lawyer's answers on merch given for gifts, and on Colorado registration and sales tax (design open
  questions 8 and 9), before the store opens and before Previews & Pairings.
- Content lead: the pay-or-give page, with its wording sent to Fractured Atlas at least five business days before it
  goes up, the list of products to carry over, with stock counts, and the old site's new links.
- AG team: a door phone that passes the setup checks of whichever app takes the payments. For Zeffy that means an
  iPhone XS or later, or a recent Android phone.
- Maintainer: the count of repeating Stripe donations.

## 3. DNS on Cloudflare

### Delivers

- The domain's DNS served by Cloudflare's free plan, in the company's Cloudflare account, with every record copied
  exactly from DigitalOcean's zone and the nameservers changed at GoDaddy. "Proxy imported DNS records" is cleared
  during the import, because Cloudflare otherwise routes the old site through its proxy by default
  ([Cloudflare](https://developers.cloudflare.com/dns/manage-dns-records/how-to/import-and-export/)).
- Cloudflare Web Analytics on the old site, if the maintainer chooses to route it through Cloudflare's proxy.

### Deliberately not

- Cutover. authenticgrooves.com and www still point at the droplet.
- A web address on the domain for the preview site, which stays at the address Cloudflare gives it.
- A Web Analytics snippet in WordPress, which would be one more change to the old site.
- Moving the registration away from GoDaddy, which waits for increment 11.
- Any mail record. The old site may send ticket and order emails from the domain, and a strict SPF or DMARC record
  could block them (*Inferred*). Mail records wait for increment 12.

### Why this shape

It takes DigitalOcean out of the domain's path before anything depends on that, it turns the eventual cutover into a
few changes in one Cloudflare dashboard, and it lets the registration move later, which Cloudflare allows only once
the domain's DNS is active there. Doing it in November leaves time for surprises before December. If the old site is
routed through the proxy, its visits from this point test the design's guess that most visitors use phones.

### How you know it worked

- A public lookup shows Cloudflare's nameservers for authenticgrooves.com.
- The old site loads exactly as before at authenticgrooves.com and www, including its checkout and the WordPress
  admin.
- If the old site is proxied, a week of its visits in Web Analytics shows the split between phones and desktops.
- If the old site is proxied, its security certificate renews as normal before 18 January 2027, when the current one
  expires. Let's Encrypt no longer sends warning emails, so the maintainer checks the date
  ([Let's Encrypt](https://letsencrypt.org/2025/01/22/ending-expiration-emails/)).

### Needs from you

- Maintainer: the GoDaddy login, and the full zone exported from DigitalOcean's control panel. GoDaddy's steps for
  changing nameservers list no unlock ([GoDaddy](https://www.godaddy.com/help/change-my-domain-nameservers-664)),
  though the domain carries registrar locks. If the domain has GoDaddy's Domain Protection, the change also asks for a
  one-time code, from two-step verification if that has been on for at least 24 hours, and otherwise sent to the
  GoDaddy account's email address.
- Maintainer: a decision on the old site. Routing it through Cloudflare's proxy adds analytics and some protection
  without touching WordPress, but puts Cloudflare between visitors and WordPress, where a wrong setting can break the
  admin, the checkout or the certificate renewal (*Inferred*). Leaving it as DNS only changes nothing and gives no
  phone-or-desktop answer before cutover.
- Maintainer: two quiet days with no ticket sale closing, because GoDaddy says a nameserver change can take up to
  48 hours to reach everyone ([GoDaddy](https://www.godaddy.com/help/change-my-domain-nameservers-664)).

## 4. Old content copied

### Delivers

- On the content lead's freeze date, a copy of the old site's public content, taken from the website as visitors see
  it and from the lists of pages, media and products that WordPress publishes for other software to read: the text and
  HTML of every page, the product list and the media list.
- The media library's originals, downloaded by the maintainer from its year and month folders only.
- The photos sorted in two: those used on any public page, background images included, which can be imported, and
  the rest, which go into the archive and are not imported.
- A list of every web address in the old sitemap's pages, products, product categories, Tickera events and ticket
  templates, plus one for each PDF program, with a column for its new home. It becomes the redirect map in increment 9.
- All of it on the maintainer's computer, outside this repository.

### Deliberately not

- Anything from the folders plugins keep beside the media library, which can hold form attachments and order files.
- Author pages and Tickera's key entries, which get no row and no redirect.
- Deciding which pages come across. The maintainer goes through them with the AG team in increment 8.
- Entering anything into Sanity, which waits for increment 8.

### Why this shape

A freeze date gives the copy a known starting point, and the AG team asked for unused photos to be cleaned out rather
than carried over. Deciding which pages come across waits for increment 8, when every page type exists and the AG team
can decide page by page with the maintainer.

### How you know it worked

- The address list has as many rows as the old sitemap's covered addresses and PDF programs on the freeze date. On
  2 November that was 64 addresses and 3 public PDFs.
- Every photo in the download is on exactly one side of the split: kept for import, or archived.
- The repository's history contains none of the copied content or media.

### Needs from you

- Content lead: the freeze date, no later than Friday 20 November 2026.
- Maintainer: the media download.

## 5. The look

### Delivers

- Web fonts chosen by comparing candidates side by side against the current site: a wide, friendly sans-serif for
  text and headings, and Cormorant italic for flourishes, all openly licensed and served from the site.
- The palette, type sizes and spacing, each defined once and used by name.
- The site's components, designed for 360 px first: the header with the logo and a menu that stays within reach on a
  phone, the footer, the pill buttons, the event card, the page header, the short list of what is coming up, the
  carousel, and the background video with its pause button, served so that an iPhone can play it.
- Two or three designs for the home page, for the content lead and the company owner to choose between. The other
  pages follow the one they choose.
- Colors that stay the same when a visitor's device is in dark mode, with the page declaring itself light-only.
- A style sample page on the preview site showing all of it, beside screenshots of the current site.
- The event pages from increment 1, in the new look.

### Deliberately not

- New content types or pages.
- Photography or illustration beyond what the sample needs.
- A redrawn logo. The best existing file is used.
- A dark version of the colors.
- Alternative designs for pages other than the home page, which wait until after cutover.

### Why this shape

The look is agreed before many pages exist, so each page is built once. This is also where the AG team sees their
identity carried over, and can object while changing course is cheap. They asked for upcoming events to be easier to
see on a phone, and choosing between real designs is easier than describing one.

### How you know it worked

- The content lead and the company owner pick a home page design and approve the style sample.
- Every text and background pair in use reaches 4.5:1 contrast, checked by the automated scan.
- In a lab test at 360 px, the sample page, background video included, stays within the lab limits in the standing
  constraints and loads no font from another site.
- The background video plays on an iPhone, stops when its pause button is pressed, and does not play at all when the
  device asks for less motion.
- Moving through the sample page with only a keyboard, the item in focus is never entirely hidden behind the header.
- On a phone, with each browser's own darkening setting switched on, Samsung Internet's included, the sample page
  keeps its own colors (*Inferred*: some browsers may still darken it).

### Needs from you

- AG team: the answer on the logo (design open question 3).
- AG team: the original files of the background videos, from whoever made them or runs the company's YouTube channel.
- Content lead and company owner: an hour each to choose a design and review the style sample.

## 6. Events, classes and the home page

### Delivers

- The full Event type from the design: its kind, either the company's own show, listed under Create, or a community
  performance, listed under Collaborate; end time; summary; price in words; PDF program with its description;
  cancelled box; the date until which it stays featured on the home page; a ticket link that can point at Zeffy, an
  interim service or a venue; and an optional thank-you message and photos for after it happens.
- The Create and Collaborate pages: upcoming events first, then past ones as a record, newest first, decided by the
  date in Denver. When nothing is coming up, they show the message from site settings.
- A small scheduled job on Cloudflare that rebuilds the site every night, so a past event leaves the upcoming list even
  when nobody publishes, and exports the content to private storage in the company's Cloudflare account. Its schedule
  runs on UTC, so it is set to run after midnight in Denver. A failed run alerts the maintainer and one other person.
- A second, empty Sanity dataset for restore tests. A dataset is Sanity's name for one complete copy of the content,
  and the free plan allows two.
- Draft preview: a page rendered on request that shows editors their unpublished changes, reading drafts with a token
  kept in Cloudflare's settings and nowhere else.
- Structured event data on every event page.
- The Class or program type, listed on the Connect page, with the company class and the Authentic: Movers Program
  entered, each with its sign-up link to a Zeffy registration or a Google Form.
- Site settings: menu, footer, contact email, social links, tagline, announcement banner, and the message shown when
  nothing is coming up.
- The home page: what is coming up near the top, featured events and thank-yous until their dates, the tagline, the
  background video, and ways in to tickets, classes, giving and merch.

### Deliberately not

- People, repertory, supporters and the other pages.
- Old content, apart from the company class, the Authentic: Movers Program and whatever events are current.
- Running the nightly job on GitHub. In a public repository, GitHub switches scheduled jobs off after 60 days without
  activity ([GitHub](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)),
  and anyone signed in to GitHub can download what they produce
  ([GitHub](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts)).

### Why this shape

Events and classes are what most visitors come for, and the home page is where most visits start. The nightly job
matters because a static site only changes when it is rebuilt, and the design promises that past events retire by
themselves, which also ends the content lead's chore of moving past community performances down the page. The export
and draft preview land here because this is when the content lead starts putting real work into Sanity.

### How you know it worked

- An event dated yesterday sits under past events and not under upcoming, after a night when nobody published
  anything.
- A community performance appears on the Collaborate page and not on the Create page.
- A thank-you stays on the home page until its featured-until date, and leaves by itself after it.
- With nothing upcoming, the events pages show the message from site settings rather than an empty list.
- Google's Rich Results Test, given an event page's code, recognizes it as an event. The preview site is kept out of
  search engines, so the test cannot fetch the page itself.
- The content lead creates an event with a PDF program and its description, pastes text into it from Word and from
  Google Docs, previews it as a draft, and edits the menu, unaided.
- A night's export exists in the company's Cloudflare storage, and importing it into the second dataset brings an
  event back.
- A deliberately failed run of the nightly job reaches both people it should alert.

### Needs from you

- AG team: the current class details and sign-up links.
- Content lead: thirty minutes to try the new event form and draft preview.

## 7. People, repertory, supporters and the remaining pages

### Delivers

- The Person, Work and Supporter types.
- The general Page type, with its fixed set of sections, carousel and button among them.
- Pages for the company, performers, guest artists, the Movers program, repertory, supporting AG, becoming a
  collaborator, merch and contact, built against sample entries, with performers and the repertory in carousels and
  background videos on the performers and guest artists pages.
- The pay-or-give page on the new site, at the same web address, authenticgrooves.com/support, so the QR codes already
  printed keep working.
- The merch page, linking to the store.
- The contact page, which the old site does not have, showing the contact email and social links from site settings,
  and whatever else the AG team asks for.
- Repertory videos that load YouTube only when someone presses play, so a page with many videos stays fast.
- The new site's wording about gifts, in Fractured Atlas's standard text, sent to Fractured Atlas for approval.

### Deliberately not

- The old content itself. Each page is built against a few sample entries.
- New photos, which the AG team will add later.
- Embedding the Zeffy store, which waits until after cutover, and then only if the products' photos still show.
- A blog, comments, or anything else the design rules out.

### Why this shape

These pages change less often than events, and they share the same pieces: lists of people, works and supporters,
laid out with the components from increment 5. Building them together keeps those pieces consistent. The pay-or-give
page replaces the Linktree page the AG team found simplest at a recent festival.

### How you know it worked

- Every old page has a page type that could carry it, whether or not the AG team keeps it in increment 8.
- The QR code, scanned with a phone, opens the pay-or-give page on the preview site, and every option on it leads where
  it says.
- In a lab test, the repertory page holding sixteen sample videos stays within the lab limits in the standing
  constraints.
- A keyboard-only pass reaches every link and button on every page, every carousel slide included, with focus visible
  throughout, and nothing on any page moves by itself without a way to pause it.

### Needs from you

- Content lead: the ways to pay in person to list on the pay-or-give page.
- Content lead: the new site's wording about gifts, sent to Fractured Atlas at least five business days before
  cutover, so by Friday 11 December 2026 for an 18 December cutover.
- AG team: what else the contact page should carry, which the maintainer checks with them during this increment.

## 8. Content moved into Sanity

### Delivers

- A check, when this starts, that the launch set can be ready by the cut-off: the home page, the Create, Collaborate
  and Connect pages, the pay-or-give page, about, merch and contact.
- A walkthrough of every old page by the maintainer with the AG team, deciding for each one: ported and published,
  ported but held back as an unpublished draft until it is updated, or left behind. Authentic: Creations and the
  class-photo page are expected to be left behind. Everything left behind stays in the copy on the maintainer's
  computer.
- The pages to port imported into Sanity in bulk by the maintainer, as unpublished drafts, with the photos they use.
  The import matches each item to its old web address, so nothing comes across twice, and skips anything an editor has
  already changed in Sanity.
- The content lead's review of each ported page in the draft preview. She publishes the ones that are ready, and the
  rest stay held back. A held-back page's old web address redirects to the nearest new page until the page is
  published, and leads to the page itself after that.
- Alt text for every imported image, drafted by the agent and checked by the content lead.
- The address list's new-home column complete, pages left behind included.

### Deliberately not

- Photos in the archive, and photos used only on pages left behind.
- New photos, which the AG team will add later.
- Cutover.

### Why this shape

Content moves only once every page type exists, so it goes in once, into its final place. Deciding page by page here,
with the AG team and the maintainer together, means nothing gets ported only to be dropped, and the copy on the
maintainer's computer keeps whatever is left behind. A bulk import keeps the content lead's part to judging pages, and
the freeze keeps the old site still while it happens.

### How you know it worked

- Every row of the address list has a decision: published, held back or left behind. The Done entry lists the pages
  held back and the pages left behind.
- Every launch-set page is published.
- No page, event or photo appears twice in Sanity, the real event from increment 1 included.
- The preview site shows no sample or placeholder content.
- Every image on the preview site has alt text or is marked decorative, confirmed by the automated scan.

### Needs from you

- AG team and maintainer: the page-by-page walkthrough, roughly an hour (*Inferred*).
- Content lead: the review in the draft preview and the alt text checks, roughly an evening or two (*Inferred*).

## 9. Ready for cutover

### Delivers

- The last pass over the old site: the maintainer compares it with the freeze copy, using the dates WordPress's
  public lists give each page and file, brings across whatever changed, taking photos at full resolution from the
  media library's own list, and lists the changes in the Done entry.
- A permanent (301) redirect for every row of the address list, stated as 301 in each rule, because Cloudflare's
  redirect file otherwise defaults to a temporary one
  ([Cloudflare](https://developers.cloudflare.com/pages/configuration/redirects/)). Pages go to their new pages,
  products and product categories to the store, events to their new page or the events list, PDF programs to their new
  home, and pages left behind to the nearest new page. www goes to the bare domain through a Cloudflare redirect rule,
  which the redirect file cannot do.
- An automated check that every old web address answers with a 301 to a page that loads.
- An accessibility audit of every page: the automated scan, a keyboard-only pass, and a screen reader pass on a phone.
- A lab test of the main pages at 360 px, against the limits in the standing constraints.
- The cutover and rollback steps, written down and rehearsed on a throwaway web address on the domain, such as
  test.authenticgrooves.com. Cutover attaches the new site to the bare domain and www. Rolling back removes it again
  and restores the old server's records, their values written down beforehand, www's IPv6 record included. The
  rehearsal proves the switching steps. WordPress itself can only be checked at its own address (*Inferred*).
- A written export checklist for the maintainer: what to export from WordPress, how to take the final backup of the
  WordPress files and database, and where each goes.
- The caching time on every record for the bare domain and www, www's IPv6 record included, lowered to five minutes
  at least a day before the cutover date (*Inferred*).
- Fractured Atlas's approval of the new site's wording about gifts.
- A walkthrough that the content lead, the company owner and the maintainer each do on their own phone before
  agreeing: find the next show and its ticket link, scan the QR code to the pay-or-give page and follow each option,
  find a class and how to sign up, read the about page, and check their own content reads right.
- Written agreement to cut over from all three.

### Deliberately not

- Any change to what authenticgrooves.com points at.
- A cutover while a show still sells or checks in through Tickera.
- A cutover after the cut-off and before Previews & Pairings is over.
- A cutover with any launch-set page unpublished.

### Why this shape

Everything that could make cutover go wrong gets checked while the old site is still the live one, so nothing has to
be fixed under pressure.

### How you know it worked

- The redirect check passes for every row of the address list.
- The audit finds no WCAG 2.2 AA failure that is still unfixed.
- The rehearsal on the throwaway address switches and rolls back within an hour (*Inferred*).
- Fractured Atlas's approval is in writing.
- The three agreements are recorded in the Done entry, with their dates.

### Needs from you

- AG team: the cutover date, by the cut-off or else after Previews & Pairings, away from the final week of any show's
  ticket sales and after the last show sold through Tickera.
- Content lead, company owner and maintainer: the walkthrough and the agreement.

## 10. Cutover

### Delivers

- authenticgrooves.com and www serving the new site, with the old web addresses redirecting.
- The new sitemap submitted to Google Search Console.
- Once the old records' caching time has passed, the maintainer's exports of order histories, attendee lists and form
  entries from WordPress onto his own computer, beside a final backup of the WordPress files and database, with the
  one backup copy of both given to the company owner. He follows the checklist from increment 9 and reaches the old
  site's admin through a hosts-file entry on his own computer.
- The droplet left running and untouched as the rollback window. After a December cutover it stays until Monday
  11 January 2027, after Previews & Pairings and a week before its security certificate expires on 18 January 2027.
  After a cutover that follows the show, the window is about a week.

### Deliberately not

- Deleting or cancelling anything.
- Making the old site browsable at another web address. WordPress builds its links from its configured address, so it
  cannot be browsed properly at any other one.

### Why this shape

Cutover and rollback each take a few rehearsed changes in one Cloudflare dashboard, so cutover gets an increment of its
own with nothing else riding on it. Keeping the droplet until after Previews & Pairings means the show can still fall
back to the old site. The exports come straight after the switch, because once visitors no longer reach the old site
it stops taking orders, so the exports are complete (*Inferred*). That leaves the retirement in increment 11 as a short
checklist.

### How you know it worked

- authenticgrooves.com and www load the new site over HTTPS, on a phone and on a desktop.
- Old web addresses from social media posts and printed QR codes land on the right new pages.
- With his own card, the maintainer buys a ticket and a merch item from the live site, through whichever services are
  in use, and refunds both, writing off their fees as the cost of the test. Every link for giving leads to its page.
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
- The droplet deleted, which takes WordPress, Tickera and its check-in keys with it.
- The DigitalOcean DNS zone removed.
- The domain's registration transferred from GoDaddy to Cloudflare Registrar by the maintainer, after unlocking it at
  GoDaddy, whose transfer steps also turn off its domain privacy and any Domain Protection
  ([GoDaddy](https://www.godaddy.com/help/transfer-my-domain-away-from-godaddy-3560)), and the GoDaddy account closed
  once the transfer completes.

### Deliberately not

- Retiring Fractured Atlas, which stays the route for tax-deductible gifts until the company's own 501(c)(3).
- Closing the Stripe account, which the interim services may still use, and which is the AG team's call.
- Retiring the interim services, which stay until Zeffy replaces them.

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
