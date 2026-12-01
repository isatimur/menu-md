// Prove the print layout fits: render every example in every theme, on A4 and
// US Letter, open each in Chromium and check the fit script reports "ok".
// Needs Playwright (see scripts/load-playwright.mjs).
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderMenu } from '../lib/render.mjs';
import { THEME_IDS } from '../lib/themes/index.mjs';
import { loadPlaywright, openMenu } from './load-playwright.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = path.join(root, '.cache', 'check-print');
mkdirSync(tmp, { recursive: true });

const jobs = [];
for (const file of readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json'))) {
  const menu = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const langs = [menu.languages?.[0], ...(menu.languages?.length > 1 ? [menu.languages.join(',')] : [])];
  for (const theme of THEME_IDS) {
    for (const paper of ['a4', 'letter']) {
      for (const lang of langs) {
        const out = path.join(tmp, `${path.basename(file, '.json')}-${theme}-${paper}-${lang.replace(',', '+')}.html`);
        writeFileSync(out, renderMenu(menu, { theme, paper, lang, format: 'print' }));
        jobs.push(out);
      }
    }
  }
}

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage();
let bad = 0;
for (const out of jobs) {
  await openMenu(page, out);
  const r = await page.evaluate(() => ({ fit: document.documentElement.dataset.fit, scale: document.documentElement.dataset.scale }));
  if (r.fit !== 'ok' || Number(r.scale) < 0.7) bad++;
  console.log(`${r.fit === 'ok' ? 'ok  ' : 'FAIL'} scale=${r.scale} ${path.basename(out)}`);
}
await browser.close();
console.log(`${jobs.length - bad}/${jobs.length} print layouts fit their page at a readable size (scale >= 0.7)`);
process.exit(bad ? 1 : 0);
