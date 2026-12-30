/* 11장 관우의 비단, 11장 장합의 깃발, 6장 수레 뒤 반격. 연출6_7.js 뒤에 이어 읽는다 */
/* 그림 한 조각을 큰 그림 위 제자리에 놓는다 */
const part=(k,x,y,w)=>{const i=pic(k);i.style.cssText=`left:${x/W.w*100}%;top:${y/W.h*100}%;width:${w/W.w*100}%;height:auto;transition:opacity .9s,transform 1.5s cubic-bezier(.2,.6,.3,1)`;return i};
/* 느린 카메라. 끝나면 원래 빠르기로 */
const slow=(ms,...c)=>{const o=W;if(!o)return;o.e.style.transition=`transform ${ms}ms cubic-bezier(.45,.05,.3,1)`;cam(...c);clearTimeout(o.sl);o.sl=setTimeout(()=>{if(W===o)o.e.style.transition=''},ms+60)};
/* 바로 바꾸는 카메라. 느린 카메라가 남아 있으면 끊는다 */
const jump=(...c)=>{const o=W;if(!o)return;clearTimeout(o.sl);o.e.style.transition='';cam(...c,true);void o.e.offsetWidth};
const dark=(o,on,ms=500)=>{o.bl.style.transition=`opacity ${ms}ms`;o.bl.style.opacity=on};

/* 건너뛸 수 있다는 말은 게임을 켠 뒤 처음 한 번만 작게 띄운다 */
const sk0=skipper;skipper=()=>{const o=sk0();let n=1;try{n=!sessionStorage.sk11;sessionStorage.sk11=1}catch(e){}if(n){const e=document.createElement('div');e.id='skn';e.textContent='화면을 누르면 건너뜁니다';document.body.append(e);setTimeout(()=>e.classList.add('on'),500);setTimeout(()=>e.classList.remove('on'),3000);setTimeout(()=>e.remove(),3700);const end=o.end;o.end=(...a)=>{e.remove();return end&&end.apply(o,a)}}return o};

/* ---- 11장: 관우가 칼로 비단을 받는다 ---- */
const G=()=>port()?{gate:[430,330,760],face:[1195,215,430],hand:[985,440,520],silk:[665,540,430],serv:[470,570,434],eye:[1195,170,250]}:land()?{gate:[640,300,1200],face:[1180,200,820],hand:[950,440,860],silk:[700,520,860],serv:[600,520,1150],eye:[1185,165,640]}:{gate:[600,360,1180],face:[1180,235,860],hand:[960,440,860],silk:[690,545,800],serv:[590,560,1080],eye:[1185,190,600]};
function silk(){const o=world(1672,940);o.g=pic('gatebg');o.j=part('jong',0,410,580);o.k=part('guan',460,0,1212);o.j.style.opacity=o.k.style.opacity=0;o.j.style.transform='translateX(-9%)';o.bl=document.createElement('div');o.bl.className='bl';wo.append(o.bl);cam(...G().gate,true);return o}
/* 얼굴에서 칼자루를 따라 비단까지 한 번에 내려온다. 주변 소리는 먼저 끊긴다 */
async function blade(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');amb({});dark(o,1,420);await sk.wait(520);if(!ok())return;o.k.style.transition='none';o.k.style.opacity=1;jump(...G().face);dark(o,0,700);await sk.wait(950);if(!ok())return;
snd('cloth',.3);if(!sk.on)slow(1700,...G().hand);await sk.wait(1500);if(!ok())return;if(!sk.on)slow(1500,...G().silk);await sk.wait(1150);if(!ok())return;if(sk.on)jump(...G().silk);snd('silk',.5);snd('cloth',.35,.05);await sk.wait(480);sk.end();if(!ok())return;play('');last=Date.now()+300;f()}

