// Balitang Kulot #80 "Bagong Sako, Lumang Bigas". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "d1", "j2", "d2", "j5", "d5", "n2", "j3", "d3", "n3", "l1", "j4", "d4", "q9"];
const lawFn = law(["Bawal ang mapanlinlang na", "tatak. Karapatan mong malaman", "kung ano ang binibili mo."], "RA 7394 (Consumer Act of the Philippines)");
const S = {
  o1: (d, t) => { d.rounded_rectangle([640, 1130, 940, 1562], 50, YEL, OUT, 9); text_c(d, [790, 1290], 'BIGAS', F(64), DARK, 0); text_c(d, [790, 1400], 'MAHAL!', F(56), RED, 0); head(d, 'BAGONG SAKO!', 'BAGONG PRESYO!'); wd(d, 'don', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'happy', [['E ANG BIGAS PO?', 'd', .1]], 'think'),
  o3: say('don', 'smug', [['DATI PA IYAN!', 'd'], ['MAY KARANASAN NA!', 'r', .5]], 'open'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'DIS 22', '2026', YEL); text_c(d, [700, 640], 'PALENGKE', F(92), WHITE, 9); for (const [x, c, l] of [[320, [215, 200, 170], 'DATI'], [760, YEL, 'MAHAL']]) { d.rounded_rectangle([x - 120, 780, x + 120, 970], 40, c, OUT, 8); text_c(d, [x, 875], l, F(56), DARK, 0); } d.line([[460, 875], [600, 875]], WHITE, 16); d.polygon([[600, 840], [640, 875], [600, 910]], WHITE); if (u > D * .75) stamp(d, 'IPINASARA', 540, 1040, u - D * .75, -8, RED, 110); }, 'Manila Bulletin, GMA (Dis 22, 2026)', 1130),
  j1: say('juan', 'shock', [['DAHIL SA SAKO?', 'r', .3]], 'both'),
  d1: say('don', 'smug', [['DAMIT IYAN!', 'd'], ['NAKA-AMERIKANA, MAHAL!', 'r', .45]], 'hip'),
  j2: say('juan', 'smug', [['KAYO PO, MAGKANO?', 'd', .1]], 'think'),
  d2: say('don', 'happy', [['MAS MAHAL!', 'g'], ['INANGKAT ANG KURBATA!', 'y', .45]], 'up'),
  j5: say('juan', 'happy', [['KUNG WALANG SAKO?', 'd', .1]], 'open'),
  d5: say('don', 'shock', [['WALANG DAMIT?', 'd'], ['MAY MULTA!', 'r', .55]], 'both'),
  n2: info((d, t, u, D) => { lines(d, u, D, 'BABALA NG LUNGSOD', ['BAWAL ANG MANLINLANG', 'MAY KASO ANG LALABAG'], 500); }, 'Manila Bulletin (Dis 22, 2026)', 960),
  j3: say('juan', 'tired', [['LUMA ANG DAMIT KO!', 'd'], ['MAY BAWAS BA?', 'y', .55]], 'open'),
  d3: say('don', 'happy', [['KALAHATI!', 'g'], ['MAY LIBRENG BUKBOK!', 'r', .4]], 'up'),
  n3: info((d, t, u, D) => { lines(d, u, D, 'PARA PATAS', ['ISANG PUWESTO LANG ITO', 'MARAMI ANG TAPAT'], 500); }, 'Manila Bulletin, GMA (Dis 2026)', 960),
  j4: act('juan', 270, .76, 'smug', 'point', (d, t) => { d.ellipse([600, 1200, 1010, 1330], [250, 245, 230], OUT, 9); d.ellipse([650, 1215, 960, 1300], YEL, OUT, 6); d.polygon([[700, 1240], [760, 1140], [860, 1130], [910, 1240]], [120, 75, 40], OUT, 7); }, [['MAMAHALING TUTONG!', 'y', .2]]),
  d4: say('don', 'happy', [['NEGOSYANTE KA NA!', 'g', .1]], 'both'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Disyembre 22, 2026: ipinasara ang isang", "puwesto sa palengke sa Maynila matapos", "mahuling inililipat ang bigas sa sakong", "may mas mahal na tatak."], "Manila Bulletin, GMA (Dis 22, 2026)", "Amoy o presyo? Isulat sa komento!") };
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG DISYEMBRE 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: "BAGONG SAKO, LUMANG BIGAS", hookTxt: ['', '', ''], KW: ["PRESYO!", "BIGAS", "KARANASAN", "SAKONG", "SAKO?", "AMERIKANA,", "MAGKANO?", "KURBATA", "SAKO?", "DAMIT?", "KASO", "BAWAS", "BUKBOK!", "TAPAT.", "TATAK.", "TUTONG", "NEGOSYANTE", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "red", "n1": "navy", "j1": "warm", "d1": "red", "j2": "warm", "d2": "red", "j5": "warm", "d5": "red", "n2": "navy", "j3": "warm", "d3": "red", "n3": "navy", "l1": "navy", "j4": "sky", "d4": "red", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
