# Balitang Kulot #27: timing + sound. Lines in ep27_lines.py; voices in ~/ep27/voice.
import sys, os
sys.path.insert(0, os.path.expanduser('~/eps'))
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False
from ep27_lines import LINES
E = Ep(os.path.expanduser('~/ep27/voice'), [(k + '_vc.wav', w, a, b, s, m) for k, w, a, b, s, m in LINES])
TARGET = 90.0
print('natural length %.1f' % E.TOTAL)
E.DUR = [d + (TARGET - E.TOTAL) / len(E.DUR) for d in E.DUR]
E.START = [sum(E.DUR[:k]) for k in range(len(E.DUR))]; E.TOTAL = TARGET
START, DUR, TOTAL, HAS_VO = E.START, E.DUR, E.TOTAL, E.HAS_VO
I = {l[0]: k for k, l in enumerate(LINES)}

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = .5; s = lambda k: S[I[k]]; at = lambda k, f: s(k) + D[I[k]] * f
    a.music(0, s('n1'), .08 * m); a.music(s('n1'), s('n2'), .06 * m); a.music(s('n2'), s('a4'), .05 * m, 'sad'); a.music(s('a4'), s('l1'), .08 * m); a.music(s('l1'), s('j6'), .05 * m); a.music(s('j6'), TOTAL, .08 * m)
    for k, f in (('o3', .3), ('j1', .4), ('j2', .35), ('a3', .4), ('j5', .5), ('a5', .5)): a.boing(at(k, f))
    a.ding(s('l1') + .1, .12); a.ding(s('q9') + .1, .14)
    for k in range(1, len(S)): a.ding(S[k] + .05, .035)
    E.voices(a)
    return a
