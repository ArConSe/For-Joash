# finish2.sh N : after build.sh N; saves the upgrade under a NEW name (" v2", or v3 when a v2 exists) with cuts, cover, srt and small copy
set -e; N=$1; D=/mnt/project-files/balitang-kulot; T=$(cd ~/eps; python3 -c "import ep${N}_lines as e;print(e.TITLE.replace(',',''))"); [ -f ~/ep$N/retitle ] && T=$(cat ~/ep$N/retitle)
if [ -f ~/ep$N/newname ]; then W=$(cat ~/ep$N/newname); else B=${T% v[0-9]}; I=2; while [ -e "$D/videos/Balitang Kulot $B v$I.mp4" ] || [ -e "$D/videos/drafts_ep17-21/Balitang Kulot $B v$I.mp4" ]; do I=$((I+1)); done; W="$B v$I"; echo "$W" > ~/ep$N/newname; fi
echo "$W" > ~/ep$N/retitle; P=~/ep$N/page; mkdir -p $P/out; cp ~/ep$N/v2/{timeline.json,cues.json,mix.wav} $P/; cp ~/ep$N/v2/out/ep.mp4 "$P/out/Balitang-Kulot-$(echo "$W" | tr ' ' '-').mp4"
[ -f ~/ep$N/lines.json ] || (cd ~/eps; python3 -c "import json,ep${N}_lines as e;json.dump({l[0]:[l[1],l[4]] for l in e.LINES},open('/root/ep$N/lines.json','w'),ensure_ascii=False)")
exec 9>/tmp/fin.lock; flock 9; bash ~/cuts/finish.sh $N "$W" > ~/ep$N/finish.log 2>&1 || { tail -5 ~/ep$N/finish.log; exit 1; }
grep -E "FAIL|black_start" ~/ep$N/finish.log || true
F="$D/videos/Balitang Kulot $W"; ~/.local/bin/ffmpeg -hide_banner -nostats -i "$F (small upload copy).mp4" -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E " I:|Peak:|Duration" | tr -s ' \n' ' '
~/.local/bin/ffmpeg -v error -y -i "$F Cover.png" -vf scale=-1:700 ~/ep$N/cov.png; echo "DONE $N | $W | $(ls "$F"* | wc -l) files | small $(stat -c %s "$F (small upload copy).mp4")"
