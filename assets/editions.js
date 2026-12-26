const extraFrames=report.works.map(w=>(w.stills||[]).map(s=>{const q=new Image();q.src=s;return q}));
const edition=(()=>{
const works=report.works,n=works.length,first=0,lead=camper?works.indexOf(camper):min(1,n-1),last=n-1;
const tag=i=>works[i]?.short||'',month=i=>works[i]?.month+'月',two=i=>String(i).padStart(2,'0');
const mo=report.months.map(a=>a[0]),qty=report.months.map(a=>a[1]),count=mo.length;
const peak=max(...qty),best=qty.indexOf(peak),pm=mo[best],pct=+(100*peak/(report.total||N)).toFixed(1);
const div=peak>=1e12?1e12:peak>=1e8?1e8:peak>=1e4?1e4:1,mu=number(peak)[1],val=qty.map(q=>q/div),pv=number(peak)[0],peakLine=pm+' 月  /  '+pv+' '+mu+' Token';
const idx=Array.from({length:n},(_,k)=>k),order=[...new Set([lead,last,first,...idx])].filter(i=>i>=0&&i<n);
const stats=amt+' '+measure,scope=labels+'  ·  '+stamp+'  ·  '+scopeNote;
const cnMonth=i=>['','一','二','三','四','五','六','七','八','九','十','十一','十二'][i]+'月';
const dayPeak=!report.total?'首个活跃日 '+report.start:report.peak.slice(5).replace('-','.')+'  单日峰值约 '+number(report.peakValue).join('')+' Token';
const red='#ab3626',black='#213932',silk='#f9efdb',serif='Baskerville,"Songti SC",serif';
const shortDate=(report.first?.date||report.start).slice(5).replace('-','.');
const fmt=v=>!report.total?String(v):v>=1000?String(round(v)):v>0&&v<.05?'<0.1':v.toFixed(1);
function fit(o,x,y,w,h){
 const m=min(w/o.width,h/o.height),a=o.width*m,b=o.height*m;
 return [x+(w-a)/2,y+(h-b)/2,a,b]
}
function original(o,x,y,w,h){
 let r=c.getTransform().a, v=fit(o,x,y,w,h);
 save(()=>{c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.filter='none';c.shadowColor='transparent';c.globalAlpha=1;
 c.drawImage(o,...v.map(a=>round(a*r)/r))})
}
let mounts=[];
function mount(i,x,y,w,h){
 if(!images[i])return;
 const [X,Y,W,H]=fit(images[i],x,y,w,h),r=c.canvas.width/540;
 mounts.push([i,...[X,Y,W,H].map(v=>round(v*r))]);
}
function printOriginals(){
 window.posterRects=mounts;
 for(let [i,x,y,w,h] of mounts){
 const a=document.createElement('canvas');a.width=w;a.height=h;
 const g=a.getContext('2d',{alpha:false});g.imageSmoothingQuality='high';g.drawImage(images[i],0,0,w,h);
 c.putImageData(g.getImageData(0,0,w,h),x,y)
 }
}
function inkpaper(){fill(grad(0,960,'#faf5e9','#eae0c7','#f8f3e3'));for(let i=0;i<750;i++){let x=rand()*540,y=rand()*960;line(x,y,x+rand()*6,y-3,'#93652211',.8)}}
const center=(s,x,y,h,col,font=CN,b=600,mw=480)=>txt(s,x,y,h,col,font,b,'center',mw);
function vtext(s,x,y,h,col=black,f=kai,gap=1.12){[...s].forEach((z,i)=>center(z,x,y+h*(.85+i*gap),h,col,f,600,h*1.14))}
function printSeal(x,y,s='岁记',size=27){at(x,y,-.04,size/27,()=>{stroke(-14,-3,28,52,red,2);box(-12,-1,24,48,red);vtext(s,0,1,21,silk,song,1.05)})}
function birds(x,y,t){for(let j=0;j<4;j++)at(x+j*28+17*t,y-9*sin(j*2)-4*t,-.13,.63+sin(j*5)*.16,()=>path('M-15 -5Q-10 '+(-8+sin(t*5+j)*6)+' 0 0Q7 '+(-11+sin(t*5+j)*6)+' 18 -5Q7 -2 0 5Q-7 -2 -15 -5',black))}
function tree(x,y,h,col){
 line(x,y+3,x-h*.07,y-h,col,1.2);
 for(let k=0;k<8;k++){let a=x+(rand()-.5)*h*.68,b=y-h*.2-h*.74*rand();
 line(x,y-2,a,b,col,.49);for(let j=0;j<6;j++)circle(a+rand()*9-4,b+rand()*4-2,rand()*2,col)}
}
function ridge(t){
 inkpaper();const baseline=689,dx=440/max(1,count-1),X=k=>count===1?270:49+k*dx,ys=qty.map(v=>baseline-345*v/peak);
 circle(403,244,49,'#ce5131de');birds(236,308,t);
 txt(cnMonth(pm)+'登顶',39,111,68,black,kai);txt(cnMonth(mo[0])+' — '+cnMonth(mo.at(-1))+'  ·  每月用量（'+mu+' Token）',43,158,21,black,song);
 printSeal(489,52,'月记');vtext(cnMonth(pm)+'最高',483,150,23,red);
 txt(pv,36,275,121,black,serif,400,'left',221);txt(mu,272,271,43,black,kai);
 // A measured mountain contour. At every marked month it hits the actual value.
 const land=plate('real-peaks',540,960,()=>{
 for(let k=0;k<3;k++){
  const h0=[530,579,638][k],g=grad(h0-130,210,'#406b6733','#46615600');
  for(let x=0;x<540;x+=.5){let y=h0+42*cos(x*.024+k*1.3)+22*sin(x*.047+k)+9*sin(x*.125)+rand()*3;box(x,y,.5,200,g)}
 }
 let ys2=[],jitter=0;
 for(let x=0;x<540;x+=.5){
 let a=(x-49)/dx,i=clamp(floor(a),0,max(0,count-2)),q=cl(a-i);jitter=jitter*.94+rand()*4-2;
 let h=mix(ys[i],ys[i+1]??ys[i],q)+sin(q*PI)*(jitter+8*cos(13*q+i)+11*sin(q*8)+5);
 if(x<49)h+=.45*(49-x);if(x>489)h+=1.83*(x-489);
 h=max(ys[best],min(baseline,h));ys2.push(h);
 let g=grad(h,baseline-h+12,'#224340d9','#52797289','#a3aa8500');box(x,h,.53,baseline-h+12,g);
 for(let a=0;a<5;a++){let b=h+rand()**3*(baseline-h);box(x,b,.7,rand()*min(37,baseline-b),'#12352d55')}
 if(rand()<.093&&baseline-h>40)tree(x,h+7,rand()*15+4,'#19382fc0')
 }
 for(let k=0;k<4000;k++){let x=floor(rand()*1078),h=ys2[x],y=h+(baseline-h)*rand()**2;line(x/2,y,x/2+rand()*7,y-1,'#fff2dd42',.6)}
 },2);
 clip(0,0,540*out(t,0,1.86),960,()=>c.drawImage(land,0,0,540,960));
 line(34,baseline,507,baseline,'#263e3890');
 for(let i=0;i<count;i++){
 let x=X(i),y=ys[i],col=i===best?red:black;
 opacity(out(t,.17+i*.104,.67+i*.115),()=>{
 if(y<659){save(()=>{c.setLineDash([3,5]);line(x,y,x,baseline,'#64362969')})}
 circle(x,y,6,silk);circle(x,y,4,col);
 const dx=0;
 let yy=y-15;
 if(i!==best){c.font='600 18px '+serif;c.textAlign='center';c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#f8ebd5';c.strokeText(fmt(val[i]),x+dx,yy)}
 center(i===best?cnMonth(pm):fmt(val[i]),x+dx,yy,i===best?18:18,col,i===best?kai:serif,600,51)
 });center(String(mo[i]).padStart(2,'0'),x,718,17,col,mono,500);
 }
 txt('单位  ·  '+mu+' Token',36,758,16,black,song);
 line(38,796,502,796,'#203d3480');txt('这一峰，占了总用量的 '+pct+'%。',37,854,27,black,kai,600,'left',462);
 txt(dayPeak,38,902,21,black,song);
 dust(.068)
}
function clamp(v,a,b){return min(b,max(v,a))}
const night='#161333',pu='#443586',am='#ffc842',cream='#fff1bc',sea='#41e4ba',coral='#ff674d';
function px(s,x,y,h,k=cream,w=460){center(s,x+2,y+4,h,night,mono,900,w);center(s,x,y,h,k,mono,900,w)}
function pb(x,y,w,h,k){box(round(x/3)*3,round(y/3)*3,round(w/3)*3,round(h/3)*3,k)}
function panel(x,y,w,h,k,edge=night,s=5){
 const f=(x,y,w,h,a)=>{box(x+s,y,w-2*s,h,a);box(x,y+s,w,h-2*s,a)};
 f(x-s,y-s,w+2*s,h+2*s,edge);f(x,y,w,h,k)
}
function sky(t){
 fill(grad(0,960,'#1e194b','#5947ba','#fa7a7e','#ffd071'));
 for(let j=0;j<106;j++){let x=rand()*540,y=rand()*890;pb(x,y,3,3,cream);if(sin(3*t+j)>.87){pb(x-6,y,15,3,cream);pb(x,y-6,3,15,cream)}}
}
function clouds(t){
 for(let k=0;k<5;k++){let x=(k*311+13*t)%736-156,y=170+k*154;pb(x,y,144,9,'#ffd1ab');pb(x+21,y-12,99,15,'#ffd1ab');pb(x+45,y-27,36,18,'#ffd1ab')}
}
function badge(x,y,s,color=am){
 at(x,y,0,s,()=>{
 for(let j=0;j<5;j++){c.rotate(TAU/5);poly([-10,2,0,-26,10,2],color)}circle(0,0,13,color)
 })
}
function camperSprite(x,y,z,t){
 at(x,y,0,z,()=>{
 const p=(x,y,w,h,k)=>box(x*3,y*3,w*3,h*3,k);
 p(-30,-16,50,33,night);p(-28,-18,47,4,night);p(14,-14,10,25,night);p(20,-9,7,25,night);p(27,-2,4,18,night);
 p(-28,-14,46,28,cream);p(-26,-16,44,2,cream);p(18,-12,4,25,cream);p(20,-7,5,20,cream);p(23,1,6,13,cream);
 p(-28,6,56,6,coral);p(-26,6,55,2,'#ffab5d');
 for(let x of [-24,12]){p(x,-10,12,12,night);p(x+2,-8,8,8,'#57cbd1');p(x+2,-8,3,8,'#dcfff4');p(x+4,-7,3,3,'#dcfff4')}
 p(-8,-10,15,24,night);p(-6,-8,11,21,'#f7a953');p(-4,-7,7,10,night);p(-4,-5,7,6,'#fffaaf');p(0,6,3,2,night);
 p(27,5,2,4,am);p(-30,5,3,3,'#fa4e45');p(-26,-21,13,4,night);p(-24,-20,9,2,cream);p(-10,-21,15,4,night);p(-8,-20,11,2,cream);
 for(let a of [-18,18]){p(a-7,10,14,10,night);p(a-5,8,10,14,night);p(a-4,11,8,8,'#7558bc');p(a-2,13,4,4,cream);p(a+round(3*cos(t*9)),15+round(3*sin(t*9)),2,2,cream)}
 })
}
function pine(x,y,k){at(x,y,0,k,()=>{box(-3,-8,6,17,'#562d48');for(let n=0;n<4;n++){pb(-8-3*n,-36+n*7,16+6*n,8,night);pb(-5-3*n,-36+n*7,10+6*n,5,'#26b982')}})}
function world(t){
 fill(grad(0,960,'#100e39','#29295d','#19466a','#332365'));
 for(let j=0;j<190;j++){let x=rand()*550,y=196+rand()*630;pb(x,y,12,3,'#90b5e03f');pb(x+3,y-3,6,3,'#90b5e03f')}
 px('WORLD   '+year+'    /    '+two(mo[0])+' — '+two(mo.at(-1)),270,65,19,sea);
 center(cnMonth(pm)+'，用量登顶',270,126,43,cream,CN,900);
 px(pv+' '+mu+' TOKEN',270,190,47,am);
 let route=mo.map((m,j)=>[99+171*(floor(j/3)%2?2-j%3:j%3),(count>9?296:300)+(count>9?134:189)*floor(j/3)]);
 for(let j=1;j<count;j++){
 let [x0,y0]=route[j-1],[x,y]=route[j];
 for(let r=0;r<18;r++){let X=mix(x0,x,r/18),Y=mix(y0,y,r/18);pb(X-9,Y-9,18,18,night);pb(X-6,Y-6,12,12,'#c19b69');if(r%2===0)pb(X-3,Y-3,6,6,am)}
 }
 route.forEach(([x,y],j)=>{
 let ht=[pu,'#8a573d','#553989'][j%3],p=out(t,.035*j,.42+.07*j);
 at(x,y+(1-p)*80,0,.74+.26*p,()=>{
 if(j===best)glow(0,0,107,'#ffdb434b','#ffde0000');
 const col=j===best?am:['#63d7ac','#83bd60','#6fddba'][j%3];
 for(let l=0;l<6;l++){let w=60-l*8;box(-w-4,14+l*8,2*w+8,12,night);box(-w,14+l*8,2*w,9,ht);for(let k=0;k<3;k++)pb((rand()-.5)*(2*w-10),15+l*8,6,6,'#140b3655')}
 panel(-66,-15,132,33,col,night);box(-60,-1,120,5,'#16133347');box(-36,16,6,8,col);box(28,16,9,14,col);
 if(j!==best){pine(-38,-18,.65);pine(36,-14,.84);let h=9+qty[j]/peak*57;pb(-15,-19-h,30,h+9,night);pb(-12,-16-h,24,h,'#ff9964');pb(-12,-16-h,24,6,am);pb(-6,-11-h,6,6,cream)}
 else{pb(-45,-88,6,72,night);pb(-42,-87,41,21,coral);pb(-42,-85,22,3,cream);if(camper)camperSprite(7,-35+2*sin(t*5),.47,t);else badge(10,-47+3*sin(t*5),1)}
 panel(-40,7,80,27,night,night,2);px(mo[j]+'月',0,30,19,j===best?am:cream);
 panel(-32,59,64,32,night,night,1);px(fmt(val[j]),0,83,21,j===best?am:cream,60);
 });
 });
 panel(35,809,470,97,night,'#9676d6',4);
 badge(78,856,.89);txt(pm+' 月占总用量 '+pct+'%',121,852,24,cream);txt('关卡下方数字为当月用量，单位为'+mu+' Token',120,885,16,sea,CN,500,'left',374)
}
const dark='#151314',gold='#ffb35b',paper='#fae6b7',amber='#ff6a2d';
function frameText(s,x,y,h,col=gold,align='left',w=470){txt(s,x,y,h,col,mono,500,align,w)}
function reel(t){
 fill(grad(0,960,'#2c1c17','#151416','#39221c'));glow(497,155,256,'#fa421425','#d0390a00');
 frameText('C O D E X   /   '+year,34,61,16);
 frameText(two(count)+'   FRAMES',504,61,14,gold,'right');
 txt('月度底片索引',32,140,56,paper,song,800);line(36,166,505,166,'#ffd38393');
 for(let l=0;l<Math.ceil(count/3);l++){
 const k=out(t,l*.18,.84+l*.18);
 at(270+(1-k)*610*(l===1?-1:1),(count>9?253:277)+l*(count>9?146:182),[-.041,.043,-.052][l]%1||.013,count>9?.84:1,()=>{
 save(()=>{c.shadowColor='#080402ab';c.shadowBlur=16;c.shadowOffsetY=9;box(-327,-78,654,164,'#0e0b0a')});
 for(let j=0;j<33;j++)for(let y of [-69,67]){c.beginPath();c.roundRect(-302+j*19,y,12,9,2);c.fillStyle='#b99a70';c.fill()}
 for(let n=0;n<3;n++){
  let j=3*l+n,x=-241+n*164,h=j===best;if(j>=count)continue;
  box(x,-51,152,108,h?'#572819':'#2c2422');
  let col=h?'#ffcf80':'#f4c491';
  stroke(x,-51,152,108,h?amber:'#635046',1.4);
  frameText('NO.'+String(j+1).padStart(2,'0'),x+140,-31,12,col,'right');
  txt(mo[j]+'月',x+10,-23,21,col,song);
  let arr=report.track[j];
  arr.forEach((v,z)=>{let ht=(2+v*32)*k;box(x+11+z*4.4,45-ht,2.8,ht,h?amber:'#bc764b')});
  txt(fmt(val[j]),x+9,17,40,h?'#fff3c7':paper,serif,500);if(h)save(()=>{
    c.beginPath();c.ellipse(x+76,3,87,72,-.16,0,TAU);c.strokeStyle='#ff703a';c.lineWidth=3.2;c.stroke();c.beginPath();c.ellipse(x+76,1,84,71,-.22,-1,3.97);c.strokeStyle='#f04d23';c.lineWidth=1.7;c.stroke()
  })
 }
 });
 }
 txt(pm+' 月，这一格最亮。',29,814,46,paper,song,800,'left',490);
 txt(pv+' '+mu+' Token，占总用量 '+pct+'%。',32,863,24,gold,song,500);
 line(34,891,505,891,'#e2b581aa');frameText('每格为当月用量（'+mu+' Token）  /  细线为每日记录',32,923,16,paper,'left',477);
 dust(.135,14*floor(t*16))
}
function theatre(t,i){
 const w=works[i],seq=extraFrames[i],intro=w.text.indexOf('”');
 fill(grad(0,960,'#110e10','#421c19','#150f12'));
 const redwood='#913325';
 const u=out(t,.05,1.46);
 glow(270,183,410,'#fc6b2d77','#34181700');
 save(()=>{c.shadowColor='#f78e27b3';c.shadowBlur=25;box(62,60,416,177,'#ffbc65')});
 stroke(69,68,402,159,dark,4);box(78,79,384,136,'#ffebbf');
 for(let x=89;x<=451;x+=18)for(let y of [71,223])circle(x,y,4,'#fff5c3');
 center(month(i)+'专场   /   '+w.kind,270,122,19,'#85371c',song);
 center(w.name,270,178,39,'#491913',song,900,361);
 for(let k=0;k<4;k++){let y=261+k*12;line(24,y,516,y,k%2===0?'#f0b15e':'#64321c',k%2===0?2:4)}
 box(28,303,484,339,'#0e0b0b');
 save(()=>{
  c.shadowColor='#ffc366';c.shadowBlur=15;box(46,326,448,290,'#ffeed7')
 });
 clip(46,326,448,290,()=>{
 box(46,326,448,290,'#fffdf8');
 });
 // The screens are real excerpts. The translucent beam and curtains are separate moving layers.
 opacity(.09+.024*sin(t*34),()=>poly([47,326,493,326,493,613,291,912,255,913,47,615],'#ffce94'));
 for(let k=0;k<2;k++)save(()=>{
 if(k){c.translate(540,0);c.scale(-1,1)}
 let w=271-249*u;
 save(()=>{
  c.beginPath();c.moveTo(0,2);c.lineTo(80,0);c.bezierCurveTo(72,191,w+16,285,w,336);c.quadraticCurveTo(w*.65,630,w+31,735);c.lineTo(0,745);c.closePath();c.clip();
  for(let j=0;j<19;j++){let x=j*20-5;let g=c.createLinearGradient(x,0,x+21,0);g.addColorStop(0,'#320709');g.addColorStop(.5,'#a32921');g.addColorStop(1,'#4d0909');box(x,0,22,765,g)}
 });line(0,526,w,519,gold,5);
 });
 box(0,643,540,89,'#140e0eff');line(13,647,527,647,'#dcb27466',1.6);
 for(let row=0;row<3;row++)for(let j=-1;j<10;j++){
 let x=60*j+row%2*30-30,y=713+row*42-9*cos(j*1.2);
 c.beginPath();c.roundRect(x,y,63,70,[28,28,8,8]);c.fillStyle=grad(y,50,['#9d3329','#74221d','#511616'][row],'#170b0f');c.fill();c.lineWidth=2;c.strokeStyle='#341010';c.stroke()
 }
 box(0,818,540,142,grad(818,102,'#180b0e00','#100a0b'));
 center(intro>0?w.text.slice(0,intro+1):lines(w.text,19)[0],270,681,24,paper,song,600,493);
 center(intro>0?w.text.slice(intro+1):lines(w.text,19).slice(1).join(''),270,871,25,paper,song,700,473);
 frameText(owner+'  /  作品原帧   •   '+year+'.'+two(w.month),270,919,16,gold,'center');
 dust(.067,round(t*16)*31);if(u>.96)original((t<2.48?seq[0]:t>3.82?seq[1]:null)||images[i],49,329,442,284)
}
const slots=[
 [[0,46,128,320,180],[1,147,390,352,198],[last,42,619,195,190]],
 [[1,78,207,384,216],[last,47,608,117,114],[0,204,638,136,76.5],[2,366,638,136,76.5]],
 [[0,46,162,448,252],[1,70,518,400,225]]
];
function placeOriginals(j){slots[j].forEach(s=>mount(...s))}
// Each swatch represents an average border colour. Dabs of that colour
// fade into the paper outside the rectangular print; no image is extended.
function tones([k,x,y,w],radius){
 const f=images[k],h=w*f.naturalHeight/f.naturalWidth;
 const sw=document.createElement('canvas');sw.width=32;sw.height=24;
 const g=sw.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(f,0,0,32,24);
 const d=g.getImageData(0,0,32,24).data;
 function dab(i,j){
  let off=(32*j+i)*4, rgb=Array.from(d.slice(off,off+3)).join(',');
  glow(x+i*w/31,y+j*h/23,radius,'rgba('+rgb+',.22)','rgba('+rgb+',0)')
 }
 for(let i=0;i<32;i++){dab(i,0);dab(i,23)}
 for(let j=1;j<23;j++){dab(0,j);dab(31,j)}
}
// Pigment sits on the paper only. The original stills go on last.
function pigment(x,y,w,h,a,b,r){
 at(x,y,r,1,()=>{
 for(let j=0;j<36;j++){
  let l=[-w*.46,0],dy=rand()*12-6;
  for(let i=0;i<=40;i++){
   let v=i/40;
   l.push((v-.5)*w+rand()*17,dy-h*(.34+.24*rand())*(1-v**6)+rand()*6)
  }
  for(let i=40;i>=0;i--){
   let v=i/40;
   l.push((v-.5)*w+rand()*16,dy+h*(.36+.29*rand())*(1-v**9))
  }
  opacity(.025+rand()*.05,()=>poly(l,j%3?a:b))
 }
 for(let j=0;j<550;j++){
  let u=rand(),v=(rand()-.5)*h*(1.3-u**4),p=(u-.5)*w;
  opacity(rand()*.26,()=>line(p,v,p+rand()*50,v+rand()*3,b,rand()*1.35))
 }
 for(let j=0;j<65;j++)opacity(.31*rand(),()=>circle(w*(rand()-.48),h*(rand()-.47)*1.55,rand()**5*4,b))
 })
}
function hanging(t){
 const ink='#162f35',light='#607073';
 fill(grad(0,960,'#faf5e9','#fcfaf4','#fff','#fff','#f7f6eb','#fbf6e9'));
 pigment(154,214,468,197,'#a3acb0','#616d78',-.122)
 pigment(138,211,464,160,'#39485b','#1b242f',-.06)
 glow(55,215,168,'#16212eef','#15243600')
 pigment(111,711,350,147,'#bfe6e8','#6aafbf',-.13)
 pigment(113,729,333,142,'#e2f4f1','#acd4d2',-.08)
 for(let j=0;j<160;j++){
  let x=rand()*550,y=rand()*960;
  line(x,y,x+rand()*12,y+rand()*10,'#9463310c',.75)
 }
 tones(slots[0][0],23);tones(slots[0][2],23);
 box(129,365,400,245,grad(365,245,'#ffffff00','#ffffff','#fff','#fff','#fff','#ffffff00'))
 dust(.025)
 box(33,41,4,23,red);txt(yrCN,48,61,20,red,kai);
 txt(owner+'  ·  岁末选集',356,61,20,ink,song,600,'right',225)
 line(404,38,404,338,'#977e5245',.8);
 vtext('纸上光阴',462,38,61,ink,kai,1.07);printSeal(462,317,'岁记',24)
 txt(cnMonth(works[0].month),46,350,19,red,kai);line(102,342,152,342,'#9a8877',.75);
 txt(tag(0),365,351,24,ink,song,600,'right',225)
 vtext(cnMonth(works[1].month),49,408,19,red,kai);line(49,465,49,553,'#9a8877',.7)
 vtext(tag(1),95,387,min(25,201/tag(1).length),ink,song,1.055)
 txt(cnMonth(works[last].month),291,663,19,red,kai);line(371,656,493,656,'#9a8877',.8)
 txt(tag(last).split(' · ')[0],288,717,37,ink,kai,600,'left',209);txt(tag(last).split(' · ').slice(1).join(' '),291,762,28,ink,song,600,'left',201)
 line(33,845,507,845,'#89784b99',.9);
 center(stats+'   ·   '+N+' 天有记录   ·   最长连续 '+S+' 天',270,885,20,ink,song,600,475)
 center(scope,270,926,14,light,song,600,467);placeOriginals(0)
}
function win(t){
 const deep='#201b42',rim='#524478',shell='#ffdc85',milk='#fff5d5';
 fill(grad(0,960,'#28215f','#8366e7','#bd9bf7','#6b51bb','#36276d'));
 for(let j=0;j<148;j++){
  let x=rand()*540,y=rand()*805;
  if(y<112&&x>110&&x<430||y>552&&y<607)continue;
  pb(x,y,3,3,milk);if(j%6===0){pb(x-6,y,15,3,milk);pb(x,y-6,3,15,milk)}
 }
 for(let i of [0,1])at(i*540,i?255:376,0,1,()=>{c.scale(i?-1:1,1);pb(-10,0,145,15,'#fee0ce');pb(0,-14,93,19,'#fee0ce');pb(-3,-25,33,30,'#fee0ce')})
 center(year.split('').join(' ')+'    /    '+owner,270,39,18,'#baeef6',mono,700)
 px('年度通关存档',270,99,49,am);badge(73,80,1.05);badge(467,80,1.05)
 panel(41,142,458,399,'#ba704b',deep,7);panel(41,135,458,391,shell,deep,6)
 box(47,135,446,6,'#fff7cf');box(41,141,6,374,'#fff2ba')
 panel(59,156,422,286,rim,deep,4)
 box(65,162,410,5,'#736294')
 for(let j=0;j<3;j++){
 let x=80+j*24;pb(x,178,6,12,coral);pb(x+10,178,6,12,coral);pb(x-2,181,21,6,coral);pb(x+4,187,9,6,coral);pb(x+7,193,3,3,coral)}
 txt('P1     •     '+year,460,193,16,milk,mono,800,'right')
 panel(76,205,388,220,'#fff',night,5)
 panel(63,473,66,21,night,night,3);panel(86,451,21,66,night,night,3)
 box(65,476,62,5,rim);box(88,454,17,5,rim);box(89,460,5,19,rim)
 box(91,478,11,11,'#40345b')
 for(let [x,y,col,a] of [[408,494,coral,'B'],[455,475,sea,'A']]){
 panel(x-15,y-13,30,30,'#433256',night,4);panel(x-15,y-18,30,30,col,night,4);box(x-10,y-17,20,4,'#ffffff90');center(a,x,y+4,21,night,mono,900)}
 center(tag(1),263,486,24,night,CN,800,224)
 for(let x of [229,274])panel(x,500,27,5,'#625582',deep,2)
 center('已解锁作品',270,582,21,milk,CN,700);for(let x of [37,350])for(let i=0;i<13;i++)box(x+i*12,572,7,3,'#ebd9ff')
 for(let [x,y,col,label] of [[32,600,sea,tag(last)],[195,600,'#ada9ff',tag(0)],[357,600,'#ffbba0',tag(2)]]){
 panel(x,y+5,154,160,rim,deep,4);panel(x,y,154,160,col,deep,4)
 box(x+5,y,144,4,'#ffffff88')
 if(x!==32){for(let z=0;z<4;z++)box(x+13+z*10,y+13,6,12,deep);box(x+66,y+16,76,5,deep)}
 center(label,x+77,747,16,deep,CN,800,144)
 }
 panel(40,602,131,125,'#f2ffff',deep,2);panel(201,633,142,86,'#353757',deep,2);panel(363,633,142,86,'white',deep,2)
 box(0,790,540,170,deep);for(let i=0;i<30;i++)box(i*18,786,9,5,'#c9adff')
 ;[amt,N,S].forEach((a,i)=>{let x=[101,279,442][i];center(a,x,850,40,i?milk:am,mono,900,145);center([measure,'天有记录','最长连续天数'][i],x,884,18,sea,CN,700)})
 center(scope,270,933,14,'#e5dcff',CN,500,496);placeOriginals(1)
}
function cinema(t){
 const blue='#152635',pale='#fff1d6',rust='#ae4f2e',brass='#efba78';
 fill(grad(0,474,'#0f1f2a','#344355','#283441','#12222d'))
 glow(430,196,260,'#95aac43a','#50587900')
 for(let x of [13,511])for(let i=0;i<16;i++){let y=24+i*28;box(x,y,15,10,'#0d1723');box(x,y+10,15,1,'#647482')}
 txt(owner+'    /    '+year,46,45,17,brass,mono,600);txt('DOUBLE BILL',494,45,18,brass,mono,600,'right')
 line(46,61,494,61,'#c29466',.75)
 center('年度双片放映',270,137,68,pale,song,800,453);
 tones(slots[2][0],14)
 txt('01   '+month(0),46,451,19,brass,mono,600);txt(tag(0),494,451,24,pale,song,700,'right',305)
 box(0,475,540,320,grad(475,320,'#fbefdb','#fff','#fff','#fff','#fff','#fff','#fff','#fff','#fff2dd'))
 for(let j=0;j<45;j++)circle(6+j*12,475,3,blue)
 for(let x of [22,518]){line(x,496,x,771,'#a9734d69',.9);for(let i=0;i<10;i++)box(x-6,518+22*i,12,8,'#e2c6a34d')}
 center('◆    M A T I N É E     /     0 2    ◆',270,509,13,rust,mono,600)
 txt('02   '+month(1),46,773,19,rust,mono,600);txt(tag(1),494,773,24,blue,song,700,'right',305)
 box(0,795,540,165,'#f2dbb7');for(let j=0;j<47;j++)line(12*j,795,12*j+7,795,'#997454',1)
 for(let x of [0,540])circle(x,795,11,blue)
 for(let x of [207,352])line(x,820,x,894,'#9e664d70',1);
 ;[amt,N,S].forEach((a,i)=>{let x=[114,278,429][i];center(a,x,859,54,blue,serif,700,159);center([measure,'天有记录','最长连续天数'][i],x,888,18,rust,song,700)})
 line(33,906,507,906,'#9e664d88',1)
 center(scope,270,936,14,blue,CN,500,484);dust(.023);placeOriginals(2)
}
// Seven print layouts in addition to the scroll, arcade cabinet and double bill.
function leaf(x,y,w,h,p='#fffaf0'){
 save(()=>{c.shadowColor='#49251542';c.shadowBlur=19;c.shadowOffsetY=9;box(x,y,w,h,p)})
 poly([x+w-27,y,x+w,y,x+w,y+27],'#e1cba7');poly([x+w-27,y,x+w-27,y+27,x+w,y+27],'#f1e0c0')
}
function cutout(x,y,r,col,bg,t){
 at(x,y,t,1,()=>{for(let k=0;k<12;k++){c.rotate(PI/6);poly([0,-r, .18*r,-.6*r,0,-.25*r,-.18*r,-.6*r],col);circle(0,-.66*r,.052*r,bg)}
 circle(0,0,r*.26,col);circle(0,0,r*.13,bg)})
}
function ticket(x,y,w,h,fg,bg){
 box(x,y,w,h,fg);
 for(let i=8;i<w;i+=15)for(let z of [y,y+h])circle(x+i,z,3.5,bg)
}
function starfield(t){
 fill(grad(0,960,'#020511','#091930','#1b3254','#081127'));
 for(let i=0;i<360;i++){let x=rand()*540,y=rand()*960,r=.2+rand()*1.25;circle(x,y,r,'#d6efffa0');if(i%49===0)star(x,y,4+sin(i+t*3)*2,'#eafaff')}
 glow(535,439,368,'#666ffc37','#314ea400');glow(3,800,310,'#57e0ff29','#314ea400')
}
function prism(x,y,w,h,k){
 save(()=>{c.translate(x,y);c.rotate(k);
 box(0,0,w,h,grad(0,h,'#d5d9ff64','#6279ae0d','#a079ff19','#ffd6a64d'));
 stroke(0,0,w,h,'#bfd0ff95',1.1);line(0,h,w,h,'#ffad62',2.5);line(w,0,w,h,'#fff9',2);star(w,h,6,'#fff')})
}
function dimension(x,y,w,h,col){
 stroke(x,y,w,h,col);
 for(let X of [x,x+w])for(let Y of [y,y+h])plus(X,Y,9,col,1.4);
 for(let i=10;i<w;i+=10)line(x+i,y-4,x+i,y-(i%50?7:12),col)
}
function barcode(x,y,w,h,col){for(let a=0;a<w-5;){let z=1+floor(rand()*4);box(x+a,y,z,h,col);a+=z+2+floor(rand()*2)}}
function poster(id){
 mounts=[];
 let [bg,fg,acc,F,M]=palette[id],i=lead,b=order[1],d=order[2],photo=mount;
 const label=(s,x,y,h=19,col=fg,w=420,font=F)=>txt(s,x,y,h,col,font,650,'left',w);
 const right=(s,x,y,h,col=fg,w=300,f=F)=>txt(s,x,y,h,col,f,650,'right',w);
 const sign=title,log=active+'   ·   '+span;
 if(!n){
  if(report.platforms.length>1||!report.total){platformPage(id,4.5);return}
  paperField(id,1);mid(sign,100,26,fg,F);mid(stats,330,73,fg,M);mid(log,414,28,fg,F);mid(dayPeak,578,28,fg,F);mid(peakLine,661,34,acc,F);mid(scope,905,14,fg);return
 }
 if(id===3&&n<3){
  inkpaper();pigment(193,396,467,223,'#98b2a6','#557477',-.17);vtext('纸上光阴',457,63,52,black,kai);
  label(yrCN+'    '+owner,41,92,25,black,345,kai);printSeal(456,347,'岁记');
  photo(first,38,134,349,345);label(tag(first),42,523,25,black,350,kai);
  if(n===2){photo(last,203,555,295,205);vtext(tag(last),118,546,min(25,193/tag(last).length),black,kai)}
  center(stats,270,819,40,black,song);center(log,270,878,23,black,song);center(scope,270,921,14,black,song)
 }else if(id===4&&n<4){
  sky(0);px('年度通关存档',270,102,50,am);panel(38,153,464,416,am,night,6);panel(63,180,414,303,night,pu,6);
  photo(i,70,187,400,289);center(tag(i),270,534,26,night,CN,800,388);badge(71,524,.65,coral);
  if(n===1){px(sign,270,683,31,cream);for(let z=0;z<3;z++)badge(222+48*z,741,.72)}
  else {order.slice(1).forEach((m,k)=>{let x=n===2?165:43+244*k;panel(x,594,211,156,night,sea,4);photo(m,x+6,600,199,112);center(tag(m),x+105,741,17,cream,CN,600,194)});center(sign,270,787,17,cream)}
  box(0,803,540,157,night);px(stats,270,853,40,am);center(log,270,893,21,sea);center(scope,270,934,14,cream)
 }else if(id===5&&n===1){
  paperField(id,0);center(sign,270,94,22,gold,song);center('年度放映',270,218,76,paper,song);ticket(40,277,460,375,'#fff9ee',bg);
  photo(i,51,294,438,291);center(tag(i),270,628,30,bg,song,750,398);center(stats,270,770,63,gold,serif);
  center(log,270,838,23,paper,song);center(scope,270,914,14,paper,CN,500,460)
 }else if(id===3)hanging(0);
 else if(id===4&&n>=4)win(0);
 else if(id===5&&n>=2)cinema(0);
 else if(id===0){
  fill(grad(0,960,'#ead5b5','#fff5da','#96b391'));
  for(let j=0;j<5;j++){let y=480+85*j;poly([0,y-67,119,y+36,258,y-50,441,y+44,540,y-91,540,960,0,960],['#c2c796','#9caf7b','#619169','#29634e','#143f35'][j])}
  leaf(32,36,466,469);label('一页，折成一年',58,127,52,fg,385,song);label(sign,61,79,19,acc,341);
  box(52,154,426,292,'#fff');photo(i,53,155,424,290);label(month(i)+'    '+tag(i),56,479,23,fg,399)
  if(b!=null){leaf(251,529,232,260);photo(b,266,542,201,196);center(tag(b),368,769,19,fg,song,600,204)}
  label(amt,31,636,78,'#112f28',201,serif);label(measure,41,676,26,bg,172);label(active,39,732,22,bg,180);label(span,39,770,22,bg,185);
  poly([41,855,203,797,162,876,127,848],'#fff6df');poly([127,848,203,797,115,873],'#c48343');poly([41,855,203,797,96,844],'#d5532f')
  right('岁 末 折 页',486,860,23,bg);center(scope,270,927,14,bg,CN);dust(.055)
 }else if(id===1){
  fill(bg);for(let x of [14,526])for(let y=14;y<960;y+=25)circle(x,y,5,fg);
  label('印 刷 特 刊',39,54,22);right(sign,497,54,19);box(39,68,461,8,fg)
  label(amt,31,202,154,acc,332,M);right(measure,496,151,30,fg,125);right('年度用量',496,197,27,fg,118)
  box(39,219,461,52,fg);label('出  版  目  录',54,254,24,bg);right((b==null?'01':'02')+'   /   作品选录',481,253,21,bg);
  ticket(39,278,461,326,'#fff',bg);photo(i,50,292,438,257);
  label('01',53,586,30,acc,68,M);label(tag(i),111,584,24,fg,368)
  if(b!=null){box(39,614,198,199,'#fff');photo(b,44,619,188,189);label('02',254,659,45,acc,90,M);label(tag(b),255,697,23,fg,236)}
  barcode(257,737,232,55,fg);box(39,831,461,54,acc);center(log,270,867,24,'white',CN,700,421);center(scope,270,925,14,fg)
 }else if(id===2){
  fill(grad(0,960,'#080915','#181934','#0c0a13'));glow(338,477,344,'#976bd849','#00000000');
  for(let k=0;k<17;k++)prism(36+k*12,211-k*1.6,298,228,-.155+.011*k);
  center('L I G H T    A R C H I V E    /    '+year,270,57,15,acc,mono,500);center('光里留下的作品',270,133,46,fg,CN,300);
  prism(54,205,432,294,0);photo(first,63,216,414,238);center(tag(0),270,484,23,fg);
  const alt=i===0?b:i;
  if(alt!=null){prism(161,523,351,241,0);photo(alt,170,533,333,187);center(tag(alt),337,751,19,fg,CN,500,319)}
  vtext(owner.slice(0,6),75,538,28,acc,song,1.23);line(43,800,500,800,'#ffb76374');label(stats,41,866,46,fg,253,serif);right(active,497,843,21,acc);right(span,497,877,21);center(scope,270,928,14,'#c5c7de')
 }else if(id===6){
  paperField(id,2);label('年度图纸',39,99,60);right(year+'   /   A–01',495,67,20,acc,220,mono);right(owner,495,104,21,fg,177)
  const top=last;dimension(44,156,339,331,fg);photo(top,47,159,333,325);
  vtext(tag(top).replace(/ /g,''),452,159,min(30,275/tag(top).length),fg,CN);label('FIG. 01',413,485,16,acc,100,mono)
  const alt=order.find(k=>k!==top)
  if(alt!=null){dimension(139,543,350,199,fg);photo(alt,142,546,344,193);label('FIG. 02',38,568,16,acc,95,mono);vtext(tag(alt),79,589,min(19,143/tag(alt).length),fg,CN)}
  box(31,784,477,96,fg);label(stats,45,846,43,bg,263,M);line(311,785,311,880,bg,2);right(active,493,825,20,bg,171);right(span,493,859,20,bg,171);
  center(scope,270,911,13,fg,CN,500,471)
 }else if(id===7){
  fill('#861321');for(let r=300;r>0;r-=11)circle(270,371,r,r%2?'#ab1e29':'#c43725');
  for(let x of [44,496])for(let y of [45,745])cutout(x,y,45,acc,bg,0)
  center('灯下看这一年',270,99,51,fg,song,800,364);center(sign,270,146,21,acc,song)
  circle(270,375,219,acc);circle(270,375,213,'#fff9eb');for(let j=0;j<24;j++)at(270,375,TAU*j/24,1,()=>poly([-10,-209,0,-201,10,-209],bg))
  photo(i,97,263,346,222);center(tag(i),270,529,22,bg,song,600,233)
  if(b!=null){box(56,605,175,174,acc);box(61,610,165,164,fg);photo(b,64,613,159,158);label(tag(b),251,693,22,fg,219);label(cnMonth(works[b].month)+'手记',252,647,19,acc,208)}
  center(stats,270,842,48,acc,song);center(log,270,888,24,fg,song);center(scope,270,931,14,fg);dust(.055)
 }else if(id===8){
  fill('#fff');box(0,0,540,159,acc);label(year,18,133,145,'#fff',313,sans);right(owner,510,56,23,'#fff',150);right('作品选',510,127,44,'#fff',161)
  photo(i,22,177,496,279);label('01',26,493,23,acc,64,sans);label(tag(i),91,493,26,fg,421);box(25,513,489,4,fg);
  circle(138,652,111,acc);center(amt,138,660,67,'white',sans,800,198);center(measure,138,699,23,'white',CN,600,163)
  if(b!=null){photo(b,289,536,221,216);right('02   '+tag(b),512,788,19,fg,243)}
  box(25,810,489,5,fg);label(active,25,873,32,fg,210);right(span,512,873,32,fg,257);label(scope,27,931,15,fg,487)
 }else if(id===9){
  starfield(3);const top=last,alt=order.find(k=>k!==top);
  label(year+'     /     '+owner,38,62,19,acc,450,mono);label(works[top].name.match(/故乡|家乡/)?'从这里，望回家乡':'今年的航行记录',34,133,49,fg,468);
  for(let r of [197,210,219])arc(270,385,r,0,TAU,'#7ad7ff89',1);
  for(let j=0;j<84;j++)at(270,385,j*TAU/84,1,()=>line(0,201,0,j%7?205:217,acc,1.5));
  star(408,226,12,'white');circle(270,385,193,'#eefaff');photo(top,135,250,270,270);
  center(tag(top),270,632,24,fg,CN,500,431);
  if(alt!=null){prism(36,669,233,162,0);photo(alt,41,674,223,124);center(tag(alt),152,820,17,acc,CN,500,218)}
  right(amt,498,713,61,fg,200,sans);right(measure,497,747,22,acc);right(active,497,793,21);right(span,497,829,21);
  line(36,876,500,876,'#8ad6fc69');center(scope,270,922,14,acc)
 }else{
  paperField(id,1);mid(sign,98,30,fg,F);mid(tag(i),196,43,acc,F);photo(i,45,235,450,393);mid(stats,743,56,fg,M);mid(log,817,24,fg,F);mid(scope,910,14,fg)
 }
 printOriginals()
}
function charts(id,t){
 if(id===3)return ridge(t);
 if(id===4)return world(t);
 if(id===5)return reel(t);
 let [bg,fg,acc,F,M]=palette[id],P=out(t,.2,2),peakText=pv+' '+mu+' Token';
 const row=(fn)=>mo.forEach((m,k)=>fn(m,k,val[k]/val[best]*out(t,.28+.082*k,1.5+.082*k),k===best?acc:fg));
 paperField(id,t);
 if(id===0){
  mid('翻开每月的用量',118,43,fg,song);mid(peakLine,184,38,acc,serif);
  const dx=448/count;
  for(let z=3;z>=0;z--)poly([0,507+z*46,109,406+z*58,299,512+z*38,460,359+z*55,540,411+z*55,540,720,0,720],['#c8cfa7','#eecdaa','#dec29f','#f2dbaf'][z])
  circle(122+17*sin(t),316,57,'#ec9752')
  row((m,k,u,col)=>{let x=46+(k+.5)*dx,h=u*356+9,w=dx*.59;
   poly([x-w,714,x,714-h,x,714],col);poly([x+w,714,x,714-h,x,714],k===best?'#ee7853':'#51916e');
   center(fmt(val[k]),x,690-h,17,fg,serif,700,dx-4);center(two(m),x,747,18,fg,mono,600,dx-4)})
  mid('纸峰高度代表月用量  /  '+mu+' Token',807,19,fg,song)
 }else if(id===1){
  txt('用 量 清 单',44,98,61,fg,CN,900);txt('NO. '+two(pm),493,98,24,acc,mono,700,'right',149);
  box(40,122,455,100,fg);mid(peakText,198,66,bg,M,600,427);
  const step=527/count;
  row((m,k,u,col)=>{let y=261+k*step;txt(two(m)+'月',44,y+19,22,col,mono,700);for(let z=0;z<u*60;z++)box(120+z*4.65,y,3,min(28,step*.6),col);txt(fmt(val[k]),486,y+22,28,col,M,700,'right',75)});
  box(42,793,452,4,fg);mid(pm+' 月占总用量 '+pct+'%    /    单位 '+mu+' Token',841,22,acc)
 }else if(id===2){
  fill('#080b16');glow(275,486,363,'#44376d','#0c0e1d00')
  mid('每月的光谱',101,41,fg,F,300);mid(peakLine,183,50,acc,sans,300)
  let dx=424/count;
  row((m,k,u,col)=>{let x=58+dx*k,h=346*u+17,y=654-h;
   prism(x,y,dx*.82,h,-.015);if(k===best)glow(x+dx/2,y,99,'#ffbd8461','#ff8c2000');star(x+dx*.46,y+3*sin(t*2+k),7,col)
   center(fmt(val[k]),x+dx*.44,y-17,17,col,sans,400,dx-1);center(two(m),x+dx*.44,691,18,col,mono,500)})
  line(44,651,494,651,acc,1);mid('最高的光片占 '+pct+'%  ·  '+mu+' Token',797,21,fg,F,400)
 }else if(id===6){
  txt('月度立面图',41,106,51,fg);mid(peakLine,209,59,acc,M);dimension(48,278,444,423,fg);
  let dx=416/count;
  row((m,k,u,col)=>{let w=dx*.67,h=330*u+5,x=63+(k+.5)*dx-w/2,y=697-h;
   stroke(x,y,w,h,col,1.5);poly([x,y,x+8,y-12,x+w+8,y-12,x+w,y],col);path('M'+(x+w+8)+' '+(y-12)+'v'+h+'l-8 12',null,col,1.5);
   for(let z=0;z<h-14;z+=14)line(x,y+z,x+w,y+z+14,col,.8);
   center(fmt(val[k]),x+w/2,y-21,16,col,mono,500,dx-1);center(two(m),x+w/2,735,17,col,mono,600)})
  mid('立面高度按月用量绘制   /   '+mu+' Token',814,21,fg)
 }else if(id===7){
  mid('哪盏灯最亮',119,49,fg,F);mid(peakLine,205,48,acc,F)
  const cols=Math.ceil(count/2);
  row((m,k,u,col)=>{const x=34+469*(.5+k%cols)/cols,y=369+floor(k/cols)*255;
   at(x,y,sin(t*1.7+k)*.079,1,()=>{
    line(0,-119,0,-37,acc);let h=24+39*u;
    glow(0,0,63,'#ffd56c70','#ffbd4100');save(()=>{c.scale(1,h/34);circle(0,0,34,k===best?'#fff6b6':'#f48d40');for(let z of [.36,.72]){c.beginPath();c.ellipse(0,0,34*z,34,0,0,TAU);c.strokeStyle='#a81f29';c.stroke()}})
    box(-11,-h-5,22,6,acc);box(-11,h,22,6,acc);line(0,h,0,h+17,acc,3);center(two(m)+'月',0,6,17,bg,CN,700);center(fmt(val[k]),0,99,22,fg,serif,700)
   })})
  mid('灯身随用量增长   /   '+mu+' Token',815,20,fg,F)
 }else if(id===8){
  txt(two(pm),14,247,247,acc,sans,850,'left',290);txt('月最高',510,129,46,fg,CN,800,'right',198);txt(peakText,510,222,38,fg,CN,800,'right',195)
  let sorted=mo.map((m,i)=>i).sort((a,b)=>qty[b]-qty[a]);
  sorted.forEach((k,j)=>{let h=503/count,y=297+j*h,w=319*qty[k]/peak*out(t,.08*j,1.27+.08*j),col=j?fg:acc;
   txt(two(mo[k]),31,y+24,25,col,sans,800);box(90,y,w,h*.57,col);txt(fmt(val[k]),506,y+24,26,col,sans,700,'right',90)})
  mid('按用量降序排列    /    '+mu+' Token',837,20,fg)
 }else{
  starfield(t);mid('月度轨道',107,41,fg,CN,300);mid(peakLine,188,49,acc,sans,400);
  glow(270,500,139,'#fbb377aa','#ffa25700');circle(270,500,42,'#ffdfa3')
  row((m,k,u,col)=>{let a=-1.57+TAU*k/count,r=100+64*u;
   let x=270+r*cos(a),y=500+r*sin(a);
   line(270+47*cos(a),500+47*sin(a),x,y,'#dfedff52');circle(x,y,6+u*12,k===best?'#ffba76':acc);arc(x,y,13+u*12,t+k,t+k+4,fg,1.2);
   x=270+222*cos(a);y=500+222*sin(a);center(m+'月',x,y-6,16,fg);center(fmt(val[k]),x,y+19,18,acc,mono,500,60)})
  mid('用量越高，离中心越远  /  '+mu+' Token',820,20,fg,CN,400)
 }
 if(id===0)box(0,855,540,75,bg);mid(dayPeak,id===6?876:id===7?873:895,19,fg,F,500,434);
 if(id===0||id===7)dust(.049)
}
function work(id,t,i){
 let [bg,fg,acc,F,M]=palette[id],w=works[i],o=images[i],z=out(t,.2,1.47),a=two(i+1),info=month(i)+'  /  '+w.kind,body=lines(w.text,18);
 function copy(y,x=270,width=445,h=24,col=fg){body.forEach((s,k)=>opacity(out(t,.55+k*.14,1.4+k*.14),()=>center(s,x,y+36*k,h,col,F,550,width)))}
 function draw(x,y,w,h){original(o,x,y,w,h)}
 if(id===5)return theatre(t,i);
 paperField(id,t);
 if(id===0){
  leaf(28,55,484,767,'#fffdf3');txt(info,58,125,24,acc,F);txt(a,465,137,65,acc,serif,600,'right')
  mid(w.name,212,46,fg,F,700,425);line(57,243,481,243,'#dabd87');
  const y=277+55*(1-z);box(42,y,456,345,i===0?'#253143':'#fff');draw(52,y,436,345);
  line(48,y+350,492,y+350,'#d8be87');
  copy(688);at(103+t*69,870+18*cos(t*1.6),-.17,.81,()=>{poly([-66,-12,62,-8,-15,23,-6,0],acc);poly([-66,-12,62,-8,-8,1],fg)})
  mid(title,927,18,fg,song)
 }else if(id===1){
  txt('VOL. '+a,43,155,116,acc,M,500,'left',304);txt(info,487,150,23,fg,F,700,'right',124)
  box(39,183,462,73,fg);mid(w.name,234,36,bg,CN,900,433);
  ticket(36,272,468,368,'white',bg);draw(46,286,448,338)
  for(let j=0;j<38;j++)box(42+(j*12+t*22)%450,654,6,10,acc)
  copy(728);barcode(47,852,158,44,fg);txt(owner,489,889,24,fg,F,700,'right',237)
 }else if(id===2){
  fill(grad(0,960,'#070812','#1d2241','#090914'));glow(206,506,333,'#818bd57c','#38488800');
  mid('ARCHIVE    /    '+a,88,19,acc,mono,400);mid(w.name,190,43,fg,F,300);mid(info,244,23,acc,CN,400);
  for(let j=5;j>0;j--)prism(63+5*j,326-10*j,395,303,.02*j+.024*sin(t+j));
  prism(49,323,442,344,0);draw(57,331,426,328);star(54+431*(sin(t*1.32)+1)/2,665,13,'white');
  copy(749);mid(owner,914,18,acc,F,400)
 }else if(id===3){
  inkpaper();circle(78,108,44,red);birds(108,130,t);vtext(w.short,463,52,min(37,308/w.short.length),black,kai,1.08)
  vtext(cnMonth(w.month)+'手记',388,71,22,red,song);printSeal(390,221,w.kind.slice(0,2),25);
  const a=lines(w.text,11);if(w.text.includes('”')){const split=w.text.indexOf('”')+1;a.splice(0,a.length,...lines(w.text.slice(0,split),9),w.text.slice(split))}
  a.slice(0,2).forEach((s,k)=>txt(s,33+14*k,247+54*k,30,black,kai,600,'left',313))
  pigment(189,819,487,113,'#c3d4cc','#54877f',-.11);
  const l=43,r=57+439*z;
  box(l,376,r-l,356,'#d8c39a');box(l,395,r-l,319,'#fff');clip(l,395,r-l,319,()=>draw(56,398,427,313))
  for(let x of [l,r]){box(x-7,354,14,400,black);box(x-11,373,22,358,'#bc9261');box(x-6,373,7,358,'#ead4a2')}
  lines(a.slice(2).join(''),19).forEach((s,k)=>mid(s,804+35*k,23,black,kai,600,468));mid(title,922,17,black,song)
 }else if(id===4){
  sky(t);clouds(t);panel(27,32,486,54,night,'#8055b8');px(info+'   /   图鉴 '+a,165,67,20,cream,245);for(let k=0;k<3;k++)badge(386+39*k,58,.61)
  px('ITEM GET !',270,172,61,am);glow(270,430,280,'#ffe681dd','#ffe68100');
  for(let j=0;j<26;j++){let r=193+(t*43+j*54)%96;pb(270+r*cos(j*2.6),376+r*sin(j*2.6)*.7,6,6,cream)}
  panel(129,543,282,69,'#ad4049');pb(127,544,282,15,am);pb(131,593,279,9,'#ed7732');for(let x of [148,377])pb(x,546,15,65,am);panel(246,551,47,45,am);pb(265,567,12,18,night)
  let Y=221+98*(1-z)+6*sin(t*3);panel(60,Y,420,287,i===0?'#303a48':'#fff',night,7);draw(65,Y+4,410,279)
  panel(29,646,482,267,night,'#ffdc86');txt(w.name,52,705,31,am,CN,900,'left',430)
  for(let x=52;x<486;x+=15)pb(x,729,9,3,'#8f77b5');copy(778,270,433,23,cream);txt(owner,51,897,16,sea)
 }else if(id===6){
  txt('A–'+a,45,130,85,acc,mono);txt(info,484,118,24,fg,CN,500,'right',221);line(34,161,503,161,fg)
  mid(w.name,232,39,fg,F,600,444);dimension(54,293,432,345,fg);draw(60,299,420,333)
  let x=55+430*(.5-.5*cos(t*1.86));plus(x,277,10,acc,2);plus(x,655,10,acc,2)
  stroke(33,698,474,209,fg);line(33,752,507,752,fg);txt('图注  /  '+owner,50,734,20,acc,F);copy(798,270,433,23)
 }else if(id===7){
  for(let x of [82,457])cutout(x,99,47,acc,bg,t*.17);
  mid(info,111,24,fg,song);mid(w.name,212,41,fg,song,800,466);
  circle(270,477,242,acc);circle(270,477,234,'#fff9ed');
  for(let j=0;j<24;j++)at(270,477,t*.09+TAU*j/24,1,()=>poly([-12,-230,0,-215,12,-230],bg))
  draw(98,350,344,254);copy(776);mid(title,923,18,fg,song)
 }else if(id===8){
  fill('white');txt(a,14,198,210,fg,sans,850,'left',276);circle(414,116,88+4*sin(t*2),acc);center(info,414,124,22,'white',F,700,161)
  box(28,232,484,6,fg);txt(w.name,25,308,47,fg,F,850,'left',489);
  draw(27,343,486,348);box(26,720,487,3,fg);body.forEach((s,k)=>txt(s,27,777+33*k,24,fg,CN,500,'left',484));box(0,898,540,62,acc);txt(title,27,939,22,'white')
 }else{
  starfield(t);mid('LOG    /    '+a+'    ·    '+info,85,19,acc,mono,400);mid(w.name,167,42,fg,F,400);
  for(let j=0;j<3;j++){let r=222+12*j;arc(270,462,r,0,TAU,'#6ae6ff75',1);let q=t*.43+j*2.1;star(270+cos(q)*r,462+sin(q)*r,8,acc)}
  circle(270,462,212,'#effaff');draw(100,344,340,236);copy(777);mid(title,916,17,acc,mono,400)
 }
}
function keepsake(id,t){
 const [bg,fg,acc,F,M]=palette[id],q=out(t,.06,1.65);
 const day=report.streakStart.slice(5).replace('-','.')+' — '+report.streakEnd.slice(5).replace('-','.');
 const summary=active+'   /   '+span,detail=labels+'  ·  '+scopeNote;
 const date='AI 年度清单   /   截至 '+stamp;
 const mark=(s,x,y,h,col=fg,w=458,font=F)=>center(s,x,y,h,col,font,650,w);
 const pairs=[report.total?[amt,measure]:[report.months.length,'个月有记录'],[N,'天有记录'],[S,'最长连续天数']];
 const each=fn=>pairs.forEach(([a,b],k)=>opacity(out(t,.12+.26*k,1.18+.26*k),()=>fn(a,b,k)))
 paperField(id,t)
 if(id===0){
  mark(title,270,108,26);mark('把日子折进纸里',270,185,46);
  each((a,b,k)=>at(257+(k%2?26:-12),339+166*k,.055*cos(k*3+t*.59),1,()=>{
   leaf(-199,-68,398,146);mark(a,-80,28,78,acc,193,serif);mark(b,99,14,22,fg,163)
  }));dust(.05)
 }else if(id===1){
  ticket(37,40,458,781,'white',bg);mark('年  度  结  算  单',270,132,42);mark(title,270,183,20,acc)
  each((a,b,k)=>{let y=241+k*145;for(let x=60;x<476;x+=14)box(x,y,8,2,fg);txt(b,65,y+89,25,fg,CN,700,'left',164);txt(a,465,y+103,83,acc,M,600,'right',224)})
  barcode(78,686,384,72,fg);line(61,719,477,719,acc,2+sin(t*4))
 }else if(id===2){
  fill('#080914');glow(270,453,319,'#42406d','#12112300');mark('年度光谱',270,112,39);
  each((a,b,k)=>{let x=[191,348,188][k],y=270+205*k;for(let j=4;j>=0;j--)prism(x-132+j*8,y-88-j*7,262,179,.058*cos(j+t));mark(a,x,y+10,79,fg,247,sans);mark(b,x,y+60,22,acc,234)})
 }else if(id===3){
  inkpaper();circle(93,168,56,red);birds(169,173,t);vtext('岁末小记',455,73,47,fg,kai);
  pigment(169,714,541,147,'#89aba5','#407068',-.18)
  each((a,b,k)=>{let x=331-115*k,y=238+k*73;mark(a,x,y+76,62,fg,114,serif);vtext(b.replace(' Token',''),x,y+112,25,red,kai);if(!k)mark(report.total?'Token':'',x,y+178,21,fg,73,serif)})
  printSeal(461,350,'岁记');dust(.05)
 }else if(id===4){
  sky(t);clouds(t);px('HIGH SCORE',270,135,61,am)
  each((a,b,k)=>{let x=[270,111,429][k],y=[365,490,572][k];panel(x-75,y,150,790-y,[am,sea,'#f78878'][k]);
   px(a,x,y-49,46,cream,147);center(b,x,y+54,19,night,CN,800,137);badge(x,y-148+5*sin(k+t*3),1.23)
  });panel(21,812,498,116,night,night)
 }else if(id===5){
  fill('#241819');mark('片尾字幕',270,114,46,paper);
  each((a,b,k)=>{const y=242+206*k;
   box(0,y-74,540,186,'#120e0f');for(let x=0;x<561;x+=21)for(let dy of [-66,91])lozenge(x-t*14%21,y+dy,12,10,2,paper);
   mark(a,270,y+23,77,paper,391,serif);mark(b,270,y+67,22,gold)
  });dust(.075)
 }else if(id===6){
  mark(title,270,106,26);
  each((a,b,k)=>{let r=196-k*49;arc(270,392,r,-PI/2,-PI/2+q*TAU*[1,N/(new Date(+year,1,29).getMonth()===1?366:365),S/N][k],k===2?acc:fg,5);plus(270,392,12,acc);let x=111+k*158;dimension(x-74,661,148,127,fg);mark(a,x,720,42,acc,129,mono);mark(b,x,763,18,fg,135)})
  mark('用量总计   /   活跃日占全年   /   连续日占活跃日',270,626,16)
 }else if(id===7){
  mark(title,270,114,26);circle(270,403,223,acc);circle(270,403,213,fg);for(let j=0;j<20;j++)at(270,403,.07*t+TAU*j/20,1,()=>cutout(0,-180,27,bg,fg,t*.16))
  mark(amt,270,421,101,bg,293,song);mark(measure,270,475,24,bg);mark(summary,270,704,28);mark('最长连续记录   '+day,270,764,20,acc)
 }else if(id===8){
  txt(amt,17,247,189,fg,sans,900,'left',495);txt(measure,28,319,41,acc);
  circle(184,568,166*q,acc);mark(N,184,593,115,'white',279,sans);mark('天有记录',184,653,23,'white');
  mark(S,438,581,95,fg,131,sans);mark('最长连续天数',437,626,18,fg,144);box(29,773,485,6,fg)
 }else{
  starfield(t);mark('返航记录',270,108,42);
  for(let r of [162,198,242]){arc(270,424,r,0,TAU,'#70d8fd80',1);let a=t*.48+r;star(270+r*cos(a),424+r*sin(a),10,acc)}
  mark(amt,270,432,95,fg,287,sans);mark(measure,270,487,24,acc);mark(summary,270,756,26)
 }
 if(id===7||id===0)box(0,829,540,92,bg)
 mark(date,270,860,18,fg);mark(detail,270,898,16,fg)
}
function journey(id,t){
 let [bg,fg,acc,F,M]=palette[id],L=report.milestones;
 paperField(id,t);if(id===9)starfield(t);if(id===3)inkpaper();
 const heading=['从第一页开始','年度大事记','光的年轮','时序','任务地图','场记板','施工进度','四时剪影','时间表','飞行航线'][id]
 center(heading,270,117,48,fg,F,700);center(title,270,166,19,acc,F)
 if(id===3){pigment(211,759,622,120,'#b4ccc3','#67908a',-.18);birds(315,113,t)}
 if(id===2){fill('#0c1021');glow(402,607,260,'#413557','#04061300');center(heading,270,117,48,fg,F,700);center(title,270,166,19,acc,F)}
 if(id===2||id===8||id===4||id===9||id===6){
  const marks=L.map((_,k)=>[id===8?144:id===6?50:id===2?460-k*13: k%2?458:79,259+k*172]);
  for(let k=1;k<L.length;k++){let [x,y]=marks[k-1],[u,v]=marks[k],p=out(t,.21*k,1.56+.31*k);
   save(()=>{if(id===4||id===9)c.setLineDash([5,8]);line(x,y,mix(x,u,p),mix(y,v,p),id===8?fg:acc+'91',id===8?5:2)})}
 }
 L.forEach(([a,b,d],k)=>{
  const p=out(t,.17+.3*k,1.03+.3*k),y=227+k*169;
  opacity(p,()=>at(0,y+18*(1-p),0,1,()=>{
   let x=60,w=418;
   if(id===0){x=k%2?110:55;w=358;leaf(x-18,-14,411,147)}
   if(id===1){box(39,-9,457,6,fg);x=44}
   if(id===2){prism(411-13*k,0,81,96,.07*sin(t+k));x=39;w=307;star(460-13*k,32,9,acc)}
   if(id===3){x=56+29*k;w=350;circle(x-24,23,7,acc)}
   if(id===4||id===9){
    let z=k%2?458:79;x=k%2?41:135;w=346;
    if(id===4){panel(x-11,-16,375,144,night,'#947ad5',4);badge(z,31+5*sin(t*3+k),1.04)}
    else{glow(z,32,49,'#c9f4ff','#3683ff00');circle(z,32,13,fg);arc(z,32,26,t,t+4,acc,2);box(x-6,-11,374,131,'#0d2034e6')}
   }
   if(id===5){ticket(42,-8,456,149,'#100b09',bg);x=60}
   if(id===6){x=83;w=399;plus(50,32,11,acc,2);line(78,48,496,48,fg,1.4)}
   if(id===7){box(37,-11,467,144,fg);cutout(81,58,38,bg,fg,t*.22);x=137;w=349}
   if(id===8){x=170;w=331;circle(144,32,10,acc)}
   txt(a,id===8?26:x,32,id===8?22:19,id===7?bg:acc,mono,700,'left',98)
   txt(b,id===8?x:x+108,33,29,id===7?bg:fg,F,750,'left',w-(id===8?0:108));
   lines(d,18).forEach((v,z)=>txt(v,x,79+z*30,21,id===7?bg:fg,F,500,'left',w))
  }))
 })
}
// Each visual system has its own reading order and motion cues.
function notes(id,j,t){
 const [,key]=chapters[j],start=key==='first',feat=!start;
 const [bg,fg,acc,F,M]=palette[id],q=report.first,monthText=q?q.time+'   /   第一问':'最早可查日期';
 const quote=q?.quote||'这一天，留下了第一条记录。',p=out(t,.05,1.23),u=out(t,.35,2.9);
 const sceneName=start?(q?'第一句':'首次记录'):report.feature.label;
 const headline=start?(q?'从一句提问开始':'从这一天开始'):report.feature.headline.join('');
 const heading=start?shortDate:headline;
 const list=start?[]:report.feature.items.map(([x,y],k)=>[two(k+1),x,y]);
 const hTxt=(s,x,y,h,col=fg,w=434,f=F,b=650)=>txt(s,x,y,h,col,f,b,'left',w);
 const cent=(s,x,y,h,col=fg,w=448,f=F,b=650)=>center(s,x,y,h,col,f,b,w);
 const note=title;
 const count=list.length;
 const entries=fn=>list.forEach(([date,name,copy],k)=>{
  let r=out(t,.25+k*.32,1.12+k*.32);
  opacity(r,()=>fn(date,name,copy,k,r))
 });
 function words(s,x,y,w,size,col=fg,cap=19,align='left',font=F){
  lines(s,cap).forEach((v,k)=>txt(v,x,y+k*(size+7),size,col,font,500,align,w))
 }
 function ask(x,y,w,h,col=fg,align='center',font=F){
  const a=lines(quote,11);let left=floor(u*quote.length);
  a.forEach((v,k)=>{if(left>=0)txt(v.slice(0,left)+(left<v.length?'▏':''),x,y+k*h*1.3,h,col,font,650,align,w);left-=v.length})
 }
 paperField(id,t);
 if(id===0){
  fill(grad(0,960,'#f5e5c8','#fff1d7','#c1cd9b'));
  for(let k=0;k<3;k++)poly([0,878+k*34,157,820+k*37,370,893+k*30,540,782+k*66,540,960,0,960],['#819974','#51734e','#1b4d3b'][k])
  for(let k=2;k>=0;k--)at(270,440,(-.044+k*.038)*(1+.14*sin(t)),1,()=>leaf(-227,-379,454,758,['#fff8e6','#f7d8a9','#c29565'][k]));
  cent(sceneName,270,135,22,acc,349);cent(heading,270,start?327:222,start?119:44,fg,399,start?serif:F);
  if(start){cent(monthText,270,400,22,acc);ask(270,535,383,39)}
  else entries((a,b,d,k,r)=>{let y=288+k*(feat?231:130)+23*(1-r);line(81,y,458,y,'#bd9562');poly([70,y,131,y,118,y+40,70,y+40],acc);cent(a,96,y+28,16,'white',48);hTxt(b,147,y+34,28,fg,298);words(d,80,y+72,376,20,fg,18)})
  at(68+t*79,868+cos(t*1.4)*17,-.17,1,()=>{poly([-55,-7,65,-8,-16,26,-14,7],acc);poly([-55,-7,65,-8,-14,7],fg)})
  cent(note,270,933,16,'#fff8dd')
 }else if(id===1){
  hTxt('第 '+two(j+1)+' 号   /   '+sceneName,42,78,22,fg,289);barcode(343,39,147,44,fg)
  box(40,103,454,7,fg);hTxt(heading,35,start?326:229,start?177:59,acc,461,start?M:F,900)
  if(start){
   ticket(36,402,463,343,fg,bg);hTxt(monthText,63,472,22,bg);ask(61,573,414,42,'white','left');box(43,795,451*p,15,acc)
  }else entries((a,b,d,k,r)=>{let y=276+k*(feat?259:145);box(40,y,452*r,4,fg);box(40,y+10,88,44,fg);cent(a,84,y+41,20,bg,83,mono);hTxt(b,145,y+46,32,fg,343,F,900);words(d,45,y+88,437,21,fg,20)})
  hTxt(note,42,895,18,fg,444);for(let k=0;k<45;k++)box((k*14+t*54)%550,931,6,17,bg)
 }else if(id===2){
  fill(grad(0,960,'#090a16','#17243b','#0e0b1c'));glow(417,427,360,'#6f49cd54','#363da000');
  cent('A R C H I V E     '+two(j+1),270,79,18,acc,410,mono,400);cent(heading,270,start?297:181,start?129:46,fg,460,sans,300)
  if(start){
   for(let k=9;k>=0;k--)prism(66+4*k,395-k*7,406,309,k*.02*sin(.62*t));cent(monthText,270,461,20,acc);ask(270,544,369,37)
  }else entries((a,b,d,k,r)=>{let x=41+23*(k%2),y=226+(feat?302:157)*k+(1-r)*61;
   prism(x,y,430,feat?257:143,0);hTxt(a,x+19,y+39,17,acc,84,mono,400);hTxt(b,x+112,y+43,27,fg,301,F,400);words(d,x+20,y+85,387,19,fg,19);star(x+396+26*sin(t*1.6+k),y,7,fg)})
  cent(note,270,917,16,'#c7c9e5')
 }else if(id===3){
  inkpaper();circle(82,116,44,'#bd4029cc');birds(126,111,t);pigment(162,852,518,99,'#c9d5be','#658c80',-.18);
  vtext(start?headline:'作品特写',462,61,44,black,kai);printSeal(461,start?490:314,'手记',26)
  if(start){hTxt(shortDate,35,323,114,black,362,serif,400);hTxt(monthText,47,395,23,red,330,kai);ask(48,531,337,36,black,'left',kai)}
  else{
   hTxt(heading,37,226,35,black,357,kai)
   entries((a,b,d,k,r)=>{const y=298+k*(feat?247:135);hTxt(a,42,y,20,red,89,kai);hTxt(b,145,y,27,black,262,kai);line(41,y+12,40+353*r,y+12,'#898465');words(d,43,y+49,359,20,black,18,'left',song)})
  }
  cent(note,270,927,17,black,457,song);dust(.05)
 }else if(id===4){
  sky(t);clouds(t);panel(27,36,484,54,night,'#8055b8');px('STAGE '+two(j+1)+'  /  '+sceneName,270,72,22,cream)
  px(heading,270,start?292:186,start?123:40,am,465)
  if(start){
   panel(36,397,468,350,night,cream);px(monthText,267,461,22,sea);ask(270,553,422,39);badge(270,805+6*sin(t*4),1.26)
  }else entries((a,b,d,k,r)=>{
   const y=232+k*(feat?294:158)+25*(1-r);
   panel(38,y,465,feat?259:137,night,k%2?sea:cream,4);badge(57,y+25,.45);hTxt(a,80,y+36,17,sea,77,mono);hTxt(b,162,y+40,26,am,323);words(d,57,y+83,421,20,cream,20)
  })
  panel(28,880,484,52,night,night,4);cent(note,270,914,17,sea)
 }else if(id===5){
  fill(grad(0,960,'#24181a','#603329','#171118'));glow(29,483,257,'#fb742431','#fa810000')
  cent('R E E L    '+two(j+1)+'    /    '+sceneName,270,78,19,gold,418,mono,400)
  cent(heading,270,start?304:184,start?131:47,paper,468,serif)
  if(start){
   for(let r of [194,206])arc(270,579,r,0,TAU,'#fad3938e',1.5);
   arc(270,579,196,-PI/2,-PI/2+TAU*(t%3)/3,gold,5);cent(monthText,270,492,22,gold);ask(270,585,368,35,paper);cent('35 MM     /     '+two(floor(t*24)%24),270,843,18,gold,350,mono)
  }else entries((a,b,d,k,r)=>{let y=231+k*(feat?304:154),h=feat?272:144;
   at((1-r)*540*(k%2?1:-1),y,0,1,()=>{box(0,0,540,h,dark);for(let x of [14,507])for(let z=7;z<h-10;z+=23)lozenge(x,z,18,10,2,paper);
    hTxt(a,54,44,18,gold,99,mono);hTxt(b,159,47,28,paper,324,song);words(d,56,88,425,21,paper,20,'left',song)})
  })
  cent(note,270,920,17,paper);dust(.065,floor(t*24)*13)
 }else if(id===6){
  hTxt('A–'+two(j+1)+'     /     '+sceneName,41,86,23,acc,413,mono);line(24,123,517,123,fg);
  hTxt(heading,36,start?325:225,start?146:47,fg,464,start?mono:F,550);
  if(start){
   dimension(52,417,436,324,acc);hTxt(monthText,76,479,23,acc);ask(72,583,392,42,fg,'left');plus(56+425*p,779,12,acc,2)
  }else entries((a,b,d,k,r)=>{let y=291+k*(feat?254:139);dimension(48,y,440,feat?212:118,fg);hTxt(a,63,y+35,18,acc,85,mono);hTxt(b,158,y+39,26,fg,309);words(d,64,y+75,408,19,fg,20);plus(43+438*r,y-9,10,acc,2)})
  line(18,852,522,852,fg);cent(note,270,898,17,fg)
 }else if(id===7){
  for(let x of [91,449])cutout(x,89,45,acc,bg,t*.21);cent(sceneName,270,103,23,acc,247);
  cent(heading,270,start?297:212,start?116:41,fg,464,song);
  if(start){circle(270,575,218,acc);circle(270,575,207,fg);cent(monthText,270,494,22,bg);ask(270,577,370,36,bg);cutout(270,716,36,bg,fg,t*.31)}
  else entries((a,b,d,k,r)=>{let y=259+k*(feat?271:143);box(44,y,452,feat?236:123,fg);for(let x of [44,496])cutout(x,y+62,24,acc,bg,t*.21);
   hTxt(a,69,y+36,18,bg,87,kai);hTxt(b,169,y+39,27,bg,299,song);words(d,73,y+74,394,20,bg,20,'left',song)})
  box(31,853,478,49,bg);cent(note,270,886,17,fg)
 }else if(id===8){
  box(25,42,487,7,fg);hTxt(sceneName,26,99,31,fg,309);txt(year,510,98,37,acc,sans,800,'right')
  hTxt(heading,21,start?347:224,start?197:58,fg,490,start?sans:F,900);
  if(start){box(0,411,540,386,acc);hTxt(monthText,34,496,24,'white');ask(30,609,485,49,'white','left');circle(456,747,28*p,'white')}
  else entries((a,b,d,k,r)=>{let y=282+k*(feat?253:139);box(27,y,487*r,5,fg);hTxt(a,30,y+53,25,acc,113,sans,850);hTxt(b,172,y+53,34,fg,339,F,800);words(d,29,y+91,476,21,fg,22)})
  hTxt(note,28,903,18,fg)
 }else{
  starfield(t);cent('LOG    '+two(j+1)+'    /    '+sceneName,270,86,18,acc,435,mono,400);
  cent(heading,270,start?357:193,start?119:47,fg,468,sans,300);
  if(start){
   for(let k=0;k<3;k++){let r=211+13*k;arc(270,471,r,0,TAU,'#aaddff58',1);star(270+r*cos(t+k),471+r*sin(t+k),6,fg)}
   cent(monthText,270,454,21,acc);ask(270,542,348,32);glow(270,1009,337,'#3170e9','#111e3900')
  }else{
   let h=feat?281:152;line(71,258,71,262+(count-1)*h*p,acc)
   entries((a,b,d,k,r)=>{let y=265+k*h;
    glow(71,y,33,'#c9dcff','#2569ef00');circle(71,y,10,k%2?gold:acc);arc(71,y,19,t,t+4.52,acc,2);
    hTxt(a,112,y+7,18,acc,88,mono);hTxt(b,204,y+10,28,fg,294,F,400);words(d,113,y+57,388,20,fg,18)})
  }
  cent(note,270,914,16,acc)
 }
}
return function edition(id,j,t,print){
 let [,key,i]=chapters[j];
 if(print)return poster(id);
 if(key==="poster")return keepsake(id,t);
 if(key==='milestones')return journey(id,t);
 if(key==='chart')return charts(id,t);
 if(key==='work')return work(id,t,i);
 return notes(id,j,t)
}
})();
