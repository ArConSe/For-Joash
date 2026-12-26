// kulot.js: JOash's "Kulot Reel" style for Lemo-Opuscar (27 Nov 2026).
// Browser-canvas port of balitang-kulot/reel.py + the lib.py helpers it uses:
// white stage, full-body big-head characters, fixed top title, yellow typewriter
// subtitles, hard cuts to face close-ups. Our own characters; nothing copied.
// Timing (scene starts, lip tracks, caption chunks) comes from timeline.json,
// written by export_timeline.py from the episode's Python audio().
export const W = 1080, H = 1920, FPS = 30;
export const OUT = [20, 20, 25], WHITE = [255, 255, 255], RED = [220, 40, 50], DARK = [30, 30, 40];
export const BG = [250, 250, 248], SHADOW = [205, 205, 210], BAG = [165, 120, 95];
export const CAP_YEL = [255, 214, 0], MAROON = [120, 25, 45], GOLD = [255, 200, 40];
const SCALE = 0.9; // same font scale the sandbox renders used (Montserrat fallback)
export const FB = 'FB', FX = 'FX', FH = 'FH';
const FAM = { FB: "800 {s}px 'MontB'", FX: "700 {s}px 'MontX'", FH: "{s}px 'PH'" };
export const F = (size, fam = FB) => { const s = Math.max(8, Math.floor(size * SCALE)); return { css: FAM[fam].replace('{s}', s), size: s }; };

// ---- maths / motion (lib.py) -------------------------------------------------
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
export const ease_out = x => { x = clamp(x); return 1 - (1 - x) ** 3; };
export const lerp = (a, b, p) => a + (b - a) * p;
export const rad = a => a * Math.PI / 180;
const pmod = (a, b) => ((a % b) + b) % b;
export function pop(x) { x = clamp(x); const c = 1.7; return Math.max(0.2, 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2); }
export function blink(t, seed = 0) {
  const per = 2.6 + pmod(seed * 0.73, 1.4), ph = pmod(t + seed * 1.37, per);
  return ph < 0.12 || (seed % 2 === 1 && ph > 0.35 && ph < 0.45 && Math.floor(t / per) % 3 === 0);
}
export const idle = (t, seed = 0, amt = 1) => [Math.sin(t * 2.3 + seed) * 7 * amt, Math.sin(t * 1.25 + seed * 2) * 1.6 * amt, 1 + 0.012 * Math.sin(t * 2.3 + seed) * amt];
export function walk(u, x0, x1, dur = 0.8, steps = 5, hop = 26) {
  const p = clamp(u / dur), x = lerp(x0, x1, ease_out(p)), moving = 1 - ease(clamp((u - dur * .7) / (dur * .3)));
  return [x, -Math.abs(Math.sin(u * Math.PI * steps / dur)) * hop * moving, Math.sin(u * Math.PI * steps / dur) * 4 * moving];
}
export function squash(u, start = 0, dur = 0.45, amt = 0.18) {
  const v = u - start; if (v < 0 || v > dur) return [1, 1];
  const k = Math.sin(v / dur * Math.PI * 2.5) * Math.exp(-v / dur * 3) * amt; return [1 + k, 1 - k];
}
export function shake(u, start, dur = 0.4, amp = 18) {
  const v = u - start; if (v < 0 || v > dur) return [0, 0];
  const a = amp * (1 - v / dur); return [a * Math.sin(v * 95), a * Math.cos(v * 77)];
}

// ---- timeline: lips + captions -------------------------------------------------
export const TL = { LIPS: {}, CAPS: [], START: [], DUR: [], TOTAL: 1 };
export async function loadTimeline(url = 'timeline.json') { Object.assign(TL, await (await fetch(url)).json()); return TL; }
export function mouth(who, t) {
  for (const [st, env] of TL.LIPS[who] || []) { const i = Math.floor((t - st) * FPS); if (i >= 0 && i < env.length) return env[i]; }
  return null;
}
export function scene(t) { for (let k = TL.START.length - 1; k >= 0; k--) if (t >= TL.START[k]) return [k, t - TL.START[k]]; return [0, t]; }

