/* 12장 편지 태우기와 눈 감기가 같이 쓰는 것. 놀이.py 가 읽는다 */
const run=1;
/* ---- 그림 한 장 위에서 움직인다 ---- */
const wo=document.createElement('div');wo.id='wo';wo.hidden=true;$('sh').before(wo);
let W=null;const wait=ms=>new Promise(r=>setTimeout(r,ms)),lerp=(a,b,t)=>a+(b-a)*t,buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const land=()=>innerHeight<=500&&innerWidth>innerHeight,port=()=>innerWidth<innerHeight,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),IM={};
for(const k in A.w){const i=IM[k]=new Image;i.src=A.w[k];if(!/^(feast|sleep|sub)$/.test(k))i.decode().then(()=>self.createImageBitmap?createImageBitmap(i):i).then(b=>{IM[k]=b;if(W&&W.B)for(const x of W.B)if(x.im===i)x.im=b}).catch(()=>{});else i.decode().catch(()=>{})}
function world(w,h){wo.innerHTML='<div class="w"></div>';const e=wo.firstChild;e.style.width=w+'px';e.style.height=h+'px';W={e,w,h};wo.hidden=false;void wo.offsetWidth;wo.classList.add('on');clearTimeout(world.t);world.t=setTimeout(()=>W&&st.classList.add('wn'),750);return W}
function unworld(){st.classList.remove('bn','ey','wn');clearTimeout(world.t);if(!W)return;const o=W;W=null;o.off&&o.off();wo.classList.remove('on');setTimeout(()=>{if(!W){wo.hidden=true;wo.innerHTML=''}},720)}
function cam(cx,cy,vw,mid,jump){if(!W)return;const o=W;o.c=[cx,cy,vw,mid];const H=innerHeight,Z=innerWidth,s=Math.max(Z/vw,Z/o.w,H/o.h);let x=Z/2-cx*s,y=mid*H-cy*s;x=Math.min(0,Math.max(Z-o.w*s,x));y=Math.min(0,Math.max(H-o.h*s,y));o.e.classList.toggle('j',!!jump);o.e.style.transform=`translate(${x}px,${y}px) scale(${s})`;o.s=s;o.x=x;o.y=y}
addEventListener('resize',()=>{if(W&&W.view)W.view(true)});
const aft=(o,f,ms)=>setTimeout(()=>{if(W===o)f()},ms);
function tap(on,mv,off){const L=[['pointerdown',on],['pointermove',mv],['pointerup',off],['pointercancel',off],['blur',off]];L.forEach(([a,b])=>addEventListener(a,b));return()=>L.forEach(([a,b])=>removeEventListener(a,b))}
const isBtn=e=>e.target&&e.target.closest&&e.target.closest('button');

