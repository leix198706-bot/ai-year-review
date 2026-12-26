const PI=Math.PI,TAU=PI*2,{sin,cos,pow,abs,round,floor,min,max,sqrt}=Math;
const CN='"PingFang SC","Microsoft Yahei",sans-serif',song='"Songti SC","STSong",serif',kai='"Kaiti SC","STKaiti","Songti SC",serif',sans='"Helvetica Neue",Arial,sans-serif',mono='Menlo,monospace',din='"DIN Condensed",Impact,sans-serif';
let c,cache={},seed=574;
const rand=()=>((seed=seed*16807%2147483647)/2147483647),mix=(a,b,k)=>a+(b-a)*k,cl=a=>min(1,max(0,a)),step=(v,a,b)=>cl((v-a)/(b-a)),ease=(v,a,b)=>.5-.5*cos(PI*step(v,a,b)),out=(v,a,b)=>1-pow(1-step(v,a,b),3);
function save(f){c.save();f();c.restore()}
function at(x,y,r,s,f){save(()=>{c.translate(x,y);c.rotate(r);c.scale(s,s);f()})}
function opacity(a,f){if(a>.001)save(()=>{c.globalAlpha*=cl(a);f()})}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function fill(col){box(0,0,540,960,col)}
function circle(x,y,r,col){if(r<=0)return;c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill()}
function stroke(x,y,w,h,col,l=1){c.strokeStyle=col;c.lineWidth=l;c.strokeRect(x,y,w,h)}
function line(x,y,u,v,col,l=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=l;c.stroke()}
function path(d,f,s,w=1){let p=typeof d==='string'?new Path2D(d):d;if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
function arc(x,y,r,a,b,col,l){let p=new Path2D();p.arc(x,y,r,a,b);path(p,null,col,l)}
function clip(x,y,w,h,f){if(w>0&&h>0)save(()=>{c.beginPath();c.rect(x,y,w,h);c.clip();f()})}
function txt(str,x,y,size,col,font=CN,weight=600,align='left',mw=520){
 c.font=weight+' '+size+'px '+font;c.textAlign=align;c.fillStyle=col;c.fillText(str,x,y,mw)
}
function mid(str,y,size,col,font=CN,weight=600,w=475,x=270){txt(str,x,y,size,col,font,weight,'center',w)}
function grad(y,h,...cols){const g=c.createLinearGradient(0,y,0,y+h);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
function glow(x,y,r,a,b){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);circle(x,y,r,g)}
function plate(id,w,h,f,res=1){
 if(!cache[id]){let sc=seed,old=c,q=document.createElement('canvas');seed=2741+id.length*573;q.width=w*res;q.height=h*res;c=q.getContext('2d');c.scale(res,res);f();c=old;seed=sc;cache[id]=q}
 return cache[id]
}
function dust(n=.09,phase=0){
 const a=plate('noise',314,318,()=>{let d=c.createImageData(314,318);for(let j=0;j<d.data.length;j+=4){d.data[j]=d.data[j+1]=d.data[j+2]=rand()<.5?12:251;d.data[j+3]=rand()*245}c.putImageData(d,0,0)});
 opacity(n,()=>{c.translate(-phase%314,-phase%318);box(0,0,890,1320,c.createPattern(a,'repeat'))})
}
function phase(t){const i=t<3.3?0:t<6.6?1:2,u=t-3.3*i;return [i,u,out(u,.03,.70),1]}
const owner=report.sign||'年度记录',year=String(report.year),days=report.dates.map(x=>x>=report.streakStart&&x<=report.streakEnd?2:1),N=report.days,S=report.streak;
const answer=report.slogan||report.title||['这一年的记录，','留给下一年的你。'];
function number(n){
 const [den,label]=n>=1e12?[1e12,'万亿']:n>=1e8?[1e8,'亿']:n>=10000?[10000,'万']:[1,''];
 return [String(+(n/den).toFixed(1)),label];
}
const [amt,unit]=number(report.total||N),measure=report.total?unit+' Token':'个活跃日',active=N+' 天有记录',span='最长连续 '+S+' 天',title=year+'  /  '+owner,stamp=report.end.replaceAll('-','.');
const stills=report.works.map(w=>w.image);
const nameFor=j=>report.works[j%report.works.length]?.name||'年度档案';
const dayText=String(N),yrCN=year.split('').map(x=>'〇一二三四五六七八九'[x]).join('');
const camper=report.works.find(w=>w.name.includes('房车'));

function lozenge(x,y,w,h,r,b){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=b;c.fill()}
function plus(x,y,h,col,l=1){line(x-h,y,x+h,y,col,l);line(x,y-h,x,y+h,col,l)}
function star(x,y,s,col){at(x,y,0,s,()=>path('M0 -1 Q.05 -.05 .86 0 Q.05 .05 0 1 Q-.05 .05 -.86 0 Q-.05 -.05 0 -1',col))}
function van2(x,y,s,b,w,r,t){
 at(x,y,0,s,()=>{
 path('M-89 0V-89Q-89 -102 -74 -102H44Q86 -102 89 -72V-63H63L83 -32L93 -23V0Z',b,w,3);
 path('M45 -60H57L75 -33H45Z',w);box(-75,-79,64,36,w);box(0,-78,32,69,b,w);stroke(0,-77,32,69,w,3);box(5,-70,22,28,w);
 box(-88,-29,81,7,r);box(36,-28,48,7,r);box(-50,-78,3,40,b);
 for(let j of [-51,59]){circle(j,0,17,w);circle(j,0,9,b);at(j,0,t*11,1,()=>plus(0,0,7,r,3))}
 })
}
function houses(x,y,k,b,w,light){
 at(x,y,0,k,()=>{for(let j=-3;j<=3;j++){
 let h=[46,79,60,97,55,72,41][j+3],x=j*46;box(x-22,-h,46,h,b);stroke(x-22,-h,46,h,w,1);
 path('M'+(x-27)+' '+(-h)+'l27 -19 27 19Z',b,w,1.4);
 for(let a=0;a<2;a++)for(let l=0;l<2;l++)box(x-13+a*17,-h+8+l*13,8,8,light)
 }})
}
function ink(t){
 let [i,u,p,v]=phase(t); const B='#172f30',R='#b83920',W='#f3eedf';
 fill(grad(0,960,'#eee8d7','#fcf9ef','#e1e4d7'));
 circle(118,424-88*out(t,0,2),66,R);
 // Broken ink wash, wet-on-wet outlines and disappearing peaks.
 for(let j=0;j<4;j++){
 let layer=plate('ridge'+j,720,960,()=>{
 const base=[512,529,629,768][j],col=['#88978d','#5e7671','#355554','#162f32'][j],left=j%2===0;
 let v=0,ys=[];
 for(let x=0;x<=720;x++){
 const q=x/720;
 v=v*.972+rand()*6-3;
 let h=base-128*(left?1-q:q)-69*sin(q*9+j*1.9)-33*sin(q*21+j*3.2)+12*cos(q*50)+v;
 if(j===3)h+=190*Math.sin(q*PI);
 ys[x]=h+45*step(x,332,550)*(j<3?1:0);
 }
 let g=grad(base-194,300,col,col+'80',col+'00');
 for(let x=0;x<720;x++){
 let a=ys[x];box(x,a,1,340,g);
 for(let k=0;k<7;k++){let f=rand();box(x,a+f*130,rand()*4,rand()*42,col+'25')}
 if(rand()>.8){
 let h=2+rand()*15;c.globalAlpha=.65;line(x,a+2,x,a-h,col,.85);for(let b=0;b<6;b++)circle(x+rand()*6-3,a-rand()*h,rand()*3,col);c.globalAlpha=1}
 }
 },1.4);
 c.drawImage(layer,-72+sin(t*.29+j)*22-j*3*t,0,720,960)
 }
 // staggered flock and a small ferry
 for(let b=0;b<5;b++)at((138+b*26+19*t)%606-60,415+19*sin(b*2.3)-t*6,-.2,.68+sin(b)*.21,()=>path('M-15 -5 Q-6 '+(-10+sin(t*4+b)*6)+' 0 2 Q4 '+(-9+sin(t*4+b)*5)+' 16 -6 Q4 -3 0 6 Q-6 -2 -15 -5',B));
 for(let k=0;k<97;k++){let x=rand()*560,y=703+rand()*145;line(x,y,x+rand()*50,y-.5,'#36575728',.7)}
 if(i===2)opacity(p,()=>houses(343,715,.64,B,W,R));
 at(130+21*t,774+sin(t*2)*2,0,1,()=>{
 path('M-61 -10 Q0 0 64 -15 L43 -1 L-34 2Z',B);
 path('M-29 -7 Q-22 -36 6 -23 Q16 -18 20 -9Z',B);line(22,-9,30,-48,B,3);circle(31,-53,6,B);
 line(18,-33,60,13,B,2);line(-67,7,43,7,B,.85);line(-51,11,35,11,B,.7)
 });
 at(55,57,0,1,()=>{box(-2,-2,32,72,R);txt(owner[0],2,26,23,W,kai);txt('记',2,58,23,W,kai)});
 txt(yrCN+'  ·  岁末',101,83,19,B,song);
 opacity(v,()=>{
 if(i===0){
  clip(47,112,375*p,185,()=>{txt(amt,51,207,105,B,'Baskerville,'+song,400,'left',287);txt(unit,340,201,40,B,song);txt('T O K E N',59,251,20,B,'Baskerville,serif',400)});
  ;[...'换来了什么？'].forEach((z,j)=>opacity(out(u,.12+j*.068,.68+j*.068),()=>mid(z,136+j*49,46,B,kai,600,60,451)))
 }else if(i===1){
  txt(dayText,55,215,125,B,'Baskerville,serif',400,'left',183);txt('天有记录',250,211,35,B,kai);
  txt(span,60,268,29,R,kai);clip(413,92,60,291*p,()=>[...'日积月累'].forEach((a,j)=>mid(a,148+60*j,48,B,kai,600,60,444)));
 }else{
  answer.forEach((a,j)=>clip(37,130+j*68,480*out(u,j*.18,.92+j*.18),67,()=>txt(a,50,183+j*68,47,B,kai,600,'left',460)));
 }
 });
 opacity(.78,()=>{let s=i===1?N:0;for(let j=0;j<s*ease(u,.18,1.7);j++){let x=50+j%61*7.5,y=866+floor(j/61)*9;circle(x,y,2.7,days[j]===2?R:B)}});
 if(i!==1){txt(owner,49,895,22,B,kai);txt('年 度 手 卷',483,895,18,B,song,400,'right')}
 dust(.095)
}

const glyphs=['01110100011001110101110011000101110','00100011000010000100001000010001110','01110100010000100010001000100011111','11110000010000101110000010000111110','00010001100101010010111110001000010','11111100001111000001000011000101110','00110010001000011110100011000101110','11111000010001000100010000100001000','01110100011000101110100011000101110','01110100011000101111000010001001100'];
function pixel(t){
 let [i,u,p,v]=phase(t),D='#211946',W='#fff2c1',Y='#ffda43',R='#ff665a',G='#36eabd';
 const b=(x,y,w,h,col)=>box(round(x)*3,round(y)*3,w*3,h*3,col);
 fill(grad(0,770,'#25255e','#6856b8','#ee7d95','#ffa06c','#ffde7d'));
 for(let j=0;j<42;j++){let x=rand()*174,y=rand()*165,a=sin(t*3+j);b(x,y,1,1,W);if(a>.86){b(x-1,y,3,1,W);b(x,y-1,1,3,W)}}
 let sun=203-19*ease(t,0,2.5);
 for(let j=-39;j<39;j++){let w=round(sqrt(1521-j*j));if(j>2&&j%6<2)continue;b(90-w,sun+j,w*2,1,j<0?W:Y)}
 for(let j=0;j<6;j++){let x=(34*j+24-t*4+253)%253-55,y=147+j*9;b(x,y,50,2,W);b(x+7,y-2,28,2,W);b(x+14,y-5,12,4,W)}
 for(let l=0;l<3;l++)for(let j=0;j<=180;j++){let y=round(213+l*17+9*sin((j+t*11+l*74)/12)+4*cos(j/5+t*1.3));b(j,y,1,90,['#a4528c','#693d8c','#433174'][l])}
 for(let j=0;j<15;j++){let x=(234+j*21-18*t)%294-43,h=floor(rand()*32+10);b(x,250-h,16,h,D);b(x+3,247-h,10,3,D);for(let z=1;z<h/6;z++){b(x+3,250-h+5*z,3,2,Y);b(x+9,250-h+5*z,3,2,R)}}
 b(0,248,180,72,D);b(0,248,180,3,G);b(0,252,180,3,'#166485');
 for(let j=0;j<10;j++)b((225+31*j-44*t)%217-21,264,15,2,W);
 let x=round(8+95*ease(t,0,9.8)),y=round(215+sin(8*t)*.75);
 b(x-2,y-2,58,37,D);b(x,y,55,32,W);b(x+47,y+9,14,23,W);b(x+56,y+16,10,16,W);
 b(x+3,y+5,19,13,D);b(x+5,y+7,15,8,G);b(x+12,y+6,2,10,D);b(x+27,y+3,14,27,D);b(x+29,y+5,10,23,W);b(x+31,y+6,6,10,'#1783a4');b(x+47,y+10,12,10,D);b(x+50,y+12,8,6,G);
 b(x,y+20,26,4,R);b(x+42,y+22,23,4,R);b(x+63,y+24,4,3,Y);
 for(let a of [12,52]){b(x+a-7,y+27,14,10,D);b(x+a-5,y+25,10,14,D);b(x+a-3,y+29,6,6,W);b(x+a-1+sin(t*14)*2,y+31,2,2,D)}
 for(let j=0;j<4;j++){let a=(t*3+j)%4;b(x-a*6-4,245-a*1.7,2,2,W)}
 function digit(s,y,k){
 let a=90-(s.length*6-1-(s.includes('.')?3:0))*k/2;
 for(let ch of s){let d=ch==='.'?'00000000000000000000000001000010000':glyphs[+ch];for(let m=0;m<35;m++)if(d[m]==='1'){
 let xx=a+(m%5)*k,yy=y+floor(m/5)*k;b(xx-1,yy-1,k+2,k+3,D);b(xx,yy+1,k,k,R);b(xx,yy,k,k,yy>y+2*k?Y:W)}
 a+=k*(ch==='.'?3:6)}
 }
 for(let j=0;j<3;j++){let x=10+j*11;b(x,14,9,3,R);b(x+1,13,3,4,R);b(x+5,13,3,4,R);b(x+2,17,5,2,R);b(x+4,19,1,1,R)}
 txt(year+'   LEVEL  0'+(i+1),509,57,20,W,mono,800,'right');
 opacity(v,()=>at(0,-40*(1-p),0,1,()=>{
 if(i===0){digit(amt,39,Math.min(6,26/amt.length));mid(unit+'  T O K E N',304,31,W,mono,800);b(22,113,136,27,D);mid('换来了什么？',398,49,W)}
 if(i===1){digit(dayText,33,7);mid('天有记录',300,37,D);b(29,107,122,20,D);mid(span,368,38,Y);for(let j=0;j<N*ease(u,.15,1.3);j++)b(21+j%49*2.8,131+floor(j/49)*2.4,3,2,days[j]===2?Y:D)}
 if(i===2){mid('QUEST CLEAR',152,48,Y,mono,800);b(6,62,168,64,D);answer.forEach((s,j)=>mid(s,259+59*j,42,W))}
 }));
 mid(['▶  '+owner+'的年度冒险','★  连续记录解锁',report.works.some(w=>/家乡|故乡/.test(w.name))?'◆  抵达家乡':'◆  年度通关'][i],891,26,Y);
 for(let a=0;a<60;a++)b(a*3,306,2,2,a<6*t?G:'#505078');
 for(let j=0;j<12;j++){let f=1-ease(u,.014*j,.37+.014*j);if(f>0)box(0,j*80,540,81*f,D)}
}
const images=stills.map(s=>{let q=new Image();q.src=s;return q});
function cinema(t){
 const [i,u,p,v]=phase(t),G='#f8db92',D='#1e1814',W='#f8edcb';
 fill('#201812');
 const burn=1-ease(u,0,.62);
 const off=(1-out(u,0,.55))*-649+ease(u,3,3.31)*529*(i!==2);
 function photo(n,x,y,w,h){
  clip(x,y,w,h,()=>{
   if(!images.length){box(x,y,w,h,'#40271b');mid(year,y+h*.63,112,G,song);return}
   let o=images[n%images.length],k=min(w/o.width,h/o.height)*1.05;
   k*=.95;
   box(x,y,w,h,n===1?'#152e3e':'#fff9f1');c.drawImage(o,x+(w-o.width*k)*.5,y+(h-o.height*k)/2,o.width*k,o.height*k);

  })
 }
 save(()=>{
 c.translate(0,off+sin(t*59)*1.6);
 for(let j=-2;j<=2;j++){let y=381+j*434;
  let n=([0,1,1][i]+j+12)%max(1,images.length);
  photo(n,46,y,448,349);
  txt('◀   26    '+('0'+(9+j+i)).slice(-2)+' A    /    35 MM',51,y-13,14,'#db8e47',mono);
  txt('K  '+year+'    ▪   ▪▪   ▪',490,y+373,13,G,mono,500,'right');
 }
 for(let j=-14;j<34;j++)for(let x of [10,507])lozenge(x,j*44+12,23,29,4,'#e8d6b7');
 });
 box(45,0,450,357,grad(0,357,'#150e0bd9','#15100efc','#201611'));
 box(45,758,450,202,'#16120efa');
 opacity(p*v,()=>{
 txt(title+' 年度放映',69,67,20,G,song,600,'left',400);line(69,85,470,85,G);
 if(i===0){txt(amt,60,217,132,W,'Baskerville,serif',500,'left',292);txt(unit,376,178,40,G,song);txt('Token',375,215,28,G,'Baskerville,serif',400);mid('换来了什么？',307,54,W,song,700,412)}
 else if(i===1){mid(active,208,66,W,song,600,404);mid(span,285,41,G,song)}
 else{answer.forEach((a,j)=>mid(a,185+j*77,44,W,song,700,403))}
 const frame=i===0?0:i===1?1:u<1.43?1:Math.max(0,images.length-1);
 mid(nameFor(frame),828,30,W,song,600,406);
 mid(images.length?report.works[frame%images.length].month+' 月  ·  年度作品':'个人年报',880,18,G,song);
 mid('00 : 00 : 0'+floor(t)+' : '+String(floor((t%1)*24)).padStart(2,'0'),929,15,G,mono);
 });
 if(i===2)opacity(ease(u,1.12,1.68),()=>photo(max(0,images.length-1),46,381,448,349));
 glow(14,764+sin(t*2)*120,200,'#f34c0945','#7c290000');glow(530,232,144,'#ffb21c35','#eb520000');
 opacity(burn,()=>{fill('#cd400d');glow(152,460,473,'#fffade','#fbb31510')});
 dust(.085,round(t*18)*49);
 if(images.length&&u>.63&&abs(off)<2){
 const n=(i===0?0:i===1?1:u<1.43?1:images.length-1)%images.length;
 photo(n,46,381+off+sin(t*59)*1.6,448,349)
 }
}
function blue(t){
 const [i,u,p,v]=phase(t),W='#f4fbff',Y='#d3fc5c',L='#89cdff',B='#063ca9';
 fill(grad(0,960,'#073fc3','#0333a2','#082976'));
 for(let x=0;x<541;x+=18)line(x,0,x,960,x%90===0?'#6dc8ff50':'#6dc8ff20',.8);
 for(let y=0;y<961;y+=18)line(0,y,540,y,y%90===0?'#6dc8ff50':'#6dc8ff20',.8);
 stroke(22,26,496,907,L,1.3);for(let x of [22,518])for(let y of [26,933])plus(x,y,12,W);
 txt(title,46,73,21,W,CN,600,'left',320);txt('DWG — 0'+(i+1),493,73,18,Y,mono,500,'right');line(22,97,518,97,L);
 opacity(v,()=>clip(32,103,475*p,270,()=>{
  if(!i){txt(amt,42,252,153,W,din,700,'left',318);txt(unit,395,203,43,Y);txt('TOKEN',392,246,28,Y,mono);txt('换来了什么？',47,333,49,W)}
  else if(i===1){txt(dayText,43,253,143,W,din,700,'left',202);txt('天有记录',256,246,42,Y);txt(span,47,333,42,W)}
  else{answer.forEach((a,j)=>txt(a,46,212+72*j,43,W,CN,600,'left',456))}
 }));
 let angle=-.53+.38*sin(t*.81)-.26*ease(t,6,8),ca=cos(angle),sa=sin(angle);
 const proj=(x,y,z)=>[271+x*ca+z*sa,631-y+(z*ca-x*sa)*.38];
 function pen(points,color=W,width=1.55,close=false){
 let a=new Path2D();for(let pt of points)a.lineTo(...proj(...pt));if(close)a.closePath();path(a,null,color,width)
 }
 function side(x,y,z,w,h,col=W){pen([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],col,1.5,true)}
 function volume(x,y,z,w,h,d,col){
 for(let Z of [z,z+d])side(x,y,Z,w,h,col);
 for(let a of [x,x+w])for(let b of [y,y+h])pen([[a,b,z],[a,b,z+d]],col)
 }
 let z=49+40*sin(PI*ease(t,3.3,6.58));
 let progress=out(t,0,1.45);
 clip(28,349,491*progress,428,()=>{
 for(let a of [-72,72])pen([[-213,0,a],[214,0,a]],L,1);
 for(let a of [-135,135])pen([[a,0,-121],[a,0,123]],L,1);
 save(()=>{c.setLineDash([5,5]);volume(-147,29,-z,294,141,z*2,'#97caff88');c.setLineDash([])});
 for(let Z of [-z,z]){
  pen([[-153,29,Z],[-153,182,Z],[58,182,Z],[128,169,Z],[134,138,Z],[84,138,Z],[120,89,Z],[153,72,Z],[153,29,Z]],W,2.5,true);
  side(-130,87,Z,74,60);side(-28,41,Z,53,101);side(-23,92,Z,42,43);side(35,89,Z,35,45);
  pen([[74,89,Z],[74,131,Z],[83,131,Z],[110,89,Z]],W,2,true);
  for(let x of [-99,96])for(let r of [12,28]){
   pen(Array.from({length:39},(_,j)=>[x+r*cos(j*TAU/38),28+r*sin(j*TAU/38),Z]),Y,r===28?2:1)
  }
 }
 for(let [x,y] of [[-153,182],[58,182],[128,169],[134,138],[84,138],[120,89],[153,72],[153,29],[-153,29]])pen([[x,y,-z],[x,y,z]]);
 volume(-79,182+37*ease(t,3.3,4.6)*(1-ease(t,5,6.8)),-28,84,13,56,Y);
 });
 const xx=31+progress*478;if(progress<1)line(xx,377,xx,752,Y,2);
 line(61,744,479,744,Y);for(let x of [61,479]){line(x,710,x,764,L);line(x-7,753,x+7,735,Y,2)}
 mid('A  —  A     /     房车轴测图',778,17,Y,mono);
 line(22,804,518,804,L);line(376,804,376,933,L);txt(camper?'设计对象    /    年度作品':'设计对象    /    主题插画',45,846,18,L);txt(camper?.name||'房车结构示意',44,898,32,W,CN,600,'left',312);txt('REV.',402,845,16,Y,mono);txt('0'+(i+1),402,906,59,W,din);
 dust(.034)
}

function cutPaper(t){
 let [i,u,p,v]=phase(t),gold='#ffdc90',cream='#ffebbb',red='#a30c19',dark='#5f0717';
 fill(grad(0,960,'#79081b','#d42a26','#fc7c3e','#ba1e26'));
 const shadow=()=>{c.shadowColor='#38011680';c.shadowBlur=14;c.shadowOffsetY=8}
 function lantern(x,y,k,delay){
 at(x,0,.037*sin(t*2+delay),k,()=>{
 y/=k;line(0,0,0,y+125,gold,2);box(-15,y-49,30,8,gold);box(-15,y+43,30,7,gold);
 for(let a=-1;a<=1;a++)line(a*4,y+52,a*5,y+108-abs(a)*5,gold,3);
 circle(0,y+62,8,gold);glow(0,y,135,'#ffb2299c','#ff790000');
 at(0,y,0,1,()=>{c.scale(1.22,1);circle(0,0,44,'#f64c20');for(let w of [12,24,35,43]){c.beginPath();c.ellipse(0,0,w,43,0,0,TAU);c.strokeStyle=gold;c.lineWidth=1.6;c.stroke()}});
 })
 }
 function flower(x,y,s,a,col){
 at(x,y,a,s,()=>{for(let j=0;j<5;j++){c.rotate(TAU/5);circle(0,12,10,col)}circle(0,0,5,gold)})
 }
 // concentric aperture like a carved round window
 let r=250*out(t,0,.98);
 save(()=>{
 shadow();circle(270,388,r+14,dark);circle(270,388,r+10,gold);circle(270,388,r+6,red);circle(270,388,r,grad(136,518,'#fff3cb','#ffc26d'));
 });
 if(r>100){for(let a=0;a<62;a++){
 let q=TAU*a/62+t*.047;at(270+r*cos(q),388+r*sin(q),q,.9,()=>box(-8,-4,16,8,red))
 }}
 opacity(p*v,()=>{
 mid(owner+'  ·  '+yrCN,256,18,red,song,700,322);
 if(i===0){mid(amt,392,130,red,'Baskerville,serif',700,345);mid(unit+'   T O K E N',441,25,dark,song);mid('换来了什么？',526,50,red,song,900,378)}
 if(i===1){mid(dayText,393,132,red,'Baskerville,serif',700);mid('天 有 记 录',444,30,dark,song);mid(span,515,43,red,song)}
 if(i===2){mid(answer[0],370,43,red,song,900,413);mid(answer[1],432,43,red,song,900,423);mid('❖',517,45,red,song)}
 });
 for(let j=0;j<3;j++){
 save(()=>{shadow();let col=['#e44c21','#bc1720','#800b1d'][j],y=669+111*j+32*(1-out(t,.16*j,1+j*.18));c.translate(0,y);
 const p=new Path2D();p.moveTo(-20,0);for(let x=-15;x<=560;x+=5)p.lineTo(x,25*cos(x/86+j)+29*sin(x/92+j));p.lineTo(570,455);p.lineTo(-30,455);p.closePath();path(p,col,gold,2);
 if(j===0){houses(269,9,1.03,col,gold,gold);for(let x of [45,493]){box(x-22,-138,44,170,col);for(let a=0;a<4;a++)path('M'+(x-39)+' '+(-120+a*34)+'q28 0 39 -25q14 25 39 25l-13 8h-53Z',col,gold,2)}}
 if(j===1){c.shadowColor='transparent';for(let x=-45;x<575;x+=63)for(let a=0;a<4;a++)arc(x,46,35-a*6,PI,TAU,gold,1.5)}
 });
 }
 at(0,0,0,1,()=>{shadow();van2(92+364*ease(t,0,9),771+6*sin(t*2),.69,cream,red,'#ed6a24',t)});
 for(let a=0;a<2;a++)save(()=>{
 shadow();if(a){c.translate(540,0);c.scale(-1,1)}
 path('M-5 -5H229Q215 52 161 64T47 174L-5 226Z',dark,gold,3);
 for(let j=0;j<8;j++){let x=17+j*25,y=120-j*16;flower(x,y,.67+j%2*.34,t*.19+j,'#d02926')}
 for(let j=0;j<7;j++)flower(j*30,887+j*9,.75+j%3*.28,t*.14+j,'#d12b26')
 });
 lantern(78,170+12*sin(t*1.4),.92,0);lantern(468,132+8*sin(t*1.38),.76,1.52);
 for(let j=0;j<23;j++){let x=rand()*540,y=(rand()*950-t*23+950)%950;if(Math.hypot(x-270,y-388)>250)star(x,y,5+3*sin(t+j),gold)}
 mid('岁 末  ·  家 书',899,24,gold,song,800);dust(.072)
}
function swiss(t){
 const [i,u,p,v]=phase(t),R='#ff3a13',D='#181a18',W='#f4f1e9';
 fill(W);let f=out(u,0,.63);
 txt(owner,31,61,24,D,CN,700,'left',178);txt('年度清单',224,61,22,D);txt(year,506,61,25,D,sans,700,'right');box(31,85,478,5,D);
 // Typographic plates move on separate rails behind a single red registration disc.
 clip(0,96,540,345,()=>at(0,(1-f)*270-(1-v)*255,0,1,()=>{
 if(i===0){txt(amt,17,298,231,D,sans,800,'left',505);txt(measure,34,374,58,D,sans,700)}
 else if(i===1){txt(dayText,21,297,235,D,sans,800,'left',355);txt('天',404,296,91,D);txt('有记录',33,373,61,D)}
 else{txt(answer[0].slice(0,Math.ceil(answer[0].length/2)),25,221,99,D,CN,900,'left',485);txt(answer[0].slice(Math.ceil(answer[0].length/2)),25,338,105,D,CN,900,'left',465)}
 }));
 const z=179+21*sin(t*.8);const dx=320-113*ease(t,3,4)+144*ease(t,6.38,7.58),dy=587;
 if(i===1){
 for(let j=0;j<N;j++){let a=TAU*j/N,r=z*(.45+.52*out(u-j*.004,.04,.65));line(dx+cos(a)*.43*z,dy+sin(a)*.43*z,dx+cos(a)*r,dy+sin(a)*r,days[j]===2?D:R,3.2)}
 txt(String(S),dx,dy+33,95,D,sans,800,'center')
 }else at(dx,dy,t*.82,1,()=>{
  for(let a=0;a<26;a++){c.rotate(TAU/26);path('M0 0 L '+z+' 0 A '+z+' '+z+' 0 0 1 '+(z*cos(.19))+' '+(z*sin(.19))+' Z',R)}
  circle(0,0,57,W);circle(0,0,19,D)
 });
 if(i===0){txt('01',33,486,38,D,sans);line(34,508,122,508,D,3);txt('用量',35,549,22,D)}
 if(i===1){txt('02',451,474,38,D,sans);line(420,498,505,498,D,3);txt('天数',453,543,22,D)}
 if(i===2){van2(131+277*ease(u,0,3.28),610,.84,W,D,R,t)}
 box(31,803,478,5,D);clip(19,816,503,116,()=>txt(['换来了什么？',span,answer[1]][i],28,900+(1-p)*111,i===2?51:71,D,CN,900,'left',494));dust(.033)
}
function planet(){
 return plate('terra',1120,1120,()=>{
 let n=1120,q=c.createImageData(n,n),a=q.data;
 const table=new Float32Array(65536);for(let j=0;j<table.length;j++)table[j]=rand();
 function noise(x,y){let X=floor(x),Y=floor(y),dx=x-X,dy=y-Y;dx*=dx*(3-2*dx);dy*=dy*(3-2*dy);let s=X+Y*239;return mix(mix(table[s&65535],table[(s+1)&65535],dx),mix(table[(s+239)&65535],table[(s+240)&65535],dx),dy)}
 for(let j=0;j<n;j++)for(let k=0;k<n;k++){
 let x=(k-560)/559,y=(j-560)/559,d=x*x+y*y;if(d>1)continue;
 let z=sqrt(1-d),L=cl(-.55*x-.89*y-.49*z),p=4*k+4*j*n;
 let u=Math.atan2(x,z)*7.1,v=Math.asin(y)*9,cloud=0;
 for(let r=1;r<250;r*=2)cloud+=(noise((u+sin(v*.9))*r,(v+sin(u*.84))*r)-.48)/r**.52;
 let light=cl(1-z*2.6),atm=pow(light,3),glint=cloud>.19&&rand()>.986&&L<.42?rand()*147:0;
 let w=cl(.33+cloud*.86);
 a[p]=6+L*(13+w*186)+atm*128+glint;
 a[p+1]=15+L*(64+w*151)+atm*196+glint*.68;
 a[p+2]=32+L*(124+w*111)+atm*232+glint*.37;a[p+3]=255;
 }c.putImageData(q,0,0)
 })
}
function space(t){
 let [i,u,p,v]=phase(t),C='#adf4ff',W='#f3fbff',blue='#77c6ff';
 fill(grad(0,960,'#02040e','#071531','#12406a'));
 for(let a=0;a<460;a++){let x=rand()*540,y=rand()*960;circle(x,y,.3+rand()**5*1.1,'#e5ffff'+(150+floor(94*sin(t*1.7+a))).toString(16).padStart(2,'0'));if(a%50===0)star(x,y,rand()*7+2,C)}
 let y=1050+294*(1-out(t,0,2.2))-61*sin(t*.5),x=351+35*sin(t*.26);
 glow(x,y,615,'#5498f8','#306afa00');glow(x,y,526,'#83efff','#449cff00');
 at(x,y,-.085+t*.031,1,()=>{c.shadowBlur=30;c.shadowColor='#44afff';c.drawImage(planet(),-440,-440,880,880)});
 for(let k=0;k<3;k++)arc(x,y,465+k*51,PI,TAU,'#a3d9ff65',1);
 for(let k=0;k<N;k++){
 let a=4.055+k*.96/N;
 const r=516;
 let col=days[k]===2?'#ffd292':C;
 if(i===1&&k<N*ease(u,.1,1.72))circle(x+cos(a)*r,y+sin(a)*r,2,col)
 }
 let a=4.13+t*.089,xx=x+465*cos(a),yy=y+465*sin(a);
 glow(xx,yy,70,'#b8f7ff99','#3da7fb00');star(xx,yy,14,W);
 at(xx,yy,a+PI/2,.88,()=>{for(let j of [-1,1]){box(j*31-17,-12,34,24,'#1763aa');stroke(j*31-17,-12,34,24,C);for(let k=-1;k<2;k++)line(j*31+k*8,-12,j*31+k*8,12,C,.75)}box(-10,-15,20,30,W);box(-7,-9,14,13,'#e8a256');arc(0,-18,11,0,PI,W,4)});
 mid(title+'的年度航迹',81,17,C,mono,400);
 opacity(v*p,()=>at(0,27*(1-p),0,1,()=>{
 if(i===0){mid(amt,273,150,W,sans,200,435);mid(unit+'    T  O  K  E  N',331,24,C,CN,400);mid('换来了什么？',426,47,W,CN,400)}
 else if(i===1){mid(dayText,274,147,W,sans,200);mid('天 有 记 录',345,33,C,CN,400);mid(span,404,36,W,CN,400)}
 else{answer.forEach((a,j)=>mid(a,260+j*79,42,W,CN,400))}
 }));
 plus(42,900,10,C);plus(498,900,10,C);mid(['地球轨道    /    01','活跃轨迹    /    02','返航    /    03'][i],907,17,C,mono,400)
}
