import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { root, tiny } from './helpers.mjs';

const cli = path.join(root, 'cli', 'menu-md.mjs');
const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8', cwd: root });
const tmp = mkdtempSync(path.join(tmpdir(), 'menu-md-'));

test('validate passes on an example', () => {
  const r = run('validate', 'examples/izakaya-kumo.json');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /^ok /);
});

test('validate fails with a path and a message', () => {
  const bad = path.join(tmp, 'bad.json');
  const m = tiny();
  m.sections[0].items[0].allergens = ['peas'];
  writeFileSync(bad, JSON.stringify(m));
  const r = run('validate', bad);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /\$\.sections\[0\]\.items\[0\]\.allergens\[0\]/);
});

test('validate fails on broken JSON', () => {
  const bad = path.join(tmp, 'broken.json');
  writeFileSync(bad, '{ "venue": ');
  assert.equal(run('validate', bad).status, 1);
});

test('render writes print and web HTML', () => {
  const out = path.join(tmp, 'x.html');
  const r = run('render', 'examples/kiln-street-coffee.json', '--theme', 'deco', '--format', 'web', '--out', out);
  assert.equal(r.status, 0, r.stderr);
  assert.ok(readFileSync(out, 'utf8').includes('theme-deco'));
  const out2 = path.join(tmp, 'y.html');
  assert.equal(run('render', 'examples/kiln-street-coffee.json', '--paper', 'a4', '--out', out2).status, 0);
  assert.ok(readFileSync(out2, 'utf8').includes('@page{size:A4'));
});

test('render rejects an unknown theme', () => {
  const r = run('render', 'examples/kiln-street-coffee.json', '--theme', 'neon', '--out', path.join(tmp, 'z.html'));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Unknown theme/);
});

test('preview writes three themes and a contact sheet', () => {
  const dir = path.join(tmp, 'preview');
  const r = run('preview', 'examples/bistrot-lune-basse.json', '--themes', 'chalk,roast,deco', '--out', dir);
  assert.equal(r.status, 0, r.stderr);
  for (const f of ['chalk.html', 'roast.html', 'deco.html', 'index.html']) assert.ok(existsSync(path.join(dir, f)), f);
  const index = readFileSync(path.join(dir, 'index.html'), 'utf8');
  assert.equal(index.match(/<iframe/g).length, 3);
});

test('themes lists all five', () => {
  const r = run('themes');
  assert.equal(r.status, 0);
  for (const t of ['chalk', 'trattoria', 'roast', 'deco', 'izakaya']) assert.ok(r.stdout.includes(t));
});

test('unknown command fails', () => {
  assert.equal(run('bake').status, 1);
});
