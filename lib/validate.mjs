// Zero-dependency validation: a small JSON Schema interpreter for the
// keywords that schema/menu.schema.json uses, plus checks a schema cannot
// express (language keys, QR needs a URL).

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolveText } from './i18n.mjs';

const SCHEMA_PATH = fileURLToPath(new URL('../schema/menu.schema.json', import.meta.url));
let cached;
export function loadSchema() {
  if (!cached) cached = JSON.parse(readFileSync(SCHEMA_PATH, 'utf8'));
  return cached;
}

const SUPPORTED = new Set([
  '$schema', '$id', '$ref', '$defs', 'title', 'description', 'type', 'enum', 'const',
  'pattern', 'minLength', 'maxLength', 'minimum', 'required', 'properties',
  'additionalProperties', 'items', 'minItems', 'uniqueItems', 'minProperties',
  'propertyNames', 'oneOf', 'anyOf',
]);

/** List schema keywords this validator does not understand (used by tests). */
export function unsupportedKeywords(schema = loadSchema()) {
  const found = new Set();
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) return node.forEach(walk);
    for (const [k, v] of Object.entries(node)) {
      if (!SUPPORTED.has(k)) found.add(k);
      if (k === 'properties' || k === '$defs') Object.values(v).forEach(walk);
      else if (k !== 'enum' && k !== 'const' && k !== 'required') walk(v);
    }
  };
  walk(schema);
  return [...found];
}

function typeOf(v) {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'array';
  if (Number.isInteger(v)) return 'integer';
  return typeof v;
}

function typeMatches(value, type) {
  const t = typeOf(value);
  if (type === 'number') return t === 'number' || t === 'integer';
  return t === type;
}

function resolveRef(root, ref) {
  if (!ref.startsWith('#/')) throw new Error(`Unsupported $ref: ${ref}`);
  return ref.slice(2).split('/').reduce((node, key) => node[key], root);
}

function check(value, schema, path, root, errors) {
  if (schema.$ref) return check(value, resolveRef(root, schema.$ref), path, root, errors);
  const before = errors.length;

  if (schema.type && !typeMatches(value, schema.type)) {
    errors.push(`${path}: expected ${schema.type}, got ${typeOf(value)}`);
    return;
  }
  if (schema.enum && !schema.enum.some((e) => e === value)) {
    errors.push(`${path}: must be one of ${schema.enum.map((e) => JSON.stringify(e)).join(', ')}`);
  }
  if ('const' in schema && schema.const !== value) errors.push(`${path}: must be ${JSON.stringify(schema.const)}`);

  if (typeof value === 'string') {
    if (schema.minLength !== undefined && value.length < schema.minLength) errors.push(`${path}: must not be empty`);
    if (schema.maxLength !== undefined && [...value].length > schema.maxLength) errors.push(`${path}: at most ${schema.maxLength} characters`);
    if (schema.pattern && !new RegExp(schema.pattern, 'u').test(value)) errors.push(`${path}: "${value}" does not match ${schema.pattern}`);
  }
  if (typeof value === 'number' && schema.minimum !== undefined && value < schema.minimum) {
    errors.push(`${path}: must be >= ${schema.minimum}`);
  }

  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) errors.push(`${path}: needs at least ${schema.minItems} item(s)`);
    if (schema.uniqueItems) {
      const seen = new Set();
      for (const v of value) {
        const key = JSON.stringify(v);
        if (seen.has(key)) errors.push(`${path}: duplicate value ${key}`);
        seen.add(key);
      }
    }
    if (schema.items) value.forEach((v, i) => check(v, schema.items, `${path}[${i}]`, root, errors));
  }

  if (typeOf(value) === 'object') {
    const keys = Object.keys(value);
    if (schema.minProperties !== undefined && keys.length < schema.minProperties) errors.push(`${path}: must not be empty`);
    for (const req of schema.required || []) {
      if (!(req in value)) errors.push(`${path}: missing required field "${req}"`);
    }
    for (const key of keys) {
      const sub = `${path}.${key}`;
      if (schema.propertyNames) check(key, schema.propertyNames, `${path} key "${key}"`, root, errors);
      if (schema.properties && key in schema.properties) {
        check(value[key], schema.properties[key], sub, root, errors);
      } else if (schema.additionalProperties === false) {
        errors.push(`${path}: unknown field "${key}"`);
      } else if (schema.additionalProperties && typeof schema.additionalProperties === 'object') {
        check(value[key], schema.additionalProperties, sub, root, errors);
      }
    }
  }

  for (const [kw, needExactlyOne] of [['oneOf', true], ['anyOf', false]]) {
    if (!schema[kw]) continue;
    const results = schema[kw].map((s) => {
      const e = [];
      check(value, s, path, root, e);
      return e;
    });
    const passing = results.filter((e) => e.length === 0).length;
    if (passing === 0) {
      // Report the branch whose type matches, so the message stays useful.
      const best = results.find((e) => !e.some((m) => m.includes('expected'))) || results[0];
      errors.push(...best);
    } else if (needExactlyOne && passing > 1) {
      errors.push(`${path}: matches more than one allowed shape`);
    }
  }
  return errors.length === before;
}

