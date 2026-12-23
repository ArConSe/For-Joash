// Balitang Kulot #16 "Nasaan ang Listahan?" (90 s, 23 Dec 2026). Same Kulot Caption News animation.
// Fictional characters only: Juan and Kongresista Antok. Real lawmakers are "isang kongresista ng oposisyon" / "ang Kamara", never named or drawn.
// WATCH-TIME RULES (23 Dec): bright frame 0, character moving and talking at 0 s, headline at final size on frame 0, no dark overlay.
import { W, H, OUT, WHITE, RED, DARK, GOLD, F, FX, TL, scene, shake, pop, ease, ease_out, clamp, lerp, shadow, stamp, text_c,
  boot, bg, bug, capCard, flash, factCard, lawCard, charW, closeUp, chip, FEET, IVORY, HONEY, INK, back } from './style/kulot.js';

const YEL = [255, 240, 0], GREEN = [30, 150, 90], BLUE = [40, 110, 200], PINK = [235, 60, 120], RIB = [255, 210, 40];
const TOPIC = 'NASAAN ANG LISTAHAN?';
const KW = ['BILYONG', 'REGALO', 'BUKSAN', 'BAYAN', 'LAMAN', 'SORPRESA', 'DPWH', 'SENADO', 'BICAM', 'LISTAHAN', 'TEKA', 'OPOSISYON', 'LOKASYON', 'RATIPIKASYON',
  'KAMARA', 'NASURI', 'DOKUMENTO', 'WEBSITE', 'SUMILIP', 'KORTE', 'SUPREMA', 'SALIGANG', 'BARREL', 'KARAPATAN', 'IMPORMASYONG', 'KAHON', 'KOMENTO', '2013'];

// Gift box with a big ribbon; ang = shake, droop = bow sag (end gag), tag text on the side
function gift(d, x, y, w, h, { ang = 0, droop = 0, tag = 'P42B', lid = 0 } = {}) {
  const c = d.c; c.save(); c.translate(x, y); c.rotate(ang);
  d.rounded_rectangle([-w / 2, -h, w / 2, 0], 14, PINK, OUT, 6);
  d.rectangle([-w * .08, -h, w * .08, 0], RIB, OUT, 4);
  c.save(); c.translate(0, -lid);
  d.rounded_rectangle([-w / 2 - 18, -h - 60, w / 2 + 18, -h + 4], 12, [250, 90, 140], OUT, 6);
  d.rectangle([-w * .08, -h - 60, w * .08, -h + 4], RIB, OUT, 4);
  for (const s of [-1, 1]) { c.save(); c.translate(0, -h - 60); c.rotate(s * (.5 + droop * 1.0)); d.ellipse([s > 0 ? 0 : -w * .32, -w * .1, s > 0 ? w * .32 : 0, w * .1], RIB, OUT, 5); c.restore(); }
  c.restore();
  if (tag) { c.save(); c.translate(w * .3, -h * .45); c.rotate(.12); d.rounded_rectangle([-90, -48, 90, 48], 10, IVORY, OUT, 4); text_c(d, [0, 2], tag, F(52), RED, 0); c.restore(); }
  c.restore();
}
// clipboard: "LISTAHAN" header, empty lines
function clip(q, x, y, s, head = 'LISTAHAN') {
  q.c.save(); q.c.translate(x, y); q.c.scale(s, s); q.c.rotate(-.08);
  q.rounded_rectangle([-80, -110, 80, 110], 10, [190, 140, 80], OUT, 4); q.rounded_rectangle([-66, -92, 66, 98], 6, [255, 252, 235], OUT, 3);
  q.rounded_rectangle([-30, -122, 30, -98], 6, [150, 150, 160], OUT, 3);
  q.text([0, -68], head, F(26), DARK, { anchor: 'mm' });
  for (let i = 0; i < 4; i++) q.line([[-48, -30 + i * 30], [48, -30 + i * 30]], [190, 190, 200], 3);
  q.text([0, 82], '(wala pa)', F(22, FX), RED, { anchor: 'mm' }); q.c.restore();
}
// phone showing a generic website (no real logo)
function phone(q, x, y, s) {
  q.c.save(); q.c.translate(x, y); q.c.scale(s, s); q.c.rotate(.06);
  q.rounded_rectangle([-60, -110, 60, 110], 16, [30, 30, 35], OUT, 4); q.rounded_rectangle([-50, -92, 50, 92], 6, IVORY);
  q.rectangle([-50, -92, 50, -62], BLUE); q.text([0, -77], 'WEBSITE', F(18), WHITE, { anchor: 'mm' });
  for (let i = 0; i < 5; i++) q.line([[-38, -40 + i * 24], [38, -40 + i * 24]], [150, 150, 160], 3);
  q.text([0, 76], 'DOKUMENTO', F(16), DARK, { anchor: 'mm' }); q.c.restore();
}
// headline at final size from frame 0 (WATCH-TIME fix: no 135% scale, no full-screen dark fill; dark box behind words)
function headline(d, t, l1, l2, kw, dur) {
  if (t > dur) return; const out = t > dur - .2 ? 1 - (t - (dur - .2)) / .2 : 1, c = d.c;
  c.save(); c.globalAlpha = out;
  const sc = 0.94 + 0.06 * back(Math.min(1, t / .15));
  c.translate(W / 2, 560); c.scale(sc, sc);
  d.rounded_rectangle([-480, -140, 480, 140], 24, [14, 14, 12, 215]);
  text_c(d, [0, -62], l1, F(80), WHITE, 6);
  const f = F(74), w = d.textlength(kw, f), rest = l2.replace(kw, '').trim(), wr = d.textlength(rest, f), sp = 30, x0 = -(w + sp + wr) / 2;
  d.rounded_rectangle([x0 - 14, 14, x0 + w + 14, 110], 12, HONEY);
  d.text([x0, 62], kw, f, INK, { anchor: 'lm' }); d.text([x0 + w + sp, 62], rest, f, WHITE, { anchor: 'lm', stroke: 7 });
  c.restore();
}
function shotBg(k) { return ['warm', 'warm', 'red', 'navy', 'warm', 'red', 'paper', 'red', 'navy', 'paper', 'warm', 'red', 'navy', 'navy', 'green', 'red', 'green'][k]; }

