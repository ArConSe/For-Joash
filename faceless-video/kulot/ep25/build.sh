EP=$2
set -eo pipefail
L=~/lemo-opuscar; P=~/$EP/page; export PYTHONPATH=~/eps PATH=~/.local/bin:$L/.venv/bin:$PATH PLAYWRIGHT_CHROME=${PLAYWRIGHT_CHROME:-/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell}
rm -rf $P/style; mkdir -p $P/style $P/out; cp -r ~/kulot/kulot.js ~/kulot/fonts $P/style/
cp ~/kulot/export_timeline.py ~/$EP/py/; cp -r ~/kulot/fonts ~/$EP/py/
python ~/$EP/py/export_timeline.py ~/$EP/py ${EP}_cn $P
cd $L; time node core/render/video.mjs $P --fps 30 --workers 4 --size 1080x1920 --out $P/out/video.mp4
sh core/render/mux.sh $P/out/video.mp4 $P/mix.wav $P/out/$1.mp4 30 0
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv $P/out/$1.mp4; ls -la $P/out