// ---- PIL-like drawing on a canvas context -------------------------------------
const col = c => Array.isArray(c) ? (c.length === 4 ? `rgba(${c[0]},${c[1]},${c[2]},${c[3] / 255})` : `rgb(${c[0]},${c[1]},${c[2]})`) : c;
export class Draw {
  constructor(ctx) { this.c = ctx; }
  _ell(x0, y0, x1, y1) { const c = this.c; c.beginPath(); c.ellipse((x0 + x1) / 2, (y0 + y1) / 2, Math.max(.1, Math.abs(x1 - x0) / 2), Math.max(.1, Math.abs(y1 - y0) / 2), 0, 0, Math.PI * 2); }
  ellipse(b, fill, outline, width = 1) {
    const c = this.c; let [x0, y0, x1, y1] = b; if (x1 < x0) [x0, x1] = [x1, x0]; if (y1 < y0) [y0, y1] = [y1, y0];
    if (outline) { this._ell(x0, y0, x1, y1); c.fillStyle = col(outline); c.fill(); x0 += width; y0 += width; x1 -= width; y1 -= width; if (x1 <= x0 || y1 <= y0) return; }
    if (fill) { this._ell(x0, y0, x1, y1); c.fillStyle = col(fill); c.fill(); }
  }
  rectangle(b, fill, outline, width = 1) {
    const c = this.c; let [x0, y0, x1, y1] = b;
    if (outline) { c.fillStyle = col(outline); c.fillRect(x0, y0, x1 - x0, y1 - y0); x0 += width; y0 += width; x1 -= width; y1 -= width; }
    if (fill) { c.fillStyle = col(fill); c.fillRect(x0, y0, x1 - x0, y1 - y0); }
  }
  rounded_rectangle(b, r, fill, outline, width = 1) {
    const c = this.c; let [x0, y0, x1, y1] = b; if (x1 < x0) [x0, x1] = [x1, x0]; if (y1 < y0) [y0, y1] = [y1, y0];
    const rr = (a, bb, cc, dd, r_) => { c.beginPath(); c.roundRect(a, bb, cc - a, dd - bb, Math.max(0, Math.min(r_, (cc - a) / 2, (dd - bb) / 2))); };
    if (outline && fill) { rr(x0, y0, x1, y1, r); c.fillStyle = col(outline); c.fill(); rr(x0 + width, y0 + width, x1 - width, y1 - width, r - width); c.fillStyle = col(fill); c.fill(); return; }
    if (fill) { rr(x0, y0, x1, y1, r); c.fillStyle = col(fill); c.fill(); }
    if (outline) { rr(x0 + width / 2, y0 + width / 2, x1 - width / 2, y1 - width / 2, r - width / 2); c.strokeStyle = col(outline); c.lineWidth = width; c.stroke(); }
  }
  line(pts, fill, width = 1, round = false) {
    const c = this.c; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) c.lineTo(p[0], p[1]);
    c.strokeStyle = col(fill); c.lineWidth = width; c.lineCap = 'butt'; c.lineJoin = 'round'; c.stroke();
  }
  polygon(pts, fill, outline, width = 1) {
    const c = this.c; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) c.lineTo(p[0], p[1]); c.closePath();
    if (fill) { c.fillStyle = col(fill); c.fill(); }
    if (outline) { c.strokeStyle = col(outline); c.lineWidth = width; c.lineJoin = 'miter'; c.stroke(); }
  }
  _arcPath(b, a0, a1, inset, close) {
    const c = this.c; const [x0, y0, x1, y1] = b;
    const rx = Math.max(.1, Math.abs(x1 - x0) / 2 - inset), ry = Math.max(.1, Math.abs(y1 - y0) / 2 - inset);
    c.beginPath(); c.ellipse((x0 + x1) / 2, (y0 + y1) / 2, rx, ry, 0, rad(a0), rad(a1)); if (close) c.closePath();
  }
  arc(b, a0, a1, fill, width = 1) { const c = this.c; this._arcPath(b, a0, a1, width / 2, false); c.strokeStyle = col(fill); c.lineWidth = width; c.lineCap = 'butt'; c.stroke(); }
  chord(b, a0, a1, fill, outline, width = 1) {
    const c = this.c;
    if (fill) { this._arcPath(b, a0, a1, 0, true); c.fillStyle = col(fill); c.fill(); }
    if (outline) { this._arcPath(b, a0, a1, width / 2, true); c.strokeStyle = col(outline); c.lineWidth = width; c.lineJoin = 'round'; c.stroke(); }
  }
  textlength(txt, font) { this.c.font = font.css; return this.c.measureText(txt).width; }
  // anchor: 'mm' centre, 'lm' left-middle, 'la' left-top. stroke = PIL stroke_width.
  text(xy, txt, font, fill, { anchor = 'la', stroke = 0, strokeFill = OUT, align = 'left', spacing = 4 } = {}) {
    const c = this.c; c.font = font.css; c.textBaseline = anchor[1] === 'a' ? 'top' : 'middle';
    const lines = String(txt).split('\n'), lh = font.size + spacing, n = lines.length;
    const ml = anchor[1] === 'm' ? -(n - 1) * lh / 2 : 0;
    const wmax = Math.max(...lines.map(l => c.measureText(l).width));
    lines.forEach((ln, i) => {
      const w = c.measureText(ln).width; let x = xy[0];
      if (anchor[0] === 'm') x = xy[0] - (align === 'center' || n === 1 ? w : wmax) / 2;
      else if (align === 'center') x = xy[0] + (wmax - w) / 2;
      const y = xy[1] + ml + i * lh;
      c.textAlign = 'left';
      if (stroke) { c.strokeStyle = col(strokeFill); c.lineWidth = stroke * 2; c.lineJoin = 'round'; c.strokeText(ln, x, y); }
      c.fillStyle = col(fill); c.fillText(ln, x, y);
    });
  }
}
export const text_c = (d, xy, txt, font, fill = WHITE, stroke = 8, spacing = 10, strokeFill = OUT) =>
  d.text(xy, txt, font, fill, { anchor: 'mm', align: 'center', spacing, stroke, strokeFill });

// ---- stage, cast, characters (reel.py) -----------------------------------------
export const CAST = {
  juan: { skin: [205, 150, 105], hair: 'mop', shirt: [40, 100, 210], pants: [150, 120, 80], shoes: [70, 70, 80], build: 1.0, extra: 'straps' },
  don: { skin: [225, 180, 140], hair: 'slick', shirt: MAROON, pants: [70, 15, 30], shoes: [45, 25, 20], build: 1.28, extra: 'tie', mustache: true, cheeks: true },
  antok: { skin: [190, 135, 95], hair: 'gray', shirt: [45, 55, 90], pants: [40, 45, 70], shoes: [25, 25, 30], build: 1.12, extra: 'redtie', glasses: true },
  // Kapitan Kulot (eps 1-3): curly hair, thick mustache, barong, red KAP sash, gold watch. Fictional.
  kulot: { skin: [200, 145, 100], hair: 'curls', shirt: [245, 240, 220], pants: [60, 60, 70], shoes: [40, 30, 25], build: 1.22, extra: 'barong', mustache: 'thick' },
  // Senador Ambag (ep 3): shiny bald egg head, three hairs, white walrus mustache and brows, navy suit,
  // red bow tie, gold SENADOR sash. Fictional parody stand-in, not anyone's likeness.
  // Enforcer Usok (ep 5): generic traffic enforcer, orange safety vest + plain navy cap. Fictional, no real uniform or logo.
  usok: { skin: [195, 140, 100], hair: 'cap', shirt: [215, 225, 235], pants: [50, 55, 65], shoes: [25, 25, 30], build: 1.15, extra: 'vest', mustache: true },
  // Tagapagsalita Tipid (ep 9): generic fictional press spokesman, blue suit, gold tie. Parody stand-in, no likeness.
  tipid: { skin: [210, 160, 115], hair: 'slick', shirt: [60, 115, 180], pants: [35, 45, 70], shoes: [30, 25, 20], build: 1.1, extra: 'tie' },
  // Senador Biro (ep 17-18, Dec 2026): generic fictional senator, purple suit, gold SENADOR sash, no glasses/mustache. No likeness.
  biro: { skin: [215, 165, 120], hair: 'slick', shirt: [110, 55, 125], pants: [45, 30, 60], shoes: [25, 20, 25], build: 1.15, extra: 'senador' },
  // Nars Lutang (ep 22): generic fictional nurse, teal scrubs, stethoscope. The smartest one in the room. No real uniform or logo.
  nars: { skin: [205, 155, 115], hair: 'slick', shirt: [40, 165, 155], pants: [30, 130, 122], shoes: [240, 240, 240], build: 1.05, extra: 'scrubs', glasses: true },
  // Tatay (ep 23): generic fictional father at home, white sando, moustache, red Christmas hat. No likeness.
  tatay: { skin: [190, 135, 95], hair: 'pasko', shirt: [245, 245, 240], pants: [60, 110, 160], shoes: [200, 60, 60], build: 1.2, extra: 'sando', mustache: true },
  ambag: { skin: [230, 180, 140], hair: 'bald3', shirt: [25, 40, 90], pants: [20, 30, 70], shoes: [20, 20, 25], build: 1.3, extra: 'senador', mustache: 'walrus', brow: [240, 240, 240] },
};
export function stage(d) { d.c.fillStyle = col(BG); d.c.fillRect(0, 0, W, H); }
export const shadow = (d, x, y, w) => d.ellipse([x - w, y - 24, x + w, y + 24], SHADOW);

