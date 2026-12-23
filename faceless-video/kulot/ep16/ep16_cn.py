# Balitang Kulot #16 "Nasaan ang Listahan?" 90 s: timing + sound (VoxCPM2 voices in /home/user/ep16/raw).
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False   # natural pace (voice standard)
V, SFX = '/home/user/ep16/raw', '/home/user/ep16/sfx'
LINES = [  # (key, who, lead, tail, line, min_dur)
    ('e2', 'antok', 0.05, 0.15, "Maligayang Pasko! Apatnapu't dalawang bilyong regalo... pero bawal buksan!", 0),
    ('e3', 'juan', 0.08, 0.15, "Kongresista, pera po ng bayan 'yan! Ano po ang laman?", 0),
    ('a2', 'antok', 0.08, 0.3, "Ay, iho! Sorpresa nga, eh!", 0),
    ('e1', 'narr', 0.3, 0.22, "Ito ang Balitang Kulot! Naratipikahan na ang budget, kasama ang apatnapu't dalawang bilyong ibinalik ng bicam sa DPWH.", 0),
    ('e5', 'juan', 0.12, 0.15, "Eh di ipakita na po ang listahan!", 0),
    ('e6', 'antok', 0.12, 0.6, "Iho, kung ipapakita ko ang listahan... hindi na sorpresa!", 0),
    ('q1', 'narr', 0.12, 0.4, "Ikaw: sorpresa o listahan?", 0),
    ('r1', 'narr', 0.12, 0.22, "Pero teka... ano ba talaga ang nangyari?", 0),
    ('n2', 'narr', 0.12, 0.22, "Sabi ng isang kongresista ng oposisyon: walang listahan ng proyekto o lokasyon. Ipagpaliban daw muna ang ratipikasyon.", 0),
    ('n3', 'narr', 0.12, 0.22, "Sabi naman ng Kamara, nasuri na raw ito ng DPWH, at may dokumento sa kanilang website.", 0),
    ('j5', 'juan', 0.12, 0.15, "Kongresista, may dokumento raw po sa website!", 0),
    ('t5', 'antok', 0.08, 0.5, "Ha?! Sino'ng sumilip sa regalo ko?!", 0),
    ('e7', 'narr', 0.12, 0.22, "Pero alam mo ba? Noong 2013, idineklara ng Korte Suprema na labag sa Saligang Batas ang pork barrel na mambabatas ang pumipili ng proyekto matapos maipasa ang budget.", 0),
    ('l2', 'narr', 0.12, 0.3, "Karapatan mo ring malaman ang impormasyong may kinalaman sa publiko.", 0),
    ('j9', 'juan', 0.12, 0.2, "Karapatan ko pala ang listahan... hindi lang ang kahon!", 0),
    ('t9', 'antok', 0.1, 0.3, "Ha? Eh paano na ang sorpresa ko?", 0),
    ('q9', 'narr', 0.12, 1.9, "Sorpresa o listahan? Isulat sa komento!", 0)]
E = Ep(V, [(k + '_vc.wav', w, a, b, s, m) for k, w, a, b, s, m in LINES])
TARGET = 90.0   # JOash 22 Dec: exactly 1 min 30 s. Spread spare time as short pauses after each line.
E.DUR = [d + (TARGET - E.TOTAL) / len(E.DUR) for d in E.DUR]
E.START = [sum(E.DUR[:k]) for k in range(len(E.DUR))]; E.TOTAL = TARGET
START, DUR, TOTAL, HAS_VO = E.START, E.DUR, E.TOTAL, E.HAS_VO

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = 0.5
    a.music(0, S[3], .07 * m)                                             # bright bed from frame 0 (no sting first)
    for i in range(4): a.ding(S[0] + 0.3 + i * 0.35, .08)                 # box rattles
    a.noise(S[2] + D[2] * .3, .08, .25); a.boing(S[2] + D[2] * .35)       # hand slap
    sting(a); a.music(S[3], S[7], .07 * m)                                 # logo sting after the joke
    for i in range(2): a.ding(S[3] + D[3] * (0.2 + i * 0.2), .1)          # bars grow
    a.boing(S[5] + D[5] * .5)                                              # punchline
    a.ding(S[6] + .1, .12)
    a.noise(S[7], .3, .15); a.tone(90, S[7] + .05, .4, .3, 'sine', f_end=45)   # "pero teka" hit
    a.music(S[8], S[10], .06 * m, 'sad')
    a.music(S[10], S[12], .07 * m); a.boing(S[11] + D[11] * .4)
    a.music(S[12], S[14], .06 * m); a.ding(S[12] + 0.1, .12)               # ALAM MO BA?
    a.music(S[14], S[16], .07 * m); a.ding(S[14] + D[14] * .4); a.boing(S[15] + D[15] * .5)
    a.music(S[16], TOTAL, .09 * m); a.ding(S[16] + 0.1)
    fx(a, SFX, 'record_scratch', S[7], .4); fx(a, SFX, 'laugh_crowd', S[5] + D[5] * .6, .28)
    E.voices(a)
    return a
