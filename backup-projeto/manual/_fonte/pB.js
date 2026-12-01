const H=require('./h.js');const {shot}=require('./anota.js');H.carrega();const W=H.W;
const vai=async(p,h)=>{await p.evaluate(h=>location.hash='#'+h,h);await W(900);};
const only=process.argv[2];const S=(n)=>!only||n.startsWith(only);
const CEL={viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2};const K=0.72;
const add=async(p,id)=>{await p.click('[data-acao=m-add][data-i="'+id+'"]');await W(350);};
(async()=>{H.sql('delete from chamados','root');const b=await H.chromium.launch();
 if(S('g')){const c=await H.ctx(b,CEL);const p=await H.abre(c,'u-ze','ze');await vai(p,'mesas');
  await shot(p,'img/g01-comandas-cel.png',{tela:true,k:K,marks:[{sel:'#mesas-filtros',n:1,pad:3,np:'tr',nx:-14},{sel:'#mesas-grade .mesa-t.livre',n:2,pad:3,np:'tr'},{sel:'#mesas-grade .mesa-t.ocupada',n:3,pad:3,np:'tr'},{sel:'#mesas-grade .mesa-t.conta',n:4,pad:3,np:'tr'}]});
  await vai(p,'mesa/5');
  await shot(p,'img/g02-mesa-livre.png',{tela:true,k:K,marks:[{sel:'#pick-top .pick-top',n:1,pad:2,np:'tr',nx:-18},{sel:'#pick-cats',n:2,pad:3,np:'tr',nx:-18}],topo:await p.evaluate(()=>document.querySelector('#mesa-sub').getBoundingClientRect().top+scrollY-80)});
  await shot(p,'img/g03-busca.png',{k:K,regiao:{sel:'.pick-busca',pad:30},marks:[{sel:'#pick-busca',n:1,pad:3,np:'l',nx:14,label:'Digite parte do nome',side:'b',gap:24}]});
  await add(p,'imwvakmbw36');await add(p,'imwvakmbw36');await add(p,'imwvakmbw2');
  await p.fill('.cmd-linha.nova:nth-child(2) [data-k=obs]','bem sequinha');await p.dispatchEvent('.cmd-linha.nova:nth-child(2) [data-k=obs]','input');await W(300);
  await shot(p,'img/g04-itens-novos.png',{tela:true,k:K,topo:await p.evaluate(()=>document.querySelector('#mesa-comanda').getBoundingClientRect().top+scrollY-120),marks:[{sel:'.cmd-linha.nova .passo',n:1,pad:3,np:'l'},{sel:'.cmd-linha.nova:nth-child(2) [data-k=obs]',n:2,pad:3,np:'l'},{sel:'.cmd-linha.nova [data-acao=m-tirar]',n:3,pad:3,np:'tr'},{sel:'#mesa-barra',fixo:true,n:4,pad:0,np:'tl',nx:22,ny:10}]});
  // combo
  await p.click('[data-acao=m-cat][data-i=espetos]');await W(300);await add(p,'imwvakmbw25');
  await p.evaluate(()=>{const l=[...document.querySelectorAll('.cmd-linha.nova')].pop();scrollTo(0,l.getBoundingClientRect().top+scrollY-120);});await W(200);
  await p.evaluate(()=>{const l=[...document.querySelectorAll('.cmd-linha.nova')].pop();const b=l.querySelector('[data-acao=m-sabor]');b.click();});await W(300);
  await p.evaluate(()=>{const l=[...document.querySelectorAll('.cmd-linha.nova')].pop();l.id='__combo';});
  await shot(p,'img/g05-combo.png',{k:K,regiao:{sel:'#__combo',pad:16},marks:[{sel:'#__combo .cmd-op',n:1,pad:3,np:'tr',nx:-18},{sel:'#__combo .cmd-op',nth:1,n:2,pad:3,np:'tr',nx:-18}]}).catch(e=>console.log('g05',e.message));
  // enviar 2 toques
  await p.click('[data-acao=m-enviar]');await W(500);
  await shot(p,'img/g06-confirmar.png',{k:K,regiao:{sel:'#mesa-barra',pad:0},pad:60,marks:[{sel:'#mesa-barra button',fixo:true,t:'circle',label:'Toque DE NOVO\npara enviar',side:'t',gap:24,dx:-60}]});
  await c.clock.setFixedTime(new Date('2026-11-24T21:35:01-04:00'));await p.click('[data-acao=m-enviar]');await W(1200);console.log('toast',await p.textContent('#toast'),await p.textContent('#mesa-barra'));
  await p.evaluate(()=>scrollTo(0,0));
  await shot(p,'img/g07-enviado.png',{tela:true,k:K,topo:await p.evaluate(()=>document.querySelector('#mesa-comanda').getBoundingClientRect().top+scrollY-150),marks:[{sel:'#mesa-garcom',n:1,pad:3,np:'tr',nx:-18},{sel:'#mesa-comanda .cmd-linha',n:2,pad:3,np:'tr',nx:-18}]});
  await shot(p,'img/g08-acoes.png',{k:K,regiao:{sel:'#mesa-acoes',pad:16},marks:[{sel:'[data-acao=m-conta]',n:1,pad:3,np:'l',nx:14},{sel:'[data-acao=m-transf]',n:2,pad:3,np:'l',nx:14}]});
  await p.click('[data-acao=m-transf]');await W(400);
  await shot(p,'img/g09-transferir.png',{k:K,regiao:{sel:'#transf-box',pad:16},marks:[{sel:'#transf-dest',n:1,pad:3,np:'l',nx:14},{sel:'[data-acao=m-transf-ok]',n:2,pad:3,np:'l',nx:14}]});
  await p.click('#transf-box [data-acao=m-transf]');await W(300);
  await p.click('[data-acao=m-conta]');await W(600);console.log('toast2',await p.textContent('#toast'));
  await shot(p,'img/g10-conta-pedida.png',{k:K,regiao:{sel:'#mesa-acoes',pad:16},marks:[{sel:'.conta-pedida',n:1,pad:3,np:'l',nx:14},{sel:'[data-acao=m-conta]',n:2,pad:3,np:'l',nx:14}]});
  // chamado pelo QR
  const tok=H.sql("select token from mesa_qr where mesa='7'",'root');
  await vai(p,'mesas');
  H.sql("insert into chamados(mesa,tipo,em) values('7','garcom','2026-11-24 21:34:40-04')",'root');const row=JSON.parse(H.sql('select row_to_json(c) from chamados c order by id desc limit 1','root'));await p.evaluate(r=>window.__rt('chamados',{eventType:'INSERT',new:r,old:{}}),row);await W(6500);console.log('CH',await p.evaluate(()=>document.getElementById('chamados').hidden+' '+document.querySelectorAll('.selo-chama').length+' '+location.hash),H.sql('select count(*),max(em),bool_or(atendido_em is null) from chamados','root'));
  await p.evaluate(()=>scrollTo(0,0));
  await shot(p,'img/g11-chamado.png',{tela:true,k:K,marks:[{sel:'#chamados',fixo:true,n:1,pad:0,np:'bl',nx:30},{sel:'#chamados [data-ch]',fixo:true,t:'circle',n:2},{sel:'#mesas-grade .selo-chama',n:3,pad:3,np:'tr'}]}).catch(e=>console.log('g11',e.message));
  await shot(p,'img/g12-som.png',{k:K,regiao:{sel:'#ch-config',pad:16},marks:[{sel:'#ch-testar',n:1,pad:3,np:'tl'},{sel:'#ch-tela',n:2,pad:3,np:'tl'}]}).catch(e=>console.log('g12',e.message));
  console.log('erros g',p.errs);await c.close();}
 if(S('d')){H.sql('delete from chamados','root');const c=await H.ctx(b,{viewport:{width:834,height:1112}});const p=await H.abre(c,'u-dono','dono');await vai(p,'mesas');
  if(0)await shot(p,'img/d01-comandas.png',{tela:true,marks:[{sel:'#mesas-filtros',n:1,pad:3,np:'l'},{sel:'#mesas-grade .mesa-t.livre',n:2,pad:3},{sel:'#mesas-grade .mesa-t.ocupada',n:3,pad:3},{sel:'#mesas-grade .mesa-t.conta',n:4,pad:3}]});
  await shot(p,'img/d02-avulsa.png',{regiao:{sel:'.avulsa-box',pad:20},pad:30,marks:[{sel:'[data-acao=m-avulsa]',n:1,pad:4,np:'l',label:'Para quem não tem mesa:\nnome da pessoa ou grupo',side:'r',gap:50}]});
  await p.click('[data-acao=m-avulsa]');await W(300);await p.fill('#avulsa-nome','Aniversário da Lu');
  await shot(p,'img/d03-avulsa-form.png',{regiao:{sel:'.avulsa-box',pad:16},marks:[{sel:'#avulsa-nome',n:1,pad:4,np:'l'},{sel:'#avulsa-form button',n:2,pad:4,np:'l'}]});
  await vai(p,'mesa/2');
  await shot(p,'img/d04-mesa-dono.png',{regiao:{sel:'.comanda',pad:10},marks:[{sel:'#mesa-garcom-sel',n:1,pad:4,np:'tr'},{sel:'[data-acao=m-estornar]',n:2,pad:4,np:'r',label:'Só dono/caixa',side:'r',gap:60}],acima:120}).catch(e=>console.log('d04',e.message));
  await shot(p,'img/d05-mesa-acoes.png',{regiao:{sel:'#mesa-acoes',pad:16},marks:[{sel:'#mesa-acoes [data-acao=m-conta]',n:1,pad:4,np:'tl'},{sel:'#mesa-acoes a.btn',n:2,pad:4,np:'tr'},{sel:'#mesa-acoes [data-acao=m-transf]',n:3,pad:4,np:'tl'},{sel:'#mesa-acoes button',txt:'imprimir',n:4,pad:4,np:'tr'}]}).catch(e=>console.log('d05',e.message));
  // chopp sem preço
  await p.click('[data-acao=m-cat][data-i=bebidas]');await W(300);await add(p,'imwvakmbw31');
  await shot(p,'img/d06-sem-preco.png',{regiao:{sel:'.pick-preco',pad:16},marks:[{sel:'#pick-preco-in',n:1,pad:4,np:'l'},{sel:'[data-acao=m-preco-ok]',n:2,pad:4,np:'l'}]}).catch(e=>console.log('d06',e.message));
  // QR
  await vai(p,'cfgmesas');
  await shot(p,'img/q01-mesas-qr.png',{tela:true,marks:[{sel:'#qr-qtd',n:1,pad:4,np:'l'},{sel:'#qr-qtd-form button',n:2,pad:4,np:'tr'},{sel:'#qr-marcar',n:3,pad:4,np:'tl'},{sel:'#qr-imp',n:4,pad:4,np:'tr'},{sel:'#qr-grade li',n:5,pad:3,np:'l'}]});
  await shot(p,'img/q02-qr-card.png',{regiao:{sel:'#qr-grade li',pad:20},pad:40,marks:[{sel:'#qr-grade li input[type=checkbox]',n:1,pad:4,np:'tr',label:'Marcar p/ imprimir',side:'r',gap:50},{sel:'#qr-grade li a',n:2,pad:4,np:'bl',label:'Abrir: vê o que o cliente vê',side:'r',gap:120},{sel:'[data-qr-troca="1"]',n:3,pad:4,np:'br',label:'Trocar código\n(o QR antigo para de funcionar)',side:'r',gap:50}]}).catch(e=>console.log('q02',e.message));
  console.log('erros d',p.errs);await c.close();}
 if(S('q')){ // página do cliente pelo QR
  const tok=H.sql("select token from mesa_qr where mesa='2'",'root');
  const c=await H.ctx(b,CEL);const p=await c.newPage();p.uid=null;await p.exposeFunction('__db',q=>H.handle(p,q));await p.exposeFunction('__rtOn',()=>{});await p.addInitScript(H.FAKE,null);
  await p.goto('http://localhost:8765/letreiro/mesa.html?m=2&t='+tok);await W(2500);
  await shot(p,'img/q03-mesa-cliente.png',{tela:true,k:K,marks:[{sel:'#titulo',n:1,pad:3,np:'tr',nx:-16},{sel:'#b-garcom',n:2,pad:3,np:'tr',nx:-16},{sel:'#b-atual',n:3,pad:3,np:'tr'},{sel:'#c-tot',n:4,pad:3,np:'tr',nx:-16}],topo:150});
  await p.click('#b-garcom');await W(1500);
  await shot(p,'img/q04-chamou.png',{k:K,regiao:{sel:'#botoes',pad:12},marks:[{sel:'#aviso',n:1,pad:3,np:'tr',nx:-16}]}).catch(e=>console.log('q04',e.message));
  await p.screenshot({path:'ex/mesa-cliente.png',fullPage:true});
  console.log(await p.evaluate(()=>[...document.querySelectorAll('[id],button')].map(e=>e.tagName+'#'+e.id+'.'+e.className).slice(0,40).join(' ')));await c.close();}
 await b.close();})().catch(e=>{console.error(e);process.exit(1);});
