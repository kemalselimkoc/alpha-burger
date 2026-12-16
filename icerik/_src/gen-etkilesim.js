// Etkileşim seti: dergi kapakları, eğlenceli burger tanıtımı, yeni soslar, etkileşim story'leri.
// Kullanım: node gen-etkilesim.js  → ../2026-12-etkilesim/*.html  →  DIR=2026-12-etkilesim bash render.sh
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', '2026-12-etkilesim');
const sym = fs.readFileSync(path.join(__dirname, 'logo-symbol.svg'), 'utf8')
  .replace(/class="lw"/g, 'style="fill:var(--lw,#FFFFFF)"').replace(/class="lo"/g, 'style="fill:var(--lo,#EF5B24)"')
  .replace(/class="lg"/g, 'style="fill:var(--lg,#4DB848)"').replace(/class="lk"/g, 'style="fill:var(--lk,#121412)"');
const G = '#13513B', G7 = '#0D3A2A', OR = '#EF5B24', YE = '#F4B23E', CR = '#F4ECD8', INK = '#121412', LEAF = '#4DB848';
const U = 'Unbounded', BC = 'Barlow Condensed', B = 'Barlow';
const LR = 113.91 / 101.85;
const logo = (cx, y, h, st = '') => `<use href="#logo" x="${(cx - h * LR / 2).toFixed(1)}" y="${y}" width="${(h * LR).toFixed(1)}" height="${h}" style="${st}"/>`;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const defs = `<defs>${sym}
<pattern id="tl" width="90" height="45" patternUnits="userSpaceOnUse"><path d="M0 43.5H90M45 0V43.5" stroke="#0B3426" stroke-width="2.6" fill="none"/></pattern>
<pattern id="ss" width="140" height="140" patternUnits="userSpaceOnUse"><g fill="${CR}" opacity=".2"><ellipse cx="25" cy="28" rx="6" ry="12.5" transform="rotate(30 25 28)"/><ellipse cx="93" cy="19" rx="6" ry="12.5" transform="rotate(-40 93 19)"/><ellipse cx="62" cy="81" rx="6" ry="12.5" transform="rotate(75 62 81)"/><ellipse cx="123" cy="100" rx="6" ry="12.5" transform="rotate(10 123 100)"/><ellipse cx="28" cy="121" rx="6" ry="12.5" transform="rotate(-70 28 121)"/></g></pattern>
<radialGradient id="glow" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="${OR}" stop-opacity=".45"/><stop offset="1" stop-color="${OR}" stop-opacity="0"/></radialGradient>
<filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity=".35"/></filter>
</defs>`;

const T = (x, y, txt, o = {}) => `<text x="${x}" y="${y}"${o.id ? ` id="${o.id}"` : ''} text-anchor="${o.a || 'middle'}" font-family="${o.f || U}" font-weight="${o.w || 900}" font-size="${o.s}" letter-spacing="${o.ls || 0}" fill="${o.c || CR}"${o.it ? ' font-style="italic"' : ''}${o.fit ? ` data-fit="${o.fit}"` : ''}${o.op ? ` fill-opacity="${o.op}"` : ''}${o.tr ? ` transform="${o.tr}"` : ''}>${txt}</text>`;
const small = (x, y, txt, c, o = {}) => T(x, y, txt, { f: BC, w: 700, s: 28, ls: 5, c, ...o });

