// Balitang Kulot #83 "Maling Korte". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "j1", "t1", "j2", "t2", "j3", "t3", "n3", "l1", "j4", "t4", "q9"];
const lawFn = law(["15 ang mahistrado ng Korte", "Suprema ng Pilipinas,", "hanggang 70 taong gulang", "lang sa puwesto."], "Saligang Batas, Art. VIII, Sek. 4 at 11");
const S = {
  o1: (d, t) => { phone(d, 800, 1060, 1.1, null, t); text_c(d, [800, 1060], '!!!', F(110), RED, 8); head(d, 'MAGBIBITIW NA SILA!', 'SA ARKANSAS PO IYAN!'); wd(d, 'itay', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'tired', [['SA ARKANSAS PO IYAN!', 'r', .15]], 'open'),
  o3: say('itay', 'shock', [['SAANG BARANGAY IYAN?', 'y', .1]], 'think'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'DIS 19', '2026', YEL); text_c(d, [700, 640], 'KUMALAT', F(100), WHITE, 9); for (let i = 0; i < 5; i++) if (u > D * (.35 + i * .1)) { const x = 230 + (i % 3) * 300, y = 860 + Math.floor(i / 3) * 130; d.rounded_rectangle([x - 130, y - 48, x + 130, y + 48], 30, C5[i], OUT, 6); text_c(d, [x, y], ['TAMA!', 'SA WAKAS!', 'GALING!', 'BAKIT?', 'HA?'][i], F(42), WHITE, 6); } }, 'Inquirer, Interaksyon (Dis 2026)', 1110),
  n2: info((d, t, u, D) => { card(d, 100, 560, 410, 380); text_c(d, [305, 660], 'PILIPINAS', F(60), DARK, 0); text_c(d, [305, 820], 'HINDI', F(100), RED, 0); if (u > D * .25) { card(d, 570, 560, 410, 380, YEL); text_c(d, [775, 660], 'ARKANSAS', F(60), DARK, 0); text_c(d, [775, 820], 'ITO!', F(110), [40, 150, 70], 0); } }, 'Inquirer, SunStar, Interaksyon (Dis 2026)', 1060),
  j1: say('juan', 'smug', [['BINASA PO BA NINYO?', 'd', .1]], 'think'),
  t1: say('itay', 'happy', [['HINDI!', 'r'], ['ANG MGA KOMENTO LANG!', 'y', .4]], 'up'),
  j2: say('juan', 'happy', [['ANO ANG ISINULAT NINYO?', 'd', .1]], 'open'),
  t2: say('itay', 'smug', [['MALALIM, IHO!', 'd'], ['TAMA!!!', 'g', .4]], 'point'),
  j3: say('juan', 'happy', [['SUMAGOT ANG ARKANSAS?', 'd', .1]], 'think'),
  t3: say('itay', 'happy', [['HINDI KO NAINTINDIHAN,', 'd', .1], ['NAGPASALAMAT AKO!', 'r', .55]], 'both'),
  n3: info((d, t, u, D) => { lines(d, u, D, 'KAHIT KANINO', ['MABILIS ANG DALIRI', 'MABAGAL ANG BASA'], 500); }, 'Interaksyon (Dis 22, 2026)', 960),
  j4: say('juan', 'smug', [['MAGBASA MUNA!', 'g', .1]], 'point'),
  t4: say('itay', ['happy', 'shock'], [['TAMA!', 'g'], ['ANO NGA ANG SINABI MO?', 'r', .35]], 'up'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Disyembre 2026: may balitang aalis na", "mahistrado sa Korte Suprema ng Arkansas,", "Amerika. Inakala ng ilang Pilipino na sa", "Pilipinas ito."], "Inquirer, Interaksyon, SunStar (Dis 2026)", "Tatay o tiyahin? Isulat sa komento!") };
run({ KEYS, topic: "MALING KORTE", hookTxt: ['', '', ''], KW: ["MAHISTRADO!", "ARKANSAS", "BARANGAY", "NAGKOMENTO", "ARKANSAS", "KOMENTO!", "ISINULAT", "TAMA!", "NAGPASALAMAT", "DALIRI,", "LABINLIMA", "MAGBASA", "SINABI"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "n2": "navy", "j1": "warm", "t1": "green", "j2": "warm", "t2": "green", "j3": "warm", "t3": "green", "n3": "navy", "l1": "navy", "j4": "warm", "t4": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
