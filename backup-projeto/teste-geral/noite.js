const H=require('./lib-h.js');const {DB,ok}=H;const W=ms=>new Promise(r=>setTimeout(r,ms));
const brl=c=>'R$ '+(c/100).toFixed(2).replace('.',',');
(async()=>{const b=await H.chromium.launch();
const cel={viewport:{width:375,height:667},hasTouch:true,isMobile:true};
const Z=await H.abre(await b.newContext(cel),'u-ze','Zé');
const A=await H.abre(await b.newContext({viewport:{width:1280,height:900}}),'u-cx','Ana');
const D=await H.abre(await b.newContext({viewport:{width:1280,height:900}}),'u-dono','Dono');
const go=async(p,h)=>{await p.evaluate(h=>location.hash=h,h);await W(800);};
const addNome=async(p,nome)=>{await p.fill('#pick-busca, input[type=search]',nome).catch(()=>{});await W(250);const l=p.locator('#pick-itens .pick-it:not([disabled])',{hasText:nome}).first();if(!await l.count())return console.log('nao achei',nome);await l.click();await W(250);if(await p.locator('.sabor-modal, #sabor-modal, [role=dialog]').count()){console.log('abriu janela p/',nome,await p.locator('[role=dialog]').first().innerText().catch(()=>''));}};
const enviar=async p=>{await p.click('[data-acao="m-enviar"]');await W(650);if(await p.locator('#certeza-modal').count())await p.click('#certeza-modal [data-c="sim"]');else if(await p.locator('#mesa-barra.armado').count())await p.click('[data-acao="m-enviar"]');await W(1200);};
const sim=async p=>{await W(250);if(await p.locator('#certeza-modal').count()){await p.click('#certeza-modal [data-c="sim"]');await W(400);}};
// Garçom: rotas proibidas
for(const r of ['#caixa','#financeiro/resumo','#equipe','#cardapio','#cfgmesas','#conta/5']){await go(Z,r);{const v=await Z.evaluate(()=>[...document.querySelectorAll('main>section.tela')].filter(s=>!s.hidden).map(s=>s.id).join());ok(v==='t-mesas','garçom em '+r+' vê: '+v);}}
// mesa 4: 2 chopp? usa itens com preço
await go(Z,'#mesa/4');
const nomes=await Z.locator('#pick-itens .pick-it').allInnerTexts();console.log('itens visíveis',nomes.length);
await addNome(Z,'Batata frita');await addNome(Z,'Batata frita');await addNome(Z,'Heineken');await addNome(Z,'Heineken');await addNome(Z,'Heineken');
await enviar(Z);
const m4=DB.pdv_mesas['4'];ok(m4&&m4.dados.itens.length>=2,'mesa 4 no banco: '+JSON.stringify(m4&&m4.dados.itens.map(l=>[l.nome,l.qtd,l.preco])));
// cliente vê comanda pelo QR
const C=await b.newContext(cel);const cp=await C.newPage();cp.errs=[];cp.on('pageerror',e=>cp.errs.push(e.message));
await cp.exposeFunction('__db',q=>H.handle(cp,q));await cp.exposeFunction('__rtOn',()=>{});await cp.addInitScript(H.FAKE,null);
H.sql("insert into mesa_qr(mesa,token) values ('4','tok4') on conflict (mesa) do update set token='tok4'",'root');
await cp.goto('http://localhost:8765/letreiro/mesa.html?m=4&t=tok4');await W(1500);
const tx=await cp.locator('#comanda').innerText();console.log('QR mesa 4:\n'+tx);
ok(/115,00/.test(tx),'cliente vê total R$ 115,00 (2 batata 70 + 3 heineken 45)');
await cp.screenshot({path:'shots/qr-mesa4.png'});
await cp.click('#b-garcom');await W(1500);const av=await cp.locator('#aviso').innerText();ok(/chamamos/i.test(av),'chamar garçom: '+av);
await W(2500);const zch=await Z.locator('#chamados').isVisible();ok(zch,'garçom recebe chamado na tela: '+(zch?await Z.locator('#chamados').innerText():''));
await Z.screenshot({path:'shots/cel-chamado.png'});
// QR errado
await cp.goto('http://localhost:8765/letreiro/mesa.html?m=4&t=errado');await W(1200);ok(/não está valendo/i.test(await cp.locator('#aviso').innerText()),'QR com código errado é recusado');
// Caixa: abre, conta mesa 4 com serviço, desconto 5,00, 3 pessoas, paga 1 pessoa pix, resto dinheiro 100
await go(A,'#caixa');if(await A.locator('#cx-abrir').count()){await A.fill('#cx-troco','150');await A.click('#cx-abrir button[type=submit]');await W(800);}
await go(A,'#conta/4');await A.locator('#c-servico').check({force:true});await W(200);await A.fill('#c-desc','5');await W(300);
for(let i=0;i<2;i++){await A.click('[data-acao="c-mais"]');await W(150);}
let rec=await A.locator('#conta-recibo').innerText();console.log('RECIBO\n'+rec);
// 115 + 11,50 - 5 = 121,50 ; /3 = 40,50
ok(/121,50/.test(rec)&&/40,50/.test(rec),'total 121,50 e 40,50 por pessoa');
await A.click('[data-acao="c-v"][data-v="pessoa"]');await A.click('[data-acao="c-pagar"][data-f="pix"]');await sim(A);
await A.fill('#c-valor','100');await A.click('[data-acao="c-pagar"][data-f="dinheiro"]');await sim(A);
const st=await A.locator('#c-status').innerText();console.log('STATUS',st.replace(/\n/g,' | '));ok(/troco/i.test(st)&&/19,00/.test(st),'troco de 19,00 (falta 81 pagou 100)');
await A.click('[data-acao="c-fechar"]');await sim(A);await W(1200);
ok(!DB.pdv_mesas['4'],'mesa 4 fechou e saiu do banco');
const cx=DB.pdv_caixa[1]&&DB.pdv_caixa[1].dados;ok(cx&&cx.vendas.length===1&&cx.vendas[0].total===12150,'venda 121,50 gravada no caixa: '+(cx&&JSON.stringify(cx.vendas.map(v=>v.total))));
// QR depois de fechada
await cp.goto('http://localhost:8765/letreiro/mesa.html?m=4&t=tok4');await W(1300);console.log('QR depois de fechar:',(await cp.locator('#comanda').innerText()).replace(/\n/g,' | '));
// sangria 50
await go(A,'#caixa');await A.click('.cx-mais summary');await A.click('[data-acao="cx-mt"][data-t="sangria"]');await A.fill('#cx-mv','50');await A.fill('#cx-mm','cofre');await A.click('#cx-mov button[type=submit]');await sim(A);await W(500);
await go(A,'#fechamento');const fe=await A.locator('#fechamento-recibo').innerText();console.log('FECHAMENTO\n'+fe);
// gaveta: 150 + 81 - 50 = 181
ok(/181,00/.test(fe),'esperado na gaveta 181,00');
await A.screenshot({path:'shots/fechamento.png',fullPage:true});
await A.click('[data-acao="f-encerrar"]');await W(300);await A.click('[data-acao="f-encerrar-sim"]');await sim(A);await W(1500);
ok(Object.keys(DB.dias_fechados).length===1,'dia arquivado: '+Object.keys(DB.dias_fechados));
// Dono vê no financeiro
await D.reload();await W(2500);console.log('DB caixa vendas',DB.pdv_caixa[1].dados.vendas.length,'DB fin',DB.fin[1]&&JSON.stringify(DB.fin[1].dados.dias.map(d=>[d.data,d.vendas||d.tot||Object.keys(d)])).slice(0,300),'imp',DB.fin[1]&&DB.fin[1].dados.importados);await go(D,'#financeiro/resumo');const fr=await D.locator('#fin-corpo').innerText();
ok(/121,50/.test(fr),'financeiro do dono mostra a venda de 121,50');console.log('FIN RESUMO\n'+fr.slice(0,600));
await D.screenshot({path:'shots/fin-resumo.png',fullPage:true});

console.log('FR2',fr.slice(0,200).replace(/\n/g,' '),await D.evaluate(()=>JSON.stringify({c:JSON.parse(localStorage.getItem('painelBig.pdv.v1')).caixa.vendas.length,d:JSON.parse(localStorage.getItem('painelBig.fin.v1')).dias.length})));ok(!/(Batata frita\s+4)/.test(fr)&&/FATURAMENTO\s+R\$ 121,50/i.test(fr),'financeiro conta o dia UMA vez só');
const anaCx=await A.evaluate(()=>JSON.parse(localStorage.getItem('painelBig.pdv.v1')).caixa);ok(!anaCx.vendas.length&&!anaCx.movs.length,'caixa da Ana zerado depois de encerrar: '+anaCx.vendas.length+' vendas');
ok(DB.pdv_caixa[1].dados.vendas.length===0,'caixa no banco zerado');
// reabre no mesmo dia: não pode voltar venda antiga
await go(A,'#caixa');await A.fill('#cx-troco','100');await A.click('#cx-abrir button[type=submit]');await W(1500);
ok(DB.pdv_caixa[1].dados.vendas.length===0,'reabriu no mesmo dia sem venda antiga');
// cancelamento some depois de encerrar
await go(Z,'#mesa/7');await addNome(Z,'Batata frita');await enviar(Z);
await go(D,'#financeiro/relatorios');console.log('RELAT\n'+(await D.locator('#fin-corpo').innerText()).slice(0,800));
for(const p of [...H.pages,cp])if(p.errs&&p.errs.length)console.log(p.nome||'cliente','ERROS',p.errs.slice(0,5));
console.log(H.LOG.filter(l=>/NEGADO|caixa|dias/.test(l)).join('\n'));console.log('ANA local',await A.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('painelBig.pdv.v1')).caixa).slice(0,200)));
await b.close();})();
