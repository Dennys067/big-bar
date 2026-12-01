import re, os, sys
B = os.path.dirname(os.path.abspath(__file__))
SRC = '/mnt/project-files/big-bar'
OUT = sys.argv[1]
core = open(f'{B}/core.js').read()

def rd(p): return open(p, encoding='utf-8').read()
def must(s, old, new, n=1):
    c = s.count(old)
    assert c >= 1, ('não achei', old[:80])
    return s.replace(old, new) if n == 'all' else s.replace(old, new, n)

VOLTAR_RE = re.compile(r'<a href="index.html" style="position:fixed[^>]*>← Ver as outras opções</a>\n?')

PILL = '<a class="area-dono" href="admin.html">Área do dono →</a>\n'

# ---------------- LETREIRO ----------------
s = rd(f'{SRC}/escolha/opcao-1.html')
s = VOLTAR_RE.sub('', s)
s = must(s, '<button class="imprimir" type="button" id="imprimir">Imprimir cardápio</button>', '')
s = must(s, "<script>\ndocument.getElementById('imprimir').addEventListener('click', function(){ window.print(); });\n</script>\n", '')
# seção de música ao vivo entre o balcão e o cardápio
agenda_let = '''
  <section class="agenda" id="musica" aria-labelledby="tit-musica">
    <div class="agenda-cab">
      <h2 id="tit-musica">Música <span>ao vivo</span></h2>
      <p>Fim de semana tem som no Big. A agenda é atualizada pelo bar.</p>
    </div>
    <ul class="agenda-lista" id="agenda-lista"></ul>
  </section>
'''
s = must(s, '  <section class="parede" id="cardapio"', agenda_let + '\n  <section class="parede" id="cardapio"')
s = must(s, '<li><a href="#onde">Onde fica</a></li>', '<li><a href="#musica">Shows</a></li>\n      <li><a href="#onde">Onde fica</a></li>')
s = must(s, '<a class="lnk" href="https://wa.me/" rel="noopener">WhatsApp</a>\n  </div>', '<a class="lnk" href="https://wa.me/" rel="noopener">WhatsApp</a>\n    <a class="lnk" href="admin.html">Área do dono</a>\n  </div>')
css_let = '''
/* ---------- extras do site publicado ---------- */
.aviso-dia{margin:0;background:var(--ambar);color:var(--preto);text-align:center;padding:.7rem 1rem;font:700 1.05rem/1.3 var(--f-placa);text-transform:uppercase;letter-spacing:.08em}
.aviso-dia b{font:400 1.4rem/1 var(--f-pincel);text-transform:none;letter-spacing:0;margin-right:.5rem}
.agora{display:table;margin-top:.7rem;font:700 1rem/1 var(--f-placa);text-transform:uppercase;letter-spacing:.14em;padding:.45rem .7rem .4rem;border:2px solid var(--tinta);color:var(--tinta)}
.agora::before{content:"";display:inline-block;width:.6em;height:.6em;border-radius:50%;background:#8a8178;margin-right:.5em;vertical-align:.05em}
.agora.on{background:var(--preto);color:var(--ambar);border-color:var(--preto)}
.agora.on::before{background:#5fd068}
.it.esgotado .n,.it.esgotado .g{text-decoration:line-through;opacity:.55}
.it .p.esg{font:700 .95rem/1 var(--f-placa);text-transform:uppercase;letter-spacing:.14em;color:#f0a49e}
.agenda{background:var(--ambar-gasto);color:var(--preto);padding:clamp(2.4rem,5vw,4rem) clamp(1rem,4vw,3.5rem)}
.agenda-cab{max-width:1240px;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:.6rem 3rem;border-bottom:3px solid var(--preto);padding-bottom:1rem;margin-bottom:1.6rem}
.agenda-cab h2{margin:0;font:400 clamp(2.6rem,7vw,5.6rem)/.9 var(--f-letreiro);text-transform:uppercase}
.agenda-cab h2 span{font:400 .62em/1 var(--f-pincel);text-transform:none;display:inline-block;transform:rotate(-4deg);margin-left:.2em}
.agenda-cab p{margin:0;max-width:32ch;font-weight:500}
.agenda-lista{list-style:none;margin:0;padding:0;max-width:1240px;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:1.4rem}
.agenda-lista .show{background:var(--preto);color:var(--creme);padding:1.1rem 1.2rem 1.3rem;box-shadow:6px 6px 0 rgba(0,0,0,.25)}
.agenda-lista .show img{width:100%;aspect-ratio:4/5;object-fit:cover;margin-bottom:.9rem}
.agenda-lista .quando{margin:0;display:flex;align-items:baseline;gap:.6rem}
.agenda-lista .dia{font:400 2.4rem/1 var(--f-letreiro);color:var(--ambar)}
.agenda-lista .sem{font:700 .95rem/1 var(--f-placa);text-transform:uppercase;letter-spacing:.16em}
.agenda-lista .quem{margin:.5rem 0 0;font:800 1.5rem/1.1 var(--f-placa);text-transform:uppercase}
.agenda-lista .estilo{margin:.2rem 0 0;font:400 1.4rem/1 var(--f-pincel);color:var(--ambar)}
.agenda-lista .sem-show{grid-column:1/-1;font-size:1.25rem;max-width:46ch}
.area-dono{position:fixed;right:12px;bottom:12px;z-index:50;background:var(--preto);color:var(--ambar);font:700 .95rem/1 var(--f-placa);text-transform:uppercase;letter-spacing:.12em;padding:.75rem 1rem;border:2px solid var(--ambar);text-decoration:none;box-shadow:4px 4px 0 rgba(0,0,0,.3)}
.area-dono:hover{background:var(--ambar);color:var(--preto)}
@media print{.agenda,.area-dono,.aviso-dia{display:none!important}}
@media (max-width:560px){.area-dono{font-size:.75rem;padding:.5rem .65rem;right:8px;bottom:8px}}
'''
s = must(s, '</style>', css_let + '</style>')
s = must(s, '</body>', PILL + '<script>\n' + core.replace('window.BIG_KEY||', "'painelBig.v1'||") + '\n</script>\n<script>\n' + rd(f'{B}/render-letreiro.js') + '\n</script>\n</body>')
# core precisa do render antes: troca a ordem (render primeiro, core depois)
i1 = s.index('<script>\n/* ===== Big Bar'); i2 = s.index('<script>\nwindow.BIG_RENDER')
core_blk = s[i1:i2]; rest = s[i2:]
end2 = rest.index('</script>\n') + len('</script>\n')
s = s[:i1] + rest[:end2] + core_blk + rest[end2:]
os.makedirs(f'{OUT}/letreiro', exist_ok=True)
open(f'{OUT}/letreiro/index.html', 'w', encoding='utf-8').write(s)

