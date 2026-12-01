// Italian trattoria: centred Bodoni, Garamond italics, a red double frame and a tricolore hairline.

export default {
  id: 'trattoria',
  name: 'Trattoria',
  mood: 'Italian family restaurant. Centred Bodoni capitals, Garamond italics, bottle green and tomato red on white.',
  bestFor: 'Trattorias, osterias, pizzerias, wine-led dinners',
  fonts: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..800;1,6..96,400..800&family=EB+Garamond:ital,wght@0,400..700;1,400..700&display=swap',
  columns: 1,
  css: `
.theme-trattoria{--paper:#fcfbf8;--ink:#201b18;--muted:#5d554e;--accent:#1d4b35;--accent2:#b3261e;--rule:#1d4b35;--base:11pt;--margin:17mm;--col-gap:10mm;--name-size:4.3em}
.theme-trattoria .sheet::before{content:"";position:absolute;inset:7mm;border:3px double var(--accent2);pointer-events:none}
.theme-trattoria .flow,.theme-trattoria .w-wrap{font-family:"EB Garamond",Garamond,"Times New Roman",serif;line-height:1.28;font-variant-numeric:oldstyle-nums}
.theme-trattoria .masthead{text-align:center;margin-bottom:1.4em}
.theme-trattoria .kind{font-family:"Bodoni Moda",Didot,serif;font-weight:600;font-size:.82em;letter-spacing:.42em;text-transform:uppercase;color:var(--accent2);padding-left:.42em}
.theme-trattoria .venue-name{font-family:"Bodoni Moda",Didot,serif;font-style:italic;font-weight:700;line-height:.98;color:var(--accent);margin-top:.12em}
.theme-trattoria .tagline{font-style:italic;font-size:1.12em;color:var(--muted);margin-top:.4em}
.theme-trattoria .ornament{width:8em;height:3px;margin:.9em auto 0;background:linear-gradient(90deg,var(--accent) 0 33.3%,#ddd6c8 33.3% 66.6%,var(--accent2) 66.6%)}
.theme-trattoria .section{margin-bottom:1.35em;text-align:center}
.theme-trattoria .section-head{margin-bottom:.6em}
.theme-trattoria .section-title{font-family:"Bodoni Moda",Didot,serif;font-weight:600;font-size:1.02em;letter-spacing:.3em;text-transform:uppercase;color:var(--accent2);display:flex;align-items:center;justify-content:center;gap:.9em}
.theme-trattoria.cols-2 .section-title{letter-spacing:.18em;gap:.6em}
.theme-trattoria .section-title::before,.theme-trattoria .section-title::after{content:"";width:2.4em;height:1px;background:currentColor}
.theme-trattoria .section-alt{font-family:"Bodoni Moda",serif;font-style:italic;color:var(--accent);font-size:.95em;margin-top:.1em}
.theme-trattoria .section-note{font-style:italic;font-size:.9em;color:var(--muted);margin-top:.15em}
.theme-trattoria .item{margin:.62em auto;max-width:34em}
.theme-trattoria .item-head{justify-content:center;flex-wrap:wrap;column-gap:.55em;row-gap:0}
.theme-trattoria .item-name{font-weight:600;font-size:1.12em;font-variant-caps:all-small-caps;letter-spacing:.07em}
.theme-trattoria .item-alt{font-style:italic;font-size:.9em;color:var(--accent)}
.theme-trattoria .leader{display:none}
.theme-trattoria .price,.theme-trattoria .v-price{font-family:"Bodoni Moda",Didot,serif;font-weight:500;font-size:.95em;color:var(--accent2);font-variant-numeric:lining-nums}
.theme-trattoria .item-desc{font-style:italic;color:var(--muted);font-size:.98em}
.theme-trattoria .variants{justify-content:center}
.theme-trattoria .diet{font-family:"Bodoni Moda",serif;font-weight:600;color:var(--accent)}
.theme-trattoria .diet-spicy{color:var(--accent2)}
.theme-trattoria .alg{color:var(--accent2);font-style:normal}
.theme-trattoria .item.special{border-top:1px solid var(--accent);border-bottom:1px solid var(--accent);padding:.55em 0 .6em}
.theme-trattoria .badge{font-family:"Bodoni Moda",serif;font-style:italic;font-size:.88em;color:var(--accent2);display:block}
.theme-trattoria .colophon{text-align:center;font-size:.86em;color:var(--muted);border-top:1px solid #ddd6c8;padding-top:.8em}
.theme-trattoria .colophon-row{justify-content:center;text-align:left}
.theme-trattoria .legend{justify-content:center}
.theme-trattoria .legend-title{font-family:"Bodoni Moda",serif;font-size:.8em;letter-spacing:.25em;text-transform:uppercase;color:var(--accent2)}
.theme-trattoria .legend b{color:var(--accent2);font-weight:600}
.theme-trattoria .w-nav a{font-family:"Bodoni Moda",serif;font-size:.8rem;letter-spacing:.14em;text-transform:uppercase}
.theme-trattoria .w-nav a:hover,.theme-trattoria .w-nav a:focus-visible{color:var(--accent2)}
.theme-trattoria .w-lang button[aria-pressed=true]{background:var(--accent);color:#fff}
.theme-trattoria .colophon-text{text-align:center}
`,
};
