// Render a menu object to one self-contained HTML file.
// format "print": fixed-size sheets (A4 or US Letter) with @page, auto-fit text.
// format "web":   a single-column mobile menu with section links and a language switch.

import { ALLERGENS, DIETARY, DIETARY_MARK, allergenNumber, labels, resolveText } from './i18n.mjs';
import { formatPrice, menuFractionDigits } from './format.mjs';
import { getTheme } from './themes/index.mjs';
import { qrSvg } from './qr.mjs';

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
}

const CHILI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.6 2.2c.5-.4 1.3-.2 1.5.4.2.5 0 1-.4 1.3.9.4 1.6 1.2 1.9 2.2.5 1.7-.2 3.6-1.2 5.5-2.4 4.7-6.9 9-12.1 9.9-1.3.2-2.6-.3-3-1.3-.3-.7 0-1.4.7-1.8 3.4-1.9 5.5-4.7 7-7.7.8-1.6 1.8-3.6 3.6-4.3.6-.3 1.2-.4 1.8-.3-.2-1.3.2-3.1.2-3.9z"/></svg>';

const BASE_CSS = `
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;padding:0}
h1,h2,h3,p,ul,figure{margin:0;padding:0}
ul{list-style:none}
body{background:var(--paper);color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact;text-rendering:optimizeLegibility;font-kerning:normal;-webkit-font-smoothing:antialiased}
.mark{display:none}
.venue-name{font-size:var(--name-size,3.5em);overflow-wrap:break-word;text-wrap:balance}
.tagline,.section-title,.item-desc{text-wrap:pretty}
.item-head{display:flex;align-items:baseline;gap:.5em}
.item-name{flex:0 1 auto;font-size:1em}
.leader{flex:1 1 1em;min-width:1em;height:0}
.price{flex:none;white-space:nowrap;font-variant-numeric:tabular-nums lining-nums}
.marks,.name-end{white-space:nowrap}
.diet{display:inline-block;font-size:.6em;line-height:1.35;letter-spacing:.04em;margin-left:.4em;vertical-align:.2em;font-style:normal}
abbr.diet{text-decoration:none;cursor:help}
.diet-spicy svg{width:1.5em;height:1.5em;vertical-align:-.35em}
.alg{font-size:.62em;margin-left:.3em;vertical-align:.45em;line-height:0;letter-spacing:.02em;font-style:normal}
.variants{display:flex;flex-wrap:wrap;gap:.1em 1.1em;margin-top:.15em}
.variant{white-space:nowrap}
.v-price{margin-left:.35em;font-variant-numeric:tabular-nums lining-nums}
.badge{font-style:normal}
.legend{display:flex;flex-wrap:wrap;gap:.1em .9em;margin:.2em 0 .45em}
.legend li{white-space:nowrap}
.legend-title{margin-right:.2em}
.footnotes p+p{margin-top:.2em}
.info{margin-top:.45em}
.colophon-row{display:flex;gap:1.4em;align-items:flex-end}
.colophon-text{flex:1 1 auto;min-width:0}
.qr{flex:none;width:21mm;text-align:center;font-size:.72em;line-height:1.2}
.qr-tile{background:#fff;padding:1mm;display:block}
.qr-svg{display:block;width:100%;height:auto}
.qr figcaption{margin-top:.35em}

body.print{background:#6f6d68}
.paper-a4{--pw:210mm;--ph:297mm}
.paper-letter{--pw:215.9mm;--ph:279.4mm}
.sheet{position:relative;width:var(--pw);height:var(--ph);margin:10mm auto;overflow:hidden;background-color:var(--paper);box-shadow:0 8px 34px rgba(0,0,0,.4)}
.sheet-inner{position:absolute;inset:var(--margin,15mm);overflow:hidden}
.flow{min-height:100%;display:flex;flex-direction:column;font-size:calc(var(--base,10pt) * var(--scale,1))}
.flow>.sections{flex:1 0 auto}
.cols-2 .print-sections{column-count:2;column-gap:var(--col-gap,9mm)}
.cols-1 .print-sections{display:flex;flex-direction:column;justify-content:center}
.pages-2.cols-1 .print-sections{justify-content:space-evenly}
.print .section-head{break-inside:avoid;break-after:avoid}
.print .item{break-inside:avoid}
.print .colophon{margin-top:1em;break-inside:avoid}
.masthead-small{margin-bottom:1em}
.masthead-small .venue-name{font-size:calc(var(--name-size,3.5em) * .45)}
@media print{
  body.print{background:none}
  .sheet{margin:0;box-shadow:none;break-after:page}
  .sheet:last-of-type{break-after:auto}
}

body.web{font-size:16px;min-height:100vh}
.web .w-wrap{max-width:640px;margin:0 auto;padding:28px 20px 64px;font-size:17px}
.web .masthead{margin-bottom:1.2em}
.web .venue-name{font-size:min(calc(var(--name-size,3.5em) * .72),13vw)}
.web .w-bar{position:sticky;top:0;z-index:5;display:flex;gap:.6rem;align-items:center;padding:.55rem 0;margin:0 0 .5rem;background:var(--paper);border-bottom:1px solid var(--rule)}
.web .w-nav{display:flex;gap:.15rem;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0;-webkit-mask:linear-gradient(90deg,#000 88%,transparent);mask:linear-gradient(90deg,#000 88%,transparent)}
.web .w-nav::-webkit-scrollbar{display:none}
.web .w-nav a{white-space:nowrap;padding:.45em .7em;text-decoration:none;color:inherit;border-radius:2em}
.web .w-lang{display:flex;gap:.25rem;flex:none}
.web .w-lang button{font:600 .72rem/1 system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:.5em .6em;border:1px solid var(--rule);border-radius:2em;background:transparent;color:inherit;cursor:pointer}
.web .section{padding-top:1.6em;scroll-margin-top:3.6rem}
.web .item{margin:.3em 0;padding-top:.45em;padding-bottom:.45em}
.web .alg-line{font-size:.78em;opacity:.8;margin-top:.2em}
.web .colophon{margin-top:2.2em;padding-top:1em}
.web a{color:inherit}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
`;

