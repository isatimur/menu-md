// Blackboard bistro: chalk lettering on slate, in a wooden frame.

const noise = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const squiggle = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 14'%3E%3Cpath d='M3 8c18-9 30 8 48 0s30-9 48 0 30 9 48 0 32-8 50 0' fill='none' stroke='%23f1efe6' stroke-width='2.2' stroke-linecap='round' opacity='.75'/%3E%3C/svg%3E\")";
const underline = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 8' preserveAspectRatio='none'%3E%3Cpath d='M2 5.5C30 2 70 2.5 118 4.5' fill='none' stroke='%23f3d27a' stroke-width='2.4' stroke-linecap='round' opacity='.8'/%3E%3C/svg%3E\")";

export default {
  id: 'chalk',
  name: 'Chalk',
  mood: 'Blackboard bistro. Hand-lettered chalk on slate, wooden frame, dotted leaders.',
  bestFor: 'French bistros, wine bars, daily-changing menus',
  fonts: 'https://fonts.googleapis.com/css2?family=Fredericka+the+Great&family=Caveat:wght@500;700&family=Kalam:wght@300;400;700&display=swap',
  columns: 2,
  css: `
.theme-chalk{--paper:#1d2420;--ink:#f1efe6;--muted:#c3c7bb;--accent:#f3d27a;--accent2:#ef9a86;--rule:rgba(241,239,230,.3);--base:10.5pt;--margin:15mm;--col-gap:11mm;--name-size:4.1em}
.theme-chalk .sheet,body.web.theme-chalk{background-color:#1d2420;background-image:${noise},radial-gradient(120% 80% at 30% 12%,#2d3832 0%,#1d2420 55%,#151a17 100%)}
.theme-chalk .sheet::before{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;border:5.5mm solid #6a4628;box-shadow:inset 0 0 0 .7mm #3b2614,inset 0 0 8mm rgba(0,0,0,.55);background:none}
.theme-chalk .flow,.theme-chalk .w-wrap{font-family:"Kalam","Segoe Print","Comic Sans MS",cursive;font-weight:300;line-height:1.3}
.theme-chalk .masthead{text-align:center;margin-bottom:1.3em}
.theme-chalk .kind{font-family:"Caveat",cursive;font-weight:700;font-size:1.55em;color:var(--accent2);display:inline-block;transform:rotate(-2deg)}
.theme-chalk .venue-name{font-family:"Fredericka the Great",Georgia,serif;font-weight:400;line-height:1;text-shadow:0 0 1px rgba(255,255,255,.45),0 0 9px rgba(255,255,255,.07)}
.theme-chalk .tagline{font-size:1.05em;color:var(--muted);margin-top:.35em}
.theme-chalk .ornament{height:1em;width:11em;margin:.55em auto 0;background:${squiggle} center/contain no-repeat}
.theme-chalk .section{margin-bottom:1.25em}
.theme-chalk .section-head{margin-bottom:.35em}
.theme-chalk .section-title{font-family:"Caveat",cursive;font-weight:700;font-size:2.05em;line-height:1.1;color:var(--accent);display:inline-block;padding-bottom:.12em;background:${underline} left bottom/100% .28em no-repeat}
.theme-chalk .section-alt{font-family:"Caveat",cursive;font-size:1.2em;color:var(--muted)}
.theme-chalk .section-note{font-size:.88em;color:var(--muted)}
.theme-chalk .item{margin:.42em 0}
.theme-chalk .item-name{font-weight:700;font-size:1.05em}
.theme-chalk .item-alt{font-size:.88em;color:var(--muted);font-style:italic}
.theme-chalk .leader{border-bottom:2px dotted rgba(241,239,230,.38);transform:translateY(-.28em)}
.theme-chalk .price,.theme-chalk .v-price{font-family:"Caveat",cursive;font-weight:700;font-size:1.4em;line-height:1;color:var(--accent)}
.theme-chalk .v-price{font-size:1.2em}
.theme-chalk .item-desc{font-size:.9em;color:var(--muted)}
.theme-chalk .variants{font-size:.92em}
.theme-chalk .diet{border:1.2px solid currentColor;border-radius:1em;padding:0 .4em;color:#b9e0a5}
.theme-chalk .diet-spicy{border:0;color:var(--accent2)}
.theme-chalk .alg{color:var(--accent2)}
.theme-chalk .item.special{border:1.6px dashed var(--accent2);border-radius:255px 14px 225px 14px/14px 225px 14px 255px;padding:.45em .7em .55em;margin:.7em 0}
.theme-chalk .badge{font-family:"Caveat",cursive;font-weight:700;font-size:1.25em;color:var(--accent2);display:inline-block;transform:rotate(-2deg)}
.theme-chalk .colophon{border-top:1.5px dashed var(--rule);padding-top:.7em;font-size:.84em;color:var(--muted)}
.theme-chalk .legend-title{font-family:"Caveat",cursive;font-weight:700;font-size:1.3em;color:var(--accent)}
.theme-chalk .legend b{color:var(--accent2)}
.theme-chalk .qr-tile{border-radius:2mm}
.theme-chalk .w-bar{background:rgba(29,36,32,.88);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-color:var(--rule)}
.theme-chalk .w-nav a{font-family:"Caveat",cursive;font-weight:700;font-size:1.25rem}
.theme-chalk .w-nav a:hover,.theme-chalk .w-nav a:focus-visible{color:var(--accent)}
.theme-chalk .w-lang button[aria-pressed=true]{background:var(--accent);color:#1d2420}
`,
};
