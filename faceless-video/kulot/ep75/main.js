// Balitang Kulot #75 "Sundo sa Malayo". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "j1", "p1", "j2", "p2", "n3", "j3", "p3", "l1", "j4", "p4", "q9"];
const lawFn = law(["Nakasalalay sa kasunduan ng", "dalawang bansa ang", "pagsusuko ng isang akusado."], "PD 1069 (Philippine Extradition Law)");
const S = {
  o1: (d, t) => { d.rectangle([640, 1290, 940, 1562], [200, 70, 60], OUT, 9); d.arc([720, 1220, 860, 1350], 180, 360, OUT, 12); for (const x of [690, 890]) d.ellipse([x - 22, 1545, x + 22, 1589], OUT); card(d, 620, 860, 340, 190); text_c(d, [790, 925], 'SUNDO', F(66), DARK, 0); text_c(d, [790, 1000], '???', F(66), RED, 0); head(d, 'NAKABALIK NA KAMI!', 'NASAAN ANG SINUNDO?'); wd(d, 'tipid', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'shock', [['NASAAN ANG SINUNDO?', 'r', .1]], 'open'),
  o3: say('tipid', 'happy', [['MAY PASALUBONG NAMAN!', 'y', .1]], 'up'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'ABR', '2026', YEL); text_c(d, [700, 640], 'EUROPA', F(110), WHITE, 9); const x = 160 + 760 * clamp(u / D); d.line([[150, 960], [930, 860]], [150, 160, 200], 8); d.polygon([[x - 70, 950 - (x - 160) * .13], [x + 70, 915 - (x - 160) * .13], [x - 60, 985 - (x - 160) * .13]], WHITE, OUT, 6); d.polygon([[x - 20, 935 - (x - 160) * .13], [x - 50, 850 - (x - 160) * .13], [x + 10, 925 - (x - 160) * .13]], BLUE, OUT, 5); }, 'Philstar, MB (Abr 2026)', 1080),
  n2: info((d, t, u, D) => { d.rectangle([330, 480, 750, 1040], [120, 80, 50], OUT, 10); d.rectangle([370, 520, 710, 1040], [30, 30, 45], OUT, 6); text_c(d, [540, 740], 'PRANSIYA', F(60), YEL, 8); text_c(d, [540, 830], '???', F(80), WHITE, 8); }, 'Philstar, MB (Abr 26 hanggang 28, 2026)', 1110),
  j1: say('juan', 'smug', [['TUMAWAG BA KAYO?', 'd', .1]], 'think'),
  p1: say('tipid', 'happy', [['SORPRESA SANA!', 'y', .1]], 'both'),
  j2: say('juan', 'happy', [['NAGULAT PO BA SIYA?', 'd', .1]], 'open'),
  p2: say('tipid', 'shock', [['KAMI ANG NAGULAT!', 'r', .1]], 'both'),
  n3: info((d, t, u, D) => { lines(d, u, D, 'AYON SA MALAKANYANG', ['TRABAHO, HINDI BAKASYON', 'MAHABA ANG PROSESO'], 500); }, 'Philstar, MB (Abr 2026)', 960),
  j3: say('juan', 'happy', [['ANO ANG PASALUBONG?', 'd', .1]], 'up'),
  p3: act('tipid', 270, .76, 'smug', 'point', (d, t) => { d.rounded_rectangle([600, 760, 980, 1562], 30, [225, 230, 235], OUT, 9); d.line([[600, 1010], [980, 1010]], OUT, 8); d.line([[640, 850], [640, 950]], OUT, 14); d.line([[640, 1080], [640, 1260]], OUT, 14); d.rectangle([730, 850, 890, 950], BLUE, OUT, 6); text_c(d, [810, 900], 'EUROPA', F(34), WHITE, 0); }, [['MAGNETO!', 'y', .05], ['HINDI MAKATATAKAS!', 'r', .5]]),
  j4: say('juan', 'happy', [['SI NANAY, LAGI AKONG', 'd'], ['NAHAHANAP!', 'g', .55]], 'open'),
  p4: say('tipid', 'smug', [['ISAMA ANG NANAY MO!', 'r', .1]], 'point'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Abril 2026: pumunta sa Europa ang isang", "grupo ng gobyerno para sa isang dating", "mambabatas na may kaso. Ayon sa", "Malakanyang, humihingi siya ng asilo sa", "Pransiya. Hindi pa ito hatol sa kaso niya."], "Philstar, Manila Bulletin, GMA (Abr 2026)", "Huli o nawawala? Isulat sa komento!") };
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG ABRIL 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: "SUNDO SA MALAYO", hookTxt: ['', '', ''], KW: ["EUROPA!", "SINUNDO", "PASALUBONG", "MAMBABATAS", "SIYA.", "TUMAWAG", "SORPRESA", "NAGULAT", "NAGULAT!", "BAKASYON.", "PASALUBONG?", "MAGNETO", "KASUNDUAN", "NANAY", "SUSUNOD!", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "n2": "navy", "j1": "warm", "p1": "green", "j2": "warm", "p2": "green", "n3": "navy", "j3": "warm", "p3": "sky", "l1": "navy", "j4": "warm", "p4": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
