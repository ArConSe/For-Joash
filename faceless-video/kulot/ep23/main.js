// Balitang Kulot #23 "Pasko sa Sala" (90 s, 23 Dec 2026). Fictional family (Tatay, Juan). Jokes on the staycation, never on being poor.
import { run, law, endCard, YEL, GREEN, BLUE, charW, closeUp, chip, stamp, shadow, text_c, factCard, shake, ease, lerp, F, WHITE, RED, DARK, OUT, GOLD, FEET, clamp } from './epkit.js';
const KEYS = ['o1','o2','n1','n2','j1','k1','r1','n3','n4','j2','k2','l1','l2','l3','j3','k3','q9'];
const LC = [[255, 60, 60], [60, 220, 90], [255, 220, 40], [80, 160, 255], [255, 120, 200]];
function parol(d, x, y, r, t) {
  const a = Math.sin(t * 1.6) * .08, pt = (R, i) => { const th = -Math.PI / 2 + i * Math.PI / 5 + a; return [x + Math.cos(th) * R, y + Math.sin(th) * R]; };
  d.line([[x, 360], [x, y - r]], OUT, 5);
  for (const s of [-1, 1]) for (let k = -1; k < 2; k++) d.line([pt(r * .8, s > 0 ? 4 : 6), [x + s * r * .45 + k * 14, y + r * 1.55]], k ? RED : YEL, 6);
  d.polygon([...Array(10)].map((_, i) => pt(i % 2 ? r * .45 : r, i)), YEL, OUT, 6);
  d.ellipse([x - r * .3, y - r * .3, x + r * .3, y + r * .3], LC[Math.floor(t * 3) % 5], OUT, 4);
}
function tree(d, x, y, s, t) {
  d.rectangle([x - 22 * s, y - 60 * s, x + 22 * s, y], [120, 75, 40], OUT, 5);
  for (let i = 0; i < 3; i++) d.polygon([[x, y - (560 - i * 130) * s], [x + (100 + i * 45) * s, y - (330 - i * 135) * s], [x - (100 + i * 45) * s, y - (330 - i * 135) * s]], [30, 140, 75], OUT, 6);
  for (let i = 0; i < 9; i++) { const px = x + Math.sin(i * 2.4) * (30 + i * 10) * s, py = y - (460 - i * 42) * s; d.ellipse([px - 13, py - 13, px + 13, py + 13], LC[(i + Math.floor(t * 4)) % 5], OUT, 3); }
}
function sofa(d, x, y, w) {
  d.rounded_rectangle([x - w / 2, y - 330, x + w / 2, y - 60], 40, [95, 70, 160], OUT, 7);
  d.rounded_rectangle([x - w / 2 + 40, y - 170, x + w / 2 - 40, y - 40], 24, [125, 98, 195], OUT, 6);
  for (const s of [-1, 1]) d.rounded_rectangle([x + s * w / 2 - 50, y - 230, x + s * w / 2 + 50, y - 10], 32, [95, 70, 160], OUT, 7);
}
function sala(d, t) {
  d.rectangle([0, 0, 1080, 1420], [255, 226, 170]); for (let x = 40; x < 1080; x += 120) d.rectangle([x, 0, x + 40, 1420], [252, 215, 150]);
  d.rectangle([0, 1420, 1080, 1920], [176, 112, 66]); d.rectangle([0, 1410, 1080, 1428], [120, 72, 42]);
  for (let i = 0; i < 14; i++) { const x = i * 84, y = 400 + Math.sin(i * 1.1) * 18; d.ellipse([x - 11, y - 11, x + 11, y + 11], LC[(i + Math.floor(t * 4)) % 5], OUT, 3); }
}
function basin(d, x, y, s, u, waves = true) {
  d.ellipse([x - 230 * s, y - 70 * s, x + 230 * s, y + 70 * s], [230, 60, 70], OUT, 7); d.ellipse([x - 200 * s, y - 52 * s, x + 200 * s, y + 42 * s], [90, 190, 240], OUT, 5);
  if (waves) for (let i = 0; i < 3; i++) d.arc([x - 170 * s + i * 110 * s, y - 24 * s + Math.sin(u * 5 + i) * 10, x - 60 * s + i * 110 * s, y + 14 * s + Math.sin(u * 5 + i) * 10], 200, 340, WHITE, 7);
}
function splash(d, x, y, p) { if (p <= 0 || p > 1) return; for (let i = 0; i < 9; i++) { const th = -Math.PI * (.12 + i * .095), r = 260 * p; const px = x + Math.cos(th) * r, py = y + Math.sin(th) * r * 1.2 + 260 * p * p; d.ellipse([px - 16, py - 20, px + 16, py + 20], [90, 190, 240], OUT, 4); } }
function palm(d, x, y, s, u) { d.line([[x, y], [x + 20 * s, y - 300 * s]], [150, 100, 60], 34 * s); for (let i = 0; i < 6; i++) { const th = Math.PI + i * Math.PI / 5 + Math.sin(u * 2 + i) * .06; d.line([[x + 20 * s, y - 300 * s], [x + 20 * s + Math.cos(th) * 170 * s, y - 330 * s + Math.sin(th) * 90 * s], [x + 20 * s + Math.cos(th) * 230 * s, y - 270 * s + Math.sin(th) * 40 * s]], GREEN, 26 * s); } }
function tsinelas(d, x, y, s, u) { const b = Math.sin(u * 4) * 8; d.rounded_rectangle([x - 190 * s, y - 40 * s + b, x + 190 * s, y + 40 * s + b], 40 * s, [60, 150, 230], OUT, 6); d.line([[x + 110 * s, y + b - 10], [x + 10 * s, y - 80 * s + b], [x - 60 * s, y + b - 10]], RED, 16 * s); d.line([[x - 90 * s, y + b - 20], [x - 90 * s, y - 260 * s + b]], [150, 100, 60], 12 * s); d.polygon([[x - 90 * s, y - 260 * s + b], [x + 60 * s, y - 130 * s + b], [x - 90 * s, y - 110 * s + b]], WHITE, OUT, 5); }
function door(d, x, y, label) { d.rectangle([x - 150, y - 640, x + 150, y], [140, 88, 50], OUT, 8); d.rectangle([x - 115, y - 600, x + 115, y - 330], [165, 108, 64], OUT, 4); d.rectangle([x - 115, y - 290, x + 115, y - 40], [165, 108, 64], OUT, 4); d.ellipse([x + 95, y - 330, x + 125, y - 300], GOLD, OUT, 4); d.rounded_rectangle([x - 130, y - 740, x + 130, y - 660], 14, WHITE, OUT, 5); text_c(d, [x, y - 700], label, F(44), RED, 0); }
// ten people in a row of two; first n are highlighted
function people(d, u, n, y0, c) { for (let i = 0; i < 10; i++) { const x = 180 + (i % 5) * 180, y = y0 + Math.floor(i / 5) * 210, on = i < n && u > .4 + i * .14, k = on ? c : [150, 150, 150]; d.rounded_rectangle([x - 48, y + 10, x + 48, y + 125], 34, k, OUT, 5); d.ellipse([x - 38, y - 58, x + 38, y + 18], on ? [225, 170, 125] : [190, 190, 190], OUT, 5); } }
function bigNum(d, u, txt, sub, c, y = 700) { const k = 1 + .5 * Math.max(0, 1 - u * 5); text_c(d, [540, y], txt, F(Math.floor(300 * k)), c, 12); if (u > .5) text_c(d, [540, y + 230], sub, F(58), WHITE, 8); }
function srcTag(d, s, y = 1130) { d.rounded_rectangle([130, y, 950, y + 52], 10, [247, 245, 239]); text_c(d, [540, y + 27], s, F(28), DARK, 0); }
const SRC = 'Momentum Research, 13-17 Nob 2026 (1,216 tao)';
function pot(d, x, y, s, u) {
  d.rounded_rectangle([x - 250 * s, y - 210 * s, x + 250 * s, y + 90 * s], 60 * s, [130, 135, 150], OUT, 7); d.ellipse([x - 250 * s, y - 270 * s, x + 250 * s, y - 150 * s], [90, 95, 110], OUT, 7); d.ellipse([x - 222 * s, y - 254 * s, x + 222 * s, y - 166 * s], [240, 170, 70], OUT, 4);
  for (let i = 0; i < 5; i++) { const a = u * 2.2 + i * 1.26; d.ellipse([x + Math.cos(a) * 150 * s - 18, y - 210 * s + Math.sin(a) * 26 * s - 10, x + Math.cos(a) * 150 * s + 18, y - 210 * s + Math.sin(a) * 26 * s + 10], i % 2 ? GREEN : [250, 120, 60], OUT, 3); }
  const sx = x + Math.cos(u * 2.2) * 90 * s; d.line([[sx, y - 210 * s], [sx + 90 * s, y - 470 * s]], [190, 130, 80], 24 * s);
  for (let i = 0; i < 3; i++) { const yy = y - 300 * s - ((u * 90 + i * 60) % 180); d.c.save(); d.c.globalAlpha = .45; d.arc([x - 140 + i * 110, yy, x - 80 + i * 110, yy + 70], 90, 270, WHITE, 10); d.c.restore(); }
}
function plates(d, x, y, u) { for (let i = 0; i < 9; i++) { const w = Math.sin(u * 3 + i * .5) * i * 1.6; d.ellipse([x - 120 + w, y - i * 34 - 26, x + 120 + w, y - i * 34 + 26], WHITE, OUT, 5); d.ellipse([x - 70 + w, y - i * 34 - 14, x + 70 + w, y - i * 34 + 10], [215, 230, 245], OUT, 2); } }
const lawFn = law(['Tinanong: 1,216 na tao, harapan,', '  13-17 Nobyembre 2026.', 'Parang tikim ng sabaw: kaunting', '  tao, kung mahusay ang pagpili.', 'Palugit: 2.8 puntos, pataas o pababa.', '  60% = mga 57% hanggang 63%.'], 'Newsline, Manila Times; Pew Research', 'PAANO BINABASA ANG SURVEY?');
run({ KEYS, topic: 'PASKO SA SALA', hookTxt: ['', 'BAKASYON? SA\u00a0SALA!', 'SASALA'],
  KW: ['SALA', 'BAKASYON', 'KUSINA', 'WALO', 'BAHAY', 'ANIM', 'KAUNTI', 'DAGAT', 'PALANGGANA', 'SINIPA', 'KOMENTO', 'TEKA', 'ISANG', 'MAGLALAKBAY', 'TATLONG', 'KUWARTO', 'ISLA', 'BANGKA', 'SURVEY', 'SABAW', 'KUTSARA', 'PALUGIT', 'MAGKAKASAMA', 'PINGGAN', 'PASKO'],
  bgs: { o1: 'warm', o2: 'warm', n1: 'navy', n2: 'green', j1: 'sky', k1: 'warm', r1: 'red', n3: 'sky', n4: 'navy', j2: 'warm', k2: 'sky', j3: 'warm', k3: 'warm', q9: 'green' },
  flashes: ['o2', 'n1', 'k1', 'r1', 'n3', 'k2', 'l1', 'j3', 'k3', 'q9'],
  shots: {
    o1: (d, t, u, D) => { sala(d, t); tree(d, 890, 1440, 1.15, t); const x = lerp(230, 380, Math.min(u / 1.2, 1)); shadow(d, x, FEET + 6, 120);
      charW(d, 'juan', x, .76, t, { expr: 'happy', look: [1, -.2], arms: [150 + 12 * Math.sin(u * 8), 8, 12, 12], seed: 0, dy: -Math.abs(Math.sin(u * 7)) * 16, hold: (q, h) => { q.rounded_rectangle([h.r[0] - 90, h.r[1], h.r[0] + 90, h.r[1] + 130], 18, [230, 120, 40], OUT, 6); q.arc([h.r[0] - 40, h.r[1] - 36, h.r[0] + 40, h.r[1] + 30], 180, 360, OUT, 10); } }); return { fy: 1000 }; },
    o2: (d, t, u, D) => { sala(d, t); sofa(d, 700, 1500, 620); parol(d, 190, 560, 80, t); shadow(d, 290, FEET + 6, 150); charW(d, 'tatay', 290, .82, t, { expr: 'happy', look: [1, 0], arms: [8, 125 + 10 * Math.sin(u * 5), 12, 12], seed: 3 });
      if (u > .5) stamp(d, 'SA SALA!', 720, 560, u - .5, -8, RED, 120); if (u > D * .62) chip(d, 'SIDE TRIP: KUSINA', 715, 735, u - D * .62, YEL, DARK, 44); return { sh: shake(u, .5, .2, 8), fy: 1000 }; },
    n1: (d, t, u, D) => { people(d, u, 8, 520, YEL); if (u > 1.4) text_c(d, [540, 960], '83%: SA BAHAY', F(96), WHITE, 10); srcTag(d, SRC, 1060); },
    n2: (d, t, u, D) => { people(d, u, 6, 520, RED); if (u > 1) text_c(d, [540, 960], '60%: MAS KAUNTI ANG GASTOS', F(56), WHITE, 10); srcTag(d, SRC, 1060); },
    j1: (d, t, u, D) => { closeUp(d, 'juan', t, 2.1, { expr: 'tired', look: [Math.sin(u * 3), -.1], arms: [8, 150, 12, 12], seed: 0 }); if (u > D * .35) chip(d, 'NASAAN ANG DAGAT?', 540, 470, u - D * .35, YEL, DARK, 60); return { fy: 850 }; },
    k1: (d, t, u, D) => { sala(d, t); palm(d, 940, 1440, 1.2, u); const kick = clamp((u - D * .68) / .6); shadow(d, 330, FEET + 6, 150); charW(d, 'tatay', 330, .8, t, { expr: 'happy', look: [1, .4], arms: [8, 100, 12, 12], seed: 3 }); basin(d, 750, 1590 + Math.sin(kick * Math.PI) * -26, 1.05, u); splash(d, 750, 1560, kick);
      if (u > .5) chip(d, 'BEACH FRONT!', 700, 560, u - .5, YEL, DARK, 64); return { sh: shake(u, D * .7, .3, 12), fy: 1100 }; },
    r1: (d, t, u, D) => { closeUp(d, 'juan', t, 2.0, { expr: 'shock', look: [0, -.3], arms: [150, 150, -10, -10], seed: 0, talk: false }); chip(d, 'SA BAHAY O SA BAKASYON?', 540, 470, u, YEL, DARK, 54); if (u > D * .5) stamp(d, 'PERO TEKA...', 540, 640, u - D * .5, -6, WHITE, 100); return { sh: shake(u, D * .5, .25, 10), fy: 850 }; },
    n3: (d, t, u, D) => { bigNum(d, u, '1%', 'MAGLALAKBAY', YEL); const x = -200 + u / D * 1400; d.polygon([[x - 110, 430], [x + 110, 400], [x + 150, 430], [x + 110, 455]], WHITE, OUT, 6); d.polygon([[x - 30, 425], [x - 90, 500], [x + 30, 432]], WHITE, OUT, 5); d.polygon([[x - 110, 430], [x - 150, 370], [x - 70, 425]], RED, OUT, 5); srcTag(d, SRC); },
    n4: (d, t, u, D) => { bigNum(d, u, '3%', 'GAGASTOS NANG MAS MALAKI', RED); srcTag(d, SRC); },
    j2: (d, t, u, D) => { sala(d, t); door(d, 850, 1440, 'KUWARTO'); const x = lerp(250, 520, clamp(u / D)); shadow(d, x, FEET + 6, 120); charW(d, 'juan', x, .76, t, { expr: 'tired', look: [1, 0], arms: [8, 20, 12, 12], seed: 0, dy: -Math.abs(Math.sin(u * 7)) * 12, hold: (q, h) => { q.rounded_rectangle([h.r[0] - 80, h.r[1], h.r[0] + 80, h.r[1] + 120], 18, [230, 120, 40], OUT, 6); } }); return { fy: 1000 }; },
    k2: (d, t, u, D) => { closeUp(d, 'tatay', t, 2.0, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, -10, 12], seed: 3, head_y: 930 }); if (u < D * .5) chip(d, 'IBANG ISLA NA IYON!', 540, 470, u - .2, YEL, DARK, 60); else chip(d, 'MAY BAYAD ANG BANGKA!', 540, 470, u - D * .5, WHITE, RED, 60); tsinelas(d, lerp(-200, 760, ease(u / D)), 1640, .9, u); return { sh: shake(u, D * .5 + .1, .3, 12), zoom: 1 + .04 * ease(u / D), fy: 850 }; },
    _law: (d, t, u, D, x) => { lawFn(d, t, u, D, x); pot(d, 540, 1720, .62, t); },
    j3: (d, t, u, D) => { sala(d, t); tree(d, 900, 1440, 1.1, t); parol(d, 190, 560, 80, t); sofa(d, 500, 1520, 820); shadow(d, 330, FEET + 6, 110); shadow(d, 670, FEET + 6, 130); charW(d, 'juan', 330, .7, t, { expr: 'happy', look: [1, -.2], arms: [8, 60, 12, 12], seed: 0 }); charW(d, 'tatay', 670, .74, t, { expr: 'happy', look: [-1, 0], arms: [60, 8, 12, 12], seed: 3 }); if (u > D * .55) chip(d, 'BASTA MAGKAKASAMA!', 560, 520, u - D * .55, YEL, DARK, 60); return { fy: 1000, zoom: 1 + .04 * ease(u / D) }; },
    k3: (d, t, u, D) => { sala(d, t); shadow(d, 360, FEET + 6, 150); charW(d, 'tatay', 360, .82, t, { expr: 'smug', look: [1, .2], arms: [8, 110, 12, 12], seed: 3 }); d.rectangle([640, 1440, 1040, 1700], [150, 100, 60], OUT, 7); plates(d, 840, 1420, u); if (u > D * .5) stamp(d, 'SIDE TRIP: HUGAS PINGGAN!', 540, 540, u - D * .5, -5, RED, 58); return { sh: shake(u, D * .5 + .1, .25, 10), fy: 1000 }; },
    q9: endCard('ANG TOTOONG BALITA', ['83%: sa bahay magdiriwang.', '60%: mas kaunti ang gastos.', '27%: pareho. 3%: mas malaki.', '8%: hindi magdiriwang o gagastos.', '1%: maglalakbay.'], 'Momentum Research; Newsline (22 Dis), Manila Times (23 Dis)', 'Sa bahay o sa bakasyon? Isulat sa komento!'),
  } });
