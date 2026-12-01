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
const dec=require('./esc.js');
(async()=>{
  const b=await chromium.launch();const cA=await b.newContext({viewport:{width:1400,height:900},deviceScaleFactor:2});
  const A=await abre(cA,'u-dono','dono');if(await A.locator('[data-perfil="dono"]').isVisible())await A.click('[data-perfil="dono"]');await A.waitForTimeout(800);
  const res=await A.evaluate(()=>{
    const T=window.__bigImp._t;T.cfg.modelo='1';const L=(n,p,q,o)=>({id:'l'+Math.random(),iid:'',nome:n,preco:p,qtd:q,obs:o&&o.obs||'',adic:o&&o.adic||[],sabor:o&&o.sabor||'',env:true,hora:'20:56',por:'Zé'});
    const base={id:'4',nome:'',garcom:'Zé',abertaEm:'19:42',servico:true,desc:{t:'pct',v:'5'},pessoas:3,pags:[{f:'pix',valor:10000,rec:10000}]};
    const coz=[L('Frango a passarinho',3500,1),L('Panceta de rolo',5500,1,{obs:'Bem sequinha, sem cebola. Cliente tem alergia a camarão: não usar a mesma frigideira da porção de camarão, por favor!'}),
      L('Espeto completo',2500,2,{sabor:'Carne',adic:[{nome:'Farofa',preco:600},{nome:'Vinagrete',preco:600}]}),
      L('Filé de carne com acompanhamento de mandioca frita e molho especial da casa',7000,1,{obs:'Ponto: mal passado'}),L('Tábua de frios',6500,1)];
    const bar=[L('Chopp caneca 330 ml',900,3),L('Corona long neck',1200,1),L('Refrigerante',600,2),L('Água sem gás',400,1),L('Spaten ou Original 600 ml',1500,2),L('Dose de whisky',1800,1)];
    const muitos=[];for(let i=1;i<=18;i++)muitos.push(L('Item número '+i+' da porção',1000+i*100,(i%3)+1));
    const out={};
    [80,58].forEach(p=>{T.cfg.papel=p;
      const m={...base,itens:coz.concat(bar)};
      out[p]={coz:T.ticketSetor(m,'cozinha',coz),bar:T.ticketSetor(m,'bar',bar),conta:T.ticketConta(m),muitos:T.ticketConta({...base,servico:false,desc:{t:'rs',v:''},pessoas:1,pags:[],itens:muitos}),
        reimp:T.ticketSetor({...base,id:'balcao',itens:bar},'bar',bar.slice(0,2),true)};
      Object.keys(out[p]).forEach(k=>{out[p][k]=btoa(String.fromCharCode.apply(null,out[p][k]));});});
    T.cfg.papel=80;return out;});
  const now=new Date(),hh=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0'),dd=now.toLocaleDateString('pt-BR');
  for(const p of [80,58]){const W=p===80?48:32;
    for(const k of Object.keys(res[p])){const d=dec(res[p][k],W);
      ok(!d.over.length,`${p}mm ${k}: nenhuma linha passa de ${W} colunas`+(d.over.length?' -> '+d.over.join(' | '):''));
      ok(d.raster&&d.raster.wb===(p===80?72:48)&&d.raster.h>60&&d.raster.h<260,`${p}mm ${k}: logo em bitmap ${d.raster.wb*8}x${d.raster.h} pontos`);
      ok(d.cut===1&&d.cp===3&&d.chinOff,`${p}mm ${k}: corte, página CP860 e modo chinês desligado`);
      ok(d.txt.includes('Impresso em: '+dd)&&/às \d\d:\d\d/.test(d.txt)&&d.txt.includes('Obrigado pela preferência!'),`${p}mm ${k}: rodapé com data/hora da impressão`);
      if(k==='coz'||k==='bar')ok(!/R\$/.test(d.txt),`${p}mm ${k}: sem preço`);
    }
    const c=dec(res[p].coz,W).txt,bb=dec(res[p].bar,W).txt,ct=dec(res[p].conta,W).txt;
    ok(c.includes('PEDIDO: 20:56')&&c.includes('GARÇOM: ZÉ')&&c.includes('MESA 04'),`${p}mm: mesa, hora do pedido e garçom`);
    ok(c.includes('ATENÇÃO: PEDIDO COM OBSERVAÇÃO')&&c.includes('OBSERVAÇÃO')&&c.replace(/\s+/g,' ').includes('não usar a mesma frigideira da porção de camarão, por favor!'),`${p}mm: observação longa inteira e destacada`);
    ok(!/CHOPP|CORONA/.test(c)&&!/PANCETA|ESPETO/.test(bb),`${p}mm: cozinha sem bebida, bar sem comida`);
    ok(c.replace(/\s+/g,' ').includes('FILÉ DE CARNE COM ACOMPANHAMENTO DE MANDIOCA FRITA E MOLHO ESPECIAL DA CASA'),`${p}mm: nome grande quebrado sem cortar palavra`);
    ok(/Acréscimo: serviço/.test(ct)&&/Desconto \(5%\)/.test(ct)&&/TOTAL/.test(ct)&&/PAGAMENTOS/.test(ct)&&/Falta pagar/.test(ct),`${p}mm: conta com acréscimo, desconto, total e pagamentos`);
    if(p===58)console.log(ct);
  }
  const dc=dec(res[80].muitos,48).txt;ok((dc.match(/R\$/g)||[]).length>=19,'conta com 18 itens');
  // prévia: desenha cada papel com o mesmo motor do painel
  await A.evaluate(r=>{document.body.innerHTML='<div id="pv" style="display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start;padding:20px;background:#ddd"></div>';
    const T=window.__bigImp._t;T.cfg.modelo='1';const pv=document.getElementById('pv');
    const nomes={coz:'Cozinha',bar:'Bar',conta:'Conta',muitos:'Conta com muitos itens',reimp:'Reimpressão (balcão)'};
    [80,58].forEach(p=>{T.cfg.papel=p;Object.keys(r[p]).forEach(k=>{const u=Uint8Array.from(atob(r[p][k]),c=>c.charCodeAt(0));const f=T.papelEl(u,nomes[k]+' · '+p+' mm');f.dataset.k=p+k;pv.appendChild(f);});});},res);
  await A.addStyleTag({content:'.imp-papel{margin:0;background:#fff;box-sizing:border-box;padding:4mm 0 6mm;display:flex;flex-direction:column;align-items:center;box-shadow:3px 4px 0 rgba(0,0,0,.35)}.imp-papel figcaption{align-self:stretch;margin:-4mm 0 3mm;padding:6px 10px;background:#efe9da;font:700 12px Arial;text-transform:uppercase}'});
  for(const k of ['80coz','80bar','80conta','58coz','58bar','58conta','80muitos','80reimp'])await A.locator(`[data-k="${k}"]`).screenshot({path:`m1-${k}.png`});
  console.log('erros:',A.errs);await b.close();})();
