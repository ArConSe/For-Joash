// Balitang Kulot #79 "Umorder si Rizal". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "j1", "u1", "j2", "u2", "n3", "j3", "u3", "l1", "j4", "u4", "q9"];
const lawFn = law(["Hindi basta makakansela ang", "inorder na bayad na, o ang", "pagkaing nasa daan na."], "RA 11967 (Internet Transactions Act)");
const S = {
  o1: (d, t) => { motor(d, 800, 1500, 1, t); head(d, 'PARA KAY JOSE RIZAL!', 'SINO ANG MAGBABAYAD?'); wd(d, 'tsuper', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'shock', [['MATAGAL NA SIYANG PATAY!', 'r', .1]], 'both'),
  o3: say('tsuper', 'shock', [['SINO ANG MAGBABAYAD?', 'r', .4]], 'open'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'DIS', '2026', YEL); text_c(d, [700, 600], 'PANUKALA', F(82), WHITE, 8); text_c(d, [700, 690], 'SA SENADO', F(82), YEL, 8); if (u > D * .55) stamp(d, 'BAWAL ANG PEKENG ORDER', 540, 930, u - D * .55, -8, RED, 70); }, 'GMA, Manila Times (Dis 2026)', 1090),
  n2: info((d, t, u, D) => { lines(d, u, D, 'KAPAG KINANSELA', ['ANG UMORDER ANG BABAYAD', 'PATUNAYAN KUNG SINO KA'], 500); }, 'Manila Times, GMA (Dis 2026)', 960),
  j1: say('juan', 'smug', [['ID PARA SA LUGAW?', 'd', .1]], 'think'),
  u1: say('tsuper', 'happy', [['TATLONG KOPYA!', 'g'], ['HIWALAY ANG SABAW!', 'y', .5]], 'up'),
  j2: say('juan', 'happy', [['KUNG NAGBAGO ANG ISIP KO?', 'd', .1]], 'open'),
  u2: say('tsuper', 'angry', [['ISIP LANG!', 'd'], ['HUWAG ANG TIRAHAN!', 'r', .5]], 'point'),
  n3: info((d, t, u, D) => { calPage(d, 540, 610, '2022', 'PUMASA', YEL); text_c(d, [540, 830], 'SA SENADO', F(80), WHITE, 8); if (u > D * .65) stamp(d, 'HINDI NAGING BATAS', 540, 970, u - D * .65, -6, RED, 80); }, 'Inquirer, MB (Ene 2022)', 1100),
  j3: say('juan', 'happy', [['ANO ANG NANGYARI?', 'd', .1]], 'open'),
  u3: say('tsuper', 'smug', [['KINANSELA RIN!', 'r'], ['WALANG NAGBAYAD!', 'y', .5]], 'both'),
  j4: say('juan', 'happy', [['AKO NA SI RIZAL!', 'g', .4]], 'up'),
  u4: say('tsuper', 'smug', [['NASAAN ANG BIGOTE MO?', 'r', .3]], 'point'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Disyembre 2026: inihain sa Senado ang", "panukala laban sa pekeng order: dapat", "patunayan kung sino ang umorder. Hindi pa", "ito batas. Noong 2022, may pumasa ring", "ganito sa Senado, hindi naging batas."], "GMA, Manila Times (Dis 2026), Inquirer (2022)", "Totoo o palayaw? Isulat sa komento!") };
run({ KEYS, topic: "UMORDER SI RIZAL", hookTxt: ['', '', ''], KW: ["RIZAL!", "PATAY!", "MAGBABAYAD?", "PEKENG", "KINANSELA", "LUGAW?", "SABAW!", "ISIP", "TIRAHAN!", "BATAS.", "NANGYARI", "NAGBAYAD!", "MAKAKANSELA", "RIZAL!", "BIGOTE", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "n2": "navy", "j1": "warm", "u1": "green", "j2": "warm", "u2": "green", "n3": "navy", "j3": "warm", "u3": "green", "l1": "navy", "j4": "warm", "u4": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
