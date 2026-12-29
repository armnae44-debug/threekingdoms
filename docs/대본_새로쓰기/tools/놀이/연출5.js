/* 5장 안량의 군기(여포가 죽은 판). 연출11.js 뒤에 이어 읽는다
   군기가 선다 → 관우가 지나가며 먼지가 인다 → 맞붙고 베기까지 한 번에(duel) → 군기가 넘어간다. 화면이 움직이는 곳은 관우가 나갈 때, 맞붙을 때, 끝날 때뿐이다 */
puff.push((()=>{const e=document.createElement('canvas');e.width=e.height=160;const g=e.getContext('2d');for(let i=0;i<26;i++){const a=rnd(0,6.28),d=rnd(0,38),r=rnd(18,40),x=80+Math.cos(a)*d,y=80+Math.sin(a)*d,G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,'rgba(170,144,119,.2)');G.addColorStop(1,'rgba(170,144,119,0)');g.fillStyle=G;g.fillRect(0,0,160,160)}return e})());
const V5=()=>port()?{wide:[880,400,436],flag:[885,335,360],near:[888,300,270],guan:[610,330,436],yan:[1395,380,436],line:[880,400,436]}:land()?{wide:[836,380,1672],flag:[880,320,900],near:[885,270,620],guan:[560,300,1150],yan:[1330,390,820],line:[836,380,1500]}:{wide:[836,430,1672],flag:[882,330,980],near:[886,290,640],guan:[560,330,1080],yan:[1330,400,800],line:[836,420,1500]};
/* 바탕 소리를 한순간에 끊는다 */
const cutamb=()=>{if(!ac)return;const t=ac.currentTime;for(const k in am){const g=am[k].g.gain;g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.012);if(am[k].on)am[k].s.stop(t+.3);delete am[k]}};
const F5={x:740,y:110,w:440,h:510,k:1.6};
function field5(){const o=world(1672,941);o.a=pic('fld');const c=document.createElement('canvas');c.width=F5.w*F5.k;c.height=F5.h*F5.k;c.style.cssText=`left:${F5.x/16.72}%;top:${F5.y/9.41}%;width:${F5.w/16.72}%;height:${F5.h/9.41}%`;W.e.append(c);const g=c.getContext('2d');
 o.fr=part('men',740,415,440);o.fr.style.transition='none';o.dz=document.createElement('div');o.dz.className='dz';W.e.append(o.dz);o.yn=pic('yan');o.yn.style.opacity=0;
 o.bl=document.createElement('div');o.bl.className='bl dst';wo.append(o.bl);const q=document.createElement('canvas');q.className='fx';wo.append(q);const G=q.getContext('2d');
 o.d=[];o.cl=[];o.wv=1;o.ph=0;o.run=0;o.ang=0;let raf,pt=performance.now();
 const flag=dt=>{o.ph+=dt/1000*(1.4+3.2*o.wv);g.setTransform(F5.k,0,0,F5.k,0,0);g.clearRect(0,0,F5.w,F5.h);if(o.gone)return;const I=IM.flag;if(!I.width||I.complete===false)return;
  g.save();g.translate(822-F5.x,446-F5.y+(o.drop||0));g.rotate(o.ang);g.translate(-32,-306);g.drawImage(I,190,0,190,310,0,0,190,310);
  /* 천은 깃대에 묶인 왼쪽은 붙어 있고 오른쪽으로 갈수록 크게 펄럭인다 */
  const n=48,cw=190/n,lag=o.ang>.05?Math.min(1,o.ang*1.4):0;for(let i=0;i<n;i++){const x=i*cw,v=cl((x-32)/118,0,1.3),a=(2.2+4.6*o.wv)*v,dy=Math.sin(o.ph-v*4.4)*a-lag*26*v*v,sq=1+Math.cos(o.ph-v*4.4)*.022*o.wv*v;g.drawImage(I,x,0,cw+.6,310,x,dy,cw+.9,310*sq)}g.restore()};
 const loop=t=>{if(W!==o)return;raf=requestAnimationFrame(loop);const dt=o.dt=Math.min(50,t-pt);pt=t;const w=innerWidth,h=innerHeight,k=Math.min(1,1280/Math.max(w,h)),X=Math.round(w*k),Y=Math.round(h*k);if(q.width!==X||q.height!==Y){q.width=X;q.height=Y}G.setTransform(k,0,0,k,0,0);G.clearRect(0,0,w,h);
  if(!o.up)flag(dt);
  if(o.run&&Math.random()<dt/1000*15){const y0=(o.y||0)+430*(o.s||1);o.d.push({x:rnd(-.05,1.05)*w,y:o.up?rnd(.45,.95)*h:y0+rnd(0,.42)*h,vx:rnd(-50,70),vy:rnd(-26,-2),r:rnd(.07,.16)*Math.max(w,h),k:rnd(1,1.9),a:0,l:rnd(1500,2900),o:rnd(.35,.7)*o.run,q:rnd(0,6),w:rnd(-.25,.25),c:4})}
  if(o.H)o.H(G,t,w,h);o.d=step(o.d,dt);dusty(o,G,o.d,w,h,'d1');
  for(const c of o.cl){c.a+=dt;c.x+=c.vx*dt/1000;c.y+=c.vy*dt/1000;c.vy+=2100*dt/1000;c.r+=c.w*dt/1000;clod(G,c)}o.cl=o.cl.filter(c=>c.y<h+90&&c.a<2600);};
 raf=requestAnimationFrame(loop);o.off=()=>{cancelAnimationFrame(raf);wo.style.translate=wo.style.scale=''};return o}
