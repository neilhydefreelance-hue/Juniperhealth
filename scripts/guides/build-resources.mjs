// Builds every printable guide in scripts/guides/resources/ into public/guides/.
//   node scripts/guides/build-resources.mjs            (all)
//   node scripts/guides/build-resources.mjs health-passport   (one, by slug)
import { readdirSync } from 'node:fs';
import { renderGuide, withBrowser } from './lib/template.mjs';

const dir = new URL('./resources/', import.meta.url);
const only = process.argv[2];
const mods = readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort();
await withBrowser(async (browser) => {
  for (const f of mods) {
    const g = (await import(new URL(f, dir))).default;
    if (only && g.slug !== only) continue;
    const { pages } = await renderGuide(g, browser);
    console.log(`${String(pages).padStart(3)} pages  ${g.slug}.pdf`);
  }
});
