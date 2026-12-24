# W(...) writes pages/NN.js from compact specs (see 58-62 for examples)
import json,sys,importlib
sys.path.insert(0,'/root/eps')
BG={'juan':'warm','narr':'navy','tipid':'green','don':'red','antok':'green','itay':'green','usok':'green','tsuper':'green','kulot':'green','biro':'red','ambag':'red','nars':'green'}
def W(n,topic,law,ref,shots,kw,end,src,ask,bg={},fl=()):
    L=importlib.import_module(f'ep{n}_lines').LINES
    b={l[0]:BG[l[1]] for l in L}; b.update(q9='green',o1='sky'); b.update(bg)
    f=['o2','o3']+[l[0] for l in L if l[1]=='narr']+list(fl); f=[k for i,k in enumerate(f) if k not in f[:i]]
    miss=[l[0] for l in L if l[0] not in('l1','q9') and f'\n  {l[0]}:' not in '\n'+shots]; assert not miss,(n,miss)
    j=lambda x:json.dumps(x,ensure_ascii=False)
    open(f'/root/cuts/pages/{n}.js','w').write(f"const lawFn = law({j(law)}, {j(ref)});\nconst S = {{\n"+shots.strip('\n')+f"\n  _law: lawShot(lawFn),\n  q9: endCard('ANG TOTOONG BALITA', {j(end)}, {j(src)}, {j(ask)}) }};\nrun({{ KEYS, topic: {j(topic)}, hookTxt: ['', '', ''], KW: {j(kw.split())},\n  bgs: {j(b)}, flashes: {j(f)}, shots: S }});\n")
