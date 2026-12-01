/* ===== Big Bar e Prosa — site lê o que o dono salvou no Painel (admin.html) =====
   Os dados ficam no navegador (localStorage, chave KEY). Sem nada salvo, usa o padrão abaixo.
   Num site de verdade isso viria de um servidor; aqui é protótipo. */
(function(){
'use strict';
var KEY=window.BIG_KEY||'painelBig.v1';
function it(n,d,p){return {nome:n,desc:d||'',preco:p==null?'':p,esgotado:false};}
function PADRAO(){return {
  aberto:true,
  cardapio:[
    {id:'porcoes',nome:'Porções',grupos:[{nome:'',itens:[
      it('Anéis de cebola empanados','400 g','35,00'),it('Batata frita','400 g','35,00'),
      it('Batata rica','400 g · bacon, mussarela e cheddar','50,00'),it('Calabresa acebolada','400 g','40,00'),
      it('Polenta frita','400 g','30,00'),it('Mandioca frita','350 g','25,00'),
      it('Mandioca frita cremosa empanada','350 g','30,00'),it('Lambari frito','400 g','36,00'),
      it('Bolinho de bacalhau','400 g','60,00'),it('Coxinha de costela','400 g','45,00'),
      it('Kibe recheado','400 g','45,00'),it('Costelinha de pacu sem espinho','450 g','50,00'),
      it('Filé de tilápia','450 g','50,00'),it('Filé de carne com acompanhamento','400 g · escolha entre mandioca frita ou batata frita','70,00'),
      it('Frango a passarinho','400 g','35,00'),it('Frango crocante empanado na farinha panko','400 g','45,00'),
      it('Panceta de rolo','400 a 450 g','55,00'),it('Tábua de frios','salame, azeitona, queijo prato, mussarela, mortadela, ovo de codorna e pimenta-biquinho','65,00')
    ]}]},
    {id:'espetos',nome:'Espetos',grupos:[
      {nome:'Sabores',itens:[it('Carne','','10,00'),it('Kafta','','10,00'),it('Frango','coxa sobre coxa desossada','10,00'),it('Medalhão de frango','frango e bacon','12,00'),it('Linguiça','pimenta-biquinho ou queijo','10,00')]},
      {nome:'Combos',itens:[it('Avulso','somente o espeto (exceto medalhão)','10,00'),it('Espeto simples','acompanha mandioca e molho de alho','15,00'),it('Espeto completo','arroz, mandioca, vinagrete, farofa e molho','25,00')]},
      {nome:'Adicionais',itens:[it('Arroz','','6,00'),it('Farofa','','6,00'),it('Vinagrete','','6,00'),it('Salada','','6,00')]}
    ]},
    {id:'bebidas',nome:'Bebidas',grupos:[
      {nome:'Chopp e cerveja',itens:[it('Chopp caneca 330 ml','',''),it('Long neck','diversas marcas','10,00'),it('Corona long neck','','12,00'),it('Cerveja 600 ml','Skol, Brahma, Antarctica ou Conti','10,00'),it('Spaten ou Original 600 ml','','13,00'),it('Heineken 600 ml','','15,00'),it('Cerveja lata','','5,00')]},
      {nome:'Outras bebidas',itens:[it('Dose de whisky','',''),it('Refrigerante','',''),it('Água','',''),it('Suco','',''),it('Energético','','')]}
    ]}
  ],
  horarios:[
    {fechado:true,abre:'17:00',fecha:'00:00'},{fechado:false,abre:'17:00',fecha:'00:00'},{fechado:false,abre:'17:00',fecha:'00:00'},
    {fechado:false,abre:'17:00',fecha:'00:00'},{fechado:false,abre:'17:00',fecha:'02:00'},{fechado:false,abre:'17:00',fecha:'02:00'},
    {fechado:false,abre:'17:00',fecha:'00:00'}
  ],
  shows:[],
  info:{referencia:'Na antiga Adegas Beers, ao lado do Pet Shop Kamimura',rua:'',cidade:'Deodápolis - MS',whatsapp:'',instagram:'@bigbareprosa',aviso:'',avisoLigado:false}
};}

function ler(){var d=null;try{d=JSON.parse(localStorage.getItem(KEY));}catch(e){}
  if(!d||!d.cardapio||!d.horarios||!d.info)return {dados:PADRAO(),doPainel:false};
  d.shows=d.shows||[];return {dados:d,doPainel:true};}

var B={};
B.esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
var CURTO=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
B.hora=function(h){if(!h)return '';if(h==='00:00')return 'meia-noite';var p=h.split(':');return (+p[0])+'h'+(p[1]==='00'?'':p[1]);};
B.ate=function(h){return h==='00:00'?'à meia-noite':(h==='12:00'?'ao meio-dia':'às '+B.hora(h));};
function nomeDias(a,b){if(a===b)return CURTO[a];if(b===a+1)return CURTO[a]+' e '+CURTO[b].toLowerCase();return CURTO[a]+' a '+CURTO[b].toLowerCase();}
/* agrupa dias seguidos com o mesmo horário: [{dias:'Ter a qui', txt:'17h à meia-noite', fechado:false}] */
B.grupos=function(H){var out=[],i=0;while(i<7){var h=H[i],j=i;
  while(j+1<7&&H[j+1].fechado===h.fechado&&(h.fechado||(H[j+1].abre===h.abre&&H[j+1].fecha===h.fecha)))j++;
  out.push({dias:nomeDias(i,j),txt:h.fechado?'fechado':B.hora(h.abre)+' '+B.ate(h.fecha),fechado:!!h.fechado});i=j+1;}
  /* começa na terça quando segunda está fechada, como o bar fala */
  if(out.length>1&&out[0].fechado&&out[0].dias==='Seg'){out.push(out.shift());}
  return out;};
B.resumo=function(H){var ab=[];for(var i=0;i<7;i++)if(!H[i].fechado)ab.push(i);if(!ab.length)return 'Fechado';
  var seguidos=ab[ab.length-1]-ab[0]===ab.length-1,abre={};ab.forEach(function(i){abre[H[i].abre]=1;});var ks=Object.keys(abre);
  var dias=seguidos?nomeDias(ab[0],ab[ab.length-1]):ab.map(function(i){return CURTO[i];}).join(', ');
  return dias+(ks.length===1?' · a partir das '+B.hora(ks[0]):'');};
/* aberto agora? considera o horário que passa da meia-noite */
function min(h){var p=(h||'0:0').split(':');return (+p[0])*60+(+p[1]);}
B.agora=function(d){var H=d.horarios,now=new Date(),dow=(now.getDay()+6)%7,m=now.getHours()*60+now.getMinutes();
  if(d.aberto===false)return {aberto:false,txt:'Hoje o Big tá fechado'};
  var ont=H[(dow+6)%7];if(!ont.fechado&&min(ont.fecha)<=min(ont.abre)&&m<min(ont.fecha))return {aberto:true,txt:'Aberto agora · até '+B.hora(ont.fecha)};
  var h=H[dow];if(h.fechado){var k=1;while(k<7&&H[(dow+k)%7].fechado)k++;var nx=H[(dow+k)%7];return {aberto:false,txt:'Fechado hoje · abre '+(k===1?'amanhã':CURTO[(dow+k)%7].toLowerCase())+' às '+B.hora(nx.abre)};}
  var a=min(h.abre),f=min(h.fecha);if(f<=a)f+=1440;
  if(m<a)return {aberto:false,txt:'Hoje abre às '+B.hora(h.abre)};
  if(m<f)return {aberto:true,txt:'Aberto agora · até '+B.hora(h.fecha)};
  return {aberto:false,txt:'Já fechou por hoje'};};
B.preco=function(p){return p&&String(p).trim()?String(p).trim():'';};
/* "400 g · bacon..." -> {g:'400 g', det:'bacon...'} */
B.parte=function(desc){desc=desc||'';var m=desc.match(/^(\d[\d\s]*(?:a\s\d+\s)?(?:g|kg|ml|L))\b\s*(?:·\s*)?(.*)$/);return m?{g:m[1].trim(),det:m[2]}:{g:'',det:desc};};
B.wa=function(n){n=String(n||'').replace(/\D/g,'');if(!n)return '';if(n.length<=11)n='55'+n;return 'https://wa.me/'+n;};
B.zap=function(n){n=String(n||'').replace(/\D/g,'');if(n.length===11)return '('+n.slice(0,2)+') '+n.slice(2,7)+'-'+n.slice(7);if(n.length===10)return '('+n.slice(0,2)+') '+n.slice(2,6)+'-'+n.slice(6);return n;};
B.ig=function(s){s=String(s||'@bigbareprosa').trim();if(s[0]!=='@')s='@'+s;return s;};
var SEM=['dom','seg','ter','qua','qui','sex','sáb'];
B.proxShows=function(d){var hj=new Date();hj.setHours(0,0,0,0);return (d.shows||[]).filter(function(s){if(!s.data)return true;var p=s.data.split('-');return new Date(+p[0],+p[1]-1,+p[2])>=hj;})
  .sort(function(a,b){return (a.data+a.hora)<(b.data+b.hora)?-1:1;});};
B.dataShow=function(s){if(!s)return {dia:'',sem:'Data a definir'};var p=s.split('-');var d=new Date(+p[0],+p[1]-1,+p[2],12);return {dia:p[2]+'/'+p[1],sem:SEM[d.getDay()]};};
B.$=function(s,r){return (r||document).querySelector(s);};
B.$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
/* aplica WhatsApp e Instagram em todos os links da página */
B.links=function(d){var w=B.wa(d.info.whatsapp),ig=B.ig(d.info.instagram);
  B.$$('a[href^="https://wa.me/"]').forEach(function(a){if(w)a.href=w;});
  B.$$('a[href^="https://instagram.com/"]').forEach(function(a){a.href='https://instagram.com/'+ig.slice(1);if(/^@/.test(a.textContent.trim()))a.textContent=ig;});};

function rodar(){var r=ler();try{window.BIG_RENDER(r.dados,B,r.doPainel);}catch(e){if(window.console)console.error(e);}}
window.addEventListener('storage',function(e){if(e.key===KEY)rodar();});
document.addEventListener('visibilitychange',function(){if(!document.hidden)rodar();});
window.addEventListener('pageshow',rodar);
rodar();
setInterval(function(){var r=ler();var a=B.agora(r.dados);var el=document.getElementById('big-agora');if(el&&el.dataset.txt!==a.txt)rodar();},60000);
})();
