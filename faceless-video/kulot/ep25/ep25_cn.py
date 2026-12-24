# Balitang Kulot #25: timing + sound. Lines in ep25_lines.py; voices in ~/ep25/voice.
import sys, os
sys.path.insert(0, os.path.expanduser('~/eps'))
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False
from ep25_lines import LINES
E = Ep(os.path.expanduser('~/ep25/voice'), [(k + '_vc.wav', w, a, b, s, m) for k, w, a, b, s, m in LINES])
TARGET = 90.0
print('natural length %.1f' % E.TOTAL)
E.DUR = [d + (TARGET - E.TOTAL) / len(E.DUR) for d in E.DUR]
E.START = [sum(E.DUR[:k]) for k in range(len(E.DUR))]; E.TOTAL = TARGET
START, DUR, TOTAL, HAS_VO = E.START, E.DUR, E.TOTAL, E.HAS_VO
I = {l[0]: k for k, l in enumerate(LINES)}

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = .5; s = lambda k: S[I[k]]; at = lambda k, f: s(k) + D[I[k]] * f
    a.music(0, s('n3'), .075 * m); a.music(s('n3'), s('n6'), .065 * m)
    a.noise(at('n5', .5), .3, .13)
    a.music(s('n6'), s('l1'), .075 * m)
    a.music(s('l1'), s('q9'), .05 * m); a.ding(s('l1') + .1, .12); a.music(s('q9'), TOTAL, .08 * m); a.ding(s('q9') + .1, .14)
    for k, f in (('j1', .4), ('k2', .45), ('j6', .45), ('j8', .5), ('k9', .6), ('j12', .35)): a.boing(at(k, f))
    for i in range(8): a.noise(at('n5', .5) + i * .24, .05, .1)                              # running steps
    a.tone(300, at('n9', .3), D[I['n9']] * .5, .05, 'sine', f_end=700)
    for k in ('n1', 'n3', 'n5', 'n6', 'n8', 'n9', 'j12'): a.noise(s(k) + .05, .12, .07)   # calendar page
    for k in range(1, len(S)): a.ding(S[k] + .05, .035)
    E.voices(a)
    return a
