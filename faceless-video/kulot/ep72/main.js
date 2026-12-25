// Balitang Kulot #72 "Tagabilang, Nawalan ng Bilang". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "j1", "a1", "n2", "j2", "a2", "j3", "a3", "n3", "j4", "a4", "l1", "j5", "a5", "q9"];
const lawFn = law(["Ang kawaning may hawak ng", "gamit ng gobyerno ang", "mananagot kapag nawala ito", "dahil sa kapabayaan."], "PD 1445, Sek. 105 (Government Auditing Code)");
const S = {
  o1: (d, t) => { for (let i = 0; i < 3; i++) pc(d, 760, 960 + i * 270, .6, String(i + 1), [235, 238, 245], i, t); head(d, 'ISA, DALAWA, TATLO!', 'NASAAN ANG IKAAPAT?'); wd(d, 'antok', 275, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'happy', [['ANO PO IYAN?', 'd', .1]], 'think'),
  o3: say('antok', 'tired', [['KANINA PA AKO SA TATLO!', 'r', .3]], 'both'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'OKT', '2026', YEL); text_c(d, [700, 640], 'COA', F(130), WHITE, 9); if (u > D * .4) { big(d, 'P12.98M', 870, 190); chip(d, 'HINDI MAKITANG GAMIT', 540, 1030, u - D * .4, WHITE, RED, 60); } }, 'Daily Tribune (Okt 27, 2026)', 1110),
  j1: say('juan', 'shock', [['NAWALAN NG BILANG?', 'r', .3]], 'open'),
  a1: say('antok', 'smug', [['BUO ANG BILANG!', 'g'], ['ANG GAMIT ANG KULANG!', 'r', .5]], 'both'),
  n2: info((d, t, u, D) => { lines(d, u, D, '3 TANGGAPANG PANREHIYON', ['KOMPYUTER', 'PANG-ISKAN', 'GAMIT SA PAMBANSANG ID'], 480); }, 'Daily Tribune (Okt 27, 2026)', 1060),
  j2: say('juan', 'tired', [['KAYA WALA PA ANG ID KO!', 'd', .1]], 'up'),
  a2: say('antok', 'happy', [['MAGKASAMA SILANG UMALIS!', 'r', .2]], 'point'),
  j3: say('juan', 'happy', [['SAAN HULING NAKITA?', 'd', .1]], 'think'),
  a3: say('antok', ['smug', 'shock'], [['SA LISTAHAN!', 'g'], ['WALA PALA SA LISTAHAN!', 'r', .45]], 'think'),
  n3: info((d, t, u, D) => { lines(d, u, D, 'PARA PATAS', ['INIIMBESTIGAHAN NA', 'TINUTUNTON ANG MGA GAMIT'], 500); }, 'Daily Tribune (Okt 27, 2026)', 960),
  j4: say('juan', 'smug', [['ILAN KAMI SA BAHAY?', 'd', .1]], 'open'),
  a4: say('antok', 'happy', [['LIMA!', 'g'], ['PATI ANG BUTIKI!', 'y', .4]], 'up'),
  j5: say('juan', 'tired', [['ANG LAPIS KO PO?', 'd', .1]], 'open'),
  a5: say('antok', 'smug', [['INIIMBESTIGAHAN NA!', 'r', .1]], 'calm'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Oktubre 27, 2026: pinuna ng COA ang P12.98M", "na gamit na hindi makita sa ahensiya ng", "estadistika, sa tatlong tanggapang", "panrehiyon. Iniimbestigahan na ito ng", "ahensiya."], "Daily Tribune, BusinessWorld (Okt 2026)", "Takip o medyas? Isulat sa komento!") };
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG OKTUBRE 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: "TAGABILANG, NAWALAN NG BILANG", hookTxt: ['', '', ''], KW: ["IKAAPAT?", "BINIBILANG", "KOMPYUTER!", "LABINTATLONG", "TAGABILANG", "BILANG?", "KULANG!", "KOMPYUTER,", "ID", "UMALIS!", "NAKITA?", "LISTAHAN!", "INIIMBESTIGAHAN", "BUTIKI,", "MANANAGOT", "LAPIS", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "j1": "warm", "a1": "green", "n2": "navy", "j2": "warm", "a2": "green", "j3": "warm", "a3": "green", "n3": "navy", "j4": "warm", "a4": "green", "l1": "navy", "j5": "warm", "a5": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
