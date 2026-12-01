// Labels, allergen and dietary dictionaries, and text resolution.

/** The 14 allergens of EU Regulation 1169/2011, Annex II, in legal order. */
export const ALLERGENS = [
  'gluten', 'crustaceans', 'eggs', 'fish', 'peanuts', 'soy', 'milk',
  'nuts', 'celery', 'mustard', 'sesame', 'sulphites', 'lupin', 'molluscs',
];

export const DIETARY = ['vegan', 'vegetarian', 'gluten-free', 'spicy'];

/** Short marks printed next to an item. Spicy uses an inline icon instead. */
export const DIETARY_MARK = { vegan: 'VG', vegetarian: 'V', 'gluten-free': 'GF', spicy: '' };

const L = {
  en: {
    allergens: ['Gluten', 'Crustaceans', 'Eggs', 'Fish', 'Peanuts', 'Soy', 'Milk', 'Tree nuts', 'Celery', 'Mustard', 'Sesame', 'Sulphites', 'Lupin', 'Molluscs'],
    dietary: { vegan: 'Vegan', vegetarian: 'Vegetarian', 'gluten-free': 'Gluten-free', spicy: 'Spicy' },
    allergenTitle: 'Allergens', dietaryTitle: 'Dietary', special: "Chef's special",
    contains: 'Contains', scan: 'Scan for the menu on your phone', menu: 'Menu', language: 'Language',
  },
  pt: {
    allergens: ['Glúten', 'Crustáceos', 'Ovos', 'Peixe', 'Amendoins', 'Soja', 'Leite', 'Frutos de casca rija', 'Aipo', 'Mostarda', 'Sésamo', 'Sulfitos', 'Tremoço', 'Moluscos'],
    dietary: { vegan: 'Vegano', vegetarian: 'Vegetariano', 'gluten-free': 'Sem glúten', spicy: 'Picante' },
    allergenTitle: 'Alergénios', dietaryTitle: 'Dieta', special: 'Sugestão do chef',
    contains: 'Contém', scan: 'Leia para ver o menu no telemóvel', menu: 'Menu', language: 'Idioma',
  },
  es: {
    allergens: ['Gluten', 'Crustáceos', 'Huevos', 'Pescado', 'Cacahuetes', 'Soja', 'Leche', 'Frutos de cáscara', 'Apio', 'Mostaza', 'Sésamo', 'Sulfitos', 'Altramuces', 'Moluscos'],
    dietary: { vegan: 'Vegano', vegetarian: 'Vegetariano', 'gluten-free': 'Sin gluten', spicy: 'Picante' },
    allergenTitle: 'Alérgenos', dietaryTitle: 'Dieta', special: 'Sugerencia del chef',
    contains: 'Contiene', scan: 'Escanea para ver la carta en tu móvil', menu: 'Carta', language: 'Idioma',
  },
  fr: {
    allergens: ['Gluten', 'Crustacés', 'Œufs', 'Poisson', 'Arachides', 'Soja', 'Lait', 'Fruits à coque', 'Céleri', 'Moutarde', 'Sésame', 'Sulfites', 'Lupin', 'Mollusques'],
    dietary: { vegan: 'Végétalien', vegetarian: 'Végétarien', 'gluten-free': 'Sans gluten', spicy: 'Épicé' },
    allergenTitle: 'Allergènes', dietaryTitle: 'Régimes', special: 'Suggestion du chef',
    contains: 'Contient', scan: 'Scannez pour la carte sur votre téléphone', menu: 'Carte', language: 'Langue',
  },
  de: {
    allergens: ['Gluten', 'Krebstiere', 'Eier', 'Fisch', 'Erdnüsse', 'Soja', 'Milch', 'Schalenfrüchte', 'Sellerie', 'Senf', 'Sesam', 'Sulfite', 'Lupinen', 'Weichtiere'],
    dietary: { vegan: 'Vegan', vegetarian: 'Vegetarisch', 'gluten-free': 'Glutenfrei', spicy: 'Scharf' },
    allergenTitle: 'Allergene', dietaryTitle: 'Ernährung', special: 'Empfehlung des Küchenchefs',
    contains: 'Enthält', scan: 'Scannen für die Karte auf dem Handy', menu: 'Speisekarte', language: 'Sprache',
  },
  it: {
    allergens: ['Glutine', 'Crostacei', 'Uova', 'Pesce', 'Arachidi', 'Soia', 'Latte', 'Frutta a guscio', 'Sedano', 'Senape', 'Sesamo', 'Solfiti', 'Lupini', 'Molluschi'],
    dietary: { vegan: 'Vegano', vegetarian: 'Vegetariano', 'gluten-free': 'Senza glutine', spicy: 'Piccante' },
    allergenTitle: 'Allergeni', dietaryTitle: 'Dieta', special: 'Consigliato dallo chef',
    contains: 'Contiene', scan: 'Inquadra per il menù sul telefono', menu: 'Menù', language: 'Lingua',
  },
};

const PRICES_IN = { en: 'Prices in', pt: 'Preços em', es: 'Precios en', fr: 'Prix en', de: 'Preise in', it: 'Prezzi in' };
for (const [k, v] of Object.entries(PRICES_IN)) L[k].pricesIn = v;

export const UI_LANGUAGES = Object.keys(L);

/** UI labels for a language code such as "pt" or "pt-BR". Falls back to English. */
export function labels(lang) {
  const base = String(lang || 'en').toLowerCase().split('-')[0];
  return L[base] || L.en;
}

export function allergenNumber(id) {
  return ALLERGENS.indexOf(id) + 1;
}

export function allergenName(id, lang) {
  return labels(lang).allergens[ALLERGENS.indexOf(id)];
}

/**
 * Resolve a text value. A text is a plain string or an object keyed by
 * language code, e.g. { "en": "Grilled squid", "pt": "Lulas grelhadas" }.
 * Falls back through `fallbacks`, then to the first value present.
 */
export function resolveText(text, lang, fallbacks = []) {
  if (text == null) return '';
  if (typeof text === 'string') return text;
  for (const code of [lang, ...fallbacks]) {
    if (code && typeof text[code] === 'string') return text[code];
  }
  const first = Object.values(text).find((v) => typeof v === 'string');
  return first || '';
}

/** True when a text object has its own value for `lang` (plain strings count as every language). */
export function hasLang(text, lang) {
  if (text == null) return false;
  if (typeof text === 'string') return true;
  return typeof text[lang] === 'string';
}
