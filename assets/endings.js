// Paired with openings.js. Every theme closes inside the final five seconds.
const ending=(()=>{
const {firstLabel,firstMonth,chosen,strip,pale,moss,scarlet,brass,letter,sFont,w,dd,soft,grain,center,longline,place,sew,postmark,postage,fastener,cord,D,ivory,gold,reelWheel}=opening.shared;
const nextYear=String(+year+1);
function mailEnd(t){
 let pull=1-ease(t,2.74,3.51),open=1-ease(t,2.1,2.84),show=1-ease(t,1.6,2.59),leave=0,bob=1;
 fill(grad(0,960,'#062f29','#18554a','#0b342c'));
 glow(360,80,653,'#ffebb42b','#e8bb6300');
 const desk=plate('linen',540,960,()=>{for(let k=0;k<9000;k++){let x=rand()*540,y=rand()*960;line(x,y,x+rand()*4,y+rand()*2,'#f5f2ba16',.55)}},2);c.drawImage(desk,0,0,540,960);
 for(let i of [19,24])stroke(i,i,540-2*i,960-2*i,'#ffd7985c',.8)
 for(let x of [24,516])for(let y of [24,936])star(x,y,6,brass)
 opacity(1-show,()=>{longline('岁 末 回 信',270,92,24,pale,30,song);opacity(ease(t,3.62,4.1),()=>{center('明年，咱们接着做。',270,885,28,pale,kai);let k=ease(t,3.77,4.43);for(let i of [-1,1])line(270+134*i,874,270+(134+48*k)*i,874,brass)})})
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
 // Return the four prints in staggered order.
 const arr=[[0,-113,181,-.092],[1,109,165,.074],[2,-113,382,.047],[3,108,377,-.058]];
 for(let [slot,X,Y,q] of arr){
  const i=chosen[slot];
  let u=1-ease(t,1.23+(3-slot)*.116,1.98+(3-slot)*.125);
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
 opacity(ease(t,1.68,2.27),()=>{
  opacity(ease(t,2.7,2.99),()=>cord(()=>{let a=175,b=282;
   c.moveTo(0,b);c.bezierCurveTo(38,b+29,21,b-32,-13,a+20+pull*99);
   c.bezierCurveTo(-50+70*pull,a-54+pull*105,44+16*pull,a-32+pull*91,18+50*pull,a+18+pull*117);
   c.bezierCurveTo(-5+180*pull,239,-68+315*pull,339,71+317*pull,293-166*pull)}))
  fastener(0,282);
  soft(1,2,3,'#652c1533',()=>box(-195,342,390,230,'#fdf0ce'));
  stroke(-187,350,374,214,'#ab8153',.8);
  postage(102,366);let h=out(t,3.49,3.68);
  opacity(h,()=>postmark(79,420,45*(1+.84*(1-h)-.08*sin(PI*step(t,3.68,3.85))),-.26-.13*(1-h)));
  clip(-172,366,353*ease(t,2.28,3.47),151,()=>{
  txt('寄给',-159,413,39,moss,kai,700);txt(String(+year+1),-165,494,89,moss,sFont,550,'left',200);txt('年的你',44,499,39,moss,kai,650,'left',126)});
  line(-161,518,164,518,'#996644');txt('寄件人  /  '+owner,-160,546,16,'#92542b',song,600)
 });
 let sink=ease(t,1.31,1.93);at(0,267*sink,0,1,()=>opacity(1-sink,()=>{
  soft(0,6,5,'#3d210940',()=>box(-208,43,416,316,letter));stroke(-197,53,394,296,'#b78d50');
  center(owner+'   ·   '+year+' 年度清单',0,98,20,moss,song);
  line(-161,114,161,114,'#b0906d')
  center(answer[0],0,187,39,moss,kai,700,362);
  center(answer[1],0,251,37,scarlet,kai,700,366);
  center('·    '+year+'    ·',0,320,18,moss,sFont,500)
 }));
 grain(.087)
 })
 opacity(show,()=>{longline(chosen.length?'作 品 回 函':'岁 末 回 函',270,55,17,pale,23,song);star(167,56,5,brass);star(373,56,5,brass)})
}
function filmEnd(t){
 const roll=ease(t,.72,1.05)+ease(t,1.25,1.55)+ease(t,1.82,2.12)+ease(t,2.28,2.63);
 const pos=chosen.length===4?4-roll:chosen.length*(1-ease(t,.75,2.64)),index=round(pos),now=strip[index],q=1;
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
      txt('▶    '+year+'.'+dd(m),-186,-185,16,gold,mono,500);
      txt(dd(chosen.indexOf(i)+1)+'   /   '+dd(chosen.length),185,-185,15,gold,mono,500,'right');
      txt(w[i].short,-183,184,28,ivory,song,700,'left',286);txt(w[i].kind,183,183,16,gold,mono,550,'right')
    }else if(i===-1){
      box(-196,-211,392,422,grad(-210,420,'#261818','#170f0b','#2a1915'));
      const r=158+11*q;for(let z of [r,r-8])arc(0,0,z,0,TAU,'#f8cf8aaa',1.4);
      line(-195,0,195,0,'#ffe0ab4a');line(0,-209,0,209,'#ffe0ab4a');
      arc(0,0,r,-PI/2,-PI/2+TAU*cl(t/.79),gold,4);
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
 txt('▶    PLAY',38,72,18,gold,mono,600);
 txt(year+'   /   '+owner,38,108,16,ivory,mono,600);
 txt('最后一格，',34,189,49,ivory,song,800,'left',232);txt(/家乡|故乡/.test(answer.join('')+(w[chosen.at(-1)]?.name||''))&&chosen.length?'留给家乡。':'留给这年。',278,189,49,gold,song,800,'left',229)
 const mon=now===-1?firstMonth:w[now].month;
 txt(dd(mon),28,879,142,ivory,sFont,500,'left',160);txt('月',188,873,36,gold,song,600);
 txt(now===-1?(report.first?'一切从这句开始':'从这一天开始'):w[now].short,503,812,23,ivory,song,600,'right',255);
 const tc=max(0,round(min(t,2.63)*30));txt('00 : 00 : '+dd(floor(tc/30))+' : '+dd(tc%30),501,866,18,gold,mono,500,'right');
 line(34,905,507,905,'#bf87518a');
 for(let j=0;j<=64;j++){let x=34+j*7.38;line(x,906,x,906+(j%8?6:13),'#f7e1b69a')}
 box(35+(chosen.length?1-pos/chosen.length:cl(t/2.64))*466,895,5,31,gold);
 
 const close=ease(t,3.36,4.04),r=590*(1-close);
 if(close>0)at(270,434,close*.63,1,()=>{
  save(()=>{
    c.beginPath();c.rect(-690,-690,1380,1380);c.moveTo(r,0);c.arc(0,0,r,0,TAU);c.clip('evenodd');
    box(-690,-690,1380,1380,'#0b0a0c');
    opacity(1-ease(t,3.9,4.38),()=>{for(let i=0;i<10;i++){
      c.rotate(TAU/10);
      path('M'+r+' 0 q0 210 -620 715',null,'#594037',1.4)
    }});
  })
 });
 opacity(ease(t,3.92,4.17),()=>{
   glow(270,463,314,'#f98a3124','#9a563100');
   at(270,406,0,1,()=>{
    for(let side of [-1,1])line(side*46,0,side*(46+88*ease(t,4.02,4.42)),0,'#b07041')
    circle(0,0,3,gold);arc(0,0,16,0,TAU,gold,1.2);arc(0,0,22,0,TAU,'#9e6743',.8)
   })
   center(chosen.length?'明年，继续拍。':'明年，继续写。',277,507,53,ivory,song,650,417);
   center(year+' → '+nextYear+'    /    '+owner,270,570,19,gold,mono,450,422);
 });
 grain(.096)
}
function pressEnd(t){
 const B='#092487',R='#f13818',P='#ffeacf',D='#06124e';
 fill(R);
 circle(337,346,102,P);
 houses(335,424,1,B,P,R);
 at(0,0,0,.5,()=>mechanics.drive(min(4.12,max(0,t-.34)*1.38)));
 center('年 度 特 刊    /    '+year,270,60,22,P,CN,800);
 line(38,82,502,82,P,3);
 answer.forEach((a,j)=>clip(24,89+j*68,496*ease(t,.23+j*.22,.88+j*.22),76,()=>center(a,270,149+j*68,53,P,CN,900,481)));
 const feed=ease(t,2.15,2.95);
 const hit=out(t,3.13,3.34),pulse=sin(PI*step(t,3.34,3.5));
 at(25,-344*(1-feed)+4*pulse,0,1,()=>{
   c.scale(1,.9);
   soft(3,7,1,'#730f0d88',()=>box(0,-5,490,310,P));
   for(let z of [13,477])for(let u=0;u<10;u++)circle(z,14+30*u,4.5,B);
   for(let i=0;i<35;i++)poly([14*i,303,14*i+7,310,14*i+14,303],P);
   txt('年 度 特 刊',38,56,24,B,CN,850);txt(year+'   /   '+owner,452,55,18,B,mono,700,'right',240);
   box(37,71,416,4,B);
   box(37,92,416,120,D);
   for(let j=0;j<4;j++){
    const flip=j===3?ease(t,3.53,4.04):0;
    let x=94+101*j,h=cos(flip*PI),s=String(+year+(h<0?1:0))[j];
    at(x,152,0,1,()=>{
      box(-48,-6,96,12,'#aa8256');
      c.scale(1,max(.015,abs(h)));
      box(-48,-54,96,108,j===0||j===3?B:R);stroke(-45,-51,90,102,P,1.4);stroke(-41,-47,82,94,P,.8);
      for(let z=4;z>=0;z--)center(s,0,39+z,104,z?D:P,'Impact,'+din,400,76)
      for(let a of [-37,37])for(let b of [-43,43])circle(a,b,1.7,P);
    })
   }
   opacity(ease(t,3.84,4.19),()=>txt('下 期 见',40,276,43,B,CN,950,'left',179));
   opacity(hit,()=>at(351,258,-.106,1+.87*(1-hit)-.08*pulse,()=>{
    box(-101,-32,202,64,P);stroke(-100,-31,200,62,R,4);stroke(-95,-26,190,52,R,1.5);
    center('本期印毕',0,15,42,R,CN,900,174);
   }))
 });
 grain(.095)
}
function scrollEnd(t){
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
 const shut=ease(t,2.03,3.57),left=16+204*shut,right=524-204*shut;
 fill(grad(0,960,'#153b35','#245549','#0d2a23'));
 for(let j=0;j<540;j+=3)line(j,0,j,960,'#f0f0ba09',.8);
 clip(left,74,right-left,802,()=>{
  box(0,74,540,802,grad(74,802,'#faf4e4','#ede6ce','#fbf5ea'));
  circle(110,321+100*ease(t,.4,3.3),59,'#c35338');
  c.drawImage(land,0,0,540,960);
  for(let j=0;j<5;j++)at(104+t*42+31*j,369+16*sin(j*2)-t*21,.2,.9-.09*j,()=>path('M-22 1Q-11 '+(-13+6*sin(t*5+j))+' 0 1Q8 -8 19 -6Q8 -4 0 5Z',k));
  for(let [col,str] of [answer[0],answer[1]].entries())for(let [i,z] of [...str].entries())opacity(out(t,.34+col*.4+i*.061,.61+col*.4+i*.061),()=>center(z,423-58*col,142+min(39,323/str.length)*i,min(35,298/str.length),k,kai,600));
  opacity(ease(t,2.69,3.36),()=>box(202,74,150,802,'#ead9b6'));
  for(let y of [85,861])line(0,y,540,y,'#b48755',2);
 });
 for(let x of [left,right])at(x,0,0,1,()=>{
  soft(3,0,7,'#011e19aa',()=>box(-14,52,28,844,'#714526'));
  for(let j=-14;j<14;j++)box(j,73,1.2,804,'hsl(40,47%,'+(54+32*cos(j*.12+.57)+3*sin(t*12+j)*sin(PI*shut))+'%)');
  for(let y of [50,882]){lozenge(-17,y,34,21,3,'#442619');box(-17,y+7,34,4,'#d6ad60')}
 });
 opacity(ease(t,2.94,3.53),()=>{
  stroke(234,167,72,533,'#ae8450');stroke(238,171,64,525,'#ae8450');
  [...'山河入卷'].forEach((z,i)=>center(z,270,249+65*i,45,k,kai,700));
  [...yrCN].forEach((z,i)=>center(z,270,509+32*i,22,k,song));
  let h=out(t,3.53,3.81);opacity(h,()=>at(270,757,-.06,1+.68*(1-h),()=>{
   box(-30,-30,60,60,red);stroke(-27,-27,54,54,pale,1.2);
   [...'岁末收藏'].forEach((z,j)=>center(z,(.5-floor(j/2))*24,(j%2)*24-3,22,pale,kai))
  }))
 });
 opacity(ease(t,3.44,3.99),()=>{for(let [j,s] of ['这一卷，收好了。','来年，再落一笔。'].entries())[...s].forEach((z,i)=>center(z,413-j*286,284+i*58,36,pale,kai))});
 grain(.096)
}
function saveEnd(t){
 const dk='#17122d',pu='#6d52c9',lime='#55f1bf',am='#ffd25b',hot='#f65c64',ice='#fff3c4';
 fill(grad(0,960,'#1c1550','#7959da','#f2a089'));
 const px=(x,y,w,h,col)=>box(round(x/4)*4,round(y/4)*4,round(w/4)*4,round(h/4)*4,col);
 function block(x,y,w,h,col,b=dk){for(let m of [5,0]){box(x-m+8,y-m,w+2*m-16,h+2*m,m?b:col);box(x-m,y-m+8,w+2*m,h+2*m-16,m?b:col)}}
 for(let j=0;j<105;j++){let x=rand()*540,y=(rand()*1040+t*13)%1040;px(x,y,4,4,ice);if(j%7===0){px(x-8,y,20,4,ice);px(x,y-8,4,20,ice)}}
 let load=1-ease(t,2.55,3.48),power=1-ease(t,2.21,2.63),start=ease(t,.74,1.91);
 save(()=>{let scale=.794+.206*load;c.translate(270*(1-scale),6*(1-load));c.scale(scale,scale);
 let Y=407-215*load+6*sin(PI*step(t,3.48,3.66));
 at(270,144+load*178-16*sin(PI*load),.046*(1-load),1,()=>{
 block(-132,-100,264,324,'#aa97e7');px(-119,-94,237,8,'#ece9ff');
 block(-105,-72,210,141,pu);center(year,0,8,71,ice,mono,850,186);center('YEAR QUEST',0,44,19,lime,mono,800)
 for(let i=0;i<16;i++)px(-119+i*15,171,11,47,am);poly([-19,103,19,103,0,127],dk)
 })
 if(power)opacity(load,()=>{center('PLAYER  01    /    '+owner,270,75,20,lime,mono,800);center('保存进度',270,142,46,am,CN,900)})
 at(0,Y,0,1,()=>{
 block(43,-7,454,619,'#a95836');block(41,-13,458,606,am);px(52,-8,435,8,ice);
 block(70,24,400,366,'#443968');block(87,44,366,301,dk);
 for(let j=0;j<6;j++)px(350+j*14,362,8,16,dk);
 circle(101,369,6,power||start===1?lime:hot);txt('POWER',117,375,14,ice,mono)
 if(!power)opacity(ease(t,2.8,3.28),()=>{
   for(let m=0;m<7;m++)for(let j=0;j<9;j++)if(['011101110','111111111','111111111','011111110','001111100','000111000','000010000'][m][j]==='1')px(218+j*12,91+m*12,12,12,(m===1&&j===2)?ice:hot);
   center('存档完成',270,249,44,lime,CN,850);center(year+'  /  SAVED',270,300,19,ice,mono)
 })
 if(power>0)clip(88,193-150*power,364,300*power,()=>{
  box(88,43,364,303,dk);for(let j=0;j<37;j++)box(88,43+j*8,364,2,'#312858');
  center(start===1?'SAVED':'SAVE  01',270,110,30,lime,mono,800);
  center(N+' 天',270,201,67,am,CN,900,320);center('有记录的日子',270,243,23,ice);
  for(let j=0;j<16;j++)px(114+j*20,279,16,28,j<round(16*start)?lime:pu)
 })
 px(85,469,118,39,dk);px(125,430,39,118,dk);px(137,477,16,16,pu);
 for(let k=0;k<2;k++){let y=504-k*34,x=350+k*66;block(x-24,y-21,48,49,'#a62f46');block(x-24,y-27+(k?9*sin(PI*step(t,.48,.96)):0),48,45,k?hot:lime);center(k?'A':'B',x,y+6,25,dk,mono,900)}
 for(let x of [206,261])block(x,560,41,7,pu);
 })
 });
 opacity(ease(t,3.27,3.74),()=>{center('下一关，'+nextYear+'。',279,866,38,dk,CN,900);center('PRESS  A  TO  CONTINUE',270,914,17,dk,mono,700)})
}
function cityEnd(t){
 const W='#e4faff',L='#d6ff7c',B='#0939a5';
 fill(grad(0,960,'#092b88','#1043bb','#062f8f'));
 for(let j=0;j<960;j+=18){let col=j%90?'#fff1':'#c4f5ff33';line(0,j,540,j,col);line(j,0,j,960,col)}
 stroke(19,22,502,912,'#cefaff91');for(let x of [19,521])for(let y of [22,934])plus(x,y,9,W);
 txt('年度竣工图',40,79,30,W,CN,700);txt('S–12   /   '+year,495,78,20,L,mono,600,'right');line(20,102,520,102,W)
 const phase=1,theta=.48+.29*ease(t,.3,3.58);
 function P(x,y,z){return [270+x*cos(theta)-y*sin(theta),588+.5*(x*sin(theta)+y*cos(theta))-z]}
 function link(a,b,col=W,d=1){line(...P(...a),...P(...b),col,d)}
 function face(v,col,edge=W,d=1){const pts=v.map(p=>P(...p));poly(pts.flat(),col);for(let k=0;k<pts.length;k++)line(...pts[k],...pts[(k+1)%pts.length],edge,d)}
 opacity(phase,()=>{for(let j=-168;j<=168;j+=24){link([j,-155,0],[j,155,0],'#71eeff55');link([-163,j,0],[163,j,0],'#71eeff55')}
 for(let x of [-145,145])for(let y of [-127,127])plus(...P(x,y,0),8,L,1.7)});
 function tower(x,y,w,h,levels,delay){
  let corners=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],progress=1,height=progress*levels*24;
  if(!height)return;
  for(let k of [1,2]){
   let a=corners[k],b=corners[k+1];
   face([[...a,0],[...b,0],[...b,height],[...a,height]],k===1?'#0f48bd':'#062681');
   for(let z=0;z<height;z+=24)link([...a,z],[...b,z],'#a5efff');
   for(let i=1;i<6;i++){let X=mix(a[0],b[0],i/6),Y=mix(a[1],b[1],i/6);link([X,Y,0],[X,Y,height],'#b9ebffa0',.8)}
   // Occupancy wave moves behind the scanning plane.
   for(let i=0;i<6;i++)for(let floorNo=0;floorNo<levels;floorNo++){
    const z=floorNo*24+4;
    const edge=(u,h)=>[mix(a[0],b[0],(i+u)/6),mix(a[1],b[1],(i+u)/6),h];
    const trigger=.64+.146*floorNo+delay*.54+.09*((i*7+floorNo*3+k)%5);
    if((floorNo*3+i*5+k+levels)%7>1)opacity(out(t,trigger,trigger+.21),()=>poly([edge(.14,z),edge(.86,z),edge(.86,z+16),edge(.14,z+16)].map(v=>P(...v)).flat(),k===1?L:'#75ecff'))
   }
  }
  face(corners.map(v=>[...v,height]),'#3776cf',W,1.3);
  for(let j=0;j<w;j+=11)link([x+j,y,height],[x+j,y+h,height],'#a2ffff7a');
  if(progress<.997)for(let [X,Y] of corners){link([X,Y,height],[X,Y,height+24],L);plus(...P(X,Y,height),4,L)}
 }
 tower(-117,-102,113,110,11,.24);tower(19,-101,92,112,7,.76);tower(-112,26,94,83,5,1.04);tower(3,35,109,75,3,1.3);
 let a=out(t,1.24,2.6);
 for(let [x,y,u,v] of [[45,166,45,635],[490,166,490,635]]){line(x,y,u,v,'#d4f2ff88');for(let yy=y;yy<v;yy+=13)line(x,yy,x+5,yy,W)}
 let sy=678-470*ease(t,.39,3.02);
 opacity(1-ease(t,2.85,3.24),()=>{line(39,sy,500,sy,L,1.2);plus(481,sy,10,L,2.3)});
 txt('AS BUILT   /   '+stamp,68,155,17,W,mono,600);
 clip(55,169,428*ease(t,.52,1.47),81,()=>txt('从线条，到灯火。',64,230,45,W,CN,670,'left',412));
 opacity(out(t,2.77,3.08),()=>at(401,674,-.19,1+.63*(1-out(t,2.77,3.08)),()=>{
   box(-76,-29,152,58,B);stroke(-76,-29,152,58,L,3);stroke(-71,-24,142,48,L);center('竣工归档',0,11,30,L,CN,800)
 }));
 line(20,745,521,745,W,2);
 opacity(out(t,1.1,1.76),()=>center('这一年，想法有了住处。',270,815,38,W,CN,650,458));
 line(19,852,521,852,W);line(321,852,321,934,W);
 txt('下一张图纸   /   '+nextYear,41,905,21,L,CN,650,'left',261);center(owner,421,904,21,W,CN,600,161)
}
function windowEnd(t){
 const wine='#6d0c16',red='#b61923',verm='#e33620',gold='#ffca74',paper='#fff0bf';
 let p=1-ease(t,1.79,3.38),l=out(t,.08,2.8);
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
  circle(0,-57,76,gold);circle(0,-56,62,'#ffdf90');
  clip(-159,-112,318,243,()=>{
   for(let j=0;j<5;j++){let x=(j-2)*58,y=38+24*sin(j*2.4);
    box(x-26,y,52,122,red);poly([x-33,y,x,y-37,x+33,y],wine);
    for(let side of [-1,1])box(x+side*11-7,y+11,14,23,t>.53+.22*j?gold:wine);
    path('M'+(x-9)+' '+(y-32)+'q-17 -22 -3 -32t-2 -31',null,'#b41a2059',2)
   }
   for(let j=0;j<3;j++)at(-124+t*41+j*37,-84+11*sin(j*3+t),.2,1,()=>path('M-14 -4Q-6 -5 0 3Q7 -6 14 -4Q9 -2 0 8Z',red))
  });
  for(let j=0;j<12;j++)circle(-132+j*24,119+10*cos(j),22,wine)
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
 center('万家灯火',270,97,44,paper,song,750);
 const h=out(t,3.28,3.85);
 opacity(h,()=>at(270,440,.47*(1-h),.28+.72*h,()=>{
  glow(0,0,163,'#ffe083ab','#ef4f1000');circle(0,0,86,wine);circle(0,0,82,gold);
  poly([0,-77,77,0,0,77,-77,0],red);center('归',0,25,72,paper,kai,800)
 }));
 center(yrCN+'    ·    '+owner,270,808,26,paper,song,650);
 center('留一盏灯，等你回家。',270,873,34,gold,song);
 for(let j=0;j<86;j++){let x=rand()*540,y=(rand()*960-t*23+960)%960;if(abs(x-270)>215||y>738||y<172)circle(x,y,1.3*rand(),gold)}
 grain(.062)
}
function prismEnd(t){
 const W='#f8f6ff',H='#ffbf83',L='#b6eaff',u=ease(t,.67,2.97),lock=ease(t,2.13,3.26);
 fill(grad(0,960,'#070917','#121631','#070812'));
 glow(270,425,386,'#664dad85','#13244800');
 for(let j=0;j<180;j++)circle(rand()*540,rand()*960,rand()*.91,'#d9daff66');
 longline('LIGHT ARCHIVE',270,66,14,L,19);center(title,270,113,19,W,song,500);
 for(let i=0;i<32;i++){
  let v=ease(t,.57+i*.018,2.37+i*.019),a=mix((i-15.5)*.101,i*TAU/32+.11,v)+.125*t;
  let col=['#8adaff','#c8b1ff','#ffc887','#ffddef'][floor(i/8)];
  at(270,420,a,1,()=>at(0,-134-53*(1-v)*sin(2*t+i*.24),.27+.1*sin(i+t)*(1-u),1,()=>{
   let w=36-15*v,h=122-48*v;
   box(-w,-h,2*w,2*h,grad(-h,2*h,col+'9c',col+'0a','#ffffff02',col+'6a'));
   stroke(-w,-h,2*w,2*h,col+'96',1);
   line(-w,-h,w,-h,col,2);line(w,-h,w,h,col+'7a',1.6);
   if(i%4===0)star(w,-h,4+2*sin(i+t*4),W)
  }))
 }
 opacity(1-lock,()=>{for(let i=-4;i<5;i++)line(542,418+i*19*(1-lock),270,420,['#eb98ff','#95dfff','#7dffca',H,W][abs(i)],1.3);
  glow(270,420,112,'#fffdeaab','#aaaaee00');star(270,420,24,W)});
 opacity(lock,()=>{
  circle(270,420,115,'#0c1130');arc(270,420,115,0,TAU,H,1.4);arc(270,420,107,0,TAU,'#ffeabb66',1);
  for(let j=0;j<N;j++)at(270,420,j*TAU/N+.15,1,()=>line(0,-121,0,j%10?-126:-134,j<S?H:L,1.1));
  center(year,270,432,64,W,sFont,450,190);center('收 藏',270,473,19,H,song,500);
  let a=TAU*ease(t,2.54,4.07)-PI/2;arc(270,420,220,-PI/2,a,H,1);
  let x=270+220*cos(a),y=420+220*sin(a);glow(x,y,42,'#ffcc98bb','#ffcc8800');star(x,y,13,W);
 });
 opacity(1-ease(t,1.93,2.61),()=>{center('第一束光，照亮了什么？',270,784,35,W,song,500)});
 opacity(ease(t,2.57,3.33),()=>{center('把这 '+N+' 天的光，',270,767,43,W,song,500);center('留给明年。',270,833,43,H,song,600);center(owner+'    /    '+stamp,270,922,16,L,mono,500)})
}
function gridEnd(t){
 const R='#ec3517',D='#161712',W='#f6f3ed';
 fill(W);for(let x of [27,270,513])line(x,22,x,931,'#16171219');
 box(27,42,486,7,D);txt('年度清单',28,99,29,D,CN,800);txt(owner,510,98,26,D,CN,750,'right',259);
 for(let k=0;k<6;k++)clip(24,123+k*101,492,101.2,()=>{
  let p=ease(t,1.14+k*.078,1.77+k*.078);
  at((k%2?1:-1)*512*p,0,0,1,()=>{
   txt(String(N),11,391,274,D,sans,900,'left',492);
   txt('天有记录',29,493,69,D,CN,850);
   txt(year,22,697,112,R,sans,850,'left',244);
  })
 });
 for(let j=0;j<4;j++){
  let x=j%2*244+27,y=floor(j/2)*296+127,u=out(t,1.37+.19*j,2.39+.19*j);
  clip(x,y,242,292,()=>{
   at(x+119+(j%2?1:-1)*(1-u)*287,y,0,1,()=>{
    if(j===1)circle(0,143,121,R);
    let f=ease(t,3.03+.092*j,3.61+.092*j);
    for(let i=0;i<7;i++)clip(-120,42*i,240,42.5,()=>{
      let q=ease(f,i*.058,.63+i*.058);
      for(let m=0;m<2;m++)center((m?nextYear:year)[j],(m-q)*(i%2?-243:243),257,321,j===1?W:j===2?R:D,sans,850,229);
    })
   })
  })
 }
 let q=ease(t,1.16,2.48);
 opacity(1-ease(t,2.29,2.64),()=>at(396-147*sin(q*PI),607-335*q,4*q+.28*t,1,()=>{
  circle(0,0,115,R);for(let j=0;j<22;j++)at(0,0,j*TAU/22,1,()=>box(42,-2,74,4,W))
 }));
 box(27,748,486,7,D);let f=ease(t,2.8,3.54);
 clip(24,773,495,96,()=>{for(let j=0;j<2;j++)txt(['这一年，收版。','下一页，开版。'][j],26,841+(j-f)*108,66,D,CN,900,'left',485)});
 txt('AI YEAR    /    '+year+'  →  '+nextYear,28,908,20,D,mono,600);box(476,880,32,32,R)
}
function orbitEnd(t){
 const W='#eaf8ff',L='#8fe8ff',H='#ffb66a',d=ease(t,.35,3.39),chute=ease(t,1.62,2.37);
 fill(grad(0,960,'#020716','#0b1732','#122043'));
 for(let j=0;j<320;j++){let x=rand()*540,y=(rand()*960-t*9+960)%960;line(x,y,x,y+1+rand()*1.3,j%4?'#e7faff8f':'#87cbffaa',rand()*1.6)}
 at(270,1179-61*d,.14-.17*d,1,()=>{c.shadowBlur=47;c.shadowColor='#5aabff';c.drawImage(planet(),-465,-465,930,930)});
 glow(126,690,210,'#89caff83','#4584ff00');
 let x=462-205*d-114*sin(PI*d)+14*sin(2*t)*chute*(1-d),y=163+461*d-3*sin(t*6)*sin(d*PI);
 opacity(1-chute,()=>{
  for(let j=1;j<61;j++){let h=max(0,d-j*.005),X=462-205*h-114*sin(PI*h);
   opacity((1-j/61)*.28,()=>circle(X,163+461*h,3+13*(1-j/61),j<24?H:'#e76539'))}
  glow(x,y+21,86,'#ffb854ee','#ff772200')
 });
 at(x,y,.56*(1-chute)*sin(t*2)+.09*chute*sin(3*t),.52+.53*d,()=>{
  if(chute>0){
   let r=114*chute,h=120*chute;
   for(let i=-3;i<=3;i++)line(i*r/3,-h,i*5,-13,'#d0f1ffdb',1.1);
   for(let j=0;j<6;j++){
    let a=-r+j*r/3,b=a+r/3;
    let top=z=>-h-81*chute*sqrt(max(0,1-(z/r)**2));
    c.beginPath();c.moveTo(a,-h);
    for(let m=0;m<=14;m++){let z=mix(a,b,m/14);c.lineTo(z,top(z))}
    c.lineTo(b,-h);c.quadraticCurveTo((a+b)/2,-h-10*chute,a,-h);
    c.fillStyle=j%2?'#e76942':'#f6f8f8';c.fill()
   }
  }
  path('M-44 28L-23 -31Q0 -46 23 -31L44 28Q0 51 -44 28Z',grad(-36,75,'#fff','#8aa7c5','#334768'),W,1);
  path('M-41 22Q0 37 41 22L44 31Q0 46 -44 31Z','#e36b43');
  circle(0,-8,15,'#516684');circle(0,-8,11,'#0b314f');arc(0,-8,9,PI,PI*1.5,W,2);center(year,0,19,11,'#142541',mono,800)
 });
 txt('MISSION    /    '+year,37,71,19,L,mono,500);txt(owner,501,71,19,W,CN,500,'right',228);
 opacity(1-ease(t,1.67,2.28),()=>{txt('返回地球',38,190,48,W,CN,350);txt('RE-ENTRY',40,244,20,H,mono,500)});
 opacity(ease(t,2.21,2.86),()=>{center('这一趟，带回了',270,172,31,L,CN,400);answer.forEach((s,i)=>center(s,270,243+59*i,43,W,CN,600,474))});
 opacity(ease(t,3.19,3.72),()=>{for(let i=0;i<3;i++){let q=(t*1.3+i/3)%1;opacity(1-q,()=>arc(257,676,10+q*59,0,TAU,L,2))}star(257,676,11,W);
  center('已抵达，欢迎回家。',270,843,39,W,CN,500,450);center('NEXT MISSION   /   '+nextYear,270,897,18,L,mono,450)})
}

const all=[mailEnd,pressEnd,prismEnd,scrollEnd,saveEnd,filmEnd,cityEnd,windowEnd,gridEnd,orbitEnd];
return {draw(id,t){seed=823;all[id](t)},durations:[.66,.62,.81,.87,.68,.54,.76,.78,.72,.77]};
})();
