// Japanese izakaya: Mincho display, a vermilion hanko stamp, indigo specials on washi.

const washi = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.012 .09' numOctaves='3' seed='4'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .38 0 0 0 0 .28 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E\")";

export default {
  id: 'izakaya',
  name: 'Izakaya',
  mood: 'Japanese izakaya. Mincho headings, a vermilion hanko stamp, indigo specials on washi paper.',
  bestFor: 'Izakayas, ramen and sushi bars, small-plates restaurants',
  fonts: 'https://fonts.googleapis.com/css2?family=Shippori+Mincho+B1:wght@500;700;800&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap',
  columns: 2,
  css: `
.theme-izakaya{--paper:#f4f0e6;--ink:#1b1a18;--muted:#5e584f;--accent:#c23b22;--accent2:#22304d;--rule:#1b1a18;--base:10pt;--margin:15mm;--col-gap:10mm;--name-size:3.4em}
.theme-izakaya .sheet,body.web.theme-izakaya{background-color:#f4f0e6;background-image:${washi}}
.theme-izakaya .flow,.theme-izakaya .w-wrap{font-family:"Zen Kaku Gothic New","Hiragino Sans","Yu Gothic",sans-serif;line-height:1.35}
.theme-izakaya .masthead{display:grid;grid-template-columns:auto 1fr;column-gap:1em;align-items:center;border-bottom:3px solid var(--ink);padding-bottom:.85em;margin-bottom:1.25em}
.theme-izakaya .mark{display:grid;place-items:center;grid-row:1/span 3;width:2.1em;height:2.1em;font-family:"Shippori Mincho B1",serif;font-weight:800;font-size:1.75em;line-height:1;color:#f8efe4;background:var(--accent);border-radius:.18em;box-shadow:inset 0 0 0 .09em #f4f0e6,inset 0 0 0 .14em var(--accent);transform:rotate(-4deg)}
.theme-izakaya .kind{font-weight:500;font-size:.78em;letter-spacing:.32em;text-transform:uppercase;color:var(--accent)}
.theme-izakaya .venue-name{font-family:"Shippori Mincho B1","Hiragino Mincho ProN",serif;font-weight:800;line-height:1.02;letter-spacing:.01em}
.theme-izakaya .tagline{font-size:.92em;color:var(--muted);margin-top:.2em}
.theme-izakaya .ornament{display:none}
.theme-izakaya .section{margin-bottom:1.15em}
.theme-izakaya .section-head{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:.6em;margin-bottom:.3em}
.theme-izakaya .section-title{font-family:"Shippori Mincho B1",serif;font-weight:700;font-size:1.38em;line-height:1.2}
.theme-izakaya .section-title::before{content:"";display:inline-block;width:.5em;height:.5em;border-radius:50%;background:var(--accent);margin-right:.45em;vertical-align:.12em}
.theme-izakaya .section-alt{font-size:.8em;letter-spacing:.08em;color:var(--muted)}
.theme-izakaya .section-note{flex-basis:100%;font-size:.8em;color:var(--muted)}
.theme-izakaya .item{padding:.4em 0;border-bottom:1px dashed rgba(27,26,24,.28)}
.theme-izakaya .item:last-child{border-bottom:0}
.theme-izakaya .item-name{font-weight:700;font-size:1em}
.theme-izakaya .item-alt{font-size:.84em;color:var(--muted)}
.theme-izakaya .leader{border-bottom:1px dotted rgba(27,26,24,.45);transform:translateY(-.3em)}
.theme-izakaya .price,.theme-izakaya .v-price{font-family:"Shippori Mincho B1",serif;font-weight:700;font-size:1.05em}
.theme-izakaya .item-desc{font-size:.84em;color:var(--muted)}
.theme-izakaya .variants{font-size:.86em}
.theme-izakaya .diet{font-weight:700;color:#3f6b3a;border:1px solid currentColor;border-radius:.2em;padding:0 .3em}
.theme-izakaya .diet-spicy{color:var(--accent);border:0}
.theme-izakaya .alg{color:var(--accent);font-weight:500}
.theme-izakaya .item.special{background:var(--accent2);color:#f4f0e6;padding:.55em .7em;border:0;margin:.35em 0}
.theme-izakaya .item.special .item-desc,.theme-izakaya .item.special .item-alt{color:rgba(244,240,230,.78)}
.theme-izakaya .item.special .leader{border-color:rgba(244,240,230,.4)}
.theme-izakaya .item.special .alg{color:#ffb4a3}
.theme-izakaya .item.special .diet{color:#cfe8c4}
.theme-izakaya .badge{display:inline-block;background:var(--accent);color:#fff;font-size:.66em;font-weight:700;letter-spacing:.18em;text-transform:uppercase;padding:.15em .55em;margin-bottom:.3em}
.theme-izakaya .cols-2 .sections,.theme-izakaya.cols-2 .sections{column-rule:1px solid rgba(27,26,24,.18)}
.theme-izakaya .colophon{border-top:3px solid var(--ink);padding-top:.6em;font-size:.8em;color:var(--muted)}
.theme-izakaya .legend-title{font-weight:700;color:var(--ink);letter-spacing:.1em}
.theme-izakaya .legend b{color:var(--accent)}
.theme-izakaya .w-nav a{font-weight:700;font-size:.85rem}
.theme-izakaya .w-nav a:hover,.theme-izakaya .w-nav a:focus-visible{color:var(--accent)}
.theme-izakaya .w-lang button[aria-pressed=true]{background:var(--accent);color:#fff;border-color:var(--accent)}
`,
};
