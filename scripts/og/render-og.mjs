// Render the site's social preview and icons from the sources in this folder.
//   site/og.png               1280x640 social preview, from og.html
//   site/favicon.svg          copy of favicon.svg
//   site/favicon-32.png       32x32
//   site/apple-touch-icon.png 180x180
//   .claude-plugin/icon.png   512x512 plugin listing icon
// Needs Playwright (see scripts/load-playwright.mjs).
import { copyFileSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadPlaywright } from '../load-playwright.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
const site = path.join(root, 'site');

const { chromium } = loadPlaywright();
const browser = await chromium.launch();

const og = await browser.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 1 });
await og.goto(pathToFileURL(path.join(here, 'og.html')).href, { waitUntil: 'networkidle' });
await og.evaluate(() => document.fonts.ready);
await og.screenshot({ path: path.join(site, 'og.png') });
console.log('wrote site/og.png');

const svg = readFileSync(path.join(here, 'favicon.svg'), 'utf8');
copyFileSync(path.join(here, 'favicon.svg'), path.join(site, 'favicon.svg'));
console.log('wrote site/favicon.svg');
// The apple-touch-icon and plugin icon use a square tile with no rounded corners;
// iOS and the plugin directory round the corners themselves.
const square = svg.replace('rx="4"', 'rx="0"');
for (const [file, size, src] of [
  [path.join(site, 'favicon-32.png'), 32, svg],
  [path.join(site, 'apple-touch-icon.png'), 180, square],
  [path.join(root, '.claude-plugin', 'icon.png'), 512, square],
]) {
  const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  await page.setContent(`<html><body style="margin:0;background:transparent">${src.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
  await page.screenshot({ path: file, omitBackground: true });
  console.log(`wrote ${path.relative(root, file)}`);
  await page.close();
}
await browser.close();
