// Specialty coffee: Swiss grid, numbered sections, mono prices, one cobalt accent.

export default {
  id: 'roast',
  name: 'Roast',
  mood: 'Minimal specialty coffee. A Swiss grid, numbered sections, mono prices and one cobalt accent.',
  bestFor: 'Coffee bars, bakeries, brunch spots, juice bars',
  fonts: 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&family=DM+Mono:wght@300;400;500&display=swap',
  columns: 2,
  css: `
.theme-roast{--paper:#f2f1ed;--ink:#141414;--muted:#66655f;--accent:#2b43d4;--rule:#141414;--base:9.8pt;--margin:14mm;--col-gap:9mm;--name-size:4.4em}
.theme-roast .flow,.theme-roast .w-wrap{font-family:"Instrument Sans","Helvetica Neue",Arial,sans-serif;line-height:1.3}
.theme-roast .sections{counter-reset:sec}
.theme-roast .section{counter-increment:sec}
.theme-roast .masthead{border-bottom:2px solid var(--ink);padding-bottom:.9em;margin-bottom:1.3em;display:grid;grid-template-columns:1fr auto;align-items:end;column-gap:1.5em}
.theme-roast .kind{grid-column:1/-1;font-family:"DM Mono",ui-monospace,monospace;font-size:.78em;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-bottom:.5em}
.theme-roast .venue-name{font-weight:700;letter-spacing:-.045em;line-height:.88;text-transform:lowercase}
.theme-roast .tagline{font-family:"DM Mono",ui-monospace,monospace;font-size:.8em;color:var(--muted);max-width:19em;text-align:right;text-wrap:balance}
.theme-roast .ornament{display:none}
.theme-roast .section{border-top:1px solid var(--ink);padding-top:.5em;margin-bottom:1.25em}
.theme-roast .section-head{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:.8em;margin-bottom:.25em}
.theme-roast .section-title{font-weight:700;font-size:1.02em;letter-spacing:.05em;text-transform:uppercase}
.theme-roast .section-title::before{content:counter(sec,decimal-leading-zero);font-family:"DM Mono",monospace;font-weight:400;color:var(--accent);margin-right:.75em}
.theme-roast .section-alt{font-size:.85em;color:var(--muted)}
.theme-roast .section-note{font-family:"DM Mono",monospace;font-size:.74em;color:var(--muted);flex-basis:100%;margin-top:.15em}
.theme-roast .item{padding:.45em 0;border-bottom:1px solid rgba(20,20,20,.13)}
.theme-roast .item:last-child{border-bottom:0}
.theme-roast .item-name{font-weight:600;font-size:1em}
.theme-roast .item-alt{font-size:.84em;color:var(--muted)}
.theme-roast .price,.theme-roast .v-price{font-family:"DM Mono",ui-monospace,monospace;font-weight:500;font-size:.92em}
.theme-roast .item-desc{font-size:.86em;color:var(--muted);margin-top:.1em}
.theme-roast .variants{font-family:"DM Mono",monospace;font-size:.8em;margin-top:.2em}
.theme-roast .v-label{color:var(--muted)}
.theme-roast .diet{font-family:"DM Mono",monospace;border:1px solid currentColor;padding:0 .3em;color:var(--accent)}
.theme-roast .diet-spicy{border:0}
.theme-roast .alg{font-family:"DM Mono",monospace;color:var(--accent)}
.theme-roast .item.special{background:var(--accent);color:#fff;padding:.55em .65em;border:0;margin:.25em 0}
.theme-roast .item.special .item-desc,.theme-roast .item.special .v-label,.theme-roast .item.special .item-alt{color:rgba(255,255,255,.78)}
.theme-roast .item.special .alg,.theme-roast .item.special .diet{color:#fff}
.theme-roast .badge{font-family:"DM Mono",monospace;font-size:.68em;letter-spacing:.14em;text-transform:uppercase;display:block;margin-bottom:.2em}
.theme-roast .colophon{border-top:2px solid var(--ink);padding-top:.6em;font-size:.8em;color:var(--muted)}
.theme-roast .legend-title{font-family:"DM Mono",monospace;font-size:.85em;letter-spacing:.12em;text-transform:uppercase;color:var(--ink)}
.theme-roast .legend b{font-family:"DM Mono",monospace;color:var(--accent);font-weight:500}
.theme-roast.web .masthead{grid-template-columns:1fr}
.theme-roast .w-bar{border-bottom:0}
.theme-roast.web .tagline{text-align:left;margin-top:.6em}
.theme-roast .w-nav a{font-family:"DM Mono",monospace;font-size:.78rem;text-transform:uppercase;letter-spacing:.06em}
.theme-roast .w-nav a:hover,.theme-roast .w-nav a:focus-visible{color:var(--accent)}
.theme-roast .w-lang button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
`,
};
