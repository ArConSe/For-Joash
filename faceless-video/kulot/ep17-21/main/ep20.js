// Balitang Kulot #20 "Rehistro Muna" (90 s, 23 Dec 2026). Fictional: Kawani Tipid (clerk, no real seal), Juan.
import { run, rehook, law, endCard, sign, calendar, YEL, GREEN, BLUE, charW, closeUp, chip, stamp, shadow, text_c, factCard, shake, ease, F, WHITE, RED, DARK, OUT, FEET } from './epkit.js';
const KEYS = ['h0','t1','n1','n2','j1','t2','r1','n3','n4','j2','t3','l1','l2','l3','j3','q9'];
function door(d, x, y, closed = true) {
  d.rounded_rectangle([x - 200, y - 520, x + 200, y], 10, [200, 190, 170], OUT, 6); d.rectangle([x - 150, y - 440, x + 150, y], [120, 80, 50], OUT, 5);
  text_c(d, [x, y - 480], 'REHISTRO NG BOTANTE', F(34), DARK, 0);
  if (closed) { d.rounded_rectangle([x - 130, y - 330, x + 130, y - 210], 12, WHITE, RED, 6); text_c(d, [x, y - 290], 'SARADO', F(48), RED, 0); text_c(d, [x, y - 235], 'Pasko muna!', F(30), DARK, 0); }
}
function mail(d, x, y, s = 1) { d.rounded_rectangle([x - 120 * s, y - 80 * s, x + 120 * s, y + 80 * s], 12, WHITE, OUT, 6); d.line([[x - 120 * s, y - 80 * s], [x, y + 10 * s], [x + 120 * s, y - 80 * s]], OUT, 6); }
run({ KEYS, topic: 'REHISTRO MUNA', hookTxt: ['Magpaparehistro ka?', 'PASKO MUNA!', 'PASKO'],
  KW: ['REHISTRO', 'MAGPAREHISTRO', 'PASKO', 'BAHAY', 'COMELEC', 'REGISTRATION', 'SARADO', 'ENERO', 'PASOK', 'TAON', 'EMAIL', 'DOKUMENTO', 'HULYO', 'HALALAN', 'PANAHON', 'HUWAG', 'OPISINA', 'ARAW', 'MAAGA', 'BAGONG', 'REHISTRADO', 'KOMENTO'],
  bgs: { h0: 'hall', t1: 'hall', n1: 'paper', n2: 'paper', j1: 'warm', t2: 'hall', r1: 'red', n3: 'navy', n4: 'navy', j2: 'warm', t3: 'red', j3: 'green', q9: 'green' },
  flashes: ['t1', 'n1', 'j1', 'r1', 'n3', 't3', 'l1', 'j3', 'q9'],
  shots: {
    h0: (d, t, u, D) => { door(d, 700, 1560, u > D * .4); shadow(d, 280, FEET + 6, 110); charW(d, 'juan', 280, .7, t, { expr: u > D * .4 ? 'shock' : 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 0, talk: false }); if (u > D * .5) stamp(d, 'PASKO MUNA!', 540, 560, u - D * .5, -8, RED, 120); return { fy: 1000 }; },
    t1: (d, t, u, D) => { closeUp(d, 'tipid', t, 2.1, { expr: 'happy', arms: [150, 8, 12, 12], seed: 2 }); if (u < 2.6) chip(d, 'KAWANI TIPID (kathang-isip)', 540, 1690, u, WHITE, DARK, 36); if (u > D * .5) chip(d, 'WORK FROM HOME', 540, 470, u - D * .5, YEL, DARK, 52); return { fy: 850 }; },
    n1: (d, t, u, D) => { calendar(d, u, 90, 620, [21, 22, 23, 24, 25], [21, 22, 23, 24, 25], 'WALANG REHISTRO'); if (u > .5) chip(d, 'Abiso ng Comelec, Dis 2026', 540, 940, u - .5, WHITE, DARK, 34); },
    n2: (d, t, u, D) => { calendar(d, u, 90, 620, [28, 29, 30, 31, 1], [28, 30, 31, 1], 'SARADO RIN'); if (u > D * .5) chip(d, 'WORK FROM HOME: 21-23 at 28 Dis', 540, 940, u - D * .5, YEL, DARK, 36); },
    j1: (d, t, u, D) => { door(d, 760, 1560); shadow(d, 300, FEET + 6, 110); charW(d, 'juan', 300, .75, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 0 }); return { fy: 1000 }; },
    t2: (d, t, u, D) => { closeUp(d, 'tipid', t, 2.2, { expr: 'smug', arms: [150, 150, 12, 12], seed: 2 }); if (u > D * .5) stamp(d, 'BALIK SA 2027!', 540, 1560, u - D * .5, -6, RED, 92); return { sh: shake(u, D * .5, .2, 6), fy: 850 }; },
    r1: (d, t, u, D) => rehook(d, t, u, D, 'juan', 'MAY IBA BANG PARAAN?'),
    n3: (d, t, u, D) => { mail(d, 540, 520, 1.2); factCard(d, u, 'ANG IBANG PARAAN', ['Dokumento: puwedeng i-email.', 'Muling tatanggap ng papeles', 'ang opisina sa 29 Dis.'], 'Philstar, Inquirer (21 Dis 2026)', 680); },
    n4: (d, t, u, D) => { stamp(d, 'HULYO 30, 2027', 540, 560, u, -6, YEL, 110); if (u > D * .3) factCard(d, u - D * .3, 'HULING ARAW', ['Rehistro para sa halalan', 'sa 2028: hanggang 30 Hulyo 2027.'], 'GMA, ayon sa Comelec', 760); },
    j2: (d, t, u, D) => { shadow(d, 400, FEET + 6, 120); charW(d, 'juan', 400, .8, t, { expr: 'happy', look: [1, 0], arms: [150, 150, 12, 12], seed: 0 }); if (u > D * .4) chip(d, 'HINDI PA HULI!', 560, 620, u - D * .4, YEL, DARK, 54); return { fy: 1000 }; },
    t3: (d, t, u, D) => { closeUp(d, 'tipid', t, 2.3, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, -10, 12], seed: 2 }); if (u > D * .3) stamp(d, 'HUWAG HULYO!', 540, 1570, u - D * .3, -6, YEL, 90); return { sh: shake(u, D * .3 + .1, .3, 12), zoom: 1 + .05 * ease(u / D), fy: 850 }; },
    _law: law(['RA 8189 (Voter\'s Registration Act):', '- Sek. 8: tuloy-tuloy ang rehistro', '  tuwing oras ng opisina.', '- Walang rehistro sa loob ng 120', '  araw bago ang regular na halalan.', 'Kaya magparehistro nang maaga.'], 'RA 8189 Sek. 8'),
    j3: (d, t, u, D) => { door(d, 760, 1560, false); shadow(d, 300, FEET + 6, 110); charW(d, 'juan', 300, .75, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 0 }); if (u > D * .4) chip(d, 'BALIK SA ENERO!', 540, 520, u - D * .4, YEL, DARK, 52); return { fy: 1000 }; },
    q9: endCard('ANG TOTOONG BALITA', ['Walang rehistro: Dis 21-25, 28,', '30-31 at Ene 1. WFH: 21-23, 28 Dis.', 'Dokumento: puwede sa email;', 'papeles muli sa 29 Dis.', 'Rehistro para sa 2028: hanggang', '30 Hulyo 2027.'], 'GMA, Philstar, Inquirer (21 Dis 2026)', 'Rehistrado ka na ba? Isulat sa komento!'),
  } });
