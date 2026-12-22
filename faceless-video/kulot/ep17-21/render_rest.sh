export HF_HUB_DISABLE_XET=1
while pgrep -f "vox/rest.sh" >/dev/null; do sleep 30; done
for p in "ep20v2 balitang_kulot_ep20_rehistro_muna" "ep21v2 balitang_kulot_ep21_paputok_zone" "ep18v2 balitang_kulot_ep18_upuang_bakante"; do set -- $p
  bash ~/kit/build.sh $2 $1 > ~/$1/build.log 2>&1 && echo "$1 OK $(ffprobe -v error -show_entries format=duration -of csv=p=0 ~/$1/page/out/$2.mp4)" || echo "$1 FAIL"; done
