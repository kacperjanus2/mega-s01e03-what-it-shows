# booking-v3 shows a month-first hint while interpreting day-first input

Report count: **33 unique reports** merged into support ticket #4471 in the October 4, 2026 export.

## Defect

The booking-v3 form displays MM/DD/YYYY to day-first tenants but interprets entered values in tenant order. A person following the hint can save a different date. This is a different mechanism from the shared month-first parser defect.

## Scope and evidence

- Affected tenant configurations: Alder Physio, de-DE; Copper Studio, es-ES; Pale Harbour, pt-PT. All use booking-v3.
- The defect applies to their form-channel reports. Their app/email reports do not become hint reports merely because the tenant runs booking-v3.
- `src/lib/kb/causes.ts` defines booking-v3's MM/DD/YYYY hint and the channel/tenant classification.
- Tenant configuration comes from `src/lib/data/tenants/*.json`, not the reporter's browser locale.

## Count method

Deduplicate the report export by report ID, filter mergedInto === 4471, and run the supplied groupByCause with the tenant directory. The hint group has 33 reports across three tenants, received April 17 through September 22. Intake tagged 18 as hint and 15 as parser. Counting intake tags alone gives the wrong result.

There are 412 unique reports overall. The original classifier puts 379 under parser, but five timing observations need their own investigation. Final ticket allocation is 374 parser, 33 hint, and 5 timing reports without overlap. The 15 repeated export rows are not additional reports.

## Reproduction to verify

1. Open booking-v3 for one of the affected day-first tenants.
2. Read the MM/DD/YYYY hint and enter an ambiguous date following that instruction.
3. Compare the date the person intended with the saved booking interpreted in tenant order.

The application is not supplied, so this is a proposed reproduction from the export's code and reports.

## Acceptance criteria

- Make the visible hint agree with actual date interpretation for each affected tenant.
- Cover Alder Physio, Copper Studio, and Pale Harbour configurations.
- Verify ambiguous month/day values through form submission and the resulting booking.
- Verify app and email paths separately from the form path.
- Keep the shared-parser fix separate and verify both before declaring #4471 resolved.

See `src/routes/kb/incidents/4471-reassessment/+page.svx` and `rendered/kb/incidents/4471-reassessment/index.html` for the signed, data-backed reassessment.
