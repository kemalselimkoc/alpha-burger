// Profilde sabitlenecek 3'lü parçalı gönderi (split grid): 3240×1440 tek görsel → 3 × 1080×1440.
// Kullanım: node gen-split.js → ../2026-12-etkilesim/grid-alpha-tam.html  (render + kesme: bash split.sh)
const fs = require('fs'), path = require('path');
const { defs, T, small, logo, burger, bottle, burst } = require('./gen-etkilesim.js');
const OUT = path.join(__dirname, '..', '2026-12-etkilesim');
const G = '#13513B', OR = '#EF5B24', YE = '#F4B23E', CR = '#F4ECD8', INK = '#121412', LEAF = '#4DB848';
const W = 3240, H = 1440;
let seed = 13; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// makarna kâsesi: (0,0) kenar ortası
function pasta(cx, cy, s) {
  let nd = ''; seed = 4;
  for (let i = 0; i < 46; i++) {
    const x = -250 + rnd() * 500, y = -150 + rnd() * 150, rx = 30 + rnd() * 70, ry = 14 + rnd() * 30;
    nd += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})" fill="none" stroke="${i % 3 ? '#D99A2B' : '#FFE08A'}" stroke-width="${i % 3 ? 5 : 4}"/>`;
  }
  let top = ''; seed = 8;
  for (let i = 0; i < 18; i++) { const x = -200 + rnd() * 400, y = -170 + rnd() * 120; top += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(4 + rnd() * 5).toFixed(1)}" fill="${i % 2 ? LEAF : CR}"/>`; }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
<ellipse cx="0" cy="262" rx="360" ry="34" fill="#000" opacity=".45"/>
<clipPath id="mound"><path d="M-300 0C-300 -120 -170 -215 0 -215C170 -215 300 -120 300 0Z"/></clipPath>
<path d="M-340 0Q-320 240 0 250Q320 240 340 0Z" fill="${CR}"/><path d="M-332 60Q-300 120 0 128Q300 120 332 60L326 96Q290 160 0 166Q-290 160 -326 96Z" fill="${G}"/>
<ellipse cx="0" cy="0" rx="340" ry="62" fill="#E5D9BD"/>
<g clip-path="url(#mound)"><rect x="-300" y="-220" width="600" height="230" fill="#F2BE4B"/>${nd}</g>
<path d="M-150 -120C-110 -190 40 -200 90 -150C130 -110 60 -70 -10 -90C-70 -105 -120 -80 -150 -120Z" fill="${OR}" opacity=".95"/>
<circle cx="-40" cy="-150" r="20" fill="${OR}"/><circle cx="60" cy="-120" r="16" fill="#D94A1C"/>${top}
<g transform="rotate(28 120 -170)"><rect x="108" y="-560" width="24" height="330" rx="12" fill="#D8D8D0"/><rect x="100" y="-250" width="40" height="70" rx="10" fill="#C4C4BC"/>
<path d="M104 -180v70M116 -180v80M128 -180v80M140 -180v70" stroke="#C4C4BC" stroke-width="7" stroke-linecap="round"/>
<ellipse cx="122" cy="-110" rx="44" ry="26" fill="#F2BE4B" stroke="#D99A2B" stroke-width="5"/><ellipse cx="122" cy="-128" rx="40" ry="20" fill="none" stroke="#D99A2B" stroke-width="5"/></g>
<ellipse cx="0" cy="0" rx="340" ry="62" fill="none" stroke="#D8CCAE" stroke-width="6"/>
</g>`;
}

// arka plan: koyu zemin, turuncu ışık huzmeleri, ızgara, çizik dokusu
let beams = '';
[[700, -200, 900, 1600, 260], [1500, -200, 1300, 1600, 200], [2500, -200, 2900, 1600, 300]].forEach(([x1, y1, x2, y2, w]) => {
  beams += `<path d="M${x1 - w / 2} ${y1}H${x1 + w / 2}L${x2 + w} ${y2}H${x2 - w}Z" fill="${OR}" opacity=".07"/>`;
});
let scr = ''; seed = 77;
for (let i = 0; i < 60; i++) { const x = rnd() * W, y = rnd() * H, l = 40 + rnd() * 220, a = -30 + rnd() * 60; scr += `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${(Math.cos(a * Math.PI / 180) * l).toFixed(0)} ${(Math.sin(a * Math.PI / 180) * l).toFixed(0)}" stroke="${CR}" stroke-width="${(1 + rnd() * 1.5).toFixed(1)}" opacity="${(.04 + rnd() * .1).toFixed(2)}"/>`; }

