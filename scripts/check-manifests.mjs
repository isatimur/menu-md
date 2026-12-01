// Check the Claude Code plugin manifests in .claude-plugin/.
// Both files must be valid JSON with the fields Claude Code reads, and the
// plugin version must match package.json and SKILL.md.
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];

function readJson(rel) {
  try {
    return JSON.parse(readFileSync(path.join(root, rel), 'utf8'));
  } catch (e) {
    errors.push(`${rel}: ${e.message}`);
    return null;
  }
}

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const pkg = readJson('package.json');
const plugin = readJson('.claude-plugin/plugin.json');
const market = readJson('.claude-plugin/marketplace.json');

if (plugin) {
  if (!KEBAB.test(plugin.name || '')) errors.push('plugin.json: "name" must be kebab-case');
  for (const key of ['description', 'version', 'license']) {
    if (!plugin[key]) errors.push(`plugin.json: missing "${key}"`);
  }
  if (pkg && plugin.version !== pkg.version) {
    errors.push(`plugin.json version ${plugin.version} differs from package.json ${pkg.version}`);
  }
}

if (market) {
  if (!KEBAB.test(market.name || '')) errors.push('marketplace.json: "name" must be kebab-case');
  if (!market.owner?.name) errors.push('marketplace.json: missing "owner.name"');
  if (!Array.isArray(market.plugins) || market.plugins.length === 0) {
    errors.push('marketplace.json: "plugins" must be a non-empty array');
  }
  for (const p of market.plugins || []) {
    if (!KEBAB.test(p.name || '')) errors.push(`marketplace.json: plugin name "${p.name}" must be kebab-case`);
    if (typeof p.source === 'string' && p.source.startsWith('.') && !existsSync(path.join(root, p.source))) {
      errors.push(`marketplace.json: plugin source ${p.source} does not exist`);
    }
    if (plugin && p.name !== plugin.name) errors.push(`marketplace.json lists "${p.name}", plugin.json is "${plugin.name}"`);
  }
}

const skill = readFileSync(path.join(root, 'SKILL.md'), 'utf8');
const skillVersion = skill.match(/^\s+version:\s*"?([^"\n]+)"?/m)?.[1];
if (pkg && skillVersion !== pkg.version) errors.push(`SKILL.md version ${skillVersion} differs from package.json ${pkg.version}`);
if (!/^name:\s*menu-md$/m.test(skill)) errors.push('SKILL.md: frontmatter "name" must be menu-md');

if (errors.length) {
  for (const e of errors) console.error(`error ${e}`);
  process.exit(1);
}
console.log('ok .claude-plugin/plugin.json, .claude-plugin/marketplace.json, SKILL.md');
