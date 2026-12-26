# sheet.sh EP [times...] : contact sheet of every beat
EP=$1; shift; mkdir -p ~/$EP/prev
timeout 80 node ~/kulot/shots.cjs ~/$EP/page ~/$EP/prev "$@" && ~/.local/bin/ffmpeg -v error -y -i ~/$EP/prev/%02d.png -vf scale=330:-1,tile=6x4 -frames:v 1 ~/$EP/sheet.jpg
