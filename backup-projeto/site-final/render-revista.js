window.BIG_RENDER=function(d,B,doPainel){
  var e=B.esc;
  function n2(k){return (k<10?'0':'')+k;}
  function item(i,num){var pt=B.parte(i.desc),p=B.preco(i.preco);
    var pr=i.esgotado?'<span class="p c esg">esgotado</span>':(p?'<span class="p"><small>R$</small>'+e(p)+'</span>':'<span class="p c">consulte</span>');
    return '<li'+(i.esgotado?' class="esgotado"':'')+'><span class="i">'+num+'</span><span class="nome">'+e(i.nome)+'</span><span class="g">'+e(pt.g)+'</span>'+pr+(pt.det?'<span class="det">'+e(pt.det)+'</span>':'')+'</li>';}
  function ol(its,ini,letras){return '<ol class="indice">'+its.map(function(i,k){return item(i,letras?String.fromCharCode(65+k):n2(ini+k));}).join('')+'</ol>';}
  function duas(its){var m=Math.ceil(its.length/2);return ol(its.slice(0,m),1)+ol(its.slice(m),m+1);}
  function cat(id){for(var i=0;i<d.cardapio.length;i++)if(d.cardapio[i].id===id)return d.cardapio[i];return null;}
  function todos(c){var a=[];c.grupos.forEach(function(g){a=a.concat(g.itens);});return a;}

  var c=cat('porcoes'),el=B.$('.sec.porcoes .cols');
  if(c&&el)el.innerHTML=duas(todos(c));
  c=cat('espetos');el=B.$('.sec.espetos .esp-grid > div');
  if(c&&el){var h='';c.grupos.forEach(function(g){
      if(/adiciona/i.test(g.nome))h+='<h3 class="sub-h">'+e(g.nome)+'</h3><p class="adic">'+g.itens.map(function(i){return '<span><b>'+e(i.nome)+'</b> '+(i.esgotado?'esgotado':(B.preco(i.preco)?'R$ '+e(B.preco(i.preco)):'consulte'))+'</span>';}).join('')+'</p>';
      else h+='<h3 class="sub-h">'+e(/sabor/i.test(g.nome)?'Sabores · preço do espeto':g.nome)+'</h3>'+ol(g.itens,1,/combo/i.test(g.nome));});
    el.innerHTML=h;}
  c=cat('bebidas');el=B.$('.sec.bebidas .cols');
  if(c&&el){var its=todos(c);el.innerHTML=duas(its);}

  /* horário */
  var gr=B.grupos(d.horarios),ag=B.agora(d);
  var dl=gr.map(function(x){var f=x.fechado?' class="fechado"':'';return '<dt'+f+'>'+e(x.dias)+'</dt><dd'+f+'>'+e(x.txt)+'</dd>';}).join('');
  B.$$('.capa .info dl, .onde dl').forEach(function(x){x.innerHTML=dl;});
  var k=B.$('.capa .sub .kicker');
  if(k)k.innerHTML=e(B.resumo(d.horarios))+' &nbsp;<span class="agora'+(ag.aberto?' on':'')+'" id="big-agora" data-txt="'+e(ag.txt)+'">'+e(ag.txt)+'</span>';
  /* endereço e contato */
  var inf=d.info,rua=inf.rua?e(inf.rua):'<span class="ph">[rua e número]</span>',cid=e((inf.cidade||'Deodápolis - MS').replace(/\s*-\s*/,'-'));
  var ps=B.$$('.capa .info > div');
  if(ps[1])ps[1].querySelector('p').innerHTML=e(inf.referencia)+'. '+rua+' · '+cid+'.';
  if(ps[2])ps[2].querySelector('p').innerHTML='Chama no WhatsApp '+(inf.whatsapp?'<b>'+e(B.zap(inf.whatsapp))+'</b>':'<span class="ph">[WhatsApp]</span>')+'.';
  var bl=B.$$('.onde .bloco');
  if(bl[0])bl[0].querySelector('p').innerHTML=e(inf.referencia)+'.<br>'+(inf.rua?e(inf.rua):'[rua e número]')+'<br>'+cid;
  if(bl[2])bl[2].querySelector('p').innerHTML='WhatsApp '+(inf.whatsapp?e(B.zap(inf.whatsapp)):'[WhatsApp]')+'<br>Instagram <a href="https://instagram.com/'+e(B.ig(inf.instagram).slice(1))+'">'+e(B.ig(inf.instagram))+'</a>';
  B.links(d);

  /* aviso do dia */
  var av=B.$('#big-aviso');
  if(inf.avisoLigado&&inf.aviso){if(!av){av=document.createElement('p');av.id='big-aviso';av.className='aviso-dia';var m=B.$('.mast');m.parentNode.insertBefore(av,m.nextSibling);}av.innerHTML='<b>Hoje no Big</b>'+e(inf.aviso);av.hidden=false;}
  else if(av)av.hidden=true;

  /* agenda de shows */
  var sh=B.proxShows(d),box=B.$('#agenda-lista');
  if(box){box.hidden=!sh.length;box.innerHTML=sh.map(function(s){var dt=B.dataShow(s.data);
      return '<li>'+(s.foto?'<img src="'+e(s.foto)+'" alt="Cartaz: '+e(s.artista)+'">':'')+'<span class="d num">'+e(dt.dia)+'</span><span class="s">'+e(dt.sem)+(s.hora?' · '+e(B.hora(s.hora)):'')+'</span><span class="a">'+e(s.artista||'Artista a definir')+'</span>'+(s.estilo?'<span class="es">'+e(s.estilo)+'</span>':'')+'</li>';}).join('');}
};
