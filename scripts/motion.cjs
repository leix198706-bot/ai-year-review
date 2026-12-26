const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),url=require('node:url');
const {spawn}=require('node:child_process');
const [file,out,mode='full',track,theme='2']=process.argv.slice(2);
let chromium;
for(const name of ['playwright-core','playwright',path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core')]){
 try{chromium=require(name).chromium;break}catch{}
}
if(!chromium)throw Error('需要安装 playwright-core 并提供 Google Chrome，或用 NODE_PATH 指定模块目录');
const browserOpts=process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'};
const fps=30;
(async()=>{
 const b=await chromium.launch({...browserOpts,headless:true});
 const errors=[];
 async function setup(){
  const page=await b.newPage({viewport:mode==='proof'?{width:360,height:640}:{width:1080,height:1920},deviceScaleFactor:1});
  page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https?:/,route=>route.abort());
  await page.goto(url.pathToFileURL(file).href+'#record-'+theme);
  await page.evaluate(()=>document.fonts.ready);
  const c=await page.context().newCDPSession(page);
  return {page,c};
 }
 async function frame(w,time,png=false){
  const data=await w.page.evaluate(async ([ms,png])=>{await window.paintFrame(ms,png);
    if(png && typeof edition==='function' && images.length){
      const rects=window.posterRects;
      if(!rects?.length)throw Error('海报缺少原帧');
      const screen=document.querySelector('#screen'),g=screen.getContext('2d');
      for(const [i,x,y,w,h] of rects){
        const f=images[i],ratio=f.naturalWidth/f.naturalHeight;
        if(w<1||h<1||x<0||y<0||x+w>screen.width||y+h>screen.height||Math.abs(w-h*ratio)>(1+ratio)*.51)throw Error('原帧位置或比例异常');
        const ref=document.createElement('canvas');ref.width=w;ref.height=h;
        const r=ref.getContext('2d',{alpha:false});r.imageSmoothingQuality='high';r.drawImage(f,0,0,w,h);
        const a=r.getImageData(0,0,w,h).data,b=g.getImageData(x,y,w,h).data;
        if(a.some((v,k)=>v!==b[k]))throw Error('作品区域被覆盖或改色');
      }
    }
    return document.querySelector('#screen').toDataURL(png?'image/png':'image/jpeg',.954).split(',')[1]},[time,png]);
  if(errors.length)throw Error(errors.join('\n'));
  return Buffer.from(data,'base64');
 }
 try{
 const hero=await setup(),d=await hero.page.evaluate(()=>window.timeline),duration=d.reduce((a,b)=>a+b,0),offset=mode==='outro'?duration-8000:0,total=['intro','outro'].includes(mode)?8000:duration;
 console.log('seconds',total/1000);
 if(mode==='proof'){
  const moments=[3500,9600,16000,27000,30000,35000,41000,46500,total-1400,total-7100];
  for(let i=0;i<moments.length;i++)fs.writeFileSync(path.join(out,'p'+i+'.jpg'),await frame(hero,Math.min(total-1,moments[i])));
  return
 }
 if(mode!=='video'&&mode!=='intro'&&mode!=='outro')fs.writeFileSync(path.join(out,'Codex-Poster.png'),await frame(hero,total-1550,true));
 if(mode==='poster')return;
 const args=['-hide_banner','-loglevel','error','-nostdin','-n','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0'];
 if(track)args.push('-i',track,'-map','0:v:0','-map','1:a:0','-af','apad,atrim=start='+offset/1000+':duration='+total/1000+',asetpts=PTS-STARTPTS,'+(offset?'afade=t=in:d=0.1,':'')+'afade=t=out:st='+(total/1000-1.2)+':d=1.2','-c:a','aac','-b:a','192k');
 args.push('-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-threads','4','-g','60','-force_key_frames',total>8000?'8,'+(total/1000-8):'0','-preset','veryfast','-crf','18','-movflags','+faststart',path.join(out,'Codex-Review.mp4'));
 const workers=[hero,...await Promise.all([setup(),setup()])];
 const enc=spawn(process.env.FFMPEG||'ffmpeg',args,{stdio:['pipe','ignore','inherit']});
 const ended=new Promise(resolve=>{enc.on('close',code=>resolve(code));enc.on('error',()=>resolve(-1))});
 enc.stdin.on('error',e=>errors.push(e.message));
 const totalFrames=Math.round(total*fps/1000);
 try{
  for(let i=0;i<totalFrames;i+=workers.length){
   const batch=await Promise.all(workers.slice(0,totalFrames-i).map((w,j)=>frame(w,offset+(i+j)*1000/fps)));
   for(const buf of batch){
    if(enc.stdin.destroyed)throw Error('FFmpeg unexpectedly closed');
    if(!enc.stdin.write(buf))await require('events').once(enc.stdin,'drain')
   }
   if(i%150===0)console.log('frames',i,'/',totalFrames,new Date().toLocaleTimeString());
  }
 }finally{enc.stdin.end()}
 if(await ended!==0||errors.length)throw Error('编码失败 '+errors.join(','));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
