# 0005. Previews & Pairings registers through a Google Form, and no show uses Tickera

Date: 23 December 2026

Status: Accepted on 23 December 2026, when the maintainer approved it

## Context

The design, the delivery plan and [decision record 0004](0004-both-sites-side-by-side.md) said that Previews &
Pairings, on 9 and 10 January 2027, takes free registrations through Tickera on the old site. Three rules rested on
that:

- Cutover waits until no show is taking sales or registrations, or checking people in, through Tickera, because
  Tickera needs the old site at the domain.
- One Tickera check-in key stays for the door phone until after the show (*Inferred* at the time: if the door checks
  people in with Tickera's app).
- The old site's DNS records stay unproxied until after the show, so Cloudflare's checks cannot get between Tickera's
  check-in app and WordPress (*Inferred*). The design and the plan gave this reason; record 0004 kept the records
  unproxied without giving one.

On 23 December 2026 the old site's events page (/upcomingevents/), read as a visitor sees it, linked "Reserve your
seat HERE" to a Google Form, and the maintainer confirmed that the show takes its registrations through that form
alone. The show's flyer says "Reserve your seat NOW!" and prints www.AuthenticGrooves.com. The same day the
maintainer published the show on the new site's preview, with its reservation link going to the same form.

The records were wrong about how Previews & Pairings takes registrations. Record 0004 lists the Tickera claim among
what the maintainer reported on 22 December 2026, outside the words it quotes from him, and where the claim came from
was not recorded. The error ran toward caution: it held cutover and a key deletion back for a dependency that did not
exist, and it claimed no protection that was missing.

## Decision

- No show uses Tickera, for sales, registrations or checking people in. Previews & Pairings uses the Google Form, and
  record 0004 had already ruled Tickera out for every later show.
- Cutover comes once the launch set is published, the content lead, the company owner and the maintainer agree, and it
  is not the final week of any show's ticket sales or registrations, whoever takes them. The Tickera condition goes.
- The maintainer deletes every Tickera check-in key now, with no exception for a door phone. The keys let an app read
  ticket buyers' details.
- Nothing needs Tickera renewed. Tickera says an expired licence keeps a site's events, orders and attendees, and stops
  check-in through its app and its updates
  ([Tickera](https://tickera.com/tickera-documentation/happens-licence-expires/)). Whether it is renewed or left to
  lapse is for the maintainer and the AG team.
- The DNS move keeps its timing, by Monday 4 January 2027 or after Sunday 10 January 2027 and not in the five days
  before the show, and keeps the old site's records unproxied until after the show. The reason changes. Until the
  show, the old site's events page carries its reservation link and its flyer sends people to the old site, so a DNS
  or proxy mistake close to the show would cost registrations. A wrong proxy setting can break WordPress's pages or
  its admin (*Inferred*).

This supersedes, in record 0004, the Tickera condition for cutover and the rule that no show after Previews &
Pairings uses Tickera, which it widens to every show. It also replaces the reason the design and the delivery plan
gave for keeping the old site's records unproxied.

## Consequences

- The cutover rule rules out 3 to 10 January 2027, the week before Previews & Pairings and the show itself
  (*Inferred*: its registrations stay open until the show). Cutover is expected after the show in any case, because
  the launch set cannot be ready before then (*Inferred*).
- Both sites lead to one Google Form, so registrations stay in one list. Its responses are records about people, and
  they stay in the Google account that owns the form, never in this repository.
- Tickera's records of past shows stay in WordPress, which an expired licence does not remove, until increment 10's
  exports and final backup at cutover.
