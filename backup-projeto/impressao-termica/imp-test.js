/* Testa a camada Supabase com um banco simulado em memória (mesmas regras por papel do RLS).
   Uso: node test-sb.js <pasta-prints>  (servidor local em :8765 servindo out-sb) */
const {chromium}=require('playwright');
const U='http://localhost:8765/letreiro/admin.html';
const SHOTS=process.argv[2]||'.';
const DB={site:{},site_painel:{},cancelamentos:{},fin:{},pdv_geral:{},pdv_caixa:{},pdv_mesas:{},dias_fechados:{}};
const USERS={'u-dono':{papel:'dono',nome:'Big'},'u-ze':{papel:'garcom',nome:'Zé'},'u-cx':{papel:'caixa',nome:'Ana'}};
const LOG=[];const pages=[];
function pode(papel,t,acao){
  if(t==='site')return acao==='select'||papel==='dono';
  if(t==='site_painel')return papel==='dono';
  if(t==='fin')return papel==='dono';
  if(t==='pdv_geral')return acao==='select'||papel==='dono'||papel==='caixa';
  if(t==='pdv_caixa')return acao==='select'||papel==='dono'||papel==='caixa';
  if(t==='cancelamentos')return acao==='insert'?!!papel:papel==='dono';
  if(t==='dias_fechados')return acao==='insert'?(papel==='dono'||papel==='caixa'):papel==='dono';
  return !!papel;}
async function handle(page,q){
  if(page.offline)return {offline:true};
  const papel=(USERS[page.uid]||{}).papel;
  if(q.t==='equipe_acesso'){const u=USERS[page.uid];return {data:u?{papel:u.papel,nome:u.nome,ativo:true,perms:u.papel==='garcom'?{mesas:2}:u.papel==='caixa'?{mesas:2,caixa:2}:{}}:null,error:null};}
  const tb=DB[q.t];
  if(q.op==='select'){if(!pode(papel,q.t,'select'))return {data:q.one?null:[],error:null};if(q.one){const r=tb[q.id];return {data:r?{id:r.id,dados:JSON.parse(JSON.stringify(r.dados))}:null,error:null};}return {data:Object.values(tb).map(r=>({id:r.id,dados:JSON.parse(JSON.stringify(r.dados))})),error:null};}
  const acao=q.op==='delete'?'delete':q.op;
  if(!pode(papel,q.t,acao==='upsert'?'insert':acao)){LOG.push(`NEGADO ${USERS[page.uid].nome} ${q.op} ${q.t}`);return {data:null,error:{code:'42501',message:'rls'}};}
  LOG.push(`${USERS[page.uid].nome} ${q.op} ${q.t}${q.t==='pdv_mesas'?' '+(q.row?q.row.id:q.id):''}`);
  let ev;
  if(q.op==='delete'){const old=tb[q.id];delete tb[q.id];if(!old)return {data:null,error:null};ev={eventType:'DELETE',old:{id:q.id},new:null};}
  else if(q.op==='insert'&&tb[q.row.id])return {data:null,error:{code:'23505',message:'dup'}};
  else{tb[q.row.id]={id:q.row.id,dados:q.row.dados};ev={eventType:'UPDATE',new:{id:q.row.id,dados:q.row.dados},old:{}};}
  if(q.t!=='dias_fechados'&&q.t!=='cancelamentos')for(const p of pages)if(p.rt&&!p.offline&&pode((USERS[p.uid]||{}).papel,q.t,'select'))p.evaluate(([t,e])=>window.__rt&&window.__rt(t,e),[q.t,ev]).catch(()=>{});
  return {data:null,error:null};
}
const FAKE=function(uid){
  if(localStorage.getItem('fakeOff'))Object.defineProperty(navigator,'onLine',{configurable:true,get:function(){return false;}});
  if(localStorage.getItem('fakeOut'))uid=null;
  function req(q){return window.__db(q).then(r=>{if(r.offline)throw new TypeError('Failed to fetch');return r;});}
  function Q(t){this.q={t:t};}
  Q.prototype.select=function(){this.q.op='select';return this;};
  Q.prototype.eq=function(k,v){this.q.id=v;return this;};
  Q.prototype.maybeSingle=function(){this.q.one=true;return this;};
  Q.prototype.upsert=function(row){this.q.op='upsert';this.q.row=row;return this;};
  Q.prototype.insert=function(row){this.q.op='insert';this.q.row=row;return this;};
  Q.prototype.delete=function(){this.q.op='delete';return this;};
  Q.prototype.then=function(a,b){return req(this.q).then(a,b);};
  var handlers={};
  window.__rt=function(t,ev){(handlers[t]||[]).forEach(function(h){h(ev);});};
  window.BIG_SB_FAKE={
    from:function(t){return new Q(t);},
    channel:function(){var c={on:function(_,f,h){(handlers[f.table]=handlers[f.table]||[]).push(h);return c;},subscribe:function(cb){window.__rtOn();setTimeout(function(){cb('SUBSCRIBED');},0);return c;}};return c;},
    removeChannel:function(){},
    auth:{getSession:function(){return Promise.resolve({data:{session:uid?{user:{id:uid,email:uid+'@t'}}:null}});},
      onAuthStateChange:function(){},refreshSession:function(){return Promise.resolve({});},
      signOut:function(){localStorage.setItem('fakeOut','1');return Promise.resolve({});}}
  };
};
async function abre(ctx,uid,nome){
  const p=await ctx.newPage();p.uid=uid;p.errs=[];p.nome=nome;pages.push(p);
  p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>{if(m.type()==='error')p.errs.push(m.text());});
  await p.exposeFunction('__db',q=>handle(p,q));
  await p.exposeFunction('__rtOn',()=>{p.rt=true;});
  await p.addInitScript(FAKE,uid);
  await p.goto(U);await p.waitForTimeout(1500);return p;}
