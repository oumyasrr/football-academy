# Design rationale

Prepared for oumyasrr with AI assistance, 3 December 2026.

## Sketches

- **Our sketches:** These are retrospective schematic drawings of the homepage before and after the observed test, not original pre-build sketches.

![Homepage layout sketches](design-sketches.svg)

- **What we changed between them:** The first homepage linked directly to the newest training. PR #11 exposed all three programmes and linked the primary action to the overview. PR #12 shortened the previews, aligned desktop buttons and corrected mobile clipping. The revised booking flow was successfully retested.

## Palette and type

All values are defined in src/app/(site)/globals.css. The inherited token names are retained for component compatibility.

| Colour (its name and value) | What it is used for |
| --- | --- |
| ink #10271e | Main text, frames, primary buttons |
| ink-soft #435b4e | Secondary text |
| canvas #ffffff | Page and card background |
| line #cedbd2 | Subtle borders |
| link and focus #17643d | Links and keyboard focus |
| blue-tint #edf4ef | Light green neutral background |
| mint #a8e64b | Signature brand accent and success marker |
| mint-tint #d4efad | Light accent and selection |
| mint-wash #f0f8e8 | Success background |
| purple #72b58a | Secondary green accent |
| purple-tint #c4e1ce | Secondary tint |
| purple-wash #eef7f0 | Secondary wash |
| coral #e36b65 | Training card accent and error marker |
| coral-tint #f7c5c1 | Coral tint |
| coral-wash #fff0ef | Error background |
| yellow #eac65a | Warning marker |
| yellow-tint #f7e9b5 | Warning tint |
| yellow-wash #fff9e8 | Warning background |

Brand, success, warning, error and info aliases reference these existing tokens rather than duplicating colour values.

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| #10271e | #ffffff | 15.78:1 | WCAG relative luminance formula, calculated from CSS values |
| #435b4e | #ffffff | 7.38:1 | WCAG relative luminance formula, calculated from CSS values |
| #17643d | #ffffff | 7.18:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #edf4ef | 14.12:1 | WCAG relative luminance formula, calculated from CSS values |
| #435b4e | #edf4ef | 6.60:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #a8e64b | 10.58:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #d4efad | 12.58:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #f0f8e8 | 14.50:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #72b58a | 6.53:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #c4e1ce | 11.28:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #eef7f0 | 14.42:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #e36b65 | 4.93:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #f7c5c1 | 10.30:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #fff0ef | 14.25:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #eac65a | 9.56:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #f7e9b5 | 12.98:1 | WCAG relative luminance formula, calculated from CSS values |
| #10271e | #fff9e8 | 15.00:1 | WCAG relative luminance formula, calculated from CSS values |
| #ffffff | #10271e | 15.78:1 | WCAG relative luminance formula, calculated from CSS values |
| #17643d | #edf4ef | 6.42:1 | WCAG relative luminance formula, calculated from CSS values |

These are calculated token-pair contrasts, not a complete rendered-page accessibility audit. The listed pairs meet 4.5:1 for normal text; accents and subtle borders are not used as standalone running text.

- **Our fonts and sizes:** Hanken Grotesk, with system sans-serif fallback. Body text is 1.0625rem (17px at the default root size), line height 1.65. Small text is 0.875rem; headings use 1.25rem to responsive 4.5rem sizes and heavy weights (850–900 in base heading styles).
- **Why these colours and fonts fit our users:** Dark green and lime evoke the pitch and an energetic sporting identity. White space and dark readable text keep schedules and form controls clear. The retained font is readable and avoids adding another font dependency.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | Stacked hero and one column of compact training cards | Hero with image and three training cards in a row |
| Training overview | One column of programme cards | Readable single-column list with wider cards |
| Training detail | Stacked content, coaches and booking controls | More horizontal room for the programme and booking controls |
| Coaches overview | Single-column coach cards | Two-column coach grid |
| Coach detail | Biography and related training links in a readable flow | Wider reading area and related training cards |
| About | Single-column text | Constrained reading width |
| Contact | Stacked contact information and map | Wider map and readable contact information |

The 390px homepage was visually checked after PR #12. The laptop layout describes the responsive design; exact 1100px verification remains a release check.

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | Show remaining places, saving status and confirmation | Training detail and booking form |
| Error prevention | Disable submission while pending and check capacity on the server | Booking form |
| Signifiers | Clearly labelled buttons and underlined text links | Navigation and training cards |
| Recognition rather than recall | Show all three programmes and coach specialisations | Home, training overview, coaches overview |
| Consistency | Reuse shared components, design tokens and visible focus rings | Across public pages |

## Forms and feedback

**Form:** Training booking form on /clinics/[slug].

| State | What the user sees |
| --- | --- |
| Empty | Choose a time slot, enter name and email; note is optional. |
| Pending | Saving your booking…; submit button disabled and status announced to assistive technology. |
| Invalid | Not saved notice and links to field-specific errors when available. |
| Full | Not saved notice with the slot-specific error; server capacity check prevents overbooking. |
| Failed | If the connection is lost, Not confirmed explains that the result is unknown and invites a retry. |
| Repeated | Pending state prevents an immediate second submission; the requestId mechanism returns the original booking on retry rather than saving a duplicate. |
| Saved | Booking saved confirmation with training and selected time. |

The pending and error states are described from the existing code; not all were exercised on the final live version.

## What makes it our own

- **What differs from the starter:** Football-specific copy, shield identity, green palette, tighter corners, football pitch image, three compact homepage programme previews, coach profiles and reciprocal training links, and illustrative map.
- **What we kept from the starter, and why it fits our users:** Hanken Grotesk, reusable cards, visible keyboard focus, responsive navigation and the existing capacity-aware booking form. These support the two tasks without unnecessary new complexity.
