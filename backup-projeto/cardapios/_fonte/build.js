const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const data = require('./data');

const OUT = process.argv[2] || '/mnt/project-files/big-bar/cardapios';
const LOGO = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'logo.jpg')).toString('base64');

const FORMATS = {
  a4: { w: 794, h: 1123, label: 'A4' },
  post: { w: 1080, h: 1350, label: 'post 1080x1350' },
};

const FONTS = `<link href="https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Kaushan+Script&family=Montserrat:wght@400;500;600;700;800&family=Alfa+Slab+One&family=Yellowtail&display=block" rel="stylesheet">`;

/* ===== IDENTIDADE VISUAL — cores do logo ===== */
const BASE = `
:root{--preto:#0B0B0B;--ambar:#F5A51B;--creme:#F1E8CF;}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#333}
.page{position:relative;overflow:hidden;display:flex;flex-direction:column;font-family:'Montserrat',sans-serif;}
.u{font-size:calc(var(--u)*1.6)}
.head{display:flex;align-items:center;gap:calc(var(--u)*3)}
.logo{width:calc(var(--u)*22);height:calc(var(--u)*22);object-fit:cover;flex:none}
.kicker{display:block;line-height:1}
.title{display:block;line-height:.9;text-transform:uppercase}
.body{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0}
.cols2{display:grid;grid-template-columns:1fr 1fr;column-gap:calc(var(--u)*4)}
.flow{column-count:2;column-gap:calc(var(--u)*4)}
.sec{break-inside:avoid;margin-bottom:calc(var(--u)*2.6)}
.item{break-inside:avoid;padding:calc(var(--u)*.75) 0}
.row{display:flex;align-items:baseline;gap:calc(var(--u)*1)}
.name{font-weight:700;text-transform:uppercase;font-size:calc(var(--u)*1.75);line-height:1.15;letter-spacing:.02em}
.dots{flex:1;min-width:calc(var(--u)*2);border-bottom:calc(var(--u)*.22) dotted currentColor;opacity:.45;transform:translateY(calc(var(--u)*-.35))}
.price{white-space:nowrap;font-size:calc(var(--u)*2.2);line-height:1}
.price small{font-size:.6em;margin-right:.15em}
.meta{font-size:calc(var(--u)*1.3);line-height:1.3;opacity:.8;margin-top:calc(var(--u)*.2)}
.foot{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*2)}
.tag{line-height:1.1}
.handle{font-weight:700;letter-spacing:.18em;text-transform:uppercase;font-size:calc(var(--u)*1.25);text-align:right;line-height:1.6}
.hours{display:block;color:var(--ambar);letter-spacing:.08em;white-space:nowrap;margin-bottom:.3em}
.handle{white-space:nowrap}
.nota{font-size:calc(var(--u)*1.1);opacity:.7;text-align:center;margin-top:calc(var(--u)*1)}
`;

