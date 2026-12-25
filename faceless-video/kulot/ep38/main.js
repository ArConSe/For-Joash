// Balitang Kulot #38 "Dalawang Pangulo Isang Upuan". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "x1", "j1", "m1", "b1", "j2", "m2", "n2", "x2", "x3", "n3", "j3", "b2", "l1", "j4", "m3", "j5", "q9"];
const lawFn = law(['Ang pangulo ng Senado ay', 'inihahalal ng mayorya', 'ng LAHAT ng miyembro', 'ng Senado.'], 'Saligang Batas, Art. VI, Sek. 16(1)');
const both = (d, t, e1, e2, y = .72) => { seat(d, 540, 1562, 1.15); wd(d, 'ambag', 220, y, t, { expr: e1, look: [.8, 0], arms: [20, 95 + 8 * Math.sin(t * 7), 12, 8], seed: 3 }); wd(d, 'biro', 860, y, t, { expr: e2, look: [-.8, 0], arms: [95 + 8 * Math.sin(t * 7 + 1), 20, 8, 12], seed: 5 }); };
const S = {
  x1: say('juan', 'happy', [['2 PANGULO, 2 LINGGO', 'd', .1], ['ARAW NG MGA PUSO?', 'r', .55]], 'open'),
  x2: scene(d => { seat(d, 790, 1562, 1.2); d.line([[600, 1270], [980, 1270]], YEL, 12); }, 'ambag', 'smug', [['AKO SA SANDALAN!', 'y', .5]], 'point'),
  x3: scene(d => { seat(d, 790, 1562, 1.2); d.line([[600, 1270], [980, 1270]], YEL, 12); }, 'biro', 'happy', [['AKO SA KUTSON!', 'y', .2]], 'point'),
  o1: (d, t) => { head(d, 'DALAWANG PANGULO', 'ISANG UPUAN'); both(d, t, 'angry', 'shock'); return { fy: 1000 }; },
  o2: say('biro', 'angry', [['HINDI! AKO!', 'r', .1]], 'up'),
  o3: scene(d => seat(d, 780, 1562, 1.4), 'juan', 'shock', [['ISA LANG ANG UPUAN!', 'r', .3]], 'point'),
  n1: (d, t, u, D) => { hall(d); both(d, t, 'smug', 'smug', .66); calPage(d, 540, 610, 'HUNYO', '2026', YEL); chip(d, '2 LINGGO, 2 PINUNO', 540, 820, u - D * .45, WHITE, RED, 66); src(d, 'Inquirer, GMA, Rappler, Manila Times (Hun 2026)', 1690); return { fy: 1000 }; },
  j1: say('juan', 'happy', [['SINO ANG NAUNA?', 'd', .2]], 'think'),
  m1: scene(d => seat(d, 790, 1562, 1.2), 'ambag', 'smug', [['UNANG UMUPO!', 'y', .2]], 'point'),
  b1: scene(d => seat(d, 790, 1562, 1.2), 'biro', 'smug', [['HULING TUMAYO!', 'y', .2]], 'up'),
  j2: (d, t, u, D) => { d.rounded_rectangle([600, 1180, 1000, 1562], 30, [60, 65, 80], OUT, 8); for (const x of [700, 900]) { const b = 1 + .08 * Math.sin(t * 12); d.ellipse([x - 78 * b, 1380 - 78 * b, x + 78 * b, 1380 + 78 * b], [35, 35, 45], OUT, 6); d.ellipse([x - 26, 1354, x + 26, 1406], [190, 190, 200]); } for (let i = 0; i < 3; i++) { const y = 1100 - ((t * 140 + i * 130) % 400), x = 700 + i * 100; d.ellipse([x - 26, y - 20, x + 18, y + 18], YEL, OUT, 4); d.line([[x + 15, y], [x + 15, y - 80]], YEL, 9); } wd(d, 'juan', 300, .8, t, { expr: 'happy', arms: [150 + 9 * Math.sin(t * 8), 90, 12, 8], seed: 0 }); chip(d, u < D * .5 ? 'TUGTOG MUNA!' : 'UPO!', 540, 530, u < D * .5 ? u - .1 : u - D * .65, YEL, DARK, 84); return { fy: 1000 }; },
  m2: say('ambag', 'smug', [['WALANG TUGTOG!', 'd'], ['MAY ABOGADO KAMI!', 'y', .5]], 'hip'),
  n2: (d, t, u, D) => { seat(d, 540, 1450, 1.5); if (u > D * .25) for (let i = 0; i < 9; i++) d.line([[540, 700 + i * 85], [540, 740 + i * 85]], YEL, 14); chip(d, 'HATIAN SA PUWESTO?', 540, 500, u - .2, YEL, DARK, 66); stamp(d, 'TINANGGIHAN', 540, 1100, u - D * .6, -8, RED, 110); return { sh: shake(u, D * .6, .3, 12), fy: 1000 }; },
  n3: (d, t, u, D) => { hall(d); seat(d, 540, 1562, 1.3); chip(d, 'UMATRAS ANG ISA', 540, 500, u - .4, WHITE, RED, 70); chip(d, 'MAY BAGONG PINUNO', 540, 650, u - D * .55, WHITE, GREEN, 66); if (u > D * .55) for (let i = 0; i < 22; i++) d.rectangle([(i * 157) % 1040 + 10, 740 + ((i * 97 + t * 260) % 800), (i * 157) % 1040 + 30, 764 + ((i * 97 + t * 260) % 800)], C5[i % 5]); return { fy: 1000 }; },
  j3: scene(d => { for (const [x, y] of [[640, 1562], [900, 1562], [770, 1290]]) chair(d, x, y, .85); }, 'juan', 'tired', [['SINO ANG MAGLILIGPIT?', 'd', .3]], 'open', { x: 260 }),
  b2: say('biro', 'smug', [['HINDI KO TRABAHO!', 'r', .1]], 'open'),
  _law: lawShot(lawFn),
  j4: (d, t, u, D) => { cu(d, 'juan', t, { expr: u > D * .6 ? 'happy' : 'smug', arms: [8, 150 + 8 * Math.sin(t * 8), 12, 12] }); chip(d, u < D * .6 ? 'ISA LANG SA BAHAY...' : 'SI NANAY!', 540, 490, u < D * .6 ? u - .1 : u - D * .6, u < D * .6 ? WHITE : YEL, u < D * .6 ? DARK : RED, u < D * .6 ? 64 : 110); return { sh: shake(u, D * .6, .3, 12), fy: 850 }; },
  m3: say('ambag', 'shock', [['WALANG KUMOKONTRA?', 'd']], 'open'),
  j5: say('juan', 'smug', [['SUBUKAN PO NINYO!', 'r']], 'hip'),
  q9: endCard('ANG TOTOONG BALITA', ['Hunyo 2026: dalawang senador ang', 'nag-angkin ng pagkapangulo ng Senado', 'sa loob ng dalawang linggo, hanggang', 'umatras ang isa at naghalal ng bagong', 'pinuno noong Hunyo 17.'], 'Inquirer, GMA, Rappler, Manila Times (Hun 2026)', 'Nanay o Tatay? Isulat sa komento!') };
run({ KEYS, topic: 'DALAWANG PANGULO, ISANG UPUAN', hookTxt: ['', '', ''], KW: ['PANGULO', 'UPUAN!', 'LINGGO,', 'UNANG', 'HULING', 'MAGPAPATUGTOG', 'ABOGADO', 'HATIAN', 'TINANGGIHAN', 'UMATRAS', 'MAGLILIGPIT', 'TRABAHO', 'MAYORYA', 'NANAY!', 'SUBUKAN', 'KOMENTO!'],
  bgs: { x1: 'warm', x2: 'green', x3: 'red', o1: 'hall', o2: 'red', o3: 'warm', n1: 'navy', j1: 'warm', m1: 'green', b1: 'red', j2: 'warm', m2: 'green', n2: 'navy', n3: 'navy', j3: 'warm', b2: 'red', l1: 'navy', j4: 'warm', m3: 'green', j5: 'warm', q9: 'green' }, flashes: ['o2', 'o3', 'n1', 'b1', 'j2', 'n2', 'n3', 'l1', 'j4', 'q9'], shots: S });
