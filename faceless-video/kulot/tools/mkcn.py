# mkcn.py NN boings(json) music(json [[from,to,vol,mood]]) extra : writes epNN_cn.py from ep26_cn.py
import sys,re
n=sys.argv[1]; body=sys.argv[2]
s=open('/root/ep26/py/ep26_cn.py').read().replace('ep26',f'ep{n}').replace('#26',f'#{n}')
a=s.index('def horn'); s=s[:a]+'''KS = [l[0] for l in LINES]

def audio():
    a = Audio(TOTAL); S, D = START, DUR; m = .5; s = lambda k: S[I[k]]; at = lambda k, f: s(k) + D[I[k]] * f
'''+body+'''
    a.ding(s('l1') + .1, .12); a.ding(s('q9') + .1, .14)
    for k in range(1, len(S)): a.ding(S[k] + .05, .035)
    E.voices(a)
    return a
'''
open(f'/root/ep{n}/py/ep{n}_cn.py','w').write(s); open(f'/root/ep{n}/py/ep{n}_prev.py','w').write(s.replace(f'~/ep{n}/voice','/tmp/none'))
