// Cocktail bar art deco: brass on deep teal-black, a sunburst fan, stepped corners.

const corner = (pos) => [
  `linear-gradient(var(--accent),var(--accent)) ${pos}/14mm 1px no-repeat`,
  `linear-gradient(var(--accent),var(--accent)) ${pos}/1px 14mm no-repeat`,
];

export default {
  id: 'deco',
  name: 'Deco',
  mood: 'Art-deco cocktail bar. Brass on deep teal-black, a sunburst fan, geometric capitals, italic ingredients.',
  bestFor: 'Cocktail bars, hotel bars, wine lists, late-night menus',
  fonts: 'https://fonts.googleapis.com/css2?family=Poiret+One&family=Josefin+Sans:wght@300..700&family=Cormorant+Garamond:ital,wght@0,400..600;1,400..600&display=swap',
  columns: 1,
  css: `
.theme-deco{--paper:#0f1517;--ink:#f0e7d2;--muted:#b0a68f;--accent:#c9a35b;--rule:#c9a35b;--base:10.4pt;--margin:20mm;--col-gap:12mm;--name-size:3.5em}
.theme-deco .sheet,body.web.theme-deco{background-color:#0f1517;background-image:radial-gradient(90% 55% at 50% 0%,#1a2628 0%,rgba(15,21,23,0) 70%)}
.theme-deco .sheet::before{content:"";position:absolute;inset:8mm;border:1px solid var(--accent);outline:1px solid rgba(201,163,91,.55);outline-offset:-2.2mm;pointer-events:none}
.theme-deco .sheet::after{content:"";position:absolute;inset:5.5mm;pointer-events:none;background:${[...corner('top left'), ...corner('top right'), ...corner('bottom left'), ...corner('bottom right')].join(',')}}
.theme-deco .flow,.theme-deco .w-wrap{font-family:"Josefin Sans",Futura,"Century Gothic",sans-serif;font-weight:300;line-height:1.3}
.theme-deco .masthead{display:flex;flex-direction:column;align-items:center;text-align:center;margin-bottom:1.5em}
.theme-deco .ornament{order:-1;width:7em;height:3.5em;border-radius:7em 7em 0 0;margin-bottom:.9em;background:repeating-conic-gradient(from -90deg at 50% 100%,var(--accent) 0 1.2deg,transparent 1.2deg 10deg);-webkit-mask:radial-gradient(circle at 50% 100%,transparent 0 1.1em,#000 1.15em);mask:radial-gradient(circle at 50% 100%,transparent 0 1.1em,#000 1.15em);border-bottom:1px solid var(--accent)}
.theme-deco .kind{font-weight:600;font-size:.74em;letter-spacing:.55em;text-transform:uppercase;color:var(--accent);padding-left:.55em}
.theme-deco .venue-name{font-family:"Poiret One",Futura,sans-serif;font-weight:400;letter-spacing:.12em;text-transform:uppercase;line-height:1.08;margin-top:.2em;padding-left:.12em}
.theme-deco .tagline{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:1.25em;color:var(--muted);margin-top:.3em}
.theme-deco .section{margin-bottom:1.4em}
.theme-deco .section-head{text-align:center;margin-bottom:.55em}
.theme-deco .section-title{font-weight:600;font-size:.92em;letter-spacing:.42em;text-transform:uppercase;color:var(--accent);display:flex;align-items:center;gap:1em}
.theme-deco .section-title::before,.theme-deco .section-title::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--accent))}
.theme-deco .section-title::after{background:linear-gradient(90deg,var(--accent),transparent)}
.theme-deco .section-alt,.theme-deco .section-note{font-family:"Cormorant Garamond",serif;font-style:italic;color:var(--muted);font-size:1.05em}
.theme-deco .item{margin:.75em 0}
.theme-deco .item-name{font-weight:600;font-size:.96em;letter-spacing:.14em;text-transform:uppercase}
.theme-deco.cols-2 .item-name{font-size:.86em;letter-spacing:.06em}
.theme-deco.cols-2 .item-head{gap:.4em}
.theme-deco.cols-2 .diet{margin-left:.3em}
.theme-deco .leader{min-width:1.6em}
.theme-deco.cols-2 .leader{min-width:.8em}
.theme-deco .item-alt{font-family:"Cormorant Garamond",serif;font-style:italic;color:var(--accent)}
.theme-deco .leader{border-bottom:1px solid rgba(201,163,91,.35);transform:translateY(-.3em)}
.theme-deco .price,.theme-deco .v-price{font-weight:400;font-size:1em;letter-spacing:.06em;color:var(--accent)}
.theme-deco .item-desc{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:1.1em;line-height:1.22;color:var(--muted)}
.theme-deco .variants{font-size:.9em}
.theme-deco .diet{font-weight:600;border:1px solid var(--accent);color:var(--accent);padding:.05em .35em 0}
.theme-deco .diet-spicy{border:0}
.theme-deco .alg{color:var(--accent);font-weight:400}
.theme-deco .item.special{border:1px solid var(--accent);padding:.7em .9em .75em;margin:1em 0;background:linear-gradient(180deg,rgba(201,163,91,.08),rgba(201,163,91,0))}
.theme-deco .badge{font-weight:600;font-size:.66em;letter-spacing:.4em;text-transform:uppercase;color:var(--accent);display:block;margin-bottom:.35em}
.theme-deco .colophon{text-align:center;font-size:.84em;color:var(--muted);padding-top:.9em;border-top:1px solid rgba(201,163,91,.4)}
.theme-deco .colophon-row{justify-content:center;text-align:left}
.theme-deco .legend{justify-content:center}
.theme-deco .legend-title{font-weight:600;font-size:.82em;letter-spacing:.35em;text-transform:uppercase;color:var(--accent)}
.theme-deco .legend b{color:var(--accent);font-weight:600}
.theme-deco .colophon-text{text-align:center}
.theme-deco .w-bar{background:rgba(15,21,23,.9);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-color:rgba(201,163,91,.4)}
.theme-deco .w-nav a{font-weight:600;font-size:.74rem;letter-spacing:.24em;text-transform:uppercase}
.theme-deco .w-nav a:hover,.theme-deco .w-nav a:focus-visible{color:var(--accent)}
.theme-deco .w-lang button{border-color:var(--accent)}
.theme-deco .w-lang button[aria-pressed=true]{background:var(--accent);color:#0f1517}
`,
};
