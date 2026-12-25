// Balitang Kulot #47 "Tumaas ang Pamasahe". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "x1", "x2", "n2", "x3", "x4", "j1", "u1", "j2", "p1", "n3", "u2", "j3", "l1", "t1", "u3", "t2", "q9"];
const lawFn = law(['20% bawas sa pamasahe ng', 'estudyante, kahit Sabado,', 'Linggo, pista o bakasyon.', 'Ipakita ang ID.'], 'RA 11314 (Student Fare Discount Act)');
const S = {
  o1: (d, t) => { road(d); jeepney(d, 730, 1575, .95, t); head(d, 'P14 NA ANG PASAHE!', 'NASAAN ANG DYIP?'); wd(d, 'tsuper', 230, .74, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: (d, t, u, D) => { road(d); sign(d, 830, 1000, ['SAKAYAN'], .75); d.line([[830, 1098], [830, 1562]], OUT, 16); wd(d, 'juan', 310, .8, t, { expr: 'shock', look: [.8, 0], arms: [30, 100, 12, 8], seed: 0 }); chip(d, 'NASAAN ANG DYIP?', 540, 540, u - D * .35, WHITE, RED, 72); return { fy: 1000 }; },
  o3: say('tsuper', 'smug', [['NAKAWELGA!', 'r']], 'both'),
  n1: (d, t, u, D) => { calPage(d, 260, 640, 'SET 28', '2026', YEL); if (u > D * .35) { card(d, 450, 520, 550, 130); text_c(d, [725, 588], 'DYIP: P13 → P14', F(60), RED, 0); } if (u > D * .7) { card(d, 450, 680, 550, 130); text_c(d, [725, 748], 'MODERNO: P15 → P17', F(48), RED, 0); } jeepney(d, 540, 1575, .95, t); src(d, 'Minimum na pasahe. GMA, SunStar, Manila Bulletin', 900); return { fy: 1000 }; },
  x1: say('juan', 'shock', [['PISO LANG PO?', 'd'], ['PARANG P10!', 'r', .5]], 'open'),
  x2: say('tsuper', 'smug', [['2 SAKAY KA!', 'y'], ['PAUWI PA LANG IYAN!', 'r', .5]], 'point'),
  n2: (d, t, u, D) => { road(d); for (let i = 0; i < 5; i++) { const x = 130 + i * 205, y = 1000 + Math.sin(t * 5 + i) * 16; d.line([[x, y + 60], [x, 1430]], [150, 100, 60], 14); card(d, x - 88, y - 60, 176, 130, i % 2 ? WHITE : YEL); text_c(d, [x, y + 6], ['KULANG', 'DAGDAG', 'KULANG', 'DIESEL', 'KULANG'][i], F(36), RED, 0); folk(d, x, 1580, 1.15, i, t); } chip(d, 'WELGA SA PAREHONG ARAW', 540, 520, u - .4, WHITE, RED, 58); src(d, 'GMA (27 at 28 Set 2026)', 640); return { fy: 1000 }; },
  x3: say('juan', 'tired', [['NAGBAYAD NA AKO!', 'r', .1], ['SAAN ISASAKAY ANG P14?', 'y', .5]], 'open'),
  x4: say('tsuper', 'smug', [['BAKA P15 NA BUKAS!', 'y', .35]], 'think'),
  j1: say('juan', 'smug', [['MAHAL ANG WALA!', 'd'], ['MAS MAHAL ANG MERON!', 'r', .5]], 'think'),
  u1: say('tsuper', 'happy', [['MALALIM IYAN!', 'd'], ['BAYAD MUNA!', 'y', .55]], 'point'),
  j2: (d, t, u) => { road(d); charW(d, 'juan', 540, .82, t, { expr: 'tired', run: t * 5, feet: K.FEET, seed: 0 }); chip(d, 'LALAKAD NA LANG AKO!', 540, 540, u - .2, WHITE, DARK, 62); return { fy: 1000 }; },
  p1: say('tipid', 'happy', [['WALANG DAGDAG ANG PAA!', 'y', .3]], 'up'),
  n3: (d, t, u, D) => { text_c(d, [540, 480], 'PARA PATAS', F(92), WHITE, 7); calPage(d, 260, 730, 'DAPAT', 'MARSO', WHITE); calPage(d, 820, 730, 'NATULOY', 'SET', YEL); d.line([[430, 730], [630, 730]], YEL, 16); d.polygon([[630, 695], [670, 730], [630, 765]], YEL); chip(d, 'NAANTALA NG 6 NA BUWAN', 540, 980, u - D * .5, WHITE, RED, 58); src(d, 'Manila Bulletin (17 Mar), GMA (Set 2026)', 1100); return { fy: 1000 }; },
  u2: say('tsuper', 'tired', [['HINDI NAANTALA ANG TIYAN!', 'r', .3]], 'clasp'),
  j3: scene(null, 'juan', 'happy', [['PAREHO PALA TAYO!', 'g', .2]], 'open', { x: 320, with: ['tsuper', 780, .78, 'tired', 'calm'] }),
  _law: lawShot(lawFn),
  t1: (d, t, u) => { road(d); wd(d, 'itay', 540, .84, t, { expr: 'happy', arms: [150, 60, 12, 12], seed: 3 }); chip(d, 'ESTUDYANTE AKO!', 540, 540, u - .1, YEL, DARK, 78); return { fy: 1000 }; },
  u3: say('tsuper', 'smug', [['NG ANO PO?', 'd']], 'think'),
  t2: say('itay', 'smug', [['NG BUHAY!', 'r']], 'both'),
  q9: endCard('ANG TOTOONG BALITA', ['Setyembre 28, 2026: tumaas ng P1 ang', 'minimum sa tradisyonal na dyip (P14) at', 'P2 sa makabago (P17). May welga at', 'protesta mula araw ding iyon. Marso pa', 'inaprubahan ang dagdag.'], 'GMA, SunStar, Manila Bulletin (2026)', 'Maghintay o maglakad? Isulat sa komento!') };
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG SETYEMBRE 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: 'TUMAAS ANG PAMASAHE', hookTxt: ['', '', ''], KW: ['KATORSE', 'DYIP?', 'NAKAWELGA!', 'PISO', 'SAMPU', 'PAUWI', 'NAGWELGA', 'ISASAKAY', 'KINSE', 'MERON!', 'BAYAD', 'LALAKAD', 'PAA!', 'NAANTALA,', 'TIYAN', 'DALAWAMPUNG', 'ESTUDYANTE', 'BUHAY!', 'KOMENTO!'],
  bgs: { o1: 'sky', o2: 'warm', o3: 'green', n1: 'navy', x1: 'warm', x2: 'green', n2: 'sky', x3: 'warm', x4: 'green', j1: 'warm', u1: 'green', j2: 'sky', p1: 'sky', n3: 'navy', u2: 'green', j3: 'warm', l1: 'navy', t1: 'sky', u3: 'green', t2: 'red', q9: 'green' }, flashes: ['o2', 'o3', 'n1', 'n2', 'x3', 'j2', 'n3', 'l1', 't2', 'q9'], shots: S });
