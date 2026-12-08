# Balitang Kulot #9 "Diskarte o Sahod?": timing + sound (voices in /home/user/ep9/voice).
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False   # natural pace (eps 1-4 voice settings)
V, SFX = '/home/user/ep9/voice', '/home/user/ep9/sfx'
E = Ep(V, [
    ('e1_vc.wav', 'narr', 0.9, 0.3, 'Ito ang Balitang Kulot! Noche Buena sa halagang apat na raan at dalawampu\'t pitong piso... kaya kaya?', 4.5),
    ('e2_vc.wav', 'tipid', 0.15, 0.3, 'Spaghetti, pandesal, de-lata at tubig. Kasya pa ang pamasahe! Hindi sapilitan, ha... pero magaling dumiskarte ang Pilipino!', 5),
    ('e3_vc.wav', 'juan', 0.15, 0.3, 'Sir, magaling po kami dumiskarte. Pero ang sahod po namin... kasya ba?', 3),
    ('e4_vc.wav', 'narr', 0.1, 0.4, 'Sagot ng isang grupo ng manggagawa sa BPO: sahod na makabuhay ang kailangan, hindi payo. Itinuro pa nila ang halos dalawampu\'t tatlong bilyong piso para sa ASEAN. Sabi naman ng Palasyo: pang-buong taon iyon, at bukas sa audit.', 8),
    ('e5_vc.wav', 'juan', 0.15, 0.3, 'Sir, sa listahan po, kasya. Pero sa totoong buhay, may upa, kuryente at pamasahe pa po.', 4),
    ('e6_vc.wav', 'tipid', 0.1, 0.5, 'Edi... diskarte ulit!', 2),
    ('e7_vc.wav', 'narr', 0.3, 0.5, 'Alam mo ba? Ayon sa Saligang Batas, may karapatan ang bawat manggagawa sa sahod na makabuhay.', 5),
    ('e8_vc.wav', 'narr', 0.2, 0.8, 'Ikaw, magkano ang Noche Buena ninyo ngayong taon? Isulat sa komento!', 3.5),
    (None, None, 0, 0, '', 5)])
START, DUR, TOTAL, HAS_VO = E.START, E.DUR, E.TOTAL, E.HAS_VO

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = 0.5
    sting(a); a.tone(55, 0, S[1] - 0.2, .12 * m)
    a.music(S[1], S[3], .07 * m)
    for i in range(5): a.ding(S[1] + D[1] * (0.08 + i * 0.1), .1)          # a ding per grocery item
    a.tone(1200, S[1] + D[1] * .58, .25, .12, 'square', 1800)              # "kasya!" register
    a.music(S[3], S[5], .06 * m, 'sad')
    for i in range(3): a.ding(S[4] + D[4] * (0.5 + i * 0.12), .12)          # upa, kuryente, pamasahe
    a.boing(S[5] + 0.15)
    a.music(S[6], S[7], .06 * m); a.ding(S[6] + 0.1, .12)                 # ALAM MO BA? law card
    a.music(S[7], TOTAL, .09 * m); a.ding(S[7] + 0.1)
    fx(a, SFX, 'timpani_hit', S[0] + 1.2, .45); fx(a, SFX, 'record_scratch', S[2], .4)
    fx(a, SFX, 'cash_register_open', S[1] + D[1] * .6, .3); fx(a, SFX, 'laugh_crowd', S[5] + D[5] * .6, .28)
    E.voices(a)
    return a
