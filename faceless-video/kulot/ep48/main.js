// Balitang Kulot #48 "Piso, Naka-diyeta". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "x1", "x2", "n2", "j1", "p1", "j2", "t1", "j3", "t2", "n3", "x3", "l1", "j4", "p2", "j5", "q9"];
const lawFn = law(['Bawal punitin, sulatan,', 'sunugin o sirain ang pera', 'ng Pilipinas. May multa', 'at kulong.'], 'PD 247 (1973)');
const face = (d, x, y, r, sad) => { for (const k of [-1, 1]) d.ellipse([x + k * r * .32 - r * .1, y - r * .25, x + k * r * .32 + r * .1, y - r * .02], DARK); sad ? d.arc([x - r * .32, y + r * .2, x + r * .32, y + r * .62], 200, 340, DARK, 8) : d.arc([x - r * .35, y + r * .02, x + r * .35, y + r * .5], 20, 160, DARK, 8); };
function bigcoin(d, x, y, r, c, sad) { d.ellipse([x - r, y - r, x + r, y + r], c, OUT, 8); d.ellipse([x - r * .82, y - r * .82, x + r * .82, y + r * .82], c.map(v => Math.min(255, v + 25)), OUT, 4); face(d, x, y, r, sad); }
const GOLDC = [225, 185, 70], GRN = [110, 185, 120];
const S = {
  o1: (d, t) => { d.line([[470, 720], [640, 860], [760, 800], [900, 1040], [1000, 1180]], RED, 26); d.polygon([[960, 1180], [1040, 1165], [1020, 1260]], RED); bigcoin(d, 780, 1440, 110, GOLDC, true); head(d, 'BAGONG REKORD!', 'PABABA...'); wd(d, 'tipid', 280, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 90, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'happy', [['SA PALAKASAN PO?', 'd', .1]], 'both'),
  o3: scene((d, t) => bigcoin(d, 800, 1440, 115, GOLDC, true), 'tipid', 'smug', [['SA PABABAAN!', 'r'], ['ANG PISO!', 'y', .6]], 'point'),
  n1: (d, t, u, D) => { text_c(d, [540, 490], '$1 =', F(120), WHITE, 9); if (u > D * .35) big(d, 'P64.237', 680, 220); chip(d, 'PINAKAMAHINA SA KASAYSAYAN', 540, 880, u - D * .7, WHITE, RED, 50); src(d, 'Tribune (21 Dis 2026)', 980); bigcoin(d, 290, 1460, 150, GRN, false); bigcoin(d, 780, 1510, 90, GOLDC, true); return { fy: 1000 }; },
  x1: scene(d => { d.ellipse([690, 1290, 910, 1420], PINK, OUT, 7); d.polygon([[690, 1355], [610, 1300], [610, 1410]], PINK, OUT, 6); d.polygon([[910, 1355], [990, 1300], [990, 1410]], PINK, OUT, 6); }, 'juan', 'tired', [['P1 = ISANG KENDI!', 'r', .5]], 'point'),
  x2: say('tipid', 'smug', [['KALAHATI NA LANG!', 'y', .1]], 'up'),
  n2: (d, t, u, D) => { text_c(d, [540, 490], 'REKORD SA ISANG TAON', F(68), WHITE, 7); big(d, 'IKA-35', 690, 230); for (let i = 0; i < 35 * clamp(u / (D * .8)); i++) d.ellipse([90 + (i % 12) * 76, 880 + Math.floor(i / 12) * 90, 150 + (i % 12) * 76, 940 + Math.floor(i / 12) * 90], YEL, OUT, 4); src(d, 'Tribune (21 Dis 2026)', 1440); return { fy: 1000 }; },
  j1: (d, t, u, D) => { wd(d, 'juan', 300, .8, t, { expr: 'happy', look: [.8, 0], arms: [30, 95, 12, 8], seed: 0 }); for (const k of [-1, 1]) d.line([[790 + k * 90, 720], [790, 980]], k < 0 ? BLUE : RED, 34); bigcoin(d, 790, 1080, 130, YEL, false); chip(d, 'MAY MEDALYA NA PO!', 540, 540, u - D * .4, YEL, DARK, 64); return { fy: 1000 }; },
  p1: say('tipid', 'tired', [['INANGKAT...', 'd', .3], ['KAYA MAHAL!', 'r', .65]], 'open'),
  j2: say('juan', 'happy', [['MASAYA ANG TITA KO!', 'g', .1]], 'both'),
  t1: scene(d => gift(d, 800, 1562, 1.5), 'itay', 'happy', [['MAS MALAKI ANG PADALA!', 'g', .2]], 'point', { x: 270, s: .76 }),
  j3: scene(d => store(d, 790), 'juan', 'tired', [['E ANG BILIHIN?', 'd', .1]], 'point', { x: 270 }),
  t2: say('itay', 'smug', [['MAS MALAKI RIN!', 'r'], ['TABLA!', 'y', .6]], 'open'),
  n3: (d, t, u, D) => { text_c(d, [540, 480], 'PARA PATAS', F(92), WHITE, 7); chip(d, 'MALAKAS ANG DOLYAR', 540, 620, u - .6, WHITE, GREEN, 66); const s = 1 + .04 * Math.sin(t * 5); bigcoin(d, 540, 910, 190 * s, GRN, false); for (let i = 0; i < 4; i++) bigcoin(d, 170 + i * 247, 1490, 75, [[225, 185, 70], [200, 130, 90], [170, 190, 220], [230, 140, 150]][i], true); return { fy: 1000 }; },
  x3: say('juan', 'smug', [['KAIBIGAN PO BA IYAN?', 'y', .45]], 'think'),
  _law: lawShot(lawFn),
  j4: (d, t, u, D) => { bigcoin(d, 800, 1562 - Math.max(35, 150 - 100 * clamp(u / D)), Math.max(35, 150 - 100 * clamp(u / D)), GOLDC, true); wd(d, 'juan', 290, .8, t, { expr: 'shock', look: [.8, .4], arms: [150, 60, 12, 12], seed: 0 }); chip(d, 'KUSANG NANLILIIT!', 540, 540, u - D * .45, WHITE, RED, 70); return { fy: 1000 }; },
  p2: say('tipid', 'happy', [['NAKA-DIYETA LANG!', 'y', .1]], 'hip'),
  j5: scene(d => { plateE(d, 800, 1480); }, 'juan', 'tired', [['AKO RIN PO...', 'd'], ['DAHIL SA KANIYA!', 'r', .5]], 'point'),
  q9: endCard('ANG TOTOONG BALITA', ['Disyembre 21, 2026: nagsara ang piso sa', 'P64.237 kada dolyar, ika-35 rekord na', 'pinakamababa sa loob ng isang taon.', 'Sabi ng BSP, ang malakas na dolyar ang', 'pinakamalaking dahilan.'], 'Tribune (21 Dis 2026)', 'May kendi pa ba o wala na?') };
function plateE(d, x, y) { d.ellipse([x - 220, y - 70, x + 220, y + 70], WHITE, OUT, 7); d.ellipse([x - 150, y - 44, x + 150, y + 44], [235, 235, 240], OUT, 4); coin(d, x, y - 14, 38); }
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG DISYEMBRE 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: 'PISO, NAKA-DIYETA', hookTxt: ['', '', ''], KW: ['REKORD', 'PALAKASAN', 'PABABAAN,', 'ANIMNAPU\'T', 'KENDI!', 'KALAHATI,', 'TATLUMPU\'T', 'MEDALYA', 'INANGKAT,', 'MASAYA', 'PADALA', 'BILIHIN?', 'TABLA!', 'DOLYAR,', 'KAIBIGAN', 'PUNITIN,', 'NANLILIIT!', 'NAKA-DIYETA', 'KOMENTO!'],
  bgs: { o1: 'sky', o2: 'warm', o3: 'sky', n1: 'navy', x1: 'warm', x2: 'sky', n2: 'navy', j1: 'warm', p1: 'sky', j2: 'warm', t1: 'green', j3: 'warm', t2: 'green', n3: 'navy', x3: 'warm', l1: 'navy', j4: 'warm', p2: 'sky', j5: 'warm', q9: 'green' }, flashes: ['o2', 'o3', 'n1', 'n2', 'j1', 't1', 'n3', 'l1', 'j4', 'q9'], shots: S });