const THEMES = {
  /* 1 — Lousa: preto texturizado, como o logo */
  lousa: { label: 'Lousa', css: `
.page{background:var(--preto);color:var(--creme);padding:calc(var(--u)*5) calc(var(--u)*6);
  background-image:radial-gradient(ellipse at 20% 0%,rgba(245,165,27,.14),transparent 55%),radial-gradient(ellipse at 100% 100%,rgba(245,165,27,.10),transparent 50%),
  repeating-linear-gradient(115deg,rgba(255,255,255,.012) 0 2px,transparent 2px 6px);}
.page:before{content:"";position:absolute;inset:calc(var(--u)*2);border:calc(var(--u)*.25) solid rgba(245,165,27,.55);border-radius:calc(var(--u)*1);pointer-events:none}
.kicker{font-family:'Kaushan Script';color:var(--ambar);font-size:calc(var(--u)*4.4)}
.title{font-family:'Anton';font-size:calc(var(--u)*12);color:var(--creme);letter-spacing:.01em}
.head{border-bottom:calc(var(--u)*.25) solid rgba(245,165,27,.55);padding-bottom:calc(var(--u)*2.5);margin-bottom:calc(var(--u)*2)}
.price{font-family:'Anton';color:var(--preto);background:var(--ambar);padding:calc(var(--u)*.45) calc(var(--u)*1.1);
  clip-path:polygon(3% 8%,100% 0,97% 92%,0 100%);}
.dots{color:var(--ambar)}
.sec h3{font-family:'Kaushan Script';color:var(--ambar);font-weight:400;font-size:calc(var(--u)*3.6);line-height:1.1;margin-bottom:calc(var(--u)*.4)}
.star .name:after{content:" ★";color:var(--ambar)}
.foot{border-top:calc(var(--u)*.25) solid rgba(245,165,27,.55);padding-top:calc(var(--u)*2.2);margin-top:calc(var(--u)*1.5)}
.tag{font-family:'Kaushan Script';color:var(--ambar);font-size:calc(var(--u)*2.6)}
.tag b{display:block;font-family:'Anton';font-weight:400;color:var(--creme);font-size:calc(var(--u)*3.6);letter-spacing:.02em}
.handle{color:var(--creme)}
`},
  /* 2 — Rótulo: papel creme, cara de rótulo de cerveja */
  rotulo: { label: 'Rótulo', css: `
.page{background:var(--creme);color:var(--preto);padding:calc(var(--u)*4.5) calc(var(--u)*6) calc(var(--u)*5);
  background-image:radial-gradient(rgba(0,0,0,.05) 1px,transparent 1.2px),radial-gradient(ellipse at center,transparent 55%,rgba(120,80,20,.18));background-size:calc(var(--u)*.9) calc(var(--u)*.9),100% 100%}
.page:before{content:"";position:absolute;inset:calc(var(--u)*1.8);border:calc(var(--u)*.5) solid var(--preto);pointer-events:none}
.page:after{content:"";position:absolute;inset:calc(var(--u)*2.8);border:calc(var(--u)*.15) solid var(--preto);pointer-events:none}
.head{flex-direction:column;text-align:center;gap:calc(var(--u)*1);margin-bottom:calc(var(--u)*1.5)}
.logo{width:calc(var(--u)*17);height:calc(var(--u)*17);align-self:center;aspect-ratio:1;border-radius:50%;border:calc(var(--u)*.6) solid var(--ambar);box-shadow:0 0 0 calc(var(--u)*.3) var(--preto)}
.kicker{font-family:'Yellowtail';color:#B86F00;font-size:calc(var(--u)*4.2);margin-bottom:calc(var(--u)*1.6)}
.title{font-family:'Alfa Slab One';font-size:calc(var(--u)*8.5);letter-spacing:.04em;font-weight:400}
.ribbon{display:inline-block;margin-top:calc(var(--u)*.8);background:var(--preto);color:var(--ambar);font-weight:800;letter-spacing:.3em;font-size:calc(var(--u)*1.25);padding:calc(var(--u)*.6) calc(var(--u)*3);
  clip-path:polygon(0 0,100% 0,96% 50%,100% 100%,0 100%,4% 50%)}
.name{font-weight:800}
.price{font-family:'Alfa Slab One';color:var(--preto);font-size:calc(var(--u)*2)}
.price small{color:#B86F00}
.cols2 > div + div,.flow{}
.cols2{column-gap:calc(var(--u)*5);background:linear-gradient(var(--preto),var(--preto)) center/calc(var(--u)*.15) 100% no-repeat}
.flow{column-rule:calc(var(--u)*.15) solid var(--preto)}
.sec h3{font-family:'Alfa Slab One';font-weight:400;text-transform:uppercase;letter-spacing:.08em;font-size:calc(var(--u)*2.4);border-bottom:calc(var(--u)*.4) solid var(--ambar);display:inline-block;margin-bottom:calc(var(--u)*.4)}
.star .name:before{content:"★ ";color:#B86F00}
.foot{flex-direction:column;text-align:center;gap:calc(var(--u)*.6);margin-top:calc(var(--u)*1.5)}
.tag{font-family:'Yellowtail';font-size:calc(var(--u)*3.2);color:#B86F00}
.tag b{font-weight:400;display:block;font-family:'Alfa Slab One';color:var(--preto);font-size:calc(var(--u)*3.4);text-transform:uppercase}
.handle{text-align:center}
.hours{color:#B86F00}
`},
  /* 3 — Âmbar: moderno, fundo laranja e blocos pretos */
  ambar: { label: 'Âmbar', css: `
.page{background:var(--ambar);color:var(--preto);padding:0}
.head{background:var(--preto);color:var(--creme);padding:calc(var(--u)*4) calc(var(--u)*6);clip-path:polygon(0 0,100% 0,100% 82%,0 100%);padding-bottom:calc(var(--u)*6)}
.logo{width:calc(var(--u)*19);height:calc(var(--u)*19)}
.kicker{font-family:'Montserrat';font-weight:800;letter-spacing:.35em;text-transform:uppercase;color:var(--ambar);font-size:calc(var(--u)*1.6);margin-bottom:calc(var(--u)*.6)}
.title{font-family:'Bebas Neue';font-size:calc(var(--u)*14);color:var(--creme)}
.body{padding:calc(var(--u)*1) calc(var(--u)*6)}
.name{font-weight:800}
.meta{opacity:.85;font-weight:500}
.dots{opacity:.6}
.price{font-family:'Bebas Neue';font-size:calc(var(--u)*2.8);background:var(--preto);color:var(--ambar);padding:calc(var(--u)*.3) calc(var(--u)*1.1) calc(var(--u)*.1);border-radius:calc(var(--u)*.5)}
.sec h3{font-family:'Bebas Neue';font-weight:400;font-size:calc(var(--u)*4);line-height:1;margin-bottom:calc(var(--u)*.4);display:flex;align-items:center;gap:calc(var(--u)*1)}
.sec h3:after{content:"";flex:1;height:calc(var(--u)*.4);background:var(--preto)}
.star{background:var(--preto);color:var(--creme);padding:calc(var(--u)*1) calc(var(--u)*1.4);border-radius:calc(var(--u)*.8);margin-top:calc(var(--u)*.6)}
.star .price{background:var(--ambar);color:var(--preto)}
.star .dots{color:var(--ambar)}
.foot{background:var(--preto);color:var(--creme);padding:calc(var(--u)*5) calc(var(--u)*6) calc(var(--u)*3.5);clip-path:polygon(0 25%,100% 0,100% 100%,0 100%)}
.tag{font-family:'Kaushan Script';color:var(--ambar);font-size:calc(var(--u)*2.6)}
.tag b{display:block;font-family:'Bebas Neue';font-weight:400;color:var(--creme);font-size:calc(var(--u)*4.2)}
.handle{color:var(--creme)}
.nota{color:var(--preto)}
`},
};

