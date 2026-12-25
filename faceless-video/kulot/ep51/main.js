// Balitang Kulot #51 "Kap Hanggang 2028". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "k1", "n2", "j2", "k2", "j3", "n3", "j4", "k3", "l1", "j5", "k4", "q9"];
const lawFn = law(['15 hanggang 30 taong gulang', 'ang puwedeng bumoto sa', 'Sangguniang Kabataan.', 'Magparehistro!'], 'RA 10742, Sek. 4 (SK Reform Act)');
const S = {
  o1: (d, t) => { tarp(d, 780, 700, 440, 420, ['KAP', '2028', 'KAP PA RIN'], YEL, { f: 92 }); d.line([[600, 1120], [600, 1562]], OUT, 14); d.line([[960, 1120], [960, 1562]], OUT, 14); head(d, 'WALA NANG HALALAN?', 'KAP HANGGANG 2028!'); wd(d, 'kulot', 290, .82, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'shock', [['HANGGANG KAILAN PO?', 'd']], 'open'),
  o3: say('kulot', 'smug', [['HANGGANG MAPUDPOD', 'y'], ['ANG TSINELAS KO!', 'r', .5]], 'both'),
  n1: (d, t, u, D) => { calPage(d, 260, 640, 'NOB 2026', 'HALALAN', WHITE, u > D * .3); if (u > D * .4) { big(d, '5 TAON', 930, 170); } if (u > D * .65) { d.line([[430, 640], [630, 640]], YEL, 16); d.polygon([[630, 605], [670, 640], [630, 675]], YEL); calPage(d, 820, 640, 'NOB', '2028', YEL); } src(d, 'RA 12326. Philstar, BusinessMirror (Set 2026)', 1080); return { fy: 1000 }; },
  j1: scene(d => tarp(d, 790, 720, 400, 400, ['IBOTO', 'SI KAP', '2023'], [250, 235, 170]), 'juan', 'shock', [['NAKAKABIT NA PO!', 'd', .2]], 'point'),
  k1: say('kulot', 'smug', [['HUWAG TANGGALIN!', 'r'], ['LUMA ANG MUKHA, BAGO ANG TAON!', 'y', .5]], 'point'),
  n2: (d, t, u, D) => { hall(d); card(d, 170, 520, 740, 190); text_c(d, [540, 580], 'KORTE SUPREMA', F(72), DARK, 0); text_c(d, [540, 660], 'Nobyembre 6, 2026', F(46), RED, 0); if (u > D * .55) stamp(d, 'PINAGTIBAY', 540, 960, u - D * .55, -8, [100, 230, 140], 96); src(d, 'Korte Suprema (Nob 2026), ayon sa mga ulat', 1080); return { fy: 1000 }; },
  j2: say('juan', 'tired', [['ANG HAGDAN PO NAMIN!', 'd', .1], ['HINIRAM NOONG 2023!', 'r', .55]], 'open'),
  k2: say('kulot', 'happy', [['PAGKATAPOS NG TERMINO!', 'g', .15]], 'up'),
  j3: say('juan', 'angry', [['NOONG ISANG TERMINO PA!', 'r', .1]], 'point'),
  n3: (d, t, u, D) => { text_c(d, [540, 480], 'PARA PATAS', F(92), WHITE, 7); lines(d, u, D, 'ANG PALIWANAG', ['MAS MAHABANG PANAHON', 'PARA MATAPOS ANG MGA PROYEKTO'], 620); return { fy: 1000 }; },
  j4: say('juan', 'smug', [['MAY SISIMULAN PO BA?', 'd', .1]], 'think'),
  k3: say('kulot', 'sleepy', [['DAHAN-DAHAN, IHO!', 'y'], ['2 TAON PA!', 'r', .55]], 'calm'),
  _law: lawShot(lawFn),
  j5: scene((d, t) => calPage(d, 800, 800, 'NOB', '2028', YEL), 'juan', 'tired', [['HINDI NA AKO KABATAAN!', 'r', .35]], 'point'),
  k4: say('kulot', 'happy', [['AKO RIN, IHO!', 'd'], ['PERO KAP PA RIN!', 'y', .5]], 'both'),
  q9: endCard('ANG TOTOONG BALITA', ['Set 24, 2026: nilagdaan ang RA 12326.', '5 taon ang termino sa barangay at SK,', 'at sa Nobyembre 2028 ang susunod na', 'halalan. Nob 6: ibinasura ng Korte', 'Suprema ang petisyon laban dito.'], 'Philstar, BusinessMirror, Tribune (2026)', 'Limang taon: oo o hindi? Isulat sa komento!') };

run({ KEYS, topic: 'KAP HANGGANG 2028', hookTxt: ['', '', ''], KW: ['HALALAN!', 'KAILAN', 'TSINELAS', 'LIMANG', '2028', 'NAKAKABIT', 'LUMA', 'PINAGTIBAY', 'HAGDAN', 'TERMINO!', 'PROYEKTO.', 'SISIMULAN', 'DALAWANG', 'KABATAAN!', 'KAPITAN', 'KOMENTO!'],
  bgs: { o1: 'sky', o2: 'warm', o3: 'green', n1: 'navy', j1: 'sky', k1: 'green', n2: 'navy', j2: 'warm', k2: 'green', j3: 'red', n3: 'navy', j4: 'warm', k3: 'green', l1: 'navy', j5: 'sky', k4: 'green', q9: 'green' }, flashes: ['o2', 'o3', 'n1', 'n2', 'j3', 'n3', 'l1', 'k4', 'q9'], shots: S });
