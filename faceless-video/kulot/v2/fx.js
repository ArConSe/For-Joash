// THE NEW LOOK (JOash, 26 Dec 2026): effects drawn over a scene, under header and captions. Events come from timeline.json FX.
import { TL, F, W, H, OUT, WHITE, RED, DARK, clamp, ease_out, pop, text_c, Draw } from './kulot.js';
const YEL = [255, 220, 30], C5 = [[240, 60, 140], [255, 240, 0], [60, 190, 110], [70, 150, 240], [255, 130, 30]];
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// ---- small props, about 80 px wide, centred on 0,0 ----
const ITEM = {
  coin: (d, i, f) => { d.c.scale(Math.max(.15, Math.abs(Math.cos(f * 6 + i))), 1); d.ellipse([-38, -38, 38, 38], [255, 194, 26], OUT, 6); text_c(d, [0, 2], 'P', F(40), DARK, 0); },
  bill: d => { d.rounded_rectangle([-58, -32, 58, 32], 6, [120, 200, 130], OUT, 6); d.ellipse([-20, -20, 20, 20], [235, 250, 230], OUT, 4); text_c(d, [0, 2], 'P', F(26), DARK, 0); },
  paper: d => { d.rectangle([-34, -44, 34, 44], WHITE, OUT, 5); for (let k = 0; k < 4; k++) d.line([[-20, -24 + k * 16], [20, -24 + k * 16]], DARK, 4); },
  confetti: (d, i, f) => { d.c.scale(1, Math.max(.2, Math.abs(Math.cos(f * 7 + i)))); d.rectangle([-16, -11, 16, 11], C5[i % 5]); },
  drop: d => { d.polygon([[0, -46], [26, 6], [-26, 6]], [90, 180, 250]); d.ellipse([-28, -14, 28, 40], [90, 180, 250]); d.ellipse([-14, 2, -2, 18], WHITE); },
  spark: (d, i) => star(d, 34, 14, 5, C5[i % 5]),
  smoke: d => { for (const [x, y, r] of [[-22, 6, 26], [18, 8, 28], [0, -16, 28]]) d.ellipse([x - r, y - r, x + r, y + r], [225, 225, 230]); },
  heart: d => { d.ellipse([-36, -34, 4, 6], RED); d.ellipse([-4, -34, 36, 6], RED); d.polygon([[-34, -6], [34, -6], [0, 38]], RED); },
  card: d => { d.rounded_rectangle([-52, -34, 52, 34], 9, [190, 225, 250], OUT, 6); d.rectangle([-38, -18, -10, 18], [240, 190, 140], OUT, 4); for (let k = 0; k < 3; k++) d.line([[0, -14 + k * 14], [36, -14 + k * 14]], DARK, 5); },
  rock: d => d.polygon([[-36, 20], [-26, -20], [6, -32], [36, -6], [28, 26]], [150, 140, 130], OUT, 6),
  chair: d => { d.rectangle([-26, -46, -14, 44], [150, 95, 50], OUT, 4); d.rectangle([-26, -4, 28, 10], [190, 125, 70], OUT, 4); d.rectangle([16, 6, 28, 44], [150, 95, 50], OUT, 4); },
  vote: d => { d.rectangle([-36, -46, 36, 46], WHITE, OUT, 5); d.line([[-20, 0], [-4, 20], [24, -22]], [30, 150, 90], 12); },
  x: d => { d.line([[-30, -30], [30, 30]], RED, 16); d.line([[30, -30], [-30, 30]], RED, 16); },
  bolt: d => d.polygon([[8, -48], [-26, 8], [-2, 8], [-10, 48], [28, -12], [4, -12]], YEL, OUT, 5),
  plug: d => d.polygon([[8, -48], [-26, 8], [-2, 8], [-10, 48], [28, -12], [4, -12]], YEL, OUT, 5),
  jeep: d => { d.rounded_rectangle([-56, -34, 56, 18], 9, [60, 130, 210], OUT, 5); d.rectangle([-44, -24, -14, -2], [200, 230, 250], OUT, 3); d.rectangle([-6, -24, 24, -2], [200, 230, 250], OUT, 3); for (const x of [-30, 30]) d.ellipse([x - 14, 6, x + 14, 34], DARK, OUT, 4); },
  candy: d => { d.polygon([[-54, -20], [-54, 20], [-22, 0]], RED, OUT, 5); d.polygon([[54, -20], [54, 20], [22, 0]], RED, OUT, 5); d.ellipse([-28, -26, 28, 26], [255, 150, 190], OUT, 5); },
  egg: d => d.ellipse([-26, -36, 26, 34], [250, 235, 210], OUT, 6),
  fish: d => { d.ellipse([-46, -22, 26, 22], [170, 190, 205], OUT, 5); d.polygon([[22, 0], [52, -24], [52, 24]], [170, 190, 205], OUT, 5); d.ellipse([-32, -10, -22, 0], DARK); },
  ghost: d => { d.ellipse([-32, -44, 32, 24], WHITE, OUT, 5); d.polygon([[-32, -8], [32, -8], [32, 40], [16, 26], [0, 40], [-16, 26], [-32, 40]], WHITE); d.ellipse([-16, -18, -4, -2], DARK); d.ellipse([4, -18, 16, -2], DARK); },
  parol: d => { star(d, 46, 20, 5, YEL); d.ellipse([-12, -12, 12, 12], RED); },
  pill: d => { d.rounded_rectangle([-46, -20, 46, 20], 20, WHITE, OUT, 6); d.rounded_rectangle([0, -16, 42, 16], 14, RED); },
  phone: d => { d.rounded_rectangle([-26, -46, 26, 46], 9, DARK, OUT, 4); d.rectangle([-19, -34, 19, 32], [190, 225, 250]); },
  boot: d => d.polygon([[-20, -40], [14, -40], [14, 6], [44, 18], [44, 36], [-20, 36]], [60, 60, 75], OUT, 5),
  num: (d, i, f, a) => { d.rounded_rectangle([-46, -40, 46, 40], 12, WHITE, OUT, 6); const L = (a || '14,16').split(','), s = L[i % L.length]; text_c(d, [0, 2], s, F(s.length > 3 ? 30 : 46), RED, 0); },
};
function star(d, R, r, n, c) { const P = []; for (let k = 0; k < n * 2; k++) { const a = -Math.PI / 2 + k * Math.PI / n, q = k % 2 ? r : R; P.push([Math.cos(a) * q, Math.sin(a) * q]); } d.polygon(P, c, OUT, 5); }
function item(d, kind, x, y, s, rot, i, f, arg) { const c = d.c; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); (ITEM[kind] || ITEM.confetti)(d, i, f, arg); c.restore(); }
// ---- effects: a = seconds since the event ----
const V = {
  burst(d, a, e) { const n = e.n || 18; for (let i = 0; i < n; i++) { const th = -Math.PI * (.08 + .84 * rnd(i + e.t)), v = 620 + 900 * rnd(i * 3.3 + e.t); item(d, e.k, e.x + Math.cos(th) * v * a, e.y + Math.sin(th) * v * a + 1050 * a * a, (e.s || 1) * (.75 + .5 * rnd(i * 7)), (rnd(i * 5) - .5) * 9 * a, i, a, e.a); } },
  rain(d, a, e) { const n = e.n || 22; for (let i = 0; i < n; i++) { const y = -80 + (760 + 500 * rnd(i * 2.7)) * a - 500 * rnd(i * 9.1); item(d, e.k, 40 + 1000 * rnd(i * 4.9 + e.t) + 30 * Math.sin(a * 4 + i), y, e.s || .9, Math.sin(a * 3 + i) * .6, i, a, e.a); } },
  fly(d, a, e) { for (let i = 0; i < (e.n || 5); i++) { const p = a * 1.15 - i * .09; if (p < 0) continue; item(d, e.k, -120 + 1400 * p, e.y - 90 * Math.sin(p * 6 + i) + (rnd(i) - .5) * 160, e.s || 1.15, .15 * Math.sin(p * 9), i, a, e.a); } },
  impact(d, a, e) { if (a > .35) return; const p = a / .35, c = d.c; c.save(); c.globalAlpha = 1 - p; for (let i = 0; i < 14; i++) { const th = i * Math.PI / 7, r = (e.r || 150) + 170 * ease_out(p); d.line([[e.x + Math.cos(th) * r, e.y + Math.sin(th) * r * .7], [e.x + Math.cos(th) * (r + 70), e.y + Math.sin(th) * (r + 70) * .7]], i % 2 ? WHITE : YEL, 11); } c.restore(); },
  mark(d, a, e) { // reaction beside the head
    const life = (e.end - e.t), o = a > life - .12 ? Math.max(0, (life - a) / .12) : 1, sc = pop(a / .22) * (e.s || 1), c = d.c;
    c.save(); c.globalAlpha = o; c.translate(e.x, e.y); c.rotate(.1 * Math.sin(a * 9)); c.scale(sc, sc);
    if (e.k === '!' || e.k === '?' || e.k === '?!') { star(d, 118, 84, 11, e.k === '?' ? [90, 180, 250] : YEL); text_c(d, [0, 4], e.k, F(e.k.length > 1 ? 88 : 124), e.k === '?' ? WHITE : RED, 7); }
    else if (e.k === 'sweat') for (let i = 0; i < 3; i++) item(d, 'drop', -30 + i * 46, -20 + i * 26 + 26 * ((a * 2 + i * .3) % 1), .95 - i * .15, -.35, i, a);
    else if (e.k === 'anger') for (let i = 0; i < 4; i++) { c.save(); c.rotate(i * Math.PI / 2); d.line([[22, 62], [22, 22], [62, 22]], OUT, 30); d.line([[22, 60], [22, 22], [60, 22]], RED, 17); c.restore(); }
    else if (e.k === 'zzz') ['Z', 'Z', 'Z'].forEach((z, i) => { const q = clamp(a * 3 - i * .7); text_c(d, [-40 + i * 52, 50 - i * 62 - 14 * Math.sin(a * 3 + i)], z, F(Math.max(8, (64 + i * 26) * q)), WHITE, 8); });
    else if (e.k === 'dots') { d.rounded_rectangle([-104, -54, 104, 54], 50, WHITE, OUT, 8); for (let i = 0; i < 3; i++) if (a * 4 > i) d.ellipse([-64 + i * 48, -16, -32 + i * 48, 16], DARK); }
    else if (e.k === 'bulb') { d.rectangle([-24, 34, 24, 76], [170, 170, 180], OUT, 6); d.ellipse([-58, -74, 58, 46], YEL, OUT, 8); for (let i = 0; i < 7; i++) { const th = -Math.PI * i / 6; d.line([[Math.cos(th) * 80, -14 + Math.sin(th) * 80], [Math.cos(th) * 112, -14 + Math.sin(th) * 112]], YEL, 10); } }
    else if (e.k === 'note') { for (const [x, y] of [[-34, 40], [44, 24]]) { d.ellipse([x - 26, y - 18, x + 18, y + 18], OUT); d.line([[x + 13, y], [x + 13, y - 100]], OUT, 11); } d.line([[-22, -58], [58, -74]], OUT, 24); }
    else item(d, e.k, 0, 0, 1.9, 0, 0, a, e.a);
    c.restore();
  },
  badge(d, a, e) { const s = 1 + 1.3 * (1 - ease_out(a / .2)), c = d.c, f = F(e.fs || 84), w = d.textlength(e.k, f) / 2 + 38; c.save(); c.globalAlpha = clamp(a / .06); c.translate(e.x, e.y); c.rotate(e.r ?? .13); c.scale(s, s); d.rounded_rectangle([-w, -66, w, 66], 20, [255, 194, 26], OUT, 9); text_c(d, [0, 4], e.k, f, DARK, 0); c.restore(); },
  count(d, a, e) { if (a > .62) return; const s = 1 + 1.2 * (1 - ease_out(a / .16)), c = d.c; c.save(); c.globalAlpha = Math.min(clamp(a / .06), clamp((.62 - a) / .12)); c.translate(e.x, e.y); c.scale(s, s); text_c(d, [0, 0], e.k, F(330), [255, 194, 26], 22); c.restore(); },
  punch() {},
};
export function cam(t) { // camera: slow push in every scene, a kick on each hit
  let z = 1, x = 0, y = 0, k = TL.START.length - 1; while (k > 0 && t < TL.START[k]) k--;
  z += .035 * clamp((t - TL.START[k]) / Math.max(2, TL.DUR[k]));
  for (const e of TL.FX || []) { const a = t - e.t; if (a < 0 || a > .7 || !e.hit) continue; z += .055 * e.hit * Math.exp(-a * 9); const q = 20 * e.hit * Math.exp(-a * 8); x += q * Math.sin(a * 70); y += q * Math.cos(a * 88); }
  return { z, x, y };
}
export function draw(d, t) {
  for (const e of TL.FX || []) if (t >= e.t && t < e.end) { const c = d.c; c.save(); V[e.v](d, t - e.t, e); c.restore(); }
  for (let k = 1; k < TL.START.length; k++) { // light band across every cut
    const a = t - TL.START[k] + .03; if (a < 0 || a > .2) continue; const p = a / .2, x = -500 + 2000 * p, c = d.c;
    c.save(); c.globalAlpha = .75 * (1 - p); for (const [o, w] of [[0, 230], [300, 90]]) { c.beginPath(); c.moveTo(x + o, 0); c.lineTo(x + o + w, 0); c.lineTo(x + o + w - 420, H); c.lineTo(x + o - 420, H); c.closePath(); c.fillStyle = '#fff'; c.fill(); } c.restore();
  }
}
// number that rolls up like a counter: q = seconds since it appeared
export function roll(d, xy, s, f, fill, stroke, q) {
  if (q >= .95 || !/\d/.test(s)) return text_c(d, xy, s, f, fill, stroke);
  const w = d.textlength(s, f), c = d.c; let x = xy[0] - w / 2, n = 0; const h = f.size * 1.12;
  c.save(); c.beginPath(); c.rect(0, xy[1] - h / 2, W, h); c.clip();
  [...s].forEach((ch, i) => {
    const cw = d.textlength(s.slice(0, i + 1), f) - d.textlength(s.slice(0, i), f), cx = x + cw / 2; x += cw;
    if (!/\d/.test(ch)) return text_c(d, [cx, xy[1]], ch, f, fill, stroke);
    n++; const v = +ch - (1 - ease_out(q / (.5 + .07 * Math.min(n, 6)))) * (8 + 3 * n), b = Math.floor(v), fr = v - b;
    for (const [z, o] of [[b, fr], [b + 1, fr - 1]]) if (Math.abs(o) < .99) text_c(d, [cx, xy[1] - o * h], String(((z % 10) + 10) % 10), f, fill, stroke);
  });
  c.restore();
}