export function limb(d, sh, ang, bend, s, colr, skin, L = 330, w = 48, lw = null, hand = true) {
  lw = lw || Math.max(3, Math.floor(7 * s)); const [x, y] = sh, h = L * s / 2;
  const a1 = rad(ang), a2 = rad(ang + bend);
  const ex = x + Math.sin(a1) * h, ey = y + Math.cos(a1) * h, hx = ex + Math.sin(a2) * h, hy = ey + Math.cos(a2) * h;
  const ww = Math.floor(w * s), segs = [[[x, y], [ex, ey]], [[ex, ey], [hx, hy]]];
  for (const [p, q] of segs) d.line([p, q], OUT, ww + 2 * lw);
  for (const [px, py] of [[x, y], [ex, ey]]) { const r = ww / 2 + lw; d.ellipse([px - r, py - r, px + r, py + r], OUT); }
  for (const [p, q] of segs) d.line([p, q], colr, ww);
  for (const [px, py] of [[x, y], [ex, ey]]) { const r = ww / 2; d.ellipse([px - r, py - r, px + r, py + r], colr); }
  if (hand) { const r = 34 * s; d.ellipse([hx - r, hy - r, hx + r, hy + r], skin, OUT, lw); }
  return [hx, hy];
}

export function talk_mouth(d, P, R, o, lw, y = 130, w = 70) {
  if (o < 0.08) { d.arc(R(-w * .7, y - 25, w * .7, y + 12), 25, 155, OUT, lw + 1); return; }
  const h = 14 + 78 * o, ww = w * (1 - 0.22 * o);
  d.ellipse(R(-ww, y - h / 2, ww, y + h / 2), [105, 25, 35], OUT, lw);
  d.chord(R(-ww * .62, y + h * .05, ww * .62, y + h / 2 - 2), 0, 180, [225, 95, 105]);
  if (o > 0.3) d.chord(R(-ww * .78, y - h / 2 + 3, ww * .78, y - h * .05), 180, 360, WHITE);
}

// ---- run cycle (ep 8): jointed legs, foot contact, pumping arms ------------------------
// Leg phase th (radians). Thigh swings +-A deg (forward = +x); the knee folds on the forward swing.
export const RUN = { A: 30, L: 160, hipX: 26, sole: 312 };
export function runLeg(th) {
  const a1 = RUN.A * Math.sin(th), kb = -(10 + 80 * Math.max(0, Math.cos(th))), r1 = rad(a1), r2 = rad(a1 + kb);
  return [RUN.L * (Math.sin(r1) + Math.sin(r2)), RUN.L * (Math.cos(r1) + Math.cos(r2)), a1, kb];
}
// Ground speed (px/s) of the planted foot at scale s and f strides/s: scroll scenery by this so feet don't slide.
export function runSpeed(s, f) {
  let tot = 0; const N = 720, dt = 2 * Math.PI / N;
  for (let i = 0; i < N; i++) for (const o of [0, Math.PI]) {
    const th = i * dt + o; if (runLeg(th)[1] >= runLeg(th + Math.PI)[1]) tot += runLeg(th)[0] - runLeg(th + dt)[0];
  }
  return tot * s * f;
}

