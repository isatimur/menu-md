#!/usr/bin/env node
// menu-md CLI. Zero runtime dependencies. Node >= 20.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { renderMenu } from '../lib/render.mjs';
import { validateMenu } from '../lib/validate.mjs';
import { THEMES, THEME_IDS } from '../lib/themes/index.mjs';

const HELP = `menu-md: turn a menu JSON file into a print menu or a mobile web menu.

Usage
  menu-md validate <menu.json>
  menu-md render   <menu.json> [--theme <t>] [--format print|web] [--paper a4|letter]
                   [--lang en | --lang en,pt] [--columns 1|2] [--pages 1|2] [--out <file.html>]
  menu-md preview  <menu.json> [--themes chalk,roast,deco] [--out <dir>]
  menu-md pdf      <menu.json> [same options as render] [--out <file.pdf>]   (needs Playwright)
  menu-md themes

Themes: ${THEME_IDS.join(', ')}
Print to PDF: open the print HTML in a browser and choose Print > Save as PDF
(margins: none, background graphics: on).`;

function fail(msg, code = 1) {
  process.stderr.write(`menu-md: ${msg}\n`);
  process.exit(code);
}

function loadMenu(file) {
  if (!file) fail('give a menu JSON file. Run `menu-md help` for usage.');
  const path = resolve(file);
  if (!existsSync(path)) fail(`file not found: ${file}`);
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (e) {
    return fail(`${file} is not valid JSON: ${e.message}`);
  }
}

function check(menu, file, { quiet = false } = {}) {
  const { errors, warnings } = validateMenu(menu);
  for (const w of warnings) process.stderr.write(`warning ${w}\n`);
  if (errors.length) {
    for (const e of errors) process.stderr.write(`error   ${e}\n`);
    fail(`${file}: ${errors.length} error(s)`);
  }
  if (!quiet) process.stdout.write(`ok ${file}${warnings.length ? ` (${warnings.length} warning(s))` : ''}\n`);
}

function stem(file) {
  return basename(file, extname(file));
}

function renderOpts(values) {
  return {
    theme: values.theme,
    format: values.format,
    paper: values.paper,
    lang: values.lang,
    columns: values.columns ? Number(values.columns) : undefined,
    pages: values.pages ? Number(values.pages) : undefined,
  };
}

function write(out, content) {
  mkdirSync(dirname(resolve(out)), { recursive: true });
  writeFileSync(out, content);
  process.stdout.write(`wrote ${out}\n`);
}

async function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const tries = [process.env.PLAYWRIGHT_PATH, 'playwright', join(process.cwd(), 'node_modules/playwright')].filter(Boolean);
  for (const t of tries) {
    try { return require(t); } catch { /* next */ }
  }
  return null;
}

const COMMANDS = {
  help() { process.stdout.write(`${HELP}\n`); },

  themes() {
    for (const t of Object.values(THEMES)) {
      process.stdout.write(`${t.id.padEnd(10)} ${t.mood}\n${''.padEnd(10)} best for: ${t.bestFor}\n`);
    }
  },

  validate(file) {
    check(loadMenu(file), file);
  },

  render(file, values) {
    const menu = loadMenu(file);
    check(menu, file, { quiet: true });
    const opts = renderOpts(values);
    const theme = opts.theme || menu.theme || 'chalk';
    const format = opts.format || 'print';
    let html;
    try {
      html = renderMenu(menu, { ...opts, theme, format });
    } catch (e) {
      fail(e.message);
    }
    write(values.out || `${stem(file)}-${theme}-${format}.html`, html);
  },

  preview(file, values) {
    const menu = loadMenu(file);
    check(menu, file, { quiet: true });
    const ids = (values.themes || THEME_IDS.join(',')).split(',').map((s) => s.trim()).filter(Boolean);
    for (const id of ids) if (!THEMES[id]) fail(`unknown theme "${id}". Pick from: ${THEME_IDS.join(', ')}`);
    const dir = values.out || `${stem(file)}-preview`;
    const opts = renderOpts(values);
    const cards = ids.map((id, n) => {
      const name = `${id}.html`;
      write(join(dir, name), renderMenu(menu, { ...opts, theme: id, format: 'print' }));
      const t = THEMES[id];
      return `<figure><div class="frame"><iframe src="${name}" title="${t.name}" loading="lazy" scrolling="no"></iframe></div>
<figcaption><b>${n + 1}. ${t.name}</b> ${t.mood} <a href="${name}" target="_blank">open</a></figcaption></figure>`;
    }).join('\n');
    write(join(dir, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Pick a theme</title>
<style>body{margin:0;padding:28px;background:#2b2a27;color:#eee;font:15px/1.45 system-ui,sans-serif}h1{font-weight:600;font-size:20px;margin:0 0 20px}
.grid{display:flex;gap:28px;flex-wrap:wrap}figure{margin:0;width:420px}.frame{width:420px;height:594px;overflow:hidden;background:#555;border-radius:4px}
iframe{width:850px;height:1200px;border:0;transform:scale(.494);transform-origin:0 0;pointer-events:none}figcaption{margin-top:10px;color:#cfcac0}figcaption b{color:#fff;display:block}a{color:#f3d27a}</style></head>
<body><h1>Pick a theme for ${menu.venue.name.replace(/[<&]/g, '')}</h1><div class="grid">${cards}</div></body></html>`);
  },

  async pdf(file, values) {
    const menu = loadMenu(file);
    check(menu, file, { quiet: true });
    const pw = await loadPlaywright();
    if (!pw) fail('the pdf command needs Playwright (npm i -D playwright && npx playwright install chromium), or set PLAYWRIGHT_PATH.\nWithout it: run `menu-md render`, open the HTML and use Print > Save as PDF.');
    const opts = renderOpts(values);
    const theme = opts.theme || menu.theme || 'chalk';
    const out = values.out || `${stem(file)}-${theme}.pdf`;
    const htmlPath = resolve(out.replace(/\.pdf$/i, '') + '.html');
    write(htmlPath, renderMenu(menu, { ...opts, theme, format: 'print' }));
    const browser = await pw.chromium.launch();
    try {
      const page = await browser.newPage();
      await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' });
      await page.waitForFunction(() => document.documentElement.dataset.fit, null, { timeout: 15000 });
      const fit = await page.evaluate(() => document.documentElement.dataset.fit);
      if (fit !== 'ok') process.stderr.write('warning the menu does not fit the page even at the smallest text size\n');
      await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
      process.stdout.write(`wrote ${out}\n`);
    } finally {
      await browser.close();
    }
  },
};

const [cmd = 'help', ...rest] = process.argv.slice(2);
const command = COMMANDS[cmd === '--help' || cmd === '-h' ? 'help' : cmd];
if (!command) fail(`unknown command "${cmd}". Run \`menu-md help\`.`);

let parsed;
try {
  parsed = parseArgs({
    args: rest,
    allowPositionals: true,
    options: {
      theme: { type: 'string', short: 't' },
      themes: { type: 'string' },
      format: { type: 'string', short: 'f' },
      paper: { type: 'string', short: 'p' },
      lang: { type: 'string', short: 'l' },
      columns: { type: 'string' },
      pages: { type: 'string' },
      out: { type: 'string', short: 'o' },
    },
  });
} catch (e) {
  fail(e.message);
}
await command(parsed.positionals[0], parsed.values);
