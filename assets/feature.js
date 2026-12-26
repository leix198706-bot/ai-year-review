function poly(a,col){let p=new Path2D;for(let j=0;j<a.length;j+=2)p.lineTo(a[j],a[j+1]);p.closePath();path(p,col)}
function craft(i,t){
 const G='#1a5141',R='#b73c1e',P='#fff3d7',u=out(t,.06,1.25);
 fill(grad(0,960,'#f2dfc2','#fff1d3','#caa77c'));
 function shadow(){c.shadowBlur=16;c.shadowColor='#56230970';c.shadowOffsetY=8;c.shadowOffsetX=-4}
 const rise=1-ease(t,0,1.24);
 at(0,rise*505,0,1,()=>{
 circle(416,510-32*ease(t,0,2),62,'#e5943f');
 for(let j=0;j<5;j++){
 save(()=>{shadow();let p=new Path2D(),h=522+j*90;
 for(let x=-20;x<580;x+=6)p.lineTo(x,h+65*sin(x*.009+j*1.8+t*.15)+23*sin(x*.016+j*8));
 p.lineTo(558,990);p.lineTo(-30,990);p.closePath();path(p,['#a7b58b','#718858','#416b52','#294c3c','#133f35'][j])})
 }
 for(let k=0;k<15;k++){
 const x=22+(k*153)%514,y=586+(k*53)%319,z=23+k%6*10;
 if(x>130&&x<425&&y<750)continue;
 poly([x,y,x-z*.56,y+z,x,y+z],k%2?'#dc8e3b':'#a3b479');
 poly([x,y,x+z*.56,y+z,x,y+z],k%2?'#a35624':'#638359')
 }
 save(()=>{shadow();path('M-55 816 Q535 657 211 628 Q45 604 324 536 L382 535 Q150 591 245 592 Q640 632 117 848 Z',P)});
 let fold=out(t,.54,1.91);save(()=>{c.translate(336,545);c.scale(1,max(.01,fold));shadow();houses(0,0,.84,'#eab783','#694430',P)});
 let b=i===2?ease(t,0,3.93):.38+.19*sin(t*.9);
 at(121+b*215,758-b*69,-.21,.80-.23*b,()=>{shadow();van2(0,0,1,P,'#9e361f',G,t)});
 });
 mid(title,79,22,G,song,700,441);line(52,101,488,101,G);
 if(i<2){
 const a=i?dayText:amt;
 at(270,274+76*(1-u),0,1,()=>{
  c.scale(1,.01+.99*u);for(let n=9;n>=0;n--)mid(a,n,159,n?'#813519':R,'Baskerville,serif',700,432,0)
 });
 mid(i?'天有记录':measure,337,33,G,song);
 mid(i?span:'换来了什么？',409,41,G,song)
 }else{
 answer.forEach((x,j)=>opacity(out(t,.14+j*.39,1+j*.39),()=>mid(x,227+j*72,48,R,song,700,472)));
 }
 if(i===2){let p=out(t,3,4.38);at(270,890,0,1,()=>{c.scale(1,p);box(-166,-46,332,86,P);mid('把这一年，折进书里。',8,26,G,song,700,310,0)})}
 else mid(i?report.streakStart+' — '+report.streakEnd:'纸 上 造 物 局',906,19,P,song);
 dust(.122)
}
function press(i,t){
 const B='#0b2086',R='#f03418',P='#ffe7cb',progress=ease(t,.04,2.1);
 fill(i===2?R:B);
 if(!i){
 for(let j=0;j<22;j++)poly([0,55*j,160,55*j-69,0,55*j+23],R);
 at(270,225,0,1+.45*(1-ease(t,0,1.78)),()=>{
 c.translate(-270,-225);let y=211-743*(1-progress);
 box(13,y,507,738,P);
 for(let j=0;j<21;j++)circle(29,y+17+j*35,5,B);
 txt(title,51,y+86,28,B,CN,900,'left',423);line(51,y+110,482,y+110,B,4);
 txt(amt,41,y+358,265,B,'Impact,'+din,400,'left',360);txt(unit,411,y+354,67,B,CN,900,'left',93);
 txt('Token,',48,y+467,112,B,sans,900,'left',440);
 clip(37,y+467,470*ease(t,1.4,2.24),169,()=>txt('换来了什么？',44,y+603,93,R,CN,900,'left',454));
 line(53,y+650,482,y+650,B,3);txt('截至 '+stamp+'  /  本机估算含缓存',55,y+695,19,B);
 at(0,0,0,.5,()=>{box(0,0,1080,360,B);mechanics.roller(0,1486*progress);mechanics.roller(1,1486*progress)})
 })
 }else if(i===1){
 mid('年 度 清 单     /     使 用 记 录',83,23,P);
 at(270,412,-.111,.9,()=>{
 for(let j=15;j>=0;j--){box(-229-j*2,-254+j*6,472,511,P);stroke(-229-j*2,-254+j*6,472,511,B,2)}
 box(-229,-246,472,72,R);for(let x of [-125,130]){circle(x,-204,20,B);lozenge(x-10,-301,20,105,9,P)}
 mid(dayText,138,309,B,'Impact,'+din,400,417,0);
 mid('天有记录',221,49,B,CN,900,332,0);
 for(let j=0;j<6;j++){let q=ease(t,j*.13,.66+j*.13);if(q>=1)continue;at((j%2?1:-1)*728*q,-446*q,2*q,1,()=>{box(-225,-175,466,432,P);stroke(-225,-175,466,432,B,4);mid(String(max(0,N-1-j)),111,255,R,din,700,418,0)})}
 });
 mid(span,839,65,P,CN,900,467);mid(report.streakStart+' — '+report.streakEnd,911,22,P,mono)
 }else{
 circle(337,346,102,P);houses(335,424,1,B,P,R);
 at(0,0,0,.5,()=>mechanics.drive(t));
 mid(title,59,23,P);line(38,80,502,80,P,3);
 answer.forEach((a,j)=>clip(24,89+j*68,496*ease(t,j*.22,.7+j*.22),76,()=>mid(a,149+j*68,53,P,CN,900,481)));
 let q=ease(t,3.62,3.9);opacity(q,()=>at(327,872,-.157,1+1.6*(1-q),()=>{box(-163,-40,326,80,P);mid('明年，接着印。',17,43,R,CN,900,309,0)}))
 }
 dust(.095)
}
function glass(i,t){
 const W='#f6f6ff',G='#ff9f39',A='#bfc9e3';
 fill(grad(0,960,'#050509','#0e1021','#020306'));
 let u=out(t,.04,1.47),e=i===2?ease(t,1.1,3.82):0;
 glow(434,500,300,'#ff791522','#15132300');glow(108,672,273,'#538fff35','#0f0b1000');
 let n=i===1?N:66;
 save(()=>{c.globalCompositeOperation='lighter';
 for(let j=0;j<n;j++){
 let b=j/max(1,n-1),ang=b*6.55-1.66+t*.31;
 let x=mix(266+201*sin(ang),270+132*sin(TAU*b),e),y=mix(436+285*b+83*cos(ang),568-132*cos(TAU*b),e);
 let q=out(t,b*.87,b*.87+.85);
 let hot=i===1?days[j]===2:abs(b-(t*.22)%1)<.14;
 at(x+211*(1-q),y+104*(1-q),mix(-.50*cos(ang)-.22,TAU*b,e),.6+.49*b,()=>{
 c.scale(.24+.68*abs(cos(ang*.94)),1);let w=mix(95,12,e),h=mix(134,81,e);
 opacity(q*min(1,95/n),()=>{
 let g=grad(-h*.5,h,hot?'#fb9b4428':'#88b9ff25','#151c2905',hot?'#ff7d141a':'#91baf329');
 lozenge(-w/2,-h/2,w,h,6,g);c.strokeStyle=hot?'#ffa039a5':'#abdef898';c.lineWidth=1.34;c.stroke();
 line(-w*.4,-h/2,w*.4,-h/2,hot?G:W,1.56)
 })
 })
 }
 });
 if(i===2){opacity(e,()=>{arc(270,568,88,0,TAU,G,1);mid(year,587,48,W,sans,200)})}
 mid(title,89,22,A,CN,400);if(i<2){
 opacity(u,()=>{txt(i?dayText:amt,39,262,153,W,sans,200,'left',359);txt(i?'天':unit,416,259,48,G);txt(i?'有记录':'Token',47,321,34,A,CN,300)});
 mid(i?span:'换来了什么？',836,47,W,CN,400);line(59,876,481,876,G,1)
 }else{
 answer.forEach((a,j)=>opacity(out(t,j*.4,1+j*.4),()=>mid(a,210+72*j,43,W,CN,400)));
 mid('年 度 纪 念 章',870,24,G,CN,300)
 }
 star(80+372*((t*.23)%1),540+90*sin(t*2),11,G)
}
