import { test } from 'node:test';
import assert from 'node:assert/strict';
import { examples, tiny } from './helpers.mjs';
import { validateMenu, unsupportedKeywords } from '../lib/validate.mjs';
import { THEME_IDS } from '../lib/themes/index.mjs';
import { ALLERGENS, DIETARY } from '../lib/i18n.mjs';
import { loadSchema } from '../lib/validate.mjs';

test('the validator understands every keyword the schema uses', () => {
  assert.deepEqual(unsupportedKeywords(), []);
});

test('schema enums match the code', () => {
  const s = loadSchema();
  assert.deepEqual(s.$defs.themeId.enum, THEME_IDS);
  assert.deepEqual(s.$defs.item.properties.allergens.items.enum, ALLERGENS);
  assert.deepEqual(s.$defs.item.properties.dietary.items.enum, DIETARY);
  assert.equal(ALLERGENS.length, 14);
});

test('there are five examples, one per theme', () => {
  const ex = examples();
  assert.equal(ex.length, 5);
  assert.deepEqual(ex.map((e) => e.menu.theme).sort(), [...THEME_IDS].sort());
  assert.ok(ex.some((e) => e.menu.languages.includes('pt') && e.menu.languages.includes('en')), 'one bilingual en + pt example');
});

for (const { file, menu } of examples()) {
  test(`example ${file} is valid with no warnings`, () => {
    const { errors, warnings } = validateMenu(menu);
    assert.deepEqual(errors, []);
    assert.deepEqual(warnings, []);
  });
}

test('the tiny fixture is valid', () => {
  assert.deepEqual(validateMenu(tiny()).errors, []);
});

const bad = [
  ['missing currency', (m) => { delete m.currency; }, /missing required field "currency"/],
  ['lowercase currency', (m) => { m.currency = 'eur'; }, /currency/],
  ['unknown allergen', (m) => { m.sections[0].items[0].allergens = ['gluten', 'peas']; }, /allergens\[1\]: must be one of/],
  ['duplicate allergen', (m) => { m.sections[0].items[0].allergens = ['milk', 'milk']; }, /duplicate/],
  ['negative price', (m) => { m.sections[0].items[0].price = -1; }, /must be >= 0/],
  ['unknown field', (m) => { m.sections[0].items[0].colour = 'red'; }, /unknown field "colour"/],
  ['empty sections', (m) => { m.sections = []; }, /at least 1/],
  ['unknown theme', (m) => { m.theme = 'neon'; }, /theme: must be one of/],
  ['language not declared', (m) => { m.sections[0].title = { en: 'Food', pt: 'Comida' }; }, /language "pt" is not in "languages"/],
  ['qr without url', (m) => { m.qr = true; }, /QR code needs "url"/],
  ['text that is a number', (m) => { m.sections[0].items[0].name = 42; }, /name/],
];
for (const [name, mutate, pattern] of bad) {
  test(`rejects: ${name}`, () => {
    const m = tiny();
    mutate(m);
    const { errors } = validateMenu(m);
    assert.ok(errors.some((e) => pattern.test(e)), `expected ${pattern} in ${JSON.stringify(errors)}`);
  });
}

test('warns about a missing translation', () => {
  const m = tiny({ languages: ['en', 'pt'] });
  m.sections[0].title = { en: 'Food' };
  const { errors, warnings } = validateMenu(m);
  assert.deepEqual(errors, []);
  assert.ok(warnings.some((w) => w.includes('no "pt" text')));
});

test('warns when a vegan item lists milk', () => {
  const m = tiny();
  m.sections[0].items[1].allergens = ['milk'];
  assert.ok(validateMenu(m).warnings.some((w) => w.includes('vegan')));
});
