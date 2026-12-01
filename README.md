# menu-md

[![CI](https://github.com/isatimur/menu-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/menu-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/menu-md)](https://github.com/isatimur/menu-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io%2Fmenu--md-e2462f)](https://isatimur.github.io/menu-md/)

<p align="center">
  <img src="site/shots/bistrot-lune-basse-print.jpg" alt="A blackboard bistro menu made with menu-md" width="32%">
  <img src="site/shots/izakaya-kumo-print.jpg" alt="A bilingual izakaya menu made with menu-md" width="32%">
  <img src="site/shots/the-brass-heron-print.jpg" alt="An art-deco cocktail list made with menu-md" width="32%">
</p>

Turn rough notes about your restaurant, café or bar into a menu you can print and a menu for phones.

Website: <https://isatimur.github.io/menu-md/>

## What it does

- Writes your menu from loose notes: a list, a message, a photo transcript.
- Shows you your own menu in three looks, so you pick by eye.
- Makes a print page that fits A4 or US Letter, in one or two columns, on one or two pages.
- Makes a phone menu in a single HTML file, with section links and a language switch.
- Handles prices in any currency, the 14 EU allergens, vegan and gluten-free marks, chef's specials, sizes, two languages and a QR code.

## Install

**Claude Code**

```text
/plugin marketplace add isatimur/menu-md
/plugin install menu-md@menu-md
```

**Cursor, Codex and other agents** (via [skills.sh](https://skills.sh))

```bash
npx skills add isatimur/menu-md
```

You need Node 20 or newer. There is nothing else to install.

## Ask your agent

> Make a menu for my café. Espresso 1.20, cappuccino 2.50 or 3.20 for a large, pastel de nata 1.40 (gluten, eggs, milk)…

The skill will:

1. Ask only about what is missing, like the currency or the allergens.
2. Write your menu as a JSON file and check it.
3. Show your menu in three themes side by side, and ask you to pick one.
4. Make the print menu and the phone menu, and open both.
5. Tell you how to save a PDF and where to put the phone menu.

To save a PDF, open the print menu in your browser, choose **Print → Save as PDF**, set margins to **None** and turn on **Background graphics**.

## Themes

| | | |
| --- | --- | --- |
| <img src="site/shots/theme-chalk.jpg" alt="Chalk theme" width="260"> | <img src="site/shots/theme-trattoria.jpg" alt="Trattoria theme" width="260"> | <img src="site/shots/theme-roast.jpg" alt="Roast theme" width="260"> |
| **Chalk**: blackboard bistro | **Trattoria**: Italian, Bodoni and Garamond | **Roast**: minimal specialty coffee |
| <img src="site/shots/theme-deco.jpg" alt="Deco theme" width="260"> | <img src="site/shots/theme-izakaya.jpg" alt="Izakaya theme" width="260"> | |
| **Deco**: art-deco cocktail bar | **Izakaya**: Japanese tavern | |

All five show the same menu. See [references/themes.md](references/themes.md) for which theme fits which place.

## Use the CLI yourself

```bash
node cli/menu-md.mjs validate examples/izakaya-kumo.json
node cli/menu-md.mjs preview  examples/izakaya-kumo.json --themes izakaya,roast,deco
node cli/menu-md.mjs render   examples/izakaya-kumo.json --format print --lang en,pt --out menu.html
node cli/menu-md.mjs render   examples/izakaya-kumo.json --format web --out menu-web.html
```

The menu format is in [references/schema.md](references/schema.md) and [schema/menu.schema.json](schema/menu.schema.json). The five files in [examples/](examples/) are made-up places.

If Playwright is installed, `node cli/menu-md.mjs pdf <menu.json>` writes a PDF directly. It is optional.

## Develop

```bash
npm install         # dev only: jsQR, to test that QR codes decode
npm test            # node --test
npm run build:site  # renders examples and screenshots into site/ (needs Playwright)
npm run check:print # every example x theme x paper must fit its page (needs Playwright)
```

See [CONTRIBUTING.md](CONTRIBUTING.md) to add a theme or rebuild the site, and [CHANGELOG.md](CHANGELOG.md) for what changed.

More agent skills: [presentation-md](https://github.com/isatimur/presentation-md) for slide decks, [invoice-md](https://github.com/isatimur/invoice-md) for invoices, [certificate-md](https://github.com/isatimur/certificate-md) for certificates.

## License

MIT. See [LICENSE](LICENSE). To report a security problem, see [SECURITY.md](SECURITY.md).