# ---------------- ADMIN base ----------------
adm0 = rd(f'{SRC}/admin-letreiro/index.html')
adm0 = must(adm0, '<a class="mini" href="../escolha/opcao-1.html" target="_blank" rel="noopener">Ver site<span class="vh"> (abre em outra aba)</span> ↗</a>', '<a class="mini" href="index.html">Ver site ↗</a>')
adm0 = must(adm0, '<a class="btn" href="../escolha/opcao-1.html" target="_blank" rel="noopener">Ver o site<span class="vh"> (abre em outra aba)</span> ↗</a>', '<a class="btn" href="index.html">Ver o site ↗</a>')
# exemplo sem shows inventados
adm0 = re.sub(r"shows:\[\n\s*\{id:id\('s'\),data:proxima\(5\)[^\n]*\n[^\n]*\n\s*\],", 'shows:[],', adm0)
assert "artista:'[Nome do artista]'" not in adm0
assert '../escolha' not in adm0, re.findall(r'.{60}\.\./escolha.{60}', adm0)
open(f'{OUT}/letreiro/admin.html', 'w', encoding='utf-8').write(adm0)

# ---------------- REVISTA ----------------
r = rd(f'{SRC}/escolha/opcao-12.html')
r = VOLTAR_RE.sub('', r)
r = must(r, '<a href="#bebidas">Bebidas</a>', '<a href="#bebidas">Bebidas</a>\n      <a href="#musica">Shows</a>')
r = must(r, '''      <p class="texto"><a href="https://instagram.com/bigbareprosa">@bigbareprosa</a></p>
    </div>
  </div>''', '''      <p class="texto"><a href="https://instagram.com/bigbareprosa">@bigbareprosa</a></p>
    </div>
  </div>
  <div class="wrap"><ol class="agenda" id="agenda-lista" hidden></ol></div>''')