/* 종자가 손을 뻗는 데까지만 보여 주고 관우에게 올라간다. 비단이 칼에 남아 있는 그림을 '받아 갔다'는 글과 같이 두지 않는다 */
async function take(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');o.j.style.opacity=1;o.j.style.transform='';slow(1300,...G().serv);snd('cloth',.35,.25);await sk.wait(1500);if(!ok())return;snd('silk',.3);dark(o,1,350);await sk.wait(420);if(!ok())return;jump(...G().eye);o.j.style.opacity=0;dark(o,0,600);await sk.wait(500);sk.end();if(!ok())return;play('');last=Date.now()+300;f()}

/* ---- 11장: 장합의 깃발 ---- */
const Z={x:90,y:90,w:640,h:330,k:1.7};
const V11=()=>port()?{wide:[836,470,900],tail:[420,300,430],go:[540,330,430],flag:[430,300,430],bed:[905,430,300]}:land()?{wide:[836,400,1672],tail:[430,270,960],go:[515,295,800],flag:[445,262,760],bed:[880,430,620]}:{wide:[836,470,1672],tail:[450,300,1040],go:[530,315,780],flag:[450,280,720],bed:[890,440,640]};
const man=y=>Math.max(3,(y-130)*.3);
function line11(){const o=world(1672,940);pic('line');const c=document.createElement('canvas');c.width=Z.w*Z.k;c.height=Z.h*Z.k;c.style.cssText=`left:${Z.x/16.72}%;top:${Z.y/9.4}%;width:${Z.w/16.72}%;height:${Z.h/9.4}%`;W.e.append(c);const g=c.getContext('2d');
 const glow=(()=>{const e=document.createElement('canvas');e.width=e.height=64;const q=e.getContext('2d'),G=q.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,'rgba(255,214,150,1)');G.addColorStop(.12,'rgba(255,160,74,.9)');G.addColorStop(.35,'rgba(214,92,30,.28)');G.addColorStop(1,'rgba(160,60,20,0)');q.fillStyle=G;q.fillRect(0,0,64,64);return e})();
 /* 기병: 0 멀리서 따라온다 / 1 달려든다 / 2 창 앞에서 서쪽으로 맴돈다 */
 const R=o.R=Array.from({length:8},(_,i)=>({i,u:0,st:0,x:168+i*7.5,y:134+i*1.6,q:i*.413,torch:i%2===0||i===5,sp:rnd(.85,1.15),d:rnd(0,500)}));
 const S11=o.S11=Array.from({length:7},(_,i)=>({i,x:0,y:0,w:0,low:0}));o.F={u:0,go:0};o.ar=[];o.t0=performance.now();
 const path=u=>{const P=[[612,386],[548,346],[480,303],[428,268]],n=P.length-1,k=Math.min(n-1,Math.floor(u*n)),v=u*n-k;return[lerp(P[k][0],P[k+1][0],v),lerp(P[k][1],P[k+1][1],v)]};
 const seat=i=>[lerp(364,442,i/6),lerp(222,312,i/6)];
 const torch=(x,y,s,al,t,p)=>{const f=1+.16*Math.sin(t/70+p*9)+.1*Math.sin(t/31+p*5),r=s*2.6*f;g.globalAlpha=al;g.globalCompositeOperation='lighter';g.drawImage(glow,x-r,y-r,r*2,r*2);g.globalCompositeOperation='source-over';g.fillStyle='rgba(255,222,170,'+al+')';g.beginPath();g.ellipse(x,y,s*.13,s*.3*f,0,0,7);g.fill();g.globalAlpha=1};
 const sprite=(k,x,y,h,dir,rot,al)=>{const i=IM[k];if(!i.width||i.complete===false)return;const w=i.width*h/i.height;g.save();g.translate(x,y);g.scale(dir,1);g.rotate(rot||0);g.globalAlpha=al==null?1:al;g.drawImage(i,-w/2,-h,w,h);g.restore();g.globalAlpha=1};
 const guy=(n,x,y,h,al)=>{const i=IM.spm;if(!i.width||i.complete===false)return;g.globalAlpha=al;g.drawImage(i,n*100,0,100,150,x-h/3,y-h,h/1.5,h);g.globalAlpha=1};
 const flag=(x,y,h,t)=>{const H=h*2.35,i=IM.zflag,fw=h*.86,fh=h*1.08;g.strokeStyle='#1d1611';g.lineWidth=Math.max(1,h*.055);g.beginPath();g.moveTo(x,y-h*.3);g.lineTo(x-h*.05,y-H);g.stroke();const n=14;for(let k=0;k<n;k++){const v=k/n,dy=Math.sin(t/230-v*4.2)*h*.09*v,sx=x-h*.05+v*fw;g.drawImage(i,v*i.width,0,i.width/n+1,i.height,sx,y-H+h*.06+dy+v*h*.07,fw/n+.6,fh)}};
 let raf,pt=o.t0;const loop=t=>{if(W!==o)return;raf=requestAnimationFrame(loop);const dt=Math.min(50,t-pt);pt=t;g.setTransform(Z.k,0,0,Z.k,-Z.x*Z.k,-Z.y*Z.k);g.clearRect(Z.x,Z.y,Z.w,Z.h);const L=[];
  for(const r of R){const px=r.x;
   if(o.st>=1&&!r.dn){r.d-=dt;if(r.d<0){const a=t/1700+r.q*1.9,hold=o.st>=2,cx=hold?276:312,cy=hold?212:222,S=o.still,tx=S?218+(r.i%4)*27+(r.i>3?11:0):cx+Math.cos(a)*(hold?58:46),ty=S?190+(r.i%4)*7+(r.i>3?17:0):cy+Math.sin(a)*(hold?24:20)+(r.i%3)*4-4,far=Math.hypot(tx-r.x,ty-r.y),v=Math.min(far,(man(r.y)*1.35*.085*dt/16.7*2.1+.25)*r.sp);if(r.hit){const e=[364,240],q=Math.hypot(e[0]-r.x,e[1]-r.y);if(q<4){r.dn=t;r.fx=r.x;r.fy=r.y;snd('neigh',.4);snd('slam',.32,.18)}else{r.x+=(e[0]-r.x)/q*Math.min(q,2.1*dt/16.7);r.y+=(e[1]-r.y)/q*Math.min(q,2.1*dt/16.7)}}else if(far>.01){r.x+=(tx-r.x)/far*v;r.y+=(ty-r.y)/far*v}}}else if(!o.st){r.x+=dt*.00042*r.sp;r.y+=dt*.00012}
   const go=Math.abs(r.x-px)>.02;if(go)r.dir=r.x>px?1:-1;else if(o.still)r.dir=1;const h=man(r.y)*1.5;L.push([r.y,()=>{const bob=r.dn||o.still&&!go?0:Math.abs(Math.sin(t/95+r.q))*h*.07*(o.st?1:.4),k=r.dn?Math.min(1,(t-r.dn)/420):0;sprite('rider',r.x,r.y-bob+k*h*.12,h,r.dir||1,k*1.25,h<9?.75:1);if(r.torch||r.dn){const al=r.dn?Math.max(0,1-(t-r.dn)/1500):1;if(al>0)torch(r.x+(r.dir||1)*h*.05+k*h*.5,lerp(r.y-h*1.12-bob,r.y,k),Math.max(2.6,h*.2),al,t,r.i)}}])}
  if(o.F.go&&o.F.u<1)o.F.u=Math.min(1,o.F.u+dt/(o.F.ms||3600));const[fx1,fy1]=path(o.F.u<.5?2*o.F.u*o.F.u:1-2*(1-o.F.u)**2),mv=o.F.go&&o.F.u<1;
  if(o.F.on)L.push([fy1+2,()=>{const h=man(fy1),b=mv?Math.abs(Math.sin(t/140))*h*.05:0;flag(fx1,fy1-b,h,t);guy(1,fx1+h*.06,fy1-b,h,1)}]);
  if(o.F.go)for(const s of S11){const e=Math.max(0,Math.min(1,(o.F.u-.22-s.i*.02)/.62)),q=e*e*(3-2*e),a=path(Math.min(1,Math.max(0,(o.F.u<.5?2*o.F.u*o.F.u:1-2*(1-o.F.u)**2)-.02-s.i*.02))),z=seat(s.i),x=lerp(a[0]-14-(s.i%3)*13,z[0],q),y=lerp(a[1]+4+(s.i%2)*8,z[1],q),h=man(y);if(q>.98)s.low=Math.min(1,s.low+dt/420);L.push([y,()=>{const b=q<.98?Math.abs(Math.sin(t/120+s.i))*h*.06:0;guy(s.i%3,x,y-b,h,Math.min(1,o.F.u*9));g.strokeStyle='rgba(20,15,12,.95)';g.lineWidth=Math.max(.9,h*.04);const an=lerp(-1.35,-.16,s.low),l=h*1.7;g.beginPath();g.moveTo(x+Math.cos(an)*l*.3,y-b-h*.5-Math.sin(an)*l*.3*.6);g.lineTo(x-Math.cos(an)*l,y-b-h*.5+Math.sin(an)*l);g.stroke();g.lineWidth=Math.max(.6,h*.03);g.strokeStyle='rgba(188,168,146,.6)';g.beginPath();g.moveTo(x-Math.cos(an)*l*.9,y-b-h*.5+Math.sin(an)*l*.9);g.lineTo(x-Math.cos(an)*l*1.04,y-b-h*.5+Math.sin(an)*l*1.04);g.stroke()}])}
  L.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());
  if(o.st&&Math.random()<dt/(o.calm?2600:900)){const r=R[Math.random()*8|0];if(!r.dn&&r.x>250)o.ar.push({t,x0:r.x,y0:r.y-man(r.y),x1:rnd(395,470),y1:rnd(215,262)})}
  o.ar=o.ar.filter(a=>t-a.t<520);for(const a of o.ar){const P=u=>[lerp(a.x0,a.x1,u),lerp(a.y0,a.y1,u)-Math.sin(Math.PI*u)*26],u=(t-a.t)/520,e=P(u),b=P(Math.max(0,u-.09));g.strokeStyle='rgba(214,200,182,.75)';g.lineWidth=.9;g.beginPath();g.moveTo(...b);g.lineTo(...e);g.stroke()}};
 o.st=0;raf=requestAnimationFrame(loop);o.off=()=>cancelAnimationFrame(raf);cam(...V11().wide,true);return o}

