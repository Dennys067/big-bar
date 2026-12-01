import json, sys, os, html
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from conteudo import CAPS
D = os.path.dirname(os.path.abspath(__file__))
PAGS = json.load(open(D + '/pags.json')) if os.path.exists(D + '/pags.json') else {}

CSS = r'''
@page{size:A4;margin:15mm 15mm 17mm 15mm}
*{box-sizing:border-box}
:root{--amb:#F5A51B;--tinta:#14110E;--creme:#F1E8CF;--red:#E0262E;--cinza:#5b544b;--linha:#e6dfcf}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:400 10.6pt/1.45 'Barlow Semi Condensed',Arial,sans-serif;color:#1d1a16}
b{font-weight:600}
h1,h2,h3,h4{margin:0}
.cap{break-before:page}
.cap-cab{display:flex;align-items:stretch;gap:0;margin:0 0 7mm;border-radius:3mm;overflow:hidden;background:var(--tinta);color:var(--creme)}
.cap-num{background:var(--amb);color:var(--tinta);font:400 30pt/1 'Alfa Slab One',serif;display:flex;align-items:center;justify-content:center;min-width:24mm;padding:5mm 4mm}
.cap-tx{padding:5mm 6mm}
.cap-tx small{display:block;font:700 8pt/1 'Barlow Condensed';letter-spacing:.25em;text-transform:uppercase;color:var(--amb);margin-bottom:2mm}
.cap-tx h2{font:400 21pt/1.05 'Alfa Slab One',serif;color:#fff}
.cap-tx p{margin:2mm 0 0;font-size:10.5pt;color:#e9e0c8}
.tarefa{margin:0 0 7mm;break-inside:avoid}
.h-tar{font:700 14.5pt/1.15 'Barlow Condensed';text-transform:uppercase;letter-spacing:.02em;margin:0 0 2.5mm;display:flex;align-items:center;gap:2.5mm}
.h-tar::before{content:'';width:3.2mm;height:5.2mm;background:var(--amb);border-radius:1mm;flex:none}
.intro{margin:0 0 3mm;color:#3a352e}
figure{margin:0}
.shot{display:block;width:100%;border:0.3mm solid #d6cdb8;border-radius:2mm;box-shadow:0 .8mm 2.4mm rgba(0,0,0,.16)}
.cheio .shot{max-height:128mm;object-fit:contain;max-width:100%;margin:0 auto}
.cheio figure{text-align:center}
.lado{display:grid;grid-template-columns:auto 1fr;gap:6mm;align-items:start}
.lado figure{width:var(--w,72mm)}
ol.passos{list-style:none;counter-reset:p;margin:3.5mm 0 0;padding:0}
.lado ol.passos{margin-top:0}
ol.passos>li{counter-increment:p;position:relative;padding:0 0 0 9.5mm;margin:0 0 2.6mm;min-height:7mm}
ol.passos>li::before{content:counter(p);position:absolute;left:0;top:-.3mm;width:6.6mm;height:6.6mm;border-radius:50%;background:var(--red);color:#fff;font:800 10.5pt/6.6mm 'Barlow Condensed';text-align:center;box-shadow:0 0 0 .5mm #fff,0 .5mm 1.2mm rgba(0,0,0,.35)}
ol.passos.simples>li::before{background:var(--tinta)}
.duas-passos ol.passos{columns:2;column-gap:8mm}
.duas-passos ol.passos>li{break-inside:avoid}
.cx{border-radius:2mm;padding:2.6mm 3.5mm 2.6mm 3.5mm;margin:3mm 0 0;font-size:10pt;break-inside:avoid}
.cx b:first-child{display:inline-block;font:800 8.5pt/1 'Barlow Condensed';letter-spacing:.14em;text-transform:uppercase;padding:1mm 1.8mm;border-radius:1mm;margin-right:2mm;vertical-align:.3mm}
.cx.dica{background:#FFF3D6;border-left:1.4mm solid var(--amb)}
.cx.dica b:first-child{background:var(--amb);color:var(--tinta)}
.cx.atencao{background:#FDE7E6;border-left:1.4mm solid var(--red)}
.cx.atencao b:first-child{background:var(--red);color:#fff}
.peq{font-size:9pt;color:var(--cinza)}
.h-sec{font:700 15pt/1.1 'Barlow Condensed';text-transform:uppercase;margin:7mm 0 3mm;display:flex;align-items:center;gap:2.5mm}
.h-sec::before{content:'';width:3.2mm;height:5.2mm;background:var(--amb);border-radius:1mm}
.legenda-manual h3{font:400 17pt/1.1 'Alfa Slab One';margin:0 0 2mm}
.sinais{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin:4mm 0 2mm}
.sinais>div{border:0.3mm solid var(--linha);border-radius:2mm;padding:3mm;text-align:center;background:#fbf8f0}
.sinais p{margin:2mm 0 0;font-size:9.4pt;line-height:1.3}
.s-num{display:inline-block;width:9mm;height:9mm;border-radius:50%;background:var(--red);color:#fff;font:800 14pt/9mm 'Barlow Condensed';box-shadow:0 0 0 .7mm #fff,0 .6mm 1.5mm rgba(0,0,0,.4)}
.s-box{display:inline-block;width:18mm;height:9mm;border:1.2mm solid var(--red);border-radius:1.6mm;box-shadow:0 0 0 .6mm #fff inset}
.s-circ{display:inline-block;width:18mm;height:9mm;border:1.2mm solid var(--red);border-radius:50%}
.s-bal{display:inline-block;background:var(--red);color:#fff;font:700 10pt/1 'Barlow Condensed';padding:2.2mm 3mm;border-radius:1.5mm;border:.5mm solid #fff;box-shadow:0 .5mm 1.2mm rgba(0,0,0,.35)}
.duas{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.cartao{border:0.4mm solid var(--tinta);border-radius:2.5mm;padding:4mm;background:var(--creme)}
.cartao.escuro{background:var(--tinta);color:var(--creme)}
.cartao h4{font:400 16pt/1.1 'Alfa Slab One';margin:1.5mm 0}
.cartao .et{font:700 8pt/1 'Barlow Condensed';letter-spacing:.2em;text-transform:uppercase;color:#9a6a00}
.cartao.escuro .et{color:var(--amb)}
.cartao p{margin:1.5mm 0 0;font-size:10pt}
.url{font:600 10pt/1.2 'Barlow Condensed';background:rgba(245,165,27,.25);padding:1.5mm 2mm;border-radius:1mm;word-break:break-all}
table.tab{width:100%;border-collapse:collapse;font-size:10pt;break-inside:avoid}
.tab th{background:var(--tinta);color:var(--creme);font:700 9.5pt/1.2 'Barlow Condensed';letter-spacing:.06em;text-transform:uppercase;padding:2mm 2.5mm;text-align:left}
.tab td{padding:1.8mm 2.5mm;border-bottom:0.3mm solid var(--linha);vertical-align:top}
.tab tbody tr:nth-child(odd) td{background:#faf6ec}
.tab td:not(:first-child),.tab th:not(:first-child){text-align:center}
.tab.faq td:not(:first-child){text-align:left}
.tab.faq td:first-child{font-weight:600;width:36%}
.tab.mini{margin-top:3mm;font-size:9.3pt}
.tab.mini td:not(:first-child),.tab.mini th:not(:first-child){text-align:left}
.tab.conta td:last-child{text-align:right;white-space:nowrap}
.exemplo{background:#F3EEE2;border:0.3mm dashed #b9ad92;border-radius:2mm;padding:2.4mm 3.2mm;margin:3mm 0 0;font-size:10pt}
.fluxo-orig{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin:0 0 4mm}
.orig{border:0.4mm solid var(--tinta);border-radius:2.5mm;padding:4mm;background:#fbf8f0;break-inside:avoid}
.orig .et{font:700 8pt/1 'Barlow Condensed';letter-spacing:.2em;text-transform:uppercase;color:#9a6a00}
.orig h4{font:400 14pt/1.1 'Alfa Slab One';margin:1.5mm 0}
.orig p{margin:0;font-size:10pt}
.capa-top{margin-top:0}
.par-cel{display:grid;grid-template-columns:1fr 1fr;gap:6mm}
.par-cel img{width:62mm;display:block;border:0.3mm solid #d6cdb8;border-radius:2mm;box-shadow:0 .8mm 2.4mm rgba(0,0,0,.16)}
.par-cel figcaption{font-size:9.6pt;margin-top:2mm;color:#3a352e}
.rotina{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}
.fase{border:0.5mm solid var(--tinta);border-radius:2.5mm;overflow:hidden}
.fase h4{background:var(--tinta);color:var(--creme);font:700 12.5pt/1 'Barlow Condensed';text-transform:uppercase;letter-spacing:.05em;padding:3mm;display:flex;align-items:center;gap:2mm}
.fase h4 span{background:var(--amb);color:var(--tinta);width:7mm;height:7mm;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font:400 11pt 'Alfa Slab One'}
.fase ul{list-style:none;margin:0;padding:2.5mm 3mm}
.fase li{padding:1.5mm 0 1.5mm 6mm;position:relative;font-size:9.8pt;border-bottom:0.25mm dashed #d8cfba}
.fase li::before{content:'';position:absolute;left:0;top:2.3mm;width:3.2mm;height:3.2mm;border:0.45mm solid var(--tinta);border-radius:.7mm}
/* sumário */
.sumario{break-before:page}
.sumario h2{font:400 24pt/1 'Alfa Slab One';margin:0 0 6mm}
.sum-l{display:flex;align-items:baseline;gap:3mm;padding:2.6mm 0;border-bottom:0.3mm solid var(--linha)}
.sum-l .n{font:400 15pt/1 'Alfa Slab One';color:var(--amb);width:10mm;-webkit-text-stroke:.2mm var(--tinta)}
.sum-l .t{font:700 13pt/1.1 'Barlow Condensed';text-transform:uppercase}
.sum-l .s{font-size:9.6pt;color:var(--cinza);flex:1}
.sum-l .p{font:700 13pt/1 'Barlow Condensed'}
.sum-sub{margin:0 0 0 13mm;padding:.5mm 0 1.5mm;font-size:8.8pt;line-height:1.35;color:#4a443b}
.sum-l{padding:1.8mm 0 1mm!important;border-bottom:0!important}
.sum-bloco{border-bottom:0.3mm solid var(--linha);break-inside:avoid}
'''

