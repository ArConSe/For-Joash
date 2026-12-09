// Balitang Kulot #9 "Diskarte o Sahod?" 90 s version (pilot of the 90 s format, 9 Dec 2026). Same Kulot Caption News animation.
// Fictional characters only: Juan and Tagapagsalita Tipid (generic spokesman, no likeness). The real people
// in the viral posts are never named or drawn. P427 is the Palace's sample basket (2 Dec 2026), not a set budget.
import { W, H, OUT, WHITE, RED, DARK, GOLD, F, FX, TL, scene, shake, pop, ease, ease_out, clamp, lerp, shadow, stamp, text_c,
  boot, bg, bug, capCard, hook, flash, factCard, lawCard, charW, closeUp, chip, FEET, IVORY, HONEY, INK } from './style/kulot.js';

const YEL = [255, 240, 0], GREEN = [30, 150, 90], NAVY = [25, 40, 90], WOOD = [150, 95, 55];
const TOPIC = 'DISKARTE O SAHOD?';
const KW = ['NOCHE', 'BUENA', 'DUMISKARTE', 'DISKARTE', 'SAHOD', 'KASYA', 'SAPILITAN', 'MAKABUHAY', 'PAYO', 'ASEAN', 'BILYONG', 'AUDIT', 'BUONG', 'LISTAHAN', 'UPA', 'KURYENTE', 'PAMASAHE', 'ULIT', 'SALIGANG', 'KARAPATAN', 'KOMENTO', 'PISO', 'BPO', 'PALASYO', 'TEKA', 'MINIMUM', 'KALAHATI', 'DTI', 'HALIMBAWA', 'BUDGET', 'WAGE', 'BOARD', 'DOLE', 'HOTLINE', 'TUBIG', 'LISTAHAN', 'PASKO'];

// Christmas parol (star lantern), gently swinging
function parol(d, x, y, s, t) {
  const c = d.c; c.save(); c.translate(x, y); c.rotate(.06 * Math.sin(t * 1.7)); c.scale(s, s);
  d.line([[0, -260], [0, -110]], OUT, 5);
  const pts = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 45 : 110, a = -Math.PI / 2 + i * Math.PI / 5; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
  d.polygon(pts, [230, 50, 50], OUT, 6); d.ellipse([-28, -28, 28, 28], YEL, OUT, 4);
  for (const dx of [-30, 0, 30]) d.line([[dx, 100], [dx * 1.3, 190]], [255, 200, 60], 8);
  c.restore();
}
// Noche Buena table with plates; `tag` = price tag text
function table(d, cx, y, w, items) {
  d.rectangle([cx - w / 2, y, cx + w / 2, y + 40], WOOD, OUT, 5);
  d.rectangle([cx - w / 2 + 30, y + 40, cx - w / 2 + 60, y + 220], [110, 70, 40], OUT, 4); d.rectangle([cx + w / 2 - 60, y + 40, cx + w / 2 - 30, y + 220], [110, 70, 40], OUT, 4);
  items.forEach((it, i) => { const x = cx - w / 2 + (i + .5) * w / items.length; d.ellipse([x - 70, y - 30, x + 70, y + 10], WHITE, OUT, 4); d.ellipse([x - 45, y - 60, x + 45, y - 10], it, OUT, 4); });
}
// grocery tile: icon colour, name, price
function item(d, x, y, name, price, colr, u) {
  if (u <= 0) return; const s = pop(u / .3); d.c.save(); d.c.translate(x, y); d.c.scale(s * .9, s * .9);
  d.rounded_rectangle([-140, -100, 140, 100], 20, WHITE, OUT, 6);
  d.ellipse([-55, -80, 55, 10], colr, OUT, 5);
  d.text([0, 40], name, F(32), DARK, { anchor: 'mm' });
  d.rounded_rectangle([20, -105, 140, -55], 12, RED, OUT, 4); d.text([80, -80], price, F(30), WHITE, { anchor: 'mm' });
  d.c.restore();
}
// podium, no seal or logo
function podium(d, x) {
  d.polygon([[x - 150, 1330], [x + 150, 1330], [x + 125, FEET], [x - 125, FEET]], [120, 75, 45], OUT, 6);
  d.rounded_rectangle([x - 105, 1400, x + 105, 1470], 12, [235, 225, 200], OUT, 4);
  d.text([x, 1435], 'BRIEFING', F(32, FX), DARK, { anchor: 'mm' });
  d.line([[x + 60, 1330], [x + 110, 1180]], OUT, 6); d.ellipse([x + 95, 1150, x + 130, 1195], DARK, OUT, 4);
}
// list paper with checkmarks
function listPaper(q, x, y, s) {
  q.c.save(); q.c.translate(x, y); q.c.scale(s, s); q.c.rotate(-.08);
  q.rounded_rectangle([-70, -110, 70, 110], 10, [255, 252, 235], OUT, 4);
  for (let i = 0; i < 5; i++) q.line([[-45, -70 + i * 35], [45, -70 + i * 35]], [120, 120, 130], 4);
  q.text([0, 90], 'P427', F(30), RED, { anchor: 'mm' }); q.c.restore();
}
function shotBg(k) { return ['navy', 'hall', 'navy', 'paper', 'warm', 'red', 'navy', 'paper', 'warm', 'red', 'navy', 'navy', 'navy', 'warm', 'warm', 'green'][k]; }

