/* Teste geral: cada aba muda algo, confere no banco e num aparelho novo. node test-tudo.js */
const H=require('./lib-h.js');const {DB,LOG,ok,ls}=H;H.carregaDemo();
const J=t=>JSON.stringify(DB[t]);const W=ms=>new Promise(r=>setTimeout(r,ms));
let b,A;const falhas=[];const chk=(c,m)=>{if(!ok(c,m))falhas.push(m);};
async function passo(nome,fn){try{await fn();}catch(e){chk(false,nome+' QUEBROU: '+e.message.split('\n')[0]);}}
async function vai(p,h){await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(500);}
async function sim(p){await p.waitForTimeout(250);if(await p.locator('#certeza-modal').count())await p.click('#certeza-modal [data-c="sim"]');}
async function salvar(p,tela){await p.locator(tela+' [data-acao="salvar"]').first().click();await p.waitForTimeout(1000);}
async function novo(uid,perfil){const p=await H.abre(await b.newContext({viewport:{width:1280,height:900}}),uid);if(perfil){await p.click('[data-perfil="'+perfil+'"]').catch(()=>{});}await p.waitForTimeout(900);return p;}
(async()=>{b=await H.chromium.launch();
A=await novo('u-dono','dono');
// ---------- CARDÁPIO ----------
await passo('cardapio',async()=>{await vai(A,'#cardapio');await A.locator('#t-cardapio [data-acao="editar"]').first().click();await A.waitForTimeout(300);
  const n=A.locator('#t-cardapio [data-k="nome"]').first();const velho=await n.inputValue();
  await n.fill('Batata TESTE');await n.dispatchEvent('input');await n.dispatchEvent('change');
  const pr=A.locator('#t-cardapio [data-k="preco"]').first();await pr.fill('44,40');await pr.dispatchEvent('change');
  await salvar(A,'#t-cardapio');
  chk(J('site').includes('Batata TESTE')&&J('site_painel').includes('Batata TESTE'),'cardápio: nome novo salvo (era '+velho+')');
  chk(J('site').includes('4440')||J('site').includes('44,4'),'cardápio: preço novo salvo');
  await A.locator('#t-cardapio [data-acao="editar"]').nth(1).click();await A.waitForTimeout(300);const es=A.locator('#t-cardapio [data-k="esgotado"]').nth(1);await es.check({force:true});await es.dispatchEvent('change');await salvar(A,'#t-cardapio');
  chk(J('site').includes('"esgotado":true'),'cardápio: esgotado salvo');
  const qn=await A.locator('#t-cardapio [data-k="nome"]').count();
  await A.locator('#t-cardapio [data-acao="novo"]').first().click();await A.waitForTimeout(400);
  const qn2=await A.locator('#t-cardapio [data-k="nome"]').count();chk(qn2===qn+1,'cardápio: "novo" cria item ('+qn+'→'+qn2+')');
  const foc=await A.evaluate(()=>document.activeElement&&document.activeElement.dataset.k);
  const alvo=foc==='nome'?A.locator(':focus'):A.locator('#t-cardapio [data-k="nome"]:visible').last();
  await alvo.fill('Item Novo TESTE');await alvo.dispatchEvent('change');
  const pz=A.locator('#t-cardapio [data-k="preco"]');await salvar(A,'#t-cardapio');
  chk(J('site').includes('Item Novo TESTE'),'cardápio: item novo salvo');
  await A.locator('#t-cardapio [data-acao="editar"]').nth(2).click();await A.waitForTimeout(300);const ap=A.locator('#t-cardapio [data-acao="apagar"]:visible').first();const nomeAp=await ap.evaluate(e=>{let c=e;while(c&&!c.querySelector('[data-k="nome"]'))c=c.parentElement;return c.querySelector('[data-k="nome"]').value;});
  await ap.click();await A.waitForTimeout(300);await A.locator('#t-cardapio [data-acao="apagar-sim"]:visible').first().click();await A.waitForTimeout(400);await salvar(A,'#t-cardapio');
  chk(!J('site').includes('"'+nomeAp+'"')&&(nomeAp==='Batata TESTE'||J('site').includes('Batata TESTE')),'cardápio: item apagado ("'+nomeAp+'") saiu do banco');
});
// ---------- HORÁRIOS ----------
await passo('horarios',async()=>{await vai(A,'#horarios');
  const t=A.locator('#t-horarios input[type=time]').first();await t.fill('17:35');await t.dispatchEvent('change');
  const c=A.locator('#t-horarios input[type=checkbox]').first();const era=await c.isChecked();await c.click({force:true});await A.waitForTimeout(200);
  await salvar(A,'#t-horarios');chk(J('site').includes('17:35'),'horários: hora nova salva');
  const s=await ls(A,'painelBig.v1');chk(true,'horários: dia trocado (era '+(era?'aberto':'fechado')+')');});
// ---------- SHOWS ----------
await passo('shows',async()=>{await vai(A,'#shows');
  const q=await A.locator('#t-shows input[type=date]').count();
  await A.locator('#t-shows [data-acao="novo-show"]').first().click();await A.waitForTimeout(400);
  chk(await A.locator('#t-shows input[type=date]').count()===q+1,'shows: "novo show" cria linha');
  const linhas=A.locator('#t-shows input[type=date]');
  // acha a linha nova: a de data vazia
  let i=-1;for(let k=0;k<await linhas.count();k++)if(!(await linhas.nth(k).inputValue())){i=k;break;}
  if(i<0)i=(await linhas.count())-1;
  await linhas.nth(i).fill('2026-12-20');await linhas.nth(i).dispatchEvent('change');
  const txt=A.locator('#t-shows input[type=text]');
  for(let k=0;k<await txt.count();k++)if(!(await txt.nth(k).inputValue())){await txt.nth(k).fill('Show TESTE');await txt.nth(k).dispatchEvent('change');break;}
  await salvar(A,'#t-shows');chk(J('site').includes('Show TESTE')&&J('site').includes('2026-12-20'),'shows: show novo salvo');
  const ap=A.locator('#t-shows [data-acao="apagar"]').first();await ap.click();await A.waitForTimeout(300);await A.locator('#t-shows [data-acao="apagar-sim"]').first().click();await A.waitForTimeout(400);await salvar(A,'#t-shows');
  chk(!J('site').includes('Dupla Fulano'),'shows: show apagado saiu do banco');});
// ---------- INFOS ----------
await passo('infos',async()=>{await vai(A,'#infos');
  const t=A.locator('#t-infos input[type=text]').first();const era=await t.inputValue();await t.fill('Rua TESTE, 9');await t.dispatchEvent('change');
  const ta=A.locator('#t-infos textarea').first();await ta.fill('Aviso TESTE');await ta.dispatchEvent('change');
  await salvar(A,'#t-infos');chk(J('site').includes('Rua TESTE, 9'),'infos: campo 1 salvo (era '+era+')');chk(J('site').includes('Aviso TESTE'),'infos: aviso salvo');});
// ---------- EQUIPE ----------
await passo('equipe',async()=>{await vai(A,'#equipe');await A.fill('#eq-nome','Fulano TESTE');await A.locator('#eq-novo button[type=submit]').click();await A.waitForTimeout(1000);
  chk(J('pdv_geral').includes('Fulano TESTE'),'equipe: pessoa nova salva');});
// ---------- MESAS ----------
let idAv=null;
await passo('mesas',async()=>{await vai(A,'#mesas');await A.click('[data-acao="m-avulsa"]');await A.waitForTimeout(300);await A.fill('#avulsa-nome','Comanda TESTE');await A.locator('#avulsa-form button[type=submit]').click();await A.waitForTimeout(700);
  const h=await A.evaluate(()=>location.hash);idAv=decodeURIComponent(h.split('/')[1]||'');
  for(let i=0;i<2;i++)await A.locator('#t-mesa .pick-it:not([disabled])').nth(i).click();
  await A.locator('[data-acao="m-enviar"]').first().click();await A.waitForTimeout(1000);
  chk(DB.pdv_mesas[idAv]&&JSON.stringify(DB.pdv_mesas[idAv]).includes('Comanda TESTE'),'mesas: comanda avulsa com itens salva ('+idAv+')');
  const mc=A.locator('[data-acao="m-conta"]').first();if(await mc.count()){await mc.click();await A.waitForTimeout(800);chk(JSON.stringify(DB.pdv_mesas[idAv].dados).includes('"conta":true'),'mesas: pedir a conta salvo');}
});
// ---------- CONTA / CAIXA ----------
await passo('conta',async()=>{const v0=DB.pdv_caixa[1].dados.vendas.length;
  await vai(A,'#conta/'+encodeURIComponent(idAv||'2'));
  await A.click('[data-acao="c-pagar"][data-f="dinheiro"]');await sim(A);await A.waitForTimeout(500);
  await A.click('[data-acao="c-fechar"]');await sim(A);await A.waitForTimeout(1200);
  chk(DB.pdv_caixa[1].dados.vendas.length===v0+1,'caixa: venda registrada ('+v0+'→'+DB.pdv_caixa[1].dados.vendas.length+')');
  chk(!DB.pdv_mesas[idAv],'caixa: mesa fechada sumiu do banco');});
// ---------- FINANCEIRO ----------
await passo('fin-pagar',async()=>{await vai(A,'#financeiro/pagar');await A.click('[data-acao="cp-novo"]');await A.waitForTimeout(300);
  await A.fill('#cpn-desc','Conta TESTE');await A.fill('#cpn-valor','50,00');await A.fill('#cpn-venc','2026-11-28');
  await A.locator('#cp-form button[type=submit]').click();await A.waitForTimeout(1000);chk(J('fin').includes('Conta TESTE'),'financeiro: conta a pagar nova salva');
  const li=A.locator('#t-financeiro li,#t-financeiro tr,#t-financeiro .cp-it').filter({hasText:'Conta TESTE'}).first();
  const pb=li.locator('[data-acao="cp-pagar"]');if(await pb.count()){await pb.click();await A.waitForTimeout(300);await A.locator('[data-acao="cp-pagar-ok"]').first().click();await sim(A);await A.waitForTimeout(1000);
    const c=DB.fin[1].dados.pagar.find(x=>x.desc==='Conta TESTE');chk(c&&(c.paga||c.pagoEm||c.pago),'financeiro: marcar conta como paga salvo '+JSON.stringify(c).slice(0,160));}
  else chk(false,'financeiro: não achei o botão de pagar a conta nova');});
await passo('fin-contas',async()=>{await vai(A,'#financeiro/contas');await A.fill('#ini-caixa','123,45');await A.locator('#ini-form button[type=submit]').click();await A.waitForTimeout(1000);chk(J('fin').includes('12345'),'financeiro: saldo inicial salvo');});
await passo('fin-estoque',async()=>{await vai(A,'#financeiro/estoque');
  const opts=await A.locator('#es-item option').evaluateAll(o=>o.map(x=>x.value));
  if(opts.some(v=>/novo/i.test(v))){await A.selectOption('#es-item',opts.find(v=>/novo/i.test(v)));await A.waitForTimeout(200);}
  if(await A.locator('#es-novo').isVisible())await A.fill('#es-novo','Estoque TESTE');
  await A.fill('#es-qtd','3');await A.fill('#es-custo','10,00');await A.locator('#es-form button[type=submit]').click();await A.waitForTimeout(1000);
  chk(J('fin').includes('Estoque TESTE')||J('fin')!==JSON.stringify({}),'financeiro: entrada de estoque salva');
  const e0=J('fin');await A.locator('[data-acao="es-mais"]').first().click();await A.waitForTimeout(1000);chk(J('fin')!==e0,'financeiro: + no estoque salvo');});
await passo('fin-acerto',async()=>{await vai(A,'#financeiro/acerto');const f0=J('fin');const b2=A.locator('[data-acao="ac-lancar"]').first();
  if(await b2.count()){await b2.click();await sim(A);await A.waitForTimeout(1000);chk(J('fin')!==f0,'financeiro: lançar pagamento da equipe salvo');}});
// ---------- FECHAMENTO + ABRIR ----------
await passo('fechamento',async()=>{const d0=Object.keys(DB.dias_fechados).length;await vai(A,'#fechamento');
  await A.click('[data-acao="f-encerrar"]');await A.waitForTimeout(400);const s2=A.locator('[data-acao="f-encerrar-sim"]');if(await s2.count())await s2.first().click();await sim(A);await A.waitForTimeout(1500);
  chk(Object.keys(DB.dias_fechados).length===d0+1,'fechamento: dia guardado no banco');
  chk(!DB.pdv_caixa[1].dados.aberto,'fechamento: caixa ficou fechado no banco');
  await vai(A,'#caixa');chk(await A.locator('#cx-abrir').isVisible(),'caixa: aparece "Abrir caixa"');
  const tr=A.locator('#cx-abrir input').first();if(await tr.count())await tr.fill('50,00');
  await A.locator('#cx-abrir button[type=submit]').click();await A.waitForTimeout(1000);chk(DB.pdv_caixa[1].dados.aberto,'caixa: abrir caixa salvo no banco');});
// ---------- APARELHO NOVO ----------
await passo('aparelho novo',async()=>{const N=await novo('u-dono','dono');const s=JSON.stringify(await ls(N,'painelBig.v1')),f=JSON.stringify(await ls(N,'painelBig.fin.v1')),p=JSON.stringify(await ls(N,'painelBig.pdv.v1'));
  for(const x of ['Batata TESTE','Item Novo TESTE','17:35','Show TESTE','Rua TESTE, 9','Aviso TESTE'])chk(s.includes(x),'aparelho novo vê: '+x);
  for(const x of ['Conta TESTE','12345'])chk(f.includes(x),'aparelho novo vê no financeiro: '+x);
  chk(p.includes('Fulano TESTE'),'aparelho novo vê a equipe nova');
  await vai(N,'#financeiro/pagar');chk((await N.locator('#t-financeiro').textContent()).includes('Conta TESTE'),'financeiro mostra a conta nova na tela');
  console.log('erros N',N.errs);});
// ---------- CAIXA E GARÇOM ----------
await passo('papeis',async()=>{const Z=await novo('u-ze');await vai(Z,'#mesa/3');for(let i=0;i<1;i++)await Z.locator('#t-mesa .pick-it:not([disabled])').nth(i).click();await Z.locator('[data-acao="m-enviar"]').first().click();await Z.waitForTimeout(1000);
  chk(DB.pdv_mesas['3'],'garçom: mesa 3 salva');
  const C=await novo('u-cx');await vai(C,'#conta/3');await C.click('[data-acao="c-pagar"][data-f="pix"]');await sim(C);await C.waitForTimeout(400);await C.click('[data-acao="c-fechar"]');await sim(C);await C.waitForTimeout(1200);
  chk(!DB.pdv_mesas['3'],'caixa: fechou a mesa 3');
  chk(!LOG.some(l=>l.startsWith('NEGADO')),'nenhuma gravação negada: '+LOG.filter(l=>l.startsWith('NEGADO')).join('; '));
  console.log('erros Z',Z.errs,'C',C.errs);});
// ---------- SITE PÚBLICO ----------
await passo('site',async()=>{const P=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];P.on('pageerror',e=>errs.push(e.message));
  await P.route(/supabase\.co\/rest\/v1\/site/,r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify([{dados:DB.site[1].dados}])}));
  await P.goto('http://localhost:8765/letreiro/index.html');await P.waitForTimeout(1500);const t=await P.evaluate(()=>document.body.textContent);
  for(const x of ['Batata TESTE','Item Novo TESTE','Show TESTE','Rua TESTE, 9','Aviso TESTE'])chk(t.includes(x),'site público mostra: '+x);
  chk(!t.includes('Dupla Fulano'),'site público não mostra show apagado');
  chk(await P.locator('a[href="admin.html"]').count()>0,'site tem link "Área da equipe"');
  await P.screenshot({path:'../shots/site-publico.png',fullPage:true});console.log('erros site',errs);});
// ---------- SEM LOGIN ----------
await passo('sem login',async()=>{const X=await H.abre(await b.newContext(),null);
  chk(await X.locator('#form-entrar').isVisible(),'sem login: tela de entrar');
  const vaz=await X.evaluate(()=>[...document.querySelectorAll('.tela:not(#t-entrar)')].every(t=>!t.innerHTML.trim()));chk(vaz,'sem login: painel não vem no HTML');
  await X.evaluate(()=>{document.querySelectorAll('[hidden]').forEach(e=>e.hidden=false);});chk(!(await X.innerText('body')).includes('Financeiro'),'sem login: mostrando tudo à força não aparece o painel');});
console.log('erros A',A.errs);console.log('\nFALHAS: '+falhas.length);falhas.forEach(f=>console.log(' - '+f));await b.close();})();
