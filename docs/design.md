# Authentic: Grooves website

Authentic: Grooves is a performance-based dance collective in Denver, making work since 2018. It has been an LLC since
2020, and has just started talking with a lawyer about applying for 501(c)(3) nonprofit status, which it hopes to have
by 2027. Its website, authenticgrooves.com, is where audiences, dancers and supporters find out what the company is
doing, and where they buy tickets, buy merch or give money. The replacement keeps the company's theme and its look and
feel in a fresh design made for phones first, costs nothing to run beyond the domain, and lets the people who run the
company publish without touching layout, HTML or CSS.

Corrected on 5 November 2026: until then, the company was recorded here as a 501(c)(3) already
([decision record 0001](decisions/0001-not-yet-a-501c3.md)).

Corrected on 23 December 2026: until then, Previews & Pairings was recorded here as taking registrations through
Tickera. It takes them through a Google Form, and no later show was to use Tickera either, so none does
([decision record 0005](decisions/0005-previews-and-pairings-without-tickera.md)).

Facts about the current site were observed on 2 November 2026 and checked again on 22 December 2026, with the events
page's reservation link observed on 23 December 2026. What the AG team said comes from its meeting on
5 November 2026 and from what the maintainer reported on 22 and 23 December 2026.
Everything about the new site is decided, apart from the open questions at the end and the details of
its design, which the AG team settles from mock-ups. So far only the event list and the event pages are built.
Anything marked *Inferred* is a guess that still needs confirming.

## Who it is for

Visitors come for one of four reasons: to see a show, to dance with the company, to support it, or to book or
collaborate with it. Most arrive on a phone, as the content lead has seen for herself. Many probably come from
Instagram, Facebook or a flyer (*Inferred*). Cloudflare Web Analytics can measure both once the domain's DNS has moved,
if the old site is routed through Cloudflare.

Editors are the company's content lead, the company owner and a company member, with the maintainer stepping in when
something goes wrong. None of them is a web designer, and the content lead does most of the work. What she wants is to
write a heading, write the words, add some photos or a PDF brochure, and have the site make it look good. The AG team,
in these documents, means the content lead, the company owner and the company member.

The maintainer runs the infrastructure part-time, as a junior developer working with an AI agent. Anything that needs
his regular attention is a cost.

## What counts as working

- An editor can publish an event unaided, and it looks right on a phone and on a desktop. A first event takes under
  fifteen minutes (*Inferred*: a target to confirm by watching the content lead do it).
- Events leave the upcoming list by themselves once their date has passed, and stay on the site as a record of past
  events, newest first. Nobody has to remember to move them.
