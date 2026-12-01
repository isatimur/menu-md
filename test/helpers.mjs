import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function examples() {
  const dir = path.join(root, 'examples');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => ({ file: f, menu: JSON.parse(readFileSync(path.join(dir, f), 'utf8')) }));
}

/** A small valid menu to change in tests. */
export function tiny(overrides = {}) {
  return {
    venue: { name: 'Test Café' },
    currency: 'EUR',
    locale: 'pt-PT',
    languages: ['en'],
    sections: [
      {
        title: 'Food',
        items: [
          { name: 'Toast', price: 3.5, allergens: ['gluten', 'milk'], dietary: ['vegetarian'] },
          { name: 'Soup', price: 5, allergens: ['celery'], dietary: ['vegan', 'gluten-free'] },
        ],
      },
      { title: 'Drinks', items: [{ name: 'Water', price: 1 }] },
    ],
    ...overrides,
  };
}

/** Collapse every kind of space (NBSP, narrow NBSP) to a plain space. */
export const spaces = (s) => s.replace(/\s/g, ' ');
