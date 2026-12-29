/* 8장: 도랑 옆벽이 무너지고 창이 튀어나온다. 연출6_7.js 뒤에 이어 읽는다 */
const jump=(...c)=>{const o=W;if(!o)return;clearTimeout(o.sl);o.e.style.transition='';cam(...c,true);void o.e.offsetWidth};
const slow=(ms,...c)=>{const o=W;if(!o)return;o.e.classList.remove('j');o.e.style.transition=`transform ${ms}ms cubic-bezier(.45,.05,.3,1)`;cam(...c);clearTimeout(o.sl);o.sl=setTimeout(()=>{if(W===o)o.e.style.transition=''},ms+60)};
const V8=()=>port()?{dig:[205,640,300],fence:[300,330,470],wall:[1135,610,240],hole:[1140,610,240],wide:[1050,430,470],rim:[930,300,400]}:land()?{dig:[430,600,980],fence:[520,330,1150],wall:[1150,640,820],hole:[1150,640,820],wide:[1080,430,1500],rim:[960,300,900]}:{dig:[470,600,1080],fence:[520,330,1250],wall:[1150,650,880],hole:[1150,650,880],wide:[1080,480,1500],rim:[960,320,980]};
const HO=[1150,645],PW=[800,440,720,500];/* 구멍 자리, 굴벽 그림이 놓이는 자리 */
/* 창 하나. 구멍에서 눈앞까지 곧게 온다. 뒤로 갈수록 가늘게, 얇게 썰어 이어 그린다. near 는 창끝 쪽 너비 */
const pike=(g,hx,hy,tx,ty,near,k)=>{const i=IM.pike;if(!i.width||i.complete===false||k<=.02)return;const D=Math.hypot(tx-hx,ty-hy),X=D*k,A=Math.atan2(ty-hy,tx-hx),iw=i.width,ih=i.height,lo=iw*.03,hi=iw*.36;near=Math.min(near,D*.3);g.save();g.translate(hx,hy);g.rotate(A);if(Math.cos(A)<0)g.scale(1,-1);let u=iw;const st=5;
 for(let x=X;x>0;x-=st){const f=.42+.58*cl(x/D,0,1.8),w=near*f,du=st/w*ih;let a=u-du;if(a<lo)a=u=hi;g.drawImage(i,Math.max(0,a),0,Math.min(du+1,iw-a),ih,Math.max(0,x-st),-w/2,st+.8,w);u=a}
 /* 구멍 안쪽은 그늘 */g.globalCompositeOperation='source-over';g.restore()};
