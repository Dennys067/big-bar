/* Testa a camada Supabase com um banco simulado em memória (mesmas regras por papel do RLS).
   Uso: node test-sb.js <pasta-prints>  (servidor local em :8765 servindo out-sb) */
const {chromium}=require('playwright');
const U='http://localhost:8765/letreiro/admin.html';
const {execFileSync}=require('child_process');
const UIDS={'u-dono':'00000000-0000-0000-0000-0000000000d0','u-ze':'00000000-0000-0000-0000-00000000000a','u-sem':'00000000-0000-0000-0000-00000000000b'};
function lit(v){return '$q$'+String(v).replace(/\$q\$/g,'')+'$q$';}
function sql(q,uid){const pre=uid==='root'?'':uid?`set role authenticated; set test.uid='${UIDS[uid]||''}';`:'set role anon;';return execFileSync('psql',['-d','t','-At','-q','-c',pre+q],{encoding:'utf8'}).trim();}
function syncMesas(){let q='delete from pdv_mesas;';for(const k in DB.pdv_mesas)q+=`insert into pdv_mesas(id,dados) values (${lit(k)},${lit(JSON.stringify(DB.pdv_mesas[k].dados))}::jsonb);`;execFileSync('psql',['-d','t','-q','-c',q]);}
function rtCh(ev){for(const p of pages)if(p.rt&&!p.offline&&p.uid)p.evaluate(([t,e])=>window.__rt&&window.__rt(t,e),['chamados',ev]).catch(()=>{});}
function linhaCh(where){const r=sql(`select row_to_json(c) from chamados c where ${where}`,'root');return r?JSON.parse(r.split('\n').pop()):null;}
const SHOTS=process.argv[2]||'.';
const DB={site:{},site_painel:{},cancelamentos:{},fin:{},pdv_geral:{},pdv_caixa:{},pdv_mesas:{},dias_fechados:{}};
const USERS={'u-sem':{papel:'garcom',nome:'Sem',perms:{}},'u-dono':{papel:'dono',nome:'Big'},'u-ze':{papel:'garcom',nome:'Zé',perms:{mesas:2}},'u-cx':{papel:'caixa',nome:'Ana',perms:{mesas:2,caixa:2}}};
const LOG=[];
const D0='00000000-0000-0000-0000-0000000000d0';
const EQUIPE=[{user_id:D0,email:'dono@exemplo.com',nome:'Big',papel:'dono',ativo:true,perms:{},cadastro_ok:true,celular:'67999990000',nascimento:'1985-05-10'},
 {user_id:'u2',email:'bia@exemplo.com',nome:'Bia',papel:'caixa',ativo:true,perms:{mesas:2,caixa:2,cardapio:1},cadastro_ok:true,celular:'67999991111',nascimento:'1995-03-02'},
 {user_id:'u3',email:'ze@exemplo.com',nome:'Zé',papel:'garcom',ativo:true,perms:{mesas:2},cadastro_ok:true,celular:'67999992222',nascimento:'1998-08-20'},
 {user_id:'u4',email:'duda@exemplo.com',nome:'Duda',papel:'garcom',ativo:true,perms:{},cadastro_ok:true,celular:'67999993333',nascimento:'2000-01-15'},
 {user_id:'u5',email:'carlinhos@exemplo.com',nome:'Carlinhos',papel:'garcom',ativo:true,perms:{},cadastro_ok:false}];
