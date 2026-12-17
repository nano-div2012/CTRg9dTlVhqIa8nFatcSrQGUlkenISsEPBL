const I=id=>document.getElementById(id),$$=(s,fn)=>document.querySelectorAll(s).forEach(fn),f=s=>{s=Math.max(0,s|0);return(s/60|0)+':'+String(s%60).padStart(2,'0')},esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const L=(k,d)=>{try{return JSON.parse(localStorage.getItem('dh'+k))??d}catch{return d}},W=(k,v)=>{try{localStorage.setItem('dh'+k,JSON.stringify(v))}catch{}};
let C=L('C',{acc:'#ff7a45',bl:26,ap:1,key:''}),liked=L('liked',[]),pls=L('pls',{}),hist=L('hist',[]),vol=L('vol',80);
let Q=[],qi=-1,rep=0,shuf=0,pl,ready=0,playing=0,cur=null,ab=[null,null],drag=0,sleepAt=0,sleepEnd=0,page='home',LS=[],LY=null,lk=-1,HL=[],want=0,hideAt=0,fadeT0=0,selfAt=0,sleepTO=0,lastBg=0;
const D=[['dQw4w9WgXcQ','Never Gonna Give You Up','Rick Astley'],['fJ9rUzIMcZQ','Bohemian Rhapsody','Queen'],['kJQP7kiw5Fk','Despacito','Luis Fonsi'],['JGwWNGJdvx8','Shape of You','Ed Sheeran'],['RgKAFK5djSk','See You Again','Wiz Khalifa'],['OPf0YbXqDm0','Uptown Funk','Mark Ronson'],['hT_nvWreIhg','Counting Stars','OneRepublic'],['CevxZvSJLk8','Roar','Katy Perry']].map(([id,title,artist])=>({id,title,artist,cover:`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}));
const dec=s=>{const t=document.createElement('textarea');t.innerHTML=s||'';return t.value},cv=id=>`https://i.ytimg.com/vi/${id}/hqdefault.jpg`,J=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}),YTAPI='https://www.googleapis.com/youtube/v3/';
let IV,IT=0;const MC=new Map();
async function iv(p){if(MC.has(p)&&Date.now()-MC.get(p)[0]<6e5)return MC.get(p)[1];
if(!IV||(!IV.length&&Date.now()-IT>3e4)){IT=Date.now();IV=await J('https://api.invidious.io/instances.json').then(j=>j.filter(i=>i[1].api&&i[1].cors&&i[1].type==='https').map(i=>i[1].uri.replace(/\/$/,'')).slice(0,8)).catch(()=>[])}
if(!IV.length)throw 0;
const r=await Promise.any(IV.map(async b=>{const r=await fetch(b+'/api/v1/'+p,{signal:AbortSignal.timeout(7000)});if(!r.ok)throw 0;const j=await r.json();if(!Array.isArray(j))throw 0;return j}));
MC.set(p,[Date.now(),r]);return r}
const sug=q=>new Promise((ok,no)=>{const n='_s'+Date.now(),s=document.createElement('script');window[n]=d=>{ok(d[1].map(x=>x[0]));s.remove();delete window[n]};s.onerror=no;s.src='https://suggestqueries.google.com/complete/search?client=youtube&ds=yt&q='+encodeURIComponent(q)+'&jsonp='+n;document.head.append(s)});
const tr=x=>{const id=x.id.videoId||x.id;return{id,title:dec(x.snippet.title),artist:dec(x.snippet.channelTitle).replace(/ - Topic$/,''),cover:x.snippet.thumbnails?.high?.url||cv(id)}},iw=x=>({id:x.videoId,title:x.title,artist:x.author,cover:cv(x.videoId)});
async function api(p){const[u,s]=p.split('?'),q=Object.fromEntries(new URLSearchParams(s||''));
if(u==='suggest')return sug(q.q);
if(u==='next')return api('search?type=song&q='+encodeURIComponent(cur.artist));
if(u==='search'){let r=(await iv('search?type=video&q='+encodeURIComponent(q.q))).filter(x=>x.videoId&&(!x.type||x.type==='video'));if(q.type!=='video'){const z=r.filter(x=>x.lengthSeconds>0&&x.lengthSeconds<=900&&!x.liveNow);if(z.length>2)r=z}return r.map(iw)}
if(u==='home')return[{title:'Trending musik',items:(await iv('trending?type=music&region=ID')).filter(x=>x.videoId&&!x.liveNow&&!(x.lengthSeconds>900)).map(iw)}];
if(u==='lyrics'){const mm=q.t.split(' - '),[a,t]=(mm.length>1?mm:[q.a,q.t]).map(x=>x.replace(/VEVO|official.*$|\bft\..*$/i,'').trim());try{const r=await J('https://lrclib.net/api/search?q='+encodeURIComponent(t.replace(/\(.*?\)|\[.*?\]/g,'').trim()+' '+a));const sy=r.find(x=>x.syncedLyrics);if(sy)return{sync:1,lines:sy.syncedLyrics.split('\n').map(l=>{const k=l.match(/^\[(\d+):(\d+(?:\.\d+)?)\](.*)/);return k&&{t:+k[1]*60+ +k[2],l:k[3].trim()}}).filter(Boolean)};const pn=r.find(x=>x.plainLyrics);if(pn)return{sync:0,lines:pn.plainLyrics.split('\n')}}catch{}return{sync:0,lines:[]}}
throw 0}
const off='<div class="m">Server pencarian sedang sibuk. Coba lagi sebentar lagi.</div>';
const ic=n=>`<svg class="i"><use href="#${n}"/></svg>`;
const Bt=(c,n,x='')=>`<button class="b ${x}" data-c="${c}">${ic(n)}</button>`;
const ctl=()=>Bt('sh','shuffle')+Bt('pv','prev')+Bt('pp','play','big')+Bt('nx','next')+Bt('rp','repeat');
const sr=()=>'<div class="sr"><span class="tc">0:00</span><input class="sk" type="range" min="0" max="100" step=".1" value="0"><span class="td">0:00</span></div>';
function skin(){const s=document.documentElement.style;s.setProperty('--a',C.acc);s.setProperty('--bl',C.bl+'px');W('C',C)}
function toast(t){const d=document.createElement('div');d.className='t g';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2300)}
I('bar').innerHTML=`<div class="bi" data-c="np"><img class="cv" alt=""><div class="tx"><b class="tt">Belum ada lagu</b><small class="ar">Pilih satu untuk mulai</small></div></div><div class="bc"><div class="ctl">${ctl()}</div>${sr()}</div><div class="bx">${Bt('lk','heart')}<button class="c" data-c="ab">A-B</button><button class="c" data-c="tm">${ic('timer')}<span class="tm"></span></button>${ic('vol')}<input id="vl" type="range" min="0" max="100"></div>`;
const PG=[['home','home','Beranda'],['search','search','Cari'],['lib','lib','Pustaka'],['q','queue','Antrean'],['np','mic','Lirik'],['set','sliders','Setelan']];
const mk=l=>l.map(([k,i,n],j)=>`<button data-p="${k}" style="--k:${j}"><span class="nv-ico">${ic(i)}</span><span>${n}</span></button>`).join('');I('side').insertAdjacentHTML('beforeend','<i class="sd"></i>'+mk(PG));
var NB=null;
function nimbusNav(root,items,onPick){
const Z=14,VS="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",FS=`precision highp float;
uniform vec2 uRes;uniform float uDpr;uniform float uTime;uniform vec4 uPill;
uniform vec4 uBlob[6];uniform float uSy[6];uniform vec4 uRip[6];uniform vec3 uMouse;uniform float uDark;uniform float uAmb;
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float sdCap(vec2 p,vec4 B,float sy){p-=B.xy;p.y/=sy;p.x=max(abs(p.x)-B.z,0.);return(length(p)-B.w)*min(1.,sy);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float dropD(vec2 p){float d=1e4;for(int i=0;i<6;i++){if(uBlob[i].w>.5){d=smin(d,sdCap(p,uBlob[i],uSy[i]),13.);}}return d;}
float pillD(vec2 p){vec2 h=uPill.zw*.5;return sdRB(p-uPill.xy-h,h,h.y);}
float lens(float d,float w){float t=clamp(-d/w,0.,1.);return sqrt(1.-(1.-t)*(1.-t));}
float waves(vec2 p){float w=0.;
 for(int i=0;i<6;i++){vec4 R=uRip[i];if(R.w>0.){float x=length(p-R.xy)-R.z*240.;w+=R.w*exp(-R.z*1.7)*sin(x*.3)*exp(-x*x/700.);}}
 vec2 m=p-uMouse.xy;w+=uMouse.z*3.6*exp(-dot(m,m)/1000.);
 w+=uAmb*(sin(p.x*.05+uTime*1.2)*.45+sin(p.x*.13-uTime*.85+p.y*.2)*.25);return w;}
float H(vec2 p){float dp=pillD(p);return lens(dp,uPill.w*.36)*2.4+lens(dropD(p),11.)*7.5+waves(p)*smoothstep(0.,7.,-dp);}
float caus(vec2 p,float t){vec2 q=p;float c=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.1+t),cos(q.x*1.3-t*.7))*.6;c+=1./(1.+16.*abs(sin(q.x)*sin(q.y)));}return c/3.;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uRes.y*uDpr-gl_FragCoord.y)/uDpr;
 float dp=pillD(p);float dd=dropD(p);
 float h0=H(p);vec3 n=normalize(vec3(h0-H(p+vec2(1.,0.)),h0-H(p+vec2(0.,1.)),1.));
 vec3 V=vec3(0.,0.,1.);
 float spec=pow(max(dot(reflect(-normalize(vec3(-.45,-.8,.85)),n),V),0.),70.);
 float spec2=pow(max(dot(reflect(-normalize(vec3(.6,.75,.7)),n),V),0.),22.)*.3;
 float fres=clamp((1.-n.z)*4.,0.,1.);
 vec3 irid=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+fres*.85+p.x*.0028+uTime*.035));
 float pm=smoothstep(1.,-1.,dp);float dm=smoothstep(1.,-1.,dd)*smoothstep(1.,-2.,dp);
 float sh=smoothstep(9.,-9.,dropD(p-vec2(0.,5.)))*(1.-dm)*pm*(.11+.07*uDark);
 vec3 c=vec3(0.,.14,.36)*sh;float a=sh;
 float pa=clamp(pm*(fres*.5+spec*.9+spec2),0.,1.);
 c=mix(vec3(1.),irid,.5*fres)*pa+c*(1.-pa);a=pa+a*(1.-pa);
 float th=lens(dd,11.);
 float cs=caus((p+n.xy*th*18.)*.085,uTime*.9);
 vec3 tint=mix(vec3(.80,.95,1.),vec3(.55,.82,1.),uDark);
 float rim=dm*(1.-smoothstep(0.,8.,-dd));
 float cres=dm*smoothstep(.12,.55,dot(n.xy,normalize(vec2(.55,.85))))*smoothstep(0.,3.,-dd);
 float body=.5+.5*clamp(-n.y*3.,-1.,1.);
 float da=dm*(.26+.14*body)*(1.-.35*uDark);vec3 dc=mix(tint,vec3(1.),body*.6);
 float la=rim*.22;vec3 lc=mix(vec3(0.,.42,.78),vec3(.1,.55,.95),uDark);dc=lc*la+dc*da*(1.-la);da=la+da*(1.-la);
 la=clamp(cres*.7+smoothstep(.6,1.,cs)*.28*th*dm,0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=clamp(dm*(spec*1.2+spec2*.5),0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=dm*smoothstep(-2.,0.,dd)*.4;dc=mix(vec3(1.),irid,.35)*la+dc*(1.-la);da=la+da*(1.-la);
 c=dc+c*(1.-da);a=da+a*(1.-da);
 gl_FragColor=vec4(c,a);
}`,FX=['glow','spin','pop','drop','wave'];
const S={a:{x:0,v:0},b:{x:0,v:0},sy:{s:1,v:0},lead:0,lagFrom:0,sats:[],rips:[],t:{x:0,cy:0,q:0,r:21},q:0,mouse:{x:0,y:0,s:0,on:false},moving:false,split:false,ready:false,w:0,h:0,visible:true,reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,raf:0,last:0,time:0,glc:null};
const ua=navigator.userAgent,refr=/Chrome\/|Chromium\/|Edg\//.test(ua)&&!/Firefox\//.test(ua)&&!!(CSS.supports&&CSS.supports('backdrop-filter','url(#a)'));
root.innerHTML=`<nav class="nimbus-nav" data-tone="dark" data-gl="on" data-compact="true" data-refract="${refr?'on':'off'}" aria-label="Main"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="nimbus-refract" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves="2" seed="7" result="noise"/><feGaussianBlur in="noise" stdDeviation="2" result="soft"/><feDisplacementMap in="SourceGraphic" in2="soft" scale="60" xChannelSelector="R" yChannelSelector="G"/></filter></svg><span class="nimbus-glass" aria-hidden="true"></span><canvas class="nimbus-water" aria-hidden="true"></canvas><span class="nimbus-drop" aria-hidden="true"></span>`+items.map(([k,i,n])=>`<button type="button" class="nimbus-item" aria-label="${n}" title="${n}"><span class="nv-ico">${ic(i)}</span><span class="nimbus-label">${n}</span></button>`).join('')+`</nav>`;
const nav=root.firstElementChild,cv=nav.querySelector('canvas'),dropEl=nav.querySelector('.nimbus-drop'),btns=[...nav.querySelectorAll('.nimbus-item')],icos=btns.map(b=>b.querySelector('.nv-ico'));
let act=0;
function initGL(c){const g=c.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});if(!g)return null;
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return g.getShaderParameter(o,g.COMPILE_STATUS)?o:null},v=sh(g.VERTEX_SHADER,VS),f=sh(g.FRAGMENT_SHADER,FS);if(!v||!f)return null;
 const p=g.createProgram();g.attachShader(p,v);g.attachShader(p,f);g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return null;g.useProgram(p);
 const bf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,bf);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
 const al=g.getAttribLocation(p,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
 const u={};for(const x of['uRes','uDpr','uTime','uPill','uBlob','uSy','uRip','uMouse','uDark','uAmb'])u[x]=g.getUniformLocation(p,x);return{gl:g,u}}
