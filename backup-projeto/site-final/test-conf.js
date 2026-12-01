// confirmações + sangria escondida, usando o banco simulado do test-sb e dados de exemplo
const {chromium}=require('playwright');const fs=require('fs');
const demo=JSON.parse(fs.readFileSync('../demo-carga.json'));
const DB={site:{1:{id:1,dados:demo.site}},site_painel:{1:{id:1,dados:demo.site_painel}},fin:{1:{id:1,dados:demo.fin}},pdv_geral:{1:{id:1,dados:demo.pdv_geral}},pdv_caixa:{1:{id:1,dados:demo.pdv_caixa}},pdv_mesas:{},dias_fechados:{},cancelamentos:{}};
for(const k in demo.mesas)DB.pdv_mesas[k]={id:k,dados:demo.mesas[k]};
const ok=(c,m)=>console.log((c?'OK   ':'FALHA')+' '+m);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.exposeFunction('__db',q=>{if(q.t==='equipe_acesso')return {data:{papel:'dono',nome:'Big',ativo:true},error:null};const tb=DB[q.t];
  if(q.op==='select'){if(q.one){const r=tb[q.id];return {data:r||null,error:null};}return {data:Object.values(tb),error:null};}
  if(q.op==='delete'){delete tb[q.id];return {data:null,error:null};}tb[q.row.id]={id:q.row.id,dados:q.row.dados};return {data:null,error:null};});
await p.addInitScript(()=>{function Q(t){this.q={t};}Q.prototype.select=function(){this.q.op='select';return this};Q.prototype.eq=function(k,v){this.q.id=v;return this};Q.prototype.maybeSingle=function(){this.q.one=true;return this};
 Q.prototype.upsert=function(r){this.q.op='upsert';this.q.row=r;return this};Q.prototype.insert=function(r){this.q.op='insert';this.q.row=r;return this};Q.prototype.delete=function(){this.q.op='delete';return this};
 Q.prototype.then=function(a,b){return window.__db(this.q).then(a,b)};
 window.BIG_SB_FAKE={from:t=>new Q(t),channel:()=>{const c={on:()=>c,subscribe:()=>c};return c},removeChannel(){},functions:{invoke:()=>Promise.resolve({data:{equipe:[]}})},
  auth:{getSession:()=>Promise.resolve({data:{session:{user:{id:'u',email:'d@t'}}}}),onAuthStateChange(){},refreshSession:()=>Promise.resolve({})}};});
await p.goto('http://localhost:8765/letreiro/admin.html');await p.waitForTimeout(1200);
await p.click('[data-perfil="dono"]');await p.waitForTimeout(500);
await p.evaluate(()=>location.hash='#caixa');await p.waitForTimeout(500);
ok(!(await p.locator('#cx-mov').isVisible()),'sangria/suprimento escondidos no caixa');
ok(await p.locator('.cx-mais summary').isVisible(),'tem "Mais opções do caixa"');
await p.screenshot({path:'../shots/caixa-demo.png',fullPage:false});
await p.click('.cx-mais summary');await p.waitForTimeout(200);
await p.fill('#cx-mv','20,00');await p.fill('#cx-mm','cofre');await p.click('#cx-mov button[type=submit]');await p.waitForTimeout(300);
ok(await p.locator('#certeza-modal').isVisible(),'sangria pede confirmação');
const movs0=DB.pdv_caixa[1].dados.movs.length;
await p.click('#certeza-modal [data-c="nao"]');await p.waitForTimeout(500);
ok(DB.pdv_caixa[1].dados.movs.length===movs0,'"Não" não lança nada');
await p.click('#cx-mov button[type=submit]');await p.waitForTimeout(200);await p.click('#certeza-modal [data-c="sim"]');await p.waitForTimeout(1200);
ok(DB.pdv_caixa[1].dados.movs.length===movs0+1,'"Sim" lança a sangria ('+movs0+'→'+DB.pdv_caixa[1].dados.movs.length+')');
// cancelar item enviado
await p.evaluate(()=>location.hash='#mesa/2');await p.waitForTimeout(400);
const n0=JSON.stringify(DB.pdv_mesas['2'].dados.itens);
await p.locator('[data-acao="m-estornar"]').first().click();await p.waitForTimeout(300);
ok(await p.locator('#certeza-modal').isVisible(),'cancelar item pede confirmação: '+await p.locator('#certeza-h').innerText());
await p.keyboard.press('Escape');await p.waitForTimeout(600);
ok(JSON.stringify(DB.pdv_mesas['2'].dados.itens)===n0,'Esc não cancela o item');
await p.locator('[data-acao="m-estornar"]').first().click();await p.waitForTimeout(200);await p.click('#certeza-modal [data-c="sim"]');await p.waitForTimeout(1200);
ok(JSON.stringify(DB.pdv_mesas['2'].dados.itens)!==n0,'Sim cancela o item');
await p.locator('[data-acao="m-estornar"]').first().click();await p.waitForTimeout(300);await p.screenshot({path:'../shots/certeza.png'});await p.keyboard.press('Escape');
// pagamento pede confirmação com forma e valor
await p.evaluate(()=>location.hash='#conta/4');await p.waitForTimeout(500);
const pg0=JSON.stringify(DB.pdv_mesas['4'].dados.pags||[]);
await p.click('[data-acao="c-pagar"][data-f="pix"]');await p.waitForTimeout(300);
ok(await p.locator('#certeza-modal').isVisible(),'Pix pede confirmação: '+await p.locator('#certeza-h').innerText()+' / '+await p.locator('#certeza-p').innerText());
await p.screenshot({path:'../shots/pagar-certeza.png'});
await p.click('#certeza-modal [data-c="nao"]');await p.waitForTimeout(800);
ok(JSON.stringify(DB.pdv_mesas['4'].dados.pags||[])===pg0,'"Não" não registra pagamento');
await p.click('[data-acao="c-pagar"][data-f="pix"]');await p.waitForTimeout(200);await p.click('#certeza-modal [data-c="sim"]');await p.waitForTimeout(1200);
ok((DB.pdv_mesas['4'].dados.pags||[]).length===JSON.parse(pg0).length+1,'"Sim" registra 1 pagamento');
await p.evaluate(()=>location.hash='#caixa');await p.waitForTimeout(400);
ok(!(await p.locator('#caixa-corpo h3',{hasText:'Pediram a conta'}).count()),'sem o bloco fixo "Pediram a conta"');
ok(await p.locator('#caixa-corpo h3',{hasText:'Mesas abertas'}).count()===1,'lista única "Mesas abertas"');
const m7=DB.pdv_mesas['7'].dados;m7.conta=true;m7.contaEm='22:58';
await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await p.waitForTimeout(2500);
ok(await p.locator('#aviso-conta .ac').count()===1,'aviso apareceu: '+(await p.locator('#aviso-conta').innerText().catch(()=>'')));
await p.screenshot({path:'../shots/aviso-conta.png'});
await p.waitForTimeout(9500);ok(await p.locator('#aviso-conta .ac').count()===0,'aviso sumiu sozinho');
console.log('erros',errs);await b.close();})();
