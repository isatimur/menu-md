# Themes

Five themes. Each one has its own fonts, layout and details. Fonts load from Google Fonts; offline, each falls back to a close system font.

| Theme | Look | Fits | Default columns |
| --- | --- | --- | --- |
| `chalk` | Blackboard bistro. Hand-lettered chalk on slate, a wooden frame, dotted leaders to the price. Fonts: Fredericka the Great, Caveat, Kalam. | French bistros, wine bars, gastropubs, daily specials boards | 2 |
| `trattoria` | Italian family restaurant. Centred Bodoni capitals, Garamond italics, a red double frame, a tricolore rule. Fonts: Bodoni Moda, EB Garamond. | Trattorias, osterias, pizzerias, wine-led dinners, any classic restaurant | 1 |
| `roast` | Minimal specialty coffee. A Swiss grid, numbered sections, mono prices, one cobalt accent. Fonts: Instrument Sans, DM Mono. | Coffee bars, bakeries, brunch, juice bars, modern casual | 2 |
| `deco` | Art-deco cocktail bar. Brass on teal-black, a sunburst fan, stepped corners, letter-spaced capitals, italic ingredients. Fonts: Poiret One, Josefin Sans, Cormorant Garamond. | Cocktail bars, hotel bars, wine lists, evening menus | 1 |
| `izakaya` | Japanese izakaya. Mincho headings, a vermilion hanko stamp (`venue.mark`), indigo specials, washi paper. Fonts: Shippori Mincho B1, Zen Kaku Gothic New. | Izakayas, ramen and sushi bars, small-plates places, Asian restaurants | 2 |

## Picking three to preview

Show the two best fits, plus one contrast, so the user sees a real choice.

| Venue | Preview |
| --- | --- |
| Bistro, brasserie, wine bar | `chalk,trattoria,deco` |
| Italian, Mediterranean, classic restaurant | `trattoria,chalk,roast` |
| Coffee, bakery, brunch, casual | `roast,chalk,izakaya` |
| Cocktail or hotel bar | `deco,roast,chalk` |
| Japanese, Asian, small plates | `izakaya,roast,deco` |
| Unsure | `chalk,trattoria,roast` |

## Columns and pages

- Two columns hold about twice the items per page. Use them for menus over ~20 items.
- `trattoria` and `deco` centre or letter-space their text and look best in one column. Use `--pages 2` for long menus in these themes.
- The print page scales text to fit. If the menu still feels cramped, add a page or a column before you cut text.
