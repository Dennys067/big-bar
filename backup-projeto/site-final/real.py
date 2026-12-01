"""Transforma o Letreiro (site + painel) da versão protótipo na versão de teste real, ligada ao Supabase.
Uso: python3 real.py <pasta-letreiro>   (depois de build.py)"""
import sys, os, shutil, hashlib
D = sys.argv[1]
B = os.path.dirname(os.path.abspath(__file__))
VER = hashlib.sha1(open(os.path.join(B, 'big-sync.js'), 'rb').read()).hexdigest()[:8]
SBJS = os.path.join(B, '..', 'sb', 'node_modules', '@supabase', 'supabase-js', 'dist', 'umd', 'supabase.js')

def must(s, old, new, count=1):
    n = s.count(old)
    assert n == count, (n, old[:90])
    return s.replace(old, new)

# ---------------- painel ----------------
p = f'{D}/admin.html'
a = open(p, encoding='utf-8').read()

# 1) o app só roda quando a camada de sincronização mandar
a = must(a, "<script>\n(function(){\n'use strict';\nvar KEY='painelBig.v1'", "<script>\nwindow.__bigApp=function(){\n'use strict';\nvar KEY='painelBig.v1'")
i = a.rindex("rota();\n})();")
ganchos = r"""
/* ===== ganchos do banco (Firebase) ===== */
if(!P.cancelados)P.cancelados=[];
window.__bigSalvar=function(t){if(t==='site')guardar();else if(t==='pdv')gp();else if(t==='fin')gf();};
var precisaRedesenhar=false;
function redesenhar(){var a=document.activeElement;
  if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&document.getElementById('conteudo').contains(a)){precisaRedesenhar=true;return;}
  precisaRedesenhar=false;var pr=rota.primeira;rota.primeira=false;var y=window.scrollY;rota();rota.primeira=pr;window.scrollTo(0,y);}
document.addEventListener('focusout',function(){if(!precisaRedesenhar)return;setTimeout(function(){var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;redesenhar();},80);});
window.__bigAplicar=function(t,d){
  if(t==='site'){if(sujo)return;if(!d||!d.cardapio)return;S=d;}
  else if(t==='pdv'){if(!d||!d.mesas||!d.caixa)return;if(!d.cancelados)d.cancelados=[];P=d;}
  else if(t==='fin'){if(!d||!d.dias)return;F=d;}
  redesenhar();};
/* ===== "Tem certeza?" antes das ações que não têm volta ===== */
var RISCO={
  'm-estornar':['Cancelar 1 item já enviado?','O item sai da mesa e fica registrado como cancelado, com o seu nome.','Sim, cancelar item'],
  'c-fechar':['Fechar esta conta?','A venda é registrada no caixa e a mesa fica livre. Não dá pra reabrir depois.','Sim, fechar conta'],
  'm-liberar':['Fechar esta comanda?','A comanda some da lista de mesas.','Sim, fechar comanda'],
  'ac-lancar':['Lançar o pagamento da equipe?','O valor entra como saída no financeiro.','Sim, lançar'],
  'cp-pagar-ok':['Marcar esta conta como paga?','O valor sai da conta escolhida no financeiro.','Sim, está paga'],
  'cp-desfaz':['Desfazer o pagamento?','A conta volta a ficar em aberto.','Sim, desfazer'],
  'tirar-foto':['Tirar a foto do cartaz?','Para voltar, vai ser preciso escolher a foto de novo.','Sim, tirar foto'],
  'c-tirar':['Tirar este pagamento da conta?','O valor volta a ficar faltando na conta.','Sim, tirar']
};
var certezaOk=null;
function certeza(txt,sim){
  var velho=document.getElementById('certeza-modal');if(velho)velho.remove();
  var volta=document.activeElement,f=document.createElement('div');f.id='certeza-modal';
  f.style.cssText='position:fixed;inset:0;z-index:400;background:rgba(11,11,11,.6);display:flex;align-items:center;justify-content:center;padding:16px';
  f.innerHTML='<div class="parede" role="alertdialog" aria-modal="true" aria-labelledby="certeza-h" aria-describedby="certeza-p" style="max-width:420px;width:100%;margin:0">'+
    '<h3 id="certeza-h" style="margin-top:0"></h3><p id="certeza-p" style="margin:.4rem 0 1.2rem"></p>'+
    '<div style="display:flex;flex-wrap:wrap;gap:.6rem"><button type="button" class="btn ambar" data-c="sim"></button><button type="button" class="btn" data-c="nao" style="background:transparent;color:inherit;border:2px solid currentColor">Não, voltar</button></div></div>';
  f.querySelector('h3').textContent=txt[0];f.querySelector('p').textContent=txt[1];f.querySelector('[data-c="sim"]').textContent=txt[2];
  function fecha(){f.remove();document.removeEventListener('keydown',esc,true);if(volta&&volta.focus)volta.focus();}
  function esc(e){if(e.key==='Escape'){e.preventDefault();fecha();}}
  f.addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(e.target===f||(b&&b.dataset.c==='nao'))fecha();else if(b){fecha();sim();}});
  document.addEventListener('keydown',esc,true);document.body.appendChild(f);f.querySelector('[data-c="nao"]').focus();}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-acao]');
  if(!b||b.disabled||!RISCO[b.dataset.acao])return;if(certezaOk===b){certezaOk=null;return;}
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  certeza(RISCO[b.dataset.acao],function(){if(!document.body.contains(b))return;certezaOk=b;b.click();});},true);
document.addEventListener('submit',function(e){var cxMov=e.target;if(!cxMov||cxMov.id!=='cx-mov')return;if(cxMov.dataset.ok)return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  var sg=cxMov.querySelector('[data-acao="cx-mt"][data-t="sangria"]'),t=sg&&sg.getAttribute('aria-pressed')==='true'?'sangria':'suprimento';
  certeza(['Lançar '+(t==='sangria'?'sangria (tirar dinheiro)':'suprimento (pôr dinheiro)')+'?','O movimento fica registrado no caixa do dia e não dá pra apagar.','Sim, lançar'],
    function(){if(!document.body.contains(cxMov))return;cxMov.dataset.ok='1';cxMov.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));});},true);
/* ===== aviso "Mesa X pediu a conta": aparece uns segundos e some (pra dono e caixa) ===== */
var contaVista=null;
function avisoConta(m){var box=document.getElementById('aviso-conta');
  if(!box){box=document.createElement('div');box.id='aviso-conta';box.setAttribute('role','status');box.setAttribute('aria-live','polite');document.body.appendChild(box);}
  var d=document.createElement('div');d.className='ac';
  d.innerHTML='<span><b></b> pediu a conta</span><a href="#conta/'+encodeURIComponent(m.id)+'">Receber</a><button type="button" aria-label="Fechar aviso">×</button>';
  d.querySelector('b').textContent=mesaNome(m.id,m);
  d.querySelector('button').onclick=function(){d.remove();};d.querySelector('a').onclick=function(){d.remove();};
  box.appendChild(d);setTimeout(function(){d.remove();},10000);}
function confereContas(){var agora={};Object.keys(P.mesas).forEach(function(k){var m=P.mesas[k];if(m&&m.conta)agora[k]=m.contaEm||'1';});
  if(contaVista){var pf=PF();if(pf.tipo!=='garcom')Object.keys(agora).forEach(function(k){if(!contaVista[k]||contaVista[k]!==agora[k])avisoConta(P.mesas[k]);});}
  contaVista=agora;}
setInterval(confereContas,1500);confereContas();
/* dono: dias fechados pelo caixa entram no financeiro */
window.__bigImportarDias=function(lista){var feito=F.importados||(F.importados=[]),mudou=false;
  lista.forEach(function(x){if(feito.indexOf(x.id)>=0)return;var c=x.dados&&x.dados.caixa;feito.push(x.id);mudou=true;
    if(c&&((c.vendas||[]).length||(c.movs||[]).length))F.dias.push(vendasParaDia(c.vendas||[],c.movs||[],c.data||hojeStr()));});
  if(mudou){gf();redesenhar();}};
/* quem entra como caixa aparece na lista da equipe */
window.__bigEquipe=function(ac){if(!P.equipe.some(function(p){return p.nome===ac.nome;})){P.equipe.push({id:id('p'),nome:ac.nome,fn:ac.papel});gp();}};
"""
a = a[:i] + ganchos + "rota();\n};" + a[i+len("rota();\n})();"):]