function gul(){const o=world(1672,940);o.a=pic('trench');o.b=pic('tunnel');o.b.style.opacity=0;const wg=o.wg=cvs();wg.canvas.style.opacity=0;wg.canvas.style.transition='opacity .9s';IM.gw.decode?IM.gw.decode().then(()=>wg.drawImage(IM.gw,PW[0],PW[1])).catch(()=>{}):wg.drawImage(IM.gw,PW[0],PW[1]);
 o.st8=cvs();o.bl=document.createElement('div');o.bl.className='bl';wo.append(o.bl);const c=document.createElement('canvas');wo.append(c);c.className='fx';const g=c.getContext('2d');o.d=[];o.cl=[];o.sh=[];o.ar=[];o.pk=[];o.nd=1200;let raf,pt=performance.now();
 const P=(x,y)=>[x*o.s+o.x,y*o.s+o.y];o.P8=P;
 const loop=t=>{if(W!==o)return;raf=requestAnimationFrame(loop);const w=innerWidth,h=innerHeight,k=Math.min(1,1400/Math.max(w,h)),X=Math.round(w*k),Y=Math.round(h*k);if(c.width!==X||c.height!==Y){c.width=X;c.height=Y}g.setTransform(k,0,0,k,0,0);const dt=Math.min(50,t-pt);pt=t;g.clearRect(0,0,w,h);
  if(o.dig&&mode!=='ask'&&(o.nd-=dt)<0){o.nd=rnd(1900,2700);o.n8=(o.n8||0)+1;snd(o.n8%2?'dig1':'dig2',o.dig);if(o.wall)trick()}
  if(o.dig&&mode==='ask'&&(o.nd-=dt)<0){o.nd=2100;snd('dig1',o.dig);if(o.wall)trick()}
  if(o.vol8&&(o.na=(o.na||300)-dt)<0){o.na=rnd(500,1300);const x=rnd(.1,.8)*w;o.ar.push({t,d:300,x0:x-.35*w,y0:-20,x1:x+.35*w,y1:h*rnd(.12,.3),f:1});if(Math.random()<.5)snd('pass',.16)}
  o.sh=o.sh.filter(q=>q.a<1500&&q.y<h+420);for(const q of o.sh){q.a+=dt;const e=dt/1000;q.x+=q.vx*e;q.y+=q.vy*e;q.vy+=1500*e;q.r+=q.w*e;q.z+=q.vz*e;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.scale(q.z,q.z);g.drawImage(q.c,-q.c.width/2,-q.c.height/2);g.restore()}
  o.d=step(o.d,dt);dusty(o,g,o.d.filter(p=>!p.f),w,h,'d1');
  for(const p of o.pk){const e=(t-p.t)/p.i,out=p.o?(t-p.o)/220:0;let k=e<0?0:e<1?1-(1-e)**3:1;if(p.big&&e>=0&&!calm){const q=t-p.t;k=q<p.i?1.6*(1-(1-e)**2):q<p.i+90?1.6:1+.6*Math.exp(-(q-p.i-90)/70)}if(p.o)k*=Math.max(0,1-out*out);const j=e>1&&!p.o?Math.sin(t/38)*3*Math.exp(-(t-p.t-p.i)/160)+Math.sin(t/330)*2.5:0,H=P(...HO);p.k=k;pike(g,H[0]+(p.hx||0)*o.s,H[1]+(p.hy||0)*o.s,p.x*w+j,p.y*h+j*.6,p.n*(port()?.5:land()?.6:Math.min(1.25,w/1440))*.8,k)}
  o.pk=o.pk.filter(p=>!p.o||t-p.o<230);
  dusty(o,g,o.d.filter(p=>p.f),w,h,'d2');
  for(const q of o.cl){q.a+=dt;if(q.a<0)continue;q.x+=q.vx*dt/1000;q.y+=q.vy*dt/1000;q.vy+=1900*dt/1000;q.r+=q.w*dt/1000;clod(g,q)}o.cl=o.cl.filter(q=>q.y<h+90&&q.a<2600);
  o.ar=o.ar.filter(a=>{const p=(t-a.t)/a.d;if(p<0)return true;const q=Math.min(1,p),A=u=>[lerp(a.x0,a.x1,u),lerp(a.y0,a.y1,u)],e=A(q),b=A(Math.max(0,q-(a.f?.2:.3)));g.strokeStyle=a.f?'rgba(24,20,18,.75)':'rgba(206,190,170,.85)';g.lineWidth=a.f?2.5:2;g.lineCap='round';g.beginPath();g.moveTo(...b);g.lineTo(...e);g.stroke();if(p>=1){a.g&&a.g();return false}return true})};
 raf=requestAnimationFrame(loop);o.off=()=>{cancelAnimationFrame(raf);wo.style.translate=wo.style.scale=''};return o}
/* 벽에서 흙이 조금씩 흘러내린다. 무너지기 전부터 보인다 */
function trick(n=16){const o=W;if(!o)return;snd('spill',.55,.12);const[x,y]=o.P8(HO[0]+rnd(-60,40),HO[1]-rnd(40,110));for(let i=0;i<n;i++){const q=mkc(x+rnd(-26,26),y+rnd(-14,14),rnd(1.2,4.2),rnd(-40,40),rnd(0,60));q.a=-rnd(0,650);q.c=['#4a3626','#5b4431','#33251a'][i%3];o.cl.push(q)}for(let i=0;i<3;i++)o.d.push({x:x+rnd(-30,30),y:y+rnd(0,50),vx:rnd(-10,10),vy:rnd(10,40),r:rnd(16,34),k:1.6,a:-i*140,l:rnd(900,1600),o:.4,q:rnd(0,6),w:.2,c:1})}
/* 벽 그림을 덩이로 쪼갠다. 처음 볼 때 미리 해 둔다 */
let CH=null;function chunks(){if(CH)return CH;const i=IM.gw;if(!i.width||i.complete===false)return[];const S=[];for(let r=0;r<5;r++)for(let c=0;c<7;c++)S.push([(c+.5+rnd(-.38,.38))*PW[2]/7,(r+.5+rnd(-.38,.38))*PW[3]/5]);const cx=HO[0]-PW[0],cy=HO[1]-PW[1];
 return CH=S.map(([x,y])=>{/* 이웃과의 가운데 선으로 잘라 낸 조각 */let p=[[x-90,y-90],[x+90,y-90],[x+90,y+90],[x-90,y+90]];for(const[a,b]of S){if(a===x&&b===y)continue;const mx=(a+x)/2,my=(b+y)/2,nx=a-x,ny=b-y,q=[];for(let k=0;k<p.length;k++){const A=p[k],B=p[(k+1)%p.length],da=(A[0]-mx)*nx+(A[1]-my)*ny,db=(B[0]-mx)*nx+(B[1]-my)*ny;if(da<=0)q.push(A);if(da*db<0){const u=da/(da-db);q.push([lerp(A[0],B[0],u),lerp(A[1],B[1],u)])}}p=q;if(!p.length)break}if(p.length<3)return null;
 /* 모서리를 울퉁불퉁하게 */const R=[];p.forEach((A,k)=>{const B=p[(k+1)%p.length];for(let u=0;u<5;u++)R.push([lerp(A[0],B[0],u/5)+(u?rnd(-6,6):0),lerp(A[1],B[1],u/5)+(u?rnd(-6,6):0)])});
 const e=document.createElement('canvas');e.width=e.height=190;const g=e.getContext('2d');g.translate(95-x,95-y);g.beginPath();R.forEach((A,k)=>k?g.lineTo(...A):g.moveTo(...A));g.closePath();g.save();g.clip();g.drawImage(i,0,0);g.restore();g.globalCompositeOperation='source-atop';g.lineWidth=7;g.strokeStyle='rgba(12,8,6,.55)';g.stroke();return{e,x,y,d:Math.hypot(x-cx,y-cy),an:Math.atan2(y-cy,x-cx)}}).filter(Boolean)}
