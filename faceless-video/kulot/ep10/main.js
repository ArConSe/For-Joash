// Balitang Kulot #10 "Tulong o Karapatan?" (90 s, 15 Dec 2026). Same Kulot Caption News animation.
// Fictional characters only: Juan and Kongresista Antok. The real senator quoted is "isang senador", never named or drawn.
// The canned-goods sticker and rice-bag gags come from viral posts (Dec 2026); no real names, faces or places.
import { W, H, OUT, WHITE, RED, DARK, GOLD, F, FX, TL, scene, shake, pop, ease, ease_out, clamp, lerp, shadow, stamp, text_c,
  boot, bg, bug, capCard, hook, flash, factCard, lawCard, charW, closeUp, chip, FEET, IVORY, HONEY, INK } from './style/kulot.js';

const YEL = [255, 240, 0], GREEN = [30, 150, 90], NAVY = [25, 40, 90], BLUE = [40, 110, 200], PINK = [240, 120, 170];
const TOPIC = 'TULONG O KARAPATAN?';
const KW = ['DOBLE', 'PONDO', 'PIPILA', 'PILA', 'TARPULIN', 'BICAM', 'BILYONG', 'DOBLE', 'SENADO', 'TULONG', 'KAMERA', 'PUMILA', 'NILILIMOS', 'AYUDA', 'KARAPATAN', 'PABOR', 'PULITIKO', 'UNIVERSAL', 'HEALTH', 'SAKIT', 'MAKALIMUTAN', 'PHILHEALTH', 'AWTOMATIKONG', 'SALIGANG', 'KALUSUGAN', 'DOH', 'SOCIAL', 'LIMOS', 'KOMENTO', 'NANAY'];

// the congressman's face, drawn simply (gray hair, glasses, grin) for tarps and stickers
function face(d, x, y, r) {
  d.ellipse([x - r, y - r * 1.1, x + r, y + r * 1.1], [190, 135, 95], OUT, Math.max(2, r * .06));
  d.c.save(); d.c.beginPath(); d.c.ellipse(x, y - r * .55, r * 1.02, r * .6, 0, Math.PI, 2 * Math.PI); d.c.fillStyle = 'rgb(170,170,175)'; d.c.fill(); d.c.restore();
  for (const s of [-1, 1]) d.ellipse([x + s * r * .42 - r * .25, y - r * .2, x + s * r * .42 + r * .25, y + r * .25], WHITE, OUT, Math.max(2, r * .07));
  d.c.save(); d.c.beginPath(); d.c.arc(x, y + r * .35, r * .45, .15 * Math.PI, .85 * Math.PI); d.c.lineWidth = Math.max(2, r * .09); d.c.strokeStyle = 'rgb(40,20,20)'; d.c.stroke(); d.c.restore();
}
// giant tarp: "SALAMAT KAY KONG. ANTOK!" with his face; sag tilts it (end gag)
function tarp(d, x, y, w, h, sag = 0) {
  const c = d.c; c.save(); c.translate(x, y); c.rotate(sag * .35);
  d.line([[-w / 2, -h / 2 - 60], [-w / 2, -h / 2]], OUT, 5); d.line([[w / 2, -h / 2 - 60], [w / 2, -h / 2]], OUT, 5);
  d.rounded_rectangle([-w / 2, -h / 2, w / 2, h / 2], 10, [250, 245, 235], OUT, 6);
  d.rectangle([-w / 2 + 6, -h / 2 + 6, w / 2 - 6, -h / 2 + h * .22], BLUE);
  text_c(d, [0, -h / 2 + h * .12], 'SALAMAT KAY', F(Math.floor(h * .11)), WHITE, 0);
  face(d, -w * .25, h * .1, h * .28);
  text_c(d, [w * .18, h * .02], 'KONG.', F(Math.floor(h * .13)), RED, 0);
  text_c(d, [w * .18, h * .2], 'ANTOK!', F(Math.floor(h * .17)), RED, 0);
  c.restore();
}
// canned good with his face sticker on the lid
function can(d, x, y, s) {
  d.rounded_rectangle([x - 55 * s, y - 70 * s, x + 55 * s, y + 70 * s], 12 * s, [230, 120, 50], OUT, 4);
  d.ellipse([x - 55 * s, y - 92 * s, x + 55 * s, y - 48 * s], [200, 200, 205], OUT, 4);
  d.ellipse([x - 40 * s, y - 86 * s, x + 40 * s, y - 54 * s], BLUE, OUT, 2); face(d, x, y - 70 * s, 12 * s);
}
// rice sack printed with his name
function sack(d, x, y, s) {
  d.polygon([[x - 90 * s, y - 120 * s], [x + 90 * s, y - 120 * s], [x + 110 * s, y + 100 * s], [x - 110 * s, y + 100 * s]], [245, 240, 225], OUT, 5);
  text_c(d, [x, y - 40 * s], 'BIGAS NI', F(Math.floor(34 * s)), PINK, 0);
  text_c(d, [x, y + 10 * s], 'ANTOK', F(Math.floor(48 * s)), PINK, 0);
}
// people waiting in line (fictional citizens)
function queue(d, t, n, x0, dx, s, feet) {
  for (let i = n - 1; i >= 0; i--) charW(d, 'juan', x0 + i * dx, s, t, { expr: i % 2 ? 'tired' : 'neutral', look: [-1, 0], seed: i + 5, talk: false, feet, arms: [8, 8, 12, 12] });
}
// hospital bill / guarantee-letter paper
function paper(q, x, y, s, label, colr = RED) {
  q.c.save(); q.c.translate(x, y); q.c.scale(s, s); q.c.rotate(-.08);
  q.rounded_rectangle([-70, -100, 70, 100], 10, [255, 252, 235], OUT, 4);
  for (let i = 0; i < 4; i++) q.line([[-45, -60 + i * 30], [45, -60 + i * 30]], [120, 120, 130], 4);
  q.text([0, 75], label, F(30), colr, { anchor: 'mm' }); q.c.restore();
}
// press camera with flash
function cam(d, x, y, u) {
  d.rounded_rectangle([x - 70, y - 45, x + 70, y + 45], 12, [40, 40, 45], OUT, 5); d.ellipse([x - 30, y - 30, x + 30, y + 30], [90, 90, 100], OUT, 4);
  if ((u * 3) % 1 < .25) { d.c.save(); d.c.globalAlpha = .8; d.ellipse([x - 90, y - 120, x + 90, y - 40], [255, 255, 220]); d.c.restore(); }
}
function shotBg(k) { return ['navy', 'hall', 'paper', 'warm', 'hall', 'red', 'navy', 'paper', 'warm', 'red', 'navy', 'navy', 'navy', 'green', 'hall', 'green'][k]; }