r = must(r, '<span style="align-self:end">Venda de bebida alcoólica proibida para menores de 18 anos.</span>', '<span style="align-self:end">Venda de bebida alcoólica proibida para menores de 18 anos.</span>\n      <a href="admin.html">Área do dono</a>')
css_rev = '''
/* ---------- extras do site publicado ---------- */
.aviso-dia{background:var(--preto);color:var(--ambar);border-top:2px solid var(--ambar);padding:12px var(--pad);font-family:var(--serif);font-size:19px;text-align:center}
.aviso-dia b{font-family:var(--sans);font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin-right:12px;vertical-align:.15em}
.agora{display:inline-flex;align-items:center;gap:8px}
.agora::before{content:"";width:9px;height:9px;border-radius:50%;background:rgba(11,11,11,.35)}
.agora.on{background:var(--preto);color:var(--ambar);padding:5px 9px}
.agora.on::before{background:#5fd068}
.indice li.esgotado .nome,.indice li.esgotado .det,.indice li.esgotado .g{text-decoration:line-through;opacity:.5}
.agenda{list-style:none;display:grid;grid-template-columns:1fr;border-top:2px solid var(--preto);margin-bottom:40px}
.agenda li{display:grid;grid-template-columns:auto 1fr;gap:2px 18px;align-items:baseline;padding:16px 0;border-bottom:1px solid var(--preto)}
.agenda img{grid-column:1/-1;width:100%;max-width:280px;aspect-ratio:4/5;object-fit:cover;margin-bottom:10px}
.agenda .d{font-family:var(--cond);font-weight:900;font-size:44px;line-height:.9;grid-row:span 3}
.agenda .s{font-weight:700;font-size:11px;letter-spacing:.14em;text-transform:uppercase}
.agenda .a{font-family:var(--cond);font-weight:900;font-size:28px;line-height:1;text-transform:uppercase}
.agenda .es{font-family:var(--serif);font-style:italic;font-size:17px}
@media (min-width:640px){.agenda{grid-template-columns:1fr 1fr;column-gap:40px}}
@media (min-width:1000px){.agenda{grid-template-columns:repeat(3,1fr)}}
.area-dono{position:fixed;right:12px;bottom:12px;z-index:50;background:var(--preto);color:var(--ambar);font:700 12px/1 var(--sans);text-transform:uppercase;letter-spacing:.12em;padding:12px 14px;border:2px solid var(--ambar);text-decoration:none}
.area-dono:hover{background:var(--ambar);color:var(--preto)}
.colofao a{color:var(--ambar)}
@media (max-width:420px){.mast nav{gap:12px}.mast nav a{font-size:11px;letter-spacing:.08em}.area-dono{font-size:10px;padding:9px 10px;right:8px;bottom:8px}}
'''
r = must(r, '</style>', css_rev + '</style>')
r = must(r, '</body>', PILL + '<script>\n' + rd(f'{B}/render-revista.js') + '\n</script>\n<script>\nwindow.BIG_KEY=\'painelBigRevista.v1\';\n' + core + '\n</script>\n</body>')
os.makedirs(f'{OUT}/revista', exist_ok=True)
open(f'{OUT}/revista/index.html', 'w', encoding='utf-8').write(r)

# admin revista: mesma lógica, chaves próprias e pele de revista
a = adm0.replace("'painelBig.", "'painelBigRevista.")
a = must(a, 'family=Alfa+Slab+One&family=Barlow+Condensed:wght@500;600;700;800&family=Barlow+Semi+Condensed:wght@400;500;600&family=Yellowtail',
         'family=Big+Shoulders+Display:wght@700;800;900&family=Archivo:wght@400;500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400;1,6..72,500')
a = must(a, '</style>', rd(f'{B}/admin-revista.css') + '\n</style>')
a = a.replace('<meta name="theme-color" content="#0B0B0B">', '<meta name="theme-color" content="#F5A51B">')
open(f'{OUT}/revista/admin.html', 'w', encoding='utf-8').write(a)
print('ok')
