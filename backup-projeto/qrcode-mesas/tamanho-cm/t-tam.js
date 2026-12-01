const H=require('./lib-h.js');const {ok}=H;const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await H.chromium.launch();
const D=await H.abre(await b.newContext({viewport:{width:1280,height:900}}),'u-dono');
await D.evaluate(()=>location.hash='#cfgmesas');await W(1800);
ok(await D.locator('#qr-grade li').count()===20,'20 QR');
ok(await D.inputValue('#qr-larg')==='9,3'&&await D.inputValue('#qr-alt')==='13,6','padrão 9,3 x 13,6');
console.log(await D.locator('#qr-tam-info').innerText());
await D.locator('.qr-tam').screenshot({path:'tam-padrao.png'});
await D.evaluate(()=>{window.print=()=>{const f=[...document.querySelectorAll('#qr-imprimir .folha')];window.__imp={folhas:f.length,porFolha:f.map(x=>x.children.length),w:document.querySelector('#qr-imprimir .cartao').getBoundingClientRect().width};};});

const testa=async(w,h,mod,nome)=>{await D.fill('#qr-larg',w);await D.fill('#qr-alt',h);await D.selectOption('#qr-mod',mod);await D.click('#qr-tam-form button[type=submit]');await W(500);
  const info=await D.locator('#qr-tam-info').innerText();console.log(nome,'|',info);
  const pw=await D.locator('#qr-prev .cartao').evaluate(e=>[e.getBoundingClientRect().width,e.getBoundingClientRect().height]);
  // 1 mm = 3.7795 px em CSS
  ok(Math.abs(pw[0]-parseFloat(w.replace(',','.'))*37.795)<2&&Math.abs(pw[1]-parseFloat(h.replace(',','.'))*37.795)<2,nome+': prévia no tamanho certo '+pw.map(x=>(x/37.795).toFixed(2)).join('x')+' cm');
  // conteúdo dentro do cartão
  const fora=await D.locator('#qr-prev .cartao').evaluate(c=>{const r=c.getBoundingClientRect();return [...c.querySelectorAll('svg,.c-n,.c-topo,.c-cta,.c-lista')].filter(e=>{const q=e.getBoundingClientRect();return q.left<r.left-1||q.right>r.right+1||q.top<r.top-1||q.bottom>r.bottom+1;}).length;});
  ok(fora===0,nome+': nada sai do cartão');
  await D.locator('#qr-prev').screenshot({path:'prev-'+nome+'.png'});
  await D.click('#qr-imp');await W(800);const r=await D.evaluate(()=>window.__imp);console.log('  impressão',JSON.stringify(r));
  await D.emulateMedia({media:'print'});await D.pdf({path:'imp-'+nome+'.pdf',format:'A4',printBackground:true});await D.emulateMedia({media:'screen'});await D.evaluate(()=>document.body.classList.remove('qr-imprimindo'));
  return r;};
let r=await testa('9,3','13,6','completo','padrao');ok(r.folhas===5&&r.porFolha[0]===4,'padrão: 4 por folha, 5 folhas');
r=await testa('10','4','pequeno','guardanapo');ok(r.porFolha[0]===6&&r.folhas===4,'10x4 cm pequeno: '+r.porFolha[0]+' por folha');
r=await testa('5','7','completo','mini');ok(r.porFolha[0]===9,'5x7 completo: '+r.porFolha[0]);
r=await testa('4','4','pequeno','quadrado');
await D.fill('#qr-larg','1');await D.click('#qr-tam-form button[type=submit]');await W(300);ok(await D.inputValue('#qr-larg')==='1','');
await D.reload();await W(1500);await D.evaluate(()=>location.hash='#cfgmesas');await W(1500);ok(await D.inputValue('#qr-larg')==='4','medida inválida (1 cm) não salva');
await D.reload();await W(1500);await D.evaluate(()=>location.hash='#cfgmesas');await W(1500);
ok(await D.inputValue('#qr-larg')==='4','tamanho fica salvo depois de recarregar');
await D.click('#qr-tam-padrao');await W(300);ok(await D.inputValue('#qr-larg')==='9,3','voltar ao padrão');
await D.setViewportSize({width:390,height:844});await W(400);await D.locator('.qr-tam').screenshot({path:'tam-cel.png'});
console.log('erros',D.errs);await b.close();})().catch(e=>{console.error(e);process.exit(1);});
