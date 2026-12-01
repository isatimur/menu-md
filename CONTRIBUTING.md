# Contributing

Thanks for helping. Bug reports, theme ideas and small fixes are all welcome.
For a big change, open an issue first so we can agree on the plan.

## Set up

You need Node 20 or newer.

```bash
git clone https://github.com/isatimur/menu-md.git
cd menu-md
npm install   # dev only: jsQR, to test that QR codes decode
```

The renderer has no runtime dependencies. Keep it that way.

## Run the tests

```bash
npm test                 # unit tests (node --test)
npm run check:manifests  # plugin manifests and versions
npm run check:site       # every local link and asset on the site exists
npm run check:print      # every example x theme x paper fits its page
```

`check:print` needs Playwright. The scripts find it in this order:
the `PLAYWRIGHT_PATH` environment variable, a local `playwright` install,
then the global install of your Node.

```bash
npm install --no-save playwright && npx playwright install chromium
```

## Add a theme

1. Copy a theme in `lib/themes/`, for example `roast.mjs`, to `lib/themes/<id>.mjs`.
2. Set `id`, `name`, `mood`, `bestFor`, `fonts` (a Google Fonts URL) and `columns` (1 or 2).
3. Write the CSS. Scope every rule to `.theme-<id>`. Style both the print sheet
   (`.sheet`, `.flow`) and the web menu (`body.web`, `.w-wrap`, `.w-bar`).
4. Register the theme in `lib/themes/index.mjs`.
5. Add a row to `references/themes.md`, and a line to the preview table if it fits a venue type.
6. Run `npm test` and `npm run check:print`. Every example must fit A4 and US Letter
   at a readable size in the new theme.

The tests render every example in every theme, so a new theme gets coverage for free,
including the check that all user text is escaped.

## Regenerate the site

The site in `site/` uses real output from the renderer. After you change a theme or the renderer, rebuild it:

```bash
npm run build:site               # site/examples/*.html and site/shots/*.jpg
node scripts/shoot-site.mjs /tmp/site-shots   # full-page shots of the site to review
node scripts/og/render-og.mjs    # site/og.png, the social preview image
```

Look at the shots before you commit them.

## Pull requests

- Keep each pull request to one change.
- Add or update a test for any change to the renderer or the validator.
- Write docs in short, plain sentences.
- Add a line to `CHANGELOG.md` under **Unreleased**.
