// Balitang Kulot #65 "Lahat ng Pabor, Pamilya". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "d1", "n2", "j2", "d2", "n3", "j3", "d3", "l1", "j4", "d4", "q9"];
const lawFn = law(["Bawal ang dinastiya sa", "pulitika, ayon sa kahulugan", "na itatakda ng batas."], "Saligang Batas, Art. II, Sek. 26");
const S = {
  o1: (d, t) => { deskW(d, 790, 'PAMILYA'); [['itay', 700, .5], ['juan', 900, .001]].forEach(([w, x, s]) => s > .1 && charW(d, w, x, s, t, { expr: 'happy', feet: 1300, talk: false, arms: [150 + 8 * Math.sin(t * 7), 150, 12, 12], seed: 5 })); charW(d, 'don', 900, .42, t + 1, { expr: 'happy', feet: 1300, talk: false, arms: [150, 150 + 8 * Math.sin(t * 7), 12, 12], seed: 4 }); head(d, 'BAWAL ANG DINASTIYA!', 'PABOR ANG PAMILYA!'); wd(d, 'don', 280, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('itay', 'happy', [['AKO! AKO RIN!', 'g'], ['PATI SI BUNSO!', 'y', .55]], 'both'),
  o3: say('juan', 'shock', [['ISANG PAMILYA LANG KAYO!', 'r', .15]], 'point'),
  n1: info((d, t, u, D) => { calPage(d, 540, 590, 'HUNYO 3', '2026', YEL); if (u > D * .55) { text_c(d, [300, 830], '267', F(200), [120, 255, 150], 11); text_c(d, [300, 970], 'PABOR', F(64), WHITE, 7); } if (u > D * .85) { text_c(d, [780, 830], '20', F(200), RED, 11); text_c(d, [780, 970], 'KONTRA', F(64), WHITE, 7); } }, 'Manila Bulletin, PNA (Hun 2026)', 1080),
  j1: say('juan', 'happy', [['ANG DAMING PABOR!', 'g', .1]], 'up'),
  d1: say('don', 'smug', [['BUONG ANGKAN NAMIN!', 'y', .1]], 'both'),
  n2: info((d, t, u, D) => { d.rectangle([300, 480, 780, 1060], WHITE, OUT, 8); text_c(d, [540, 550], 'PANUKALA', F(72), DARK, 0); for (let i = 0; i < 5; i++) d.rectangle([350, 620 + i * 80, 730, 640 + i * 80], [170, 170, 180]); if (u > D * .45) { d.ellipse([430, 700, 690, 960], [36, 48, 105], OUT, 9); text_c(d, [560, 830], 'BUTAS', F(56), YEL, 6); } }, 'Bilyonaryo, ayon sa isang dating mahistrado (2026)', 1100),
  j2: say('juan', 'smug', [['GAANO KALAKI ANG BUTAS?', 'd', .1]], 'think'),
  d2: say('don', 'happy', [['KASYA ANG PINSAN KO!', 'r', .1]], 'open'),
  n3: info((d, t, u, D) => { hall(d); card(d, 170, 500, 740, 190); text_c(d, [540, 560], 'KORTE SUPREMA', F(72), DARK, 0); text_c(d, [540, 640], 'Setyembre 2026', F(46), RED, 0); if (u > D * .3) chip(d, 'IPASA NA ANG BATAS!', 540, 820, u - D * .3, YEL, DARK, 72); if (u > D * .65) text_c(d, [540, 990], '39 TAON', F(150), YEL, 10); }, 'Inquirer, GMA, Philstar (Set 16, 2026)', 1100),
  j3: say('juan', 'shock', [['39 TAON?!', 'r'], ['MAS MATANDA SA AKIN!', 'd', .4]], 'both'),
  d3: say('don', 'smug', [['3 HENERASYON NA KAMI!', 'y', .1]], 'hip'),
  j4: say('juan', 'smug', [['ANO ANG DINASTIYA?', 'd', .1]], 'open'),
  d4: say('don', ['shock', 'happy'], [['HINDI KO ALAM!', 'd'], ['ITATANONG KO KAY MAYOR!', 'r', .55]], 'think'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Hunyo 3, 2026: pumasa sa Kamara ang", "panukala laban sa dinastiya, 267-20.", "Setyembre 16: iniutos ng Korte Suprema", "sa Kongreso na magpasa ng batas. Tingnan", "kung may bagong galaw ang Senado."], "Manila Bulletin, PNA, Inquirer, GMA (2026)", "Ilang apelyido? Isulat sa komento!") };
run({ KEYS, topic: "LAHAT NG PABOR, PAMILYA", hookTxt: ['', '', ''], KW: ["DINASTIYA!", "BUNSO!", "PAMILYA", "ANIMNAPU'T", "PABOR!", "ANGKAN", "BUTAS", "PINSAN", "KONGRESO", "TATLUMPU'T", "HENERASYON", "DINASTIYA?", "MAYOR!", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "green", "o3": "warm", "n1": "navy", "j1": "warm", "d1": "red", "n2": "navy", "j2": "warm", "d2": "red", "n3": "navy", "j3": "warm", "d3": "red", "l1": "navy", "j4": "warm", "d4": "red", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
