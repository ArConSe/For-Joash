"""Speak new Tagalog lines in JOash's cloned voice with VoxCPM2 (Apache-2.0, commercial use allowed).
Usage: python say.py lines.json out_dir [voice_samples_dir]
lines.json: {"e1": ["narrator", "Ito ang Balitang Kulot!"], "e2": ["antok", "..."], "e3": ["juan", "..."]}
Writes out_dir/<key>_vc.wav (22050 Hz mono). Lines already there are skipped, so it can be re-run or split up.
"""
import json, os, subprocess, sys, tempfile, time
import soundfile as sf, torch
from voxcpm import VoxCPM
torch.set_num_threads(os.cpu_count())
lines, out = json.load(open(sys.argv[1])), sys.argv[2]
S = (sys.argv[3] if len(sys.argv) > 3 else '/mnt/project-files/balitang-kulot/voice_samples') + '/joash_clean/'
ROLES = {  # reference clip, its exact words, pitch
    'narrator': ('n2.wav', 'Pumuna ang isang senador: hindi nililimos ang ayuda. Karapatan ang kalusugan, hindi pabor ng pulitiko.', 1.0),
    'antok': ('e2.wav', 'Pila lang, mga kababayan! At ngumiti sa tarpulin ko!', 0.90),
    'juan': ('juan_e5.wav', 'Salamat po. Pero sa susunod na sakit, pipila ulit po ba ako?', 1.0)}
os.makedirs(out, exist_ok=True)
m = VoxCPM.from_pretrained('openbmb/VoxCPM2', load_denoiser=False, optimize=False); sr = m.tts_model.sample_rate
for k, (role, text) in lines.items():
    o = f'{out}/{k}_vc.wav'
    if os.path.exists(o): continue
    ref, words, pitch = ROLES[role]; t = time.time()
    w = m.generate(text=text, prompt_wav_path=S + ref, prompt_text=words, reference_wav_path=S + ref, cfg_value=2.0, inference_timesteps=10)
    with tempfile.NamedTemporaryFile(suffix='.wav') as f:
        sf.write(f.name, w, sr)
        af = (f'rubberband=pitch={pitch},' if pitch != 1 else '') + 'loudnorm=I=-18:TP=-2,aresample=22050'
        subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-i', f.name, '-af', af, '-ac', '1', o])
    print(k, role, 'made %.1f s in %.0f s' % (len(w) / sr, time.time() - t), flush=True)
