/* 5장 안량의 군기(여포가 죽은 판). 연출11.js 뒤에 이어 읽는다
   군기가 선다 → 붉은 말이 옆을 지나간다 → 먼지 → 소리가 뚝 끊긴다 → 관우, 안량 → 군기가 넘어간다 → 우리 창이 하나씩 눕는다 */
puff.push((()=>{const e=document.createElement('canvas');e.width=e.height=160;const g=e.getContext('2d');for(let i=0;i<26;i++){const a=rnd(0,6.28),d=rnd(0,38),r=rnd(18,40),x=80+Math.cos(a)*d,y=80+Math.sin(a)*d,G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,'rgba(170,144,119,.2)');G.addColorStop(1,'rgba(170,144,119,0)');g.fillStyle=G;g.fillRect(0,0,160,160)}return e})());
const V5=()=>port()?{wide:[880,400,436],flag:[885,335,360],near:[888,300,270],guan:[610,330,436],yan:[1395,380,436],line:[880,400,436]}:land()?{wide:[836,380,1672],flag:[880,320,900],near:[885,270,620],guan:[560,300,1150],yan:[1330,390,820],line:[836,380,1500]}:{wide:[836,430,1672],flag:[882,330,980],near:[886,290,640],guan:[560,330,1080],yan:[1330,400,800],line:[836,420,1500]};
/* 바탕 소리를 한순간에 끊는다 */
const cutamb=()=>{if(!ac)return;const t=ac.currentTime;for(const k in am){const g=am[k].g.gain;g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.012);if(am[k].on)am[k].s.stop(t+.3);delete am[k]}};
const F5={x:740,y:110,w:440,h:510,k:1.6};
function field5(){const o=world(1672,941);o.a=pic('fld');const c=document.createElement('canvas');c.width=F5.w*F5.k;c.height=F5.h*F5.k;c.style.cssText=`left:${F5.x/16.72}%;top:${F5.y/9.41}%;width:${F5.w/16.72}%;height:${F5.h/9.41}%`;W.e.append(c);const g=c.getContext('2d');
 o.fr=part('men',740,415,440);o.fr.style.transition='none';o.dz=document.createElement('div');o.dz.className='dz';W.e.append(o.dz);o.yn=pic('yan');o.yn.style.opacity=0;
 o.bl=document.createElement('div');o.bl.className='bl dst';wo.append(o.bl);const q=document.createElement('canvas');q.className='fx';wo.append(q);const G=q.getContext('2d');
 o.d=[];o.cl=[];o.wv=1;o.ph=0;o.run=0;o.ang=0;o.sp=Array.from({length:port()?5:8},(_,i)=>({i,u:0,to:0,l:0,lt:0}));let raf,pt=performance.now();
 const flag=dt=>{o.ph+=dt/1000*(1.4+3.2*o.wv);g.setTransform(F5.k,0,0,F5.k,0,0);g.clearRect(0,0,F5.w,F5.h);if(o.gone)return;const I=IM.flag;if(!I.width||I.complete===false)return;
  g.save();g.translate(822-F5.x,446-F5.y+(o.drop||0));g.rotate(o.ang);g.translate(-32,-306);g.drawImage(I,190,0,190,310,0,0,190,310);
  /* 천은 깃대에 묶인 왼쪽은 붙어 있고 오른쪽으로 갈수록 크게 펄럭인다 */
  const n=48,cw=190/n,lag=o.ang>.05?Math.min(1,o.ang*1.4):0;for(let i=0;i<n;i++){const x=i*cw,v=cl((x-32)/118,0,1.3),a=(2.2+4.6*o.wv)*v,dy=Math.sin(o.ph-v*4.4)*a-lag*26*v*v,sq=1+Math.cos(o.ph-v*4.4)*.022*o.wv*v;g.drawImage(I,x,0,cw+.6,310,x,dy,cw+.9,310*sq)}g.restore()};
 const spear=(s,t,w,h,n)=>{const u=s.u*s.u*(3-2*s.u);if(s.u<=0)return;const d=s.l*s.l*(3-2*s.l),x=w*((s.i+.5)/n*1.06-.03),by=h*1.03,tx=lerp(lerp(x,w*.5,.30),lerp(x,w*.5,-.10),d),ty=lerp(h*1.05,h*((port()?.47:land()?.42:.46)+s.i*5%4*.014),u)+Math.sin(t/430+s.i*1.7)*3*(1-d)+d*h*.58,a=Math.atan2(ty-by-d*h*.0,tx-x),L=Math.max(4,Math.hypot(tx-x,ty-by)),H=Math.max(26,w*.021)*(land()?.8:1),tp=Math.min(L,H*6.2);if(ty>h*1.04)return;G.save();G.translate(x,by+d*h*.02);G.rotate(a);G.drawImage(IM.spear,0,0,300,66,0,-H/2,L-tp+1,H);G.drawImage(IM.spear,300,0,464,66,L-tp,-H*.46,tp,H*.92);G.restore()};
 const loop=t=>{if(W!==o)return;raf=requestAnimationFrame(loop);const dt=o.dt=Math.min(50,t-pt);pt=t;const w=innerWidth,h=innerHeight,k=Math.min(1,1280/Math.max(w,h)),X=Math.round(w*k),Y=Math.round(h*k);if(q.width!==X||q.height!==Y){q.width=X;q.height=Y}G.setTransform(k,0,0,k,0,0);G.clearRect(0,0,w,h);
  if(!o.up)flag(dt);
  if(o.run&&Math.random()<dt/1000*15){const y0=(o.y||0)+430*(o.s||1);o.d.push({x:rnd(-.05,1.05)*w,y:o.up?rnd(.45,.95)*h:y0+rnd(0,.42)*h,vx:rnd(-50,70),vy:rnd(-26,-2),r:rnd(.07,.16)*Math.max(w,h),k:rnd(1,1.9),a:0,l:rnd(1500,2900),o:rnd(.35,.7)*o.run,q:rnd(0,6),w:rnd(-.25,.25),c:4})}
  if(o.H)o.H(G,t,w,h);o.d=step(o.d,dt);dusty(o,G,o.d,w,h,'d1');
  for(const c of o.cl){c.a+=dt;c.x+=c.vx*dt/1000;c.y+=c.vy*dt/1000;c.vy+=2100*dt/1000;c.r+=c.w*dt/1000;clod(G,c)}o.cl=o.cl.filter(c=>c.y<h+90&&c.a<2600);
  for(const s of o.sp){s.u=cl(s.u+(s.to-s.u>0?1:-1)*dt/520);s.l=cl(s.l+(s.lt>s.l?dt/760:0));spear(s,t,w,h,o.sp.length)}};
 raf=requestAnimationFrame(loop);o.off=()=>{cancelAnimationFrame(raf);wo.style.translate=wo.style.scale=''};return o}
