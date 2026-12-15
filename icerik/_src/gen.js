// "Sezon Finali → Yeni Sezon" serisi: fotoğrafsız gönderi ve story tasarımları.
// Kullanım: node gen.js  → ../2026-12-sezon-finali/*.html (sonra Edge ile PNG'ye çevrilir)
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', '2026-12-sezon-finali');
const sym = fs.readFileSync(path.join(__dirname, 'logo-symbol.svg'), 'utf8')
  .replace(/class="lw"/g, 'style="fill:var(--lw,#FFFFFF)"').replace(/class="lo"/g, 'style="fill:var(--lo,#EF5B24)"')
  .replace(/class="lg"/g, 'style="fill:var(--lg,#4DB848)"').replace(/class="lk"/g, 'style="fill:var(--lk,#121412)"');
const G = '#13513B', G7 = '#0D3A2A', OR = '#EF5B24', YE = '#F4B23E', CR = '#F4ECD8', INK = '#121412';
const U = 'Unbounded', BC = 'Barlow Condensed', B = 'Barlow';
const LR = 113.91 / 101.85;
const logo = (cx, y, h, st = '') => `<use href="#logo" x="${(cx - h * LR / 2).toFixed(1)}" y="${y}" width="${(h * LR).toFixed(1)}" height="${h}" style="${st}"/>`;
const mono = (c, g) => `--lw:${c};--lo:${c};--lg:${c};--lk:${g}`;

// seeded random for confetti / stars
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const defs = `<defs>${sym}
<pattern id="tl" width="90" height="45" patternUnits="userSpaceOnUse"><path d="M0 43.5H90M45 0V43.5" stroke="#0B3426" stroke-width="2.6" fill="none"/></pattern>
<pattern id="ss" width="140" height="140" patternUnits="userSpaceOnUse"><g fill="${CR}" opacity=".2"><ellipse cx="25" cy="28" rx="6" ry="12.5" transform="rotate(30 25 28)"/><ellipse cx="93" cy="19" rx="6" ry="12.5" transform="rotate(-40 93 19)"/><ellipse cx="62" cy="81" rx="6" ry="12.5" transform="rotate(75 62 81)"/><ellipse cx="123" cy="100" rx="6" ry="12.5" transform="rotate(10 123 100)"/><ellipse cx="28" cy="121" rx="6" ry="12.5" transform="rotate(-70 28 121)"/></g></pattern>
<radialGradient id="glow" cx=".5" cy="1.08" r=".8"><stop offset="0" stop-color="${OR}" stop-opacity=".7"/><stop offset=".5" stop-color="${OR}" stop-opacity=".14"/><stop offset="1" stop-color="${OR}" stop-opacity="0"/></radialGradient>
<linearGradient id="vig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".3" stop-color="#000" stop-opacity="0"/></linearGradient>
</defs>`;

// small helpers (px units)
const T = (x, y, txt, o = {}) => `<text x="${x}" y="${y}"${o.id ? ` id="${o.id}"` : ''} text-anchor="${o.a || 'middle'}" font-family="${o.f || U}" font-weight="${o.w || 900}" font-size="${o.s}" letter-spacing="${o.ls || 0}" fill="${o.c || CR}"${o.it ? ' font-style="italic"' : ''}${o.fit ? ` data-fit="${o.fit}"` : ''}${o.op ? ` fill-opacity="${o.op}"` : ''}>${txt}</text>`;
// label with side rules placed after fonts load
const ruled = (id, x, y, txt, o) => T(x, y, txt, { ...o, id }) + `<path id="${id}-l" data-for="${id}" data-gap="${o.gap || 26}" data-len="${o.len || 90}" stroke="${o.rule || OR}" stroke-width="${o.rw || 3}" stroke-linecap="round"/>`;
// series header for posts: left tag + right counter
const header = (W, col, accent, counter) => `${T(80, 110, 'SEZON FİNALİ · 2026', { a: 'start', f: BC, w: 700, s: 30, ls: 6, c: col })}${T(W - 80, 110, counter, { a: 'end', f: BC, w: 700, s: 30, ls: 6, c: accent })}`;

