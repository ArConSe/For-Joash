# Shared helpers for Juan Pasensya / Balitang Kulot cartoon videos.
# Pure Python: Pillow + numpy for drawing, ffmpeg for encoding.
import math, os, subprocess, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H, FPS, SR = 1080, 1920, 30, 44100
OUT = (20, 20, 25); WHITE = (255, 255, 255); RED = (220, 40, 50); DARK = (30, 30, 40)
FONT_DIR = '/usr/share/fonts/opentype/inter/'
FB = FONT_DIR + 'InterDisplay-Black.otf'      # default: chunky headline font
FX = FONT_DIR + 'Inter-Bold.otf'              # secondary: readable body font
FONT_SCALE = 1.0
if not os.path.exists(FB):  # fallback for machines without Inter (e.g. HiggsField sandbox)
    _alt = '/usr/share/fonts/truetype/higgsfield/'
    FB, FX, FONT_SCALE = _alt + 'Montserrat-ExtraBold.ttf', _alt + 'Metropolis-ExtraBold.ttf', 0.9
_fonts = {}

def F(size, path=FB):
    size = max(8, int(size * FONT_SCALE)); k = (path, size)
    if k not in _fonts: _fonts[k] = ImageFont.truetype(path, size)
    return _fonts[k]

def pop(x):
    """0->1 scale with a little overshoot (back-out easing); never below 0.2."""
    x = max(0.0, min(1.0, x)); c = 1.7
    v = 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2
    return max(0.2, v)

_grad = {}
def new(top, bottom, t=0.0):
    k = (top, bottom)
    if k not in _grad:
        a = np.linspace(0, 1, H)[:, None, None]
        arr = (np.array(top)[None, None] * (1 - a) + np.array(bottom)[None, None] * a)
        arr = np.repeat(arr, W, axis=1).astype(np.uint8)
        _grad[k] = Image.fromarray(arr, 'RGB')
    im = _grad[k].copy()
    return im, ImageDraw.Draw(im)

def text_c(d, xy, txt, font, fill=WHITE, stroke=8, spacing=10, stroke_fill=OUT):
    d.multiline_text(xy, txt, font=font, fill=fill, anchor='mm', align='center', spacing=spacing,
                     stroke_width=stroke, stroke_fill=stroke_fill)

