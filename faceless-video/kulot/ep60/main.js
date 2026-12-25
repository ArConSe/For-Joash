// Balitang Kulot #60 "Dalawang Sistema, Dagdag Bayad". Fictional cast only; nobody real is named or drawn.
import * as K from './epkit.js'; import * as P from './props.js';
const { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;
const KEYS = ["o1", "o2", "o3", "n1", "n2", "j1", "a1", "j2", "a2", "j3", "n3", "l1", "j4", "a3", "j5", "a4", "q9"];
const lawFn = law(["Puwedeng suspindihin habang", "iniimbestigahan: hanggang", "6 na buwan, walang sahod.", "Hindi pa ito hatol."], "RA 6770, Sek. 24 (Ombudsman Act)");
const S = {
  o1: (d, t) => { pc(d, 790, 1230, 1, 'BAGO', [235, 238, 245], 0, t); pc(d, 790, 1562, .95, 'LUMA', [215, 200, 160], 1, t); head(d, 'MAY BAGONG SISTEMA!', 'LUMA PA RIN ANG GAMIT'); wd(d, 'antok', 290, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'smug', [['BAKIT LUMA ANG GAMIT?', 'd', .1]], 'point'),
  o3: say('antok', 'tired', [['NAHIHIYA KAMING', 'd'], ['MAGPAALAM!', 'r', .5]], 'clasp'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'AGOSTO', '2026', YEL); pc(d, 740, 800, 1.15, 'LUMA', [215, 200, 160], 1, t); if (u > D * .35) chip(d, '2 OPISYAL, SINUSPINDE', 540, 930, u - D * .35, WHITE, RED, 64); }, 'Rappler, Philstar, Manila Times (Ago 2026)', 1040),
  n2: info((d, t, u, D) => { text_c(d, [540, 490], 'BAYAD SA KOMPYUTER', F(78), WHITE, 7); big(d, 'P13.3B', 720, 250); if (u > D * .6) chip(d, '2019 HANGGANG 2025', 540, 930, u - D * .6, YEL, DARK, 66); }, 'COA, ayon sa Manila Times at Newsbytes (Ago 2026)', 1040),
  j1: say('juan', 'shock', [['P13 BILYON?!', 'r'], ['ILANG BESES NAGREHISTRO?', 'd', .5]], 'both'),
  a1: say('antok', 'smug', [['ISA LANG!', 'g'], ['PERO 2 ANG KOMPYUTER!', 'r', .4]], 'up'),
  j2: say('juan', 'smug', [['ANO ANG GAWA NG BAGO?', 'd', .1]], 'think'),
  a2: act('antok', 260, .74, 'happy', 'point', (d, t) => { d.rectangle([470, 1130, 1060, 1165], [180, 125, 80], OUT, 6); for (const k of [510, 1000]) d.rectangle([k, 1165, k + 24, 1562], [150, 100, 60], OUT, 5); pc(d, 640, 1130, .75, 'O_O', [235, 238, 245], 1, t); pc(d, 910, 1130, .75, 'LUMA', [215, 200, 160], 1, t); }, [['PINANONOOD ANG LUMA!', 'y', .1]]),
  j3: say('juan', 'happy', [['PARANG SA OPISINA!', 'r', .1]], 'hip'),
  n3: info((d, t, u, D) => { lines(d, u, D, 'PARA PATAS', ['HINDI PA ITO HATOL', 'PARA RAW SA MGA MOTORISTA', 'ANG GINAWA NIYA'], 480); }, 'Ayon sa mga ulat (Ago 2026)', 1010),
  j4: say('juan', 'tired', [['KAILAN TATANGGALIN?', 'd', .1]], 'open'),
  a3: act('antok', 280, .78, 'shock', 'point', (d, t) => { for (let i = 0; i < 6; i++) d.line([[600 + i * 60, 1562], [560 + i * 75, 1300 + 40 * Math.sin(i * 2)], [640 + i * 60, 1120 + 50 * Math.cos(i)], [800, 1000]], i % 2 ? OUT : [90, 90, 105], 14); d.rounded_rectangle([720, 860, 880, 1010], 16, WHITE, OUT, 7); for (const k of [770, 830]) d.rectangle([k - 8, 900, k + 8, 950], DARK); }, [['HINAHANAP ANG SAKSAKAN!', 'r', .35]]),
  j5: say('juan', 'happy', [['TULUNGAN KO NA KAYO!', 'g', .1]], 'up'),
  a4: say('antok', 'shock', [['HUWAG!', 'r'], ['BAKA MAMATAY ANG BAGO!', 'y', .35]], 'both'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Agosto 2026: sinuspinde ng Ombudsman,", "nang 6 na buwan habang may kaso, ang", "dalawang dating pinuno ng LTO tungkol", "sa lumang sistema. P13.3B ang nasingil", "na bayad, ayon sa COA. Hindi pa hatol."], "Rappler, Philstar, Manila Times (Ago 2026)", "Luma o bago? Isulat sa komento!") };
for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG AGOSTO 2026', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }
run({ KEYS, topic: "DALAWANG SISTEMA, DAGDAG BAYAD", hookTxt: ['', '', ''], KW: ["SISTEMA!", "LUMA", "NAHIHIYA", "SINUSPINDE", "LABINTATLONG", "LABINTATLONG", "KOMPYUTER!", "BAGO?", "PINANONOOD", "OPISINA", "HATOL.", "SAKSAKAN!", "TULUNGAN", "MAMATAY", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "n2": "navy", "j1": "warm", "a1": "green", "j2": "warm", "a2": "sky", "j3": "warm", "n3": "navy", "l1": "navy", "j4": "warm", "a3": "sky", "j5": "warm", "a4": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
