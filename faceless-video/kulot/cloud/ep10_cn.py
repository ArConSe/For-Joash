# Balitang Kulot #10 "Tulong o Karapatan?" 90 s: timing + sound (voices in /root/ep10/voice).
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False   # natural pace (voice standard)
V, SFX = '/root/ep10/voice', '/root/ep10/sfx'
LINES = [  # (key, who, lead, tail, line, min_dur)
    ('e1', 'narr', 0.9, 0.3, 'Ito ang Balitang Kulot! Doble ang pondo sa tulong-medikal... pero kanino ka pipila?', 4.5),
    ('e2', 'antok', 0.15, 0.3, 'Pila lang, mga kababayan! At ngumiti sa tarpulin ko!', 3.5),
    ('n1', 'narr', 0.2, 0.4, 'Ayon sa balita, sa bicam ng budget, umakyat sa apatnapung bilyong piso ang Medical Assistance Program. Halos doble ng sa Senado.', 6),
    ('e3', 'juan', 0.15, 0.3, 'Kongresista, may sakit po ang nanay ko. Pahingi po ng tulong.', 3),
    ('a2', 'antok', 0.15, 0.4, 'Siyempre, iho! Pero... sa harap ng kamera!', 3),
    ('r1', 'narr', 0.15, 0.3, 'Pero teka... bakit kailangan pang pumila?', 2.5),
    ('n2', 'narr', 0.2, 0.5, 'Pumuna ang isang senador: hindi nililimos ang ayuda. Karapatan ang kalusugan, hindi pabor ng pulitiko.', 6),
    ('n3', 'narr', 0.1, 0.4, 'Sabi naman ng iba, kailangan pa ito habang kulang pa ang Universal Health Care.', 5),
    ('e5', 'juan', 0.15, 0.3, 'Salamat po. Pero sa susunod na sakit, pipila ulit po ba kami?', 4),
    ('e6', 'antok', 0.1, 1.1, 'Oo naman, iho! Para hindi mo ako makalimutan!', 2.5),
    ('e7', 'narr', 0.3, 0.2, 'Pero alam mo ba? Sa Universal Health Care Act, bawat Pilipino ay awtomatikong kasapi ng PhilHealth.', 4),
    ('l2', 'narr', 0.1, 0.2, 'Sa Saligang Batas, tungkulin ng Estado na protektahan ang karapatan sa kalusugan.', 3),
    ('l3', 'narr', 0.1, 0.5, 'At sa ospital ng DOH, social worker ang sumusuri, hindi pulitiko.', 3),
    ('j9', 'juan', 0.2, 0.3, 'Ah, karapatan po pala namin ito... hindi limos.', 3),
    ('t9', 'antok', 0.1, 0.5, 'Ha? Eh paano na ang tarpulin ko?', 2.5),
    ('q9', 'narr', 0.3, 2.4, 'Tulong ba o karapatan? Isulat sa komento!', 5.5)]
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
