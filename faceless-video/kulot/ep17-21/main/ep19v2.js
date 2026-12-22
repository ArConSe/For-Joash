// Balitang Kulot #19 v2 (watch-time rework: cold open on the joke, gags at ~3, 25 and 40 s) "Walang Coding, May Hukay" (90 s, 23 Dec 2026). Fictional: Enforcer Usok, Juan. Generic road, no real signage/logos.
import { lerp, run, rehook, law, endCard, sign, calendar, YEL, GREEN, BLUE, charW, closeUp, chip, stamp, shadow, text_c, factCard, shake, ease, F, WHITE, RED, DARK, OUT, FEET, clamp } from './epkit.js';
const KEYS = ['o1','o2','n1','n2','j1','n3','u1','r1','j2','u2','l1','l2','l3','j3','u3','q9'];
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
function hole(d, x, y) { d.ellipse([x - 260, y - 70, x + 260, y + 70], [60, 40, 30], OUT, 6); for (const c of [-300, -150, 150, 300]) cone(d, x + c, y + 30, .9); sign(d, x, y - 380, 400, 190, ['MAY', 'GINAGAWA'], YEL, DARK); }
function lights(d, x, y, t) { for (let i = 0; i < 5; i++) d.ellipse([x - 40 + i * 20 - 7, y - 90 + i * 16 - 7, x - 40 + i * 20 + 7, y - 90 + i * 16 + 7], [[255,60,60],[60,220,90],[255,220,40],[80,160,255],[255,120,200]][(i + Math.floor(t * 4)) % 5], OUT, 2); }
function wings(q, x, y, u) { const f = Math.sin(u * 10) * 20; for (const s of [-1, 1]) q.polygon([[x, y], [x + s * 260, y - 140 - f], [x + s * 220, y + 40]], WHITE, OUT, 5); }
run({ KEYS, topic: 'WALANG CODING, MAY HUKAY', hookTxt: ['', 'WALANG CODING, MAY HUKAY', 'HUKAY'],
  KW: ['CODING', 'PASKO', 'HUKAY', 'MMDA', 'EXPANDED', 'EDSA', 'ITINIGIL', 'YEHEY', 'CONES', 'DEKORASYON', 'PATAS', 'LUMIPAD', 'PLAKA', 'PAKPAK', 'HOLIDAY', 'NAGREREGULA', 'ABISO', 'DPWH', 'INGAT', 'KOMENTO'],
  bgs: { o1: 'sky', o2: 'sky', n1: 'navy', n2: 'paper', j1: 'warm', n3: 'navy', u1: 'sky', r1: 'red', j2: 'sky', u2: 'red', j3: 'green', u3: 'sky', q9: 'green' },
  flashes: ['n1', 'u1', 'r1', 'u2', 'l1', 'j3', 'q9'],
  shots: {
    o1: (d, t, u, D) => { road(d, t, 1.6); car(d, 780, 1820, .8, true); const x = lerp(180, 330, Math.min(u / 1.5, 1)); shadow(d, x, FEET + 6, 110);
      charW(d, 'juan', x, .62, t, { expr: 'happy', look: [1, 0], arms: [150 + 15 * Math.sin(u * 8), 150 - 15 * Math.sin(u * 8), 12, 12], seed: 0, dy: -Math.abs(Math.sin(u * 8)) * 18 });
      return { fy: 1100 }; },
    o2: (d, t, u, D) => { road(d, t, 0); hole(d, 760, 1240); shadow(d, 260, FEET + 6, 120); charW(d, 'usok', 260, .66, t, { expr: 'smug', look: [1, 0], arms: [150, 8, 12, 12], seed: 3 });
      if (u > D * .5) stamp(d, 'MAY HUKAY!', 700, 560, u - D * .5, -8, RED, 110); return { sh: shake(u, D * .5, .2, 8), fy: 1100 }; },
    n1: (d, t, u, D) => { calendar(d, u, 90, 560, [24, 25, 30, 31, 1], [24, 25, 30, 31, 1], 'WALANG EXPANDED CODING'); text_c(d, [540, 860], 'DIS 24, 25, 30, 31 at ENE 1', F(48), WHITE, 6); if (u > .5) chip(d, 'Ayon sa MMDA, 21 Dis 2026', 540, 1000, u - .5, WHITE, DARK, 34); },
    n2: (d, t, u, D) => { factCard(d, u, 'EDSA REHAB', ['Itinigil ang trabaho sa EDSA', 'mula 8 hanggang 24 Dis 2026', 'para sa holiday rush.'], 'BusinessWorld, Top Gear PH, Tribune (8-9 Dis)', 450); },
    j1: (d, t, u, D) => { closeUp(d, 'juan', t, 2.1, { expr: 'tired', look: [.3, -.2], arms: [150, 8, 12, 12], seed: 0 }); if (u > D * .4) chip(d, 'PAGKATAPOS NG PASKO?', 540, 470, u - D * .4, YEL, DARK, 52); return { fy: 850 }; },
    n3: (d, t, u, D) => { factCard(d, u, 'PAGKATAPOS NG PASKO', ['Ayon sa mga ulat, babalik ang', 'trabaho sa EDSA pagkatapos', 'ng Pasko. Hintayin ang opisyal', 'na abiso ng DPWH at MMDA.'], 'Top Gear PH, BusinessWorld', 450); },
    u1: (d, t, u, D) => { road(d, t, 0); for (let i = 0; i < 4; i++) { cone(d, 560 + i * 140, 1500, 1.1); lights(d, 560 + i * 140, 1500, t); } shadow(d, 250, FEET + 6, 130); charW(d, 'usok', 250, .72, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 3 });
      if (u > D * .5) chip(d, 'MAY DEKORASYON PA!', 700, 520, u - D * .5, YEL, DARK, 50); return { fy: 1000 }; },
    r1: (d, t, u, D) => { closeUp(d, 'juan', t, 2.0, { expr: 'shock', look: [0, -.3], arms: [150, 150, -10, -10], seed: 0, talk: false }); chip(d, 'PATAS BA O HINDI?', 540, 470, u, YEL, DARK, 60);
      if (u > D * .55) stamp(d, 'PERO TEKA...', 540, 640, u - D * .55, -6, WHITE, 100); return { sh: shake(u, D * .55, .25, 10), fy: 850 }; },
    j2: (d, t, u, D) => { closeUp(d, 'juan', t, 1.9, { expr: 'happy', look: [0, -.4], arms: [150, 150, 12, 12], seed: 0, hold: (q, h) => wings(q, (h.l[0] + h.r[0]) / 2, h.l[1] + 60, u) }); if (u > D * .4) chip(d, 'LILIPAD NA LANG?', 540, 470, u - D * .4, YEL, DARK, 54); return { fy: 850 }; },
    u2: (d, t, u, D) => { closeUp(d, 'usok', t, 2.3, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, -10, 12], seed: 3 }); if (u > D * .4) stamp(d, 'MAY PLAKA ANG PAKPAK!', 540, 470, u - D * .4, -6, YEL, 70); return { sh: shake(u, D * .4 + .1, .3, 12), zoom: 1 + .05 * ease(u / D), fy: 850 }; },
    _law: law(['Number coding (UVVRP) ng MMDA:', '- Wala tuwing regular holiday', '  at special non-working day.', 'RA 7924 (MMDA Charter):', '- MMDA ang nagreregula ng trapiko', '  sa Metro Manila.', 'Silipin ang abiso ng MMDA at DPWH.'], 'MMDA abiso (21 Dis 2026); RA 7924 Sek. 3(b)'),
    j3: (d, t, u, D) => { shadow(d, 400, FEET + 6, 120); charW(d, 'juan', 400, .8, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 0 }); if (u > D * .4) chip(d, 'ABISO MUNA!', 560, 620, u - D * .4, YEL, DARK, 54); return { fy: 1000 }; },
    u3: (d, t, u, D) => { road(d, t, 0); hole(d, 760, 1240); shadow(d, 260, FEET + 6, 120); charW(d, 'usok', 260, .7, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 3 }); return { fy: 1000 }; },
    q9: endCard('ANG TOTOONG BALITA', ['Walang expanded coding (MMDA):', 'Dis 24, 25, 30, 31 at Ene 1.', 'EDSA rehab: itinigil 8-24 Dis;', 'babalik pagkatapos ng Pasko', '(hintayin ang abiso ng DPWH).'], 'GMA, Manila Times (21 Dis); BusinessWorld (8 Dis)', 'Patas ba o hindi? Isulat sa komento!'),
  } });