// Full-body big-head character, feet at (cx, fy). Same parameters as reel.py toon(); run = leg phase for the run cycle.
export function toon(d, cx, fy, s, who, { expr = 'neutral', mouth: mo = null, blink: bl = false, look = [0, 0], arms = [8, 8, 12, 12], lids = 0, hold = null, legs = true, run = null } = {}) {
  const c = CAST[who], skin = c.skin, b = c.build;
  if (legs && run !== null) {   // planted foot stays on the floor; body rises and dips with the legs
    fy -= (Math.max(runLeg(run)[1], runLeg(run + Math.PI)[1]) - RUN.sole) * s;
    if (!hold) { const p = Math.sin(run); arms = [32 - 12 * p, 32 + 12 * p, -195 + 25 * p, -195 - 25 * p]; }   // elbows out, fists up, pumping opposite the legs
  }
  const P = (x, y) => [cx + x * s, fy + y * s], R = (x0, y0, x1, y1) => [cx + x0 * s, fy + y0 * s, cx + x1 * s, fy + y1 * s];
  const lw = Math.max(3, Math.floor(7 * s));
  if (legs && run !== null) {
    for (const [th, hx, dk] of [[run + Math.PI, RUN.hipX, .82], [run, -RUN.hipX, 1]]) {   // far leg darker, drawn first
      const [fx_, fy_, a1, kb] = runLeg(th), shade = v => v.map(q => Math.round(q * dk));
      limb(d, P(hx, -330), a1, kb, s, shade(c.pants), skin, RUN.L * 2, 70, lw, false);
      const [sx_, sy_] = P(hx + fx_, -330 + fy_);
      d.chord([sx_ - 30 * s, sy_ - 44 * s, sx_ + 70 * s, sy_ + 44 * s], 180, 360, shade(c.shoes), OUT, lw);
      d.line([[sx_ - 30 * s, sy_], [sx_ + 70 * s, sy_]], OUT, lw);
    }
    d.rounded_rectangle(R(-92 * b, -360, 92 * b, -270), Math.floor(30 * s), c.pants, OUT, lw);
  } else if (legs) {
    for (const sx of [-1, 1]) {
      d.rounded_rectangle(R(sx * 48 - 36, -340, sx * 48 + 36, -40), Math.floor(30 * s), c.pants, OUT, lw);
      d.chord(R(sx * 48 - 62 + sx * 14, -75, sx * 48 + 48 + sx * 14, 20), 180, 360, c.shoes, OUT, lw);
      d.line([P(sx * 48 - 62 + sx * 14, -28), P(sx * 48 + 48 + sx * 14, -28)], OUT, lw);
    }
    d.rounded_rectangle(R(-92 * b, -360, 92 * b, -270), Math.floor(30 * s), c.pants, OUT, lw);
  }
  d.rounded_rectangle(R(-112 * b, -610, 112 * b, -290), Math.floor(70 * s), c.shirt, OUT, lw);
  if (c.extra === 'straps') {
    for (const sx of [-1, 1]) d.line([P(sx * 70, -600), P(sx * 78, -380)], [60, 70, 80], Math.floor(26 * s));
    d.polygon([P(-45, -605), P(0, -545), P(45, -605)], WHITE, OUT);
  } else if (c.extra === 'barong') {
    for (let k = -3; k < 4; k++) d.line([P(k * 22, -590), P(k * 22, -420)], [215, 205, 170], Math.max(2, Math.floor(3 * s)));
    d.polygon([P(-40, -605), P(0, -560), P(40, -605)], skin, OUT);
    d.line([P(-95 * b, -585), P(95 * b, -330)], [200, 40, 50], Math.floor(34 * s));
    d.text(P(-60 * b, -360), 'KAP', F(Math.floor(40 * s)), [200, 40, 50], { anchor: 'mm' });
  } else if (c.extra === 'senador') {
    d.polygon([P(-55, -605), P(0, -520), P(55, -605)], WHITE, OUT);
    d.polygon([P(-50, -590), P(0, -570), P(-50, -545)], RED, OUT); d.polygon([P(50, -590), P(0, -570), P(50, -545)], RED, OUT);
    d.ellipse(R(-14, -582, 14, -558), RED, OUT, Math.max(2, Math.floor(3 * s)));
    d.line([P(95 * b, -580), P(-95 * b, -320)], GOLD, Math.floor(38 * s));
    d.text(P(20, -450), 'SENADOR', F(Math.floor(30 * s)), [25, 40, 90], { anchor: 'mm' });
  } else if (c.extra === 'hubad') { // shirtless: navel, belly line and a small towel on the shoulder
    d.arc(R(-70 * b, -440, 70 * b, -335), 20, 160, OUT, Math.max(3, lw - 2)); d.ellipse(R(-7, -388, 7, -372), OUT);
    d.polygon([P(48 * b, -604), P(84 * b, -596), P(90 * b, -430), P(50 * b, -430)], WHITE, OUT);
  } else if (c.extra === 'scrubs') {
    d.polygon([P(-48, -607), P(0, -530), P(48, -607)], skin, OUT);
    d.line([P(-62, -600), P(-50, -480), P(0, -440), P(50, -480), P(62, -600)], [45, 50, 60], Math.max(4, Math.floor(13 * s)));
    d.line([P(0, -440), P(0, -395)], [45, 50, 60], Math.max(4, Math.floor(13 * s)));
    d.ellipse(R(-22, -400, 22, -356), [215, 220, 228], OUT, Math.max(2, Math.floor(5 * s)));
  } else if (c.extra === 'sando') {
    d.chord(R(-62, -650, 62, -530), 0, 180, skin, OUT, lw);
  } else if (c.extra === 'vest') {
    d.polygon([P(-40, -605), P(0, -560), P(40, -605)], skin, OUT);
    for (const sx of [-1, 1]) {
      const a = sx < 0 ? -104 * b : 18, z = sx < 0 ? -18 : 104 * b;
      d.rounded_rectangle(R(a, -598, z, -300), Math.floor(26 * s), [255, 120, 20], OUT, lw);
      for (const yy of [-470, -400]) d.rectangle(R(a + 4, yy, z - 4, yy + 24), [235, 240, 120]);
    }
    if (who === 'usok') text_c(d, P(0, -525), 'TRAPIK', F(Math.floor(34 * s)), [20, 28, 55], Math.max(2, Math.floor(5 * s)), 0, [255, 255, 255]);
  } else {
    const tie = c.extra === 'tie' ? GOLD : [200, 40, 50];
    d.polygon([P(-55, -605), P(0, -520), P(55, -605)], WHITE, OUT);
    d.polygon([P(-16, -585), P(16, -585), P(26, -430), P(0, -395), P(-26, -430)], tie, OUT);
    for (const sx of [-1, 1]) d.line([P(sx * 55, -605), P(sx * 20, -470)], OUT, lw);
  }
  d.rectangle(R(-28, -650, 28, -598), skin, OUT, lw);
  const [la, ra] = arms, lb = arms.length > 2 ? arms[2] : 12, rb = arms.length > 3 ? arms[3] : 12;
  const shx = 112 * b - 22, up = Math.max(la, ra) > 110;
  const drawArms = () => ({ l: limb(d, P(-shx, -575), -la, -lb, s, c.extra === 'sando' ? skin : c.shirt, skin), r: limb(d, P(shx, -575), ra, rb, s, c.extra === 'sando' ? skin : c.shirt, skin) });
  let hands = up ? {} : drawArms();
  const hc = -800;
  d.ellipse(R(-172, hc - 30, -132, hc + 40), skin, OUT, lw);
  d.ellipse(R(132, hc - 30, 172, hc + 40), skin, OUT, lw);
  d.ellipse(R(-160, hc - 185, 160, hc + 165), skin, OUT, lw);
  if (c.hair === 'mop') {
    const HC = [25, 20, 20];
    d.chord(R(-168, hc - 198, 168, hc + 30), 180, 360, HC, OUT, lw);
    for (let k = -3; k < 4; k++) d.ellipse(R(k * 42 - 30, hc - 110, k * 42 + 30, hc - 60), HC);
    d.ellipse(R(-168, hc - 120, -130, hc + 10), HC); d.ellipse(R(130, hc - 120, 168, hc + 10), HC);
  } else if (c.hair === 'slick') {
    d.chord(R(-165, hc - 200, 165, hc - 20), 180, 360, [25, 25, 30], OUT, lw);
    for (let k = -2; k < 3; k++) d.arc(R(k * 50 - 60, hc - 190, k * 50 + 60, hc - 70), 200, 300, [95, 95, 110], Math.max(2, Math.floor(4 * s)));
  } else if (c.hair === 'curls') {
    for (let k = -4; k < 5; k++) d.ellipse(R(k * 36 - 38, hc - 205 + Math.abs(k) * 16, k * 36 + 38, hc - 129 + Math.abs(k) * 16), [30, 25, 25], OUT, Math.max(2, Math.floor(4 * s)));
  } else if (c.hair === 'cap') {
    d.chord(R(-166, hc - 215, 166, hc - 30), 180, 360, [30, 40, 75], OUT, lw);
    d.rounded_rectangle(R(-180, hc - 82, 180, hc - 48), Math.floor(16 * s), [20, 28, 55], OUT, lw);
    d.ellipse(R(-22, hc - 170, 22, hc - 126), GOLD, OUT, Math.max(2, Math.floor(4 * s)));
  } else if (c.hair === 'pasko') {
    d.polygon([P(-150, hc - 110), P(-60, hc - 300), P(70, hc - 330), P(215, hc - 190), P(120, hc - 200), P(150, hc - 110)], [215, 35, 45], OUT, lw);
    d.rounded_rectangle(R(-178, hc - 145, 178, hc - 85), Math.floor(28 * s), WHITE, OUT, lw);
    d.ellipse(R(178, hc - 225, 248, hc - 155), WHITE, OUT, lw);
  } else if (c.hair === 'bald3') {
    d.ellipse(R(-100, hc - 165, -30, hc - 125), [250, 222, 192]);
    [-20, 0, 20].forEach(a => d.arc(R(a - 26, hc - 222, a + 26, hc - 168), 200, 340, OUT, Math.max(3, lw - 2)));
  } else {
    for (const sx of [-1, 1]) d.chord(R(sx * 150 - 40, hc - 110, sx * 150 + 40, hc + 40), 90 - sx * 90, 270 - sx * 90, [185, 185, 190], OUT, lw);
    d.arc(R(-60, hc - 170, 60, hc - 110), 200, 340, [160, 110, 80], Math.max(2, Math.floor(4 * s)));
  }
  const ey = hc - 20, [lx, ly] = look, big = expr === 'shock' ? 1.12 : 1.0;
  for (const ex of [-62, 62]) {
    const yy = ey, rx = 50 * big, ry = 60 * big;
    d.ellipse(R(ex - rx, yy - ry, ex + rx, yy + ry), WHITE, OUT, lw);
    const pr = expr === 'shock' ? 9 : 12, px = ex + lx * 16, py = yy + 8 + ly * 14;
    d.ellipse(R(px - pr, py - pr, px + pr, py + pr), OUT);
    d.arc(R(ex - 42, yy + 38, ex + 42, yy + 82), 25, 155, BAG, Math.max(2, Math.floor(5 * s)));
    let lid = expr !== 'sleepy' ? lids : Math.max(lids, .45);
    if (expr === 'smug' || expr === 'tired') lid = Math.max(lid, .42);
    if (bl) lid = 1.0;
    if (lid > 0.02) {
      const top = yy - ry - 3, bot = yy - ry + 2 * ry * lid;
      d.rectangle(R(ex - rx - 2, top - 4, ex + rx + 2, bot), skin);
      if (lid > .5) { d.chord(R(ex - rx, yy - ry, ex + rx, yy + ry), 180, 360, skin); d.rectangle(R(ex - rx - 2, yy - ry - 4, ex + rx + 2, bot), skin); }
      d.line([P(ex - rx + 4, bot), P(ex + rx - 4, bot)], OUT, lw);
    }
    if (c.glasses) ring(d, R(ex - 66, yy - 62, ex + 66, yy + 62), lw);
  }
  if (c.glasses) d.line([P(-4, ey), P(4, ey)], OUT, lw);
  const bw = lw + Math.max(2, Math.floor(3 * s)) + (c.brow ? Math.floor(6 * s) : 0), BR = c.brow || OUT;
  if (expr === 'angry') { d.line([P(-115, ey - 95), P(-25, ey - 65)], BR, bw); d.line([P(25, ey - 65), P(115, ey - 95)], BR, bw); }
  else if (expr === 'shock') { d.arc(R(-112, ey - 130, -12, ey - 80), 200, 340, BR, bw); d.arc(R(12, ey - 130, 112, ey - 80), 200, 340, BR, bw); }
  else if (expr === 'happy') { d.arc(R(-110, ey - 112, -15, ey - 70), 200, 340, BR, bw); d.arc(R(15, ey - 112, 110, ey - 70), 200, 340, BR, bw); }
  else if (expr === 'tired' || expr === 'sleepy') { d.line([P(-110, ey - 80), P(-25, ey - 92)], BR, bw); d.line([P(25, ey - 92), P(110, ey - 80)], BR, bw); }
  else { d.line([P(-110, ey - 88), P(-25, ey - 92)], BR, bw); d.line([P(25, ey - 92), P(110, ey - 88)], BR, bw); }
  d.arc(R(-22, hc + 15, 22, hc + 55), 300, 120, OUT, lw);
  if (c.cheeks) { d.ellipse(R(-140, hc + 40, -90, hc + 75), [235, 140, 130]); d.ellipse(R(90, hc + 40, 140, hc + 75), [235, 140, 130]); }
  const my = hc + 105;
  if (mo !== null && mo !== undefined) talk_mouth(d, P, R, mo, lw, my, 56);
  else if (expr === 'happy') { d.chord(R(-70, my - 40, 70, my + 40), 0, 180, WHITE, OUT, lw); d.line([P(-62, my), P(62, my)], OUT, Math.max(2, lw - 2)); }
  else if (expr === 'smug') { d.chord(R(-60, my - 25, 60, my + 25), 0, 180, WHITE, OUT, lw); d.line([P(-70, my - 6), P(-50, my + 2)], OUT, lw); }
  else if (expr === 'shock') d.ellipse(R(-30, my - 25, 30, my + 40), [105, 25, 35], OUT, lw);
  else if (expr === 'angry') d.arc(R(-50, my, 50, my + 40), 200, 340, OUT, lw + 1);
  else if (expr === 'sleepy' && lids > .6) d.ellipse(R(-26, my - 20, 26, my + 38), [105, 25, 35], OUT, lw);
  else if (expr === 'tired') d.line([P(-40, my + 8), P(-10, my + 2), P(15, my + 10), P(40, my + 4)], OUT, lw);
  else d.arc(R(-45, my - 25, 45, my + 10), 25, 155, OUT, lw + 1);
  if (c.mustache === 'thick') { d.chord(R(-95, my - 50, 0, my + 6), 180, 360, [30, 25, 25]); d.chord(R(0, my - 50, 95, my + 6), 180, 360, [30, 25, 25]); }
  else if (c.mustache === 'walrus') for (const sx of [-1, 1]) d.chord(R(Math.min(0, sx * 125), my - 48, Math.max(0, sx * 125), my + 22), 180, 360, [245, 245, 245], OUT, Math.max(2, lw - 2));
  else if (c.mustache) { d.line([P(-70, my - 22), P(-8, my - 30)], OUT, lw + 3); d.line([P(8, my - 30), P(70, my - 22)], OUT, lw + 3); }
  if (up) hands = drawArms();
  if (hold) hold(d, hands);
  return hands;
}
function ring(d, b, w) { d.arc(b, 0, 360, OUT, w); }

