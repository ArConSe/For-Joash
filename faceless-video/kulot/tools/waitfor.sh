m=0; until [ -f ~/ep$1/final.jpg ] || [ $m -ge 9 ]; do sleep 20
if pgrep -f "^bash .*queue_pipes.sh" >/dev/null && pgrep -f "^bash .*(queue_voices|first).sh" >/dev/null; then m=0; else m=$((m+1)); fi; done; date -u; ls ~/ep$1/final.jpg; pgrep -af "^bash .*queue_"
