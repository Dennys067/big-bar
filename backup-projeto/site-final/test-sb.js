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
(async()=>{
  const b=await chromium.launch();
  const cA=await b.newContext({viewport:{width:1280,height:850}}),cB=await b.newContext({viewport:{width:390,height:844}});
  // deslogado
  const X=await abre(await b.newContext(),null,'x');
  ok(await X.locator('#form-entrar').isVisible(),'sem login mostra a tela de entrar');
  ok(await X.locator('#esqueci').isVisible(),'tem "Esqueci a senha"');
  // dono abre: semeia o banco vazio
  const A=await abre(cA,'u-dono','dono');
  ok(await A.locator('[data-perfil]').first().isVisible(),'dono escolhe perfil');
  await A.click('[data-perfil="dono"]');await A.waitForTimeout(800);
  ok(DB.site_painel[1]&&DB.site[1]&&DB.fin[1]&&DB.pdv_geral[1]&&DB.pdv_caixa[1],'banco vazio recebeu site, financeiro, geral e caixa do dono');
  // garçom
  const B=await abre(cB,'u-ze','garcom');await B.waitForTimeout(800);
  ok(await B.locator('#t-mesas').isVisible(),'garçom cai direto em Mesas');
  ok(!(await B.locator('[data-acao="trocar-perfil"]').isVisible()),'garçom não vê "Trocar perfil"');
  ok(await ls(B,'painelBig.fin.v1')===null,'garçom não recebe o financeiro');
  await A.waitForTimeout(500);
  await B.evaluate(()=>location.hash='#caixa');await B.waitForTimeout(300);
  ok(await B.evaluate(()=>location.hash)!=='#caixa'||await B.locator('#t-caixa').isHidden(),'garçom não abre o caixa');
  // mesas ao mesmo tempo
  await addItem(B,'3',2);
  await Promise.all([addItem(A,'5',1),addItem(B,'7',1)]);await A.waitForTimeout(1200);
  let pa=await ls(A,'painelBig.pdv.v1'),pb=await ls(B,'painelBig.pdv.v1');
  ok(['3','5','7'].every(k=>pa.mesas[k]&&pb.mesas[k]),'mesas 3, 5 e 7 nos dois aparelhos: A='+Object.keys(pa.mesas)+' B='+Object.keys(pb.mesas));
  ok(Object.keys(DB.pdv_mesas).sort().join()==='3,5,7','banco tem as 3 mesas');
  // dono cancela item enviado: vai pro registro só-de-inserir
  await A.evaluate(()=>location.hash='#mesa/3');await A.waitForTimeout(400);
  const est=A.locator('[data-acao="m-estornar"]');ok(await est.count()>0,'dono tem botão de cancelar item enviado');
  if(await est.count()){await est.first().click();await A.waitForTimeout(200);await A.click('#certeza-modal [data-c="sim"]');await A.waitForTimeout(1000);}
  ok(Object.keys(DB.cancelamentos).length===1,'cancelamento registrado à parte ('+Object.keys(DB.cancelamentos).length+')');
  // sem internet
  B.offline=true;await B.evaluate(()=>{localStorage.setItem('fakeOff','1');Object.defineProperty(navigator,'onLine',{configurable:true,get:()=>false});window.dispatchEvent(new Event('offline'));});
  await addItem(B,'9',1);await B.waitForTimeout(600);
  const fila=await ls(B,'painelBig.fila.v1');
  ok(Object.keys(fila).some(k=>k==='mesa:9'),'sem internet: mesa 9 ficou na fila do aparelho');
  ok(await B.locator('#big-net').isVisible(),'faixa avisa: '+await B.locator('#big-net').innerText());
  await B.evaluate(()=>document.querySelector('[data-acao="sair"]')&&document.querySelector('[data-acao="sair"]').click());await B.waitForTimeout(500);
  ok(await B.evaluate(()=>!!localStorage.getItem('painelBig.entrou')),'não deixa sair com coisa na fila');
  await B.reload().catch(()=>{});await B.waitForTimeout(1500);
  ok(Object.keys(await ls(B,'painelBig.fila.v1')).includes('mesa:9'),'fila sobrevive a recarregar sem internet');
  ok((await ls(B,'painelBig.pdv.v1')).mesas['9'],'mesa 9 continua na tela depois de recarregar sem internet');
  B.offline=false;await B.evaluate(()=>{localStorage.removeItem('fakeOff');Object.defineProperty(navigator,'onLine',{configurable:true,get:()=>true});window.dispatchEvent(new Event('online'));});await B.waitForTimeout(1500);
  ok(DB.pdv_mesas['9'],'voltou a internet: mesa 9 subiu');
  ok(Object.keys(await ls(B,'painelBig.fila.v1')).length===0,'fila vazia');
  pa=await ls(A,'painelBig.pdv.v1');ok(pa.mesas['9'],'dono viu a mesa 9');
  // mudança feita no banco enquanto B estava fora (A fecha mesa 5 direto, B sem tempo real) -> B confere ao voltar
  // dono fecha a conta da mesa 3 no caixa: abre o caixa e recebe
  await A.evaluate(()=>{location.hash='#caixa';});await A.waitForTimeout(400);
  // garçom tenta mexer no caixa via dados (não deve ir pro banco)
  ok(!LOG.some(l=>l.startsWith('Zé')&&(l.includes('pdv_caixa')||l.includes('pdv_geral'))),'garçom nunca gravou no caixa nem no geral');
  ok(!LOG.some(l=>l.startsWith('Zé')&&(l.includes(' fin')||l.includes(' site'))),'garçom nunca gravou site nem financeiro');
  ok(!LOG.some(l=>l.startsWith('NEGADO')),'nenhuma gravação negada: '+LOG.filter(l=>l.startsWith('NEGADO')).join('; '));
  // dono muda preço; garçom vê o cardápio novo
  await A.evaluate(()=>location.hash='#cardapio');await A.waitForTimeout(500);
  await A.locator('#t-cardapio .preco input').first().fill('39,90');
  await A.locator('#t-cardapio [data-acao="salvar"]').first().click();await A.waitForTimeout(1000);
  ok(JSON.stringify(DB.site[1].dados).includes('39,90'),'preço novo no banco');
  ok(JSON.stringify(await ls(B,'painelBig.v1')).includes('39,90'),'garçom recebeu o cardápio novo');
  // recarregar dono
  await A.reload();await A.waitForTimeout(1500);
  pa=await ls(A,'painelBig.pdv.v1');ok(['3','5','7','9'].every(k=>pa.mesas[k]),'dono recarregou e tem as 4 mesas');

  // custo fora do site público
  await A.evaluate(()=>location.hash='#cardapio');await A.waitForTimeout(400);
  const cu=A.locator('#t-cardapio [data-k="custo"]').first();
  if(await cu.count()){await cu.fill('12,00');await cu.dispatchEvent('change');await A.locator('#t-cardapio [data-acao="salvar"]').first().click().catch(()=>{});await A.waitForTimeout(1000);
    ok(JSON.stringify(DB.site_painel[1].dados).includes('"custo"'),'custo guardado na parte privada');
    ok(!JSON.stringify(DB.site[1].dados).includes('"custo"'),'custo NÃO vai pro site público');}
  else ok(false,'não achei o campo de custo');
  // foto de cartaz perigosa é descartada
  DB.site_painel[1].dados.shows=[{id:'s1',artista:'X',data:'2030-01-01',hora:'21:00',foto:'javascript:alert(1)"><img src=x onerror=alert(2)>'}];
  await A.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await A.waitForTimeout(1200);
  const sh=(await ls(A,'painelBig.v1')).shows;ok(sh.length===1&&sh[0].foto==='','foto perigosa virou vazia: '+JSON.stringify(sh));
  // dois caixas no mesmo dia: vendas de um não apagam as do outro
  DB.pdv_caixa[1].dados.vendas.push({id:'vOutro',total:1000,itens:[]});
  await A.evaluate(()=>{const P=JSON.parse(localStorage.getItem('painelBig.pdv.v1'));P.caixa.vendas.push({id:'vDaqui',total:2000,itens:[]});localStorage.setItem('painelBig.pdv.v1',JSON.stringify(P));BIG_SYNC.mudou('pdv');});
  await A.waitForTimeout(1200);
  const vs=DB.pdv_caixa[1].dados.vendas.map(v=>v.id).join(',');ok(vs.includes('vOutro')&&vs.includes('vDaqui'),'banco ficou com as duas vendas: '+vs);
  const vl=(await ls(A,'painelBig.pdv.v1')).caixa.vendas.map(v=>v.id).join(',');ok(vl.includes('vOutro')&&vl.includes('vDaqui'),'aparelho mostra as duas: '+vl);
  // caixa sumiu do banco: mesas e equipe continuam
  delete DB.pdv_caixa[1];
  await A.reload();await A.waitForTimeout(1500);
  pa=await ls(A,'painelBig.pdv.v1');ok(Object.keys(pa.mesas).length===4&&DB.pdv_geral[1]&&DB.pdv_caixa[1],'sem caixa no banco: mesas ('+Object.keys(pa.mesas).length+') e geral ficam, caixa novo criado');
  ok(Object.keys(DB.pdv_mesas).length===4,'nenhuma mesa apagada no banco');
  // fila de outro login não sobe com o login errado
  const n1=LOG.length;
  await B.evaluate(()=>{localStorage.setItem('painelBig.fila.v1',JSON.stringify({'mesa:77':{t:'pdv_mesas',id:'77',dados:{id:'77',itens:[]},n:'x'}}));localStorage.setItem('painelBig.fila.uid','u-outro');});
  await B.reload();await B.waitForTimeout(1500);
  ok(!DB.pdv_mesas['77']&&!LOG.slice(n1).some(l=>l.includes('mesas 77')),'fila de outro login não foi enviada pelo Zé');
  ok(await B.evaluate(()=>!!localStorage.getItem('painelBig.fila.outro')),'fila de outro login guardada à parte');
  // caixa não vê o financeiro; o dia que ele fecha entra no financeiro pelo dono
  const C=await abre(await b.newContext({viewport:{width:1024,height:768}}),'u-cx','caixa');await C.waitForTimeout(800);
  ok(await ls(C,'painelBig.fin.v1')===null,'caixa não recebe o financeiro');
  ok(await C.locator('[data-aba="financeiro"]').count()===0,'caixa não tem aba Financeiro');
  const diasAntes=(await ls(A,'painelBig.fin.v1')).dias.length;
  DB.dias_fechados['dia-2026-11-18-x']={id:'dia-2026-11-18-x',dados:{caixa:{data:'2026-11-18',vendas:[{id:'v1',total:5000,garcom:'Zé',pags:[{f:'pix',valor:5000}],itens:[{nome:'Batata',qtd:1,unit:5000,por:'Zé'}]}],movs:[]},fechadoPor:'Ana'}};
  await A.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await A.waitForTimeout(1500);
  const fa=await ls(A,'painelBig.fin.v1');ok(fa.dias.length===diasAntes+1&&fa.importados.includes('dia-2026-11-18-x'),'dono importou o dia fechado pelo caixa ('+diasAntes+'→'+fa.dias.length+')');
  ok((DB.fin[1].dados.importados||[]).includes('dia-2026-11-18-x'),'financeiro no banco marcou o dia como importado');
  await A.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await A.waitForTimeout(1200);
  ok((await ls(A,'painelBig.fin.v1')).dias.length===diasAntes+1,'não importa o mesmo dia duas vezes');
  ok(!LOG.some(l=>l.startsWith('Ana')&&l.includes(' fin')),'caixa nunca gravou no financeiro');
  // sem gravações repetidas à toa
  const n0=LOG.length;await A.waitForTimeout(500);await A.evaluate(()=>location.hash='#mesas');await B.evaluate(()=>location.hash='#mesas');await A.waitForTimeout(1500);
  ok(LOG.length===n0,'navegar não gera gravação ('+(LOG.length-n0)+' extras)');
  await A.screenshot({path:SHOTS+'/sb-A-mesas.png'});await B.screenshot({path:SHOTS+'/sb-B-mesas.png'});
  // sair
  await B.evaluate(()=>document.querySelector('[data-acao="sair"]').click());await B.waitForTimeout(800);
  ok(!(await B.evaluate(()=>localStorage.getItem('painelBig.pdv.v1'))),'sair apaga os dados do aparelho');
  console.log('erros A:',A.errs,' B:',B.errs);
  console.log('LOG:',LOG.join(' | '));
  await b.close();
})();
