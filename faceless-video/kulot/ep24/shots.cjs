const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const [,,dir,out,...ts]=process.argv;
(async()=>{const T={'.html':'text/html','.js':'text/javascript','.json':'application/json'};
const s=http.createServer((q,r)=>{const f=path.join(dir,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(b)})}).listen(0);
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log(m.text()));
await p.goto(`http://127.0.0.1:${s.address().port}/index.html`);await p.waitForFunction('window.READY===true',null,{timeout:20000});
const tl=JSON.parse(fs.readFileSync(dir+'/timeline.json'));const list=ts.length?ts.map(Number):[0,...tl.START.map((x,i)=>x+tl.DUR[i]*.8)];
for(let i=0;i<list.length;i++){await p.evaluate(t=>window.render(t),list[i]);await p.screenshot({path:`${out}/${String(i).padStart(2,'0')}.png`})}
await b.close();s.close()})();