// Character on its own transform: lean/squash around the feet (lib.py actor()).
export function actor(d, fn, x, y, s, ext, angle = 0, sx = 1, sy = 1) {
  const c = d.c, y1 = ext[3];
  c.save(); c.translate(x, y + y1 * s); c.rotate(-rad(angle)); c.scale(sx, sy); c.translate(0, -y1 * s);
  const r = fn(d, 0, 0); c.restore(); return r;
}

// ---- title, captions, stamp -------------------------------------------------------
export const title = (d, txt, y = 300, size = 72) => text_c(d, [W / 2, y], txt, F(size), WHITE, 10, 8);

export function draw_caption(d, t, y = 1400, size = 82) {
  let cur = null;
  for (const c_ of TL.CAPS) if (c_[0] <= t && (!cur || c_[0] >= cur[0])) cur = c_;
  if (!cur || t > cur[1] + 0.4) return;
  const [st, en, tx] = cur, f = F(size, FH);
  const lines = []; let line = '';
  for (const w_ of tx.split(' ')) { const test = (line + ' ' + w_).trim(); if (d.textlength(test, f) > 900 && line) { lines.push(line); line = w_; } else line = test; }
  lines.push(line);
  const n = tx.length, speed = Math.max(0.25, Math.min((en - st) * 0.55, n * 0.045));
  const shown = t < en ? Math.floor(n * clamp((t - st) / speed)) : n;
  let k = 0;
  lines.forEach((ln, i) => {
    if (k >= shown) return;
    const part = ln.slice(0, Math.max(0, shown - k)); k += ln.length + 1;
    const x0 = W / 2 - d.textlength(ln, f) / 2, yy = y + (i - (lines.length - 1) / 2) * size * 1.05;
    d.text([x0 + 4, yy + 5], part, f, [60, 45, 0], { anchor: 'lm' });
    d.text([x0, yy], part, f, CAP_YEL, { anchor: 'lm', stroke: 4 });
  });
}
// every caption chunk, for Lemo's reading check / srt (full text from its first frame)
export const captionTexts = t => TL.CAPS.filter(c_ => c_[0] <= t && t <= c_[1] + 0.4).slice(-1).map((c_, i) => ({ id: 'cap', text: c_[2], x0: 90, y0: 1300, x1: 990, y1: 1500, pass: true }));

