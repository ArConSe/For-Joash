// Balitang Kulot #77 "Nawawala". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "n2", "u1", "n3", "j2", "n4", "u2", "j6", "u4", "n5", "j3", "l1", "j4", "u3", "j5", "q9"];
const lawFn = law(["Hindi kailangang maghintay ng", "24 oras. Iulat agad sa pulis", "ang taong nawawala."], "Mga patakaran ng PNP");
const S = {
  o1: (d, t) => { card(d, 610, 850, 380, 470); text_c(d, [800, 910], 'NAWAWALA', F(58), RED, 0); d.rectangle([680, 960, 920, 1180], [200, 205, 215], OUT, 6); text_c(d, [800, 1070], '?', F(170), DARK, 0); text_c(d, [800, 1250], 'x 5', F(70), DARK, 0); head(d, 'LIMA ANG NAWAWALA!', 'PATI ANG NAGHAHANAP!'); wd(d, 'usok', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'happy', [['NAKITA NA PO BA?', 'd', .1]], 'open'),
  o3: say('usok', 'shock', [['PATI ANG NAGHAHANAP!', 'r', .1]], 'both'),
  n1: info((d, t, u, D) => { text_c(d, [540, 480], 'UNA: SILID-ARALAN', F(76), WHITE, 8); big(d, '143,543', 800, 190); }, 'DepEd, ayon sa Philstar (Hul 2026)', 1010),
  j1: act('juan', 270, .76, 'happy', 'point', (d, t) => { puno(d, 800, 1562, t); chair(d, 660, 1562, .6); }, [['SA ILALIM NG MANGGA!', 'g', .2]]),
  n2: info((d, t, u, D) => { text_c(d, [540, 480], 'IKALAWA: KOMPYUTER', F(72), WHITE, 8); pc(d, 330, 1020, .85, '?', [235, 238, 245], 0, t); pc(d, 750, 1020, .85, '?', [235, 238, 245], 1, t); }, 'Daily Tribune (Okt 2026)', 1120),
  u1: say('usok', 'smug', [['HINDI NILA MABILANG!', 'r', .3]], 'open'),
  n3: info((d, t, u, D) => { text_c(d, [540, 480], 'IKATLO: SAKSI', F(84), WHITE, 8); d.polygon([[430, 560], [650, 560], [680, 1000], [400, 1000]], [70, 170, 90], OUT, 9); text_c(d, [540, 740], 'SITSIRYA', F(46), WHITE, 6); text_c(d, [540, 880], '?', F(120), YEL, 8); }, 'Philstar, Inquirer (2026)', 1080),
  j2: say('juan', 'smug', [['SA TINDAHAN PO?', 'y', .3]], 'think'),
  n4: info((d, t, u, D) => { text_c(d, [540, 480], 'IKAAPAT: ANG SUSUNDUIN', F(66), WHITE, 8); d.rectangle([360, 560, 720, 1040], [120, 80, 50], OUT, 10); d.rectangle([400, 600, 680, 1040], [30, 30, 45], OUT, 6); text_c(d, [540, 820], '?', F(220), YEL, 10); }, 'Philstar, MB (Abr 2026)', 1110),
  u2: say('usok', 'happy', [['MAY NAKITA KAMI!', 'g'], ['MAGNETO!', 'y', .6]], 'up'),
  j6: say('juan', 'happy', [['MAY PABUYA PO BA?', 'd', .1]], 'open'),
  u4: say('usok', 'smug', [['MAYROON!', 'g'], ['NAWAWALA RIN!', 'r', .45]], 'both'),
  n5: info((d, t, u, D) => { text_c(d, [540, 480], 'IKALIMA: ANG DETALYE', F(70), WHITE, 8); card(d, 300, 600, 480, 330, [250, 240, 215]); d.line([[300, 600], [540, 790], [780, 600]], OUT, 7); d.ellipse([490, 740, 590, 840], RED, OUT, 6); text_c(d, [540, 990], 'LIHIM', F(80), RED, 7); }, 'Tribune, GMA (Ago 2026)', 1090),
  j3: say('juan', 'smug', [['HINDI NAWAWALA!', 'd'], ['NAGTATAGO!', 'r', .55]], 'point'),
  j4: say('juan', 'tired', [['MANIPIS, KAYUMANGGI,', 'd', .3], ['WALANG LAMAN!', 'r', .7]], 'clasp'),
  u3: say('usok', 'shock', [['TAO BA IYAN?', 'd', .1]], 'open'),
  j5: act('juan', 270, .76, 'tired', 'point', (d, t) => { d.rounded_rectangle([620, 850, 980, 1110], 24, [130, 85, 50], OUT, 9); d.line([[620, 930], [980, 930]], OUT, 6); d.rounded_rectangle([900, 950, 1000, 1020], 16, [100, 62, 36], OUT, 6); text_c(d, [780, 1035], 'P0', F(76), YEL, 7); }, [['PITAKA KO PO!', 'r', .05]]),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Balik-tanaw sa mga balita ng 2026: kulang na", "silid-aralan (Hun), gamit ng PSA (Okt),", "saksing walang tala (Set), biyaheng Europa", "(Abr), at P10.77B na pondong lihim (Ago)."], "Philstar, Tribune, Inquirer, MB, GMA", "Gamit o pag-ibig? Isulat sa komento!") };
run({ KEYS, topic: "NAWAWALA", hookTxt: ['', '', ''], KW: ["NAWAWALA!", "NAKITA", "NAGHAHANAP,", "SILID-ARALAN.", "MANGGA!", "KOMPYUTER", "MABILANG!", "SAKSING", "TINDAHAN?", "SUSUNDUIN", "MAGNETO!", "PABUYA", "RIN!", "LIHIM.", "NAGTATAGO!", "PULIS", "MANIPIS,", "TAO", "PITAKA", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "j1": "sky", "n2": "navy", "u1": "green", "n3": "navy", "j2": "warm", "n4": "navy", "u2": "green", "j6": "warm", "u4": "green", "n5": "navy", "j3": "warm", "l1": "navy", "j4": "warm", "u3": "green", "j5": "sky", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "n4", "n5", "l1", "q9"], shots: S });