// wage bar: P755 a day vs the P427 basket
function wageBar(d, u, D) {
  chip(d, 'MINIMUM NA SAHOD SA NCR', 540, 470, u, HONEY, DARK, 50);
  const x0 = 110, x1 = 970, y = 640, grow = ease_out(clamp((u - .3) / .6));
  d.rounded_rectangle([x0, y, x0 + (x1 - x0) * grow, y + 130], 18, GREEN, OUT, 6);
  if (u > .7) text_c(d, [540, y + 65], 'P755 KADA ARAW', F(64), WHITE, 6);
  const p = ease_out(clamp((u - D * .45) / .5));
  if (p > 0) {
    d.rounded_rectangle([x0, y + 170, x0 + (x1 - x0) * (427 / 755) * p, y + 300], 18, RED, OUT, 6);
    if (p > .8) text_c(d, [x0 + (x1 - x0) * (427 / 755) / 2, y + 235], 'P427', F(64), WHITE, 6);
  }
  if (u > D * .62) chip(d, 'MAHIGIT KALAHATI NG ISANG ARAW!', 540, 1060, u - D * .62, YEL, DARK, 46);
  if (u > .5) { const f = F(26, FX), s = 'Wage Order NCR-28, epektibo 26 Set 2026 (non-agri)', w = d.textlength(s, f) + 30; d.rounded_rectangle([110, 1150, 110 + w, 1192], 8, IVORY); d.text([125, 1171], s, f, INK, { anchor: 'lm' }); }
}
const LAW = ['1987 Konstitusyon, Art. XIII, Sek. 3:', '- May karapatan ang manggagawa', '  sa sahod na makabuhay (living wage).', '- Ang minimum na sahod ay itinatakda', '  ng Regional Wage Board (RA 6727).', '- Kulang ang bayad? DOLE Hotline 1349', '  (Lunes hanggang Biyernes, 6AM-10PM).'];

