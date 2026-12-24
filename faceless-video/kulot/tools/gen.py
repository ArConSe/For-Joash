# gen.py NN : punchline, batas101, teaser, cover from epNN. Settings in CFG.
import json, os, shutil, sys, importlib
H='/root'; n0=int(sys.argv[1]); sys.path.insert(0,H+'/eps'); ep=importlib.import_module(f'ep{n0}_lines')
CFG={ # punch segs, batas segs, teaser segs, punch question, cover L1 (<=22), L2, cover frame offset
 26:([('n2','u2')],[('l1','l3')],[('o1','o3'),('u3','u3')],'Natawa ka ba o nainis?','ISANG TAON NA SA EDSA','AABOT BA SA IKALAWA?',1.0),
 27:([('a1','a2')],[('l1','l3')],[('o1','j1')],'Kulang din ba ang daliri mo?','SAPAT BA ANG DAGDAG?','BASTA WALANG PALYA',1.0),
 28:([('j2','a3')],[('l1','l3')],[('o1','o3'),('j4','a4')],'Natawa ka ba o nainis?','CEBU - CORDOVA','TULAY O BANGKA?',1.0),
 29:([('j3','t3')],[('l1','l3')],[('o1','o3'),('j1','t1')],'Natawa ka ba o naawa?','NAIWAN ANG BACKHOE','WALANG PROBINSIYA',1.0),
 30:([('j2','j4')],[('l1','l3')],[('o1','o3'),('j5','j5')],'Natawa ka ba o nagutom?','NAKAABANG LANG','PARANG PANGAKO',1.0),
 31:([('j3','a3')],[('l1','l1')],[('o1','o3'),('j2','a2')],'Natawa ka ba o nagulat?','HUWAG MONG UPUAN','MULTO SA LISTAHAN',1.0),
 32:([('k1','k2')],[('l1','l3')],[('o1','o3'),('j3','k4')],'Natawa ka ba o nainis?','NASAAN ANG PERA?','SULAT LANG, IHO!',1.0),
 33:([('j5','t6')],[('l1','l3')],[('o1','o3'),('j3','t3')],'Natawa ka ba o napagod?','HAGDAN O ESCALATOR?','IKAW ANG GAGALAW!',1.0)}
pu,ba,te,pq,L1,L2,off=CFG[n0]
name='Balitang-Kulot-'+ep.TITLE.replace(',','').replace(' ','-'); mp4=f'{H}/ep{n0}/page/out/{name}.mp4'
K=[l[0] for l in ep.LINES]; tl=json.load(open(f'{H}/ep{n0}/page/timeline.json')); S,D=tl['START'],tl['DUR']; SL=2.2
seg=lambda a,b:(round(S[K.index(a)]+(0 if a==K[0] else .14),2),round(S[K.index(b)]+D[K.index(b)],2))
C={'punchline':(pu,pq,'Isulat sa komento!'),'batas101':(ba,'Alam mo na?','I-share sa pamilya.'),'teaser':(te,'Panoorin ang buong balita!','Balitang Kulot')}
def out(d,h,nm):
    os.makedirs(d,exist_ok=True); shutil.copy(mp4,d+'/ep.mp4'); shutil.copy(H+'/hf/node_modules/gsap/dist/gsap.min.js',d); open(d+'/index.html','w').write(h); json.dump({'name':nm},open(d+'/hyperframes.json','w'))
for n,(cl,q,note) in C.items():
    v,t=[],0
    for i,(x,y) in enumerate(seg(*c) for c in cl):
        d=round(y-x,2); v.append(f'<video id="v{i}" class="clip" data-start="{round(t,2)}" data-duration="{d}" data-media-start="{x}" src="ep.mp4"></video>'); t+=d
    h=open(H+'/cuts/cut_tpl.html').read()
    for a,r in {'%VIDS%':'\n'.join(v),'%D%':round(t+SL,2),'%SEG%':round(t,2),'%SL%':SL,'%KICK%':'','%BIG%':'','%Q%':q,'%NOTE%':note}.items(): h=h.replace(a,str(r))
    out(f'{H}/cuts/{n}',h,n); print(n,round(t+SL,1))
h=open(H+'/cuts/cover_tpl.html').read()
for a,r in {'%AT%':round(S[0]+off,2),'%L1%':L1,'%L2%':L2,'%N%':n0}.items(): h=h.replace(a,str(r))
out(H+'/cuts/cover',h,'cover')
