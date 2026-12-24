# 0006. Zeffy's approval of the account counts as its yes

Date: 23 December 2026

Status: Accepted on 23 December 2026, when the maintainer approved it

## Context

[Decision record 0001](0001-not-yet-a-501c3.md) lets Zeffy carry money only once it accepts the company, and lets
Zeffy's verification of the account count as its yes only if the company was described accurately, as an LLC working
toward 501(c)(3) status. [Decision record 0004](0004-both-sites-side-by-side.md) kept that test. Nobody had confirmed
that the account described the company that way, so record 0004 decided to send Zeffy a written question, and
counted no answer within three weeks as a no. The question had not been sent by 23 December 2026.

On 22 December 2026 the account's bank and identity check said it could accept payments. On 23 December 2026 the
maintainer, who has full access to the company owner's Zeffy account as a user, read the account's organization
information:

- The legal name includes "LLC", supplied when the account was created.
- The organization type is "Nonprofit organization that cannot emit tax receipts".
- Zeffy has approved the account.

Zeffy's eligibility page, read on 23 December 2026, says a US organization still waiting for 501(c) status can start
with an EIN and a bank account in its name, and that for-profit businesses are not eligible unless they are
fundraising for a verified nonprofit
([Zeffy](https://support.zeffy.com/is-my-organization-eligible-to-use-zeffy-8m24r)).

## Decision

- The approval meets record 0001's test, so it counts as Zeffy's yes.
- The written question in record 0004 is not sent. Sending it anyway, as insurance, was considered and not chosen:
  the account's own record already tells Zeffy that the company is an LLC.
- No tax receipt goes out in the company's name. The account's type cannot issue them.
- Gifts stay with Fractured Atlas until the company's own 501(c)(3), so no donation campaign runs on Zeffy.
- The store opens to the public only after the lawyer has answered on merch given for gifts and on sales tax (design
  open questions 8 and 9).
- The first payment through Zeffy is the maintainer's own test purchase, refunded, with the campaign closed or
  unpublished afterwards, because Zeffy publishes a campaign as soon as its setup is finished
  ([Zeffy](https://support.zeffy.com/understanding-campaign-visibility-and-privacy-38obv)).

This supersedes, in record 0004, the written question to Zeffy and the rule that no answer within three weeks of it
counts as a no.

## Consequences

- The three-week clock falls away, and with it the search for an alternative when Zeffy is silent.
- An alternative is still needed if Zeffy later says it cannot take the company, or pauses or closes the account.
- Increment 8 can take money now, apart from the store.
