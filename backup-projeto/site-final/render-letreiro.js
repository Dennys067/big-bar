window.BIG_RENDER=function(d,B,doPainel){
  var e=B.esc;
  function preco(i){var p=B.preco(i.preco);return p?'<span class="p"><small>R$</small>'+e(p)+'</span>':'<span class="p consulte">consulte</span>';}
  function item(i){var pt=B.parte(i.desc),g='';
    if(pt.g)g='<b>'+e(pt.g)+'</b>'+(pt.det?' · '+e(pt.det):'');else if(pt.det)g=e(pt.det);
    return '<li class="it'+(i.esgotado?' esgotado':'')+'"><span class="n">'+e(i.nome)+'</span><span class="pt"></span>'+(i.esgotado?'<span class="p esg">esgotado</span>':preco(i))+(g?'<span class="g">'+g+'</span>':'')+'</li>';}
  function lista(its){return '<ul class="lista">'+its.map(item).join('')+'</ul>';}
  function metade(its){var m=Math.ceil(its.length/2);return lista(its.slice(0,m))+lista(its.slice(m));}
  function cat(id){for(var i=0;i<d.cardapio.length;i++)if(d.cardapio[i].id===id)return d.cardapio[i];return null;}
  function todos(c){var a=[];c.grupos.forEach(function(g){a=a.concat(g.itens);});return a;}
  function adic(g){return '<p class="adicionais"><span class="t">'+e(g.nome||'Adicionais')+'</span>'+g.itens.map(function(i){return '<span>'+e(i.nome)+' <b>'+(i.esgotado?'esgotado':e(B.preco(i.preco)||'consulte'))+'</b></span>';}).join('')+'</p>';}

  /* porções: um grupo só, dividido em duas colunas */
  var c=cat('porcoes'),el=B.$('#tit-porcoes');
  if(c&&el)el.closest('.bloco').querySelector('.colunas').innerHTML=metade(todos(c));
  /* espetos: sabores | combos + adicionais */
  c=cat('espetos');el=B.$('#tit-espetos');
  if(c&&el){var gs=c.grupos,h='',ad=null,cols=[];
    gs.forEach(function(g){if(/adiciona/i.test(g.nome))ad=g;else cols.push(g);});
    cols.forEach(function(g,k){h+='<div>'+(g.nome?'<p class="subtit">'+e(/combo/i.test(g.nome)?'Como pedir':g.nome)+'</p>':'')+lista(g.itens)+(k===cols.length-1&&ad?adic(ad):'')+'</div>';});
    if(!cols.length&&ad)h='<div>'+adic(ad)+'</div>';
    el.closest('.bloco').querySelector('.colunas').innerHTML=h;}
  /* bebidas: um grupo por coluna */
  c=cat('bebidas');el=B.$('#tit-bebidas');
  if(c&&el){el.closest('.bloco').querySelector('.colunas').innerHTML=c.grupos.length===1?metade(c.grupos[0].itens):
    c.grupos.map(function(g){return '<div>'+(g.nome?'<p class="subtit">'+e(g.nome)+'</p>':'')+lista(g.itens)+'</div>';}).join('');}

  /* horário */
  var gr=B.grupos(d.horarios),ag=B.agora(d);
  var dd=B.$('#onde .linha:nth-child(2) dd');if(dd)dd.innerHTML=gr.map(function(x){return e(x.dias)+' · '+e(x.txt);}).join('<br>');
  var ps=B.$$('.pintado > p');
  if(ps[1])ps[1].innerHTML='<span class="rotulo">Horário</span><span class="info">'+e(B.resumo(d.horarios).replace(' a partir das ',' '))+'</span><span class="agora'+(ag.aberto?' on':'')+'" id="big-agora" data-txt="'+e(ag.txt)+'">'+e(ag.txt)+'</span>';
  /* endereço */
  var inf=d.info,ref=inf.referencia||'',rua=inf.rua||'',cid=inf.cidade||'Deodápolis - MS';
  if(ps[0])ps[0].innerHTML='<span class="rotulo">Onde fica</span><span class="info">'+e(ref.replace(/^Na antiga Adegas Beers,\s*/i,'').replace(/^./,function(x){return x.toUpperCase();})||rua||'Deodápolis')+'<br>'+e(cid.replace(/\s*-\s*/,'-'))+'</span>';
  var end=B.$('#onde .linha:nth-child(1) dd');if(end)end.innerHTML=e(ref)+'<small>'+(rua?e(rua):'[rua e número]')+' · '+e(cid)+'</small>';
  var zap=B.$('#onde .linha:nth-child(3) dd a');if(zap)zap.textContent=inf.whatsapp?B.zap(inf.whatsapp):'[WhatsApp]';
  B.links(d);

  /* aviso do dia */
  var av=B.$('#big-aviso');
  if(inf.avisoLigado&&inf.aviso){if(!av){av=document.createElement('p');av.id='big-aviso';av.className='aviso-dia';var tp=B.$('.topo');tp.parentNode.insertBefore(av,tp);}av.innerHTML='<b>Hoje no Big</b> '+e(inf.aviso);av.hidden=false;}
  else if(av)av.hidden=true;

  /* música ao vivo / agenda */
  var sh=B.proxShows(d),box=B.$('#agenda-lista');
  if(box){box.innerHTML=sh.length?sh.map(function(s){var dt=B.dataShow(s.data);
      return '<li class="show">'+(s.foto?'<img src="'+e(s.foto)+'" alt="Cartaz: '+e(s.artista)+'">':'')+
        '<p class="quando"><span class="dia">'+e(dt.dia)+'</span><span class="sem">'+e(dt.sem)+(s.hora?' · '+e(B.hora(s.hora)):'')+'</span></p>'+
        '<p class="quem">'+e(s.artista||'Artista a definir')+'</p>'+(s.estilo?'<p class="estilo">'+e(s.estilo)+'</p>':'')+'</li>';}).join('')
    :'<li class="sem-show">Sertanejo, pagode, voz e violão. Quem toca na semana sai aqui e no Instagram <a href="https://instagram.com/'+e(B.ig(inf.instagram).slice(1))+'" rel="noopener">'+e(B.ig(inf.instagram))+'</a>.</li>';}
};
