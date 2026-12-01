const {chromium}=require('playwright');
const ts=[0.9,3.5,4.6,7.2,10.8];
(async()=>{const b=await chromium.launch();
for(const m of [1,2,3]){const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto(`file://${process.cwd()}/modelo${m}.html?mode=video`);await p.evaluate(()=>window.READY);
for(const t of ts){await p.evaluate(t=>render(t),t);await p.screenshot({path:`s${m}_${t}.png`});}
const p2=await b.newPage({viewport:{width:1080,height:1350}});await p2.goto(`file://${process.cwd()}/modelo${m}.html?mode=post`);await p2.evaluate(()=>window.READY);await p2.screenshot({path:`post${m}.png`});}
await b.close();})();
