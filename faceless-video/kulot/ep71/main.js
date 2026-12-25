// Balitang Kulot #71 "Sino ang Nagbayad sa Nawala". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "j1", "t1", "j2", "t2", "n3", "j3", "t3", "l1", "j4", "t4", "q9"];
const lawFn = law(["Pagnanakaw ng kuryente:", "kulong na 6 hanggang 12 taon,", "o multang P10,000 hanggang", "P20,000, o pareho."], "RA 7832, Sek. 7");
const S = {
  o1: (d, t) => { resibo(d, 790, 1030, .95, 'RESIBO', ['Nagamit', 'NAWALA', 'Buwis']); head(d, 'NAWALA ANG KURYENTE!', 'TAYO ANG NAGBAYAD!'); wd(d, 'juan', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('itay', 'smug', [['SA ILALIM NG KAMA!', 'y', .1]], 'point'),
  o3: say('juan', 'shock', [['NASA RESIBO PO!', 'd'], ['TAYO ANG NAGBAYAD!', 'r', .4]], 'both'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'HULYO', '2026', YEL); text_c(d, [700, 600], 'HILING SA', F(74), WHITE, 8); text_c(d, [700, 690], 'KONGRESO', F(82), YEL, 8); if (u > D * .45) stamp(d, 'ALISIN ANG SINGIL', 540, 930, u - D * .45, -8, RED, 84); }, 'Inquirer, Philstar, MB (Hul 27, 2026)', 1090),
  n2: info((d, t, u, D) => { d.line([[110, 640], [540, 720], [970, 640]], OUT, 14); for (const x of [110, 970]) { d.rectangle([x - 14, 520, x + 14, 1050], [130, 90, 60], OUT, 6); d.rectangle([x - 70, 600, x + 70, 625], [130, 90, 60], OUT, 6); } for (let i = 0; i < 4; i++) { const y = 740 + ((t * 170 + i * 80) % 300); d.polygon([[540, y], [512, y + 44], [536, y + 40], [524, y + 82], [566, y + 28], [542, y + 32]], YEL, OUT, 4); } chip(d, 'MGA 5% NG BAYARIN', 540, 520, u - D * .6, WHITE, RED, 60); }, 'Meralco, ayon sa GMA (Hul 2026)', 1110),
  j1: say('juan', 'shock', [['HINDI KO GINAMIT!', 'd'], ['AKO ANG NAGBAYAD?', 'r', .45]], 'open'),
  t1: say('itay', 'smug', [['PARANG KASAL NG PINSAN!', 'd'], ['HINDI IMBITADO, MAY AMBAG!', 'r', .5]], 'both'),
  j2: say('juan', 'happy', [['SINO PO ANG NAGNAKAW?', 'd', .1]], 'think'),
  t2: say('itay', 'shock', [['HUWAG KANG TITINGIN!', 'r', .1]], 'calm'),
  n3: info((d, t, u, D) => { lines(d, u, D, 'ANG PANUKALA', ['PUMASA NA SA KAMARA', 'ABANGAN ANG SENADO'], 500); }, 'Unbox, Inquirer, Philstar (2026)', 960),
  j3: say('juan', 'smug', [['MAWAWALA ANG NAWAWALA?', 'd', .1]], 'open'),
  t3: say('itay', 'tired', [['KUNG HINDI MAWAWALA', 'd'], ['ANG PANUKALA!', 'r', .5]], 'clasp'),
  j4: act('juan', 270, .76, 'happy', 'point', (d, t) => { d.rectangle([750, 1080, 830, 1420], [250, 245, 225], OUT, 7); d.ellipse([755, 960 + 6 * Math.sin(t * 9), 825, 1076], ORANGE, OUT, 6); d.ellipse([775, 1000, 805, 1070], YEL); d.ellipse([690, 1405, 890, 1460], [190, 190, 200], OUT, 6); }, [['MAGKANDILA NA LANG!', 'y', .4]]),
  t4: say('itay', 'happy', [['ROMANTIKO NA', 'g'], ['ANG PAGTITIPID!', 'r', .5]], 'up'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Hulyo 27, 2026: hiniling ng Pangulo na", "alisin ang singil sa system loss. May", "panukalang pumasa na sa Kamara; tingnan", "ang lagay nito sa Senado. Mga 5% ito ng", "bayarin, ayon sa Meralco."], "Inquirer, Philstar, GMA, Manila Bulletin", "Mababa o nakakakuryente? Isulat sa komento!") };
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG HULYO 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: "SINO ANG NAGBAYAD SA NAWALA", hookTxt: ['', '', ''], KW: ["NAWAWALA", "KAMA!", "TAYO", "KONGRESO", "NINAKAW,", "PORSIYENTO", "GINAMIT,", "KASAL", "AMBAG", "NAGNAKAW?", "KAPITBAHAY!", "KAMARA.", "NAWAWALA?", "PANUKALA!", "PATAGONG", "PUSO!", "ROMANTIKO", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "green", "o3": "warm", "n1": "navy", "n2": "navy", "j1": "warm", "t1": "green", "j2": "warm", "t2": "green", "n3": "navy", "j3": "warm", "t3": "green", "l1": "navy", "j4": "sky", "t4": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
