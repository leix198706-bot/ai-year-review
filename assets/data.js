const styles=[craft,press,glass,ink,pixel,cinema,blue,cutPaper,swiss,space];
const names=['纸上造物局','双色印刷','光的档案馆','水墨长卷','像素冒险','复古胶片','建筑蓝图','剪纸灯影','极简瑞士海报','深空航行'];
const palette=[
 ['#f7e9ca','#184735','#b63720',song,'Baskerville,serif'],['#ffe7cc','#0a208c','#ee3517',CN,'Impact,'+din],
 ['#080914','#f7f8ff','#ffb059',CN,sans],['#f3eedf','#213a34','#ac3721',kai,'Baskerville,serif'],
 ['#241c44','#fff7d2','#ffd23c',CN,mono],['#211914','#ffebc6','#f7b948',song,'Baskerville,serif'],
 ['#083eae','#f0fcff','#d1fd66',CN,din],['#971320','#ffebbc','#ffbe59',song,song],
 ['#f6f3ed','#161917','#ee3414',CN,sans],['#030c1b','#f3fbff','#8be8ff',CN,sans]
];
const chapters=[['开场','cover'],[report.first?'第一句':'首次记录','first'],['使用记录','days'],['平台足迹','platforms'],[report.total?'月度用量':'月度活跃','chart']];
if(report.milestones?.length)chapters.push(['里程碑','milestones']);
report.works.forEach((w,j)=>chapters.push([w.name,'work',j]));
if(report.feature)chapters.push(['作品特写','feature']);
chapters.push(['年度小结','poster'],['收尾','end']);
const seconds=chapters.length*5;
window.timeline=chapters.map(()=>5000);
function headline(id,i,t){
 if(id<=2)styles[id](i,t);
 else styles[id](i*3.3+Math.min(3.295,t*.655))
}
function lines(s,cap){let a=[];while(s.length>cap){let k=cap;if(/[，。？！、”]/.test(s[k]))k++;a.push(s.slice(0,k));s=s.slice(k)}return [...a,s]}
function paperField(id,t){
 let [bg,fg,ink]=palette[id];fill(bg);
 if(id===0){
  for(let j=0;j<4;j++){let x=387+42*j+sin(t+j)*10;poly([x-162,960,x,874+j*12,x+112,960],['#d8cbaa','#a8b88c','#67916a','#22543e'][j])}
  poly([0,0,110,0,0,110],'#e4d0a2');poly([0,110,76,34,111,110],'#f9f0dd')
 }else if(id===1){
  for(let j=-1;j<30;j++)circle(17,j*36+(t*29)%36,5,fg);box(519,0,21,960,fg);box(10,921,530,39,ink)
 }else if(id===2){
  for(let j=0;j<24;j++)at(361+170*cos(t*.42+j*.14),813+86*sin(t*.42+j*.14),.27*sin(t+j*.17),1,()=>{stroke(-51,-63,102,126,'#c3d8ff33',1);line(-51,63,51,63,'#f7953e88')});glow(488,802,181,'#ff820021','#fd830000')
 }else if(id===3){
  circle(443,108,49,'#b2342522');for(let j=0;j<3;j++)at(363+t*21+j*26,809+j*11,.4,1,()=>path('M-11 -4Q-2 -3 0 1 Q3 -5 12 -6',null,fg,2));
  for(let j=0;j<94;j++){let x=rand()*524,y=853+rand()*109;line(x,y,x+rand()*74,y-1,'#16453c3b')}
 }else if(id===4){
  for(let j=0;j<48;j++)box(rand()*535,(rand()*960+t*12)%960,3,3,'#ffeee088');
  for(let j=0;j<19;j++){let h=round(43+26*sin(j*3));box(j*31,960-h,30,h,'#7954bb');box(j*31,960-h,30,5,'#ed6ca2')}
 }else if(id===5){
  for(let j=-1;j<25;j++)for(let x of [8,511])lozenge(x,j*44+t*4,19,27,4,'#f8e2ac');glow(37,813+t*23,245,'#ff651f44','#1b120300')
 }else if(id===6){
  for(let j=0;j<960;j+=20){line(0,j,540,j,'#ffffff1b');line(j,0,j,960,'#ffffff1b')}stroke(19,25,502,904,'#97d6fb');plus(489,899,12,ink,2);line(24,163+t*116,517,163+t*116,'#abfdff42',2)
 }else if(id===7){
  for(let j=0;j<12;j++)for(let l=0;l<5;l++)arc(49*j,960,30+8*l+sin(t)*5,PI,TAU,ink,1.5);
  for(let a of [17,523]){line(a,0,a,130,ink);circle(a,136+sin(t*2)*6,17,ink)}
 }else if(id===8){
  box(0,0,540,13,ink);box(0,937,540,23,fg);circle(489,847,28+9*sin(t),ink)
 }else{
  for(let j=0;j<135;j++){let x=rand()*540,y=rand()*960;circle(x,y,rand()*1.05,'#fff8')}
  glow(310,1111,367,'#48c0ff','#2255b400');arc(310,1111,281,PI,TAU,ink,1.4);star(320+165*sin(t*.47),849,10,ink)
 }
}
