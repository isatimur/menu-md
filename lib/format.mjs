// Price formatting with Intl.NumberFormat.

/**
 * Pick the number of decimals for a whole menu, so prices line up:
 * all whole numbers -> 0 decimals, otherwise the currency default (usually 2).
 */
export function menuFractionDigits(menu) {
  const prices = [];
  for (const section of menu.sections || []) {
    for (const item of section.items || []) {
      if (typeof item.price === 'number') prices.push(item.price);
      for (const v of item.variants || []) if (typeof v.price === 'number') prices.push(v.price);
    }
  }
  if (prices.length && prices.every((p) => Number.isInteger(p))) return 0;
  return undefined;
}

/**
 * Format a price.
 * @param {number} amount
 * @param {object} opts
 * @param {string} opts.currency ISO 4217 code, e.g. "EUR"
 * @param {string} [opts.locale] BCP 47 locale, e.g. "pt-PT"
 * @param {"symbol"|"plain"} [opts.style] "plain" drops the currency sign
 * @param {number} [opts.fractionDigits] force decimals
 */
export function formatPrice(amount, { currency, locale = 'en', style = 'symbol', fractionDigits } = {}) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) return '';
  const options = style === 'plain'
    ? { style: 'decimal' }
    : { style: 'currency', currency, currencyDisplay: 'narrowSymbol' };
  if (fractionDigits !== undefined) {
    options.minimumFractionDigits = fractionDigits;
    options.maximumFractionDigits = fractionDigits;
  } else if (style === 'plain') {
    const digits = new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits;
    options.minimumFractionDigits = digits;
    options.maximumFractionDigits = digits;
  }
  return new Intl.NumberFormat(locale, options).format(amount);
}
