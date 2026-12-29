/* 5장 안량의 군기(여포가 죽은 판). 연출11.js 뒤에 이어 읽는다
   군기가 선다 → 관우가 지나가며 먼지가 인다 → 맞붙고 베기까지 한 번에(duel) → 군기가 넘어간다. 격돌·패주 두 장은 .il 로 화면 위에 따로 얹는다(세로 화면에서 두 사람과 칼이 다 보이게) */
/* 그림에서 보이는 왼쪽 끝, 너비, 그림 윗변의 자리(화면 높이의 몇 배). far 는 우리 병사들까지 */
const IL={안량격돌:{pc:[0,1672,0],ls:[0,1672,-.05],po:[350,1040,.13]},안량패주:{pc:[400,1272,-.2],ls:[400,1272,-.35],po:[480,860,.1],far:{pc:[0,1672,-.02],ls:[0,1672,-.2],po:[0,960,.1]}}};
const put8=(d,ms=0)=>{const I=d.far&&IL[d.k].far||IL[d.k],c=I[port()?'po':land()?'ls':'pc'],s=innerWidth/c[1],i=d.firstChild;i.style.transition=ms?`transform ${ms}ms cubic-bezier(.45,.05,.3,1)`:'none';i.style.transform=`translate(${-c[0]*s}px,${c[2]*innerHeight}px) scale(${s})`};
function show8(k,ms=500){const o=W;if(!o)return;for(const d of o.il)if(d.k!==k){d.style.transition=`opacity ${ms}ms`;d.style.opacity=0}if(!k)return;const d=o.il.find(d=>d.k===k);wo.insertBefore(d,o.bl);put8(d);void d.offsetWidth;d.style.transition=`opacity ${ms}ms`;d.style.opacity=1}
puff.push((()=>{const e=document.createElement('canvas');e.width=e.height=160;const g=e.getContext('2d');for(let i=0;i<26;i++){const a=rnd(0,6.28),d=rnd(0,38),r=rnd(18,40),x=80+Math.cos(a)*d,y=80+Math.sin(a)*d,G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,'rgba(170,144,119,.2)');G.addColorStop(1,'rgba(170,144,119,0)');g.fillStyle=G;g.fillRect(0,0,160,160)}return e})());
const V5=()=>port()?{wide:[880,400,436],flag:[885,335,360],near:[888,300,270],guan:[610,330,436],yan:[1395,380,436],line:[880,400,436]}:land()?{wide:[836,380,1672],flag:[880,320,900],near:[885,270,620],guan:[560,300,1150],yan:[1330,390,820],line:[836,380,1500]}:{wide:[836,430,1672],flag:[882,330,980],near:[886,290,640],guan:[560,330,1080],yan:[1330,400,800],line:[836,420,1500]};
/* 바탕 소리를 한순간에 끊는다 */
const cutamb=()=>{if(!ac)return;const t=ac.currentTime;for(const k in am){const g=am[k].g.gain;g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.012);if(am[k].on)am[k].s.stop(t+.3);delete am[k]}};
const F5={x:740,y:110,w:440,h:510,k:1.6};
function field5(){const o=world(1672,941);o.a=pic('fld');const c=document.createElement('canvas');c.width=F5.w*F5.k;c.height=F5.h*F5.k;c.style.cssText=`left:${F5.x/16.72}%;top:${F5.y/9.41}%;width:${F5.w/16.72}%;height:${F5.h/9.41}%`;W.e.append(c);const g=c.getContext('2d');
 o.fr=part('men',740,415,440);o.fr.style.transition='none';o.dz=document.createElement('div');o.dz.className='dz';W.e.append(o.dz);o.yn=pic('yan');o.yn.style.opacity=0;
 o.il=Object.keys(IL).map(k=>{const d=document.createElement('div'),i=new Image;d.className='il';d.k=k;i.alt='';i.src=A.w[k];d.append(i);wo.append(d);return d});o.tk=document.createElement('div');o.tk.className='tk';o.tk.innerHTML=`<div class="g">${`<img alt="" src="${A.w['들판흐름']}">`.repeat(4)}</div><div class="f"><img alt="" src="${A.w['관우질주']}"></div>`;wo.append(o.tk);const re=()=>o.il.forEach(d=>put8(d));addEventListener('resize',re);o.bl=document.createElement('div');o.bl.className='bl dst';wo.append(o.bl);const q=document.createElement('canvas');q.className='fx';wo.append(q);const G=q.getContext('2d');
 o.d=[];o.cl=[];o.wv=1;o.ph=0;o.run=0;o.ang=0;let raf,pt=performance.now();
 const flag=dt=>{o.ph+=dt/1000*(1.4+3.2*o.wv);g.setTransform(F5.k,0,0,F5.k,0,0);g.clearRect(0,0,F5.w,F5.h);if(o.gone)return;const I=IM.flag;if(!I.width||I.complete===false)return;
  g.save();g.translate(822-F5.x,446-F5.y+(o.drop||0));g.rotate(o.ang);g.translate(-32,-306);g.drawImage(I,190,0,190,310,0,0,190,310);
  /* 천은 깃대에 묶인 왼쪽은 붙어 있고 오른쪽으로 갈수록 크게 펄럭인다 */
  const n=48,cw=190/n,lag=o.ang>.05?Math.min(1,o.ang*1.4):0;for(let i=0;i<n;i++){const x=i*cw,v=cl((x-32)/118,0,1.3),a=(2.2+4.6*o.wv)*v,dy=Math.sin(o.ph-v*4.4)*a-lag*26*v*v,sq=1+Math.cos(o.ph-v*4.4)*.022*o.wv*v;g.drawImage(I,x,0,cw+.6,310,x,dy,cw+.9,310*sq)}g.restore()};
 const loop=t=>{if(W!==o)return;raf=requestAnimationFrame(loop);const dt=o.dt=Math.min(50,t-pt);pt=t;const w=innerWidth,h=innerHeight,k=Math.min(1,1280/Math.max(w,h)),X=Math.round(w*k),Y=Math.round(h*k);if(q.width!==X||q.height!==Y){q.width=X;q.height=Y}G.setTransform(k,0,0,k,0,0);G.clearRect(0,0,w,h);
  if(!o.up)flag(dt);
  if(o.run&&Math.random()<dt/1000*15){const y0=(o.y||0)+430*(o.s||1);o.d.push({x:rnd(-.05,1.05)*w,y:o.up?rnd(.45,.95)*h:y0+rnd(0,.42)*h,vx:rnd(-50,70),vy:rnd(-26,-2),r:rnd(.07,.16)*Math.max(w,h),k:rnd(1,1.9),a:0,l:rnd(1500,2900),o:rnd(.35,.7)*o.run,q:rnd(0,6),w:rnd(-.25,.25),c:4})}
  if(o.trk&&Math.random()<dt/1000*34)o.d.push({x:rnd(.35,1.15)*w,y:rnd(port()?.44:.62,port()?.6:.92)*h,vx:-rnd(.7,1.5)*Math.max(w,700),vy:rnd(-40,10),r:rnd(.06,.13)*Math.max(w,h),k:1.5,a:0,l:rnd(600,1100),o:rnd(.2,.5),q:rnd(0,6),w:-.6,c:4});if(o.H)o.H(G,t,w,h);o.d=step(o.d,dt);dusty(o,G,o.d,w,h,'d1');
  for(const c of o.cl){c.a+=dt;c.x+=c.vx*dt/1000;c.y+=c.vy*dt/1000;c.vy+=2100*dt/1000;c.r+=c.w*dt/1000;clod(G,c)}o.cl=o.cl.filter(c=>c.y<h+90&&c.a<2600);};
 raf=requestAnimationFrame(loop);o.off=()=>{cancelAnimationFrame(raf);removeEventListener('resize',re);wo.style.translate=wo.style.scale=''};return o}
