# Timing + voices for the Caption News remakes (eps 1-3). Each beat: (voice file or None, who, lead, tail, line, min_dur).
# Scene length = lead + voice + tail (voice sped up 1.08x when over 6 s); lips and caption chunks come from the voice.
import os
from lib import *
import reel
SPEEDUP = True   # eps 1-4: lines over 6 s squeezed 1.08x; eps 5+ set False (natural pace)

class Ep:
    def __init__(self, vdir, beats):
        self.vdir, self.beats = vdir, beats
        self.VLEN, self.DUR = [0.0] * len(beats), []
        for k, (f, who, lead, tail, text, mind) in enumerate(beats):
            p = os.path.join(vdir, f) if f else None
            if p and os.path.exists(p):
                ln = Audio(60).voice(p, 0)[0]
                self.VLEN[k] = ln / (1.08 if ln > 6 and SPEEDUP else 1.0)
                self.DUR.append(max(mind, lead + self.VLEN[k] + tail))
            else:
                self.DUR.append(mind)
        self.START = [sum(self.DUR[:k]) for k in range(len(beats))]
        self.TOTAL = sum(self.DUR)
        self.HAS_VO = any(self.VLEN)

    def voices(self, a):
        for k, (f, who, lead, tail, text, mind) in enumerate(self.beats):
            if not self.VLEN[k]:
                if who and not self.HAS_VO:  # silent preview: fake talking + caption timing
                    st, du = self.START[k] + 0.6, self.DUR[k] - 1.1
                    if who != 'narr': fake_lips(who, st, du, seed=k)
                    reel.caption_track(text, st, du)
                continue
            st = self.START[k] + lead
            ln, tp = a.voice(os.path.join(self.vdir, f), st, 1.0, self.VLEN[k] + 0.01 if SPEEDUP else None, who=who)
            reel.caption_track(text, st, ln, who=who)
            print('%-10s scene %d: %.2f-%.2f s (tempo %.2f)' % (f, k + 1, st, st + ln, tp))

def sting(a):
    for k, f in enumerate([523, 659, 784, 1047, 784]): a.tone(f, k * .18, .3, .3, 'square')

def fx(a, folder, name, at, gain=0.4, max_dur=None):
    f = os.path.join(folder, name + '.wav')
    if os.path.exists(f): a.voice(f, at, gain, max_dur)
