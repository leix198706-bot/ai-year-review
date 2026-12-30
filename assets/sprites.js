const pad=n=>String(n).padStart(2,'0'),zone=()=>navs.reduce((v,n,i)=>page>=n[0]?i:v,0);
const K='#130f2f',B='#fff3d2',Y='#ffcf4d',M='#65f4cb',R='#ff7167',V='#a08aed',L='#d5ccff',F='"PingFang SC","Microsoft YaHei",sans-serif',mono='Menlo,Consolas,monospace';
const {sin,cos,floor,min,max,round,PI}=Math,cl=x=>min(1,max(0,x)),ease=x=>1-(1-cl(x))**3;
const box=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)},save=fn=>{c.save();fn();c.restore()},clip=(x,y,w,h,fn)=>save(()=>{c.beginPath();c.rect(x,y,w,h);c.clip();fn()});
function grad(y,h,...cols){let g=c.createLinearGradient(0,y,0,y+h);cols.forEach((k,i)=>g.addColorStop(i/(cols.length-1),k));return g}
function pane(x,y,w,h,k=K,b=V,d=4){
 function p(x,y,w,h,k){box(x+6,y,w-12,h,k);box(x,y+6,w,h-12,k)}
 p(x-d,y-d,w+2*d,h+2*d,b);p(x,y,w,h,k)
}
function tx(s,x,y,z,col=B,w=454,align='left',font=F,b=800){c.fillStyle=col;c.textAlign=align;c.font=b+' '+z+'px '+font;c.fillText(s,x,y,w);if(reb&&c===ctx)caption+=s+' '}
const mid=(s,y,z,col=B,w=456,x=270,font=F,b=850)=>tx(s,x,y,z,col,w,'center',font,b);
const para=(a,y,z=27,dy=41,k=B)=>a.forEach((s,i)=>tx(s,41,y+dy*i,z,k,458,'left',F,730));
function title(s,y,z=47,k=Y,w=468){mid(s,y+5,z,'#35193d',w);mid(s,y,z,k,w)}
function star(x,y,s,k){box(x-s,y-3*s,2*s,6*s,k);box(x-3*s,y-s,6*s,2*s,k)}
function sprite(rows,x,y,s,pal){rows.forEach((r,j)=>[...r].forEach((n,i)=>{if(pal[n])box(x+i*s,y+j*s,s+.2,s+.2,pal[n])}))}
function heart(x,y,s,k=R){sprite(['0110110','1211111','1111111','0111110','0011100','0001000'],x,y,s,{1:k,2:B})}
function gem(x,y,s,k=Y){sprite(['0011100','0123210','1232221','1222241','0122410','0014100','0001000'],x-3*s,y-3*s,s,{1:K,2:k,3:B,4:'#ff893a'})}
function sky(t){box(0,0,540,960,grad(0,960,'#191341','#4f389c','#d76491','#ffbd79'));for(let i=0;i<80;i++){let x=(i*149+68)%540,y=(i*i*17+113*i+39)%930;if(i%5===0)star(x,y,1.5+sin(i+t*3)*.7,B);else box(x,y,3,3,L)}}
function hud(n,tag){pane(26,24,488,50,K,'#9275d4',3);tx(n,41,58,22,B,250);tx(tag,496,58,18,M,211,'right',mono)}
function base(t,n,tag){sky(t);pane(20,18,500,901,'#201a43','#100e29',6);pane(25,23,490,891,'#201a43','#8265c0',3);hud(n,tag)}
function hit(s,x,y,w,h,fn){if(reb)hot.push([s,x,y,w,h,fn])}
function btn(s,y,fn,x=42,w=456,h=66,k=Y,z=26){pane(x,y+5,w,h,k===Y?'#b85545':'#302960',K,3);pane(x,y,w,h,k,k===Y?'#fff0a7':k===M?'#b0fff2':V,2);mid(s,y+h*.5+z*.35,z,[M,Y].includes(k)?K:B,w-18,x+w/2);hit(s,x,y,w,h,fn)}
function ribbon(s,y){pane(42,y,456,61,M,K,3);mid(s,y+41,29,K,429)}
function scooter(x,y,s,t){
 save(()=>{c.translate(round(x),round(y));c.scale(s,s);
 const p=(a,b,w,h,k)=>box(a,b,w,h,k);
 for(let i=0;i<13;i++){let a=-6-i,b=-16+round(1.4*sin(i*.47+t*8));p(a,b,1,3,'#eb4544');p(a,b,1,1,R)}
 for(const a of [-8,8]){p(a-4,-3,8,6,K);p(a-3,-4,6,8,K);p(a-2,-2,4,4,B);p(a-1,-1,2,2,'#7965a7');p(a+round(sin(t*16)),round(cos(t*16)),1,1,K)}
 p(-14,-6,19,4,K);p(-12,-7,12,5,'#ee4c3c');p(-11,-7,9,1,'#ffae5e');p(0,-3,7,2,R);p(5,-10,3,8,R);p(6,-5,6,2,'#ff7444');p(6,-11,4,3,Y);p(9,-11,2,2,B);p(2,-11,5,1,K);
 p(-15,-14,9,8,K);p(-14,-13,7,6,B);p(-12,-11,3,1,R);p(-11,-12,1,3,R);
 p(-6,-15,7,8,K);p(-5,-15,6,6,'#288da1');p(-4,-14,4,2,M);p(0,-12,5,2,'#50b6ad');p(4,-12,2,2,'#f0956b');p(-6,-16,7,2,R);p(-6,-22,11,6,K);p(-5,-24,9,4,Y);p(-3,-25,5,2,Y);p(-6,-22,12,2,Y);p(-2,-24,1,4,B);p(0,-20,5,4,'#ffb276');p(3,-19,1,2,K);p(-4,-20,2,2,B)
 })
}
function town(t,y,spd=1){for(let l=0;l<3;l++)for(let i=0;i<22;i++){
 let x=((i*31-(t*spd*(l+1)*17)%682+682)%682)-52,h=35+((i*17+37*l)%71)+30*(2-l);
 box(x,y-h,32,h,['#625094','#382569','#1c163e'][l]);box(x+6,y-h-6,16,8,['#625094','#382569','#1c163e'][l]);
 for(let j=0;j<h-14;j+=14)for(let k=0;k<3;k++)if((i*8+k+j)%5<3)box(x+3+k*10,y-h+8+j,5,6,(i+j+k)%2?Y:R)
}box(0,y,540,200,K);box(0,y,540,5,M)}
function road(){c=$('road').getContext('2d');box(0,0,500,106,grad(0,97,'#2a1d67','#cf6093','#ffbd62'));for(let i=0;i<29;i++)star((i*131)%500,(i*71)%58,1,B);
 for(let j=-23;j<=23;j++){let w=floor(Math.sqrt(529-j*j));box(393-w,34+j,w*2,1,Y)}
 save(()=>{c.translate(0,41);c.scale(1,.28);town(0,165,0)});box(0,88,500,25,K);box(0,87,500,3,M);
 for(let i=0;i<navs.length;i++)if(i!==zone())gem(34+i*432/max(1,navs.length-1),78,2,i<zone()?M:Y);
 for(let i=0;i<18;i++)box(i*31,98,15,2,B);scooter(34+zone()*432/max(1,navs.length-1),80,2.6,0);c=ctx}
