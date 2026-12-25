// Balitang Kulot #68 "Multa sa Tiyan". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "x1", "j1", "t1", "x2", "j2", "u1", "t2", "u2", "l1", "t3", "j3", "u3", "q9"];
const lawFn = law(["Pinakamataas na multa sa", "ordinansa ng isang bayan:", "P2,500, o hanggang", "6 na buwang kulong."], "RA 7160, Sek. 447(a)(1)(iii)");
const S = {
  o1: (d, t) => { wd(d, 'hubad', 790, .8, t, { expr: 'shock', look: [-.8, 0], arms: [60, 60, 12, 12], seed: 5, talk: false }); head(d, 'BAWAL ANG HUBAD', 'NA TIYAN!'); wd(d, 'usok', 280, .8, t, { expr: 'angry', look: [.8, 0], arms: [30, 95 + 8 * Math.sin(t * 7), 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('hubad', 'smug', [['HINDI ITO HUBAD!', 'd'], ['MAINIT LANG!', 'r', .55]], 'open'),
  o3: say('usok', 'angry', [['10 TAON NANG MAINIT?', 'r', .1]], 'hip'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'SET 17', '2026', YEL); text_c(d, [700, 600], 'ISANG BAYAN', F(74), WHITE, 8); text_c(d, [700, 690], 'SA CEBU', F(74), YEL, 8); if (u > D * .4) { card(d, 200, 850, 680, 180); text_c(d, [540, 905], 'BAWAL WALANG', F(62), RED, 0); text_c(d, [540, 978], 'PANG-ITAAS', F(62), DARK, 0); } }, 'SunStar Cebu (Set 2026)', 1080),
  n2: info((d, t, u, D) => { ['UNA: BABALA O SERBISYO', 'IKALAWA: P1,000', 'IKATLO: P2,000 O KULONG'].forEach((s, i) => { if (u > D * (.05 + i * .3)) { card(d, 110, 520 + i * 160, 860, 125, i % 2 ? YEL : WHITE); text_c(d, [540, 584 + i * 160], s, F(58), i === 2 ? RED : DARK, 0); } }); }, 'SunStar Cebu (Set 2026)', 1060),
  x1: say('hubad', 'shock', [['MAS MAHAL PA', 'd'], ['SA DAMIT KO!', 'r', .5]], 'both'),
  j1: say('juan', 'tired', [['MAGDAMIT NA PO KAYO!', 'd', .1]], 'clasp'),
  t1: say('hubad', 'happy', [['MAY DAMIT AKO!', 'g'], ['NASA BALIKAT!', 'y', .5]], 'up'),
  x2: say('usok', 'smug', [['DOON BA ANG TIYAN MO?', 'r', .3]], 'think'),
  j2: say('juan', 'smug', [['DAMIT BA ANG BIMPO?', 'd', .1]], 'think'),
  u1: say('usok', 'tired', [['DEPENDE SA LAKI!', 'y', .2]], 'open'),
  t2: say('hubad', 'happy', [['PINAGPAGURAN KO ITO!', 'd'], ['20 TAON!', 'r', .65]], 'hip'),
  u2: say('usok', 'happy', [['ANG GANDA NG PUNDASYON!', 'g', .1]], 'both'),
  t3: say('hubad', 'smug', [['KUNG KALAHATI LANG?', 'd', .2]], 'think'),
  j3: say('juan', 'happy', [['MAY TAWAD ANG SENIOR?', 'g', .2]], 'up'),
  u3: say('usok', 'smug', [['20%!', 'y'], ['NG TIYAN!', 'r', .55]], 'point'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Setyembre 17, 2026: inaprubahan ng isang", "bayan sa Cebu ang ordinansa laban sa", "paglalakad nang walang pang-itaas:", "babala, P1,000, at P2,000 o kulong sa", "ikatlong huli."], "SunStar Cebu (Set 2026)", "Tatay o tiyuhin? Isulat sa komento!") };
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG SETYEMBRE 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: "MULTA SA TIYAN", hookTxt: ['', '', ''], KW: ["TIYAN!", "MAINIT", "SAMPUNG", "CEBU", "BABALA", "DAMIT", "MAGDAMIT", "BALIKAT!", "BIMPO", "DEPENDE", "PINAGPAGURAN", "PUNDASYON!", "KALAHATI", "SENIOR?", "PORSIYENTO!", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "sky", "o3": "green", "n1": "navy", "n2": "navy", "x1": "green", "j1": "warm", "t1": "green", "x2": "green", "j2": "warm", "u1": "green", "t2": "sky", "u2": "green", "l1": "navy", "t3": "green", "j3": "warm", "u3": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "l1", "q9"], shots: S });
