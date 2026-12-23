import json,re,statistics as st,sys
from faster_whisper import WhisperModel
c=json.load(open('/root/ep24/page/timeline.json'))['CAPS']; n=lambda w:re.sub('[^a-z0-9]','',w.lower())
s,_=WhisperModel('small',device='cpu',compute_type='int8').transcribe('/root/ep24/page/out/Balitang-Kulot-Bagong-Taon-Lumang-Budget.mp4',language='tl',word_timestamps=True)
W=[(n(w.word),w.start) for x in s for w in x.words]; d=[]
for a,b,t in c:
    m=[x-a for w,x in W if w==n(t.split()[0]) and abs(x-a)<1.5]
    if m: d.append((min(m,key=abs),t))
print(len(d),'of',len(c),'median %.2f'%st.median(x for x,_ in d)); print(sorted(d,key=lambda x:-abs(x[0]))[:5])
