# Balitang Kulot #28: timing + sound. Lines in ep28_lines.py; voices in ~/ep28/voice.
import sys, os
sys.path.insert(0, os.path.expanduser('~/eps'))
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False
from ep28_lines import LINES
E = Ep(os.path.expanduser('~/ep28/voice'), [(k + '_vc.wav', w, a, b, s, m) for k, w, a, b, s, m in LINES])
TARGET = 90.0
print('natural length %.1f' % E.TOTAL)
E.DUR = [d + (TARGET - E.TOTAL) / len(E.DUR) for d in E.DUR]
E.START = [sum(E.DUR[:k]) for k in range(len(E.DUR))]; E.TOTAL = TARGET
START, DUR, TOTAL, HAS_VO = E.START, E.DUR, E.TOTAL, E.HAS_VO
I = {l[0]: k for k, l in enumerate(LINES)}

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = .5; s = lambda k: S[I[k]]; at = lambda k, f: s(k) + D[I[k]] * f
    a.music(0, s('n1'), .08 * m); a.music(s('n1'), s('n3'), .06 * m); a.music(s('n3'), s('l1'), .075 * m); a.music(s('l1'), s('j5'), .05 * m); a.music(s('j5'), TOTAL, .08 * m)
    for k in ('o1', 'o3', 'n1', 'n2'): a.tone(1450, s(k) + .1, .14, .06)                # toll reader beep
    a.noise(at('a1', .45), .4, .14)
    for k, f in (('j1', .4), ('a2', .4), ('j3', .5), ('a4', .4), ('a5', .6)): a.boing(at(k, f))
    a.ding(s('l1') + .1, .12); a.ding(s('q9') + .1, .14)
    for k in range(1, len(S)): a.ding(S[k] + .05, .035)
    E.voices(a)
    return a