/* ---- 편지 태우기 ---- */
const BX=760,BY=530;   /* 화로 아가리 한가운데 */
const VS='attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 u;uniform float t,h;
float r(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1.,0.)),f.x),mix(r(i+vec2(0.,1.)),r(i+vec2(1.,1.)),f.x),f.y);}
float b(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+17.;a*=.5;}return v;}
void main(){vec2 p=vec2((u.x-.5)*2.,u.y);float H=mix(.34,.80,h);float y=p.y/H;
float w=b(vec2(p.x*1.6+3.,p.y*1.5-t*.9))-.5;p.x+=w*(.12+y*.62);
float f=b(vec2(p.x*3.4,p.y*2.5-t*1.75));float g=b(vec2(p.x*7.+9.,p.y*4.6-t*2.7));
float W=mix(.50,.62,h)*pow(max(0.,1.-y*.9),.75)*(.55+.45*smoothstep(0.,.12,y)+.1);
float d=1.-abs(p.x)/max(W,.001);float v=d*.95+(f-.5)*(1.3+y*1.5)+(g-.5)*.5-y*.62;
v*=smoothstep(1.12,.6,y);float a=smoothstep(.0,.34,v);
vec3 c=mix(vec3(.42,.06,.01),vec3(.95,.33,.05),smoothstep(.05,.36,v));c=mix(c,vec3(1.,.58,.18),smoothstep(.38,.78,v));c=mix(c,vec3(1.,.93,.70),smoothstep(.78,1.2,v)*(1.-y*.75));
a*=smoothstep(0.,.03,u.x)*smoothstep(1.,.97,u.x);gl_FragColor=vec4(c*a,a);}`;
function flameGL(){const c=document.createElement('canvas');c.width=200;c.height=280;const g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true});if(!g)return null;const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,VS));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return null;g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'p');const l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);const T=g.getUniformLocation(P,'t'),H=g.getUniformLocation(P,'h');return{c,draw(t,h){g.uniform1f(T,t);g.uniform1f(H,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3)},end(){const x=g.getExtension('WEBGL_lose_context');x&&x.loseContext()}}}
/* 타 들어가는 자리: 가장자리부터 얼룩지게 번진다 */
const BN=(()=>{const w=220,h=117,a=new Float32Array(w*h),g=(s,m)=>{const W=(w/s|0)+2,H=(h/s|0)+2,q=Array.from({length:W*H},Math.random);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x/s,Y=y/s,i=X|0,j=Y|0,u=X-i,v=Y-j,e=u*u*(3-2*u),f=v*v*(3-2*v);a[y*w+x]+=m*lerp(lerp(q[j*W+i],q[j*W+i+1],e),lerp(q[(j+1)*W+i],q[(j+1)*W+i+1],e),f)}};g(40,.45);g(16,.3);g(6,.16);g(2,.09);
for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=Math.min(Math.abs(x-w/2)/(w/2),1);a[y*w+x]=a[y*w+x]*.62+.38*(1-e*.55-(y/h)*.45)}return{w,h,a}})();
function charred(b){if(!b.c){b.c=document.createElement('canvas');b.c.width=BN.w;b.c.height=BN.h;b.g=b.c.getContext('2d',{willReadFrequently:true});b.g.drawImage(b.im,0,0,BN.w,BN.h);b.src=b.g.getImageData(0,0,BN.w,BN.h).data;b.out=b.g.createImageData(BN.w,BN.h)}
const s=b.src,d=b.out.data,k=b.b*1.12;for(let i=0,j=0;i<BN.a.length;i++,j+=4){const v=BN.a[i]-k+.06;let R=s[j],G=s[j+1],B=s[j+2],Q=s[j+3];if(b.b>0){if(v<0)Q=0;else if(v<.035){const u=v/.035;R=255;G=lerp(210,96,u);B=lerp(110,18,u)}else if(v<.17){const u=(v-.035)/.135,m=u*u;R=lerp(30,R,m);G=lerp(17,G,m);B=lerp(11,B,m)}}d[j]=R;d[j+1]=G;d[j+2]=B;d[j+3]=Q}b.g.putImageData(b.out,0,0);return b.c}
function feast(){const o=world(1672,940);const i=IM.feast.cloneNode();i.alt='';o.e.append(i);const dm=document.createElement('div');dm.className='dm';const gl=document.createElement('div');gl.className='gl';o.e.append(dm,gl);o.dm=dm;
const c=document.createElement('canvas'),X0=330,Y0=60;c.width=645;c.height=660;c.style.cssText=`left:${X0}px;top:${Y0}px;width:860px;height:880px`;o.e.append(c);const g=c.getContext('2d');const F=o.F=flameGL();
{const e=o.shd=document.createElement('canvas');e.width=e.height=64;const q=e.getContext('2d'),G=q.createRadialGradient(32,32,4,32,32,32);G.addColorStop(0,'#0a0503');G.addColorStop(.55,'rgba(10,5,3,.8)');G.addColorStop(1,'rgba(10,5,3,0)');q.fillStyle=G;q.fillRect(0,0,64,64)}
o.heat=.3;o.want=.3;o.fl=[];o.B=[['b1',628,814,-.05],['b2',893,820,.04],['b3',762,842,.01]].map(([k,x,y,r])=>({im:IM[k],x,y,r,hx:x,hy:y,hr:r,b:0,st:'rest',s:1}));
o.view=j=>port()?cam(BX,640,440,.56,j):land()?cam(BX,640,1240,.53,j):cam(BX,640,1240,.60,j);
let raf,pt=performance.now(),ts=0;const loop=t=>{if(W!==o)return;raf=requestAnimationFrame(loop);const dt=Math.min(50,t-pt);pt=t;ts+=dt/1000;
 o.heat+=(o.want-o.heat)*(1-Math.exp(-dt/(o.want>o.heat?260:900)));const fk=1+.07*Math.sin(t/61)+.05*Math.sin(t/37+1)+.05*Math.sin(t/143);gl.style.opacity=cl((.22+.78*o.heat)*fk*.85);
 g.setTransform(.75,0,0,.75,0,0);g.clearRect(0,0,860,880);g.save();g.translate(-X0,-Y0);
 const rest=b=>b.st==='rest'||b.st==='drag'||b.st==='fly',put=(b,y0=0)=>{const w=190*b.s,h=101*b.s;g.save();g.translate(b.x,b.y+y0);g.rotate(b.r);g.drawImage(b.b>0||b.st==='burn'?charred(b):b.im,-w/2,-h/2,w,h);g.restore()};
 g.globalAlpha=.6;g.drawImage(o.shd,BX+4-98,752-24,196,48);g.globalAlpha=1;
 /* 화로 안쪽 */
 const gd=g.createRadialGradient(BX,BY+4,6,BX,BY+4,128);gd.addColorStop(0,`rgba(255,${190+40*o.heat|0},110,1)`);gd.addColorStop(.5,'rgba(226,104,30,1)');gd.addColorStop(1,'rgba(60,20,8,1)');g.fillStyle=gd;g.beginPath();g.ellipse(BX,BY-1,125,11,0,0,7);g.fill();
 const drawF=(a,w,h,dy)=>{if(!F)return;g.globalAlpha=a;g.drawImage(o.fc,BX-w/2,BY+dy-h,w,h);g.globalAlpha=1};if(F&&(!o.ft||t-o.ft>30)){o.ft=t;F.draw(ts+10,cl(o.heat));const q=o.fc||(o.fc=(()=>{const e=document.createElement('canvas');e.width=200;e.height=280;return e})());const z=q.getContext('2d');z.clearRect(0,0,200,280);z.drawImage(F.c,0,0)}
 g.globalCompositeOperation='lighter';drawF(.95,250,400,14);g.globalCompositeOperation='source-over';
 for(const b of o.B)if(b.st==='burn'){b.t+=dt;const u=b.t/b.d;b.b=cl(u);b.y=lerp(b.y0,BY-6,cl(u*1.2));b.r+=dt*.00005;put(b);if(Math.random()<dt/1000*(16*(1-u)+3))o.fl.push({x:b.x+rnd(-70,70),y:b.y-rnd(0,30),vx:rnd(-14,14),vy:rnd(-120,-60),a:0,l:rnd(1700,3300),s:rnd(2,6.5),r:rnd(0,6),w:rnd(-4,4),ash:Math.random()<.62,p:rnd(0,6)});if(u>=1)b.st='gone'}
 if(o.B.some(b=>b.st==='burn')){g.globalCompositeOperation='lighter';drawF(.62*o.heat,215,330,16);g.globalCompositeOperation='source-over'}
 g.drawImage(IM.bowl,BX-131,522-0,262,240);
 {const q=g.createLinearGradient(0,BY-4,0,BY+70);q.addColorStop(0,`rgba(255,150,60,${.30*o.heat})`);q.addColorStop(1,'rgba(255,120,40,0)');}
 for(const b of o.B)if(rest(b)){if(b.st==='fly'){b.t+=dt;const u=cl(b.t/b.d),e=u*u*(3-2*u);b.x=lerp(b.x0,BX+b.dx,e);b.y=lerp(b.y0,BY-26,e)-Math.sin(Math.PI*u)*70;b.r=lerp(b.r0,b.dx*.004-.08,e);if(u>=1)o.lit(b)}else if(b.st==='rest'){const k=1-Math.exp(-dt/110);b.x+=(b.hx-b.x)*k;b.y+=(b.hy-b.y)*k;b.r+=(b.hr-b.r)*k}if(b.st!=='burn')put(b)}
 if(Math.random()<dt/1000*(2+16*o.heat))o.fl.push({x:BX+rnd(-60,60),y:BY-rnd(10,80),vx:rnd(-18,18),vy:rnd(-190,-90),a:0,l:rnd(700,1700),s:rnd(1,2.3),p:rnd(0,6)});
 for(const p of o.fl){p.a+=dt;const u=p.a/p.l;p.x+=(p.vx+26*Math.sin(p.a/230+p.p))*dt/1000;p.y+=p.vy*(1-.45*u)*dt/1000;const al=Math.min(1,u*8)*(1-u);if(p.ash){p.r+=p.w*dt/1000;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.scale(1,.5+.5*Math.sin(p.a/160+p.p));g.fillStyle=u<.22?`rgba(255,130,40,${al})`:`rgba(22,14,10,${al*.95})`;g.fillRect(-p.s,-p.s*.7,p.s*2,p.s*1.4);g.restore()}else{g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,${170-70*u|0},60,${al})`;g.beginPath();g.arc(p.x,p.y,p.s,0,7);g.fill();g.globalCompositeOperation='source-over'}}
 o.fl=o.fl.filter(p=>p.a<p.l);g.restore()};raf=requestAnimationFrame(loop);o.off=()=>{cancelAnimationFrame(raf);F&&F.end()};
