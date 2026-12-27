// Deep violet night behind the whole page: drifting stars and passing meteors.
{
const cv=document.createElement('canvas');cv.id='sky';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a);
let W,H,D,stars=[],met=[],next=0,last=0,wash;
const size=()=>{D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);
 const n=Math.min(260,W*H/5200|0);stars=Array.from({length:n},()=>{const z=Math.random()**2.2;return{x:R(0,W),y:R(0,H),z,r:.45+z*1.25,a:.25+z*.6,p:R(0,6.3),s:R(.4,1.5)}});
 wash=x.createLinearGradient(W*.15,0,W*.85,H);wash.addColorStop(0,'#1c0a42');wash.addColorStop(.45,'#120630');wash.addColorStop(1,'#0a031f')};
// All meteors share one direction, as in a real shower; nearer ones are longer, brighter and faster.
const born=(now,early)=>{const z=Math.random()**1.6,sp=R(420,620)+z*620,an=2.56+R(-.035,.035);
 const travel=Math.hypot(W,H)*R(.45,.8);met.push({z,an,sp,len:190+z*340,w:1.2+z*2,x:R(W*.25,W*1.25),y:R(-H*.2,H*.5),t0:now-(early||0),dur:travel/sp*1000})};
const meteor=(m,now)=>{const k=(now-m.t0)/m.dur;if(k<0||k>1)return;const d=k*m.dur/1000*m.sp,c=Math.cos(m.an),s=Math.sin(m.an),hx=m.x+c*d,hy=m.y+s*d;
 const f=Math.min(1,k*5)*Math.min(1,(1-k)*2.6),L=m.len*Math.min(1,k*4),tx=hx-c*L,ty=hy-s*L,al=f*(.68+m.z*.32);
 const g=x.createLinearGradient(hx,hy,tx,ty);g.addColorStop(0,`rgba(255,250,255,${al})`);g.addColorStop(.12,`rgba(216,190,255,${al*.8})`);g.addColorStop(.5,`rgba(142,92,235,${al*.42})`);g.addColorStop(1,'rgba(110,60,210,0)');
 x.fillStyle=g;x.beginPath();x.moveTo(hx-s*m.w,hy+c*m.w);x.arc(hx,hy,m.w,m.an+Math.PI/2,m.an-Math.PI/2,true);x.lineTo(tx,ty);x.closePath();x.fill();
 const q=m.w*6,b=x.createRadialGradient(hx,hy,0,hx,hy,q);b.addColorStop(0,`rgba(226,205,255,${al*.55})`);b.addColorStop(1,'rgba(160,110,255,0)');x.fillStyle=b;x.fillRect(hx-q,hy-q,q*2,q*2)};
const draw=now=>{x.fillStyle=wash;x.fillRect(0,0,W,H);const sc=scrollY;
 for(const p of stars){let y=(p.y-sc*(.03+p.z*.1))%H;if(y<0)y+=H;x.globalAlpha=p.a*(still?1:.7+.3*Math.sin(now/1000*p.s+p.p));x.fillStyle=p.z>.5?'#fff':'#cdb6ff';x.beginPath();x.arc(p.x,y,p.r,0,6.3);x.fill()}
 x.globalAlpha=1;for(const m of met)meteor(m,now)};
size();addEventListener('resize',()=>{size();draw(performance.now())});
if(still){for(let i=0;i<4;i++)born(0);met.forEach(m=>m.t0=-m.dur*R(.3,.6));draw(0);addEventListener('scroll',()=>draw(0),{passive:true})}
else{for(let i=0;i<5;i++)born(performance.now(),R(150,500));
 const loop=now=>{requestAnimationFrame(loop);if(now-last>1500)next=now;last=now;if(now>next&&met.length<9){born(now);if(Math.random()<.3)born(now+R(120,420));next=now+R(280,850)*(W<700?1.5:1)}
  met=met.filter(m=>now-m.t0<m.dur);draw(now)};requestAnimationFrame(loop)}
}
