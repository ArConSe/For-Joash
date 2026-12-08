# reel.py: "white stage" reel style for Balitang Kulot (added 27 Nov 2026).
# Look: plain white background, full-body big-head characters on soft shadows, one title
# that stays on top the whole video, yellow handwritten typewriter subtitles, hard cuts
# between a wide shot and big face close-ups. Our own characters; nothing copied.
# Free: Pillow + numpy + ffmpeg. Subtitle font: Patrick Hand (SIL Open Font License), in fonts/.
import math, os
import numpy as np
from PIL import Image, ImageDraw
from lib import *

HERE = os.path.dirname(os.path.abspath(__file__))
FH = os.path.join(HERE, 'fonts', 'PatrickHand-Regular.ttf')
if not os.path.exists(FH): FH = FX
BG = (250, 250, 248); SHADOW = (205, 205, 210); BAG = (165, 120, 95)
CAP_YEL = (255, 214, 0)
MAROON = (120, 25, 45); GOLD = (255, 200, 40)

CAST = {
    'juan':  dict(skin=(205, 150, 105), hair='mop', shirt=(40, 100, 210), pants=(150, 120, 80), shoes=(70, 70, 80),
                  build=1.0, extra='straps'),
    'don':   dict(skin=(225, 180, 140), hair='slick', shirt=MAROON, pants=(70, 15, 30), shoes=(45, 25, 20),
                  build=1.28, extra='tie', mustache=True, cheeks=True),
    'antok': dict(skin=(190, 135, 95), hair='gray', shirt=(45, 55, 90), pants=(40, 45, 70), shoes=(25, 25, 30),
                  build=1.12, extra='redtie', glasses=True),
}

def stage():
    im = Image.new('RGB', (W, H), BG)
    return im, ImageDraw.Draw(im)

def shadow(d, x, y, w):
    d.ellipse([x - w, y - 24, x + w, y + 24], fill=SHADOW)

def limb(d, sh, ang, bend, s, col, skin, L=330, w=48, lw=None, hand=True):
    """Thin cartoon arm. ang 0 = down, 90 = screen-right, -90 = screen-left, 180 = up."""
    lw = lw or max(3, int(7 * s)); x, y = sh; h = L * s / 2
    a1, a2 = math.radians(ang), math.radians(ang + bend)
    ex, ey = x + math.sin(a1) * h, y + math.cos(a1) * h
    hx, hy = ex + math.sin(a2) * h, ey + math.cos(a2) * h
    ww = int(w * s)
    for p, q in (((x, y), (ex, ey)), ((ex, ey), (hx, hy))):
        d.line([p, q], fill=OUT, width=ww + 2 * lw)
    for px, py in ((x, y), (ex, ey)):
        r = ww / 2 + lw; d.ellipse([px - r, py - r, px + r, py + r], fill=OUT)
    for p, q in (((x, y), (ex, ey)), ((ex, ey), (hx, hy))):
        d.line([p, q], fill=col, width=ww)
    for px, py in ((x, y), (ex, ey)):
        r = ww / 2; d.ellipse([px - r, py - r, px + r, py + r], fill=col)
    if hand:
        r = 34 * s; d.ellipse([hx - r, hy - r, hx + r, hy + r], fill=skin, outline=OUT, width=lw)
    return (hx, hy)