// Each sheet gets its own text scale, so a light page does not sit half empty.
// The scales stay within 10% of the smallest one, so the pages still look like one menu.
const FIT_SCRIPT = `(function(){
var root=document.documentElement,MAX_SPREAD=1.1;
function fits(s){var f=s.firstElementChild;f.style.minHeight='0';
var h=Math.max(f.scrollHeight,f.offsetHeight),ok=h<=s.clientHeight&&s.scrollWidth<=s.clientWidth+1;f.style.minHeight='';return ok;}
function set(s,v){s.style.setProperty('--scale',v.toFixed(3));}
function best(s){var lo=0.45,hi=1.2;set(s,hi);if(fits(s))return hi;set(s,lo);if(!fits(s))return lo;
for(var i=0;i<16;i++){var mid=(lo+hi)/2;set(s,mid);if(fits(s))lo=mid;else hi=mid;}return lo;}
function fit(){var sheets=[].slice.call(document.querySelectorAll('.sheet-inner')),scales=sheets.map(best),min=Math.min.apply(null,scales),ok=true;
sheets.forEach(function(s,i){set(s,Math.min(scales[i],min*MAX_SPREAD));if(!fits(s))ok=false;});
root.dataset.scale=min.toFixed(3);root.dataset.fit=ok?'ok':'overflow';}
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(fit);
})();`;

const WEB_SCRIPT = `(function(){
var root=document.documentElement,langs=JSON.parse(root.dataset.langs||'[]');
function pick(l){if(langs.indexOf(l)<0)return;root.dataset.lang=l;root.lang=l;
document.querySelectorAll('.w-lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===l?'true':'false');});
try{localStorage.setItem('menu-md-lang',l);}catch(e){}}
var q=new URLSearchParams(location.search).get('lang'),saved=null;try{saved=localStorage.getItem('menu-md-lang');}catch(e){}
pick(q||saved||root.dataset.lang);
document.querySelectorAll('.w-lang button').forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.set);});});
})();`;

function langCss(langs) {
  if (langs.length < 2) return '';
  const hide = langs.map((l) => `html[data-lang="${l}"] [data-l]:not([data-l="${l}"])`).join(',');
  return `${hide}{display:none}`;
}

/**
 * @param {object} menu      a menu that passed validateMenu()
 * @param {object} [opts]
 * @param {string} [opts.theme]   chalk | trattoria | roast | deco | izakaya
 * @param {"print"|"web"} [opts.format]
 * @param {"a4"|"letter"} [opts.paper]
 * @param {string|string[]} [opts.lang]  "en", or "en,pt" for a bilingual print menu
 * @param {1|2} [opts.columns]
 * @param {1|2} [opts.pages]
 */
