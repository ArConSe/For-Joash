# caption timing re-check on the final MP4: each caption's first word vs whisper on the mixed audio
import sys,json,re,statistics
from faster_whisper import WhisperModel
ep,mp4=sys.argv[1:]; n=lambda w:re.sub('[^a-z0-9]','',w.lower())
W=[(n(w.word),w.start) for s in WhisperModel('small',device='cpu',compute_type='int8').transcribe(mp4,language='tl',word_timestamps=True)[0] for w in s.words]
D=[]
for s,e,t in json.load(open(f'/root/{ep}/page/timeline.json'))['CAPS']:
    c=[x-s for w,x in W if w==n(t.split()[0]) and abs(x-s)<1.5]
    if c: D.append((min(c,key=abs),t))
print(len(D),'matched; median %.2f; worst'%statistics.median(d for d,_ in D),sorted(D,key=lambda d:-abs(d[0]))[:4])
