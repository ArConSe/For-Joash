import json, os, shutil, sys
H='/root'; sys.path.insert(0,H+'/eps'); from ep25_lines import LINES
K=[l[0] for l in LINES]; tl=json.load(open(H+'/ep25/page/timeline.json')); S,D=tl['START'],tl['DUR']; mp4=H+'/ep25/page/out/Balitang-Kulot-2026-sa-90-Segundo.mp4'
seg=lambda a,b:(round(S[K.index(a)]+(0 if a=='o1' else .14),2),round(S[K.index(b)]+D[K.index(b)],2)); SL=2.2
big=lambda b,kw:' '.join(f'<span class="{"kw" if w.strip("?!,").upper()==kw else "w"}">{w}</span>' for w in b.split())
C={'punchline':([seg('o1','o2'),seg('n8','j8')],'','','','Natawa ka ba o naiyak?','Isulat sa komento!'),
 'batas101':([seg('l1','l1')],'','','','Alam mo na?','I-share sa pamilya.'),
 'teaser':([seg('o1','o2'),seg('k2','k2')],'','','','Panoorin ang buong balita!','Balitang Kulot')}
for n,(cl,k,b,kw,q,note) in C.items():
    v,t=[],0
    for i,(x,y) in enumerate(cl):
        d=round(y-x,2); v.append(f'<video id="v{i}" class="clip" data-start="{round(t,2)}" data-duration="{d}" data-media-start="{x}" src="ep.mp4"></video>'); t+=d
    h=open(H+'/cuts/cut_tpl.html').read()
    for a,r in {'%VIDS%':'\n'.join(v),'%D%':round(t+SL,2),'%SEG%':round(t,2),'%SL%':SL,'%KICK%':k,'%BIG%':big(b,kw),'%Q%':q,'%NOTE%':note}.items(): h=h.replace(a,str(r))
    d=f'{H}/cuts/{n}'; os.makedirs(d,exist_ok=True); shutil.copy(mp4,d+'/ep.mp4'); shutil.copy(H+'/hf/node_modules/gsap/dist/gsap.min.js',d); open(d+'/index.html','w').write(h); json.dump({'name':n},open(d+'/hyperframes.json','w')); print(n,round(t+SL,1))

big2='<span class="kw">90</span> SEGUNDO'
d=H+'/cuts/cover'; os.makedirs(d,exist_ok=True); shutil.copy(mp4,d+'/ep.mp4')
h=open(H+'/cuts/cover_tpl.html').read()
for a,r in {'%AT%':round(S[0]+1.6,2),'%L1%':'ISANG TAON, ISANG PILA','%L2%':'NATAWA O NAIYAK?','%N%':25}.items(): h=h.replace(a,str(r))
open(d+'/index.html','w').write(h); json.dump({'name':'cover'},open(d+'/hyperframes.json','w'))
