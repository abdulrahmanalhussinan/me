// Deep violet night behind the whole page: drifting stars and passing meteors.
{
const cv=document.createElement('canvas');cv.id='sky';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a);
let W,H,D,F,stars=[],met=[],next=0,last=0,wash;
const size=()=>{const w0=W;D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=cv.clientHeight||innerHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);
 if(W!==w0||H>F){F=Math.ceil(H*1.35);const n=Math.min(720,W*F/1900|0);stars=Array.from({length:n},()=>{const z=Math.random()**3.2;return{x:R(0,W),y:R(0,F),z,r:.4+z*1.15,a:.22+Math.random()*.25+z*.5,p:R(0,6.3),s:R(.4,1.5)}})}
 wash=x.createLinearGradient(W*.15,0,W*.85,H);wash.addColorStop(0,'#1c0a42');wash.addColorStop(.45,'#120630');wash.addColorStop(1,'#0a031f')};
// Three quiet meteors, one after another in separate parts of the sky, then a pause. While the portrait is in view one of them passes behind it.
const me=document.querySelector('.me');
const born=(now,i=0)=>{const z=Math.random(),an=2.56+R(-.1,.1),c=Math.cos(an),s=Math.sin(an),b=me&&me.getBoundingClientRect();
 let px=W*[.5,.3,.86][i]+R(-.07,.07)*W,py=H*[.4,.16,.62][i]+R(-.07,.07)*H;if(!i&&b&&b.bottom>H*.3&&b.top<H*.8){px=b.left+b.width*R(.38,.56);py=b.top+b.height*R(.12,.5)}
 const back=Math.min((W+60-px)/-c,(py+60)/s),on=Math.min((px+160)/-c,(H+100-py)/s),sp=R(680,860);
 met.push({z,an,sp,len:R(130,220),w:.75+z*.5,x:px-c*back,y:py-s*back,t0:now,dur:(back+on)/sp*1000})};
const meteor=(m,now)=>{const k=(now-m.t0)/m.dur;if(k<0||k>1)return;const d=k*m.dur/1000*m.sp,c=Math.cos(m.an),s=Math.sin(m.an),hx=m.x+c*d,hy=m.y+s*d;
 const f=Math.min(1,k*6)*Math.min(1,(1-k)*3),L=m.len*Math.min(1,k*2.5),tx=hx-c*L,ty=hy-s*L,al=f*(.6+m.z*.25);
 const g=x.createLinearGradient(hx,hy,tx,ty);g.addColorStop(0,`rgba(255,252,255,${al})`);g.addColorStop(.25,`rgba(226,212,255,${al*.45})`);g.addColorStop(1,'rgba(190,165,255,0)');
 x.fillStyle=g;x.beginPath();x.moveTo(hx-s*m.w,hy+c*m.w);x.arc(hx,hy,m.w,m.an+Math.PI/2,m.an-Math.PI/2,true);x.lineTo(tx,ty);x.closePath();x.fill()};
const draw=now=>{x.fillStyle=wash;x.fillRect(0,0,W,H);const sc=scrollY;
 for(const p of stars){let y=(p.y-sc*(.03+p.z*.1))%F;if(y<0)y+=F;if(y>H)continue;x.globalAlpha=p.a*(still?1:.7+.3*Math.sin(now/1000*p.s+p.p));x.fillStyle=p.z>.5?'#fff':'#cdb6ff';x.beginPath();x.arc(p.x,y,p.r,0,6.3);x.fill()}
 x.globalAlpha=1;for(const m of met)meteor(m,now)};
size();addEventListener('resize',()=>{if(innerWidth===W&&Math.abs((cv.clientHeight||innerHeight)-H)<2)return;size();draw(performance.now())});
if(still){born(0);met[0].t0=-met[0].dur*.45;draw(0);addEventListener('scroll',()=>draw(0),{passive:true})}
else{next=performance.now()+2500;
 const loop=now=>{requestAnimationFrame(loop);if(now-last>1500&&last)next=now+R(2000,5000);last=now;if(now>next){let t=now;for(const i of[0,1,2].sort(()=>Math.random()-.5)){born(t,i);t+=R(650,1200)}next=t+R(6500,10500)}
  met=met.filter(m=>now-m.t0<m.dur);draw(now)};requestAnimationFrame(loop)}
}
