# queue_voices.sh : record every missing line, posting order; safe to rerun (one copy at a time)
exec 9>/tmp/voices.lock; flock -n 9 || { echo already running; exit 0; }
export HF_HUB_DISABLE_XET=1 PATH=~/.local/bin:$PATH
while :; do n=$(for i in $(seq 29 120); do [ -f ~/ep$i/lines.json ] && [ -f ~/cuts/pages/$i.js -o $i -lt 34 ] || continue; w=$(python3 -c "import json;print(len(json.load(open('/root/ep$i/lines.json'))))"); [ $(ls ~/ep$i/voice/*_vc.wav 2>/dev/null | wc -l) -lt $w ] && { echo $i; break; }; done)
[ -z "$n" ] && { echo ALL VOICED; break; }; echo "== $n $(date +%H:%M)"
~/vox/v/bin/python /mnt/project-files/balitang-kulot/voice/voxcpm2/say.py ~/ep$n/lines.json ~/ep$n/voice 2>&1 | grep -E "made|Error" || sleep 30
~/lemo-opuscar/.venv/bin/python ~/ep$n/check_voice.py 2>&1 | grep -v Warn; done