o.lit=b=>{b.st='burn';b.t=0;b.d=2600;b.y0=b.y;o.want=1;snd('catch',.95);buzz(18);amb({fire:.75});aft(o,()=>{o.want=.38;amb({fire:.34})},2100);o.done&&o.done()};
o.view(true);amb({crowd:.5,fire:.2});return o}
/* 편지를 잡아 화로에 놓아야 탄다. 버튼으로도 넣을 수 있다 */
function burn(id,f,r){const o=W;if(!o)return f();const b=o.B.find(x=>x.st==='rest'&&(id==='letter'?x.le:!x.le));if(!b)return f();play('burn');put('','');$('ch').innerHTML='';$('tx').className='';st.classList.add('bn');ht.innerHTML='';let dn=null,off,kd,fin=0;const nm=id==='letter'?'편지를':'편지 묶음을';
const h=document.createElement('button');h.type='button';h.className='k';h.textContent=nm+' 화로에 넣는다';h.onpointerdown=e=>e.stopPropagation();h.onclick=e=>{e.stopPropagation();audio();fly()};ht.append(h);{const s=document.createElement('span');s.textContent='끌어다 놓아도 된다';if(!o.tip)ht.append(s);o.tip=1}
const end=()=>{off&&off();st.style.cursor=''},hit=e=>{const X=(e.clientX-o.x)/o.s,Y=(e.clientY-o.y)/o.s,m=24/o.s;return Math.abs(X-b.x)<95*b.s+m&&Math.abs(Y-b.y)<50*b.s+m},fly=()=>{if(fin)return;fin=1;b.st='fly';b.t=0;b.d=520;b.x0=b.x;b.y0=b.y;b.r0=b.r;b.dx=rnd(-14,14);snd('cloth',.35);ht.innerHTML='';end()};
o.done=()=>{o.done=null;setTimeout(()=>{if(r!==run)return;st.classList.remove('bn');play('');last=Date.now()+250;f()},2300)};
off=tap(e=>{if(fin||dn||isBtn(e)||r!==run||!hit(e))return;audio();dn={i:e.pointerId,x:e.clientX,y:e.clientY,bx:b.x,by:b.y};b.st='drag';st.style.cursor='grabbing';snd('page1',.3)},e=>{if(r!==run)return end();if(fin)return;if(!dn){st.style.cursor=hit(e)?'grab':'default';return}if(e.pointerId!==dn.i)return;const dx=(e.clientX-dn.x)/o.s,dy=(e.clientY-dn.y)/o.s;b.x=dn.bx+dx;b.y=Math.min(870,dn.by+dy);b.r=cl(dx*.0012,-.25,.25)},e=>{if(!dn||fin||(e.type!=='blur'&&e.pointerId!==dn.i))return;dn=null;if(e.type==='pointerup'&&b.y<BY+110&&b.y>BY-330&&Math.abs(b.x-BX)<190)fly();else{b.st='rest';st.style.cursor='';snd('cloth',.2)}})}
/* 나머지 묶음은 글이 넘어갈 때 저절로 들어간다 */
function auto(){const o=W,b=o&&o.B.find(x=>x.st==='rest'&&!x.le);if(!b)return;Object.assign(b,{st:'fly',t:0,d:620,x0:b.x,y0:b.y,r0:b.r,dx:rnd(-14,14)});snd('cloth',.3)}
function loose(){const o=W;if(!o)return;const b={im:IM.letter,x:762,y:822,r:.02,hx:742,hy:772,hr:-.13,b:0,st:'rest',s:.86,le:1};o.B.push(b);snd('page1',.55)}
/* 종이 한 장을 펴 놓고 읽는다. full 은 움직임이 다 끝난 자리로 건너뛰는 일 */
function sheet(cls,fill,f,ms){play('');put('','');const d=document.createElement('div');d.id='le';d.className=cls;d.innerHTML='<p></p>';fill(d.firstChild);st.append(d);snd('page1',.6);const t0=Date.now();let z=0;const go=e=>{e&&e.stopPropagation();const n=Date.now()-t0;if(n<500||d.f)return;if(ms&&!z&&n<ms){z=1;d.classList.add('full');return}d.f=1;removeEventListener('keydown',kd,true);d.classList.add('x');snd('page1',.4);last=Date.now();setTimeout(()=>d.remove(),420);f()},kd=e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();e.stopImmediatePropagation();go()}};d.onclick=go;addEventListener('keydown',kd,true);d.kill=()=>{removeEventListener('keydown',kd,true);d.remove()}}
const letter=(t,f)=>{sheet('',p=>{p.textContent=t},f)};
/* 책의 그 줄: on 이면 뭉개진 자리가 걷히고, 아니면 눈앞에서 지워진다 */
function book(t,on,f){const k='별부사마',i=t.indexOf(k),j=t.indexOf('. ')+1,sp=(x,c)=>{const s=document.createElement('span');s.textContent=x;if(c)s.className=c;return s};
sheet('bk2 '+(on?'on':'off'),p=>{const q=document.createElement('i');p.append(q);if(on){const m=sp(k,'mk');m.append(document.createElement('u'));q.append(sp(t.slice(0,i)),m,sp(t.slice(i+k.length,j)),document.createElement('br'),sp(t.slice(j+1),'nx'))}else t.split(' ').forEach((w,n)=>{const s=sp(w,'er');s.style.setProperty('--w',(1.1+n*.085+Math.random()*.5).toFixed(2)+'s');q.append(s,' ');if(w.endsWith('.')&&n<12)q.append(document.createElement('br'))})},f,on?4600:6200)}

