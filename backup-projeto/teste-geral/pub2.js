const {chromium}=require('playwright');const W=ms=>new Promise(r=>setTimeout(r,ms));
const base=JSON.parse(require('fs').readFileSync(__dirname+'/site.json'));
(async()=>{const b=await chromium.launch();
for(const zap of ['','67999998888']){const d=JSON.parse(JSON.stringify(base));d.info.whatsapp=zap;d.info.rua=zap?'Rua A, 10':'';
 const p=await (await b.newContext({viewport:{width:375,height:667},isMobile:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>errs.push(m.text()));
 await p.route(/^https:\/\/(?!localhost)/,r=>r.abort());
 await p.route('**/rest/v1/site*',r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify([{dados:d}])}));
 await p.goto('http://localhost:8765/letreiro/');await W(1500);await p.reload();await W(1500);
 const v=await p.evaluate(()=>[...document.querySelectorAll('a[href^="https://wa.me/"]')].map(a=>a.getAttribute('href')+' vis='+(a.offsetParent!==null)));
 console.log('zap=',zap||'(vazio)',v,'| onde:',(await p.locator('#onde dl').innerText()).replace(/\n/g,' / '),errs);}
await b.close();})();
