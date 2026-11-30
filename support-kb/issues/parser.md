# Day-first tenant dates are parsed month first

Report count: **379 unique reports** from support ticket #4471, as counted by the exported desk view.

## Disposition

The Challenge page's engineering update reports #4471 closed October 5 and this parser problem fixed by `fix(dates): parse dd/mm for eu locales`. Close as completed based on that desk update. This is not a claim that we executed production verification.

## Problem

The shared parser reads numeric dates as MM/DD/YYYY for tenants whose date convention is DD/MM/YYYY. Day and month are swapped in bookings, calendar invites, and reminders.

R-41200 reports April 7 becoming July 4 for Harbour Dental. R-41205 reports October 3 becoming March 10 for Morrow Tax, whose actual tenant locale is fr-FR despite its reporter's en-US browser.

## Counting

Deduplicate the October 4 report export by report ID, filter to mergedInto === 4471, and classify using the tenant directory and reporting channel. The exported CauseTable counts 379 here. Intake tags and browser locales are not authoritative evidence of tenant date conventions. Five reports also have a separate timing investigation; the exported desk view retains them in this count, so ticket counts overlap and must not be added together.

## Reproduction to verify

Use Harbour Dental, en-GB, booking-v2. Enter 07/04/2026 meaning April 7. Compare the stored booking, generated invite, and reminder with the intended date. The supplied reports describe July 4 instead. The application is not supplied, so this is a proposed reproduction rather than an executed test.

## Acceptance criteria

- Honor the tenant's documented date input convention.
- Preserve the intended civil date through booking, invite generation, and reminders.
- Verify ambiguous day/month values and dates whose day is above twelve.
- Cover affected day-first tenant locales.

See `support-kb/src/routes/kb/incidents/4471-reassessment/+page.svx` and its rendered HTML in `support-kb/rendered/kb/incidents/4471-reassessment/index.html`.