/* ---- 눈 감기 ---- */
function sleep(){const o=world(1672,940);const i=IM.sleep.cloneNode();i.alt='';o.e.append(i);st.classList.add('ey');const m=document.createElement('div');m.id='eyes';m.innerHTML='<canvas></canvas>';wo.append(m);const lp=document.createElement('div');lp.className='lp';o.e.append(lp);const bz=document.createElement('canvas');bz.className='bz';bz.width=167;bz.height=94;IM.sleep.decode().catch(()=>{}).then(()=>{const q=bz.getContext('2d');q.filter='blur(1.2px)';q.drawImage(IM.sleep,0,0,167,94)});o.e.append(bz);const c=m.firstChild,g=c.getContext('2d');o.img=i;o.lp=lp;
o.p=0;o.v=0;o.hd=0;o.sw=0;o.t=0;o.view=j=>o.top?(port()?cam(1150,470,434,.5,j):cam(836,470,1600,.5,j)):port()?cam(785,470,434,.5,j):land()?cam(840,470,1672,.5,j):cam(840,500,1560,.5,j);
let raf,pt=performance.now(),ph=0,av=0;const G=(k,v,s=.12)=>{const a=am[k];if(a&&a.on&&ac)a.g.gain.setTargetAtTime(v,ac.currentTime,s)};o.mix=1;
const loop=t=>{if(W!==o)return;raf=requestAnimationFrame(loop);const dt=Math.min(50,t-pt);pt=t;const w=o.hd||o.lock?1:0;
 /* 감을 때는 무겁게, 뜰 때는 빠르게 */
 const T=o.lock==='open'?0:w,sp=T>o.p?(o.p<.35?1.5:.85):3.1;o.p=T>o.p?Math.min(T,o.p+dt/1000*sp):Math.max(T,o.p-dt/1000*sp);
 o.t=o.p>=.97?o.t+dt:Math.max(0,o.t-dt*4);const deep=cl(o.t/2600);
 const sway=(o.sw?.28:0)+(o.sw?.72:0)*o.p;ph+=dt/1000;const a=(calm?.15:1)*sway,x=(Math.sin(ph*1.9)*7+Math.sin(ph*4.7)*2.4)*a,y=(Math.sin(ph*9.3)*1.5+Math.sin(ph*13.1)*.9)*a,ro=Math.sin(ph*1.9+.6)*.55*a;
 i.style.transform=`translate(${x*1.5}px,${y*1.4}px) rotate(${ro}deg) scale(1.03)`;bz.style.transform=i.style.transform;{const v=!o.top&&o.p>.01&&o.p<.99;if(v!==o.bv){o.bv=v;bz.style.display=v?'block':'none'}if(v)bz.style.opacity=cl(o.p*1.6);const s=o.p<.99;if(s!==o.sv){o.sv=s;i.style.visibility=s?'':'hidden'}const z=o.p>.001;if(z!==o.zv){o.zv=z;c.style.visibility=z?'':'hidden'}}
 lp.style.opacity=(1-o.p)*(.62+.08*Math.sin(t/83)+.06*Math.sin(t/47)+.08*Math.sin(t/310));
 /* 눈꺼풀 */
 const Z=innerWidth,H=innerHeight,d=5,cw=Math.ceil(Z/d),chh=Math.ceil(H/d);if(c.width!==cw||c.height!==chh){c.width=cw;c.height=chh;o.pp=-1}if(o.pp!==o.p){o.pp=o.p;g.setTransform(1/d,0,0,1/d,0,0);g.clearRect(0,0,Z+d,H+d);if(o.p>.001){const e=o.p*o.p*(3-2*o.p),u=lerp(-H*.34,H*.60,e),l=lerp(H*1.3,H*.60,e),b=H*.2*(1-e*.75);g.fillStyle='#030303';g.shadowColor='#030303';g.shadowBlur=lerp(60,18,e)/d;const Q=(y,s)=>{const far=s<0?-90:H+90;g.beginPath();g.moveTo(-90,far);g.lineTo(-90,y);g.quadraticCurveTo(Z/2,y+s*b*2,Z+90,y);g.lineTo(Z+90,far);g.closePath();g.fill();if(e>.05)g.fill()};Q(u+b*.6,-1);Q(l-b*.6,1);if(e>.985){g.shadowBlur=0;g.fillRect(0,0,Z+d,H+d)}}}
 if(t-av>90){av=t;const q=o.p;G('sleep',.62*(1-q*.94)*o.mix);G('snore',.34*(1-q*.95)*o.mix);G('train',o.top?.6:o.lock==='open'?0:q*q*(o.lock?.5:.14+.12*deep)+(o.sw?.03:0))}};
raf=requestAnimationFrame(loop);o.off=()=>cancelAnimationFrame(raf);o.view(true);amb({sleep:.62,snore:.34,train:0});return o}
/* 누르고 있는 동안 눈을 감는다. 감고 있는 동안에는 글을 띄우지 않는다 */
function hold(o,r,dn,up){let h=0;const D=e=>{if(h||isBtn(e)||r!==run||W!==o)return;audio();h=1;o.hd=1;dn&&dn()},U=()=>{if(!h)return;h=0;o.hd=0;up&&up()},kd=e=>{if((e.key===' '||e.key==='Enter')&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)D(e)}},ku=e=>{if(e.key===' '||e.key==='Enter')U()},cm=e=>e.preventDefault(),L=[['pointerdown',D],['pointerup',U],['pointercancel',U],['blur',U],['keydown',kd],['keyup',ku],['contextmenu',cm]];L.forEach(([a,b])=>addEventListener(a,b));return()=>L.forEach(([a,b])=>removeEventListener(a,b))}
function eye(f,r){const o=W;if(!o)return f();play('eye');put('','');$('ch').innerHTML='';$('tx').className='';let off,iv,ok=0,out=0;const H0='화면을 누르고 있으면 눈을 감는다',hint=t=>{ht.innerHTML='';const s=document.createElement('span');s.textContent=t;ht.append(s)};hint(H0);
/* 다 감았는지는 눈꺼풀 자리로만 본다. 걸어 두는 시간이 없어서 떼면 남는 것도 없다 */
off=hold(o,r,()=>{ok=0;ht.innerHTML=''},()=>{if(out)return;if(!ok)return hint(H0);out=1;clearInterval(iv);off();ht.innerHTML='';snd('cough',.4,.1);setTimeout(()=>{if(r!==run)return;play('');last=Date.now()+250;f()},900)});
iv=setInterval(()=>{if(r!==run||W!==o){clearInterval(iv);off();return}if(o.hd&&!ok&&o.p>=.97&&o.t>350){ok=1;hint('손을 떼면 눈을 뜬다')}},60)}
function eyeAsk(o,r,f){/* 고르는 동안에도 몇 번이든 감았다 뜰 수 있다 */const off=hold(o,r,()=>$('tx').classList.add('dm2'),()=>$('tx').classList.remove('dm2'));return v=>{off();o.hd=0;$('tx').classList.remove('dm2');f(v)}}
const FXD={feast,hush(){amb({fire:.28});if(W&&W.dm)W.dm.style.opacity=.42},loose(){auto();loose()},rest(){auto()},plate(){snd('bowl',.7,.1)},sigh(){snd('sigh',.5,.05)},noisy(){const o=W;if(!o)return;o.dm.style.opacity=0;amb({crowd:.62,fire:.22});},sleep,sway(){const o=W;if(o)o.sw=1},cough(){snd('cough',.55,.1)},
go(){const o=W;if(!o)return;o.lock='shut';o.mix=.5},home(){const o=W;if(!o)return;o.mix=0;o.top=1;o.img.src=A.w.sub;o.lp.style.display='none';o.view(true);aft(o,()=>{o.lock='open'},1100)},stay(){const o=W;if(!o)return;o.lock='open';snd('cloth',.5)},out(){bg('dawn');const o=W;unworld();amb({})}};