export function stamp(d, txt, x, y, p, ang = -12, colr = [215, 30, 40], size = 78) {
  if (p <= 0) return; rec('stamp', txt, x, y);
  const f = F(size), tw = Math.floor(d.textlength(txt, f)) + 80, hh = f.size + 60;
  const sc = 2.2 - 1.2 * ease_out(clamp(p / .25)), c = d.c;
  c.save(); c.translate(x, y); c.rotate(-rad(ang)); c.scale(sc, sc); c.translate(-tw / 2, -hh / 2);
  d.rounded_rectangle([4, 4, tw - 4, hh - 4], 16, null, colr, 10);
  d.text([tw / 2, hh / 2], txt, f, colr, { anchor: 'mm' });
  c.restore();
}

// ---- camera + frame loop -----------------------------------------------------------
// The scene is drawn on an offscreen canvas, then the camera crops/zooms it into the
// output canvas (same maths as lib.py camera()); title, captions and tags go on top.
export function camera(out, src, zoom = 1, cx = W / 2, cy = H / 2, dx = 0, dy = 0) {
  zoom = Math.max(1, zoom);
  if (zoom < 1.03 && (Math.abs(dx) > .5 || Math.abs(dy) > .5)) zoom = 1.03;
  const w = W / zoom, h = H / zoom, x0 = clamp(cx - w / 2 + dx, 0, W - w), y0 = clamp(cy - h / 2 + dy, 0, H - h);
  out.drawImage(src, x0, y0, w, h, 0, 0, W, H);
}
export const fontFaces = base => [
  new FontFace('MontB', `url(${base}fonts/montserrat-latin-800-normal.woff2)`, { weight: '800' }),
  new FontFace('MontX', `url(${base}fonts/montserrat-latin-700-normal.woff2)`, { weight: '700' }),
  new FontFace('PH', `url(${base}fonts/PatrickHand-Regular.ttf)`),
];
// Wire the Lemo page contract. frame(d, t) draws the scene and returns {zoom, fx, fy, sh, overlay(d)}.
const FXN = {}; // first time each big number or stamp shows, per scene (from TL.SCAN)
export const rec = (kind, txt, x, y, who) => { if (globalThis.__rec) globalThis.__rec.push([kind, String(txt), x, y, who]); };
export const since = txt => { if (globalThis.__rec) return 9; const t = globalThis.__t, k = scene(t)[0], h = (TL.SCAN || []).find(q => q.k === k && q.kind === 'big' && q.txt === txt); return h ? t - h.t : 9; };
export async function boot(base, frame) {
  const fx = await import('./fx.js'); globalThis.__fx = fx;
  for (const ff of fontFaces(base)) { await ff.load(); document.fonts.add(ff); }
  await loadTimeline();
  const out = document.getElementById('out'), oc = out.getContext('2d');
  const sc = document.createElement('canvas'); sc.width = W; sc.height = H;
  const sd = new Draw(sc.getContext('2d')), od = new Draw(oc);
  window.DUR = TL.TOTAL;
  window.SCAN = () => { // run every scene without drawing and note numbers, stamps and heads
    const real = document.createElement('canvas').getContext('2d'), nul = new Proxy({}, { get: (o, p) => p === 'measureText' ? s => real.measureText(s) : p === 'font' ? real.font : p === 'canvas' ? sc : (...a) => new Proxy({}, { get: () => () => {} }), set: (o, p, v) => { if (p === 'font') real.font = v; return true; } });
    const nd = new Draw(nul), out = [], seen = {};
    for (let t = 0; t < TL.TOTAL; t += 1 / 30) { globalThis.__rec = []; globalThis.__t = t; try { frame(nd, t); } catch (e) { return { error: String(e.stack || e), t }; } const k = scene(t)[0];
      for (const [kind, txt, x, y, who] of globalThis.__rec) { const id = k + kind + txt + (who || ''); if (!seen[id]) { seen[id] = 1; out.push({ k, t: +t.toFixed(3), kind, txt, x, y, who }); } } }
    globalThis.__rec = null; return out; };
  window.render = t => {
    globalThis.__t = t; stage(sd); const v = frame(sd, t) || {};
    oc.fillStyle = col(BG); oc.fillRect(0, 0, W, H);
    const cm = fx.cam(t), z0 = Math.max(1, v.zoom ?? 1), z1 = z0 * cm.z; // the point at y 380 on screen stays still, so nothing slides under the header
    camera(oc, sc, z1, v.fx ?? W / 2, clamp((v.fy ?? H / 2) - H / 2 / z0, 0, H - H / z0) + 380 / z0 - 380 / z1 + H / 2 / z1, (v.sh || [0, 0])[0] + cm.x, (v.sh || [0, 0])[1] + cm.y);
    fx.draw(od, t);
    if (v.overlay) v.overlay(od);
  };
  window.TEXTS = t => captionTexts(t);
  window.READY = true;
}

