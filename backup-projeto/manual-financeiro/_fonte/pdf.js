const {chromium}=require('playwright');const D=__dirname;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 for(const [f,out,foot] of [['capa.html','capa.pdf',false],['corpo.html','corpo.pdf',true]]){
  await p.goto('file://'+D+'/'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
  await p.pdf({path:D+'/'+out,format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:foot,headerTemplate:'<span></span>',
   footerTemplate:'<div style="width:100%;font:600 8px Arial;color:#8a8170;padding:0 15mm;display:flex;justify-content:space-between"><span>Manual do Financeiro · Big Bar e Prosa</span><span>página <span class="pageNumber"></span></span></div>'});}
 await b.close();})();