const faces = {
  // 1 · 16 Aralık · poster: sezon finali başlıyor
  '01-sezon-finali-basliyor': {
    w: 1080, h: 1350, title: '16 Aralık · gönderi · Sezon finali başlıyor',
    svg: `<rect width="1080" height="1350" fill="${INK}"/><rect width="1080" height="1350" fill="url(#glow)"/><rect width="1080" height="1350" fill="url(#vig)"/>
${header(1080, CR, OR, 'FİNALE 15 GÜN')}
${logo(540, 250, 170, `--lk:${INK}`)}
${ruled('sunar', 540, 520, 'ALPHA BURGER &amp; MAKARNA SUNAR', { f: BC, w: 700, s: 32, ls: 7, c: CR, op: .85, len: 70 })}
${T(540, 735, 'SEZON', { s: 210, ls: -6, c: CR, fit: 900 })}
${T(540, 1000, 'FİNALİ', { s: 210, ls: -6, c: OR, fit: 900 })}
${T(540, 1100, '2026’nın son 16 günü.', { f: B, w: 600, s: 50, it: 1, c: CR })}
${T(540, 1240, '16–31 ARALIK  ·  POLATLI  ·  @ALPHA.BURGERR', { f: BC, w: 700, s: 26, ls: 5, c: CR, op: .6 })}`
  },
  // 6 · 21 Aralık · poster: yılın en uzun gecesi (ay = susamlı ekmek)
  '06-en-uzun-gece': {
    w: 1080, h: 1350, title: '21 Aralık · gönderi · Yılın en uzun gecesi',
    svg: (() => {
      seed = 11; let st = '';
      for (let i = 0; i < 46; i++) { const x = 60 + rnd() * 960, y = 160 + rnd() * 640, r = 1.5 + rnd() * 3.2; if (Math.hypot(x - 730, y - 430) < 270) continue; st += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${CR}" opacity="${(.35 + rnd() * .5).toFixed(2)}"/>`; }
      let seeds = ''; seed = 5;
      for (let i = 0; i < 22; i++) { const a = rnd() * Math.PI * 2, d = rnd() * 175; const x = 730 + Math.cos(a) * d, y = 430 + Math.sin(a) * d * .9; seeds += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="7" ry="15" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})" fill="#D8C79F"/>`; }
      return `<rect width="1080" height="1350" fill="${G7}"/>${st}
<circle cx="730" cy="430" r="300" fill="${CR}" opacity=".04"/><circle cx="730" cy="430" r="250" fill="${CR}" opacity=".06"/><circle cx="730" cy="430" r="215" fill="${CR}"/>${seeds}
<path d="M800 225a215 215 0 0 1 0 410a250 250 0 0 0 0-410z" fill="#E2D2AE" opacity=".7"/>
${header(1080, CR, OR, 'FİNALE 10 GÜN')}
${T(80, 960, 'EN UZUN', { a: 'start', s: 150, ls: -4, c: CR, fit: 920 })}
${T(80, 1120, 'GECE.', { a: 'start', s: 150, ls: -4, c: CR, fit: 920 })}
${T(80, 1225, 'DOLU TABAK.', { a: 'start', s: 92, ls: -2, c: OR, fit: 920 })}
${T(80, 1290, '21 ARALIK  ·  YILIN EN UZUN GECESİ', { a: 'start', f: BC, w: 700, s: 26, ls: 5, c: CR, op: .6 })}
${logo(940, 1185, 110, `--lk:${G7}`)}`;
    })()
  },
  // 11 · 26 Aralık · poster: finale 5 gün
  '11-finale-5-gun': {
    w: 1080, h: 1350, title: '26 Aralık · gönderi · Finale 5 gün',
    svg: (() => {
      let perf = '';
      for (let x = 14; x < 1080; x += 54) perf += `<rect x="${x}" y="22" width="30" height="20" rx="5" fill="${OR}"/><rect x="${x}" y="1308" width="30" height="20" rx="5" fill="${OR}"/>`;
      return `<rect width="1080" height="1350" fill="${OR}"/><rect width="1080" height="1350" fill="url(#ss)"/>
<rect width="1080" height="64" fill="${INK}"/><rect y="1286" width="1080" height="64" fill="${INK}"/>${perf}
${T(80, 150, 'SEZON FİNALİ · 2026', { a: 'start', f: BC, w: 700, s: 30, ls: 6, c: INK })}${T(1000, 150, '26 ARALIK', { a: 'end', f: BC, w: 700, s: 30, ls: 6, c: INK })}
${T(540, 330, 'FİNALE', { s: 150, ls: -4, c: INK, fit: 900 })}
${T(540, 965, '5', { s: 640, ls: 0, c: CR })}
${T(540, 1165, 'GÜN', { s: 150, ls: -4, c: INK, fit: 900 })}
${T(540, 1235, 'ALPHA BURGER &amp; MAKARNA  ·  @ALPHA.BURGERR', { f: BC, w: 700, s: 26, ls: 5, c: INK, op: .75 })}`;
    })()
  },
  // 16 · 31 Aralık · poster: final gecesi
  '16-final-gecesi': {
    w: 1080, h: 1350, title: '31 Aralık · gönderi · Final gecesi',
    svg: (() => {
      seed = 31; let cf = ''; const cols = [OR, G, YE, OR, G];
      for (let i = 0; i < 70; i++) {
        const x = rnd() * 1080, y = rnd() * 1350;
        if (x > 120 && x < 960 && y > 200 && y < 1180) continue; // keep the middle clear
        const c = cols[i % cols.length], r = (rnd() * 180).toFixed(0);
        cf += rnd() < .55 ? `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="8" ry="17" transform="rotate(${r} ${x.toFixed(0)} ${y.toFixed(0)})" fill="${c}"/>` : `<rect x="${(x - 14).toFixed(0)}" y="${(y - 5).toFixed(0)}" width="28" height="10" rx="3" transform="rotate(${r} ${x.toFixed(0)} ${y.toFixed(0)})" fill="${c}"/>`;
      }
      return `<rect width="1080" height="1350" fill="${CR}"/>${cf}
${T(160, 250, 'SEZON FİNALİ · 2026', { a: 'start', f: BC, w: 700, s: 30, ls: 6, c: G })}${T(920, 250, '31.12', { a: 'end', f: BC, w: 700, s: 30, ls: 6, c: OR })}
${logo(540, 320, 200, `--lw:${INK};--lk:${CR}`)}
${T(540, 760, 'FİNAL', { s: 230, ls: -7, c: INK, fit: 780 })}
${T(540, 955, 'GECESİ', { s: 175, ls: -5, c: OR, fit: 780 })}
${T(540, 1060, 'İyi ki buradaydınız.', { f: B, w: 600, s: 52, it: 1, c: G })}
${T(540, 1140, 'YENİ SEZON 1 OCAK’TA  ·  @ALPHA.BURGERR', { f: BC, w: 700, s: 26, ls: 5, c: INK, op: .6 })}`;
    })()
  },
  // 15 · 30 Aralık · story: yılbaşı saatleri (saatler müşteriden gelecek)
  '15-story-yilbasi-saatleri': {
    w: 1080, h: 1920, title: '30 Aralık · story · Yılbaşı çalışma saatleri',
    svg: (() => {
      const row = (y, day, sub) => `<rect x="110" y="${y}" width="860" height="230" rx="34" fill="${CR}" fill-opacity=".06" stroke="${CR}" stroke-opacity=".25" stroke-width="3"/>
${T(170, y + 98, day, { a: 'start', s: 54, fit: 390, ls: -1, c: CR })}${T(170, y + 160, sub, { a: 'start', f: BC, w: 700, s: 30, ls: 5, c: CR, op: .6 })}
<rect x="590" y="${y + 60}" width="320" height="110" rx="22" fill="none" stroke="${OR}" stroke-width="4" stroke-dasharray="14 10"/>${T(750, y + 132, '[saat]', { f: BC, w: 700, s: 56, ls: 2, c: OR })}`;
      return `<rect width="1080" height="1920" fill="${G}"/><rect width="1080" height="1920" fill="url(#tl)" opacity=".55"/>
${logo(540, 260, 190, `--lk:${G};--lg:${CR}`)}
${T(540, 640, 'YILBAŞI', { s: 150, ls: -4, c: CR, fit: 900 })}
${T(540, 800, 'SAATLERİ', { s: 150, ls: -4, c: OR, fit: 900 })}
${row(910, '31 ARALIK', 'PERŞEMBE · FİNAL GECESİ')}
${row(1180, '1 OCAK', 'CUMA · YENİ SEZON')}
${T(540, 1530, 'Final gecesi planınızı buna göre yapın.', { f: B, w: 600, s: 44, it: 1, c: CR })}
${T(540, 1600, 'POLATLI  ·  @ALPHA.BURGERR', { f: BC, w: 700, s: 28, ls: 6, c: CR, op: .6 })}`;
    })()
  },
  // 17 · 1 Ocak · story: yeni sezon başladı
  '17-story-yeni-sezon': {
    w: 1080, h: 1920, title: '1 Ocak · story · Yeni sezon başladı',
    svg: `<rect width="1080" height="1920" fill="${INK}"/><rect width="1080" height="1920" fill="url(#glow)"/><rect width="1080" height="1920" fill="url(#vig)"/>
${logo(540, 300, 230, `--lk:${INK}`)}
${ruled('yil', 540, 650, '1 OCAK 2027', { f: BC, w: 700, s: 40, ls: 10, c: CR, len: 110 })}
${T(540, 950, 'YENİ', { s: 230, ls: -6, c: CR, fit: 900 })}
${T(540, 1150, 'SEZON', { s: 230, ls: -6, c: CR, fit: 900 })}
${T(540, 1330, 'BAŞLADI', { s: 150, ls: -4, c: OR, fit: 900 })}
${T(540, 1440, 'İyi yıllar, Polatlı.', { f: B, w: 600, s: 56, it: 1, c: CR })}
${T(540, 1560, 'ALPHA BURGER &amp; MAKARNA  ·  @ALPHA.BURGERR', { f: BC, w: 700, s: 28, ls: 6, c: CR, op: .6 })}`
  }
};

