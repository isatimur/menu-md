import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderMenu, esc } from '../lib/render.mjs';
import { THEME_IDS } from '../lib/themes/index.mjs';
import { tiny } from './helpers.mjs';

const EVIL = '<script>alert(1)</script><img src=x onerror="alert(2)">\'&';

function evilMenu() {
  const m = tiny({ languages: ['en', 'pt'], qr: true, url: 'https://menu.example/?a="><script>' });
  m.venue = { name: EVIL, kind: EVIL, tagline: { en: EVIL, pt: EVIL }, address: EVIL, phone: EVIL, hours: EVIL, website: EVIL, mark: '<u>' };
  m.sections[0].title = { en: EVIL, pt: EVIL };
  m.sections[0].note = EVIL;
  Object.assign(m.sections[0].items[0], { name: { en: EVIL, pt: EVIL }, description: EVIL, special: true, badge: EVIL });
  m.sections[0].items[1].variants = [{ label: EVIL, price: 2 }];
  m.sections[1].items[0].priceNote = EVIL;
  delete m.sections[1].items[0].price;
  m.footnotes = [EVIL, { en: EVIL, pt: EVIL }];
  return m;
}

test('esc() escapes the five HTML characters', () => {
  assert.equal(esc('<a href="x">\'&</a>'), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&lt;/a&gt;');
  assert.equal(esc(undefined), '');
});

for (const theme of THEME_IDS) {
  for (const format of ['print', 'web']) {
    test(`user text is escaped (${theme}, ${format})`, () => {
      const html = renderMenu(evilMenu(), { theme, format, lang: format === 'print' ? 'en,pt' : 'en' });
      assert.ok(!html.includes('<script>alert'), 'raw script tag leaked');
      assert.ok(!html.includes('<img src=x'), 'raw img tag leaked');
      assert.ok(!html.includes('"><script>'), 'url broke out of an attribute');
      assert.ok(!html.includes('<u>'), 'mark leaked');
      assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
      // Only our own script blocks remain.
      const scripts = html.match(/<script>/g) || [];
      assert.ok(scripts.length <= 1);
    });
  }
}
