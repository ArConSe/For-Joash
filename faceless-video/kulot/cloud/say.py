"""Speak new Tagalog lines in JOash's cloned voice with VoxCPM2 (Apache-2.0, commercial use allowed).
Usage: python say.py lines.json out_dir [voice_samples_dir]
lines.json: {"e1": ["narrator", "Ito ang Balitang Kulot!"], "e2": ["antok", "..."], "e3": ["juan", "..."]}
Writes out_dir/<key>_vc.wav (22050 Hz mono). Lines already there are skipped, so it can be re-run or split up.
References are JOash's most expressive ep 10 lines; each new line is then set to JOash's own speaking rate for that role.
A flat take? Delete that wav and run again: every take differs a little.
"""
import json, os, re, subprocess, sys, tempfile, time
import librosa, soundfile as sf

S = (sys.argv[3] if len(sys.argv) > 3 else '/mnt/project-files/balitang-kulot/voice_samples') + '/joash_clean/'
ROLES = {  # reference, its exact words, pitch, JOash's rate in ep 10 (vowels per second of actual speech)
    'narrator': ('ref_narrator.wav', 'Ito ang Balitang Kulot! Doble ang pondo sa tulong-medikal... pero kanino ka pipila? Pero teka... bakit kailangan pang pumila? Tulong ba o karapatan? Isulat sa komento!', 1.0, 5.8),
    'antok': ('ref_antok.wav', 'Pila lang, mga kababayan! At ngumiti sa tarpulin ko! Siyempre, iho! Pero... sa harap ng kamera! Oo naman! Para hindi mo ako makalimutan! Ha? Eh paano na ang tarpulin ko?', 0.90, 5.2),
    'juan': ('ref_juan.wav', 'Kongresista, may sakit po ang nanay ko. Pahingi po ng tulong. Salamat po. Pero sa susunod na sakit, pipila ulit po ba ako? Ah, karapatan po pala namin ito... hindi limos.', 1.0, 5.2)}


def finish(src, text, role, dst):
    """Match pitch, speaking rate and loudness."""
    _, _, pitch, rate = ROLES[role]
    x, sr = librosa.load(src, sr=16000); x, _ = librosa.effects.trim(x, top_db=32)
    talk = sum(b - a for a, b in librosa.effects.split(x, top_db=32)) / sr
    tempo = min(1.15, max(0.87, rate / (len(re.findall('[aeiou]', text.lower())) / talk)))
    subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af',
                           f'rubberband=pitch={pitch}:tempo={tempo:.3f},loudnorm=I=-18:TP=-2,aresample=22050', '-ac', '1', dst])
    return tempo


if __name__ == '__main__':
    import torch
    from voxcpm import VoxCPM
    torch.set_num_threads(os.cpu_count())
    lines, out = json.load(open(sys.argv[1])), sys.argv[2]; os.makedirs(out, exist_ok=True)
    m = VoxCPM.from_pretrained('openbmb/VoxCPM2', load_denoiser=False, optimize=False); sr = m.tts_model.sample_rate
    for k, (role, text) in lines.items():
        o = f'{out}/{k}_vc.wav'
        if os.path.exists(o): continue
        ref, words, *_ = ROLES[role]; t = time.time()
        w = m.generate(text=text, prompt_wav_path=S + ref, prompt_text=words, reference_wav_path=S + ref, cfg_value=2.0, inference_timesteps=10)
        with tempfile.NamedTemporaryFile(suffix='.wav') as f:
            sf.write(f.name, w, sr); tempo = finish(f.name, text, role, o)
        print(k, role, 'made %.1f s in %.0f s, tempo %.2f' % (len(w) / sr, time.time() - t, tempo), flush=True)
