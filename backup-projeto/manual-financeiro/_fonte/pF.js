const H=require('./h.js');const {shot}=require('./anota.js');H.carrega();const W=H.W;
const vai=async(p,h)=>{await p.evaluate(h=>location.hash='#'+h,h);await W(1000);};
const T=(f)=>f.catch(e=>console.log('ERR',e.message.slice(0,160)));
const I='img/';
(async()=>{const b=await H.chromium.launch({args:['--lang=pt-BR']});
 const c=await H.ctx(b,{viewport:{width:834,height:1112}});const p=await H.abre(c,'u-dono','dono');
 // RESUMO
 await vai(p,'financeiro/resumo');
 await T(shot(p,I+'r01-resumo.png',{tela:true,topo:190,marks:[{sel:'#fin-nav',n:1,pad:3,np:'tr'},{sel:'.mes-nav',n:2,pad:3,np:'tr'},{sel:'.kpis',n:3,pad:3,np:'tr'},{sel:'.grafico',n:4,pad:3,np:'tr'}]}));
 await T(shot(p,I+'r02-numeros.png',{regiao:{sel:'.kpis',pad:16},marks:[{sel:'.kpis .kpi',nth:0,n:1,pad:3,np:'tl'},{sel:'.kpis .kpi',nth:1,n:2,pad:3,np:'tl'},{sel:'.kpis .kpi',nth:2,n:3,pad:3,np:'tl'},{sel:'.kpis .kpi',nth:3,n:4,pad:3,np:'tl'},{sel:'#fin-corpo .claro-txt',n:5,pad:3,np:'tl'}]}));
 await T(shot(p,I+'r03-grafico.png',{regiao:{sel:'.grafico',pad:14},marks:[{sel:'.grafico rect.bar',nth:12,n:1,pad:4,np:'tr'},{sel:'.grafico rect.hj',n:2,pad:5,np:'tr'},{sel:'.grafico .nota',n:3,pad:3,np:'tl'}]}));
 await T(shot(p,I+'r04-mais-vendeu.png',{regiao:{sel:'#fin-corpo .parede',nth:1,pad:14},marks:[{sel:'#fin-corpo .parede:not(.grafico) tbody tr',n:1,pad:2,np:'tl'},{sel:'#fin-corpo .parede:not(.grafico) thead th',nth:1,n:2,pad:3,np:'tr'},{sel:'#fin-corpo .parede:not(.grafico) thead th',nth:2,n:3,pad:3,np:'tr'}]}));
 await p.click('[data-acao=fn-mes][data-v="-1"]');await W(500);
 await T(shot(p,I+'r05-mes-passado.png',{regiao:{sel:'.kpis',pad:16},marks:[{sel:'.mes-nav',n:1,pad:3,np:'tl'},{sel:'.kpis .kpi',nth:1,n:2,pad:3,np:'tl'},{sel:'.kpis .kpi',nth:2,n:3,pad:3,np:'tl'}]}));
 await p.click('[data-acao=fn-mes][data-v="1"]');await W(400);
 // A PAGAR
 await vai(p,'financeiro/pagar');
 await T(shot(p,I+'p01-pagar.png',{tela:true,topo:260,marks:[{sel:'.resumo-linha',n:1,pad:3,np:'tr'},{sel:'.fin-filtros .filtros',n:2,pad:3,np:'tr'},{sel:'#cp-cat',n:3,pad:3,np:'tr'},{sel:'.cp-lista li',n:4,pad:3,np:'tr'}]}));
 await T(shot(p,I+'p02-cartao.png',{regiao:{sel:'.cp-lista li',pad:12},marks:[{sel:'.cp-lista li:first-child .l1 .v',n:1,pad:3,np:'tl'},{sel:'.cp-lista li:first-child .tag.vencida',n:2,pad:3,np:'b'},{sel:'.cp-lista li:first-child .tag.rec',n:3,pad:3,np:'b'},{sel:'.cp-lista li:first-child .m > span',nth:2,n:4,pad:3,np:'b'},{sel:'.cp-lista li:first-child .m > span',nth:3,n:5,pad:3,np:'b'},{sel:'.cp-lista li:first-child .ctrl',n:6,pad:3,np:'r'}],pad:34}));
 await p.click('.cp-lista li [data-acao=cp-pagar]');await W(400);
 await T(shot(p,I+'p03-marcar-paga.png',{regiao:{sel:'.paga-box',pad:14},marks:[{sel:'#cp-conta',n:1,pad:4,np:'l'},{sel:'#cp-data',n:2,pad:4,np:'l'},{sel:'[data-acao=cp-pagar-ok]',n:3,pad:4,np:'l'}]}));
 await p.click('.paga-box [data-acao=cp-pagar]');await W(300);
 await T(shot(p,I+'p04-desfazer.png',{regiao:{sel:'.cp-lista li.cp-paga',pad:12},marks:[{sel:'.cp-lista li.cp-paga [data-acao=cp-desfaz]',n:1,pad:4,np:'tl'},{sel:'.cp-lista li.cp-paga [data-acao=cp-apagar]',n:2,pad:4,np:'tr'}],pad:30}));
 await p.click('.cp-lista li.cp-paga [data-acao=cp-apagar]');await W(400);
 await T(shot(p,I+'p05-apagar.png',{regiao:{sel:'.cp-lista li.cp-paga .certeza',pad:14},marks:[{sel:'[data-acao=cp-apagar-sim]',n:1,pad:4,np:'tl'},{sel:'.certeza [data-acao=cp-apagar]',n:2,pad:4,np:'tr'}]}));
 await p.click('.certeza [data-acao=cp-apagar]');await W(300);
 await p.click('[data-acao=cp-f][data-v=vencida]');await W(400);
 await T(shot(p,I+'p06-filtro-vencidas.png',{tela:true,topo:330,marks:[{sel:'[data-acao=cp-f][data-v=vencida]',n:1,pad:4,np:'tr'},{sel:'.parede h3',n:2,pad:4,np:'tr'}]}));
 await p.click('[data-acao=cp-f][data-v=todas]');await W(300);
 await p.click('[data-acao=cp-novo]');await W(400);
 await p.fill('#cpn-desc','Gás de cozinha');await p.fill('#cpn-forn','Gás Deodápolis');await p.selectOption('#cpn-cat','insumos');await p.fill('#cpn-valor','130,00');await p.fill('#cpn-venc','2026-11-30');await p.check('#cpn-rec',{force:true});
 await T(shot(p,I+'p07-nova-conta.png',{regiao:{sel:'#cp-form',pad:14},marks:[{sel:'#cpn-desc',n:1,pad:4,np:'tr'},{sel:'#cpn-forn',n:2,pad:4,np:'tr'},{sel:'#cpn-cat',n:3,pad:4,np:'tr'},{sel:'#cpn-valor',n:4,pad:4,np:'tl'},{sel:'#cpn-venc',n:5,pad:4,np:'tr'},{sel:'#cp-form .chave',n:6,pad:4,np:'r'},{sel:'#cp-form button[type=submit]',n:7,pad:4,np:'tr'}]}));
 await p.click('[data-acao=cp-novo]');await W(300);
 // A RECEBER
 await vai(p,'financeiro/receber');
 await T(shot(p,I+'a01-receber.png',{tela:true,topo:260,marks:[{sel:'#fin-corpo .kpis .kpi',nth:0,n:1,pad:3,np:'tr'},{sel:'#fin-corpo .kpis .kpi',nth:1,n:2,pad:3,np:'tr'},{sel:'.taxas',n:3,pad:3,np:'tr'},{sel:'#fin-corpo > .filtros',n:4,pad:3,np:'tr'},{sel:'#fin-corpo .tb-wrap thead',n:5,pad:3,np:'tr'}]}));
 await T(shot(p,I+'a02-linha.png',{acima:160,regiao:{sel:'#fin-corpo .tb tbody tr',pad:10},marks:[{sel:'#fin-corpo .tb tbody tr td',nth:0,n:1,pad:3,np:'b'},{sel:'#fin-corpo .tb tbody tr td',nth:1,n:2,pad:3,np:'b'},{sel:'#fin-corpo .tb tbody tr td',nth:2,n:3,pad:3,np:'b'},{sel:'#fin-corpo .tb tbody tr td',nth:3,n:4,pad:3,np:'b'},{sel:'#fin-corpo .tb tbody tr td',nth:4,n:5,pad:3,np:'b'}],pad:50}));
 await p.click('[data-acao=rc-f][data-v=recebidos]');await W(400);
 await T(shot(p,I+'a03-recebidos.png',{tela:true,topo:560,marks:[{sel:'[data-acao=rc-f][data-v=recebidos]',n:1,pad:4,np:'tr'},{sel:'#fin-corpo .parede h3',nth:1,n:2,pad:4,np:'tr'}]}));
 await p.click('[data-acao=rc-f][data-v=areceber]');await W(300);
 // FLUXO
 await vai(p,'financeiro/fluxo');
 await T(shot(p,I+'x01-fluxo.png',{tela:true,topo:260,marks:[{sel:'#fin-corpo .kpis .kpi',nth:0,n:1,pad:3,np:'tl'},{sel:'#fin-corpo .kpis .kpi',nth:1,n:2,pad:3,np:'tl'},{sel:'#fin-corpo .kpis .kpi',nth:2,n:3,pad:3,np:'tl'},{sel:'#fin-corpo .kpis .kpi',nth:3,n:4,pad:3,np:'tl'},{sel:'#fin-corpo tbody tr',n:5,pad:2,np:'l'},{sel:'#fin-corpo tbody tr.mv',n:6,pad:2,np:'l'}]}));
 await T(shot(p,I+'x02-hoje.png',{acima:220,regiao:{sel:'#fin-corpo tr.hj',pad:10},marks:[{sel:'#fin-corpo tr.hj',n:1,pad:2,np:'tl'},{sel:'#fin-corpo tr.prev:not(.hj)',txt:'previsto',n:2,pad:2,np:'tl'}],larg:true,pad:200}));
 // CONTAS
 await vai(p,'financeiro/contas');
 await T(shot(p,I+'c01-contas.png',{tela:true,topo:260,marks:[{sel:'.conta-c',nth:0,n:1,pad:3,np:'tl'},{sel:'.conta-c',nth:1,n:2,pad:3,np:'tl'},{sel:'.conta-c',nth:2,n:3,pad:3,np:'tl'},{sel:'#fin-corpo .kpis .kpi',nth:0,n:4,pad:3,np:'tl'},{sel:'#fin-corpo .kpis .kpi',nth:1,n:5,pad:3,np:'tr'},{sel:'#ini-form',n:6,pad:3,np:'tl'}]}));
 // DRE
 await vai(p,'financeiro/dre');
 await T(shot(p,I+'d01-dre.png',{regiao:{sel:'.recibo.dre',pad:14},marks:[{sel:'.dre .rl',nth:0,n:1,pad:2,np:'l'},{sel:'.dre .rl',nth:1,n:2,pad:2,np:'l'},{sel:'.dre .rl',nth:2,n:3,pad:2,np:'l'},{sel:'.dre .rl',nth:3,n:4,pad:2,np:'l'},{sel:'.dre .rl',nth:4,n:5,pad:2,np:'l'},{sel:'.dre h4',n:6,pad:3,np:'l'},{sel:'.dre .rl.sub.neg',n:7,pad:2,np:'l'},{sel:'.dre .rl.tot.res',n:8,pad:2,np:'l'},{sel:'.dre .rl.forte',n:9,pad:2,np:'l'}],pad:30}));
 await vai(p,'cardapio');await p.evaluate(()=>{const l=[...document.querySelectorAll('li.it')].find(x=>x.querySelector('.custo-l .mg')&&x.querySelector('.custo-l .mg').textContent.trim());l.id='alvo';});
 await T(shot(p,I+'d02-custo.png',{acima:140,regiao:{sel:'#alvo',pad:12},marks:[{sel:'#alvo .preco',n:1,pad:4,np:'tr'},{sel:'#alvo .custo-l input',n:2,pad:4,np:'tl'},{sel:'#alvo .custo-l .mg',n:3,pad:4,np:'tr'}],pad:30}));
 // EQUIPE (acerto)
 await vai(p,'financeiro/acerto');
 await T(shot(p,I+'e01-acerto.png',{tela:true,topo:330,marks:[{sel:'#fin-corpo > .filtros',n:1,pad:3,np:'tr'},{sel:'#fin-corpo .kpis .kpi',nth:0,n:2,pad:3,np:'tl'},{sel:'#fin-corpo .kpis .kpi',nth:1,n:3,pad:3,np:'tr'},{sel:'.acerto .v',n:4,pad:3,np:'l'},{sel:'.acerto .d',n:5,pad:3,np:'tr'},{sel:'.acerto input',n:6,pad:4,np:'tr'},{sel:'[data-acao=ac-lancar]',n:7,pad:4,np:'tl'}]}));
 // ESTOQUE
 await vai(p,'financeiro/estoque');
 await T(shot(p,I+'s01-estoque.png',{tela:true,topo:260,marks:[{sel:'.alerta-est',n:1,pad:3,np:'tr'},{sel:'.est-lista li',n:2,pad:2,np:'tl'},{sel:'.est-lista li .passo',n:3,pad:3,np:'tr'},{sel:'.est-lista li .barra',n:4,pad:3,np:'bl'},{sel:'.est-lista li.baixo .tag',n:5,pad:3,np:'tr'}]}));
 await p.selectOption('#es-item',{label:'Heineken 600 ml'}).catch(()=>{});await p.fill('#es-qtd','24');await p.fill('#es-custo','189,60');await p.fill('#es-forn','Distribuidora Heineken');await p.fill('#es-venc','2026-12-01');
 await T(shot(p,I+'s02-entrada.png',{regiao:{sel:'#es-form',pad:14},marks:[{sel:'#es-item',n:1,pad:4,np:'tr'},{sel:'#es-qtd',n:2,pad:4,np:'tl'},{sel:'#es-custo',n:3,pad:4,np:'tr'},{sel:'#es-form .chave',n:4,pad:4,np:'r'},{sel:'#es-forn',n:5,pad:4,np:'tl'},{sel:'#es-venc',n:6,pad:4,np:'tr'},{sel:'#es-form button[type=submit]',n:7,pad:4,np:'tl'}]}));
 // RELATÓRIOS
 await vai(p,'financeiro/relatorios');
 await T(shot(p,I+'l01-relatorios.png',{tela:true,topo:260,marks:[{sel:'#fin-corpo > .filtros',n:1,pad:3,np:'tr'},{sel:'.periodo',n:2,pad:3,np:'tr'},{sel:'#fin-corpo .kpis',n:3,pad:3,np:'tr'},{sel:'[data-acao=rl-copiar]',n:4,pad:4,np:'tl'}]}));
 await T(shot(p,I+'l02-formas.png',{regiao:{sel:'.parede:has(#rl-forma)',pad:12},marks:[{sel:'#rl-forma tbody tr',nth:1,n:1,pad:2,np:'tl'},{sel:'#rl-forma thead th',nth:2,n:2,pad:3,np:'tr'}]}));
 await T(shot(p,I+'l03-garcom.png',{regiao:{sel:'.parede:has(#rl-garcom)',pad:12},marks:[{sel:'#rl-garcom thead th',nth:1,n:1,pad:3,np:'b'},{sel:'#rl-garcom thead th',nth:2,n:2,pad:3,np:'b'},{sel:'#rl-garcom thead th',nth:3,n:3,pad:3,np:'b'}]}));
 await T(shot(p,I+'l04-menos.png',{regiao:{sel:'.parede:has(#rl-bot)',pad:12},marks:[{sel:'.parede:has(#rl-bot) [data-acao=rl-copiar]',n:1,pad:4,np:'tl'}]}));
 console.log('erros',p.errs);await b.close();})().catch(e=>{console.error(e);process.exit(1);});
