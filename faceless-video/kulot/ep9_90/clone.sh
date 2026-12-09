#!/bin/bash
# clone each line to its speaker reference (narrator / kapitan->tipid / juan)
cd /home/user/ep9_90; export PYTHONPATH=/home/user/vclib
declare -A WHO=([e1]=narrator [e2]=kapitan [n1]=narrator [e3]=juan [t2]=kapitan [r1]=narrator [n2]=narrator [e4]=narrator [e5]=juan [e6]=kapitan [e7]=narrator [l2]=narrator [l3]=narrator [j9]=juan [t9]=kapitan [q9]=narrator)
for k in e1 e2 n1 e3 t2 r1 n2 e4 e5 e6 e7 l2 l3 j9 t9 q9; do
  [ -f voice/${k}_vc.wav ] && [ voice/${k}_vc.wav -nt tts/$k.wav ] && continue
  python3 /home/user/vc/vc.py /home/user/vc/ref/${WHO[$k]}.wav voice/${k}_vc.wav tts/$k.wav 2>&1 | tail -1
done
echo clone done
