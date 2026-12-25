// Balitang Kulot #74 "Tawagin ang Saksi". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "u1", "n2", "j2", "u2", "n3", "j3", "u3", "l1", "j4", "u4", "j5", "q9"];
const lawFn = law(["Pagsisinungaling habang", "nakapanumpa: perhuryo.", "Puwedeng makulong."], "Binagong Kodigo Penal, Art. 183 (RA 11594)");
const S = {
  o1: (d, t) => { d.polygon([[640, 1000], [960, 1000], [990, 1390], [610, 1390]], [190, 140, 90], OUT, 8); d.polygon([[690, 840], [910, 840], [900, 1030], [700, 1030]], [70, 170, 90], OUT, 8); text_c(d, [800, 920], 'SITSIRYA', F(42), WHITE, 5); text_c(d, [800, 1200], 'KAPIHAN', F(58), WHITE, 6); head(d, 'TAWAGIN ANG SAKSI!', 'SITSIRYA PO IYAN!'); wd(d, 'usok', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'shock', [['SITSIRYA PO IYAN!', 'r', .1]], 'point'),
  o3: say('usok', 'smug', [['PANUNUMPAIN PA RIN!', 'y', .1]], 'up'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'MAR', '2026', YEL); text_c(d, [330, 900], 'PAGDINIG', F(70), WHITE, 8); text_c(d, [330, 985], 'SA KAMARA', F(62), YEL, 8); if (u > D * .4) { d.polygon([[640, 800], [960, 800], [990, 1180], [610, 1180]], [190, 140, 90], OUT, 8); d.polygon([[690, 640], [910, 640], [900, 830], [700, 830]], [70, 170, 90], OUT, 8); text_c(d, [800, 720], 'SITSIRYA', F(42), WHITE, 5); text_c(d, [800, 1000], 'KAPIHAN', F(58), WHITE, 6); } }, 'PhilNews (Mar 2026)', 1240),
  j1: say('juan', 'smug', [['EBIDENSIYA O MERYENDA?', 'd', .1]], 'think'),
  u1: say('usok', 'tired', [['DEPENDE SA HABA', 'd'], ['NG PAGDINIG!', 'r', .5]], 'open'),
  n2: info((d, t, u, D) => { resibo(d, 540, 760, 1.05, 'RESIBO', ['Pangalan: ???', 'Pondo: LIHIM']); if (u > D * .6) stamp(d, 'SAKSI', 540, 900, u - D * .6, -8, RED, 110); }, 'Philstar, MB (Hun 25, 2026)', 1130),
  j2: say('juan', 'happy', [['NASAAN NA SIYA?', 'd', .1]], 'open'),
  u2: say('usok', 'smug', [['HINAHANAP PA!', 'd'], ['SA TINDAHAN KAMI NAGSIMULA!', 'r', .4]], 'point'),
  n3: info((d, t, u, D) => { ['KAPANGANAKAN', 'KASAL', 'KAMATAYAN'].forEach((s, i) => { if (u > D * (.3 + i * .15)) { card(d, 130, 520 + i * 160, 820, 125); text_c(d, [450, 584 + i * 160], s, F(60), DARK, 0); text_c(d, [830, 584 + i * 160], 'WALA', F(60), RED, 0); } }); }, 'Inquirer (Set 7, 2026)', 1060),
  j3: say('juan', 'tired', [['WALANG KAARAWAN?', 'd', .1]], 'clasp'),
  u3: say('usok', 'happy', [['MAYROON!', 'g'], ['NASA LIKOD NG SUPOT!', 'y', .4]], 'up'),
  j4: say('juan', 'shock', [['BUKAS NA ANG SUPOT!', 'r', .1]], 'point'),
  u4: say('usok', 'angry', [['SINO ANG KUMAIN', 'd'], ['NG SAKSI?!', 'r', .5]], 'both'),
  j5: say('juan', 'smug', [['KALAHATI LANG PO!', 'd'], ['HANGIN ANG NATIRA!', 'y', .5]], 'hip'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Isang pangalan sa mga resibo ng pondong", "lihim ang inilista bilang saksi noong", "Hunyo 2026. Setyembre: ayon sa kinatawan", "ng PSA, walang tala ng taong may ganoong", "pangalan."], "Philstar, Manila Bulletin, Inquirer, PhilNews", "Maalat o matamis? Isulat sa komento!") };
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG MARSO 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: "TAWAGIN ANG SAKSI", hookTxt: ['', '', ''], KW: ["SAKSI!", "SITSIRYA", "PANUNUMPAIN", "SITSIRYA,", "MERYENDA?", "PAGDINIG!", "RESIBO", "SAKSI.", "NASAAN", "TINDAHAN", "KAMATAYAN", "KAARAWAN?", "PETSA!", "PERHURYO", "SUPOT!", "SAKSI?", "HANGIN", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "j1": "warm", "u1": "green", "n2": "navy", "j2": "warm", "u2": "green", "n3": "navy", "j3": "warm", "u3": "green", "l1": "navy", "j4": "warm", "u4": "green", "j5": "warm", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