/* ---- 6장: 수레 뒤에서 기다리다 ---- */
const V6=()=>port()?{cart:[900,560,620],near:[1020,600,480],chg:[760,420,760],chg2:[745,330,560]}:{cart:[860,500,1500],near:[960,560,1180],chg:[860,500,1660],chg2:[850,400,1360]};
function cart(){const o=world(1672,941);o.a=pic('cart');o.b=pic('charge');o.b.style.opacity=0;const v=document.createElement('canvas');v.className='fx';v.style.cssText='pointer-events:none;transition:opacity .28s';wo.append(v);o.cover=v;const fg=v.getContext('2d');const c=document.createElement('canvas');wo.append(c);c.className='fx';const g=c.getContext('2d');o.d=[];o.cl=[];let raf,pt=performance.now();
 const loop=t=>{if(W!==o)return;raf=requestAnimationFrame(loop);const w=innerWidth,h=innerHeight,k=Math.min(1,1280/Math.max(w,h)),X=Math.round(w*k),Y=Math.round(h*k);if(c.width!==X||c.height!==Y){c.width=X;c.height=Y}
  /* 앞을 가린 방패: 뒤 그림만 움직이고 이것은 그대로 있다 */
  if(IM.shield&&IM.shield.width&&(v.width!==X||v.height!==Y)){v.width=X;v.height=Y;fg.setTransform(k,0,0,k,0,0);const z=h/940;fg.drawImage(IM.shield,port()?-105*z:0,500*z,540*z,440*z)}
  g.setTransform(k,0,0,k,0,0);const dt=o.dt=Math.min(50,t-pt);pt=t;g.clearRect(0,0,w,h);
  if(o.run&&Math.random()<dt/1000*16)o.d.push({x:rnd(-.05,1.05)*w,y:rnd(.34,.86)*h,vx:rnd(-70,70),vy:rnd(-70,-10),r:rnd(.07,.16)*Math.max(w,h),k:rnd(1,1.9),a:0,l:rnd(1100,2300),o:rnd(.3,.6)*o.run,q:rnd(0,6),w:rnd(-.3,.3),c:Math.random()*3|0});
  o.low=cl((o.low||0)+(o.lw?dt/380:-dt/300));if(o.low>0){const n=port()?5:8;for(let i=0;i<n;i++){const u=o.low,s=u*u*(3-2*u),x=w*((i+.5)/n*1.06-.03),j=i%3-1,by=h*1.02,tx=lerp(x+j*12,lerp(x,w*.5,.26)+j*10,s),ty=lerp(h*(1.02-.1*u),h*(port()?.45:.47)+i*5%4*h*.014,s)+Math.sin(t/420+i*1.7)*3,a=Math.atan2(ty-by,tx-x),L=Math.max(4,Math.hypot(tx-x,ty-by)),H=Math.max(26,w*.021)*(land()?.8:1),tp=Math.min(L,H*6.2);g.save();g.translate(x,by);g.rotate(a);g.drawImage(IM.spear,0,0,300,66,0,-H/2,L-tp+1,H);g.drawImage(IM.spear,300,0,464,66,L-tp,-H*.46,tp,H*.92);g.restore()}}
  if(o.H)o.H(g,t,w,h);o.d=step(o.d,dt);dusty(o,g,o.d,w,h,'d1');
  for(const q of o.cl){q.a+=dt;q.x+=q.vx*dt/1000;q.y+=q.vy*dt/1000;q.vy+=2100*dt/1000;q.r+=q.w*dt/1000;clod(g,q)}o.cl=o.cl.filter(q=>q.y<h+90&&q.a<2600);
  if(o.ar){const u=(t-o.ar)/260;if(u>1)o.ar=0;else if(u>0){const P=v=>[lerp(w*.40,w*.86,v**2.2),lerp(h*.30,h*.42,v)-Math.sin(Math.PI*v)*h*.06],e=P(u),b=P(Math.max(0,u-.16));g.strokeStyle='rgba(30,23,18,.92)';g.lineCap='round';g.lineWidth=lerp(1,13,u**3);g.beginPath();g.moveTo(...b);g.lineTo(...e);g.stroke()}}
  if(o.bk>0){g.fillStyle=`rgba(8,6,5,${o.bk})`;g.fillRect(0,0,w,h);o.bk-=dt/(o.bd||420)}};raf=requestAnimationFrame(loop);o.off=()=>{cancelAnimationFrame(raf);wo.style.translate=wo.style.scale=''};return o}

