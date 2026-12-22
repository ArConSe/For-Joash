// Balitang Kulot #19 "Walang Coding, May Hukay" (90 s, 23 Dec 2026). Fictional: Enforcer Usok, Juan. Generic road, no real signage/logos.
import { run, rehook, law, endCard, sign, calendar, YEL, GREEN, BLUE, charW, closeUp, chip, stamp, shadow, text_c, factCard, shake, ease, F, WHITE, RED, DARK, OUT, FEET, clamp } from './epkit.js';
const KEYS = ['h0','u1','n1','n2','j1','r1','n3','j2','u2','j3','l1','l2','l3','j4','u3','q9'];
const ORANGE = [255, 130, 30];
function road(d, t, scroll = 0) {
  d.rectangle([0, 1180, 1080, 1920], [70, 70, 78]);
  for (let i = -1; i < 7; i++) { const x = ((i * 220 - scroll * 300 * t) % 1540 + 1540) % 1540 - 230; d.rectangle([x, 1430, x + 120, 1450], [250, 230, 120]); }
}
function cone(d, x, y, s = 1) { d.polygon([[x, y - 120 * s], [x + 45 * s, y], [x - 45 * s, y]], ORANGE, OUT, 4); d.rectangle([x - 30 * s, y - 70 * s, x + 30 * s, y - 50 * s], WHITE); d.rectangle([x - 60 * s, y, x + 60 * s, y + 14 * s], ORANGE, OUT, 3); }
function car(d, x, y, s = 1, bow = false) {
  d.rounded_rectangle([x - 220 * s, y - 110 * s, x + 220 * s, y], 30 * s, [220, 50, 60], OUT, 6);
  d.rounded_rectangle([x - 130 * s, y - 200 * s, x + 110 * s, y - 100 * s], 26 * s, [220, 50, 60], OUT, 6);
  d.rectangle([x - 110 * s, y - 185 * s, x + 90 * s, y - 115 * s], [180, 220, 250], OUT, 3);
  for (const w of [-130, 130]) d.ellipse([x + w * s - 50 * s, y - 50 * s, x + w * s + 50 * s, y + 50 * s], [30, 30, 35], OUT, 5);
  if (bow) { d.ellipse([x - 80, y - 260, x, y - 190], YEL, OUT, 4); d.ellipse([x, y - 260, x + 80, y - 190], YEL, OUT, 4); }
}
function hole(d, x, y) { d.ellipse([x - 260, y - 70, x + 260, y + 70], [60, 40, 30], OUT, 6); for (const c of [-300, -150, 150, 300]) cone(d, x + c, y + 30, .9); sign(d, x, y - 360, 420, 150, ['MAY GINAGAWA'], YEL, DARK); }
run({ KEYS, topic: 'WALANG CODING, MAY HUKAY', hookTxt: ['Regalo sa motorista', 'WALANG CODING!', 'CODING'],
  KW: ['CODING', 'PASKO', 'SORPRESA', 'PLAKA', 'MMDA', 'EXPANDED', 'EDSA', 'ITINIGIL', 'YEHEY', 'HARANG', 'HUKAY', 'PANTAY', 'TRAFFIC', 'LASO', 'HOLIDAY', 'REGULAR', 'NAGREREGULA', 'ABISO', 'DPWH', 'INGAT', 'PATAS', 'KOMENTO'],
  bgs: { h0: 'sky', u1: 'sky', n1: 'navy', n2: 'paper', j1: 'sky', r1: 'red', n3: 'navy', j2: 'sky', u2: 'red', j3: 'sky', j4: 'green', u3: 'sky', q9: 'green' },
  flashes: ['u1', 'n1', 'j1', 'r1', 'n3', 'u2', 'l1', 'j4', 'q9'],
  shots: {
    h0: (d, t, u, D) => { road(d, t, 1); car(d, 540, 1780, 1.1, true); if (u > D * .3) stamp(d, 'WALANG CODING!', 540, 650, u - D * .3, -8, GREEN, 110); if (u > D * .7) chip(d, '...PERO MAY SORPRESA', 540, 860, u - D * .7, YEL, DARK, 48); return { fy: 1100 }; },
    u1: (d, t, u, D) => { road(d, t, 0); shadow(d, 300, FEET + 6, 140); charW(d, 'usok', 300, .8, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 3 }); car(d, 800, 1560, .7); if (u < 2.6) chip(d, 'ENFORCER USOK (kathang-isip)', 540, 1690, u, WHITE, DARK, 36); return { fy: 950 }; },
    n1: (d, t, u, D) => { calendar(d, u, 90, 560, [24, 25, 30, 31, 1], [24, 25, 30, 31, 1], 'WALANG EXPANDED CODING'); text_c(d, [540, 860], 'DIS 24, 25, 30, 31 at ENE 1', F(48), WHITE, 6); if (u > .5) chip(d, 'Ayon sa MMDA, 21 Dis 2026', 540, 1000, u - .5, WHITE, DARK, 34); },
    n2: (d, t, u, D) => { factCard(d, u, 'EDSA REHAB', ['Itinigil ang trabaho sa EDSA', 'mula 8 hanggang 24 Dis 2026', 'para sa holiday rush.'], 'BusinessWorld, Top Gear PH, Tribune (8-9 Dis)', 450); },
    j1: (d, t, u, D) => { road(d, t, 1.4); shadow(d, 300, FEET + 6, 120); charW(d, 'juan', 300, .75, t, { expr: 'happy', look: [1, 0], arms: [150, 150, 12, 12], seed: 0 }); car(d, 760, 1800, .8, true); if (u > D * .4) chip(d, 'UWI SA PASKO!', 540, 420, u - D * .4, YEL, DARK, 54); return { fy: 900 }; },
    r1: (d, t, u, D) => rehook(d, t, u, D, 'juan', 'PAGKATAPOS NG PASKO?'),
    n3: (d, t, u, D) => { factCard(d, u, 'PAGKATAPOS NG PASKO', ['Ayon sa mga ulat, babalik ang', 'trabaho sa EDSA pagkatapos', 'ng Pasko. Hintayin ang opisyal', 'na abiso ng DPWH at MMDA.'], 'Top Gear PH, BusinessWorld', 450); },
    j2: (d, t, u, D) => { road(d, t, 0); hole(d, 700, 1230); shadow(d, 250, FEET + 6, 110); charW(d, 'juan', 250, .7, t, { expr: 'shock', look: [1, 0], arms: [150, 150, -10, -10], seed: 0 }); return { fy: 1000 }; },
    u2: (d, t, u, D) => { closeUp(d, 'usok', t, 2.3, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, -10, 12], seed: 3 }); if (u > D * .3) stamp(d, 'PERO MAY HUKAY!', 540, 1570, u - D * .3, -6, YEL, 84); return { sh: shake(u, D * .3 + .1, .3, 12), zoom: 1 + .05 * ease(u / D), fy: 850 }; },
    j3: (d, t, u, D) => { road(d, t, .1); for (let i = 0; i < 4; i++) car(d, 160 + i * 250, 1800, .5, i === 1); closeUp(d, 'juan', t, 1.2, { expr: 'tired', head_y: 650, seed: 0 }); if (u > D * .4) chip(d, 'TRAFFIC NA MAY LASO', 540, 420, u - D * .4, YEL, DARK, 50); return { fy: 950 }; },
    _law: law(['Number coding (UVVRP) ng MMDA:', '- Hindi ipinapatupad tuwing regular', '  holiday at special non-working day.', 'RA 7924 (MMDA Charter):', '- MMDA ang nagpaplano at nagreregula', '  ng trapiko sa Metro Manila.', 'Silipin ang abiso ng MMDA at DPWH.'], 'MMDA abiso (21 Dis 2026); RA 7924 Sek. 3(b)'),
    j4: (d, t, u, D) => { shadow(d, 400, FEET + 6, 120); charW(d, 'juan', 400, .8, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 0 }); if (u > D * .4) chip(d, 'ABISO MUNA!', 560, 620, u - D * .4, YEL, DARK, 54); return { fy: 1000 }; },
    u3: (d, t, u, D) => { road(d, t, 0); cone(d, 820, 1500); cone(d, 960, 1500); shadow(d, 420, FEET + 6, 140); charW(d, 'usok', 420, .8, t, { expr: 'happy', arms: [150, 8, 12, 12], seed: 3 }); return { fy: 950 }; },
    q9: endCard('ANG TOTOONG BALITA', ['Walang expanded coding (MMDA):', 'Dis 24, 25, 30, 31 at Ene 1.', 'EDSA rehab: itinigil 8-24 Dis;', 'babalik pagkatapos ng Pasko', '(hintayin ang abiso ng DPWH).'], 'GMA, Manila Times (21 Dis); BusinessWorld (8 Dis)', 'Walang coding pero may hukay: patas ba?'),
  } });
