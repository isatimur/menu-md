// Screenshot menu HTML files.
// node scripts/shoot.mjs <out-dir> <file.html>... [--mobile]
// Print menus: one PNG per sheet. Web menus: a full-page PNG at 390 px (with --mobile).
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { loadPlaywright, openMenu } from './load-playwright.mjs';

const args = process.argv.slice(2);
const mobile = args.includes('--mobile');
const [outDir, ...files] = args.filter((a) => !a.startsWith('--'));
mkdirSync(outDir, { recursive: true });

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const ctx = await browser.newContext(mobile
  ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }
  : { viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 1.5 });
const page = await ctx.newPage();
for (const file of files) {
  await openMenu(page, file);
  const name = path.basename(file, '.html');
  const sheets = await page.$$('.sheet');
  if (sheets.length) {
    const fit = await page.evaluate(() => document.documentElement.dataset.fit + ' scale=' + document.documentElement.dataset.scale);
    for (const [i, sheet] of sheets.entries()) {
      const out = path.join(outDir, `${name}${sheets.length > 1 ? `-p${i + 1}` : ''}.png`);
      await sheet.screenshot({ path: out });
      console.log(`${out} (${fit})`);
    }
  } else {
    const out = path.join(outDir, `${name}.png`);
    await page.screenshot({ path: out, fullPage: true });
    console.log(out);
  }
}
await browser.close();
