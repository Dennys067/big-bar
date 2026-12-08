const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
const n=['','fachada','luzes','chopp','petiscos'];
for(const v of [1,2,3,4]){await p.goto('file://'+__dirname+'/wall2.html?v='+v);await p.waitForTimeout(800);await p.screenshot({path:'/tmp/w'+v+'.png'})}
await b.close()})();
