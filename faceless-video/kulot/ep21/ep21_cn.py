# Balitang Kulot ep21: timing + sound. Lines live in ep21_lines.py; voices in ~/ep21/voice.
import sys, os
sys.path.insert(0, os.path.expanduser('~/eps'))
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False   # natural pace (voice standard)
from ep21_lines import LINES
V, SFX = os.path.expanduser('~/ep21/voice'), os.path.expanduser('~/ep21/sfx')
E = Ep(V, [(k + '_vc.wav', w, a, b, s, m) for k, w, a, b, s, m in LINES])
TARGET = 90.0   # JOash 22 Dec: exactly 1 min 30 s; spare time spread as short pauses
E.DUR = [d + (TARGET - E.TOTAL) / len(E.DUR) for d in E.DUR]
E.START = [sum(E.DUR[:k]) for k in range(len(E.DUR))]; E.TOTAL = TARGET
START, DUR, TOTAL, HAS_VO = E.START, E.DUR, E.TOTAL, E.HAS_VO
KEYS = [l[0] for l in LINES]

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = 0.5
    r, l1 = KEYS.index('r1'), KEYS.index('l1'); p = l1 - 1   # re-hook, law card, punchline
    sting(a); a.tone(55, 0, S[1] - 0.2, .12 * m)
    a.music(S[1], S[r], .07 * m)
    a.noise(S[r], .3, .15); a.tone(90, S[r] + .05, .4, .3, 'sine', f_end=45)
    a.music(S[r + 1], S[p], .06 * m, 'sad')
    a.boing(S[p] + 0.15)
    a.music(S[l1], S[l1 + 3], .06 * m); a.ding(S[l1] + 0.1, .12)
    a.music(S[l1 + 3], S[-1], .07 * m)
    a.music(S[-1], TOTAL, .09 * m); a.ding(S[-1] + 0.1)
    for k in range(1, len(S)): a.ding(S[k] + .05, .05)
    E.voices(a)
    return a
