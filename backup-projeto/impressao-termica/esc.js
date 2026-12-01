// decodifica bytes ESC/POS: linhas de texto + checa largura
const CP860='ÇüéâãàÁçêÊèÍÔìÃÂÉÀÈôõòÚùÌÕÜ¢£Ù₧ÓáíóúñѪº¿Ò¬½¼¡«»';
const M850={0x80:'Ç',0x82:'é',0x83:'â',0x85:'à',0x87:'ç',0x88:'ê',0x90:'É',0x93:'ô',0xA0:'á',0xA1:'í',0xA2:'ó',0xA3:'ú',0xB5:'Á',0xB6:'Â',0xB7:'À',0xC6:'ã',0xC7:'Ã',0xD2:'Ê',0xD6:'Í',0xE0:'Ó',0xE2:'Ô',0xE4:'õ',0xE5:'Õ',0xE9:'Ú'};
function dec(b64,W){const b=Buffer.from(b64,'base64');let cp=null,w=1,lines=[],cur='',cw=0,info={raster:0,cut:0,cp:null,chinOff:false,over:[]};
  for(let i=0;i<b.length;i++){const c=b[i];
    if(c===0x1B){const n=b[i+1];if(n===0x40){i++;continue;}if(n===0x74){cp=b[i+2];info.cp=cp;i+=2;continue;}i+=2;continue;}
    if(c===0x1C){if(b[i+1]===0x2E)info.chinOff=true;i++;continue;}
    if(c===0x1D){const n=b[i+1];if(n===0x21){w=(b[i+2]>>4)+1;i+=2;continue;}if(n===0x56){info.cut++;i+=3;continue;}
      if(n===0x76){const wb=b[i+4]|(b[i+5]<<8),h=b[i+6]|(b[i+7]<<8);info.raster={wb,h};i=i+8+wb*h-1;continue;}i+=2;continue;}
    if(c===0x0A){if(cw>W)info.over.push(cur);lines.push(cur);cur='';cw=0;continue;}
    let ch=c<128?String.fromCharCode(c):cp===3?(c===0xC4?'─':c===0xCD?'═':CP860[c-0x80]||'?'):cp===2?(c===0xC4?'─':c===0xCD?'═':M850[c]||'?'):'?';
    cur+=ch;cw+=w;}
  return {txt:lines.join('\n'),...info};}
module.exports=dec;