const ls=(p,k)=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)||'null'),k);
async function addItem(p,mesa,n){await p.evaluate(m=>location.hash='#mesa/'+m,mesa);await p.waitForTimeout(400);
  for(let i=0;i<n;i++) await p.locator('#t-mesa .pick-it:not([disabled])').nth(i).click();
  await p.locator('[data-acao="m-enviar"]').first().click();await p.waitForTimeout(400);}
const ok=(c,m)=>console.log((c?'OK   ':'FALHA')+' '+m);
const QZ=function(){var on=false;window.__prints=[];window.qz={websocket:{isActive:()=>on,connect:()=>{if(localStorage.getItem('qzOff'))return Promise.reject(new Error('x'));on=true;return Promise.resolve();}},
  printers:{find:()=>Promise.resolve(['Microsoft Print to PDF','POS-80 Termica'])},configs:{create:(n)=>({n})},
  print:(c,d)=>{if(localStorage.getItem('papelOff'))return Promise.reject(new Error('offline'));window.__prints.push({imp:c.n,txt:d[0].data});return Promise.resolve();},
  security:{setCertificatePromise(){},setSignatureAlgorithm(){},setSignaturePromise(){}}};};
const pick=async(B,t)=>{await B.locator('#t-mesa .pick-it:not([disabled])',t?{hasText:t}:{}).last().click();await B.waitForTimeout(150);if(await B.locator('#pick-preco-in').isVisible()){await B.fill('#pick-preco-in','8,00');await B.click('[data-acao="m-preco-ok"]');await B.waitForTimeout(150);}};
const dec=require('./esc.js');const txt=s=>dec(s,48).txt;
(async()=>{
  const b=await chromium.launch();
  const cA=await b.newContext({viewport:{width:1280,height:900}}),cB=await b.newContext({viewport:{width:390,height:844}});
  await cA.addInitScript(QZ);
  const A=await abre(cA,'u-dono','dono');if(await A.locator('[data-perfil="dono"]').isVisible())await A.click('[data-perfil="dono"]');await A.waitForTimeout(800);
  const B=await abre(cB,'u-ze','garcom');await B.waitForTimeout(800);
  // estação: liga no caixa
  await A.evaluate(()=>location.hash='#caixa');await A.waitForTimeout(500);
  ok(await A.locator('#imp-card').count()===1,'cartão Impressora térmica na aba Caixa');
  await A.locator('#imp-card summary').click();
  await A.locator('[data-imp="ligada"]').check();await A.waitForTimeout(800);
  const cfg=await ls(A,'painelBig.imp.cfg');ok(cfg.ligada&&cfg.impBar==='POS-80 Termica'&&cfg.impCozinha==='POS-80 Termica','achou e escolheu a térmica: '+JSON.stringify(cfg));
  await A.screenshot({path:SHOTS+'/imp-config.png',fullPage:true});
  await A.click('[data-imp-acao="ver"]');await A.waitForTimeout(300);
  await A.waitForTimeout(500);await A.locator('#imp-card').screenshot({path:SHOTS+'/imp-previa.png'});
  await A.click('[data-imp-acao="teste"]');await A.waitForTimeout(800);
  let pr=await A.evaluate(()=>window.__prints);ok(pr.length===2,'teste: 2 papéis ('+pr.length+')');
  await A.evaluate(()=>window.__prints=[]);
  // garçom lança porção + bebida na mesa 4
  await B.evaluate(()=>location.hash='#mesa/4');await B.waitForTimeout(400);
  await B.locator('#t-mesa .pick-it:not([disabled])').first().click();
  // bebida: troca categoria
  const cats=await B.locator('[data-acao="m-cat"]').allInnerTexts();
  const bi=cats.findIndex(c=>/bebida/i.test(c));await B.locator('[data-acao="m-cat"]').nth(bi).click();await B.waitForTimeout(200);
  await pick(B,'Chopp');await pick(B,'Chopp');
  await B.locator('[data-acao="m-enviar"]').first().click();await B.waitForTimeout(3500);
  pr=await A.evaluate(()=>window.__prints);
  ok(pr.length===2,'pedido do garçom saiu em '+pr.length+' papéis');
  const coz=pr.find(p=>/COZINHA/.test(txt(p.txt))),bar=pr.find(p=>/^\s+BAR\s+$/m.test(txt(p.txt)));
  ok(coz&&bar,'um papel da COZINHA e um do BAR');
  if(coz)console.log(txt(coz.txt));if(bar)console.log(txt(bar.txt));
  ok(bar&&/2x/.test(txt(bar.txt))&&!/R\$/.test(txt(bar.txt)),'bar com 2x e sem preço');
  // não imprime de novo
  await A.waitForTimeout(3000);ok((await A.evaluate(()=>window.__prints.length))===2,'não repete o pedido');
  // reimpressão pedida pelo garçom
  await B.click('[data-imp-acao="reimp"]');await B.waitForTimeout(3500);
  pr=await A.evaluate(()=>window.__prints);ok(pr.length===4&&/REIMPRESSÃO/.test(txt(pr[3].txt)),'reimpressão pedida no celular saiu na estação ('+pr.length+')');
  // conta na térmica
  await A.evaluate(()=>location.hash='#conta/4');await A.waitForTimeout(500);
  await A.click('#imp-conta');await A.waitForTimeout(2500);
  pr=await A.evaluate(()=>window.__prints);const ct=pr[pr.length-1];ok(/CONTA/.test(txt(ct.txt))&&/TOTAL/.test(txt(ct.txt)),'conta impressa');console.log(txt(ct.txt));
  // impressora desligada: aviso e fila
  await A.evaluate(()=>{localStorage.setItem('papelOff','1');window.__prints=[];});
  await B.evaluate(()=>location.hash='#mesa/6');await B.waitForTimeout(400);
  await pick(B);await B.locator('[data-acao="m-enviar"]').first().click();await A.waitForTimeout(3000);
  ok(await A.locator('#imp-aviso').isVisible(),'aviso vermelho quando não imprime');
  await A.screenshot({path:SHOTS+'/imp-aviso.png'});
  await A.evaluate(()=>localStorage.removeItem('papelOff'));await A.click('#imp-aviso button');await A.waitForTimeout(1500);
  ok((await A.evaluate(()=>window.__prints.length))===1&&!(await A.locator('#imp-aviso').count()),'voltou: saiu da fila e o aviso sumiu');
  // recarregar a estação não reimprime
  await A.reload();await A.waitForTimeout(4000);ok((await A.evaluate(()=>window.__prints.length))===0,'recarregar a estação não reimprime nada');
  await B.screenshot({path:SHOTS+'/imp-mesa-celular.png',fullPage:true});
  console.log('erros:',A.errs,B.errs);
  await b.close();
})();
