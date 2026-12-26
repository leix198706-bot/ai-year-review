const mechanics=(()=>{
const R='#fc361a',B='#091c88',P='#ffe9cd',D='#06105f',place=at,hold=save,circ=circle,sm=ease,lin=step,lerp=mix,sat=cl;
function mark(x,y,col,r){arc(x,y,r,0,TAU,col,2);plus(x,y,1.5*r,col,2)}
// Rotating printing cylinders. Unwrap the front-facing half of each drum through sin(theta).
function roller(i,travel){
 const ink=i?R:B,r=i?102:103;
 const x=i?88:159,y=i?296:65,w=i?746:681;
 const angle=(i?1:-1)*travel/r;
 place(x,y,.163,1,()=>{
 // The barrel ends are ellipses. The plate is mapped between the shaft tangents.
 hold(()=>{
 c.beginPath();c.moveTo(0,-r);c.lineTo(w,-r);c.bezierCurveTo(w+63,-r,w+63,r,w,r);c.lineTo(0,r);c.bezierCurveTo(61,r,61,-r,0,-r);c.clip();
 const g=c.createLinearGradient(0,-r,0,r);
 const colors=i?['#8c1c2a','#f73818','#ff6633','#ffc49c','#ff4419','#ed2610','#9b1925','#411349']:['#050f57','#0c2190','#344da3','#e1cfc1','#142c98','#071882','#040e53','#08115f'];
 [0,.10,.19,.265,.39,.71,.91,1].forEach((stop,j)=>g.addColorStop(stop,colors[j]));box(0,-r,w+70,2*r,g);
 const shade=i?'#760b23':'#000846';
 // Halftone screen, plate seam, index bars and a rotating double registration mark.
 for(let j=0;j<106;j++){
 let theta=angle+j*2*PI/106;
 if(Math.cos(theta)<=0)continue;
 let v=Math.sin(theta),z=Math.cos(theta),u=r*v,dx=45*z,wide=w+2;
 hold(()=>{
 c.translate(dx,u);c.scale(1,z);
 c.globalAlpha=.32;
 for(let f=0;f<wide;f+=7)box(f+(j%2)*3,0,2.45,2.2,j%3?P:shade);
 c.globalAlpha=.84;
 if(j===0||j===52){box(0,-2,wide,5,shade);box(0,3,wide,2,P)}
 if(j%53===12||j%53===40){
  let px=j<53?78:w-98;
  mark(px,0,P,21);circ(px,0,7,ink);
  box(px+38,-5,8,10,P);box(px-45,-5,8,10,P);
 }
 if(j%53===28){
  for(let m=0;m<8;m++)box(w*.4+m*19,-7,10,16,P);
 }
 if(j%9===0){box(15,-2,16,4,P);box(w-34,-2,16,4,P)}
 });
 }
 
 });
 // Near-side face and gear. Counter-rotating teeth are locked to the plate.
 hold(()=>{
 c.scale(.40,1);circ(0,0,r+3,D);circ(0,0,r,P);circ(0,0,r-5,B);
 c.rotate(angle);for(let m=0;m<18;m++){c.rotate(PI/9);box(69,-6,21,12,P)}
 circ(0,0,72,P);circ(0,0,63,D);for(let m=0;m<6;m++){c.rotate(PI/3);circ(47,0,10,P)}
 box(19,-8,48,16,R);circ(0,0,28,P);circ(0,0,18,B);box(-12,-4,24,8,P);
 });
 });
}
// Perspective road in screen coordinates. World depth is compressed near the horizon.
const way=[
 [[-397,1900],[-12,1660],[806,1648],[772,1435]],
 [[772,1435],[749,1288],[256,1329],[285,1198]],
 [[285,1198],[315,1066],[881,1140],[856,1058]],
 [[856,1058],[827,976],[499,1012],[525,945]],
 [[525,945],[541,904],[765,925],[712,882]],
 [[712,882],[685,857],[651,815],[642,780]]];
function ground(s){
 s=Math.max(0,Math.min(5.9999,s));
 const i=Math.floor(s),v=s-i,u=1-v,points=way[i];
 const [x,y]=[0,1].map(k=>points[0][k]*u**3+3*points[1][k]*v*u*u+3*points[2][k]*v*v*u+points[3][k]*v**3);
 let z=Math.max(.10,(y-732)/873);
 return {x,y,z,el:.175+.174*z}
}
let route=[],len=0;
for(let i=0;i<=2400;i++){
 const q=ground(i/480);
 if(i){const a=route[i-1];len+=Math.hypot(q.x-a.x,(q.y-a.y)/q.el)/q.z}
 route.push({...q,d:len,s:i/480});
}
function atDist(dist){
 let a=0,b=route.length-1;
 while(b>a+1){let m=(a+b)>>1;if(route[m].d<dist)a=m;else b=m}
 return (a+sat((dist-route[a].d)/(route[b].d-route[a].d)))/480
}
function oval(x,y,rx,ry,ink){
 c.fillStyle=ink;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()
}
function forest(x,y,h,ink){
 box(x-h*.018,y-h*.7,h*.035,h*.71,ink);
 for(let k=0;k<4;k++){
 let b=y-h*(.55-k*.163),w=h*(.145+.04*k);
 poly([x,b-h*.44,x-w,b,x-.15*w,b-h*.06,x+w,b],ink)
 }
}
// Small motorhome built from projected polygon faces. x lateral, y up, z forward.
function van(x,y,k,el,heading,spin,brake=0,lean=0){
 const cs=Math.cos(heading),sn=Math.sin(heading),pitch=Math.sqrt(1-el*el);
 const proj=([a,b,d])=>[x+k*((a+b*lean)*cs+d*sn),y+k*(((a+b*lean)*sn-d*cs)*el-b*pitch)];
 function panel(pts,col,edge=B,stroke=5){
  c.beginPath();for(const q of pts)c.lineTo(...proj(q));c.closePath();
  if(col){c.fillStyle=col;c.fill()}
  if(edge){c.strokeStyle=edge;c.lineWidth=Math.max(.65,stroke*k);c.stroke()}
 }
 function strip(pts,col,w=5){
  c.beginPath();for(const q of pts)c.lineTo(...proj(q));c.lineWidth=Math.max(.7,w*k);c.strokeStyle=col;c.stroke()
 }
 const rear=(a,b,w,h,col,edge=null,l=4,d=-182)=>panel([[a,b,d],[a+w,b,d],[a+w,b+h,d],[a,b+h,d]],col,edge,l);
 const side=sn>=0?1:-1;
 const wall=(a,b,w,h,col,edge=null,l=4,n=110)=>panel([[n*side,b,a],[n*side,b,a+w],[n*side,b+h,a+w],[n*side,b+h,a]],col,edge,l);
 function wheel(a,z){
  const s=Math.sign(a);
  function rim(a,r,col,edge){
   panel(Array.from({length:32},(_,i)=>[a,38+r*Math.cos(i*PI/16),z+r*Math.sin(i*PI/16)]),col,edge,2)
  }
  for(let i=-12;i<=8;i+=4)rim(a+s*i,38,D,null);
  const xx=a+9*s;
  rim(xx,29,P,B);rim(xx,22,B,null);rim(xx,11,P,null);
  for(let j=0;j<6;j++){
   const u=spin+j*PI/3;
   strip([14,20].map(r=>[xx,38+Math.sin(u)*r,z+Math.cos(u)*r]),P,5)
  }
 }
 hold(()=>{
 c.lineJoin='round';c.lineCap='round';
 panel([[-105,0,-185],[125,0,-185],[132,0,187],[-112,0,193]],'#14135662',null);
 for(let s of [-side,side])for(let z of [-105,113])wheel(95*s,z);
 let tint='#ffeed4',tan='#f4d2ad';
 const profile=[[-180,46],[-180,264],[-165,279],[112,279],[167,267],[188,232],[188,207],[121,207],[159,148],[185,133],[185,50]];
 panel(profile.map(([d,h])=>[side*110,h,d]),tint,B,7);
 wall(-178,115,305,14,B);wall(-178,105,308,5,R);wall(-177,47,355,11,B);
 wall(-149,158,104,72,B,D,5);
 wall(-143,164,92,59,'#38458c',P,3);
 wall(-99,163,4,60,P);wall(-21,61,84,153,tan,B,5);wall(-14,142,68,62,D,B,3);wall(-9,123,15,6,B);
 wall(81,219,61,35,B);wall(-157,236,188,7,B);
 panel([[110*side,146,85],[110*side,198,85],[110*side,198,115],[110*side,146,148]],B,D,4);
 for(let z of [-105,113]){
  const arch=Array.from({length:21},(_,i)=>[side*111,43+42*Math.sin(i*PI/20),z+46*Math.cos(i*PI/20)]);
  panel(arch,D,D,4);wheel(side*106,z)
 }
 panel([[-110,46,-180],[-110,264,-180],[-95,279,-180],[95,279,-180],[110,264,-180],[110,46,-180]],tint,B,7);
 rear(-109,108,218,13,B);rear(-109,99,218,5,R);rear(-84,142,168,91,B,D,5);
 rear(-78,148,156,79,'#263580',P,3);
 for(let a of [-67,11,24])strip([[a,153,-184],[a+46,216,-184]],'#908ea7',a===11?7:3);
 rear(-33,250,66,8,R);rear(-111,37,222,21,B,D,5);rear(-25,41,50,11,P);
 for(let a of [-94,60]){
  rear(a,67,34,23,R,B,4);rear(a+3,77,28,4,brake>.4?P:'#ffb775');
  rear(a+5,242,19,7,R);
 }
 // Roof with vent, rack rails and skylight
 panel([[-95,279,-180],[95,279,-180],[110,279,109],[-110,279,109]],P,B,5);
 panel([[-110,279,109],[110,279,109],[110,267,167],[-110,267,167]],tan,B,4);
 panel([[-62,281,-88],[62,281,-88],[62,281,9],[-62,281,9]],B,B,3);
 for(let d=-80;d<0;d+=15)strip([[-52,282,d],[52,282,d]],P,4);
 for(let a of [-80,80])strip([[a,281,-130],[a,289,-96],[a,289,91]],B,4);
 if(brake>0)for(let a of [-77,77]){
  let [xx,yy]=proj([a,78,-184]),r=k*52,g=c.createRadialGradient(xx,yy,.1,xx,yy,r);
  g.addColorStop(0,'#fff6b2');g.addColorStop(.24,R);g.addColorStop(1,'#fc3b0800');
  hold(()=>{c.globalAlpha=brake;circ(xx,yy,r,g)})
 }
 })
}

function drive(t){
 const f=step(t,.15,4.12),u=1-(1-f)**1.18,d=mix(route[166].d,len-5,u**1.38),s=atDist(d),q=ground(s),a=ground(atDist(d-120)),b=ground(atDist(d+120));
 const bg=plate('press-road',1080,1920,()=>{
 box(0,835,1080,1190,B);
 for(let j=0;j<98;j++){let x=rand()*1110,y=1040+rand()*925,h=46+rand()*230;forest(x-4,y,h,'#ffeddca0');forest(x,y,h,D)}
 for(let l=0;l<=1;l++)for(let j=2400;j>=0;j-=2){
 let {x,y,z,el}=route[j],r=310*z;oval(x,y+(l?0:13*z),r,r*el,l?P:R)}
 for(let m=0;m<len-100;m+=74){let s=atDist(m),q=ground(s),a=ground(s-.01),b=ground(s+.01),ang=Math.atan2(b.x-a.x,(a.y-b.y)/q.el);
 for(let k of [-1,1])oval(q.x+k*250*q.z*cos(ang),q.y+k*250*q.z*q.el*sin(ang),15*q.z,5*q.z,B)}
 });
 c.drawImage(bg,0,0);van(q.x,q.y,q.z*1.19+.09*ease(t,2.4,3.7),q.el,Math.atan2(b.x-a.x,(a.y-b.y)/q.el),d/40,ease(t,3.65,4.12),0)
}
return {drive,roller,van}
})();
