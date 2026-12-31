{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,rtl=root.dir==='rtl';
const c01=v=>v<0?0:v>1?1:v,seg=(p,a,b)=>c01((p-a)/(b-a)),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,3);
const ok=matchMedia('(prefers-reduced-motion:no-preference) and (min-height:500px)');
ok.addEventListener('change',()=>location.reload());
if(!ok.matches){const l=n=>{Sky.draw(n,scrollY);if(!Sky.still)requestAnimationFrame(l)};requestAnimationFrame(l);if(Sky.still)addEventListener('scroll',()=>Sky.draw(performance.now(),scrollY),{passive:true})}
else{
root.classList.add('fx');history.scrollRestoration='manual';
const fly=$('.fly'),name=$('h1'),lead=$$('.fly .txt p,.fly .txt .cta'),who=$('#who'),pin=$('.pin'),pst=$('.pin .stage'),ol=$('.pin ol'),li=$$('.pin li'),sw=$$('.pin .sw'),rift=$('.rift'),gap=$('.gap'),edge=$('.edge'),gh=$('.gap .wrap'),pj=$$('.pj'),pg=$('.pg'),end=$('.end'),eh=$('.end h2'),er=$$('.end p,.end .cta,.end .mail'),page=$('#page'),bar=$('.bar'),links=$$('.bar a[href^="#"]');
// words of the introduction light up as they are read
const words=[];$$('#about .body p').forEach(p=>{const w=p.textContent.split(/\s+/);p.textContent='';w.forEach((t,i)=>{const s=document.createElement('span');s.textContent=t;p.append(s,i<w.length-1?' ':'');words.push({s,o:-1})})});
const ph=$('#path h2'),world=World.make(pst),LIFT=.9;
let M={},V=0,Wd=0;
const top=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
const measure=()=>{V=pst.offsetHeight;Wd=root.clientWidth;
 pj.forEach(e=>{e.style.minHeight='';e.style.transform=''});const mh=Math.max(...pj.map(e=>e.offsetHeight));pj.forEach(e=>{e.style.minHeight=mh+'px'});const tp=Math.min(Wd<700?66:84,V-mh-14);pg.style.setProperty('--top',tp+'px');
 M={fly:[top(fly),fly.offsetHeight-V],pin:[top(pin),pin.offsetHeight-V],rift:[top(rift),rift.offsetHeight-V],end:[top(end),end.offsetHeight-V],pg:top(pg),mh,tp,gp:parseFloat(getComputedStyle(pj[0]).marginBottom),about:top($('#about')),built:top($('#built')),work:top($('#work'))};
 // the ground sits right under the longest text, never on it
 const small=Wd<700,tb=ol.offsetTop+Math.max(...li.map(l=>l.offsetHeight));const R=Math.max(V*.36,Math.min(V*(small?.6:.55),(V*.9-tb-14)/.41));M.hz=Math.min(V*.9,Math.max(V*(small?.77:.73),tb+R*.41+14));world.size(R,M.hz);
 let r=null;words.forEach(w=>{w.y=top(w.s)});};
const set=(e,k,v)=>{if(e['_'+k]!==v){e['_'+k]=v;e.style[k]=v}};
const prog=k=>c01((s-M[k][0])/M[k][1]);
let s=scrollY,busy=false,shown=false;
const frame=now=>{const y=scrollY;s=Math.abs(y-s)>V*2.5?y:s+(y-s)*.16;if(Math.abs(y-s)<.3)s=y;Sky.draw(now,s);
 // 1. through the name
 let p=prog('fly');if(s<M.fly[0]+M.fly[1]+V){const q=seg(p,0,.62),k=1/(1-.945*q*q*(3-2*q));set(name,'transform',`scale(${k.toFixed(4)})`);set(name,'opacity',(1-seg(k,4.5,13)).toFixed(3));lead.forEach((e,i)=>{const t=seg(p,.01+i*.02,.14+i*.02);set(e,'opacity',(1-t).toFixed(3));set(e,'transform',`translateY(${t*60}px)`);set(e,'visibility',t>=1?'hidden':'visible')});
  const w=out(seg(p,.42,.98));set(who,'transform',`translateY(${(-(1-w)*V*.06).toFixed(1)}px) scale(${(.05+.95*w).toFixed(4)})`);set(who,'opacity',seg(p,.44,.62).toFixed(3))}
 // 2. reading light
 for(const w of words){const o=(.2+.8*seg(s+V*.88-w.y,0,V*.3)).toFixed(2);if(w.o!==o){w.o=o;w.s.style.opacity=o}}
 // 3. the planet turns from stop to stop, then the rocket leaves
 if(s>M.pin[0]-V&&s<M.pin[0]+M.pin[1]+V){p=prog('pin');const n=li.length-1,f=seg(p,0,LIFT)*n,i0=Math.min(n-1,Math.floor(f)),g=i0+io(seg(f-i0,.2,.9)),dir=rtl?-1:1,up=seg(p,.925,1);
  world.draw(g,dir,up,now,(1-out(seg(s,M.pin[0]-V,M.pin[0])))*V*.35);
  li.forEach((l,i)=>{if(!i)set(ph,'opacity',(1-seg(up,.3,.55)).toFixed(3));const d=i-g,a=c01(1-Math.abs(d)*2.3);set(l,'opacity',(a*(i===n?1-seg(up,.12,.42):1)).toFixed(3));set(l,'transform',`translate3d(${(d*dir*Math.min(Wd*.5,420)).toFixed(1)}px,0,0)`)})}
 // 4. a meteor cuts the sky, the cut opens onto the work
 if(s>M.rift[0]-V&&s<M.rift[0]+M.rift[1]+V){p=prog('rift');const cx=Wd/2,cy=V/2,an=2.45,ux=Math.cos(an),uy=Math.sin(an),nx=-uy,ny=ux,L=Math.hypot(Wd,V)*.75,far=Math.hypot(Wd,V);
  const quad=h=>`polygon(${[[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,b])=>`${(cx+a*ux*far+b*nx*h).toFixed(1)}px ${(cy+a*uy*far+b*ny*h).toFixed(1)}px`).join(',')})`;
  if(p<.3){const h=-L+2*L*io(seg(p,0,.3)),t=Math.max(-L,h-L*1.1),b=2.6;set(gap,'visibility','hidden');set(edge,'visibility',p>0?'visible':'hidden');set(edge,'clipPath',`polygon(${cx+ux*t}px ${cy+uy*t}px,${cx+ux*h+nx*b}px ${cy+uy*h+ny*b}px,${cx+ux*(h+8)}px ${cy+uy*(h+8)}px,${cx+ux*h-nx*b}px ${cy+uy*h-ny*b}px)`)}
  else{const o=io(seg(p,.3,.92)),h=1.5+o*far*.56;set(gap,'visibility','visible');set(edge,'visibility',o>=1?'hidden':'visible');set(gap,'clipPath',o>=1?'none':quad(h));set(edge,'clipPath',quad(h+3+o*26));set(gh,'transform',`scale(${(1.35-.35*o).toFixed(4)})`)}}
 // 5. projects pile up and sink back
 if(s>M.pg-V*1.5&&s<M.end[0]+V)pj.forEach((e,i)=>{let d=0;for(let j=i+1;j<pj.length;j++){const n=M.pg+j*(M.mh+M.gp);d+=seg(s,n-V,n-M.tp)}set(e,'transform',d?`translateY(${(-d*13).toFixed(1)}px) scale(${(1-d*.055).toFixed(4)})`:'none');const v=(Math.min(d,1)*.62).toFixed(2);if(e._d!==v){e._d=v;e.style.setProperty('--dim',v)}});
 // 6. arrival
 if(s>M.end[0]-V){p=prog('end');const w=out(seg(p,0,.72));set(eh,'transform',`scale(${(.06+.94*w).toFixed(4)})`);set(eh,'opacity',seg(p,.02,.3).toFixed(3));er.forEach((e,i)=>{const t=out(seg(p,.6+i*.06,.82+i*.06));set(e,'opacity',t.toFixed(3));set(e,'transform',`translateY(${((1-t)*40).toFixed(1)}px)`);set(e,'visibility',t<=0?'hidden':'visible')});if(p>.7&&!shown){shown=true;Sky.shower()}if(p<.2)shown=false}
 const at=s<M.fly[0]+M.fly[1]*.8?'':s<M.pin[0]-V*.5?'about':s<M.rift[0]+M.rift[1]*.4?'path':s<M.built-V*.5?'work':s<M.end[0]-V*.5?'built':'';bar.classList.toggle('on',s>M.rift[0]+M.rift[1]*.8&&s<M.built-60);links.forEach(a=>{const on=a.hash==='#'+at;if(a._on!==on){a._on=on;on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')}});
 requestAnimationFrame(frame)};
// menu: fly to the section instead of sliding past everything
const spot=id=>({about:M.fly[0]+M.fly[1]+2,path:M.pin[0]+2,work:M.rift[0]+M.rift[1]+2,built:M.built-(Wd<700?46:20),skills:top($('#skills')),top:0})[id];
const go=(id,hist=true)=>{if(busy||spot(id)===undefined)return;busy=true;Sky.warp(1);page.classList.add('away');
 setTimeout(()=>{measure();scrollTo({top:Math.max(0,spot(id)),behavior:'instant'});s=scrollY;if(hist)history.pushState({id},'','#'+id);page.classList.replace('away','near');void page.offsetWidth},560);
 setTimeout(()=>{Sky.warp(0);page.classList.remove('near');const h=id==='about'?who:$('#'+id+' h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}busy=false},760)};
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;if(a.hash&&a.getAttribute('href')[0]==='#'){if(spot(a.hash.slice(1))!==undefined){e.preventDefault();go(a.hash.slice(1))}}
 else if(a.classList.contains('lang')){e.preventDefault();Sky.warp(1);page.classList.add('away');try{sessionStorage.setItem('warp','1')}catch(_){}setTimeout(()=>location.href=a.href,520)}});
addEventListener('popstate',()=>go(location.hash.slice(1)||'top',false));
addEventListener('pageshow',e=>{if(e.persisted){page.classList.remove('away');Sky.warp(0)}});
let rw=0;measure();addEventListener('resize',()=>{if(root.clientWidth!==rw||pst.offsetHeight!==V){rw=root.clientWidth;measure()}});addEventListener('load',measure);document.fonts&&document.fonts.ready.then(measure);new ResizeObserver(()=>{if(!busy)measure()}).observe(document.body);
try{if(sessionStorage.getItem('warp')){sessionStorage.removeItem('warp');Sky.burst(1);page.classList.add('near');requestAnimationFrame(()=>requestAnimationFrame(()=>page.classList.remove('near')))}}catch(_){}
if(location.hash&&spot(location.hash.slice(1))!==undefined)addEventListener('load',()=>setTimeout(()=>{measure();scrollTo({top:spot(location.hash.slice(1)),behavior:'instant'});s=scrollY},60));
requestAnimationFrame(frame)}
const v=$$('video');v.forEach(x=>x.addEventListener('play',()=>v.forEach(y=>y!==x&&y.pause())))
}
