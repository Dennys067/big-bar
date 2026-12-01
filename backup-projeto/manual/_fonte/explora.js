const H=require('./h.js');H.carrega();
const R=process.argv.slice(2);
(async()=>{const b=await H.chromium.launch();const c=await H.ctx(b,{deviceScaleFactor:1});
 const p=await H.abre(c,'u-dono','dono');
 for(const r of R){await p.evaluate(r=>location.hash='#'+r,r);await H.W(900);await p.screenshot({path:'ex/'+r.replace(/\//g,'-')+'.png',fullPage:true});}
 console.log(p.errs);await b.close();})();
