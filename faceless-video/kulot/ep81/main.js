// Balitang Kulot #81 "Kalahating Araw na Pasyal". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "p1", "n2", "j2", "p2", "j3", "p3", "n3", "l1", "j4", "p4", "q9"];
const lawFn = law(["Pangalagaan ang kultura at", "pamana ng bansa habang", "inaakit ang mga turista."], "RA 9593 (Tourism Act of 2009)");
const S = {
  o1: (d, t) => { halfie(d, 800, 1130 + 24 * Math.sin(t * 5), .55, t); head(d, 'KALAHATING ARAW LANG!', 'KALAHATI ANG GABAY!'); wd(d, 'tipid', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'happy', [['BAKIT PO KALAHATI?', 'd', .1]], 'think'),
  o3: say('tipid', 'smug', [['KALAHATI ANG GABAY!', 'r', .1]], 'calm'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'DIS', '2026', YEL); phone(d, 760, 780, 1); halfie(d, 760, 800, .3, t); if (u > D * .55) stamp(d, 'HUMINGI NG TAWAD!', 540, 980, u - D * .55, -8, RED, 82); }, 'PhilNews (Dis 10, 2026)', 1120),
  j1: say('juan', 'shock', [['NAKATATAKOT BA?', 'd', .1]], 'clasp'),
  p1: say('tipid', 'shock', [['OO!', 'g'], ['ANG PAMASAHE!', 'r', .35]], 'both'),
  n2: info((d, t, u, D) => { d.rectangle([110, 480, 970, 1040], [130, 200, 245], OUT, 9); d.ellipse([740, 520, 860, 640], YEL, OUT, 6); d.polygon([[114, 860], [330, 590], [520, 800], [680, 640], [966, 860]], [70, 150, 90], OUT, 7); d.rectangle([114, 850, 966, 1036], [40, 130, 200]); for (let i = 0; i < 4; i++) d.arc([180 + i * 190, 900 + 8 * Math.sin(t * 3 + i), 300 + i * 190, 960], 200, 340, WHITE, 8); }, 'Ang dagat, ilog at bundok ang dinarayo', 1110),
  j2: say('juan', 'smug', [['BAKIT SIYA ANG GABAY?', 'd', .1]], 'open'),
  p2: act('tipid', 270, .76, 'happy', 'point', (d, t) => { halfie(d, 800, 1010 + 30 * Math.sin(t * 5), .55, t); }, [['MARAMING LIPAD!', 'y', .3]]),
  j3: say('juan', 'happy', [['SAAN SIYA NATUTULOG?', 'd', .1]], 'think'),
  p3: say('tipid', 'smug', [['ITAAS, SA ITAAS!', 'd'], ['IBABA, SA IBABA!', 'd', .3], ['2 KUWARTO ANG SINGIL!', 'r', .65]], 'point'),
  n3: info((d, t, u, D) => { lines(d, u, D, 'KUWENTONG-BAYAN LANG', ['WALANG MANANANGGAL', 'KAHIT SAANG LALAWIGAN'], 500); }, 'Alamat ng mga Pilipino', 960),
  j4: act('juan', 270, .76, 'smug', 'point', (d, t) => { d.rounded_rectangle([650, 1240, 950, 1562], 24, [200, 70, 60], OUT, 9); d.arc([730, 1190, 870, 1300], 180, 360, OUT, 12); d.rectangle([735, 1000, 785, 1190], [60, 110, 160], OUT, 7); d.rectangle([815, 1000, 865, 1190], [60, 110, 160], OUT, 7); d.rounded_rectangle([725, 910, 875, 1040], 20, [60, 110, 160], OUT, 7); for (const x of [750, 850]) d.ellipse([x - 45, 1175, x + 45, 1232], [200, 60, 60], OUT, 6); }, [['SINO ANG NAGBABANTAY?', 'd', .1]]),
  p4: say('tipid', 'shock', [['WALANG BANTAY', 'd'], ['ANG BAGAHE!', 'r', .5]], 'both'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Disyembre 2026: hiniling ng isang lalawigan", "ang imbestigasyon at paghingi ng tawad", "dahil sa isang bidyong nag-ugnay dito sa", "manananggal. Binura na ang bidyo."], "PhilNews (Dis 10, 2026), Manila Times", "Dagat o bundok? Isulat sa komento!") };
run({ KEYS, topic: "KALAHATING ARAW NA PASYAL", hookTxt: ['', '', ''], KW: ["KALAHATING", "KALAHATI", "GABAY", "MANANANGGAL.", "NAKATATAKOT", "PAMASAHE!", "DAGAT,", "GABAY?", "LIPAD!", "NATUTULOG?", "KUWARTO", "KUWENTONG-BAYAN", "KULTURA", "KALAHATI?", "BAGAHE!", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "j1": "warm", "p1": "green", "n2": "navy", "j2": "warm", "p2": "sky", "j3": "warm", "p3": "green", "n3": "navy", "l1": "navy", "j4": "sky", "p4": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
