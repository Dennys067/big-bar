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
  if(q.t==='equipe_acesso'){const u=USERS[page.uid];return {data:u?{papel:u.papel,nome:u.nome,ativo:true}:null,error:null};}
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
  print:(c,d)=>{if(localStorage.getItem('papelOff'))return Promise.reject(new Error('offline'));window.__prints.push({imp:c.n,txt:d[0]});return Promise.resolve();},
  security:{setCertificatePromise(){},setSignatureAlgorithm(){},setSignaturePromise(){}}};};
const pick=async(B)=>{await B.locator('#t-mesa .pick-it:not([disabled])').first().click();await B.waitForTimeout(150);if(await B.locator('#pick-preco-in').isVisible()){await B.fill('#pick-preco-in','8,00');await B.click('[data-acao="m-preco-ok"]');await B.waitForTimeout(150);}};
const txt=s=>s.replace(/\x1B@|\x1B[aE][\s\S]|\x1D![\s\S]|\x1DV[\s\S]/g,'');
(async()=>{
  const b=await chromium.launch();
  const cA=await b.newContext({viewport:{width:1280,height:900}}),cB=await b.newContext({viewport:{width:390,height:844}});
  await cA.addInitScript(QZ);
  const A=await abre(cA,'u-dono','dono');await A.click('[data-perfil="dono"]');await A.waitForTimeout(800);
  const B=await abre(cB,'u-ze','garcom');await B.waitForTimeout(800);
  await A.evaluate(()=>location.hash='#caixa');await A.waitForTimeout(500);
  await A.locator('#imp-card summary').click();await A.locator('[data-imp="ligada"]').check();await A.waitForTimeout(800);
  await B.evaluate(()=>location.hash='#mesa/4');await B.waitForTimeout(400);
  const cat=async n=>{const c=await B.locator('[data-acao="m-cat"]').allInnerTexts();await B.locator('[data-acao="m-cat"]').nth(c.findIndex(x=>new RegExp(n,'i').test(x))).click();await B.waitForTimeout(200);};
  const it=async (n,k=1)=>{for(let i=0;i<k;i++){await B.locator('#t-mesa .pick-it:not([disabled])',{hasText:n}).first().click();await B.waitForTimeout(150);if(await B.locator('#pick-preco-in').isVisible()){await B.fill('#pick-preco-in','9,00');await B.click('[data-acao="m-preco-ok"]');await B.waitForTimeout(150);}}};
  await cat('Por');await it('Frango a passarinho');await it('Panceta');
  await cat('Esp');await it('Espeto completo',2);
  await cat('Beb');await it('Chopp',3);await it('Corona');await it('Refrigerante',2);
  // observação na panceta e sabor nos espetos
  const obs=B.locator('[data-k="obs"]');const n=await obs.count();console.log('obs',n);
  if(n>1){await obs.nth(1).fill('Bem sequinha, sem cebola');await obs.nth(1).dispatchEvent('change');await obs.nth(1).blur();}
  const sab=B.locator('[data-acao="m-sabor"]');console.log('sabor',await sab.count());if(await sab.count())await sab.first().click();
  await B.waitForTimeout(300);await B.locator('[data-acao="m-enviar"]').first().click();await A.waitForTimeout(3500);
  await A.evaluate(()=>location.hash='#conta/4');await A.waitForTimeout(500);await A.click('#imp-conta');await A.waitForTimeout(2500);
  const pr=await A.evaluate(()=>window.__prints);require('fs').writeFileSync('prints.json',JSON.stringify(pr));console.log(pr.length);
  await b.close();})();
