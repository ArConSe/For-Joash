set -eo pipefail
L=~/lemo-opuscar; E=/home/user/ep16; P=$E/page; export PATH=~/.local/bin:$L/.venv/bin:$PATH HF_HUB_DISABLE_XET=1 PLAYWRIGHT_CHROME=${PLAYWRIGHT_CHROME:-$(ls -d /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell | head -1)}
rm -rf $P/style; mkdir -p $P/style $P/out; cp -r ~/kulot/kulot.js ~/kulot/fonts $P/style/
cp ~/kulot/export_timeline.py ~/kulot/word_caps.py ~/kulot/cn_timing.py ~/kulot/lib.py ~/kulot/reel.py $E/py/; cp -r ~/kulot/fonts $E/py/
python $E/py/export_timeline.py $E/py ep16_cn $P
cd $L; time node core/render/video.mjs $P --fps 30 --workers 4 --size 1080x1920 --out $P/out/video.mp4
sh core/render/mux.sh $P/out/video.mp4 $P/mix.wav $P/out/$1.mp4 30 0
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv $P/out/$1.mp4; ls -la $P/out
