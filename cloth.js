// Soft moving fabric behind the whole page; its colour follows the section in view.
{
const cv=document.createElement('canvas');cv.id='cloth';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(gl){
const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const fs=`precision highp float;uniform vec2 R,M;uniform float T,S,W,Q;uniform vec3 C;
float H(vec2 p){float t=T*.42;vec2 q=p+.38*vec2(sin(p.y*1.4+t),cos(p.x*1.2-t*.8));
 float h=sin(q.x*1.9+q.y*1.2+t*1.4)*.5+sin(q.y*2.4-q.x*1.2-t)*.3+sin(q.x*4.1+q.y*2.3+t*1.7+sin(q.y*2.1))*.11;
 vec2 d=p-M;return h-.55*Q*exp(-dot(d,d)*9.);}
float K(vec2 u){vec2 c=mod(u,4.),f=mod(c,2.);bool a=c.x<2.,b=c.y<2.;if(a&&b)return 1.;if(!a&&!b)return 0.;return step(mod(f.x+f.y,2.),1.);}
void main(){vec2 f=gl_FragCoord.xy/R.y,p=f*1.5;p.y-=S*.45;vec2 m=vec2(.012,0.);float h=H(p);
 vec2 g=vec2(H(p+m.xy)-h,H(p+m.yx)-h)/m.x;vec3 n=normalize(vec3(-g*.55,1.));
 float l=dot(n,normalize(vec3(-.55,.6,.75)));float s=pow(max(dot(n,normalize(vec3(-.2,.35,1.))),0.),18.);
 vec2 u=(p+g*.035)*mat2(.985,-.174,.174,.985)*17.;float e=26./R.y;
 float k=(K(u+vec2(e,e*.4))+K(u+vec2(-e*.4,e))+K(u-vec2(e,e*.4))+K(u-vec2(-e*.4,e)))*.25;
 float d=clamp(1.-l,0.,1.);vec3 c=C*(1.05-d*vec3(.46,.34,.31))+s*.05;c*=1.-k*W*(.75+.35*l);
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;gl_FragColor=vec4(c,1.);}`;
const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)}
gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);gl.useProgram(pr);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const U={};for(const k of'RMTSWQC')U[k]=gl.getUniformLocation(pr,k);
const areas=[...document.querySelectorAll('[data-tone]')],hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
let col=null,wv=.2,mx=0,my=0,tx=0,ty=0,q=0,tq=0,last=0;
const size=()=>{const s=Math.min(devicePixelRatio||1,1.5)*.7;cv.width=innerWidth*s;cv.height=innerHeight*s;gl.viewport(0,0,cv.width,cv.height)};
const draw=now=>{const mid=innerHeight*.55;let a=areas[0];for(const x of areas)if(x.getBoundingClientRect().top<mid)a=x;
 const c=hex(a.dataset.tone),w=+a.dataset.weave,k=col&&!still?.05:1;col=(col||c).map((v,i)=>v+(c[i]-v)*k);wv+=(w-wv)*k;
 mx+=(tx-mx)*.08;my+=(ty-my)*.08;q+=(tq-q)*.05;const sc=scrollY/innerHeight;
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.M,mx/innerHeight*1.5,(1-my/innerHeight)*1.5-sc*.45);gl.uniform1f(U.T,still?20:now/1000+20);gl.uniform1f(U.S,sc);gl.uniform1f(U.W,wv);gl.uniform1f(U.Q,q);gl.uniform3fv(U.C,col);gl.drawArrays(gl.TRIANGLES,0,3)};
size();addEventListener('resize',()=>{size();draw(performance.now())});
if(still){draw(0);addEventListener('scroll',()=>draw(0),{passive:true})}
else{addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tx=e.clientX;ty=e.clientY;tq=1}},{passive:true});document.addEventListener('pointerleave',()=>tq=0);
 const loop=n=>{requestAnimationFrame(loop);if(n-last>30){last=n;draw(n)}};requestAnimationFrame(loop)}
}else cv.remove();
}
