# Balitang Kulot #33: timing + sound. Lines in ep33_lines.py; voices in ~/ep33/voice.
import sys, os
sys.path.insert(0, os.path.expanduser('~/eps'))
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False
from ep33_lines import LINES
E = Ep(os.path.expanduser('~/ep33/voice'), [(k + '_vc.wav', w, a, b, s, m) for k, w, a, b, s, m in LINES])
TARGET = 90.0
print('natural length %.1f' % E.TOTAL)
E.DUR = [d + (TARGET - E.TOTAL) / len(E.DUR) for d in E.DUR]
E.START = [sum(E.DUR[:k]) for k in range(len(E.DUR))]; E.TOTAL = TARGET
START, DUR, TOTAL, HAS_VO = E.START, E.DUR, E.TOTAL, E.HAS_VO
I = {l[0]: k for k, l in enumerate(LINES)}

KS = [l[0] for l in LINES]

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = .5; s = lambda k: S[I[k]]; at = lambda k, f: s(k) + D[I[k]] * f
    a.music(0, s(KS[3]), .08 * m); a.music(s(KS[3]), s(KS[4]), .06 * m); a.music(s(KS[4]), s('l1'), .07 * m); a.music(s('l1'), s(KS[-3]), .05 * m); a.music(s(KS[-3]), TOTAL, .08 * m)
    for i in range(4): a.tone(75, at('j1', .35) + i * .55, .12, .16)      # heartbeat
    for k, f in (('o3', .1), ('t2', .4), ('t3', .4), ('t6', .5)): a.boing(at(k, f))
    a.ding(s('l1') + .1, .12); a.ding(s('q9') + .1, .14)
    for k in range(1, len(S)): a.ding(S[k] + .05, .035)
    E.voices(a)
    return a