// ---- illüstrasyonlar ----
// burger: (0,0) merkezli, ~580 geniş, -200..345 yüksek
function burger(cx, cy, s) {
  let ses = ''; seed = 3;
  for (let i = 0; i < 17; i++) {
    const a = Math.PI * (1.1 + rnd() * .8), d = .3 + rnd() * .58, x = Math.cos(a) * 265 * d, y = -25 + Math.sin(a) * 165 * d;
    ses += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="6.5" ry="12.5" transform="rotate(${(rnd() * 140 - 70).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})" fill="#FFF1D2"/>`;
  }
  let pt = ''; seed = 9;
  for (let i = 0; i < 26; i++) { const x = -260 + rnd() * 520, y = 145 + rnd() * 62; pt += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(5 + rnd() * 9).toFixed(0)}" ry="4" fill="#3E1F12" opacity=".8"/>`; }
  let lt = 'M-305 32H305';
  for (let x = 305; x > -305; x -= 40) lt += `Q${x - 20} 100 ${x - 40} 68`;
  lt += 'Z';
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
<ellipse cx="0" cy="348" rx="310" ry="26" fill="#000" opacity=".28"/>
<path d="M-285 236H285V282Q285 330 235 330H-235Q-285 330 -285 282Z" fill="#DC8F3D"/><rect x="-285" y="236" width="570" height="16" fill="#C97A2C"/>
<path d="M-282 214H282V238H130Q118 286 104 238H-50Q-64 272 -78 238H-200Q-210 262 -222 238H-282Z" fill="${OR}"/>
<rect x="-296" y="122" width="592" height="104" rx="48" fill="#5B2F1D"/>${pt}
<path d="M-288 100H288V132H222L200 184L178 132H62L42 172L22 132H-122L-146 192L-170 132H-288Z" fill="${YE}" stroke="${YE}" stroke-width="10" stroke-linejoin="round"/>
<rect x="-272" y="70" width="258" height="40" rx="18" fill="#D93B2B"/><rect x="14" y="70" width="258" height="40" rx="18" fill="#D93B2B"/>
<path d="${lt}" fill="${LEAF}"/><path d="${lt}" fill="none" stroke="#2F8F3A" stroke-width="5" opacity=".6"/>
<path d="M-292 40C-292 -118 -170 -202 0 -202C170 -202 292 -118 292 40Z" fill="#E8A24C"/>
<rect x="-292" y="16" width="584" height="32" rx="16" fill="#D08734"/>
<ellipse cx="-125" cy="-120" rx="80" ry="28" transform="rotate(-24 -125 -120)" fill="#F7CB86" opacity=".7"/>${ses}
</g>`;
}
// sos şişesi: taban ortası (0,0), ~520 yüksek
const bottle = (x, y, s, body, cap, label, lc, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
<path d="M-85 -30V-300Q-85 -340 -45 -365L-32 -375V-395H32V-375L45 -365Q85 -340 85 -300V-30Q85 0 55 0H-55Q-85 0 -85 -30Z" fill="${body}"/>
<rect x="-44" y="-442" width="88" height="56" rx="12" fill="${cap}"/><path d="M-17 -440L-6 -512H6L17 -440Z" fill="${cap}"/>
<rect x="-85" y="-262" width="170" height="150" fill="${CR}"/><rect x="-85" y="-262" width="170" height="10" fill="${INK}" opacity=".12"/>
${label ? T(0, -168, label, { s: 38, c: lc, fit: 140 }) + T(0, -132, 'SOS', { f: BC, w: 700, s: 22, ls: 6, c: INK, op: .6 }) : ''}
<rect x="-66" y="-292" width="16" height="250" rx="8" fill="#fff" opacity=".2"/>
</g>`;
// yıldız rozet
function burst(cx, cy, r1, r2, n, fill, rot = 0) {
  let d = '';
  for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, a = Math.PI * i / n; d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`; }
  return `<path d="${d}Z" fill="${fill}" transform="rotate(${rot} ${cx} ${cy})"/>`;
}
const badge = (cx, cy, lines, fill, col, rot = -12) => `${burst(cx, cy, 108, 94, 18, fill, rot)}<g transform="rotate(${rot} ${cx} ${cy})">${lines.map((l, i) => T(cx, cy + (i - (lines.length - 1) / 2) * 40 + 13, l, { s: i === 1 && lines.length === 3 ? 40 : 30, c: col, fit: 140 })).join('')}</g>`;
function barcode(x, y, w, h, c) {
  let s = '', cx = x; seed = 21;
  while (cx < x + w) { const bw = 2 + Math.floor(rnd() * 4) * 2; s += `<rect x="${cx}" y="${y}" width="${bw}" height="${h}" fill="${c}"/>`; cx += bw + 3 + Math.floor(rnd() * 3) * 2; }
  return s;
}
// dergi üst bandı + logo yazısı (masthead)
const mast = (W, bandCol, txtCol, mastCol, issue) => `${small(60, 78, 'BURGER &amp; MAKARNA DERGİSİ', txtCol, { a: 'start', s: 26 })}${small(W - 60, 78, issue, txtCol, { a: 'end', s: 26 })}<rect x="60" y="96" width="${W - 120}" height="4" fill="${bandCol}"/>
${T(W / 2, 330, 'ALPHA', { s: 300, ls: -10, c: mastCol, fit: W - 110 })}`;
const foot = (W, H, c, bc) => `${small(60, H - 48, '@ALPHA.BURGERR  ·  POLATLI', c, { a: 'start', s: 26, op: .8 })}${barcode(W - 260, H - 92, 200, 56, bc)}`;

const faces = {
  // ---------- DERGİ KAPAKLARI ----------
  'e01-kapak-burger': {
    w: 1080, h: 1350, title: 'Dergi kapağı 1 · Yılın yüzü: burger',
    svg: `<rect width="1080" height="1350" fill="${G}"/><rect width="1080" height="1350" fill="url(#tl)" opacity=".5"/><rect width="1080" height="1350" fill="url(#glow)"/>
${mast(1080, OR, CR, CR, 'SAYI 01  ·  ARALIK 2026')}
${burger(665, 540, 1.0)}
${small(60, 470, 'ÖZEL RÖPORTAJ', YE, { a: 'start', s: 30 })}
${T(60, 520, 'BURGER', { a: 'start', s: 40, c: CR, fit: 255 })}${T(60, 562, 'KONUŞTU:', { a: 'start', s: 40, c: CR, fit: 255 })}
${T(60, 616, '“Beni ikiye', { a: 'start', f: B, w: 600, it: 1, s: 34, c: CR })}${T(60, 656, 'bölmeyin.”', { a: 'start', f: B, w: 600, it: 1, s: 34, c: CR })}
${small(60, 760, 'BU SAYIDA', YE, { a: 'start', s: 30 })}
${T(60, 808, 'YENİ', { a: 'start', s: 40, c: CR })}${T(60, 850, 'SOSLAR', { a: 'start', s: 40, c: CR })}
${T(60, 900, 'Hepsi içeride.', { a: 'start', f: B, w: 600, it: 1, s: 34, c: CR })}
${badge(950, 400, ['ÖZEL', 'SAYI', '2026'], YE, INK)}
${T(540, 1050, 'YILIN YÜZÜ', { s: 116, ls: -4, c: OR, fit: 960 })}
${T(540, 1118, 'Polatlı’nın en ısırılası yüzü.', { f: B, w: 600, it: 1, s: 46, c: CR })}
${small(540, 1190, 'İKİ ELLE TUTUŞ REHBERİ  ·  ÇENE ISINMA HAREKETLERİ', CR, { s: 26, op: .75 })}
${foot(1080, 1350, CR, CR)}`
  },
  'e02-kapak-sos': {
    w: 1080, h: 1350, title: 'Dergi kapağı 2 · Sos özel sayısı',
    svg: `<rect width="1080" height="1350" fill="${CR}"/>
${mast(1080, OR, INK, OR, 'SAYI 02  ·  ARALIK 2026')}
<ellipse cx="540" cy="905" rx="380" ry="30" fill="#000" opacity=".14"/>
${bottle(310, 900, 1.0, YE, INK, 'YENİ', OR, -8)}${bottle(770, 900, 1.0, G, INK, 'YENİ', G, 8)}${bottle(540, 905, 1.22, OR, INK, 'YENİ', OR)}
${badge(170, 470, ['DİKKAT', 'YENİ!', 'SOSLAR'], G, CR, -14)}
${T(540, 1015, 'SOS ÖZEL SAYISI', { s: 84, ls: -3, c: INK, fit: 960 })}
${T(540, 1080, 'Tadına bakmadan karar vermeyin.', { f: B, w: 600, it: 1, s: 44, c: G })}
${[['HANGİSİ SENİN TİPİN?', 'Test story’de.'], ['BURGERLE İLİŞKİSİ', 'Ciddi.'], ['SON LOKMAYA', 'Saklanmaz.']].map(([h, t], i) => small(200 + i * 340, 1168, h, OR, { s: 26, fit: 310 }) + T(200 + i * 340, 1210, t, { f: B, w: 600, it: 1, s: 34, c: INK })).join('')}
<rect x="370" y="1140" width="3" height="80" fill="${INK}" opacity=".2"/><rect x="707" y="1140" width="3" height="80" fill="${INK}" opacity=".2"/>
${foot(1080, 1350, INK, INK)}`
  },
  'e03-kapak-yilin-mudavimi': {
    w: 1080, h: 1350, title: 'Dergi kapağı 3 · Yılın müdavimi: sen',
    svg: `<rect width="1080" height="1350" fill="${INK}"/><rect width="1080" height="1350" fill="url(#glow)"/>
${mast(1080, YE, CR, CR, 'YIL SONU SAYISI  ·  2026')}
<rect x="250" y="380" width="580" height="540" rx="30" fill="#1E221F" stroke="${YE}" stroke-width="6" stroke-dasharray="22 14"/>
<circle cx="540" cy="580" r="105" fill="#2C312D"/><path d="M350 920C350 790 440 715 540 715S730 790 730 920Z" fill="#2C312D"/>
${small(540, 890, 'FOTOĞRAF: SEN', CR, { s: 26, op: .55 })}
${badge(880, 420, ['SON', 'SAYI', '2026'], OR, CR, 12)}
${T(540, 1035, 'YILIN MÜDAVİMİ:', { s: 70, ls: -2, c: CR, fit: 960 })}
${T(540, 1160, 'SEN.', { s: 140, ls: -4, c: OR })}
${T(540, 1225, 'Bu kapağı yılın burger ortağına gönder.', { f: B, w: 600, it: 1, s: 40, c: CR, fit: 960 })}
${foot(1080, 1350, CR, CR)}`
  },
  // ---------- EĞLENCELİ TANITIM ----------
  'e04-burger-tanisma-profili': {
    w: 1080, h: 1350, title: 'Gönderi · Burger tanışma profili',
    svg: `<rect width="1080" height="1350" fill="${OR}"/><rect width="1080" height="1350" fill="url(#ss)"/>
${T(540, 150, 'EŞLEŞME VAR MI?', { s: 76, ls: -2, c: CR, fit: 960 })}
<rect x="110" y="205" width="860" height="1050" rx="44" fill="${CR}" filter="url(#sh)"/>
<rect x="140" y="235" width="800" height="510" rx="28" fill="${G}"/><rect x="140" y="235" width="800" height="510" rx="28" fill="url(#tl)" opacity=".6"/>
${burger(540, 470, .72)}
${[0, 1, 2].map(i => `<rect x="${170 + i * 250}" y="255" width="${230}" height="8" rx="4" fill="${CR}" opacity="${i ? .35 : .95}"/>`).join('')}
${T(170, 830, 'BURGER', { a: 'start', s: 66, ls: -2, c: INK })}
<circle cx="905" cy="808" r="30" fill="${G}"/><path d="M890 808l11 11 20-22" stroke="${CR}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
${small(170, 874, 'POLATLI  ·  0 KM UZAKLIKTA', G, { a: 'start', s: 28 })}
${[['ARIYOR', 'İki elle tutan biri.'], ['SEVER', 'Susam, sos, uzun sessizlikler.'], ['SEVMEZ', 'Çatal-bıçak.'], ['İLK BULUŞMA', 'Alpha Burger, Polatlı.']].map(([k, v], i) => `<rect x="170" y="${900 + i * 56}" width="740" height="2" fill="${INK}" opacity=".08"/>${small(170, 940 + i * 56, k, OR, { a: 'start', s: 28 })}${T(380, 940 + i * 56, v, { a: 'start', f: B, w: 600, it: 1, s: 36, c: INK, fit: 530 })}`).join('')}
<circle cx="420" cy="1192" r="40" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width="5"/><path d="M406 1178l28 28M434 1178l-28 28" stroke="${INK}" stroke-opacity=".45" stroke-width="7" stroke-linecap="round"/>
<circle cx="660" cy="1192" r="48" fill="${OR}"/><path d="M660 1214C636 1198 630 1186 630 1176A15 15 0 0 1 660 1170A15 15 0 0 1 690 1176C690 1186 684 1198 660 1214Z" fill="${CR}"/>
${small(540, 1308, 'SAĞA KAYDIRDIYSAN YORUMLARA BİR KALP BIRAK', CR, { s: 28 })}`
  },
  'e05-burger-borcu-etiketle': {
    w: 1080, h: 1350, title: 'Gönderi · Burger borcu olan arkadaşını etiketle',
    svg: `<rect width="1080" height="1350" fill="${YE}"/>
${small(540, 120, 'RESMİ OLMAYAN BELGE', INK, { s: 30, ls: 8, op: .7 })}
${T(540, 250, 'BURGER BORCU', { s: 96, ls: -3, c: INK, fit: 960 })}
${T(540, 360, 'OLAN ARKADAŞINI', { s: 96, ls: -3, c: INK, fit: 960 })}
${T(540, 480, 'ETİKETLE.', { s: 112, ls: -4, c: G, fit: 960 })}
<g transform="rotate(-3 540 880)" filter="url(#sh)">
<path d="M210 560H870V1170${Array.from({ length: 22 }, (_, i) => `L${870 - (i + .5) * 30} ${i % 2 ? 1170 : 1192}`).join('')}L210 1170Z" fill="${CR}"/>
${logo(540, 590, 70, `--lw:${INK};--lk:${CR}`)}
${T(540, 720, 'BORÇ SENEDİ', { s: 46, ls: 1, c: INK })}
<path d="M260 752H820" stroke="${INK}" stroke-width="3" stroke-dasharray="10 8" opacity=".5"/>
${[['BORÇLU', '@____________'], ['ALACAKLI', 'Sen'], ['TUTAR', '1 adet burger'], ['VADE', 'Bu hafta'], ['ÖDEME YERİ', 'Alpha Burger, Polatlı']].map(([k, v], i) => small(260, 812 + i * 58, k, OR, { a: 'start', s: 28 }) + T(820, 812 + i * 58, v, { a: 'end', f: B, w: 600, it: 1, s: 34, c: INK, fit: 360 })).join('')}
<path d="M260 1110H560" stroke="${INK}" stroke-width="3" opacity=".6"/>${small(260, 1140, 'İMZA', INK, { a: 'start', s: 22, op: .6 })}
<g transform="rotate(-12 735 1118)"><rect x="645" y="1086" width="180" height="64" rx="10" fill="none" stroke="${OR}" stroke-width="5"/>${small(735, 1130, 'ÖDENMEDİ', OR, { s: 30, ls: 4 })}</g>
</g>
${small(540, 1300, '@ALPHA.BURGERR  ·  BORCUNU ALPHA’DA ÖDE', INK, { s: 28, op: .8 })}`
  },
  // ---------- STORY'LER ----------
  'e06-story-sos-anketi': {
    w: 1080, h: 1920, title: 'Story · Yeni soslar: hangisini ilk denersin? (anket)',
    svg: `<rect width="1080" height="1920" fill="${G}"/><rect width="1080" height="1920" fill="url(#tl)" opacity=".55"/>
${logo(540, 230, 110, `--lk:${G};--lg:${CR}`)}
${T(540, 500, 'YENİ SOSLAR', { s: 110, ls: -3, c: CR, fit: 900 })}
${T(540, 630, 'GELDİ.', { s: 120, ls: -3, c: OR })}
<ellipse cx="540" cy="1255" rx="360" ry="28" fill="#000" opacity=".22"/>
${bottle(300, 1250, .92, YE, CR, 'YENİ', OR, -8)}${bottle(780, 1250, .92, CR, OR, 'YENİ', G, 8)}${bottle(540, 1255, 1.05, OR, CR, 'YENİ', OR)}
${T(540, 1370, 'Hangisini ilk denersin?', { f: B, w: 600, it: 1, s: 58, c: CR })}
<path d="M540 1410v50m-18-18 18 18 18-18" stroke="${YE}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
${small(540, 1640, 'ALPHA BURGER &amp; MAKARNA  ·  @ALPHA.BURGERR', CR, { op: .6 })}`
  },
  'e07-story-sos-seviyen': {
    w: 1080, h: 1920, title: 'Story · Sos seviyen? (emoji kaydırıcı)',
    svg: (() => {
      let drops = '';
      [[540, 1130, 1], [522, 1210, .8], [560, 1270, .65]].forEach(([x, y, k]) => { drops += `<path d="M${x} ${y - 34 * k}C${x + 22 * k} ${y - 4 * k} ${x + 24 * k} ${y + 22 * k} ${x} ${y + 24 * k}C${x - 24 * k} ${y + 22 * k} ${x - 22 * k} ${y - 4 * k} ${x} ${y - 34 * k}Z" fill="${YE}"/>`; });
      return `<rect width="1080" height="1920" fill="${OR}"/><rect width="1080" height="1920" fill="url(#ss)"/>
${T(540, 400, 'SOS SEVİYEN?', { s: 116, ls: -3, c: CR, fit: 920 })}
${T(540, 480, 'Kaydır, dürüst ol.', { f: B, w: 600, it: 1, s: 52, c: INK })}
${bottle(540, 560, 1.05, CR, INK, '', OR, 180)}${T(540, 760, 'ALPHA', { s: 40, c: OR, fit: 150 })}${small(540, 798, 'SOS', INK, { s: 24, ls: 6, op: .6 })}${drops}
${small(140, 1520, '← BİR DAMLA', INK, { a: 'start', s: 40 })}${small(940, 1520, 'BOĞ BENİ →', INK, { a: 'end', s: 40 })}
${small(540, 1640, 'ALPHA BURGER &amp; MAKARNA  ·  @ALPHA.BURGERR', CR, { op: .8 })}`;
    })()
  },
  'e08-story-alpha-bingo': {
    w: 1080, h: 1920, title: 'Story · Alpha Bingo',
    svg: (() => {
      const cells = ['SOSU SON|LOKMAYA|SAKLADIM', 'BURGER Mİ|MAKARNA MI|5 DK DÜŞÜNDÜM', 'İKİSİNİ|BİRDEN|SÖYLEDİM', 'KARTIMA|DAMGA|BASTIRDIM', '', 'FOTOĞRAFINI|ÇEKMEDEN|YEMEDİM', 'ARKADAŞIMIN|TABAĞINDAN|ALDIM', 'PEÇETE|YETMEDİ', 'MASADA|SESSİZLİK|OLDU'];
      const x0 = 120, y0 = 620, c = 280;
      const g = cells.map((t, i) => {
        const x = x0 + (i % 3) * c, y = y0 + Math.floor(i / 3) * c;
        if (!t) return `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="${OR}"/>${logo(x + c / 2, y + 50, 140, `--lw:${CR};--lo:${INK};--lg:${CR};--lk:${OR}`)}${small(x + c / 2, y + 240, 'BEDAVA KARE', CR, { s: 26 })}`;
        const L = t.split('|');
        return `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="${i % 2 ? '#EFE4CB' : CR}"/>${L.map((l, j) => small(x + c / 2, y + c / 2 + (j - (L.length - 1) / 2) * 44 + 14, l, INK, { s: 38, ls: 1, fit: 236 })).join('')}`;
      }).join('');
      return `<rect width="1080" height="1920" fill="${G}"/><rect width="1080" height="1920" fill="url(#tl)" opacity=".55"/>
${T(540, 340, 'ALPHA', { s: 140, ls: -5, c: OR, fit: 900 })}${T(540, 510, 'BİNGO', { s: 140, ls: -5, c: CR, fit: 900 })}
${T(540, 570, 'Ekran görüntüsü al, yaptıklarını işaretle.', { f: B, w: 600, it: 1, s: 40, c: CR, fit: 900 })}
${g}<rect x="${x0}" y="${y0}" width="${c * 3}" height="${c * 3}" fill="none" stroke="${INK}" stroke-width="8"/>
<path d="M${x0 + c} ${y0}v${c * 3}M${x0 + 2 * c} ${y0}v${c * 3}M${x0} ${y0 + c}h${c * 3}M${x0} ${y0 + 2 * c}h${c * 3}" stroke="${INK}" stroke-width="5"/>
${T(540, 1560, '3’Ü YAN YANA = BİNGO!', { s: 52, ls: -1, c: YE, fit: 900 })}
${small(540, 1640, 'PAYLAŞ, @ALPHA.BURGERR’İ ETİKETLE', CR, { op: .75 })}`;
    })()
  },
  'e09-story-bu-mu-bu-mu': {
    w: 1080, h: 1920, title: 'Story · Bu mu, bu mu?',
    svg: (() => {
      const pairs = [['BURGER', 'MAKARNA'], ['EKSTRA SOS', 'SOS YETER'], ['İKİ ELLE', 'ÇATALLA'], ['İLK LOKMA', 'İLK FOTOĞRAF'], ['TEK BAŞINA', 'KALABALIK']];
      const rows = pairs.map(([a, b], i) => { const y = 690 + i * 165;
        return `${i ? `<rect x="110" y="${y - 82}" width="860" height="2" fill="${CR}" opacity=".15"/>` : ''}${T(300, y + 16, a, { s: 44, ls: -1, c: CR, fit: 330 })}${T(780, y + 16, b, { s: 44, ls: -1, c: CR, fit: 330 })}<circle cx="540" cy="${y}" r="34" fill="${OR}"/>${small(540, y + 11, 'VS', INK, { s: 30, ls: 1 })}`; }).join('');
      return `<rect width="1080" height="1920" fill="${INK}"/><rect width="1080" height="1920" fill="url(#glow)" opacity=".6"/>
${T(540, 380, 'BU MU,', { s: 130, ls: -4, c: CR, fit: 900 })}${T(540, 520, 'BU MU?', { s: 130, ls: -4, c: OR, fit: 900 })}
${T(540, 590, 'Seçtiklerini daire içine al.', { f: B, w: 600, it: 1, s: 44, c: CR })}
${rows}
${logo(540, 1450, 110, `--lk:${INK}`)}
${small(540, 1640, 'PAYLAŞ, @ALPHA.BURGERR’İ ETİKETLE', CR, { op: .75 })}`;
    })()
  }
};

const FONTS = '<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@900&family=Barlow+Condensed:wght@700&family=Barlow:ital,wght@1,600&display=block" rel="stylesheet">';
const SCRIPT = `<script>document.fonts.ready.then(()=>{
document.querySelectorAll('[data-fit]').forEach(t=>{const w=+t.dataset.fit,l=t.getComputedTextLength();if(l>w)t.setAttribute('font-size',(parseFloat(t.getAttribute('font-size'))*w/l).toFixed(1));});
document.body.dataset.ready=1;});</script>`;
module.exports = { defs, T, small, logo, burger, bottle, burst, badge, rnd, FONTS: null };
if (require.main === module) {
fs.mkdirSync(OUT, { recursive: true });
for (const [k, f] of Object.entries(faces)) {
  fs.writeFileSync(path.join(OUT, k + '.html'), `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>${f.title}</title>${FONTS}<style>html,body{margin:0;padding:0;background:#000}svg{display:block;width:${f.w}px;height:${f.h}px}</style></head><body><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.w} ${f.h}">${defs}${f.svg}</svg>${SCRIPT}</body></html>\n`);
}
console.log('ok', Object.keys(faces).join(','));
}
