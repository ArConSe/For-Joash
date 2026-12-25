# mk.py NN : build epNN/page from pages/NN.js (body) using props2.js; KEYS come from the lines file
import sys,json,os,shutil,importlib,re
sys.path.insert(0,'/root/eps')
PETSA={43:'MARSO 2026',44:'MARSO 2026',45:'ABRIL 2026',47:'SETYEMBRE 2026',48:'DISYEMBRE 2026',49:'TAONG 2026',53:'DISYEMBRE 2026',58:'ABRIL 2026',60:'AGOSTO 2026',62:'NOBYEMBRE 2026',66:'HUNYO 2026',68:'SETYEMBRE 2026',71:'HULYO 2026',72:'OKTUBRE 2026',73:'AGOSTO 2026',74:'MARSO 2026',75:'ABRIL 2026',76:'AGOSTO 2026',80:'DISYEMBRE 2026'}  # old news: date on screen from frame 0 until n1
def petsa(n,b):
    if int(n) not in PETSA: return b
    w="for (const k of KEYS.slice(0, KEYS.indexOf('n1'))) { const f = S[k]; S[k] = (d, ...a) => { const r = f(d, ...a); const s = 'NOONG "+PETSA[int(n)]+"', w = d.textlength(s, F(46)) / 2 + 24; d.rounded_rectangle([540 - w, 354, 540 + w, 416], 12, RED, OUT, 5); text_c(d, [540, 385], s, F(46), WHITE, 0); return r; }; }\n"
    assert '\nrun({' in b; return b.replace('\nrun({','\n'+w+'run({',1)
for n in sys.argv[1:]:
    ep=importlib.import_module(f'ep{n}_lines'); K=[l[0] for l in ep.LINES]; p=f'/root/ep{n}/page'
    os.makedirs(p+'/style',exist_ok=True)
    shutil.copy('/root/ep26/page/epkit.js',p); shutil.copy('/root/cuts/props2.js',p+'/props.js')
    h=open('/root/ep26/page/index.html').read(); h=re.sub(r'<title>.*?</title>',f'<title>Balitang Kulot #{n} {ep.TITLE}</title>',h); open(p+'/index.html','w').write(h)
    b=open(f'/root/cuts/pages/{n}.js').read()
    open(p+'/main.js','w').write(f'// Balitang Kulot #{n} "{ep.TITLE}". Fictional cast only; nobody real is named or drawn.\n'+"import * as K from './epkit.js'; import * as P from './props.js';\nconst { run, law, endCard, YEL, GREEN, BLUE, charW, chip, stamp, text_c, shake, ease, lerp, F, WHITE, RED, DARK, OUT, clamp } = K, { src, hole, halfie, resibo, road, hat, calPage, head, wd, cu, paper, card, say, scene, lawShot, seat, hall, deskW, big, lines, chair, board, sheet, win, folk, sign, gifts, gift, parol, table, store, backhoe, cone, ghost, plate, sea, chips, pump, jeepney, coin, fit, spk, can, cctv, motor, trophy, tarp, phone, spin, passport, pc, booth, kotse, silya, puno, ospital, bote, info, act, ORANGE, PINK, C5, TAR } = P;\nconst KEYS = "+json.dumps(K)+";\n"+petsa(n,b))
