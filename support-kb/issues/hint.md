# booking-v3 date hint contradicts the form's interpretation

Report count: **33 unique reports** from support ticket #4471.

## Disposition

The Challenge page's engineering update reports #4471 closed October 5 and this hint problem marked won't fix because the booking-v3 form was retired. Close as not planned. Retirement is not a shipped correction to the form hint.

## Problem

The booking-v3 form shows MM/DD/YYYY to day-first tenants but interprets entered dates in tenant order. Following the visible instruction can save a different date from the one intended.

Affected tenant configurations are Alder Physio, de-DE; Copper Studio, es-ES; and Pale Harbour, pt-PT. All use booking-v3. This issue concerns their form-channel reports.

## Counting

Deduplicate the October 4 export by report ID, filter to mergedInto === 4471, then select form-channel reports whose actual tenant locale is day-first and whose form is booking-v3. There are 33 such reports, received April 17 through September 22. Use the tenant directory rather than browser locale or intake guesses.

## Reproduction to verify

Open booking-v3 under an affected tenant. Follow the displayed MM/DD/YYYY hint with an ambiguous numeric date. Compare the intended date with the saved booking. The application is not supplied, so this is a proposed reproduction rather than an executed test.

## Acceptance criteria

- Make the visible date hint agree with actual form interpretation.
- Verify Alder Physio, Copper Studio, and Pale Harbour configurations.
- Check ambiguous dates from entry through the saved booking.

See `support-kb/src/routes/kb/incidents/4471-reassessment/+page.svx` and its rendered HTML in `support-kb/rendered/kb/incidents/4471-reassessment/index.html`.