# 2) cada gravação no aparelho também sobe pro banco
a = must(a, "function guardar(){try{localStorage.setItem(KEY,JSON.stringify(S));return true;}catch(e){return false;}}",
            "function guardar(){try{localStorage.setItem(KEY,JSON.stringify(S));if(window.BIG_SYNC)BIG_SYNC.mudou('site');return true;}catch(e){return false;}}")
a = must(a, "function gp(){try{localStorage.setItem(KEY_PDV,JSON.stringify(P));return true;}",
            "function gp(){try{localStorage.setItem(KEY_PDV,JSON.stringify(P));if(window.BIG_SYNC)BIG_SYNC.mudou('pdv');return true;}")
a = must(a, "function gf(){try{localStorage.setItem(KEY_FIN,JSON.stringify(F));return true;}",
            "function gf(){try{localStorage.setItem(KEY_FIN,JSON.stringify(F));if(window.BIG_SYNC)BIG_SYNC.mudou('fin');return true;}")

# 3) login de verdade
a = must(a, """  e.preventDefault();
  document.getElementById('senha').value=''; /* protótipo: a senha não é lida nem guardada */
  marcarEntrou(true);gravarPerfil(null);location.hash='#perfil';""",
"""  e.preventDefault();
  var em=document.getElementById('email').value.trim(),se=document.getElementById('senha').value,bt=e.target.querySelector('button[type=submit]');
  if(!em||!se){toast('Falta preencher','E-mail e senha.',true);return;}
  bt.disabled=true;bt.textContent='Entrando…';
  BIG_SYNC.entrar(em,se).then(function(){document.getElementById('senha').value='';gravarPerfil(null);location.hash='';location.reload();})
    .catch(function(err){bt.disabled=false;bt.textContent='Entrar';toast('Não deu pra entrar',BIG_SYNC.erro(err),true);});""")
