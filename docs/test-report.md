# Test report

Team 14 – Football Academy | 3 December 2026

Based on the actual test observations reported by the project owner.

## What was tested, and how

- **Task:** Book a football training session of your choice using made-up details. The exact spoken wording was not recorded.
- **Who took part:** A family member completed the observed test. His prior familiarity with the site was not recorded. A friend also completed a separate, unobserved booking test and reported through WhatsApp that everything was clear.
- **Success:** Choose a training and time slot, submit the booking and see the booking confirmation.
- **Version of the site:** https://football-academy-puce.vercel.app/ — initial test before PR #11; final retest after PRs #11 and #12.
- **Device and browser:** Smartphone, Safari, for the observed family-member test.
- **Place:** In the presence of the observer; exact setting not recorded.
- **Date of the test:** 3 December 2026.

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | The family member completed a booking and found the process clear. The observer noticed that the home page's main booking link opened Speed & Agility Training directly and only that programme was displayed below it. | The task works, but the entry point may suggest that only one programme is offered. | The tester did not report confusion; we do not know how other first-time users would interpret the page. |
| 2 | During the subsequent mobile layout review at 390 × 844, the observer noticed that the new training cards were long and clipped at the right edge. | The homepage needs shorter previews and a layout that fits narrow screens. | This was a separate visual review, not a difficulty reported by the family member. |

## What we changed, and the retest

- **Finding:** 1
- **Fixed or not fixed:** Fixed to make the training choices explicit.
- **What we changed:** The main booking link now opens the training overview, and the homepage shows all three training programmes.
- **Pull request:** #11

- **Finding:** 2
- **Fixed or not fixed:** Fixed to improve readability and fit at phone width.
- **What we changed:** Shorter previews using the first sentence of each training summary, responsive card sizing, Explore training links and aligned buttons on desktop.
- **Pull request:** #12

**Retest:** On 3 December 2026 the same family member found the information quickly on the revised site. The initial follow-up did not include submitting a booking; a further retest completed a new booking successfully, as confirmed by the observer. The project owner also checked the revised homepage at 390 × 844 and desktop width: the cards fitted the visible phone screen and the desktop buttons aligned. No timed comparison was recorded.

## The release check

- **Device and browser:** On 2 December 2026, desktop Chrome and Chrome responsive mode at 390 × 844. Both tasks (booking a training and finding a coach and related training) were completed. On 3 December, the revised homepage was visually checked at desktop and phone width, and the primary task was retested by the family member.
- **What we found with the keyboard only, and at phone width:** On 2 December both tasks were completed using Tab and Enter, with visible focus, and both were completed at phone width. The revised homepage was checked visually on 3 December; both tasks were subsequently repeated successfully in Chrome mobile emulation (requested 390 × 844), with screenshots of the booking confirmation and related training detail. The project owner also confirmed successful keyboard-only completion of both tasks on 3 December.
- **Capacity check (R12), 3 December 2026:** A temporary Technical Skills slot for 19 December at 11:00 with one place was booked and displayed Full. Capacity was raised to two; two browser tabs showed one place left. The first submission succeeded and the stale second submission was refused with “This slot is full. Choose another time.” Admin showed exactly Capacity Test 1 and Capacity Test 2, not Capacity Test 3. This was a sequential stale-form test, not a simultaneous load test.
- **Future availability:** Seven regular slots were added and verified in admin, through 17 January 2027.
- **Performance (R11):** PageSpeed Insights mobile, 3 December 2026. Homepage screenshot at 18:01 CET: Lighthouse 13.6.0, emulated Moto G Power, single page load; performance, accessibility, best practices and SEO all 100. FCP 0.8 s, LCP 0.8 s, TBT 0 ms, CLS 0, Speed Index 2.3 s. No real-user field data available. The project owner reported a performance score of 100 for /clinics/technical-skills-training; detailed metrics not supplied. Both exceed the proposed 80 target. These are lab tests, not a complete accessibility or load audit.
- **Our decision:** Both task regression checks passed on 3 December; hold final hand-in until remaining release checks and documentation are complete. The current educational demonstration is deployed.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Screen reader use and a wider range of real devices | Some users may have difficulty understanding form controls or feedback. |
| Performance under heavy traffic and concurrent bookings on the final live version | Slow responses or capacity conflicts may occur under load. |
