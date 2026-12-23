# 0002. Zeffy, with no interim services

Date: 5 November 2026

Status: Accepted. Superseded in part on 22 December 2026 by
[decision record 0004](0004-both-sites-side-by-side.md), which drops the dates for Zeffy's answer and for choosing an
alternative, the three paths for Previews & Pairings and the consequence that cutover can wait on Zeffy, and widens
the rule that no later show goes on sale through Tickera to registrations.

## Context

Decision record 0001 had other services carry tickets, merch and payments in person until Zeffy is in place, so that
the new site never waits on Zeffy. The design named Ticket Tailor for tickets and Square for merch and for payments
in person, set up by the company owner while Zeffy decides whether it accepts the company.

On 5 November 2026, after reading the design, the maintainer decided against setting up services that Zeffy might
replace within weeks. He expects Zeffy's answer within a week. At the AG team's meeting the same day, he had told the
AG team that the new site would carry placeholders for the Zeffy pieces, and an AG team member's first thought was to
have the new site and Zeffy live for Previews & Pairings, on 9 and 10 January 2027. Zeffy's own pages disagree on
whether it takes a company like this one: its eligibility page shuts out for-profit businesses, and its fiscal
sponsorship page says formal nonprofit status is not needed.

Tickera sells the company's own shows today and works only while WordPress serves the domain, because its check-in
app signs in to the WordPress site ([Tickera](https://tickera.com/tickera-documentation/checkinera-apps/)). A show
that sells through it holds cutover back until the show is over.

## Decision

- No interim service is set up while Zeffy answers. Meanwhile tickets and merch keep selling through Tickera and
  WooCommerce on the old site, payments in person carry on as they do now, and gifts go through Fractured Atlas.
- The new site assumes Zeffy. An upcoming show of the company's own can have no ticket link yet, and its page then
  says tickets are coming. The merch page says merch is sold at shows until there is a store to link to.
- Zeffy answers by Friday 20 November 2026, and no answer by then counts as a no. If Zeffy says no, or takes the
  company only through another organization's 501(c)(3) and the AG team holds off, as it said on 5 November it would
  if that route is not simple, the maintainer and the AG team research an alternative and choose it by Friday
  4 December 2026. Ticket Tailor and Square, researched on 2 November 2026, are the first candidates.
- Previews & Pairings takes one of three paths. On Zeffy, if Zeffy is live before the show's tickets go on sale. On
  the alternative, if Zeffy has said no and the alternative is ready in time, which it aims to be. Otherwise through
  Tickera on the old site, with cutover after the show. The maintainer accepts that a pivot may miss the goal of a new
  site live for the show.
- No show after Previews & Pairings goes on sale through Tickera, so the third path has an end.
- This supersedes the decision in record 0001 that other services carry tickets, merch and payments in person until
  Zeffy is in place. The rest of record 0001 stands.

## Consequences

- Cutover can wait on Zeffy or its alternative, because no cutover happens while a show still sells or checks in
  through Tickera.
- If Zeffy's store is not open by cutover, the online shop closes before it, and merch is sold only in person until
  the store opens. Most merch handed over in person already goes as a thank-you for a donation (*Inferred*: from the
  maintainer; how much merch sells online is for the content lead to confirm).
- No place of sale moves twice, from the old site to an interim service and then to Zeffy, and nobody keeps an
  account open for a few weeks' use.
- Moving tickets and merch to Zeffy becomes an increment of its own in the delivery plan, landing whenever Zeffy says
  yes, so no code waits on Zeffy's answer.
