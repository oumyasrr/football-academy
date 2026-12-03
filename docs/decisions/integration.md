# Decision: an integration

## The question

- **The question:** How can users see the geographical context of the fictional Football Academy in Ghent?
- **The need or requirement behind it:** The project requires an external integration; a map complements the location information on the Contact page without changing the existing booking process.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | Location as plain text | Users would need to look up Ghent themselves |
| OpenStreetMap | Interactive embedded map and external map link | Setup, external network requests and privacy review |
| Resend | Booking confirmation emails | Account and email configuration; unnecessary processing of test email addresses for this fictional project |

## The decision

- **We chose:** OpenStreetMap on the Contact page.
- **What we installed, and where its settings are:** An iframe using the OpenStreetMap export URL in src/app/(site)/contact/page.tsx, following recipe R11. The map shows an illustrative point near the Blaarmeersen sports park entrance in Ghent, explicitly not a real training venue. A separate link and the existing location text remain available. No API key is needed.
- **How we checked that it does what we expected:** The initial city-centre map loaded on desktop, with visible attribution; zoom and the external link worked according to the tester. After PR #9 was deployed on 3 December 2026, the revised Blaarmeersen map was visually checked on desktop and mobile. The map loaded, fitted the page, displayed attribution and retained the external link and illustrative-location notice. The live privacy page was updated and checked on the same day. PR #10 improved contact spacing. The project owner confirmed on 3 December 2026 that the revised external link opens the correct Blaarmeersen location. Exact final layout width verification remains separate.
- **Who took part in the decision:** Oumayma Aouassar with AI assistance; other team members' approval is not yet confirmed.

## Why

- **Why we chose it:** The course's R11 recipe provides an embed pattern, and OpenStreetMap's Export documentation confirms interactive HTML embeds and markers. The site already has a booking system, so a separate calendar or email service is unnecessary. The fictional location is identified as illustrative to avoid misleading users.
- **What this evidence cannot tell us:** Documentation does not establish that the map will load on every device or that users find it helpful; live testing is needed.

## Consequences

- **The accounts it needs, and its cost in money and in time:** No additional account or API key for the public embed; implementation and verification take project time.
- **Who maintains it:** The team maintains the map coordinates, label and privacy notice; the repository owner manages deployments.
- **What we give up:** No real venue directions, routing or custom map data; this is a demonstration only.
- **How we could leave the service later:** Remove the map section from Contact, redeploy and update the privacy notice.
- **The personal data that leaves our site, and whether it needs a cookie banner:** The map provider receives network information including IP address and browser information when the iframe loads. No booking fields are passed to it; the iframe uses a no-referrer policy. The provider may use cookies. The live privacy page now explains the external map, technical information received by the provider, illustrative location and absence of booking fields in the embed, with a link to the provider privacy policy. Consent requirements should be assessed before a real launch. No blanket claim of cookie-free operation is made.
- **What happens to our site when the service is down:** Contact text and booking functionality remain available independently of the map.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap Export | https://wiki.openstreetmap.org/wiki/Export | 3 December 2026 |
| OpenStreetMap Foundation Privacy Policy | https://osmfoundation.org/wiki/Privacy_Policy | 3 December 2026 |

The revised marker uses the entrance coordinates published by Stad Gent: https://stad.gent/nl/blaarmeersen/plan-en-contact-blaarmeersen (checked 3 December 2026). The academy has no affiliation with the park.

## Review when

Review if the map stops loading, the project adopts a real venue, or the provider's privacy or usage terms change.
