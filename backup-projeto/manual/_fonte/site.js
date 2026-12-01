const H=require('./h.js');H.carrega();
(async()=>{const b=await H.chromium.launch();
 for(const [n,o] of [['pc',{deviceScaleFactor:1,viewport:{width:1280,height:800}}],['cel',{deviceScaleFactor:1,viewport:{width:390,height:844},isMobile:true,hasTouch:true}]]){
 const c=await H.ctx(b,o);const p=await H.abreSite(c);
 
 
 await p.screenshot({path:'ex/site-'+n+'.png',fullPage:true});
 const secs=await p.evaluate(()=>[...document.querySelectorAll('section,header,footer,nav')].map(s=>s.tagName+'#'+s.id+'.'+s.className+' y='+Math.round(s.getBoundingClientRect().top+scrollY)));console.log(n,secs.join('\n'));}
 await b.close();})();