const dz=(v,ms)=>{const o=W;if(!o)return;o.dz.style.transition=`opacity ${ms}ms`;o.dz.style.opacity=v};

/* 발굽 소리가 다가오고, 먼지를 뚫고 적토마가 달려 들어온다. 글을 읽는 동안에도 계속 달린다. gone5 에서 앞으로 치고 나간다 */
async function come(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');amb({drum5:.45,war5:.14,hoof:.6});snd('near',1);buzz([20,60,20,60,30]);await sk.wait(420);if(!ok())return;
if(!sk.on)for(let i=0;i<14;i++)o.d.push({x:rnd(-.15,.35)*innerWidth,y:rnd(.3,.95)*innerHeight,vx:rnd(500,1100),vy:rnd(-40,20),r:rnd(.13,.22)*Math.max(innerWidth,innerHeight),k:1.4,a:-rnd(0,200),l:rnd(700,1200),o:.8,q:rnd(0,6),w:.3,c:4});
await sk.wait(180);if(!ok())return;o.tk.className='tk on';o.trk=1;snd('neigh',.4,.35);await sk.wait(1500);sk.end();if(!ok())return;play('');last=Date.now()+300;f()}
const gone5=()=>{const o=W;if(!o||!o.trk)return;o.trk=0;o.tk.className='tk on go';snd('near',.8);amb({drum5:.6,war5:.24,hoof:.3});buzz([30,40,30]);setTimeout(()=>{if(W===o)o.tk.className='tk go off'},430)};
/* 맞붙고, 베고, 안량이 기울 때까지 멈추지 않는다. 칼이 맞닿는 그림과 소리가 같이 온다. 두 번째 칼에 모든 소리가 끊긴다 */
async function duel(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');o.trk=0;o.tk.className='tk go off';amb({drum5:.7,war5:.3,hoof:.5});show8('안량격돌',160);o.run=.2;await sk.wait(110);if(!ok())return;snd('clash1',.95);buzz(35);await sk.wait(1050);if(!ok())return;
cutamb();snd('clash2',1);buzz([70]);o.wv=0;o.up=1;o.yn.style.transition='none';o.yn.style.opacity=1;jump(...V5().guan);show8('',140);await sk.wait(650);if(!ok())return;slow(1150,...V5().yan);await sk.wait(1200);sk.end();if(!ok())return;if(sk.on)jump(...V5().yan);amb({wind:.12});play('');last=Date.now()+300;f()}
/* 군기가 넘어간다. 군사들 뒤로 떨어져 안 보이게 된다 */
async function fell(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');amb({});await sk.wait(250);if(!ok())return;snd('crack',.35);o.wv=.35;if(port())slow(1700,960,345,436);const t0=performance.now();o.H=(g,t)=>{const u=cl((t-t0)/1500);o.ang=1.5*u**2.6;o.drop=26*u**6;if(u>=1){o.H=null;const p=performance.now();o.H=(g,t)=>{const v=cl((t-p)/500);o.drop=26+90*v*v;if(v>=1){o.gone=1;o.H=null}}}};
await sk.wait(1000);if(!ok())return;snd('cloth',.8);await sk.wait(430);if(!ok())return;snd('slam',.75);snd('thud',.6,.03);buzz([60]);{const w=innerWidth,h=innerHeight;for(let i=0;i<12;i++)o.d.push({x:o.x+rnd(830,1120)*o.s,y:o.y+rnd(425,470)*o.s,vx:rnd(-60,60),vy:rnd(-60,-14),r:rnd(.03,.07)*Math.max(w,h),k:1.8,a:0,l:rnd(1500,2600),o:.8,q:rnd(0,6),w:.3,c:4})}
await sk.wait(650);sk.end();if(!ok())return;if(sk.on){o.H=null;o.gone=1}play('');last=Date.now()+300;f()}

