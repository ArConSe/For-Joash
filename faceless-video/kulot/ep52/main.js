// Balitang Kulot #52 "Ispiker na May Pangalan". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "j1", "d1", "j2", "d2", "j3", "n3", "j4", "d3", "l1", "j5", "d4", "j6", "q9"];
const lawFn = law(['Huwag ilagay ang pangalan', 'o larawan ng opisyal sa', 'mga proyekto ng gobyerno.', 'Pera iyan ng bayan.'], 'COA Circular 2013-004');
const S = {
  o1: (d, t) => { spk(d, 800, 1562, 1.05, 'DON', t); head(d, 'MIKROPONO, SUBOK!', 'ISA, DALAWA... AKO!'); wd(d, 'don', 300, .8, t, { expr: 'happy', look: [.8, 0], arms: [40, 150 + 8 * Math.sin(t * 8), 12, 12], seed: 3 }); return { fy: 1000 }; },
  o2: scene((d, t) => spk(d, 800, 1562, 1.05, 'DON', t), 'juan', 'shock', [['PANGALAN PO NINYO!', 'd', .2]], 'point'),
  o3: say('don', 'smug', [['PARA MARINIG', 'd'], ['PATI PANGALAN KO!', 'y', .45]], 'both'),
  n1: (d, t, u, D) => { text_c(d, [540, 480], 'MGA GAMIT NA MAY PANGALAN', F(56), WHITE, 7); big(d, 'P50M+', 660, 220); ['PANGALAN', 'INISYAL', 'TATAK'].forEach((s, i) => { if (u > D * (.5 + i * .13)) { card(d, 90 + i * 305, 840, 290, 130, i % 2 ? YEL : WHITE); text_c(d, [235 + i * 305, 906], s, F(48), DARK, 0); } }); src(d, 'COA, ayon sa Rappler at Tribune (Peb 2026)', 1060); return { fy: 1000 }; },
  n2: (d, t, u, D) => { text_c(d, [540, 490], '970 ISPIKER', F(120), WHITE, 9); for (let i = 0; i < 4; i++) spk(d, 180 + i * 240, 1130, .72, 'PANGALAN', t + i); if (u > D * .5) chip(d, 'P20.6 MILYON', 540, 640, u - D * .5, WHITE, RED, 84); src(d, 'COA, ayon sa Rappler (Peb 2026)', 1160); return { fy: 1000 }; },
  j1: say('juan', 'smug', [['KAPAG PINATAY KO PO?', 'd', .1]], 'think'),
  d1: say('don', 'happy', [['PANGALAN KO PA RIN!', 'y', .1]], 'both'),
  j2: scene((d, t) => { d.rectangle([780, 900, 812, 1562], [120, 120, 130], OUT, 6); card(d, 610, 640, 370, 290); text_c(d, [795, 700], 'DON', F(84), RED, 0); d.rectangle([735, 770, 855, 880], WHITE, RED, 8); d.ellipse([725, 890, 865, 925], [255, 140, 40], OUT, 6); }, 'juan', 'shock', [['PATI TABLA NG BASKETBOL!', 'd', .15]], 'point'),
  d2: say('don', 'happy', [['BAWAT TIRA...', 'd'], ['PARA SA AKIN!', 'y', .4]], 'up'),
  j3: say('juan', 'smug', [['KAYA LAGING SABLAY!', 'r', .1]], 'hip'),
  n3: (d, t, u, D) => { text_c(d, [540, 480], 'PALIWANAG NG LALAWIGAN', F(62), WHITE, 7); lines(d, u, D, 'ANG NAGBENTA ANG NAGLAGAY', ['WALANG PAHINTULOT', 'WALANG DAGDAG NA BAYAD'], 620); src(d, 'Ayon sa ulat ng COA, sipi ng Rappler', 1100); return { fy: 1000 }; },
  j4: say('juan', 'shock', [['KUSA PO?', 'd'], ['ANG BAIT NG TINDERO!', 'g', .4]], 'open'),
  d3: say('don', 'smug', [['MAHIYAIN AKO, IHO!', 'y'], ['AYAW KO SANA!', 'd', .55]], 'clasp'),
  _law: lawShot(lawFn),
  j5: say('juan', 'angry', [['PERA NG BAYAN,', 'd'], ['PANGALAN NG BAYAN!', 'g', .5]], 'point'),
  d4: say('don', 'shock', [['KASYA BA KAYONG LAHAT?', 'd', .1]], 'open'),
  j6: (d, t, u) => { const h = Math.min(820, 200 + u * 520); d.rectangle([660, 640, 940, 640 + h], WHITE, OUT, 6); text_c(d, [800, 690], 'RESIBO', F(50), RED, 0); for (let i = 0; i < Math.floor((h - 110) / 52); i++) text_c(d, [800, 755 + i * 52], ['JUAN', 'NENA', 'TATAY', 'ALING LITA', 'TOTOY', 'KUYA BEN'][i % 6], F(34), DARK, 0); wd(d, 'juan', 320, .82, t, { expr: 'happy', look: [.8, 0], arms: [30, 100, 12, 8], seed: 0 }); chip(d, 'KASYA SA RESIBO!', 540, 540, u - .3, YEL, DARK, 74); return { fy: 1000 }; },
  q9: endCard('ANG TOTOONG BALITA', ['Pebrero 2026: ayon sa COA, mahigit P50M', 'na gamit ng isang lalawigan ang may', 'pangalan o tatak ng mga opisyal, kasama', 'ang 970 ispiker (P20.6M). Sabi ng', 'lalawigan, ang nagbenta ang naglagay.'], 'Rappler, Tribune, Bicol Mail (Peb 2026)', 'Opisyal o bayan? Isulat sa komento!') };

run({ KEYS, topic: 'ISPIKER NA MAY PANGALAN', hookTxt: ['', '', ''], KW: ['AKO!', 'PANGALAN', 'LIMAMPUNG', 'ISPIKER.', 'DALAWAMPUNG', 'BASKETBOL,', 'TIRA,', 'SABLAY!', 'NAGBENTA', 'TINDERO!', 'MAHIYAIN', 'BAYAN!', 'RESIBO!', 'KOMENTO!'],
  bgs: { o1: 'sky', o2: 'sky', o3: 'red', n1: 'navy', n2: 'navy', j1: 'warm', d1: 'red', j2: 'sky', d2: 'red', j3: 'warm', n3: 'navy', j4: 'warm', d3: 'red', l1: 'navy', j5: 'warm', d4: 'red', j6: 'sky', q9: 'green' }, flashes: ['o2', 'o3', 'n1', 'n2', 'j2', 'j3', 'n3', 'l1', 'j6', 'q9'], shots: S });