function draw(){const d=S,A=d.t,b=Math.abs(d.a.x-d.b.x),z=Math.min(b/(2*(d.q+A.r)||1),1),w=A.r*(1-.3*z);
 if(d.glc){const{gl:N,u:l}=d.glc,dp=Math.min(devicePixelRatio||1,2);
  N.viewport(0,0,N.drawingBufferWidth,N.drawingBufferHeight);N.uniform2f(l.uRes,d.w+Z*2,d.h+Z*2);N.uniform1f(l.uDpr,dp);N.uniform1f(l.uTime,d.time);N.uniform4f(l.uPill,Z,Z,d.w,d.h);
  const lt=new Float32Array(24),Ut=new Float32Array(6).fill(1),M=d.lead===0?d.a:d.b,L=d.lead===0?d.b:d.a;
  lt.set([M.x,A.cy,d.q*(1-.25*z),A.r*(1-.12*z),L.x,A.cy,d.q*(1-.8*z),A.r*(1-.5*z)],0);Ut[0]=Ut[1]=d.sy.s;
  d.sats.slice(0,4).forEach((s,n)=>lt.set([s.x,s.y,0,s.r],8+n*4));N.uniform4fv(l.uBlob,lt);N.uniform1fv(l.uSy,Ut);
  const X=new Float32Array(24);d.rips.slice(-6).forEach((r,n)=>X.set([r.x,r.y,r.age,r.amp],n*4));
  N.uniform4fv(l.uRip,X);N.uniform3f(l.uMouse,d.mouse.x,d.mouse.y,d.mouse.s);N.uniform1f(l.uDark,1);N.uniform1f(l.uAmb,d.reduce?0:1);
  N.clearColor(0,0,0,0);N.clear(N.COLOR_BUFFER_BIT);N.drawArrays(N.TRIANGLES,0,3)}
 else{dropEl.style.width=(b+2*(d.q+w))+'px';dropEl.style.transform=`translateX(${Math.min(d.a.x,d.b.x)-d.q-w-Z}px) scaleY(${d.sy.s})`}}