function bars(d, u, D) {
  chip(d, 'DPWH SA 2027 BUDGET', 540, 450, u, HONEY, DARK, 44);
  const R = [['SENADO', 606.73, GREEN, 'P606.73B'], ['BICAM', 649.06, RED, 'P649.06B']];
  R.forEach(([n, v, c, lab], i) => {
    const p = ease_out(clamp((u - .3 - i * D * .2) / .6)); if (p <= 0) return;
    const y = 600 + i * 190, w = 560 * (v - 450) / 200 * p;
    d.text([110, y + 65], n, F(44), WHITE, { anchor: 'lm', stroke: 5 });
    d.rounded_rectangle([340, y, 340 + w, y + 130], 16, c, OUT, 5);
    if (p > .8) text_c(d, [340 + w - 140, y + 65], lab, F(40), WHITE, 5);
  });
  if (u > D * .6) chip(d, '+P42.33B IBINALIK SA BICAM', 540, 1080, u - D * .6, YEL, DARK, 48);
  if (u > .5) { const f = F(26, FX), s = 'Bicam 2027, 15 Dis 2026 (Inquirer, Philstar)', w = d.textlength(s, f) + 30; d.rounded_rectangle([110, 1180, 110 + w, 1222], 8, IVORY); d.text([125, 1201], s, f, INK, { anchor: 'lm' }); }
}
const LAW = ['Korte Suprema, Belgica v. Ochoa (2013):', '- Labag sa Saligang Batas ang pork', '  barrel na mambabatas ang pumipili', '  ng proyekto matapos ipasa ang budget.', '1987 Konstitusyon, Art. III, Sek. 7:', '- Karapatan ng mamamayan ang', '  impormasyong pampubliko.'];