Object.assign(FXD,{
yl(){field5();const o=W;cam(...V5().wide,true);o.run=.18;amb({drum5:.42,war5:.2,wind:.1})},
push5(){if(!W)return;W.run=.3;amb({drum5:.6,war5:.3});snd('cheer',.4);snd('neigh',.2,1.1)},
gone5,
graze(){if(!W)return;gone5();snd('bolt',.3);snd('silk',.4,.05);buzz(25)},
down5(){const o=W;if(!o)return;dark(o,1,380);amb({wind:.12});setTimeout(()=>{if(W!==o)return;o.up=0;o.yn.style.opacity=0;o.run=.45;o.wv=.12;dz(.8,10);jump(...V5().flag);dark(o,0,900)},430)},
rout5(){if(!W)return;W.run=0;W.d=[];show8('안량패주',700);amb({hoof:.4,wind:.12})},
/* 여기서부터는 글이 끌고 간다 */
ours5(){const o=W;if(!o)return;amb({hoof:.1,wind:.16})},
/* 고르고 나면 방패를 내린 우리 병사들까지 보인다 */
ours6(){const o=W,d=o&&o.il.find(d=>d.k==='안량패주');if(!d||d.far)return;d.far=1;put8(d,1700);snd('thud',.3,.2);snd('thud',.2,.75);snd('cloth',.3,.3)}});
