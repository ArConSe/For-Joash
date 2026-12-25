// Balitang Kulot #73 "Shh, Lihim ang Resibo". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "p1", "n2", "j2", "p2", "j3", "p3", "j4", "n3", "j7", "p5", "l1", "j5", "p4", "j6", "q9"];
const lawFn = law(["Kailangan pa ring iulat sa COA", "ang ginastos sa pondong lihim,", "kahit nakasara ang sobre."], "COA-DBM-DILG-GCG-DND Joint Circular 2015-01");
const S = {
  o1: (d, t) => { card(d, 610, 850, 380, 270, [250, 240, 215]); d.line([[610, 850], [800, 1000], [990, 850]], OUT, 7); d.ellipse([755, 955, 845, 1045], RED, OUT, 6); text_c(d, [800, 1180], 'LIHIM', F(80), RED, 6); head(d, 'MAGKANO? SHH!', 'LIHIM IYAN!'); wd(d, 'tipid', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'happy', [['BAKIT KAYO BUMUBULONG?', 'd', .1]], 'think'),
  o3: say('tipid', 'smug', [['NATUTULOG ANG BILYON!', 'r', .1]], 'calm'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'AGO', '2026', YEL); text_c(d, [700, 600], 'PANUKALANG', F(70), WHITE, 8); text_c(d, [700, 690], 'BUDGET 2027', F(70), YEL, 8); if (u > D * .35) { big(d, 'P10.77B', 890, 190); } }, 'Tribune, GMA (Ago 2026)', 1080),
  j1: say('juan', 'smug', [['PARA SAAN PO?', 'd', .1]], 'open'),
  p1: say('tipid', 'shock', [['KAPAG SINABI KO,', 'd'], ['HINDI NA LIHIM!', 'r', .5]], 'both'),
  n2: info((d, t, u, D) => { for (const [x, h, y, v, c] of [[320, 420, '2026', 'P11.8B', [150, 155, 180]], [760, 383, '2027', 'P10.77B', YEL]]) { d.rectangle([x - 130, 980 - h * clamp(u * 2), x + 130, 980], c, OUT, 8); text_c(d, [x, 1035], y, F(60), WHITE, 6); if (u > .5) text_c(d, [x, 980 - h - 45], v, F(66), WHITE, 7); } if (u > D * .5) chip(d, 'BUMABA NG 8.8%', 540, 700, u - D * .5, WHITE, [40, 150, 70], 60); }, 'Tribune (Ago 11, 2026)', 1110),
  j2: say('juan', 'happy', [['PAANO NINYO NALAMAN?', 'd', .1]], 'think'),
  p2: say('tipid', 'smug', [['LIHIM DIN IYAN!', 'r', .1]], 'calm'),
  j3: say('juan', 'happy', [['HUMINGI AKO KAY NANAY', 'd'], ['NG BAONG LIHIM!', 'y', .5]], 'up'),
  p3: say('tipid', 'happy', [['ANO ANG SABI?', 'd', .1]], 'open'),
  j4: say('juan', 'tired', [['RESIBO RAW PO!', 'r', .1]], 'clasp'),
  n3: info((d, t, u, D) => { lines(d, u, D, 'PARA PATAS', ['LABAN SA KRIMEN', 'LABAN SA BANTA SA BANSA'], 500); }, 'Tribune, GMA (Ago 2026)', 960),
  j7: say('juan', 'smug', [['KAHIT PAHIWATIG LANG?', 'd', .1]], 'think'),
  p5: say('tipid', 'smug', [['TITIK L...', 'd'], ['LIHIM!', 'r', .55]], 'point'),
  j5: say('juan', 'smug', [['MAY LIHIM DIN AKO!', 'y', .1]], 'think'),
  p4: say('tipid', 'shock', [['ANO IYAN?', 'd', .1]], 'open'),
  j6: say('juan', 'tired', [['UBOS NA ANG BAON KO!', 'r', .1]], 'both'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Agosto 2026: P10.77 bilyon ang hiniling na", "pondong lihim at paniktik para sa 2027,", "mas mababa kaysa P11.8 bilyon ng 2026.", "Panukala ito noon; tingnan ang huling", "halaga sa pinirmahang budget."], "Daily Tribune, GMA (Ago 2026)", "Nanay o Tatay? Isulat sa komento!") };
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG AGOSTO 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: "SHH, LIHIM ANG RESIBO", hookTxt: ['', '', ''], KW: ["LIHIM", "BUMUBULONG?", "BILYON,", "SAMPUNG", "SAAN", "LIHIM!", "SIYAM", "BUMABA?", "DIN", "BAONG", "SABI", "RESIBO", "KRIMEN", "PAHIWATIG", "L!", "IULAT", "IYAN,", "BAON", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "j1": "warm", "p1": "green", "n2": "navy", "j2": "warm", "p2": "green", "j3": "warm", "p3": "green", "j4": "warm", "n3": "navy", "j7": "warm", "p5": "green", "l1": "navy", "j5": "warm", "p4": "green", "j6": "warm", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