def toon(d, cx, fy, s, who, expr='neutral', mouth=None, blink=False, look=(0, 0), arms=(8, 8, 12, 12), lids=0.0,
         hold=None, legs=True):
    """Full-body big-head character standing with feet at (cx, fy).
    expr: neutral / happy / smug / angry / shock / tired / sleepy. mouth: 0..1 talking (None = expression mouth).
    look: pupils offset (-1..1, -1..1). arms: (left_raise, right_raise, left_bend, right_bend) in degrees.
    lids: 0..1 eyelids closing (sleepy). hold(d, hands) draws props in the hands. Returns hand points."""
    c = CAST[who]; skin = c['skin']; b = c['build']
    def P(x, y): return (cx + x * s, fy + y * s)
    def R(x0, y0, x1, y1): return [cx + x0 * s, fy + y0 * s, cx + x1 * s, fy + y1 * s]
    lw = max(3, int(7 * s))
    # legs + shoes
    if legs:
        for sx in (-1, 1):
            d.rounded_rectangle(R(sx * 48 - 36, -340, sx * 48 + 36, -40), int(30 * s), fill=c['pants'], outline=OUT, width=lw)
            d.chord(R(sx * 48 - 62 + sx * 14, -75, sx * 48 + 48 + sx * 14, 20), 180, 360, fill=c['shoes'], outline=OUT, width=lw)
            d.line([P(sx * 48 - 62 + sx * 14, -28), P(sx * 48 + 48 + sx * 14, -28)], fill=OUT, width=lw)
        d.rounded_rectangle(R(-92 * b, -360, 92 * b, -270), int(30 * s), fill=c['pants'], outline=OUT, width=lw)
    # torso
    d.rounded_rectangle(R(-112 * b, -610, 112 * b, -290), int(70 * s), fill=c['shirt'], outline=OUT, width=lw)
    if c['extra'] == 'straps':
        for sx in (-1, 1): d.line([P(sx * 70, -600), P(sx * 78, -380)], fill=(60, 70, 80), width=int(26 * s))
        d.polygon([P(-45, -605), P(0, -545), P(45, -605)], fill=WHITE, outline=OUT)
    elif c['extra'] in ('tie', 'redtie'):
        tie = GOLD if c['extra'] == 'tie' else (200, 40, 50)
        d.polygon([P(-55, -605), P(0, -520), P(55, -605)], fill=WHITE, outline=OUT)
        d.polygon([P(-16, -585), P(16, -585), P(26, -430), P(0, -395), P(-26, -430)], fill=tie, outline=OUT)
        for sx in (-1, 1): d.line([P(sx * 55, -605), P(sx * 20, -470)], fill=OUT, width=lw)  # lapels
    d.rectangle(R(-28, -650, 28, -598), fill=skin, outline=OUT, width=lw)  # neck
    la, ra = arms[0], arms[1]; lb = arms[2] if len(arms) > 2 else 12; rb = arms[3] if len(arms) > 3 else 12
    shx = 112 * b - 22
    up = max(la, ra) > 110
    def draw_arms():
        hl = limb(d, P(-shx, -575), -la, -lb, s, c['shirt'], skin)
        hr = limb(d, P(shx, -575), ra, rb, s, c['shirt'], skin)
        return {'l': hl, 'r': hr}
    hands = {} if up else draw_arms()
    # head (big)
    hc = -800
    d.ellipse(R(-172, hc - 30, -132, hc + 40), fill=skin, outline=OUT, width=lw)
    d.ellipse(R(132, hc - 30, 172, hc + 40), fill=skin, outline=OUT, width=lw)
    d.ellipse(R(-160, hc - 185, 160, hc + 165), fill=skin, outline=OUT, width=lw)
    hair = c['hair']
    if hair == 'mop':
        d.chord(R(-168, hc - 198, 168, hc + 30), 180, 360, fill=(25, 20, 20), outline=OUT, width=lw)
        for k in range(-3, 4): d.ellipse(R(k * 42 - 30, hc - 110, k * 42 + 30, hc - 60), fill=(25, 20, 20))
        d.ellipse(R(-168, hc - 120, -130, hc + 10), fill=(25, 20, 20))
        d.ellipse(R(130, hc - 120, 168, hc + 10), fill=(25, 20, 20))
    elif hair == 'slick':
        d.chord(R(-165, hc - 200, 165, hc - 20), 180, 360, fill=(25, 25, 30), outline=OUT, width=lw)
        for k in range(-2, 3): d.arc(R(k * 50 - 60, hc - 190, k * 50 + 60, hc - 70), 200, 300, fill=(95, 95, 110), width=max(2, int(4 * s)))
    else:  # gray sides, bald top
        for sx in (-1, 1): d.chord(R(sx * 150 - 40, hc - 110, sx * 150 + 40, hc + 40), 90 - sx * 90, 270 - sx * 90, fill=(185, 185, 190), outline=OUT, width=lw)
        d.arc(R(-60, hc - 170, 60, hc - 110), 200, 340, fill=(160, 110, 80), width=max(2, int(4 * s)))  # shine
    # eyes
    ey = hc - 20; lx, ly = look
    eyes = [(-62, ey), (62, ey)]
    big = 1.12 if expr == 'shock' else 1.0
    for ex, yy in eyes:
        rx, ry = 50 * big, 60 * big
        d.ellipse(R(ex - rx, yy - ry, ex + rx, yy + ry), fill=WHITE, outline=OUT, width=lw)
        pr = 9 if expr == 'shock' else 12
        px, py = ex + lx * 16, yy + 8 + ly * 14
        d.ellipse(R(px - pr, py - pr, px + pr, py + pr), fill=OUT)
        d.arc(R(ex - 42, yy + 38, ex + 42, yy + 82), 25, 155, fill=BAG, width=max(2, int(5 * s)))  # eye bags
        lid = lids if expr != 'sleepy' else max(lids, .45)
        if expr in ('smug', 'tired'): lid = max(lid, .42)
        if blink: lid = 1.0
        if lid > 0.02:
            top = yy - ry - 3; bot = yy - ry + 2 * ry * lid
            d.rectangle(R(ex - rx - 2, top - 4, ex + rx + 2, bot), fill=skin)
            d.chord(R(ex - rx, yy - ry, ex + rx, yy + ry), 180, 360, fill=skin) if lid > .5 else None
            if lid > .5: d.rectangle(R(ex - rx - 2, yy - ry - 4, ex + rx + 2, bot), fill=skin)
            d.line([P(ex - rx + 4, bot), P(ex + rx - 4, bot)], fill=OUT, width=lw)
        if c.get('glasses'):
            d.ellipse(R(ex - 66, yy - 62, ex + 66, yy + 62), outline=OUT, width=lw)
    if c.get('glasses'): d.line([P(-4, ey), P(4, ey)], fill=OUT, width=lw)
    # brows
    bw = lw + max(2, int(3 * s))
    if expr == 'angry':
        d.line([P(-115, ey - 95), P(-25, ey - 65)], fill=OUT, width=bw); d.line([P(25, ey - 65), P(115, ey - 95)], fill=OUT, width=bw)
    elif expr == 'shock':
        d.arc(R(-112, ey - 130, -12, ey - 80), 200, 340, fill=OUT, width=bw); d.arc(R(12, ey - 130, 112, ey - 80), 200, 340, fill=OUT, width=bw)
    elif expr == 'happy':
        d.arc(R(-110, ey - 112, -15, ey - 70), 200, 340, fill=OUT, width=bw); d.arc(R(15, ey - 112, 110, ey - 70), 200, 340, fill=OUT, width=bw)
    elif expr in ('tired', 'sleepy'):
        d.line([P(-110, ey - 80), P(-25, ey - 92)], fill=OUT, width=bw); d.line([P(25, ey - 92), P(110, ey - 80)], fill=OUT, width=bw)
    else:
        d.line([P(-110, ey - 88), P(-25, ey - 92)], fill=OUT, width=bw); d.line([P(25, ey - 92), P(110, ey - 88)], fill=OUT, width=bw)
    # nose, cheeks, mustache
    d.arc(R(-22, hc + 15, 22, hc + 55), 300, 120, fill=OUT, width=lw)
    if c.get('cheeks'):
        d.ellipse(R(-140, hc + 40, -90, hc + 75), fill=(235, 140, 130)); d.ellipse(R(90, hc + 40, 140, hc + 75), fill=(235, 140, 130))
    my = hc + 105
    if mouth is not None:
        talk_mouth(d, P, R, mouth, lw, y=my, w=56)
    elif expr == 'happy':
        d.chord(R(-70, my - 40, 70, my + 40), 0, 180, fill=WHITE, outline=OUT, width=lw)
        d.line([P(-62, my), P(62, my)], fill=OUT, width=max(2, lw - 2))
    elif expr == 'smug':
        d.chord(R(-60, my - 25, 60, my + 25), 0, 180, fill=WHITE, outline=OUT, width=lw)
        d.line([P(-70, my - 6), P(-50, my + 2)], fill=OUT, width=lw)
    elif expr == 'shock':
        d.ellipse(R(-30, my - 25, 30, my + 40), fill=(105, 25, 35), outline=OUT, width=lw)
    elif expr == 'angry':
        d.arc(R(-50, my, 50, my + 40), 200, 340, fill=OUT, width=lw + 1)
    elif expr == 'sleepy' and lids > .6:
        d.ellipse(R(-26, my - 20, 26, my + 38), fill=(105, 25, 35), outline=OUT, width=lw)
    elif expr == 'tired':
        d.line([P(-40, my + 8), P(-10, my + 2), P(15, my + 10), P(40, my + 4)], fill=OUT, width=lw)
    else:
        d.arc(R(-45, my - 25, 45, my + 10), 25, 155, fill=OUT, width=lw + 1)
    if c.get('mustache'):
        d.line([P(-70, my - 22), P(-8, my - 30)], fill=OUT, width=lw + 3); d.line([P(8, my - 30), P(70, my - 22)], fill=OUT, width=lw + 3)
    if up: hands = draw_arms()
    if hold: hold(d, hands)
    return hands

