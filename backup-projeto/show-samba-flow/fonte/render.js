const {chromium}=require('playwright');const {spawn}=require('child_process');
const [m,mode,out]=process.argv.slice(2), FPS=30, DUR=12, H=mode==='post'?1350:1920;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:H}});
await p.goto(`file://${process.cwd()}/modelo${m}.html?mode=${mode}`);await p.evaluate(()=>window.READY);
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',''+FPS,'-i','-','-i','audio/samba.wav','-shortest','-c:v','libx264','-pix_fmt','yuv420p','-preset','medium','-crf','18','-c:a','aac','-b:a','192k','-movflags','+faststart',out]);
for(let f=0;f<FPS*DUR;f++){await p.evaluate(t=>render(t),f/FPS);const buf=await p.screenshot({type:'jpeg',quality:95});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',out)})();
