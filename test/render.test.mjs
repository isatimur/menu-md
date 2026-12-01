import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderMenu } from '../lib/render.mjs';
import { THEME_IDS } from '../lib/themes/index.mjs';
import { resolveText } from '../lib/i18n.mjs';
import { examples, tiny } from './helpers.mjs';

const legendOf = (html) => {
  const m = html.match(/<ul class="legend legend-allergens">([\s\S]*?)<\/ul>/);
  return m ? [...m[1].matchAll(/<b>(\d+)<\/b>/g)].map((x) => Number(x[1])) : [];
};

for (const { file, menu } of examples()) {
  for (const theme of THEME_IDS) {
    for (const format of ['print', 'web']) {
      test(`${file} renders in ${theme} as ${format}`, () => {
        const html = renderMenu(menu, { theme, format });
        assert.ok(html.startsWith('<!doctype html>'));
        assert.ok(html.includes(`theme-${theme}`));
        assert.ok(html.trimEnd().endsWith('</html>'));
        if (format === 'print') {
          assert.match(html, /@page\{size:(A4|letter);margin:0\}/);
          assert.ok(html.includes('class="sheet"'));
        } else {
          assert.ok(html.includes('class="w-nav"'));
          assert.ok(!html.includes('@page'));
        }
        const lang = menu.languages[0];
        // The renderer wraps the last word of a name in a span; compare text only.
        const text = html.replace(/<[^>]+>/g, '');
        for (const section of menu.sections) {
          for (const item of section.items) {
            const name = resolveText(item.name, lang).replace(/&/g, '&amp;').replace(/'/g, '&#39;');
            assert.ok(text.includes(name), `missing item ${name}`);
          }
        }
      });
    }
  }
}

test('dietary marks stay on the line of the last word of the name', () => {
  const m = tiny();
  m.sections[0].items[0] = { name: 'Mousse au chocolat', price: 9, dietary: ['vegetarian'], allergens: ['eggs'] };
  const html = renderMenu(m, { format: 'print' });
  assert.match(html, /Mousse au <span class="name-end">chocolat<span class="marks"><abbr class="diet diet-vegetarian"/);
});

test('each print sheet carries its own text scale, within 10% of the smallest', () => {
  const html = renderMenu(tiny({ layout: { pages: 2 } }), { format: 'print' });
  assert.ok(html.includes('pages-2'));
  assert.ok(html.includes('MAX_SPREAD=1.1'));
});

test('allergen legend lists only the allergens the menu uses, in legal order', () => {
  const html = renderMenu(tiny(), { theme: 'chalk' });
  assert.deepEqual(legendOf(html), [1, 7, 9]); // gluten, milk, celery
  assert.ok(!html.includes('Crustaceans'));
  assert.ok(!html.includes('Molluscs'));
});

test('a menu with no allergens prints no allergen legend', () => {
  const m = tiny();
  for (const s of m.sections) for (const it of s.items) delete it.allergens;
  const html = renderMenu(m, { theme: 'deco' });
  assert.ok(!html.includes('legend-allergens'));
});

test('example legends match the allergens their items list', () => {
  for (const { menu } of examples()) {
    const used = new Set(menu.sections.flatMap((s) => s.items.flatMap((i) => i.allergens || [])));
    const html = renderMenu(menu, { format: 'print' });
    assert.equal(legendOf(html).length, used.size);
  }
});

test('dietary legend lists only the marks in use', () => {
  const html = renderMenu(tiny(), { theme: 'roast' });
  const legend = html.match(/<ul class="legend legend-dietary">([\s\S]*?)<\/ul>/)[1];
  assert.ok(legend.includes('Vegan') && legend.includes('Vegetarian') && legend.includes('Gluten-free'));
  assert.ok(!legend.includes('Spicy'));
});

test('US Letter paper sets the page size', () => {
  const html = renderMenu(tiny(), { theme: 'chalk', paper: 'letter' });
  assert.ok(html.includes('@page{size:letter;margin:0}'));
  assert.ok(html.includes('paper-letter'));
});

test('two pages split at pageBreak and only the last page has the footer', () => {
  const m = tiny({ layout: { pages: 2 } });
  m.sections[1].pageBreak = true;
  const html = renderMenu(m, { theme: 'trattoria' });
  assert.equal(html.match(/class="sheet"/g).length, 2);
  assert.equal(html.match(/<footer class="colophon">/g).length, 1);
  const page2 = html.split('data-page="2"')[1];
  assert.ok(page2.includes('Drinks') && !page2.includes('Toast'));
});

test('columns option switches the print layout', () => {
  assert.ok(renderMenu(tiny(), { theme: 'trattoria', columns: 2 }).includes('cols-2'));
  assert.ok(renderMenu(tiny(), { theme: 'chalk', columns: 1 }).includes('cols-1'));
});

test('bilingual print shows the second language under names and titles', () => {
  const kumo = examples().find((e) => e.file === 'izakaya-kumo.json').menu;
  const html = renderMenu(kumo, { format: 'print', lang: 'en,pt' });
  assert.ok(html.includes('<p class="section-alt" lang="pt">Para começar</p>'));
  assert.ok(html.includes('<p class="item-alt" lang="pt">Tataki de atum</p>'));
  const pt = renderMenu(kumo, { format: 'print', lang: 'pt' });
  assert.ok(pt.includes('Alergénios') && pt.includes('Para começar') && !pt.includes('To start'));
});

test('web menu with two languages has a switch and both texts', () => {
  const kumo = examples().find((e) => e.file === 'izakaya-kumo.json').menu;
  const html = renderMenu(kumo, { format: 'web', lang: 'pt' });
  assert.ok(html.includes('data-lang="pt"'));
  assert.ok(html.includes('<button type="button" data-set="en"'));
  assert.ok(html.includes('<span data-l="pt">Para começar</span><span data-l="en">To start</span>'));
});

test('QR code only appears when qr is true and url is set', () => {
  const withQr = renderMenu(tiny({ qr: true, url: 'https://menu.example/x' }), { theme: 'chalk' });
  assert.ok(withQr.includes('class="qr-svg"'));
  assert.ok(!renderMenu(tiny({ url: 'https://menu.example/x' }), { theme: 'chalk' }).includes('class="qr-svg"'));
  assert.ok(!renderMenu(tiny({ qr: true, url: 'https://menu.example/x' }), { theme: 'chalk', format: 'web' }).includes('class="qr-svg"'));
});

test('special items get a badge', () => {
  const m = tiny();
  m.sections[0].items[0].special = true;
  const html = renderMenu(m, { theme: 'deco' });
  assert.ok(html.includes('class="item special"'));
  assert.ok(html.includes("Chef&#39;s special"));
});

test('rejects unknown theme, format, paper and language', () => {
  assert.throws(() => renderMenu(tiny(), { theme: 'neon' }), /Unknown theme/);
  assert.throws(() => renderMenu(tiny(), { format: 'pdf' }), /Unknown format/);
  assert.throws(() => renderMenu(tiny(), { paper: 'a3' }), /Unknown paper/);
  assert.throws(() => renderMenu(tiny(), { lang: 'de' }), /not in the menu/);
});
