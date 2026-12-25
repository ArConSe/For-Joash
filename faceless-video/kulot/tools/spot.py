# spot.py: closer listen to single lines: clean voice file and the finished copy, plus how the end fades
import sys; A=sys.argv[1:]; sys.argv=['x']
exec(open('/root/cuts/listen.py').read())
for q in A:
    n,k,title=q.split('=',2); d=os.path.expanduser('~/ep%s/'%n); L=importlib.import_module('ep%s_lines'%n).LINES; t=json.load(open(d+'page/timeline.json'))
    i=[l[0] for l in L].index(k); v=load(d+'voice/%s_vc.wav'%k); st=t['START'][i]+L[i][2]; a=load(V%title); en=st+len(v)/SR
    print('#%s %s %.1f-%.1f | %s'%(n,k,st,en,L[i][4]))
    for nm,x in (('clean',np.pad(v,(4000,8000))),('mix',a[int((st-.3)*SR):int((en+.5)*SR)]),('mix wide',a[int(max(0,st-5)*SR):int((en+4)*SR)])):
        g,_=M.transcribe(x.copy(),language='tl',beam_size=5,word_timestamps=True,condition_on_previous_text=False)
        print('   %-8s'%nm,' '.join('%s(%.2f)'%(w.word.strip(),w.probability) for s in g for w in s.words))
    print('   start dB',[round(float(db(v[j*320:(j+1)*320]))) for j in range(6)],'end dB',[round(float(db(v[len(v)-(j+1)*320:len(v)-j*320]))) for j in range(7,-1,-1)],flush=True)
