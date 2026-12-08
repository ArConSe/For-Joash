// Balitang Kulot #9 "Diskarte o Sahod?" in the Kulot Caption News style (Lemo-Opuscar), 8 Dec 2026.
// Fictional characters only: Juan and Tagapagsalita Tipid (generic spokesman, no likeness). The real people
// in the viral posts are never named or drawn. P427 is the Palace's sample basket (2 Dec 2026), not a set budget.
import { W, H, OUT, WHITE, RED, DARK, GOLD, F, FX, TL, scene, shake, pop, ease, ease_out, clamp, lerp, shadow, stamp, text_c,
  boot, bg, bug, capCard, hook, flash, factCard, lawCard, charW, closeUp, chip, FEET, IVORY, HONEY } from './style/kulot.js';

const YEL = [255, 240, 0], GREEN = [30, 150, 90], NAVY = [25, 40, 90], WOOD = [150, 95, 55];
const TOPIC = 'DISKARTE O SAHOD?';
const KW = ['NOCHE', 'BUENA', 'DUMISKARTE', 'DISKARTE', 'SAHOD', 'KASYA', 'SAPILITAN', 'MAKABUHAY', 'PAYO', 'ASEAN', 'BILYONG', 'AUDIT', 'BUONG', 'LISTAHAN', 'UPA', 'KURYENTE', 'PAMASAHE', 'ULIT', 'SALIGANG', 'KARAPATAN', 'KOMENTO', 'PISO', 'BPO', 'PALASYO'];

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
  d.polygon([[x - 170, 1180], [x + 170, 1180], [x + 140, FEET], [x - 140, FEET]], [120, 75, 45], OUT, 6);
  d.rounded_rectangle([x - 110, 1250, x + 110, 1330], 12, [235, 225, 200], OUT, 4);
  d.text([x, 1290], 'BRIEFING', F(34, FX), DARK, { anchor: 'mm' });
  d.line([[x + 40, 1180], [x + 90, 1060]], OUT, 6); d.ellipse([x + 75, 1030, x + 110, 1075], DARK, OUT, 4);
}
// list paper with checkmarks
function listPaper(q, x, y, s) {
  q.c.save(); q.c.translate(x, y); q.c.scale(s, s); q.c.rotate(-.08);
  q.rounded_rectangle([-70, -110, 70, 110], 10, [255, 252, 235], OUT, 4);
  for (let i = 0; i < 5; i++) q.line([[-45, -70 + i * 35], [45, -70 + i * 35]], [120, 120, 130], 4);
  q.text([0, 90], 'P427', F(30), RED, { anchor: 'mm' }); q.c.restore();
}
function shotBg(k) { return ['navy', 'hall', 'warm', 'paper', 'warm', 'red', 'navy', 'navy', 'green'][k]; }

function frame(d, t) {
  const [k, u] = scene(t), D = TL.DUR[k];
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
    if (u > D * .58) chip(d, 'KASYA! MAY PAMASAHE PA', 540, 1110, u - D * .58, YEL, DARK, 48);
    if (u < 2.2) chip(d, 'TAGAPAGSALITA TIPID (kathang-isip)', 540, 300, u, WHITE, DARK, 36);
    if (u > D * .78) chip(d, 'HINDI SAPILITAN', 300, 1000, u - D * .78, GREEN, WHITE, 44);
    fy = 900;
  } else if (k === 2) {                            // Juan: "kasya ba ang sahod?"
    closeUp(d, 'juan', t, 2.2, { expr: u > D * .6 ? 'shock' : 'neutral', look: [-.4, 0], arms: [8, 125, 12, -10], seed: 0 });
    if (u > D * .6) chip(d, 'KASYA BA ANG SAHOD?', 540, 460, u - D * .6, YEL, DARK, 56);
    zoom = 1 + .04 * ease(u / D); fy = 850;
  } else if (k === 3) {                            // both sides: workers' group, then the Palace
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
  } else if (k === 4) {                            // the list vs real life
    shadow(d, 300, FEET + 6, 120); shadow(d, 780, FEET + 6, 140);
    charW(d, 'juan', 300, .78, t, { expr: 'tired', look: [1, 0], arms: [8, 150, 12, 10], seed: 0 });
    charW(d, 'tipid', 780, .8, t, { expr: 'smug', look: [-1, 0], seed: 3, talk: false });
    const T = [['UPA', RED], ['KURYENTE', [230, 140, 20]], ['PAMASAHE', [40, 110, 200]]];
    T.forEach(([n, c], i) => chip(d, '+ ' + n, 330 + i * 40, 520 + i * 120, u - D * (.5 + i * .12), c, WHITE, 50));
    if (u < D * .5) chip(d, 'SA LISTAHAN: KASYA', 540, 420, u - .2, GREEN, WHITE, 50);
    fy = 1000;
  } else if (k === 5) {                            // punchline: "diskarte ulit!"
    closeUp(d, 'tipid', t, 2.3, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, -10, 12], seed: 3 });
    if (u > D * .35) stamp(d, 'DISKARTE ULIT!', 540, 480, u - D * .35, -8, RED, 96);
    sh = shake(u, D * .35 + .1, .3, 12); zoom = 1 + .05 * ease(u / D); fy = 850;
  } else if (k === 6) {                            // ALAM MO BA? living wage in the Constitution
    lawCard(d, u, D * .7, ['1987 Konstitusyon, Art. XIII, Sek. 3:', '- May karapatan ang manggagawa', '  sa sahod na makabuhay (living wage).', '- Ang minimum na sahod ay itinatakda', '  ng Regional Wage Board (RA 6727).', '- Ang P427 ay halimbawa lang,', '  hindi itinakdang budget.'], '1987 Constitution, Art. XIII, Sec. 3; RA 6727');
  } else if (k === 7) {                            // the question
    text_c(d, [540, 520], 'MAGKANO ANG\nNOCHE BUENA NINYO?', F(Math.floor(80 * pop(u / .4))), YEL, 10, 16);
    parol(d, 540, 1000, 1.1, t);
  } else {                                         // end card: the real facts, both sides
    factCard(d, u - .2, 'ANG TOTOONG BALITA', ['2 Dis 2026: halimbawang P427 na', 'Noche Buena ng Palasyo, mula sa DTI', 'price guide. Hindi raw ito sapilitan.', 'Isang grupo ng BPO workers ang', 'pumuna at humiling ng living wage.', 'Ang P22.9B sa ASEAN: pang-buong', 'taon at bukas sa audit (Palasyo).'], 'Viral na post: FB at Threads, Dis 2026; Tribune, MB, GMA', 380);
    d.text([540, 1420], 'Magkano ang sa inyo? Isulat sa komento!', F(48), WHITE, { anchor: 'mm', stroke: 8 });
    d.text([540, 1660], 'SATIRE. Fictional characters. Inspired by viral\nposts. Walang tinutukoy na tao.', F(34, FX), IVORY, { anchor: 'mm', align: 'center' });
  }
  return { zoom, fx, fy, sh, overlay: od => {
    const S = TL.START, Dd = TL.DUR;
    bug(od, TOPIC);
    if (t > 1.8) capCard(od, t, KW);
    hook(od, t, 'Noche Buena sa P427?', 'MAGALING DAW TAYO MAG-DISKARTE', 'DISKARTE', 0, 1.8);
    for (const at of [S[1], S[2], S[3], S[5] + Dd[5] * .35, S[6]]) flash(od, t, at);
  } };
}

boot('./style/', frame);
