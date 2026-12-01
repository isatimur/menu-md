# Changelog

All notable changes to this project are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-01

First public release.

### Added

- Agent skill (`SKILL.md`) that turns rough notes into a menu JSON file, shows three themes side by side, and renders the chosen one.
- Install as a Claude Code plugin (`/plugin marketplace add isatimur/menu-md`) or with skills.sh (`npx skills add isatimur/menu-md`).
- Zero-dependency Node CLI (Node 20 or newer) with `validate`, `render`, `preview`, `pdf` and `themes` commands.
- Print menu: one self-contained HTML file sized for A4 or US Letter, one or two columns, one or two pages. The text scales so the menu fills the page without spilling over.
- Web menu: one HTML file for phones, with section links and a language switch.
- Five themes: Chalk, Trattoria, Roast, Deco and Izakaya. Each has its own fonts, layout and details.
- The 14 EU allergens as numbers, with a legend that lists only the allergens in use.
- Vegan, vegetarian, gluten-free and spicy marks, chef's specials, sizes and footnotes.
- Prices in any currency, formatted for the menu's locale.
- Two languages on one print menu, or a language switch on the web menu.
- Optional QR code that points to the web menu. The encoder is built in.
- JSON Schema for the menu format and a validator with errors and warnings.
- Five example menus and a website with real rendered output.

[Unreleased]: https://github.com/isatimur/menu-md/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/isatimur/menu-md/releases/tag/v0.1.0
