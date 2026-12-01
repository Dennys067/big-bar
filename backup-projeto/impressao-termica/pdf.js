const {chromium}=require('playwright');const fs=require('fs');
const im=k=>'data:image/png;base64,'+fs.readFileSync(`pv-${k}.png`).toString('base64');
const col=(k,mm)=>`<img src="${im(k)}" style="width:${mm}mm;display:block">`;
const html=`<!doctype html><html><head><meta charset="utf-8"><style>@page{margin:8mm}body{margin:0;font-family:Arial}h1{font-size:15pt;margin:0 0 1mm}p{margin:0 0 4mm;font-size:9pt;color:#555}.r{display:flex;gap:8mm;align-items:flex-start}.pg{page-break-after:always}</style></head><body>
<div class="pg"><h1>Big Bar e Prosa · impressão térmica · papel 80 mm (tamanho real)</h1><p>Desenhado pelo próprio painel a partir dos mesmos bytes ESC/POS enviados à impressora. Pedido de exemplo da Mesa 4 com observação longa, nome grande e complementos.</p><div class="r">${col('80coz',80)}${col('80bar',80)}${col('80conta',80)}</div></div>
<div class="pg"><h1>Papel 58 mm (tamanho real) e reimpressão</h1><p>Mesmo pedido na bobina de 58 mm. À direita, uma reimpressão do balcão em 80 mm.</p><div class="r">${col('58coz',58)}${col('58bar',58)}${col('58conta',58)}${col('80reimp',80)}</div></div>
<div><h1>Conta com muitos itens · 80 mm</h1><p>18 itens com quantidades diferentes.</p><div class="r">${col('80muitos',80)}</div></div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.setContent(html);await p.waitForTimeout(300);
await p.pdf({path:'/mnt/project-files/big-bar/impressao-termica/layout-impressao-termica-v2.pdf',width:'304mm',height:'268mm',printBackground:true});await b.close();})();
