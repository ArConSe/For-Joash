# mk.py NN : build epNN/page from pages/NN.js (body) using props2.js; KEYS come from the lines file
import sys,json,os,shutil,importlib,re
sys.path.insert(0,'/root/eps')
for n in sys.argv[1:]:
    ep=importlib.import_module(f'ep{n}_lines'); K=[l[0] for l in ep.LINES]; p=f'/root/ep{n}/page'
    os.makedirs(p+'/style',exist_ok=True)
    shutil.copy('/root/ep26/page/epkit.js',p); shutil.copy('/root/cuts/props2.js',p+'/props.js')
    h=open('/root/ep26/page/index.html').read(); h=re.sub(r'<title>.*?</title>',f'<title>Balitang Kulot #{n} {ep.TITLE}</title>',h); open(p+'/index.html','w').write(h)
    b=open(f'/root/cuts/pages/{n}.js').read()
    open(p+'/main.js','w').write(f'// Balitang Kulot #{n} "{ep.TITLE}". Fictional cast only; nobody real is named or drawn.\n'+"import * as K from './epkit.js'; import * as P from './props.js';\nconst { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;\nconst KEYS = "+json.dumps(K)+";\n"+b)