a = must(a, "else if(a==='sair'){marcarEntrou(false);gravarPerfil(null);location.hash='#entrar';}",
            "else if(a==='sair'){BIG_SYNC.sair().then(function(){location.hash='#entrar';location.reload();},function(){toast('Ainda não dá pra sair','Tem coisa guardada neste aparelho esperando a internet pra subir. Conecte e tente de novo.',true);});}")
# perfil travado pelo papel do login (garçom e caixa não trocam de perfil)
a = must(a, "function lerPerfil(){try{", "function lerPerfil(){var fx=window.BIG_SYNC&&BIG_SYNC.perfilFixo();if(fx)return fx;try{")
a = must(a, '</style>', 'html.perfil-fixo [data-acao="trocar-perfil"]{display:none!important}\n</style>')
# acessos ao painel (dono gera links pra equipe)
a = must(a, '    <div class="equipe-grade">', '    <div class="parede" id="acessos" hidden></div>\n    <div class="equipe-grade">')
a = must(a, "function renderEquipe(){", "function renderEquipe(){if(window.BIG_SYNC)BIG_SYNC.acessos(document.getElementById('acessos'));")
a = must(a, '</style>', '#acessos{margin-bottom:1.4rem}#acessos .acs-txt{margin:.2rem 0 1rem;font-size:1.05rem}#acessos .eq-it small{display:block;font:400 .85rem/1.2 var(--f-texto);text-transform:none;letter-spacing:0;opacity:.75}#acessos .acs-off{opacity:.55}#acessos .seg{margin-bottom:.9rem;display:inline-flex}#acessos .acs-bts{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}#acessos .acs-erro{color:#B3261E;font-weight:700}#acs-link{margin-top:1rem}\n</style>')
# caixa: sangria e suprimento ficam escondidos em "Mais opções do caixa"
a = must(a, "    h+='<form class=\"parede cx-mov\" id=\"cx-mov\" novalidate><h3>Sangria e suprimento</h3>'+",
            "    h+='<details class=\"cx-mais\"'+(window.__cxMaisAberto?' open':'')+'><summary>Mais opções do caixa</summary><form class=\"parede cx-mov\" id=\"cx-mov\" novalidate><h3>Sangria e suprimento</h3>'+")