/** Validate against the JSON Schema only. Returns a list of error strings. */
export function validateSchema(menu) {
  const errors = [];
  const schema = loadSchema();
  check(menu, schema, '$', schema, errors);
  return errors;
}

function* texts(menu) {
  const v = menu.venue || {};
  for (const k of ['kind', 'tagline', 'hours']) if (v[k]) yield [`$.venue.${k}`, v[k]];
  for (const [si, s] of (menu.sections || []).entries()) {
    yield [`$.sections[${si}].title`, s.title];
    if (s.note) yield [`$.sections[${si}].note`, s.note];
    for (const [ii, it] of (s.items || []).entries()) {
      const p = `$.sections[${si}].items[${ii}]`;
      for (const k of ['name', 'description', 'priceNote', 'badge']) if (it[k]) yield [`${p}.${k}`, it[k]];
      for (const [vi, va] of (it.variants || []).entries()) yield [`${p}.variants[${vi}].label`, va.label];
    }
  }
  for (const [i, f] of (menu.footnotes || []).entries()) yield [`$.footnotes[${i}]`, f];
}

/**
 * Full validation. Returns { errors, warnings }.
 * Errors block rendering. Warnings point at gaps, like a missing translation.
 */
export function validateMenu(menu) {
  const errors = validateSchema(menu);
  const warnings = [];
  if (errors.length) return { errors, warnings };

  const langs = menu.languages || [];
  for (const [path, text] of texts(menu)) {
    if (typeof text === 'string') continue;
    for (const key of Object.keys(text)) {
      if (langs.length === 0) errors.push(`${path}: uses language "${key}" but the menu has no "languages" list`);
      else if (!langs.includes(key)) errors.push(`${path}: language "${key}" is not in "languages" (${langs.join(', ')})`);
    }
    for (const lang of langs) {
      if (!(lang in text)) warnings.push(`${path}: no "${lang}" text, falls back to "${resolveText(text, langs[0])}"`);
    }
  }
  if (menu.qr && !menu.url) errors.push('$.qr: a QR code needs "url"');
  if (menu.layout?.pages === 2 && menu.sections.length < 2) errors.push('$.layout.pages: two pages need at least two sections');
  menu.sections.forEach((s, si) => {
    s.items.forEach((it, ii) => {
      if (it.price === undefined && !it.variants && !it.priceNote) {
        warnings.push(`$.sections[${si}].items[${ii}]: no price, variants or priceNote`);
      }
      if (it.dietary?.includes('vegan') && it.allergens?.some((a) => ['milk', 'eggs', 'fish', 'crustaceans', 'molluscs'].includes(a))) {
        warnings.push(`$.sections[${si}].items[${ii}]: marked vegan but lists an animal allergen`);
      }
    });
  });
  return { errors, warnings };
}
