#!/bin/bash
# clone each line to its speaker's reference (narrator / kapitan->tipid / juan)
cd /home/user/ep9; export PYTHONPATH=/home/user/vclib
declare -A WHO=([e1]=narrator [e2]=kapitan [e3]=juan [e4]=narrator [e5]=juan [e6]=kapitan [e7]=narrator)
for k in e1 e2 e3 e4 e5 e6 e7; do
  [ -f voice/${k}_vc.wav ] && [ voice/${k}_vc.wav -nt tts/$k.wav ] && continue
  python3 /home/user/vc/vc.py /home/user/vc/ref/${WHO[$k]}.wav voice/${k}_vc.wav tts/$k.wav 2>&1 | tail -1
done
echo clone done
