// Every interaction is bound to a page in this issue, never a fixed page number.
const $=id=>document.getElementById(id),canvas=$('screen'),ctx=canvas.getContext('2d',{alpha:false});
const pages=book.pages,navs=book.groups,names=pages.map(x=>x.title),len=pages.length;
const index=k=>pages.findIndex(p=>p.kind===k),levels=pages.filter(p=>p.kind==='month'),poster=index('poster');
const works=D.works||[],favs=new Set(),visited=new Set(),state=pages.map(()=>({i:0,open:false})),answers={},plans=new Set();
const recording=location.hash.startsWith('#record-'),tag=book.private?'个人回忆':'汇总分享',end=D.end.slice(5).replace('-','.');
let page=0,age=0,hot=[],caption='',reb=false,c=ctx,start=0,demo=false,film=false,playing=0;
function bitmap(src){let im=new Image();im.src=src;return im}
const atlas=bitmap(atlasURL),artwork=new Map(Object.entries(book.art).map(([k,v])=>[k,bitmap(v)]));
works.forEach((w,i)=>artwork.set(i,bitmap(w.image)));
const stills=works.map(w=>(w.stills||[]).map(bitmap));
const prepared=Promise.all([atlas,...artwork.values(),...stills.flat()].map(img=>img.decode()).concat(document.fonts.ready));
const fmt=n=>n==null?'未记录':n>=1e8?+(n/1e8).toFixed(2)+' 亿':n>=1e4?+(n/1e4).toFixed(2)+' 万':n.toLocaleString('en-US');
const total=D.total==null?'只统计活跃日':fmt(D.total)+' Token'+(D.partial?' *':'');
const frame=(pic,scene,y,h)=>{pane(35,y,470,h,K,Y,4);art(pic,scene,40,y+5,460,h-10)};
function art(pic,scene,x,y,w,h){
 const im=pic instanceof Image?pic:artwork.get(pic);
 if(im){
  const q=min(w/im.width,h/im.height),a=round(im.width*q),b=round(im.height*q);
  box(x,y,w,h,K);c.drawImage(im,x+round((w-a)/2),y+round((h-b)/2),a,b);return
 }
 const sx=atlas.width/2,sy=atlas.height/2,r=min((sx-8)/w,(sy-8)/h);
 c.drawImage(atlas,sx*(scene%2+.5)-w*r/2,sy*(floor(scene%4/2)+.5)-h*r/2,w*r,h*r,x,y,w,h)
}
function text(v,y,h,size=26,col=B,x=44,w=452){
 // Fit the text as lines before drawing. Do not clip quotes or letters.
 const input=Array.isArray(v)?v:[v];let lines=[],lead;
 do{
  lines=[];lead=round(size*1.46);c.font='650 '+size+'px '+F;
  for(let row of input){let part='';
   for(const ch of String(row)){if(ch==='\n'||c.measureText(part+ch).width>w){lines.push(part);part=''}
    if(ch!=='\n')part+=ch}
   if(part)lines.push(part)
  }
  if(lines.length*lead<=h)break;size--;
 }while(size>=10);
 lines.forEach((s,j)=>tx(s,x,y+size+j*lead,size,col,w,'left',F,650));
}
function endbar(s='继续  →',fn=()=>go(page+1)){btn(s,823,fn)}
function foot(){
 box(0,927,540,33,K);tx('AI 年度清单  /  '+tag,22,951,16,L,275);
 tx(D.year+'  ◆  '+pad(page+1)+' / '+pad(len),518,951,16,M,215,'right',mono)
}
function openingArt(t,h){
 const im=artwork.get(book.cover);
 if(!im){art(null,0,0,0,540,h);return}
 // Only the explicitly chosen cover can bleed to the edge. The gallery always fits the entire original.
 const scale=max(540/im.width,h/im.height),w=im.width*scale,b=im.height*scale;
 clip(0,0,540,h,()=>c.drawImage(im,(540-w)/2,(h-b)/2,w,b))
}
function cover(t){
 sky(t);openingArt(t,592);box(0,460,540,500,grad(460,500,'#150e2900',K,K,K,K));
 pane(26,28,235,42,K,M,3);mid(D.year+'  /  '+end,57,20,M,224,143,mono);
 for(let i=0;i<11;i++)star(26+i*137%490,98+i*175%412,1.65+sin(t*3+i),B);
 mid((D.sign?D.sign+'的':'我的')+'像素冒险',610,28,M);title('AI 年度清单',697,74,B);
 mid(D.days+' 个活跃日   ·   '+total,762,26,Y);
 btn('▶   开始冒险',813,()=>go(1),101,338,69,Y,29)
}
function world(t){
 sky(t);hud('时光地图','WORLD   /   '+D.year);
 const n=levels.length,cols=n>4?3:min(n,2),rows=Math.ceil(n/cols),height=min(195,580/rows);
 title(n+' 个月，'+n+' 座岛',145,42);mid('点亮一座岛，找回当月的记忆',192,23,B);
 const pos=levels.map((p,i)=>{let r=floor(i/cols),count=min(cols,n-r*cols),idx=i%cols;
  return [270+((r%2?count-1-idx:idx)-(count-1)/2)*(cols===2?220:164),512+(r-(rows-1)/2)*height]});
 town(t,902,.19);
 pos.forEach(([x,y],i)=>{if(!i)return;let [a,b]=pos[i-1];for(let z=0;z<14;z++){let u=a+(x-a)*z/14,v=b+(y-b)*z/14;box(u-4,v-4,9,9,K);box(u-2,v-2,5,5,Y)}});
 pos.forEach(([x,y],i)=>{
  let p=levels[i],id=pages.indexOf(p),done=visited.has(id),k=done?Y:M;
  for(let l=0;l<6;l++){let w=58-7*l;box(x-w-3,y+l*8,w*2+6,14,K);box(x-w,y+l*8,w*2,9,l%2?'#514280':'#835592')}
  pane(x-63,y-5,126,22,k,K);
  for(let j of [-41,39]){box(x+j,y-30,4,26,K);for(let a=0;a<3;a++)box(x+j-4-4*a,y-38+a*9,12+8*a,11,'#26b58b')}
  if(done)scooter(x,y-16,1.32,t);else gem(x,y-30+4*sin(t*3+i),4.3,Y);
  pane(x-42,y-7,84,35,K,K,2);mid(pad(p.month)+' 月',y+18,21,B,78,x);
  pane(x-45,y+39,90,28,K,K,2);mid(p.n+' 天',y+61,18,k,78,x);
  hit(p.title,x-73,y-60,146,135,()=>go(id))
 });
 btn('已探索 '+levels.filter(p=>visited.has(pages.indexOf(p))).length+' / '+n+'　·　下一章 →',839,()=>go(index('calendar')+n+1),41,458,57,K,22)
}
function month(p,t,u){
 let i=levels.indexOf(p),e=p.event,r=e?null:p.repeat,open=film?t>2.7:u.open,dt=film?t-2.7:t;
 let count=r?min(r[2],1+floor(cl(dt/1.38)*r[2])):0;
 let simple=p.simple&&!r;
 let q=e?.prompt||(r?'那天，哪句话说了又说？':p.head);
 let answer=e?.result||(r?'“'+r[1]+'” × '+count:p.quote||p.body);
 let style=e?.effect||(r?'paper':['light','chest','flip','paper'][i%4]);
 if(simple){
  let qty=p.tokens==null?'用量未记录':fmt(p.tokens)+' Token'+(p.partial?' *':'');
  base(t,'时光地图  /  '+pad(i+1),D.year+'  ◆  '+pad(p.month)+' 月');
  title(open?'亮了 '+p.n+' 盏灯':'这月能点亮几盏灯？',144,38);
  mid(open?qty:'一盏灯，代表一个活跃日',199,22,M);
  let limit=p.month===Number(D.end.slice(5,7))?Number(D.end.slice(-2)):new Date(D.year,p.month,0).getDate();
  let lit=open?min(p.n,1+floor(p.n*cl(dt/1.15))):0;
  for(let j=0;j<limit;j++){
   let x=79+j%7*64,y=276+floor(j/7)*70,active=j<lit;
   pane(x-24,y-24,48,48,active?'#653d39':'#29284c',active?Y:'#5a5187',2);
   if(active)star(x,y,4,Y);else box(x-3,y-3,6,6,V)
  }
  tx(open?p.n+' 个活跃日':'灯的数量等于天数，不对应日期',45,630,22,M);
  text(open?p.body:'点击下方按钮，把这一月的足迹点亮。',649,95,21);
  btn(open?'↻  再看一次':'点亮足迹',752,()=>{u.open=!u.open;refresh()});
  btn('← 回地图',837,()=>go(index('calendar')),42,211,53,K,21);
  btn(i===levels.length-1?'进入下一章 →':'下一座岛 →',837,()=>go(page+1),270,228,53,M,21);return
 }
 base(t,'时光地图  /  '+pad(i+1),D.year+'  ◆  '+pad(p.month)+' 月');
 title(open?(r?'这句话出现了 '+count+' 次':e?p.head:'这个月，我记得'):q,149,36);
 mid(p.n+' 个活跃日   /   '+(p.tokens==null?'用量未记录':fmt(p.tokens)+' Token'+(p.partial?' *':'')),198,22,M);
 frame(p.pic,(i+1)%4,235,286);
 clip(40,240,460,276,()=>{
  if(!open&&p.pic==null){
   box(40,240,460,276,'#13072f33');
   gem(270,357+6*sin(t*3),9,Y)
  }
  if(!open)return;
  if(style==='light'){
   for(let j=0;j<12;j++){
    const x=62+j*37,y=270+24*sin(j/12*PI);
    if(j>dt*16)continue;
    box(x,y-32,3,32,K);box(x-6,y,15,19,Y);box(x-3,y+4,9,10,B)
   }
  }else if(style==='paper'){
   for(let j=0;j<min(count||16,16);j++){
    let y=500-((j*49+dt*138)%310),x=52+j*103%357;
    save(()=>{c.translate(x,y);c.rotate(.14*sin(j+dt*4));pane(0,0,80,31,j%2?M:Y,K,2);mid(r?r[1]:'★',22,17,K,72,40)})
   }
  }else if(style==='flip'){
   box(40+460*ease(dt/.85),240,460,276,K)
  }else{
   for(let j=0;j<29;j++)star(68+j*83%401,267+j*131%220,1+2*cl(dt*3)*(.5+.5*sin(j+t*4)),j%2?Y:B);
   if(style==='chest')gem(270,440-120*ease(dt),9,M)
  }
 });
 let tag=r?r[0].slice(5).replace('-','.')+'   /   当天可查短消息':p.partial?'* 仅汇总有用量的记录':open?'当月回忆':'当月线索';
 tx(tag,44,565,20,M,450);
 const a=open?[answer,...(p.body&&answer!==p.body&&(!r||dt>1.36)?[p.body]:[])]:r?['只按一次，看看那天你发了多少遍。']:e?[p.quote||'有一段记忆藏在这里。']:[p.body||'打开这座岛，看看留下的记录。'];
 text(a,586,146,25);
 btn(open?'↻  再看一次':e?.button||(r?r[1]:p.quote?'拆开这句原话':'点亮当月足迹'),752,()=>{u.open=!u.open;refresh()},42,456,65,Y,25);
 btn('← 回地图',837,()=>go(index('calendar')),42,211,53,K,21);
 btn(i===levels.length-1?'进入下一章 →':'下一座岛 →',837,()=>go(page+1),270,228,53,M,21)
}
function barChart(rows,y,h,col=M,labels=true){
 const maxv=max(1,...rows.map(r=>r[1]||0)),w=448/rows.length;
 rows.forEach(([n,v],i)=>{
  let x=46+w*(i+.5),a=v==null?0:round(v/maxv*h),b=min(w*.66,68);
  box(x-b/2,y-a,b,a,V);box(x-b/2,y-a,b,4,col);
  mid(v==null?'—':String(v),y-a-10,18,B,w-1,x,mono);if(labels)mid(n,y+35,17,L,w-1,x)
 })
}
function chart(p,t){
 let isToken=p.kind==='chart',rows=D.usage,unit=(D.total>=1e8?1e8:D.total>=10000?1e4:1);
 title(isToken?fmt(D.total):D.days+' 天',188,60);
 mid(isToken?'每月用量  /  '+(unit===1e8?'亿 ':unit>1?'万 ':'')+'Token':'各月活跃天数',245,25,M);
 barChart(rows.map(([m,n,v])=>[m+'月',isToken?(v==null?null:+(v/unit).toFixed(2)):n]),653,324,Y);
 mid('仅显示有记录的月份 · 截至 '+end,770,21,L);
 mid(D.partial?'部分日期缺用量，合计只含已知部分':'活动按北京时间去重',827,20,B)
}
function summary(t,post=false){
 sky(t);openingArt(t,463);box(0,341,540,620,grad(341,620,'#130f2f00',K,K,K,K,K));
 hud(post?'年度结算':'年度足迹',D.year+'  /  '+end);
 title(post?'AI 年度清单':D.days+' 天',504,58,B);
 mid(post?(D.sign||'我的')+'  /  像素冒险':'在这些日子里，你打开过 AI',555,24,M);
 [[D.days,'活跃日'],[D.streak,'最长连续'],[D.usage.length,'有记录的月份']].forEach(([n,label],i)=>{
  let x=103+167*i;pane(x-74,594,148,122,'#302653',V,2);mid(n,657,44,Y,130,x,mono);mid(label,695,19,B,130,x)
 });
 mid(total,786,38,Y);mid(D.partial?'截至 '+D.end+' · 已知用量合计，部分日期缺失':'截至 '+D.end+' · 本机及导入记录',844,19,L);
 mid(tag+'   ◆   '+D.year,903,17,M)
}
function quiz(p,t,u){
 const selected=film&&t>2.5?p.correct:answers[page],shown=selected!=null;
 title(p.title,151,41);text(p.q,189,109,30);
 if(p.voice&&book.audio&&shown&&!film)btn('▶  听听原声',287,voice,43,454,48,V,20);
 p.opts.forEach((v,i)=>btn('ABCD'[i]+'    '+v,351+84*i,()=>{if(answers[page]==null){answers[page]=i;refresh()}},45,450,62,shown&&i===p.correct?M:shown&&i===selected?R:'#382d64',24));
 if(shown&&p.pic!=null)frame(p.pic,2,166,152);
 if(shown){tx(selected===p.correct?'★  答对了':'再看一眼答案',45,728,23,Y);text(p.answer,747,136,23)}
 else{town(t,893,.35);scooter(263,884,3.3,t);mid('选一个，看看答案',740,23,L)}
}
function listPage(rows,t,head,foot){
 title(head,146,37);
 const h=min(170,574/max(1,rows.length));
 rows.forEach(([a,b],i)=>{let y=194+i*h;pane(43,y,454,h-14,'#312950',V,2);tx(a,59,y+32,21,M,423);text(b,y+41,h-59,23,B,59,422)});
 if(foot)text(foot,785,102,20,L);else if(rows.length<4){town(t,894,.2);scooter(250,887,3,t)}
}
function sheet(p,t,u){
 let k=p.kind,i=u.i,open=film?t>2.4:u.open;
 if(k==='cover'){cover(t);if(D.partial&&D.total!=null)mid('* 部分日期缺少用量',797,17,L);return}
 if(k==='calendar'){world(t);return}
 if(k==='month'){month(p,t,u);return}
 if(k==='poster'||k==='days'){summary(t,k==='poster');return}
 base(t,p.title,navs[zone()][2]+'   '+pad(page+1));
 if(k==='quiz'){quiz(p,t,u);return}
 if(k==='chart'||k==='activity'){chart(p,t);return}
 if(k==='clock'){
  title(book.short+' 条短消息',165,43);mid('0–5 点前有记录的天数：'+p.late,240,25,M);
  barChart(p.hours.map((n,i)=>[i,n]),649,335,Y,false);
  for(let i=0;i<24;i+=3)mid(i+' 时',688,17,L,54,56+448*i/24);
  mid('按北京时间归入 24 小时',783,22);mid('仅统计获准读取的短消息样本',833,19,L);return
 }
 if(k==='platforms'){listPage(D.platforms.map(v=>[v.name+'   /   '+v.days+' 天',v.tokens==null?'仅记录活跃日':fmt(v.tokens)+' Token'+(v.measured<v.days?'（部分缺失）':'')]),t,'这些地方留过脚印','同日去重后共 '+D.days+' 天，跨平台同日活跃 '+D.overlap+' 天。');return}
 if(k==='milestones'){listPage(D.milestones.map(([date,h,b])=>[date+'　'+h,b]),t,'重要的小事');return}
 if(k==='feature'){listPage(D.feature.items,t,D.feature.headline.join(''));return}
 if(k==='list'){listPage(p.rows,t,p.title,p.foot);return}
 if(k==='terms'){
  title('对话里常出现的词',150,38);frame(null,1,196,218);
  p.items.forEach(([w,n],j)=>{let x=44+j%2*234,y=447+floor(j/2)*84;btn(w+'  '+n, y,()=>{u.i=j;refresh()},x,217,59,j===i?Y:'#3b305c',21)});
  text(p.n+' 条短消息里，有 '+p.items[i][1]+' 条提到“'+p.items[i][0]+'”。',802,88,22);return
 }
 if(k==='scratch'){scratch(p,t,u,open);return}
 if(k==='letter'){
  let h=p.body.join('').length>100?166:285;
  hud('给我的一封信','MAIL  '+pad(p.part)+' / '+pad(p.parts));
  frame(p.pic,3,102,h);let y=126+h;
  text(p.body,y,866-y,26,B);
  heart(459,873,4);return
 }
 if(k==='work'){
  let w=works[p.index],imgs=[artwork.get(p.index),...stills[p.index]],r=film?min(imgs.length-1,floor(t/1.6)):i;
  title(w.name,150,35);frame(imgs[r],1,193,395);
  tx(pad(w.month)+' 月   /   '+w.kind,45,643,23,M);text(w.text,668,132,24);
  if(imgs.length>1)endbar('下一帧  '+(i+1)+' / '+imgs.length,()=>{u.i=(i+1)%imgs.length;refresh()});else endbar();return
 }
 if(k==='compare'){
  title(p.labels[+open],157,36);frame(open?p.after:p.before,0,211,532);endbar(open?'看之前':'看后来',()=>{u.open=!u.open;refresh()});return
 }
 if(k==='end'){title('冒险通关！',167,54);frame(null,3,214,339);mid('下一站   /   '+(D.year+1),651,37,M);mid('把想带走的，装进背包。',735,24);endbar(page+1<len?'拆开来信 →':'从头再看');return}
 if(k==='later'){
  let [h,s,a]=p.items[i];title(h,154,36);frame(null,3,195,245);text([s,a],487,225,26);
  btn(plans.has(i)?'✓ 已留下':'＋ 留给明年',735,()=>{plans.has(i)?plans.delete(i):plans.add(i);refresh()});
  btn('下一个计划',828,()=>{u.i=(i+1)%p.items.length;refresh()},42,456,56,V,22);return
 }
 if(k==='blind'||k==='stack'||k==='persona'){
  let flip=k==='persona',mystery=k==='blind',items=p.items,row=flip?items:items[film?0:i],show=!mystery||open;
  title(show?row[0]:'抽一段被忘记的回忆',154,35);
  frame(show?row[flip?3:2]:null,mystery?2:flip?1:0,193,352);
  text(show?row[flip&&open?2:1]:'里面装着这一年留下的小片段。',596,199,27);
  endbar(flip?'翻到另一面 ↻':mystery?open?'再抽一次':'打开宝箱':'下一张  '+(i+1)+' / '+items.length,()=>{
   if(flip)u.open=!u.open;
   else if(mystery&&!u.open){u.open=true;u.i=floor(Math.random()*items.length)}
   else u.i=(i+1)%items.length;
   refresh()
  });return
 }
 let first=k==='first',obs=k==='observe',head=first?'留存的第一句话':p.head||p.title;
 title(head,155,36);frame(p.pic,first?1:obs?0:3,199,290);
 tx(first?D.first.date+'   '+D.first.time:obs?'从两段记录说起':p.num||'',44,548,25,M);
 text(first?'“'+D.first.quote+'”':p.body,577,obs?180:285,26);
 if(obs&&p.refs)text(p.refs.map(v=>'◆ '+v),778,118,19,L);
}
