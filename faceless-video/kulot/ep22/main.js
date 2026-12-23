// Balitang Kulot #22 "Lubog ang Health Center" (90 s, 23 Dec 2026). Fictional: Nars Lutang, Juan. No real building, logo or official drawn.
import { run, law, endCard, YEL, GREEN, BLUE, charW, closeUp, chip, stamp, text_c, factCard, shake, ease, ease_out, clamp, lerp, F, FX, WHITE, RED, DARK, OUT, FEET, W, H } from './epkit.js';
const KEYS = ['o1','o2','n1','j1','t1','j4','t3','r1','n2','n3','j2','t2','l1','l2','l3','j3','q9'];
const SEA = [45, 140, 200], ROAD = [88, 90, 98];
// flood water in front of whatever is already drawn
function water(d, t, y) {
  const c = d.c;
  for (const [dy, a, ph] of [[-16, .35, 0], [0, .62, 1.7]]) {
    c.save(); c.globalAlpha = a; c.fillStyle = 'rgb(45,140,200)'; c.beginPath(); c.moveTo(0, H + 500);
    for (let x = 0; x <= W; x += 20) c.lineTo(x, y + dy + 11 * Math.sin(x / 75 + t * 2.6 + ph) + 5 * Math.sin(x / 31 - t * 3 + ph));
    c.lineTo(W, H + 500); c.closePath(); c.fill(); c.restore();
  }
  c.save(); c.globalAlpha = .55; c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath();
  for (let x = 0; x <= W; x += 20) { const yy = y + 11 * Math.sin(x / 75 + t * 2.6 + 1.7) + 5 * Math.sin(x / 31 - t * 3 + 1.7); x ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); c.restore();
}
function fish(d, x, y, s, t, dir = 1) {
  const w = Math.sin(t * 9) * 14 * s, G = [190, 205, 215];
  d.polygon([[x - dir * 105 * s, y], [x - dir * 175 * s, y - 55 * s + w], [x - dir * 175 * s, y + 55 * s + w]], [140, 160, 175], OUT, 5);
  d.ellipse([x - 125 * s, y - 52 * s, x + 125 * s, y + 52 * s], G, OUT, 6);
  d.ellipse([x + dir * 75 * s - 14 * s, y - 24 * s, x + dir * 75 * s + 14 * s, y + 4 * s], WHITE, OUT, 4); d.ellipse([x + dir * 78 * s - 5 * s, y - 15 * s, x + dir * 78 * s + 5 * s, y - 5 * s], OUT);
  d.arc([x + dir * 10 * s - 30 * s, y - 34 * s, x + dir * 10 * s + 30 * s, y + 34 * s], dir > 0 ? -70 : 110, dir > 0 ? 70 : 250, [120, 140, 155], 4);
}
// life ring; half 'back' goes behind a body, 'front' over it
function ring(d, x, y, r, half = 'all') {
  const a0 = half === 'back' ? 180 : 0, a1 = half === 'all' || half === 'back' ? 360 : 180, b = [x - r, y - r * (half === 'all' ? 1 : .36), x + r, y + r * (half === 'all' ? 1 : .36)], w = r * .42;
  d.arc(b, a0, a1, OUT, w + 12); d.arc(b, a0, a1, WHITE, w);
  for (let a = a0 + 12; a < a1; a += 60) d.arc(b, a, Math.min(a + 30, a1), RED, w);
}
function ringed(d, who, x, s, t, o) { const y = FEET + (o.dy || 0) - 400 * s; ring(d, x, y, 185 * s, 'back'); charW(d, who, x, s, t, o); ring(d, x, y, 185 * s, 'front'); }
// little health center, floor at y
function clinic(d, x, y, s = 1) {
  const R = (a, b, c, e) => [x + a * s, y + b * s, x + c * s, y + e * s];
  d.rectangle(R(-260, -430, 260, 0), [236, 232, 215], OUT, 7); d.polygon([[x - 300 * s, y - 430 * s], [x, y - 560 * s], [x + 300 * s, y - 430 * s]], [60, 150, 120], OUT, 7);
  d.rounded_rectangle(R(-215, -405, 215, -325), 10, WHITE, OUT, 5); text_c(d, [x, y - 365 * s], 'HEALTH CENTER', F(Math.floor(48 * s)), [20, 120, 90], 0);
  d.rectangle(R(-75, -270, 75, 0), [120, 80, 50], OUT, 6); d.ellipse(R(40, -140, 60, -120), [255, 200, 40]);
  for (const q of [-1, 1]) { d.rectangle(R(q * 165 - 55, -265, q * 165 + 55, -160), [170, 215, 235], OUT, 6); d.line([[x + q * 165 * s, y - 265 * s], [x + q * 165 * s, y - 160 * s]], OUT, 5); }
}
// raised road in cross-section: n layers of overlay stacked on the old one
function road(d, x0, x1, base, n, u = 9, lab = true) {
  const names = ['LUMANG KALSADA', 'PATONG', 'PATONG ULIT', 'PATONG PA MORE'];
  let y = base;
  for (let i = 0; i < n; i++) {
    const p = ease_out(clamp((u - i * .45) / .3)); if (p <= 0) break; const h = 84, yy = y - h - (1 - p) * 300;
    d.rectangle([x0, yy, x1, yy + h], ROAD.map(v => v - 12 + i * 12), OUT, 6);
    if (lab) d.text([(x0 + x1) / 2, yy + h / 2], names[i], F(34, FX), WHITE, { anchor: 'mm' }); y -= h;
  }
  return y;
}
function jeep(d, x, y, t) {
  const b = Math.sin(t * 14) * 3; y += b;
  d.rounded_rectangle([x - 150, y - 150, x + 150, y - 40], 16, [230, 70, 60], OUT, 6); d.rounded_rectangle([x - 130, y - 225, x + 110, y - 140], 14, [255, 200, 40], OUT, 6);
  for (const k of [-90, -20, 50]) d.rectangle([x + k - 26, y - 208, x + k + 26, y - 155], [180, 225, 240], OUT, 4);
  for (const k of [-90, 90]) { d.ellipse([x + k - 38, y - 76 - b, x + k + 38, y - b], DARK, OUT, 5); d.ellipse([x + k - 14, y - 52 - b, x + k + 14, y - 24 - b], [200, 200, 205]); }
}
// scenery lifted above the caption band (captions sit over the water)
function up(d, dy, fn) { d.c.save(); d.c.translate(0, -dy); fn(); d.c.restore(); }
run({ KEYS, hookY: 460, topic: 'LUBOG ANG HEALTH CENTER', hookTxt: ['', 'LUBOG ANG HEALTH CENTER', 'LUBOG'],
  KW: ['MAGPAPATINGIN', 'SALBABIDA', 'NUMERO', 'KALSADA', 'LUMUBOG', 'PINTO', 'ILALIM', 'PILA', 'BANGUS', 'TOTOO', 'MAYNILA', 'ANIMNAPUNG', 'BINABAHA', 'LABING-APAT', 'PINAKAMALAKI', 'ITAAS', 'BUBONG', 'KARAPATAN', 'PAG-IWAS', 'ORDINANSA', 'KAYURIN', 'TUMAAS', 'LUMANGOY', 'GUSALI', 'KOMENTO'],
  bgs: { o1: 'sky', o2: 'sky', n1: 'warm', j1: 'warm', t1: 'red', j4: 'sky', t3: 'sky', r1: 'red', n2: 'navy', n3: 'green', j2: 'warm', t2: 'red', j3: 'green', q9: 'green' },
  flashes: ['o2', 'n1', 't1', 't3', 'r1', 'n3', 't2', 'l1', 'j3', 'q9'],
  shots: {
    o1: (d, t, u, D) => { up(d, 130, () => { clinic(d, 760, 1600, .95); const x = 215 + 70 * Math.min(u / 1.4, 1); charW(d, 'juan', x, .62, t, { expr: 'shock', look: [1, 0], arms: [150 + 18 * Math.sin(u * 8), 150 - 18 * Math.sin(u * 8), 12, 12], seed: 0, dy: -Math.abs(Math.sin(u * 6)) * 16 }); fish(d, 900 - u * 130, 1700, .8, t, -1); water(d, t, 1400); }); return { fy: 1100, zoom: 1.02 + .04 * ease(u / D) }; },
    o2: (d, t, u, D) => { closeUp(d, 'nars', t, 1.75, { cx: 440, head_y: 860, expr: 'happy', look: [.5, 0], arms: [8, 118, 12, 40], seed: 2 }); if (u < 2.4) chip(d, 'NARS LUTANG (kathang-isip)', 540, 1690, u, WHITE, DARK, 36);
      if (u > D * .22) { d.rounded_rectangle([780, 470, 980, 640], 14, WHITE, OUT, 6); text_c(d, [880, 508], 'BILANG', F(32), DARK, 0); text_c(d, [880, 578], '047', F(78), RED, 0); }
      if (u > D * .58) { const p = ease_out(clamp((u - D * .58) / .3)); ring(d, lerp(1250, 870, p), 850, 115); } return { sh: shake(u, D * .58, .2, 8), fy: 850 }; },
    n1: (d, t, u, D) => { up(d, 230, () => { clinic(d, 300, 1640, .9); const y = road(d, 590, 1080, 1640, 4, u - .1); jeep(d, 1230 - 400 * ease_out(clamp((u - 1.7) / .9)), y, t); water(d, t, lerp(1640, 1440, ease(u / D))); }); if (u > D * .5) stamp(d, 'LUMUBOG!', 540, 520, u - D * .5, -6, WHITE, 90); return { sh: shake(u, .3, 1.5, 6), fy: 1100 }; },
    j1: (d, t, u, D) => { up(d, 230, () => { const y = road(d, 640, 1080, 1640, 4, 9); jeep(d, 860, y, t); charW(d, 'juan', 320, .72, t, { expr: 'shock', look: [1, -.8], arms: [8, 135, 12, 10], seed: 0 }); water(d, t, 1440); if (u > .8) { d.line([[600, 1610], [600, y]], RED, 10); d.polygon([[600, y - 20], [575, y + 25], [625, y + 25]], RED); } }); chip(d, 'MAS MATAAS PA!', 540, 450, u - .8, YEL, DARK, 56); return { fy: 1050 }; },
    t1: (d, t, u, D) => { closeUp(d, 'nars', t, 2.0, { expr: 'smug', look: [0, -.6], arms: [150 + 10 * Math.sin(u * 5), 8, 12, 12], seed: 2 }); water(d, t, lerp(1750, 1560, ease(u / D))); chip(d, 'KALSADA: UMANGAT', 540, 450, u - .2, WHITE, DARK, 50); if (u > D * .55) stamp(d, 'KAMI: NAIWAN!', 540, 590, u - D * .55, -6, YEL, 90); return { sh: shake(u, D * .55, .2, 8), fy: 850 }; },
    j4: (d, t, u, D) => { text_c(d, [540, 480], 'PILA', F(80), YEL, 8); up(d, 230, () => { ringed(d, 'juan', 300, .7, t, { expr: 'neutral', look: [1, 0], arms: [40, 25, 30, 20], seed: 0, dy: Math.sin(t * 2.6) * 12 }); charW(d, 'tipid', 640, .6, t, { arms: [30, 30, 20, 20], talk: false, seed: 4, dy: 20 }); charW(d, 'kulot', 890, .6, t, { arms: [30, 30, 20, 20], talk: false, seed: 6, dy: 20 }); water(d, t, 1430); }); return { fy: 1050 }; },
    t3: (d, t, u, D) => { if (u < D * .42) { closeUp(d, 'nars', t, 2.0, { expr: 'neutral', arms: [8, 150, 12, 12], seed: 2 }); chip(d, 'TATLO ANG NAUNA', 540, 470, u, WHITE, DARK, 54); return { fy: 850 }; }
      const v = u - D * .42; up(d, 160, () => { clinic(d, 250, 1640, .8); water(d, t, 1440); }); fish(d, 1250 - 700 * ease_out(clamp(v / .5)), 880 + 14 * Math.sin(t * 5), 2.3, t, -1); d.rounded_rectangle([600, 990, 760, 1110], 12, WHITE, OUT, 6); text_c(d, [680, 1050], '046', F(58), RED, 0); stamp(d, 'BANGUS!', 540, 560, v - .1, -8, YEL, 130); return { sh: shake(v, .1, .35, 14), fy: 950 }; },
    r1: (d, t, u, D) => { closeUp(d, 'juan', t, 2.0, { expr: 'shock', look: [0, -.3], arms: [150, 150, -10, -10], seed: 0, talk: false }); chip(d, 'BAGONG GUSALI?', 540, 440, u, YEL, DARK, 52); chip(d, 'O AYUSIN ANG KALSADA?', 540, 545, u - 1.1, WHITE, DARK, 52); if (u > D * .56) stamp(d, 'PERO TEKA...', 540, 690, u - D * .56, -6, WHITE, 96); return { sh: shake(u, D * .56, .25, 10), fy: 850 }; },
    n2: (d, t, u, D) => { factCard(d, u, 'ANG SABI NG ALKALDE', ['Mga 60 taon na ang lumang', 'health center sa Tondo.', 'Binabaha: itinaas ang mga', 'kalsada sa paligid.'], 'Manila Times, Tribune (20 Dis 2026)', 400); clinic(d, 270, 1690, .62); road(d, 560, 1080, 1690, 3, u - D * .55, true); water(d, t, lerp(1720, 1590, ease((u - D * .5) / (D * .4)))); },
    n3: (d, t, u, D) => { stamp(d, '14 NA BAGO SA 2027', 540, 450, u - .3, -3, YEL, 80); for (let i = 0; i < 14; i++) { const p = ease_out(clamp((u - .8 - i * .12) / .2)); if (p > 0) clinic(d, 135 + (i % 7) * 135, 672 + Math.floor(i / 7) * 122 + (1 - p) * 60, .19 * p); }
      if (u > D * .55) { const v = u - D * .55; clinic(d, 540, 1235, .75 * Math.max(.2, ease_out(clamp(v / .4)))); chip(d, '"PINAKAMALAKI" ayon sa alkalde', 540, 1480, v - .2, WHITE, DARK, 42); } d.text([540, 1760], 'Manila Times (20 Dis), Manila Bulletin (23 Dis 2026)', F(28, FX), WHITE, { anchor: 'mm', stroke: 4 }); return { sh: shake(u, D * .55, .25, 8) }; },
    j2: (d, t, u, D) => { up(d, 230, () => { const y = road(d, 640, 1080, 1640, 4, u > D * .5 ? 9 : 9, true); charW(d, 'juan', 330, .78, t, { expr: u > D * .4 ? 'shock' : 'happy', look: [1, u > D * .4 ? -.6 : 0], arms: [150, 150 - 40 * ease(u / D), 12, 12], seed: 0 }); if (u > D * .5) { const p = ease_out(clamp((u - D * .5) / .4)); d.rectangle([640, y - 84 - (1 - p) * 400, 1080, y - (1 - p) * 400], [60, 62, 70], OUT, 6); d.text([860, y - 42 - (1 - p) * 400], 'PATONG NA NAMAN?', F(32, FX), YEL, { anchor: 'mm' }); } water(d, t, 1450); }); return { sh: shake(u, D * .5 + .3, .25, 10), fy: 1050 }; },
    t2: (d, t, u, D) => { clinic(d, 540, 1900, 1.5); const y0 = 1055; for (const [who, x, s, k] of [['nars', 540, .5, 2], ['juan', 330, .42, 0], ['tipid', 760, .42, 4]]) charW(d, who, x, s, t, { expr: who === 'nars' ? 'smug' : 'shock', arms: who === 'nars' ? [150 + 12 * Math.sin(u * 6), 150, 12, 12] : [40, 40, 20, 20], talk: who === 'nars', seed: k, feet: who === 'nars' ? y0 + 10 : y0 + 100 }); water(d, t, 1420); fish(d, 900 - u * 60, 1650, .9, t, -1); if (u > D * .3) stamp(d, 'SA BUBONG ANG PILA!', 540, 450, u - D * .3, -4, YEL, 76); return { sh: shake(u, D * .3 + .1, .3, 12), zoom: 1 + .04 * ease(u / D), fy: 850 }; },
    _law: law(['RA 11223 (Universal Health Care Act):', '- Bawat Pilipino: may karapatan sa', '  serbisyo, pati sa pag-iwas sa sakit.', 'Cebu City (konseho, Nob 2026):', '- Kayurin muna ang lumang kalsada', '  bago patungan, para di tumaas.'], 'RA 11223 Sek. 6(a) | The Freeman, 16 Nob 2026'),
    j3: (d, t, u, D) => { up(d, 230, () => { clinic(d, 780, 1620, .8); ringed(d, 'juan', 330, .78, t, { expr: 'happy', look: [1, 0], arms: [128 + 14 * Math.sin(u * 7), 128 - 14 * Math.sin(u * 7), 12, 12], seed: 0, dy: Math.sin(t * 3) * 16 }); water(d, t, 1420); }); if (u > D * .5) stamp(d, 'MARUNONG NANG LUMANGOY!', 540, 460, u - D * .5, -4, YEL, 62); return { fy: 1050 }; },
    q9: endCard('ANG TOTOONG BALITA', ['14 bagong health center sa Maynila', 'sa 2027, kasama ang sa Tondo.', 'Ang luma roon: mga 60 taon na at', 'binabaha, ayon sa alkalde.', 'Plano pa lang ito; hindi sinabi', 'kung sino ang nagtaas ng kalsada.'], 'Manila Times, Tribune, Manila Bulletin', 'Gusali o kalsada muna? Isulat sa komento!'),
  } });