function step(d,A){const b=S,z=b.t;b.time+=d;b.q+=(z.q-b.q)*Math.min(1,d*12);const w=[b.a,b.b];let N=true;
 if(b.reduce){b.a.x=b.b.x=z.x;b.a.v=b.b.v=0;b.sy.s=1;b.sats=[]}
 else{
  w.forEach((L,i)=>{const ld=i===b.lead,k=ld?210:72,c=ld?25:13,lg=!ld&&A<b.lagFrom?.08:1;
   L.v+=(k*(z.x-L.x)-c*L.v)*d*lg;L.x+=L.v*d;const lo=Z+6+b.q+z.r-3,hi=Z+b.w-6-b.q-z.r+3;
   if(L.x<lo||L.x>hi){b.sy.v-=Math.min(Math.abs(L.v),900)*.0016;L.x=Math.max(lo,Math.min(hi,L.x));L.v*=-.25}
   if(Math.abs(z.x-L.x)>.3||Math.abs(L.v)>3)N=false});
  const F=w[b.lead],tg=1-.2*Math.min(Math.abs(F.v)/1500,1);b.sy.v+=(280*(tg-b.sy.s)-9*b.sy.v)*d;b.sy.s+=b.sy.v*d;
  if(Math.abs(b.sy.s-1)>.002||Math.abs(b.sy.v)>.02)N=false;
  const gap=Math.abs(b.a.x-b.b.x),mr=z.r*(1-.3*Math.min(gap/(2*(z.q+z.r)||1),1));
  if(!b.split&&b.moving&&gap-2*z.q-2*mr>-6){b.split=true;const L=w[1-b.lead],X=w[b.lead];
   [.3,.5,.72].forEach((f,n)=>b.sats.push({x:L.x+(X.x-L.x)*f+(Math.random()-.5)*6,y:z.cy+(Math.random()-.5)*10,vx:(L.v+X.v)*.45,vy:(Math.random()-.5)*60,r:5+Math.random()*3-n*.5,k:70+Math.random()*90}))}
  b.sats=b.sats.filter(L=>{L.vx+=(L.k*(z.x-L.x)-9*L.vx)*d;L.vy+=(90*(z.cy-L.y)-7*L.vy)*d;L.x+=L.vx*d;L.y+=L.vy*d;
   L.x=Math.max(Z+8+L.r,Math.min(Z+b.w-8-L.r,L.x));L.y=Math.max(z.cy-z.r+L.r,Math.min(z.cy+z.r-L.r,L.y));
   if(Math.abs(z.x-L.x)<z.q+z.r*.5)L.r-=d*26;return L.r>.6});
  if(b.sats.length)N=false}
 if(b.moving&&N){b.moving=false;if(b.split||!b.reduce)b.rips.push({x:z.x,y:z.cy,age:0,amp:b.split?1.2:.7})}
 b.rips.forEach(r=>r.age+=d);b.rips=b.rips.filter(r=>r.age<2.4);b.mouse.s+=((b.mouse.on?1:0)-b.mouse.s)*Math.min(1,d*7)}
function kick(){if(S.raf)return;S.last=performance.now();const tick=t=>{const dt=Math.min((t-S.last)/1e3,1/30);S.last=t;step(dt,t);draw();
 const act=S.moving||S.rips.length||S.sats.length||S.mouse.s>.01;S.raf=S.visible&&(!S.reduce||act)?requestAnimationFrame(tick):0};S.raf=requestAnimationFrame(tick)}
function layout(){const A=btns[act];if(!A)return;const b=S,z=b.t;b.w=nav.offsetWidth;b.h=nav.offsetHeight;
 z.r=A.offsetHeight/2;z.q=Math.max(0,A.offsetWidth/2-z.r);z.cy=Z+A.offsetTop+A.offsetHeight/2;const w=Z+A.offsetLeft+A.offsetWidth/2;
 if(b.ready){if(Math.abs(w-z.x)>.5){b.lead=Math.abs(w-b.a.x)<=Math.abs(w-b.b.x)?0:1;b.lagFrom=performance.now()+70;b.moving=true;b.split=false}}else{b.a.x=b.b.x=w;b.q=z.q;b.ready=true}
 z.x=w;const dp=Math.min(devicePixelRatio||1,2),fw=b.w+Z*2,fh=b.h+Z*2;
 if(cv.width!==Math.round(fw*dp)||cv.height!==Math.round(fh*dp)){cv.width=Math.round(fw*dp);cv.height=Math.round(fh*dp);cv.style.width=fw+'px';cv.style.height=fh+'px'}
 kick()}
function setAct(i){act=i;nav.removeAttribute('data-none');btns.forEach((b,j)=>j===i?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));layout()}
const local=(x,y)=>{const r=nav.getBoundingClientRect();return{x:x-r.left+Z,y:y-r.top+Z}};
const ripple=(x,y,a)=>{if(!S.reduce){S.rips.push({x,y,age:0,amp:a});kick()}};
function pick(i){const el=icos[i],fx=FX[i%FX.length],r=el.getBoundingClientRect(),c=local(r.left+r.width/2,r.top+r.height/2);
 el.removeAttribute('data-fx');void el.offsetWidth;el.dataset.fx=fx;
 if(fx==='drop')setTimeout(()=>ripple(c.x,S.t.cy,1.4),430);if(fx==='plane')ripple(c.x,c.y,.6);if(i!==act)setAct(i)}
