// Full-page screenshots of the website at desktop, tablet and phone sizes.
// node scripts/shoot-site.mjs <out-dir>
// Serves site/ at /menu-md/ on a local port, like GitHub Pages does, so the
// 404 page's absolute paths resolve.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlaywright } from './load-playwright.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const out = process.argv[2] || path.join(root, '.cache', 'site-shots');
mkdirSync(out, { recursive: true });

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = createServer((req, res) => {
  let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/menu-md\//, '');
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const file = path.join(site, rel);
  if (!file.startsWith(site) || !existsSync(file)) {
    res.writeHead(404, { 'content-type': 'text/html' });
    res.end(readFileSync(path.join(site, '404.html')));
    return;
  }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/menu-md/`;

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const SIZES = [
  ['site-1440', { width: 1440, height: 900 }],
  ['site-768', { width: 768, height: 1024 }],
  ['site-390', { width: 390, height: 844 }],
];
const pages = [['', ''], ['404-', 'no-such-page']];
for (const [prefix, url] of pages) for (const [name, viewport] of SIZES) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  await page.goto(base + url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // Load lazy images before the full-page capture.
  await page.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; }));
  await page.waitForLoadState('networkidle');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const shot = path.join(out, `${prefix}${name}.png`);
  await page.screenshot({ path: shot, fullPage: true });
  console.log(`${shot} horizontal-overflow=${overflow}px`);
  await page.close();
}
await browser.close();
server.close();