const sticker = (x, y, rot, lines, fill, col) => `<g transform="rotate(${rot} ${x} ${y})" filter="url(#sh)"><rect x="${x - 190}" y="${y - 62}" width="380" height="124" rx="22" fill="${fill}" stroke="${CR}" stroke-width="6"/>${lines.map((l, i) => T(x, y + (i ? 42 : -6), l, i ? { f: 'Barlow Condensed', w: 700, s: 30, ls: 5, c: col } : { s: 46, c: col, fit: 330 })).join('')}</g>`;

const svg = `<rect width="${W}" height="${H}" fill="${INK}"/>
<rect width="${W}" height="${H}" fill="url(#tl)" opacity=".35"/>
<radialGradient id="sg" cx=".48" cy=".55" r=".5"><stop offset="0" stop-color="${OR}" stop-opacity=".55"/><stop offset=".55" stop-color="${OR}" stop-opacity=".12"/><stop offset="1" stop-color="${OR}" stop-opacity="0"/></radialGradient>
<rect width="${W}" height="${H}" fill="url(#sg)"/>${beams}
<radialGradient id="sg2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${G}" stop-opacity=".75"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></radialGradient>
<circle cx="520" cy="780" r="620" fill="url(#sg2)"/><circle cx="2760" cy="700" r="640" fill="url(#sg2)"/>
${scr}
<!-- 1. parça: makarna + soslar -->
${bottle(190, 900, .95, YE, INK, 'YENİ', OR, -10)}${bottle(860, 860, .85, OR, INK, 'YENİ', OR, 12)}
${pasta(500, 1010, 1.15)}
${small(80, 150, 'BURGER &amp; MAKARNA', CR, { a: 'start', s: 34, ls: 8, op: .8 })}
${T(80, 300, 'MAKARNA', { a: 'start', s: 120, ls: -4, c: CR, fit: 900 })}${T(80, 410, 'DA BİZDE.', { a: 'start', s: 92, ls: -3, c: YE, fit: 900 })}
<!-- 2. parça: dev burger (iki kesimin arasından taşar) -->
${burger(1480, 700, 1.78)}
${sticker(1150, 1300, -8, ['ALPHA', 'BURGER &amp; MAKARNA'], G, CR)}
${burst(1900, 300, 150, 130, 20, YE, -10)}<g transform="rotate(-10 1900 300)">${T(1900, 270, 'YENİ', { s: 56, c: INK })}${T(1900, 325, 'SOSLAR', { s: 46, c: INK })}${small(1900, 368, 'GELDİ!', INK, { s: 32 })}</g>
<!-- 3. parça: logo + başlık -->
${logo(2700, 120, 250, `--lk:${INK}`)}
${T(2240, 620, 'BURGER', { a: 'start', s: 172, ls: -6, c: CR, fit: 920 })}
${T(2240, 780, '&amp; MAKARNA', { a: 'start', s: 136, ls: -5, c: OR, fit: 920 })}
${T(2240, 950, 'POLATLI’DA!', { a: 'start', s: 150, ls: -5, c: CR, fit: 920 })}
${T(2240, 1040, 'Sektörün alfası, masanızda.', { a: 'start', f: 'Barlow', w: 600, it: 1, s: 54, c: CR, op: .9 })}
<rect x="2240" y="1120" width="920" height="4" fill="${OR}"/>
${small(2240, 1190, '@ALPHA.BURGERR', CR, { a: 'start', s: 40, ls: 8 })}${small(3160, 1190, 'POLATLI', OR, { a: 'end', s: 40, ls: 8 })}`;

const FONTS = '<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@900&family=Barlow+Condensed:wght@700&family=Barlow:ital,wght@1,600&display=block" rel="stylesheet">';
const SCRIPT = `<script>document.fonts.ready.then(()=>{document.querySelectorAll('[data-fit]').forEach(t=>{const w=+t.dataset.fit,l=t.getComputedTextLength();if(l>w)t.setAttribute('font-size',(parseFloat(t.getAttribute('font-size'))*w/l).toFixed(1));});});</script>`;
const guides = process.argv.includes('--guides') ? `<path d="M1080 0V${H}M2160 0V${H}" stroke="#0ff" stroke-width="4"/>` : '';
fs.writeFileSync(path.join(OUT, 'grid-alpha-tam.html'), `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Sabit 3'lü gönderi · Alpha</title>${FONTS}<style>html,body{margin:0;background:#000}svg{display:block;width:${W}px;height:${H}px}</style></head><body><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${defs}${svg}${guides}</svg>${SCRIPT}</body></html>\n`);
console.log('ok');
