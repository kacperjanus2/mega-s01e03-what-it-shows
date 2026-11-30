# Investigate one-day shifts and invite timing separately from month/day swaps

Report count: **5 unique reports** merged into support ticket #4471 in the October 4, 2026 export.

## Problem

These reports describe timing observations that the month/day parser explanation does not establish. They need a separate investigation ticket. A single shared cause, including a time-zone conversion defect, is not yet confirmed.

## Reports and next evidence

- R-41202: Tuesday May 12 versus Monday May 11. Collect the stored civil date, invite timestamp, and display zone.
- R-41209: Every June booking is one day off. Collect exact examples and compare adjacent months.
- R-41236: An invite reportedly arrived before its booking was made. Compare creation, scheduling, and delivery timestamps. The body does not explicitly say one day.
- R-41344: Lisbon sees Tuesday and Toronto Monday for the same meeting. Compare actual instants and local zones before deciding whether the difference is wrong.
- R-41620: October 6 appeared as Monday; the reporter had stopped reporting. Recover the full output date and conversion path. Fewer reports do not prove recovery.

## Count method

Select the five IDs in `src/lib/data/desk-notes.json` from the report export after deduplicating by report ID and filtering mergedInto === 4471. The exported desk view also retains them in its parser count. This investigation overlaps that classification; do not add its count to the other ticket counts.

The original classifier places these under parser using only tenant and channel. Its output cannot override conflicting body evidence.

## Acceptance criteria

- Obtain exact input/output dates, instants, time zones, and scheduling logs for each report.
- Reproduce each observation or document why it is expected behavior.
- Separate further if investigation identifies different causes.
- Do not close this investigation merely because the month/day parser or form hint is fixed.
- Keep report counts reconciled as the desk receives new evidence.
