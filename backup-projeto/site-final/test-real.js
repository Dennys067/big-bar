const {chromium}=require('playwright');
const U='http://localhost:8765/letreiro/admin.html?emu=1';
const SHOTS=process.argv[2];
async function entrar(ctx,email,senha,perfil){
  const p=await ctx.newPage(); p.errs=[];
  p.on('pageerror',e=>p.errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')p.errs.push(m.text())});
  await p.goto(U); await p.waitForSelector('#form-entrar',{state:'visible'});
  await p.fill('#email',email); await p.fill('#senha',senha); await p.click('#form-entrar button[type=submit]');
  if(senha==='errada'){await p.waitForTimeout(1500);return p;}
  await p.waitForSelector('[data-perfil]',{state:'visible',timeout:15000});
  await p.click(`[data-perfil="${perfil}"]`);
  if(perfil!=='dono'){await p.click('#perfil-nomes button');}
  await p.waitForTimeout(800); return p;
}
const ls=(p,k)=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)||'null'),k);
async function addItem(p,mesa,n){await p.evaluate(m=>location.hash='#mesa/'+m,mesa);await p.waitForTimeout(400);
  for(let i=0;i<n;i++) await p.locator('#t-mesa .pick-it:not([disabled])').nth(i).click();
  await p.locator('[data-acao="m-enviar"]').first().click(); await p.waitForTimeout(300);}
(async()=>{
  const b=await chromium.launch();
  const cA=await b.newContext({viewport:{width:1280,height:850}}), cB=await b.newContext({viewport:{width:390,height:844}});
  // senha errada
  const px=await entrar(await b.newContext(),'dona@teste.com','errada');
  console.log('senha errada toast:', await px.locator('#toast').innerText());
  const A=await entrar(cA,'dona@teste.com','teste123','dono');
  const B=await entrar(cB,'garcom@teste.com','teste123','garcom');
  console.log('A tela:', await A.evaluate(()=>location.hash), 'B tela:', await B.evaluate(()=>location.hash));
  // garçom lança na mesa 3; dono e garçom lançam ao mesmo tempo em mesas diferentes
  await addItem(B,'3',2);
  await Promise.all([addItem(A,'5',1), addItem(B,'7',1)]);
  await A.waitForTimeout(2500);
  const pa=await ls(A,'painelBig.pdv.v1'), pb=await ls(B,'painelBig.pdv.v1');
  console.log('mesas no A:',Object.keys(pa.mesas).sort().join(','),' mesas no B:',Object.keys(pb.mesas).sort().join(','));
  console.log('itens mesa3 no A:',pa.mesas['3']&&pa.mesas['3'].itens.map(i=>i.nome+(i.env?'':'(não enviado)')).join(' | '));
  // garçom cancela 1 item enviado da mesa 3
  await B.evaluate(()=>location.hash='#mesa/3'); await B.waitForTimeout(400);
  await A.evaluate(()=>location.hash="#mesa/3"); await A.waitForTimeout(400); const est=A.locator('[data-acao="m-estornar"]'); console.log('botões cancelar:',await est.count());
  if(await est.count()) await est.first().click();
  await A.waitForTimeout(2000);
  const pa2=await ls(A,'painelBig.pdv.v1'); console.log('cancelados vistos no A:',JSON.stringify(pa2.cancelados));
  // dono muda preço no cardápio
  await A.evaluate(()=>location.hash='#cardapio'); await A.waitForTimeout(500);
  await A.locator('#t-cardapio .preco input').first().fill('39,90');
  await A.locator('#t-cardapio [data-acao="salvar"]').first().click(); await A.waitForTimeout(1500);
  // site público (lendo do banco via REST, redirecionado pro simulador)
  const cS=await b.newContext({viewport:{width:1280,height:850}}); const S=await cS.newPage();
  await S.route('https://firestore.googleapis.com/**',async r=>{const u=r.request().url().replace('https://firestore.googleapis.com','http://127.0.0.1:8080');const res=await fetch(u);r.fulfill({status:res.status,body:await res.text(),headers:{'content-type':'application/json','access-control-allow-origin':'*'}});});
  await S.goto('http://localhost:8765/letreiro/index.html'); await S.waitForTimeout(2500);
  console.log('site mostra 39,90:',(await S.content()).includes('39,90'), ' tem botão fixo área do dono:', await S.locator('.area-dono').count());
  // caixa: dono abre a conta da mesa 5? apenas confira tela de mesas no B
  await B.evaluate(()=>location.hash='#mesas'); await B.waitForTimeout(500);
  await B.screenshot({path:SHOTS+'/real-B-mesas.png'});
  await A.evaluate(()=>location.hash='#mesas'); await A.waitForTimeout(500);
  await A.screenshot({path:SHOTS+'/real-A-mesas.png'});
  // recarregar B: dados vêm do banco
  await B.reload(); await B.waitForTimeout(3000);
  const pb3=await ls(B,'painelBig.pdv.v1'); console.log('B após recarregar mesas:',Object.keys(pb3.mesas).sort().join(','));
  // sair limpa
  await B.evaluate(()=>document.querySelector('[data-acao="sair"]').click()); await B.waitForTimeout(2500);
  console.log('B após sair hash:',await B.evaluate(()=>location.hash),' pdv local:',await B.evaluate(()=>localStorage.getItem('painelBig.pdv.v1')));
  console.log('erros A:',A.errs,' erros B:',B.errs);
  await b.close();
})();
