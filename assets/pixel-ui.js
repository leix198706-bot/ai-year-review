const el=(s,p,t)=>{let a=document.createElement(s);if(t)a.textContent=t;p.append(a);return a}
function button(parent,s,fn){let b=el('button',parent,s);b.onclick=fn;return b}
function modal(s){$('dh').textContent=s;let p=$('db');p.replaceChildren();$('dlg').showModal();return p}
function menu(){let p=modal('像素冒险 · 章节');nav(el('div',p)).id='mobileNav';let t=el('div',p);t.className='tools';tools(t);button(p,'关于数据',info)}
function nav(p){navs.forEach(([id,h,u],i)=>{let b=button(p,'',()=>go(id));b.className='entry'+(zone()===i?' sel':'');el('b',b,pad(i+1));el('span',b,h);el('small',b,u+(zone()===i?' ◀':''))});return p}
function clean(){if($('dlg').open)$('dlg').close();document.body.classList.toggle('clean')}
function download(h,n){let a=document.createElement('a');a.href=h;a.download=n;a.click()}
function savePage(){download(canvas.toDataURL('image/png'),'像素冒险-'+pad(page+1)+'-'+names[page]+'.png')}
let sound,hand=null;
function voice(){if(sound)sound.pause();sound=new Audio(book.audio);sound.play().catch(()=>{})}
function info(){
 const b=modal('关于这份年报');
 for(const line of [
 tag+' · 截至 '+D.end+'（北京时间）',
 '仅按可查记录合并。同日多平台只计一天。没有记录的月份不代表没有使用。',
 D.partial?'有日期缺少用量，仅累加已知部分。':'用量是 Token 统计，不是费用。',
 book.private?'包含选择保留的个人内容。分享前请检查作品、引文和来信。':'只呈现汇总数字。分享前请确认是否愿意透露使用习惯。',
 book.short?book.scope+' · '+book.short+' 条用户短消息。同日重复按过滤去重后的整句计数，不代表同一个项目。':'',
 '像素场景是配图，竞猜与动效用于互动展示。收藏、答题和计划仅在本次打开时保留。'
 ])if(line)el('p',b,line)
}
function tools(p){
 p.replaceChildren();
 button(p,demo?'Ⅱ 暂停精选':'▶ 精选连播',reel);
 button(p,'竖屏录制视图',clean);button(p,'保存本页 ↓',savePage);
 button(p,favs.has(page)?'★ 已收藏':'☆ 收藏本页',()=>{
  favs.has(page)?favs.delete(page):favs.add(page);update();if($('dlg').open)menu()
 });
 button(p,'背包 · '+(favs.size+plans.size),()=>{
  let b=modal('我的背包');if(!favs.size&&!plans.size)el('p',b,'收藏喜欢的页面，或把想做的事留给明年。');
  favs.forEach(i=>button(b,pad(i+1)+'　'+names[i],()=>go(i)).className='entry');
  if(plans.size){
   let list=Array.from(plans,i=>pages[index('later')].items[i].join(' · '));
   list.forEach(x=>el('p',b,x));button(b,'保存计划 ↓',()=>download('data:text/plain;charset=utf-8,'+encodeURIComponent(list.join('\n')),'明年计划.txt'))
  }
 });
 button(p,'年度海报 ↓',()=>{let i=page;page=poster;draw(2);savePage();page=i;draw(age)})
}
function scratch(p,t,u,open){
 title('刮开你的年度成就',159,38);frame(null,2,193,275);
 let [v,h,body]=p.badge;
 pane(48,512,444,240,'#392652',Y,4);mid(v,593,54,Y,407);mid(h,648,26,M,414);
 text(body,669,75,20,B,63,414);
 if(open){endbar('收下这枚勋章 →');return}
 let bits=u.scrub||new Set();
 for(let y=0;y<12;y++)for(let x=0;x<24;x++){
  if(!bits.has(y*24+x))box(48+18.5*x,512+20*y,19,21,['#8674c1','#a894db','#c2aff0','#ab97d4'][(x*7+y*9+x*y)%4])
 }
 if(!bits.size)mid('✦　滑动刮开　✦',649,31,K);
 hit('滑动刮开',48,512,444,240,()=>{if(!u.scrub?.size||u.scrub.size<=25){u.open=true;refresh()}});
 endbar('直接揭晓',()=>{u.open=true;refresh()})
}
function scrub(e){
 let u=state[page],rect=e.currentTarget.getBoundingClientRect(),i=floor((e.clientX-rect.left)*24/rect.width),j=floor((e.clientY-rect.top)*12/rect.height);
 u.scrub??=new Set();
 for(let x=max(0,i-2);x<=min(23,i+2);x++)for(let y=max(0,j-2);y<=min(11,j+2);y++)u.scrub.add(24*y+x);
 if(u.scrub.size>=100){u.open=true;hand=null;refresh()}else draw(age)
}
function update(){
 road();$('meter').textContent=pad(page+1)+' / '+pad(len)+'　'+names[page];
 $('prev').disabled=page===0;$('next').textContent=page===0?'开始冒险 →':page===len-1?'回到开场 ↻':pages[page+1].kind==='letter'?'读信 →':'下一页 →';
 $('scope').textContent=tag+'　/　'+(D.sign||'像素冒险');
 $('score').textContent='答对 '+Object.entries(answers).filter(([k,v])=>pages[k].correct===v).length+' / '+pages.filter(p=>p.kind==='quiz').length;
 $('nav').replaceChildren();nav($('nav'));tools($('tools'));
 $('phone').lastElementChild.textContent=demo?'Ⅱ 暂停':'▶ 精选';
 let pr=$('progress');pr.replaceChildren();
 names.forEach((n,i)=>{let b=button(pr,'',()=>go(i));b.className=i===page?'now':visited.has(i)?'done':'';b.title=pad(i+1)+' '+n;b.setAttribute('aria-label',b.title)})
}
function draw(t){
 c=ctx;c.setTransform(2,0,0,2,0,0);c.imageSmoothingEnabled=true;
 hot=[];caption='';reb=!film;sheet(pages[page],t,state[page]);foot()
}
function controls(){
 const p=$('pad');p.replaceChildren();canvas.setAttribute('aria-label',caption||names[page]);
 if(demo)return;
 hot.forEach(([s,x,y,w,h,fn])=>{
  let b=button(p,'',fn);b.setAttribute('aria-label',s);b.title=s;
  b.style.cssText='left:'+x/5.4+'%;top:'+y/9.6+'%;width:'+w/5.4+'%;height:'+h/9.6+'%';
  if(s==='滑动刮开'){
   b.className='drag';b.onpointerdown=e=>{hand=e.pointerId;b.setPointerCapture(hand);scrub(e)};
   b.onpointermove=e=>{if(hand===e.pointerId)scrub(e)};b.onlostpointercapture=()=>hand=null
  }
 })
}
function refresh(){age=0;start=performance.now();draw(0);controls();update()}
function go(i){
 if(sound)sound.pause();if($('dlg').open)$('dlg').close();
 demo=film=false;page=(i+len)%len;visited.add(page);refresh()
}
const showms=p=>p.kind==='month'?6500:p.kind==='letter'?max(6400,p.body.join('').length*185):p.kind==='quiz'?5400:4400;
const all=pages.map((p,i)=>[i,showms(p)]);
const clips=[];
for(const k of ['cover','first','quiz','days','chart','calendar','month','work','scratch','blind','observe','letter','poster']){
 let id=k==='month'?pages.findIndex(p=>p.repeat):index(k);
 if(k==='month'&&id<0)id=pages.findIndex(p=>p.event);
 if(k==='chart'&&id<0)id=index('activity');
 if(id<0)id=index(k);
 if(k==='letter'&&id>=0)id=pages.map(p=>p.kind).lastIndexOf('letter');
 if(id>=0&&!clips.some(x=>x[0]===id))clips.push([id,k==='letter'?min(11500,showms(pages[id])):showms(pages[id])])
}
const seq=book.highlights&&clips.length>=2?clips:all;
window.timeline=seq.map(x=>x[1]);
const duration=clips.reduce((a,b)=>a+b[1],0);
function position(list,ms){
 for(let [id,d] of list){if(ms<d)return [id,ms/1000];ms-=d}return [list.at(-1)[0],2]
}
window.paintFrame=async(ms,png)=>{
 await prepared;film=true;[page,age]=png?[poster,2]:position(seq,ms);draw(age)
};
function reel(){
 if(demo){go(page);return}
 if(sound)sound.pause();if($('dlg').open)$('dlg').close();
 playing=performance.now();film=demo=true;page=0;refresh()
}
let last=0;
function loop(now){
 if(now-last>=32){
  last=now;
  if(demo){
   let elapsed=now-playing;
   if(elapsed>=duration)go(poster);
   else{let prev=page;[page,age]=position(clips,elapsed);if(page!==prev)update()}
  } else age=(now-start)/1000;
  draw(age)
 }
 requestAnimationFrame(loop)
}
document.addEventListener('keydown',e=>{
 if($('dlg').open)return;
 if(e.key==='ArrowRight')go(page+1);
 if(e.key==='ArrowLeft'&&page>0)go(page-1);
 if(e.key.toLowerCase()==='f'||(e.key==='Escape'&&document.body.classList.contains('clean')))clean();
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();reel()}
});
let touch;
$('frame').addEventListener('touchstart',e=>{touch=e.target.closest('button')?null:e.touches[0]},{passive:true});
$('frame').addEventListener('touchend',e=>{if(!touch)return;let b=e.changedTouches[0],dx=b.clientX-touch.clientX;
 if(Math.abs(dx)>50&&Math.abs(dx)>1.5*Math.abs(b.clientY-touch.clientY)&&(dx<0||page))go(page+(dx<0?1:-1));touch=null},{passive:true});
prepared.then(()=>{go(0);window.ready=true;if(!recording)requestAnimationFrame(loop)}).catch(()=>{$('meter').textContent='图片读取失败，请核对原文件';window.ready=false});
