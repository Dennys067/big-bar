const {chromium}=require('playwright');
const OUT=process.argv[2];
(async()=>{
 const b=await chromium.launch();
 for(const site of ['letreiro','revista']){
  const ctx=await b.newContext({viewport:{width:1366,height:850}});
  const p=await ctx.newPage(); const errs=[];
  p.on('pageerror',e=>errs.push('pageerror '+e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto(`http://localhost:8765/${site}/index.html`,{waitUntil:'networkidle'});
  await p.screenshot({path:`${OUT}/${site}-site-pc.png`,fullPage:true});
  // admin
  await p.click('.area-dono'); await p.waitForLoadState('networkidle');
  await p.screenshot({path:`${OUT}/${site}-adm-entrar.png`});
  await p.fill('#email','dona@big.com'); await p.fill('#senha','123'); await p.click('#form-entrar button[type=submit]');
  await p.click('[data-perfil="dono"]'); await p.waitForTimeout(400);
  await p.screenshot({path:`${OUT}/${site}-adm-inicio.png`,fullPage:true});
  await p.goto(`http://localhost:8765/${site}/admin.html#cardapio`); await p.waitForTimeout(400);
  const pr=p.locator('#t-cardapio .preco input').first(); await pr.fill('39,90');
  await p.locator('#t-cardapio [data-acao="salvar"]').first().click(); await p.waitForTimeout(300);
  await p.screenshot({path:`${OUT}/${site}-adm-cardapio.png`});
  await p.goto(`http://localhost:8765/${site}/admin.html#infos`); await p.waitForTimeout(400);
  await p.screenshot({path:`${OUT}/${site}-adm-infos.png`,fullPage:true});
  // set aviso + show via storage (simula o resto do painel)
  const key=site==='letreiro'?'painelBig.v1':'painelBigRevista.v1';
  await p.evaluate(k=>{const d=JSON.parse(localStorage.getItem(k));d.info.aviso='Hoje tem chopp em dobro até 20h';d.info.avisoLigado=true;d.info.whatsapp='67999998888';d.info.rua='Rua Teste, 123';
    const t=new Date();t.setDate(t.getDate()+3);d.shows=[{id:'s1',data:t.toISOString().slice(0,10),hora:'21:00',artista:'Fulano e Banda',estilo:'Sertanejo',foto:''}];localStorage.setItem(k,JSON.stringify(d));},key);
  await p.click('a[href="index.html"] >> nth=0'); await p.waitForLoadState('networkidle');
  const txt=await p.evaluate(()=>document.body.innerText);
  console.log(site,'preço 39,90:',txt.includes('39,90'),'aviso:',txt.includes('chopp em dobro'),'show:',txt.includes('Fulano e Banda'),'zap:',txt.includes('(67) 99999-8888'), 'wa link:', await p.evaluate(()=>document.querySelector('a[href^="https://wa.me/"]').href));
  console.log(site,'agora:',await p.evaluate(()=>document.getElementById('big-agora')&&document.getElementById('big-agora').textContent));
  await p.screenshot({path:`${OUT}/${site}-site-pc-editado.png`,fullPage:true});
  await ctx.close();
  const m=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
  const q=await m.newPage(); q.on('pageerror',e=>errs.push('m '+e.message));
  await q.goto(`http://localhost:8765/${site}/index.html`,{waitUntil:'networkidle'});
  await q.screenshot({path:`${OUT}/${site}-site-cel.png`,fullPage:true});
  await m.close();
  console.log(site,'erros:',errs);
 }
 await b.close();
})();