CAPA = r'''
<section class="capa">
 <div class="capa-foto"></div>
 <div class="capa-conteudo">
  <img class="capa-logo" src="img/logo.jpg">
  <p class="capa-top">Big Bar e Prosa · Deodápolis-MS</p>
  <h1>Manual do<br><span>Financeiro</span></h1>
  <p class="capa-sub">Quanto entra, quanto sai, quanto sobra. As 9 abas do Financeiro do painel explicadas em linguagem simples: cada número, cada botão e a rotina do dia a dia.</p>
  <div class="capa-chips"><span>Com imagens de cada tela</span><span>Para o dono e quem cuida das contas</span></div>
  <p class="capa-ed">Edição 1 · dezembro de 2026</p>
 </div>
</section>
'''
CSS_CAPA = r'''
@page{size:A4;margin:0}
body{margin:0}
.capa{position:relative;width:210mm;height:297mm;overflow:hidden;background:#14110E;color:#F1E8CF;font-family:'Barlow Semi Condensed'}
.capa-foto{position:absolute;inset:0 0 auto 0;height:150mm;background:url(img/capa.jpg) center/cover}
.capa-foto::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,17,14,.15) 0%,rgba(20,17,14,.55) 55%,#14110E 100%)}
.capa-conteudo{position:absolute;left:18mm;right:18mm;top:96mm}
.capa-logo{width:34mm;height:34mm;border-radius:3mm;border:1mm solid #F5A51B;display:block;margin-bottom:6mm;object-fit:cover}
.capa-top{font:700 10pt/1 'Barlow Condensed';letter-spacing:.3em;text-transform:uppercase;color:#F5A51B;margin:0 0 4mm}
.capa h1{font:400 54pt/.98 'Alfa Slab One',serif;margin:0;color:#fff;text-shadow:1.2mm 1.2mm 0 #9a6a00}
.capa h1 span{color:#F5A51B}
.capa-sub{font-size:14pt;line-height:1.4;max-width:150mm;margin:8mm 0 6mm;color:#e9e0c8}
.capa-chips{display:flex;gap:3mm;flex-wrap:wrap}
.capa-chips span{border:.5mm solid #F5A51B;color:#F5A51B;font:700 10pt/1 'Barlow Condensed';letter-spacing:.12em;text-transform:uppercase;padding:2.5mm 4mm;border-radius:10mm}
.capa-ed{position:absolute;top:172mm;font:600 10pt/1 'Barlow Condensed';letter-spacing:.2em;text-transform:uppercase;color:#a99f8a}
'''

