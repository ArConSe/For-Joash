# usage: conv.py ep11 ep12 ... ; OpenVoice tone: narrator lines -> narrator ref, officials -> kapitan ref, juan -> JOash's 3 recorded lines
import sys, glob, os, shutil, importlib
H = os.path.expanduser('~'); sys.path.insert(0, H + '/vc/OpenVoice'); sys.path.insert(0, H + '/eps')
import torch, soundfile as sf
torch.set_num_threads(4)
from openvoice.api import ToneColorConverter
C = H + '/vc/checkpoints_v2/converter'
tc = ToneColorConverter(C + '/config.json', device='cpu'); tc.load_ckpt(C + '/checkpoint.pth')
def parts(p):
    x, sr = sf.read(p); n = int(sr * 9); out = []; os.makedirs(H + '/vc/tmp', exist_ok=True)
    for i in range(0, len(x), n):
        if len(x[i:i + n]) < sr * 3: continue
        q = H + '/vc/tmp/%s_%d.wav' % (os.path.basename(p)[:-4], i); sf.write(q, x[i:i + n], sr); out.append(q)
    return out
refs = {r: tc.extract_se(parts(f'{H}/vc/ref/{r}.wav')) for r in ('narrator', 'kapitan', 'juan')}
role = lambda who: 'juan' if who == 'juan' else 'narrator' if who == 'narr' else 'kapitan'
for ep in sys.argv[1:]:
    m = importlib.import_module(os.path.basename(glob.glob(f'{H}/eps/{ep}_lines.py')[0])[:-3])
    E = f'{H}/{ep}'; os.makedirs(E + '/voice', exist_ok=True)
    W = {l[0]: role(l[1]) for l in m.LINES}
    src = {g: tc.extract_se([f'{E}/src/{k}.wav' for k in W if W[k] == g]) for g in ('narrator', 'kapitan', 'juan')}
    for k, g in W.items():
        o = f'{E}/voice/{k}_vc.wav'
        tc.convert(audio_src_path=f'{E}/src/{k}.wav', src_se=src[g], tgt_se=refs[g], output_path=o, message='@MyShell')
    print(ep, 'converted', len(W))
