import sys,os,json,re,difflib;sys.path.insert(0,os.path.expanduser('~/eps'))
from faster_whisper import WhisperModel
from ep23_lines import LINES
m=WhisperModel('small',device='cpu',compute_type='int8')
tl=json.load(open(os.path.expanduser('~/ep22/page/timeline.json')))
segs,_=m.transcribe(sys.argv[1],language='tl',word_timestamps=True)
W=[w for s in segs for w in s.words]
for (k,w,a,b,t,mn),S,D in zip(LINES,tl['START'],tl['DUR']):
    h=' '.join(x.word.strip() for x in W if S<=(x.start+x.end)/2<S+D)
    n=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower())
    print(k,round(S,1),round(D,1),round(difflib.SequenceMatcher(None,n(t),n(h)).ratio(),2),'|',h)
