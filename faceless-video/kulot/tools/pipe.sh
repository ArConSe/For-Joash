# pipe.sh NN "Title" : wait for voices, render, check, finish
N=$1; T=$2; W=$(python3 -c "import json;print(len(json.load(open('/root/ep$N/lines.json'))))")
until [ $(ls ~/ep$N/voice/*_vc.wav 2>/dev/null | wc -l) -ge $W ]; do sleep 10; done; sleep 5
O=Balitang-Kulot-$(echo "$T"|tr -d ,|tr ' ' '-')
sed "s/ep26/ep$N/g; s/Balitang-Kulot-Isang-Taon-na-ang-Hukay/$O/" ~/cuts/capcheck.tpl > ~/ep$N/capcheck.py
rm -f ~/ep$N/page/out/$O.mp4 ~/ep$N/page/out/video.mp4
bash ~/kulot/build24.sh $O ep$N > ~/ep$N/build.log 2>&1; grep natural ~/ep$N/build.log; tail -5 ~/ep$N/build.log
[ $(~/.local/bin/ffprobe -v error -show_entries format=duration -of csv=p=0 ~/ep$N/page/out/$O.mp4 2>/dev/null | cut -c1-2)x = 90x ] || { echo "RENDER FAILED $N"; exit 1; }
~/lemo-opuscar/.venv/bin/python ~/ep$N/capcheck.py 2>&1 | tail -4
bash ~/cuts/finish.sh $N "$T"
