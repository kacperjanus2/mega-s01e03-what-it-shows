# Day-first tenant dates are parsed month first

Report count: **379 unique reports** merged into support ticket #4471 in the October 4, 2026 export.

## Defect

The shared parser reads numeric dates as month/day for day-first tenants. April 7 can become July 4. This is distinct from booking-v3's misleading input hint and requires its own fix.

## Evidence

- R-41200, Harbour Dental, app: April 7 reminder went out for July 4.
- R-41205, Morrow Tax, app: October 3 became March 10. The browser locale is en-US and intake guessed hint, but the tenant is fr-FR on booking-v2.
- `src/lib/kb/causes.ts` classifies using tenant locale and form version plus report channel. Browser locale and intakeTag are not the deciding evidence.

## Count method and uncertainty

Deduplicate `reports-4471.json` by report ID, filter mergedInto === 4471, then run the supplied groupByCause with the tenant directory. Of 427 export rows, 412 IDs are unique. The supplied classifier assigns 379 to parser and 33 to hint. Of the parser group, 356 were tagged parser and 23 hint at intake. Reports span April 1 through October 4 across 11 tenants.

The 379 is the supplied classification count, not a claim that every body proves this cause. R-41202, R-41209, R-41236, R-41344, and R-41620 describe timing or one-day observations that require separate follow-up. They remain included here for reconciliation, not counted a second time. A time-zone cause is not confirmed.

## Reproduction to verify

1. Use a day-first tenant, such as Harbour Dental, en-GB, booking-v2.
2. Book 07/04/2026 meaning April 7.
3. Compare the stored booking date, invite, and reminder. The report describes July 4 instead.

The application itself is not supplied, so this procedure is proposed from the evidence, not an executed production reproduction.

## Acceptance criteria

- Parse dates according to the tenant's documented input contract.
- Preserve the intended civil date through invite and reminder generation.
- Cover ambiguous dates and day values above twelve across affected tenant locales.
- Verify that the separate booking-v3 hint ticket is not treated as resolved by this parser fix.
- Investigate the five timing observations rather than treating the classifier's default as proof.

See the signed reassessment at `src/routes/kb/incidents/4471-reassessment/+page.svx` and its rendered copy at `rendered/kb/incidents/4471-reassessment/index.html`.