// =====================================================================================
// "Kulot Caption News" layer (27 Nov 2026): Lemo-Opuscar's Caption News grammar in 9:16
// for the cartoon cast. Sound-off first: a hook headline in the first second, big caption
// chunks that slam in with one keyword on a yellow block, colour backgrounds per beat,
// punch-ins and white flashes on the turns, a source-style fact card at the end.
// Safe zone for FB/TikTok/Reels text: x 60-960, y 220-1440.
// =====================================================================================
export const HONEY = [255, 194, 26], INK = [14, 14, 12], IVORY = [247, 245, 239];
export const back = (x, s = 1.6) => { x = clamp(x) - 1; return 1 + x * x * ((s + 1) * x + s); };
const BGS = {
  hall:   { top: [112, 22, 42], bot: [52, 10, 22], floor: [196, 150, 100], stripe: [255, 210, 120] },
  warm:   { top: [255, 150, 60], bot: [214, 70, 40], floor: [150, 70, 40], stripe: [255, 240, 200] },
  red:    { top: [210, 35, 45], bot: [110, 10, 25], floor: [80, 10, 20], stripe: [255, 200, 200] },
  navy:   { top: [40, 60, 120], bot: [14, 20, 50], floor: [30, 40, 80], stripe: [180, 200, 255] },
  green:  { top: [40, 150, 95], bot: [12, 70, 45], floor: [10, 50, 30], stripe: [200, 255, 220] },
  sky:    { top: [90, 180, 240], bot: [40, 110, 200], floor: [120, 120, 130], stripe: [255, 255, 255] },
  paper:  { top: [250, 246, 232], bot: [236, 228, 205], floor: null, stripe: [60, 60, 70], ruled: true },
};
// Colour ground with soft diagonal stripes and a floor band (feet line at fy).
export function bg(d, name, t = 0, fy = 1560) {
  const b = BGS[name] || BGS.hall, c = d.c, g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, col(b.top)); g.addColorStop(1, col(b.bot)); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = b.ruled ? 0.10 : 0.07; c.strokeStyle = col(b.stripe);
  if (b.ruled) { c.lineWidth = 2; for (let y = 120; y < H; y += 54) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.strokeStyle = 'rgb(255,74,61)'; c.globalAlpha = .35; for (const x of [78, 86]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } }
  else { c.lineWidth = 60; const off = (t * 30) % 180; for (let x = -H; x < W + H; x += 180) { c.beginPath(); c.moveTo(x + off, 0); c.lineTo(x + off - H * .6, H); c.stroke(); } }
  c.restore();
  if (b.floor) { d.rectangle([0, fy - 20, W, H], b.floor); c.save(); c.globalAlpha = .18; d.rectangle([0, fy - 20, W, fy - 8], [0, 0, 0]); c.restore(); }
  const v = c.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .45, H * .8); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.35)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// Channel bug + topic chip (top safe area) and the SATIRE tag, on every frame.
export function bug(d, topic) {
  d.rounded_rectangle([60, 228, 470, 290], 10, HONEY); d.text([265, 259], 'BALITANG KULOT', F(40), INK, { anchor: 'mm' });
  d.rounded_rectangle([480, 228, 760, 290], 10, RED); d.text([620, 259], 'SATIRE / PARODY', F(30), WHITE, { anchor: 'mm' });
  if (topic) { const f = F(34, FX), w = d.textlength(topic, f) + 40; d.rounded_rectangle([60, 300, 60 + w, 352], 8, [0, 0, 0, 170]); d.text([80, 326], topic, f, IVORY, { anchor: 'lm' }); }
  d.text([870, 326], '@JuanPasensya', F(28, FX), IVORY, { anchor: 'mm', stroke: 3 });
}
// One line of big type with an optional keyword on a yellow block that wipes in.
function slamLine(d, txt, kw, cx, y, f, p, wipe) {
  const words = txt.split(' '), sp = d.textlength(' ', f), ws = words.map(w => d.textlength(w, f));
  const tot = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1); let x = cx - tot / 2;
  words.forEach((w, i) => {
    const isK = kw && w.replace(/[^\p{L}\p{N}-]/gu, '').toUpperCase() === kw;
    if (isK) { const pad = 14; d.c.save(); d.c.beginPath(); d.c.rect(x - pad, y - f.size * .62, (ws[i] + pad * 2) * clamp(wipe), f.size * 1.24); d.c.clip(); d.rounded_rectangle([x - pad, y - f.size * .62, x + ws[i] + pad, y + f.size * .62], 10, HONEY); d.c.restore(); }
    d.text([x + 5, y + 6], w, f, [0, 0, 0, 140], { anchor: 'lm' });
    d.text([x, y], w, f, isK && wipe > .5 ? INK : WHITE, { anchor: 'lm', stroke: isK && wipe > .5 ? 0 : 7 });
    x += ws[i] + sp;
  });
}
function wrap(d, txt, f, maxw) { const out = []; let line = ''; for (const w of txt.split(' ')) { const tst = (line + ' ' + w).trim(); if (d.textlength(tst, f) > maxw && line) { out.push(line); line = w; } else line = tst; } out.push(line); return out; }
// Caption card: the current chunk slams in (1.3 -> 1, back ease), keyword block wipes in.
export function capCard(d, t, keywords = [], y = 1300, size = 86) {
  let cur = null;
  for (const c_ of TL.CAPS) if (c_[0] <= t && (!cur || c_[0] >= cur[0])) cur = c_;
  if (!cur || t > cur[1] + 0.4) return;
  const [st, , tx] = cur, a = t - st, f = F(size), up = tx.toUpperCase();
  const kw = (up.split(' ').map(w => w.replace(/[^\p{L}\p{N}-]/gu, '')).find(w => keywords.includes(w))) || null;
  const lines = wrap(d, up, f, 900), sc = 1.3 - .3 * back(a / .13), c = d.c;
  c.save(); c.globalAlpha = clamp(a / .04); c.translate(W / 2, y); c.scale(sc, sc);
  lines.forEach((ln, i) => slamLine(d, ln, kw, 0, (i - (lines.length - 1) / 2) * f.size * 1.18, f, 1, (a - .1) / .12));
  c.restore();
}
// Hook headline for the first beat: kicker, then a giant line with its keyword block.
export function hook(d, t, kicker, big, kw, t0 = 0, dur = 1.8, y = 590) {
  const a = t - t0; if (a < 0 || a > dur) return;
  const out = a > dur - .15 ? 1 - (a - (dur - .15)) / .15 : 1, c = d.c;
  c.save(); c.globalAlpha = out;
  // no dark scrim (watch-time rules 23 Dec): the scene stays bright behind the headline
  if (kicker) d.text([W / 2, 560], kicker, F(52, FX), HONEY, { anchor: 'mm', stroke: 5 });
  // full size and fully on screen from frame 1 (TikTok uses frame 1 as the cover): shrink the font until every line fits 920 px
  let sz = 118, f = F(sz), lines = wrap(d, big, f, 920);
  while (sz > 60 && Math.max(...lines.map(l => d.textlength(l, f))) > 920) { sz -= 6; f = F(sz); lines = wrap(d, big, f, 920); }
  const sc = 1 + .04 * Math.sin(Math.min(a / .3, 1) * Math.PI);
  c.translate(W / 2, y); c.scale(sc, sc);
  lines.forEach((ln, i) => slamLine(d, ln, kw, 0, i * f.size * 1.15, f, 1, (a - .15) / .15));
  c.restore();
}
export function flash(d, t, at, dur = .1) { const a = t - at; if (a < 0 || a > dur) return; d.c.save(); d.c.globalAlpha = 1 - a / dur; d.c.fillStyle = '#fff'; d.c.fillRect(0, 0, W, H); d.c.restore(); }
// Source-style fact card (ledger sheet): title bar, lines appear one by one, source chip.
export function factCard(d, u, head, lines, source, y0 = 470) {
  const h = 200 + lines.length * 80, x = lerp(W + 40, 60, ease_out(u / .25));
  d.rounded_rectangle([x, y0, x + 960, y0 + h], 22, [21, 21, 18], HONEY, 6);
  d.text([x + 40, y0 + 62], head, F(50), HONEY, { anchor: 'lm' });
  lines.forEach((ln, i) => { if (u > .35 + i * .25) d.text([x + 40, y0 + 140 + i * 80], ln, F(40, FX), IVORY, { anchor: 'lm' }); });
  if (source && u > .4) { const f = F(26, FX), w = d.textlength(source, f) + 30; d.rounded_rectangle([x + 40, y0 + h - 62, x + 40 + w, y0 + h - 20], 8, IVORY); d.text([x + 55, y0 + h - 41], source, f, INK, { anchor: 'lm' }); }
}

