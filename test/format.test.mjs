import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatPrice, menuFractionDigits } from '../lib/format.mjs';
import { renderMenu } from '../lib/render.mjs';
import { spaces, tiny } from './helpers.mjs';

const fmt = (amount, opts) => spaces(formatPrice(amount, opts));

test('formats prices per currency and locale', () => {
  assert.equal(fmt(12.5, { currency: 'EUR', locale: 'pt-PT' }), '12,50 €');
  assert.equal(fmt(4.25, { currency: 'USD', locale: 'en-US' }), '$4.25');
  assert.equal(fmt(9.5, { currency: 'GBP', locale: 'en-GB' }), '£9.50');
  assert.equal(fmt(1200, { currency: 'JPY', locale: 'ja-JP' }), '￥1,200');
  assert.equal(fmt(1234.5, { currency: 'EUR', locale: 'de-DE' }), '1.234,50 €');
});

test('plain style drops the currency sign but keeps the decimals', () => {
  assert.equal(fmt(12.5, { currency: 'EUR', locale: 'pt-PT', style: 'plain' }), '12,50');
  assert.equal(fmt(3, { currency: 'USD', locale: 'en-US', style: 'plain' }), '3.00');
  assert.equal(fmt(1200, { currency: 'JPY', locale: 'ja-JP', style: 'plain' }), '1,200');
});

test('fractionDigits forces the decimals', () => {
  assert.equal(fmt(7, { currency: 'EUR', locale: 'fr-FR', fractionDigits: 0 }), '7 €');
});

test('a menu with only whole prices drops the decimals everywhere', () => {
  const m = tiny();
  m.sections[0].items[0].price = 4;
  assert.equal(menuFractionDigits(m), 0);
  assert.equal(menuFractionDigits(tiny()), undefined);
  const html = spaces(renderMenu(m, { theme: 'roast' }));
  assert.ok(html.includes('4 €') && html.includes('5 €') && !html.includes('5,00 €'));
});

test('a menu with one fractional price keeps two decimals everywhere', () => {
  const html = spaces(renderMenu(tiny(), { theme: 'roast' }));
  assert.ok(html.includes('3,50 €'));
  assert.ok(html.includes('5,00 €'));
});

test('bad amounts render as empty text', () => {
  assert.equal(formatPrice(undefined, { currency: 'EUR' }), '');
  assert.equal(formatPrice(Number.NaN, { currency: 'EUR' }), '');
});

test('plain price style adds a "prices in" note', () => {
  const html = renderMenu(tiny({ layout: { priceStyle: 'plain' } }), { theme: 'roast' });
  assert.ok(html.includes('Prices in EUR'));
});