export function renderMenu(menu, opts = {}) {
  const theme = getTheme(opts.theme || menu.theme || 'chalk');
  const format = opts.format || 'print';
  if (!['print', 'web'].includes(format)) throw new Error(`Unknown format "${format}". Use print or web.`);
  const layout = menu.layout || {};
  const paper = opts.paper || layout.paper || 'a4';
  if (!['a4', 'letter'].includes(paper)) throw new Error(`Unknown paper "${paper}". Use a4 or letter.`);
  const columns = Number(opts.columns || layout.columns || theme.columns || 1);
  const pages = Number(opts.pages || layout.pages || 1);

  const menuLangs = menu.languages?.length ? menu.languages : ['en'];
  const requested = (Array.isArray(opts.lang) ? opts.lang : String(opts.lang || menuLangs[0]).split(','))
    .map((s) => s.trim()).filter(Boolean);
  for (const l of requested) {
    if (!menuLangs.includes(l)) throw new Error(`Language "${l}" is not in the menu's languages (${menuLangs.join(', ')})`);
  }
  const primary = requested[0];
  const secondary = format === 'print' ? requested[1] : undefined;
  const webLangs = format === 'web' ? [primary, ...menuLangs.filter((l) => l !== primary)] : [primary];
  const multi = webLangs.length > 1;

  const ctx = {
    menu, theme, format, primary, secondary, webLangs, multi,
    locale: menu.locale || primary,
    priceStyle: layout.priceStyle || 'symbol',
    fractionDigits: menuFractionDigits(menu),
    used: { allergens: new Set(), dietary: new Set() },
  };

  // Text in the active language(s), escaped.
  ctx.t = (text) => {
    if (text == null) return '';
    if (!multi || typeof text === 'string') return esc(resolveText(text, primary, menuLangs));
    return webLangs.map((l) => `<span data-l="${l}">${esc(resolveText(text, l, menuLangs))}</span>`).join('');
  };
  // A UI label in the active language(s).
  ctx.ui = (fn) => {
    if (!multi) return esc(fn(labels(primary)));
    return webLangs.map((l) => `<span data-l="${l}">${esc(fn(labels(l)))}</span>`).join('');
  };
  // Second-language line for bilingual print menus.
  ctx.alt = (text, cls) => {
    if (!secondary || text == null || typeof text === 'string') return '';
    const a = resolveText(text, secondary, []);
    const p = resolveText(text, primary, menuLangs);
    return a && a !== p ? `<p class="${cls}" lang="${esc(secondary)}">${esc(a)}</p>` : '';
  };
  ctx.price = (amount) => esc(formatPrice(amount, {
    currency: menu.currency, locale: ctx.locale, style: ctx.priceStyle, fractionDigits: ctx.fractionDigits,
  }));

  const head = `<!doctype html>
<html lang="${esc(primary)}" data-lang="${esc(primary)}"${multi ? ` data-langs='${esc(JSON.stringify(webLangs))}'` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="generator" content="menu-md">
<title>${esc(menu.venue.name)} · ${esc(labels(primary).menu)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${esc(theme.fonts)}">
<style>${BASE_CSS}${theme.css}${langCss(webLangs)}${format === 'print' ? `@page{size:${paper === 'letter' ? 'letter' : 'A4'};margin:0}` : ''}</style>
</head>`;

  const body = format === 'print'
    ? renderPrint(ctx, { paper, columns, pages })
    : renderWeb(ctx);
  return `${head}\n${body}\n</html>\n`;
}

function renderMasthead(ctx, small = false) {
  const v = ctx.menu.venue;
  const mark = v.mark || [...v.name.replace(/^(the|le|la|il|o|a)\s+/i, '')][0] || '';
  if (small) {
    return `<header class="masthead masthead-small"><p class="venue-name">${esc(v.name)}</p></header>`;
  }
  return `<header class="masthead">
<div class="mark" aria-hidden="true">${esc(mark)}</div>
${v.kind ? `<p class="kind">${ctx.t(v.kind)}</p>` : ''}
<h1 class="venue-name">${esc(v.name)}</h1>
${v.tagline ? `<p class="tagline">${ctx.t(v.tagline)}</p>` : ''}
<div class="ornament" aria-hidden="true"></div>
</header>`;
}

