// Balitang Kulot #69 "Puwedeng Bumoto, Bawal Tumagay". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "x1", "j1", "u1", "j2", "u2", "n2", "d1", "j3", "n3", "l1", "j4", "d2", "x2", "j5", "q9"];
const lawFn = law(["Tsuper ng pampublikong", "sasakyan: bawal ang kahit", "katiting na alak habang", "nagmamaneho."], "RA 10586 at mga patakaran nito");
const S = {
  o1: (d, t) => { card(d, 590, 760, 200, 300); text_c(d, [690, 820], 'BALOTA', F(44), DARK, 0); d.ellipse([640, 870, 740, 970], [90, 210, 120], OUT, 6); d.line([[665, 920], [685, 945], [718, 895]], WHITE, 12); bote(d, 920, 1080, .95); d.line([[830, 760], [1010, 1080]], RED, 18); head(d, 'PUWEDENG BUMOTO!', 'BAWAL TUMAGAY!'); wd(d, 'juan', 300, .82, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 0 }); return { fy: 1000 }; },
  o2: say('usok', 'happy', [['PUWEDE KA NANG BUMOTO!', 'g', .1]], 'up'),
  o3: say('usok', 'smug', [['ANG SERBESA...', 'd'], ['PAG-ISIPAN MO MUNA!', 'r', .5]], 'point'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'DIS 7', '2026', YEL); text_c(d, [700, 600], 'KONSEHO', F(82), WHITE, 8); text_c(d, [700, 690], 'NG BAGUIO', F(82), YEL, 8); text_c(d, [330, 920], '18', F(210), [150, 155, 180], 10); if (u > D * .5) { d.line([[230, 990], [430, 850]], RED, 18); text_c(d, [760, 920], '21', F(250), YEL, 12); d.line([[470, 920], [590, 920]], YEL, 16); d.polygon([[590, 885], [630, 920], [590, 955]], YEL); } }, 'Inquirer, Manila Times (Dis 2026)', 1090),
  x1: say('juan', 'shock', [['3 TAON PA!', 'r'], ['PANIS NA ANG PULUTAN!', 'y', .45]], 'both'),
  j1: say('juan', 'smug', [['PUMILI NG PANGULO?', 'd', .1]], 'think'),
  u1: say('usok', 'happy', [['PUWEDE!', 'g']], 'both'),
  j2: say('juan', 'happy', [['UMINOM PAGKATAPOS?', 'd', .1]], 'open'),
  u2: say('usok', 'smug', [['DOON KA PIPIGILAN!', 'r', .1]], 'hip'),
  n2: info((d, t, u, D) => { d.ellipse([310, 500, 770, 960], WHITE, OUT, 12); d.line([[540, 730], [540, 560]], OUT, 16); d.line([[540, 730], [680, 730]], RED, 18); d.ellipse([520, 710, 560, 750], OUT); text_c(d, [540, 1030], 'HANGGANG 3 AM', F(82), YEL, 8); }, 'Inquirer, Astig (Dis 2026)', 1100),
  d1: say('don', 'shock', [['KAGIGISING KO LANG NOON!', 'r', .2]], 'both'),
  j3: say('juan', 'smug', [['UMAGA NA PO IYON!', 'd', .3]], 'point'),
  n3: info((d, t, u, D) => { lines(d, u, D, 'ANG DAHILAN', ['KALUSUGAN NG KABATAAN', 'DATING PATAKARAN: 1987 PA'], 520); }, 'Manila Times, Astig (Dis 2026)', 960),
  j4: say('juan', 'tired', [['ANO ANG IINUMIN KO?', 'd', .1]], 'open'),
  d2: say('don', 'happy', [['KAPE, IHO!', 'g'], ['PERO MAY BUWIS NA RAW!', 'r', .4]], 'up'),
  x2: say('juan', 'shock', [['PATI PO KAPE?!', 'r'], ['ANO PA ANG LIBRE?', 'd', .5]], 'both'),
  j5: say('juan', 'smug', [['TUBIG NA LANG!', 'b'], ['BAKA MAY EDAD NA RIN IYAN!', 'r', .45]], 'think'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Disyembre 7, 2026: ipinasa ng konseho ng", "Baguio ang patakarang 21 taong gulang", "ang pinakamababang edad sa pag-inom, at", "hanggang 3 AM ang mga inuman. Biro lang", "ang buwis sa kape."], "Inquirer, Manila Times (Dis 2026)", "18 o 21? Isulat sa komento!") };
run({ KEYS, topic: "PUWEDENG BUMOTO, BAWAL TUMAGAY", hookTxt: ['', '', ''], KW: ["MATANDA", "BUMOTO!", "SERBESA,", "DALAWAMPU'T", "PULUTAN!", "PANGULO,", "PUWEDE!", "RESULTA?", "PIPIGILAN!", "ALAS", "KAGIGISING", "UMAGA", "KALUSUGAN", "IINUMIN", "KAPE,", "LIBRE?", "TUBIG", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "green", "o3": "green", "n1": "navy", "x1": "warm", "j1": "warm", "u1": "green", "j2": "warm", "u2": "green", "n2": "navy", "d1": "red", "j3": "warm", "n3": "navy", "l1": "navy", "j4": "warm", "d2": "red", "x2": "warm", "j5": "warm", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
