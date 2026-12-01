// Build the website assets from the real renderer.
// 1. site/examples/: every example as print HTML and web HTML, in its own theme.
// 2. site/shots/:    screenshots of those menus, plus one menu in all five themes.
// Needs Playwright for step 2 (see scripts/load-playwright.mjs). Skip it with --no-shots.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderMenu } from '../lib/render.mjs';
import { validateMenu } from '../lib/validate.mjs';
import { THEME_IDS } from '../lib/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const exDir = path.join(site, 'examples');
const shotDir = path.join(site, 'shots');
const tmpDir = path.join(root, '.cache', 'site');
for (const d of [exDir, shotDir, tmpDir]) mkdirSync(d, { recursive: true });

const GALLERY_MENU = 'bistrot-lune-basse';
const PRINT_LANG = { 'izakaya-kumo': 'en,pt' };

const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
const pages = [];
for (const file of examples) {
  const name = path.basename(file, '.json');
  const menu = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validateMenu(menu);
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  for (const format of ['print', 'web']) {
    const out = path.join(exDir, `${name}-${format}.html`);
    writeFileSync(out, renderMenu(menu, { format, lang: format === 'print' ? PRINT_LANG[name] : undefined }));
    pages.push({ out, shot: `${name}-${format}`, format });
  }
  if (name === GALLERY_MENU) {
    for (const theme of THEME_IDS) {
      const out = path.join(tmpDir, `theme-${theme}.html`);
      writeFileSync(out, renderMenu(menu, { theme, format: 'print' }));
      pages.push({ out, shot: `theme-${theme}`, format: 'print' });
    }
  }
}
console.log(`rendered ${examples.length} examples into site/examples/`);

if (!process.argv.includes('--no-shots')) {
  const { loadPlaywright, openMenu } = await import('./load-playwright.mjs');
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const printCtx = await browser.newContext({ viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 1.25 });
  const webCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const printPage = await printCtx.newPage();
  const webPage = await webCtx.newPage();
  for (const p of pages) {
    const page = p.format === 'print' ? printPage : webPage;
    await openMenu(page, p.out);
    const target = path.join(shotDir, `${p.shot}.jpg`);
    if (p.format === 'print') {
      const fit = await page.evaluate(() => document.documentElement.dataset.fit);
      if (fit !== 'ok') throw new Error(`${p.out} overflows the page`);
      const sheet = await page.$('.sheet');
      await sheet.screenshot({ path: target, type: 'jpeg', quality: 84 });
    } else {
      await page.screenshot({ path: target, type: 'jpeg', quality: 84 });
    }
    console.log(`shot ${path.relative(root, target)}`);
  }
  await browser.close();
}