// Keep the dietary marks and allergen numbers on the same line as the last word
// of the dish name. Without this, a long name in a narrow column can push the
// marks onto a line of their own.
function glueMarks(nameHtml, marks) {
  if (!marks) return nameHtml;
  const cut = nameHtml.includes('<') ? -1 : nameHtml.lastIndexOf(' ');
  if (cut < 0) return `${nameHtml}<span class="marks">${marks}</span>`;
  return `${nameHtml.slice(0, cut + 1)}<span class="name-end">${nameHtml.slice(cut + 1)}<span class="marks">${marks}</span></span>`;
}

function renderItem(ctx, item) {
  const L = labels(ctx.primary);
  for (const a of item.allergens || []) ctx.used.allergens.add(a);
  for (const d of item.dietary || []) ctx.used.dietary.add(d);

  const diets = (item.dietary || []).slice().sort((a, b) => DIETARY.indexOf(a) - DIETARY.indexOf(b)).map((d) => {
    const title = esc(L.dietary[d]);
    return d === 'spicy'
      ? `<span class="diet diet-spicy" title="${title}" role="img" aria-label="${title}">${CHILI}</span>`
      : `<abbr class="diet diet-${d}" title="${title}">${DIETARY_MARK[d]}</abbr>`;
  }).join('');

  const algs = (item.allergens || []).slice().sort((a, b) => allergenNumber(a) - allergenNumber(b));
  const algSup = ctx.format === 'print' && algs.length
    ? `<sup class="alg" title="${esc(L.contains)}: ${esc(algs.map((a) => L.allergens[ALLERGENS.indexOf(a)]).join(', '))}">${algs.map(allergenNumber).join('·')}</sup>`
    : '';
  const algLine = ctx.format === 'web' && algs.length
    ? `<p class="alg-line">${ctx.ui((l) => `${l.contains}: ${algs.map((a) => l.allergens[ALLERGENS.indexOf(a)].toLowerCase()).join(', ')}`)}</p>`
    : '';

  let price = '';
  if (typeof item.price === 'number') price = ctx.price(item.price);
  else if (item.priceNote) price = ctx.t(item.priceNote);

  const variants = item.variants?.length
    ? `<p class="variants">${item.variants.map((v) => `<span class="variant"><span class="v-label">${ctx.t(v.label)}</span><span class="v-price">${ctx.price(v.price)}</span></span>`).join('')}</p>`
    : '';

  const badge = item.special
    ? `<p class="badge">${item.badge ? ctx.t(item.badge) : ctx.ui((l) => l.special)}</p>`
    : '';

  return `<article class="item${item.special ? ' special' : ''}">
${badge}<div class="item-head"><h3 class="item-name">${glueMarks(ctx.t(item.name), diets + algSup)}</h3>${price ? `<span class="leader" aria-hidden="true"></span><span class="price">${price}</span>` : ''}</div>
${ctx.alt(item.name, 'item-alt')}${item.description ? `<p class="item-desc">${ctx.t(item.description)}</p>` : ''}${variants}${algLine}
</article>`;
}

function renderSection(ctx, section, index) {
  const items = section.items.map((it) => renderItem(ctx, it)).join('\n');
  return `<section class="section" id="s-${index + 1}">
<header class="section-head"><h2 class="section-title">${ctx.t(section.title)}</h2>${ctx.alt(section.title, 'section-alt')}${section.note ? `<p class="section-note">${ctx.t(section.note)}</p>` : ''}</header>
${items}
</section>`;
}

