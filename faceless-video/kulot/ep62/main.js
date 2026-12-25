// Balitang Kulot #62 "Nasa Trapik pa ang Bayad". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "p1", "n2", "u1", "p2", "n3", "j2", "p3", "l1", "u2", "j3", "u3", "q9"];
const lawFn = law(["Kapag hindi nagpasahod ang", "kontratista, puwede ring", "managot sa manggagawa ang", "kumuha sa kontratista."], "Labor Code, Art. 106 hanggang 109");
const S = {
  o1: (d, t) => { road(d); kotse(d, 760, 1580, 1.25, WHITE, t); head(d, 'NAKAUWI NA SILA!', 'ANG BAYAD NAMIN?'); wd(d, 'tsuper', 270, .8, t, { expr: 'shock', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('tipid', 'happy', [['PAPUNTA NA!', 'g'], ['NASA TRAPIK LANG!', 'y', .45]], 'up'),
  o3: say('tsuper', 'tired', [['NOBYEMBRE PA IYON!', 'r', .1]], 'open'),
  n1: info((d, t, u, D) => { road(d); calPage(d, 250, 640, 'NOB', '2026', YEL); text_c(d, [690, 640], 'MGA BISITA', F(82), WHITE, 8); for (let i = 0; i < 4; i++) kotse(d, 170 + i * 250, 1000, .6, i % 2 ? DARK : WHITE, t); if (u > D * .7) chip(d, 'PATI SENADOR, NAIPIT', 540, 830, u - D * .7, WHITE, RED, 62); }, 'GMA (Nob 2026)', 1080),
  j1: say('juan', 'happy', [['PANTAY-PANTAY TAYO!', 'g', .1], ['SA TRAPIK!', 'r', .7]], 'both'),
  p1: say('tipid', 'smug', [['PAGKAKAISA!', 'y', .2]], 'clasp'),
  n2: info((d, t, u, D) => { calPage(d, 250, 640, 'DIS', '2026', YEL); card(d, 460, 510, 510, 280); text_c(d, [715, 580], 'BAYAD:', F(66), DARK, 0); text_c(d, [715, 700], u > D * .5 ? 'WALA PA' : '...', F(92), RED, 0); for (let i = 0; i < 4; i++) folk(d, 210 + i * 220, 1090, 1.2, i, t); }, 'Tribune, Manila Times, PNA (Dis 2026)', 1130),
  u1: say('tsuper', 'happy', [['NAIHATID KO SA ORAS!', 'g', .1]], 'up'),
  p2: say('tipid', 'smug', [['MAGALING!', 'g'], ['ANG BAYAD, WALANG DRAYBER!', 'r', .3]], 'point'),
  n3: info((d, t, u, D) => { ['GOBYERNO', 'KONTRATISTA', 'KINUHA NIYA', 'TSUPER'].forEach((s, i) => { if (u > D * i * .16) { card(d, 270, 470 + i * 160, 540, 100, i % 2 ? YEL : WHITE); text_c(d, [540, 521 + i * 160], s, F(56), DARK, 0); if (i) text_c(d, [880, 440 + i * 160], i === 1 ? 'BAYAD' : '?', F(48), i === 1 ? [120, 255, 150] : RED, 6); } }); }, 'PNA, Manila Times (Dis 22 hanggang 24, 2026)', 1110),
  j2: say('juan', 'shock', [['MAY KINUHA PA...', 'd', .2], ['TAPOS MAY KINUHA PA?', 'r', .6]], 'think'),
  p3: say('tipid', 'happy', [['PARANG PASA-LOAD!', 'y'], ['NAUUBOS SA DAAN!', 'r', .55]], 'open'),
  u2: act('tsuper', 300, .8, 'tired', 'calm', (d) => { win(d, 800, 'KAHERO', 'SARADO'); }, [['MAGHIHINTAY AKO RITO!', 'd', .1]]),
  j3: say('juan', 'smug', [['SAAN KAYO PUMARADA?', 'd', .1]], 'think'),
  u3: say('tsuper', 'smug', [['SA PUSO NG GOBYERNO!', 'g', .1], ['BAWAL MAGTAGAL!', 'r', .6]], 'both'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Disyembre 2026: may mga may-ari ng", "sasakyan na nagsabing hindi pa sila bayad", "sa ASEAN. Ayon sa Malakanyang, bayad na", "ang kontratista at pinababayaran sa", "kaniya ang mga kinuha niya."], "Tribune, Manila Times, PNA, Abante (Dis 2026)", "Kaibigan o kamag-anak? Isulat sa komento!") };
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG NOBYEMBRE 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: "NASA TRAPIK PA ANG BAYAD", hookTxt: ['', '', ''], KW: ["BISITA!", "BAYAD", "TRAPIK", "NOBYEMBRE", "SENADOR,", "TRAPIK!", "PAGKAKAISA,", "NAIHATID", "DRAYBER!", "KONTRATISTA,", "KINUHA", "PASA-LOAD,", "BINTANA!", "PUMARADA?", "PUSO", "MAGTAGAL!", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "green", "o3": "green", "n1": "navy", "j1": "warm", "p1": "green", "n2": "navy", "u1": "green", "p2": "green", "n3": "navy", "j2": "warm", "p3": "green", "l1": "navy", "u2": "sky", "j3": "warm", "u3": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
