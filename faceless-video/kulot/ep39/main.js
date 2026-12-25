// Balitang Kulot #39 "Noche Buena sa Enero". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "x1", "x2", "t1", "j1", "j2", "t2", "j3", "t3", "j4", "n3", "x3", "l1", "j5", "t4", "q9"];
const lawFn = law(['Ang 13th month pay ay', 'dapat ibigay nang hindi', 'lalampas sa ika-24', 'ng Disyembre.'], 'PD 851 (13th Month Pay Law)');
function heart(d, x, y, s, c = [235, 50, 80]) { const p = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; p.push([x + 16 * Math.sin(a) ** 3 * s, y - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s]); } d.polygon(p, c, OUT, 6); }
function star(d, x, y, r, t) { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } d.polygon(p, YEL, OUT, 7); for (const k of [-1, 1]) d.line([[x + k * r * .5, y + r * .75], [x + k * r * .6 + Math.sin(t * 3) * 8, y + r * 1.4]], PINK, 14); }
function meal(d, t) { d.rectangle([520, 1330, 1060, 1380], [180, 125, 80], OUT, 7); for (const x of [570, 1010]) d.rectangle([x - 16, 1380, x + 16, 1600], [150, 100, 60], OUT, 6); d.ellipse([600, 1190, 820, 1335], [215, 95, 85], OUT, 7); d.ellipse([760, 1230, 830, 1310], [245, 225, 200], OUT, 5); d.ellipse([870, 1230, 1020, 1335], [225, 45, 55], OUT, 7); d.ellipse([905, 1255, 960, 1290], [255, 130, 130]); }
function door(d) { d.rectangle([600, 760, 960, 1562], [150, 95, 55], OUT, 9); d.rectangle([640, 810, 920, 1130], [175, 115, 70], OUT, 5); d.rectangle([640, 1180, 920, 1510], [175, 115, 70], OUT, 5); d.ellipse([900, 1130, 936, 1166], YEL, OUT, 5); }
const S = {
  x1: say('juan', 'smug', [['HANAP KAYO NG INAANAK!', 'r', .3]], 'point'),
  x2: say('tatay', 'smug', [['MAY PALUGIT DIN!', 'y', .3], ['AGINALDO: SA HUNYO', 'y', .7]], 'clasp'),
  x3: say('juan', 'tired', [['ANG UTANG DIN SANA!', 'r', .2]], 'open'),
  o1: (d, t) => { meal(d, t); star(d, 800, 850, 150, t); head(d, 'NOCHE BUENA', 'SA ENERO?!'); wd(d, 'tatay', 290, .72, t, { expr: 'happy', look: [.8, 0], arms: [150, 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: scene(d => calPage(d, 790, 830, 'ENERO', '13', YEL), 'juan', 'shock', [['ENERO NA PO!', 'r', .3]], 'point'),
  o3: say('tatay', 'smug', [['WALA NANG KAPILA!', 'y', .4]], 'up'),
  n1: (d, t, u, D) => { calPage(d, 270, 690, 'MULA', 'DIS 22', WHITE); calPage(d, 810, 690, 'HANGGANG', 'ENE 13', YEL); d.line([[440, 690], [630, 690]], YEL, 16); d.polygon([[630, 655], [670, 690], [630, 725]], YEL); chip(d, 'PAMASKONG HANDOG', 540, 480, u - .3, WHITE, RED, 64); gifts(d, 8, 1250); src(d, 'PIA, Manila Bulletin, Philstar (Dis 2026)', 1640); return { fy: 1000 }; },
  n2: (d, t, u, D) => { big(d, '95,000+', 640, 230); text_c(d, [540, 830], 'PAMILYA SA LISTAHAN', F(72), WHITE, 7); for (let i = 0; i < 14; i++) if (u > .3 + i * .1) folk(d, 110 + (i % 7) * 145, 1240 + Math.floor(i / 7) * 280, 1.1, i, t); return { fy: 1000 }; },
  t1: say('tatay', 'happy', [['MAY PALUGIT!', 'y', .35]], 'both'),
  j1: say('juan', 'tired', [['PATI ANG UPA!', 'r', .4]], 'clasp'),
  j2: scene((d, t) => { store(d, 800); for (let i = 0; i < 4; i++) heart(d, 620 + i * 120, 672 + Math.sin(t * 3 + i) * 6, 2.6); }, 'juan', 'shock', [['MAY MGA PUSO NA!', 'r', .3]], 'point', { x: 260 }),
  t2: (d, t, u, D) => { const k = u > D * .6; if (k) heart(d, 800, 960, 11 + .5 * Math.sin(t * 6), PINK); else star(d, 800, 960, 170, t); wd(d, 'tatay', 300, .8, t, { expr: 'smug', look: [.8, -.1], arms: [30, 95, 12, 8], seed: 3 }); chip(d, k ? 'PUSO NA!' : 'TIKLUPIN ANG PAROL!', 540, 530, k ? u - D * .6 : u - .2, k ? YEL : WHITE, DARK, k ? 90 : 62); return { sh: shake(u, D * .6, .25, 10), fy: 1000 }; },
  j3: scene(door, 'juan', 'happy', [['MANGANGAROLING PA?', 'd', .2]], 'point'),
  t3: scene(door, 'tatay', ['happy', 'shock'], [['WALANG NAGBUBUKAS?', 'r', .4]], 'up'),
  j4: say('juan', 'smug', [['MAY PASOK NA SILA!', 'y', .2]], 'open'),
  n3: (d, t, u, D) => { text_c(d, [540, 490], 'PARA PATAS', F(90), WHITE, 7); win(d, 830, 'KUHAAN', 'BUKAS'); chip(d, 'MAHABA ANG PALUGIT', 540, 640, u - .5, YEL, DARK, 60); chip(d, 'MAIKLI ANG PILA', 360, 960, u - D * .5, WHITE, GREEN, 72); folk(d, 480, 1562, 1.2, 1, t); folk(d, 330, 1562, 1.2, 3, t); return { fy: 1000 }; },
  _law: lawShot(lawFn),
  j5: (d, t, u, D) => { meal(d, t); for (let i = 0; i < 3; i++) { const y = 1160 - ((t * 60 + i * 60) % 180); d.arc([650 + i * 50, y, 690 + i * 50, y + 50], 90, 270, GREEN, 8); } wd(d, 'juan', 270, .8, t, { expr: 'tired', look: [.8, 0], arms: [30, 85, 12, 8], seed: 0 }); chip(d, 'MAY PALUGIT ANG HAMON?', 540, 530, u - .3, WHITE, RED, 58); return { fy: 1000 }; },
  t4: say('tatay', 'smug', [['AMUYIN MO MUNA!', 'y', .2]], 'point'),
  q9: endCard('ANG TOTOONG BALITA', ['Sa isang lungsod, puwedeng kunin ang', 'pamaskong handog mula Dis 22, 2026', 'hanggang Ene 13, 2027. Mahigit 95,000', 'na may hawak ng card ang nakalista.', 'Layunin: iwas sa mahabang pila.'], 'PIA, Manila Bulletin, Philstar (Dis 2026)', 'Parol: Enero o Hunyo? Isulat sa komento!') };
run({ KEYS, topic: 'NOCHE BUENA SA ENERO', hookTxt: ['', '', ''], KW: ['NOCHE', 'ENERO', 'KAPILA!', 'HULING', 'SIYAMNAPU\'T', 'PALUGIT!', 'UPA', 'PUSO', 'PUSO!', 'PAROL,', 'MANGANGAROLING', 'PASOK', 'MAIKLI', 'IKALABINTATLONG', 'HAMON', 'AMUYIN', 'KOMENTO!'],
  bgs: { x1: 'warm', x2: 'green', x3: 'warm', o1: 'sky', o2: 'warm', o3: 'green', n1: 'navy', n2: 'navy', t1: 'green', j1: 'warm', j2: 'warm', t2: 'green', j3: 'sky', t3: 'sky', j4: 'warm', n3: 'navy', l1: 'navy', j5: 'warm', t4: 'green', q9: 'green' }, flashes: ['o2', 'o3', 'n1', 'n2', 'j1', 't2', 'j4', 'l1', 'j5', 'q9'], shots: S });
