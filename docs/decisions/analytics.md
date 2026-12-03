# Decision: analytics

## The question

- **The question:** How can Football Academy measure which public pages users visit without collecting unnecessary personal information or paying for another service?
- **The need or requirement behind it:** The project requires an analytics decision and a working measurement tool. We want to understand interest in training sessions and coach profiles.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | No additional tracking or setup | No evidence of page popularity |
| Vercel Web Analytics on Hobby | Aggregated page views, visitor counts and device information | Configuration and privacy review; no custom events on Hobby |

## The decision

- **We chose:** Vercel Web Analytics on the existing Hobby plan.
- **What we installed, and where its settings are:** The starter already includes @vercel/analytics. On 2 December 2026 the project owner enabled Analytics in Vercel, set NEXT_PUBLIC_ANALYTICS=vercel for Production only and redeployed successfully. PR #7 added a client-side filter to exclude confirmation routes and remove query strings and fragments from other event URLs. The live privacy page describes analytics, including the cookie-free design and 24-hour temporary identifier, updated on 3 December 2026.
- **How we checked that it does what we expected:** On 2 December 2026 the project owner visited several live public pages. The Vercel dashboard showed one visitor, five page views and a 0% bounce rate. After PR #7 was merged and Production was Ready, the project owner inspected Chrome Network requests using the view filter. Reloading an ordinary public page produced a successful page-view request (HTTP 200). After completing a fictional booking, clearing the log and reloading the confirmation page produced no matching view request (0 of 26 requests). This verifies the observed page-view behaviour; it does not establish that every referrer or event payload is free of sensitive information.
- **Who took part in the decision:** Oumayma Aouassar, with AI assistance. Other team members' approval has not been confirmed.

## Why

- **Why we chose it:** The repository already contains the package and an environment-variable switch. The project already runs on Vercel. The Hobby activation screen and pricing documentation show 50,000 monthly events shared across projects, a one-month reporting window and no custom events. The provider documents cookie-free analytics and URL redaction.
- **What this evidence cannot tell us:** Page views do not prove that a booking was completed or that users were satisfied. The tests confirm basic collection and the observed confirmation-page exclusion, not meaningful traffic trends, complete payload coverage or legal compliance.

## Consequences

- **Its cost in money and in time:** No extra analytics charge on Hobby; collection is capped. Setup, privacy review and verification take project time.
- **Who maintains it:** The Vercel project owner maintains the configuration and checks usage; the team maintains the privacy text and code.
- **What we give up:** Custom events and longer reporting history are unavailable on Hobby. Actual booking totals must be checked in the private admin panel, not inferred from page views.
- **How we could leave the tool later:** Remove NEXT_PUBLIC_ANALYTICS from Production, redeploy, disable Web Analytics in the project dashboard and update the privacy notice.
- **The data it collects about our users, and whether it needs a cookie banner:** Vercel reports page URLs, referrers, approximate location and browser/device information in aggregate, using a short-lived request-derived identifier rather than analytics cookies. The filter excludes booking confirmation events and strips query strings and fragments. The provider's cookie-free design avoids analytics cookies; it does not by itself establish that consent is unnecessary under all applicable privacy rules. Review local requirements before any real public launch. The existing admin login cookies are separate.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| Pricing for Web Analytics | https://vercel.com/docs/analytics/limits-and-pricing | 2 December 2026 |
| Privacy and Compliance | https://vercel.com/docs/analytics/privacy-policy | 2 December 2026 |
| Redacting Sensitive Data | https://vercel.com/docs/analytics/redacting-sensitive-data | 2 December 2026 |

## Review when

Review if the team needs booking conversion metrics, approaches the free quota, adds routes with sensitive information, changes analytics providers or prepares a real public launch.