btns.forEach((b,i)=>b.onclick=()=>{pick(i);onPick(items[i][0])});
nav.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();const n=(act+(e.key==='ArrowRight'?1:-1)+items.length)%items.length;pick(n);onPick(items[n][0]);btns[n].focus()});
nav.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const p=local(e.clientX,e.clientY);S.mouse.x=p.x;S.mouse.y=p.y;S.mouse.on=true;kick()});
nav.addEventListener('pointerleave',()=>{S.mouse.on=false;kick()});
nav.addEventListener('pointerdown',e=>{const p=local(e.clientX,e.clientY);ripple(p.x,p.y,.8)});
S.glc=initGL(cv);if(!S.glc)nav.dataset.gl='off';
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();S.glc=null;nav.dataset.gl='off'});
new IntersectionObserver(([e])=>{S.visible=e.isIntersecting;if(S.visible)kick()}).observe(nav);
document.addEventListener('visibilitychange',()=>{S.visible=document.visibilityState==='visible';if(S.visible)kick()});
let lw=-1;new ResizeObserver(()=>{const w=nav.offsetWidth;if(w!==lw){lw=w;S.ready=false;layout()}}).observe(nav);
layout();
return{layout,set(k){const i=items.findIndex(x=>x[0]===k);if(i<0){nav.dataset.none='1';return}if(i!==act||nav.dataset.none)setAct(i)}}}
NB=nimbusNav(I('dock'),PG.filter(p=>p[0]!=='set'),k=>nav(k));I('top').innerHTML=Bt('menu','menu')+'<div class="logo">D<span>Hear</span></div>'+Bt('gear','sliders');
document.head.append(Object.assign(document.createElement('script'),{src:'https://www.youtube.com/iframe_api',onerror:()=>toast('Script YouTube diblok. Matikan adblock atau DNS filter')}));
window.onYouTubeIframeAPIReady=()=>{pl=new YT.Player('yt',{height:'200',width:'200',playerVars:{playsinline:1,controls:0,origin:location.origin},events:{onError:e=>{toast('Video ini nggak bisa diputar (kode '+e.data+')');if(++errs<4&&Q.length>1)setTimeout(next,1200)},onReady:()=>{ready=1;pl.setVolume(vol);if(cur)resume?pl.cueVideoById(cur.id,resume):pl.loadVideoById(cur.id)},onStateChange:e=>{playing=e.data===1;document.body.classList.toggle('pg',playing);$$('[data-c=pp]',b=>b.innerHTML=ic(playing?'pause':'play'));if(e.data===1){errs=0;pl.setPlaybackRate(C.rate||1);want=1;saOn();mss()}if(e.data===2)onPaused();if(e.data===0)end()}}})};
function nr(){toast(/^https?:$/.test(location.protocol)?(typeof YT==='undefined'?'Script YouTube belum termuat (diblok jaringan atau adblock?)':'Player YouTube belum siap, tunggu sebentar'):'Buka lewat hosting https, bukan dari file')}
setTimeout(()=>{if(!ready)nr()},10000);
function play(l,i){Q=[...l];qi=i;if(shuf){orig=[...Q];const t=Q.splice(i,1)[0];Q=[t,...mix(Q)];qi=0}go()}
function go(){const t=Q[qi];if(!t)return;if(!ready)nr();cur=t;want=1;ready&&saOn();LY=null;lk=-1;ab=[null,null];resume=0;stopFade();if(ready){C.fx&&!document.hidden&&pl.setVolume(0);pl.loadVideoById(t.id)}hist=[t,...hist.filter(x=>x.id!==t.id)].slice(0,50);W('hist',hist);cnt[t.id]=(cnt[t.id]||0)+1;W('cnt',cnt);ui();abUi();heroUp();if(page==='np'||page==='q')show();ms()}
function end(){if(sleepEnd){sleepEnd=0;sleepStop();return}if(rep===2){pl.seekTo(0);pl.playVideo();return}next(1)}
function next(auto){if(!Q.length)return;if(qi<Q.length-1)qi++;else if(rep===1||(!auto&&!C.ap))qi=0;else if(C.ap&&cur){const id=cur.id;api('next?id='+id).then(l=>{if(cur.id!==id)return;Q.push(...l.filter(x=>!Q.some(q=>q.id===x.id)));if(Q[qi+1])qi++;else qi=0;go()}).catch(()=>{qi=0;auto?ppause():go()});return}else return ppause();go()}
function prev(){if(!cur||!Q.length)return;if(ready&&pl.getCurrentTime()>3)return pl.seekTo(0,true);qi=(qi-1+Q.length)%Q.length;go()}
function tog(t){liked=liked.some(x=>x.id===t.id)?liked.filter(x=>x.id!==t.id):[t,...liked];W('liked',liked);ui();if(page==='lib'){const y=I('main').scrollTop;show();I('main').scrollTop=y}}
function amb(u){const i=document.createElement('i'),a=I('amb');i.style.backgroundImage=`url(${u})`;a.append(i);setTimeout(()=>a.children.length>1&&a.children[0].remove(),1400)}
function ui(){if(!cur)return;$$('.cv',i=>i.src=cur.cover);$$('.tt',e=>e.textContent=cur.title);$$('.ar',e=>e.textContent=cur.artist);$$('[data-c=lk]',b=>b.classList.toggle('on',liked.some(x=>x.id===cur.id)));$$('[data-id]',e=>e.classList.toggle('pl',e.dataset.id===cur.id));$$('.cd',e=>e.querySelector('[data-a=like]')?.classList.toggle('on',liked.some(x=>x.id===e.dataset.id)));if(amb.u!==cur.cover){amb.u=cur.cover;amb(cur.cover)}}
function abUi(){$$('[data-c=ab]',b=>{b.textContent=ab[1]!=null?'A→B':ab[0]!=null?'A…':'A-B';b.classList.toggle('on',ab[0]!=null)})}
function sync(){$$('[data-c=sh]',b=>b.classList.toggle('on',!!shuf));$$('[data-c=rp]',b=>{b.classList.toggle('on',rep>0);b.innerHTML=ic('repeat')+(rep===2?'<em class="one">1</em>':'')});$$('[data-c=pp]',b=>b.innerHTML=ic(playing?'pause':'play'));ui();abUi()}
function ms(){if(!('mediaSession'in navigator)||!cur)return;const m=navigator.mediaSession;m.metadata=new MediaMetadata({title:cur.title,artist:cur.artist,album:'DHear',artwork:[{src:cur.cover,sizes:'480x360'},{src:cur.cover,sizes:'512x512'}]});const h={seekto:e=>pl.seekTo(e.seekTime,true),seekbackward:()=>skip(-10),seekforward:()=>skip(10),play:pplay,pause:ppause,stop:ppause,nexttrack:()=>next(),previoustrack:prev};for(const a in h)try{m.setActionHandler(a,h[a])}catch{}mss()}
function sleep(m){m=Math.max(0,m||0);stopFade();sleepAt=m?Date.now()+m*6e4:0;sleepEnd=0;clearTimeout(sleepTO);if(m)sleepTO=setTimeout(()=>bgTick(1),m*6e4+80);toast(m?`Timer ${m} menit aktif`:'Timer dibatalkan')}
function fade(){sleepAt=0;if(fi)return;const v0=vol;fadeT0=Date.now();fi=setInterval(()=>{const k=1-(Date.now()-fadeT0)/5000;if(k<=0)sleepStop();else ready&&pl.setVolume(v0*k)},250)}
function sleepStop(){sleepAt=0;ppause();stopFade();toast('Timer selesai. Selamat tidur')}
function sleepCheck(){const n=Date.now();if(sleepAt&&n>=sleepAt){const late=n-sleepAt>15e3;fade();if(late)sleepStop()}if(fadeT0&&n-fadeT0>=5e3)sleepStop()}