a = must(a, "R(m.valor)+'</span></li>';}).join('')+'</ul>':'')+'</form>';", "R(m.valor)+'</span></li>';}).join('')+'</ul>':'')+'</form></details>';")
a = must(a, '</style>', '.cx-mais{margin:0 0 1rem}.cx-mais>summary{cursor:pointer;display:inline-flex;align-items:center;min-height:44px;font:700 .95rem/1 var(--f-placa);text-transform:uppercase;letter-spacing:.1em;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;color:var(--tinta)}.cx-mais>summary::marker{color:var(--ambar)}.cx-mais[open]>summary{margin-bottom:.6rem}\n</style>')
# pagamento: confirma forma e valor antes de lançar
a = must(a, '.pag-formas .btn[data-f="dinheiro"]{background:var(--ambar);color:var(--preto);border-color:var(--ambar)}', '')
a = must(a, "var f=b.dataset.f,v2=cent(vin.value)||c.falta,apl=Math.min(v2,c.falta),rec=f==='dinheiro'?v2:apl;\n    m.pags.push(", "var f=b.dataset.f,v2=cent(vin.value)||c.falta,apl=Math.min(v2,c.falta),rec=f==='dinheiro'?v2:apl;\n    if(b.dataset.ok!=='1'){certeza(['Receber '+R(rec)+' em '+FORMAS[f]+'?',f==='dinheiro'&&rec>apl?'Troco: '+R(rec-apl)+'.':(c.falta-apl>0?'Depois disso ainda falta '+R(c.falta-apl)+'.':'Com isso a conta fica paga.'),'Sim, receber '+R(rec)],function(){if(!document.body.contains(b))return;b.dataset.ok='1';b.click();});return;}\n    b.dataset.ok='';\n    m.pags.push(")
a = must(a, "var cxc=document.getElementById('caixa-corpo');", "var cxc=document.getElementById('caixa-corpo');cxc.addEventListener('toggle',function(e){if(e.target.classList&&e.target.classList.contains('cx-mais'))window.__cxMaisAberto=e.target.open;},true);")
# caixa: sem o bloco fixo "Pediram a conta"; vira um aviso que aparece e some
a = must(a, "  h+='<div class=\"parede\"><h3>Pediram a conta</h3>'+(pedindo.length?'<ul class=\"cx-lista\">'+pedindo.map(linhaCx).join('')+'</ul>':'<p class=\"vazio-txt\">Ninguém pediu a conta agora.</p>')+'</div>';\n", "  outras=pedindo.concat(outras);\n")
a = must(a, "  h+='<div class=\"parede\"><h3>Mesas ocupadas</h3>'+(outras.length?", "  h+='<div class=\"parede\"><h3>Mesas abertas</h3>'+(outras.length?")
a = must(a, "document.getElementById('caixa-sub').textContent=pedindo.length?plural(pedindo.length,'mesa pediu','mesas pediram')+' a conta.':'Toque na mesa pra receber.';", "document.getElementById('caixa-sub').textContent='Toque na mesa pra receber.';")
a = must(a, '</style>', '#aviso-conta{position:fixed;right:16px;bottom:16px;z-index:350;display:flex;flex-direction:column;gap:.5rem;max-width:min(360px,calc(100vw - 32px))}#aviso-conta .ac{display:flex;align-items:center;gap:.6rem;background:var(--preto);color:var(--creme);border-left:6px solid var(--ambar);padding:.6rem .6rem .6rem .9rem;box-shadow:5px 5px 0 var(--ambar-gasto);font:600 1rem/1.25 var(--f-texto)}#aviso-conta .ac b{color:var(--ambar)}#aviso-conta .ac a{color:var(--ambar);font-weight:800;white-space:nowrap;min-height:44px;display:inline-flex;align-items:center}#aviso-conta .ac button{background:transparent;border:0;color:var(--creme);font-size:1.4rem;min-width:44px;min-height:44px;cursor:pointer}\n</style>')
# esqueci a senha
a = must(a, '<button class="btn ambar" type="submit">Entrar</button>\n    </form>',
            '<button class="btn ambar" type="submit">Entrar</button>\n      <button class="mini" type="button" id="esqueci" style="margin-top:.8rem">Esqueci a senha</button>\n    </form>')
