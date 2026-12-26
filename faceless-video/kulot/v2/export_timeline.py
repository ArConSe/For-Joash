# Run an episode's Python audio() and write what the Lemo page needs:
#   <out>/timeline.json  (scene starts/durations, total, lip tracks, caption chunks)
#   <out>/mix.wav        (voices + SFX + music bed, unmastered; Lemo's mux.sh masters it)
# Usage: python3 export_timeline.py <episode_dir> <module> <out_dir>
import json, os, sys
ep, mod, out = sys.argv[1], sys.argv[2], os.path.abspath(sys.argv[3])
os.makedirs(out, exist_ok=True)
os.chdir(ep); sys.path.insert(0, ep); sys.path.insert(1, os.path.dirname(os.path.abspath(__file__)))
import word_caps
word_caps.install()   # captions timed from the voice's own word timestamps
m = __import__(mod)
import lib, reel
_ding = lib.Audio.ding   # THE NEW LOOK: recorded sounds replace the code-made boings and the small dings on cuts (fxmix.py)
lib.Audio.boing = lambda *a, **k: None
lib.Audio.ding = lambda self, start, vol=.3: _ding(self, start, vol) if vol > .06 else None
a = m.audio()
caps = sorted(reel.CAPS)
if os.environ.get('CLICKS', '1') == '1':  # caption-news foley: a soft click + thump on every caption slam
    for s_, e_, tx in caps:
        a.tone(2600, s_, .025, .05, 'sine'); a.tone(140, s_, .07, .10, 'sine', f_end=60)
    a.noise(0.0, .35, .12); a.tone(90, 0.15, .4, .3, 'sine', f_end=45)   # hook hit
a.write(os.path.join(out, 'mix.wav'))
tl = dict(START=list(m.START), DUR=list(m.DUR), TOTAL=m.TOTAL, KEYS=[l[0] for l in m.LINES], WHO=[l[1] for l in m.LINES], VO=[[round(m.E.START[k] + b[2], 3), round(m.E.START[k] + b[2] + m.E.VLEN[k], 3)] for k, b in enumerate(m.E.beats)], HAS_VO=bool(m.HAS_VO),
          LIPS={w: [[round(st, 4), [round(float(x), 3) for x in env]] for st, env in v] for w, v in lib.LIPS.items()},
          CAPS=[[round(s, 3), round(e, 3), tx] for s, e, tx in caps])
json.dump(tl, open(os.path.join(out, 'timeline.json'), 'w'))
cues = [{'t0': s, 't1': min(e + 0.4, caps[i + 1][0] - 0.01) if i + 1 < len(caps) else e + 0.4, 'text': tx} for i, (s, e, tx) in enumerate(caps)]
json.dump(cues, open(os.path.join(out, 'cues.json'), 'w'), ensure_ascii=False)
print('timeline: %.1fs, %d captions, voiced=%s' % (m.TOTAL, len(caps), m.HAS_VO))
