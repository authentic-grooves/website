# 0004. Both sites side by side, the new one at redesign.authenticgrooves.com

Date: 22 December 2026

Status: Accepted on 22 December 2026, when the maintainer approved it, the agent's proposals marked below included.
Superseded in part on 23 December 2026 by [decision record 0005](0005-previews-and-pairings-without-tickera.md), which
drops the Tickera condition for cutover and turns the rule that no show after Previews & Pairings uses Tickera into a
rule that no show uses it. Superseded in part on 23 December 2026 by
[decision record 0006](0006-zeffys-approval-counts-as-its-yes.md), which drops the written question to Zeffy and the
rule that no answer within three weeks counts as a no.

## Context

At the AG team's meeting on 5 November 2026 the maintainer set a goal of a new site ready by December 2026. The plan
then suggested a cut-off of Friday 18 December 2026, so that Previews & Pairings, on 9 and 10 January 2027, never
depended on the new site, and the AG team was never recorded agreeing to it. While it was built, the new site was to
live at the web address Cloudflare gives it, kept out of search engines, and an address on the company's own domain
was ruled out. Zeffy was to answer by Friday 20 November 2026, with no answer counting as a no and an alternative
chosen by Friday 4 December 2026. Decision records 0002 and 0003 carry some of those dates.

Nothing was built by the cut-off. On 22 December 2026 the maintainer said that the AG team was fine with the dates
having passed ("don't stress"), and that:

- Previews & Pairings is "not actually a 'sale' event": it takes free registrations through Tickera on the old site.
- The old site keeps running while the new one is built, and "they can operate simultaneously", both "alive for a
  while". "Maybe at Previews and Pairings, they can announce the new site itself."
- For the new site he was "thinking something like redesign.authenticgrooves.com ... as a public thing".
- "Content is frozen", and content is validated and confirmed as the work goes.
- The company owner owns the company's Zeffy account, with the maintainer as a user with full access. It was "set up
  as while the AG team is going through the 501c3 stuff", with nothing in it
  yet. Its "bank identity says it can accept payments", and he wrote "it looks like it is a go" and "I think it should
  work". Whether its setup described the company as an LLC was asked and not answered.

## Decision

Decided by the maintainer:

- There is no cut-off. The two sites run side by side, the new one public at redesign.authenticgrooves.com, the name
  he suggested, once the domain's DNS is on Cloudflare, which a Worker's custom domain needs
  ([Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)). Until then it stays
  at the address Cloudflare gives it.
- Cutover comes once the launch set is published, the content lead, the company owner and the maintainer agree, no
  show is taking sales or registrations or checking people in through Tickera, and it is not the final week of any
  show's ticket sales, whoever sells them. So cutover follows Previews & Pairings.
- Until cutover the old site stays the place for changes, as the freeze already says, and the import carries them
  across.

Proposed by the agent, and part of what the maintainer approved:

- No show after Previews & Pairings uses Tickera, for sales or for registrations, so the old site's last job has an
  end.
- Until cutover, every workers.dev address of the new site and redesign.authenticgrooves.com stay out of search
  engines, so searches keep leading to authenticgrooves.com. A fixed banner on the new site, separate from the
  editors' announcement banner, says it is the new site in progress and links to the old one. Both come off at
  cutover.
- The new site is announced as coming, with redesign.authenticgrooves.com only once that address works, and never with
  the workers.dev address, which nothing can redirect at cutover and which Cloudflare means for projects that are not
  business-critical ([Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)).
- At cutover, redesign.authenticgrooves.com redirects to the same page on authenticgrooves.com, temporarily during
  the rollback window and permanently after it, so links shared before cutover keep working and a rollback leaves no
  remembered redirect behind.
- The dates for Zeffy's answer are replaced by one rule. Record 0001's test stands: Zeffy's verification counts as its
  yes only if the company was described accurately, as an LLC working toward 501(c)(3) status. Nobody has confirmed
  that it was, and Zeffy's eligibility page shuts out for-profit businesses
  ([Zeffy](https://support.zeffy.com/is-my-organization-eligible-to-use-zeffy-8m24r)), so a written question goes to
  Zeffy now, and no campaign takes money before a yes. No answer within three weeks of the question counts as a no,
  and the maintainer and the AG team then choose an alternative in time for the next show that sells tickets.
- The DNS move lands either by Monday 4 January 2027 or after Sunday 10 January 2027, not in the five days before
  Previews & Pairings, and keeps the old site's records unproxied until after the show.

This supersedes, in record 0002, the dates for Zeffy's answer and for choosing an alternative, the three paths for
Previews & Pairings, the consequence that cutover can wait on Zeffy or its alternative, and the rule that no later
show goes on sale through Tickera, which it widens to registrations. In record 0003 it supersedes the consequence that
the plan dates the choice of a design direction and a go or no-go before the cut-off.

## Consequences

- The design no longer races a cut-off. The AG team chooses a direction before increment 6 builds pages in it.
- The domain's DNS moves to Cloudflare before cutover needs it, while the old site still takes registrations for
  Previews & Pairings. The records are copied exactly and stay unproxied, so the old site carries on unchanged
  (*Inferred*).
- Two public sites show the company until cutover. Search engines see only the old one, and the AG team and visitors can
  see the new one, which suits checking content as it comes across.
- Until cutover, the pay-or-give page and the ticket and store links live in both places. Everything else goes in
  once, on the old site, and the import carries it across.
- The freeze lasts until cutover, so the old site's content ages. If cutover has not happened by the first Elementor
  Pro or Tickera renewal date, the content lead and the maintainer decide whether to keep the freeze or lift it.
- Fractured Atlas approves the new site's wording about gifts before it is published on the preview site, which is
  public, rather than before cutover.
- The old site's certificate renewed itself on 21 December 2026 and was valid until 21 March 2027 when checked on
  22 December 2026.
