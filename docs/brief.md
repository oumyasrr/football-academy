# Project brief

Prepared for oumyasrr with AI assistance, 3 December 2026.

## What the site is for

- **The promise:** Football Academy helps football players find and reserve suitable training sessions, so that the academy can plan its coaching and available places.
- **Who runs it:** A six-member student team at Ghent University.
- **What it offers:** Technical Skills, Finishing & Shooting, and Speed & Agility training, with coach profiles and reservable time slots.
- **Real or made up:** A fictional academy in Ghent, created for the Building Better Websites course. No real training takes place.

## Its users

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| Football player | Choose a suitable training and reserve a place | A saved demonstration booking with the selected time |
| Player exploring coaching options | Compare coaches and their specialisations | A clear idea of which coach and training suit their goals |
| Academy administrator | Manage programmes, coaches, capacity and bookings | Current training information and a record of reservations |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| [360 Football Training](https://360ft.be/) | 3 December 2026 (AI-assisted review of retrieved page content) | Present distinct training programmes with practical schedules and clear registration links. |
| [RAAL Performance Academy](https://www.raal.be/raal-performance-academy/) | 3 December 2026 (AI-assisted review of retrieved page content) | Explain the skills developed, coaching qualifications, training times and location before registration. |

| What we do not know yet | How and when we will find out |
| --- | --- |
| Whether a wider range of players can select a suitable programme without assistance | Test both tasks with additional users before any real-world launch. |
| Which programmes would attract the most interest | Review aggregate page views and demonstration booking counts during further testing; these do not establish real demand. |

## The two tasks, ranked

1. **Task 1 (the primary task):** Choose a football training and reserve a place.
   - **Type:** Transactional.
   - **Outcome:** The booking is saved for an available time slot and the user sees a confirmation.
   - **When it fails:** The user cannot reserve a place reliably, and the academy cannot plan capacity.
2. **Task 2:** Find a coach with a suitable specialisation and explore the training sessions they lead.
   - **Type:** Informational.
   - **Outcome:** The user understands the coach's expertise and can reach a related training page.
   - **When it fails:** The user has less information to decide which training suits their needs.

**Why task 1 must work first:** Reserving a place is the central service of the site. Coach information supports that decision, but it cannot replace a reliable booking and capacity record.

## Constraints

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- Fictional coaches and venue; no real bookings or monitored contact address. The project is limited to the course scope.

## Not in this version

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Online payments | The academy is fictional and the course prohibits payments. | A separate real-world project has permission and appropriate safeguards. |
| Waiting lists and self-service cancellations | The current scope prioritises the basic reservation and coach discovery tasks. | User testing shows a recurring need to manage full sessions or change bookings. |
| Personal player accounts and progress tracking | Not required for the two main tasks; would introduce additional personal data. | A future project establishes a genuine need and suitable privacy safeguards. |
