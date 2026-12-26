# Balitang Kulot #24: timing + sound. Lines in ep24_lines.py; voices in ~/ep24/voice.
import sys, os
sys.path.insert(0, os.path.expanduser('~/eps'))
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False
from ep24_lines import LINES
V = os.path.expanduser('~/ep24/voice')
E = Ep(V, [(k + '_vc.wav', w, a, b, s, m) for k, w, a, b, s, m in LINES])
TARGET = 90.0
print('natural length %.1f' % E.TOTAL)
E.DUR = [d + (TARGET - E.TOTAL) / len(E.DUR) for d in E.DUR]
E.START = [sum(E.DUR[:k]) for k in range(len(E.DUR))]; E.TOTAL = TARGET
START, DUR, TOTAL, HAS_VO = E.START, E.DUR, E.TOTAL, E.HAS_VO
I = {l[0]: k for k, l in enumerate(LINES)}

def horn(a, at, v=.09):                       # code-made torotot
    a.tone(330, at, .16, v, 'saw', f_end=440); a.tone(440, at + .16, .4, v, 'saw', f_end=425)
def pops(a, at, n=5):
    for i in range(n): a.noise(at + i * .13, .1, .12)

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = .5; s = lambda k: S[I[k]]
    a.music(0, s('n1'), .08 * m); horn(a, 0); pops(a, s('o2')); a.boing(s('t0') + D[I['t0']] * .4)
    a.music(s('n1'), s('r1'), .06 * m); a.boing(s('t1') + D[I['t1']] * .5)
    r = s('r1') + D[I['r1']] * .45; a.noise(r, .3, .15); a.tone(90, r, .4, .3, 'sine', f_end=45)
    a.music(s('n3'), s('j2'), .055 * m, 'sad')
    a.music(s('j2'), s('l1'), .075 * m); horn(a, s('t2') + D[I['t2']] - .7); a.boing(s('t2') + D[I['t2']] * .3)
    a.music(s('l1'), s('j3'), .055 * m); a.ding(s('l1') + .1, .12)
    a.music(s('j3'), TOTAL, .08 * m); a.ding(s('q9') + .1, .15); horn(a, TOTAL - 1.5); pops(a, TOTAL - 1.1, 6)
    for k in range(1, len(S)): a.ding(S[k] + .05, .04)
    E.voices(a)
    return a
