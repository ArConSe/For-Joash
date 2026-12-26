# fxmix.py N PAGE : read the effects table, place every effect and sound, write FX into timeline.json and mix the sounds into mix.wav
import sys, json, wave, os, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); from spec import S
n, P = int(sys.argv[1]), sys.argv[2]; tl = json.load(open(P + '/timeline.json')); K, ST, DU, VO, SC = tl['KEYS'], tl['START'], tl['DUR'], tl['VO'], tl.get('SCAN', [])
w = wave.open(P + '/mix.wav'); SR = w.getframerate(); mix = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768; w.close()
def load(name):
    w = wave.open(f'/root/sfx/{name}.wav'); b = np.frombuffer(w.readframes(w.getnframes()), np.uint8).reshape(-1, 3).astype(np.int32); r = w.getframerate()
    x = ((b[:, 0] | b[:, 1] << 8 | b[:, 2] << 16) << 8 >> 8) / 2**23
    on = np.argmax(np.abs(x) > .06 * np.abs(x).max()); x = x[max(0, on - r // 200):]     # start on the sound itself
    return np.interp(np.arange(int(len(x) * SR / r)) / SR, np.arange(len(x)) / r, x)
lev = lambda x: max(np.sqrt(np.convolve(x * x, np.ones(SR // 20) / (SR // 20), 'same')).max(), 1e-6)   # loudest 50 ms
voice = np.mean([lev(mix[int(a * SR):int(b * SR)]) for a, b in VO if b > a]); fx, snd = [], []
def play(name, t, db, stop, duck=None):   # db under the loudest voice; ends before `stop`; after `duck` (next line starts) it drops 14 dB
    if name == '-': return
    x = load(name); L = int(max(.12, min(1.7, stop - t)) * SR); x = x[:L].copy(); f = min(len(x), int(.12 * SR)); x[-f:] *= np.linspace(1, 0, f)
    x *= voice * 10 ** (-db / 20) / lev(x)
    if duck: g = np.interp(t + np.arange(len(x)) / SR, [duck - .06, duck + .02], [1, 10 ** (-14 / 20)]); x *= g
    i = int(t * SR); j = min(len(mix), i + len(x))
    if j > i: mix[i:j] += x[:j - i]; snd.append((round(t, 2), name, db))
end = lambda k: ST[k] + DU[k]; nxt = lambda k: VO[k + 1][0] - .03 if k + 1 < len(VO) else tl['TOTAL']
for part in S[n].split('|'):
    a, vis, sound = part.split(); key, _, fr = a.partition('@'); k = K.index(key); v0, v1 = VO[k]; vb, _, arg = vis.partition(':')
    t = v0 + float(fr) * (v1 - v0) if fr else max(ST[k] + .1, min(v1 + .02, end(k) - .75)); ts = t if fr else v1 + .02
    heads = [q for q in SC if q['k'] == k and q['kind'] == 'head']; me = [q for q in heads if q['who'] == tl['WHO'][k]] or heads; hd = me[0] if me else None
    kind, _, extra = arg.partition(':'); extra = extra.replace('_', ' '); e = dict(t=round(t, 3), end=round(end(k), 3), k=kind, a=extra)
    if vb in 'br' and vb: e['v'] = {'b': 'burst', 'r': 'rain'}[vb]; e['hit'] = .8 if vb == 'b' else 0
    if vb == 'b':
        e.update(x=800, y=1150)
        if (hd and hd['txt'] == 'c') or any(q['x'] > 740 for q in heads): e.update(x=110, y=1560, n=10); fx.append(dict(e, x=970, t=e['t'] + .001, hit=0))
    if vb == 'f': e.update(v='fly', y=1560)
    if vb == 'm':
        e.update(v='mark', x=min(945, hd['x']) if hd else 860, y=max(560, hd['y']) if hd else 760, hit=.25)
        for q in SC:
            if q['k'] == k and q['kind'] == 'stamp' and abs(q['y'] - e['y']) < 200 and e['x'] > 600: e.update(x=950, y=q['y'] + 235)
    if vb == 'c': e.update(v='count', x=560, y=1480, end=e['t'] + .65)
    if vb == 'g': e.update(v='badge', k=arg.replace('_', ' '), x=880, y=620, hit=.8)
    if vb == 'p': e.update(v='punch', hit=1)
    if vb != '-': fx.append(e)
    speaking = any(a - .02 < ts < b for a, b in VO); play(sound, ts, 24 if speaking else 13, max(nxt(k), min(ts + .9, nxt(k) + .6)) if not speaking else ts + .9, None if speaking else nxt(k))
for q in SC:
    k = q['k']
    if q['kind'] == 'stamp': t = q['t'] + .14; fx.append(dict(v='impact', t=t, end=t + .35, x=q['x'], y=q['y'], r=330, hit=.7, k='')); play('stamp', t, 22, t + .6)
    if q['kind'] == 'big' and any(c.isdigit() for c in q['txt']): [play('tick', q['t'] + i * .085, 25, q['t'] + i * .085 + .15) for i in range(7)]
for k in range(1, len(ST)): play('swipe', ST[k] - .12, 25, ST[k] + .3)
o1 = [e for e in fx if e['t'] < VO[0][1] and e.get('hit', 0) >= .8]
if o1: play('slam', o1[0]['t'], 21, o1[0]['t'] + .5)
tl['FX'] = sorted(fx, key=lambda e: e['t']); json.dump(tl, open(P + '/timeline.json', 'w'))
pk = np.abs(mix).max(); mix = mix / pk * .97 if pk > .97 else mix
with wave.open(P + '/mix.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
json.dump(snd, open(P + '/sounds.json', 'w')); print(f'{len(fx)} effects, {len(snd)} sounds ({sum(1 for s in snd if s[2] == 13)} in pauses)')