/* 화살 하나가 귀 옆 방패에 박힌다 */
async function shaft(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');snd('bow',.3);await sk.wait(260);if(!ok())return;o.ar=performance.now();await sk.wait(250);if(!ok())return;snd('thud',.62);snd('bolt',.27,.01);buzz([45]);shake(7,260);o.bk=.8;o.bd=230;const w=innerWidth,h=innerHeight;for(let i=0;i<16;i++)o.cl.push({...mkc(w*.86,h*.42,rnd(1.5,5),rnd(-900,-80),rnd(-620,120)),c:['#5a4634','#70583f','#3a2c20'][i%3]});await sk.wait(560);sk.end();if(!ok())return;play('');last=Date.now()+250;f()}
/* 아군 기병이 머리 위로 뛰어넘어 비탈을 쏟아져 내려간다 */
async function pour(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');o.bk=0;o.lw=0;amb({hoof:.75});snd('near',.95);cam(...V6().near);
await sk.wait(420);if(!ok())return;const t0=performance.now(),J=[[0,.9,-.26],[.36,1.15,-.44]];snd('near',.8,.3);snd('neigh',.35,.5);
if(!sk.on)o.H=(g,t,w,h)=>{const u=(t-t0)/1000;g.fillStyle=`rgba(9,7,6,${.34*Math.min(1,u*4)})`;g.fillRect(0,0,w,h);for(const[d,k,yy]of J){const p=(u-d)/.66;if(p<0||p>1)continue;const s=Math.max(h/1104*k,w/1284*.42*k),x=lerp(-.6*w-280*s,1.55*w+280*s,p),y=h*(yy-.10*Math.sin(Math.PI*p));horse(g,x,y,s,1,1,w*.12);if(Math.random()<.9*o.dt/16.7)for(let i=0;i<3;i++)o.cl.push(mkc(x-rnd(0,260)*s,h*rnd(.05,.42),rnd(2,9),rnd(-120,420),rnd(-60,260)));if(Math.random()<.3*o.dt/16.7)o.d.push({x:x-220*s,y:h*rnd(.2,.6),vx:rnd(-60,160),vy:rnd(-40,60),r:rnd(.1,.18)*Math.max(w,h),k:1.2,a:0,l:rnd(500,900),o:.5,q:rnd(0,6),w:.3,c:Math.random()<.6?3:1})}};
for(const m of[200,560])setTimeout(()=>{if(ok()&&!sk.on){snd('stomp',.6);buzz(25)}},m);
await sk.wait(1020);if(!ok())return;o.H=null;o.bk=1;o.bd=520;o.b.style.transition='none';o.b.style.opacity=1;if(o.cover)o.cover.style.opacity=0;o.run=.8;jump(...V6().chg);slow(5200,...V6().chg2);amb({hoof:.62,wind:.12});snd('cheer',.55);shake(5,1300);await sk.wait(1300);sk.end();if(!ok())return;play('');last=Date.now()+300;f()}

Object.assign(FXD,{
silk(){silk();amb({wind:.22})},
/* 칼자루에 손이 가는 소리. 화면은 관우 상반신에 그대로 둔다 */
hilt(){if(!W)return;amb({});snd('cloth',.4);snd('bolt',.42,.22);buzz(20)},
back(){amb({wind:.2})},
cao(){const o=W;if(!o)return;o.k.style.transition=o.j.style.transition='opacity .5s';o.k.style.opacity=o.j.style.opacity=0;jump(...G().gate)},
line(){line11();amb({wind:.26})},
charge(){const o=W;if(!o)return;o.st=1;slow(2600,...V11().tail);amb({wind:.14,hoof:.2});snd('neigh',.18,.7)},
shy(){const o=W;if(!o)return;const r=o.R[0];r.d=900;r.dir=-1;r.x-=8;snd('bow',.3);snd('bow',.26,.12);snd('bow',.24,.2);snd('neigh',.3,.7)},
below(){vg.className='on';const o=W;if(o)o.calm=1;amb({wind:.16,hoof:.1})},
turn11(){const o=W;if(!o)return;vg.className='';o.calm=0;o.F.on=1;slow(1700,...V11().go);amb({wind:.12,hoof:.22})},
hold11(){const o=W;if(!o)return;o.F.on=o.F.go=1;o.F.u=1;o.st=2;o.R[2].hit=1;setTimeout(()=>{if(W===o)o.still=1},2600)},
foot(){const o=W;if(!o)return;o.still=o.calm=1;slow(2200,...V11().bed);amb({wind:.14,hoof:.05});snd('bow',.12,.5);snd('cloth',.35,1.1);snd('bow',.1,1.8)},
/* 조조가 다시 내다볼 때 창병도 다시 보인다 */
again(){const o=W;if(!o)return;o.calm=0;slow(1800,...V11().flag);amb({wind:.16,hoof:.16});snd('neigh',.2,.9)},
cart(){cart();cam(...V6().cart,true);amb({hoof:.2,wind:.15});W.run=.12},
nearer(){const o=W;if(!o)return;cam(...V6().near);o.run=.35;amb({hoof:.45,wind:.1})},
low6(){const o=W;if(!o)return;o.lw=1;o.run=.6;snd('cloth',.45);snd('bolt',.2,.12);amb({hoof:.6,wind:.1})},
blow(){const o=W;if(o){o.run=.75;o.fg=(o.fg||0)+1;const c=V6().near;cam(c[0]-40*o.fg,c[1]+14*o.fg,c[2]*(1-.07*o.fg))}shake(9,200);snd('thud',.6);snd('slam',.3,.02);buzz(20)},
/* 다음 칼은 흘려냈으니 소리만 난다 */
blow2(){if(!W)return;snd('slam',.3);snd('thud',.3,.03);buzz(15)},
rain(){const o=W;if(!o)return;for(let i=0;i<34;i++)setTimeout(()=>{if(W===o)o.cl.push(mkc(rnd(0,1)*innerWidth,-10,rnd(2,8),rnd(-80,160),rnd(80,420)))},i*26);for(let i=0;i<6;i++)snd('thud',rnd(.14,.3),i*.13+.05)}});
/* 깃발이 군사들을 거슬러 꼬리로 간다. 누르면 바로 다 간 모습이 된다 */
async function goes(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');await sk.wait(500);if(!ok())return;o.F.go=1;snd('cloth',.3);slow(3500,...V11().flag);await sk.wait(3750);sk.end();if(!ok())return;if(sk.on)o.F.u=1;play('');last=Date.now()+300;f()}