const FONTS = '<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@900&family=Barlow+Condensed:wght@700&family=Barlow:ital,wght@1,600&display=block" rel="stylesheet">';
const SCRIPT = `<script>document.fonts.ready.then(()=>{
document.querySelectorAll('[data-fit]').forEach(t=>{const w=+t.dataset.fit,l=t.getComputedTextLength();if(l>w)t.setAttribute('font-size',(parseFloat(t.getAttribute('font-size'))*w/l).toFixed(1));});
document.querySelectorAll('[data-for]').forEach(p=>{const t=document.getElementById(p.dataset.for),b=t.getBBox(),g=+p.dataset.gap,n=+p.dataset.len,y=(b.y+b.height*0.52).toFixed(1);p.setAttribute('d','M'+(b.x-g-n)+' '+y+'H'+(b.x-g)+'M'+(b.x+b.width+g)+' '+y+'H'+(b.x+b.width+g+n));});
document.body.dataset.ready=1;});</script>`;
fs.mkdirSync(OUT, { recursive: true });
for (const [k, f] of Object.entries(faces)) {
  fs.writeFileSync(path.join(OUT, k + '.html'), `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>${f.title}</title>${FONTS}<style>html,body{margin:0;padding:0;background:#000}svg{display:block;width:${f.w}px;height:${f.h}px}</style></head><body><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.w} ${f.h}">${defs}${f.svg}</svg>${SCRIPT}</body></html>\n`);
}
console.log('ok', Object.keys(faces).join(','));
