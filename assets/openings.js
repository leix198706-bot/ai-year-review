// Local, deterministic animations. Shared by preview, eight-second excerpts and movies.
const opening=(()=>{
const firstDay=report.first?.date||report.start, firstLabel=firstDay.slice(5).replace('-','.'), firstMonth=Number(firstDay.slice(5,7));
const chosen=report.works.map((_,i)=>i).sort((a,b)=>report.works[a].month-report.works[b].month);
if(chosen.length>4)chosen.splice(2,chosen.length-4);
const strip=chosen.slice().reverse().concat(-1);
const tally=amt+' '+measure, scope='截至 '+stamp+'  ·  可查记录';
const pale='#fff4d6',moss='#113e37',scarlet='#b6331c',brass='#d8b478',letter='#faefd2',sFont='Baskerville,"Songti SC",serif';
const w=report.works,dd=n=>String(n).padStart(2,'0'),stampText=stamp.replaceAll('.',' / ');

function soft(x,y,blur,color,f){save(()=>{c.shadowOffsetX=x*2;c.shadowOffsetY=y*2;c.shadowBlur=blur*2;c.shadowColor=color;f()})}
function grain(n=.1){dust(n)}
function inkline(s,x,y,h,col,font=song,weight=650,width=460){txt(s,x,y,h,col,font,weight,'left',width)}
function center(s,x,y,h,col,font=CN,b=600,maxW=450){txt(s,x,y,h,col,font,b,'center',maxW)}
function longline(s,x,y,h,col,spacing,ff=mono){let a=[...s];a.forEach((z,j)=>center(z,x+(j-(a.length-1)/2)*spacing,y,h,col,ff,550))}
function place(o,x,y,b,h){const s=min(b/o.width,h/o.height);save(()=>{c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(o,x+(b-o.width*s)/2,y+(h-o.height*s)/2,b?o.width*s:0,o.height*s)})}
function sew(x,y,u,v,col){save(()=>{c.setLineDash([4,4]);line(x,y,u,v,col,1.1)})}
function postmark(x,y,r,rotation){
 at(x,y,rotation,r/52,()=>{
  for(let rad of [52,48,29])arc(0,0,rad,0,TAU,scarlet,rad===52?2:1);
  for(let i=0;i<37;i++)at(0,0,TAU*i/37,1,()=>line(0,-46,0,-43,scarlet,.78))
  center('年  度',0,-31,11,scarlet,song);center('邮  局',0,41,11,scarlet,song);
  box(-53,-12,106,24,'#f8e8bd');line(-50,-12,50,-12,scarlet,1.2);line(-50,12,50,12,scarlet,1.2);
  center(stamp,0,6,15,scarlet,mono,700,96)
 })
}
function postage(x,y){
 at(x,y,.053,1,()=>{
 soft(1,1,2,'#542c2266',()=>box(0,0,74,87,letter))
 for(let i=0;i<11;i++){for(let x of [0,74])circle(x,4+i*8,2,'#d2a368');if(i<9)for(let y of [0,87])circle(5+i*8,y,2,'#d2a368')}
 box(6,5,62,76,moss);circle(44,34,13,'#f7c485');
 for(let j=0;j<3;j++)poly([7,62,7,46+j*4,27,24+j*11,44,44+j*5,60,36+j*9,67,43+j*7,67,63],['#80a189','#e4ba7b','#fbf0cf'][j])
 center(year,37,76,14,letter,serifFace,600,48)
 })
}
const serifFace='Baskerville,serif';
function fastener(x,y,ang=0){
 at(x,y,ang,1,()=>{soft(1,4,5,'#48240099',()=>circle(0,0,25,'#753116'));circle(0,-2,24,'#b33c1b');circle(0,-3,21,'#d9612b');
 arc(0,-3,18,0,TAU,'#73220c88',1.3);circle(0,-3,9,'#682c19');circle(0,-4,8,'#dda862');circle(0,-5,6,'#fae6a0');circle(0,-4,3.5,'#794b1a');arc(0,-3,22,1,3,'#ffffff8f',1)})
}
function cord(f){
 soft(1,2,2,'#4117096e',()=>{c.beginPath();f();c.lineJoin=c.lineCap='round';c.strokeStyle='#7c1b0c';c.lineWidth=5;c.stroke()})
 save(()=>{c.beginPath();f();c.lineJoin=c.lineCap='round';c.strokeStyle='#fb622b';c.lineWidth=2;c.stroke()})
}
function mail(t){
 let pull=ease(t,.51,1.53),open=ease(t,1.27,2.09),show=ease(t,1.76,3.13),leave=0,bob=out(t,0,.54);
 fill(grad(0,960,'#062f29','#18554a','#0b342c'));
 glow(360,80,653,'#ffebb42b','#e8bb6300');
 const desk=plate('linen',540,960,()=>{for(let k=0;k<9000;k++){let x=rand()*540,y=rand()*960;line(x,y,x+rand()*4,y+rand()*2,'#f5f2ba16',.55)}},2);c.drawImage(desk,0,0,540,960);
 for(let i of [19,24])stroke(i,i,540-2*i,960-2*i,'#ffd7985c',.8)
 for(let x of [24,516])for(let y of [24,936])star(x,y,6,brass)
 opacity(1-show,()=>{longline('岁 末 来 信',270,92,24,pale,30,song);center('·    '+owner+'   收    ·',270,884,22,pale,kai)})
 const baseY=150+(1-bob)*67+show*389+leave*705;
 at(270,baseY,(-.043+.053*open)*(1-show),.972+.028*bob,()=>{
 const paper=grad(0,640,'#deb175','#e5bd82','#c5985c');
 soft(0,17,24,'#021813a1',()=>lozenge(-227,0,454,641,9,paper));
 const flap=(inside)=>{save(()=>{
  c.scale(1,cos(open*PI));let d='M-226 3L-221 135Q-220 148 -204 151L-12 237Q0 244 12 237L204 151Q220 148 221 135L226 3Z';
  soft(0,6,7,'#4b270f6e',()=>path(d,grad(0,227,inside?'#ac7340':'#ebc888',inside?'#d7a667':'#dcb170'),'#fde3b6',1.4));
  sew(-209,138,0,229,'#a77c48');sew(0,229,209,138,'#a77c48');
  if(!inside){center('年   度   清   单',0,47,18,'#794621',song,700);line(-72,60,72,60,'#996432');fastener(0,175)}
 })};
 if(open>.5)flap(true);
 box(-219,1,438,348,grad(0,330,'#8c5326','#c69759'));lozenge(-207,28,414,327,5,letter);
 // Four loose prints emerge from behind the envelope lip.
 const arr=[[0,-113,181,-.092],[1,109,165,.074],[2,-113,382,.047],[3,108,377,-.058]];
 for(let [slot,X,Y,q] of arr){
  const i=chosen[slot];
  let u=ease(t,1.75+slot*.085,2.93+slot*.09);
  let y=mix(164+slot*25,Y-baseY-15*sin(u*PI)-leave*600,u);
  at(X*u,y,q*u+.008*sin(t*1.6+slot),.76+.24*u,()=>{
   soft(0,6,9,'#031a1980',()=>box(-102,-86,204,172,'#fff9ed'));
   if(i===undefined){
    const [v,k]=[[N,'天有记录'],[S,'最长连续天数'],[firstLabel,'首次记录'],[stamp.slice(5),'统计截至']][slot];
    center(v,0,2,59,moss,sFont,600,178);center(k,0,48,20,scarlet,song);return
   }
   box(-95,-79,190,130,i===0?'#263548':i===3?'#e5f6f8':'#fff');
   place(images[i],-95,-79,190,130);
   txt(dd(w[i].month)+'月',-94,74,13,scarlet,mono,600);txt(w[i].short,95,74,14,moss,song,650,'right',143)
  })
 }
 // Pocket and gussets.
 path('M-227 0L-202 0Q-110 98 0 98Q110 98 202 0H227V630Q227 641 215 641H-215Q-227 641 -227 630Z',paper,'#d1a268',1);
 line(-226,1,-136,88,'#9a6c3945',2);line(226,1,136,88,'#9a6c3945',2)
 for(const x of [-217,217])sew(x,17,x,626,'#8351268a');sew(-214,630,214,630,'#8351268a');
 if(open<.5)flap(false);
 if(show<1)opacity(1-ease(t,2.1,2.43),()=>{
  if(t<1.51)opacity(1-ease(t,1.17,1.5),()=>cord(()=>{let a=175,b=282;
   c.moveTo(0,b);c.bezierCurveTo(38,b+29,21,b-32,-13,a+20+pull*99);
   c.bezierCurveTo(-50+70*pull,a-54+pull*105,44+16*pull,a-32+pull*91,18+50*pull,a+18+pull*117);
   c.bezierCurveTo(-5+180*pull,239,-68+315*pull,339,71+317*pull,293-166*pull)}))
  fastener(0,282);
  soft(1,2,3,'#652c1533',()=>box(-195,342,390,230,'#fdf0ce'));
  stroke(-187,350,374,214,'#ab8153',.8);
  postage(102,366);postmark(79,420,45,-.26);
  txt('寄给',-159,413,39,moss,kai,700);txt(year,-165,494,89,moss,sFont,550,'left',200);txt('年的你',44,499,39,moss,kai,650,'left',126);
  line(-161,518,164,518,'#996644');txt('寄件人  /  '+owner,-160,546,16,'#92542b',song,600)
 });
 at(0,267*(1-out(t,2.26,2.93)),0,1,()=>opacity(out(t,2.26,2.59),()=>{
  soft(0,6,5,'#3d210940',()=>box(-208,43,416,316,letter));stroke(-197,53,394,296,'#b78d50');
  center(owner+'   ·   '+year+' 年度清单',0,98,20,moss,song);
  line(-161,114,161,114,'#b0906d')
  center(amt+' '+measure,0,197+32*(1-show),61,moss,sFont,700,363);
  center('换来了什么？',0,268+31*(1-show),51,scarlet,kai,700,358);
  center('截至 '+stamp+'   ·   可查记录',0,320,15,moss,song,500)
 }));
 grain(.087)
 })
 opacity(show,()=>{longline(chosen.length?'作 品 回 函':'岁 末 回 函',270,55,17,pale,23,song);star(167,56,5,brass);star(373,56,5,brass)})
}
const D='#100f12',ivory='#fff0c8',gold='#ff9a48';
function reelWheel(x,y,r,q){
 at(x,y,q,r/100,()=>{
  circle(0,0,100,'#231e1a');arc(0,0,98,0,TAU,'#a07c50',2);arc(0,0,93,0,TAU,'#fff3c36a',1);
  for(let k=0;k<5;k++){c.rotate(TAU/5);circle(0,58,27,'#08090c');arc(0,58,27,0,TAU,'#fcd79970',1.7);circle(0,88,2,brass)}
  circle(0,0,21,brass);circle(0,0,12,D);box(-5,-5,10,10,'#f7e4bf')
 })
}
function rewind(t){
 const roll=out(t,0,.6)*.05+ease(t,.68,1.16)+ease(t,1.38,1.93)+ease(t,2.14,2.77)+.95*ease(t,2.94,3.63);
 const pos=chosen.length===4?roll:chosen.length*ease(t,.42,3.67),index=min(chosen.length,round(pos)),now=strip[index],q=ease(t,3.15,3.95),lens=ease(t,4.43,5.84);
 const dist=(pos-.05)*452;
 fill(grad(0,960,'#21171a','#0e1117','#1c0e0d'));
 glow(60,420,400,'#c2642426','#42150100');
 reelWheel(39,9,118,-.49*t-dist*.013);reelWheel(519,951,158,.55*t+dist*.013);
 at(270,471,-.051+.051*q,1,()=>{
  soft(0,15,21,'#0009',()=>box(-247,-810,494,1620,'#07090d'))
  for(let k=-3;k<=5;k++){
   let y=dist-k*452;
   if(abs(y)>800)continue;
   at(0,y,0,1,()=>{
    const i=strip[k];
    const m=w[i]?.month||firstMonth;
    for(let x of [-234,215])for(let j=0;j<12;j++)lozenge(x,j*37.66-214,19,17,3,grad(j*37.66-214,18,'#593b28','#bda277','#e2cca2'));
    for(let x of [-206,206])line(x,-225,x,225,'#915f33',1);
    stroke(-201,-216,402,428,'#ad774d66',1);
    if(i>=0){
      let o=images[i],band=i===0?'#233040':i===3?'#e1f6fa':'#fff';
      box(-196,-167,392,301,band);
      place(o,-196,-167,392,301);
      txt('◀◀    '+year+'.'+dd(m),-186,-185,16,gold,mono,500);
      txt(dd(chosen.indexOf(i)+1)+'   /   '+dd(chosen.length),185,-185,15,gold,mono,500,'right');
      txt(w[i].short,-183,184,28,ivory,song,700,'left',286);txt(w[i].kind,183,183,16,gold,mono,550,'right')
    }else if(i===-1){
      box(-196,-211,392,422,grad(-210,420,'#261818','#170f0b','#2a1915'));
      const r=158+11*q;for(let z of [r,r-8])arc(0,0,z,0,TAU,'#f8cf8aaa',1.4);
      line(-195,0,195,0,'#ffe0ab4a');line(0,-209,0,209,'#ffe0ab4a');
      arc(0,0,r,-PI/2,-PI/2+TAU*cl((t-3.31)/1.47),gold,4);
      center(report.first?'第 一 次 提 问':'首 次 记 录',0,-72,19,gold,song);
      center(firstLabel,0,37,98,ivory,sFont,500,310);
      center(report.first?.time.replace(':',' : ')||year,0,92,24,ivory,mono,500)
    }
   })
  }
 });
 // Mask the overscan like a projector gate.
 box(0,0,540,209,grad(0,209,'#0a0c10','#171318'));box(0,209,540,35,grad(209,35,'#171318','#17131800'));
 box(0,684,540,276,grad(684,276,'#11101300','#0c0b0ffe','#100f12','#141315'));
 reelWheel(484,26,102,.8*t+dist*.009);
 txt('◀◀    REWIND',38,72,18,gold,mono,600);
 txt(year+'   /   '+owner,38,108,16,ivory,mono,600);
 txt('把这一年，',33,191,58,ivory,song,800,'left',328);txt('倒回去。',315,191,47,gold,song,800,'left',199)
 const mon=now===-1?firstMonth:w[now].month;
 txt(dd(mon),28,879,142,ivory,sFont,500,'left',160);txt('月',188,873,36,gold,song,600);
 txt(now===-1?(report.first?'一切从这句开始':'从这一天开始'):w[now].short,503,812,23,ivory,song,600,'right',255);
 const tc=max(0,round(120-roll*29.9));txt('00 : 00 : '+dd(floor(tc/30))+' : '+dd(tc%30),501,866,18,gold,mono,500,'right');
 line(34,905,507,905,'#bf87518a');
 for(let j=0;j<=64;j++){let x=34+j*7.38;line(x,906,x,906+(j%8?6:13),'#f7e1b69a')}
 box(35+(1-cl(roll/4))*466,895,5,31,gold);
 grain(.096,floor(t*18)*14);
}
function alignment(x,y,r,col){
 arc(x,y,r,0,TAU,col,1.5);line(x-r*1.5,y,x+1.5*r,y,col,1.5);line(x,y-1.5*r,x,y+r*1.5,col,1.5)
}
function pressIntro(t){
 const blue='#092487',orange='#f13818',butter='#ffeacf',shade='#06124e';
 const lock=ease(t,1.17,1.58),feed=ease(t,1.56,2.98),jump=0,y=178+715*feed;
 fill(blue);
 for(let j=-14;j<19;j++)line(0,78*j,540,78*j+255,'#193996',26);
 let offset=-feed*678;
 at(0,offset,0,1,()=>{
  soft(8,12,2,'#020d4f88',()=>box(21,274,498,612,shade));
  stroke(32,286,476,586,butter,2);
  for(let x of [48,492])for(let Y of [303,855])alignment(x,Y,7,butter)
  txt('活  字  排  版',68,316,16,butter,CN,750);txt('TYPE  /  001',468,316,16,butter,mono,800,'right')
  let tiles=[[year[0],74,359,-295,-58,-1.31],[year[1],281,359,207,-298,.65],[year[2],74,587,-290,305,.73],[year[3],281,587,236,171,-1.32]];
  for(let [z,X,Y] of tiles){box(X-11,Y-17,204,223,'#05072b');stroke(X-11,Y-17,204,223,'#3e5ec3',2)}
  tiles.forEach(([s,x,y,X,Y,a],k)=>{
   let v=out(t,k*.13,.78+k*.13),r=1-v,thud=sin(PI*step(t,.68+k*.13,.95+k*.13))*5;
   at(x+91+X*r,y+91+Y*r+thud+14*lock,a*r,1+r*.31,()=>{
    let col=k===1||k===2?orange:blue;
    soft(9,15,10,'#000533bb',()=>box(-92,-97,184,207,k===1||k===2?'#8e150c':'#09145c'))
    box(-92,-97,184,196,col);stroke(-89,-94,178,190,butter,2);stroke(-84,-89,168,180,butter,1);
    for(let z=6;z>=0;z--)center(s,0,73+z,201,z?shade:butter,'Impact,'+din,400,150)
    for(let j of [-76,76])for(let k of [-81,83])circle(j,k,2.6,butter)
   })
  })
  txt('年 度 清 单',68,854,17,butter);txt(owner+'   印',471,854,17,butter,CN,650,'right',211)
 })
 const travel=t*174+feed*1360+jump*1810;
 clip(0,196,540,850,()=>{
  at(25,y-711,0,1,()=>{
    box(0,0,490,711,butter);
    for(let z of [13,477])for(let u=0;u<22;u++)circle(z,14+32*u,4.5,blue)
    txt('年 度 特 刊',36,109,28,blue,CN,850);txt(year+'   /   '+owner,453,107,20,blue,mono,800,'right',230)
    box(37,128,414,6,blue);
    for(let n of [1,0]){
     opacity(n?.7:1,()=>{txt(amt,26+6*n*(1-lock),352+5*n,223,n?orange:blue,'Impact,'+din,400,'left',352);txt(unit,393,345,61,n?orange:blue,CN,900,'left',67)})
    }
    txt('Token',33,462,118,blue,sans,900,'left',400);
    clip(24,476,446*ease(t,2.11,2.97),127,()=>txt('换来了什么？',29,572,76,orange,CN,900,'left',432));
    line(39,609,457,609,blue,4);txt('截至 '+stamp+'   /   可查记录',38,653,18,blue,CN,700)
    for(let j=0;j<15;j++)box(344+j*7,632,2+(j*37%4),31,blue);
    for(let j=0;j<27;j++)box(9+j*18,694,10,2,blue)
  })
 })
 at(0,-10*lock,0,.51,()=>{box(0,0,1080,376,blue);mechanics.roller(0,travel);mechanics.roller(1,travel)})
 grain(.07)
}
// 03: a rotating stack of optical plates resolves into a light spectrum.
function light(t){
 const navy='#070917',apricot='#ffbc71',blue='#b8e2ff';
 fill(grad(0,960,navy,'#101426','#070812'));
 let fan=ease(t,.24,2.34),rise=out(t,.06,1.12),focus=ease(t,1.32,2.65),y=393-84*focus;
 glow(243,349,397,'#5351b069','#16264800');
 for(let i=0;i<178;i++)circle(rand()*540,rand()*960,rand()*.96,'#d9daff55');
 longline('LIGHT ARCHIVE',270,65,14,blue,19);center(title,270,111,19,pale,song,500);
 for(let j=0;j<25;j++){
  let k=j-12,z=k/12,phase=t*.69+k*.08,theta=z*(1.46*fan+.07)+sin(t*1.9)*.102;
  let x=270+sin(theta)*139,yy=y+(.3-cos(theta))*77+44*sin(phase)+290*(1-rise);
  at(x,yy,theta+.24*sin(t*.71),1,()=>{
   const col=j<10?'#9bdfff':j<18?'#d8bbff':apricot;
   box(-44,-120,88,246,grad(-120,246,col+'1f','#1924340b','#ffffff03',col+'36'));
   stroke(-44,-120,88,246,col+'85',1.18);line(-44,-120,44,-120,col,1.6);
   line(44,-120,44,126,col+'85',2);line(-44,126,44,126,apricot,1.75);
   if(j%6===0)star(44,126,6+3*cos(t*3+k),'#fff')
  })
 }
 const beam=cl((t-.12)/2.08);
 opacity(.86,()=>{const x=-40+beam*310;line(-50,381,x,319+62*(1-beam),pale,2);
   glow(x,319+62*(1-beam),65,'#fffffaac','#9dbdff00');star(x,319+62*(1-beam),18,'white')});
 opacity(focus,()=>{
  for(let j=0;j<9;j++){let y=319+(j-4)*18;line(270,319,552,y,['#e29aff','#8581ff','#819eff','#76eaff','#ffffff','#7dffca','#ffe49b','#fcad7e','#f57964'][j]+'ba',1.15)}
  star(270,319,16+4*sin(t*3),'white');glow(270,319,104,'#fffbdb9a','#d6c0ff00')
 })
 let p=out(t,1.23,2.55);
 opacity(1-ease(t,.81,1.19),()=>center('第一束光，照亮了什么？',270,745,36,pale,song,500,465));
 opacity(p,()=>{center(amt,270,679+48*(1-p),123,'#fff',sans,200,431);
 longline(measure.toUpperCase(),270,728,22,apricot,24);
 center('换来了什么？',270,823,42,'#fff',CN,300);center(scope,270,914,15,blue,CN,400)})
}
// 04: the wet brush travels ahead of the revealed ink landscape.
function brush(t){
 let p=ease(t,.35,2.8),r=out(t,1.48,2.86),k='#183c37',red='#ba4326';
 fill(grad(0,960,'#f7f2e4','#efe8d5','#f5efda'));
 const land=plate('intro-sumi',540,960,()=>{
 for(let i=0;i<4;i++){
  let jitter=0;
  for(let x=0;x<540;x+=.5){
   jitter=.94*jitter+3.8*(rand()-.5);
   let h=500+100*i+sin(x*.015+i*1.86)*58+cos(x*.033+i)*23+sin(x*.09)*5+jitter;
   const g=grad(h,168,['#a9aea688','#54726e98','#27554ad9','#17372ffd'][i],'#58756d36','#d9d4c400');
   box(x,h,.59,182,g);
   for(let q=0;q<4;q++)box(x,h+rand()**2*102,.76,rand()*22,'#092d2418');
   if(i>=2&&rand()<.072){
    const s=rand()*35+8;line(x,h+2,x,h-s,k,.7);for(let j=0;j<6;j++)poly([x-s*.17,h-2-j*s*.14,x,h-s*.41-j*s*.13,x+s*.15,h-j*s*.14],'#143f36ba')
   }
  }
 }
 },2)
 opacity(out(t,.24,1.83),()=>{circle(111,423-75*p,64,red);circle(111,423-75*p,61,'#cf5837')});
 save(()=>{c.beginPath();c.moveTo(540,0);for(let j=0;j<=967;j+=4)c.lineTo(610-p*690+23*sin(j*.055)+rand()*29,j);c.lineTo(540,960);c.clip();c.drawImage(land,0,0,540,960)});
 for(let j=0;j<5;j++)at(179+t*27+32*j,392+sin(j*2)*19-6*t,.2,.72-.058*j,()=>path('M-21 2Q-8 '+(-14+5*sin(t*4+j))+' 0 1 Q10 -8 19 -5 Q8 -4 0 5Q-12 -6 -21 2',k));
 const text=(s,x,y,size,col)=>[...s].forEach((z,i)=>center(z,x,y+i*size*1.09,size,col,kai,650));
 text('岁末开卷',461,96,42,k);text(yrCN,406,84,20,red);
 opacity(r,()=>{center(amt,204,176+18*(1-r),108,k,sFont,500,324);center(measure,201,227,27,red,song,600);text('换来了什么？',370,276,33,k);
  at(460,317,-.04,1+.4*(1-r),()=>{box(-19,-21,38,61,red);stroke(-16,-18,32,55,pale);text('年记',0,7,23,pale)})});
 opacity(1-ease(t,1.06,1.45),()=>center('这一年，落笔成山。',203,183,34,k,kai));
 if(t<2.84){
  let x=548-597*p,y=576+61*cos(p*7.45);
  for(let j=0;j<33;j++)circle(x+rand()*87,y+rand()*84-39,rand()**3*6,'#19362e80');
  at(x,y,.55+.23*sin(p*7),1,()=>{
   box(-14,-796,28,660,'#673b22');box(-9,-796,5,660,'#a48055');
   box(-19,-158,38,58,'#182827');for(let i of [-153,-144,-107])box(-20,i,40,4,'#c99551');
   path('M-19 -103Q-37 -53 0 7Q30 -36 19 -103Z',grad(-103,109,'#e2c89b','#5c5140','#061c18'));
   for(let j=0;j<15;j++)line(-13+rand()*27,-91,1,4,'#fff4dc28',.8)
  })
 }
 box(0,834,540,126,grad(834,126,'#f5efda00','#f5efdaeb','#f5efda'));center(title,270,889,20,k,song);center(scope,270,929,15,k,song);grain(.083)
}
// 05: a physical cartridge seats in the console before its display boots.
function arcade(t){
 const dk='#17122d',pu='#6d52c9',lime='#55f1bf',am='#ffd25b',hot='#f65c64',ice='#fff3c4';
 fill(grad(0,960,'#1c1550','#7959da','#f2a089'));
 const px=(x,y,w,h,col)=>box(round(x/4)*4,round(y/4)*4,round(w/4)*4,round(h/4)*4,col);
 function block(x,y,w,h,col,b=dk){for(let m of [5,0]){box(x-m+8,y-m,w+2*m-16,h+2*m,m?b:col);box(x-m,y-m+8,w+2*m,h+2*m-16,m?b:col)}}
 for(let j=0;j<105;j++){let x=rand()*540,y=(rand()*1040+t*13)%1040;px(x,y,4,4,ice);if(j%7===0){px(x-8,y,20,4,ice);px(x,y-8,4,20,ice)}}
 let load=ease(t,.52,1.43),power=out(t,1.38,1.82),start=ease(t,1.68,2.87);
 let Y=407-215*load+9*sin(PI*step(t,1.43,1.66));
 at(270,144+load*178,.046*(1-load),1,()=>{
 block(-132,-100,264,324,'#aa97e7');px(-119,-94,237,8,'#ece9ff');
 block(-105,-72,210,141,pu);center(year,0,8,71,ice,mono,850,186);center('YEAR QUEST',0,44,19,lime,mono,800)
 for(let i=0;i<16;i++)px(-119+i*15,171,11,47,am);poly([-19,103,19,103,0,127],dk)
 })
 if(power)opacity(power,()=>{center('PLAYER  01    /    '+owner,270,75,20,lime,mono,800);center('年度存档',270,142,46,am,CN,900)})
 at(0,Y,0,1,()=>{
 block(43,-7,454,619,'#a95836');block(41,-13,458,606,am);px(52,-8,435,8,ice);
 block(70,24,400,366,'#443968');block(87,44,366,301,dk);
 for(let j=0;j<6;j++)px(350+j*14,362,8,16,dk);
 circle(101,369,6,power?lime:hot);txt('POWER',117,375,14,ice,mono)
 if(t<1.38){center('INSERT  GAME',270,194,28,'#9b90c2',mono,700);center('插入年度卡带',270,242,23,ice,CN,700)}
 if(power>0)clip(88,193-150*power,364,300*power,()=>{
   box(88,43,364,303,dk);for(let j=0;j<37;j++)box(88,43+j*8,364,2,'#312858')
   center(amt,270,179,85,am,mono,900,320);center(measure,270,224,23,lime,mono,800)
   center('换来了什么？',270,298,34,ice,CN,850,307);
   box(88,325,364*start,6,lime);opacity(1-power,()=>box(88,43,364,303,ice))
 })
 px(85,469,118,39,dk);px(125,430,39,118,dk);px(137,477,16,16,pu);
 for(let k=0;k<2;k++){let y=504-k*34,x=350+k*66;block(x-24,y-21,48,49,'#a62f46');block(x-24,y-27+(k?9*ease(t,4.48,4.68):0),48,45,k?hot:lime);center(k?'A':'B',x,y+6,25,dk,mono,900)}
 for(let x of [206,261])block(x,560,41,7,pu);
 })
 opacity(power,()=>{center('▶  开始回顾',270,856,27,dk,CN,800);center(scope,270,916,16,dk,mono,700)})
 
}
// 07: the plan rises floor by floor, keeping all dimensions in one projection.
function draft(t){
 const W='#e4faff',L='#d6ff7c',B='#0939a5';
 fill(grad(0,960,'#092b88','#1043bb','#062f8f'));
 for(let j=0;j<960;j+=18){let col=j%90?'#fff1':'#c4f5ff33';line(0,j,540,j,col);line(j,0,j,960,col)}
 stroke(19,22,502,912,'#cefaff91');for(let x of [19,521])for(let y of [22,934])plus(x,y,9,W);
 txt('年度建造图',40,79,30,W,CN,700);txt('S–00   /   '+year,495,78,20,L,mono,600,'right');line(20,102,520,102,W)
 const phase=ease(t,.03,1.55),theta=.70+.10*sin(t*.74);
 function P(x,y,z){return [270+x*cos(theta)-y*sin(theta),588+.5*(x*sin(theta)+y*cos(theta))-z]}
 function link(a,b,col=W,d=1){line(...P(...a),...P(...b),col,d)}
 function face(v,col,edge=W,d=1){const pts=v.map(p=>P(...p));poly(pts.flat(),col);for(let k=0;k<pts.length;k++)line(...pts[k],...pts[(k+1)%pts.length],edge,d)}
 opacity(phase,()=>{for(let j=-168;j<=168;j+=24){link([j,-155,0],[j,155,0],'#71eeff55');link([-163,j,0],[163,j,0],'#71eeff55')}
 for(let x of [-145,145])for(let y of [-127,127])plus(...P(x,y,0),8,L,1.7)});
 function tower(x,y,w,h,levels,delay){
  let corners=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],progress=out(t,delay,delay+2.23),height=progress*levels*24;
  if(!height)return;
  for(let k of [1,2]){
   let a=corners[k],b=corners[k+1];
   face([[...a,0],[...b,0],[...b,height],[...a,height]],k===1?'#0f48bd':'#062681');
   for(let z=0;z<height;z+=24)link([...a,z],[...b,z],'#a5efff');
   for(let i=1;i<6;i++){let X=mix(a[0],b[0],i/6),Y=mix(a[1],b[1],i/6);link([X,Y,0],[X,Y,height],'#b9ebffa0',.8)}
  }
  face(corners.map(v=>[...v,height]),'#3776cf',W,1.3);
  for(let j=0;j<w;j+=11)link([x+j,y,height],[x+j,y+h,height],'#a2ffff7a');
  if(progress<.997)for(let [X,Y] of corners){link([X,Y,height],[X,Y,height+24],L);plus(...P(X,Y,height),4,L)}
 }
 tower(-117,-102,113,110,11,.24);tower(19,-101,92,112,7,.76);tower(-112,26,94,83,5,1.04);tower(3,35,109,75,3,1.3);
 let a=out(t,1.24,2.6);
 for(let [x,y,u,v] of [[45,166,45,635],[490,166,490,635]]){line(x,y,u,v,'#d4f2ff88');for(let yy=y;yy<v;yy+=13)line(x,yy,x+5,yy,W)}
 let sy=665-481*ease(t,.36,3.24);
 line(39,sy,500,sy,L,1.2);plus(481,sy,10,L,2.3);
 txt('年度用量   /   可查记录',68,155,17,W,mono,600);
 opacity(a,()=>{txt(amt,64,267,114,L,din,700,'left',266);txt(measure,345,255,26,W,CN,600,'left',124)})
 opacity(1-ease(t,.85,1.21),()=>txt('从一张图纸开始',68,241,44,W,CN,600,'left',409));
 line(20,745,521,745,W,2);center('这一年，建成了什么？',270,817,39,W,CN,650,458);
 line(19,852,521,852,W);line(321,852,321,934,W);txt('截至  '+stamp,41,904,19,W,mono);center(owner,421,904,21,L,CN,600,160)
}
// 08: two cut-paper leaves move away from a backlit rosette.
function lantern(t){
 const wine='#6d0c16',red='#b61923',verm='#e33620',gold='#ffca74',paper='#fff0bf';
 let p=ease(t,.47,2.51),l=out(t,.08,2.8);
 fill(grad(0,960,'#65091a','#bd1922','#710e17'));
 glow(270,418,493,'#ff922ac9','#8e080500');
 function flower(x,y,r,a,f,g){at(x,y,a,r,()=>{
  for(let i=0;i<8;i++){c.rotate(TAU/8);path('M0 0 Q-.41 -.66 0 -1 Q.41 -.66 0 0Z',f);circle(0,-.69,.068,g)}
  circle(0,0,.24,g);circle(0,0,.127,f)
 })}
 const rad=228;
 at(270,440,0,1,()=>{
  soft(0,6,16,'#470701a9',()=>circle(0,0,rad+7,wine));
  circle(0,0,rad+2,gold);circle(0,0,rad,red);circle(0,0,rad-5,paper);
  for(let j=0;j<32;j++)at(0,0,TAU*j/32+.16*l,1,()=>{
   poly([-20,-224,0,-206,20,-224],red);circle(0,-214,3,paper);
   if(j%2===0)flower(0,-187,20,0,red,paper)
  })
  center('年度清单',0,-96,24,wine,song,650);center(amt,0,-4,92,red,sFont,700,307);center(measure,0,42,26,wine,song)
  center('换来了什么？',0,109,30,red,song,750,275)
 })
 for(let side of [-1,1])at(270+260*p*side,0,0,1,()=>{
  c.scale(side,1);
  soft(-3,0,9,'#5a0711b0',()=>box(0,132,274,615,wine));
  for(let x of [9,19,253])line(x,132,x,747,gold,2)
  for(let y of [146,730])line(0,y,274,y,gold,2)
  for(let x=40;x<268;x+=58)for(let y=193;y<731;y+=58)at(x,y,PI/4,1,()=>stroke(-20,-20,40,40,'#d94c25',3));
  for(let y of [230,667])flower(131,y,61,.07*sin(t*2),gold,red);
  for(let r of [151,140,118])arc(0,440,r,-PI/2,PI/2,r===140?gold:verm,5)
  for(let j=0;j<13;j++)at(0,440,-PI/2+j*PI/12,1,()=>flower(115,0,19,j*.17,gold,wine));
  arc(0,440,82,-PI/2,PI/2,red,12);arc(0,440,78,-PI/2,PI/2,gold,2);
  for(let j=-3;j<=3;j++)at(0,440,j*.41,1,()=>poly([12,0,64,-7,76,0,64,7],gold))
 })
 for(let x of [60,480])at(x,0,.061*sin(1.8*t+x),1,()=>{
  line(0,0,0,56,gold,2);circle(0,82,32,verm);arc(0,82,30,0,TAU,gold,1.6);
  for(let s of [.34,.69])save(()=>{c.scale(s,1);arc(0,82,31,0,TAU,gold,2)});
  for(let y of [47,110])box(-12,y,24,7,gold);line(0,117,0,168,gold,3)
 });
 for(let i=0;i<9;i++)for(let k=0;k<4;k++)arc(68*i,954,21+7*k,PI,TAU,'#ffcc727d',1.3);
 center('灯下启封',270,97,44,paper,song,750);
 center(yrCN+'    ·    '+owner,270,808,26,paper,song,650);
 center(scope,270,869,17,gold,song);
 for(let j=0;j<86;j++){let x=rand()*540,y=(rand()*960-t*23+960)%960;if(abs(x-270)>215||y>738||y<172)circle(x,y,1.3*rand(),gold)}
 grain(.062)
}
// 09: offset strips of type lock to a modular grid and change register.
function typegrid(t){
 let R='#ec3517',D='#161712',W='#f6f3ed',p=ease(t,1.28,2.46);
 fill(W);
 let spin=out(t,0,2.2);
 for(let x of [27,270,513])line(x,22,x,931,'#16171219');
 box(27,42,486,7,D);txt('年度清单',28,99,29,D,CN,800);txt(owner,510,98,26,D,CN,750,'right',259);
 for(let j=0;j<4;j++){
  let x=j%2*244+27,y=floor(j/2)*296+127,u=out(t,.08*j,.73+.08*j);
  clip(x,y,241,292,()=>{
   at(x+119+(j%2?-1:1)*(1-u)*287,y-327*ease(t,1.45+.131*j,2.24+.13*j),0,1,()=>{
    if(j===1)circle(0,143,122,R);
    center(year[j],0,257,321,j===1?W:j===2?R:D,sans,850,229)
   })
  })
 }
 const numT=out(t,1.52,2.92);
 for(let k=0;k<6;k++){
  let u=ease(t,1.54+k*.11,2.32+k*.11);
  if(!u)continue;
  clip(22,127+k*97,496,97.5,()=>{
   at((k%2?1:-1)*515*(1-u),0,0,1,()=>{
    box(22,127,496,591,W);
    txt(amt,15,357,205,D,sans,850,'left',491);
    txt(measure,27,455,70,D,sans,750,'left',467);
    circle(395,598,114,R);
    for(let j=0;j<22;j++)at(395,598,j*TAU/22+numT*1.75+.15*t,1,()=>box(42,-2.4,76,4.8,W));
    txt(year,26,576,90,R,sans,850,'left',238);
    txt('用量估算',29,638,33,D,CN,800);
   })
  })
 }
 box(27,748,486*spin,7,D);
 txt(p>.5?'换来了什么？':'把这一年拼起来',26,841,67,D,CN,900,'left',484);
 txt('AI YEAR    /    '+stamp,28,908,20,D,mono,600);
 box(476,880,32,32,R)
}
// 10: ignition, ascent, stage separation into an orbit above the planet.
function launchFlight(t){
 let up=ease(t,.65,3.34),ign=out(t,.8,1.56),af=out(t,1.48,3.1),D='#020716',W='#eaf8ff',L='#8fe8ff';
 fill(grad(0,960,D,'#0b1732','#122043'));
 for(let j=0;j<320;j++){let x=rand()*540,y=(rand()*960+up*(236+rand()*513)+t*7)%960;
  line(x,y,x,y+rand()*1.3+9*sin(up*PI),j%4?'#e7faff8f':'#87cbffaa',rand()*1.6)}
 at(270,1047+106*up,-.11+up*.18,1,()=>{c.shadowBlur=38;c.shadowColor='#5aabff';c.drawImage(planet(),-465,-465,930,930)});
 glow(119,614+125*up,192,'#99caff73','#4584ff00');
 const x=270+up*153+12*sin(t*1.2),y=503-307*up;
 opacity(af,()=>{arc(270,1153,657,-2.34,-.71,'#a2e1ff69',1);arc(270,1153,660,-2.34,-.71,'#89def773',1);
 for(let j=0;j<49;j++)at(270,1153,-.73+j*.0304,1,()=>line(0,-655,0,-(j%4?662:672),L));
 star(270+660*sin(t*.25-1),1153-660*cos(t*.25-1),10,L)})
 const s=1.23-.83*up;
 at(x,y,up*.72,s,()=>{
  if(ign>0){
   const z=98+ign*(155+12*sin(t*50));glow(0,107,138*ign,'#fcad4cca','#f9611100');
   path('M-19 81Q-40 134 0 '+z+'Q40 134 19 81Z',grad(90,z-90,'#fffec4','#ff8544','#f5321200'));
   path('M-10 83Q-23 114 0 '+(z*.82)+'Q23 114 10 83Z',grad(84,110,'#fff','#a7e7ff00'))
  }
  for(let dir of [-1,1])save(()=>{c.scale(dir,1);poly([21,14,48,61,48,90,16,60],'#e06943');
    opacity(1-ease(up,.61,.85),()=>at(33+45*up,31+236*up*up,up*.4,1,()=>{lozenge(-9,-49,19,111,8,'#a4b8d0');box(-9,10,19,11,'#de6747');box(-6,57,12,11,'#54657b')}))})
  let g=c.createLinearGradient(-25,0,25,0);['#95a6c1','#fff','#8299b6','#43536d'].forEach((a,k)=>g.addColorStop(k/3,a));
  path('M-24 66V-39Q-23 -82 0 -116Q23 -82 24 -39V66Z',g);
  path('M-17 -78Q-10 -101 0 -116Q10 -101 17 -78Z','#e06439');
  box(-24,41,48,13,'#dc5e39');poly([-13,66,13,66,21,86,-21,86],'#6a7b94');
  circle(0,-30,16,'#546d87');circle(0,-30,11,'#123b5b');arc(0,-30,9,PI,PI*1.48,W,2);center(year,0,20,13,'#19263c',mono,800)
 })
 txt('MISSION    /    '+year,37,71,19,L,mono,500);txt(owner,501,71,19,W,CN,500,'right',228);
 opacity(1-ease(t,.94,1.46),()=>{center('准备升空',270,208,52,W,CN,300);center('T  −  0'+max(0,3-floor(t*4)),270,271,28,L,mono)})
 opacity(af,()=>{txt(amt,30,292,119,W,sans,250,'left',322);txt(measure,39,352,32,L,CN,400);
 txt('这趟旅程，',37,449,43,W,CN,500);txt('带回了什么？',37,511,43,W,CN,500)});
 center(scope,270,896,17,W,CN,400)
}
const all=[mail,pressIntro,light,brush,arcade,rewind,draft,lantern,typegrid,launchFlight];
function reveal(id,a,b,q){
 let u=ease(q,0,1),l=sin(u*PI);
 if(id===5){
  c.drawImage(a,0,0,540,960);
  opacity(l,()=>arc(270,471,171+u*505,0,TAU,gold,4));
  save(()=>{c.beginPath();c.arc(270,471,170+u*506,0,TAU);c.clip();c.globalAlpha=cl(u*3);c.drawImage(b,0,0,540,960)});
  opacity(l*.53,()=>glow(268,480,661,'#fff5c8','#f6741921'))
 }else transition(id,a,b,q)
}
return {draw:(id,t)=>{seed=823;all[id](t)},reveal,shared:{firstLabel,firstMonth,chosen,strip,pale,moss,scarlet,brass,letter,sFont,w,dd,soft,grain,center,longline,place,sew,postmark,postage,fastener,cord,D,ivory,gold,reelWheel}}
})();
