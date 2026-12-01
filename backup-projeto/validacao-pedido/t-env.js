const H=require('./lib-h.js');const {DB,ok}=H;const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await H.chromium.launch();
const cel=async()=>b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const pc=async()=>b.newContext({viewport:{width:1280,height:900}});
const Z=await H.abre(await cel(),'u-ze','Zé');
const A=await H.abre(await pc(),'u-cx','Ana');
const mesa=async(p,n)=>{await p.evaluate(n=>location.hash='#mesa/'+n,n);await W(700);};
const add=async(p,i)=>{await p.locator('#pick-itens .pick-it:not([disabled])').nth(i).click();await W(150);};
const enviar=async p=>{await p.click('[data-acao="m-enviar"]');await W(600);if(await p.locator('#certeza-modal').count())await p.click('#certeza-modal [data-c="sim"]');else if(await p.locator('#mesa-barra.armado').count())await p.click('[data-acao="m-enviar"]');await W(300);};
const itens=k=>DB.pdv_mesas[k]?DB.pdv_mesas[k].dados.itens:null;
// 1. envio normal + toque duplo
await mesa(Z,'5');await add(Z,0);await add(Z,0);
await Z.click('[data-acao="m-enviar"]');await W(300);
ok(await Z.locator('#mesa-barra.armado').count()===1&&(await Z.locator('#mesa-barra button').innerText()).toLowerCase()==='confirmar envio','1º toque só arma: '+await Z.locator('#mesa-barra').innerText());
await Z.screenshot({path:'cel-armado.png'});
await W(5400);ok(await Z.locator('#mesa-barra.armado').count()===0,'depois de 5 s desarma sozinho');
await Z.locator('[data-acao="m-enviar"]').dblclick();await W(1200);
ok(!itens('5')||!itens('5').some(l=>l.env),'toque duplo rápido não envia');
await W(600);await Z.click('[data-acao="m-enviar"]');await W(1500);
ok(itens('5')&&itens('5').length===1&&itens('5')[0].env&&itens('5')[0].qtd===2,'2º toque envia 2 itens: '+JSON.stringify(itens('5')&&itens('5').map(l=>[l.nome,l.qtd,l.env])));
ok(await Z.locator('[data-acao="m-enviar"]').isDisabled(),'botão desligado sem itens novos');ok(itens('5')[0].qtd===2,'tocar de novo depois de enviado não faz nada');
// 2. dois aparelhos lançam na mesma mesa ao mesmo tempo
await mesa(A,'5');await W(500);
Z.offline=true;A.offline=true;
await add(Z,1);await enviar(Z);await add(A,2);await enviar(A);
Z.offline=false;A.offline=false;
await Z.evaluate(()=>window.dispatchEvent(new Event('online')));await W(800);await A.evaluate(()=>window.dispatchEvent(new Event('online')));await W(2500);
ok(itens('5').length===3,'dois aparelhos ao mesmo tempo: banco com os 3 itens: '+itens('5').map(l=>l.nome).join(', '));
const zl=await Z.evaluate(()=>JSON.parse(localStorage.getItem('painelBig.pdv.v1')).mesas['5'].itens.length);
const al=await A.evaluate(()=>JSON.parse(localStorage.getItem('painelBig.pdv.v1')).mesas['5'].itens.length);
ok(zl===3&&al===3,'os dois aparelhos veem 3 itens: Zé '+zl+', Ana '+al);
// 3. pedir conta com toque duplo fica pedida
await Z.locator('[data-acao="m-conta"]').dblclick();await W(1500);
ok(DB.pdv_mesas['5'].dados.conta===true,'pedir conta com toque duplo continua pedida');
// 4. mesa com conta pedida: confirmar antes de enviar
await add(Z,0);await Z.click('[data-acao="m-enviar"]');await W(400);
ok(await Z.locator('#certeza-modal').isVisible(),'conta pedida: pergunta antes de enviar');
ok((await Z.locator('#certeza-modal').innerText()).toLowerCase().includes('já pediu a conta'),'mensagem fala da conta');
await Z.click('#certeza-modal [data-c="sim"]');await W(1500);
ok(itens('5').length===4||itens('5').some(l=>l.qtd===2&&l.env&&l.hora),'confirmou e enviou: '+itens('5').length);
// 5. quantidade alta pede conferência
await mesa(Z,'6');for(let i=0;i<10;i++){await Z.locator('[data-acao="m-mais"]').count()?await Z.locator('[data-acao="m-mais"]').first().click():await add(Z,0);await W(60);}
await Z.click('[data-acao="m-enviar"]');await W(400);
ok(await Z.locator('#certeza-modal').isVisible()&&(await Z.locator('#certeza-modal').innerText()).toLowerCase().includes('quantidade alta'),'10 iguais: pede conferência');
await Z.click('#certeza-modal [data-c="nao"]');await W(500);
ok(!DB.pdv_mesas['6']||!DB.pdv_mesas['6'].dados.itens.some(l=>l.env),'voltou: nada enviado na mesa 6');
// 6. caixa fecha a mesa enquanto o garçom está sem internet lançando
await A.evaluate(()=>{location.hash='#caixa';});await W(800);
if(await A.locator('#cx-abrir').count()){await A.fill('#cx-troco','100');await A.click('#cx-abrir button[type=submit]');await W(800);}
Z.offline=true;await mesa(Z,'5');await add(Z,3);await enviar(Z);
await A.evaluate(()=>location.hash='#conta/5');await W(900);
await A.screenshot({path:'conta.png',fullPage:true});console.log('caixa',JSON.stringify((await H.ls(A,'painelBig.pdv.v1')).caixa).slice(0,200),await A.locator('.conta-aviso').allInnerTexts());
await A.click('[data-acao="c-pagar"][data-f="pix"]');await W(300);await A.click('#certeza-modal [data-c="sim"]');await W(400);
await A.click('[data-acao="c-fechar"]');await W(300);await A.click('#certeza-modal [data-c="sim"]');await W(1500);
ok(!DB.pdv_mesas['5'],'caixa fechou a mesa 5');
Z.offline=false;await Z.evaluate(()=>window.dispatchEvent(new Event('online')));await W(2500);
const m5=DB.pdv_mesas['5'];
ok(m5&&m5.dados.itens.length===1&&m5.dados.itens[0].env&&m5.dados.conta===false,'item lançado offline abriu comanda nova só com ele: '+JSON.stringify(m5&&m5.dados.itens.map(l=>l.nome)));
ok((await Z.locator('#toast').innerText()).toLowerCase().includes('já tinha sido fechada'),'garçom é avisado: '+await Z.locator('#toast').innerText());
// 7. caixa sem internet fecha a conta, garçom lança depois: o item novo não some
await A.evaluate(()=>location.hash='#conta/5');await W(900);
A.offline=true;
await mesa(Z,'5');await add(Z,4);await enviar(Z);await W(1500);
ok(itens('5').length===2,'garçom lançou mais 1 (banco com 2)');
await A.click('[data-acao="c-pagar"][data-f="pix"]');await W(300);await A.click('#certeza-modal [data-c="sim"]');await W(400);
await A.click('[data-acao="c-fechar"]');await W(300);await A.click('#certeza-modal [data-c="sim"]');await W(800);
A.offline=false;await A.evaluate(()=>window.dispatchEvent(new Event('online')));await W(2500);
ok(itens('5')&&itens('5').length===1,'mesa 5 continua aberta com o item que o caixa não tinha visto: '+JSON.stringify(itens('5')&&itens('5').map(l=>l.nome)));
ok((await A.locator('#toast').innerText()).toLowerCase().includes('continua aberta'),'caixa é avisado: '+await A.locator('#toast').innerText());
// 8. barra mostra "sem internet, guardado"
Z.offline=true;await Z.evaluate(()=>{Object.defineProperty(navigator,'onLine',{configurable:true,get:()=>false});window.dispatchEvent(new Event('offline'));});
await mesa(Z,'8');await add(Z,0);await enviar(Z);await W(400);
const bt=await Z.locator('#mesa-barra .st').innerText();ok(/guardado/i.test(bt),'barra: '+bt);
ok((await Z.locator('#toast').innerText()).toLowerCase().includes('sem internet'),'toast sem internet');
await Z.screenshot({path:'cel-offline.png'});
for(const p of H.pages)if(p.errs.length)console.log(p.nome,'ERROS',p.errs.slice(0,5));
await b.close();})();
