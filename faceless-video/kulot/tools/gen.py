# gen.py NN : punchline, batas101, teaser, cover from epNN. Settings in CFG.
import json, os, shutil, sys, importlib
H='/root'; n0=int(sys.argv[1]); sys.path.insert(0,H+'/eps'); ep=importlib.import_module(f'ep{n0}_lines')
CFG={
 21:([('j2','k2')],[('l1','l3')],[('o1','o2'),('j1','k1')],'Natawa ka ba o nainis?','KAILANGAN BA','NG PASAPORTE?',1.0),
 22:([('j2','t2')],[('l1','l3')],[('o1','o2'),('j4','t3')],'Natawa ka ba o nabasa?','NASAAN ANG PILA?','NASA BUBONG NA!',1.0),
 24:([('j2','t2')],[('l1','l3')],[('o1','t0'),('j1','t1')],'Natawa ka ba o nagutom?','MAS MASARAP DAW','ANG ININIT!',1.0), # punch segs, batas segs, teaser segs, punch question, cover L1 (<=22), L2, cover frame offset
 25:([('o1','o2'),('n8','j8')],[('l1','l1')],[('o1','o2'),('k2','k2')],'Natawa ka ba o naiyak?','ISANG TAON, ISANG PILA','NATAWA O NAIYAK?',1.6),
 26:([('n2','u2')],[('l1','l3')],[('o1','o3'),('u3','u3')],'Natawa ka ba o nainis?','ISANG TAON NA SA EDSA','AABOT BA SA IKALAWA?',1.0),
 27:([('a1','a2')],[('l1','l3')],[('o1','j1')],'Kulang din ba ang daliri mo?','SAPAT BA ANG DAGDAG?','BASTA WALANG PALYA',1.0),
 28:([('j2','a3')],[('l1','l3')],[('o1','o3'),('j4','a4')],'Natawa ka ba o nainis?','CEBU - CORDOVA','TULAY O BANGKA?',1.0),
 29:([('j3','t3')],[('l1','l3')],[('o1','o3'),('j1','t1')],'Natawa ka ba o naawa?','NAIWAN ANG BACKHOE','WALANG PROBINSIYA',1.0),
 30:([('j2','j4')],[('l1','l3')],[('o1','o3'),('j5','j5')],'Natawa ka ba o nagutom?','NAKAABANG LANG','PARANG PANGAKO',1.0),
 31:([('j3','a3')],[('l1','l1')],[('o1','o3'),('j2','a2')],'Natawa ka ba o nagulat?','HUWAG MONG UPUAN','MULTO SA LISTAHAN',1.0),
 32:([('k1','k2')],[('l1','l3')],[('o1','o3'),('j3','k4')],'Natawa ka ba o nainis?','NASAAN ANG PERA?','SULAT LANG, IHO!',1.0),
 33:([('j5','t6')],[('l1','l3')],[('o1','o3'),('j3','t3')],'Natawa ka ba o napagod?','HAGDAN O ESCALATOR?','IKAW ANG GAGALAW!',1.0),
 34:([('k2','j3')],[('l1','l1')],[('o1','o3'),('j4','k5')],'Natawa ka ba o nahulog?','KAMBING ANG NAUNA','KALAHATING TULAY',1.0),
 35:([('j4','u6')],[('l1','l1')],[('o1','o3'),('u3','u4')],'Natawa ka ba o nainis?','AKIN NA ANG TELEPONO','NASANAY ANG KAMAY',1.0),
 36:([('j2','a3')],[('l1','l1')],[('o1','o3'),('j4','a4')],'Natawa ka ba o napagod?','P25 MILYONG MESA','REKLAMO SA PERMIT',1.0),
 37:([('j2','b3')],[('l1','l3')],[('o1','o3'),('j4','b4')],'Natawa ka ba o nainis?','KALTAS SA SAHOD?','SANDALI... TAKBO!',1.0),
 38:([('j4','j5')],[('l1','l1')],[('o1','o3'),('j1','b1')],'Natawa ka ba o natakot kay Nanay?','AKO! HINDI, AKO!','SINO ANG UUPO?',1.0),
 39:([('j3','j4')],[('l1','l1')],[('o1','o3'),('j2','t2')],'Natawa ka ba o nagutom?','PASKONG MAY PALUGIT','AMUYIN MO MUNA!',1.0),
 40:([('j1','j2')],[('l1','l1')],[('o1','o3'),('j3','a2')],'Natawa ka ba o nalito?','DEPENDE ANG SAGOT','GUMAGALAW NA BILANG',1.0),
 41:([('j1','b2')],[('l1','l1')],[('o1','o3'),('j4','b4')],'Natawa ka ba o natamaan?','32 KOMITE, KULANG','PANGKATANG GAWAIN',1.0),
 42:([('j3', 't4')],[('l1','l1')],[('o1','o3'),('t3', 't3')],'Natawa ka ba o nahilo?','SENADO NA TELESERYE','MAY KONTRABIDA NA!',1.0),
 43:([('j2', 'p2')],[('l1','l1')],[('o1','o3'),('j4', 'j5')],'Natawa ka ba o nainggit?','4 NA ARAW ANG PASOK','LIMANG ARAW ANG PILA',1.0),
 44:([('p1', 'p2')],[('l1','l1')],[('o1','o3'),('j1', 'u1')],'Natawa ka ba o nagtipid?','EMERHENSIYA!','ENERO PA AKO GANIYAN',1.0),
 45:([('j2', 'u2')],[('l1','l1')],[('o1','o3'),('j1', 'u1')],'Natawa ka ba o naubusan?','P10 NA BAWAS SA KRUDO','HANGGANG KANTO LANG',1.0),
 46:([('j3', 'p2')],[('l1','l1')],[('o1','o3'),('j1', 'p1')],'Natawa ka ba o nainis?','NASAAN ANG UMENTO?','NASA KORTE, IHO!',1.0),
 47:([('t1', 't2')],[('l1','l1')],[('o1','o3'),('j1', 'u1')],'Natawa ka ba o napagod?','P14 NA ANG PASAHE','NASAAN ANG DYIP?',1.0),
 48:([('j1', 'p1')],[('l1','l1')],[('o1','o3'),('j4', 'j5')],'Natawa ka ba o nanghina?','BAGONG REKORD NG PISO','PABABA NGA LANG',1.0),
 49:([('j2', 'u2')],[('l1','l1')],[('o1','o3'),('j3', 'u3')],'Natawa ka ba o naubos?','TAON NG GASOLINA','UMAANDAR ANG METRO',1.0),
 51:([('j2', 'j3')],[('l1','l1')],[('o1','o3'),('j1', 'k1')],'Natawa ka ba o nainis?','WALANG HALALAN?','KAP HANGGANG 2028',1.0),
 52:([('j2', 'j3')],[('l1','l1')],[('o1','o3'),('j1', 'd1')],'Natawa ka ba o nabingi?','KANINO ANG ISPIKER?','MAY PANGALAN KO!',1.0),
 53:([('j4', 'j5')],[('l1','l1')],[('o1','o3'),('j1', 'a1')],'Natawa ka ba o nagutom?','ISANG LATA NG KARNE','TATLONG PIRMA MUNA',1.0),
 54:([('j2', 'k3')],[('l1','l1')],[('o1','o3'),('j1', 'k1')],'Natawa ka ba o natakot?','MAY NANININGIL, KAP!','PATAYIN ANG ILAW!',1.0),
 55:([('j2', 'k4')],[('l1','l1')],[('o1','o3'),('j5', 'k5')],'Natawa ka ba o nainis?','WALA NANG MUKHA','MAY PAUNAWA NAMAN',1.0),
 56:([('j5', 'k5')],[('l1','l1')],[('o1','o3'),('j3', 'k3')],'Natawa ka ba o pumalakpak?','PARANGAL PARA KAY KAP','SIYA RIN ANG HURADO',1.0),
 58:([('j2','p2')],[('l1','l1')],[('o1','o3'),('j1','p1')],'Natawa ka ba o napa-load?','NAUBUSAN NG LOAD','UMIIKOT LANG PO',1.0),
 59:([('j2','j3')],[('l1','l1')],[('o1','o3'),('j1','p1')],'Natawa ka ba o nagulat?','ASUL NA PASAPORTE','KANINONG BANSA?',1.0),
 60:([('j2','j3')],[('l1','l1')],[('o1','o3'),('j1','a1')],'Natawa ka ba o nainis?','DALAWA ANG SISTEMA','LUMA ANG GAMIT',1.0),
 61:([('j1','u1')],[('l1','l1')],[('o1','o3'),('j4','u4')],'Natawa ka ba o naipit?','WALA NANG HARANG','WALA NA RING LOAD',1.0),
 62:([('u1','p2')],[('l1','l1')],[('o1','o3'),('j1','p1')],'Natawa ka ba o nainis?','NASAAN ANG BAYAD?','NASA TRAPIK PA',1.0),
 63:([('j3','p1')],[('l1','l1')],[('o1','o3'),('n5','u3')],'Natawa ka ba o naipit?','EDSA ANG PELIKULA','WALANG MAIKLI',1.0),
 65:([('j2','d2')],[('l1','l1')],[('o1','o3'),('j1','d1')],'Natawa ka ba o nainis?','BAWAL ANG DINASTIYA','PABOR ANG PAMILYA',1.0),
 66:([('j3','a3')],[('l1','l1')],[('o1','o3'),('j1','a1')],'Natawa ka ba o naalala mo ang klase mo?','NASAAN ANG SILID?','LIBAN SIYA, IHO!',1.0),
 67:([('t3','j3')],[('l1','l1')],[('o1','o3'),('j1','p1')],'Natawa ka ba o nanabik?','OSPITAL NI LOLO','5 HANGGANG 7 TAON PA',1.0),
 68:([('t2','u2')],[('l1','l1')],[('o1','o3'),('j1','t1')],'Natawa ka ba o nagdamit?','MULTA SA TIYAN','MAINIT LANG!',1.0),
 69:([('j2','u2')],[('l1','l1')],[('o1','o3'),('d1','j3')],'Natawa ka ba o nauhaw?','PUWEDENG BUMOTO','BAWAL TUMAGAY',1.0),
 71:([('j1','t1')],[('l1','l1')],[('o1','o3'),('j2','t2')],'Natawa ka ba o nakuryente?','NAWALA ANG KURYENTE','TAYO ANG NAGBAYAD',1.0),
 72:([('j3','a3')],[('l1','l1')],[('o1','o3'),('j1','a1')],'Natawa ka ba o nagbilang?','NASAAN ANG IKAAPAT?','TAGABILANG PA NAMAN',1.0),
 73:([('j3','j4')],[('l1','l1')],[('o1','o3'),('j1','p1')],'Natawa ka ba o bumulong?','SHH! LIHIM IYAN!','NATUTULOG ANG BILYON',1.0),
 74:([('j4','j5')],[('l1','l1')],[('o1','o3'),('j1','u1')],'Natawa ka ba o nagutom?','TAWAGIN ANG SAKSI','SITSIRYA PO IYAN',1.0),
 75:([('j1','p2')],[('l1','l1')],[('o1','o3'),('j3','p3')],'Natawa ka ba o nagulat?','NASAAN ANG SINUNDO?','MAY PASALUBONG!',1.0),
 76:([('j2','a5')],[('l1','l1')],[('o1','o3'),('j1','a1')],'Natawa ka ba o nagtabo?','NASAAN ANG BOMBA?','ESTASYON LANG MUNA',1.0),
 77:([('j6','u4')],[('l1','l1')],[('o1','o3'),('n2','u1')],'Natawa ka ba o may hinahanap?','LIMA ANG NAWAWALA','PATI ANG NAGHAHANAP',1.0),
 79:([('j3','u3')],[('l1','l1')],[('o1','o3'),('j1','u1')],'Natawa ka ba o nagutom?','UMORDER SI RIZAL','SINO ANG MAGBABAYAD?',1.0),
 80:([('j5','d5')],[('l1','l1')],[('o1','o3'),('j1','d1')],'Natawa ka ba o nagutom?','BAGONG SAKO','LUMANG BIGAS',1.0),
 81:([('j3','p3')],[('l1','l1')],[('o1','o3'),('j2','p2')],'Natawa ka ba o natakot?','KALAHATING ARAW','KALAHATI ANG GABAY',1.0),
 82:([('j2','b2')],[('l1','l1')],[('o1','o3'),('j1','b1')],'Natawa ka ba o nainis?','LILIPAT NA KAMI!','NOONG ISANG TAON PA',1.0),
 83:([('j1','t1')],[('l1','l1')],[('o1','o3'),('j2','t2')],'Natawa ka ba o may kilala kang ganito?','MALING KORTE','SAANG BARANGAY IYAN?',1.0),
 84:([('j3','a3')],[('l1','l1')],[('o1','o3'),('j2','a2')],'Natawa ka ba o naalala mo ang guro mo?','BAON NG GURO?','LIBAN PO!',1.0)}
pu,ba,te,pq,L1,L2,off=CFG[n0]
rt=f'{H}/ep{n0}/retitle'; name='Balitang-Kulot-'+(open(rt).read().strip() if os.path.exists(rt) else ep.TITLE).replace(',','').replace(' ','-'); mp4=f'{H}/ep{n0}/page/out/{name}.mp4'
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
for a,r in {'%AT%':round(S[0]+off,2),'%L1%':L1,'%L2%':L2,'#%N% ':'' if n0==83 else f'#{n0} '}.items(): h=h.replace(a,str(r))
h=h.replace('font-size:72px',f'font-size:{int(min(72,72*18/len(L2)))}px')  # long lines ran off the edge
out(H+'/cuts/cover',h,'cover')
