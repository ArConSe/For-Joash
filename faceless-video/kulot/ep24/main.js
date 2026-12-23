// Balitang Kulot #24 "Bagong Taon, Lumang Budget" (90 s, for 30 Dec 2026). Fictional: Kusinero Tipid, Juan. "Karinderya ng Bayan" is made up.
import { run, law, endCard, calendar, YEL, GREEN, charW, closeUp, chip, stamp, shadow, text_c, factCard, shake, ease, lerp, F, WHITE, RED, DARK, OUT, FEET, HONEY, INK } from './epkit.js';
const KEYS = ['o1','o2','t0','n1','n2','j1','t1','r1','n3','n4','n5','j2','t2','l1','l2','l3','j3','q9'];
const STEEL = [170, 178, 190], CS = 1.7, HY = 960;
// hats: feet at (cx, fy), scale s, same units as toon()
function chef(d, cx, fy, s) {
  const y = v => fy + v * s, x = v => cx + v * s, w = Math.max(3, 7 * s);
  for (const [a, b, r] of [[-75, -1045, 52], [75, -1045, 52], [0, -1065, 62]]) d.ellipse([x(a - r), y(b - r), x(a + r), y(b + r)], WHITE, OUT, w);
  d.rounded_rectangle([x(-105), y(-1040), x(105), y(-945)], 10 * s, WHITE, OUT, w);
}
function party(d, cx, fy, s) {
  const y = v => fy + v * s, x = v => cx + v * s, w = Math.max(3, 7 * s);
  d.polygon([[x(-72), y(-965)], [x(72), y(-965)], [x(10), y(-1120)]], [240, 60, 140], OUT, w);
  d.line([[x(-45), y(-1000)], [x(55), y(-990)]], YEL, 12 * s); d.line([[x(-20), y(-1045)], [x(38), y(-1040)]], YEL, 12 * s);
  d.ellipse([x(-12), y(-1140), x(32), y(-1096)], YEL, OUT, w);
}
const wide = (d, who, x, s, t, o = {}) => { shadow(d, x, FEET + 6, 120); const { extra, ...r } = o; charW(d, who, x, s, t, { ...r, hold: (q, h) => { (who === 'tipid' ? chef : party)(q, 0, 0, s); extra && extra(q, h); } }); };
const close = (d, who, t, o = {}) => { const seed = who === 'tipid' ? 2 : 0, { extra, ...r } = o; closeUp(d, who, t, CS, { head_y: HY, seed, ...r, hold: (q, h) => { (who === 'tipid' ? chef : party)(q, 540, HY + 800 * CS + Math.sin(t * 2.3 + seed) * 8, CS); extra && extra(q, h); } }); };
function pot(d, x, y, s, t, label, lift = 0) {      // y = bottom of the pot
  for (let i = 0; i < 3; i++) { const p = (t * .7 + i / 3) % 1, r = (14 + 22 * p) * s; d.c.save(); d.c.globalAlpha = .55 * (1 - p); d.ellipse([x + (i - 1) * 70 * s - r, y - (250 + 170 * p) * s - r, x + (i - 1) * 70 * s + r, y - (250 + 170 * p) * s + r], WHITE); d.c.restore(); }
  for (const k of [-1, 1]) d.rounded_rectangle([x + k * 190 * s - 34 * s, y - 165 * s, x + k * 190 * s + 34 * s, y - 120 * s], 12, STEEL, OUT, 6);
  d.rounded_rectangle([x - 180 * s, y - 210 * s, x + 180 * s, y], 40 * s, STEEL, OUT, 7);
  const ly = y - 215 * s - lift; d.rounded_rectangle([x - 195 * s, ly - 22 * s, x + 195 * s, ly + 14 * s], 14 * s, [200, 206, 215], OUT, 6); d.ellipse([x - 24 * s, ly - 62 * s, x + 24 * s, ly - 20 * s], DARK, OUT, 4);
  d.rounded_rectangle([x - 140 * s, y - 150 * s, x + 140 * s, y - 40 * s], 10, HONEY, OUT, 5); text_c(d, [x, y - 95 * s], label, F(Math.floor(44 * s)), INK, 0, 2);
}
function counter(d) { d.rectangle([0, 1230, 1080, 1596], [150, 92, 50], OUT, 6); d.rectangle([0, 1200, 1080, 1250], [205, 140, 80], OUT, 6); for (let x = 90; x < 1080; x += 180) d.line([[x, 1255], [x, 1590]], [120, 70, 35], 6); }
function flags(d, t) { const C = [[240, 60, 140], YEL, [60, 190, 110], [70, 150, 240], [255, 130, 40]]; d.line([[0, 385], [540, 425], [1080, 385]], OUT, 5); for (let i = 0; i < 12; i++) { const x = 45 + i * 90, y = 385 + 40 * (1 - Math.abs(x - 540) / 540), w = Math.sin(t * 4 + i) * 6; d.polygon([[x - 30, y], [x + 30, y], [x + w, y + 58]], C[i % 5], OUT, 4); } }
function burst(d, x, y, t, ph, c) { const p = (t * .8 + ph) % 1; d.c.save(); d.c.globalAlpha = 1 - p; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r = 30 + 130 * p; d.line([[x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55], [x + Math.cos(a) * r, y + Math.sin(a) * r]], c, 10); } d.c.restore(); }
function menu(d, x, y) { d.line([[x, y + 180], [x, 1550]], OUT, 16); d.rounded_rectangle([x - 215, y - 210, x + 215, y + 200], 18, [35, 70, 55], [120, 75, 40], 16); text_c(d, [x, y - 140], 'KARINDERYA NG BAYAN', F(30), WHITE, 0); text_c(d, [x, y - 50], 'MENU 2027', F(62), YEL, 0); text_c(d, [x, y + 60], 'SINUSURI', F(66), WHITE, 0); text_c(d, [x, y + 135], 'PA', F(66), WHITE, 0); }
function headline(d, u) {           // full size on frame 0, above the faces
  text_c(d, [540, 500], 'BAGONG TAON,', F(118), WHITE, 9);
  const s = 1 + .04 * Math.sin(Math.min(u / .3, 1) * Math.PI), f = F(112 * s), w = d.textlength('LUMANG BUDGET', f) / 2 + 22;
  d.rounded_rectangle([540 - w, 575, 540 + w, 700], 14, HONEY, OUT, 6); text_c(d, [540, 638], 'LUMANG BUDGET', f, INK, 0);
}
function fruit(q, h) { for (const [p, c] of [[h.l, [255, 150, 40]], [h.r, [120, 200, 70]]]) { q.ellipse([p[0] - 78, p[1] - 125, p[0] + 78, p[1] + 31], c, OUT, 8); q.line([[p[0], p[1] - 125], [p[0] + 12, p[1] - 155]], [90, 60, 30], 9); q.ellipse([p[0] - 45, p[1] - 95, p[0] - 15, p[1] - 65], WHITE); } }
function plate(q, h) { const [x, y] = h.r; q.ellipse([x - 90, y - 48, x + 90, y + 12], WHITE, OUT, 6); q.ellipse([x - 55, y - 36, x + 55, y - 4], [225, 228, 235]); }
function scroll(d, u) { const y1 = lerp(1080, 1500, ease(u / 1.2)); d.rectangle([530, 1000, 790, y1], WHITE, OUT, 6); for (let y = 1040; y < y1 - 25; y += 36) d.line([[560, y], [y % 72 < 36 ? 760 : 710, y]], [150, 150, 160], 7); if (y1 > 1480) { d.rectangle([760, 1500, 1080, 1560], WHITE, OUT, 6); for (let x = 800; x < 1060; x += 44) d.line([[x, 1515], [x, 1545]], [150, 150, 160], 6); } d.rounded_rectangle([510, 975, 810, 1015], 18, [205, 140, 80], OUT, 6); }
const small = (d, who, t, expr) => charW(d, who, 540, .42, t, { expr, feet: 1900, talk: false, arms: [8, 150, 12, 12 + 12 * Math.sin(t * 6)], seed: 2, hold: q => (who === 'tipid' ? chef : party)(q, 0, 0, .42) });
const withJuan = f => (d, t, u, D, c) => { f(d, t, u, D, c); small(d, 'juan', t, 'happy'); };

