# prev.sh NN... : silent preview contact sheets
export PYTHONPATH=~/eps PATH=~/.local/bin:$PATH
python3 ~/cuts/pages/mk.py "$@"
for n in "$@"; do cp -r ~/ep26/page/style/* ~/ep$n/page/style/; cp ~/kulot/kulot.js ~/ep$n/page/style/; cp ~/ep26/py/export_timeline.py ~/ep$n/py/; cp -r ~/ep26/py/fonts ~/ep$n/py/ 2>/dev/null
~/lemo-opuscar/.venv/bin/python ~/ep$n/py/export_timeline.py ~/ep$n/py ep${n}_prev ~/ep$n/page 2>&1 | tail -1; bash ~/kulot/sheet.sh ep$n 2>&1 | tail -3; done
