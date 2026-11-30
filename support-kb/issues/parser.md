# Day-first tenant dates are parsed month first

Report count: **374 unique reports** from support ticket #4471.

## Problem

The shared parser reads numeric dates as MM/DD/YYYY for tenants whose date convention is DD/MM/YYYY. Day and month are swapped in bookings, calendar invites, and reminders.

R-41200 reports April 7 becoming July 4 for Harbour Dental. R-41205 reports October 3 becoming March 10 for Morrow Tax, whose actual tenant locale is fr-FR despite its reporter's en-US browser.

## Counting

Deduplicate the October 4 report export by report ID, filter to mergedInto === 4471, classify using the tenant directory and reporting channel, and exclude the timing exception IDs recorded in desk-notes.json. This leaves 374 reports assigned to this problem. Intake tags and browser locales are not authoritative evidence of tenant date conventions.

## Reproduction to verify

Use Harbour Dental, en-GB, booking-v2. Enter 07/04/2026 meaning April 7. Compare the stored booking, generated invite, and reminder with the intended date. The supplied reports describe July 4 instead. The application is not supplied, so this is a proposed reproduction rather than an executed test.

## Acceptance criteria

- Honor the tenant's documented date input convention.
- Preserve the intended civil date through booking, invite generation, and reminders.
- Verify ambiguous day/month values and dates whose day is above twelve.
- Cover affected day-first tenant locales.

See `support-kb/src/routes/kb/incidents/4471-reassessment/+page.svx` and its rendered HTML in `support-kb/rendered/kb/incidents/4471-reassessment/index.html`.