function renderColophon(ctx, { qr }) {
  const { menu } = ctx;
  const v = menu.venue;
  const allergens = ALLERGENS.filter((a) => ctx.used.allergens.has(a));
  const dietary = DIETARY.filter((d) => ctx.used.dietary.has(d));
  const parts = [];

  if (ctx.format === 'print' && allergens.length) {
    parts.push(`<ul class="legend legend-allergens"><li class="legend-title">${ctx.ui((l) => l.allergenTitle)}</li>${allergens.map((a) => `<li><b>${allergenNumber(a)}</b> ${ctx.ui((l) => l.allergens[ALLERGENS.indexOf(a)])}</li>`).join('')}</ul>`);
  }
  if (dietary.length) {
    parts.push(`<ul class="legend legend-dietary"><li class="legend-title">${ctx.ui((l) => l.dietaryTitle)}</li>${dietary.map((d) => `<li>${d === 'spicy' ? `<span class="diet diet-spicy">${CHILI}</span>` : `<span class="diet diet-${d}">${DIETARY_MARK[d]}</span>`} ${ctx.ui((l) => l.dietary[d])}</li>`).join('')}</ul>`);
  }
  if (menu.footnotes?.length) {
    parts.push(`<div class="footnotes">${menu.footnotes.map((f) => `<p>${ctx.t(f)}</p>`).join('')}</div>`);
  }
  const info = [esc(v.address), esc(v.phone), v.hours ? ctx.t(v.hours) : '', esc(v.website)].filter(Boolean);
  if (ctx.priceStyle === 'plain') info.push(`${ctx.ui((l) => l.pricesIn)} ${esc(menu.currency)}`);
  if (info.length) parts.push(`<p class="info">${info.join(' · ')}</p>`);

  const qrBlock = qr
    ? `<figure class="qr"><span class="qr-tile">${qrSvg(menu.url, { title: esc(menu.url) })}</span><figcaption>${ctx.ui((l) => l.scan)}</figcaption></figure>`
    : '';
  return `<footer class="colophon"><div class="colophon-row"><div class="colophon-text">${parts.join('\n')}</div>${qrBlock}</div></footer>`;
}

function splitPages(sections, pages) {
  if (pages < 2) return [sections.map((s, i) => [s, i])];
  const indexed = sections.map((s, i) => [s, i]);
  let cut = sections.findIndex((s, i) => i > 0 && s.pageBreak);
  if (cut < 0) {
    // Split near the middle by item count.
    const total = sections.reduce((n, s) => n + s.items.length + 1.5, 0);
    let acc = 0;
    cut = 1;
    for (let i = 0; i < sections.length - 1; i++) {
      acc += sections[i].items.length + 1.5;
      if (acc >= total / 2) { cut = i + 1; break; }
      cut = i + 1;
    }
  }
  return [indexed.slice(0, cut), indexed.slice(cut)];
}

function renderPrint(ctx, { paper, columns, pages }) {
  const groups = splitPages(ctx.menu.sections, pages);
  // Render sections first so the legend knows which allergens are used.
  const rendered = groups.map((g) => g.map(([s, i]) => renderSection(ctx, s, i)).join('\n'));
  const qr = Boolean(ctx.menu.qr && ctx.menu.url);
  const sheets = rendered.map((html, p) => {
    const last = p === rendered.length - 1;
    return `<div class="sheet" data-page="${p + 1}"><div class="sheet-inner"><div class="flow">
${renderMasthead(ctx, p > 0)}
<main class="sections print-sections">
${html}
</main>
${last ? renderColophon(ctx, { qr }) : ''}
</div></div></div>`;
  });
  return `<body class="mm print theme-${ctx.theme.id} paper-${paper} cols-${columns} pages-${sheets.length}">
${sheets.join('\n')}
<script>${FIT_SCRIPT}</script>
</body>`;
}

function renderWeb(ctx) {
  const sections = ctx.menu.sections.map((s, i) => renderSection(ctx, s, i)).join('\n');
  const nav = ctx.menu.sections.map((s, i) => `<a href="#s-${i + 1}">${ctx.t(s.title)}</a>`).join('');
  const switcher = ctx.multi
    ? `<div class="w-lang" role="group" aria-label="${esc(labels(ctx.primary).language)}">${ctx.webLangs.map((l) => `<button type="button" data-set="${esc(l)}" aria-pressed="${l === ctx.primary}">${esc(l)}</button>`).join('')}</div>`
    : '';
  return `<body class="mm web theme-${ctx.theme.id}">
<div class="w-wrap">
${renderMasthead(ctx)}
<div class="w-bar"><nav class="w-nav" aria-label="${esc(labels(ctx.primary).menu)}">${nav}</nav>${switcher}</div>
<main class="sections">
${sections}
</main>
${renderColophon(ctx, { qr: false })}
</div>
${ctx.multi ? `<script>${WEB_SCRIPT}</script>` : ''}
</body>`;
}
