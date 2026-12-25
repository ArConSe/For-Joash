// Shared scene kit for Balitang Kulot eps 17-21 (Dec 2026). Same Kulot Caption News look as ep 10.
import { W, H, OUT, WHITE, RED, DARK, GOLD, F, FX, TL, scene, shake, pop, ease, ease_out, clamp, lerp, shadow, stamp, text_c,
  boot, bg, bug, capCard, hook, flash, factCard, lawCard, charW, closeUp, chip, FEET, IVORY, HONEY, INK } from './style/kulot.js';
export { W, H, OUT, WHITE, RED, DARK, GOLD, F, FX, TL, shake, pop, ease, ease_out, clamp, lerp, shadow, stamp, text_c, chip, charW, closeUp, factCard, FEET, IVORY, HONEY, INK };
export const YEL = [255, 240, 0], GREEN = [30, 150, 90], BLUE = [40, 110, 200], PINK = [240, 120, 170];

// small source tag under a card
export function src(d, x, y, s) { const f = F(26, FX), w = d.textlength(s, f) + 30; d.rounded_rectangle([x, y, x + w, y + 42], 8, IVORY); d.text([x + 15, y + 21], s, f, INK, { anchor: 'lm' }); }
// a sign on a post
export function sign(d, x, y, w, h, lines, fill = WHITE, ink = RED) {
  d.line([[x, y + h / 2], [x, y + h / 2 + 260]], OUT, 10);
  d.rounded_rectangle([x - w / 2, y - h / 2, x + w / 2, y + h / 2], 14, fill, OUT, 6);
  lines.forEach((s, i) => text_c(d, [x, y - h / 2 + (i + .7) * h / (lines.length + .4)], s, F(Math.floor(h / (lines.length + 1.2))), ink, 0));
}
// calendar strip: days with red X on the listed ones
export function calendar(d, u, x0, y0, days, xs, head) {
  d.rounded_rectangle([x0 - 20, y0 - 90, x0 + days.length * 120 - 0, y0 + 140], 16, [250, 248, 240], OUT, 6);
  text_c(d, [x0 + days.length * 60 - 10, y0 - 45], head, F(40), RED, 0);
  days.forEach((n, i) => {
    const x = x0 + i * 120;
    d.rounded_rectangle([x, y0, x + 100, y0 + 110], 10, WHITE, OUT, 4); text_c(d, [x + 50, y0 + 55], '' + n, F(44), DARK, 0);
    if (xs.includes(n) && u > .3 + i * .12) { d.line([[x + 10, y0 + 10], [x + 90, y0 + 100]], RED, 10); d.line([[x + 90, y0 + 10], [x + 10, y0 + 100]], RED, 10); }
  });
}
// Generic frame: per-episode `shots` maps a line key to a draw function (d, t, u, D, ctx) -> {zoom, fy, sh}
export function run({ KEYS, topic, KW, hookTxt, shots, bgs, flashes = [] }) {
  function frame(d, t) {
    const [k, u] = scene(t), D = TL.DUR[k], S = TL.START, key = KEYS[k];
    bg(d, bgs[key] || 'navy', t, FEET);
    const r = (shots[key] || shots._law)(d, t, u, D, { k, S, KEYS }) || {};
    const zoom = r.zoom || 1, fx = W / 2, fy = r.fy || H / 2, sh = r.sh || [0, 0];
    return { zoom, fx, fy, sh, overlay: od => {
      bug(od, topic);
      if (t > 1.8) capCard(od, t, KW);
      hook(od, t, hookTxt[0], hookTxt[1], hookTxt[2], 0, 1.8);
      for (const kk of flashes) { const i = KEYS.indexOf(kk); if (i >= 0) flash(od, t, S[i]); }
    } };
  }
  boot('./style/', frame);
}
// Re-hook shot: "PERO TEKA..."
export function rehook(d, t, u, D, who = 'juan', sub = '') {
  closeUp(d, who, t, 2.0, { expr: 'shock', look: [0, -.3], arms: [150, 150, -10, -10], seed: 0, talk: false });
  stamp(d, 'PERO TEKA...', 540, 520, u, -6, WHITE, 110);
  if (sub && u > 1.0) chip(d, sub, 540, 700, u - 1.0, YEL, DARK, 50);
  return { sh: shake(u, 0, .25, 10), zoom: 1 + .05 * ease(u / D), fy: 850 };
}
// one law card across the three narrator lines l1-l3
export function law(lines, cite, head) {
  return (d, t, u, D, { S, KEYS }) => {
    const a = KEYS.indexOf('l1'), c = Math.max(a, KEYS.indexOf('l3')), uu = t - S[a], span = (S[c] + TL.DUR[c] * .35) - S[a];
    lawCard(d, uu, span, lines, cite, 470, head);
  };
}
// end card: real facts + question + satire label
export function endCard(head, lines, source, q) {
  return (d, t, u, D) => {
    factCard(d, u - .2, head, lines, source, 360);
    if (u > D * .55) d.text([540, 1440], q, F(46), WHITE, { anchor: 'mm', stroke: 8 });
    d.text([540, 1660], 'SATIRE. Kathang-isip ang mga tauhan.\nWalang tinutukoy na tao.', F(34, FX), IVORY, { anchor: 'mm', align: 'center' });
  };
}