// MAP/MAIFIP 2027 at each stage (B = billion pesos)
function bars(d, u, D) {
  chip(d, 'MEDICAL ASSISTANCE (MAP/MAIFIP) 2027', 540, 450, u, HONEY, DARK, 40);
  const R = [['NEP', 24.2, [120, 130, 150]], ['HOUSE', 48.2, BLUE], ['SENADO', 21.57, GREEN], ['BICAM', 40.37, RED]];
  R.forEach(([n, v, c], i) => {
    const p = ease_out(clamp((u - .3 - i * D * .14) / .5)); if (p <= 0) return;
    const y = 560 + i * 140, w = 600 * v / 48.2 * p;
    d.text([110, y + 55], n, F(40), WHITE, { anchor: 'lm', stroke: 5 });
    d.rounded_rectangle([330, y, 330 + w, y + 110], 16, c, OUT, 5);
    if (p > .8) text_c(d, [330 + w > 760 ? 330 + w - 100 : 330 + w + 100, y + 55], 'P' + v + 'B', F(40), WHITE, 5);
  });
  if (u > D * .7) chip(d, 'HALOS DOBLE NG SA SENADO!', 540, 1150, u - D * .7, YEL, DARK, 46);
  if (u > .5) { const f = F(26, FX), s = 'Ayon sa paunang ulat; hindi pa ratipikado', w = d.textlength(s, f) + 30; d.rounded_rectangle([110, 1215, 110 + w, 1257], 8, IVORY); d.text([125, 1236], s, f, INK, { anchor: 'lm' }); }
}
const LAW = ['RA 11223 (Universal Health Care Act), Sek. 5:', '- Bawat Pilipino ay awtomatikong', '  kasapi ng PhilHealth.', '1987 Konstitusyon, Art. II, Sek. 15:', '- Karapatan ng tao ang kalusugan.', 'Sa ospital ng DOH: social worker', '  ang sumusuri, hindi pulitiko.'];

