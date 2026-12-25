// Balitang Kulot #37 "Absent Tapos Takbo". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "x1", "x2", "j1", "b1", "j2", "b2", "j3", "b3", "l1", "l3", "j4", "b4", "q9"];
const FEETY = K.FEET;
const lawFn = law(['Habang may sesyon, hindi', 'maaresto ang mambabatas', 'kung ang parusa ay hindi', 'lampas sa 6 na taon.', 'Mas mabigat? Hindi na sakop.'], 'Saligang Batas, Art. VI, Sek. 11');
function stairs(d, sc = 0) { for (let i = 0; i < 9; i++) d.rectangle([380 + i * 90, 1562 - i * 88 - 88, 1100, 1562 - i * 88], [205 - i * 6, 185 - i * 6, 160 - i * 5], OUT, 6); d.line([[400, 1240], [1100, 555]], [150, 40, 50], 18); }
const runner = (d, x, y, s, t, ex) => charW(d, 'biro', x, s, t, { expr: ex, feet: y, run: t * 7, seed: 3, look: [.8, -.2] });
const S = {
  x1: say('juan', 'happy', [['MAY BARYA SA LARO?', 'd', .2]], 'think', { over: (d, t) => { for (let i = 0; i < 3; i++) d.ellipse([110 + i * 330, 600 + Math.sin(t * 5 + i) * 14, 176 + i * 330, 666 + Math.sin(t * 5 + i) * 14], YEL, OUT, 6); } }),
  x2: say('biro', 'smug', [['HINDI, IHO!', 'd'], ['DAHILAN ANG NAIIPON!', 'y', .45]], 'open'),
  o1: (d, t, u) => { stairs(d); head(d, 'ILANG BUWANG ABSENT', 'TAPOS TUMAKBO?'); runner(d, 300 + u * 40, FEETY, .75, t, 'shock'); return { fy: 1000 }; },
  o2: scene(d => calPage(d, 800, 800, 'HULI NG', 'BUWAN', YEL), 'juan', 'angry', [['ILANG BUWAN NA!', 'r', .3]], 'point'),
  o3: say('biro', 'happy', [['KAYA TUMATAKBO!', 'y', .2]], 'both'),
  n1: (d, t, u, D) => { hall(d); seat(d, 540, 1562, 1.25); calPage(d, 540, 640, 'MAYO', '2026', YEL); chip(d, 'BALIK MATAPOS ANG ILANG BUWAN', 540, 870, u - D * .5, WHITE, RED, 48); return { fy: 1000 }; },
  n2: (d, t, u, D) => { d.rounded_rectangle([90, 560, 990, 1420], 40, DARK, OUT, 9); d.rectangle([130, 610, 950, 1330], [120, 200, 245]); for (let i = 0; i < 7; i++) d.rectangle([330 + i * 90, 1330 - i * 85 - 85, 950, 1330 - i * 85], [230, 170, 70], OUT, 5); for (let i = 0; i < 4; i++) d.ellipse([400 + i * 130, 1080 - i * 118 + Math.sin(t * 5 + i) * 10, 446 + i * 130, 1126 - i * 118 + Math.sin(t * 5 + i) * 10], YEL, OUT, 5); const j = Math.abs(Math.sin(t * 4)) * 60; charW(d, 'biro', 230, .42, t, { expr: 'shock', feet: 1325 - j, arms: [150, 150, 12, 12], talk: false, seed: 3 }); text_c(d, [540, 490], 'GINAWA PANG LARO', F(80), WHITE, 7); src(d, 'Philstar, GMA, Rappler (Mayo 2026)', 1450); return { fy: 1000 }; },
  j1: scene(stairs, 'juan', 'happy', [['HINGAL SI LOLO!', 'y', .4]], 'point', { x: 230, s: .74 }),
  b1: say('biro', 'smug', [['ENSAYO LANG!', 'd'], ['NAGPAHINGA MUNA!', 'y', .5]], 'hip'),
  j2: say('juan', 'smug', [['KUNG MANGGAGAWA PO?', 'd', .2]], 'think'),
  b2: say('biro', 'angry', [['BAWAL IYAN!', 'r', .1], ['KALTAS SA SAHOD!', 'r', .55]], 'up'),
  j3: say('juan', 'smug', [['E KAYO PO?', 'y']], 'open'),
  b3: (d, t, u, D) => { hall(d); const go = u > D * .4; if (!go) wd(d, 'biro', 540, .85, t, { expr: 'shock', arms: [60, 60, 12, 12], seed: 3 }); else runner(d, 540 + (u - D * .4) * 420, FEETY, .85, t, 'shock'); chip(d, go ? 'TAKBO!' : 'SANDALI...', 540, 520, go ? u - D * .4 : u - .1, go ? WHITE : YEL, go ? RED : DARK, 96); return { sh: go ? shake(u, D * .4, .3, 12) : undefined, fy: 1000 }; },
  _law: lawShot(lawFn),
  j4: (d, t, u, D) => { sign(d, 270, 800, ['SA HAGDAN'], .85); sign(d, 810, 800, ['SA HALALAN'], .85); d.line([[270, 910], [270, 1562]], OUT, 14); d.line([[810, 910], [810, 1562]], OUT, 14); wd(d, 'juan', 540, .74, t, { expr: 'smug', look: [Math.sin(t * 2), 0], arms: [85, 85, 12, 12], seed: 0 }); chip(d, 'TATAKBO PO SAAN?', 540, 500, u - .1, WHITE, RED, 74); return { fy: 1000 }; },
  b4: say('biro', 'smug', [['ALIN ANG MAS MALAPIT?', 'y', .15]], 'think'),
  q9: endCard('ANG TOTOONG BALITA', ['Mayo 2026: isang senador na may warrant', 'ng ICC ang bumalik sa Senado matapos ang', 'ilang buwang pagliban. Nag-viral ang', 'takbo niya sa hagdan. Hanggang Disyembre,', 'hinahanap pa siya, ayon sa mga ulat.'], 'Philstar, GMA, Rappler (Mayo-Dis 2026)', 'Dapat bang may kaltas? Oo o hindi?') };

run({ KEYS, topic: 'ABSENT TAPOS TAKBO', hookTxt: ['', '', ''], KW: ['HULI', 'HULI,', 'BUWAN', 'TUMATAKBO', 'PAGLIBAN.', 'WARRANT.', 'HAGDAN,', 'LARO', 'HINGAL', 'ENSAYO', 'MANGGAGAWA', 'KALTAS', 'TATAKBO', 'SESYON,', 'ANIM', 'HALALAN?', 'MALAPIT,', 'KOMENTO!'],
  bgs: { x1: 'warm', x2: 'green', o1: 'hall', o2: 'warm', o3: 'red', n1: 'navy', n2: 'navy', j1: 'warm', b1: 'green', j2: 'warm', b2: 'red', j3: 'warm', b3: 'hall', l1: 'navy', l3: 'navy', j4: 'sky', b4: 'green', q9: 'green' }, flashes: ['o2', 'o3', 'n1', 'n2', 'b2', 'b3', 'l1', 'j4', 'q9'], shots: S });
