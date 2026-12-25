// Balitang Kulot #67 "Ospital ni Lolo, Pagdating ng Panahon". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "j1", "p1", "t1", "p2", "j2", "t2", "n3", "l1", "t3", "j3", "q9"];
const lawFn = law(["20% bawas ng nakatatanda sa", "gamot, kainan at pamasahe.", "Wala pang VAT. Ipakita", "ang ID."], "RA 9994 (Expanded Senior Citizens Act)");
const S = {
  o1: (d, t) => { d.rectangle([560, 900, 1040, 1562], [245, 235, 200], OUT, 8); text_c(d, [800, 1000], 'DITO ITATAYO', F(58), DARK, 0); text_c(d, [800, 1080], 'ANG OSPITAL', F(58), RED, 0); d.polygon([[740, 1562], [800, 1420], [860, 1562]], [150, 110, 70], OUT, 6); head(d, 'MAY OSPITAL NA!', '5 HANGGANG 7 TAON PA!'); wd(d, 'tipid', 280, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('itay', 'happy', [['SAAN ANG PASUKAN?', 'g', .3]], 'both'),
  o3: say('tipid', 'smug', [['5 HANGGANG 7 TAON PA!', 'r', .1]], 'calm'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'SET 29', '2026', YEL); text_c(d, [700, 640], 'SENADO', F(100), WHITE, 9); if (u > D * .35) stamp(d, 'PINAGTIBAY', 540, 900, u - D * .35, -8, [100, 230, 140], 110); }, 'GMA (Set 29, 2026)', 1080),
  n2: info((d, t, u, D) => { ospital(d, 540, 1080, 1.05, clamp(u / (D * .75))); chip(d, '5 HANGGANG 7 TAON', 540, 480, u - D * .4, YEL, DARK, 74); }, 'GMA (Set 29, 2026)', 1120),
  j1: say('juan', 'happy', [['BATA PA PO AKO!', 'g'], ['AABOT KAYA AKO?', 'd', .45]], 'up'),
  p1: say('tipid', 'smug', [['TAMANG-TAMA!', 'g'], ['LOLO KA NA NOON!', 'r', .45]], 'point'),
  t1: say('itay', 'happy', [['PANG-ILAN AKO?', 'd', .5]], 'up'),
  p2: say('tipid', 'happy', [['UNA PO KAYO!', 'g'], ['WALA PANG GUSALI!', 'r', .5]], 'both'),
  j2: say('juan', 'smug', [['ANO PO ANG SAKIT NINYO?', 'd', .1]], 'think'),
  t2: say('itay', 'tired', [['PANANABIK, IHO!', 'y'], ['MATAGAL GUMALING!', 'r', .5]], 'clasp'),
  n3: info((d, t, u, D) => { lines(d, u, D, 'PARA PATAS', ['MATAGAL TALAGANG MAGTAYO', 'MAY PANSAMANTALANG SENTRO NA'], 480); }, 'Journal News (Okt 2026)', 900),
  t3: say('itay', 'shock', [['KAYA PALA ISINASAMA AKO!', 'r', .1]], 'both'),
  j3: say('juan', 'happy', [['MAHAL NAMIN KAYO!', 'g'], ['DALA PO BA ANG ID?', 'y', .5]], 'open'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Setyembre 29, 2026: pinagtibay ng Senado", "ang ulat ng bicam para sa pambansang", "ospital ng nakatatanda; 5 hanggang 7", "taon ang itatagal. Hindi pa tiyak dito", "kung napirmahan na itong batas."], "GMA (Set 2026), Journal News (Okt 2026)", "Sino ang may hawak ng ID? Isulat sa komento!") };
run({ KEYS, topic: "OSPITAL NI LOLO", hookTxt: ['', '', ''], KW: ["OSPITAL", "PASUKAN?", "PITONG", "PINAGTIBAY", "MAITAYO", "MAKAAABOT", "LOLO", "PANG-ILAN", "GUSALI,", "SAKIT", "PANANABIK,", "PANSAMANTALANG", "KAINAN!", "ID?", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "green", "o3": "green", "n1": "navy", "n2": "navy", "j1": "warm", "p1": "green", "t1": "green", "p2": "green", "j2": "warm", "t2": "green", "n3": "navy", "l1": "navy", "t3": "green", "j3": "warm", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