FONTS = '<link href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Barlow+Condensed:wght@500;600;700;800&family=Barlow+Semi+Condensed:wght@400;500;600&display=swap" rel="stylesheet">'

def tamanho(f):
    try:
        return Image.open(D + '/img/' + f).size
    except Exception:
        return (1000, 600)

def passos_html(ps, cls='passos'):
    if not ps: return ''
    return '<ol class="%s">' % cls + ''.join('<li>%s</li>' % p for p in ps) + '</ol>'

def tarefa(it):
    h = '<div class="tarefa"><h3 class="h-tar">%s</h3>' % it['titulo']
    if it['intro']: h += '<p class="intro">%s</p>' % it['intro']
    extra = ''
    if it.get('obs'): extra += it['obs']
    if it['dica']: extra += '<div class="cx dica"><b>Dica</b> %s</div>' % it['dica']
    if it['atencao']: extra += '<div class="cx atencao"><b>Atenção</b> %s</div>' % it['atencao']
    if it['img']:
        w, hh = tamanho(it['img'])
        lado = it['lado'] if it['lado'] is not None else (hh / w > 0.9)
        if lado:
            # largura em mm: celulares mais estreitos, retratos de tablet um pouco maiores
            mm = it['larg'] or min(84, max(50, 112 * w / hh))
            h += '<div class="lado" style="--w:%dmm"><figure><img class="shot" src="imgj/%s"></figure><div>%s%s</div></div>' % (mm, it['img'].replace('.png','.jpg'), passos_html(it['passos']), extra)
        else:
            cls = 'cheio' + (' duas-passos' if len(it['passos']) > 3 else '')
            wmm = min(180, w / 2 * 0.17)
            h += '<div class="%s"><figure><img class="shot" style="width:%dmm" src="imgj/%s"></figure>%s%s</div>' % (cls, wmm, it['img'].replace('.png','.jpg'), passos_html(it['passos']), extra)
    else:
        h += passos_html(it['passos']) + extra
    return h + '</div>'