// "ALAM MO BA?" law card: lines appear one by one across `span` seconds (timed to the narration).
export function lawCard(d, u, span, lines, cite, y0 = 500, head = 'ANG SABI NG BATAS') {
  const BLUE = [40, 110, 200], h = 180 + lines.length * 70, x = lerp(W + 40, 60, ease_out(u / .25));
  const hp = pop(u / .4), hx = 540 + (x - 60);
  d.rounded_rectangle([hx - 300 * hp, 395, hx + 300 * hp, 475], 20, BLUE, OUT, 6);
  d.text([hx, 435], 'ALAM MO BA?', F(Math.floor(58 * Math.min(1, hp))), WHITE, { anchor: 'mm' });
  d.rounded_rectangle([x, y0, x + 960, y0 + h], 22, [21, 21, 18], BLUE, 6);
  const c = d.c; if (head === 'ANG SABI NG BATAS') { c.save(); c.translate(x + 870, y0 + 70); c.rotate(-.5 + .15 * Math.sin(u * 6));   // little gavel
  d.rounded_rectangle([-45, -22, 45, 22], 8, [170, 110, 60], OUT, 4); d.rectangle([-6, 22, 6, 85], [120, 75, 40], OUT, 3); c.restore(); }
  d.text([x + 40, y0 + 62], head, F(44), HONEY, { anchor: 'lm' });
  lines.forEach((ln, i) => { if (u > .4 + i * Math.max(.3, span / lines.length)) d.text([x + 40, y0 + 130 + i * 70], ln, F(38, FX), IVORY, { anchor: 'lm' }); });
  if (cite && u > .5) { const f = F(26, FX), w = d.textlength(cite, f) + 30; d.rounded_rectangle([x + 40, y0 + h - 58, x + 40 + w, y0 + h - 16], 8, IVORY); d.text([x + 55, y0 + h - 37], cite, f, INK, { anchor: 'lm' }); }
}

// ---- shared actors for the episode pages ---------------------------------------------
export const FEET = 1560;
// Wide-shot character: idle breathing, blinks, lip sync from timeline.json, lean/squash.
export function charW(d, who, x, s, t, { expr = 'neutral', look = [0, 0], arms = [8, 8, 12, 12], hold = null, dy = 0, ang = 0, sx = 1, sy = 1, lids = 0, seed = 0, talk = true, feet = FEET, run = null } = {}) {
  rec('head', 'w', x + 200 * s / .8, 1560 - 960 * s, who);
  const [by, ba, br] = run !== null ? [0, 0, 1] : idle(t, seed, .7), o = talk ? mouth(who, t) : null, b = CAST[who].build;
  return actor(d, (q, cx, cy) => toon(q, cx, cy, s, who, { expr, mouth: o, blink: blink(t, seed + 1), look, arms, lids, hold, run }),
    x, feet + by * .5 + dy, s, [-330 * b, -1010, 330 * b, 30], ba + ang + (o || 0) * 1.2, sx, sy * br);
}
// Face close-up: same drawing, big; body runs off the bottom.
export function closeUp(d, who, t, s = 2.4, { cx = 540, head_y = 900, expr = 'neutral', look = [0, 0], arms = [8, 8, 12, 12], hold = null, lids = 0, seed = 0, talk = true } = {}) {
  rec('head', 'c', cx + 345, head_y - 190, who);
  const by = Math.sin(t * 2.3 + seed) * 8;
  return toon(d, cx, head_y + 800 * s + by, s, who, { expr, mouth: talk ? mouth(who, t) : null, blink: blink(t, seed + 1), look, arms, lids, hold, legs: false });
}
// Rounded label chip that pops in (u = seconds since it appeared).
export function chip(d, txt, cx, cy, u, fill = WHITE, ink = DARK, size = 46) {
  if (u <= 0) return; const sc = pop(u / .3), f = F(Math.floor(size * Math.min(1, sc))), w = d.textlength(txt, f) / 2 + 34, h = f.size * .8 + 20;
  d.rounded_rectangle([cx - w, cy - h, cx + w, cy + h], 22, fill, OUT, 6); d.text([cx, cy], txt, f, ink, { anchor: 'mm' });
}
