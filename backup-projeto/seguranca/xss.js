const H=require('./lib-h.js');const {DB}=H;const fs=require('fs');
const W=ms=>new Promise(r=>setTimeout(r,ms));
const sqlTxt=fs.readFileSync('/mnt/project-files/big-bar/dados-exemplo/carregar-dados-exemplo.sql','utf8');
const MODO=process.argv[2]||'texto';
const campos=[];
function P(path){const k=campos.push(path)-1;return '<img src=x onerror=__x('+k+')>"\'><svg onload=__x('+k+')>javascript:__x('+k+')';}
const PULA=/^(id|iid|pid|d|data|hora|abre|fecha|abertaEm|contaEm|abertoEm|fn|forma|t|tipo|venc|pago|em|status|foto|setor|cat|catId|dia|de|ate|ini|fim|mes|v)$/;
function inj(v,path,key){
  if(Array.isArray(v))return v.map((x,i)=>inj(x,path+'['+i+']'));
  if(v&&typeof v==='object'){const o={};for(const k in v)o[k]=inj(v[k],path+'.'+k,k);return o;}
  if(typeof v==='string'){if(MODO==='texto'&&key&&PULA.test(key))return v;return v+P(path);}
  return v;}
const re=/insert into public\.(\w+)\(id,dados\) values\(([^,]+),\$j\$([\s\S]*?)\$j\$/g;let m;
while((m=re.exec(sqlTxt))){const t=m[1],id=m[2].replace(/'/g,'');const d=inj(JSON.parse(m[3]),t+':'+id);
  if(t==='pdv_mesas'){DB.pdv_mesas[id]={id,dados:d};}else DB[t][1]={id:1,dados:d};}
(async()=>{const b=await H.chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:900}});
  await ctx.addInitScript(()=>{window.__xs=[];window.__x=function(k){window.__xs.push(k);};});
  const p=await H.abre(ctx,'u-dono','Big');
  const rotas=['inicio','mesas','cfgmesas','caixa','fechamento','cardapio','horarios','shows','infos','equipe','perfil'];
  for(const k in DB.pdv_mesas){rotas.push('mesa/'+encodeURIComponent(k));rotas.push('conta/'+encodeURIComponent(k));}
  for(const s of ['resumo','pagar','receber','fluxo','contas','dre','acerto','estoque','relatorios'])rotas.push('financeiro/'+s);
  for(const r of rotas){await p.evaluate(r=>location.hash='#'+r,r);await W(500);
    // abre os detalhes/menus
    await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await W(100);}
  // site público
  const c2=await b.newContext();await c2.addInitScript(()=>{window.__xs=[];window.__x=function(k){window.__xs.push(k);};});
  const pub=await c2.newPage();pub.uid=null;pub.errs=[];H.pages.push(pub);await pub.exposeFunction('__db',q=>H.handle(pub,q));await pub.exposeFunction('__rtOn',()=>{});
  await pub.addInitScript(H.FAKE,null);await pub.goto('http://localhost:8765/letreiro/index.html');await W(2500);
  await pub.evaluate(()=>{window.scrollTo(0,document.body.scrollHeight);});await W(800);
  const hrefs=await pub.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=>/^\s*javascript:/i.test(h)));
  const a=await p.evaluate(()=>window.__xs),bb=await pub.evaluate(()=>window.__xs);
  console.log('modo',MODO,'campos injetados',campos.length);
  console.log('PAINEL executou:',[...new Set(a)].map(k=>campos[k]));
  console.log('SITE executou:',[...new Set(bb)].map(k=>campos[k]),'links javascript:',hrefs);
  console.log('erros painel:',p.errs.slice(0,5));console.log('erros site:',pub.errs.slice(0,5));
  await b.close();process.exit(0);})();