const HIST=[['21:31','Bia','caixa','fechou conta','Mesa 9 · R$ 132,00 · crédito e débito'],['21:12','Duda','mesas','pediu a conta','Mesa 15'],['20:40','Zé','mesas','abriu mesa','Mesa 12'],['20:05','Big','cardapio','alterou preço','Heineken 600 ml: R$ 14,00 → R$ 15,00'],['19:00','Bia','caixa','suprimento','R$ 50,00 · Trocado do banco'],['17:02','Bia','caixa','abriu o caixa','Troco inicial R$ 150,00']].map(h=>({em:'2026-11-24T'+h[0]+':00-04:00',quem:h[1],modulo:h[2],acao:h[3],resumo:h[4]}));const pages=[];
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
  if(q.rpc){LOG.push('rpc '+q.rpc+' '+JSON.stringify(q.args||{}));
    const a=q.args||{},u=page.uid||null;
    if(q.rpc==='comanda_mesa'){syncMesas();return {data:JSON.parse(sql(`select comanda_mesa(${lit(a.m)},${lit(a.t)})`)),error:null};}
    if(q.rpc==='chamar_garcom'){const r=sql(`select chamar_garcom(${lit(a.m)},${lit(a.t)},${lit(a.tipo)})`);
      if(r==='ok'){const n=linhaCh('true order by id desc limit 1');rtCh({eventType:'INSERT',new:n,old:{}});}return {data:r,error:null};}
    if(q.rpc==='chamados_pendentes'&&process.env.NOPG)return {data:[],error:null};if(q.rpc==='chamados_pendentes'){const r=sql('select coalesce(json_agg(c),\'[]\') from chamados c where atendido_em is null','root');return {data:JSON.parse(r),error:null};}
    if(q.rpc==='atender_chamado'){const r=sql(`select atender_chamado(${+a.cid})`,u);if(r==='ok')rtCh({eventType:'UPDATE',new:linhaCh('id='+(+a.cid)),old:{}});return {data:r,error:null};}
    if(q.rpc==='qr_lista'){return {data:JSON.parse(sql('select coalesce(json_agg(x),\'[]\') from qr_lista() x',u)),error:null};}
    if(q.rpc==='qr_garantir'){return {data:sql(`select qr_garantir(${+a.n})`,u),error:null};}
    if(q.rpc==='qr_trocar'){return {data:sql(`select qr_trocar(${lit(a.m)})`,u),error:null};}
    return {data:null,error:null};}
  const papel=(USERS[page.uid]||{}).papel;
  if(q.t==='equipe_acesso'&&!q.one&&q.op==='select')return {data:EQUIPE,error:null};
  if(q.t==='equipe_acesso'&&q.op==='update')return {data:[{user_id:'x'}],error:null};
  if(q.t==='historico')return {data:HIST,error:null};
  if(q.t==='equipe_acesso'){const u=USERS[page.uid];return {data:u?{papel:u.papel,nome:u.nome,ativo:true,perms:u.perms||{},cadastro_ok:true}:null,error:null};}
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
  Q.prototype.gte=function(){return this;};Q.prototype.lt=function(){return this;};Q.prototype.update=function(r){this.q.op='update';this.q.row=r;return this;};Q.prototype.delete=function(){this.q.op='delete';return this;};Q.prototype.order=function(){return this;};Q.prototype.limit=function(){return this;};
  Q.prototype.then=function(a,b){return req(this.q).then(a,b);};
  var handlers={};
  window.__rt=function(t,ev){(handlers[t]||[]).forEach(function(h){h(ev);});};
  window.BIG_SB_FAKE={
    from:function(t){return new Q(t);},
    rpc:function(n,a){return req({rpc:n,args:a});},
    channel:function(){var c={on:function(_,f,h){(handlers[f.table]=handlers[f.table]||[]).push(h);return c;},subscribe:function(cb){window.__rtOn();setTimeout(function(){cb('SUBSCRIBED');},0);return c;}};return c;},
    removeChannel:function(){},functions:{invoke:function(n,o){return Promise.resolve({data:{link:'https://dennys067.github.io/big-bar/letreiro/admin.html#convite-exemplo-123'},error:null});}},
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
const ok=(c,m)=>{console.log((c?'OK   ':'FALHA')+' '+m);return c;};
function carregaDemo(){const d=JSON.parse(require('fs').readFileSync(__dirname+'/../demo-carga.json'));
  for(const t of ['site','site_painel','fin','pdv_geral','pdv_caixa'])DB[t][1]={id:1,dados:d[t]};
  for(const k in d.mesas)DB.pdv_mesas[k]={id:k,dados:d.mesas[k]};}
module.exports={handle,FAKE,sql,UIDS,chromium,U,DB,USERS,LOG,pages,abre,ls,ok,carregaDemo};
