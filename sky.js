// One night sky for the whole page: scrolling moves the camera forward through it, speed turns stars into streaks.
window.Sky=(()=>{
const cv=document.createElement('canvas');cv.id='sky';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const x=cv.getContext('2d',{alpha:false}),still=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a);
let W=0,H=0,D,stars=[],wash,cam=0,pull=0,want=0,sp=0,last=0,ls=null,met=[],next=2500;
const size=()=>{D=Math.min(devicePixelRatio||1,innerWidth<700?1.75:1.5);const w0=W;W=innerWidth;H=cv.clientHeight||innerHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);
 if(w0!==W)stars=Array.from({length:W<700?1100:2300},()=>({x:R(-1,1),y:R(-1,1),z:Math.random(),r:R(.6,1.45),c:Math.random()<.4?'#fff':'#cdb6ff',p:R(0,6.3)}));
 wash=x.createLinearGradient(W*.15,0,W*.85,H);wash.addColorStop(0,'#1c0a42');wash.addColorStop(.45,'#120630');wash.addColorStop(1,'#0a031f')};
const born=(t,i)=>{const an=2.56+R(-.1,.1),c=Math.cos(an),s=Math.sin(an),px=W*[.5,.3,.86][i]+R(-.07,.07)*W,py=H*[.4,.16,.62][i],back=Math.min((W+60-px)/-c,(py+60)/s),on=Math.min((px+160)/-c,(H+100-py)/s),v=R(680,860);
 met.push({an,v,len:R(130,220),w:R(.75,1.25),x:px-c*back,y:py-s*back,t0:t,dur:(back+on)/v*1000})};
const meteor=(m,now)=>{const k=(now-m.t0)/m.dur;if(k<0||k>1)return;const d=k*m.dur/1000*m.v,c=Math.cos(m.an),s=Math.sin(m.an),hx=m.x+c*d,hy=m.y+s*d,L=m.len*Math.min(1,k*2.5),tx=hx-c*L,ty=hy-s*L,al=Math.min(1,k*6)*Math.min(1,(1-k)*3)*.8;
 const g=x.createLinearGradient(hx,hy,tx,ty);g.addColorStop(0,`rgba(255,252,255,${al})`);g.addColorStop(.25,`rgba(226,212,255,${al*.45})`);g.addColorStop(1,'rgba(190,165,255,0)');
 x.fillStyle=g;x.beginPath();x.moveTo(hx-s*m.w,hy+c*m.w);x.lineTo(hx+s*m.w,hy-c*m.w);x.lineTo(tx,ty);x.closePath();x.fill()};
const draw=(now,scroll)=>{const dt=Math.min(50,now-last||16);last=now;if(ls===null)ls=scroll;const ds=(scroll-ls)/(H||1);ls=scroll;
 pull+=(want-pull)*Math.min(1,dt*.011);const step=Math.max(-.05,Math.min(.05,ds*.16))+pull*dt*.0016+(still?0:dt*.0000045);cam+=step;sp+=(step/dt*16-sp)*.3;
 x.globalAlpha=1;x.fillStyle=wash;x.fillRect(0,0,W,H);const cx=W/2,cy=H*.46,K=Math.max(W,H)*.62,len=Math.max(-.3,Math.min(.3,sp*(3.2+pull*5))),fast=Math.abs(len)>.004;x.lineCap='round';
 for(const p of stars){let z=(p.z-cam)%1;if(z<0)z+=1;if(z<.03)continue;const X=cx+p.x*K/z*.92,Y=cy+p.y*K/z*.92;if(X<-60||X>W+60||Y<-60||Y>H+60)continue;
  const n=1-z,a=Math.min(1,(z-.03)*14)*(.34+n*.66)*Math.min(1,n*6),r=p.r*(.45+n*n*1.2);
  if(fast){const z2=Math.max(.03,z+len);x.globalAlpha=a*.9;x.strokeStyle=p.c;x.lineWidth=r*1.5;x.beginPath();x.moveTo(cx+p.x*K/z2*.92,cy+p.y*K/z2*.92);x.lineTo(X,Y);x.stroke()}
  else{x.globalAlpha=a*(.72+.28*Math.sin(now/900+p.p));x.fillStyle=p.c;x.beginPath();x.arc(X,Y,r,0,6.3);x.fill()}}
 x.globalAlpha=1;if(!still){if(now>next&&pull<.05){let t=now;for(const i of[0,1,2].sort(()=>Math.random()-.5)){born(t,i);t+=R(650,1200)}next=t+R(6500,10500)}met=met.filter(m=>now-m.t0<m.dur);for(const m of met)meteor(m,now)}};
size();addEventListener('resize',()=>{if(innerWidth!==W||Math.abs((cv.clientHeight||innerHeight)-H)>1)size()});
return{draw,still,warp:v=>want=v,burst:v=>{pull=v},shower:()=>{next=0}}})();
