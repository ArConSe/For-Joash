# listen.py NN "Title": checks the sound of the finished small upload copy (the file that is posted), line by line.
import sys, os, re, json, subprocess, importlib, difflib, wave
import numpy as np
from faster_whisper import WhisperModel
sys.path.insert(0, os.path.expanduser('~/eps'))
FF = os.path.expanduser('~/.local/bin/ffmpeg'); V = '/mnt/project-files/balitang-kulot/videos/Balitang Kulot %s (small upload copy).mp4'
SR = 16000
def load(f, sr=SR): return np.frombuffer(subprocess.run([FF, '-v', 'error', '-i', f, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9) if len(x) else -99
norm = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' ').replace("'", ''))
M = WhisperModel('large-v3', device='cpu', compute_type='int8', cpu_threads=4)
def hear(x): return ' '.join(s.text.strip() for s in M.transcribe(x.copy(), language='tl', beam_size=5, condition_on_previous_text=False)[0])
for arg in sys.argv[1:]:
    n, title = arg.split('=', 1); f = V % title; a = load(f); d = os.path.expanduser('~/ep%s/' % n)
    t = json.load(open(d + 'page/timeline.json')); say = json.load(open(d + 'lines.json')); L = importlib.import_module('ep%s_lines' % n).LINES
    hi = np.frombuffer(subprocess.run([FF, '-v', 'error', '-i', f, '-f', 'f32le', '-ar', '48000', '-'], capture_output=True).stdout, np.float32)
    print('\n#%s %s  length %.2f  sample peak %.2f dB  samples at full scale %d' % (n, title, len(a) / SR, 20 * np.log10(abs(hi).max()), (abs(hi) >= .999).sum()))
    fr = np.array([db(a[i:i + 1600]) for i in range(0, len(a) - 1600, 1600)]); q = fr < -45
    run = 0
    for i, z in enumerate(list(q) + [False]):
        if z: run += 1
        else:
            if run >= 5: print('  SILENCE %.1f-%.1f s' % ((i - run) / 10, i / 10))
            run = 0
    pos = []
    for k, l in enumerate(L):
        vf = d + 'voice/' + l[0] + '_vc.wav'; v = load(vf); st = t['START'][k] + l[2]; pos.append((st, st + len(v) / SR, v))
    heard = []
    for k, l in enumerate(L):
        st, en, v = pos[k]; nx = pos[k + 1][0] if k + 1 < len(L) else len(a) / SR
        sp = a[int(st * SR):int(en * SR)]; gap = a[int((en + .12) * SR):int((nx - .02) * SR)]
        h = hear(a[int(max(0, st - .25) * SR):int(min(en + .35, nx) * SR)]); s = difflib.SequenceMatcher(None, norm(say[l[0]][1]), norm(h)).ratio()
        fl = []
        if s < .85: fl.append('CHECK WORDS')
        if db(v[-480:]) > db(v) - 12: fl.append('ENDS ABRUPTLY')
        if en > nx + .01: fl.append('OVERLAPS NEXT %.2fs' % (en - nx))
        if nx - en > 2: fl.append('GAP %.1fs' % (nx - en))
        if len(gap) > 1600 and db(sp) - db(gap) < 10: fl.append('MUSIC NEAR VOICE')
        print('%5.1f-%5.1f %s %.2f voice %.0f dB, between lines %.0f dB %s\n      script: %s\n      heard:  %s' % (st, en, l[0], s, db(sp), db(gap), ' '.join(fl), say[l[0]][1], h), flush=True)
