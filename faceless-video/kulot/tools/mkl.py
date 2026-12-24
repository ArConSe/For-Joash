# build(E): lines spec -> eps/epNN_lines.py + epNN/lines.json
import json,os,re
from extra import merge
def build(E):
    for n,(slug,title,L) in E.items():
        L=merge(n,L); out=[]
        for i,l in enumerate(L):
            k,w,t=l[:3]; tail=l[3] if len(l)>3 else (.2 if w=='narr' else .15)
            lead=.05 if i==0 else .2 if k in('l1','q9') else .1 if w=='narr' else .08
            if k=='q9': tail=2.2
            v=len(re.findall('[aeiou]',t.lower())); out.append((k,w,lead,tail,t,round(max(1.4,v/7.5),1)))
        open(f'/root/eps/ep{n}_lines.py','w').write(f"SLUG='ep{n}_{slug}'; TITLE={title!r}\nLINES = [\n"+',\n'.join(map(repr,out))+']\n')
        for d in('voice','page','py','prev'): os.makedirs(f'/root/ep{n}/{d}',exist_ok=True)
        json.dump({l[0]:[{'narr':'narrator','juan':'juan'}.get(l[1],'antok'),l[2]] for l in L},open(f'/root/ep{n}/lines.json','w'),ensure_ascii=False)
        open(f'/root/ep{n}/check_voice.py','w').write(open('/root/ep26/check_voice.py').read().replace('ep26',f'ep{n}'))
        print(n,len(L),sum(len(re.findall('[aeiou]',l[2].lower())) for l in L))