function burst(){const o=W;if(!o)return;const w=innerWidth,h=innerHeight,M=Math.max(w,h);o.wall=0;o.dig=0;o.wg.canvas.style.transition='none';o.wg.canvas.style.opacity=0;o.bl.style.transition='opacity .5s';o.bl.style.opacity=.25;
 for(const q of chunks()){const[x,y]=o.P8(PW[0]+q.x,PW[1]+q.y),v=lerp(1150,300,cl(q.d/330))*M/1300;o.sh.push({c:q.e,x,y,z:o.s,vz:rnd(.3,1.5)*cl(1-q.d/420)*o.s*1.6,vx:Math.cos(q.an)*v*rnd(.4,1.1)-90,vy:Math.sin(q.an)*v*.7-rnd(20,260),r:0,w:rnd(-3.4,3.4),a:0})}
 const[X,Y]=o.P8(...HO);for(let i=0;i<70;i++){const an=rnd(0,6.28),v=rnd(160,1300)*M/1300,q=mkc(X+rnd(-60,60),Y+rnd(-60,60),i%9?rnd(1.5,6):rnd(8,17),Math.cos(an)*v,Math.sin(an)*v-160);q.c=['#33261c','#3d2d21','#281d15','#1c140f'][i%4];o.cl.push(q)}
 for(let i=0;i<20;i++){const an=rnd(0,6.28),v=rnd(40,420);o.d.push({x:X+rnd(-90,90)*o.s,y:Y+rnd(-70,90)*o.s,vx:Math.cos(an)*v,vy:Math.sin(an)*v*.6,r:rnd(.05,.12)*M,k:rnd(1.1,2),a:-rnd(0,90),l:rnd(900,2300),o:i%4?rnd(.5,.85):rnd(.07,.14),q:rnd(0,6),w:rnd(-.4,.4),c:i%4?3:1,f:i%3===0})}
 snd('cave',1.5);snd('slam',.45);shake(24,620);buzz([70,30,50])}
