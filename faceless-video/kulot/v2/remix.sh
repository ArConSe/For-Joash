# remix.sh N : new sound mix on the pictures already rendered
N=$1; set -e; L=~/lemo-opuscar; P=~/ep$N/v2; T=~/ep$N/remix; export PYTHONPATH=~/eps PATH=~/.local/bin:$L/.venv/bin:$PATH; mkdir -p $T
python $P/py/export_timeline.py $P/py ep${N}_cn $T | grep timeline
python -c "import json;a=json.load(open('$T/timeline.json'));a['SCAN']=json.load(open('$P/timeline.json'))['SCAN'];json.dump(a,open('$T/timeline.json','w'))"
python ~/v2/fxmix.py $N $T; cp $T/mix.wav $P/mix.wav; cd $L; sh core/render/mux.sh $P/out/video.mp4 $P/mix.wav $P/out/ep.mp4 30 0 >/dev/null 2>&1
