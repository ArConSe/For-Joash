import json, os, shutil, sys
H='/root'; sys.path.insert(0,H+'/eps'); from ep24_lines import LINES
K=[l[0] for l in LINES]; tl=json.load(open(H+'/ep24/page/timeline.json')); S,D=tl['START'],tl['DUR']; mp4=H+'/ep24/page/out/Balitang-Kulot-Bagong-Taon-Lumang-Budget.mp4'
seg=lambda a,b:(round(S[K.index(a)],2),round(S[K.index(b)]+D[K.index(b)],2)); SL=2.2
big=lambda b,kw:' '.join(f'<span class="{"kw" if w.strip("?!,").upper()==kw else "w"}">{w}</span>' for w in b.split())
C={'punchline':([seg('o1','t0'),seg('j2','t2')],'','','','Ininit o bagong luto?','Isulat sa komento!'),
 'batas101':([seg('n2','n2'),seg('l1','l3')],'BATAS 101','PAG WALANG BAGONG BUDGET?','BUDGET','Alam mo na?','I-share sa pamilya.'),
 'teaser':([seg('j2','t2')],'','PAMILYAR ANG LASA?','LASA','Panoorin ang buong balita!','Balitang Kulot')}
for n,(cl,k,b,kw,q,note) in C.items():
    v,t=[],0
    for i,(x,y) in enumerate(cl):
        d=round(y-x,2); v.append(f'<video id="v{i}" class="clip" data-start="{round(t,2)}" data-duration="{d}" data-media-start="{x}" src="ep.mp4"></video><audio id="a{i}" data-start="{round(t,2)}" data-duration="{d}" data-media-start="{x}" data-volume="1" src="ep.mp4"></audio>'); t+=d
    h=open(H+'/cuts/cut_tpl.html').read()
    for a,r in {'%VIDS%':'\n'.join(v),'%D%':round(t+SL,2),'%SEG%':round(t,2),'%SL%':SL,'%KICK%':k,'%BIG%':big(b,kw),'%Q%':q,'%NOTE%':note}.items(): h=h.replace(a,str(r))
    d=f'{H}/cuts/{n}'; os.makedirs(d,exist_ok=True); shutil.copy(mp4,d+'/ep.mp4'); shutil.copy(H+'/hf/node_modules/gsap/dist/gsap.min.js',d); open(d+'/index.html','w').write(h); json.dump({'name':n},open(d+'/hyperframes.json','w')); print(n,round(t+SL,1))