const dz=(v,ms)=>{const o=W;if(!o)return;o.dz.style.transition=`opacity ${ms}ms`;o.dz.style.opacity=v};

/* 관우가 바로 옆을 지나간다. 말은 안 그리고 발굽 소리와 옆으로 쓸고 가는 먼지만 둔다 */
async function ride(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');amb({drum5:.5,war5:.2,hoof:.5});snd('near',1);await sk.wait(350);if(!ok())return;buzz([30,50,30]);
if(!sk.on)for(let i=0;i<22;i++)setTimeout(()=>{if(W!==o||sk.on)return;const u=i/21,w=innerWidth,h=innerHeight;o.d.push({x:lerp(-.05,.95,u)*w,y:lerp(.95,.55,u)*h+rnd(-.05,.05)*h,vx:rnd(60,200),vy:rnd(-50,-10),r:lerp(.17,.06,u)*Math.max(w,h),k:1.6,a:0,l:rnd(1500,2300),o:.8,q:rnd(0,6),w:.25,c:4})},i*32);
await sk.wait(950);sk.end();if(!ok())return;play('');last=Date.now()+300;f()}
/* 맞붙고, 베고, 안량이 기울 때까지 멈추지 않는다. 두 번째 칼에 모든 소리가 끊긴다 */
async function duel(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');o.run=1;dz(1,900);slow(1300,...V5().near);amb({drum5:.8,war5:.3,hoof:.5});await sk.wait(500);if(!ok())return;snd('clash1',.95);buzz(35);await sk.wait(620);if(!ok())return;
cutamb();snd('clash2',1);buzz([70]);o.wv=0;dark(o,1,170);await sk.wait(300);if(!ok())return;o.up=1;o.yn.style.transition='none';o.yn.style.opacity=1;o.run=.3;jump(...V5().guan);dark(o,0,480);await sk.wait(850);if(!ok())return;slow(1250,...V5().yan);await sk.wait(1300);sk.end();if(!ok())return;if(sk.on){dark(o,0,150);jump(...V5().yan)}amb({wind:.12});play('');last=Date.now()+300;f()}
/* 군기가 넘어간다. 군사들 뒤로 떨어져 안 보이게 된다 */
async function fell(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');amb({});await sk.wait(250);if(!ok())return;snd('crack',.35);o.wv=.35;if(port())slow(1700,960,345,436);const t0=performance.now();o.H=(g,t)=>{const u=cl((t-t0)/1500);o.ang=1.5*u**2.6;o.drop=26*u**6;if(u>=1){o.H=null;const p=performance.now();o.H=(g,t)=>{const v=cl((t-p)/500);o.drop=26+90*v*v;if(v>=1){o.gone=1;o.H=null}}}};
await sk.wait(1000);if(!ok())return;snd('cloth',.8);await sk.wait(430);if(!ok())return;snd('slam',.75);snd('thud',.6,.03);buzz([60]);{const w=innerWidth,h=innerHeight;for(let i=0;i<12;i++)o.d.push({x:o.x+rnd(830,1120)*o.s,y:o.y+rnd(425,470)*o.s,vx:rnd(-60,60),vy:rnd(-60,-14),r:rnd(.03,.07)*Math.max(w,h),k:1.8,a:0,l:rnd(1500,2600),o:.8,q:rnd(0,6),w:.3,c:4})}
await sk.wait(650);sk.end();if(!ok())return;if(sk.on){o.H=null;o.gone=1}play('');last=Date.now()+300;f()}

Object.assign(FXD,{
yl(){field5();const o=W;cam(...V5().wide,true);o.run=.18;amb({drum5:.42,war5:.2,wind:.1})},
push5(){if(!W)return;W.run=.3;amb({drum5:.6,war5:.3});snd('cheer',.4);snd('neigh',.2,1.1)},
red5(){if(!W)return;snd('near',.4);snd('neigh',.25,.5)},
graze(){if(!W)return;snd('bolt',.3);snd('silk',.4,.05);buzz(25)},
down5(){const o=W;if(!o)return;dark(o,1,380);amb({wind:.12});setTimeout(()=>{if(W!==o)return;o.up=0;o.yn.style.opacity=0;o.run=.45;o.wv=.12;dz(.8,10);jump(...V5().flag);dark(o,0,900)},430)},
rout5(){const o=W;if(!o)return;o.run=1;dz(1,900);slow(2600,...V5().wide);amb({hoof:.4,wind:.12})},
/* 여기서부터는 글이 끌고 간다 */
ours5(){const o=W;if(!o)return;o.run=.4;amb({hoof:.1,wind:.16})}});
