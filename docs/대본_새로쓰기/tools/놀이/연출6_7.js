/* 6장 말발굽과 7장 망루가 같이 쓰는 것. 놀이.py 가 읽는다. 렉이 심했던 곳이라 그림은 미리 겹쳐 두고, 화면 전체 흐림은 쓰지 않는다 */
const wo=document.createElement('div');wo.id='wo';wo.hidden=true;$('sh').before(wo);const vg=document.createElement('div');vg.id='vg';$('sh').after(vg);
const gg=document.createElement('div');gg.id='gg';vg.after(gg);
let W=null;const wait=ms=>new Promise(r=>setTimeout(r,ms)),lerp=(a,b,t)=>a+(b-a)*t,buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const land=()=>innerHeight<=500&&innerWidth>innerHeight,port=()=>innerWidth<innerHeight;
function world(w,h){wo.innerHTML='<div class="w"></div>';const e=wo.firstChild;e.style.width=w+'px';e.style.height=h+'px';W={e,w,h};wo.hidden=false;void wo.offsetWidth;wo.classList.add('on');clearTimeout(world.t);world.t=setTimeout(()=>W&&st.classList.add('wn'),750);return W}
function unworld(){if(SK){SK.end();SK=null}vg.className='';gg.innerHTML='';if(!W)return;const o=W;W=null;o.off&&o.off();clearTimeout(world.t);st.classList.remove('wn');wo.classList.remove('on','aim');setTimeout(()=>{if(!W){wo.hidden=true;wo.innerHTML=''}},720)}
/* 화면 가운데에 놓을 그림 속 자리(cx,cy)와 보여 줄 너비 vw. 글 칸에 가리지 않게 위쪽에 맞춘다 */
function cam(cx,cy,vw,jump){if(!W)return;const o=W;o.c=[cx,cy,vw];const H=innerHeight,Z=innerWidth,s=Math.max(Z/vw,Z/o.w,H/o.h),mid=H*(port()?.36:land()?.34:.40);let x=Z/2-cx*s,y=mid-cy*s;x=Math.min(0,Math.max(Z-o.w*s,x));y=Math.min(0,Math.max(H-o.h*s,y));o.e.classList.toggle('j',!!jump);o.e.style.transform=`translate(${x}px,${y}px) scale(${s})`;o.s=s;o.x=x;o.y=y}
addEventListener('resize',()=>{if(W&&W.c)cam(...W.c,true)});
const pic=(k,c='')=>{const i=new Image;i.src=A.w[k];i.className=c;i.alt='';W.e.append(i);return i};
const cvs=()=>{const c=document.createElement('canvas');c.width=W.w;c.height=W.h;W.e.append(c);return c.getContext('2d')};
const say=t=>{const s=$('say');$('who').textContent='';$('po').className='';s.textContent=t;s.classList.remove('in');void s.offsetWidth;s.classList.add('in')};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),IM={};
const CA={};for(const k in A.w){const i=IM[k]=new Image;i.src=A.w[k];i.decode().then(()=>self.createImageBitmap?createImageBitmap(i):i).then(b=>{IM[k]=b}).catch(()=>{})}
/* 여러 겹으로 번지는 그림은 처음에 한 장으로 겹쳐 둔다. 그릴 때마다 다섯 번 그리지 않는다 */
const smear=(id,i,sc,dx,dy,al,n)=>{if(CA[id])return CA[id];if(!i.width||i.complete===false)return i;const w=i.width*sc,h=i.height*sc,e=document.createElement('canvas');e.width=w*(1+dx);e.height=h*(1+dy);const g=e.getContext('2d');for(let k=n-1;k>=0;k--){g.globalAlpha=k?al:1;g.drawImage(i,dx*w*(1-k/(n-1)),dy*h*(1-k/(n-1)),w,h)}return CA[id]=e};
/* 먼지 한 덩이 */
const puff=(()=>{const mk=(c,n)=>{const e=document.createElement('canvas');e.width=e.height=160;const g=e.getContext('2d');for(let i=0;i<n;i++){const a=rnd(0,6.28),d=rnd(0,38),r=rnd(18,40),x=80+Math.cos(a)*d,y=80+Math.sin(a)*d,G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(${c},.2)`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(0,0,160,160)}return e};return[mk('160,146,134',26),mk('136,122,110',26),mk('180,166,153',22),mk('74,60,49',26)]})();
const blow=(g,p)=>{const u=cl(p.a/p.l);g.globalAlpha=p.o*Math.min(1,u*7)*(1-u)**1.3;const r=p.r*(1+p.k*Math.sqrt(u));g.save();g.translate(p.x,p.y);g.rotate(p.q+p.w*p.a/1000);g.drawImage(puff[p.c],-r,-r,r*2,r*2);g.restore();g.globalAlpha=1};
const DS=5,dusty=(o,g,L,w,h,id)=>{if(!L.length)return;const e=o[id]||(o[id]=document.createElement('canvas')),W=Math.ceil(w/DS),H=Math.ceil(h/DS);if(e.width!==W||e.height!==H){e.width=W;e.height=H}const q=e.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,W,H);q.setTransform(1/DS,0,0,1/DS,0,0);for(const p of L)if(p.a>=0)blow(q,p);g.drawImage(e,0,0,W*DS,H*DS)};
const step=(L,dt)=>{for(const p of L){p.a+=dt;if(p.a<0)continue;p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;p.vx*=1-1.6*dt/1000;p.vy=p.vy*(1-1.4*dt/1000)-(p.up||0)*dt/1000}return L.filter(p=>p.a<p.l)};
const shake=(n,ms)=>{if(calm)return;const t=performance.now(),f=()=>{const u=(performance.now()-t)/ms;if(u>=1||wo.hidden){wo.style.translate=wo.style.scale='';return}const k=n*(1-u)**2;wo.style.scale=1+2.3*k/Math.min(innerWidth,innerHeight);wo.style.translate=`${rnd(-k,k)}px ${rnd(-k,k)}px`;requestAnimationFrame(f)};f()};

/* ---- 6장: 길가 ---- */
const FL=()=>innerHeight*(port()?.56:land()?.55:.60);
function road(){const o=world(1672,940);o.road=1;pic('road');o.host=pic('host','hs');{const z=o.bz=new Image,e=document.createElement('canvas');z.className='bz';z.alt='';e.width=836;e.height=470;const l=document.createElement('canvas');l.width=209;l.height=118;const E=e.getContext('2d'),q=l.getContext('2d'),R=IM.road;const mk=()=>{q.filter='blur(.6px)';q.drawImage(IM.road,0,0,209,118);q.save();q.translate(209*.57,118*.376);q.scale(1.4,1.4);q.translate(-209*.57,-118*.376);q.drawImage(IM.host,0,0,209,118);q.restore();q.filter='none';q.fillStyle='rgba(0,0,0,.28)';q.fillRect(0,0,209,118);E.imageSmoothingQuality='high';E.drawImage(l,0,0,836,470);z.src=CA.bz=e.toDataURL('image/jpeg',.8);z.decode().catch(()=>{})};if(CA.bz)z.src=CA.bz;else (R.complete===false?R.decode():Promise.resolve()).then(mk).catch(()=>{});o.e.append(z);setTimeout(()=>{if(W!==o)return;o.mud=mudc();pit();smear('hf',IM.horse,.8,.15,0,.16,5)},300);setTimeout(()=>{if(W===o){smear('hn',IM.horse,.8,.06,0,.16,5);smear('hoof',IM.hoof,1,0,.14,.2,5)}},900)}const tl=document.createElement('div');tl.className='tl';wo.prepend(tl);tl.append(o.e);o.tl=tl;const c=document.createElement('canvas');wo.append(c);c.className='fx';const g=c.getContext('2d');o.d=[];o.cl=[];o.sp=[];o.ar=[];o.near=0;o.want=0;o.low=0;o.lw=0;
const rs=()=>{const w=innerWidth,h=innerHeight,k=o.k=Math.min(1,1280/Math.max(w,h)),X=Math.round(w*k),Y=Math.round(h*k);if(c.width!==X||c.height!==Y){c.width=X;c.height=Y}g.setTransform(k,0,0,k,0,0)};rs();for(const k of['l','r'])o[k]=0;let raf,pt=performance.now();
const spear=(x,i)=>{const w=innerWidth,h=innerHeight,u=o.low,n=(i%3)-1,by=h*1.02,ux=x+n*12,uy=h*(.10+.05*((i*7)%4)),lx=lerp(x,w*.52,.30)+n*10,ly=h*(port()?.47:.50)+((i*5)%4)*h*.012,s=u*u*(3-2*u),tx=lerp(ux,lx,s),ty=lerp(uy,ly,s)-Math.sin(Math.PI*u)*h*.03+Math.sin(performance.now()/420+i*1.7)*2.4*(1+o.near*2),a=Math.atan2(ty-by,tx-x),L=Math.hypot(tx-x,ty-by),H=Math.max(26,w*.021)*(land()?.8:1);g.save();g.translate(x,by);g.rotate(a);const tip=H*6.2;g.drawImage(IM.spear,0,0,300,66,0,-H/2,L-tip+1,H);g.drawImage(IM.spear,300,0,464,66,L-tip,-H*.46,tip,H*.92);g.restore()};
const loop=t=>{if(W!==o)return;raf=requestAnimationFrame(loop);rs();const dt=Math.min(50,t-pt),w=innerWidth,h=innerHeight;pt=t;o.dt=dt;g.clearRect(0,0,w,h);
 o.near+=(o.want-o.near)*dt/2600;o.low+=cl(o.lw-o.low,-dt/420,dt/420);
 const k=o.near;o.host.style.transform=`scale(${1+.42*k}) translateY(${Math.sin(t/90)*k*1.2}px)`;o.host.style.opacity=k>.02?1:0;
 const s=o.s||1,hy=(o.y||0)+338*s;
 if(!o.down&&Math.random()<dt/1000*(3+20*k))o.d.push({x:rnd(-.05,1.05)*w,y:hy+rnd(-.02,.05)*h,vx:rnd(-30,30),vy:rnd(-16,2),r:rnd(.05,.12)*Math.max(w,h),k:rnd(.8,1.8),a:0,l:rnd(2200,4200),o:rnd(.25,.5)*(.35+k),q:rnd(0,6),w:rnd(-.2,.2),c:Math.random()*3|0});
 o.d=step(o.d,dt);dusty(o,g,o.d.filter(p=>!p.f),w,h,'d1');
 o.ar=o.ar.filter(a=>t<a.t+a.d);for(const a of o.ar){const p=(t-a.t)/a.d;if(p<0)continue;const P=u=>[lerp(a.x0,a.x1,u),lerp(a.y0,a.y1,u)-Math.sin(Math.PI*u)*a.h],e=P(p),b=P(Math.max(0,p-.05));g.strokeStyle='rgba(38,30,24,.9)';g.lineWidth=lerp(1,4.5,p*p);g.beginPath();g.moveTo(...b);g.lineTo(...e);g.stroke()}
 if(!o.nosp){const n=port()?6:9;for(let i=0;i<n;i++)spear(w*((i+.5)/n*1.06-.03),i)}
 if(o.H)o.H(g,t,w,h);
 dusty(o,g,o.d.filter(p=>p.f),w,h,'d2');
 if(o.leg)o.leg(g,t,w,h);
 for(const q of o.cl){q.a+=dt;if(q.a<0)continue;q.x+=q.vx*dt/1000;q.y+=q.vy*dt/1000;q.vy+=2300*dt/1000;q.r+=q.w*dt/1000;clod(g,q)}o.cl=o.cl.filter(q=>q.y<h+90&&q.a<2600);
 if(o.sp.length){o.sf=o.sf==null?1:Math.max(0,o.sf-(o.wipe?dt/900:0));if(!o.sc){const e=o.sc=document.createElement('canvas');e.width=w*.5;e.height=h*.5;const l=document.createElement('canvas');l.width=w*.18;l.height=h*.18;const q=e.getContext('2d'),q2=l.getContext('2d');q.scale(.5,.5);q2.scale(.18,.18);for(const b of o.sp)if(b.s>7)clod(q2,b);q.drawImage(l,0,0,w,h);for(const b of o.sp)if(b.s<=7)clod(q,b)}g.globalAlpha=o.sf*.96;g.drawImage(o.sc,0,0,w,h);g.globalAlpha=1;if(!o.sf){o.sp=[];o.sc=null;o.sf=null;o.wipe=0}}
 if(o.bk>0){g.fillStyle=`rgba(8,6,5,${o.bk})`;g.fillRect(0,0,w,h);o.bk-=dt/(o.bd||420)}};
raf=requestAnimationFrame(loop);o.off=()=>{cancelAnimationFrame(raf);wo.style.translate=wo.style.scale=''};return o}
function clod(g,q){g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.beginPath();const n=q.p.length;for(let i=0;i<=n;i++){const a=i/n*6.283,r=q.s*q.p[i%n];i?g.lineTo(Math.cos(a)*r*(q.e||1),Math.sin(a)*r):g.moveTo(Math.cos(a)*r*(q.e||1),Math.sin(a)*r)}g.fill();g.restore()}
const mkc=(x,y,s,vx,vy)=>({x,y,s,vx,vy,r:rnd(0,6),w:rnd(-9,9),a:0,e:rnd(1,1.7),c:['#231a14','#2d221a','#382b22','#1b1410'][Math.random()*4|0],p:Array.from({length:11},()=>rnd(.8,1.06))});
const RC=()=>port()?[960,340,560]:[930,345,1080];
/* 말: 왼쪽에서 오른쪽(dir 1) 또는 오른쪽에서 왼쪽(dir -1). 기수의 머리는 언제나 화면 위로 벗어난다 */
function horse(g,x,y,s,dir,al,bl){const i=IM.horse,w=i.width*s,h=i.height*s,far=bl/w>.085,dx=far?.15:.06,e=smear(far?'hf':'hn',i,.8,dx,0,.16,5);g.save();g.translate(x,y);g.scale(dir,1);g.globalAlpha=al;g.drawImage(e,-w/2-dx*w,0,w*(1+dx),h);g.restore();g.globalAlpha=1}
/* 연출 도중에 화면을 누르면 건너뛴다. 처음 0.5초는 앞 글을 넘기던 손짓일 수 있어 받지 않는다 */
/* 글을 먼저 넘기면 아직 날아오던 돌은 바로 떨어뜨려 글과 그림을 맞춘다 */
function soon(ms,f){const o=W;if(!o)return;const p={f};(o.P=o.P||[]).push(p);setTimeout(()=>{if(W!==o||p.z)return;p.z=1;f()},ms)}
let HUSH=null;{const s0=snd;snd=(k,...a)=>{if(HUSH){if(k!=='launch')HUSH.x=[k,...a];return}return s0(k,...a)}}
function settle(){const o=W;if(!o||!o.hill)return;HUSH={};for(let k=0;k<4;k++){const P=(o.P||[]).filter(p=>!p.z);o.P=[];P.forEach(p=>{p.z=1;p.f()});const S=o.S.filter(s=>!s.z);o.S=[];S.forEach(s=>{s.z=1;s.f()})}const x=HUSH.x;HUSH=null;if(x)snd(...x)}
/* 건너뛰면 무너지는 동안을 한꺼번에 돌려 다 무너진 모습으로 둔다 */
function done7(){settle();const o=W;if(o&&o.ff)o.ff(5200)}
let SK=null;function skipper(){const o={on:0,go:null},t0=performance.now(),h=e=>{if(performance.now()-t0<500||(e.type==='keydown'&&(e.repeat||(e.key!==' '&&e.key!=='Enter')))||(e.target.closest&&e.target.closest('button')))return;o.on=1;last=Date.now()+300;o.go&&o.go()};addEventListener('pointerdown',h,true);addEventListener('keydown',h,true);
o.wait=ms=>o.on?Promise.resolve():new Promise(r=>{const i=setTimeout(r,ms);o.go=()=>{clearTimeout(i);r()}});o.end=()=>{removeEventListener('pointerdown',h,true);removeEventListener('keydown',h,true)};if(SK)SK.end();SK=o;return o}
let OVER='';const run=1;
const tilt=(a,ms,b=0)=>{const o=W;if(!o||!o.tl)return;const w=innerWidth,h=innerHeight,q=Math.abs(a)*Math.PI/180,s=a?Math.max(Math.cos(q)+h/w*Math.sin(q),Math.cos(q)+w/h*Math.sin(q))*1.02:1;o.tl.style.transition=`transform ${ms}ms cubic-bezier(.5,0,.3,1)`;o.tl.style.transform=a?`rotate(${a}deg) scale(${s})`:'';if(o.bz){o.bz.style.display=b?'block':'none';o.e.querySelectorAll('img:not(.bz)').forEach(i=>i.style.display=b?'none':'')}};
/* 관우의 기병이 우리 앞을 가로지른다 */
function cross(){const o=W;if(!o)return;const t0=performance.now();snd('near',.75);for(let i=0;i<9;i++){const w=innerWidth,h=innerHeight;o.ar.push({t:t0+i*110+rnd(0,60),d:620,x0:rnd(.15,.9)*w,y0:h*.36,x1:rnd(-.1,1.1)*w,y1:h*rnd(.7,1.02),h:h*.2});if(i%3===0)snd('bow',.2,i*.11);if(i%2)snd('thud',.34,i*.11+.6)}
o.H=(g,t,w,h)=>{const u=(t-t0-250)/1000;[[0,1.02,-.14],[.42,.86,-.12]].forEach(([d,k,yy])=>{const p=(u-d)/.78;if(p<0||p>1)return;const s=Math.max(h/1104*k,w/1284*.42),x=lerp(-.55*w-300*s,1.5*w+300*s,p),y=h*yy+Math.sin(p*13)*h*.018;horse(g,x,y,s,1,.96,innerWidth*.10);if(Math.random()<.8*o.dt/16.7)o.d.push({x:x-200*s,y:h*rnd(.45,.75),vx:rnd(-60,160),vy:rnd(-60,0),r:rnd(.08,.16)*Math.max(w,h),k:1.5,a:0,l:rnd(900,1900),o:.8,q:rnd(0,6),w:.3,c:Math.random()*3|0,f:1})});if(u>1.4)o.H=null}}
/* 말이 뛰어들고, 넘어지고, 발굽이 얼굴 옆을 찍는다 */
async function hit(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper();put('','');ht.innerHTML='';const alive=()=>r===run&&W===o;o.want=1;amb({hoof:.7,wind:.12});snd('near',1);snd('neigh',.55,.30);
const t0=performance.now(),D=620;o.H=(g,t,w,h)=>{const p=cl((t-t0)/D),e=p*p*(.4+.6*p),b=Math.max(h/1104,w/1284*.55),s=b*lerp(.62,2.3,e),x=lerp(w*1.42,w*.50,Math.pow(p,.8)),y=lerp(h*-.02,h*-.52,e)+Math.sin(p*11)*h*.02;horse(g,x,y,s,-1,cl(p*5),w*.05*(1+p));if(Math.random()<.7*o.dt/16.7)o.d.push({x:x+rnd(-.2,.5)*w,y:h*rnd(.5,.8),vx:rnd(-240,60),vy:rnd(-90,0),r:rnd(.1,.2)*Math.max(w,h),k:1.4,a:0,l:rnd(700,1500),o:.85,q:rnd(0,6),w:.4,c:Math.random()*2|0,f:1})};
await sk.wait(D-20);if(!alive())return;
snd('slam',1);buzz([60,40,30]);o.bk=1;o.bd=620;o.H=null;o.nosp=1;o.down=1;o.d=[];shake(20,420);tilt(-31,430,port()?3:5);cam(...(port()?[960,470,520]:[930,470,900]),true);amb({hoof:.34});
await sk.wait(340);if(!alive())return;
const DN=190,HD=380,UP=320,tl=performance.now()-(sk.on?DN+HD+UP:0);let done=sk.on;
o.leg=(g,t,w,h)=>{const q=t-tl,L=Math.max(h*.98,w*.5),lw=L*541/849*.74,gx=w*(port()?.66:.62),gy=FL();
 /* 얼굴이 닿은 땅 */
 g.save();g.translate(w*.5,gy);g.rotate(-.13);const mw=w*1.35,mh=mw*230/900*1.55;g.drawImage(o.mud||(o.mud=mudc()),-mw/2,-mh*.10,mw,Math.max(mh,h*.85));g.restore();
 const a=q<0?0:q<DN?Math.pow(q/DN,2.4):q<DN+HD?1:1-Math.pow((q-DN-HD)/UP,1.7);if(a>-.05&&q<DN+HD+UP){const sink=L*.045,y=gy+sink-L+(a-1)*h*1.05,mv=q<DN||q>DN+HD;g.save();g.translate(gx,0);g.rotate(-.13);if(mv){const e=smear('hoof',IM.hoof,1,0,.14,.2,5);g.drawImage(e,-lw*.36,y+30-L*.14,lw,L*1.14)}else g.drawImage(IM.hoof,-lw*.36,y+30,lw,L);g.restore();
 if(q>=DN&&a>0){g.save();g.translate(w*.5,gy+L*.012);g.rotate(-.13);g.drawImage(o.mud,-mw/2,-mh*.02,mw,Math.max(mh,h*.85));g.restore()}
 if(q>=DN){g.save();g.translate(gx,gy+L*.02);g.rotate(-.13);const z=lw*.46;g.drawImage(pit(),-z,.2*(14-z),z*2,z*.4);g.restore()}}
 if(q>=DN&&!done){done=1;snd('stomp',.75);buzz([90]);shake(10,380);for(let i=0;i<78;i++){const an=rnd(-2.9,-.25),v=rnd(280,1600);o.cl.push(mkc(gx+rnd(-.12,.12)*lw*2,gy+rnd(-6,14),(i%9?rnd(1.5,7):rnd(8,14))*(Math.min(w,h)/900+.4),Math.cos(an)*v,Math.sin(an)*v))}for(let i=0;i<9;i++)o.d.push({x:gx+rnd(-.4,.4)*lw,y:gy,vx:rnd(-260,260),vy:rnd(-160,-20),r:rnd(.06,.11)*Math.max(w,h),k:1.9,a:0,l:rnd(900,1700),o:.8,q:rnd(0,6),w:.4,c:3,f:1});
  setTimeout(()=>{if(W!==o)return;for(let i=0;i<34;i++){const near=Math.random()<.6;o.sp.push(mkc(near?rnd(.42,.98)*w:rnd(0,1)*w,rnd(.03,.62)*h,i%6?rnd(1.5,near?9:5):rnd(9,20)*(Math.min(w,h)/900+.35)))}o.sf=1;o.wipe=0},90)}
 };
await sk.wait(DN+HD+UP+120);sk.end();if(!alive())return;play('');last=Date.now()+(sk.on?350:250);f()}
function pit(){if(CA.pit)return CA.pit;const e=CA.pit=document.createElement('canvas');e.width=e.height=128;const g=e.getContext('2d'),G=g.createRadialGradient(64,64,1,64,64,64);G.addColorStop(0,'rgba(16,10,7,.85)');G.addColorStop(.6,'rgba(22,15,10,.55)');G.addColorStop(1,'rgba(22,15,10,0)');g.fillStyle=G;g.fillRect(0,0,128,128);return e}
function mudc(){if(CA.mud)return CA.mud;const e=CA.mud=document.createElement('canvas');e.width=900;e.height=460;const g=e.getContext('2d');g.filter='brightness(.62) saturate(1.05) blur(1px)';g.drawImage(IM.mud,0,0,900,230,0,0,900,460);g.filter='none';g.globalCompositeOperation='destination-in';const G=g.createLinearGradient(0,0,0,460);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(.10,'#000');G.addColorStop(1,'#000');g.fillStyle=G;g.fillRect(0,0,900,460);g.globalCompositeOperation='source-atop';const D=g.createLinearGradient(0,0,0,460);D.addColorStop(0,'rgba(10,7,5,.0)');D.addColorStop(.5,'rgba(10,7,5,.55)');g.fillStyle=D;g.fillRect(0,0,900,460);return e}


/* ---- 7장: 망루 ---- */
const HX=1000,HY=508,WD=(()=>{const e=document.createElement('canvas');e.width=300;e.height=48;const g=e.getContext('2d'),d=g.createImageData(300,48);for(let y=0;y<48;y++){const a=rnd(-14,14),b=rnd(.02,.06),c=rnd(0,6);for(let x=0;x<300;x++){const s=.52+.62*Math.sin(Math.PI*(y+4)/56),n=a+9*Math.sin(x*b+c)+rnd(-7,7),i=(y*300+x)*4;d.data[i]=(76+n)*s;d.data[i+1]=(64+n*.95)*s;d.data[i+2]=(55+n*.88)*s;d.data[i+3]=255}}g.putImageData(d,0,0);return e})();
const seed=n=>()=>(n=(n*16807)%2147483647)/2147483647;
/* 기둥, 가로대, 널판, 가죽을 하나씩 따로 둔다. 무너질 때 하나씩 떨어진다 */
function tower(x,y,s,sd,main){const R=seed(sd),P=[],T={x,y,s,P,main,men:[],hz:main?.24:.46},jit=()=>R()*3.4-1.7,b=(a,c,d,e,w,sh,z,gp,o)=>P.push({x0:a+(z<5?jit():0),y0:c+(z<5?jit():0),x1:d+(z<5?jit():0),y1:e+(z<5?jit():0),w:w*(.88+R()*.24),sh:sh*(.86+R()*.2),z,gp,...o});
const hw=56,tw=43,H=170,ft=-H,rw=62;
 for(const[d,z]of[[1,0],[0,3]]){const ox=d*9,oy=-d*6,sh=d?.62:1;b(-hw+ox,oy,-tw+ox,ft+oy,d?8:10,sh,z,'legL');b(hw+ox,oy,tw+ox,ft+oy,d?8:10,sh*.94,z,'legR');
  for(const[h0,h1]of[[.06,.48],[.52,.95]]){const L=u=>-lerp(hw,tw,u)+ox;b(L(h0),-H*h0+oy,-L(h1)+2*ox,-H*h1+oy,5,sh*.86,z,'br');b(-L(h0)+2*ox,-H*h0+oy,L(h1),-H*h1+oy,5,sh*.8,z,'br')}
  b(-lerp(hw,tw,.5)-6+ox,-H*.5+oy,lerp(hw,tw,.5)+6+ox,-H*.5+oy,6,sh*.92,z,'br');b(-rw+ox,ft+oy,rw+ox,ft+oy,d?7:10,sh,z,'top')}
 if(main)b(-hw-24,2,-tw-2,ft*.62,8,.9,4,'legL',{patch:1});
 for(let i=0;i<9;i++)b(-rw+7+i*14.2,ft-9+R()*3,-rw+7+i*14.2+R()*3-1.5,ft-33-R()*11,11.5+R()*2,.55+R()*.45,5,'top');
 b(-rw-3,ft-37,rw+3,ft-38,5,1.05,6,'top');
 for(const X of[-rw+3,-18,20,rw-3])b(X,ft-34,X*.96,ft-86,5,X<0?.95:.8,2,'top');
 b(-rw-6,ft-86,rw+6,ft-86,6,.95,6,'roof');for(let i=0;i<8;i++){const X=-rw-6+i*(rw*2+12)/7;b(X+R()*5-3,ft-81+R()*6,X*.6,ft-106-R()*6,15+R()*4,.5+R()*.35,7,'roof',{thin:1})}b(-rw*.66,ft-108,rw*.66,ft-108,5,.9,8,'roof');
 T.hide=[[-44,.0],[-8,.35],[30,.2]].map(([X,q],i)=>({x:X,y:ft-36,w:34+R()*8,h:32+R()*12,q,gp:'top',i}));
 T.men=[-38,-14,12,38].slice(0,main?4:3).map((X,i)=>({x:X+R()*6,up:1,to:1,i,f:R()*6}));T.flag=main?{x:4,y:ft-108}:null;T.st=T.P.map(p=>({p,dx:0,dy:0,r:0,vx:0,vy:0,vr:0,off:0}));return T}
function beam(g,p,x,y,a,L){const w=p.w;g.save();g.translate(x,y);g.rotate(a);g.drawImage(WD,(p.x0*7+400)%60|0,0,Math.min(236,L*2+30),48,-L/2,-w/2,L,w);const s=p.sh;if(s<1){g.fillStyle=`rgba(22,17,14,${(1-s)*.95})`;g.fillRect(-L/2,-w/2,L,w)}g.fillStyle='rgba(226,204,180,.13)';g.fillRect(-L/2,-w/2,L,Math.max(1,w*.16));g.fillStyle='rgba(14,10,8,.34)';g.fillRect(-L/2,w/2-Math.max(1,w*.24),L,Math.max(1,w*.24));g.restore()}
function hill(){const o=world(1672,1081);o.hill=1;pic('hill');const g=cvs(),off=document.createElement('canvas');off.width=560;off.height=560;const q=off.getContext('2d');o.T=[tower(770,HY+3,.62,77,0),tower(1222,HY,.66,991,0),tower(HX,HY,.9,4242,1)];o.d=[];o.b=[];o.ar=[];o.S=[];o.can=1;let raf,pt=performance.now(),nx=pt+900;const M=o.T[2];o.M=M;
const dt1=1/60;let acc=0;
const drawT=(T,t)=>{q.clearRect(0,0,560,560);q.save();q.translate(280,430);q.scale(1.35,1.35);
 const tp=T.tp||{a:0,x:0,y:0},rf=T.rf||{a:0,x:0,y:0},piv=[43,-170];
 const pose=(x,y,gp)=>{let a=0;if(gp==='roof'&&rf.a){const c=Math.cos(rf.a),s=Math.sin(rf.a),X=x-60,Y=y+256;x=60+X*c-Y*s;y=-256+X*s+Y*c+rf.y;a+=rf.a}if((gp==='top'||gp==='roof')&&tp.a){const c=Math.cos(tp.a),s=Math.sin(tp.a),X=x-piv[0],Y=y-piv[1];x=piv[0]+X*c-Y*s+tp.x;y=piv[1]+X*s+Y*c+tp.y;a+=tp.a}return[x+(T.jx||0)*cl(-y/170),y,a]};T.pose=pose;
 const st=T.st.filter(s=>!s.gone).sort((a,b)=>a.p.z-b.p.z);
 const men=()=>{for(const m of T.men){if(m.out)continue;m.up+=(m.to-m.up)*.12;const[x,y,a]=pose(m.x+Math.sin(t/700+m.f)*1.5,-170-34-22*m.up+4,'top');q.save();q.translate(x,y);q.rotate(a);q.drawImage(IM.sol,-15,-8,30,30);q.restore()}};let md=0;
 for(const s of st){const p=s.p;if(!md&&p.z>=5){md=1;men()}if(s.off)continue;const mx=(p.x0+p.x1)/2,my=(p.y0+p.y1)/2,L=Math.hypot(p.x1-p.x0,p.y1-p.y0);let a=Math.atan2(p.y1-p.y0,p.x1-p.x0),x=mx,y=my,e;if(s.lean){const c=Math.cos(s.lean),k=Math.sin(s.lean),X=mx-p.x0,Y=my-p.y0;x=p.x0+X*c-Y*k;y=p.y0+X*k+Y*c;a+=s.lean;x+=(T.jx||0)*cl(-y/170)}else{e=pose(mx,my,p.gp);x=e[0];y=e[1];a+=e[2]}beam(q,p,x,y,a,L)}
 if(!md)men();
 for(const h of T.hide){if(h.off)continue;const[x,y,a]=pose(h.x,h.y,'top');hide(q,h,x,y,a+(h.t||0),t)}
 if(T.flag&&!T.flag.off){const[x,y,a]=pose(T.flag.x,T.flag.y,'roof');q.save();q.translate(x,y);q.rotate(a+(T.flag.r||0)+Math.sin(t/900)*.012);q.drawImage(IM.flag,-14.5,-96,64,96);q.restore()}
 q.restore();q.save();q.globalCompositeOperation='source-atop';const G=q.createLinearGradient(0,60,0,430);G.addColorStop(0,`rgba(140,124,116,${T.hz*.75})`);G.addColorStop(1,`rgba(160,138,120,${T.hz*1.5})`);q.fillStyle=G;q.fillRect(0,0,560,560);q.restore();
 const k=T.s/1.35;g.drawImage(off,T.x-280*k,T.y-430*k,560*k,560*k)};
const hide=(q,h,x,y,a,t)=>{q.save();q.translate(x,y);q.rotate(a);const w=h.w,H=h.h,s=Math.sin(t/800+h.i*2)*1.2;q.beginPath();q.moveTo(-w/2,-2);q.lineTo(w/2,-1);q.bezierCurveTo(w/2+1,H*.4,w/2-3+s,H*.7,w/2-2+s,H);for(let i=1;i<5;i++)q.lineTo(w/2-w*i/5+s,H-((i*37+h.i*13)%7)*1.3);q.lineTo(-w/2+2+s,H-3);q.closePath();const G=q.createLinearGradient(-w/2,0,w/2,H);G.addColorStop(0,'#4b3a30');G.addColorStop(.45,'#3a2c25');G.addColorStop(1,'#291f1a');q.fillStyle=G;q.fill();q.strokeStyle='rgba(20,13,9,.55)';q.lineWidth=1;q.stroke();q.strokeStyle='rgba(200,165,130,.12)';for(let i=1;i<4;i++){q.beginPath();q.moveTo(-w/2+w*i/4,0);q.lineTo(-w/2+w*i/4+s,H*.8);q.stroke()}q.restore()};
const gy=x=>HY+3+Math.abs(x-HX)*.012;
const phys=()=>{for(const b of o.b){if(b.rest)continue;b.vy+=560*dt1;b.x+=b.vx*dt1;b.y+=b.vy*dt1;b.r+=b.vr*dt1;const f=gy(b.x)+b.fl;if(b.y>f){b.y=f;if(b.vy>70){if(!b.hit){b.hit=1;dust(b.x,f,2,.55)}b.vy*=-.24;b.vx*=.6;b.vr*=-.4}else{b.vy=0;b.vx*=.82;const tg=Math.round(b.r/Math.PI)*Math.PI+b.lie;b.r+=(tg-b.r)*.22;b.vr*=.5;if(Math.abs(b.vx)<3&&Math.abs(tg-b.r)<.02)b.rest=1}}}};
const dust=(x,y,n,k=1,c)=>{for(let i=0;i<n;i++)o.d.push({x:x+rnd(-26,26)*k,y:y+rnd(-8,6),vx:rnd(-46,46)*k,vy:rnd(-52,-8)*k,up:4,r:rnd(20,44)*k,k:rnd(1.2,2.6),a:0,l:rnd(2200,5200)*(.5+.5*k),o:rnd(.5,.95),q:rnd(0,6),w:rnd(-.3,.3),c:c??(Math.random()*3|0)})};o.dust=dust;
o.drop=(T,p,vx,vy)=>{const s=T.st.find(a=>a.p===p);if(!s||s.off)return;s.off=1;const mx=(p.x0+p.x1)/2,my=(p.y0+p.y1)/2,[x,y,a]=T.pose(mx,my,p.gp),L=Math.hypot(p.x1-p.x0,p.y1-p.y0);const cut=L>90&&Math.random()<.7?2:1;for(let i=0;i<cut;i++){const an=Math.atan2(p.y1-p.y0,p.x1-p.x0)+a+(s.lean||0),q=(cut===1?0:(i-.5)*L/2);o.b.push({p,T,L:L/cut*T.s,x:T.x+(x+Math.cos(an)*q)*T.s,y:T.y+(y+Math.sin(an)*q)*T.s,r:an,vx:vx+rnd(-46,46),vy:vy+rnd(-60,20),vr:rnd(-4.5,4.5),fl:rnd(-9,40),lie:rnd(-.32,.32)})}};
const busy=T=>T.fell||T.jx||T.rf||T.tp||T.men.some(m=>Math.abs(m.to-m.up)>.01&&!m.out),still=(T,t)=>{/* 가만히 선 망루는 초당 열 번만 새로 그린다 */const n=T.st.reduce((a,s)=>a+(s.off?1:0),0);if(busy(T)||n!==T.n||!T.pic||t-T.pt>100){if(busy(T)&&T.fell&&T.st.every(s=>s.off)&&T.hide.every(x=>x.off)&&(!T.flag||T.flag.off)&&T.men.every(m=>m.out))return;T.n=n;T.pt=t;drawT(T,t);if(!busy(T)){const e=T.pic||(T.pic=document.createElement('canvas'));e.width=e.height=560;e.getContext('2d').drawImage(off,0,0)}else T.pic=null}else{const k=T.s/1.35;g.drawImage(T.pic,T.x-280*k,T.y-430*k,560*k,560*k)}};
const loop=t=>{if(W!==o)return;raf=requestAnimationFrame(loop);const dt=Math.min(50,t-pt);pt=t;g.clearRect(0,0,1672,1081);
 for(const k of['L','R']){}
 if(o.act)o.act(t,dt);acc+=dt/1000;while(acc>dt1){phys();acc-=dt1}
 for(const T of o.T)if(!T.dead)still(T,t);
 for(const b of o.b.slice().sort((a,c)=>a.fl-c.fl)){if(b.kind==='flag'){g.save();g.translate(b.x,b.y);g.rotate(b.r);g.drawImage(IM.flag,-14.5,-48,64,96);g.restore()}else if(b.kind==='hide'){hide(g,b.h,b.x,b.y,b.r,t)}else{beam(g,{...b.p,w:b.p.w*b.T.s},b.x,b.y,b.r,b.L)}}
 if(o.b.length){}
 if(o.can&&t>nx){nx=t+rnd(500,1500);const T=o.T[Math.random()*3|0];if(T.men.some(m=>m.to&&!m.out)&&!T.dead){const x0=T.x+rnd(-30,30)*T.s,y0=T.y-196*T.s,n=1+(Math.random()*3|0);for(let i=0;i<n;i++)o.ar.push({t:t+i*70,d:900,x0:x0+i*9,y0,x1:x0+rnd(-420,420),y1:1040,h:150});if(o.arr)snd('bow',.12)}}
 o.ar=o.ar.filter(a=>t<a.t+a.d);for(const a of o.ar){const p=(t-a.t)/a.d;if(p<0)continue;const P=u=>[lerp(a.x0,a.x1,u*u*.4+u*.6),lerp(a.y0,a.y1,u*u)-Math.sin(Math.PI*u)*a.h*(1-u*.5)],e=P(p),c=P(Math.max(0,p-.045));g.strokeStyle=`rgba(40,31,25,${.55+.4*p})`;g.lineWidth=lerp(.8,3.2,p*p);g.beginPath();g.moveTo(...c);g.lineTo(...e);g.stroke()}
 o.d=step(o.d,dt);dusty(o,g,o.d,1672,1081,'d1');
 for(const s of o.S){const u=(t-s.t)/s.d;if(u<0)continue;if(u>=1){if(!s.z){s.z=1;s.f()}continue}const v=1-Math.pow(1-u,1.55),x=lerp(s.x0,s.x,v),y=lerp(s.y0,s.y,v)-Math.sin(Math.PI*v)*s.h,rr=s.R*Math.pow(1-v,1.5)+7;stone(g,x,y,rr,u*7,cl((1-u)*.3))}o.S=o.S.filter(s=>!s.z)};
o.ff=ms=>{const t=performance.now();for(let e=0;e<ms;e+=20){if(o.act)o.act(t+e,20);phys();o.d=step(o.d,20)}};
raf=requestAnimationFrame(loop);o.off=()=>{cancelAnimationFrame(raf);wo.style.translate=wo.style.scale='';sh2.className=''};return o}
function stone(g,x,y,r,a,b){g.save();g.translate(x,y);g.rotate(a);const G=g.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r*1.05);G.addColorStop(0,'#8d8074');G.addColorStop(.55,'#54493f');G.addColorStop(1,'#1f1a16');g.fillStyle=G;g.beginPath();const p=[1,.93,1.04,.9,.98,.88,1.02,.95,.9,1];p.forEach((k,i)=>{const q=i/10*6.283;g[i?'lineTo':'moveTo'](Math.cos(q)*r*k,Math.sin(q)*r*k*.92)});g.closePath();g.fill();g.restore()}
/* 돌 그림자가 머리 위를 지난다 */
const sh2=document.createElement('div');sh2.id='ov';wo.after(sh2);
function shot(x,y,cb,d=1150,q=0){const o=W;if(!o||!o.hill)return;const t=performance.now()+q,c=o.c||[HX,400,900];o.S.push({t:t+90,d,x,y,x0:c[0]+rnd(-90,60)+(HX-c[0])*.2,y0:c[1]-c[2]*(port()?.8:.34),R:c[2]*(port()?.24:.13),h:c[2]*.10,f:cb});setTimeout(()=>{if(W!==o)return;sh2.className='';void sh2.offsetWidth;sh2.className='on';snd('stone',.8)},q)}
const V={wide:()=>port()?[HX-8,400,500]:land()?[HX,392,1120]:[HX,386,1000],near:()=>port()?[HX-24,392,410]:land()?[HX-10,392,860]:[HX-20,388,760],men:()=>port()?[HX-40,640,380]:[HX-60,640,660]};
const duck=(T,v)=>T&&T.men.forEach((m,i)=>setTimeout(()=>m.to=v,i*70));
function miss(){const o=W;if(!o)return;const M=o.M;M.hide[0].t=.0;M.hide[0].h*=.55;M.hide[0].w*=.9;o.dust(M.x-94,HY+2,9,.9);o.dust(M.x-94,HY,5,.6,3);for(let i=0;i<10;i++)o.b.push({p:{x0:0,w:4,sh:.5},T:M,L:rnd(3,7),x:M.x-90,y:HY-4,r:0,vx:rnd(-130,90),vy:rnd(-260,-60),vr:6,fl:rnd(0,46),lie:0});snd('miss',.9);buzz(20);shake(5,260)}
function rail(){const o=W;if(!o)return;const M=o.M,T=M;const L=T.st.filter(s=>s.p.gp==='top'&&s.p.z===5).slice(1,5);T.jx=-7;setTimeout(()=>T.jx=3,90);setTimeout(()=>T.jx=0,190);L.forEach((s,i)=>o.drop(T,s.p,-30+i*18,-70));T.men[0].out=1;T.men[1].out=1;duck(T,0);o.dust(M.x-20,HY-177,6,.7);snd('rail',.95);buzz(30);shake(6,280);setTimeout(()=>{T.men.forEach(m=>{if(!m.out)m.to=0})},300)}
/* 기둥이 꺾이고, 바닥이 한쪽으로 기울고, 하나씩 쏟아진다 */
function fall(){const o=W;if(!o||o.M.fell)return;const T=o.M;T.fell=1;const t0=performance.now(),by=g=>T.st.filter(s=>s.p.gp===g&&!s.off);snd('crack',1);snd('fall',.95,.16);buzz([50,60,90,60,40]);shake(9,420);T.men.forEach(m=>m.out=1);
const ll=by('legL');ll.forEach(s=>{if(s.p.z>=3)o.drop(T,s.p,-70,-60)});o.dust(T.x-50,HY-110,7,.7);
const pl=by('top').filter(s=>s.p.z===5),ro=by('roof'),br=by('br'),tb=by('top').filter(s=>s.p.z!==5),lr=by('legR').concat(by('legL'));const Q=[];pl.forEach((s,i)=>Q.push([360+i*120+rnd(0,90),s]));ro.slice().sort((a,b)=>a.p.x0-b.p.x0).forEach((s,i)=>Q.push([900+i*70+rnd(0,120),s]));br.forEach((s,i)=>Q.push([500+i*110+rnd(0,120),s]));tb.forEach((s,i)=>Q.push([1150+i*70+rnd(0,120),s]));lr.forEach((s,i)=>Q.push([1500+i*170,s]));Q.sort((a,b)=>a[0]-b[0]);
let hi=0;const HT=[520,840,1250];
o.act=t=>{const e=t-t0,u=cl((e-60)/1700);T.tp={a:-.62*Math.pow(u,1.9),x:-34*u*u,y:62*Math.pow(u,2.1)};T.jx=e<240?-6*Math.sin(e/22)*(1-e/240):0;for(const s of lr)if(!s.off)s.lean=(s.p.gp==='legR'?-.55:-.75)*Math.pow(cl((e-500)/1300),2);
 while(Q.length&&Q[0][0]<e){const[,s]=Q.shift();o.drop(T,s.p,-34-70*u,30+40*u);if(Math.random()<.5)o.dust(T.x+rnd(-90,40),HY-rnd(0,60),1,.8)}
 while(hi<3&&HT[hi]<e){const h=T.hide[hi++],[x,y]=T.pose(h.x,h.y,'top');h.off=1;o.b.push({kind:'hide',h:{...h},x:T.x+x,y:T.y+y,r:-.3,vx:rnd(-80,10),vy:20,vr:rnd(-1.6,1.6),fl:rnd(-14,18),lie:rnd(-.3,.3)})}
 if(T.flag&&!T.flag.off){T.flag.r=-.28*cl((e-300)/900);if(e>1240){T.flag.off=1;const[x,y,a]=T.pose(T.flag.x,T.flag.y,'roof'),an=a+T.flag.r;o.b.push({kind:'flag',x:T.x+x+Math.sin(an)*48,y:T.y+y-Math.cos(an)*48,r:an,vx:-58,vy:10,vr:-1.5,fl:18,lie:-Math.PI/2+.22+Math.PI*0})}}
 if(e>700&&e<2700&&Math.random()<.5)o.dust(T.x+rnd(-130,60),HY+rnd(-6,14),1,1.05);
 if(e>3000&&!Q.length)o.act=null}}
/* 옆 망루: 난간만 깨지거나 지붕 한쪽이 내려앉는다 */
function side(T,k){const o=W;if(!o)return;if(k==='rail'){T.st.filter(s=>s.p.gp==='top'&&s.p.z===5&&!s.off).slice(2,6).forEach((s,i)=>o.drop(T,s.p,-20+i*14,-50));T.jx=-6;setTimeout(()=>T.jx=0,160);duck(T,0);o.dust(T.x,T.y-190*T.s,5,.6);snd('rail',.75);shake(4,220)}
else{const t0=performance.now(),A0=T.rf||{a:0,y:0};o.dust(T.x-20,T.y-240*T.s,6,.6);snd('rail',.8);const f=()=>{if(W!==o)return;const u=cl((performance.now()-t0)/520);T.rf={a:-.34*u*u,y:22*u*u,x:0};if(u<1)requestAnimationFrame(f)};f();T.st.filter(s=>s.p.gp==='roof'&&!s.off).slice(1,3).forEach(s=>o.drop(T,s.p,-30,-20))}}
const flee=T=>T&&T.men.forEach((m,i)=>setTimeout(()=>{m.to=0;setTimeout(()=>m.out=1,500)},i*160));
async function boom(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper();say(OVER);const alive=()=>r===run&&W===o;o.can=0;snd('launch',.85);buzz(25);shake(3,240);await sk.wait(330);if(!alive())return;
shot(HX-46,HY-170,()=>fall(),1120);duck(o.M,0);await sk.wait(140);if(!alive())return;cam(...V.near());await sk.wait(4050);sk.end();if(!alive())return;if(sk.on)done7();$('say').textContent='';play('');last=Date.now()+(sk.on?350:200);f()}
async function boom3(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper();say(OVER);const alive=()=>r===run&&W===o;o.can=0;snd('launch',.85);snd('launch',.6,.34);buzz(25);cam(...V.wide());await sk.wait(300);if(!alive())return;
shot(HX-46,HY-170,()=>fall(),1120);shot(o.T[1].x+70,HY+8,()=>{o.dust(o.T[1].x+70,HY+6,6,.7);snd('miss',.5)},1240,420);await sk.wait(1450);if(!alive())return;flee(o.T[0]);await sk.wait(2700);sk.end();if(!alive())return;if(sk.on)done7();play('');last=Date.now()+(sk.on?350:200);f()}
const FXD={road(){road();cam(...RC(),true);W.want=.12;amb({wind:.25,hoof:.05})},cross,
lie(){},up(){const o=W;if(!o)return;o.wipe=1;o.bk=.55;o.bd=900;o.leg=null;o.down=0;tilt(0,900);cam(...RC());snd('cloth',.45);o.want=.5;amb({hoof:.22,wind:.2})},
again(){const o=W;if(!o)return;o.nosp=0;o.low=0;o.lw=0;o.want=.85;amb({hoof:.46,wind:.15})},stand(){const o=W;if(!o)return;o.lw=1;snd('cloth',.4)},
hill(){hill();cam(...V.wide(),true);W.arr=1;amb({wind:.28})},
one(){const o=W;if(!o)return;snd('launch',.7);soon(260,()=>shot(HX-94,HY+2,()=>miss()))},
two(){const o=W;if(!o)return;snd('launch',.7);soon(260,()=>shot(HX-20,HY-177,()=>rail()))},
face(){const o=W;if(!o)return;cam(...V.men());for(let i=0;i<8;i++)snd('thud',.3,i*.17+.3);snd('bow',.3,.1);snd('bow',.26,.4)},
still7(){amb({wind:.34})},
cheer(){snd('cheer',.8);const o=W;if(o)cam(...V.wide())},
tri(){const o=W;if(!o)return;snd('launch',.7);snd('launch',.5,.33);snd('launch',.42,.74);const T=o.T;soon(260,()=>{shot(HX-20,HY-177,()=>rail(),1100);shot(T[0].x,T[0].y-150,()=>side(T[0],'rail'),1150,330);shot(T[1].x+66,HY-6,()=>{o.dust(T[1].x+66,HY-8,6,.7);snd('miss',.35)},1000,700)})},
hush(){const o=W;if(o){o.can=0;o.T.forEach(T=>duck(T,0))}},
third(){if(W)cam(...(port()?[1190,420,470]:[1130,410,860]))},
throw3(){const o=W;if(!o)return;const T=o.T[1];snd('launch',.5);soon(200,()=>{shot(T.x-95,HY+10,()=>{o.dust(T.x-95,HY+6,5,.6);snd('miss',.45)},1000);shot(T.x-6,T.y-200*T.s,()=>side(T,'rail'),1000,620);shot(T.x-20,T.y-262*T.s,()=>{side(T,'roof');flee(T)},1000,1350)})},
wide(){if(W&&W.hill)cam(...V.wide())},off(){unworld();amb({wind:.2})},quiet(){amb({wind:.2})}};
