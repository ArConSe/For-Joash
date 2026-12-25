# flags.py FILE: only the doubtful lines of a listen.py report (numbers and spelling variants ignored)
import re,difflib,sys
t=open(sys.argv[1]).read().split('\n')
W={'20':'dalawampu','25':"dalawampulima",'30':'tatlumpu','40':'apatnapu','45':'apatnaputlima','60':'animnapu'}
def n(x):
    x=x.lower().replace('kaniya','kanya').replace('iyan','yan').replace('puwede','pwede').replace('iyon','yon').replace('emerhensiya','emerhensya')
    return re.sub(r'[^a-z0-9]','',x)
for j,l in enumerate(t):
    if l.startswith('#') or 'SILENCE' in l: print(l)
    m=re.match(r'\s*([\d.]+)-\s*([\d.]+) (\w+) ([\d.]+) voice',l)
    if m and j+2<len(t):
        s=t[j+1].split('script: ')[1];h=(t[j+2].split('heard:')+[''])[1].strip();r=difflib.SequenceMatcher(None,n(s),n(h)).ratio();fl=re.findall('MUSIC NEAR VOICE|OVERLAPS.*?s',l)
        if r<.955 or fl: print('  %s %s %.2f %s\n     S %s\n     H %s'%(m[1],m[3],r,fl or '',s,h))
