const S={foto:'banda.jpg',banda:'Samba Flow',semana:'Sábado',sem:'SÁB',dia:'14/11',
  hora:'A PARTIR DAS 00H', // TODO horário
  bar:'Big Bar e Prosa',cidade:'Deodápolis',insta:'@bigbareprosa',slogan:'Bebidas, amigos e boas histórias'};
const DUR=12;
const q=new URLSearchParams(location.search), mode=q.get('mode')||'video';
const cl=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>cl((t-a)/(b-a));
const eo=x=>1-Math.pow(1-cl(x),3);
const eb=x=>{x=cl(x);const c1=1.9,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const $=id=>document.getElementById(id);
const beatOf=t=>Math.pow(Math.max(0,Math.cos(Math.PI*t*(100/60))),12);
function T(id,{o=1,x=0,y=0,s=1,r=0}={}){const e=typeof id==='string'?$(id):id;if(!e)return;e.style.opacity=o;e.style.transform=`translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`}
// fade window helper: visible between a and b with in/out durations
const win=(t,a,b,fi=.2,fo=.2)=>Math.min(seg(t,a,a+fi),1-seg(t,b-fo,b));
document.write(`<style>
@font-face{font-family:Anton;src:url(Anton.ttf)}@font-face{font-family:Bebas;src:url(Bebas.ttf)}@font-face{font-family:Caveat;src:url(Caveat.ttf)}
*{margin:0;padding:0;box-sizing:border-box}html,body{overflow:hidden}
#c{position:relative;width:1080px;overflow:hidden;font-family:Bebas}
.abs{position:absolute}.anton{font-family:Anton;text-transform:uppercase;line-height:.9}.script{font-family:Caveat}
.full{position:absolute;inset:0}
.grain{position:absolute;inset:0;opacity:.14;mix-blend-mode:overlay;pointer-events:none;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
</style>`);
function setup(){const c=$('c');c.style.height=(mode==='video'?1920:1350)+'px';return c}
function boot(){window.READY=document.fonts.ready.then(()=>Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>i.onload=r)))).then(()=>{if(mode==='video')render(+(q.get('t')||0))})}
// ---- cantores recortados (3 camadas) ----
function singersHTML(id,w,filter=''){const h=w*910/1596;
  return `<div id="${id}" style="position:relative;width:${w}px;height:${h}px">`+
  ['L:left','R:right','C:center'].map(s=>{const[k,f]=s.split(':');return `<img id="${id}${k}" src="cantor_${f}.png" style="position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:50% 100%;filter:${filter}">`}).join('')+`</div>`}
function outline(px,col){return [`${px}px 0`,`-${px}px 0`,`0 ${px}px`,`0 -${px}px`].map(o=>`drop-shadow(${o} 0 ${col})`).join(' ')}
function animSingers(id,t,t0,beat){
  const eL=eb(seg(t,t0,t0+.5)), eR=eb(seg(t,t0+.2,t0+.7)), eC=eb(seg(t,t0+.45,t0+1));
  const ph=t*Math.PI*(100/60); // meia batida
  T(id+'L',{o:eo(seg(t,t0,t0+.15)),x:-700*(1-eL),y:-10*Math.max(0,Math.sin(ph)) ,r:-1.5*Math.sin(ph)});
  T(id+'R',{o:eo(seg(t,t0+.2,t0+.35)),x:700*(1-eR),y:-10*Math.max(0,Math.sin(ph+Math.PI)),r:1.5*Math.sin(ph+Math.PI)});
  T(id+'C',{o:eo(seg(t,t0+.45,t0+.6)),y:500*(1-eC)-14*beat,s:.8+.2*eC+.02*beat});
}