const ITEMSEL = /^(\.item|\.row|\.name|\.dots|\.price|\.meta|\.sec|\.star|\.nota|\.cols2|\.flow)/;
const scaleCss = css => css.replace(/([^{}]+)\{([^{}]*)\}/g, (m, sel, decl) => ITEMSEL.test(sel.trim()) ? `${sel}{${decl.replace(/var\(--u\)/g, 'var(--v)')}}` : m);
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const price = p => p ? `<span class="price"><small>R$</small>${p}</span>` : `<span class="price"><small>R$</small>--</span>`;
const item = it => `<div class="item${it.star ? ' star' : ''}"><div class="row"><span class="name">${esc(it.n)}</span><span class="dots"></span>${price(it.p)}</div>${(it.w || it.d) ? `<div class="meta">${[it.w, it.d].filter(Boolean).map(esc).join(' · ')}</div>` : ''}</div>`;

function body(key, m) {
  if (m.cols) return `<div class="cols2">${m.cols.map(c => `<div>${c.map(item).join('')}</div>`).join('')}</div>`;
  const secs = m.sections.map(s => `<div class="sec"><h3>${esc(s.h)}</h3>${s.items.map(item).join('')}</div>`).join('');
  const nota = key === 'bebidas' ? `<p class="nota">Preços a preencher pelo bar. Consulte a carta completa no balcão.</p>` : '';
  return `<div class="flow">${secs}</div>${nota}`;
}

