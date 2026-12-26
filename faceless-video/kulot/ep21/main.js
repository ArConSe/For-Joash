// Balitang Kulot #21 v2 (watch-time rework) "Paputok Zone" (90 s, 23 Dec 2026). Fictional towns and cast (Kapitan Kulot, Juan). Safety-positive ending.
import { run, rehook, law, endCard, sign, YEL, GREEN, BLUE, charW, closeUp, chip, stamp, shadow, text_c, factCard, shake, ease, F, WHITE, RED, DARK, OUT, FEET, clamp } from './epkit.js';
const KEYS = ['o1','o2','n1','n2','j1','k1','r1','n3','n4','j2','k2','l1','l2','l3','j3','q9'];
function burst(d, x, y, u, c) { if (u <= 0) return; const r = 40 + 160 * clamp(u * 1.5), a = 1 - clamp(u - .5); d.c.save(); d.c.globalAlpha = Math.max(0, a); for (let i = 0; i < 12; i++) { const th = i * Math.PI / 6; d.line([[x + Math.cos(th) * r * .3, y + Math.sin(th) * r * .3], [x + Math.cos(th) * r, y + Math.sin(th) * r]], c, 8); } d.c.restore(); }
function fence(d, x0, x1, y) { for (let x = x0; x <= x1; x += 60) d.line([[x, y - 160], [x, y]], [230, 210, 150], 10); d.line([[x0, y - 130], [x1, y - 130]], [230, 210, 150], 8); d.line([[x0, y - 50], [x1, y - 50]], [230, 210, 150], 8); }
function map(d, u) {
  d.rounded_rectangle([70, 520, 1010, 1240], 24, [120, 190, 120], OUT, 6); d.line([[540, 520], [540, 1240]], WHITE, 10);
  text_c(d, [300, 600], 'BAYAN NG TAHIMIK', F(36), DARK, 0); text_c(d, [780, 600], 'LUNGSOD NG PUTOK', F(36), DARK, 0);
  sign(d, 300, 820, 300, 140, ['BAWAL!']); d.rounded_rectangle([620, 760, 940, 1000], 16, [255, 220, 120], OUT, 6); text_c(d, [780, 880], 'ZONE', F(64), RED, 0);
  burst(d, 780, 700, (u * .8) % 1, YEL);
}
function sparkler(q, x, y, u) { q.line([[x, y], [x, y - 160]], [120, 120, 130], 6); for (let i = 0; i < 8; i++) { const th = u * 9 + i * .8; q.line([[x, y - 160], [x + Math.cos(th) * 40, y - 160 + Math.sin(th) * 40]], YEL, 4); } }
run({ KEYS, topic: 'PAPUTOK ZONE', hookTxt: ['', 'BAWAL DITO, ZONE DOON', 'ZONE'],
  KW: ['PAPUTOK', 'MAGPAPUTOK', 'BAWAL', 'BAYAN', 'KONSEHO', 'REGULATED', 'COMMUNITY', 'FIREWORKS', 'TOTAL', 'BAN', 'ZONE', 'PATAKARAN', 'DILG', 'ORDINANSA', 'LUSIS', 'PLAZA', 'EXECUTIVE', 'DISPLAY', 'LUNGSOD', 'DALIRI', 'PASAPORTE', 'MAPA', 'KOMENTO'],
  bgs: { o1: 'sky', o2: 'sky', n1: 'paper', n2: 'paper', j1: 'warm', k1: 'sky', r1: 'red', n3: 'navy', n4: 'sky', j2: 'warm', k2: 'red', j3: 'navy', q9: 'green' },
  flashes: ['o2', 'n1', 'k1', 'r1', 'n3', 'k2', 'l1', 'j3', 'q9'],
  shots: {
    o1: (d, t, u, D) => { sign(d, 820, 1080, 300, 140, ['BAWAL!']); const x = 200 + 80 * Math.min(u / 1.2, 1); shadow(d, x, FEET + 6, 110); charW(d, 'juan', x, .72, t, { expr: 'happy', look: [1, 0], arms: [8, 150, 12, 10], hold: (q, h) => sparkler(q, h.r[0], h.r[1], u), seed: 0, dy: -Math.abs(Math.sin(u * 7)) * 14 }); return { fy: 1000 }; },
    o2: (d, t, u, D) => { sign(d, 820, 1080, 300, 140, ['BAWAL!']); shadow(d, 340, FEET + 6, 150); charW(d, 'kulot', 340, .8, t, { expr: 'angry', look: [1, 0], arms: [150, 8, 12, 12], seed: 3 }); if (u < 2.6) chip(d, 'KAPITAN KULOT (kathang-isip)', 540, 1690, u, WHITE, DARK, 36); if (u > D * .45) stamp(d, 'ZONE DOON!', 600, 520, u - D * .45, -8, YEL, 110); return { sh: shake(u, D * .45, .2, 8), fy: 950 }; },
    n1: (d, t, u, D) => { factCard(d, u, 'SA ISANG LUNGSOD', ['Inaprubahan ng konseho: mga lugar', 'sa isang reclamation area para sa', 'regulated na bentahan ng paputok', 'at community fireworks (2026-27).'], 'The Freeman / Philstar, 21 Dis 2026', 450); },
    n2: (d, t, u, D) => { factCard(d, u, 'SA IBANG LUNGSOD', ['Mahigpit na ipinatutupad ang', 'matagal nang total ban', 'sa paputok.'], 'Baguio City Guide, 7 Dis 2026', 450); },
    j1: (d, t, u, D) => { map(d, u); if (u > D * .5) chip(d, 'SAAN AKO PUPUNTA?', 540, 460, u - D * .5, YEL, DARK, 52); },
    k1: (d, t, u, D) => { closeUp(d, 'kulot', t, 2.2, { expr: 'smug', arms: [150, 8, 12, 12], seed: 3 }); chip(d, 'DEPENDE SA BAYAN MO!', 540, 470, u, YEL, DARK, 52); if (u > D * .55) stamp(d, 'MAGDALA NG PASAPORTE!', 540, 640, u - D * .55, -6, WHITE, 70); return { sh: shake(u, D * .55, .2, 6), fy: 850 }; },
    r1: (d, t, u, D) => { closeUp(d, 'juan', t, 2.0, { expr: 'shock', look: [0, -.3], arms: [150, 150, -10, -10], seed: 0, talk: false }); chip(d, 'BAWAL O MAY ZONE?', 540, 470, u, YEL, DARK, 56); if (u > D * .55) stamp(d, 'PERO TEKA...', 540, 640, u - D * .55, -6, WHITE, 100); return { sh: shake(u, D * .55, .25, 10), fy: 850 }; },
    n3: (d, t, u, D) => { factCard(d, u, 'DILG (15 DIS 2026)', ['Hiniling sa mga LGU: limitahan', 'ang paputok sa community', 'display; magtakda ng ligtas', 'na lugar kasama ang BFP.'], 'BusinessMirror, 15 Dis 2026', 450); },
    n4: (d, t, u, D) => { map(d, u); if (u > D * .4) chip(d, 'MAY SARILING ORDINANSA', 540, 460, u - D * .4, YEL, DARK, 50); },
    j2: (d, t, u, D) => { closeUp(d, 'juan', t, 2.1, { expr: 'tired', arms: [8, 150, 12, 10], hold: (q, h) => sparkler(q, h.r[0], h.r[1], u), seed: 0 }); if (u > D * .4) chip(d, 'ANG LUSIS KO?', 540, 470, u - D * .4, YEL, DARK, 54); return { fy: 850 }; },
    k2: (d, t, u, D) => { closeUp(d, 'kulot', t, 2.3, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, -10, 12], seed: 3 }); if (u > D * .3) stamp(d, 'SA PLAZA KA NA!', 540, 470, u - D * .3, -6, YEL, 86); return { sh: shake(u, D * .3 + .1, .3, 12), zoom: 1 + .05 * ease(u / D), fy: 850 }; },
    _law: law(['RA 7183: nireregula ang bentahan,', '  paggawa at paggamit ng paputok.', 'EO 28 (2017): community fireworks', '  display lang ang pinapayagan.', 'Puwedeng mas mahigpit ang lokal', '  na ordinansa; iba-iba bawat lungsod.'], 'RA 7183; EO 28 s. 2017'),
    j3: (d, t, u, D) => { for (let i = 0; i < 3; i++) burst(d, 250 + i * 290, 520, ((u + i * .35) * .7) % 1, [YEL, RED, GREEN][i]); for (let i = 0; i < 4; i++) { shadow(d, 180 + i * 240, FEET + 6, 90); charW(d, i === 1 ? 'juan' : 'juan', 180 + i * 240, .5, t, { expr: 'happy', look: [0, -1], seed: i, talk: i === 1 }); } if (u > D * .4) chip(d, 'BUO ANG DALIRI!', 540, 860, u - D * .4, YEL, DARK, 54); return { fy: 1000 }; },
    q9: endCard('ANG TOTOONG BALITA', ['Isang lungsod: may firecracker', 'zone (resolusyon, 21 Dis).', 'Ibang lungsod: total ban.', 'DILG: community display lang', '(15 Dis). Iba-iba ang ordinansa.'], 'The Freeman, BusinessMirror, Baguio City Guide', 'Sa inyo, bawal o may zone? Isulat sa komento!'),
  } });
