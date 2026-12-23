# preview frames: shots.sh <ep>
E=$1; P=~/$E/page; rm -rf $P/style; mkdir -p $P/style ~/$E/prev; cp -r ~/kulot/kulot.js ~/kulot/fonts $P/style/
cp ~/kulot/export_timeline.py ~/$E/py/; cp -r ~/kulot/fonts ~/$E/py/
cd ~/lemo-opuscar; .venv/bin/python ~/$E/py/export_timeline.py ~/$E/py ${E}_cn $P | tail -1
cd $P; (python3 -m http.server 8822 >/dev/null 2>&1 & echo $! > /tmp/h.pid); sleep 1
cat > /tmp/shot.js <<'J'
const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log('C',m.text()));
await p.goto('http://127.0.0.1:8822/index.html');await p.waitForFunction('window.READY',null,{timeout:20000});
const tl=JSON.parse(fs.readFileSync('timeline.json'));const T=[0];tl.START.forEach((s,i)=>{T.push(s+tl.DUR[i]*.35,s+tl.DUR[i]*.85)});let i=0;
for(const t of T){await p.evaluate(t=>render(t),t);await p.screenshot({path:process.argv[2]+'/'+String(i++).padStart(2,'0')+'.png'})}
await b.close()})()
J
node /tmp/shot.js ~/$E/prev; kill $(cat /tmp/h.pid)
cd ~/$E/prev; ffmpeg -v error -y -i %02d.png -vf "scale=360:-1,tile=6x3" sheet%d.png; ls
