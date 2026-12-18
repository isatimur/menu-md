---
name: menu-md
description: Turn rough notes about a restaurant, café or bar into a beautiful menu - a print-ready page (A4 or US Letter, one or two pages, one or two columns) and a single-file mobile web menu. Handles prices in any currency, the 14 EU allergens with a legend, vegan/vegetarian/gluten-free/spicy marks, chef's specials, sizes, footnotes, two languages and an optional QR code. Use when the user wants a menu, a drinks list, a wine list, a café board, a price list for food, or a QR menu.
license: MIT
metadata:
  author: isatimur
  version: "0.1.0"
  homepage: https://isatimur.github.io/menu-md/
  repository: https://github.com/isatimur/menu-md
---

# menu-md

Turn the user's notes into a menu JSON file, let them pick a look from three real previews, then render a print menu and a phone menu.

**The CLI.** In this file, `menu-md` means:

```bash
node "${CLAUDE_SKILL_DIR}/cli/menu-md.mjs"
```

`${CLAUDE_SKILL_DIR}` is the folder that holds this SKILL.md. In agents that do not fill it in, use that folder's path. The CLI needs Node 20 or newer and has no dependencies. Run `menu-md help` for every flag.

## Workflow

### 1. Collect the notes

Ask for what is missing, in one message. Do not ask about things the notes already answer.

- Venue name, and a short line about the place (optional).
- Currency, and the country for number format (e.g. EUR in Portugal → `pt-PT`).
- Sections, items, prices. Sizes (small/large, glass/bottle) become `variants`.
- Allergens per item. **Never guess allergens.** If the notes do not say, ask. If the user does not know, leave `allergens` out and add a footnote that asks guests to speak to staff. Allergen info is a legal matter in the EU and UK.
- Vegan, vegetarian, gluten-free, spicy.
- Languages. Two languages → text objects like `{ "en": "Squid", "pt": "Lulas" }`.
- Paper (A4 or US Letter), and the web menu URL if they want a QR code.

Write short descriptions: 3 to 10 words, ingredients first, no adjectives like "delicious". Keep the user's dish names and prices exactly as given.

### 2. Write the menu JSON

Save it as `menu.json` (or `<venue>-menu.json`) in the user's working folder. Field reference: [references/schema.md](references/schema.md). Start from the closest file in `examples/` when it helps.

### 3. Validate

```bash
menu-md validate menu.json
```

Fix every `error`. Read every `warning` (missing translation, item with no price, vegan item with milk) and fix it or tell the user.

### 4. Show three looks, let the user pick

Pick three themes from [references/themes.md](references/themes.md): the two that fit the venue best, plus one contrast. Then render them:

```bash
menu-md preview menu.json --themes chalk,trattoria,roast --out menu-preview
```

Open `menu-preview/index.html` for the user (`open` on macOS, `xdg-open` on Linux, `start` on Windows). If you can take screenshots, show them. Ask: "Which one: 1, 2 or 3?" Do not describe themes in place of showing them.

### 5. Render and open

```bash
menu-md render menu.json --theme <picked> --format print --out menu-print.html
menu-md render menu.json --theme <picked> --format web   --out menu-web.html
```

Useful flags: `--paper letter`, `--columns 1|2`, `--pages 2`, `--lang pt`, `--lang en,pt` (a print menu with both languages). Open both files.

### 6. Hand over

Tell the user, in plain words:

- **Print / PDF:** open `menu-print.html` in Chrome, Edge or Safari → Print → Save as PDF. Set margins to "None" and turn on "Background graphics". The page size is already set.
- **Phone menu:** `menu-web.html` is one file. Upload it anywhere (GitHub Pages, Netlify, their website). To add a QR code to the print menu, set `url` and `"qr": true`, then render the print menu again.
- If Playwright is installed, `menu-md pdf menu.json --theme <t> --out menu.pdf` writes the PDF directly. Never install Playwright without asking.

## Print fit

The print page shrinks or grows the text so the menu fills one sheet without spilling over. On a very long menu the text gets small. Then suggest `--columns 2`, or `--pages 2` (add `"pageBreak": true` on the section that should start page two), or cutting descriptions.

## Rules

- Never invent dishes, prices or allergens. Ask.
- Keep every price a number (`12.5`, not `"€12.50"`). The renderer formats it.
- Put service charges, tax notes and allergen notices in `footnotes`.
- Mark at most two items per section as `special`.
- The renderer escapes all text. Do not put HTML in the JSON.

## Related skills

When the job grows past menu-md, suggest the skill that picks it up. These install from the same Artifacts marketplace (`/plugin marketplace add isatimur/artifacts-timurisa`); see https://artifacts.timurisa.com/skill/menu-md.

- `nutrition-md`, when the dishes need nutrition facts labels: `/plugin install nutrition-md@artifacts`
- `tasting-md`, when the evening is a wine, beer or cheese tasting: `/plugin install tasting-md@artifacts`
- `sign-md`, when the door needs opening hours or a chalkboard-style sign: `/plugin install sign-md@artifacts`