function frame(d, t) {
  const [k, u] = scene(t), D = TL.DUR[k], S = TL.START;
  let zoom = 1, fx = W / 2, fy = H / 2, sh = [0, 0];
  bg(d, shotBg(k), t, FEET);
  if (k === 0) {                                   // hook: the long line to the congressman's office
    tarp(d, 760, 640, 520, 300);
    d.rounded_rectangle([600, 860, 1000, 1560], 10, [200, 190, 170], OUT, 6); d.rectangle([700, 1100, 900, 1560], [120, 80, 50], OUT, 5);
    text_c(d, [800, 930], 'TULONG-MEDIKAL', F(40), DARK, 0);
    queue(d, t, 6, 560, -95, .42, FEET);
    if (u > D * .5) stamp(d, 'PILA?', 300, 760, u - D * .5, -10, RED, 150);
    zoom = 1 + .04 * ease(u / D); fy = 950;
  } else if (k === 1) {                            // Antok under his tarp, sticker cans and rice sacks (viral-post gags)
    tarp(d, 540, 560, 760, 360);
    shadow(d, 300, FEET + 6, 150);
    charW(d, 'antok', 300, .8, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 3 });
    for (let i = 0; i < 3; i++) can(d, 640 + i * 120, 1080, 1);
    sack(d, 700, 1380, 1); sack(d, 900, 1400, 1);
    if (u < 2.4) chip(d, 'KONGRESISTA ANTOK (kathang-isip)', 540, 1690, u, WHITE, DARK, 36);
    if (u > D * .55) chip(d, 'NGITI SA TARPULIN!', 760, 900, u - D * .55, YEL, DARK, 44);
    fy = 950;
  } else if (k === 2) {                            // the real numbers
    bars(d, u, D);
  } else if (k === 3) {                            // Juan asks for help, bill in hand
    closeUp(d, 'juan', t, 2.2, { expr: 'tired', look: [.3, 0], arms: [8, 150, 12, 10], hold: (q, h) => paper(q, h.r[0], h.r[1] - 40, 1, 'BILL'), seed: 0 });
    if (u > D * .5) chip(d, 'PAHINGI PO NG TULONG', 540, 470, u - D * .5, YEL, DARK, 52);
    zoom = 1 + .04 * ease(u / D); fy = 850;
  } else if (k === 4) {                            // photo op with the "GL" letter
    closeUp(d, 'antok', t, 2.2, { expr: 'happy', arms: [10, 8, 150, 12], hold: (q, h) => paper(q, h.l[0], h.l[1] - 40, 1, 'GL', BLUE), seed: 3 });
    if (u > D * .4) { cam(d, 220, 560, u); cam(d, 860, 600, u + .3); }
    if (u > D * .55) stamp(d, 'PHOTO OP!', 540, 1570, u - D * .55, -6, RED, 100);
    sh = shake(u, D * .55, .2, 6); fy = 850;
  } else if (k === 5) {                            // re-hook: "Pero teka..."
    closeUp(d, 'juan', t, 2.0, { expr: 'shock', look: [0, -.3], arms: [150, 150, -10, -10], seed: 0, talk: u > 1.1 });
    stamp(d, 'PERO TEKA...', 540, 520, u, -6, WHITE, 110);
    if (u > 1.3) chip(d, 'BAKIT PA PIPILA?', 540, 700, u - 1.3, YEL, DARK, 54);
    sh = shake(u, 0, .25, 10); zoom = 1 + .05 * ease(u / D); fy = 850;
  } else if (k === 6) {                            // the senator's quote (not named)
    const x0 = lerp(W + 40, 60, ease_out(u / .3));
    d.rounded_rectangle([x0, 420, x0 + 960, 1000], 24, [21, 21, 18], HONEY, 6);
    if (u > .3) { text_c(d, [x0 + 480, 490], 'Pahayag ng isang senador:', F(40, FX), HONEY, 0); text_c(d, [x0 + 480, 600], '"HINDI NILILIMOS', F(66), WHITE, 6); text_c(d, [x0 + 480, 690], 'ANG AYUDA."', F(66), YEL, 6); }
    if (u > D * .5) { text_c(d, [x0 + 480, 810], 'KARAPATAN ANG KALUSUGAN,', F(46), WHITE, 5); text_c(d, [x0 + 480, 880], 'HINDI PABOR NG PULITIKO', F(46), HONEY, 5); }
    if (u > .5) { const f = F(26, FX), s = 'Post sa X, 15 Dis 2026', w = d.textlength(s, f) + 30; d.rounded_rectangle([x0 + 40, 940, x0 + 40 + w, 982], 8, IVORY); d.text([x0 + 55, 961], s, f, INK, { anchor: 'lm' }); }
    sh = shake(u, D * .5, .2, 6); fy = 800;
  } else if (k === 7) {                            // the other side
    factCard(d, u, 'ANG KABILANG PANIG', ['Ayon sa isang kongresista sa bicam:', 'kailangan pa ang MAP habang hindi', 'pa buo ang Universal Health Care.'], 'GMA News, bicam ika-3 araw', 430);
    if (u > D * .5) chip(d, 'P11.44B inilipat sa Zero Balance Billing', 540, 1000, u - D * .5, GREEN, WHITE, 38);
  } else if (k === 8) {                            // Juan: "pipila ulit po ba?"
    queue(d, t, 4, 1000, -90, .42, FEET - 140);
    shadow(d, 300, FEET + 6, 120); shadow(d, 760, FEET + 6, 140);
    charW(d, 'juan', 300, .78, t, { expr: 'tired', look: [1, 0], arms: [8, 150, 12, 10], hold: (q, h) => paper(q, h.r[0], h.r[1] - 40, .8, 'GL', BLUE), seed: 0 });
    charW(d, 'antok', 760, .8, t, { expr: 'happy', look: [-1, 0], seed: 3, talk: false });
    if (u > D * .5) chip(d, 'PIPILA ULIT?', 540, 520, u - D * .5, YEL, DARK, 56);
    fy = 1000;
  } else if (k === 9) {                            // punchline
    closeUp(d, 'antok', t, 2.3, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, -10, 12], seed: 3 });
    if (u > D * .35) stamp(d, 'HUWAG AKONG KALIMUTAN!', 540, 1570, u - D * .35, -6, RED, 72);
    sh = shake(u, D * .35 + .1, .3, 12); zoom = 1 + .05 * ease(u / D); fy = 850;
  } else if (k <= 12) {                            // ALAM MO BA? one card across the 3 narrator lines
    const uu = t - S[10], span = (S[12] + TL.DUR[12] * .35) - S[10];
    lawCard(d, uu, span, LAW, 'RA 11223 Sek. 5; 1987 Const. Art. II Sek. 15; DOH (Hulyo 2025)', 470);
  } else if (k === 13) {                           // callback: Juan gets it
    shadow(d, 400, FEET + 6, 120);
    charW(d, 'juan', 400, .8, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 0 });
    if (u > D * .4) chip(d, 'KARAPATAN, HINDI LIMOS', 560, 620, u - D * .4, YEL, DARK, 52);
    fy = 1000;
  } else if (k === 14) {                           // the tarp sags
    tarp(d, 540, 560, 760, 360, clamp(u / D * 1.5));
    closeUp(d, 'antok', t, 1.9, { expr: 'shock', arms: [150, 150, -10, -10], seed: 3, head_y: 1050 });
    fy = 900;
  } else {                                         // end card: the real facts + question
    factCard(d, u - .2, 'ANG TOTOONG BALITA', ['Bicam 2027: MAP/MAIFIP P40.37B', '(paunang ulat). Senado: P21.57B,', 'House: P48.2B. P11.44B inilipat', 'sa Zero Balance Billing.', 'Huling halaga ng PhilHealth:', 'hindi pa inilalabas. Ratipikasyon:', 'target 23 Dis.'], 'Viral na isyu: bicam 2027; GMA, Inquirer, Abante', 380);
    if (u > D * .6) d.text([540, 1420], 'Tulong ba o karapatan? Isulat sa komento!', F(46), WHITE, { anchor: 'mm', stroke: 8 });
    d.text([540, 1660], 'SATIRE. Fictional characters. Inspired by viral\nposts. Walang tinutukoy na tao.', F(34, FX), IVORY, { anchor: 'mm', align: 'center' });
  }
  return { zoom, fx, fy, sh, overlay: od => {
    const Dd = TL.DUR;
    bug(od, TOPIC);
    if (t > 1.8) capCard(od, t, KW);
    hook(od, t, 'Tulong-medikal sa 2027 budget', 'DOBLE ANG PONDO, PILA PA RIN?', 'PILA', 0, 1.8);
    for (const at of [S[1], S[2], S[3], S[5], S[6], S[7], S[9] + Dd[9] * .35, S[10], S[13], S[15]]) flash(od, t, at);
  } };
}

boot('./style/', frame);
