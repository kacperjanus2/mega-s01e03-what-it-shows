<script lang="ts">
  import reports from '#lib/data/reports-4471.json';
  import notes from '#lib/data/desk-notes.json';
  import { groupByCause, uniqueById, type Report } from '#lib/kb/causes';
  import { tenantOf } from '#lib/kb/locales';

  const merged = uniqueById(reports as Report[]).filter((r) => r.mergedInto === 4471);
  const timingIds = new Set(notes.oneDayMove);
  const timing = merged.filter((r) => timingIds.has(r.id));
  const groups = groupByCause(merged.filter((r) => !timingIds.has(r.id)), tenantOf);
</script>

<p>{merged.length} unique reports, assigned once each. Timing observations are separated from the tenant-based parser classification.</p>
<table>
  <thead><tr><th>Problem</th><th>Reports</th><th>Evidence</th></tr></thead>
  <tbody>
    {#each groups as group (group.cause)}
      <tr><td>{group.cause}</td><td>{group.reports.length}</td><td>Tenant locale, form version, and channel</td></tr>
    {/each}
    <tr><td>Timing / one-day shifts, cause unconfirmed</td><td>{timing.length}</td><td>Report bodies flagged in desk notes</td></tr>
  </tbody>
</table>