a = must(a, "document.getElementById('form-entrar').addEventListener('submit',function(e){",
            "document.getElementById('esqueci').addEventListener('click',function(){var em=document.getElementById('email').value.trim();if(!em){toast('Escreva seu e-mail','Depois toque em Esqueci a senha.',true);document.getElementById('email').focus();return;}BIG_SYNC.esqueci(em).then(function(){toast('Confira seu e-mail','Se esse e-mail tiver acesso, chega um link pra criar senha nova.');},function(err){toast('Não deu',BIG_SYNC.erro(err),true);});});\ndocument.getElementById('form-entrar').addEventListener('submit',function(e){")
a = must(a, '<label class="campo"><span>E-mail</span><input type="email" id="email" inputmode="email" autocomplete="off" placeholder="seu@email.com"></label>',
            '<label class="campo"><span>E-mail</span><input type="email" id="email" inputmode="email" autocomplete="username" placeholder="seu@email.com"></label>')
a = must(a, '<input type="password" id="senha" autocomplete="off"', '<input type="password" id="senha" autocomplete="current-password"')
a = must(a, '<span class="carimbo prototipo">Protótipo<small>qualquer dado entra</small></span>', '<span class="carimbo prototipo">Semana de teste<small>acesso só da equipe</small></span>')
a = must(a, '<span class="carimbo prototipo">Protótipo<small>qualquer um escolhe</small></span>', '')

# 4) começa vazio: nada de mesas, vendas e contas de exemplo
a = must(a, "function demoPDV(){\n", "function demoPDV(){\n  if(window.BIG_REAL)return {v:1,equipe:[],mesas:{},caixa:{data:hojeStr(),aberto:false,abertoEm:'',abertoPor:'',troco:0,vendas:[],movs:[]},historico:[],cancelados:[]};\n")
a = must(a, "function demoFin(){\n  garantirCustos();\n", "function demoFin(){\n  garantirCustos();\n  if(window.BIG_REAL)return {v:1,dias:[],pagar:[],taxas:{dinheiro:0,pix:0,debito:1.5,credito:3.5},ini:{caixa:0,banco:0},diarias:{},estoque:[]};\n")

# 5) cancelar item enviado fica registrado (não some sem rastro)
a = must(a, "else if(a==='m-estornar'&&l){if(l.qtd>1)l.qtd--;",
            "else if(a==='m-estornar'&&l){if(!P.cancelados)P.cancelados=[];var cc={data:hojeStr(),hora:agora(),mesa:mesaNome(mesaAtual),nome:l.nome,qtd:1,valor:unit(l),pedidoPor:l.por||'',canceladoPor:PF().nome||PF().tipo};P.cancelados.push(cc);if(window.BIG_SYNC)BIG_SYNC.cancelou(cc);if(l.qtd>1)l.qtd--;")
# ... e aparece no fechamento
a = must(a, "  var d=new Date();\n  h+='<div class=\"recibo fech\" id=\"fechamento-recibo\">'+",
            "  var d=new Date();\n  var canc=(P.cancelados||[]);\n  h+='<div class=\"recibo fech\" id=\"fechamento-recibo\">'+")
# a lista de cancelados vai logo antes de fechar o recibo: acha o fim do recibo pelo h4 "Números do dia"
a = must(a, "'<h4>Números do dia</h4>'+",
            "(canc.length?'<h4>Itens cancelados ('+canc.length+')</h4>'+canc.map(function(c){return '<div class=\"rl\"><span>'+esc(c.hora+' · '+c.mesa+' · '+c.nome+' · por '+c.canceladoPor)+'</span><span class=\"v\">'+R(c.valor*c.qtd)+'</span></div>';}).join(''):'')+\n    '<h4>Números do dia</h4>'+")
