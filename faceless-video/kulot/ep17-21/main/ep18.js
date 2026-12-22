// Balitang Kulot #18 "Upuang Bakante" (90 s, 23 Dec 2026). Fictional: Kawani Tipid (clerk guarding the chair), Juan.
import { run, rehook, law, endCard, sign, src, YEL, GREEN, BLUE, charW, closeUp, chip, stamp, shadow, text_c, factCard, shake, ease, F, FX, WHITE, RED, DARK, OUT, HONEY, IVORY, FEET, clamp } from './epkit.js';
const KEYS = ['h0','k1','n1','n2','j1','k2','r1','n3','n4','j2','k3','l1','l2','l3','j3','k4','q9'];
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
run({ KEYS, topic: 'UPUANG BAKANTE', hookTxt: ['Kapag naging Bise ang senador', 'SINO ANG UUPO?', 'UUPO'],
  KW: ['UPUAN', 'BISE', 'SENADOR', 'NAKARESERBA', 'TERMINO', 'MAHISTRADO', 'NAGBITIW', 'DALAWAMPU\'T', 'PUNASAN', 'PINUPUNASAN', 'PAPALIT', 'COMELEC', 'BAKANTE', 'SPECIAL', 'ELECTION', 'KAHALILI', 'ELEKSYON', 'SALIGANG', 'NATITIRANG', 'PUNAS', 'KOMENTO'],
  bgs: { h0: 'hall', k1: 'hall', n1: 'navy', n2: 'paper', j1: 'warm', k2: 'hall', r1: 'red', n3: 'navy', n4: 'paper', j2: 'warm', k3: 'red', j3: 'green', k4: 'hall', q9: 'green' },
  flashes: ['k1', 'n1', 'j1', 'r1', 'n3', 'k3', 'l1', 'j3', 'q9'],
  shots: {
    h0: (d, t, u, D) => { seat(d, 540, 1300, 1.5, u > D * .4, u > D * .4 ? 'NAKARESERBA' : ''); if (u > D * .2) stamp(d, 'SINO?', 540, 620, u - D * .2, -8, RED, 140); return { zoom: 1 + .04 * ease(u / D), fy: 1000 }; },
    k1: (d, t, u, D) => { seat(d, 760, 1450, .9); shadow(d, 300, FEET + 6, 150); charW(d, 'tipid', 300, .8, t, { expr: 'angry', look: [1, 0], arms: [150, 8, 12, 12], seed: 3 }); if (u < 2.6) chip(d, 'KAWANI TIPID, BANTAY NG UPUAN (kathang-isip)', 540, 1690, u, WHITE, DARK, 32); return { fy: 950 }; },
    n1: (d, t, u, D) => { factCard(d, u, 'ANG BALITA', ['Ang nominadong senador ay may', 'termino pa sana hanggang 2031.', 'Kapag naging Bise, bakante ang', 'upuan niya sa Senado.'], 'Tribune, 21 Dis 2026', 450); },
    n2: (d, t, u, D) => { factCard(d, u, 'AYON SA ISANG DATING MAHISTRADO', ['Pagkanumpa bilang Bise,', 'ituturing siyang nagbitiw', 'sa Senado.'], 'Tribune, 21 Dis 2026', 450); },
    j1: (d, t, u, D) => { grid(d, u); if (u > 1.4) chip(d, '24 - 1 = 23?', 540, 470, u - 1.4, YEL, DARK, 60); },
    k2: (d, t, u, D) => { closeUp(d, 'tipid', t, 2.2, { expr: 'happy', arms: [150, 8, 12, 12], seed: 3 }); if (u > D * .5) chip(d, 'PUNAS ARAW-ARAW', 540, 470, u - D * .5, YEL, DARK, 52); return { fy: 850 }; },
    r1: (d, t, u, D) => rehook(d, t, u, D, 'juan', 'WALANG PAPALIT?'),
    n3: (d, t, u, D) => { factCard(d, u, 'COMELEC (2024)', ['Sa nakaraang kaso ng senador', 'na lumipat sa Gabinete: bakante', 'ang upuan maliban kung may', 'ipatawag na special election.'], 'Inquirer, Hulyo 2024', 450); },
    n4: (d, t, u, D) => { sign(d, 300, 800, 380, 220, ['KAMARA:', 'MAY CARETAKER']); sign(d, 780, 800, 380, 220, ['SENADO:', 'WALA'], WHITE, BLUE); },
    j2: (d, t, u, D) => { seat(d, 760, 1450, .9); shadow(d, 300, FEET + 6, 120); charW(d, 'juan', 300, .78, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 0 }); if (u > D * .4) chip(d, 'AKO MUNA?', 540, 520, u - D * .4, YEL, DARK, 56); return { fy: 1000 }; },
    k3: (d, t, u, D) => { closeUp(d, 'tipid', t, 2.3, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, -10, 12], seed: 3 }); if (u > D * .3) stamp(d, 'MANALO KA MUNA!', 540, 1570, u - D * .3, -6, YEL, 84); return { sh: shake(u, D * .3 + .1, .3, 12), zoom: 1 + .05 * ease(u / D), fy: 850 }; },
    _law: law(['1987 Konstitusyon, Art. VI:', '- Sek. 2: 24 ang senador, inihahalal', '  ng buong bansa.', '- Sek. 9: kapag may bakante, maaaring', '  magpatawag ng special election.', '- Ang mahahalal ay maglilingkod', '  lang sa natitirang termino.'], '1987 Const. Art. VI Sek. 2 at 9'),
    j3: (d, t, u, D) => { seat(d, 760, 1450, .9); shadow(d, 300, FEET + 6, 120); charW(d, 'juan', 300, .78, t, { expr: 'neutral', look: [1, 0], seed: 0 }); return { fy: 1000 }; },
    k4: (d, t, u, D) => { closeUp(d, 'tipid', t, 2.1, { expr: 'angry', arms: [150, 8, 12, 12], seed: 3 }); if (u > D * .4) stamp(d, 'BAGONG PUNAS!', 540, 1560, u - D * .4, -6, RED, 90); return { fy: 850 }; },
    q9: endCard('ANG TOTOONG BALITA', ['Nominado bilang Bise: senador na', 'may termino hanggang 2031.', 'Kapag kinumpirma at nanumpa,', 'bakante ang upuan sa Senado.', 'Botohan: target 23 Dis 2026.'], 'Tribune, GMA (21 Dis); Inquirer (2024)', 'Bakante nang matagal: ayos lang ba?'),
  } });