function frame(d, t) {
  const [k, u] = scene(t), D = TL.DUR[k], S = TL.START;
  let zoom = 1, fx = W / 2, fy = H / 2, sh = [0, 0];
  bg(d, shotBg(k), t, FEET);
  if (k === 0) {                                   // frame 0: Antok already shaking the gift box and talking
    shadow(d, 330, FEET + 6, 150); shadow(d, 740, FEET + 6, 170);
    gift(d, 740, FEET, 330, 300, { ang: .06 * Math.sin(t * 14) });
    charW(d, 'antok', 330, .82, t, { expr: 'happy', look: [1, 0], arms: [150 + 10 * Math.sin(t * 14), 8, 12, 12], seed: 3 });
    chip(d, 'KONGRESISTA ANTOK (kathang-isip)', 540, 1690, 1, WHITE, DARK, 36);
    fy = 1000;
  } else if (k === 1) {                            // Juan walks in: "pera po ng bayan 'yan!"
    const jx = lerp(1150, 820, ease_out(clamp(u / .8)));
    shadow(d, 260, FEET + 6, 140); shadow(d, 560, FEET + 6, 160); shadow(d, jx, FEET + 6, 120);
    gift(d, 560, FEET, 300, 270, { ang: .02 * Math.sin(t * 6) });
    charW(d, 'antok', 260, .8, t, { expr: 'smug', look: [1, 0], seed: 3, talk: false });
    charW(d, 'juan', jx, .78, t, { expr: 'neutral', look: [-1, 0], arms: [150, 8, 12, 12], seed: 0 });
    if (u > D * .35) chip(d, 'PERA NG BAYAN', 540, 520, u - D * .35, YEL, DARK, 60);
    fy = 1000;
  } else if (k === 2) {                            // first laugh: hand slapped away
    closeUp(d, 'antok', t, 2.2, { expr: 'smug', arms: [150 + 20 * Math.sin(u * 10), 8, -10, 12], seed: 3 });
    if (u > D * .3) stamp(d, 'SORPRESA!', 540, 1570, u - D * .3, -8, YEL, 110);
    sh = shake(u, D * .3, .25, 10); fy = 850;
  } else if (k === 3) {                            // the real numbers
    bars(d, u, D);
  } else if (k === 4) {                            // Juan: show the list
    closeUp(d, 'juan', t, 2.2, { expr: 'neutral', look: [.3, 0], arms: [8, 150, 12, 10], hold: (q, h) => clip(q, h.r[0], h.r[1] - 50, 1.1), seed: 0 });
    if (u > D * .5) chip(d, 'IPAKITA ANG LISTAHAN!', 540, 470, u - D * .5, YEL, DARK, 52);
    zoom = 1 + .04 * ease(u / D); fy = 850;
  } else if (k === 5) {                            // main punchline (24-29 s)
    closeUp(d, 'antok', t, 2.3, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, -10, 12], seed: 3 });
    if (u > D * .45) stamp(d, 'HINDI NA SORPRESA!', 540, 1570, u - D * .45, -6, YEL, 80);
    sh = shake(u, D * .45 + .1, .3, 12); zoom = 1 + .05 * ease(u / D); fy = 850;
  } else if (k === 6) {                            // early question
    text_c(d, [540, 560], 'IKAW?', F(90), RED, 0);
    chip(d, 'SORPRESA', 300, 760, u, PINK, WHITE, 70); text_c(d, [540, 760], 'o', F(70), DARK, 0); chip(d, 'LISTAHAN', 790, 760, u - .2, HONEY, DARK, 70);
    gift(d, 300, 1180, 260, 230, { ang: .05 * Math.sin(t * 8) }); clip(d, 790, 1050, 1.6);
  } else if (k === 7) {                            // re-hook
    closeUp(d, 'juan', t, 2.0, { expr: 'shock', look: [0, -.3], arms: [150, 150, -10, -10], seed: 0, talk: u > 1.1 });
    stamp(d, 'PERO TEKA...', 540, 520, u, -6, WHITE, 110);
    sh = shake(u, 0, .25, 10); zoom = 1 + .05 * ease(u / D); fy = 850;
  } else if (k === 8) {                            // the critic (not named)
    const x0 = lerp(W + 40, 60, ease_out(u / .3));
    d.rounded_rectangle([x0, 420, x0 + 960, 1000], 24, [21, 21, 18], HONEY, 6);
    if (u > .3) { text_c(d, [x0 + 480, 490], 'Ayon sa isang kongresista ng oposisyon:', F(36, FX), HONEY, 0); text_c(d, [x0 + 480, 610], '"WALANG LISTAHAN', F(64), WHITE, 6); text_c(d, [x0 + 480, 700], 'NG PROYEKTO."', F(64), YEL, 6); }
    if (u > D * .55) { text_c(d, [x0 + 480, 820], 'IPAGPALIBAN MUNA', F(48), WHITE, 5); text_c(d, [x0 + 480, 890], 'ANG RATIPIKASYON', F(48), HONEY, 5); }
    if (u > .5) { const f = F(26, FX), s = 'Inquirer, 15-16 Dis 2026', w = d.textlength(s, f) + 30; d.rounded_rectangle([x0 + 40, 940, x0 + 40 + w, 982], 8, IVORY); d.text([x0 + 55, 961], s, f, INK, { anchor: 'lm' }); }
    sh = shake(u, D * .55, .2, 6); fy = 800;
  } else if (k === 9) {                            // the other side
    factCard(d, u, 'ANG KABILANG PANIG', ['Ayon sa Kamara: nasuri na ng DPWH', 'ang mga proyektong kinuwestiyon,', 'at may dokumento sa kanilang', 'transparency portal.'], 'Remate / Inquirer, 16 Dis 2026', 430);
  } else if (k === 10) {                           // Juan: documents on the website
    closeUp(d, 'juan', t, 2.2, { expr: 'happy', look: [.3, 0], arms: [8, 150, 12, 10], hold: (q, h) => phone(q, h.r[0], h.r[1] - 40, 1.2), seed: 0 });
    if (u > D * .5) chip(d, 'NASA WEBSITE DAW!', 540, 470, u - D * .5, YEL, DARK, 54);
    fy = 850;
  } else if (k === 11) {                           // third gag + 60 s re-hook
    shadow(d, 380, FEET + 6, 150); shadow(d, 720, FEET + 6, 160);
    gift(d, 720, FEET, 300, 270, { ang: .03 * Math.sin(t * 20) });
    charW(d, 'antok', 380, .82, t, { expr: 'shock', look: [Math.sin(t * 5), 0], arms: [150, 150, -10, -10], seed: 3 });
    if (u > D * .4) stamp(d, 'SINO\'NG SUMILIP?!', 540, 620, u - D * .4, -8, RED, 90);
    sh = shake(u, D * .4, .25, 10); fy = 1000;
  } else if (k <= 13) {                            // ALAM MO BA? one card across e7 + l2
    const uu = t - S[12], span = (S[13] + TL.DUR[13] * .6) - S[12];
    lawCard(d, uu, span, LAW, 'Belgica v. Ochoa, G.R. 208566 (2013); 1987 Const. Art. III Sek. 7', 470);
    if (k === 13 && u > TL.DUR[13] * .5) chip(d, 'Hindi sinasabi ng video na labag sa batas ang P42B', 540, 1330, u - TL.DUR[13] * .5, IVORY, INK, 28);
  } else if (k === 14) {                           // callback: box inside a box inside a box
    shadow(d, 300, FEET + 6, 120); shadow(d, 720, FEET + 6, 170);
    const o = ease_out(clamp(u / 1.2));
    gift(d, 720, FEET, 330, 300, { lid: 260 * o, tag: '' });
    if (o > .4) gift(d, 720, FEET - 300 * (o - .4) / .6 * .8, 200, 170, { tag: '', lid: o > .8 ? 120 : 0 });
    if (o > .8) chip(d, 'DETALYE: SUSUNOD NA', 720, 900, u - 1, IVORY, RED, 40);
    charW(d, 'juan', 300, .8, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 0 });
    fy = 1000;
  } else if (k === 15) {                           // Antok: "paano na ang sorpresa ko?"
    gift(d, 800, 1500, 300, 260, { droop: clamp(u / D * 1.5), tag: '' });
    closeUp(d, 'antok', t, 1.9, { expr: 'shock', arms: [150, 150, -10, -10], seed: 3, head_y: 1000, cx: 460 });
    fy = 900;
  } else {                                         // end card: the real facts + question
    factCard(d, u - .2, 'ANG TOTOONG BALITA', ['Bicam 2027: DPWH P649.06B,', 'P42.33B higit sa bersyon ng Senado.', 'Kritiko: walang listahan ng proyekto.', 'Kamara: nasuri na, may dokumento.', 'Naratipikahan: 23 Dis. Susunod: Pangulo.'], 'Inquirer, Philstar, Abante, Remate, PNA', 380);
    if (u > D * .3) chip(d, 'SORPRESA o LISTAHAN?', 540, 1110, u - D * .3, YEL, DARK, 58);
    d.text([540, 1660], 'SATIRE. Kathang-isip ang mga tauhan.\nWalang tinutukoy na tao.', F(34, FX), IVORY, { anchor: 'mm', align: 'center' });
  }
  return { zoom, fx, fy, sh, overlay: od => {
    const Dd = TL.DUR;
    bug(od, TOPIC);
    if (t > 3.6) capCard(od, t, KW);
    headline(od, t, 'P42 BILYON...', 'NASAAN ANG LISTAHAN?', 'NASAAN', 3.6);
    for (const at of [S[2], S[3], S[5], S[7], S[8], S[9], S[11], S[12], S[14], S[16]]) flash(od, t, at);
  } };
}

boot('./style/', frame);