# 6) fechar o caixa guarda o dia inteiro (vendas, movimentos e cancelados), não só o resumo
a = must(a, "else if(b.dataset.acao==='f-encerrar-sim'){var t=totaisDia();",
            "else if(b.dataset.acao==='f-encerrar-sim'){var t=totaisDia();var idDia=window.BIG_SYNC?BIG_SYNC.arquivarDia(JSON.parse(JSON.stringify({caixa:P.caixa,cancelados:P.cancelados||[],fechadoPor:PF().nome||PF().tipo,fechadoEm:new Date().toISOString()}))):null;if(idDia&&BIG_SYNC.podeFin()){F.importados=(F.importados||[]).concat(idDia);}")
# só quem pode ver o financeiro lança o dia nele (o caixa não); o dono importa depois
a = must(a, "if(typeof finFecharDia==='function')finFecharDia();", "if(typeof finFecharDia==='function'&&(!window.BIG_SYNC||BIG_SYNC.podeFin()))finFecharDia();")
a = must(a, "P.caixa={data:hojeStr(),aberto:false,abertoEm:'',abertoPor:'',troco:0,vendas:[],movs:[]};ultimaVenda=null;",
            "P.caixa={data:hojeStr(),aberto:false,abertoEm:'',abertoPor:'',troco:0,vendas:[],movs:[]};P.cancelados=[];ultimaVenda=null;")

# 7) sem botão de "restaurar exemplo" (apagaria os dados de todo mundo)
a = must(a, '</style>', '.restaurar{display:none!important}\n</style>')

# 8) scripts do Firebase (arquivos no próprio site) + camada de sincronização antes do app
a = must(a, '<script>\nwindow.__bigApp=function(){', '<script src="sb/supabase.js?v='+VER+'"></script>\n<script src="big-sync.js?v='+VER+'"></script>\n<script>\nwindow.__bigApp=function(){')
a = a.replace('<title>Painel do Big</title>', '<title>Painel do Big · teste</title>')
open(p, 'w', encoding='utf-8').write(a)

os.makedirs(f'{D}/sb', exist_ok=True)
shutil.copy(SBJS, f'{D}/sb/supabase.js')
if os.path.isdir(f'{D}/fb'): shutil.rmtree(f'{D}/fb')
shutil.copy(f'{B}/big-sync.js', f'{D}/big-sync.js')

# ---------------- site ----------------
p = f'{D}/index.html'
s = open(p, encoding='utf-8').read()
leitor = r"""
<script>
/* site lê o cardápio, horários, shows e avisos que o painel salvou no banco (leitura pública) */
(function(){var URL='https://uwyoosmjnghokpdrmumk.supabase.co/rest/v1/site?id=eq.1&select=dados',CH='sb_publishable_uGEzmDjXXCcXyUz89nVPcA_GFhCKAj-';
function busca(){fetch(URL,{cache:'no-store',headers:{apikey:CH}}).then(function(r){return r.ok?r.json():null;}).then(function(j){
  var v=j&&j[0]&&j[0].dados;if(!v)return;v=JSON.stringify(v);
  try{if(localStorage.getItem('bigSite.cache')===v)return;localStorage.setItem('bigSite.cache',v);}catch(e){}
  if(window.BIG_RODAR)window.BIG_RODAR();}).catch(function(){});}
busca();setInterval(busca,60000);document.addEventListener('visibilitychange',function(){if(!document.hidden)busca();});})();
</script>
"""
s = must(s, "'painelBig.v1'||'painelBig.v1'", "'bigSite.cache'||'painelBig.v1'") if "'painelBig.v1'||'painelBig.v1'" in s else s
assert "var KEY='bigSite.cache'" in s or "'bigSite.cache'||" in s, 'chave do site não trocada'
s = must(s, "function rodar(){var r=ler();", "function rodar(){var r=ler();window.BIG_RODAR=rodar;")
s = must(s, '</body>', leitor + '</body>')
open(p, 'w', encoding='utf-8').write(s)
print('real ok')
s = open(p, encoding='utf-8').read()
s = s.replace('<a class="area-dono" href="admin.html">Área do dono →</a>\n', '')
s = must(s, '<a class="lnk" href="admin.html">Área do dono</a>', '<a class="lnk" href="admin.html">Área da equipe</a>')
open(p, 'w', encoding='utf-8').write(s)
