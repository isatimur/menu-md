// Find a Playwright install. Playwright is a dev tool here, never a runtime dependency.
// Order: PLAYWRIGHT_PATH, a normal `playwright` resolve, the global install of this Node.
import { createRequire } from 'node:module';
import path from 'node:path';

export function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const globalModules = path.join(path.dirname(path.dirname(process.execPath)), 'lib', 'node_modules');
  const candidates = [
    process.env.PLAYWRIGHT_PATH,
    'playwright',
    path.join(globalModules, 'playwright'),
    path.join(globalModules, '@playwright/cli/node_modules/playwright'),
  ].filter(Boolean);
  for (const candidate of candidates) {
    try {
      return require(candidate);
    } catch {
      /* try next */
    }
  }
  throw new Error(`playwright not found (tried: ${candidates.join(', ')}). Install it or set PLAYWRIGHT_PATH.`);
}

/** Open a local HTML file and wait until fonts load and the print fit script finishes. */
export async function openMenu(page, file) {
  const { pathToFileURL } = await import('node:url');
  await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(
    () => !document.querySelector('.sheet') || document.documentElement.dataset.fit,
    null,
    { timeout: 20000 },
  );
}
