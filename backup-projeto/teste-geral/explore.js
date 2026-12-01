const H=require('./lib-h.js');const W=ms=>new Promise(r=>setTimeout(r,ms));const SH=__dirname+'/shots/';
const R=['inicio','mesas','cfgmesas','caixa','cardapio','horarios','shows','infos','equipe','financeiro/resumo','financeiro/pagar','financeiro/receber','financeiro/fluxo','financeiro/contas','financeiro/dre','financeiro/acerto','financeiro/estoque','financeiro/relatorios','mesa/3','fechamento'];
(async()=>{const b=await H.chromium.launch();
 for(const [nome,opt] of [['iphone',{viewport:{width:375,height:667},hasTouch:true,isMobile:true,deviceScaleFactor:1}],['android',{viewport:{width:360,height:740},hasTouch:true,isMobile:true}],['pc',{viewport:{width:1280,height:900}}]]){
  const p=await H.abre(await b.newContext(opt),'u-dono','Dono-'+nome);
  for(const r of R){p.errs.length=0;await p.evaluate(r=>location.hash='#'+r,r);await W(700);
    const info=await p.evaluate(()=>{const h=location.hash;const vis=[...document.querySelectorAll('main section')].filter(s=>!s.hidden).map(s=>s.id);
      const W=document.documentElement.clientWidth;const over=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>W+2&&getComputedStyle(e).position!=='fixed'&&!e.closest('[style*="overflow"],.pick-cats,.filtros,.abas,nav,.rola,table')}).slice(0,4).map(e=>e.tagName+'.'+e.className+' '+Math.round(e.getBoundingClientRect().right));
      return {h,vis,sw:document.documentElement.scrollWidth,W,over};});
    console.log(nome,r,'->',info.h,info.vis.join(','),info.sw>info.W+1?'ROLA-LADO '+info.sw:'',info.over.join(' | '),p.errs.length?'ERROS '+p.errs.join(';'):'');
    if(nome!=='pc'||r.startsWith('fin')) await p.screenshot({path:SH+nome+'-'+r.replace('/','-')+'.png',fullPage:true});
  }}
 await b.close();})();
