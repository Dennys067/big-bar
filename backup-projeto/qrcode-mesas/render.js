const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+__dirname+'/folhas.html');await p.waitForTimeout(1500);await p.evaluate(()=>document.fonts.ready);
const out='/mnt/project-files/big-bar/qrcode-mesas/';
await p.pdf({path:out+'qrcodes-mesas-A4.pdf',format:'A4',printBackground:true,preferCSSPageSize:true});
const q=await b.newPage({deviceScaleFactor:3});await q.goto('file://'+__dirname+'/folhas.html');await q.evaluate(()=>document.body.classList.add('png'));await q.waitForTimeout(1200);
for(let i=1;i<=20;i++){await q.locator('#m'+i+' .card').screenshot({path:out+'png/mesa-'+String(i).padStart(2,'0')+'.png'});}
await b.close();})();
