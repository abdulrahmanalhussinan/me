// Deep violet night behind the whole page: drifting stars and passing meteors.
{
const cv=document.createElement('canvas');cv.id='sky';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a);
let W,H,D,stars=[],met=[],next=0,last=0,wash;
const size=()=>{D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);
 const n=Math.min(720,W*H/1900|0);stars=Array.from({length:n},()=>{const z=Math.random()**3.2;return{x:R(0,W),y:R(0,H),z,r:.4+z*1.15,a:.22+Math.random()*.25+z*.5,p:R(0,6.3),s:R(.4,1.5)}});
 wash=x.createLinearGradient(W*.15,0,W*.85,H);wash.addColorStop(0,'#1c0a42');wash.addColorStop(.45,'#120630');wash.addColorStop(1,'#0a031f')};
// One quiet meteor at a time, seconds apart: a hair-thin streak that brightens, then burns out.
const born=now=>{const z=Math.random(),sp=R(300,430),an=2.56+R(-.12,.12),dur=R(1100,1700);
 met.push({z,an,sp,len:R(90,190),w:.45+z*.5,x:R(W*.3,W*1.05),y:R(-H*.05,H*.5),t0:now,dur})};
const meteor=(m,now)=>{const k=(now-m.t0)/m.dur;if(k<0||k>1)return;const d=k*m.dur/1000*m.sp,c=Math.cos(m.an),s=Math.sin(m.an),hx=m.x+c*d,hy=m.y+s*d;
 const f=Math.sin(Math.PI*k**.8)**1.4,L=m.len*Math.min(1,k*2.5),tx=hx-c*L,ty=hy-s*L,al=f*(.4+m.z*.3);
 const g=x.createLinearGradient(hx,hy,tx,ty);g.addColorStop(0,`rgba(255,252,255,${al})`);g.addColorStop(.25,`rgba(226,212,255,${al*.45})`);g.addColorStop(1,'rgba(190,165,255,0)');
 x.fillStyle=g;x.beginPath();x.moveTo(hx-s*m.w,hy+c*m.w);x.arc(hx,hy,m.w,m.an+Math.PI/2,m.an-Math.PI/2,true);x.lineTo(tx,ty);x.closePath();x.fill()};
const draw=now=>{x.fillStyle=wash;x.fillRect(0,0,W,H);const sc=scrollY;
 for(const p of stars){let y=(p.y-sc*(.03+p.z*.1))%H;if(y<0)y+=H;x.globalAlpha=p.a*(still?1:.7+.3*Math.sin(now/1000*p.s+p.p));x.fillStyle=p.z>.5?'#fff':'#cdb6ff';x.beginPath();x.arc(p.x,y,p.r,0,6.3);x.fill()}
 x.globalAlpha=1;for(const m of met)meteor(m,now)};
size();addEventListener('resize',()=>{size();draw(performance.now())});
if(still){born(0);met[0].t0=-met[0].dur*.45;draw(0);addEventListener('scroll',()=>draw(0),{passive:true})}
else{next=performance.now()+2500;
 const loop=now=>{requestAnimationFrame(loop);if(now-last>1500&&last)next=now+R(2000,5000);last=now;if(now>next){born(now);next=now+R(7000,13000)}
  met=met.filter(m=>now-m.t0<m.dur);draw(now)};requestAnimationFrame(loop)}
}
