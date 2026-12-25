// Balitang Kulot #53 "Isang Lata, Tatlong Pirma". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "a1", "j2", "a2", "j3", "x1", "n2", "j4", "a3", "j5", "l1", "j6", "a4", "q9"];
const lawFn = law(['Kunin lang ang impormasyong', 'kailangan at akma sa layunin.', 'Huwag sosobra.'], 'RA 10173, Sek. 11 (Data Privacy Act)');
const S = {
  o1: (d, t) => { deskW(d, 760, 'PAMASKO'); can(d, 760, 1295, .95); head(d, 'ISANG LATA NG KARNE', 'TATLONG PIRMA MUNA!'); wd(d, 'antok', 270, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'shock', [['UTANG PO BA IYAN', 'd'], ['O PASKO?', 'r', .55]], 'open'),
  o3: say('antok', 'smug', [['PASKO, IHO!', 'g'], ['MAY KONTRATA LANG!', 'r', .45]], 'point'),
  n1: (d, t, u, D) => { can(d, 540, 760, .9); ['VALID ID', 'KOPYA: HARAP AT LIKOD', '3 PIRMA', 'PATUNAY NA BOTANTE'].forEach((s, i) => { if (u > D * (.45 + i * .13)) { card(d, 150, 800 + i * 96, 780, 82, i % 2 ? YEL : WHITE); text_c(d, [540, 842 + i * 96], s, F(48), DARK, 0); } }); src(d, 'Philnews, Radar (Dis 2026)', 440); return { fy: 1000 }; },
  j1: scene((d, t) => { for (let i = 0; i < 9; i++) d.rectangle([650 + (i % 2) * 14, 1500 - i * 58, 950 + (i % 2) * 14, 1552 - i * 58], WHITE, OUT, 5); can(d, 810, 1030, .5); }, 'juan', 'shock', [['MAS MARAMING PAPEL', 'd', .1], ['KAYSA SA KARNE!', 'r', .6]], 'point'),
  a1: say('antok', 'smug', [['MASUSTANSIYA!', 'y'], ['SA TALA!', 'g', .6]], 'both'),
  j2: say('juan', 'happy', [['MAGKANO ANG PAKOPYA?', 'd', .1]], 'think'),
  a2: say('antok', 'happy', [['P5 ANG ISA!', 'y', .1]], 'up'),
  j3: scene((d, t) => { can(d, 800, 1250, 1); for (let i = 0; i < 6; i++) coin(d, 690 + i * 44, 1320 + (i % 2) * 40, 40, 'P5'); }, 'juan', 'tired', [['MAKAKABILI NA AKO', 'd', .15], ['NG SARILI KONG LATA!', 'r', .55]], 'point'),
  x1: say('antok', 'smug', [['BUMILI KA!', 'd'], ['3 PIRMA RIN SA RESIBO!', 'r', .35]], 'point'),
  n2: (d, t, u, D) => { for (let i = 0; i < 5; i++) folk(d, 130 + i * 205, 1580, 1.5, i, t); card(d, 110, 500, 860, 190); text_c(d, [540, 560], 'BAKIT KAILANGANG BOTANTE', F(54), DARK, 0); text_c(d, [540, 635], 'PARA SA ISANG LATA?', F(64), RED, 0); src(d, 'Paglalarawan ng mga puna sa internet. Philnews', 740); can(d, 540, 1060, .8); return { fy: 1000 }; },
  j4: say('juan', 'tired', [['ANG PUSA KO PO,', 'd'], ['HINDI BOTANTE!', 'r', .3], ['GUTOM DIN!', 'y', .7]], 'open'),
  a3: say('antok', 'shock', [['MAY ID BA ANG PUSA?', 'd', .1]], 'think'),
  j5: say('juan', 'happy', [['WALA PO!', 'd'], ['PERO MAY 3 KALMOT!', 'y', .4]], 'both', { over: (d, t, u, D) => { if (u > D * .45) for (let i = 0; i < 3; i++) d.line([[800 + i * 50, 620], [760 + i * 50, 820]], RED, 16); } }),
  _law: lawShot(lawFn),
  j6: say('juan', 'smug', [['KAILANGAN BA', 'd'], ['ANG 3 PIRMA?', 'r', .5]], 'think'),
  a4: (d, t, u, D) => { can(d, 780, 1250, 1.2, 'PIRMA 1'); if (u > D * .4) { chip(d, 'PIRMA 2: TAKIP', 780, 840, u - D * .4, WHITE, RED, 44); } if (u > D * .7) chip(d, 'PIRMA 3: SUSI', 780, 1450, u - D * .7, WHITE, RED, 44); wd(d, 'antok', 270, .8, t, { expr: 'happy', look: [.8, 0], arms: [30, 90, 12, 8], seed: 3 }); chip(d, 'LATA, TAKIP, SUSI!', 540, 560, u - .1, YEL, DARK, 76); return { fy: 1000 }; },
  q9: endCard('ANG TOTOONG BALITA', ['Disyembre 2026: sa pamaskong lata ng', 'karne ng isang lalawigan, hiningi raw ang', 'ID, mga kopya na may tatlong pirma, at', 'patunay na botante. Umani ito ng puna', 'sa internet.'], 'Philnews, Radar (Dis 2026)', 'Pipila ka ba? Isulat sa komento!') };

for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG DISYEMBRE 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: 'ISANG LATA, TATLONG PIRMA', hookTxt: ['', '', ''], KW: ['LATA', 'UTANG', 'KONTRATA', 'PIRMA,', 'BOTANTE.', 'PAPEL', 'MASUSTANSIYA,', 'PAKOPYA?', 'LIMANG', 'SARILI', 'RESIBO!', 'PUSA', 'KALMOT!', 'SUSI!', 'KOMENTO!'],
  bgs: { o1: 'sky', o2: 'warm', o3: 'green', n1: 'navy', j1: 'sky', a1: 'green', j2: 'warm', a2: 'green', j3: 'sky', x1: 'green', n2: 'navy', j4: 'warm', a3: 'green', j5: 'red', l1: 'navy', j6: 'warm', a4: 'sky', q9: 'green' }, flashes: ['o2', 'o3', 'n1', 'j1', 'j3', 'n2', 'j5', 'l1', 'a4', 'q9'], shots: S });
