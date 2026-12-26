// One calendar column per month. Small amounts remain legible even at very different scales.
const labels=report.platforms.map(p=>p.name).join(' · '), metric=report.total>0?'Token':'活跃日';
const hasUsage=report.total>0, scopeNote=hasUsage?(report.partial?'仅计有用量的记录':'本机记录估算'):'按记录日期去重';
const outputAmount=x=>x===null?'未提供用量':number(x).join('')+' Token';
function platformPage(id,t){
 const [bg,fg,ink,F,M]=palette[id],r=report.platforms,sz=r.length===4?123:149;
 paperField(id,t);
 if([0,2,3,4,7,8,9].includes(id))opacity(.89,()=>box(31,773,478,150,bg));
 const text=(s,x,y,h,col=fg,font=F,wt=650,align='left',w=452)=>txt(s,x,y,h,col,font,wt,align,w);
 const tick=(x,y,k,alpha)=>{
  opacity(alpha,()=>at(x,y,0,k,()=>{
   if(id===0)poly([-9,8,0,-10,10,8],ink);
   if(id===1){box(-8,-9,16,18,ink);line(-4,-9,-4,9,bg,1)}
   if(id===2){box(-6,-11,12,22,ink);stroke(-9,-8,12,22,fg)}
   if(id===3){circle(0,1,7,ink);circle(-4,-4,4,ink);circle(6,-6,1.6,ink)}
   if(id===4){box(-9,-4,18,8,ink);box(-5,-9,10,18,ink)}
   if(id===5){stroke(-10,-8,20,16,ink,2);box(-6,-4,12,8,ink)}
   if(id===6){stroke(-7,-7,14,14,ink);plus(0,0,11,ink,2)}
   if(id===7){circle(0,0,9,ink);line(0,-13,0,13,ink);line(-5,-6,-5,6,bg);line(5,-6,5,6,bg)}
   if(id===8)circle(0,0,9,ink)
   if(id===9){arc(0,0,10,0,TAU,ink,1);star(0,0,7,fg)}
  }))
 };
 text(year+'    /    AI YEAR REVIEW',43,73,16,fg,mono,600);
 text(String(r.length).padStart(2,'0'),497,74,20,ink,mono,700,'right');
 line(43,92,497,92,fg,1.3);
 text(r.length>1?r.length+' 个平台，同一本日历':'这一年，和 AI 一起',39,164,43,fg,F,800);
 text(N+' 个活跃日'+(r.length>1?'   ·   '+report.overlap+' 天用过多个平台':''),43,210,22,fg,F,550);
 let y0=277+(4-r.length)*20;
 r.forEach((row,i)=>{
  let u=out(t,.25+i*.18,1.13+i*.18),y=y0+i*sz+20*(1-u);
  opacity(u,()=>{
   text(row.name,43,y,30,fg,sans,750,'left',228);
   text(outputAmount(row.tokens),497,y,27,ink,F,700,'right',218);
   text(row.days+' 天',44,y+42,21,fg,F,650);
   for(let j=0;j<12;j++){
    let x=169+j*29,v=out(t,.52+i*.18+j*.043,1.05+i*.18+j*.043);
    if(row.activity[j])tick(x,y+34,.45+.55*sqrt(row.activity[j]/31),v);
    else opacity(.32,()=>circle(x,y+34,2,fg))
   }
   text(!row.measured?'仅计活跃日':row.measured===row.days?'有用量记录 '+row.measured+' 天':row.measured+' 天有用量，另 '+(row.days-row.measured)+' 天仅计活跃',43,y+78,16,fg,F,500,'left',337);
   text('01 → 12 月',497,y+78,15,fg,mono,500,'right',100);
   opacity(.48,()=>line(43,y+93,497,y+93,fg,1))
  })
 });
 let q=out(t,1.28,2.13);
 opacity(q,()=>{
  text(hasUsage?'已记录用量合计':'可核对的活跃日期',42,813,21,fg,F,600);
  text(hasUsage?outputAmount(report.total):N+' 天',498,815,34,ink,F,750,'right',277);
  text(hasUsage?(r.length>1?'同日活跃合并，平台用量按各自口径估算。':'用量来自本机可查记录，不代表实际账单。'):'仅按活跃日期汇总，未提供 Token。',43,876,19,fg,F,500,'left',456);
  text('统计截至 '+stamp+'    /    '+scopeNote,43,907,16,fg,F,500)
 })
}