/* ===== PLAY DI BACKGROUND (layar mati / app ditinggal) =====
   want = niat pengguna: 1 = harus bunyi, 0 = sengaja dimatikan (tombol, lock screen, Dynamic Island, sleep timer).
   Audio senyap #SA menjaga halaman dianggap 'sedang memutar media' oleh OS, sehingga muncul di Dynamic Island / lock screen
   dan JS tidak dibekukan. Jika YouTube dijeda paksa saat halaman disembunyikan, otomatis dilanjutkan lagi. */
const SA=(()=>{const r=8000,n=r*10,b=new ArrayBuffer(44+n),v=new DataView(b),w=(o,t)=>[...t].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,r,true);v.setUint32(28,r,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);new Uint8Array(b,44).fill(128);const a=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));a.loop=true;a.preload='auto';a.setAttribute('playsinline','');a.style.display='none';document.body.append(a);return a})();
function saOn(){selfAt=Date.now();SA.paused&&SA.play().catch(()=>{})}
function saOff(){selfAt=Date.now();SA.paused||SA.pause()}
function mss(){if('mediaSession'in navigator)navigator.mediaSession.playbackState=want?'playing':'paused'}
function pplay(){want=1;if(!ready||!cur)return;saOn();pl.playVideo();mss()}
function ppause(){want=0;if(ready)try{pl.pauseVideo()}catch{}saOff();mss()}
function onPaused(){if(!want||!ready)return;if(hideAt&&document.hidden&&Date.now()-hideAt<3e3)kickResume();else{want=0;saOff();mss()}}
function resumeTry(){if(!want||!ready||!cur)return;const t=pl.getPlayerState();if(t===1||t===3||t===0)return;pl.playVideo();SA.paused&&saOn()}
function kickResume(){[0,250,700,1500,3e3].forEach(d=>setTimeout(resumeTry,d))}
function posState(){if(!ready||!cur||!pl.getDuration||!('mediaSession'in navigator)||!navigator.mediaSession.setPositionState)return;try{const d=pl.getDuration(),p=pl.getCurrentTime();if(d>0&&isFinite(d)&&p>=0)navigator.mediaSession.setPositionState({duration:d,position:Math.min(p,d),playbackRate:C.rate||1})}catch{}}
function bgTick(force){const n=Date.now();if(!force&&n-lastBg<900)return;lastBg=n;sleepCheck();if(ready&&document.hidden&&!fi&&playing)try{pl.setVolume(vol)}catch{}if(want&&document.hidden)resumeTry();posState()}
SA.addEventListener('pause',()=>{if(Date.now()-selfAt>500&&want)ppause()});
SA.addEventListener('play',()=>{if(Date.now()-selfAt>500&&!want&&cur&&ready)pplay()});
SA.addEventListener('timeupdate',()=>bgTick());
try{const wk=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),1000)'],{type:'text/javascript'})));wk.onmessage=()=>bgTick()}catch{setInterval(bgTick,1000)}
document.addEventListener('visibilitychange',()=>{hideAt=document.hidden?Date.now():0;bgTick(1);if(want)kickResume()});
addEventListener('pagehide',()=>{hideAt=Date.now();if(want)kickResume()});
addEventListener('pageshow',()=>{bgTick(1);if(want)kickResume()});
document.addEventListener('resume',()=>{bgTick(1);if(want)kickResume()});
function abc(){if(!cur||!ready)return;const c=pl.getCurrentTime();if(ab[0]==null)ab=[c,null];else if(ab[1]==null){if(c<ab[0]+1)return toast('Titik B harus setelah A');ab[1]=c}else ab=[null,null];abUi()}
const A={menu(){document.documentElement.classList.toggle('nv')},gear(){nav('set')},sh(){shuf=!shuf;sync()},pv:prev,nx(){next()},pp(){if(!ready)nr();else if(cur)pl.getPlayerState()===1?ppause():pplay()},rp(){rep=(rep+1)%3;sync()},lk(){cur&&tog(cur)},ab:abc,tm(){nav('set')},np(){nav('np')},hero(){cur&&cur.id===HL[0].id?A.pp():play(HL,0)}};
const vl=I('vl');vl.value=vol;vl.style.setProperty('--p',vol+'%');vl.oninput=()=>{vol=+vl.value;vl.style.setProperty('--p',vol+'%');ready&&pl.setVolume(vol);W('vol',vol)};
setInterval(()=>{if(!ready||!cur||!pl.getCurrentTime)return;const c=pl.getCurrentTime(),d=pl.getDuration()||0;if(ab[1]!=null&&c>=ab[1])pl.seekTo(ab[0]);sleepCheck();tick(c,d);if(document.hidden)return;const t=sleepAt?f((sleepAt-Date.now())/1e3):sleepEnd?'akhir lagu':'';$$('.tm',e=>e.textContent=t);const cn=I('cdn');if(cn)cn.textContent=t||'--';if(!drag){$$('.sk',s=>{s.max=d;s.value=c;s.style.setProperty('--p',d?c/d*100+'%':'0%')});$$('.tc',e=>e.textContent=f(c));$$('.td',e=>e.textContent=f(d))}if(page==='np')lyS(c,d)},250);
function lyS(c,d){const ps=[...document.querySelectorAll('#ly p')];if(ps.length<2||!LY||LY.id!==cur.id)return;let k=-1;if(LY.sync)LY.lines.forEach((l,i)=>{if(l.t<=c+.3)k=i});else if(d)k=Math.min(ps.length-1,(c/d*ps.length)|0);if(k===lk||k<0)return;lk=k;ps.forEach((p,i)=>p.classList.toggle('on',i===k));const m=I('main');if(Date.now()>hold)m.scrollTo({top:m.scrollTop+ps[k].getBoundingClientRect().top-m.getBoundingClientRect().top-m.clientHeight/2,behavior:'smooth'})}
const card=(t,i,k)=>`<div class="cd${cur&&cur.id===t.id?' pl':''}" style="--i:${i}" data-l="${k}" data-i="${i}" data-id="${t.id}"><div class="im"><img src="${esc(t.cover)}" loading="lazy" decoding="async" alt=""><span class="pb">${ic('play')}</span><span class="eq"><i></i><i></i><i></i></span></div><div class="tx"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></div><span class="ac"><button data-a="like" class="${liked.some(x=>x.id===t.id)?'on':''}">${ic('heart')}</button><button data-a="q">${ic('plus')}</button><button data-a="pl">${ic('dots')}</button></span></div>`;
const list=(l,rw)=>{const k=LS.push(l)-1;return `<div class="gr${rw?' rw':''}">`+(l.map((t,i)=>card(t,i,k)).join('')||'<div class="m">Kosong</div>')+'</div>'};
function sdPos(){const s=I('side'),b=s.querySelector('[data-p].on'),d=s.querySelector('.sd');if(!d)return;if(!b){d.style.opacity=0;return}
d.style.opacity=1;d.style.width=b.offsetWidth+'px';d.style.height=b.offsetHeight+'px';d.style.transform=`translate(${b.offsetLeft}px,${b.offsetTop}px)`;
const k=b.offsetTop+'|'+b.offsetHeight;if(d._k!==k){d._k=k;d.classList.remove('mv');void d.offsetWidth;d.classList.add('mv')}}
function pillPos(){NB&&NB.layout();sdPos()}
function applyMode(){const r=document.documentElement,m=C.mode||'auto',fk=matchMedia('(pointer:coarse)').matches&&innerWidth>screen.width*1.25,mb=m==='phone'||(m==='auto'&&(innerWidth<=860||fk));r.classList.toggle('mob',mb);r.style.fontSize=mb&&fk?Math.min(40,16*innerWidth/screen.width)+'px':'';document.querySelector('meta[name=viewport]').content=m==='pc'?'width=1100':'width=device-width,initial-scale=1,viewport-fit=cover';setTimeout(pillPos,80)}
function nav(p){page=p;document.documentElement.classList.remove('nv');$$('[data-p]',b=>b.classList.toggle('on',b.dataset.p===p));NB&&NB.set(p);sdPos();show()}
function show(){LS=[];lk=-1;const m=I('main');m.scrollTop=0;m.classList.remove('pgx');void m.offsetWidth;m.classList.add('pgx');P[page](m);sync()}
const P={
home:async m=>{const h=cur||hist[0]||D[0],hr=new Date().getHours(),g=hr<11?'Selamat pagi':hr<15?'Selamat siang':hr<18?'Selamat sore':'Selamat malam';HL=[h,...D.filter(x=>x.id!==h.id)];
m.innerHTML=(/^https?:$/.test(location.protocol)?'':'<div class="hero g" style="margin-bottom:18px;padding:22px 28px;border-radius:30px"><b>Lagu nggak akan jalan dari file lokal.</b><div style="opacity:.7;margin-top:6px">YouTube menolak player kalau halaman dibuka dari file. Upload dhear.html ke hosting https (GitHub Pages, Netlify) lalu buka dari sana.</div></div>')+`<div class="hero g"><img src="${esc(h.cover)}" alt=""><div><small>${cur?'Sedang diputar':hist[0]?'Lanjutkan':'Mulai dari sini'}</small><h1 style="margin-top:10px">${esc(h.title)}</h1><p style="opacity:.7;font-size:1.25rem;margin-top:10px">${esc(h.artist)}</p><button class="go" data-c="hero">${ic('play')} Putar</button></div></div><h2>${g}, ini buat lu</h2>${list(D)}<div id="hs"></div>`;
try{const s=await api('home');if(page==='home')I('hs').innerHTML=s.slice(0,6).map(x=>`<h2>${esc(x.title)}</h2>${list(x.items)}`).join('')}catch{}},
search:m=>{m.innerHTML='<h1>Cari</h1><div style="margin:26px 0"><input id="sq" class="in" placeholder="Lagu, artis, video…" autocomplete="off"></div><div class="chips" id="sg"></div><div class="chips"><button class="c on" data-t="song">Lagu</button><button class="c" data-t="video">Video</button></div><div id="sr"></div>';let ty='song',tm;const sq=I('sq'),doS=async()=>{const q=sq.value.trim();if(!q)return;const n=++sn;I('sr').innerHTML='<div class="m">Mencari…</div>';LS=[];try{const r=await api(`search?type=${ty}&q=${encodeURIComponent(q)}`);if(n===sn&&I('sr'))I('sr').innerHTML=list(r)}catch{if(n===sn&&I('sr'))I('sr').innerHTML=off}};
sq.onkeydown=e=>e.key==='Enter'&&doS();sq.oninput=()=>{clearTimeout(tm);tm=setTimeout(async()=>{try{I('sg').innerHTML=(await api('suggest?q='+encodeURIComponent(sq.value))).slice(0,6).map(s=>`<button class="c">${esc(s)}</button>`).join('')}catch{}},300)};
I('sg').onclick=e=>{if(e.target.matches('.c')){sq.value=e.target.textContent;doS()}};m.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{ty=b.dataset.t;m.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));doS()})},
lib:m=>{const sec=(t,l,rw)=>`<h2>${t}${l.length?`<button class="c" data-all="${LS.length}">${ic('play')}Putar</button>`:''}</h2>${list(l,rw)}`;m.innerHTML='<h1>Pustaka</h1>'+sec('Disukai',liked)+sec('Sering diputar',[...hist].sort((a,b)=>(cnt[b.id]||0)-(cnt[a.id]||0)).slice(0,6))+sec('Riwayat',hist,1)+Object.entries(pls).map(([n,l])=>sec(esc(n),l)+`<button class="c" data-del="${esc(n)}">Hapus playlist</button>`).join('')},
q:m=>{m.innerHTML='<h1>Antrean</h1><div class="chips"><button class="c" onclick="Q=cur?[cur]:[];qi=cur?0:-1;nav(\'q\')">Bersihkan</button></div>'+list(Q,1)},
np:async m=>{if(!cur)return m.innerHTML='<h1>Belum ada lagu</h1><div class="m">Pilih lagu dulu, liriknya muncul di sini.</div>';
m.innerHTML=`<div class="np"><div class="st"><img class="cv" src="${esc(cur.cover)}" alt=""><h1 class="tt" style="font-size:2.3rem;margin-top:28px">${esc(cur.title)}</h1><p class="ar" style="opacity:.7;font-size:1.25rem;margin-bottom:10px">${esc(cur.artist)}</p>${sr()}<div class="ctl" style="margin-top:14px">${ctl()}</div><div class="chips">${Bt('lk','heart')}<button class="c" data-c="ab">A-B</button><button class="c" data-c="tm">${ic('timer')}<span class="tm"></span></button></div></div><div id="ly"><div class="m">Memuat lirik…</div></div></div>`;
try{const z=cur;if(!LY||LY.id!==z.id){const r=await api(`lyrics?id=${z.id}&t=${encodeURIComponent(z.title)}&a=${encodeURIComponent(z.artist)}`);if(cur!==z)return;LY={id:z.id,...r}}if(page==='np'&&I('ly'))I('ly').innerHTML=LY.lines?.length?LY.lines.map(l=>`<p data-t="${LY.sync?l.t:''}">${esc(LY.sync?l.l:l)||'···'}</p>`).join(''):'<div class="m">Lirik belum tersedia untuk lagu ini.</div>'}catch{if(I('ly'))I('ly').innerHTML=off}},
set:m=>{const c=(t,fn,x='')=>`<button class="c ${x}" onclick="${fn}">${t}</button>`;
m.innerHTML=`<h1>Setelan</h1><h2>Mode tampilan</h2><div class="chips">${[['auto','Otomatis'],['phone','Mode HP'],['pc','Mode PC / Laptop']].map(([k,n])=>c(n,`C.mode='${k}';skin();applyMode();nav('set')`,(C.mode||'auto')===k?'on':'')).join('')}</div><h2>Sleep timer</h2><div class="cdn" id="cdn">--</div><div class="chips">${[5,15,30,45,60].map(x=>c(x+' menit',`sleep(${x})`)).join('')}${c('Akhir lagu',"sleepEnd=1;sleepAt=0;toast('Berhenti setelah lagu ini')")}${c('Batal','sleep(0)')}</div><div class="m">Musik tetap jalan saat layar mati. Matikan lewat timer ini atau tombol jeda (termasuk dari lock screen / Dynamic Island).</div><div class="chips" style="align-items:center"><input id="cm" type="number" min="1" class="in" placeholder="Menit sendiri" style="width:230px;padding:15px 24px;font-size:1.05rem">${c('Atur',"sleep(+I('cm').value)",'on')}</div><h2>Kecepatan</h2><div class="chips">${[.5,.75,1,1.25,1.5,2].map(x=>c(x+'x',`rate(${x});nav('set')`,(C.rate||1)===x?'on':'')).join('')}</div><h2>Tampilan</h2><div class="chips">${['#e8c27a','#ff8a5b','#7ee0b5','#7cc4ff','#ff7a9a','#c4b5fd'].map(x=>`<button class="sw" style="background:${x}" onclick="C.acc='${x}';skin()"></button>`).join('')}</div><div class="chips" style="align-items:center;gap:18px">Blur kaca<input type="range" min="4" max="60" value="${C.bl}" style="max-width:260px;--p:${(C.bl-4)/.56}%" oninput="C.bl=this.value;skin();this.style.setProperty('--p',(this.value-4)/.56+'%')"></div><h2>Autoplay</h2>${c(C.ap?'Lagu mirip: aktif':'Lagu mirip: mati',"C.ap=C.ap?0:1;skin();nav('set')",C.ap?'on':'')}<h2>Transisi halus antar lagu</h2>${c(C.fx?'Aktif':'Mati',"C.fx=C.fx?0:1;ready&&pl.setVolume(vol);skin();nav('set')",C.fx?'on':'')}<h2>Pintasan</h2><div class="m">Spasi putar/jeda · panah kiri/kanan geser 5 dtk · N / P lagu berikut/sebelum · L suka · M bisu · S acak · R ulang</div>`}};
I('main').onclick=e=>{const a=e.target.closest('[data-all]');if(a)return play(LS[a.dataset.all],0);const ly=e.target.closest('#ly p[data-t]');if(ly&&ly.dataset.t)return pl.seekTo(+ly.dataset.t,true);const r=e.target.closest('.cd'),b=e.target.closest('[data-a]');if(!r)return;const l=LS[r.dataset.l],t=l[r.dataset.i];if(b){if(b.dataset.a==='like'){tog(t);b.classList.toggle('on',liked.some(x=>x.id===t.id))}else if(b.dataset.a==='q'){Q.push(t);toast('Masuk antrean')}else sheet(t,l===Q?+r.dataset.i:-1);return}play(l,+r.dataset.i)};
document.addEventListener('click',e=>{if(e.target.id==='scrim')return document.documentElement.classList.remove('nv');const p=e.target.closest('[data-p]');if(p)return nav(p.dataset.p);const b=e.target.closest('[data-c]');if(b&&A[b.dataset.c])A[b.dataset.c]()});
document.addEventListener('input',e=>{if(e.target.matches('.sk')){drag=1;const v=e.target.value;$$('.sk',s=>{s.value=v;s.style.setProperty('--p',v/s.max*100+'%')});$$('.tc',s=>s.textContent=f(v))}});
document.addEventListener('change',e=>{if(e.target.matches('.sk')){pl.seekTo(+e.target.value,true);drag=0}});
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName)&&e.target.type!=='range')return;const k=e.key.toLowerCase();if(k==='escape')return closeAll();if(!ready||e.ctrlKey||e.metaKey||e.altKey||(e.target.type==='range'&&k.startsWith('arrow')))return;if(k===' '){e.preventDefault();A.pp()}else if(k==='arrowright')pl.seekTo(pl.getCurrentTime()+5,true);else if(k==='arrowleft')pl.seekTo(pl.getCurrentTime()-5,true);else if(k==='n')next();else if(k==='p')prev();else if(k==='l')A.lk();else if(k==='m')pl.isMuted()?pl.unMute():pl.mute();else if(k==='s')A.sh();else if(k==='r')A.rp()});
let tx0=null,ty0=0;document.addEventListener('touchstart',e=>{const t=e.touches[0];tx0=t.clientX;ty0=t.clientY},{passive:true});
document.addEventListener('touchend',e=>{if(tx0==null)return;const t=e.changedTouches[0],dx=t.clientX-tx0,r=document.documentElement;if(r.classList.contains('mob')&&Math.abs(t.clientY-ty0)<60){if(tx0<28&&dx>70)r.classList.add('nv');else if(r.classList.contains('nv')&&dx<-70)r.classList.remove('nv')}tx0=null},{passive:true});

