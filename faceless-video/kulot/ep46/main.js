// Balitang Kulot #46 "Umento, Nasa Korte". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "x1", "x2", "n2", "x3", "j1", "p1", "n3", "j2", "t1", "j3", "p2", "l1", "j4", "p3", "q9"];
const lawFn = law(['Ang among ayaw magbigay', 'ng tamang dagdag-sahod', 'ay puwedeng pagbayarin', 'ng DOBLE ng kulang.'], 'RA 8188 (double indemnity)');
function jail(d, x, y, s, lab, t) { d.rectangle([x - 200 * s, y - 440 * s, x + 200 * s, y], [70, 75, 95], OUT, 9); coin(d, x, y - 190 * s + Math.sin(t * 3) * 6, 115 * s, lab); for (const k of [-1, 1]) { d.ellipse([x + k * 45 * s - 18 * s, y - 330 * s, x + k * 45 * s + 18 * s, y - 294 * s], WHITE, OUT, 5); d.ellipse([x + k * 45 * s - 6 * s, y - 318 * s, x + k * 45 * s + 6 * s, y - 306 * s], DARK); } for (let i = 0; i < 6; i++) d.line([[x - 160 * s + i * 64 * s, y - 440 * s], [x - 160 * s + i * 64 * s, y]], [185, 190, 200], 15 * s); d.rectangle([x - 215 * s, y - 470 * s, x + 215 * s, y - 425 * s], [110, 115, 135], OUT, 7); }
const S = {
  o1: (d, t) => { jail(d, 790, 1562, 1.25, 'P25', t); head(d, 'DAGDAG-SAHOD KO,', 'NAKAKULONG?!'); wd(d, 'juan', 290, .8, t, { expr: 'shock', look: [.8, 0], arms: [150, 85, 12, 8], seed: 0 }); return { fy: 1000 }; },
  o2: say('tipid', 'smug', [['WALA RITO, IHO!', 'd'], ['NASA KORTE!', 'r', .55]], 'open'),
  o3: say('juan', 'shock', [['ANO ANG KASO?!', 'r', .1]], 'both'),
  n1: (d, t, u, D) => { calPage(d, 270, 660, 'ENERO', '20', YEL); if (u > D * .4) text_c(d, [720, 660], '+P25', F(220), YEL, 11); chip(d, 'SANA', 720, 850, u - D * .6, WHITE, RED, 80); src(d, 'Wage Order NCR-27', 1000); for (let i = 0; i < 6; i++) folk(d, 130 + i * 165, 1600, 1.1, i, t); return { fy: 1000 }; },
  x1: say('juan', 'happy', [['MAY BAGONG PITAKA!', 'g', .4]], 'up'),
  x2: say('tipid', 'smug', [['ITAGO MUNA!', 'd'], ['BAKA MANLAMIG!', 'y', .55]], 'hip'),
  n2: (d, t, u, D) => { calPage(d, 270, 660, 'HULYO 30', '2026', WHITE); stamp(d, 'PINIGIL NG KORTE', 540, 960, u - D * .45, -8, RED, 90); text_c(d, [720, 660], 'P25', F(190), u > D * .45 ? [150, 150, 165] : WHITE, 10); src(d, 'Philstar, Manila Bulletin, BusinessWorld (Hul 2026)', 1120); return { sh: shake(u, D * .45, .3, 12), fy: 1000 }; },
  x3: (d, t, u, D) => { jail(d, 790, 1562, 1.2, 'P25', t); wd(d, 'juan', 290, .8, t, { expr: 'tired', look: [.8, 0], arms: [30, 85, 12, 8], seed: 0 }); chip(d, 'MAY PIYANSA PO BA?', 540, 540, u - D * .5, YEL, DARK, 66); return { fy: 1000 }; },
  j1: say('juan', 'angry', [['P25 LANG, HINULI PA?', 'r', .3]], 'open'),
  p1: say('tipid', 'smug', [['BAKA TUMAKAS!', 'y', .1]], 'think'),
  n3: (d, t, u, D) => { calPage(d, 260, 640, 'SET 26', '2026', YEL); if (u > D * .35) text_c(d, [720, 640], '+P60', F(210), YEL, 11); if (u > D * .65) { card(d, 120, 850, 840, 270); text_c(d, [540, 920], 'MINIMUM SA METRO MANILA', F(48), DARK, 0); text_c(d, [540, 1040], 'P755 / araw', F(110), RED, 0); } src(d, 'Wage Order NCR-28; hindi agrikultura', 1420); return { fy: 1000 }; },
  j2: say('juan', 'happy', [['P60! BABOY NA!', 'g', .2]], 'both'),
  t1: scene(d => { for (let i = 0; i < 3; i++) d.ellipse([570 + i * 150, 1330, 700 + i * 150, 1500], [245, 225, 200], OUT, 7); d.rectangle([530, 1495, 1040, 1540], [180, 125, 80], OUT, 6); }, 'itay', 'smug', [['ITLOG! 3 PIRASO!', 'y', .1]], 'point', { x: 270, s: .76 }),
  j3: (d, t, u) => { jail(d, 790, 1562, 1.2, 'P25', t); wd(d, 'juan', 290, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 60, 12, 12], seed: 0 }); chip(d, 'PUWEDE BANG DUMALAW?', 540, 540, u - .2, WHITE, DARK, 60); return { fy: 1000 }; },
  p2: say('tipid', 'angry', [['BAWAL!', 'r'], ['HINDI KA KAMAG-ANAK!', 'y', .4]], 'point'),
  _law: lawShot(lawFn),
  j4: say('juan', 'happy', [['KULANGAN NA AKO!', 'y', .4]], 'open'),
  p3: say('tipid', 'smug', [['MATAGAL NA, IHO!', 'r', .05]], 'clasp'),
  q9: endCard('ANG TOTOONG BALITA', ['Pinigil ng korte sa Pasig noong Hulyo 30,', '2026 ang Wage Order NCR-27 (+P60, at +P25', 'sana sa Enero 20, 2027). Setyembre 26:', 'bagong utos, +P60, kaya P755 na ang', 'minimum sa Metro Manila.'], 'Philstar, BusinessWorld, Manila Bulletin; NCR-28', 'Sapat ba ang sahod? Oo o hindi?') };
run({ KEYS, topic: 'UMENTO, NASA KORTE', hookTxt: ['', '', ''], KW: ['DAGDAG-SAHOD', 'KORTE!', 'KASO', 'DALAWAMPU\'T', 'PITAKA!', 'MANLAMIG!', 'PINIGIL', 'PIYANSA', 'HINULI', 'TUMAKAS,', 'ANIMNAPUNG', 'BABOY!', 'ITLOG,', 'KAMAG-ANAK!', 'DOBLE', 'MATAGAL', 'KOMENTO!'],
  bgs: { o1: 'warm', o2: 'sky', o3: 'red', n1: 'navy', x1: 'warm', x2: 'sky', n2: 'navy', x3: 'warm', j1: 'warm', p1: 'sky', n3: 'navy', j2: 'warm', t1: 'green', j3: 'warm', p2: 'red', l1: 'navy', j4: 'warm', p3: 'sky', q9: 'green' }, flashes: ['o2', 'o3', 'n1', 'n2', 'x3', 'n3', 't1', 'p2', 'l1', 'q9'], shots: S });
