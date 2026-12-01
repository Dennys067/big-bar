const H=require('./lib-h.js');const fs=require('fs');
const W=ms=>new Promise(r=>setTimeout(r,ms));
function carrega(){const t=fs.readFileSync('/mnt/project-files/big-bar/dados-exemplo/carregar-dados-exemplo.sql','utf8');
 const re=/insert into public\.(\w+)\(id,dados\) values\(('?[\w-]+'?),\$j\$([\s\S]*?)\$j\$/g;let m;
 while((m=re.exec(t))){const tb=m[1],id=m[2].replace(/'/g,'');H.DB[tb][id]={id:tb==='pdv_mesas'?id:1,dados:JSON.parse(m[3])};}}
async function ctx(b,opt){const c=await b.newContext(Object.assign({viewport:{width:1280,height:800},deviceScaleFactor:2,timezoneId:'America/Campo_Grande',locale:'pt-BR'},opt||{}));
 await c.route('http://localhost:8765/**',r=>{const u=new URL(r.request().url());let f='/home/user/big-bar'+decodeURIComponent(u.pathname);if(f.endsWith('/'))f+='index.html';if(!fs.existsSync(f))return r.fulfill({status:404,body:''});const ext=f.split('.').pop();const ct={html:'text/html; charset=utf-8',js:'application/javascript',css:'text/css',jpg:'image/jpeg',png:'image/png',svg:'image/svg+xml',ico:'image/x-icon',json:'application/json',webmanifest:'application/manifest+json'}[ext]||'application/octet-stream';r.fulfill({status:200,contentType:ct,body:fs.readFileSync(f)});});
 await c.clock.setFixedTime(new Date('2026-11-24T21:35:00-04:00'));return c;}
const abre0=H.abre;async function abre(c,u,n){const p=await abre0(c,u,n);await p.addStyleTag({content:'.abas{position:relative!important;top:auto!important}'});return p;}
module.exports=Object.assign({},H,{W,carrega,ctx,abre});
module.exports.abreSite=async function(c,path){const H=module.exports;const p=await c.newPage();p.uid=null;p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
 const dados=H.DB.site[1].dados;
 await p.route(/supabase\.co\/rest\/v1\/site/,r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify([{dados}])}));
 await p.addInitScript(d=>{try{localStorage.setItem('bigSite.cache',d);}catch(e){}},JSON.stringify(dados));
 await p.exposeFunction('__db',q=>H.handle(p,q));await p.exposeFunction('__rtOn',()=>{});await p.addInitScript(H.FAKE,null);
 await p.goto('http://localhost:8765/letreiro/'+(path||'index.html'));await H.W(1500);return p;};
