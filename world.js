// One small planet that turns under the reader; every career stop is built on it. Flat colour only, drawn in code.
window.World=(()=>{
const W='#f6f0ff',P='#cdb8ff',A='#a583ff',V='#7446ea',D='#4420ad',N='#25105f',G='#ffc24d',C='#ff7a6b',B='#6fc3ff';
const r=(x,y,w,h,f,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${q?` rx="${q}"`:''}/>`,p=(d,f)=>`<path d="${d}" fill="${f}"/>`,ln=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,o=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
// everything stands upright on the ground: a = degrees from the stop, y=0 is the surface
const at=(a,s,k=1)=>`<g transform="rotate(${a}) translate(0,-998) scale(${k})">${s}</g>`;
const win=(x,y,c,l,w,h,gx,gy,on,off,skip=3)=>{let s='';for(let j=0;j<l;j++)for(let i=0;i<c;i++)s+=r(x+i*(w+gx),y+j*(h+gy),w,h,(i*7+j*5+i*j)%skip?on:off);return s};
const palm=(h=130)=>{let s=ln(`M0,6Q${h*.09},${-h*.5} 0,${-h}`,P,8);for(const[x,y,c]of[[-58,14,A],[58,14,A],[-52,-18,W],[52,-18,W],[-30,-40,A],[30,-40,A],[0,-46,W]])s+=p(`M0,${-h}Q${x*.5-y*.2},${-h+y-24} ${x},${-h+y+8}Q${x*.45},${-h+y*.4-2} 0,${-h}Z`,c);return s+o(-5,-h+5,5,G)+o(6,-h+6,5,G)};
const hill=(w,h,c)=>p(`M${-w},14Q${-w*.45},${-h} 0,${-h}T${w},14Z`,c);
const arch=(x,w,h,c)=>p(`M${x},2V${-h+w*.6}Q${x},${-h+w*.15} ${x+w/2},${-h}Q${x+w},${-h+w*.15} ${x+w},${-h+w*.6}V2Z`,c);
const rocks=l=>l.map(([a,d,q,c])=>`<ellipse transform="rotate(${a})" cx="0" cy="${-d}" rx="${q}" ry="${q*.34}" fill="${c||'#6335d6'}"/>`).join('');
const uni=()=>{let s=r(-250,-128,500,134,P)+r(-262,-142,524,18,W);for(let i=0;i<4;i++)s+=arch(-236+i*39,27,98,i==1?G:N)+arch(94+i*39,27,98,i==2?G:N);
 s+=r(-78,-206,156,212,W)+r(-88,-220,176,18,P)+arch(-40,80,158,N)+arch(-26,52,128,G)+r(-2,-118,4,120,N);
 // mortarboard resting on the roof
 return s+p('M-56,-262V-226Q0,-202 56,-226V-262Z',D)+p('M0,-316L118,-272L0,-228L-118,-272Z',C)+p('M0,-316L118,-272L0,-262L-118,-272Z','#ff9587')+ln('M0,-272L84,-256V-214',G,5)+p('M76,-216H92L96,-186H72Z',G)};
const tower=()=>p('M-34,6L-11,-236H11L34,6Z',W)+p('M0,6V-236H11L34,6Z',P)+p('M-50,-262H50L34,-222H-34Z',A)+r(-58,-280,116,20,W)+r(-50,-275,100,9,G)+p('M-36,-300H36L48,-280H-48Z',A)+r(-6,-352,12,54,W)+r(-2.5,-392,5,44,C)+o(0,-394,8,C)+
 [34,62,90].map((q,i)=>[1,-1].map(k=>ln(`M${k*q*.72},${-394-q*.62}A${q},${q} 0 0 ${k>0?1:0} ${k*q*.72},${-394+q*.62}`,C,7,`class="wv" style="animation-delay:${i*.28}s"`)).join('')).join('');
const dish=()=>r(-6,-52,12,58,P)+p('M-26,6L0,-30L26,6Z',A)+`<g transform="rotate(-32 0 -66)">${p('M-62,-74A62,54 0 0 0 62,-74Z',W)}${p('M-62,-74A62,16 0 0 0 62,-74A62,16 0 0 0 -62,-74Z',A)}${ln('M0,-66V-118',G,5)}${o(0,-120,8,G)}</g>`;
const studio=()=>r(-110,-104,220,110,V)+r(-118,-116,236,14,A)+r(-92,-84,184,58,N)+win(-84,-76,6,2,22,18,8,8,B,D)+r(-20,-20,40,26,G);
const flood=()=>r(-5,-232,10,238,P)+p('M-20,6L-4,-60H4L20,6Z',A)+r(-50,-286,100,58,D,4)+[0,1].map(j=>[0,1,2,3].map(i=>o(-36+i*24,-271+j*27,9,W)).join('')).join('');
const camera=()=>ln('M-38,4L0,-76L38,4M0,-76V4',P,7)+r(-46,-126,84,50,W,6)+p('M38,-112L70,-126V-76L38,-90Z',A)+o(-24,-138,17,D)+o(14,-138,17,D)+o(-24,-138,6,G)+o(14,-138,6,G)+o(-32,-101,7,C);
const house=(c,t,h=150)=>r(-44,-h,88,h+6,c)+p(`M-50,${-h}L-30,${-h-40}H30L50,${-h}Z`,D)+r(16,-h-62,16,34,C)+r(-34,-58,40,46,W)+r(-30,-54,32,38,t)+ln('M-14,-54V-16',W,4)+r(14,-52,22,58,N)+o(31,-22,2.5,G)+r(-34,-h+20,26,44,W)+r(-31,-h+23,20,38,G)+r(10,-h+20,26,44,W)+r(13,-h+23,20,38,t)+r(-44,-72,88,6,W);
const clock=()=>r(-30,-28,60,34,P)+r(-22,-226,44,200,W)+r(0,-226,22,200,P)+r(-8,-120,16,46,N)+r(-34,-290,68,66,A)+p('M-40,-290H40L0,-372Z',D)+r(-1.5,-394,3,26,G)+o(0,-256,26,W)+ln('M0,-256V-275',N,5,'class="hd"')+ln('M0,-256H12',N,5)+r(-40,-228,80,8,W);
const phone=()=>r(-25,-104,50,110,'#f0483e',3)+p('M-27,-104Q0,-124 27,-104Z','#f0483e')+r(-18,-94,36,9,W)+win(-17,-78,3,4,9,13,3.5,4,W,'#ffd9d2',9);
const gull=(x,y,k)=>ln(`M${x-22*k},${y-8*k}Q${x-9*k},${y-18*k} ${x},${y}Q${x+9*k},${y-18*k} ${x+22*k},${y-8*k}`,W,4,'class="gl"');
const kingdom=()=>p('M-58,6Q-66,-180 -50,-372Q-46,-286 0,-282Q46,-286 50,-372Q66,-180 58,6Z',W)+p('M0,6V-282Q46,-286 50,-372Q66,-180 58,6Z',P)+r(-51,-368,102,11,A)+[-240,-206,-172,-138,-104,-70].map((y,i)=>win(-44,y,7,1,8,18,5.4,0,i%2?A:G,V,3)).join('')+r(-80,-34,160,40,A)+win(-70,-24,8,1,10,18,8,0,G,N,4);
const faisal=()=>p('M-54,6L-12,-262H12L54,6Z',A)+p('M0,6V-262H12L54,6Z',V)+[-40,-92,-140,-186].map(y=>ln(`M${-52-y*.156},${y}H${52+y*.156}`,W,6)).join('')+o(0,-254,21,G)+p('M-9,-272H9L0,-348Z',W);
const block=(c,h,w,l)=>r(-w/2,-h,w,h+6,c)+win(-w/2+10,-h+14,Math.floor((w-14)/20),l,11,15,9,11,G,N,3);
const crane=()=>r(-6,-268,12,274,G)+ln('M-6,0L6,-34L-6,-68L6,-102L-6,-136L6,-170L-6,-204L6,-238',C,3)+`<g class="cr">${r(-52,-280,196,11,G)}${r(-58,-282,28,28,D)}${p('M-8,-278L0,-314L8,-278Z',G)}${ln('M0,-312L140,-276M0,-312L-48,-278',P,2.5)}${ln('M116,-270V-190',P,2.5)}${r(100,-190,32,22,C)}</g>`;
const pad=()=>r(-150,-16,300,24,P)+r(-168,0,336,10,A)+r(-104,-318,16,304,A)+r(-66,-318,8,304,A)+ln('M-96,-20L-62,-62L-96,-104L-62,-146L-96,-188L-62,-230L-96,-272L-62,-314',P,4)+r(-108,-330,54,14,W)+`<g class="arm">${r(-62,-236,40,9,G)}${r(-62,-126,34,9,G)}</g>`+o(-81,-340,7,C);
const flag=()=>r(-3,-150,6,156,W)+p('M3,-150H78L62,-128L78,-106H3Z',C);
const tank=()=>r(-34,-92,68,98,W,30)+r(0,-92,34,98,P,16)+r(-34,-56,68,9,C);
const hills=()=>at(-37,hill(125,40,V))+at(37,hill(125,40,V))+at(-31,hill(150,64,V))+at(31,hill(170,78,V))+at(-13,hill(190,44,D))+at(16,hill(170,40,D));
const S=[()=>hills()+at(-21,palm(140))+at(-27,palm(104),.9)+at(20.5,palm(150))+at(27,palm(110),.9)+at(0,uni()),
 ()=>hills()+at(-23,flood(),.95)+at(-12.5,studio())+at(13,dish(),1.25)+at(22,camera(),1.05)+at(0,tower(),.94)+at(30,palm(100)),
 ()=>hills()+at(-26.4,house(B,D,130))+at(-21.2,house(W,B))+at(-16,house(C,W,138))+at(-10.8,house(P,D))+at(9,phone(),1.05)+at(15.2,house(G,D))+at(20.4,house(W,A,134))+at(25.6,house(A,W))+at(0,clock(),.98)+gull(-120,-1330,1)+gull(-190,-1290,.7)+gull(150,-1310,.9),
 ()=>hills()+at(-26,block(A,150,74,4))+at(-20.5,block(D,210,84,6))+at(-13,faisal())+at(8.5,block(V,190,84,5))+at(14,block(P,130,74,3))+at(21,crane())+at(28,palm(110))+at(0,kingdom()),
 ()=>hills()+at(-24,palm(120))+at(-16,tank())+at(-19.6,tank(),.8)+at(16,flag())+at(23,palm(140))+at(29,palm(100),.9)+at(0,pad())];
const R1=rocks([[-34,930,40],[33,820,44],[-27,880,52],[-9,905,30],[6,850,70],[24,900,38],[-18,790,34],[17,770,46]]);
const rocket=()=>`<g class="fl">${p('M-30,-18Q-24,70 0,120Q24,70 30,-18Z',C)}${p('M-17,-18Q-12,38 0,70Q12,38 17,-18Z',G)}</g>`+p('M-34,-92L-76,-14V-2L-30,-28Z',C)+p('M34,-92L76,-14V-2L30,-28Z','#e35c52')+p('M-36,-24Q-54,-170 0,-300Q54,-170 36,-24Z',W)+p('M0,-300Q54,-170 36,-24H0Z',P)+p('M-27.500,-218Q-16,-262 0,-300Q16,-262 27.500,-218Z',C)+r(-24,-26,48,14,D,3)+o(0,-164,21,D)+o(0,-164,14,B)+p('M-6,-92H6V-18H-6Z',C)+r(-38,-66,76,8,A);
const make=st=>{const w=document.createElement('div');w.className='world';w.setAttribute('aria-hidden','true');const box='viewBox="-820 -1560 1640 1000"';
 w.innerHTML='<svg class="ball" viewBox="-1000 -1000 2000 2000"><circle r="1000" fill="#7446ea"/><circle r="962" fill="#5b2fcf"/><circle r="900" fill="#4d25b8"/></svg>'+`<svg class="rk" viewBox="-90 -310 180 440">${rocket()}</svg>`+S.map(f=>`<svg class="st" ${box}>${R1}${f()}</svg>`).join('')+'<div class="puffs">'+'<b></b>'.repeat(9)+'</div>';st.append(w);
 const $=q=>w.querySelector(q),sts=[...w.querySelectorAll('.st')],rk=$('.rk'),pf=[...w.querySelectorAll('.puffs b')];let R=1;
 return{size(r0,hz){R=r0;w.style.top=(hz+R)+'px';w.style.setProperty('--R',R+'px')},
  draw(g,dir,lift,now,rise){w.style.transform=`translate3d(0,${rise.toFixed(1)}px,0)`;
   sts.forEach((e,i)=>{const a=(i-g)*72*dir,v=Math.abs(a)<100;e.style.display=v?'':'none';if(v)e.style.transform=`rotate(${a.toFixed(3)}deg)`});
   const a=(4-g)*72*dir,v=Math.abs(a)<100;rk.style.display=v?'':'none';if(v){const sh=lift>0&&lift<.5?Math.sin(now/22)*1.6:0;rk.style.transform=`rotate(${a.toFixed(3)}deg) translate(${sh}px,${(-lift*lift*R*2.6).toFixed(1)}px)`}
   w.classList.toggle('go',lift>0);const q=Math.min(1,lift*2.4);pf.forEach((e,i)=>{const k=(i-4)/4;e.style.opacity=q<=0?0:(1-Math.max(0,q-.55)/.45).toFixed(3);e.style.transform=`translate(${(k*q*R*.42).toFixed(1)}px,${(-R*(1.0+.03*(1-Math.abs(k))+.05*q*(i%2))).toFixed(1)}px) scale(${(.2+q*(1.25-.5*Math.abs(k))).toFixed(3)})`})}}};
return{make}})();
