const fs=require('fs');const pr=JSON.parse(fs.readFileSync('prints.json'));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function html(d){let al='left',b=false,sz='n',lines=[],cur=[];
  const flush=()=>{lines.push({al,segs:cur});cur=[];};
  for(let i=0;i<d.length;i++){const c=d[i];
    if(c==='\x1B'){const n=d[i+1];if(n==='@'){i++;continue;}if(n==='a'){al=['left','center','right'][d.charCodeAt(i+2)];i+=2;continue;}if(n==='E'){b=d.charCodeAt(i+2)===1;i+=2;continue;}}
    if(c==='\x1D'){const n=d[i+1];if(n==='!'){const v=d.charCodeAt(i+2);sz=v===0x11?'d':v===0x01?'t':'n';i+=2;continue;}if(n==='V'){i+=2;continue;}}
    if(c==='\n'){flush();continue;}
    const l=cur[cur.length-1];if(l&&l.b===b&&l.sz===sz)l.t+=c;else cur.push({t:c,b,sz});}
  while(lines.length&&!lines[lines.length-1].segs.length)lines.pop();
  return lines.map(l=>{const big=l.segs.some(s=>s.sz!=='n');return `<div class="l ${big?'big':''}" style="text-align:${l.al}">`+(l.segs.length?l.segs.map(s=>`<span class="${s.sz}${s.b?' b':''}">${esc(s.t)}</span>`).join(''):'&nbsp;')+'</div>';}).join('');}
const cap=['<b>Cozinha</b> · porções e espetos, sem preço, observação em negrito','<b>Bar</b> · só as bebidas do mesmo pedido','<b>Conta</b> · botão "Imprimir conta na térmica"'];
const out=`<!doctype html><html><head><meta charset="utf-8"><style>
@page{size:A4 landscape;margin:10mm}body{margin:0;font-family:Arial,sans-serif;color:#1b1713}
h1{font-size:18pt;margin:0 0 1mm}p.s{margin:0 0 5mm;font-size:10pt;color:#555}
.row{display:flex;gap:8mm;align-items:flex-start}.col{width:80mm}.cap{font-size:9pt;margin:0 0 2mm;height:9mm}
.paper{width:80mm;box-sizing:border-box;padding:4mm 4mm 9mm;background:#fff;box-shadow:0 0 0 .3mm #ccc,1mm 1.2mm 0 #e6e6e6;position:relative;
 background-image:linear-gradient(135deg,#fff 50%,transparent 50%),linear-gradient(-135deg,#fff 50%,transparent 50%);background-size:4mm 4mm;background-repeat:repeat-x;background-position:bottom left}
.l{font-family:'DejaVu Sans Mono',monospace;font-size:2.5mm;line-height:3.4mm;white-space:pre;width:72mm;overflow:hidden}
.l.big{line-height:6.6mm}.d{font-size:5mm}.t{display:inline-block;transform:scaleY(2);transform-origin:center}.b{font-weight:700}
.n{}
</style></head><body><h1>Big Bar e Prosa · como sai na impressora térmica</h1><p class="s">Exemplo real gerado pelo painel: Mesa 4, pedido do garçom Zé. Papel de 80 mm em tamanho real (também funciona com 58 mm). Os acentos saem sem acento porque a térmica não aceita.</p>
<div class="row">${pr.map((p,i)=>`<div class="col"><p class="cap">${cap[i]}</p><div class="paper">${html(p.txt)}</div></div>`).join('')}</div></body></html>`;
fs.writeFileSync('layout.html',out);
