const B='#0a208c',R='#ee3517',P='#ffe7cc',W='#fffbef',I='Impact,"DIN Condensed",sans-serif';
const $=id=>document.getElementById(id),screen=$('screen'),E=$('btns'),{pages,groups}=issue;
const art={},ready=Promise.all([prepared,...Object.entries(issue.art).map(([k,url])=>{let f=art[k]=new Image();f.src=url;return f.decode()})]);
const pad=n=>String(n).padStart(2,'0'),fmt=n=>Number(n).toLocaleString('en-US'),kind=k=>pages.findIndex(p=>p.kind===k);
const state=new Map(),marks=new Set(),plans=new Set();
let index=0,timer=0,frameID=0,auto=false,record=false,active=false;
window.timeline=pages.map(p=>p.kind==='letter'?10500:p.kind==='original'?5000:6000);
const tx=(s,x,y,z,col=B,w=450,font=CN,weight=800,align='left')=>txt(s,x,y,z,col,font,weight,align,w);
const words=(a,y,z=27,dy=43,col=B,x=46,m=446,b=700)=>a.forEach((s,i)=>tx(s,x,y+i*dy,z,col,m,CN,b));
function bars(x,y,w,h){let i=0;while(i<w-4){let k=1+floor(rand()*5);box(x+i,y,k,h,B);i+=k+2+floor(rand()*3)}}
function stripe(y,t){for(let i=0;i<37;i++)box(41+(i*12.15+t*30)%450,y,6,10,R)}
function punch(x,y,w,h){box(x,y,w,h,W);for(let j=0;j<=h;j+=17)for(const k of [x,x+w])circle(k,y+j,4.1,P)}
function ribbon(s,y,h=63,z=30){box(40,y,457,h,B);mid(s,y+.67*h,z,P,CN,900,433,268)}
function fitPic(img,x,y,w,h){const k=min(w/img.width,h/img.height);c.drawImage(img,x+(w-img.width*k)/2,y+(h-img.height*k)/2,img.width*k,img.height*k)}
function big(s,y,z=128,w=454,x=40){tx(s,x,y,z,R,w,I,400)}
function stampMark(s,x,y,t,w=164){
 const k=out(t,0,.32);opacity(k,()=>at(x,y,-.114,1+.75*(1-k),()=>{box(-w/2,-37,w,74,P);stroke(-w/2,-37,w,74,R,5);stroke(-w/2+6,-31,w-12,62,R,1.5);mid(s,11,31,R,CN,900,w-26,0)}))
}
function custom(canvas,fn,t){const old=c;c=canvas.getContext('2d');seed=2026;save(()=>{c.setTransform(canvas.width/540,0,0,canvas.height/960,0,0);fn(t)});c=old}
function hot(s,y,h,fn,cls='',x=41,w=456,key=''){
 let b=document.createElement('button');b.className='hot '+cls;b.style.cssText='top:'+y/9.6+'%;height:'+h/9.6+'%;left:'+x/5.4+'%;width:'+w/5.4+'%';
 if(key){let tag=document.createElement('b');tag.textContent=key;b.append(tag)}b.append(document.createTextNode(s));b.onclick=e=>{e.stopPropagation();fn()};E.append(b);return b
}
function paragraph(value,y,h,z=30,col=B,x=45,w=448,font=CN){
 const lines=[];let size=z;
 for(;size>=12;size--){
  c.font='700 '+size+'px '+font;lines.length=0;
  for(let s of [].concat(value).join('\n').split('\n')){
   let row='';
   for(let ch of s){
    if(row&&c.measureText(row+ch).width>w&&!/[。，！”？、：）]/u.test(ch)){lines.push(row);row=''}
    row+=ch
   }
   lines.push(row)
  }
  if(lines.length*size*1.43<=h)break
 }
 const dy=min(size*1.43,h/lines.length);
 lines.forEach((s,i)=>tx(s,x,y+dy*(i+.76),size,col,w,font,700));
}
function picture(id,y,h){
 if(id==null)return;
 punch(41,y,456,h);fitPic(typeof id==='number'?images[id]:art[id],49,y+8,440,h-16)
}
function stock(p,i,t){
 fill(P);box(519,0,21,960,B);box(0,921,540,39,R);
 for(let j=13;j<920;j+=26)circle(13,j,5,B);
 tx(p.title,43,66,26,B,272);tx(pad(i+1)+'  /  '+pad(pages.length),494,66,23,B,171,mono,700,'right');line(42,87,494,87,B,4);
 if(p.kind!=='letter'||!p.layout){bars(45,862,142,37);tx(report.year+'    /    '+(report.sign||'AI 年度清单'),492,893,21,B,285,CN,800,'right')}
 tx('AI     Y E A R     R E V I E W       /       '+report.end,44,947,16,P,450,mono)
}
function graph(rows,y,h){
 const best=max(...rows.map(a=>a[1]),1),dy=h/rows.length;
 rows.forEach(([k,n],i)=>{
  let top=y+i*dy;tx(k,44,top+min(31,dy*.67),min(26,dy*.54),B,108);
  box(164,top+5,237,min(dy*.68,31),W);box(164,top+5,n/best*237,min(dy*.68,31),i%2?B:R);
  tx(fmt(n),494,top+min(31,dy*.67),min(29,dy*.54),B,82,mono,700,'right')
 })
}
function histogram(h,y,H){
 let peak=max(1,...h);
 h.forEach((n,i)=>{let height=n/peak*H;box(44+i*19,y+H-height,15,max(2,height),n===peak?R:B);if(i%4===0)tx(pad(i),43+i*19,y+H+31,20,B,45,mono)});
}
function button(label,y,fn,red=false,x=41,w=456,h=60){
 box(x,y,w,h,red?R:B);mid(label,y+h*.65,min(26,h*.43),P,CN,800,w-18,x+w/2);
 if(!record){let el=hot(label,y,h,fn,red?'red':'',x,w);el.style.opacity=0;el.onfocus=()=>el.style.opacity=1;el.onblur=()=>el.style.opacity=0}
}
function scratch(){
 let a=document.createElement('canvas');a.width=916;a.height=604;
 a.style.cssText='position:absolute;left:7.41%;top:36.46%;width:84.81%;height:31.46%;pointer-events:auto;touch-action:none;cursor:crosshair';
 let g=a.getContext('2d');g.fillStyle=B;g.fillRect(0,0,916,604);g.fillStyle=P;
 for(let x=0;x<916;x+=32)for(let y=0;y<604;y+=32)g.fillRect(x,y,3,3);
 g.font='900 74px sans-serif';g.textAlign='center';g.fillText('刮开这里',458,322);E.append(a);
 let count=0;
 a.onpointerdown=e=>{a.setPointerCapture(e.pointerId);a.onpointermove(e)};
 a.onpointermove=e=>{
  if(!a.hasPointerCapture(e.pointerId))return;
  let r=a.getBoundingClientRect();g.globalCompositeOperation='destination-out';g.beginPath();g.arc((e.clientX-r.x)/r.width*916,(e.clientY-r.y)/r.height*604,96,0,TAU);g.fill();
  if(++count>22)choose(1)
 }
}
const autoAnswers=new Set();
function choose(v,automatic=false){if(automatic)autoAnswers.add(index);else autoAnswers.delete(index);state.set(index,v);show(index,false)}
function draw(canvas,i,t=3.5,film=false){
 record=film;
 const p=pages[i],v=film?undefined:state.get(i),k=p.kind;
 if(k==='original'){
  let j=chapters.findIndex(a=>a[1]===p.key&&(p.key!=='work'||p.index===a[2]));
  scene(canvas.getContext('2d'),1,j,t);
  return
 }
 custom(canvas,()=>{
  stock(p,i,t);
  const title=(x,y=165,z=46)=>tx(x,41,y,z,B,456);
  if(k==='card'){
   big(p.num,309,190);stripe(342,t);title(p.head,425,47);
   paragraph(p.body,466,162,30);
   if(p.metric){ribbon(report.total!=null?fmt(report.total)+' Token':'仅统计活跃日',660,73,31);
    if(report.partial&&report.total!=null)tx('部分用量缺失，按可查记录统计。',42,782,23)}
   else stampMark('已记录',390,730,t)
  }else if(k==='terms'||k==='chart'){
   title(k==='terms'?'你常常提起的词':'每个月，见了几天？');stripe(201,t);
   graph(p.items||p.rows,249,478);
   paragraph(k==='terms'?'按 '+fmt(p.n)+' 条短消息统计。同一条里，一个词只算一次。':'每个日期只计一次，未列出无记录的月份。',754,79,23)
  }else if(k==='quiz'){
   const ans=film?(t>2.3?p.correct:null):v;
   paragraph(p.q,123,158,44);
   if(ans==null){
    p.opts.forEach((o,j)=>button('ABCD'[j]+'    '+o,337+j*108,()=>choose(j),j%2===1,41,456,83));
    tx('选一项，打开答案。',42,817,23)
   }else{
    ribbon((!film&&!autoAnswers.has(i)&&ans===p.correct?'答对了！  ':'答案是  ')+p.opts[p.correct],294);
    if(p.bars)graph(p.bars,395,208);
    else if(p.hours)histogram(p.hours,393,163);
    else if(p.pic!=null)picture(p.pic,378,205);
    else stampMark('揭晓',263,475,t,243);
    paragraph(p.answer,616,127,27);
    if(!film){
     button('再猜一次',764,()=>choose(null),false,41,217);
     if(p.voice)button('听听原声 ▶',764,()=>{$('voice').play().catch(()=>popup('播放失败',['请检查音频格式']))},true,274,222);
     else button('下一页 →',764,()=>show(i+1),true,274,222)
    }
   }
  }else if(k==='clock'){
   title('一天里的 24 小时');histogram(p.hours,229,259);
   big(p.late,707,144);tx('天',395,706,58,R);
   paragraph('凌晨 0 点到 5 点前，你留下过 '+fmt(p.hours.slice(0,5).reduce((a,b)=>a+b,0))+' 条短消息。',751,83,25)
  }else if(k==='list'){
   big(p.num,231,104);stripe(252,t);
   const dy=454/p.rows.length;
   p.rows.forEach(([a,b],j)=>{let top=291+j*dy;tx(a,44,top+28,24,R,150,mono);paragraph(b,top,dy-10,27,B,202,291)});
   if(p.foot)paragraph(p.foot,755,82,22)
  }else if(k==='calendar'){
   title(film?'月份索引':'想回到哪个月？');stripe(193,t);
   p.months.forEach((m,j)=>{let x=43+j%3*154,y=238+floor(j/3)*145;
    button(m+' 月',y,()=>show(pages.findIndex(v=>v.month===m)),j%2===1,x,141,83);
    tx(p.days[j]+' 天',x+8,y+117,24,B,130)
   })
  }else if(k==='month'){
   big(pad(p.month),234,132);tx(p.n+' 天',493,188,44,B,242,CN,850,'right');
   tx(p.tokens?fmt(p.tokens)+(report.partial?' 可查 Token':' Token'):'本月活跃',493,231,21,B,275,CN,700,'right');
   stripe(255,t);title(p.head,331,40);
   if(p.pic!=null)picture(p.pic,360,208);
   else if(!p.quote){for(let j=0;j<p.n;j++)box(45+j%8*57,384+floor(j/8)*44,48,35,j%3===0?R:B)}
   let top=p.pic!=null||!p.quote?585:386;
   if(p.quote){let h=p.pic==null?166:87;paragraph(p.quote,top,h,30,R);top+=h+8}
   paragraph(p.body,top,837-top,29)
  }else if(k==='scratch'){
   title('有一件事，值得盖个章。');stripe(210,t);stampMark('特别收录',369,285,t,203);
   punch(40,350,458,302);big(p.badge[0],520,150,416,60);mid(p.badge[1],595,32,B,CN,850,419);
   if(film&&t<1.7)ribbon('猜猜看',350,302,53);
   else if(!v&&!film){scratch();button('直接揭晓',733,()=>choose(1),true)}
   else paragraph(p.badge[2],700,120,28)
  }else if(k==='compare'){
   title('从这一版，到这一版。');
   [p.before,p.after].forEach((id,j)=>{picture(id,203+j*323,257);ribbon(p.labels[j],460+j*323,45,23)})
  }else if(k==='observe'){
   title(p.head);stripe(197,t);picture(p.pic,240,247);
   paragraph(p.body,p.pic!=null?518:260,p.pic!=null?216:430,29);
   if(!film&&p.refs?.length)button('翻看依据  ↗',765,()=>popup(p.title,p.refs))
  }else if(k==='letter'){
   if(p.layout){
    let gaps=p.layout.slice(1).map((r,j)=>r[0]-r[1]-(p.layout[j][0]+(p.layout[j][4].length-1)*p.layout[j][2]));
    let j=gaps.indexOf(max(...gaps)),r=p.layout[j];picture(p.pic,r[0]+(r[4].length-1)*r[2]+14,gaps[j]-28);
    for(let [y,size,dy,tone,lines] of p.layout){if(tone===2)tx(lines.join(''),493,y,size,B,450,CN,700,'right');else words(lines,y,size,dy,tone?R:B)}
   }else{
    picture(p.pic,117,193);paragraph(p.body,p.pic==null?132:328,p.pic==null?688:500,32,B,44,450,song)
   }
  }else if(['stack','blind','later','persona'].includes(k)){
   const blind=k==='blind',flip=k==='persona',later=k==='later';
   let j=film?(flip?+(t>2.5):min(p.items.length-1,floor(t/6*p.items.length))):v??0;
   if(blind&&v==null&&!film){
    big('?',433,307,235,182);ribbon('有 '+p.items.length+' 段记忆，等你打开。',518);
    button('随机抽一张',737,()=>choose(floor(Math.random()*p.items.length)),true)
   }else{
    let [head,body,pic]=flip?[p.items[0],p.items[j+1],p.items[3]]:p.items[j];
    big(flip?(j?'B':'A'):pad(j+1),251,135);stampMark(flip?'年度人格':pad(j+1)+' / '+pad(p.items.length),375,185,t,193);
    title(head,329,42);stripe(354,t);
    if(!later)picture(pic,390,199);
    if(later){paragraph(body,399,142);paragraph(pic,556,139,30,R)}
    else paragraph(body,pic!=null?604:410,pic!=null?138:276,30);
    if(!film){
     if(later&&plans.size)tx('到收藏夹保存计划 ↓',44,735,21,B);
     const advance=()=>choose(flip?1-j:(j+1)%p.items.length);
     button(flip?'翻到另一面 ↻':blind?'再拆一张 →':'下一张 →',764,advance,true,41,later?184:456);
     if(later)button(plans.has(j)?'已收下 ✓':'明年试试',764,()=>{plans.has(j)?plans.delete(j):plans.add(j);choose(j)},false,238,258)
    }
   }
  }
  dust(.048);
  if(film&&t<.34)box(0,0,540,960*(1-out(t,0,.34)),R)
 },t)
}
function popup(title,rows){
 clearTimeout(timer);$('body').replaceChildren();$('heading').textContent=title;
 for(let r of rows){
  let el=document.createElement(typeof r==='string'?'p':'button');
  if(typeof r==='string')el.textContent=r;
  else{el.textContent=r[0];el.className='navItem';el.onclick=()=>{$('dlg').close();r[1]()}}
  $('body').append(el)
 }
 $('dlg').showModal()
}
function saveFile(url,name){let a=document.createElement('a');a.download=report.year+'-'+name;a.href=url;a.click()}
function bookmark(){
 $('fav').textContent=marks.has(index)?'★ 已收藏':'☆ 收藏本页';
 $('list').textContent='收藏夹  '+marks.size
}
function schedule(){
 clearTimeout(timer);
 $('auto').textContent=auto?'Ⅱ 暂停播放':'▶ 连续播放';$('mobileauto').textContent=auto?'暂停':'▶ 连播';
 if(auto)timer=setTimeout(()=>{
  const k=pages[index].kind;
  if(k==='quiz'&&state.get(index)==null)choose(pages[index].correct,true);
  else if(['scratch','blind','persona'].includes(k)&&!state.has(index))choose(1);
  else if(index===pages.length-1){auto=false;schedule()}
  else show(index+1)
 },window.timeline[index])
}
function show(i,animate=true){
 if(i<0||!active)return;
 index=i%pages.length;
 $('voice').pause();if(issue.audio)$('voice').currentTime=0;
 E.replaceChildren();
 const p=pages[index],g=groups.filter(a=>a[0]<=index).length-1;
 cancelAnimationFrame(frameID);draw(screen,index);
 if(animate&&p.kind==='original'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  let base=performance.now();
  function move(now){let t=(now-base)/1000;draw(screen,i,min(4.4,t));if(t<4.4)frameID=requestAnimationFrame(move)}
  frameID=requestAnimationFrame(move)
 }
 if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('frame').animate([{transform:'translateY(-10px) rotate(-.5deg)',opacity:.65},{transform:'none',opacity:1}],{duration:245});
 screen.setAttribute('aria-label',p.title);
 $('meter').textContent=pad(index+1)+' / '+pad(pages.length)+' · '+p.title;
 $('next').textContent=index===pages.length-1?'重新翻阅 ↻':index===0?'翻开特刊 →':index===kind('letter')-1?'拆信 →':'下一页 →';$('prev').disabled=!index;
 Array.from($('nav').children).forEach((b,j)=>b.classList.toggle('sel',j===g));
 Array.from($('progress').children).forEach((b,j)=>b.className=j<index?'done':j===index?'now':'');
 const answered=pages.filter((p,j)=>p.kind==='quiz'&&Number.isInteger(state.get(j))&&!autoAnswers.has(j));
 $('score').textContent=answered.length?'猜中 '+answered.filter(p=>p.correct===state.get(pages.indexOf(p))).length+' / '+answered.length:'共 '+pages.length+' 页';
 bookmark();schedule()
}
function poster(canvas){
 if(issue.private&&report.total)paint(canvas,1,0,true);
 else draw(canvas,pages.findIndex(p=>p.metric),3.6,true)
}
window.paintFrame=async(ms,png)=>{
 await ready;
 if(png){poster(screen);return}
 let i=0;while(i<pages.length-1&&ms>=window.timeline[i])ms-=window.timeline[i++];
 draw(screen,i,ms/1000,true)
};
function sources(){
 let rows=['截至 '+report.end+'，按北京时间合并活跃日。'+(report.partial?'部分用量缺失，数字只计可查部分。':'用量以导入的统计为准。'),issue.private?'私人版可能含个人原话、作品和声音，请勿直接转发。':'分享版仅显示汇总统计，不含原话和私人素材。'];
 if(issue.short)rows.push(issue.scope+'共 '+fmt(issue.short)+' 条。所有对话观察都限于样本。');
 if(issue.invalid)rows.push('略过 '+issue.invalid+' 条异常输入。');
 rows.push('收藏和明年计划只在本次打开期间保留。');
 popup('数据来源',rows)
}
function favorites(){
 let rows=[...marks].map(i=>[pad(i+1)+'  '+pages[i].title,()=>show(i)]);
 if(plans.size)rows.push(['保存明年计划 ↓',()=>{
  let a=pages[kind('later')].items;
  saveFile('data:text/plain;charset=utf-8,'+encodeURIComponent([...plans].map(i=>a[i][0]+'\n'+a[i][2]).join('\n\n')),'计划.txt')
 }]);
 popup('收藏夹',rows.length?rows:['在想保留的那一页点「收藏本页」。'])
}
$('source').onclick=sources;$('list').onclick=favorites;
$('auto').onclick=$('mobileauto').onclick=()=>{auto=!auto;schedule()};
$('prev').onclick=()=>show(index-1);$('next').onclick=()=>show(index+1);
$('replay').onclick=()=>{state.delete(index);show(index)};
$('fav').onclick=()=>{marks.has(index)?marks.delete(index):marks.add(index);bookmark()};
$('poster').onclick=()=>{let q=document.createElement('canvas');q.width=1080;q.height=1920;poster(q);saveFile(q.toDataURL(),'海报.png')};
$('savePage').onclick=()=>{
 const q=document.createElement('canvas');q.width=1080;q.height=1920;
 let g=q.getContext('2d');g.drawImage(screen,0,0);
 let cover=E.querySelector('canvas');if(cover)g.drawImage(cover,80,700);
 saveFile(q.toDataURL(),pages[index].title+'.png')
};
document.querySelector('.close').onclick=()=>$('dlg').close();$('dlg').onclose=schedule;
$('menu').onclick=()=>popup('本期目录',[...groups.map(([i,s])=>[s,()=>show(i)]),...['source','fav','list','poster','savePage','replay'].map(k=>[$(k).textContent,()=>$(k).click()])]);
document.addEventListener('keydown',e=>{if(!$('dlg').open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}});
let start;
screen.ontouchstart=e=>start=e.touches[0].clientX;
screen.ontouchend=e=>{let d=start-e.changedTouches[0].clientX;if(abs(d)>52)show(index+Math.sign(d))};
groups.forEach(([i,s,code],j)=>{
 let b=document.createElement('button');b.className='navItem';
 for(let [tag,txt] of [['i',pad(j+1)],['span',s],['small',code]]){
  let el=document.createElement(tag);el.textContent=txt;b.append(el)
 }
 b.onclick=()=>show(i);$('nav').append(b)
});
pages.forEach((p,i)=>{let b=document.createElement('button');b.title=pad(i+1)+' '+p.title;b.onclick=()=>show(i);$('progress').append(b)});
$('edition').textContent=issue.private?'私人珍藏版':'数据分享版';$('range').textContent='截至 '+report.end;
if(issue.audio)$('voice').src=issue.audio;
if(!location.hash.startsWith('#record'))ready.then(()=>{
 active=true;show(location.hash==='#letter'?max(0,kind('letter')):0,true);
}).catch(e=>{screen.setAttribute('aria-label','排版失败');throw e});
