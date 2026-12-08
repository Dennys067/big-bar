const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
const names={1:'big-papel-de-parede-1-fachada',2:'big-papel-de-parede-2-luzes',3:'big-papel-de-parede-3-petiscos'};
for(const v of [1,2,3]){await p.goto('file://'+__dirname+'/wall.html?v='+v);await p.waitForTimeout(600);await p.screenshot({path:__dirname+'/../'+names[v]+'.png'})}
await b.close()})();
