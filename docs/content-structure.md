# Content and structure

Prepared for oumyasrr with AI assistance, 3 December 2026.

The transactional collection is bookings, with name as the record naming field; the starter booking task is retained.

## Content inventory

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Three training programmes and summaries | Which skills can I improve? | Fictional programme records in admin | Transactional task owner | Home, training overview, training detail | checked |
| Dates, times and places | When can I train and is there room? | Time Slots records and booking capacity | Content model and data owner | Training detail | checked |
| Booking fields and confirmation | How do I reserve a place? | Booking form and saved records | Transactional task owner | Training detail, confirmation | checked |
| Coach names, biographies and specialisations | Which coach suits my goals? | Fictional Coaches records | Informational task owner | Coaches overview and detail, training detail | checked |
| Academy mission and project status | What is this academy? | Project brief and Pages records | Informational task owner | Home, About | checked |
| Contact, equipment and location | Where is it and what should I bring? | Site facts and Contact page; illustrative map | Informational task owner | Contact | checked |
| Privacy information | What data is processed? | Analytics and integration decisions | Releases and repository owner | Privacy | checked |
| Football training image | What is the topic? | AI-generated image in Media | Design and accessibility owner | Home, training pages | checked |

## Content model

| Collection | Its fields |
| --- | --- |
| Training sessions (clinics) | name, slug, day, startTime, endTime, summary, coaches (relationship), timeSlots (join) |
| Coaches (coaches) | name, slug, specialisation, biography, trainingSessions (join) |
| Time slots (timeSlots) | clinic, startsAt, places, label (virtual), bookings (private join) |
| Bookings (bookings) | timeSlot, name, email, note, requestId, member (optional members-area relationship) |

System IDs and timestamps are omitted from this domain overview. The optional members area is outside the project scope.

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Training sessions and coaches | Many-to-many; stored in clinics.coaches, reverse join in coaches.trainingSessions |
| Training sessions and time slots | One-to-many; stored in timeSlots.clinic |
| Time slots and bookings | One-to-many; stored in bookings.timeSlot, limited by capacity |

- **Our many-to-many:** Each training detail at /clinics/[slug] shows its coaches and each coach detail at /coaches/[slug] shows their training sessions. Both directions were tested on the live site on 2 December 2026.
- **Our drawing:** The following diagram documents the implemented model retrospectively; it is not an original pre-build sketch.

![Football Academy content model](content-model.svg)

## Sitemap

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | / | Introduce the academy and training choices | Training overview, training details, main navigation |
| Training sessions | /clinics | List programmes and summaries | Training detail |
| Training detail | /clinics/[slug] | Show programme, coaches, available slots and booking form | Coach detail, booking confirmation |
| Our Coaches | /coaches | List coaches and their expertise | Coach detail |
| Coach detail | /coaches/[slug] | Show biography and related training | Training detail |
| About | /about | Explain mission and fictional project | Main navigation |
| Contact | /contact | Explain enquiries, equipment and illustrative location | External map, main navigation |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | /clinics/[slug]/booked |
| The privacy page | /privacy |
| The not-found page | An unknown address, e.g. /does-not-exist, displays the not-found page |

Seven page types count; dynamic record pages are counted once each according to the course guidance.

## Navigation labels

- **The words in our main menu:** Home, Training sessions, Our Coaches, About, Contact.
- **Why users will understand these words:** The labels describe the user's goal directly. Training sessions replaces the starter's repair terminology in public navigation; internal clinic route names remain stable.

## Each user task, step by step

**Task 1:** Choose and book a football training.

1. On Home choose **Book a training session** to open the training overview.
2. Choose a programme and select **Book a time slot** to open its detail page.
3. Review the programme and choose an available future time slot.
4. Enter a made-up name and email address, optionally add a note, and choose **Book this slot**.
5. The confirmation says **Booking saved** and shows the selected training and time.

**Task 2:** Find a suitable coach and their training.

1. Choose **Our Coaches** in the main menu.
2. Compare the specialisations and select **View coach profile** for a suitable coach.
3. Read the biography and related training sessions, then choose **View training**.
4. The training detail shows the programme and its coaches, including the selected coach.
