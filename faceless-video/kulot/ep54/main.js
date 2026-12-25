// Balitang Kulot #54 "May CCTV ang Utang". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "j1", "k1", "j2", "k2", "j3", "k3", "n3", "x1", "j4", "k4", "l1", "j5", "k5", "q9"];
const lawFn = law(['Pulong ng buong barangay:', 'dalawang beses sa isang taon.', 'Doon iniuulat ang pondo', 'at mga gastos.'], 'RA 7160, Sek. 397-398 (Local Government Code)');
const night = d => { d.rectangle([0, 0, 1080, 1330], [22, 26, 48]); };
const S = {
  o1: (d, t) => { d.line([[820, 700], [820, 1562]], OUT, 22); cctv(d, 800, 820, 1.25, t); head(d, 'MAY BAGONG CCTV!', 'MAY NANININGIL, KAP!'); wd(d, 'kulot', 300, .82, t, { expr: 'happy', look: [.8, 0], arms: [40, 145 + 8 * Math.sin(t * 8), 12, 12], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'shock', [['MAY NANININGIL PO!', 'r', .3]], 'point'),
  o3: (d, t, u, D) => { if (u > D * .35) night(d); cu(d, 'kulot', t, { expr: 'shock', arms: [150, 150, 12, 12] }); chip(d, u > D * .6 ? 'YUKO!' : 'PATAYIN ANG ILAW!', 540, 490, u, YEL, DARK, 78); return { fy: 850 }; },
  n1: (d, t, u, D) => { card(d, 330, 460, 420, 640, [25, 28, 40]); d.rectangle([355, 520, 725, 1040], [90, 150, 215]); folk(d, 460, 1030, 1.15, 1, t); folk(d, 620, 1030, 1.15, 3, t); text_c(d, [540, 580], 'BAKIT', F(54), WHITE, 6); text_c(d, [540, 650], 'MAY UTANG?', F(54), YEL, 6); src(d, 'Paglalarawan. Philnews, Tribune (Dis 2026)', 1130); return { fy: 1000 }; },
  n2: (d, t, u, D) => { cctv(d, 280, 640, 1.1, t); if (u > D * .25) motor(d, 760, 800, .95, t); if (u > D * .5) { card(d, 170, 860, 740, 200); text_c(d, [540, 920], 'MGA PAPELES:', F(56), DARK, 0); text_c(d, [540, 1000], 'BUWAN O TAON BAGO NAAYOS', F(42), RED, 0); } src(d, 'Tribune, ayon sa Philnews (Dis 2026)', 1110); return { fy: 1000 }; },
  j1: scene((d, t) => { d.line([[820, 700], [820, 1562]], OUT, 22); cctv(d, 800, 820, 1.25, t); }, 'juan', 'shock', [['KITA PO KAYO SA CCTV!', 'r', .15]], 'point'),
  k1: say('kulot', 'happy', [['GUMAGANA PALA!', 'g', .2], ['SULIT ANG UTANG!', 'y', .6]], 'both'),
  j2: say('juan', 'smug', [['ANG MOTORSIKLO PO?', 'd', .1]], 'think'),
  k2: say('kulot', 'smug', [['NAGPAPATROLYA!', 'g', .1]], 'point'),
  j3: say('juan', 'smug', [['SINO PO ANG SAKAY?', 'd', .1]], 'open'),
  k3: (d, t, u) => { road(d); motor(d, 540 + Math.sin(t * 2) * 30, 1575, 1.25, t); chip(d, 'ANG NANININGIL!', 540, 560, u - .1, WHITE, RED, 86); folk(d, 480 + Math.sin(t * 2) * 30, 1420, 2.1, 0, t); return { fy: 1000 }; },
  n3: (d, t, u, D) => { d.rectangle([140, 900, 940, 940], [180, 125, 80], OUT, 6); for (let i = 0; i < 4; i++) { chair(d, 230 + i * 205, 900, .8); if (i !== 1) folk(d, 230 + i * 205, 890, 1.3, i, t); } if (u > D * .3) { d.line([[435, 590], [435, 680]], YEL, 12); text_c(d, [435, 540], 'ANG KAPITAN?', F(48), YEL, 7); } if (u > D * .6) chip(d, 'HINDI MALINAW ANG SAGOT', 540, 1030, u - D * .6, WHITE, RED, 54); src(d, 'Ayon sa mga ulat. Philnews (Dis 17, 2026)', 1130); return { fy: 1000 }; },
  x1: say('juan', 'tired', [['PARANG AKO SA PISARA!', 'd', .2]], 'clasp'),
  j4: scene(d => { store(d, 800); card(d, 640, 1310, 320, 210); text_c(d, [800, 1360], 'UTANG', F(52), RED, 0); text_c(d, [800, 1440], 'JUAN: P45', F(52), DARK, 0); }, 'juan', 'tired', [['MAY LISTAHAN SA TINDAHAN!', 'd', .3]], 'point'),
  k4: say('kulot', 'smug', [['KAMI RIN!', 'y'], ['MAS MALAKI ANG TINDAHAN!', 'r', .4]], 'both'),
  _law: lawShot(lawFn),
  j5: say('juan', 'happy', [['KAILAN PO ANG PULONG?', 'd', .1]], 'think'),
  k5: (d, t, u, D) => { for (let i = 0; i < 5; i++) chair(d, 130 + i * 205, 1562, .8); wd(d, 'kulot', 540, .84, t, { expr: 'happy', arms: [150 + 8 * Math.sin(t * 8), 150 - 8 * Math.sin(t * 8), 12, 12], seed: 3 }); chip(d, u > D * .7 ? 'AKO LANG!' : 'ANG GANDA NG DALO!', 540, 540, u > D * .7 ? u - D * .7 : u - D * .3, u > D * .7 ? RED : YEL, u > D * .7 ? WHITE : DARK, 80); return { fy: 1000 }; },
  q9: endCard('ANG TOTOONG BALITA', ['Disyembre 2026: kumalat ang bidyo ng', 'isang alkalde na nagtanong sa konseho', 'ng barangay tungkol sa mga utang, kasama', 'ang mga CCTV at motorsiklo. Hindi pa', 'alam dito ang buong paliwanag nila.'], 'Philnews, Tribune (Dis 2026)', 'Nakadalo ka na ba? Isulat sa komento!') };

run({ KEYS, topic: 'MAY CCTV ANG UTANG', hookTxt: ['', '', ''], KW: ['CCTV!', 'NANININGIL', 'ILAW!', 'UTANG?', 'PAPELES.', 'NAGTATAGO!', 'UTANG!', 'MOTORSIKLO', 'NAGPAPATROLYA!', 'SAKAY?', 'KAPITAN', 'PISARA!', 'LISTAHAN', 'TINDAHAN!', 'PULONG', 'LANG!', 'KOMENTO!'],
  bgs: { o1: 'sky', o2: 'warm', o3: 'green', n1: 'navy', n2: 'navy', j1: 'sky', k1: 'green', j2: 'warm', k2: 'green', j3: 'warm', k3: 'sky', n3: 'navy', x1: 'warm', j4: 'sky', k4: 'green', l1: 'navy', j5: 'warm', k5: 'sky', q9: 'green' }, flashes: ['o2', 'n1', 'n2', 'j1', 'k3', 'n3', 'j4', 'l1', 'k5', 'q9'], shots: S });