const dz=(v,ms)=>{const o=W;if(!o)return;o.dz.style.transition=`opacity ${ms}ms`;o.dz.style.opacity=v};

/* 붉은 말이 바로 옆을 스쳐 앞으로 간다. 먼지가 군기 쪽으로 이어진다 */
const near5=(w,h)=>{const s=Math.max(h/1104*1.08,w/1284*.5);return[s,w*(port()?.40:.27)-600*s,h*-.16]};
/* 기다리는 동안은 뛰는 앞다리를 지우고 머리와 목만 쓴다 */
const head5=()=>{if(CA.head5)return CA.head5;const i=IM.horse;if(!i.width||i.complete===false)return null;const e=document.createElement('canvas');e.width=i.width;e.height=i.height;const g=e.getContext('2d');g.drawImage(i,0,0);g.globalCompositeOperation='destination-in';const G=g.createLinearGradient(0,i.height*.53,0,i.height*.62);G.addColorStop(0,'#000');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,0,i.width,i.height);return CA.head5=e};
async function ride(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');amb({drum5:.62,war5:.13,hoof:.55});snd('near',1);await sk.wait(620);if(!ok())return;const t0=performance.now();
if(!sk.on)o.H=(g,t,w,h)=>{const p=(t-t0)/640;if(p>1){o.H=null;return}const[s,xs]=near5(w,h),x=lerp(o.hs?xs:-.75*w-300*s,1.35*w+320*s,o.hs?p**1.5:p),y=h*-.16+Math.sin(p*9)*h*.018;horse(g,x,y,s,1,1,w*.13);if(Math.random()<.9*o.dt/16.7)for(let i=0;i<3;i++)o.cl.push(mkc(x-rnd(0,300)*s,h*rnd(.55,.95),rnd(2,8),rnd(-260,240),rnd(-520,-60)));o.d.push({x:x-240*s,y:h*rnd(.35,.85),vx:rnd(-60,160),vy:rnd(-50,20),r:rnd(.10,.17)*Math.max(w,h),k:1.3,a:0,l:rnd(900,1700),o:.7,q:rnd(0,6),w:.3,c:4})};
setTimeout(()=>{if(ok()&&!sk.on){snd('stomp',.8);buzz([30,60,30]);shake(12,420)}},240);await sk.wait(700);if(!ok())return;o.H=null;
/* 먼지 줄기가 앞으로 멀어진다 */
if(!sk.on)for(let i=0;i<16;i++)setTimeout(()=>{if(W!==o||sk.on)return;const u=i/15,w=innerWidth,h=innerHeight,x1=o.x+836*o.s,y1=o.y+455*o.s,e=1-(1-u)**1.8;o.d.push({x:lerp(w*.72,x1,e)+rnd(-12,12),y:lerp(h*.86,y1,e),vx:rnd(-14,14),vy:rnd(-24,-6),r:lerp(.12,.03,e)*Math.max(w,h),k:1.5,a:0,l:2400,o:.85,q:rnd(0,6),w:.2,c:4})},i*75);
slow(1900,...V5().flag);amb({drum5:.66,war5:.14,hoof:.2});await sk.wait(1250);sk.end();if(!ok())return;if(sk.on)jump(...V5().flag);play('');last=Date.now()+300;f()}
/* 두 번째 칼에 모든 소리가 끊긴다. 군기만 먼지 위에 남아 있다 */
async function still5(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');cutamb();snd('clash2',1);buzz([70]);shake(10,240);o.wv=0;await sk.wait(2100);sk.end();if(!ok())return;play('');last=Date.now()+300;f()}
/* 먼지가 화면을 덮었다 걷히면 관우다 */
async function seen(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');dark(o,1,650);await sk.wait(760);if(!ok())return;o.up=1;o.yn.style.transition='none';o.yn.style.opacity=1;o.run=.3;jump(...V5().guan);dark(o,0,1700);amb({wind:.12});snd('near',.3,.15);await sk.wait(1500);sk.end();if(!ok())return;if(sk.on)dark(o,0,200);play('');last=Date.now()+300;f()}
async function pan5(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');slow(2300,...V5().yan);await sk.wait(2350);sk.end();if(!ok())return;if(sk.on)jump(...V5().yan);play('');last=Date.now()+300;f()}
/* 군기가 넘어간다. 군사들 뒤로 떨어져 안 보이게 된다 */
async function fell(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');amb({});await sk.wait(500);if(!ok())return;snd('crack',.35);o.wv=.35;if(port())slow(1700,960,345,436);const t0=performance.now();o.H=(g,t)=>{const u=cl((t-t0)/1500);o.ang=1.5*u**2.6;o.drop=26*u**6;if(u>=1){o.H=null;const p=performance.now();o.H=(g,t)=>{const v=cl((t-p)/500);o.drop=26+90*v*v;if(v>=1){o.gone=1;o.H=null}}}};
await sk.wait(1000);if(!ok())return;snd('cloth',.8);await sk.wait(430);if(!ok())return;snd('slam',.75);snd('thud',.6,.03);buzz([60]);shake(6,300);{const w=innerWidth,h=innerHeight;for(let i=0;i<12;i++)o.d.push({x:o.x+rnd(830,1120)*o.s,y:o.y+rnd(425,470)*o.s,vx:rnd(-60,60),vy:rnd(-60,-14),r:rnd(.03,.07)*Math.max(w,h),k:1.8,a:0,l:rnd(1500,2600),o:.8,q:rnd(0,6),w:.3,c:4})}
await sk.wait(1000);sk.end();if(!ok())return;if(sk.on){o.H=null;o.gone=1}play('');last=Date.now()+300;f()}

Object.assign(FXD,{
yl(){field5();const o=W;cam(...V5().wide,true);o.run=.18;amb({drum5:.42,war5:.2,wind:.1})},
push5(){if(!W)return;slow(2600,...V5().flag);W.run=.3;amb({drum5:.6,war5:.22});snd('neigh',.22,1.1)},
/* 붉은 말 머리가 왼쪽에서 들어와 숨을 고른다 */
red5(){const o=W;if(!o)return;const t0=performance.now()+350;o.hs=1;snd('near',.45);snd('neigh',.3,.7);o.H=(g,t,w,h)=>{const[s,x1,y]=near5(w,h),u=cl((t-t0)/1100),e=1-(1-u)**3;I=head5();if(I)g.drawImage(I,lerp(x1-.5*w,x1,e)-642*s+Math.sin(t/610)*w*.004,y+Math.sin(t/470)*h*.008+Math.sin(u*9)*(1-u)*h*.02,1284*s,1104*s)};slow(1500,...V5().wide);amb({drum5:.5,war5:.18,hoof:.34})},
graze(){if(!W)return;snd('bolt',.3);snd('silk',.4,.05);buzz(25);shake(7,220)},
part5(){const o=W;if(!o)return;o.run=1;dz(1,2600);slow(3000,...V5().near);amb({drum5:.8,war5:.2,hoof:.42})},
clang5(){if(!W)return;snd('clash1',.95);buzz(35);shake(6,220)},
down5(){const o=W;if(!o)return;dark(o,1,380);amb({wind:.12});setTimeout(()=>{if(W!==o)return;o.up=0;o.yn.style.opacity=0;o.run=.45;o.wv=.12;dz(.8,10);jump(...V5().flag);dark(o,0,900)},430)},
rout5(){const o=W;if(!o)return;o.run=1;dz(1,900);slow(2600,...V5().wide);snd('cheer',.5);amb({hoof:.4,war5:.1,wind:.1})},
ours5(){const o=W;if(!o)return;slow(1500,...V5().line);o.run=.6;for(const s of o.sp)s.to=1;snd('cloth',.4);amb({hoof:.12,wind:.14})},
/* 내 창부터 바깥쪽으로 하나씩 눕는다 */
lay5(){const o=W;if(!o)return;const m=o.sp.length>>1;[...o.sp].sort((a,b)=>Math.abs(a.i-m)-Math.abs(b.i-m)).forEach((s,n)=>setTimeout(()=>{if(W!==o)return;s.lt=1;snd('cloth',.22);snd('thud',n?.22:.34,.62)},n?620+n*330:150));o.run=.35;amb({wind:.16})},
one5(){const o=W;if(!o)return;o.sp[(o.sp.length>>1)-1].lt=1;snd('cloth',.3);snd('thud',.3,.62);o.run=.35;amb({wind:.16})},
rest5(){const o=W;if(!o)return;o.sp.filter(s=>!s.lt).forEach((s,n)=>setTimeout(()=>{if(W!==o)return;s.lt=1;snd('thud',.18,.6)},300+n*260))}});
