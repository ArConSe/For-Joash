// Balitang Kulot #76 "Estasyon Muna, Bomba Mamaya". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "j1", "a1", "j2", "a2", "j5", "a5", "n3", "j3", "a3", "l1", "j4", "a4", "q9"];
const lawFn = law(["Bawal magtapon ng basura sa", "kalye, estero at kanal: multa", "na P300 hanggang P1,000, o", "serbisyo sa bayan."], "RA 9003, Sek. 48-49");
const S = {
  o1: (d, t) => { d.rectangle([580, 980, 1020, 1562], [205, 210, 215], OUT, 9); d.polygon([[550, 980], [800, 860], [1050, 980]], [70, 120, 180], OUT, 8); card(d, 620, 1010, 360, 120); text_c(d, [800, 1070], 'ESTASYON NG BOMBA', F(27), DARK, 0); d.rectangle([700, 1240, 900, 1562], [30, 30, 45], OUT, 7); text_c(d, [800, 1390], '?', F(150), YEL, 8); head(d, 'MAY ESTASYON NA!', 'NASAAN ANG BOMBA?'); wd(d, 'antok', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'happy', [['NASAAN PO ANG BOMBA?', 'd', .1]], 'think'),
  o3: say('antok', 'smug', [['ESTASYON LANG MUNA!', 'r', .1]], 'calm'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'AGO 9', '2026', YEL); text_c(d, [700, 600], '2 BARANGAY', F(76), WHITE, 8); text_c(d, [700, 690], 'BINAHA', F(90), YEL, 8); if (u > D * .55) stamp(d, 'HINDI UMAANDAR', 540, 930, u - D * .55, -8, RED, 92); }, 'Manila Bulletin (Ago 9, 2026)', 1090),
  n2: info((d, t, u, D) => { const x = 250 + 330 * clamp(u / D); d.rectangle([x - 150, 780, x + 170, 960], ORANGE, OUT, 9); text_c(d, [x + 10, 870], 'BOMBA', F(66), WHITE, 7); for (const k of [-80, 100]) d.ellipse([x + k - 48, 925, x + k + 48, 1021], [40, 40, 45], OUT, 8); d.line([[x + 170, 860], [x + 290, 900]], OUT, 16); d.line([[100, 1024], [980, 1024]], OUT, 8); }, 'Manila Bulletin (Ago 9, 2026)', 1090),
  j1: say('juan', 'happy', [['DE-GULONG PO?', 'd'], ['NASAAN NA?', 'y', .55]], 'open'),
  a1: say('antok', ['happy', 'tired'], [['PAPUNTA NA!', 'g'], ['NASA EDSA!', 'r', .5]], 'point'),
  j2: say('juan', 'smug', [['SINO ANG MAY HAWAK?', 'd', .1]], 'think'),
  a2: say('antok', 'smug', [['MAY NAGTAYO, MAY NAGPAANDAR,', 'd'], ['MAY NAGTUTURO!', 'r', .6]], 'both'),
  j5: say('juan', 'happy', [['SINO ANG TATAWAGAN KO?', 'd', .1]], 'open'),
  a5: say('antok', 'happy', [['SILANG TATLO!', 'g'], ['MAGTUTURUAN IYAN!', 'r', .45]], 'point'),
  n3: info((d, t, u, D) => { text_c(d, [540, 560], 'ISANG ESTASYON SA MAYNILA', F(56), WHITE, 7); big(d, '6 NA TAON', 770, 170); if (u > D * .65) stamp(d, 'NAAYOS NA', 540, 980, u - D * .65, -8, [100, 230, 140], 96); }, 'Manila Bulletin, GMA (Mayo 2026)', 1110),
  j3: say('juan', 'shock', [['TAPOS NA NG ELEMENTARYA!', 'r', .3]], 'both'),
  a3: say('antok', 'happy', [['MAY KARANGALAN PA!', 'g'], ['PINAKATAHIMIK SA KLASE!', 'y', .45]], 'up'),
  j4: act('juan', 270, .76, 'happy', 'point', (d, t) => { d.polygon([[660, 900], [940, 900], [900, 1140], [700, 1140]], BLUE, OUT, 9); d.rectangle([930, 930, 1050, 970], BLUE, OUT, 8); text_c(d, [800, 1020], 'TABO', F(80), WHITE, 7); }, [['TUTULONG NA PO AKO!', 'g', .05]]),
  a4: say('antok', 'happy', [['IKAW NA ANG ESTASYON!', 'r', .3]], 'both'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Agosto 9, 2026: bumaha sa dalawang barangay;", "iniulat ng alkalde na hindi umaandar ang", "estasyon ng bomba, at nagpadala ang DPWH", "ng teknisyan at bomba. Sa Maynila, naayos", "noong 2026 ang isang 6 na taong tumigil."], "Manila Bulletin, GMA (2026)", "Bomba o tabo? Isulat sa komento!") };
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG AGOSTO 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: "ESTASYON MUNA, BOMBA MAMAYA", hookTxt: ['', '', ''], KW: ["BAHA!", "BOMBA?", "ESTASYON", "UMAANDAR.", "TEKNISYAN.", "DE-GULONG", "EDSA!", "HAWAK", "NAGTUTURO", "TATAWAGAN", "MAGTUTURUAN", "ANIM", "ELEMENTARYA!", "PINAKATAHIMIK", "BASURA", "TABO!", "ESTASYON!", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "n2": "navy", "j1": "warm", "a1": "green", "j2": "warm", "a2": "green", "j5": "warm", "a5": "green", "n3": "navy", "j3": "warm", "a3": "green", "l1": "navy", "j4": "sky", "a4": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
