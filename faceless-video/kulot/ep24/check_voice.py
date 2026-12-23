import sys,re,difflib; sys.path.insert(0,'/root/eps')
from ep24_lines import LINES
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8'); n=lambda s:re.sub('[^a-z0-9 ]','',s.lower())
for k,w,_,_,t,_ in LINES:
    s,i=m.transcribe(f'/root/ep24/voice/{k}_vc.wav',language='tl'); h=' '.join(x.text for x in s)
    print(k,w,'%.1fs'%i.duration,'%.2f'%difflib.SequenceMatcher(None,n(t),n(h)).ratio(),h)