def corpo():
    h = '<section class="sumario"><h2>O que tem aqui</h2>'
    for i, c in enumerate(CAPS, 1):
        tits = [x['titulo'] for x in c['itens'] if x['tipo'] == 'tarefa']
        h += '<div class="sum-bloco"><div class="sum-l"><span class="n">%d</span><span class="t">%s</span><span class="s">%s</span><span class="p">%s</span></div>' % (i, c['titulo'], c['sub'], PAGS.get(str(i), ''))
        h += ('<div class="sum-sub">' + ' · '.join(tits) + '</div>' if tits else '') + '</div>'
    h += '</section>'
    for i, c in enumerate(CAPS, 1):
        h += '<section class="cap"><div class="cap-cab"><div class="cap-num">%d</div><div class="cap-tx"><small>Capítulo %d</small><h2>%s</h2><p>%s</p></div></div>' % (i, i, c["titulo"], c["sub"])
        for it in c['itens']:
            if it['tipo'] == 'tarefa': h += tarefa(it)
            elif it['tipo'] == 'html': h += it['html']
            elif it['tipo'] == 'quebra': h += '<div style="break-before:page"></div>'
        h += '</section>'
    return h.replace('CAPMARK', 'cap')

def pagina(css, body):
    return '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">%s<style>%s</style></head><body>%s</body></html>' % (FONTS, css, body)

open(D + '/capa.html', 'w').write(pagina(CSS_CAPA, CAPA))
open(D + '/corpo.html', 'w').write(pagina(CSS, corpo()))
print('ok', len(CAPS), 'capítulos')