run({ KEYS, topic: 'BAGONG TAON, LUMANG BUDGET', hookTxt: ['', '', ''],
  KW: ['BUDGET', 'ININIT', 'LUMANG', 'MALASA', 'KONGRESO', 'TRILYONG', 'SINUSURI', 'ENERO', 'LUTO', 'RESIPI', 'PAMPAGANA', 'TEKA', 'EPEKTO', 'KALUSUGAN', 'EKONOMISTA', 'IKALIMA', 'PAMILYAR', 'TRADISYON', 'PRUTAS', 'SALIGANG', 'IIRAL', 'TATLUMPUNG', 'BATAS', 'PIRMA', 'ULAM', 'KOMENTO'],
  bgs: { o1: 'warm', o2: 'sky', t0: 'red', n1: 'navy', n2: 'paper', j1: 'warm', t1: 'sky', r1: 'red', n3: 'navy', n4: 'green', n5: 'paper', j2: 'warm', t2: 'red', l1: 'navy', l2: 'navy', l3: 'navy', j3: 'green', q9: 'green' },
  flashes: ['o2', 't0', 'n1', 't1', 'r1', 'n3', 'n4', 't2', 'l1', 'j3', 'q9'],
  shots: {
    o1: (d, t, u, D) => { flags(d, t); wide(d, 'tipid', 300, .74, t, { expr: 'happy', look: [.6, .2], arms: [150 + 14 * Math.sin(t * 8), 95, 12, 20], seed: 2 }); counter(d); pot(d, 730, 1215, 1.15, t, 'BUDGET\n2026', 45 + 25 * Math.sin(t * 9)); if (u < 2.6) headline(d, u); else { chip(d, 'KUSINERO TIPID (kathang-isip)', 540, 560, u - 2.6, WHITE, DARK, 36); } return { fy: 1000 }; },
    o2: (d, t, u, D) => { burst(d, 170, 560, t, 0, YEL); burst(d, 910, 600, t, .5, [240, 60, 140]); close(d, 'juan', t, { expr: 'shock', look: [0, .1], arms: [150, 150, -10, -10] }); if (u > D * .45) chip(d, 'LUMA PA RIN?!', 540, 440, u - D * .45, WHITE, RED, 92); return { sh: shake(u, D * .45, .25, 10), fy: 850 }; },
    t0: (d, t, u, D) => { close(d, 'tipid', t, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, 12, 12] }); if (u > D * .4) chip(d, 'MAS MALASA!', 540, 440, u - D * .4, YEL, DARK, 92); return { sh: shake(u, D * .4, .25, 10), zoom: 1 + .05 * ease(u / D), fy: 850 }; },
    n1: (d, t, u, D) => { stamp(d, 'P7.2 TRILYON', 540, 500, u, -4, YEL, 116); factCard(d, u - .4, 'BUDGET PARA SA 2027', ['Niratipika ng Kamara at Senado', 'noong 23 Disyembre 2026.'], 'BusinessWorld, GMA (23 Dis 2026)', 660); small(d, 'juan', t, 'happy'); },
    n2: (d, t, u, D) => { calendar(d, u, 190, 580, [30, 31, 1, 2, 3, 4], [], 'KAILAN PIPIRMAHAN?'); [[1, .45], [4, .75], [5, .8]].forEach(([i, a]) => { if (u > D * a) text_c(d, [190 + i * 120 + 92, 596], '?', F(88), RED, 6, 0, WHITE); });
      if (u > .6) chip(d, 'Posible pa lang, ayon sa Malakanyang', 540, 830, u - .6, WHITE, DARK, 36); if (u > D * .55) chip(d, 'REENACTED = LUMANG BUDGET MUNA', 540, 960, u - D * .55, YEL, DARK, 42); small(d, 'tipid', t, 'tired'); },
    j1: (d, t, u, D) => { flags(d, t); menu(d, 780, 720); wide(d, 'juan', 290, .78, t, { expr: 'neutral', look: [1, -.4], arms: [8, 120, 12, 30], seed: 0 }); return { zoom: 1 + .06 * ease(u / D), fy: 900, fx: 600 }; },
    t1: (d, t, u, D) => { scroll(d, u); wide(d, 'tipid', 330, .8, t, { expr: 'tired', look: [1, .5], arms: [8, 78, 12, 12], seed: 2 }); if (u > D * .5) stamp(d, 'PAMPAGANA PA LANG!', 540, 480, u - D * .5, -5, RED, 80); return { sh: shake(u, D * .5, .25, 10), fy: 1000 }; },
    r1: (d, t, u, D) => { close(d, 'juan', t, { expr: 'shock', look: [0, -.3], arms: [150, 150, -10, -10], talk: false }); if (u < D * .45) chip(d, 'ININIT O BAGONG LUTO?', 540, 440, u, YEL, DARK, 60); else chip(d, 'PERO TEKA...', 540, 440, u - D * .45, WHITE, RED, 92); return { sh: shake(u, D * .45, .25, 10), fy: 850 }; },
    n3: (d, t, u, D) => { factCard(d, u, 'SABI NG MALAKANYANG', ['Hindi raw maaapektuhan ang', 'gobyerno sa 3 hanggang 4 na', 'araw ng lumang budget.'], 'GMA, BusinessWorld (23 Dis 2026)', 500); small(d, 'tipid', t, 'happy'); },
    n4: (d, t, u, D) => { factCard(d, u, 'SABI NG EKONOMISTA', ['Kahit 1 hanggang 3 araw na antala,', 'puwedeng may epekto sa agarang', 'gastos: kalusugan, imprastruktura.'], 'Propesor ng ekonomiya, BusinessWorld', 500); small(d, 'juan', t, 'shock'); },
    n5: (d, t, u, D) => { calendar(d, u, 250, 580, [1, 2, 3, 4, 5], [1, 2, 3, 4], 'ENERO 2026'); if (u > D * .5) { d.c.save(); d.ellipse([715, 565, 845, 705], null); d.arc([712, 562, 848, 708], 0, 360, GREEN, 12); d.c.restore(); chip(d, 'PINIRMAHAN: 5 ENERO 2026', 540, 850, u - D * .5, YEL, DARK, 48); } if (u > .5) chip(d, 'BusinessWorld (23 Dis 2026)', 540, 970, u - .5, WHITE, DARK, 32); small(d, 'juan', t, 'tired'); },
    j2: (d, t, u, D) => { close(d, 'juan', t, { expr: 'happy', look: [.2, -.4], arms: [8, 168 + 6 * Math.sin(u * 5), 12, -28], extra: (q, h) => { const [x, y] = h.r; q.line([[x, y], [x - 40, y - 170]], STEEL, 18); q.ellipse([x - 85, y - 250, x - 5, y - 150], STEEL, OUT, 7); } }); if (u > D * .4) chip(d, 'KAPAREHO NOONG ISANG TAON!', 540, 440, u - D * .4, YEL, DARK, 50); return { fy: 850 }; },
    t2: (d, t, u, D) => { burst(d, 150, 560, t, .2, YEL); burst(d, 930, 560, t, .7, WHITE); close(d, 'tipid', t, { expr: 'happy', arms: [140, 140, 25 + 8 * Math.sin(u * 6), 25 + 8 * Math.sin(u * 6)], extra: fruit }); if (u > D * .3) chip(d, 'TRADISYON!', 540, 440, u - D * .3, YEL, DARK, 92); return { sh: shake(u, D * .3 + .1, .3, 12), zoom: 1 + .05 * ease(u / D), fy: 850 }; },
    _law: withJuan(law(['Kung walang naipasang budget bago', 'matapos ang taon: ang lumang budget', 'muna ang iiral (Sek. 25(7)).', '30 araw ang Pangulo para mag-veto;', 'kung lumampas, batas na ito', 'kahit walang pirma (Sek. 27(1)).'], 'Saligang Batas 1987, Art. VI Sek. 25(7), 27(1)')),
    j3: (d, t, u, D) => { flags(d, t); wide(d, 'tipid', 790, .7, t, { expr: 'smug', look: [-1, 0], arms: [8, 8, 12, 12], seed: 2, talk: false }); wide(d, 'juan', 320, .8, t, { expr: 'happy', look: [1, 0], arms: [8, 85, 12, 25], seed: 0, extra: plate }); if (u > D * .5) chip(d, 'MAY ULAM PO KAMI, HA?', 540, 560, u - D * .5, YEL, DARK, 56); return { fy: 1000 }; },
    q9: endCard('ANG TOTOONG BALITA', ['Niratipika ang P7.2T budget: 23 Dis.', 'Posibleng pirmahan bago matapos', 'ang taon o sa 3-4 Enero 2027,', 'ayon sa Malakanyang. Kung Enero,', 'lumang budget muna nang 3-4 araw.'], 'BusinessWorld, GMA (23 Dis 2026)', 'Ininit o bagong luto? Isulat sa komento!'),
  } });
