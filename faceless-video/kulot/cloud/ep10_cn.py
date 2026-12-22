# Balitang Kulot #10 "Tulong o Karapatan?" 90 s: timing + sound (voices in /root/ep10/voice).
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False   # natural pace (voice standard)
V, SFX = '/root/ep10/voice', '/root/ep10/sfx'
LINES = [  # (key, who, lead, tail, line, min_dur)
    ('e1', 'narr', 0.9, 0.22, 'Ito ang Balitang Kulot! Doble ang pondo sa tulong-medikal... pero kanino ka pipila?', 0),
    ('e2', 'antok', 0.12, 0.22, 'Pila lang, mga kababayan! At ngumiti sa tarpulin ko!', 0),
    ('n1', 'narr', 0.12, 0.22, 'Ayon sa balita, sa bicam ng budget, umakyat sa apatnapung bilyong piso ang Medical Assistance Program. Halos doble ng sa Senado.', 0),
    ('e3', 'juan', 0.12, 0.22, 'Kongresista, may sakit po ang nanay ko. Pahingi po ng tulong.', 0),
    ('a2', 'antok', 0.12, 0.22, 'Siyempre, iho! Pero... sa harap ng kamera!', 0),
    ('r1', 'narr', 0.12, 0.22, 'Pero teka... bakit kailangan pang pumila?', 0),
    ('n2', 'narr', 0.12, 0.22, 'Pumuna ang isang senador: hindi nililimos ang ayuda. Karapatan ang kalusugan, hindi pabor ng pulitiko.', 0),
    ('n3', 'narr', 0.12, 0.22, 'Sabi naman ng iba, kailangan pa ito habang kulang pa ang Universal Health Care.', 0),
    ('e5', 'juan', 0.12, 0.22, 'Salamat po. Pero sa susunod na sakit, pipila ulit po ba ako?', 0),
    ('e6', 'antok', 0.12, 0.6, 'Oo naman! Para hindi mo ako makalimutan!', 0),
    ('e7', 'narr', 0.12, 0.22, 'Pero alam mo ba? Sa Universal Health Care Act, bawat Pilipino ay awtomatikong kasapi ng PhilHealth.', 0),
    ('l2', 'narr', 0.12, 0.22, 'Sa Saligang Batas, tungkulin ng Estado na protektahan ang karapatan sa kalusugan.', 0),
    ('l3', 'narr', 0.12, 0.22, 'At sa ospital ng DOH, social worker ang sumusuri, hindi pulitiko.', 0),
    ('j9', 'juan', 0.12, 0.22, 'Ah, karapatan po pala namin ito... hindi limos.', 0),
    ('t9', 'antok', 0.12, 0.22, 'Ha? Eh paano na ang tarpulin ko?', 0),
    ('q9', 'narr', 0.12, 1.9, 'Tulong ba o karapatan? Isulat sa komento!', 0)]
E = Ep(V, [(k + '_vc.wav', w, a, b, s, m) for k, w, a, b, s, m in LINES])
TARGET = 90.0   # JOash 22 Dec: exactly 1 min 30 s. Spread the spare time as short pauses after each line.
E.DUR = [d + (TARGET - E.TOTAL) / len(E.DUR) for d in E.DUR]
E.START = [sum(E.DUR[:k]) for k in range(len(E.DUR))]; E.TOTAL = TARGET
START, DUR, TOTAL, HAS_VO = E.START, E.DUR, E.TOTAL, E.HAS_VO

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = 0.5
    sting(a); a.tone(55, 0, S[1] - 0.2, .12 * m)
    a.music(S[1], S[5], .07 * m)
    for i in range(3): a.ding(S[1] + D[1] * (0.4 + i * 0.1), .1)          # cans pop in
    for i in range(4): a.ding(S[2] + D[2] * (0.1 + i * 0.14), .1)         # bars grow
    a.noise(S[4] + D[4] * .4, .08, .2); a.noise(S[4] + D[4] * .5, .08, .2)  # camera clicks
    a.noise(S[5], .3, .15); a.tone(90, S[5] + .05, .4, .3, 'sine', f_end=45)   # "pero teka" hit
    a.music(S[6], S[9], .06 * m, 'sad')
    a.ding(S[7] + D[7] * .5, .12)                                          # P11.44B chip
    a.boing(S[9] + 0.15)
    a.music(S[10], S[13], .06 * m); a.ding(S[10] + 0.1, .12)              # ALAM MO BA? law card
    a.music(S[13], S[15], .07 * m); a.boing(S[14] + D[14] * .5)            # tarp sags
    a.music(S[15], TOTAL, .09 * m); a.ding(S[15] + 0.1)
    fx(a, SFX, 'timpani_hit', S[0] + 1.2, .45); fx(a, SFX, 'record_scratch', S[5], .4)
    fx(a, SFX, 'laugh_crowd', S[9] + D[9] * .6, .28)
    E.voices(a)
    return a
