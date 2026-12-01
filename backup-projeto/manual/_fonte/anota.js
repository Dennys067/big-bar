// marcações no estilo manual: caixas/círculos vermelhos, números e balões com seta
const RED='#E0262E';
function inPage(arg){
  const {marks,pad,regiao,fase}=arg;const k=arg.k||1;const RED='#E0262E';
  const pega=(m)=>{let els=[...document.querySelectorAll(m.sel)];if(m.txt)els=els.filter(e=>e.textContent.trim().toLowerCase().includes(m.txt.toLowerCase()));const e=els[m.nth||0];if(!e)throw new Error('não achei '+m.sel+' '+(m.txt||''));return e;};
  const rectOf=(m)=>{const r=pega(m).getBoundingClientRect();const p=m.pad==null?6:m.pad;return {x:r.left-p,y:r.top-p,w:r.width+2*p,h:r.height+2*p};};
  if(fase==='alvo'){ // devolve a união em coordenadas do documento p/ rolar
    const rs=(regiao?[regiao]:marks.filter(m=>!m.fixo)).map(m=>{const e=pega(m).getBoundingClientRect();return {y:e.top+scrollY,h:e.height};});
    const y0=Math.min(...rs.map(r=>r.y)),y1=Math.max(...rs.map(r=>r.y+r.h));return {y0,y1};}
  document.getElementById('__anota')?.remove();
  const NS='http://www.w3.org/2000/svg';const W=innerWidth,H=innerHeight;
  const svg=document.createElementNS(NS,'svg');svg.id='__anota';svg.setAttribute('width',W);svg.setAttribute('height',H);
  svg.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;overflow:visible';
  svg.innerHTML=`<defs><marker id="pt" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${RED}"/></marker>
   <filter id="sd" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#000" flood-opacity=".45"/></filter></defs>`;
  document.body.appendChild(svg);
  const add=(tag,at,par)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);(par||svg).appendChild(e);return e;};
  const U=[];
  if(arg.foco){ // escurece tudo fora das marcas
    const g=add('path',{fill:'rgba(10,8,6,.55)','fill-rule':'evenodd'});let d=`M0,0H${W}V${H}H0Z`;
    for(const m of marks){if(m.t==='nada')continue;const r=rectOf(m);d+=`M${r.x},${r.y}h${r.w}v${r.h}h${-r.w}z`;}g.setAttribute('d',d);}
  for(const m of marks){const r=rectOf(m);U.push(r);const t=m.t||'box';
    if(t==='box'){add('rect',{x:r.x,y:r.y,width:r.w,height:r.h,rx:8,fill:'none',stroke:'#fff','stroke-width':8,opacity:.9});
      add('rect',{x:r.x,y:r.y,width:r.w,height:r.h,rx:8,fill:'none',stroke:RED,'stroke-width':4.5});}
    if(t==='circle'){const cx=r.x+r.w/2,cy=r.y+r.h/2,rx=r.w/2*1.12+6,ry=r.h/2*1.22+6;
      add('ellipse',{cx,cy,rx,ry,fill:'none',stroke:'#fff','stroke-width':8,opacity:.9});add('ellipse',{cx,cy,rx,ry,fill:'none',stroke:RED,'stroke-width':4.5});U.push({x:cx-rx,y:cy-ry,w:2*rx,h:2*ry});}
    if(t==='under'){add('line',{x1:r.x,y1:r.y+r.h+3,x2:r.x+r.w,y2:r.y+r.h+3,stroke:RED,'stroke-width':5,'stroke-linecap':'round'});}
    if(m.label){ // balão com seta
      const side=m.side||'r',gap=(m.gap||70)*k;const fs=(m.fs||19)*k;
      const g=add('g',{filter:'url(#sd)'});const tx=add('text',{'font-family':'Barlow Condensed, Arial Narrow, sans-serif','font-weight':700,'font-size':fs,fill:'#fff'},g);
      const linhas=String(m.label).split('\n');linhas.forEach((l,i)=>{const ts=add('tspan',{x:0,dy:i?fs*1.15:0},tx);ts.textContent=l;});
      const bb=tx.getBBox();const bw=bb.width+26*k,bh=bb.height+14*k;
      let bx,by,ax,ay; // caixa do balão e ponta da seta
      const cx=r.x+r.w/2,cy=r.y+r.h/2;
      if(side==='r'){bx=r.x+r.w+gap;by=cy-bh/2;ax=r.x+r.w+4;ay=cy;}
      if(side==='l'){bx=r.x-gap-bw;by=cy-bh/2;ax=r.x-4;ay=cy;}
      if(side==='t'){bx=cx-bw/2;by=r.y-gap-bh;ax=cx;ay=r.y-4;}
      if(side==='b'){bx=cx-bw/2;by=r.y+r.h+gap;ax=cx;ay=r.y+r.h+4;}
      if(m.dx)bx+=m.dx;if(m.dy)by+=m.dy;
      bx=Math.max(4,Math.min(W-bw-4,bx));
      const sx=side==='r'?bx:side==='l'?bx+bw:Math.max(bx+12,Math.min(bx+bw-12,ax)),sy=side==='t'?by+bh:side==='b'?by:by+bh/2;
      add('line',{x1:sx,y1:sy,x2:ax,y2:ay,stroke:'#fff','stroke-width':8,'stroke-linecap':'round',opacity:.9},svg);
      add('line',{x1:sx,y1:sy,x2:ax,y2:ay,stroke:RED,'stroke-width':4.5,'stroke-linecap':'round','marker-end':'url(#pt)'},svg);
      svg.appendChild(g);const rr=add('rect',{x:bx,y:by,width:bw,height:bh,rx:7,fill:RED,stroke:'#fff','stroke-width':2.5},g);g.insertBefore(rr,tx);
      tx.setAttribute('transform',`translate(${bx+13*k-bb.x},${by+7*k-bb.y})`);U.push({x:bx,y:by,w:bw,h:bh});}
    if(m.n!=null){const pos=m.np||'tl';let x=pos.includes('l')?r.x:r.x+r.w,y=pos.includes('t')?r.y:r.y+r.h;if(pos==='b'){x=r.x+r.w/2;y=r.y+r.h+24*k;}if(pos==='l'){x=r.x-24*k;y=r.y+r.h/2;}if(pos==='r'){x=r.x+r.w+24*k;y=r.y+r.h/2;}if(m.nx)x+=m.nx;if(m.ny)y+=m.ny;
      const g=add('g',{filter:'url(#sd)'});add('circle',{cx:x,cy:y,r:19*k,fill:RED,stroke:'#fff','stroke-width':3.5},g);
      const tt=add('text',{x,y:y+1,'text-anchor':'middle','dominant-baseline':'central','font-family':'Barlow Condensed, Arial, sans-serif','font-weight':800,'font-size':24*k,fill:'#fff'},g);tt.textContent=m.n;U.push({x:x-22*k,y:y-22*k,w:44*k,h:44*k});}
  }
  // recorte
  let x0=Math.min(...U.map(r=>r.x)),y0=Math.min(...U.map(r=>r.y)),x1=Math.max(...U.map(r=>r.x+r.w)),y1=Math.max(...U.map(r=>r.y+r.h));
  if(regiao){const e=pega(regiao).getBoundingClientRect();const p=regiao.pad==null?14:regiao.pad;x0=Math.min(x0,e.left-p);y0=Math.min(y0,e.top-p);x1=Math.max(x1,e.right+p);y1=Math.max(y1,e.bottom+p);}
  x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(W,x1+pad);y1=Math.min(H,y1+pad);
  if(arg.larg){x0=0;x1=W;}
  return {x:x0,y:y0,width:x1-x0,height:y1-y0};
}
async function shot(p,arq,o){o=o||{};const marks=o.marks||[];const pad=o.pad==null?24:o.pad;
  if(!o.tela&&(o.regiao||marks.some(m=>!m.fixo))||o.topo!=null){const a=await p.evaluate(inPage,{marks,regiao:o.regiao,fase:'alvo'});
    const vh=p.viewportSize().height;const top=o.topo!=null?o.topo:Math.max(0,a.y0-(o.acima==null?90:o.acima));
    await p.evaluate(y=>scrollTo(0,y),top);await p.waitForTimeout(250);}
  if(o.antes)await o.antes();
  const clip=o.tela?null:await p.evaluate(inPage,{marks,pad,regiao:o.regiao,foco:o.foco,larg:o.larg,k:o.k});
  if(o.tela&&marks.length)await p.evaluate(inPage,{marks,pad,foco:o.foco,k:o.k});
  await p.screenshot({path:arq,clip:clip||undefined});
  await p.evaluate(()=>document.getElementById('__anota')?.remove());return arq;}
module.exports={shot};
