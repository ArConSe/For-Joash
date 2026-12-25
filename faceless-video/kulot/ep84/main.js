// Balitang Kulot #84 "Baon ng Guro, Huli sa Klase". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "a1", "n2", "j2", "a2", "n3", "j3", "a3", "l1", "j4", "a4", "q9"];
const lawFn = law(["P10,000 taon-taon sa bawat guro", "ng pampublikong paaralan,", "pambili ng gamit sa pagtuturo."], "RA 11997 (Kabalikat sa Pagtuturo Act)");
const S = {
  o1: (d, t) => { d.rectangle([590, 860, 1030, 1200], [50, 110, 75], [150, 105, 65], 16); text_c(d, [810, 930], 'PUMASOK', F(52), WHITE, 5); text_c(d, [810, 1020], 'Juan: OO', F(48), WHITE, 0); text_c(d, [810, 1110], 'Baon: LIBAN', F(48), YEL, 0); head(d, 'BAON NG GURO?', 'LIBAN PO!'); wd(d, 'antok', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'happy', [['LIBAN PO!', 'd'], ['NOONG ISANG TAON PA!', 'r', .45]], 'up'),
  o3: say('antok', 'smug', [['SULAT NG MAGULANG!', 'y', .1]], 'open'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'DIS', '2026', YEL); text_c(d, [700, 640], 'MAYNILA', F(108), WHITE, 9); if (u > D * .25) stamp(d, 'INILABAS NA', 540, 900, u - D * .25, -8, [100, 230, 140], 108); }, 'Manila Times, Tribune (Dis 2026)', 1080),
  j1: say('juan', 'happy', [['TATANGGAPIN PA BA?', 'd', .1]], 'open'),
  a1: say('antok', 'smug', [['OO!', 'g'], ['BAWAS NG PUNTOS!', 'r', .4]], 'point'),
  n2: info((d, t, u, D) => { big(d, 'P507M', 680, 220); chip(d, 'GURO AT KAWANI', 540, 900, u - D * .5, YEL, DARK, 70); }, 'Daily Tribune (Dis 15, 2026)', 1010),
  j2: say('juan', 'happy', [['ANO ANG UNANG BIBILHIN?', 'd', .1]], 'think'),
  a2: say('antok', 'tired', [['TISA!', 'g'], ['UTANG KO SA TINDAHAN!', 'r', .4]], 'clasp'),
  n3: info((d, t, u, D) => { lines(d, u, D, 'PARA PATAS', ['HIRAP ANG PONDO', 'MAAGANG INIHANDA ANG BAYAD'], 500); }, 'Manila Times (Dis 2026)', 960),
  j3: say('juan', 'tired', [['KAPAG HULI AKO,', 'd'], ['SA LABAS NAKATAYO!', 'r', .5]], 'hip'),
  a3: say('antok', 'shock', [['ANG BAON KO,', 'd'], ['ISANG TAON SA LABAS!', 'r', .5]], 'both'),
  j4: say('juan', 'smug', [['TAKDANG-ARALIN KO?', 'd'], ['SA ISANG TAON NA!', 'y', .5]], 'open'),
  a4: say('antok', 'happy', [['NATUTO KA SA GOBYERNO!', 'r', .1]], 'point'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Disyembre 2026: inilabas ng Maynila ang", "mahigit P507 milyong insentibo at naantalang", "dagdag na bayad sa mga guro, manggagawang", "pangkalusugan at kawani. May bahaging utang", "mula pa 2025."], "Manila Times, Daily Tribune (Dis 2026)", "Mabait o mabagsik? Isulat sa komento!") };
run({ KEYS, topic: "BAON NG GURO, HULI SA KLASE", hookTxt: ['', '', ''], KW: ["GURO?", "LIBAN", "MAGULANG!", "GURO.", "TATANGGAPIN", "PUNTOS!", "LIMANDAANG", "BIBILHIN?", "TISA!", "PONDO", "HULI", "BAON", "SAMPUNG", "TAKDANG-ARALIN", "GOBYERNO,", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "j1": "warm", "a1": "green", "n2": "navy", "j2": "warm", "a2": "green", "n3": "navy", "j3": "warm", "a3": "green", "l1": "navy", "j4": "warm", "a4": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
