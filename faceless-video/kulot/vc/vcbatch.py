"""Batch OpenVoice V2: native ElevenLabs Tagalog source -> original Balitang Kulot voices.

Runs in the HiggsField sandbox (OpenVoice in /home/user/vc, libs in /home/user/vclib).
Usage: PYTHONPATH=/home/user/vclib python3 vcbatch.py jobs.json
jobs.json: {"e1": {"role": "narrator", "src": "rhonn"}, ...}; reads src/<key>.wav, writes voice/<key>_vc.wav.
"""
import json
import os
import sys

import torch

sys.path.insert(0, "/home/user/vc/OpenVoice")
from openvoice.api import ToneColorConverter  # noqa: E402
from openvoice import se_extractor  # noqa: E402

C = "/home/user/vc/checkpoints_v2/converter"
R = "/home/user/vc/ref"
tc = ToneColorConverter(C + "/config.json", device="cpu")
tc.load_ckpt(C + "/checkpoint.pth")


def se(path: str, cache: str):
    if os.path.exists(cache):
        return torch.load(cache)
    try:
        s, _ = se_extractor.get_se(path, tc, vad=False)
    except NotImplementedError:  # whisper split found no 1.5-20 s segment: use the whole clip
        s = tc.extract_se([path])
    torch.save(s, cache)
    return s


jobs = json.load(open(sys.argv[1]))
os.makedirs("voice", exist_ok=True)
for key, job in jobs.items():
    out = f"voice/{key}_vc.wav"
    if os.path.exists(out):
        continue
    src_se = se(f"src/{key}.wav", f"/home/user/vc/src_{job['src']}.se.pt")
    tgt_se = se(f"{R}/{job['role']}.wav", f"{R}/{job['role']}.wav.se.pt")
    tc.convert(audio_src_path=f"src/{key}.wav", src_se=src_se, tgt_se=tgt_se, output_path=out, message="@MyShell")
    print("ok", key, flush=True)