def caption(d, txt, y, size=60, fill=(255, 240, 0)):
    text_c(d, (W // 2, y), txt, F(size), fill=fill, stroke=8)

def bubble(d, box, tail, fill=WHITE):
    x0, y0, x1, y1 = box; tx, ty = tail
    bx = max(x0 + 80, min(x1 - 80, tx))
    if ty > y1: base = [(bx - 50, y1 - 10), (bx + 50, y1 - 10)]
    else: base = [(bx - 50, y0 + 10), (bx + 50, y0 + 10)]
    d.polygon([base[0], (tx, ty), base[1]], fill=fill, outline=OUT, width=6)
    d.rounded_rectangle(box, 50, fill=fill, outline=OUT, width=7)
    d.polygon([(base[0][0] + 6, base[0][1] - (8 if ty > y1 else -8)), (tx, ty - (14 if ty > y1 else -14)),
               (base[1][0] - 6, base[1][1] - (8 if ty > y1 else -8))], fill=fill)

def label(d):
    d.rounded_rectangle([30, 40, 470, 120], 30, fill=(0, 0, 0))
    d.text((250, 80), '@JuanPasensya', font=F(40, FX), fill=WHITE, anchor='mm')

def juan(d, cx, cy, s=1.0, expr='happy', mouth=None, blink=False, arms=None, name=True):
    """Juan Pasensya: fictional tired office worker. Blue polo, backpack, short hair.
    Animation extras (all optional, old calls still work):
      mouth = 0..1 how open while talking (None = expression's own mouth)
      blink = True to draw closed eyes for this frame
      arms  = (left_raise, right_raise[, left_bend, right_bend]) in degrees, 0 = hanging down, 180 = straight up
    Returns {'l': (x, y), 'r': (x, y)} hand positions (empty if no arms)."""
    def P(x, y): return (cx + x * s, cy + y * s)
    def R(x0, y0, x1, y1): return [cx + x0 * s, cy + y0 * s, cx + x1 * s, cy + y1 * s]
    lw = max(4, int(8 * s)); skin = (215, 160, 115); polo = (40, 110, 210); bag = (60, 70, 80)
    hands = {}
    # backpack peeking out behind shoulders
    d.rounded_rectangle(R(-260, 260, 260, 640), int(80 * s), fill=bag, outline=OUT, width=lw)
    d.rounded_rectangle(R(-215, 230, 215, 720), int(100 * s), fill=polo, outline=OUT, width=lw)
    d.polygon([P(-70, 235), P(0, 330), P(70, 235)], fill=(255, 255, 255), outline=OUT)  # collar
    for sx in (-1, 1):  # straps
        d.line([P(sx * 140, 250), P(sx * 160, 600)], fill=bag, width=int(36 * s))
    d.ellipse(R(-10, 380, 10, 400), fill=WHITE); d.ellipse(R(-10, 440, 10, 460), fill=WHITE)
    if name: d.text(P(0, 560), 'JUAN', font=F(int(46 * s)), fill=WHITE, anchor='mm')
    if arms:
        la, ra = arms[0], arms[1]
        lb = arms[2] if len(arms) > 2 else 15; rb = arms[3] if len(arms) > 3 else 15
        hands['l'] = arm(d, P(-185, 300), -la, s, polo, skin, bend=-lb)
        hands['r'] = arm(d, P(185, 300), ra, s, polo, skin, bend=rb)
    d.rectangle(R(-45, 180, 45, 245), fill=skin, outline=OUT, width=lw)
    d.ellipse(R(-170, -185, 170, 210), fill=skin, outline=OUT, width=lw)
    d.chord(R(-175, -195, 175, 60), 180, 360, fill=(25, 20, 20), outline=OUT, width=lw)  # hair
    d.polygon([P(-40, -70), P(40, -70), P(0, -20)], fill=skin)  # little fringe gap
    d.ellipse(R(-195, -5, -145, 75), fill=skin, outline=OUT, width=lw); d.ellipse(R(145, -5, 195, 75), fill=skin, outline=OUT, width=lw)
    eye = [(-70, 25), (70, 25)]
    talking = mouth is not None
    if expr == 'shock':
        for ex, ey in eye:
            d.ellipse(R(ex - 48, ey - 45, ex + 48, ey + 45), fill=WHITE, outline=OUT, width=lw)
            d.ellipse(R(ex - 10, ey - 10, ex + 10, ey + 10), fill=OUT)
        d.line([P(-115, -70), P(-30, -85)], fill=OUT, width=lw + 2); d.line([P(30, -85), P(115, -70)], fill=OUT, width=lw + 2)
        if not talking: d.ellipse(R(-35, 105, 35, 175), fill=(120, 30, 40), outline=OUT, width=lw)
        ER = (48, 45)
    elif expr == 'dead':
        for ex, ey in eye:
            d.ellipse(R(ex - 38, ey - 30, ex + 38, ey + 30), fill=WHITE, outline=OUT, width=lw)
            d.ellipse(R(ex - 6, ey - 6, ex + 6, ey + 6), fill=OUT)
            d.arc(R(ex - 38, ey + 20, ex + 38, ey + 55), 20, 160, fill=(150, 100, 120), width=lw)  # eyebags
        d.line([P(-110, -40), P(-30, -40)], fill=OUT, width=lw + 2); d.line([P(30, -40), P(110, -40)], fill=OUT, width=lw + 2)
        if not talking: d.line([P(-50, 140), P(50, 140)], fill=OUT, width=lw + 2)
        ER = (38, 30)
    elif expr == 'proud':  # sarcastic smile, half-lidded eyes
        for ex, ey in eye:
            d.ellipse(R(ex - 40, ey - 30, ex + 40, ey + 35), fill=WHITE, outline=OUT, width=lw)
            d.ellipse(R(ex - 12, ey + 2, ex + 12, ey + 26), fill=OUT)
            d.chord(R(ex - 40, ey - 30, ex + 40, ey + 35), 180, 360, fill=skin, outline=OUT, width=lw)
        d.line([P(-110, -45), P(-30, -35)], fill=OUT, width=lw + 2); d.line([P(30, -35), P(110, -45)], fill=OUT, width=lw + 2)
        if not talking:
            d.chord(R(-80, 90, 80, 175), 0, 180, fill=WHITE, outline=OUT, width=lw)
            d.line([P(-85, 125), P(-60, 115)], fill=OUT, width=lw)
        ER = (40, 33)
    else:  # happy
        for ex, ey in eye:
            d.ellipse(R(ex - 40, ey - 35, ex + 40, ey + 35), fill=WHITE, outline=OUT, width=lw)
            d.ellipse(R(ex - 12, ey - 8, ex + 12, ey + 16), fill=OUT)
        d.line([P(-110, -55), P(-30, -60)], fill=OUT, width=lw + 2); d.line([P(30, -60), P(110, -55)], fill=OUT, width=lw + 2)
        if not talking: d.arc(R(-70, 70, 70, 165), 20, 160, fill=OUT, width=lw + 2)
        ER = (40, 35)
    if blink: lids(d, R, eye, ER[0], ER[1], skin, lw)
    if talking: talk_mouth(d, P, R, mouth, lw, y=135, w=62)
    d.line([P(0, 40), P(-12, 85), P(10, 90)], fill=OUT, width=max(3, lw - 2))  # nose
    return hands


# ============================================================================
# ANIMATION TOOLKIT (v2, 27 Nov 2026): talking mouths, blinks, arms, actors that
# bob/lean/walk/squash, camera zoom/pan/shake, wipes, particles. All free, pure Pillow.
# ============================================================================
def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def ease(x): x = clamp(x); return x * x * (3 - 2 * x)
def ease_out(x): x = clamp(x); return 1 - (1 - x) ** 3
def lerp(a, b, p): return a + (b - a) * p

def blink(t, seed=0):
    """True for ~4 frames every 2.6-4 s (each character gets its own rhythm via seed)."""
    per = 2.6 + (seed * 0.73) % 1.4
    ph = (t + seed * 1.37) % per
    return ph < 0.12 or (seed % 2 == 1 and 0.35 < ph < 0.45 and int(t / per) % 3 == 0)

def lids(d, R, eyes, rx, ry, skin, lw):
    """Closed eyelids drawn over each eye (blink)."""
    for ex, ey in eyes:
        d.ellipse(R(ex - rx - 2, ey - ry - 2, ex + rx + 2, ey + ry + 2), fill=skin)
        d.arc(R(ex - rx * .9, ey - ry * .7, ex + rx * .9, ey + ry * .7), 15, 165, fill=OUT, width=lw)

def talk_mouth(d, P, R, o, lw, y=130, w=70):
    """Talking mouth. o = 0 (closed) .. 1 (wide open)."""
    if o < 0.08:
        d.arc(R(-w * .7, y - 25, w * .7, y + 12), 25, 155, fill=OUT, width=lw + 1); return
    h = 14 + 78 * o; ww = w * (1 - 0.22 * o)
    box = R(-ww, y - h / 2, ww, y + h / 2)
    d.ellipse(box, fill=(105, 25, 35), outline=OUT, width=lw)
    d.chord(R(-ww * .62, y + h * .05, ww * .62, y + h / 2 - 2), 0, 180, fill=(225, 95, 105))  # tongue
    if o > 0.3: d.chord(R(-ww * .78, y - h / 2 + 3, ww * .78, y - h * .05), 180, 360, fill=WHITE)  # teeth

def arm(d, sh, ang, s, sleeve, skin, length=280, bend=15, fore=None, lw=None):
    """Two-segment arm from shoulder point `sh`. ang: 0 = down, 90 = pointing screen-right,
    -90 = screen-left, 180 = up. bend adds to the forearm angle. Returns the hand point."""
    lw = lw or max(4, int(8 * s)); fore = fore or skin
    x, y = sh; L = length * s / 2
    a1 = math.radians(ang); a2 = math.radians(ang + bend)
    ex, ey = x + math.sin(a1) * L, y + math.cos(a1) * L
    hx, hy = ex + math.sin(a2) * L, ey + math.cos(a2) * L
    w1, w2 = int(64 * s), int(50 * s)
    segs = [((x, y), (ex, ey), sleeve, w1), ((ex, ey), (hx, hy), fore, w2)]
    for p, q, c, ww in segs:  # outline pass
        d.line([p, q], fill=OUT, width=ww + 2 * lw)
        for (px, py) in (p, q): r = ww / 2 + lw; d.ellipse([px - r, py - r, px + r, py + r], fill=OUT)
    for p, q, c, ww in segs:  # fill pass
        d.line([p, q], fill=c, width=ww)
        for (px, py) in (p, q): r = ww / 2; d.ellipse([px - r, py - r, px + r, py + r], fill=c)
    r = 36 * s
    d.ellipse([hx - r, hy - r, hx + r, hy + r], fill=skin, outline=OUT, width=lw)
    return (hx, hy)

def actor(im, fn, x, y, s, ext, angle=0.0, sx=1.0, sy=1.0):
    """Draw a character on its own layer, then lean/squash it around its feet and paste.
    fn(d, cx, cy, layer) draws with the character's centre at (cx, cy) on the layer.
    ext = (x0, y0, x1, y1) unscaled box around the centre that fits the drawing."""
    x0, y0, x1, y1 = ext
    pad = int(60 + 0.12 * (y1 - y0) * s)
    lw_, lh = int((x1 - x0) * s) + 2 * pad, int((y1 - y0) * s) + 2 * pad
    lx, ly = pad - x0 * s, pad - y0 * s
    layer = Image.new('RGBA', (lw_, lh), (0, 0, 0, 0))
    ret = fn(ImageDraw.Draw(layer), lx, ly, layer)
    fx, fy = lx, pad + (y1 - y0) * s  # feet = bottom centre
    if abs(sx - 1) > 1e-3 or abs(sy - 1) > 1e-3:
        layer = layer.resize((max(1, int(lw_ * sx)), max(1, int(lh * sy))), Image.BILINEAR)
    if abs(angle) > 0.05:
        layer = layer.rotate(angle, center=(fx * sx, fy * sy), resample=Image.BICUBIC)
    wfx, wfy = x + (fx - lx), y + (fy - ly)
    im.paste(layer, (int(wfx - fx * sx), int(wfy - fy * sy)), layer)
    return ret

def idle(t, seed=0.0, amt=1.0):
    """Breathing + gentle sway: returns (dy, angle, sy)."""
    return (math.sin(t * 2.3 + seed) * 7 * amt, math.sin(t * 1.25 + seed * 2) * 1.6 * amt,
            1 + 0.012 * math.sin(t * 2.3 + seed) * amt)

def walk(u, x0, x1, dur=0.8, steps=5, hop=26):
    """Walk from x0 to x1 in `dur` s. Returns (x, dy, angle) with step bounces and a waddle."""
    p = clamp(u / dur); x = lerp(x0, x1, ease_out(p))
    moving = 1 - ease(clamp((u - dur * .7) / (dur * .3)))
    dy = -abs(math.sin(u * math.pi * steps / dur)) * hop * moving
    ang = math.sin(u * math.pi * steps / dur) * 4 * moving
    return x, dy, ang

def squash(u, start=0.0, dur=0.45, amt=0.18):
    """Squash-and-stretch after a landing/jump at `start`: returns (sx, sy)."""
    v = u - start
    if v < 0 or v > dur: return 1.0, 1.0
    k = math.sin(v / dur * math.pi * 2.5) * math.exp(-v / dur * 3) * amt
    return 1 + k, 1 - k

def shake(u, start, dur=0.4, amp=18):
    v = u - start
    if v < 0 or v > dur: return 0, 0
    a = amp * (1 - v / dur)
    return a * math.sin(v * 95), a * math.cos(v * 77)

def camera(im, zoom=1.0, cx=W / 2, cy=H / 2, dx=0.0, dy=0.0):
    """Virtual camera: zoom towards (cx, cy) plus pan/shake offset. Never shows edges."""
    zoom = max(1.0, zoom)
    if zoom < 1.001 and abs(dx) < .5 and abs(dy) < .5: return im
    if zoom < 1.03: zoom = 1.03 if (abs(dx) > .5 or abs(dy) > .5) else zoom  # room for shake
    w, h = W / zoom, H / zoom
    x0 = clamp(cx - w / 2 + dx, 0, W - w); y0 = clamp(cy - h / 2 + dy, 0, H - h)
    return im.resize((W, H), Image.BILINEAR, box=(x0, y0, x0 + w, y0 + h))

def wipe(d, p, col=(255, 240, 0), col2=(20, 20, 25)):
    """Diagonal swoosh band; p 0..1, fully covers the screen at p = 0.5 (put the cut there)."""
    if p <= 0 or p >= 1: return
    c = 2180 - 3280 * p; sk = 250
    d.polygon([(c - 800 + sk, 0), (c + 800 + sk, 0), (c + 800 - sk, H), (c - 800 - sk, H)], fill=col)
    for k in (-1, 1):
        e = c + k * 800
        d.polygon([(e - 40 + sk, 0), (e + 40 + sk, 0), (e + 40 - sk, H), (e - 40 - sk, H)], fill=col2)

def particles(d, t, n=24, seed=3, col=(255, 255, 255), area=(0, 0, W, H), vy=-30, size=(4, 10), sway=20):
    """Floating dust/bubbles (vy < 0 rises, vy > 0 falls)."""
    x0, y0, x1, y1 = area; hgt = y1 - y0
    for i in range(n):
        r = ((i * 7919 + seed * 104729) % 1000) / 1000.0; q = ((i * 3571 + seed * 7) % 1000) / 1000.0
        x = x0 + r * (x1 - x0) + math.sin(t * 1.3 + i) * sway
        y = y0 + ((q * hgt + vy * t * (0.6 + r)) % hgt)
        z = size[0] + (size[1] - size[0]) * q
        d.ellipse([x - z, y - z, x + z, y + z], fill=col)

def cloud(d, x, y, s=1.0, col=(255, 255, 255)):
    for ox, oy, r in ((-90, 10, 60), (-20, -25, 80), (70, 0, 65), (130, 20, 45)):
        d.ellipse([x + (ox - r) * s, y + (oy - r) * s, x + (ox + r) * s, y + (oy + r) * s], fill=col)

def sun(d, x, y, t, r=70, col=(255, 210, 60)):
    for k in range(12):
        a = t * .6 + k * math.pi / 6
        d.line([(x + math.cos(a) * r * 1.25, y + math.sin(a) * r * 1.25), (x + math.cos(a) * r * 1.9, y + math.sin(a) * r * 1.9)],
               fill=col, width=12)
    d.ellipse([x - r, y - r, x + r, y + r], fill=col, outline=OUT, width=6)

def clock(d, x, y, t, r=80):
    d.ellipse([x - r, y - r, x + r, y + r], fill=WHITE, outline=OUT, width=8)
    for k in range(12):
        a = k * math.pi / 6; d.line([(x + math.cos(a) * r * .78, y + math.sin(a) * r * .78), (x + math.cos(a) * r * .9, y + math.sin(a) * r * .9)], fill=OUT, width=4)
    a = -math.pi / 2 + t * math.pi / 30 * 6  # fast-forward second hand
    d.line([(x, y), (x + math.cos(-math.pi / 2 + .9) * r * .45, y + math.sin(-math.pi / 2 + .9) * r * .45)], fill=OUT, width=8)
    d.line([(x, y), (x + math.cos(a) * r * .75, y + math.sin(a) * r * .75)], fill=RED, width=4)
    d.ellipse([x - 8, y - 8, x + 8, y + 8], fill=OUT)

# ---- lip sync: mouth openness driven by the actual voice audio ----------------
LIPS = {}  # who -> list of (start_s, per-frame openness array)

def _env_from_sig(sig):
    hop = SR // FPS; n = max(1, len(sig) // hop)
    rms = np.sqrt(np.mean(sig[:n * hop].reshape(n, hop) ** 2, axis=1))
    ref = np.percentile(rms[rms > 1e-4], 90) if np.any(rms > 1e-4) else 1
    o = np.clip((rms / max(ref, 1e-6) - 0.15) / 0.75, 0, 1)
    o = np.convolve(o, [0.25, 0.5, 0.25], mode='same')
    return o

def lips_add(who, start, sig):
    LIPS.setdefault(who, []).append((start, _env_from_sig(sig)))

def fake_lips(who, start, dur, rate=4.6, seed=1):
    """Talking rhythm for previews when no voice file is present."""
    n = int(dur * FPS); tt = np.arange(n) / FPS
    o = np.abs(np.sin(np.pi * rate * tt + seed)) * (0.55 + 0.45 * np.sin(tt * 2.1 + seed) ** 2)
    o[(np.sin(tt * 1.7 + seed * 3) > 0.93)] = 0  # little pauses
    LIPS.setdefault(who, []).append((start, o))

def mouth(who, t):
    """Openness 0..1 for `who` at time t, or None when that character isn't speaking."""
    for st, env in LIPS.get(who, ()):
        i = int((t - st) * FPS)
        if 0 <= i < len(env): return float(env[i])
    return None


class Audio:
    """Tiny synth for sound effects and background beds."""
    def __init__(self, dur):
        self.buf = np.zeros(int(dur * SR) + SR, dtype=np.float64); self.dur = dur

    def _add(self, sig, start):
        i = int(start * SR); j = min(len(self.buf), i + len(sig))
        if j > i: self.buf[i:j] += sig[:j - i]

    @staticmethod
    def _env(n, a=0.01, r=0.08):
        e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, int(r * SR))
        e[:na] = np.linspace(0, 1, min(na, n))[:len(e[:na])]
        e[-nr:] *= np.linspace(1, 0, min(nr, n))[-len(e[-nr:]):]
        return e

    def tone(self, f, start, dur, vol=0.3, wave_='sine', f_end=None):
        n = int(dur * SR); tt = np.arange(n) / SR
        fr = np.full(n, f, float) if f_end is None else np.linspace(f, f_end, n)
        ph = 2 * np.pi * np.cumsum(fr) / SR
        if wave_ == 'square': sig = np.sign(np.sin(ph)) * 0.5
        elif wave_ == 'saw': sig = 2 * ((ph / (2 * np.pi)) % 1) - 1
        elif wave_ == 'tri': sig = 2 * np.abs(2 * ((ph / (2 * np.pi)) % 1) - 1) - 1
        else: sig = np.sin(ph)
        self._add(sig * vol * self._env(n), start)

    def noise(self, start, dur, vol=0.2):
        n = int(dur * SR); sig = np.random.uniform(-1, 1, n) * np.linspace(1, 0, n) ** 2
        self._add(sig * vol, start)

    def ding(self, start, vol=0.3):
        for f, v in ((1568, 1), (2349, .5), (3136, .25)):
            n = int(1.2 * SR); tt = np.arange(n) / SR
            self._add(np.sin(2 * np.pi * f * tt) * np.exp(-tt * 4) * vol * v, start)

    def boing(self, start, vol=0.3):
        n = int(0.5 * SR); tt = np.arange(n) / SR
        fr = 180 + 220 * np.sin(tt * 30) * np.exp(-tt * 5) + tt * 200
        self._add(np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tt * 4) * vol, start)

    def sadtrombone(self, start, vol=0.25):
        notes = [(392, .35), (370, .35), (349, .35), (330, 1.1)]
        t = start
        for i, (f, du) in enumerate(notes):
            n = int(du * SR); tt = np.arange(n) / SR
            vib = 1 + (0.02 * np.sin(2 * np.pi * 6 * tt) if i == 3 else 0)
            ph = 2 * np.pi * np.cumsum(f * vib) / SR
            sig = (np.sin(ph) + .5 * np.sin(2 * ph) + .3 * np.sin(3 * ph)) / 1.8
            self._add(sig * vol * self._env(n, .02, .1), t); t += du

    def music(self, start, end, vol=0.1, mood='happy'):
        """Simple looping bed: bass + plucky chords. 'sad' = slow minor."""
        if mood == 'sad':
            bpm, prog = 80, [(220, [220, 262, 330]), (175, [175, 220, 262]), (196, [196, 247, 294]), (165, [165, 208, 247])]
        else:
            bpm, prog = 116, [(131, [262, 330, 392]), (110, [220, 262, 330]), (87, [175, 220, 262]), (98, [196, 247, 294])]
        beat = 60 / bpm; t = start; k = 0
        while t < end - 0.05:
            root, chord = prog[(k // 4) % 4]
            du = min(beat, end - t)
            self.tone(root, t, du * .9, vol * .9, 'tri')
            if k % 2 == 1 or mood == 'sad':
                for f in chord: self.tone(f, t, du * .5, vol * .35, 'square' if mood != 'sad' else 'sine')
            t += beat; k += 1

    def voice(self, path, start, gain=1.0, max_dur=None, who=None):
        """Mix a spoken line (any audio file) in at `start`. Speeds it up (max 1.35x) to fit max_dur."""
        dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                             '-of', 'csv=p=0', path]).decode().strip())
        af = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
        tempo = 1.0
        if max_dur and dur > max_dur: tempo = min(1.35, dur / max_dur); af += f',atempo={tempo:.3f}'
        raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path, '-af', af, '-ac', '1', '-ar', str(SR),
                                       '-f', 's16le', '-'])
        sig = np.frombuffer(raw, np.int16).astype(np.float64) / 32768
        pk = np.max(np.abs(sig)) or 1
        self._add(sig / pk * 0.8 * gain, start)
        if who: lips_add(who, start, sig / pk)
        return len(sig) / SR, tempo

    def write(self, path):
        b = self.buf[:int(self.dur * SR)]
        pk = np.max(np.abs(b)) or 1
        b = np.tanh(b / max(pk, 1e-6) * 1.2) * 0.85 if pk > 0.9 else b
        data = (np.clip(b, -1, 1) * 32767).astype(np.int16)
        with wave.open(path, 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(data.tobytes())


def render(frame_fn, audio, dur, name, previews=(), outdir='.'):
    os.makedirs(outdir, exist_ok=True)
    wav = os.path.join(outdir, name + '.wav'); mp4 = os.path.join(outdir, name + '.mp4')
    audio.write(wav)
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
           '-i', '-', '-i', wav, '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p',
           '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', mp4]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    n = int(round(dur * FPS)); pv = {int(round(x * FPS)): x for x in previews}
    for i in range(n):
        im = frame_fn(i / FPS)
        if i in pv: im.save(os.path.join(outdir, f'{name}_preview_{pv[i]:04.1f}s.png'))
        p.stdin.write(im.tobytes())
    p.stdin.close(); p.wait()
    os.remove(wav)
    return mp4
