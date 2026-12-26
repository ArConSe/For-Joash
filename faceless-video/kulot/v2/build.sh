# build.sh N [stills] : effects version of episode N. Page and voices come from ~/epN; result ~/epN/v2/out/ep.mp4
N=$1; set -eo pipefail; L=~/lemo-opuscar; P=~/ep$N/v2; V=~/v2
export PYTHONPATH=~/eps PATH=~/.local/bin:$L/.venv/bin:$PATH PLAYWRIGHT_CHROME=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
rm -rf $P; mkdir -p $P/style $P/out $P/py; cp ~/ep$N/page/{main.js,epkit.js,index.html} $P/; [ -f ~/ep$N/page/props.js ] && { grep -q "export function big" ~/ep$N/page/props.js && cp $V/props2.js $P/props.js || cp ~/ep$N/page/props.js $P/; }
cp $V/kulot.js $V/fx.js $P/style/; cp -r $V/fonts $P/style/; cp ~/ep$N/py/ep${N}_cn.py $V/export_timeline.py $V/word_caps.py $V/reel.py $V/lib.py $V/cn_timing.py $P/py/ ; cp -r $V/fonts $P/py/
python $P/py/export_timeline.py $P/py ep${N}_cn $P | grep timeline
NODE_PATH=$(npm root -g) node $V/scan.cjs $P; python $V/fxmix.py $N $P
[ "$2" = fx ] && set -- $N $(python -c "import json,sys;t=json.load(open('$P/timeline.json'))['FX'];print(','.join(['0']+sorted({str(round(e['t']+(.3 if e['v'] in ('burst','fly') else .45),2)) for e in t if e['v']!='punch'},key=float)))")
[ -n "$2" ] && { NODE_PATH=$(npm root -g) node $V/scan.cjs $P $2; montage $(ls $P/out/s_*.jpg | sort -V) -tile 7x -geometry 280x+3+3 ~/ep$N/fx.jpg; exit; }
cd $L; node core/render/video.mjs $P --fps 30 --workers 4 --size 1080x1920 --out $P/out/video.mp4 >$P/render.log 2>&1
sh core/render/mux.sh $P/out/video.mp4 $P/mix.wav $P/out/ep.mp4 30 0 >>$P/render.log 2>&1; ffprobe -v error -show_entries format=duration -of csv=p=0 $P/out/ep.mp4
