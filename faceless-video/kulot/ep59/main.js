// Balitang Kulot #59 "Asul na Pasaporte". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "x1", "n2", "j1", "p1", "j2", "p2", "j3", "n3", "j4", "p3", "l1", "j5", "p4", "q9"];
const lawFn = law(["Pag-aari ng gobyerno ang", "pasaporte. DFA lang ang", "puwedeng kumumpiska nito."], "RA 11983 (New Philippine Passport Act)");
const S = {
  o1: (d, t) => { card(d, 580, 700, 420, 640, [240, 245, 255]); text_c(d, [790, 760], 'PAALALA!', F(70), RED, 0); passport(d, 790, 1030, .95, [45, 75, 150], 'PASAPORTE', 1); head(d, 'HETO ANG PASAPORTE!', 'KANINONG BANSA?'); wd(d, 'tipid', 290, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'shock', [['KANINONG BANSA IYAN?', 'r', .1]], 'point'),
  o3: say('tipid', 'smug', [['ATIN, IHO!', 'g'], ['ASUL LANG NGAYON!', 'b', .4]], 'both'),
  n1: info((d, t, u, D) => { passport(d, 540, 760, 1.25, [45, 75, 150], 'PASAPORTE', 1); if (u > D * .5) chip(d, 'ASUL?', 220, 640, u - D * .5, WHITE, RED, 60); if (u > D * .8) chip(d, 'SAGISAG?', 860, 800, u - D * .8, WHITE, RED, 54); }, 'Paglalarawan. Interaksyon, Philnews, Radar (Dis 2026)'),
  x1: say('juan', 'shock', [['KAYA AYAW PAPASUKIN!', 'd', .1], ['MALI ANG KULAY KO!', 'r', .6]], 'open'),
  n2: info((d, t, u, D) => { passport(d, 300, 760, 1.1, [125, 30, 45]); text_c(d, [300, 1055], 'KARANIWAN', F(56), WHITE, 6); if (u > D * .5) { passport(d, 780, 760, 1.1, [45, 75, 150]); text_c(d, [780, 1055], 'DIPLOMATIKO', F(56), WHITE, 6); } }, 'Interaksyon (Dis 14, 2026)', 1130),
  j1: say('juan', 'happy', [['DIPLOMATIKO NA AKO!', 'b', .1]], 'both'),
  p1: say('tipid', 'smug', [['SA PASKIL LANG!', 'r', .3]], 'point'),
  j2: say('juan', 'smug', [['SINO ANG GUMUHIT?', 'd', .1]], 'think'),
  p2: say('tipid', 'happy', [['IYONG PINAKAMURA!', 'y', .1]], 'up'),
  j3: say('juan', 'tired', [['HALATA NGA PO!', 'r', .1]], 'calm'),
  n3: info((d, t, u, D) => { d.rounded_rectangle([370, 560, 710, 860], 40, [170, 180, 195], OUT, 9); for (const k of [460, 620]) d.ellipse([k - 38, 640, k + 38, 716], [120, 255, 140], OUT, 6); d.rectangle([440, 770, 640, 800], DARK); d.line([[540, 560], [540, 490]], OUT, 10); d.ellipse([518, 460, 562, 504], RED, OUT, 5); text_c(d, [800, 640], '?', F(200), YEL, 10); if (u > D * .55) chip(d, 'WALA PANG KUMPIRMASYON', 540, 970, u - D * .55, WHITE, RED, 60); }, 'Interaksyon, Radar (Dis 2026)', 1080),
  j4: say('juan', 'smug', [['HINDI PA NAKALALABAS', 'd', .1], ['NG BANSA!', 'r', .7]], 'think'),
  p3: say('tipid', 'happy', [['HINDI RIN NAKAPAPASOK!', 'y', .1]], 'open'),
  j5: act('juan', 280, .8, 'shock', 'point', (d, t) => { card(d, 620, 760, 340, 430); d.rectangle([650, 790, 930, 1070], [200, 225, 245], OUT, 5); d.ellipse([725, 850, 855, 990], [205, 150, 105], OUT, 6); d.chord([715, 830, 865, 930], 180, 360, DARK, OUT, 5); d.line([[765, 920], [785, 920]], OUT, 6); d.line([[800, 920], [820, 920]], OUT, 6); d.line([[770, 965], [810, 958]], OUT, 5); text_c(d, [790, 1130], 'JUAN', F(60), DARK, 0); }, [['E ANG MUKHA KO?', 'r', .5]]),
  p4: say('tipid', 'smug', [['SA IYO NA IYAN!', 'g'], ['WALANG UMAANGKIN!', 'r', .5]], 'point'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Disyembre 2026: pinuna ang paskil ng", "eTravel sa paliparan dahil asul ang", "pasaporte at iba ang sagisag. Maroon ang", "karaniwang pasaporte; asul ang sa", "diplomatiko."], "Interaksyon, Philnews, Radar (Dis 2026)", "Maayos ba ang larawan mo? Isulat sa komento!") };
run({ KEYS, topic: "ASUL NA PASAPORTE", hookTxt: ['', '', ''], KW: ["PASAPORTE!", "BANSA", "ASUL", "MAROON", "PAPASUKIN!", "DIPLOMATIKO", "PASKIL", "PINAKAMURA!", "HALATA", "KUMPIRMASYON.", "NAKALALABAS", "NAKAPAPASOK,", "MUKHA", "UMAANGKIN!", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "x1": "warm", "n2": "navy", "j1": "warm", "p1": "green", "j2": "warm", "p2": "green", "j3": "warm", "n3": "navy", "j4": "warm", "p3": "green", "l1": "navy", "j5": "sky", "p4": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
