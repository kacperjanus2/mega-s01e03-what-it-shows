import { render } from 'svelte/server';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { deskRef } from './src/lib/kb/desk-ref';

const pages = import.meta.glob('./src/routes/kb/**/+page.svx', { eager: true });
const output = resolve('rendered');
mkdirSync(output, { recursive: true });

// Preserve Svelte's compiled scoped styles in each portable document.
const styles = readdirSync('build/assets')
  .filter((name) => name.endsWith('.css'))
  .map((name) => readFileSync(`build/assets/${name}`, 'utf8'));

for (const [path, page] of Object.entries(pages)) {
  const route = path.replace('./src/routes/', '/').replace('/+page.svx', '');
  const { body, head } = render(page.default);
  const portableBody = body.replace(/href="(\/kb[^"#]*)(#[^"]*)?"/g, (_, target, hash = '') => {
    const relative = `${'../'.repeat(route.slice(1).split('/').length)}${target.slice(1)}/index.html${hash}`;
    return `href="${relative}"`;
  });
  const document = `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${head}<style>${styles.join('\n')}</style></head><body>${portableBody}</body></html>\n`;
  const directory = `${output}${route}`;
  mkdirSync(directory, { recursive: true });
  writeFileSync(`${directory}/index.html`, document);
  if (page.metadata?.signature) {
    const expected = deskRef(page.metadata.signature);
    if (!body.includes(expected)) throw new Error(`Missing rendered signature stamp on ${route}`);
    console.log(`${route}: signed page rendered successfully`);
  } else {
    console.log(`${route}: rendered`);
  }
}
