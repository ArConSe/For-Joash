// scan.cjs <page dir> : note when numbers, stamps and heads first show; writes SCAN into timeline.json
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), P = process.argv[2];
const T = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(P, q.url.split('?')[0]); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0, async () => {
  const b = await chromium.launch(), g = await b.newPage(); g.on('pageerror', e => console.log('PAGE ERROR', e.message));
  await g.goto(`http://localhost:${srv.address().port}/index.html`); await g.waitForFunction('window.READY', null, { timeout: 60000 });
  if (process.argv[3]) { await g.setViewportSize({ width: 1080, height: 1920 }); for (const t of process.argv[3].split(',')) { await g.evaluate(t => window.render(t), +t); await g.screenshot({ path: `${P}/out/s_${t}.jpg`, type: 'jpeg', quality: 80 }); } }
  else { const s = await g.evaluate('window.SCAN()'); if (s.error) { console.log('SCAN ERROR', s.t, s.error); process.exitCode = 1; } else { const f = P + '/timeline.json', tl = JSON.parse(fs.readFileSync(f)); tl.SCAN = s; fs.writeFileSync(f, JSON.stringify(tl)); console.log('scan', s.length); } }
  await b.close(); srv.close();
});
