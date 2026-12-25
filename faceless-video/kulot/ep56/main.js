// Balitang Kulot #56 "Kap Habang Buhay". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "k1", "n2", "j2", "k2", "n3", "j3", "k3", "x1", "x2", "n4", "j4", "k4", "l1", "j5", "k5", "q9"];
const lawFn = law(['Ang mga opisyal at ang', 'kanilang pamilya ay dapat', 'mamuhay nang simple.'], 'RA 6713, Sek. 4(h)');
const stage = (d) => { for (const x of [60, 1020]) d.rectangle([x - 60, 420, x + 60, 1562], [160, 30, 45], OUT, 6); };
const yr = (m, s, over, sr, y = 1120) => (d, t, u, D) => { calPage(d, 260, 620, m, '2026', YEL); text_c(d, [690, 620], s, F(fit(d, s, 74, 540)), WHITE, 8); over(d, t, u, D); src(d, sr, y); return { fy: 1000 }; };
const S = {
  o1: (d, t) => { stage(d); trophy(d, 790, 1562, 1.5, 'AKO'); head(d, 'PARANGAL PARA KAY KAP!', 'SIYA RIN ANG HURADO!'); wd(d, 'kulot', 330, .82, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'smug', [['SINO PO ANG HURADO?', 'd', .1]], 'think'),
  o3: say('kulot', 'happy', [['AKO RIN!', 'y'], ['MAHIRAP ANG LABAN!', 'r', .45]], 'both'),
  n1: yr('ENE', 'BAWAL ANG MUKHA', (d, t, u, D) => { tarp(d, 540, 790, 560, 270, ['PROYEKTO', 'NG BAYAN'], WHITE, { f: 84 }); }, 'DILG MC 2026-006. Philstar, GMA'),
  k1: say('kulot', 'smug', [['PINAKAMABILIS MAGTANGGAL!', 'y', .1], ['KALAHATI PA LANG!', 'r', .65]], 'point', { over: d => 0 }),
  n2: yr('PEB', 'ISPIKER NA MAY PANGALAN', (d, t) => { for (let i = 0; i < 3; i++) spk(d, 270 + i * 270, 1090, .62, 'PANGALAN', t + i); }, 'COA, ayon sa Rappler at Tribune'),
  j2: scene((d) => trophy(d, 800, 1400, 1.35, 'INGAY'), 'juan', 'happy', [['PINAKAMAINGAY!', 'y', .3]], 'point'),
  k2: say('kulot', 'happy', [['KAHIT WALANG SAKSAK!', 'r', .1]], 'up'),
  n3: yr('SET', '5 TAONG TERMINO', (d, t, u, D) => { if (u > D * .5) { calPage(d, 540, 930, 'NOB', '2028', WHITE); } }, 'RA 12326. Philstar, BusinessMirror'),
  j3: scene((d) => trophy(d, 800, 1400, 1.35, 'UPO'), 'juan', 'smug', [['PINAKAMAHABANG PAG-UPO!', 'y', .3]], 'point'),
  k3: say('kulot', 'tired', [['MASAKIT NA NGA', 'd'], ['ANG PUWIT KO!', 'r', .4]], 'hip'),
  x1: scene(d => { chair(d, 800, 1562, 1.9); d.rounded_rectangle([610, 1120, 960, 1206], 26, [240, 120, 160], OUT, 6); }, 'juan', 'shock', [['MAY UNAN NA PO!', 'd', .1]], 'point'),
  x2: say('kulot', 'happy', [['REGALO KO...', 'd'], ['PARA SA AKIN!', 'y', .5]], 'both'),
  n4: yr('DIS', 'LATA AT UTANG', (d, t, u, D) => { can(d, 320, 1070, 1, '3 PIRMA'); if (u > D * .5) { card(d, 580, 800, 380, 270); text_c(d, [770, 880], 'BARANGAY', F(58), DARK, 0); text_c(d, [770, 980], 'BAKIT MAY UTANG?', F(38), RED, 0); } }, 'Philnews, Radar, Tribune (Dis 2026)'),
  j4: scene((d) => trophy(d, 800, 1400, 1.35, 'PAPEL'), 'juan', 'smug', [['PINAKAMARAMING PAPEL!', 'y', .3]], 'point'),
  k4: say('kulot', 'smug', [['ANG TROPEO...', 'd'], ['UUTANGIN MUNA!', 'r', .4]], 'think'),
  _law: lawShot(lawFn),
  j5: say('juan', 'happy', [['SIMPLE PO BA ANG TROPEO?', 'd', .15]], 'open'),
  k5: (d, t, u, D) => { stage(d); d.rounded_rectangle([380, 1400, 700, 1562], 10, [120, 80, 45], OUT, 7); text_c(d, [540, 1484], 'SIMPLE', F(66), YEL, 0); charW(d, 'kulot', 540, .72, t, { expr: 'happy', feet: 1405, arms: [150, 60, 12, -110], seed: 3 }); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + t; d.line([[540 + Math.cos(a) * 330, 960 + Math.sin(a) * 330], [540 + Math.cos(a) * 390, 960 + Math.sin(a) * 390]], YEL, 12); } chip(d, 'AKO LANG NA GINTO!', 540, 520, u - .3, YEL, DARK, 76); return { fy: 1000 }; },
  q9: endCard('ANG TOTOONG BALITA', ['2026: bawal na ang mukha ng opisyal sa', 'proyekto (Ene), mga ispiker na may', 'pangalan (Peb), 5 taong termino sa', 'barangay (Set), pamaskong lata at utang', 'ng isang barangay (Dis).'], 'Philstar, Rappler, BusinessMirror, Philnews', 'Masipag o mahiyain? Isulat sa komento!') };

run({ KEYS, topic: 'KAP HABANG BUHAY', hookTxt: ['', '', ''], KW: ['PARANGAL', 'HURADO?', 'LABAN!', 'MUKHA', 'KALAHATI', 'ISPIKER', 'PINAKAMAINGAY!', 'SAKSAK!', '2028', 'PAG-UPO!', 'PUWIT', 'UNAN', 'REGALO', 'LATA,', 'PAPEL!', 'UUTANGIN', 'GINTO!', 'KOMENTO!'],
  bgs: { o1: 'warm', o2: 'warm', o3: 'green', n1: 'navy', k1: 'green', n2: 'navy', j2: 'sky', k2: 'green', n3: 'navy', j3: 'sky', k3: 'green', x1: 'sky', x2: 'green', n4: 'navy', j4: 'sky', k4: 'green', l1: 'navy', j5: 'warm', k5: 'red', q9: 'green' }, flashes: ['o2', 'o3', 'n1', 'n2', 'n3', 'x1', 'n4', 'l1', 'k5', 'q9'], shots: S });
