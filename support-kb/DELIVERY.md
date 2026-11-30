# S01E03 delivery

## Contents

- Signed source page: `src/routes/kb/incidents/4471-reassessment/+page.svx`.
- Rendered page: `rendered/kb/incidents/4471-reassessment/index.html`.
- Draft GitHub issues: `issues/parser.md` and `issues/hint.md`.
- Original KB pages, components, tenant configuration, and report export remain alongside the reassessment.

## Render

Install the locked dependencies with `npm ci`, then run `npm run render`.

The render uses mdsvex, the original Svelte components, the runbook layout, and the original cause functions. Counts, tenant lookups, dedupe examples, staleness indicators, the queue timeline, and the signature stamp execute during rendering. Each HTML file embeds the compiled styles and links to the other local HTML files.

The HTML is a server-rendered snapshot. Interactive controls display their initial state but are not hydrated. Re-render after changing report data. The original Svelte source remains available for an interactive application.

## Publish from your terminal

These commands create `kacperjanus2/mega-s01e03-what-it-shows` as a public repository rooted in `s01e03/`, with the KB in `support-kb/`, and publish two issues. Anyone can read them. Delete the repository after course acceptance if you no longer want it public. Do not include the saved signed-in course HTML, original ZIP, or credentials.

Run each command separately from `s01e03/`, after reviewing the staged diff:

```sh
git add .gitignore support-kb
git diff --cached --stat
git diff --cached
git commit -m "Document separate date defects in support ticket 4471"
gh repo create kacperjanus2/mega-s01e03-what-it-shows --public --source=. --remote=origin --push
gh issue create --repo kacperjanus2/mega-s01e03-what-it-shows --title "Day-first dates parsed month first: 379 reports" --body-file support-kb/issues/parser.md
gh issue create --repo kacperjanus2/mega-s01e03-what-it-shows --title "booking-v3 date hint contradicts interpretation: 33 reports" --body-file support-kb/issues/hint.md
```

Then give the repository URL to the harness so it can verify the files and issues and submit the course claim. Do not rerun the issue commands after they succeed, because that creates duplicate issues.