# ---- title + typewriter subtitles ---------------------------------------------
def title(d, txt, y=300, size=72):
    text_c(d, (W // 2, y), txt, F(size), fill=WHITE, stroke=10, spacing=8)

CAPS = []  # (start, end, text)

def _gaps(env, start):
    """Silent stretches in a lip track -> list of gap-centre times."""
    g, run = [], 0
    for i, v in enumerate(env):
        if v < 0.06: run += 1
        else:
            if run >= 4: g.append(start + (i - run / 2) / FPS)
            run = 0
    return g

def caption_track(text, start, dur, who=None, max_words=4, max_chars=24):
    """Split a spoken line into short chunks and time them over [start, start+dur],
    snapping chunk changes to pauses in the voice when we have the lip track."""
    words = text.split(); chunks, cur = [], []
    for w_ in words:
        if cur and (len(cur) >= max_words or len(' '.join(cur + [w_])) > max_chars):
            chunks.append(' '.join(cur)); cur = []
        cur.append(w_)
        if w_.endswith(('.', '!', '?', ':')) and len(cur) >= 2: chunks.append(' '.join(cur)); cur = []
    if cur: chunks.append(' '.join(cur))
    total = sum(len(c_) for c_ in chunks) or 1
    gaps = []
    if who:
        for st, env in LIPS.get(who, ()):
            if abs(st - start) < 0.05: gaps = _gaps(env, st)
    t = start; acc = 0
    for i, ch in enumerate(chunks):
        acc += len(ch); end = start + dur * acc / total
        if i < len(chunks) - 1 and gaps:
            near = min(gaps, key=lambda g: abs(g - end))
            if abs(near - end) < 0.45 and near > t + 0.3: end = near
        else: end = start + dur
        CAPS.append((t, end, ch)); t = end

def draw_caption(d, t, y=1400, size=82):
    cur = None
    for c_ in CAPS:  # latest chunk that has started; keep it up 0.4 s after it ends
        if c_[0] <= t and (cur is None or c_[0] >= cur[0]): cur = c_
    if not cur or t > cur[1] + 0.4: return
    st, en, tx = cur
    f = F(size, FH) if FH != FX else F(int(size * .8), FX)
    # wrap to fit, then reveal letters in reading order without shifting the layout
    lines, line = [], ''
    for w_ in tx.split():
        test = (line + ' ' + w_).strip()
        if d.textlength(test, font=f) > 900 and line: lines.append(line); line = w_
        else: line = test
    lines.append(line)
    n = len(tx); speed = max(0.25, min((en - st) * 0.55, n * 0.045))
    shown = int(n * clamp((t - st) / speed)) if t < en else n
    k = 0
    for i, ln in enumerate(lines):
        if k >= shown: break
        part = ln[:max(0, shown - k)]; k += len(ln) + 1
        x0 = W / 2 - d.textlength(ln, font=f) / 2
        yy = y + (i - (len(lines) - 1) / 2) * size * 1.05
        d.text((x0 + 4, yy + 5), part, font=f, fill=(60, 45, 0), anchor='lm')  # soft drop shadow
        d.text((x0, yy), part, font=f, fill=CAP_YEL, anchor='lm', stroke_width=4, stroke_fill=OUT)

def stamp(im, txt, x, y, p, ang=-12, col=(215, 30, 40), size=78):
    """Rubber-stamp graphic that slams in (p 0..1)."""
    if p <= 0: return
    f = F(size); tw = int(ImageDraw.Draw(im).textlength(txt, font=f)) + 80
    lay = Image.new('RGBA', (tw, size + 60), (0, 0, 0, 0)); q = ImageDraw.Draw(lay)
    q.rounded_rectangle([4, 4, tw - 4, size + 56], 16, outline=col + (255,), width=10)
    q.text((tw / 2, (size + 60) / 2), txt, font=f, fill=col + (255,), anchor='mm')
    sc = 2.2 - 1.2 * ease_out(clamp(p / .25))
    lay = lay.resize((max(1, int(lay.width * sc)), max(1, int(lay.height * sc))), Image.BILINEAR).rotate(ang, expand=True, resample=Image.BICUBIC)
    im.paste(lay, (int(x - lay.width / 2), int(y - lay.height / 2)), lay)
