# usage: gen.py epNN ; edge-tts source lines into ~/epNN/src
import sys, os, subprocess, importlib, glob
sys.path.insert(0, os.path.expanduser('~/eps'))
ep = sys.argv[1]; m = importlib.import_module(glob.glob(os.path.expanduser(f'~/eps/{ep}_lines.py'))[0].split('/')[-1][:-3])
d = os.path.expanduser(f'~/{ep}/src'); os.makedirs(d, exist_ok=True)
RP = {'narr': ('-8%', '+0Hz'), 'juan': ('-10%', '+0Hz'), 'biro': ('-6%', '+2Hz')}
for k, who, lead, tail, text, mind in m.LINES:
    w = f'{d}/{k}.wav'
    if os.path.exists(w) and os.path.getsize(w): continue
    rate, pitch = RP.get(who, ('-8%', '-6Hz'))
    subprocess.run([os.path.expanduser('~/vc/v/bin/python'), '-m', 'edge_tts', '--proxy', os.environ['HTTPS_PROXY'], '--voice', 'fil-PH-AngeloNeural',
                    f'--rate={rate}', f'--pitch={pitch}', '--text', text, '--write-media', f'{d}/{k}.mp3'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{d}/{k}.mp3', '-ar', '22050', '-ac', '1', w], check=True)
print(ep, 'src ok')
