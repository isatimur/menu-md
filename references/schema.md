# Menu JSON reference

The full JSON Schema is `schema/menu.schema.json`. This page explains each field.

## Smallest valid menu

```json
{
  "venue": { "name": "Corner Café" },
  "currency": "EUR",
  "sections": [
    { "title": "Coffee", "items": [{ "name": "Espresso", "price": 1.2 }] }
  ]
}
```

## Top level

| Field | Required | What it does |
| --- | --- | --- |
| `venue` | yes | Name and details of the place. See below. |
| `currency` | yes | ISO code: `EUR`, `GBP`, `USD`, `JPY`, `BRL`… |
| `locale` | no | Number format, e.g. `pt-PT` → `12,50 €`, `en-US` → `$12.50`. Defaults to the first language. |
| `languages` | no | Language codes used in text objects, e.g. `["en", "pt"]`. The first is the default. Defaults to `["en"]`. |
| `theme` | no | `chalk`, `trattoria`, `roast`, `deco` or `izakaya`. The `--theme` flag wins. |
| `layout` | no | `columns` (1 or 2), `pages` (1 or 2), `paper` (`a4` or `letter`), `priceStyle` (`symbol` → `€12.50`, `plain` → `12.50` with "Prices in EUR" in the footer). |
| `url` | no | Public address of the web menu. |
| `qr` | no | `true` prints a QR code for `url` on the print menu. |
| `sections` | yes | The menu sections, in order. |
| `footnotes` | no | Short lines at the bottom: service charge, tax, allergen notice. |

## Text values

Any field marked *text* takes a plain string, or an object with one string per language:

```json
"title": "Desserts"
"title": { "en": "Desserts", "pt": "Sobremesas" }
```

Every key must be listed in `languages`. A missing language falls back to the first language and `validate` prints a warning.

## `venue`

| Field | Type | Notes |
| --- | --- | --- |
| `name` | string, required | Printed large. Not translated. |
| `kind` | text | Small line above the name: "Trattoria", "Coffee · Bakery". |
| `tagline` | text | One line under the name. |
| `mark` | 1–3 characters | Stamp or monogram. The Izakaya theme prints it as a hanko stamp. |
| `address`, `phone`, `website` | string | Footer line. |
| `hours` | text | Footer line. |

## `sections[]`

| Field | Type | Notes |
| --- | --- | --- |
| `title` | text, required | |
| `note` | text | Small line under the title: "Until 11:30", "Two skewers". |
| `pageBreak` | boolean | With `layout.pages: 2`, this section starts page two. Without it, the split goes near the middle. |
| `items` | array, required | At least one item. |

## `items[]`

| Field | Type | Notes |
| --- | --- | --- |
| `name` | text, required | |
| `description` | text | 3–10 words. Ingredients first. |
| `price` | number ≥ 0 | `12.5`, never `"€12.50"`. |
| `variants` | array | Sizes or measures: `[{ "label": "Glass", "price": 7 }, { "label": "Bottle", "price": 28 }]`. Use instead of `price`, or with it. |
| `priceNote` | text | Shown when there is no price: "Market price". |
| `allergens` | array | Any of the 14 EU allergens below. |
| `dietary` | array | `vegan`, `vegetarian`, `gluten-free`, `spicy`. |
| `special` | boolean | Highlights the item. |
| `badge` | text | Label on a special. Defaults to "Chef's special" in the menu language. |

## The 14 allergens

Numbered in the order of EU Regulation 1169/2011, Annex II. The print menu shows the numbers next to each dish and a legend that lists only the numbers the menu uses. The web menu writes the names out.

| No. | id | | No. | id |
| --- | --- | --- | --- | --- |
| 1 | `gluten` | | 8 | `nuts` (tree nuts) |
| 2 | `crustaceans` | | 9 | `celery` |
| 3 | `eggs` | | 10 | `mustard` |
| 4 | `fish` | | 11 | `sesame` |
| 5 | `peanuts` | | 12 | `sulphites` |
| 6 | `soy` | | 13 | `lupin` |
| 7 | `milk` | | 14 | `molluscs` |

Legend and label languages built in: English, Portuguese, Spanish, French, German, Italian. Other languages use English labels.

## Rendering options

```text
menu-md render menu.json --theme deco --format print --paper letter --columns 2 --pages 2 --lang en,pt --out menu.html
```

- `--format print`: fixed pages with `@page`. The text scales to fill the page without overflow.
- `--format web`: one column for phones, section links, a language switch when there are two or more languages, allergen names under each dish.
- `--lang en,pt` (print only): the first language is the main text; the second appears under section titles and dish names.
