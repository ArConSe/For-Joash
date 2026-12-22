# Convert edge-tts lines to the narrator / kapitan tones. Juan has no reference here, so his lines pass through.
import sys, glob, os, shutil
sys.path.insert(0, '/root/vc/OpenVoice')
import torch, soundfile as sf
torch.set_num_threads(4)
from openvoice.api import ToneColorConverter
C='/root/vc/checkpoints_v2/converter'; E='/root/ep10'
tc=ToneColorConverter(C+'/config.json',device='cpu'); tc.load_ckpt(C+'/checkpoint.pth')
WHO=dict(e2='kapitan',a2='kapitan',e6='kapitan',t9='kapitan',e3='juan',e5='juan',j9='juan')
def parts(p):
    x,sr=sf.read(p); n=int(sr*9); out=[]
    os.makedirs('/root/vc/tmp',exist_ok=True)
    for i in range(0,len(x),n):
        if len(x[i:i+n])<sr*3: continue
        q='/root/vc/tmp/%s_%d.wav'%(os.path.basename(p)[:-4],i); sf.write(q,x[i:i+n],sr); out.append(q)
    return out
refs={r:tc.extract_se(parts(f'/root/vc/ref/{r}.wav')) for r in ('narrator','kapitan')}
keys=[os.path.basename(f)[:-4] for f in sorted(glob.glob(E+'/src/*.wav'))]
src={g:tc.extract_se([f'{E}/src/{k}.wav' for k in keys if (WHO.get(k,'narrator')==g)]) for g in ('narrator','kapitan')}
for k in keys:
    w=WHO.get(k,'narrator'); o=f'{E}/voice/{k}_vc.wav'
    if w=='juan': shutil.copy(f'{E}/src/{k}.wav',o); continue
    tc.convert(audio_src_path=f'{E}/src/{k}.wav',src_se=src[w],tgt_se=refs[w],output_path=o,message='@MyShell')
print('converted',len(keys))
