# OpenVoice V2 tone-colour conversion: python3 vc.py ref.wav out.wav src.wav
import sys, os, torch
sys.path.insert(0, '/home/user/vc/OpenVoice')
from openvoice.api import ToneColorConverter
from openvoice import se_extractor
ref, out, src = sys.argv[1:4]
C = '/home/user/vc/checkpoints_v2/converter'
tc = ToneColorConverter(C + '/config.json', device='cpu'); tc.load_ckpt(C + '/checkpoint.pth')
cache = ref + '.se.pt'
if os.path.exists(cache): tgt = torch.load(cache)
else: tgt, _ = se_extractor.get_se(ref, tc, vad=False); torch.save(tgt, cache)
s_cache = '/home/user/vc/src_angelo.se.pt'
if os.path.exists(s_cache): sse = torch.load(s_cache)
else: sse, _ = se_extractor.get_se(src, tc, vad=False); torch.save(sse, s_cache)
tc.convert(audio_src_path=src, src_se=sse, tgt_se=tgt, output_path=out, message='@MyShell')
print('ok', out)
