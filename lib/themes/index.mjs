import chalk from './chalk.mjs';
import trattoria from './trattoria.mjs';
import roast from './roast.mjs';
import deco from './deco.mjs';
import izakaya from './izakaya.mjs';

export const THEMES = { chalk, trattoria, roast, deco, izakaya };
export const THEME_IDS = Object.keys(THEMES);

export function getTheme(id) {
  const theme = THEMES[id];
  if (!theme) throw new Error(`Unknown theme "${id}". Pick one of: ${THEME_IDS.join(', ')}`);
  return theme;
}
