# Hand-over

Prepared for oumyasrr with AI assistance, 3 December 2026.

## Who owns what

- **Live site:** https://football-academy-puce.vercel.app/
- **Repository:** https://github.com/oumyasrr/football-academy
- **Admin screen:** https://football-academy-puce.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | Code and project documentation | oumyasrr |
| Vercel | Live site and deployment settings | Oumayma's personal Vercel workspace, project football-academy |
| Neon | PostgreSQL database | Connected through the same Vercel workspace; separate Neon account identifier not confirmed |
| Vercel Blob | Public website images | Same Vercel workspace, football-academy-blob |

Production secrets remain in Vercel settings; local development secrets remain in the owner's untracked .env.local. No credentials belong in the repository or group chat.

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | Content model and data owner, with task owners (proposed ongoing responsibility) | Oumayma has verified admin access; other editor accounts not confirmed | 3 December 2026: privacy content edited and checked |
| Access | Releases and repository owner | Oumayma; GitHub collaborators have their own accounts | 2 December 2026: collaborator invitations checked; full access review pending |
| Updates | Releases and repository owner | Oumayma and authorised repository contributors | 3 December 2026: code changes deployed; dependency security remediation not tested |
| Monitoring | Research and testing owner, with releases owner (proposed) | Oumayma can access Vercel dashboard; public checks require no account | 3 December 2026: live booking retest; 2 December: analytics dashboard verified |
| Backup and restore | No role yet; assign to content model and data owner with account owner | Oumayma controls connected database; other access not confirmed | Never: no independent backup and restore exercise recorded |
| Ownership | Releases and repository owner | Oumayma | 3 December 2026: repository and live project in use; ownership transfer not tested |

The service accounts belong to a student, not a real academy. Before any transfer or continuation beyond the course, agree who will own each service and how access will be granted.

- **Who edits which content in `/admin`:** Authorised editors maintain Pages, Site facts, Clinics (training programmes), Coaches and Time Slots. Booking records are private and are created through the public booking form; authorised editors can manage existing bookings.
- **How a new editor gets an account:** The account owner checks the person's need for access, creates an individual account with appropriate permissions and verifies it. Do not share passwords. Remove access when it is no longer needed.
- **What needs a developer:** Changes to the schema, migrations, public routes, booking logic, design tokens, analytics filtering and external integration code.

## Left out, and in which order

1. Maintain the regular future slots (added through 17 January 2027 on 3 December) and verify a booking with the required team code before hand-in.
2. Both tasks passed final-version keyboard and mobile regression checks on 3 December (R6, R7); the revised external map link was confirmed on 3 December; exact 1100px layout check remains.
3. The project owner reported removing the temporary capacity-test bookings and slot after the successful R12 check on 3 December 2026; retain the regular slots.
4. Review dependency audit findings and plan compatible security updates; do not run forced automated upgrades blindly.
5. Mobile performance checked on 3 December: homepage 100/100 and training detail reported 100/100 (R11); confirm the proposed Lighthouse target with the team.
6. Assign backup ownership and perform a restore exercise using isolated test data.
7. Test with screen readers, additional devices, concurrent bookings and heavier traffic.
8. Consider waiting lists and self-service cancellations if users need them.
9. Player accounts, progress tracking and payments are outside the current fictional project scope; payments are prohibited by the course.

- **What does not work yet, or could break:** Time slots expire; old preview database branches can exhaust the free Neon quota; the external map may be unavailable; the current security audit findings and backup recovery are unresolved. Seed content and remaining starter terminology require a consistency review. Not all form states have been tested on the final live version.
- **What to do about it:** Maintain future fictional slots in admin, review unused previews, keep the map's text alternative and link, audit dependencies and seed content, and complete the release checks before final hand-in. Record the results in requirements and test report.

## How you will know it works

The following are proposed operational thresholds for this demonstration, not historical usage targets.

- Check future available slots in /admin before each assessment. If there are 0 bookable future slots, add suitable fictional slots and retest.
- Complete 1 fictional booking before each hand-in; if 1 attempt fails or capacity does not decrease by exactly 1, investigate before submitting.
- Check Vercel deployment status and analytics after a release. If 1 production deployment fails or 0 page views appear after a controlled public-page test and reporting delay, investigate the logs and analytics settings.

How to run, change and deploy the site safely:

- On your own computer: `docs/guides/local-setup.md`.
- Use Node 22 and npm ci. On Windows PowerShell, npm.cmd can be used if script execution policy blocks npm.ps1. Keep local and production databases separate; use the local migration and seed instructions only with test data.
- For schema changes, generate and commit the migration files, migration index and generated types. Run typecheck and tests.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request with its preview and its AI note. Its author waits for the starter's checks, reads what they say, and merges it into `main`. Verify the Production deployment is Ready and repeat the affected live task. Documentation-only changes may be committed directly to main under the course guidance.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its build runs. A revert leaves the database as it is: a migration that has already run stays. Plan database recovery separately.
- **Preview database maintenance:** On 3 December 2026 a preview failed during integration provisioning because Neon had reached its 10-branch limit (1 production branch and 9 previews). The account owner removed obsolete preview branches and redeployed the failed preview successfully. In future, identify unused branches belonging to merged or abandoned pull requests before deleting them. Never delete the production/default main database branch or an active preview. Deleted preview data is lost and old previews may stop working.
- **Analytics and map:** Production analytics is enabled by NEXT_PUBLIC_ANALYTICS=vercel. See docs/decisions/analytics.md and docs/decisions/integration.md for settings, privacy and removal procedures.
