# Fit recorded lines (raw/) into exactly 90 s: one gentle tempo for every line -> voice/<key>_vc.wav
import subprocess,sys,glob,os
sys.path.insert(0,'/root/ep10/py'); os.chdir('/root/ep10')
import re,lib
L=re.findall(r"^    \('(\w+)', '\w+', ([\d.]+), ([\d.]+),",open('py/ep10_cn.py').read(),re.M)
gap=sum(float(a)+float(b) for _,a,b in L); sp={k:lib.Audio(60).voice(f'raw/{k}.wav',0)[0] for k,_,_ in L}; T=sum(sp.values())
t=max(1.0,T/(89.6-gap)); print('speech %.1f gaps %.1f tempo %.3f'%(T,gap,t))
for k in sp: subprocess.check_call(['ffmpeg','-v','error','-y','-i',f'raw/{k}.wav','-af',f'atempo={t:.4f}',f'voice/{k}_vc.wav'])