const jab=(x,y,n,i=120,hx=0,hy=0)=>{const o=W;if(!o)return;const p={t:performance.now(),i,x,y,n,hx,hy};o.pk.push(p);return p};
const pull=()=>{const o=W;if(o)o.pk.forEach(p=>p.o=p.o||performance.now())};
/* 삽을 넘겨받으려는 순간 옆벽이 터진다. 누르고 창이 나올 때까지 0.8초 */
function take(f,r){const o=W;if(!o)return f();o.vol8=0;ask([['삽을 넘겨받는다',async()=>{play('hit');const sk=sk8(),ok=()=>r===run&&W===o;put('','');$('tx').className='';amb({});o.dig=0;await sk.wait(330);if(!ok())return;burst();await sk.wait(210);if(!ok())return;snd('pass',.8);snd('bolt',.5,.05);o.p1=jab(...(port()?[.13,.66,190]:land()?[.20,.60,170]:[.17,.63,205]),95);if(o.p1)o.p1.big=1;shake(14,260);buzz(40);await sk.wait(950);sk.end();if(!ok())return;play('');amb({wind:.16});last=Date.now()+350;f()}]])}
const sk8=skipper;
/* 화살이 둑 위에서 굴 입구로 쏟아진다 */
async function rain8(n,f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');pull();jump(...V8().wide);o.bl.style.opacity=0;await sk.wait(260);if(!ok())return;for(let i=0;i<3;i++)snd('bow',.8,i*.05);const t0=performance.now(),g=o.st8;for(let i=0;i<n;i++){const fr=[[815,250],[985,300],[1090,285],[1165,275],[640,330]][i%5],a=[HO[0]+rnd(-120,80),HO[1]+rnd(-55,120)],A=o.P8(fr[0]+rnd(-14,14),fr[1]),B=o.P8(...a);o.ar.push({t:t0+rnd(0,70)+(i/5|0)*rnd(110,170),d:rnd(150,210),x0:A[0],y0:A[1],x1:B[0],y1:B[1],g(){const an=Math.atan2(a[1]-fr[1],a[0]-fr[0]),l=rnd(26,38);g.save();g.translate(...a);g.rotate(an+rnd(-.12,.12));g.lineCap='round';g.strokeStyle='#17110d';g.lineWidth=3.4;g.beginPath();g.moveTo(0,0);g.lineTo(-l,0);g.stroke();g.strokeStyle='#6a5c4e';g.lineWidth=1;g.beginPath();g.moveTo(-2,-.6);g.lineTo(-l,-.6);g.stroke();g.fillStyle='#6f6458';g.beginPath();g.moveTo(-l+9,0);g.lineTo(-l,-4);g.lineTo(-l-3,-4);g.lineTo(-l+1,0);g.lineTo(-l-3,4);g.lineTo(-l,4);g.fill();g.restore();if(i%2===0)snd('thud',rnd(.3,.6));o.d.push({x:B[0],y:B[1],vx:rnd(-30,30),vy:-30,r:rnd(10,22),k:1.6,a:0,l:700,o:.5,q:0,w:.3,c:1})}})}
await sk.wait(1050);sk.end();if(!ok())return;play('');last=Date.now()+250;f()}
Object.assign(FXD,{
gul(){const o=gul();cam(...V8().dig,true);o.dig=.6;amb({wind:.2});setTimeout(()=>{if(W===o)chunks()},900)},
/* 목책 위 고함 */
alarm(){const o=W;if(!o)return;slow(1500,...V8().fence);o.dig=0;snd('cheer',.42,.15);amb({wind:.12})},
war(){const o=W;if(!o)return;o.vol8=1;snd('slam',.2,.3);snd('slam',.16,.9)},
/* 다시 도랑 안. 옆벽 바로 앞이다 */
wall(){const o=W;if(!o)return;o.vol8=1;o.b.style.opacity=1;o.wg.canvas.style.opacity=1;o.bl.style.opacity=.78;jump(...V8().wall);o.wall=1;o.dig=.95;o.nd=700},
rip(){const o=W;if(!o)return;pull();setTimeout(()=>{if(W!==o)return;jab(...(port()?[.92,.52,120]:[.80,.36,130]),95,-20,20);snd('pass',.6);snd('silk',.75,.05);snd('cloth',.5,.04);shake(9,240);buzz(25)},240)},
helm(){pull();if(W){const c=V8().hole;slow(1100,c[0],c[1]-6,c[2]*.86)}trick(22);snd('slam',.32,.1);snd('bolt',.3,.18)},
next8(){const o=W;if(!o)return;slow(260,...V8().hole);snd('stomp',.55);trick(26);shake(7,300);setTimeout(()=>{if(W!==o)return;jab(...(port()?[.74,.67,135]:[.36,.70,150]),95,30,10);snd('pass',.6);shake(8,200)},620)},
bows(){const o=W;if(!o)return;pull();o.bl.style.opacity=0;slow(1300,...V8().rim);snd('cloth',.4,.5);snd('crack',.12,.7);amb({wind:.1})},
hole(){const o=W;if(!o)return;o.bl.style.opacity=.35;slow(700,...V8().hole)},
shield(){const o=W;if(!o)return;snd('stomp',.5);snd('slam',.4,.12);setTimeout(()=>{if(W!==o)return;jab(...(port()?[.88,.62,125]:[.70,.64,145]),90,0,20);snd('rail',.35);snd('slam',.45);shake(12,260);buzz(30);setTimeout(pull,420)},480)},
crowd8(){trick(20);snd('slam',.25,.1);snd('slam',.2,.5)},
clash(){const o=W;if(!o)return;[0,650,1250].forEach((m,i)=>setTimeout(()=>{if(W!==o)return;jab(...[[.72,.60,125],[.24,.58,120],[.80,.46,130]][i],90,i*14-14,10);setTimeout(pull,240);snd('slam',.4);shake(6,180)},m+150))},
climb(){const o=W;if(!o)return;pull();o.bl.style.opacity=0;slow(1700,...V8().rim);snd('drag',.4,.2);snd('dirt1',.4,.7);snd('cloth',.4,1.1)},
leg(){const o=W;if(!o)return;snd('thud',.85);shake(8,220);buzz(40)}});
