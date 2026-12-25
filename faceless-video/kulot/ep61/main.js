// Balitang Kulot #61 "Wala Nang Harang". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "u1", "n2", "j2", "u2", "j3", "u3", "n3", "j4", "u4", "l1", "j5", "u5", "q9"];
const lawFn = law(["Pinakamababang multa kapag", "dumaan nang walang RFID o", "kulang ang load: P1,000"], "DOTr (Dis 2026)");
const S = {
  o1: (d, t) => { road(d); booth(d, 900, 1540); kotse(d, 640, 1580, .95, [90, 170, 240], t); head(d, 'WALA NANG HARANG!', 'WALA NA RING LOAD!'); wd(d, 'usok', 250, .76, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'shock', [['WALA NA RING LOAD!', 'r', .3]], 'open'),
  o3: say('usok', 'smug', [['IKAW NA ANG HARANG!', 'y', .2]], 'point'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'DIS 11', '2026', YEL); if (u > D * .75) { d.line([[420, 640], [620, 640]], YEL, 16); d.polygon([[620, 605], [660, 640], [620, 675]], YEL); card(d, 670, 550, 360, 180); text_c(d, [850, 610], 'PALAGIAN', F(58), DARK, 0); text_c(d, [850, 680], 'KAPAG PUMASA', F(38), RED, 0); } chip(d, 'PAGSUBOK', 540, 880, u - D * .35, YEL, DARK, 84); }, 'Philstar, Tribune, PIA (Dis 2026)', 1010),
  j1: act('juan', 250, .74, 'happy', 'up', (d, t) => { road(d); booth(d, 900, 1500); kotse(d, 480 + (t * 900) % 900, 1640, .9, [250, 200, 60], t); }, [['2 SEGUNDO, LAMPAS!', 'g', .2]]),
  u1: act('usok', 250, .74, 'smug', 'point', (d, t) => { road(d); for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) kotse(d, 520 + i * 230, 1500 + r * 160, .55, C5[(i + r) % 5], t); }, [['2 SEGUNDO SA TOL', 'g'], ['2 ORAS SA LABASAN!', 'r', .5]]),
  n2: info((d, t, u, D) => { text_c(d, [540, 480], 'UNANG ARAW', F(80), WHITE, 7); big(d, '75', 690, 280); if (u > D * .5) { card(d, 110, 880, 420, 150); text_c(d, [320, 930], '65', F(74), RED, 0); text_c(d, [320, 995], 'KULANG ANG LOAD', F(38), DARK, 0); card(d, 550, 880, 420, 150); text_c(d, [760, 930], '10', F(74), RED, 0); text_c(d, [760, 995], 'WALANG RFID', F(38), DARK, 0); } }, 'Philstar, GMA (Dis 12, 2026)', 1090),
  j2: say('juan', 'shock', [['ANO ANG NANGYARI?', 'd', .1]], 'clasp'),
  u2: say('usok', 'happy', [['BABALA MUNA!', 'g'], ['PASKO, E!', 'y', .6]], 'up'),
  j3: act('juan', 250, .74, 'tired', 'point', (d, t) => { road(d); booth(d, 930, 1500, 1); }, [['DATI, HARANG ANG TUMATAMA!', 'd', .2]]),
  u3: say('usok', 'smug', [['NGAYON, ANG RESIBO!', 'r', .1]], 'both'),
  n3: info((d, t, u, D) => { sign(d, 540, 700, ['SALAPI', 'DITO PO'], 1.2); d.polygon([[480, 900], [600, 900], [600, 990], [650, 990], [540, 1090], [430, 990], [480, 990]], YEL, OUT, 7); }, 'Philstar, Visor (Dis 2026)', 1130),
  j4: say('juan', 'happy', [['DOON NA PO AKO!', 'g', .1]], 'up'),
  u4: act('usok', 240, .72, 'tired', 'point', (d, t) => { road(d); for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) kotse(d, 500 + i * 230 + (r % 2) * 40, 1440 + r * 130, .52, C5[(i * 2 + r) % 5], t); }, [['DOON DIN SILANG LAHAT!', 'r', .1]]),
  j5: say('juan', 'shock', [['P1,000?!', 'r'], ['DAPAT NI-LOAD KO NA!', 'y', .4]], 'both'),
  u5: say('usok', 'smug', [['MATALINO!', 'g'], ['BUKAS!', 'r', .65]], 'point'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Disyembre 11, 2026: nagsimula ang", "pagsubok sa mga tol na walang harang,", "hanggang Hunyo 2027. Dis 21: iniutos na", "gawing palagian kapag nagtagumpay.", "75 ang nahuli sa unang araw."], "Philstar, GMA, Tribune, PIA (Dis 2026)", "May laman o dasal? Isulat sa komento!") };
run({ KEYS, topic: "WALA NANG HARANG", hookTxt: ['', '', ''], KW: ["HARANG", "LOAD", "HARANG!", "LABING-ISA.", "PALAGIAN", "SEGUNDO", "ORAS", "PITUMPU'T", "NANGYARI", "BABALA", "TUMATAMA", "RESIBO", "SALAPI.", "DOON", "LIBO?", "BUKAS!", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "j1": "sky", "u1": "sky", "n2": "navy", "j2": "warm", "u2": "green", "j3": "sky", "u3": "green", "n3": "navy", "j4": "warm", "u4": "sky", "l1": "navy", "j5": "warm", "u5": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