function frame(d, t) {
  const [k, u] = scene(t), D = TL.DUR[k], S = TL.START;
  let zoom = 1, fx = W / 2, fy = H / 2, sh = [0, 0];
  bg(d, shotBg(k), t, FEET);
  if (k === 0) {                                   // hook: a tiny Noche Buena for P427
    parol(d, 220, 560, 1, t); parol(d, 860, 600, .8, t + 1);
    table(d, 540, 1100, 760, [[240, 160, 60], [200, 70, 50], [230, 210, 160]]);
    if (u > D * .45) stamp(d, 'P427?', 540, 820, u - D * .45, -10, RED, 150);
    zoom = 1 + .04 * ease(u / D); fy = 950;
  } else if (k === 1) {                            // Tipid at the podium, items pop with prices
    shadow(d, 300, FEET + 6, 150);
    charW(d, 'tipid', 300, .8, t, { expr: 'happy', look: [1, 0], arms: [10, 8, 150, 12], hold: (q, h) => listPaper(q, h.l[0], h.l[1] - 40, 1), seed: 3 });
    podium(d, 300);
    const L = [['SPAGHETTI', 'P116', [240, 160, 60]], ['PANDESAL', 'P27', [225, 185, 120]], ['DE-LATA', 'P40', [200, 70, 50]], ['TINAPAY', 'P44', [235, 210, 160]], ['TUBIG', '', [120, 190, 255]]];
    L.forEach(([n, p, c], i) => item(d, i % 2 ? 870 : 650, 430 + Math.floor(i / 2) * 210, n, p || 'OK', c, u - D * (.05 + i * .1)));
    if (u > D * .58) chip(d, 'KASYA! MAY PAMASAHE PA', 720, 960, u - D * .58, YEL, DARK, 42);
    if (u < 2.2) chip(d, 'TAGAPAGSALITA TIPID (kathang-isip)', 540, 1680, u, WHITE, DARK, 36);
    if (u > D * .78) chip(d, 'HINDI SAPILITAN', 760, 1070, u - D * .78, GREEN, WHITE, 44);
    fy = 900;
  } else if (k === 2) {                            // NEW: the real news, in one card
    factCard(d, u, 'ANG BALITA (2 DIS 2026)', ['P427: halimbawa lang ng Palasyo,', 'batay sa price guide ng DTI.', 'Hindi ito itinakdang budget', 'ng bawat pamilya.'], 'Tribune, Manila Bulletin, GMA, Context.ph', 470);
    listPaper(d, 860, 1250, 1.3);
  } else if (k === 3) {                            // Juan: "kasya ba ang sahod?"
    closeUp(d, 'juan', t, 2.2, { expr: u > D * .6 ? 'shock' : 'neutral', look: [-.4, 0], arms: [8, 125, 12, -10], seed: 0 });
    if (u > D * .6) chip(d, 'KASYA BA ANG SAHOD?', 540, 460, u - D * .6, YEL, DARK, 56);
    zoom = 1 + .04 * ease(u / D); fy = 850;
  } else if (k === 4) {                            // NEW gag: Tipid's "diskarte" tip
    closeUp(d, 'tipid', t, 2.2, { expr: 'happy', arms: [150, 8, -10, 12], seed: 3 });
    if (u > D * .4) chip(d, '- SPAGHETTI', 300, 520, u - D * .4, RED, WHITE, 52);
    if (u > D * .65) chip(d, '+ TUBIG', 780, 620, u - D * .65, [40, 110, 200], WHITE, 52);
    fy = 850;
  } else if (k === 5) {                            // NEW re-hook 1: "Pero teka..."
    closeUp(d, 'juan', t, 2.0, { expr: 'shock', look: [0, -.3], arms: [150, 150, -10, -10], seed: 0, talk: false });
    stamp(d, 'PERO TEKA...', 540, 520, u, -6, WHITE, 110);
    sh = shake(u, 0, .25, 10); zoom = 1 + .05 * ease(u / D); fy = 850;
  } else if (k === 6) {                            // NEW: the minimum wage vs P427
    wageBar(d, u, D);
  } else if (k === 7) {                            // both sides: workers' group, then the Palace
    const x0 = lerp(W + 40, 60, ease_out(u / .3)), half = D * .62;
    d.rounded_rectangle([x0, 400, x0 + 960, 760], 24, [21, 21, 18], HONEY, 6);
    if (u > .3) { text_c(d, [540, 460], 'Grupo ng BPO workers:', F(40, FX), HONEY, 0); text_c(d, [540, 560], '"SAHOD NA MAKABUHAY,', F(60), WHITE, 6); text_c(d, [540, 650], 'HINDI PAYO."', F(60), YEL, 6); }
    if (u > D * .33) { d.rounded_rectangle([60, 790, 1020, 900], 20, RED, OUT, 5); text_c(d, [540, 845], 'P22.9 BILYON PARA SA ASEAN?', F(50), WHITE, 5); }
    if (u > half) {
      const x1 = lerp(-1000, 60, ease_out((u - half) / .3));
      d.rounded_rectangle([x1, 930, x1 + 960, 1150], 24, [235, 240, 250], NAVY, 6);
      text_c(d, [x1 + 480, 985], 'Sagot ng Palasyo:', F(40, FX), NAVY, 0);
      text_c(d, [x1 + 480, 1080], 'PANG-BUONG TAON, BUKAS SA AUDIT', F(46), NAVY, 0);
    }
    sh = shake(u, D * .33, .2, 6); fy = 800;
  } else if (k === 8) {                            // the list vs real life
    shadow(d, 300, FEET + 6, 120); shadow(d, 780, FEET + 6, 140);
    charW(d, 'juan', 300, .78, t, { expr: 'tired', look: [1, 0], arms: [8, 150, 12, 10], seed: 0 });
    charW(d, 'tipid', 780, .8, t, { expr: 'smug', look: [-1, 0], seed: 3, talk: false });
    const T = [['UPA', RED], ['KURYENTE', [230, 140, 20]], ['PAMASAHE', [40, 110, 200]]];
    T.forEach(([n, c], i) => chip(d, '+ ' + n, 330 + i * 40, 520 + i * 120, u - D * (.5 + i * .12), c, WHITE, 50));
    if (u < D * .5) chip(d, 'SA LISTAHAN: KASYA', 540, 420, u - .2, GREEN, WHITE, 50);
    fy = 1000;
  } else if (k === 9) {                            // punchline: "diskarte ulit!"
    closeUp(d, 'tipid', t, 2.3, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, -10, 12], seed: 3 });
    if (u > D * .35) stamp(d, 'DISKARTE ULIT!', 540, 1570, u - D * .35, -6, RED, 90);
    sh = shake(u, D * .35 + .1, .3, 12); zoom = 1 + .05 * ease(u / D); fy = 850;
  } else if (k <= 12) {                            // ALAM MO BA? one card across the 3 narrator lines
    const uu = t - S[10], span = (S[12] + TL.DUR[12] * .35) - S[10];
    lawCard(d, uu, span, LAW, '1987 Const. Art. XIII Sec. 3; RA 6727; DOLE Hotline 1349', 500);
  } else if (k === 13) {                           // NEW callback: Juan's Christmas wish
    parol(d, 540, 520, .9, t);
    shadow(d, 300, FEET + 6, 120); shadow(d, 780, FEET + 6, 140);
    charW(d, 'juan', 300, .78, t, { expr: 'happy', look: [1, 0], arms: [8, 8, 12, 12], seed: 0 });
    charW(d, 'tipid', 780, .8, t, { expr: 'neutral', look: [-1, 0], seed: 3, talk: false });
    if (u > D * .55) chip(d, 'SANA: SAHOD NA MAKABUHAY', 540, 800, u - D * .55, YEL, DARK, 48);
    fy = 1000;
  } else if (k === 14) {                           // NEW callback: Tipid adds it to the list
    closeUp(d, 'tipid', t, 2.2, { expr: 'happy', arms: [10, 8, 150, 12], hold: (q, h) => listPaper(q, h.l[0], h.l[1] - 40, 1), seed: 3 });
    if (u > D * .5) stamp(d, 'SA LISTAHAN!', 540, 1570, u - D * .5, -6, GREEN, 90);
    fy = 850;
  } else {                                         // end card: the real facts + question
    factCard(d, u - .2, 'ANG TOTOONG BALITA', ['2 Dis 2026: halimbawang P427 na', 'Noche Buena ng Palasyo, mula sa DTI', 'price guide. Hindi raw ito sapilitan.', 'Isang grupo ng BPO workers ang', 'pumuna at humiling ng living wage.', 'Ang P22.9B sa ASEAN: pang-buong', 'taon at bukas sa audit (Palasyo).'], 'Viral na post: FB at Threads, Dis 2026; Tribune, MB, GMA', 380);
    if (u > D * .72) d.text([540, 1420], 'Magkano ang sa inyo? Isulat sa komento!', F(48), WHITE, { anchor: 'mm', stroke: 8 });
    d.text([540, 1660], 'SATIRE. Fictional characters. Inspired by viral\nposts. Walang tinutukoy na tao.', F(34, FX), IVORY, { anchor: 'mm', align: 'center' });
  }
  return { zoom, fx, fy, sh, overlay: od => {
    const Dd = TL.DUR;
    bug(od, TOPIC);
    if (t > 1.8) capCard(od, t, KW);
    hook(od, t, 'Noche Buena sa P427?', 'MAGALING DAW TAYO MAG-DISKARTE', 'DISKARTE', 0, 1.8);
    for (const at of [S[1], S[2], S[3], S[5], S[6], S[7], S[9] + Dd[9] * .35, S[10], S[13], S[15]]) flash(od, t, at);
  } };
}

boot('./style/', frame);
