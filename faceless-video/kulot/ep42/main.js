// Balitang Kulot #42 "Senado Ang Teleserye". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "t1", "j1", "n2", "x1", "t2", "n3", "j2", "n4", "t3", "l1", "j3", "t4", "p1", "q9"];
const lawFn = law(['Para maging senador:', '35 taong gulang, katutubong', 'Pilipino, botante, at', 'marunong bumasa at sumulat.'], 'Saligang Batas, Art. VI, Sek. 3');
function tv(d, t, draw, title, sub) { d.rounded_rectangle([70, 560, 1010, 1220], 40, [45, 40, 45], OUT, 10); d.save && d.save(); d.rectangle([110, 600, 970, 1180], [60, 80, 150]); draw && draw(); d.rectangle([110, 1090, 970, 1180], [20, 20, 30]); text_c(d, [540, 1136], sub, F(Math.min(50, fit(d, sub, 50, 800))), YEL, 0); for (const k of [-1, 1]) d.line([[540 + k * 10, 560], [540 + k * 130, 500]], OUT, 10); d.rectangle([240, 1420, 840, 1470], [150, 100, 60], OUT, 6); d.line([[540, 1220], [540, 1420]], OUT, 30); chip(d, title, 540, 470, 1, WHITE, RED, 62); }
const mini = (d, who, x, t, ex, o = {}) => charW(d, who, x, .3, t, { expr: ex, feet: 1085, talk: false, seed: who === 'biro' ? 3 : 5, arms: [40, 40, 12, 12], ...o });
const sofa = d => { d.rounded_rectangle([460, 1180, 1060, 1440], 50, [90, 130, 90], OUT, 8); d.rounded_rectangle([430, 1330, 1080, 1590], 40, [110, 155, 105], OUT, 8); };
const S = {
  o1: (d, t) => { head(d, 'SENADO:', 'ANG TELESERYE'); for (let i = 0; i < 5; i++) { d.polygon([[i * 120 - 40, 700], [i * 120 + 80, 700], [i * 60 - 60, 1562], [i * 60 - 160, 1562]], i % 2 ? [150, 20, 40] : [180, 30, 50]); d.polygon([[1120 - i * 120, 700], [1000 - i * 120, 700], [1140 - i * 60, 1562], [1240 - i * 60, 1562]], i % 2 ? [150, 20, 40] : [180, 30, 50]); } wd(d, 'tipid', 540, .8, t, { expr: 'happy', arms: [120 + 12 * Math.sin(t * 5), 120 + 12 * Math.sin(t * 5 + 1), 12, 12], seed: 3 }); return { fy: 1000 }; },
  o2: scene(sofa, 'juan', 'tired', [['ILIPAT PO NATIN!', 'd', .3]], 'open', { x: 250 }),
  o3: say('itay', 'shock', [['HUWAG!', 'r'], ['MAY HABULAN NA!', 'y', .4]], 'both'),
  n1: (d, t, u, D) => { tv(d, t, () => { for (let i = 0; i < 6; i++) d.rectangle([560 + i * 70, 1090 - i * 62 - 62, 970, 1090 - i * 62], [200, 180, 150], OUT, 4); charW(d, 'biro', 260 + ((t * 160) % 300), .3, t, { expr: 'shock', feet: 1085, run: t * 7, talk: false, seed: 3 }); }, 'KABANATA 1: MAYO', u > D * .6 ? 'BAGONG PINUNO!' : 'ANG PAGBABALIK'); src(d, 'Philstar, GMA, ABS-CBN (Mayo 2026)', 1640); return { fy: 1000 }; },
  t1: say('itay', 'happy', [['MAY KONTRABIDA!', 'r', .05], ['SINO ANG BIDA?', 'y', .5]], 'up'),
  j1: say('juan', 'smug', [['WALA PO YATA!', 'y', .1]], 'think'),
  n2: (d, t, u, D) => { tv(d, t, () => { seat(d, 540, 1085, .62); mini(d, 'ambag', 270, t, 'angry', { arms: [20, 95, 12, 8], look: [.8, 0] }); mini(d, 'biro', 810, t, 'angry', { arms: [95, 20, 8, 12], look: [-.8, 0] }); }, 'KABANATA 2: HUNYO', '2 PINUNO, 1 UPUAN'); src(d, 'Inquirer, GMA, Rappler (Hun 2026)', 1640); return { fy: 1000 }; },
  x1: say('juan', 'sleepy', [['MATULOG NA PO TAYO!', 'd', .2]], 'open'),
  t2: say('itay', 'smug', [['KAMBAL SILA!', 'y', .1]], 'point'),
  n3: (d, t, u, D) => { tv(d, t, () => { for (let i = 0; i < 4; i++) chair(d, 250 + i * 190, 1085, .75); text_c(d, [540, 690], '32', F(150), YEL, 9); }, 'KABANATA 3: AGOSTO', 'KULANG ANG MIYEMBRO'); src(d, 'GMA, Manila Times, Inquirer (Ago 2026)', 1640); return { fy: 1000 }; },
  j2: say('juan', 'happy', [['NAUBUSAN NG ARTISTA?', 'y', .2]], 'think'),
  n4: (d, t, u, D) => { tv(d, t, () => { const k = u > D * .6; text_c(d, [k ? 330 : 540, 840], '16', F(200), k ? [150, 150, 165] : WHITE, 10); if (k) { d.line([[230, 900], [430, 780]], RED, 18); text_c(d, [750, 840], '14', F(240), YEL, 11); } }, 'KABANATA 4: SETYEMBRE', 'ANG NUMERONG NAGBAGO'); src(d, 'Rappler, GMA, Inquirer (Set 2026)', 1640); return { sh: shake(u, D * .6, .3, 12), fy: 1000 }; },
  t3: say('itay', 'shock', [['PATI ANG NUMERO!', 'r', .1], ['LIHIM NA PAGKATAO!', 'y', .5]], 'both'),
  _law: lawShot(lawFn),
  j3: say('juan', 'smug', [['WALANG MATEMATIKA?', 'r', .2]], 'open'),
  t4: say('itay', 'smug', [['HALATA NGA!', 'y', .1]], 'clasp'),
  p1: (d, t, u, D) => { wd(d, 'tipid', 540, .8, t, { expr: 'smug', arms: [150, 60, 12, 12], seed: 3 }); chip(d, 'ITUTULOY...', 540, 530, u - .2, YEL, DARK, 96); return { fy: 1000 }; },
  q9: endCard('ANG TOTOONG BALITA', ['Mayo: bumalik ang isang senador at may', 'bagong pinuno. Hunyo: dalawang nag-angkin', 'ng puwesto. Agosto: 32 komiteng kulang.', 'Setyembre: 14 na boto sa halip na 16.', 'Lahat, taong 2026.'], 'Philstar, GMA, Inquirer, Rappler (2026)', 'Bida o kontrabida? Isulat sa komento!') };
run({ KEYS, topic: 'SENADO: ANG TELESERYE', hookTxt: ['', '', ''], KW: ['SENADO!', 'HABULAN', 'KABANATA.', 'HAGDAN.', 'KONTRABIDA', 'BIDA?', 'PINUNO,', 'KAMBAL', 'KOMITE', 'ARTISTA?', 'LABING-APAT.', 'LIHIM', 'BUMASA', 'MATEMATIKA?', 'HALATA', 'ABANGAN', 'KOMENTO!'],
  bgs: { o1: 'hall', o2: 'warm', o3: 'green', n1: 'navy', t1: 'green', j1: 'warm', n2: 'navy', x1: 'warm', t2: 'green', n3: 'navy', j2: 'warm', n4: 'navy', t3: 'green', l1: 'navy', j3: 'warm', t4: 'green', p1: 'hall', q9: 'green' }, flashes: ['o2', 'o3', 'n1', 'n2', 'n3', 'n4', 't3', 'l1', 'p1', 'q9'], shots: S });