let orig=null,fi=0,hold=0,sn=0,errs=0,resume=0,vid=0,raf=0,saved=0,cnt=L('cnt',{});C.fx??=1;
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function stopFade(){fadeT0=0;if(fi){clearInterval(fi);fi=0;ready&&pl.setVolume(vol)}}
function skip(n){ready&&cur&&pl.seekTo(Math.max(0,pl.getCurrentTime()+n),true)}
function rate(x){C.rate=x;W('C',C);ready&&pl.setPlaybackRate(x);$$('[data-k=sp]',b=>b.textContent=x+'x')}
function tick(c,d){if(!playing)return;if(C.fx&&!fi&&d>20)pl.setVolume(document.hidden?vol:vol*Math.max(.1,Math.min(1,c/2.5,(d-c)/3)));if(Date.now()-saved>4e3){saved=Date.now();const a=Math.max(0,qi-20);W('last',{Q:Q.slice(a,a+60),qi:qi-a,t:c})}}
function heroUp(){const h=document.querySelector('#main .hero img');if(page!=='home'||!h)return;HL=[cur,...D.filter(x=>x.id!==cur.id)];const p=h.parentNode;h.src=cur.cover;p.querySelector('h1').textContent=cur.title;p.querySelector('p').textContent=cur.artist;p.querySelector('small').textContent='Sedang diputar'}
A.sh=()=>{shuf=!shuf;if(shuf){orig=[...Q];Q=[...Q.slice(0,qi+1),...mix(Q.slice(qi+1))]}else if(orig&&cur){Q=[...orig.filter(x=>Q.includes(x)),...Q.filter(x=>!orig.includes(x))];qi=Q.indexOf(cur)}sync();page==='q'&&show()};
function sheet(t,i){const d=document.createElement('div');d.id='sh';d.innerHTML=`<div class="g lq"><b>${esc(t.title)}</b><button class="c" data-s="n">Putar berikutnya</button>${i>=0&&i!==qi?'<button class="c" data-s="x">Hapus dari antrean</button>':''}${Object.keys(pls).map(n=>`<button class="c" data-n="${esc(n)}">Simpan ke ${esc(n)}</button>`).join('')}<input class="in" placeholder="Playlist baru, lalu Enter" maxlength="40"></div>`;document.body.append(d);
const add=n=>{if(!Object.hasOwn(pls,n))pls[n]=[];if(!pls[n].some(x=>x.id===t.id))pls[n].push(t);W('pls',pls);toast('Masuk '+n);d.remove()};
d.onclick=e=>{const b=e.target.closest('button');if(e.target===d)return d.remove();if(!b)return;if(b.dataset.n)return add(b.dataset.n);if(b.dataset.s==='n'){if(cur){Q.splice(qi+1,0,t);toast('Diputar setelah ini')}else play([t],0)}else{Q.splice(i,1);if(i<qi)qi--}d.remove();page==='q'&&show()};
d.querySelector('input').onkeydown=e=>{const n=e.target.value.trim();e.key==='Enter'&&n&&add(n)}}
const fp=document.body.appendChild(Object.assign(document.createElement('section'),{id:'fp'}));
fp.innerHTML=`<button class="c" data-k="x">Tutup</button><div class="art"><canvas width="500" height="500"></canvas><img class="cv" alt="" draggable="false"></div><div class="tx"><b class="tt"></b><small class="ar"></small></div>${sr()}<div class="ctl">${ctl()}</div><div class="chips"><button class="c" data-k="-10">−10 dtk</button>${Bt('lk','heart')}<button class="c" data-k="10">+10 dtk</button></div><div class="chips"><button class="c" data-k="sp">${C.rate||1}x</button><button class="c" data-c="ab">A-B</button><button class="c" data-c="tm">${ic('timer')}<span class="tm"></span></button><button class="c" data-k="vd">Video</button><button class="c" data-k="ly">Lirik</button></div><small class="up"></small>`;
const art=fp.querySelector('.art'),cx=fp.querySelector('canvas').getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function video(v){vid=v;fp.classList.toggle('vid',!!v);const y=I('yt');if(!v)Object.assign(y.style,{left:'-400px',top:'0',width:'200px',height:'200px',zIndex:'',borderRadius:''})}
function draw(t){if(!fp.classList.contains('open'))return;cx.clearRect(0,0,500,500);const e=playing&&!calm?1:.15;for(let k=0;k<3;k++){cx.beginPath();for(let a=0;a<=6.3;a+=.05){const r=185+k*14+e*(14*Math.sin(a*(3+k)+t/(420+k*130))+8*Math.sin(a*(7+k*2)-t/260));cx.lineTo(250+r*Math.cos(a),250+r*Math.sin(a))}cx.closePath();cx.strokeStyle=C.acc;cx.globalAlpha=.7-k*.2;cx.lineWidth=3;cx.stroke()}
if(vid){const r=art.getBoundingClientRect();Object.assign(I('yt').style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',zIndex:41,borderRadius:'18px'})}
const n=Q[qi+1];fp.querySelector('.up').textContent=n?'Berikutnya: '+n.title:'';raf=requestAnimationFrame(draw)}
function openFP(){if(!cur)return;fp.classList.add('open');ui();cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)}
function closeFP(){video(0);fp.classList.remove('open')}
function closeAll(){closeFP();I('sh')?.remove();document.documentElement.classList.remove('nv')}
A.np=openFP;const _nav=nav;nav=p=>{closeFP();_nav(p);};
fp.addEventListener('click',e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(!k)return;if(k==='x')closeFP();else if(k==='ly')nav('np');else if(k==='vd')video(!vid);else if(k==='sp'){const l=[.75,1,1.25,1.5,2];rate(l[(l.indexOf(C.rate||1)+1)%5])}else skip(+k)});
let p0,tap=0;art.onpointerdown=e=>{p0=[e.clientX,e.clientY];art.setPointerCapture(e.pointerId)};
art.onpointermove=e=>{if(p0){const x=e.clientX-p0[0];art.style.transform=`translate(${x}px,${Math.max(0,e.clientY-p0[1])}px) rotate(${x/18}deg)`}};
art.onpointercancel=()=>{p0=null;art.style.transform=''};
art.onpointerup=e=>{if(!p0)return;const x=e.clientX-p0[0],y=e.clientY-p0[1];p0=null;art.style.transform='';if(y>100)closeFP();else if(Math.abs(x)>70)x<0?next():prev();else if(Math.abs(x)<8){if(Date.now()-tap<300){const r=art.getBoundingClientRect();skip(e.clientX<r.left+r.width/2?-10:10);tap=0}else tap=Date.now()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(!b)return;if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Ketuk lagi untuk hapus';return}delete pls[b.dataset.del];W('pls',pls);show()});
document.addEventListener('pointerup',()=>setTimeout(()=>drag=0,100));
['wheel','touchmove'].forEach(v=>I('main').addEventListener(v,()=>hold=Date.now()+4e3,{passive:true}));
let tl;document.addEventListener('pointermove',e=>{const g=e.target.closest?.('.g,#fp');if(g){const r=g.getBoundingClientRect();g.style.setProperty('--mx',e.clientX-r.left+'px');g.style.setProperty('--my',e.clientY-r.top+'px')}if(e.pointerType!=='mouse'||calm)return;const m=e.target.closest('.gr:not(.rw) .cd')?.querySelector('.im');if(tl&&tl!==m)tl.style.transform='';tl=m;if(m){const r=m.getBoundingClientRect();m.style.transform=`perspective(600px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg) translateY(-4px)`}});
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.c,.b,.go');if(!b)return;const r=b.getBoundingClientRect(),i=document.createElement('i');i.className='rip';i.style.left=e.clientX-r.left+'px';i.style.top=e.clientY-r.top+'px';b.append(i);setTimeout(()=>i.remove(),600)});
if(window.chrome)document.documentElement.classList.add('chr');
const z=L('last');if(z?.Q?.[z.qi]){Q=z.Q;qi=z.qi;cur=Q[qi];resume=z.t||0}
if(!C.v){C.v=2;C.acc='#e8c27a';C.bl=20;delete C.key}skin();applyMode();addEventListener('resize',applyMode);addEventListener('load',()=>setTimeout(pillPos,100));
const SDFX=['glow','spin','pop','drop','wave','spin'];
I('side').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-p]');if(!b)return;const r=b.getBoundingClientRect(),p=document.createElement('i');p.className='rip';p.style.left=e.clientX-r.left+'px';p.style.top=e.clientY-r.top+'px';b.append(p);setTimeout(()=>p.remove(),650)});
I('side').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const o=b.querySelector('.nv-ico');o.removeAttribute('data-fx');void o.offsetWidth;o.dataset.fx=SDFX[PG.findIndex(x=>x[0]===b.dataset.p)]});
new ResizeObserver(sdPos).observe(I('side'));
let tx=0,ty=0;addEventListener('touchstart',e=>{const t=e.touches[0];tx=t.clientX;ty=t.clientY},{passive:true});
addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty,r=document.documentElement;if(!r.classList.contains('mob')||Math.abs(dx)<60||Math.abs(dy)>Math.abs(dx)*.6)return;if(dx>0&&tx<32)r.classList.add('nv');else if(dx<0&&r.classList.contains('nv'))r.classList.remove('nv')},{passive:true});
nav('home');
