// Balitang Kulot #82 "Lipat-bahay ng Senado". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "j1", "b1", "j2", "b2", "n3", "j3", "b3", "l1", "j4", "b4", "q9"];
const lawFn = law(["Ang nagpapaupa ang dapat", "magpagawa ng mahahalagang", "sira, maliban kung iba ang", "napagkasunduan."], "Kodigo Sibil, Art. 1654");
const S = {
  o1: (d, t) => { for (const [x, y, s] of [[700, 1562, 230], [920, 1562, 200], [790, 1335, 210]]) { d.rectangle([x - s / 2, y - s, x + s / 2, y], [205, 160, 105], OUT, 8); d.rectangle([x - 18, y - s, x + 18, y], [235, 205, 150]); } head(d, 'LILIPAT NA KAMI!', 'NOONG ISANG TAON PA!'); wd(d, 'biro', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'happy', [['KAILAN PO?', 'd', .1]], 'open'),
  o3: say('biro', 'smug', [['MALAPIT NA!', 'g'], ['NOONG ISANG TAON PA!', 'r', .45]], 'both'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'GITNA', '2027', YEL); text_c(d, [700, 600], 'TARGET', F(100), WHITE, 9); text_c(d, [700, 700], 'NA LIPAT', F(82), YEL, 8); if (u > D * .6) ['2025', '2026'].forEach((s, i) => { text_c(d, [350 + i * 380, 940], s, F(130), [150, 155, 180], 8); d.line([[220 + i * 380, 990], [480 + i * 380, 890]], RED, 16); }); }, 'Tribune, Inquirer (2024 hanggang 2026)', 1090),
  n2: info((d, t, u, D) => { for (const [x, h, v, a, c] of [[320, 130, 'P8.9B', .05, [150, 155, 180]], [760, 440, 'P31B+', .35, RED]]) { const g = clamp((u - D * a) * 2); if (g > 0) { d.rectangle([x - 120, 1000 - h * g, x + 120, 1000], c, OUT, 8); for (let i = 0; i < Math.floor(h * g / 70); i++) for (const k of [-70, 0, 70]) d.rectangle([x + k - 18, 1000 - 60 - i * 70, x + k + 18, 1000 - 25 - i * 70], [190, 225, 250], OUT, 3); text_c(d, [x, 1000 - h * g - 50], v, F(80), WHITE, 8); } } }, 'Inquirer, Tribune. Kasama ang lupa at gamit', 1090),
  j1: say('juan', 'shock', [['BAKIT PO TUMAAS?', 'd', .1]], 'open'),
  b1: say('biro', 'smug', [['GUSALI IYAN!', 'd'], ['PATAAS TALAGA!', 'r', .5]], 'up'),
  j2: say('juan', 'happy', [['KUMPLETO ANG GAMIT?', 'd', .1]], 'think'),
  b2: say('biro', 'tired', [['KULANG NG UPUAN!', 'd'], ['ANG DAMING GUSTONG UMUPO!', 'r', .45]], 'both'),
  n3: info((d, t, u, D) => { hall(d); card(d, 200, 520, 680, 180); text_c(d, [540, 610], 'UMUUPA PA', F(92), DARK, 0); }, 'Inquirer, Philstar', 1100),
  j3: say('juan', 'happy', [['NANGUNGUPAHAN DIN PALA!', 'y', .1]], 'both'),
  b3: say('biro', 'shock', [['NAGTATAGO RIN AKO', 'd'], ['SA KASERA!', 'r', .55]], 'clasp'),
  j4: say('juan', 'happy', [['ANO ANG MABIGAT?', 'd', .45]], 'up'),
  b4: say('biro', ['smug', 'shock'], [['ANG MGA PANGAKO!', 'y'], ['BABASAGIN IYAN!', 'r', .55]], 'both'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Kalagitnaan ng 2027 ang target na lipat ng", "Senado. P8.9 bilyon ang unang presyo;", "umabot sa P31 hanggang P33 bilyon ang", "tantiya (2024), at sinisikap ibaba sa", "mga P20 bilyon (2026)."], "Inquirer (2024), Daily Tribune (Peb 2026)", "Isa o hindi mabilang? Isulat sa komento!") };
run({ KEYS, topic: "LIPAT-BAHAY NG SENADO", hookTxt: ['', '', ''], KW: ["LILIPAT", "KAILAN", "MALAPIT", "GUSALI.", "BILYON", "TUMAAS?", "PATAAS", "GAMIT?", "UPUAN!", "UMUUPA", "NANGUNGUPAHAN", "KASERA!", "NAGPAPAUPA", "MABIGAT?", "PANGAKO!", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "red", "n1": "navy", "n2": "navy", "j1": "warm", "b1": "red", "j2": "warm", "b2": "red", "n3": "navy", "j3": "warm", "b3": "red", "l1": "navy", "j4": "warm", "b4": "red", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
