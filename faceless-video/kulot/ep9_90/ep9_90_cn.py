# Balitang Kulot #9 "Diskarte o Sahod?" 90 s version: timing + sound (voices in /home/user/ep9_90/voice).
from cn_timing import *
import cn_timing; cn_timing.SPEEDUP = False   # natural pace (eps 1-4 voice settings)
V, SFX = '/home/user/ep9_90/voice', '/home/user/ep9_90/sfx'
LINES = [  # (key, who, lead, tail, line, min_dur)
    ('e1', 'narr', 0.9, 0.3, "Ito ang Balitang Kulot! Noche Buena sa apat na raan at dalawampu't pitong piso... kaya kaya?", 4.5),
    ('e2', 'tipid', 0.15, 0.3, 'Spaghetti, pandesal, de-lata at tubig. Kasya! Hindi sapilitan... pero magaling dumiskarte ang Pilipino!', 5),
    ('n1', 'narr', 0.2, 0.4, 'Ayon sa balita, halimbawa lang ito ng Palasyo, batay sa price guide ng DTI. Hindi raw ito ang itinakdang budget ng bawat pamilya.', 6),
    ('e3', 'juan', 0.15, 0.3, 'Sir, magaling po kami dumiskarte. Pero ang sahod po, kasya ba?', 3),
    ('t2', 'tipid', 0.15, 0.4, 'Iho, diskarte lang! Bawasan ang spaghetti... dagdagan ang tubig!', 3.5),
    ('r1', 'narr', 0.15, 0.3, 'Pero teka... magkano nga ba ang sahod?', 2.5),
    ('n2', 'narr', 0.2, 0.5, "Sa Metro Manila, pitong daan at limampu't limang piso ang minimum na sahod kada araw. Kaya ang apat na raan at dalawampu't pito... mahigit kalahati na ng isang araw na trabaho.", 8),
    ('e4', 'narr', 0.1, 0.4, 'Sagot ng isang grupo ng manggagawa: sahod na makabuhay, hindi payo. At ang bilyon-bilyon sa ASEAN? Sagot ng Palasyo: pang-buong taon iyon, at may audit.', 8),
    ('e5', 'juan', 0.15, 0.3, 'Sir, sa listahan po, kasya. Pero may upa, kuryente at pamasahe pa po.', 4),
    ('e6', 'tipid', 0.1, 0.6, 'Edi... diskarte ulit!', 2.2),
    ('e7', 'narr', 0.3, 0.2, 'Pero alam mo ba? Sa Saligang Batas, may karapatan ang manggagawa sa sahod na makabuhay.', 4),
    ('l2', 'narr', 0.1, 0.2, 'Ang minimum na sahod ay itinatakda ng Regional Wage Board ng bawat rehiyon.', 3),
    ('l3', 'narr', 0.1, 0.5, 'At kung kulang ang ibinabayad sa iyo, puwede kang tumawag sa DOLE Hotline isa, tatlo, apat, siyam.', 4),
    ('j9', 'juan', 0.2, 0.3, 'Kaya ngayong Pasko, sige po, diskarte kami. Pero sana, sahod na makabuhay din po.', 4),
    ('t9', 'tipid', 0.1, 0.5, 'Sige, iho... isusulat ko sa listahan!', 2.5),
    ('q9', 'narr', 0.3, 1.6, 'Magkano ang Noche Buena ninyo? Isulat sa komento!', 5.5)]
E = Ep(V, [(k + '_vc.wav', w, a, b, s, m) for k, w, a, b, s, m in LINES])
START, DUR, TOTAL, HAS_VO = E.START, E.DUR, E.TOTAL, E.HAS_VO

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = 0.5
    sting(a); a.tone(55, 0, S[1] - 0.2, .12 * m)
    a.music(S[1], S[5], .07 * m)
    for i in range(5): a.ding(S[1] + D[1] * (0.08 + i * 0.1), .1)          # a ding per grocery item
    a.tone(1200, S[1] + D[1] * .58, .25, .12, 'square', 1800)              # "kasya!" register
    a.ding(S[2] + 0.1, .1)                                                 # news card
    a.boing(S[4] + D[4] * .6)                                              # "+ tubig"
    a.noise(S[5], .3, .15); a.tone(90, S[5] + .05, .4, .3, 'sine', f_end=45)   # "pero teka" hit
    a.music(S[6], S[9], .06 * m, 'sad')
    a.ding(S[6] + D[6] * .5, .12)                                          # P427 bar
    for i in range(3): a.ding(S[8] + D[8] * (0.5 + i * 0.12), .12)          # upa, kuryente, pamasahe
    a.boing(S[9] + 0.15)
    a.music(S[10], S[13], .06 * m); a.ding(S[10] + 0.1, .12)              # ALAM MO BA? law card
    a.music(S[13], S[15], .07 * m); a.ding(S[14] + D[14] * .5, .1)
    a.music(S[15], TOTAL, .09 * m); a.ding(S[15] + 0.1)
    fx(a, SFX, 'timpani_hit', S[0] + 1.2, .45); fx(a, SFX, 'record_scratch', S[3], .4)
    fx(a, SFX, 'cash_register_open', S[1] + D[1] * .6, .3); fx(a, SFX, 'laugh_crowd', S[9] + D[9] * .6, .28)
    E.voices(a)
    return a
