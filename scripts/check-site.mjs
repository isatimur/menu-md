// Check that every local link and asset in site/*.html, sitemap.xml and robots.txt
// exists in site/. URLs on https://isatimur.github.io/menu-md/ count as local.
// Other external URLs, data: URIs and in-page anchors are skipped.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const pages = readdirSync(site).filter((f) => /\.(html|xml|txt)$/.test(f));
const ATTR = /\s(?:href|src|content)="([^"]+)"|<loc>([^<]+)<\/loc>|^Sitemap: (\S+)$/gm;
let checked = 0;
const missing = [];

for (const page of pages) {
  const html = readFileSync(path.join(site, page), 'utf8');
  for (const [, a, b, c] of html.matchAll(ATTR)) {
    const raw = a || b || c;
    // Absolute URLs on the site itself (og:image, sitemap) must exist too.
    const url = raw.replace(/&amp;/g, '&').replace(/^https:\/\/isatimur\.github\.io\/menu-md\//, '');
    if (/^(https?:|mailto:|data:|#|\/\/)/.test(url)) continue;
    // `content` holds many things; only check values that look like a file path.
    if (!/\.(html|css|js|png|jpe?g|svg|ico|webmanifest|xml|txt)([?#].*)?$/.test(url)) continue;
    let rel = url.replace(/^\/menu-md\//, '').replace(/^\//, '').replace(/[?#].*$/, '');
    if (rel === '' || rel.endsWith('/')) rel += 'index.html';
    const file = path.join(site, rel);
    checked++;
    if (!existsSync(file)) missing.push(`${page}: ${raw}`);
  }
}

if (missing.length) {
  for (const m of missing) console.error(`missing ${m}`);
  process.exit(1);
}
console.log(`ok ${checked} local links and assets in ${pages.length} pages`);
