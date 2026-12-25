// Balitang Kulot #66 "Present ang Bata, Absent ang Silid". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "a1", "x1", "x2", "n2", "j2", "a2", "n3", "j3", "a3", "l1", "j4", "a4", "q9"];
const lawFn = law(["Edukasyon ang dapat bigyan", "ng pinakamalaking bahagi", "ng budget ng bansa."], "Saligang Batas, Art. XIV, Sek. 5(5)");
const S = {
  o1: (d, t) => { puno(d, 800, 1562, t); head(d, 'NARITO PO KAMI!', 'NASAAN ANG SILID?'); wd(d, 'antok', 290, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'shock', [['NARITO PO!', 'g'], ['NASAAN ANG SILID?', 'r', .4]], 'up'),
  o3: say('antok', 'smug', [['LIBAN SIYA, IHO!', 'y', .1]], 'open'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'HUN 8', '2026', YEL); text_c(d, [690, 640], 'PASUKAN', F(92), WHITE, 8); if (u > D * .45) big(d, '143,543', 880, 190); if (u > D * .8) chip(d, 'KULANG NA SILID-ARALAN', 540, 1030, u - D * .8, WHITE, RED, 60); }, 'DepEd, ayon sa Philstar (Hul 26, 2026)', 1110),
  j1: say('juan', 'tired', [['SAAN PO KAMI UUPO?', 'd', .1]], 'open'),
  a1: act('antok', 270, .76, 'happy', 'point', (d, t) => { puno(d, 800, 1562, t); for (const x of [650, 950]) chair(d, x, 1562, .6); }, [['SA ILALIM NG MANGGA!', 'g', .05], ['MAY MERYENDA PA!', 'y', .65]]),
  x1: say('juan', 'smug', [['MAY PISARA PO BA?', 'd', .1]], 'think'),
  x2: act('antok', 270, .76, 'smug', 'point', (d, t) => { d.rectangle([640, 700, 960, 1562], [150, 105, 65], OUT, 8); text_c(d, [800, 900], 'A B C', F(84), WHITE, 6); text_c(d, [800, 1040], 'JUAN + NENA', F(42), YEL, 5); d.polygon([[800, 1150], [730, 1080], [765, 1050], [800, 1080], [835, 1050], [870, 1080]], RED, OUT, 5); }, [['HUWAG BURAHIN ANG PUSO!', 'r', .4]]),
  n2: info((d, t, u, D) => { text_c(d, [540, 480], 'ALIN ANG TAMA?', F(84), WHITE, 7); card(d, 100, 600, 420, 330); text_c(d, [310, 680], 'DepEd', F(58), DARK, 0); text_c(d, [310, 810], '143,543', F(88), RED, 0); card(d, 560, 600, 420, 330, YEL); text_c(d, [770, 680], 'EDCOM 2', F(58), DARK, 0); text_c(d, [770, 810], '166,000+', F(84), RED, 0); }, 'Philstar (Hul 25 at 26, 2026)', 1040),
  j2: say('juan', 'shock', [['ALIN PO ANG TAMA?', 'd', .1]], 'both'),
  a2: say('antok', 'smug', [['TAKDANG-ARALIN MO IYAN!', 'r', .1]], 'point'),
  n3: info((d, t, u, D) => { [['UMAGA', YEL, 280], ['HAPON', ORANGE, 800]].forEach(([s, c, x], i) => { if (u > D * (.3 + i * .3)) { card(d, x - 200, 520, 400, 480, c); text_c(d, [x, 590], s, F(76), DARK, 0); d.ellipse([x - 70, 660, x + 70, 800], WHITE, OUT, 6); d.line([[x, 730], [x, 680]], OUT, 8); d.line([[x, 730], [x + (i ? -34 : 34), 750]], OUT, 8); text_c(d, [x, 900], i ? '12 NN - 6 PM' : '6 AM - 12 NN', F(46), DARK, 0); } }); }, 'Halimbawang oras. SunStar (Hun 2026)', 1080),
  j3: say('juan', 'shock', [['MAINIT PA ANG UPUAN!', 'r', .1]], 'hip'),
  a3: say('antok', 'happy', [['PAMANA NG PANG-UMAGA!', 'y', .1]], 'up'),
  j4: say('juan', 'smug', [['KAPAG UMULAN PO?', 'd', .1]], 'think'),
  a4: act('antok', 280, .78, 'happy', 'both', (d, t) => { puno(d, 800, 1562, t); for (let i = 0; i < 26; i++) { const x = (i * 149) % 1080, y = 640 + ((i * 97 + t * 900) % 900); d.line([[x, y], [x - 12, y + 44]], [90, 160, 235], 7); } }, [['ARALIN: TUBIG!', 'b', .2]]),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Hunyo 2026: 143,543 ang kulang na", "silid-aralan ayon sa DepEd; mahigit", "166,000 ayon sa EDCOM 2. Sa Gitnang", "Visayas, may dalawang salitan ng klase."], "Philstar, SunStar (Hun at Hul 2026)", "40 o 60 sa klase? Isulat sa komento!") };
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG HUNYO 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: "PRESENT ANG BATA, ABSENT ANG SILID", hookTxt: ['', '', ''], KW: ["NARITO", "SILID-ARALAN?", "LIBAN", "APATNAPUNG", "UUPO?", "MANGGA!", "PISARA", "PUSO!", "ANIMNAPUNG", "TAMA?", "TAKDANG-ARALIN", "SALITAN", "UPUAN", "PAMANA", "UMULAN", "TUBIG!", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "j1": "warm", "a1": "sky", "x1": "warm", "x2": "sky", "n2": "navy", "j2": "warm", "a2": "green", "n3": "navy", "j3": "warm", "a3": "green", "l1": "navy", "j4": "warm", "a4": "sky", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
