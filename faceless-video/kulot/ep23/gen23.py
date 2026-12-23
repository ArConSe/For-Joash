import json, os, re, sys
H=os.path.expanduser('~'); sys.path.insert(0,H+'/eps')
from ep23_lines import LINES
K=[l[0] for l in LINES]; tl=json.load(open(H+'/ep22/page/timeline.json')); S,D=tl['START'],tl['DUR']
T=open('/mnt/project-files/balitang-kulot/hooks/cuts/cut_tpl.html').read().replace('https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js','gsap.min.js').replace('rgba(0,0,0,.5)','rgba(0,0,0,.12)').replace('width:1080px;height:1920px;object-fit:cover}','width:1080px;height:1920px;object-fit:cover}')
SL=2.2
CUTS={'punchline':([('j1','k1'),('j2','k2')],'Bakasyon ngayong Pasko','MAY BAYAD ANG BANGKA!','BANGKA','Sa bahay o sa bakasyon?','Isulat sa komento!'),
 'batas101':([('l1','l3')],'BATAS 101: alam mo ba?','PAANO BINABASA ANG SURVEY?','SURVEY','Alam mo na?','I-share sa pamilya.'),
 'teaser':([('o1','o2'),('j2','k2')],'','BAKASYON? SA SALA!','SALA','Panoorin ang buong balita!','Balitang Kulot: Pasko sa Sala')}
for n,(cl,kick,big,kw,q,note) in CUTS.items():
    v,t=[],0
    for i,(a,b) in enumerate(cl):
        a,b=K.index(a),K.index(b); s=S[a]; d=round(S[b]+D[b]-s,2)
        for tag,x in (('video','muted playsinline'),('audio','data-volume="1"')):
            v.append(f'<{tag} id="{tag[0]}{i}" class="clip" {x} data-track-index="{0 if tag=="video" else 5}" data-start="{round(t,2)}" data-duration="{d}" data-media-start="{round(s,2)}" src="ep.mp4"></{tag}>')
        t+=d
    bl=' '.join(f'<span class="kw">{w}</span>' if re.sub(r'\W','',w)==kw else w for w in big.split())
    h=T
    for a,b in {'%VIDS%':'\n'.join(v),'%D%':str(round(t+SL,2)),'%SEG%':str(round(t,2)),'%SL%':str(SL),'%KICK%':kick,'%BIG%':bl,'%Q%':q,'%NOTE%':note}.items(): h=h.replace(a,b)
    h=h.replace('</style>','#dim,#hook{display:none!important}</style>')  # the episode text already works as the hook
    d=f'{H}/hf/{n}'; os.makedirs(d,exist_ok=True)
    open(d+'/index.html','w').write(h); json.dump({'name':'kulot-'+n},open(d+'/hyperframes.json','w'))
    for src,dst in ((H+'/ep22/page/out/ep23_pasko_sa_sala.mp4','ep.mp4'),(H+'/hf/node_modules/gsap/dist/gsap.min.js','gsap.min.js')):
        os.system(f'cp "{src}" "{d}/{dst}"')
    print(n,round(t+SL,1))
