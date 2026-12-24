# Balitang Kulot #29: timing + sound. Lines in ep29_lines.py; voices in ~/ep29/voice.
import sys, os
sys.path.insert(0, os.path.expanduser('~/eps'))
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False
from ep29_lines import LINES
E = Ep(os.path.expanduser('~/ep29/voice'), [(k + '_vc.wav', w, a, b, s, m) for k, w, a, b, s, m in LINES])
TARGET = 90.0
print('natural length %.1f' % E.TOTAL)
E.DUR = [d + (TARGET - E.TOTAL) / len(E.DUR) for d in E.DUR]
E.START = [sum(E.DUR[:k]) for k in range(len(E.DUR))]; E.TOTAL = TARGET
START, DUR, TOTAL, HAS_VO = E.START, E.DUR, E.TOTAL, E.HAS_VO
I = {l[0]: k for k, l in enumerate(LINES)}

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = .5; s = lambda k: S[I[k]]; at = lambda k, f: s(k) + D[I[k]] * f
    a.music(0, s('n1'), .08 * m); a.music(s('n1'), s('j1'), .06 * m); a.music(s('j1'), s('n2'), .08 * m); a.music(s('n2'), s('j3'), .055 * m); a.music(s('j3'), s('l1'), .07 * m); a.music(s('l1'), s('t4'), .05 * m); a.music(s('t4'), TOTAL, .08 * m)
    a.tone(70, s('n1') + .2, 1.4, .06, 'saw', f_end=95)
    for i in range(4):
        if at('t3', .72) + i * .42 < s('l1') - .2: a.tone(1000, at('t3', .72) + i * .42, .2, .09)   # reverse beeper
    for k, f in (('t1', .5), ('t2', .4), ('t4', .5), ('t5', .5), ('j5', .3)): a.boing(at(k, f))
    a.ding(s('l1') + .1, .12); a.ding(s('q9') + .1, .14)
    for k in range(1, len(S)): a.ding(S[k] + .05, .035)
    E.voices(a)
    return a
