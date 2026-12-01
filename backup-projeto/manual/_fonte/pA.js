const H=require('./h.js');const {shot}=require('./anota.js');H.carrega();const W=H.W;
const vai=async(p,h)=>{await p.evaluate(h=>location.hash='#'+h,h);await W(900);};
const only=process.argv[2];const S=(n)=>!only||n.startsWith(only);
(async()=>{const b=await H.chromium.launch();
 // ---------- SITE ----------
 if(S('w')){const c=await H.ctx(b,{viewport:{width:1280,height:900}});const p=await H.abreSite(c);
  await shot(p,'img/w01-site-topo.png',{tela:true,marks:[{sel:'#big-aviso',n:1,pad:0,np:'bl',nx:70,ny:4},{sel:'#big-agora',n:2,np:'r'},{sel:'.pintado .info',nth:1,n:3,np:'l'},{sel:'.acoes .btn',n:4,np:'tr'},{sel:'.topo nav',n:5,pad:4,np:'l'}]});
  await shot(p,'img/w02-site-shows.png',{regiao:{sel:'#musica',pad:0},pad:0,marks:[{sel:'#agenda-lista',n:1,label:'Shows cadastrados no painel',side:'b',gap:24}]});
  await p.evaluate(()=>document.querySelector('#cardapio').scrollIntoView());await W(300);
  await shot(p,'img/w03-site-cardapio.png',{tela:true,topo:await p.evaluate(()=>document.querySelector('#cardapio').getBoundingClientRect().top+scrollY+300),marks:[]});
  await shot(p,'img/w04-site-onde.png',{regiao:{sel:'#onde',pad:0},pad:0,marks:[{sel:'#onde .onde-card, #onde dl, #onde table',n:1}]}).catch(async e=>{console.log('w04',e.message);await shot(p,'img/w04-site-onde.png',{regiao:{sel:'#onde',pad:0},pad:0,marks:[]});});
  await c.close();
  const c2=await H.ctx(b,{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});const q=await H.abreSite(c2);
  await shot(q,'img/w05-site-celular.png',{tela:true,marks:[]});await c2.close();}
 // ---------- PAINEL: entrar ----------
 if(S('p')){const c=await H.ctx(b,{viewport:{width:1280,height:900}});const p=await H.abre(c,null,'fora');
  await shot(p,'img/p01-entrar.png',{regiao:{sel:'#form-entrar',pad:30},marks:[{sel:'#email',n:1,label:'Seu e-mail',side:'r',gap:80,np:'l'},{sel:'#senha',n:2,label:'Sua senha',side:'r',gap:80,np:'l'},{sel:'#form-entrar button[type=submit]',n:3,label:'Toque em Entrar',side:'r',gap:80,np:'l'},{sel:'#esqueci',t:'under',label:'Esqueceu? Toque aqui',side:'r',gap:80}]});
  await c.close();
  const d=await H.ctx(b,{viewport:{width:1280,height:900}});const q=await H.abre(d,'u-dono','dono');await vai(q,'inicio');
  await shot(q,'img/p02-inicio.png',{tela:true,marks:[{sel:'#abas-lista',n:1,pad:2},{sel:'#placa-aberto',t:'circle',n:2},{sel:'.quadro',n:3,np:'tr'},{sel:'.atalhos-inicio',n:4,np:'tr'}]});
  await shot(q,'img/p03-topo.png',{pad:150,marks:[{sel:'header a[href="index.html"]',n:1,pad:6,np:'l'},{sel:'[data-acao="sair"]',n:2,pad:6,np:'b'}]}).catch(e=>console.log('p03',e.message));
  await q.click('#placa-aberto');await W(900);
  await shot(q,'img/p04-placa-fechado.png',{regiao:{sel:'.pendurada',pad:20},marks:[{sel:'#placa-aberto',t:'circle',label:'Agora o site mostra\nFECHADO',side:'r',gap:50}]});
  await q.click('#placa-aberto');await W(600);
  // cardápio
  await vai(q,'cardapio');
  const I2='#cardapio-lista .it:nth-child(2) ';
  await shot(q,'img/c01-cardapio.png',{regiao:{sel:I2,pad:30},marks:[{sel:I2+'.preco',n:1,pad:4,label:'Preço de venda',side:'r',gap:40},{sel:I2+'.custo-l',n:2,pad:4,np:'l',label:'Custo e margem (só o dono vê)',side:'r',gap:40},{sel:I2+'.ctrl .chave',n:3,pad:4,np:'l'},{sel:I2+'[data-acao=editar]',n:4,pad:4,np:'tr'},{sel:I2+'[data-acao=apagar]',n:5,pad:4,np:'tr'}]});
  // mudar preço -> barra suja
  await q.fill('#cardapio-lista .it [data-k=preco]','36,00');await q.dispatchEvent('#cardapio-lista .it [data-k=preco]','input');await W(400);
  await shot(q,'img/c02-salvar.png',{tela:true,marks:[{sel:'#cardapio-lista .it .preco',n:1,label:'Mudou o preço',side:'r',gap:40},{sel:'#t-cardapio .salvar-barra',fixo:true,n:2,pad:2,np:'tl'},{sel:'#t-cardapio .salvar-barra button',fixo:true,t:'circle',label:'Toque em SALVAR',side:'t',gap:40}],topo:await q.evaluate(()=>document.querySelector('#cardapio-lista .it').getBoundingClientRect().top+scrollY-200)});
  await q.click('#t-cardapio .salvar-barra button');await W(600);
  // editar
  await q.click('#cardapio-lista .it:nth-child(2) [data-acao=editar]');await W(400);
  await shot(q,'img/c03-editar.png',{regiao:{sel:'#cardapio-lista .it:nth-child(2)',pad:24},marks:[{sel:'#cardapio-lista .it:nth-child(2) [data-k=nome]',n:1,pad:4},{sel:'#cardapio-lista .it:nth-child(2) [data-k=desc]',n:2,pad:4},{sel:'#cardapio-lista .it:nth-child(2) [data-acao=editar]',n:3,pad:4,label:'Fechar',side:'r',gap:40}]});
  await q.click('#cardapio-lista .it:nth-child(2) [data-acao=editar]');
  // esgotado
  await q.click('#cardapio-lista .it:nth-child(3) .ctrl .chave');await W(400);
  await shot(q,'img/c04-esgotado.png',{regiao:{sel:'#cardapio-lista .it:nth-child(3)',pad:24},marks:[{sel:'#cardapio-lista .it:nth-child(3) .ctrl .chave',n:1,np:'l',pad:4,label:'Ligado = esgotado hoje',side:'b',gap:30},{sel:'#cardapio-lista .it:nth-child(3) .selo',n:2,np:'tr',pad:4,label:'Selo aparece no item',side:'r',gap:40}]});
  await q.click('#cardapio-lista .it:nth-child(3) .ctrl .chave');await q.click('#t-cardapio .salvar-barra button');await W(400);
  await shot(q,'img/c05-novo-item.png',{regiao:{sel:'#cardapio-lista .grupo [data-acao=novo]',pad:120},marks:[{sel:'#cardapio-lista .grupo [data-acao=novo]',n:1,pad:4,label:'Adiciona um item no fim da lista',side:'t',gap:30}]});
  // horários
  await vai(q,'horarios');
  await shot(q,'img/h01-horarios.png',{tela:true,marks:[{sel:'#horarios-lista li',nth:1,n:1,pad:2},{sel:'#horarios-lista li .chave',nth:0,n:2,pad:4,label:'Ligado = fechado o dia todo',side:'b',gap:28},{sel:'#horarios-lista li input[type=time]',nth:2,n:3,pad:4},{sel:'#horarios-lista li input[type=time]',nth:3,n:4,pad:4},{sel:'#t-horarios .salvar-barra button',fixo:true,n:5,pad:4}]});
  // shows
  await vai(q,'shows');
  await shot(q,'img/s01-shows.png',{tela:true,marks:[{sel:'#shows-lista .show .arquivo',n:1,pad:4},{sel:'#shows-lista .show [data-s=data]',n:2,pad:4},{sel:'#shows-lista .show [data-s=hora]',n:3,pad:4},{sel:'#shows-lista .show [data-s=artista]',n:4,pad:4},{sel:'#shows-lista .show [data-s=estilo]',n:5,pad:4},{sel:'#shows-lista .show [data-acao=apagar]',n:6,pad:4,np:'tr'},{sel:'#t-shows .salvar-barra button',fixo:true,n:7,pad:4}]});
  await shot(q,'img/s02-novo-show.png',{regiao:{sel:'[data-acao=novo-show]',pad:60},marks:[{sel:'[data-acao=novo-show]',n:1,pad:4,label:'Cria um show em branco',side:'t',gap:24}]});
  // infos
  await vai(q,'infos');
  await shot(q,'img/i01-infos.png',{tela:true,marks:[{sel:'[data-info=referencia]',n:1,pad:4,np:'tr'},{sel:'[data-info=rua]',n:2,pad:4,np:'tr'},{sel:'[data-info=cidade]',n:3,pad:4,np:'tr'},{sel:'[data-info=whatsapp]',n:4,pad:4,np:'tr'},{sel:'[data-info=aviso]',n:5,pad:4,np:'tr'},{sel:'#t-infos .chave',n:6,pad:4},{sel:'#aviso-previa',n:7,pad:4,np:'tr'},{sel:'#t-infos .salvar-barra button',fixo:true,n:8,pad:4}]});
  console.log('erros',q.errs);await d.close();}
 await b.close();})().catch(e=>{console.error(e);process.exit(1);});
