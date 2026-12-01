const H=require('./h.js');const {shot}=require('./anota.js');H.carrega();const W=H.W;
const conf=async(p,nome)=>{await W(300);if(await p.isVisible('#certeza-modal')){console.log('modal',(await p.textContent('#certeza-modal')).slice(0,160));if(nome)await shot(p,'img/'+nome,{regiao:{sel:'#certeza-modal .certeza-caixa, #certeza-modal > div',pad:10},marks:[{sel:'#certeza-modal [data-c=sim]',n:1,pad:4,np:'l'}]}).catch(e=>console.log(nome,e.message));await p.click('#certeza-modal [data-c=sim]');await W(600);}};
const vai=async(p,h)=>{await p.evaluate(h=>location.hash='#'+h,h);await W(900);};
(async()=>{H.sql('delete from chamados','root');const b=await H.chromium.launch();
 const c=await H.ctx(b,{viewport:{width:834,height:1112}});const p=await H.abre(c,'u-dono','dono');await vai(p,'caixa');
 await shot(p,'img/x01-caixa.png',{tela:true,marks:[{sel:'.cx-status',n:1,pad:2,np:'tr'},{sel:'.cx-linha.pede',n:2,pad:2,np:'l'},{sel:'.cx-lista li',nth:2,n:3,pad:2,np:'l'},{sel:'.cx-mais summary',n:4,pad:4,np:'r'},{sel:'#imp-card summary',n:5,pad:4,np:'r'},{sel:'.cx-rodape .btn',n:6,pad:4,np:'tr'}],topo:200});
 await p.click('.cx-mais summary');await W(400);
 await p.fill('#cx-mv','100,00');await p.fill('#cx-mm','Cofre');
 await shot(p,'img/x02-sangria.png',{regiao:{sel:'#cx-mov',pad:12},marks:[{sel:'#cx-mov .seg',n:1,pad:4,np:'l'},{sel:'#cx-mv',n:2,pad:4,np:'l'},{sel:'#cx-mm',n:3,pad:4,np:'tr'},{sel:'#cx-mov button[type=submit]',n:4,pad:4,np:'l'}]});
 await p.click('.cx-mais summary');await W(200);
 await p.click('#imp-card summary');await W(600);
 await shot(p,'img/x03-impressora.png',{regiao:{sel:'#imp-card',pad:12},marks:[]}).catch(e=>console.log('x03',e.message));
 await p.click('#imp-card summary');await W(200);
 // conta mesa 4
 await vai(p,'conta/4');
 await shot(p,'img/x04-conta.png',{tela:true,topo:200,marks:[{sel:'#conta-recibo',n:1,pad:2,np:'tr'},{sel:'.conta-grade button',txt:'imprimir conta',n:2,pad:4,np:'tr'},{sel:'.conta-grade button',txt:'ver como sai',n:3,pad:4,np:'tr'}]}).catch(e=>console.log('x04',e.message));
 await shot(p,'img/x05-ajustes.png',{regiao:{sel:'#conta-ajustes',pad:12},marks:[{sel:'#conta-ajustes .chave',n:1,pad:4,np:'l'},{sel:'#c-desc',n:2,pad:4,np:'l'},{sel:'#conta-ajustes .seg',n:3,pad:4,np:'tr'},{sel:'#conta-ajustes .passo',n:4,pad:4,np:'l'}]});
 await p.click('#conta-ajustes .chave');await W(300);
 await shot(p,'img/x06-pagamento.png',{regiao:{sel:'#conta-pagar',pad:12},marks:[{sel:'#c-valor',n:1,pad:4,np:'l'},{sel:'.pag-rapido',n:2,pad:4,np:'l'},{sel:'.pag-formas',n:3,pad:4,np:'l'},{sel:'#c-status',n:4,pad:2,np:'l'}]});
 // pagar parte no pix, resto dinheiro com troco
 await p.fill('#c-valor','109,00');await p.click('[data-acao=c-pagar][data-f=pix]');await W(400);await conf(p);
 await p.fill('#c-valor','150,00');await p.click('[data-acao=c-pagar][data-f=dinheiro]');await W(500);await conf(p,'x06b-confirma.png');await W(3500);
 await shot(p,'img/x07-troco.png',{regiao:{sel:'#c-status',pad:14},marks:[{sel:'#c-status [data-acao=c-fechar]',n:1,pad:4,np:'l',label:'Fecha a conta',side:'r',gap:40}]}).catch(async e=>{console.log('x07',e.message);await shot(p,'img/x07-troco.png',{regiao:{sel:'#c-status',pad:14},marks:[]});});
 console.log('status',(await p.textContent('#c-status')).slice(0,200));
 await p.click('#c-status [data-acao=c-fechar]').catch(e=>console.log('fechar',e.message));await W(500);await conf(p,'x07b-certeza.png');await W(500);
 await shot(p,'img/x08-fechou.png',{regiao:{sel:'.cx-ultima',pad:12},marks:[]}).catch(e=>console.log('x08',e.message));
 // fechamento
 await vai(p,'fechamento');
 await shot(p,'img/x09-fechamento.png',{tela:true,topo:200,marks:[{sel:'.fech-aviso, #fech-corpo .aviso-faixa',n:1,pad:2,np:'tr'},{sel:'#fech-corpo .recibo',n:2,pad:2,np:'tr'}]}).catch(async e=>{console.log('x09',e.message);await shot(p,'img/x09-fechamento.png',{tela:true,topo:200,marks:[{sel:'#fech-corpo .recibo',n:2,pad:2,np:'tr'}]});});
 await p.click('[data-acao=f-encerrar]');await W(400);
 await shot(p,'img/x10-encerrar.png',{regiao:{sel:'.fech-acoes',pad:14},marks:[{sel:'[data-acao=f-encerrar-sim]',n:1,pad:4,np:'l'}]}).catch(e=>console.log('x10',e.message));
 await p.click('[data-acao=f-encerrar-sim]');await W(600);await conf(p);await W(600);
 await vai(p,'caixa');
 await p.fill('#cx-troco','150,00');
 await shot(p,'img/x11-abrir-caixa.png',{regiao:{sel:'#cx-abrir',pad:12},marks:[{sel:'#cx-troco',n:1,pad:4,np:'l'},{sel:'#cx-abrir button',n:2,pad:4,np:'l'}]}).catch(e=>console.log('x11',e.message));
 console.log('erros',p.errs);await b.close();})().catch(e=>{console.error(e);process.exit(1);});
