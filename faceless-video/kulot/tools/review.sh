# review.sh NN : after a render, print scores/loudness/black frames and the captions; makes ~/epNN/cov.png
i=$1; T=$(cd ~/eps; python3 -c "import ep${i}_lines as e;print(e.TITLE.replace(\",\",\"\"))"); F="/mnt/project-files/balitang-kulot/videos/Balitang Kulot $T"
echo "#$i $T"; ls -la "$F"* | awk '{print $5}' | tr '\n' ' '; echo
[ -f ~/ep$i/check.txt ] || ~/lemo-opuscar/.venv/bin/python ~/ep$i/check_voice.py 2>/dev/null > ~/ep$i/check.txt; cat ~/ep$i/check.txt
~/.local/bin/ffmpeg -hide_banner -nostats -i "$F (small upload copy).mp4" -vf blackdetect=d=0.1 -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "black_start| I:|Peak:|Duration"
~/.local/bin/ffmpeg -v error -y -i "$F Cover.png" -vf scale=-1:700 ~/ep$i/cov.png
K=/mnt/project-files/balitang-kulot/hooks/PUBLISH_KIT_EP$i.md; head -1 $K; grep -iE "Recheck|TikTok:" $K
