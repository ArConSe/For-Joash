# pipe.sh NN "Title" : wait for voices, render, check, finish
N=$1; T=$2; W=$(python3 -c "import json;print(len(json.load(open('/root/ep$N/lines.json'))))")
until [ $(ls ~/ep$N/voice/*_vc.wav 2>/dev/null | wc -l) -ge $W ]; do sleep 10; done; sleep 5
O=Balitang-Kulot-$(echo "$T"|tr -d ,|tr ' ' '-')
sed "s/ep26/ep$N/g; s/Balitang-Kulot-Isang-Taon-na-ang-Hukay/$O/" ~/ep26/capcheck.py > ~/ep$N/capcheck.py
bash ~/kulot/build24.sh $O ep$N > ~/ep$N/build.log 2>&1; grep natural ~/ep$N/build.log; tail -5 ~/ep$N/build.log
~/lemo-opuscar/.venv/bin/python ~/ep$N/capcheck.py 2>&1 | tail -4
bash ~/cuts/finish.sh $N "$T"
