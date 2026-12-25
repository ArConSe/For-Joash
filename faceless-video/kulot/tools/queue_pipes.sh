# queue_pipes.sh : render each voiced episode that has no final.jpg; safe to rerun
exec 8>/tmp/pipes.lock; flock -n 8 || { echo already running; exit 0; }
while :; do todo=0; for i in $(seq 30 120); do [ -f ~/ep$i/lines.json -a ! -f ~/ep$i/final.jpg ] || continue; [ $i -lt 34 -o -f ~/cuts/pages/$i.js ] || continue; todo=1
w=$(python3 -c "import json;print(len(json.load(open('/root/ep$i/lines.json'))))"); [ $(ls ~/ep$i/voice/*_vc.wav 2>/dev/null | wc -l) -ge $w ] || continue
T=$(cd ~/eps; python3 -c "import ep${i}_lines as e;print(e.TITLE)"); [ -f ~/ep$i/retitle ] && T=$(cat ~/ep$i/retitle); [ $i -ge 34 ] && python3 ~/cuts/pages/mk.py $i
echo "== $i $T"; bash ~/cuts/pipe.sh $i "$T" 8>&- 9>&-; done; [ $todo = 0 ] && break; sleep 30; done