function html(themeKey, key, fmt) {
  const t = THEMES[themeKey], m = data[key], f = FORMATS[fmt];
  const u = Math.min(f.w, f.h / 1.414) / 100;
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Big Bar e Prosa — ${m.title} (${t.label}, ${f.label})</title>${FONTS}
<style>${scaleCss(BASE)}${scaleCss(t.css)}
.body{--v:calc(var(--u)*var(--s,1))}
.page{width:${f.w}px;height:${f.h}px;--u:${u}px}
@page{size:${f.w}px ${f.h}px;margin:0}
</style></head><body><div class="page">
<header class="head"><img class="logo" src="${LOGO}" alt="Big Bar e Prosa"><div><span class="kicker">${m.kicker}</span><span class="title">${m.title}</span>${themeKey === 'rotulo' ? '<span class="ribbon">CERVEJA · CHOPP · PORÇÕES · ESPETOS</span>' : ''}</div></header>
<main class="body">${body(key, m)}</main>
<footer class="foot"><div class="tag">${esc(m.tagline)}<b>Vem pra Big!</b></div><div class="handle"><span class="hours">Ter a Qui · 17h às 00h<br>Sex e Sáb · 17h às 02h<br>Dom · 17h às 00h</span>@bigbareprosa · Deodápolis · MS</div></footer>
</div></body></html>`;
}

(async () => {
  const browser = await chromium.launch();
  const report = [];
  for (const th of Object.keys(THEMES)) for (const key of Object.keys(data)) for (const fmt of Object.keys(FORMATS)) {
    const f = FORMATS[fmt];
    const dir = path.join(OUT, `estilo-${th}`);
    fs.mkdirSync(dir, { recursive: true });
    const base = `${key}-${fmt}`;
    const src = html(th, key, fmt);
    fs.writeFileSync(path.join(dir, base + '.html'), src);
    const page = await browser.newPage({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: fmt === 'a4' ? 3 : 2 });
    await page.setContent(src, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const sc = await page.evaluate(() => {
      const b = document.querySelector('.body');
      const fits = s => { b.style.setProperty('--s', s); const fl=b.firstElementChild; return b.scrollHeight <= b.clientHeight && fl.scrollWidth <= fl.clientWidth; };
      let lo = 0.6, hi = 1.65; if (fits(hi)) lo = hi; else for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (fits(m)) lo = m; else hi = m; }
      const s = +(lo * 0.94).toFixed(3); b.style.setProperty('--s', s); return s;
    });
    fs.writeFileSync(path.join(dir, base + '.html'), src.replace('var(--s,1)', 'var(--s,' + sc + ')'));
    const ov = await page.evaluate(() => { const b = document.querySelector('.body'); const fl = b.firstElementChild; return { body: b.scrollHeight - b.clientHeight, flow: fl.scrollWidth - fl.clientWidth }; });
    report.push(`${th}/${base}: s=${sc} overflowY=${ov.body} overflowX=${ov.flow}`);
    await page.screenshot({ path: path.join(dir, base + '.png'), clip: { x: 0, y: 0, width: f.w, height: f.h } });
    if (false) await page.pdf({ path: path.join(dir, base + '.pdf'), width: f.w + 'px', height: f.h + 'px', printBackground: true, pageRanges: '1' });
    await page.close();
  }
  await browser.close();
  // PDF a partir do PNG (imagem chapada): evita fundo rosa em leitores de PDF do celular
  require('child_process').execSync(`python3 -c "import glob;from PIL import Image\nfor p in glob.glob('${OUT}/estilo-*/*-a4.png'):\n im=Image.open(p).convert('RGB'); im.save(p[:-4]+'.pdf','PDF',resolution=im.width/(210/25.4),quality=92)"`);
  console.log(report.join('\n'));
})();
