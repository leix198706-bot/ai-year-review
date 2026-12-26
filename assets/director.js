const prepared=Promise.all([...images,...extraFrames.flat()].map(o=>o.decode()));
function scene(ctx,id,j,t,poster=false){
 const old=c;c=ctx;seed=873;
 save(()=>{
  c.setTransform(c.canvas.width/540,0,0,c.canvas.height/960,0,0);
  const key=chapters[j][1];
  if(key==='cover')opening.draw(id,t);
  else if(key==='end')ending.draw(id,t);
  else if(key==='platforms')platformPage(id,t);
  else if(key==='days')headline(id,1,t);
  else edition(id,j,t,poster);
 });c=old
}
const layers=[document.createElement('canvas'),document.createElement('canvas')];
function paint(canvas,id,sec,poster=false){
 const ctx=canvas.getContext('2d',{alpha:false}),j=poster?chapters.length-2:Math.min(chapters.length-1,floor(sec/5)),t=poster?3.1:sec-j*5,dur=j===chapters.length-1?ending.durations[id]:[.84,.86,.92,1,.68,.85,.8,1,.73,.93][id];
 if(!poster&&sec>=4.82&&sec<5.74){
  for(let k=0;k<2;k++){
   const a=layers[k];if(a.width!==canvas.width||a.height!==canvas.height){a.width=canvas.width;a.height=canvas.height}
   scene(a.getContext('2d'),id,k,k?sec-4.66:sec)
  }
  const old=c;c=ctx;seed=329;
  save(()=>{c.setTransform(canvas.width/540,0,0,canvas.height/960,0,0);opening.reveal(id,layers[0],layers[1],step(sec,4.82,5.74))});c=old;return
 }
 if(!poster&&j===1){scene(ctx,id,1,t+.34*(1-step(t,3,4.95)));return}
 if(poster||j===0||t>=dur){scene(ctx,id,j,t,poster);return}
 for(let k=0;k<2;k++){let a=layers[k];if(a.width!==canvas.width){a.width=canvas.width;a.height=canvas.height}scene(a.getContext('2d'),id,j-1+k,k?t:4.999)}
 let [a,b]=layers,old=c;c=ctx;seed=329;
 save(()=>{c.setTransform(canvas.width/540,0,0,canvas.height/960,0,0);transition(id,a,b,t/dur)});c=old
}
function transition(id,a,b,q){
 let p=ease(q,0,1),m=sin(PI*p),[bg,fg,ink]=palette[id];
 const put=(img,x=0,y=0,w=540,h=960)=>c.drawImage(img,x,y,w,h);
 fill(bg);put(a);
 if(id===0){
  const x=540*(1-p);put(b);clip(0,0,x,960,()=>put(a));
  let w=131*m;poly([x,0,x-w,69*m,x-w,960-m*53,x,960],'#c79460');
  poly([x,0,x-w,69*m,x-30*m,505,x,960],'#fff3d7');line(x,0,x,960,'#4a250b80',2*m+.1)
 }else if(id===1){
  const y=960*(1-p);put(a,0,-960*p);put(b,0,y);
  box(0,y-19*m,540,38*m,ink);for(let x=16;x<540;x+=36)circle(x,y,6*m,bg)
 }else if(id===2){
  for(let k=0;k<12;k++){let x=k*45,u=ease(q,k*.027,.68+k*.027);
   clip(x,0,45.2,960,()=>{put(b);let s=abs(cos(u*PI));if(u<.5)put(a);box(x+22.5*(1-s),0,45*s,960,'#baeaff'+Math.floor(sin(PI*u)*171).toString(16).padStart(2,'0'));opacity(sin(PI*u),()=>box(x,0,2,960,ink))})
  }
 }else if(id===3){
  let d=1200*p-120;
  save(()=>{c.beginPath();c.moveTo(0,-1);for(let x=0;x<547;x+=3)c.lineTo(x,d+50*sin(x*.023)+rand()*42);c.lineTo(549,-1);c.clip();put(b)});
  opacity(m*.44,()=>{for(let k=0;k<118;k++){let x=rand()*540;circle(x,d+50*sin(x*.023)+rand()*41,rand()*18,fg)}})
 }else if(id===4){
  for(let l=0;l<24;l++)for(let n=0;n<14;n++){
   let r=rand()*.33+l*.017,x=n*40,y=l*40;
   if(q>r+.10)clip(x,y,41,41,()=>put(b));else if(q>r)box(x,y,40,40,ink)
  }
 }else if(id===5){
  put(a,0,-960*p);put(b,0,960-960*p);box(0,960-960*p-12*m,540,24*m,'#130e08');
  opacity(m,()=>{glow(490-512*p,480,736,'#fff1bc','#dc451220');box(0,0,540,960,'#d06e2633')})
 }else if(id===6){
  const x=p*540;clip(0,0,x,960,()=>put(b));opacity(m,()=>{line(x,0,x,960,ink,3);plus(x,480,42,ink,2);for(let y=0;y<961;y+=22)line(x,y,x+14,y,ink)})
 }else if(id===7){
  put(b);for(let k of [-1,1]){let x=270+k*270*p;clip(k===1?x:0,0,270*(1-p),960,()=>put(a,k*p*270,0));opacity(m,()=>{box(x-6,0,12,960,ink);for(let y=0;y<960;y+=65)at(x,y,.785,1,()=>box(-11,-11,22,22,bg))})}
 }else if(id===8){
  for(let k=0;k<4;k++){let u=ease(q,k*.077,.76+k*.077),x=540*u*(k%2?-1:1);clip(0,k*240,540,241,()=>{put(a,x);put(b,x+(k%2?540:-540));box((k%2?540:0)+x-14*m,0,28*m,960,ink)})}
 }else{
  let r=648*p;circle(270,480,r+32*m,'#70e4ff');save(()=>{c.beginPath();c.arc(270,480,r,0,TAU);c.clip();put(b)});
  for(let k=0;k<67;k++){let ang=k*5.44;line(270+cos(ang)*r,480+sin(ang)*r,270+cos(ang)*(r+136*m),480+sin(ang)*(r+136*m),'#dffeff88',1)}
 }
}