- On a phone, what is coming up shows near the top of the home page and the events pages, without a long scroll.
- Everything an event says is text on the page: title, date, time, venue, price and ticket link. A flyer can sit beside
  it but never holds the only copy of a detail. Event pages carry structured event data so search engines can read
  them ([Google](https://developers.google.com/search/docs/appearance/structured-data/event)).
- The site is designed for a screen 360 px wide first and widens from there, with no sideways scrolling at any width.
- It meets WCAG 2.2 Level AA ([W3C](https://www.w3.org/TR/WCAG22/)). That includes keyboard operation, visible focus,
  text contrast of at least 4.5:1, tap targets of at least 24 by 24 CSS pixels, and alt text on every meaningful image.
  The editor asks for alt text whenever an image goes in.
- Anything that moves by itself for more than five seconds, such as a background video or a carousel, has a way to
  pause it ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)), and stays still for visitors
  whose device asks for less motion.
- One page, at authenticgrooves.com/support, lists every way to buy a ticket, buy merch or give, and one QR code, for
  flyers and the merch table, leads to it. The page lists only accounts that belong to the company. Its web address
  works on the old site first, so flyers printed before cutover can carry the code. Printed QR codes and links point at
  the company's own web addresses, never straight at a payment service, so changing services never means reprinting a
  flyer.
- The site calls a gift tax-deductible only when it goes through Fractured Atlas, and then only in Fractured Atlas's
  own wording, "tax-deductible to the extent permitted by law", which Fractured Atlas requires word for word on any
  website that asks for gifts or mentions it
  ([Fractured Atlas](https://fracturedatlas.zendesk.com/hc/en-us/articles/360002651654)). A gift is deductible only
  when it goes to a qualified organization
  ([IRS](https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contribution-deductions)), so
  payments to the company itself, by card, Venmo, PayPal or cash, are not.
- Somebody who will not use the website can still take part: every page shows a contact email, tickets can be bought
  at the door, and printed programs stay available as PDFs.
- Pages meet Google's "good" Core Web Vitals thresholds for at least 75% of page views, measured on real visits: the
  main content shown within 2.5 seconds, a response to input within 200 milliseconds, and layout shift of 0.1 or less
  ([web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)). Images are resized and compressed
  automatically, whatever an editor uploads.
- Running costs are $0 a month apart from the domain registration. Payment services charge per sale, as the cost table
  shows.
- Nothing needs routine maintenance. There is no server to patch and no plugin to update, and the live site keeps
  serving if nobody touches the code for months.
- Every web address visitors could have saved from the old site still works after cutover: a moved one through a
  permanent (301) redirect, a held-back page's through a temporary one until the page is published, and one the new
  site keeps, such as /support/, simply answers. That covers the old sitemap's pages, products, product categories,
  Tickera events and ticket templates, plus the PDF programs, which may be on printed QR codes. Pages left behind
  redirect to the nearest new page. Author pages and Tickera's key entries get no redirect, because the redirect file
  is public.
- No card details, buyer lists or registrant lists pass through code in this repository.
- An editor's mistake can be undone. The content is exported every night, so at most a day's work can be lost, and the
  maintainer restores it. Sanity's free plan keeps three days of draft history and no backups of its own
  ([Sanity pricing](https://www.sanity.io/pricing)).

## What it will not do

- Take payments, run a cart or checkout, or hold accounts. Money, and anything that produces a list of people's names,
  goes to a payment service or to a venue's own ticketing.
- Let editors design layouts. They choose from a fixed set of sections built for this site, so dragging things around
  cannot break a page.
- Offer clickable spots drawn on an image. Words drawn into a picture cannot be read by screen readers or search
  engines, and spots drawn on it do not line up on a phone (*Inferred*), so each thing to click gets a real button
  beside or below the picture.
- Carry Authentic: Creations, the drone, photo and video services. They have their own site, and this one links to it
  at most. The AG team confirms this, along with every other page left behind, when the content moves.
- Run a blog or comments. The current site publishes no posts.
- Manage classes. Sign-ups for classes and programs are Zeffy registrations or Google Forms, linked from the class.
- Run raffles. Colorado licenses them only for nonprofits that have existed in the state for at least five years
  ([Colorado](https://www.coloradosos.gov/pubs/bingo_raffles/FAQs/licenses.html)).

## What has to be true

- The current site stays live while the new one is built, and the two run side by side until cutover
  ([decision record 0004](decisions/0004-both-sites-side-by-side.md)). The old site's content was frozen by
  22 December 2026. Since then only urgent changes go there, such as a new event or a correction, and the import and
  the maintainer's last pass before cutover carry them across. Until cutover the pay-or-give page and the ticket and
  store links live in both places, and everything else is entered once, on the old site. Beyond the AG team's edits,
  the old site changes only through the delivery plan's steps: the pay-or-give page and the links to the new payment
  services, its WooCommerce shop closing once the new store opens, the DNS move, deleting Tickera's check-in keys,
  and security updates to WordPress and its plugins, which the maintainer applies as they come, after a backup.
- Cutover comes once the launch set is published, the content lead, the company owner and the maintainer agree, and
  it is not the final week of any show's ticket sales or registrations, whoever takes them.
- Sample content never reaches Sanity's production dataset. It lives in the repository's test fixtures and on the
  style sample page, labelled as sample, so the public preview site never shows a show that does not exist.
- Cutover happens only when the content lead, the company owner and the maintainer have all agreed, and it can be
  reversed quickly through steps written down and rehearsed beforehand.
- Previews & Pairings, on 9 and 10 January 2027, never depends on the new site being ready. It takes free
  registrations through a Google Form, linked from the old site's events page, and sells no tickets.
- Zeffy carries money only once it accepts the company: it verifies the account with the company described
  accurately, as an LLC working toward 501(c)(3) status, or says yes in writing. Zeffy's eligibility page asks for a
  nonprofit or registered charity, though not 501(c) status, lets a US organization still waiting for that status
  start with an EIN and a bank account in its name, and shuts out for-profit businesses unless they raise money for a
  verified nonprofit ([Zeffy eligibility](https://support.zeffy.com/is-my-organization-eligible-to-use-zeffy-8m24r)).
  Its fiscal sponsorship page says formal nonprofit status is not needed. Through another organization's 501(c)(3),
  acting as fiscal sponsor, the account is in that organization's name, under its EIN, and every payment goes to its
  bank account
  ([Zeffy fiscal sponsorship](https://support.zeffy.com/fiscal-sponsorships-on-zeffy-us-accounts-hkban)). Zeffy issues
  US tax receipts only for registered 501(c)(3) organizations
  ([Zeffy receipts](https://support.zeffy.com/setting-up-your-account-to-generate-receipts-e2fi1)). By 22 December
  2026 the company had a free Zeffy account, set up as an organization working toward 501(c)(3) status, whose bank and
  identity check said it could accept payments, with nothing else in it yet. On 23 December 2026 the maintainer read
  its organization information: the legal name includes "LLC", supplied when the account was created, the
  organization type is "Nonprofit organization that cannot emit tax receipts", and Zeffy has approved the account.
  That meets the test, so Zeffy has accepted the company, and no written question goes to it
  ([decision record 0006](decisions/0006-zeffys-approval-counts-as-its-yes.md)). Until Zeffy takes money, tickets
  and merch keep selling as they do now, on the old site, and no other service is set up
  ([decision record 0002](decisions/0002-zeffy-without-interim-services.md)).
- Fractured Atlas stays the route for tax-deductible gifts, whatever Zeffy answers, until the company's own 501(c)(3)
  determination arrives. It rules itself out as Zeffy's sponsor: its sponsorship cannot take ticket, class or merch
  money
  ([Fractured Atlas](https://fracturedatlas.zendesk.com/hc/en-us/articles/115003705614-Prohibited-Activity-Process-or-Accept-Earned-Revenue-through-Your-Fund)),
  and its projects may not open services in its name
  ([Fractured Atlas](https://fracturedatlas.zendesk.com/hc/en-us/articles/115004231033-Prohibited-Activity-Register-for-Products-or-Services-That-Require-Fractured-Atlas-s-Name)).
  It approves any wording that asks for gifts or mentions it, sent at least five business days ahead, bans words such
  as "umbrella" and "partner", and may have gifts from an unapproved ask returned
  ([Fractured Atlas](https://fracturedatlas.zendesk.com/hc/en-us/articles/115001290293-Review-and-Approval-of-Donation-Solicitation-Letters-and-Materials)).
- Merch given for a gift is settled before Previews & Pairings. A gift through Fractured Atlas that comes with merch is
  only partly deductible: Fractured Atlas's partially deductible wording applies, and the company reports the item's
  value to the donor and to Fractured Atlas
  ([Fractured Atlas](https://fracturedatlas.zendesk.com/hc/en-us/articles/115001294033-Partially-Tax-Deductible-Donations)).
  Money paid to the company for merch or classes is a sale
  ([Fractured Atlas](https://fracturedatlas.zendesk.com/hc/en-us/articles/360013061893-Earned-vs-Contributed-Revenue)).
  How the merch table and the donation-based classes work is for the lawyer (open question 8). If the lawyer has not
  answered by the next merch table, at Previews & Pairings if one runs there, it sells merch at a price and gifts go
  separately through Fractured Atlas, for the lawyer to confirm later.
- Sanity's free plan stays roughly as it is: 20 user seats, 10,000 documents, 100 GB of assets and 100 GB of bandwidth
  a month ([Sanity pricing](https://www.sanity.io/pricing)). The current site's 396 media files and 17 content pages
  are far inside that.
- Nothing private goes into Sanity. Anything uploaded there is public at its file address, even before it is
  published ([Sanity assets](https://www.sanity.io/docs/content-lake/assets)), and the free plan offers public datasets
  only.
- If Zeffy carries door sales, whoever sells at the door has a phone that its Tap to Pay app accepts: an iPhone XS or
  later on iOS 17 or newer, or a recent Android phone, and not a tablet. Zeffy's page contradicts itself on which
  Android phones still work, so the phone gets tested in the app, which checks its requirements during setup
  ([Zeffy Tap to Pay](https://support.zeffy.com/app-setting-up-zeffy-tap-to-pay-ac2zt)).
- Cloudflare keeps serving static files free on every plan, both on Pages
  ([Cloudflare](https://developers.cloudflare.com/pages/functions/pricing/)) and as Workers static assets
  ([Cloudflare](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)), and Cloudflare now
  tells new projects to start with Workers ([Cloudflare](https://developers.cloudflare.com/pages/)).
- Every account the site depends on, the payment services and apps included, belongs to the company and has a second
  person who can get in, so nobody's absence locks the others out. The one possible exception is a Zeffy account
  through another organization's 501(c)(3), which would be in that organization's name.
- The repository is public from its first push, so nothing in it is secret. Credentials live in each service's own
  settings or in a git-ignored file on the maintainer's computer, never in a file the repository tracks. Content and
  photos live in Sanity, and records about people never enter the repository.

## The current site

It is WordPress 7.1.4 with Elementor 4.3.5 and Elementor Pro on the Astra theme, plus WooCommerce 10.9.4, Tickera and
Jetpack. Ten plugins load on the homepage alone. It runs on nginx under EasyEngine 4.5.3 on a DigitalOcean droplet
costing $40 a month, and Elementor Pro and Tickera renew every year.

The domain is registered at GoDaddy and paid through 20 December 2027. Its nameservers are DigitalOcean's, so the DNS
records live in DigitalOcean. Public lookups find the bare domain and www pointing at the droplet, www through an IPv6
(AAAA) record as well, and no MX, TXT or DMARC records, so no email runs on the domain. The public contact address is
a Gmail account. The droplet's security certificate comes from Let's Encrypt and renews itself. On 2 November 2026
it was due to expire on 18 January 2027, and on 22 December 2026 it had just renewed and was valid until
21 March 2027.

The sitemap lists 30 pages. 13 are cart, checkout, account or plugin pages, or leftovers such as a duplicated events
page and a 2023 Classes page the menu no longer links to. The other 17, grouped by menu section, though the menu itself
links neither Shop nor the class-photo page:

| Menu | Pages |
|---|---|
| Home | Home |
| Happenings | Upcoming events, Fusion Flight Festival, Community performances, Move with Us (company class) |
| About AG | About us, Performers, Guest artists, Authentic: Movers Program, Repertory |
| Support | Support AG, Why support AG, Become a Collaborator, Merchandise, Shop |
| Authentic: Creations | Creations services, class photo orders (expected to be left behind) |

WordPress counts 396 media files, 390 of them public: 381 images, 5 videos, 3 PDFs, all printed programs, and a Word
document. WordPress's own count puts the PDFs at 4. More was uploaded in the first ten months of 2026 than in all of
2025. The home, performers and guest artists pages also play YouTube videos behind their headers, which the media
library does not hold.

Events are announced mostly as flyer images, so dates, venues and ticket links sit inside pictures. On 2 November the
events page announced Collections for March 2027 while linking to the 2026 tickets, and most of the homepage's images,
the flyers included, had empty or missing alt text.

Editing it is fiddly in ways the content lead described on 5 November. Text pasted from Word changes its fonts and
spacing. Images placed in a row of columns come in at different sizes. Buttons cannot be placed where they are wanted,
so they get drawn into Canva images instead. Past community performances have to be moved down the page by hand, and
on a phone the three columns of upcoming events stack into a long scroll.

Money moves through several systems. Tickera has sold the company's own shows, though none uses it now
([decision record 0005](decisions/0005-previews-and-pairings-without-tickera.md)), a venue sells some (Collections on
AXS), and some tickets go straight through Stripe. Donations arrive through a Stripe donation link and through
Fractured Atlas, the company's fiscal sponsor, which keeps 8% of each gift
([Fractured Atlas](https://fracturedatlas.zendesk.com/hc/en-us/articles/115001290913-Administrative-Fees)). Gifts
through Fractured Atlas are tax-deductible to the extent permitted by law. Gifts through the Stripe link go to the
company directly (*Inferred*), so they are not. A WooCommerce shop lists 25 products from $5 to $40, most with size
and color options. Most merch handed over in person goes as a thank-you for a donation, and the Authentic: Movers
Program offers its classes on a donation basis. How much merch sells online is for the content lead to confirm.
Sign-ups and orders already use Google Forms, and the site links three of them.

In person, people pay by card, Venmo or PayPal. At a recent festival (*Inferred*: the 2026 Fusion Flight Festival), a
single QR code led to a Linktree page listing card, Venmo, PayPal and other options, and the AG team found that far
simpler than separate places for tickets, merch and gifts. Merch tables also take cash (*Inferred*).

Colors are set in several places. Elementor holds the lavender as a site-wide color, but its own CSS types the color
in directly 44 times and takes it from that setting only 33 times. The Astra theme and WooCommerce repeat it in styles
of their own, and Elementor's four main color settings still hold their defaults. A change to the palette has to be
made in more than one place, which is part of why the look is fiddly to change (*Inferred*).

## The new site

### How it fits together

- An [Astro](https://astro.build) site, built into static files and served by Cloudflare.
- Content lives in [Sanity](https://www.sanity.io). Editors work in Sanity Studio, which Sanity hosts. Publishing calls
  a Cloudflare deploy hook, which rebuilds the site, and the change is live within minutes: about a minute, observed
  on 23 December 2026. The hook's web address is itself the credential, so it lives in Sanity's settings and never
  in the repository ([Cloudflare](https://developers.cloudflare.com/workers/ci-cd/builds/deploy-hooks/)). The build
  reads published content only, so drafts never reach the site.
- A small scheduled job on Cloudflare rebuilds the site every night, so past events retire on time, and exports the
  content to private storage in the company's Cloudflare account. If a night's run fails, two people hear about it
  (*Inferred*: how is settled in the build).
- Draft preview is the one part rendered on request. Sanity's draft previews need a page rendered at request time
  ([Sanity](https://www.sanity.io/docs/astro/static-and-server-rendering)), so that page reads drafts with a token kept
  in Cloudflare's settings and opens only for signed-in editors. The token lives only with the draft preview, never in
  the build. The page sends its own header keeping search engines out, because header rules do not reach pages
  rendered on request.
- While it is built, the new site is the preview site, public at redesign.authenticgrooves.com once the domain's DNS
  is on Cloudflare, which a Worker's custom domain needs
  ([Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)), and at the web
  address Cloudflare gives it. Cloudflare also gives every deployed version an address of its own, public by default
  ([Cloudflare](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/)). Header rules that
  apply only to the new site's workers.dev addresses, version addresses included, and to
  redesign.authenticgrooves.com keep it out of search engines until cutover
  ([Cloudflare](https://developers.cloudflare.com/workers/static-assets/headers/)), so searches keep leading to
  authenticgrooves.com and the rules never follow the site onto the main domain. A fixed banner in the site's layout,
  separate from the editors' announcement banner, says it is the new site in progress and links to
  authenticgrooves.com. The banner and the redesign rule come off at cutover
  ([decision record 0004](decisions/0004-both-sites-side-by-side.md)). redesign.authenticgrooves.com, and at cutover
  the main domain, are attached to the site in Cloudflare's dashboard, never in the repository, because once the
  Worker's configuration has any routes, a deploy replaces the dashboard's
  ([Cloudflare](https://developers.cloudflare.com/workers/wrangler/deprecations/#other-deprecated-behavior)).
- The new site is announced, if the AG team wants, as coming, with redesign.authenticgrooves.com only once that
  address works. The workers.dev address is never announced: nothing can redirect it at cutover, and Cloudflare means
  it for projects that are not business-critical
  ([Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)).
- [Zeffy](https://www.zeffy.com), which has accepted the company, handles tickets, merch, sign-ups and payments in
  person:
  tickets with QR e-tickets checked in by phone
  ([Zeffy check-in](https://support.zeffy.com/checking-in-guests-the-day-of-your-event-scan-their-e-ticket-or-check-them-in-manually-using-the-check-in-manager-kpd21)),
  the merch store with sizes, colors and stock
  ([Zeffy store](https://support.zeffy.com/how-to-add-product-variants-sizes-colors-and-manage-inventory-ggsyq)), Tap
  to Pay on a phone at the door and the merch table
  ([Zeffy in person](https://support.zeffy.com/accept-in-person-payments-with-a-card-reader-or-a-qr-code-8n6vm)), and
  registrations for classes and programs. Gifts move to it only once the company has its own 501(c)(3).
- Until Zeffy takes money, nothing new is set up. Merch keeps selling through WooCommerce on the old site, payments in
  person carry on as they do now, and gifts go through Fractured Atlas. No show sells through Tickera. On the new
  site, an upcoming show of the company's own can have no ticket link yet, and its page then says tickets are
  coming. The store link in site settings can stay empty too, and the merch page then says merch is sold at shows
  ([decision record 0002](decisions/0002-zeffy-without-interim-services.md)).
- If Zeffy later says that it cannot take the company, or pauses or closes the account, or takes it only through
  another organization's 501(c)(3) and the AG team holds off, as it said it would if that route is not simple, the
  maintainer and the AG team research an alternative and choose it in time for the next show that sells tickets. The
  first candidates, found on 2 November 2026, are:
  - Ticket Tailor for tickets, at about $0.85 a ticket plus card fees
    ([Ticket Tailor](https://www.tickettailor.com/pricing)), with a free check-in app
    ([Ticket Tailor](https://help.tickettailor.com/en/articles/1966803-how-to-download-and-invite-your-team-to-the-check-in-app));
  - Square Online for merch, at 3.3% + 30¢ an online sale on its free plan
    ([Square](https://squareup.com/us/en/online-store/plans)), if a test shows that the free plan stops a sold-out
    size from being bought, because Square's pages disagree on that;
  - Square's free app for payments in person, which takes cards by tapping a phone, at 2.6% + 15¢ a payment
    ([Square](https://squareup.com/us/en/online-store/plans)).
- A Stripe payment link can offer a dropdown, such as a size, and can stop after a set number of payments, but it
  keeps no stock for each size and has no door list
  ([Stripe](https://docs.stripe.com/payment-links/customize)), so it suits only a single-price item with no sizes.
- The company owner opens each payment account in the company's name, with a second person who can get in, except a
  Zeffy account through another organization's 501(c)(3), which is in that organization's name.
- The site links to these services. Zeffy can embed its forms in a website, but an embedded form leaves out the
  campaign's description, images and logo
  ([Zeffy embedding](https://support.zeffy.com/how-to-embed-your-zeffy-campaign-on-your-website-km0gv)), so embedding
  the Zeffy store waits until after cutover, and happens only if the products' photos still show.
- The maintainer gets a user login on the company's Zeffy account, which takes up to 50 users
  ([Zeffy Tap to Pay](https://support.zeffy.com/app-setting-up-zeffy-tap-to-pay-ac2zt)). The site only links to or
  embeds Zeffy's pages, so it needs no developer access.
- A show that a venue sells links to the venue's ticketing.
- DNS moves from DigitalOcean to Cloudflare, and then the domain's registration moves from GoDaddy to Cloudflare
  Registrar, which charges only what the registry and ICANN charge
  ([Cloudflare](https://www.cloudflare.com/learning/dns/what-is-cloudflare-registrar/)). A transfer can start only once
  the domain's DNS is active on Cloudflare
  ([Cloudflare](https://developers.cloudflare.com/registrar/get-started/transfer-domain-to-cloudflare/)).
- Cloudflare Web Analytics counts visits and measures Core Web Vitals from real page views. It is free
  ([Cloudflare](https://blog.cloudflare.com/free-privacy-first-analytics-for-a-better-web/)), sets no cookies and does
  not fingerprint visitors ([Cloudflare](https://blog.cloudflare.com/web-analytics-vitals-explorer)), and rates each
  vital against Google's thresholds
  ([docs](https://developers.cloudflare.com/web-analytics/data-metrics/core-web-vitals/)). The new site adds its
  snippet itself. The old site is measured only if it is routed through Cloudflare's proxy, because a snippet in
  WordPress would be one more change to it. Web Analytics replaces Jetpack Stats, whose history stays behind with
  WordPress (*Inferred*).
- The code lives in a public GitHub repository belonging to an Authentic: Grooves organization, under the MIT License.
  The company's name, logo, photographs and writing are not covered by it. The AG team agreed on 5 November 2026 to
  publish the code under the MIT License, after the maintainer explained it, and the maintainer told them he would set
  up the organization. The company's legal name for the copyright line is still to come.

### What editors fill in

Each kind of content is a form. The fields below are the requirement; their exact names are for the build.

- **Event:** the date decides whether it is upcoming or past. Its form asks for:
  - the title, and its kind: the company's own show, listed under Create, or a community performance at someone
    else's event, listed under Collaborate;
  - the start and end date and time, and the venue's name and address;
  - a one-line summary and the description;
  - a flyer image, with a short description for people who cannot see it (its alt text);
  - an optional PDF program, with a short description of it;
  - a ticket link, wherever the tickets sell, and the price in words, for example "$20, kids free". Until there is a
    link, an upcoming show of the company's own that is not cancelled says that tickets are coming;
  - a box to mark it cancelled;
  - a date until which it stays featured on the home page;
  - an optional thank-you message and photos, shown once the event has happened.
- **Class or program:** name, when it runs in plain words (for example "most Fridays, 6 to 7 pm"), where, who it is
  for, a description, a sign-up link and an image. The company class and the Authentic: Movers Program come first.
- **Person:** name, role (company member, guest artist or teacher), headshot, bio and display order.
- **Work,** for the repertory: title, year, choreographers, description, video link and images.
- **Supporter:** name, kind (sponsor, fund or give-back collaborator), logo, link, and how the give-back works,
  including any promo code.
- **Page:** title, web address, and sections chosen from a fixed set: text, image, gallery, carousel, video, button,
  and lists of events, people or supporters.
- **Site settings:** menu, footer text, contact email, social links, the link to the store, tagline, an optional
  announcement banner, and the message shown when nothing is coming up.

The page listing every way to pay or give is a page like any other, except that its web address,
authenticgrooves.com/support, never changes, because printed QR codes lead to it.

Every image an editor adds asks for alt text, whichever form it is on, and every PDF asks for a short description.

### Look and feel

The new site keeps the company's theme and its look and feel, and improves how it works and how it looks on a phone
with a fresh, modern design made for phones first. The current site's Elementor layouts are a starting point to
improve on. What carries over is the brand: the palette, with lavender as its signature; the AG logo; the "Create ~
Collaborate ~ Connect" tagline and the three parts it names, Create for the company's own shows, Collaborate for its
community performances and Connect for its classes; photographs and videos of the dancers; carousels for performers
and the repertory; the colon naming of Authentic: Grooves and Authentic: Movers; and a light-only site. The rest is
designed afresh: the header, which no longer has to be black, the menu, the buttons, the fonts and every layout
([decision record 0003](decisions/0003-a-fresh-design.md)). The maintainer shows the AG team the design as it is
built, as mock-ups on his computer with real text and photos, in A, B and C versions of any part where a choice is
open.

The design starts from what visitors come to do on a phone: find the next show and its tickets, find a class and how
to join, give, or get in touch to book or collaborate. Each of those is one tap from the home page.

Most of the current colors came from the Astra theme or were picked to go with the logo, so the design starts from
all ten and may drop a few it does not need, keeping lavender. Each color it keeps is defined once and used by name.

| Name | Hex | On the current site |
|---|---|---|
| Black | `#000000` | Header and hero |
| Aubergine | `#150E1F` | Menu bar |
| Plum grey | `#584D66` | Body text |
| Violet | `#6300E2` | Button text and accents |
| Bright violet | `#8E43F0` | Mobile menu button |
| Glow blue | `#4F7EC6` | Edge of the pill buttons |
| Lavender | `#E0D1FF` | The signature: footer, buttons, tagline |
| Lilac | `#CBB6F4` | Secondary tint |
| Mist | `#F3F1F6` | Light sections |
| White | `#FFFFFF` | Page background, and text on dark colors |

Contrast, computed with the WCAG formula: plum grey on white 7.87:1, plum grey on lavender 5.52:1, violet on lavender
5.60:1, violet on white 7.99:1, lavender on black 14.73:1, lavender on aubergine 13.22:1, and white on bright violet
4.99:1. All of these clear the 4.5:1 that AA asks of body text. Glow blue on white is 4.09:1, so it stays decorative
and never carries text. Mist carries body text comfortably, at 7.02:1 for plum grey and 7.12:1 for violet. Lilac falls
just short, at 4.32:1 and 4.39:1, so text on lilac is either large, where AA asks only 3:1, or black, at 11.54:1.
Any other pair the design uses gets the same check.

The site always shows its own colors, whatever a visitor's device is set to, light or dark, and declares itself
light-only to browsers ([Chrome](https://developer.chrome.com/blog/auto-dark-theme)). Some phone browsers, Samsung
Internet among them, may still darken it on their own (*Inferred*). The AG team agreed on 5 November 2026 that a dark
version was not needed, and one can be added later.

The current site sets body text and headings in Verdana, uses Cormorant italic for flourishes, and shows Montserrat on
some pages. The new design picks its own web fonts for how well they read on a phone, and keeps Cormorant italic only
if it suits the design (*Inferred*: the faces get picked by comparing candidates side by side). The fonts are openly
licensed, served from the site itself, and limited to the weights in use, so they cost nothing and need no connection
to another site.

One set of type sizes, spacing and components (buttons, event cards, page headers) is defined once, used everywhere
and designed for a phone first.

On a phone, what is coming up appears near the top as a short list, each item leading to its details. The menu stays
within reach as the visitor scrolls, without ever entirely hiding whatever a keyboard user has moved to
([W3C](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)).

The home, performers and guest artists pages keep their background videos, which an AG team member asked at the
meeting to keep. They are muted and short, start from a still image, have a pause button, and load so that they do
not hold up the page.
They play from YouTube today, so the original files come from whoever made them or runs the company's YouTube
channel. The site serves short clips of its own in a way an iPhone can play, because Safari needs video sent in
pieces, which Cloudflare's static files do not do by themselves
([Cloudflare](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)). Serving them that
way may need a small Worker in front of the video files, which would count against the free plan's daily requests,
or another host, settled when the look is built (*Inferred*). Performers and the repertory appear in carousels, as
they do on the current site, that a visitor can swipe on a phone or step through with a keyboard.

### Editing

Editors work in two places: Sanity for anything people read, and the payment services, Zeffy among them once it is
in place, for anything involving money or names. When a show sells tickets, the editor sets it up in Zeffy, or takes
the venue's link, and pastes the link into the event in Sanity. Canva stays the tool for flyers, for anyone who
wants one.

Editors can see a draft on the site before publishing it, through a draft preview that only signed-in editors can
open.

Text pasted from Word or Google Docs keeps its headings, bold, italics, lists and links, and loses its fonts, sizes
and spacing. A December 2024 bug report about pasting from Word on the web, which lost bold and italics, was closed
as fixed in November 2025 ([Sanity](https://github.com/sanity-io/sanity/issues/8064)). The content lead's first test
still pastes from her own Word document, noting which Word she uses.

Images placed side by side always come out the same size, because the site sizes and crops them itself. An editor can
mark the part of a photo that has to stay in view, and every crop the site makes keeps it.

Buttons are real buttons. The editor adds a button section, types the words and picks where it leads, and the site
draws the button in its own style, beside or below whatever it belongs to. Screen readers and search engines can read
a real button, which they cannot do with one drawn into a picture.

Anything that asks for gifts or mentions Fractured Atlas uses Fractured Atlas's standard wording, and goes to
Fractured Atlas for approval at least five business days before it goes up.

Nothing private goes into Sanity, because anything uploaded there can be seen by anyone who has its web address, even
before it is published.

The free plan has two roles, administrator and viewer, so every editor is an administrator who could delete anything.
A guest, such as a visiting artist with an event to announce, therefore sends the details to the content lead, who
posts them. That differs from what the maintainer first suggested to the AG team on 5 November, a login of the guest's
own. The nightly export is the protection against mistakes: at most a day's work can be lost, and the maintainer
restores it.

## Moving across

### Capturing the current content

The old site's content was frozen by 22 December 2026. Until cutover, a change goes on the old site, as an urgent
change only, such as a new event or a correction, and the content lead tells the maintainer. Within a week he reruns
the import for the changed pages, and she reviews the new draft and publishes it. The maintainer's last pass before
cutover catches anything left. A correction found while checking imported content goes into Sanity, and onto the old
site too only if visitors need it before cutover. The AG team checks and confirms each kind of content in the draft
preview, before it is published, each person the content about them and their work.

Once the content is frozen, the maintainer copies the old site's public content, the way a visitor sees it, together
with the lists of pages, media and products that WordPress publishes for other software to read. WordPress's own
export tool is not used. The 2 November survey already copied the text of every page.

Media comes from the maintainer's own download of the media library at full resolution, since the pages only show
resized copies. The download takes the media library's year and month folders and leaves out the folders plugins keep
beside them, which can hold form attachments and order files. It needs file access to the droplet. Each photo is
taken from its original upload, because WordPress lists a scaled-down copy of any large upload as its full size.
Photos used on any public page are kept for import, background images included, the ones Elementor holds only in
its stylesheets among them. The rest go into an archive on the maintainer's computer and are not imported.

Which pages come across is settled page by page straight after the copy. The maintainer goes through each old page
with the AG team, and each one is ported and published, ported but held back as an unpublished draft until it is
updated, or left behind. Authentic: Creations and the class-photo page are expected to be left behind, and so are the
cart, checkout, account and leftover pages, which the payment services replace. Photos used only on pages left behind
stay in the archive.

The import runs one kind of content at a time, as each is built, so every page is built and checked with real
content. Each item carries a key made from its old page's web address and its title or name on that page, with an
event's date, and its place on the page only when it has neither, since people, works, supporters and most events sit
inside a page rather than at an address of their own. The import keeps a record, on the maintainer's computer, of
what it wrote. A rerun first copies again the pages WordPress marks as changed since the last copy, so a new event at
the top of a list comes across as one new item. A rerun never brings anything across twice and never overwrites
what an editor has changed, and publishing an imported item without changing it does not count as changing it.
Details that sit only in a flyer image are typed into their fields by the agent and checked by the content lead. A
held-back page's old web address redirects temporarily to the nearest new page until the page is published, and leads
to the page itself after that.

Just before cutover, the last pass compares the old site with the freeze copy, using the dates WordPress's public
lists give each page and file, and brings across whatever changed, with photos taken from their original uploads. A
change goes in as a new draft over any item nobody has edited in Sanity. An item changed on both sides is listed for
the content lead to settle, and any address made since the freeze joins the list of old web addresses.

The copy, the photo archive, the pages left behind and the list of every old web address with its new home stay on
the maintainer's computer and are never committed, apart from each old web address and where it leads. Those go into
the repository, since the redirect file that the build writes from them, and from what is published, is public
anyway.

Order histories, attendee lists and form entries are records about people. At cutover the maintainer exports them from
WordPress onto his own computer, together with the final backup of the old site, into a folder of their own, separate
from the copy and never read by the agent, and gives the company owner the one backup copy of both. They never enter
this repository or the agent's workspace. Stripe and Fractured Atlas keep their own records.

### Building alongside, then cutting over

- The old site keeps serving authenticgrooves.com while the new one is built, and the two run side by side until
  cutover, the new one public at redesign.authenticgrooves.com once the domain's DNS is on Cloudflare. At the AG
  team's meeting on 5 November 2026 the maintainer set a goal of a new site ready by December 2026, and the plan then
  suggested a cut-off of Friday 18 December 2026. Nothing was built by the cut-off. On 22 December 2026 the maintainer
  reported that the AG team was fine with the dates passing, and the cut-off was dropped
  ([decision record 0004](decisions/0004-both-sites-side-by-side.md)). The AG team may announce the new site at
  Previews & Pairings on 9 and 10 January 2027.
- Previews & Pairings never depends on the new site. It takes free registrations through a Google Form, linked from
  the old site's events page, and its flyer sends people to the old site. Cutover cannot fall in the final week of
  its registrations, 3 to 10 January 2027 (*Inferred*: they stay open until the show), and is expected after the show
  in any case, because the launch set cannot be ready before then (*Inferred*). No show uses Tickera, for sales,
  registrations or checking people in, and a show never switches service once its sales or registrations have
  started.
- A launch set has to be published before cutover: the home page, the Create, Collaborate and Connect pages, the
  pay-or-give page, about, merch and contact. Every other page the AG team keeps is published at cutover if it is
  ready, and otherwise waits as an unpublished draft, its old web address redirecting temporarily to the nearest new
  page.
- DNS moves to Cloudflare first, with the records copied across from DigitalOcean, and the old site carries on
  unchanged behind it, its records unproxied until after Previews & Pairings, whose reservation link lives on the old
  site's events page until the show. A wrong proxy setting can break WordPress's pages or its admin (*Inferred*).
  Undoing the move means setting the nameservers back to DigitalOcean's, whose zone stays untouched until the old site
  is retired, and takes as long as the move. Cutover
  then attaches the new site to authenticgrooves.com and www in Cloudflare. Rolling back removes them again, switches
  the redesign redirect off and restores the old server's records, whose values are written down beforehand
  (*Inferred*: the rehearsal before cutover confirms the switching steps, though not WordPress itself, which only
  works at its own address).
- Tickets and merch can move to Zeffy before the website does, because the old site can link to it too. By cutover
  nothing sells through WordPress. The WooCommerce shop closes when Zeffy's store opens, or a few days before cutover
  if that comes first, so every open order is sent before the switch, and at the switch the old site's shop pages go
  into WooCommerce's coming-soon mode. From then until Zeffy's store opens, merch is sold in person and the merch
  page says so.
- No cutover happens in the final week of any show's ticket sales or registrations, whoever takes them.
- At cutover, every old web address that moves redirects permanently to its new home, and a held-back page's
  temporarily until the page is published. Pages go to their new pages, products and product categories to the merch
  page, events to their new page or the Create or Collaborate page, ticket templates to the Create page, the PDF
  programs to wherever they now live, and pages left behind to the nearest new page. redesign.authenticgrooves.com
  stays attached to the site and redirects to the same page on authenticgrooves.com, through a Cloudflare redirect
  rule that acts before the site does, so links shared before cutover keep working. The redirect is temporary during
  the rollback window and permanent after it, so a rollback leaves no remembered redirect behind. The fixed banner
  comes off, and the workers.dev addresses stay, kept out of search engines.
- Right after the switch, the maintainer follows a written checklist to export the records about people from WordPress
  and take a final backup of the old site. He waits out the old records' caching time first (*Inferred*: lowered to
  five minutes a day ahead), and reaches the old site's admin through a hosts-file entry on his own computer, since the
  domain no longer leads there.
- The droplet stays up, untouched, as the rollback window, for about a week after cutover. The window ends at least a
  week before the certificate it last renewed expires, because the certificate cannot renew once the domain points
  elsewhere (*Inferred*). The droplet serves rollback only: WordPress builds its links from its configured
  web address, so it cannot be browsed properly at any other one.
- No show uses Tickera, so none of its check-in app keys is needed, and the maintainer deletes them all.
- After the rollback window, the Elementor Pro and Tickera renewals are cancelled, the Stripe and PayPal keys and
  webhooks the old plugins used are revoked, the droplet is deleted, and the DigitalOcean DNS zone is removed. The
  domain's registration then moves to Cloudflare, and the GoDaddy account closes once the transfer completes.
  Fractured Atlas stays.

### When the company's own 501(c)(3) arrives

That change is an epic of its own, because nobody can date it. When the determination letter arrives:

- Gifts move from Fractured Atlas to Zeffy, with tax receipts in the company's name, and the Fractured Atlas link
  retires once nothing still depends on it. Anyone giving monthly through Fractured Atlas or the Stripe donation link
  is asked to start again on Zeffy, because a running monthly gift cannot be moved from another platform
  ([Zeffy](https://support.zeffy.com/importing-recurring-payments-and-donations-376se)).
- The site's wording on tax-deductible gifts changes to match.
- Gifts that come with merch, donation-based classes and tickets to fundraisers get receipts in the company's name for
  the amount above the value of what the donor receives, which Zeffy can issue for tickets and store items
  ([Zeffy](https://support.zeffy.com/automatic-tax-receipts-for-tickets-memberships-and-items-c2e7n)). Above $75, the
  company also tells the donor that value in writing
  ([IRS](https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contributions-quid-pro-quo-contributions)).
- Google Workspace for Nonprofits becomes possible.
- If the nonprofit is a new legal entity with its own EIN, Zeffy and other services set up under the LLC may have to be
  set up again, and the copyright line may change (*Inferred*).

## What it costs

| | Today | New site |
|---|---|---|
| Hosting | $480 a year for the droplet | $0 |
| Site software | Elementor Pro and Tickera renewals | $0. Astro is open source, and Sanity is on its free plan |
| Card payments | Stripe's standard 2.9% + 30¢ ([Stripe](https://stripe.com/pricing)), so a $25 ticket loses $1.03 | $0 on Zeffy once sales move to it, and today's fees until then. If Zeffy later stops taking the company, the alternative's own fees, such as about $0.85 a ticket on Ticket Tailor plus card fees |
| Donations | 8% to Fractured Atlas, card fees on the Stripe link | 8% to Fractured Atlas until the company's own 501(c)(3), then $0 on Zeffy. Whether the Stripe link stays is open question 4 |
| Email | Gmail | $0 for forwarding through Cloudflare. Google Workspace for Nonprofits, also $0, needs the company's own 501(c)(3). Sending through Cloudflare needs its $5-a-month plan |
| DNS | DigitalOcean | $0 on Cloudflare |
| Analytics | Jetpack Stats | $0 on Cloudflare Web Analytics |
| Domain | GoDaddy renewal | Cloudflare Registrar, at the registry's price |

## Trade-offs accepted

Zeffy's checkout pre-fills an optional tip to Zeffy, which buyers can lower to $0. Zeffy puts the share who leave one
at around 60% in one article ([Zeffy](https://support.zeffy.com/zeffy-really-is-free-no-fees-no-catch-4zjir)) and at
two in three on its pricing page ([Zeffy pricing](https://www.zeffy.com/home/free-online-fundraising-platform)). The
company still receives every dollar when the Zeffy account is its own. The same article says that in rare cases, where
large card sums bring few tips, Zeffy may set a temporary limit on card payments while still taking larger gifts by
bank transfer. The maintainer accepted the tip on 2 November 2026. The AG team heard it explained on 5 November 2026
and called Zeffy "a go", provided the nonprofit side is simple.

The layout lives in code. Content changes belong to the editors. A new kind of page, or a change to the design, is a
code change for the maintainer working with an agent.

### Ruled out

- React with Vite, the starting stack in this repository's `stack` skill, builds an app that renders content in the
  browser with JavaScript. Astro renders the content to plain HTML when the site is built, which suits the speed and
  search requirements of a content site, and it can still use TypeScript and React for any piece that needs to be
  interactive ([Astro](https://docs.astro.build/en/concepts/why-astro/)).
- Squarespace costs $19 to $99 a month on annual billing ([Squarespace](https://www.squarespace.com/pricing)). Its own
  donations and store charge card fees on top of that, and editors would be back to arranging layouts.
- EmDash, Cloudflare's CMS built on Astro, reached 1.0 on 28 September 2026
  ([Cloudflare](https://blog.cloudflare.com/emdash-cms-plugin-registry/)). On Cloudflare, its sandboxed plugins need
  Dynamic Workers, which only paid Workers accounts get, from $5 a month
  ([Cloudflare](https://developers.cloudflare.com/dynamic-workers/pricing/)). It also runs as a live app with a database
  that has to be upgraded and backed up (*Inferred*). It is the fallback if the content lead's Sanity test fails, and
  due another look in late 2027.
- WordPress without Elementor keeps the plugin updates that break the site.
- Git-based editors such as [Pages CMS](https://pagescms.org) keep the content inside the repository. This repository
  is public, so drafts and photos would be public the moment they were saved, and the repository would carry the whole
  media library.
- Zeffy through Fractured Atlas. Fractured Atlas's sponsorship cannot take ticket, class or merch money, and its
  projects may not open services in its name.
- Ticket Tailor and Square as an interim before Zeffy is in place, which would move every place of sale twice for a
  few weeks' use ([decision record 0002](decisions/0002-zeffy-without-interim-services.md)). They are the first
  candidates if Zeffy later stops taking the company. Ticket Tailor lists discounts for not-for-profits, though its
  half-price fees for registered charities would not apply yet ([Ticket Tailor](https://www.tickettailor.com/pricing)),
  and Square Online,
  at 3.3% + 30¢ an online sale on its free plan ([Square](https://squareup.com/us/en/online-store/plans)), qualifies
  only if it passes the sold-out test. As the long-term answer they lose to Zeffy, which does the same jobs for $0.

## Risks

- The content lead may find Sanity Studio no easier than Elementor, which would sink the design. She tries it on a
  real event before anything else is built on it. If it fails her, EmDash gets the same test on the same Astro site
  within a week.
- Zeffy approved the account with the company's legal name, which includes "LLC", but its eligibility page shuts out
  for-profit businesses, so it may later say it cannot take the company, pause or close the account, or take it only
  through another organization's 501(c)(3) (*Inferred*). That last route would put every payment, tickets and merch
  included, through that organization's bank account. An alternative then needs researching and setting up before
  the next show that sells tickets, which cannot sell through Tickera.
- Running side by side has no natural end, and a design of the site's own takes more rounds than restyling the old
  one would (*Inferred*). Meanwhile the old site's frozen content ages and two public sites show the company. The
  launch set and the agreement of the content lead, the company owner and the maintainer decide when it ends. The
  banner and the header rules keep the new site from competing with the old one, and the first Elementor Pro or
  Tickera renewal date forces a decision on the freeze.
- There is one part-time maintainer. Static hosting keeps the running work near zero, a second person can get into
  every account, and this repository's documents carry the reasoning for whoever comes next.
- Free plans change. Sanity content can be exported and the site only links to its payment services, so either can be
  swapped, at the cost of rebuilding that part.
- One company touches most of the stack. Cloudflare hosts the site and runs its DNS and analytics, will hold the
  domain's registration, and since 16 January 2026 has also employed the Astro team, though Astro stays open source
  under the MIT License ([Cloudflare](https://blog.cloudflare.com/astro-joins-cloudflare)).
- Stale content does not go away. Past events retire themselves, but somebody still has to post the next show.

## Open questions

1. Email. Cloudflare Email Routing forwards incoming mail to the Gmail inbox for free, but sending as the domain
   through Cloudflare needs its $5-a-month Workers plan
   ([Cloudflare](https://developers.cloudflare.com/email-service/platform/pricing/)). Google Workspace for Nonprofits
   gives real @authenticgrooves.com mailboxes that send and receive, free for eligible nonprofits
   ([Google](https://support.google.com/a/answer/2858465?hl=en)), but only once the company has its own 501(c)(3),
   because fiscally sponsored groups without one are not eligible
   ([Google](https://support.google.com/nonprofits/answer/3215869)). Which one? For the AG team.
2. What is the company's legal name, for the copyright line in the code's license? The AG team agreed on
   5 November 2026 to publish the code under the MIT License. For the AG team.
3. Is there an original file of the AG logo from whoever designed it, ideally one that scales to any size without
   blurring (a vector file, such as .svg, .ai or .eps)? Is there also a version that works on a light background,
   now that the header need not be black? The old site's media library holds several logo files, among them the white
   and purple one in its header. If there is no better file, the largest version on the old site is used. For the AG
   team.
4. Does any grant, or any gift that repeats every month, run through Fractured Atlas or the Stripe donation link? Until
   the company's own 501(c)(3) arrives, should gifts go only through Fractured Atlas, which makes them tax-deductible to
   the extent permitted by law and keeps 8%, or directly to the company as well, which is not deductible and costs card
   fees? And does the Stripe donation link stay? For the AG team.
5. Will a venue sell the tickets for Collections on 21 March 2027, as AXS did in 2026, and if not, when do they go on
   sale? No show uses Tickera, so they sell on Zeffy, on the alternative if Zeffy says no, or on the venue's
   ticketing. Previews & Pairings itself takes free registrations through a Google Form. For the AG team, now.
6. Will Zeffy take the company as it is now, counting the LLC as a nonprofit? Answered on 23 December 2026: yes. The
   account's organization information gives a legal name that includes "LLC", supplied when the account was created,
   and the type "Nonprofit organization that cannot emit tax receipts", and Zeffy has approved the account. That
   meets decision record 0001's test, so no written question goes to Zeffy
   ([decision record 0006](decisions/0006-zeffys-approval-counts-as-its-yes.md)). If Zeffy later says it cannot take
   the company, or pauses or closes the account, the maintainer and the AG team choose an alternative. If it later
   takes the company only through another organization's 501(c)(3), the AG team asks whether that is simple to set up
   then and simple to switch away from later, knowing that every payment would go to that organization's bank
   account. Fractured Atlas cannot be that organization.
7. Who, besides the maintainer, can get into each account: GitHub, Cloudflare, Sanity, Zeffy and any payment app,
   GoDaddy until the transfer, and Google Search Console? For the AG team.
8. How should the merch table, the donation-based classes and tickets to fundraisers work now? Through Fractured
   Atlas, a gift that comes with merch needs Fractured Atlas's partially deductible wording and a report of the item's
   value to the donor and to Fractured Atlas. Paid to the company, merch and class fees are sales. Once the company has
   its own 501(c)(3), its own receipts must show the deductible amount, with a written statement above $75. For the
   lawyer, before Previews & Pairings. Without an answer by then, the merch table sells merch at a price and gifts go
   separately through Fractured Atlas.
9. Do the company's own requests for donations need registration with the Colorado Secretary of State, which most
   charities asking for donations in Colorado must have
   ([Colorado](https://www.coloradosos.gov/pubs/charities/instructions/charity/registration.html))? And does merch, sold
   in person included, need state and Denver sales tax licences (*Inferred*)? Zeffy adds sales tax at whatever rate the
   company enters ([Zeffy](https://support.zeffy.com/add-taxes-to-ticket-price-store-items-or-auction-items-epdqq)).
   For the lawyer and whoever does the company's books, now.

## Sources

Prices and plan limits were checked on 2 November 2026, the rules added after the AG team's meeting were checked
on 5 November 2026, and Cloudflare's pages on custom domains, workers.dev and version addresses, and Sanity's on its
Growth trial, were read on 22 December 2026. Zeffy's eligibility page was read again on 23 December 2026. They change
often. Content from the linked sources was rephrased for compliance with licensing restrictions.
