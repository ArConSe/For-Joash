#!/bin/sh
# Build one Balitang Kulot episode in the Kulot Reel style with Lemo-Opuscar.
# Usage: sh build.sh <page_dir> <python_episode_dir> <python_module> <name>
#   page_dir: index.html + main.js;  python_episode_dir: lib.py, reel.py, the episode .py, voice + sfx folders
set -e
HERE=$(cd "$(dirname "$0")" && pwd); P=$(cd "$1" && pwd); EP=$2; MOD=$3; NAME=$4
LIB=${LIB:-$HOME/lemo-opuscar}; PATH=${FFBIN:-$HOME/ffm/bin}:$PATH; export PATH
rm -rf "$P/style"; mkdir -p "$P/style" "$P/out"; cp -r "$HERE/kulot.js" "$HERE/fonts" "$P/style/"
python3 "$HERE/export_timeline.py" "$EP" "$MOD" "$P"                       # voices -> lips, captions, mix.wav
cd "$LIB"
node core/render/video.mjs "$P" --fps 30 --workers ${WORKERS:-4} --size 1080x1920 --out "$P/out/video.mp4"
"$LIB/.venv/bin/python" core/render/srt.py "$P/cues.json" "$P/out/$NAME.srt"
sh core/render/mux.sh "$P/out/video.mp4" "$P/mix.wav" "$P/out/$NAME.mp4" 30 0   # master to -14 LUFS, no grain
ffmpeg -v error -i "$P/out/$NAME.mp4" -vf blackdetect=d=0.5 -an -f null - 2>&1 | grep -i black || echo "no blank stretches"
echo "done: $P/out/$NAME.mp4"
