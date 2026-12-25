# Balitang Kulot #26: timing + sound. Lines in ep26_lines.py; voices in ~/ep26/voice.
import sys, os
sys.path.insert(0, os.path.expanduser('~/eps'))
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False
from ep26_lines import LINES
E = Ep(os.path.expanduser('~/ep26/voice'), [(k + '_vc.wav', w, a, b, s, m) for k, w, a, b, s, m in LINES])
TARGET = 90.0
print('natural length %.1f' % E.TOTAL)
E.DUR = [d + (TARGET - E.TOTAL) / len(E.DUR) for d in E.DUR]
E.START = [sum(E.DUR[:k]) for k in range(len(E.DUR))]; E.TOTAL = TARGET
START, DUR, TOTAL, HAS_VO = E.START, E.DUR, E.TOTAL, E.HAS_VO
I = {l[0]: k for k, l in enumerate(LINES)}

def horn(a, at, v=.08):
    a.tone(330, at, .16, v, 'saw', f_end=440); a.tone(440, at + .16, .4, v, 'saw', f_end=425)

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = .5; s = lambda k: S[I[k]]; at = lambda k, f: s(k) + D[I[k]] * f
    a.music(0, s('n1'), .08 * m); horn(a, 0); a.music(s('n1'), s('n3'), .065 * m); a.music(s('n3'), s('j2'), .055 * m, 'sad'); a.music(s('j2'), s('l1'), .08 * m)
    a.music(s('l1'), s('u4'), .05 * m); a.ding(s('l1') + .1, .12); a.music(s('u4'), TOTAL, .08 * m); a.ding(s('q9') + .1, .14)
    for k, f in (('o3', .35), ('u2', .5), ('j2', .5), ('u3', .45), ('j4', .4)): a.boing(s(k) + LINES[I[k]][2] + E.VLEN[I[k]] + .05)
    for k in ('n1', 'n4'): a.tone(70, s(k) + .2, 1.4, .06, 'saw', f_end=95)      # backhoe engine
    horn(a, s('u4') + .02, .05); a.noise(at('j4', .85), .35, .12)                 # candle blown out
    for k in range(1, len(S)): a.ding(S[k] + .05, .035)
    E.voices(a)
    return a
