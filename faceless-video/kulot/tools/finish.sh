# finish.sh NN "Title" : cuts, cover, srt, small copy, copy to project files
set -e; N=$1; T=$2; export PATH=~/.local/bin:$PATH HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
cd ~/cuts; python3 gen.py $N
for c in punchline batas101 teaser cover; do ~/hf/node_modules/.bin/hyperframes render $c -o $c.mp4 >/dev/null 2>&1 || echo FAIL $c; done
ffmpeg -v error -y -i cover.mp4 -frames:v 1 cover.png
M=~/ep$N/page/out/Balitang-Kulot-$(echo "$T"|tr -d ,|tr ' ' '-').mp4; V="/mnt/project-files/balitang-kulot/videos/Balitang Kulot $(echo "$T"|tr -d ,)"
cp $M "$V.mp4"; cp punchline.mp4 "$V Punchline.mp4"; cp batas101.mp4 "$V Batas 101.mp4"; cp teaser.mp4 "$V Teaser.mp4"; cp cover.png "$V Cover.png"
(cd ~/lemo-opuscar; .venv/bin/python core/render/srt.py ~/ep$N/page/cues.json "$V.srt")
ffmpeg -v error -y -i $M -c:v libx264 -preset slow -b:v 720k -maxrate 1200k -bufsize 2400k -c:a aac -b:a 128k -movflags +faststart ~/ep$N/small.mp4; cp ~/ep$N/small.mp4 "$V (small upload copy).mp4"
ffmpeg -hide_banner -i $M -vf blackdetect=d=0.2:pix_th=0.05 -af volumedetect -f null - 2>&1 | grep -E "black_start|mean_vol|max_vol" || true
R=/mnt/project-files/balitang-kulot/work_ep$N; mkdir -p $R; cp -r ~/ep$N/voice ~/ep$N/lines.json ~/ep$N/page/*.js ~/ep$N/page/index.html ~/ep$N/py/ep${N}_cn.py ~/eps/ep${N}_lines.py $R/
G=~/For-Joash; [ -d $G ] || G=/home/user/For-Joash; D=$G/faceless-video/kulot/ep$N; mkdir -p $D; cp ~/ep$N/page/*.js ~/ep$N/page/index.html ~/ep$N/py/ep${N}_cn.py ~/eps/ep${N}_lines.py $D/
ffmpeg -v error -y -i $M -vf "fps=1/4,scale=270:-1,tile=8x3" -frames:v 1 ~/ep$N/final.jpg
ls -la "$V"*; echo FINISHED $N
