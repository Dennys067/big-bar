const H=require('./lib-h.js');const {DB,ok,LOG}=H;const W=ms=>new Promise(r=>setTimeout(r,ms));
const dia=(id,d)=>({id,dados:{caixa:{data:d,vendas:[{id:'v'+id,mesa:'Mesa 1',total:1000,itens:[{nome:'Chopp',qtd:1,unit:1000}],pags:[{f:'pix',valor:1000}],hora:'20:00'}],movs:[]}}});
DB.dias_fechados['d1']=dia('d1','2026-11-20');DB.dias_fechados['d2']=dia('d2','2026-11-21');
(async()=>{const b=await H.chromium.launch();
const D=await H.abre(await b.newContext({viewport:{width:1280,height:900}}),'u-dono','Big');await W(1500);
const nd=async()=>D.evaluate(()=>(JSON.parse(localStorage.getItem('painelBig.fin.v1')||'{}').importados||[]).length);
ok(await nd()===2,'dono importou os 2 dias fechados: '+await nd());
DB.dias_fechados['d3']=dia('d3','2026-11-22');LOG.length=0;
await D.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'));});await W(1500);
const sel=LOG.filter(l=>/SELECT dias_fechados/.test(l));
ok(await nd()===3,'dia novo entrou: '+await nd());
ok(sel.some(l=>/in 1$/.test(l)),'baixou só o dia que faltava: '+JSON.stringify(sel));
// conferência de 1 em 1 minuto: muda o banco sem aviso do tempo real
DB.pdv_mesas['9']={id:'9',dados:{id:'9',nome:'',garcom:'Zé',abertaEm:'21:00',conta:false,contaEm:'',servico:false,desc:{t:'rs',v:''},pessoas:1,pags:[],itens:[{id:'l9',iid:'',nome:'Chopp',preco:1200,qtd:1,env:true,hora:'21:00'}]}};
await W(63000);
const tem=await D.evaluate(()=>!!(JSON.parse(localStorage.getItem('painelBig.pdv.v1')||'{}').mesas||{})['9']);
ok(tem,'sem tempo real, a mesa nova aparece em até 1 minuto');
// sair: só este aparelho
await D.evaluate(()=>window.BIG_SYNC.sair());await W(300);
ok(JSON.stringify(await D.evaluate(()=>window.__saida))==='{"scope":"local"}','Sair desconecta só este aparelho: '+JSON.stringify(await D.evaluate(()=>window.__saida)));
console.log('erros',D.errs.filter(e=>!/404|order is not|map is not/.test(e)));
await b.close();process.exit(0);})();
