// Balitang Kulot #18 v2 (watch-time rework) "Upuang Bakante" (90 s, 23 Dec 2026). Fictional: Kawani Tipid (clerk guarding the chair), Juan.
import { run, rehook, law, endCard, sign, src, YEL, GREEN, BLUE, charW, closeUp, chip, stamp, shadow, text_c, factCard, shake, ease, F, FX, WHITE, RED, DARK, OUT, HONEY, IVORY, FEET, clamp } from './epkit.js';
const KEYS = ['o1','o2','n1','n2','j1','t1','r1','n3','n4','j2','t2','l1','l2','l3','j3','q9'];
function seat(d, x, y, s, jacket = true, label = 'NAKARESERBA') {
  d.rounded_rectangle([x - 110 * s, y - 300 * s, x + 110 * s, y - 50 * s], 26 * s, [40, 70, 130], OUT, 6);
  d.rounded_rectangle([x - 140 * s, y - 80 * s, x + 140 * s, y], 18 * s, [55, 90, 160], OUT, 6);
  d.line([[x - 110 * s, y], [x - 110 * s, y + 120 * s]], OUT, 12 * s); d.line([[x + 110 * s, y], [x + 110 * s, y + 120 * s]], OUT, 12 * s);
  if (jacket) d.polygon([[x - 100 * s, y - 280 * s], [x + 100 * s, y - 280 * s], [x + 120 * s, y - 70 * s], [x - 120 * s, y - 70 * s]], [60, 60, 70], OUT, 4);
  if (label) chip(d, label, x, y - 170 * s, 1, WHITE, RED, Math.floor(34 * s));
}
function grid(d, u) {   // 24 seats, one empty
  for (let i = 0; i < 24; i++) { const x = 170 + (i % 6) * 148, y = 620 + Math.floor(i / 6) * 190, on = i !== 17 || u < 1.2;
    d.rounded_rectangle([x - 55, y - 70, x + 55, y + 40], 14, on ? [55, 90, 160] : [230, 230, 230], OUT, 4);
    if (on) d.ellipse([x - 30, y - 120, x + 30, y - 60], [205, 150, 105], OUT, 3); }
}
run({ KEYS, topic: 'UPUANG BAKANTE', hookTxt: ['', 'BAKANTE HANGGANG 2028', 'BAKANTE'],
  KW: ['UPUAN', 'BISE', 'SENADOR', 'NAKARESERBA', 'TERMINO', 'MAHISTRADO', 'NAGBITIW', 'DALAWAMPU\'T', 'PUNASAN', 'PINUPUNASAN', 'PAPALIT', 'COMELEC', 'BAKANTE', 'SPECIAL', 'ELECTION', 'KAHALILI', 'ELEKSYON', 'SALIGANG', 'NATITIRANG', 'PUNAS', 'KOMENTO'],
  bgs: { o1: 'sky', o2: 'red', n1: 'navy', n2: 'paper', j1: 'warm', t1: 'sky', r1: 'red', n3: 'navy', n4: 'paper', j2: 'warm', t2: 'red', j3: 'green', q9: 'green' },
  flashes: ['o2', 'n1', 't1', 'r1', 'n3', 't2', 'l1', 'j3', 'q9'],
  shots: {
    o1: (d, t, u, D) => { seat(d, 760, 1450, .9, false, ''); const x = 200 + 90 * Math.min(u / 1.2, 1); shadow(d, x, FEET + 6, 110); charW(d, 'juan', x, .75, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 0, dy: -Math.abs(Math.sin(u * 7)) * 12 }); return { fy: 1000 }; },
    o2: (d, t, u, D) => { seat(d, 760, 1450, .9); shadow(d, 300, FEET + 6, 150); charW(d, 'tipid', 300, .8, t, { expr: 'angry', look: [1, 0], arms: [150, 8, 12, 12], seed: 3 }); if (u < 2.6) chip(d, 'KAWANI TIPID, BANTAY NG UPUAN (kathang-isip)', 540, 1690, u, WHITE, DARK, 32); if (u > D * .4) stamp(d, 'BAWAL!', 540, 520, u - D * .4, -8, RED, 130); return { sh: shake(u, D * .4, .2, 8), fy: 950 }; },
    n1: (d, t, u, D) => { factCard(d, u, 'ANG BALITA', ['Ang nominadong senador ay may', 'termino pa sana hanggang 2031.', 'Kapag naging Bise, bakante ang', 'upuan niya sa Senado.'], 'Tribune, 21 Dis 2026', 450); },
    n2: (d, t, u, D) => { factCard(d, u, 'AYON SA ISANG DATING MAHISTRADO', ['Pagkanumpa bilang Bise,', 'ituturing siyang nagbitiw', 'sa Senado.'], 'Tribune, 21 Dis 2026', 450); },
    j1: (d, t, u, D) => { grid(d, u); if (u > 1.4) chip(d, '24 - 1 = 23?', 540, 470, u - 1.4, YEL, DARK, 60); },
    t1: (d, t, u, D) => { closeUp(d, 'tipid', t, 2.2, { expr: 'happy', arms: [150 + 14 * Math.sin(u * 7), 8, 12, 12], seed: 3 }); chip(d, '23 NA LANG?', 540, 470, u, YEL, DARK, 56); if (u > D * .5) stamp(d, 'PUNAS ARAW-ARAW!', 540, 640, u - D * .5, -6, WHITE, 84); return { sh: shake(u, D * .5, .2, 6), fy: 850 }; },
    r1: (d, t, u, D) => { closeUp(d, 'juan', t, 2.0, { expr: 'shock', look: [0, -.3], arms: [150, 150, -10, -10], seed: 0, talk: false }); chip(d, 'AYOS LANG BA ANG BAKANTE?', 540, 470, u, YEL, DARK, 52); if (u > D * .55) stamp(d, 'PERO TEKA...', 540, 640, u - D * .55, -6, WHITE, 100); return { sh: shake(u, D * .55, .25, 10), fy: 850 }; },
    n3: (d, t, u, D) => { factCard(d, u, 'COMELEC (2024)', ['Sa nakaraang kaso ng senador', 'na lumipat sa Gabinete: bakante', 'ang upuan maliban kung may', 'ipatawag na special election.'], 'Inquirer, Hulyo 2024', 450); },
    n4: (d, t, u, D) => { sign(d, 290, 800, 470, 280, ['KAMARA:', 'MAY', 'CARETAKER']); sign(d, 790, 800, 400, 220, ['SENADO:', 'WALA'], WHITE, BLUE); },
    j2: (d, t, u, D) => { seat(d, 760, 1450, .9); shadow(d, 300, FEET + 6, 120); charW(d, 'juan', 300, .78, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 0 }); if (u > D * .4) chip(d, 'AKO MUNA?', 540, 520, u - D * .4, YEL, DARK, 56); return { fy: 1000 }; },
    t2: (d, t, u, D) => { closeUp(d, 'tipid', t, 2.3, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, -10, 12], seed: 3 }); if (u > D * .3) stamp(d, 'MANALO KA MUNA!', 540, 470, u - D * .3, -6, YEL, 84); return { sh: shake(u, D * .3 + .1, .3, 12), zoom: 1 + .05 * ease(u / D), fy: 850 }; },
    _law: law(['1987 Konstitusyon, Art. VI:', '- Sek. 2: 24 ang senador, inihahalal', '  ng buong bansa.', '- Sek. 9: kapag may bakante, maaaring', '  magpatawag ng special election.', '- Ang mahahalal ay maglilingkod', '  lang sa natitirang termino.'], '1987 Const. Art. VI Sek. 2 at 9'),
    j3: (d, t, u, D) => { seat(d, 760, 1450, .9); shadow(d, 300, FEET + 6, 120); charW(d, 'juan', 300, .78, t, { expr: 'neutral', look: [1, 0], seed: 0 }); return { fy: 1000 }; },
    q9: endCard('ANG TOTOONG BALITA', ['Nominado bilang Bise: senador na', 'may termino hanggang 2031.', 'Kapag kinumpirma at nanumpa,', 'bakante ang upuan sa Senado.', 'Botohan sa Kongreso: 23 Dis 2026.'], 'Tribune, GMA (21 Dis); Inquirer (2024)', 'Ayos lang ba o hindi? Isulat sa komento!'),
  } });
