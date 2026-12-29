/* 8장: 궁수들이 내 명령을 기다린다(여포가 죽은 판). 연출11.js 뒤에 이어 읽는다
   선택 직전, 방패, 화살 세 장은 .il 로 화면 위에 따로 얹는다. 휴대폰 세로에서는 그림을 화면보다 작게 놓아야 굴과 궁수가 다 보이기 때문이다 */
/* 그림에서 보이는 왼쪽 끝, 너비, 그림 윗변의 자리(화면 높이의 몇 배) */
const IL={궁수선택:{pc:[0,1672,0],ls:[0,1672,-.02],po:[590,860,.1],from:[0,860,.1]},궁수방패:{pc:[0,1672,-.03],ls:[0,1672,-.08],po:[340,1060,.14]},궁수화살:{pc:[0,1672,-.1],ls:[0,1672,-.17],po:[400,1030,.14]}};
const put8=(i,c)=>{const s=innerWidth/c[1];i.style.width=1672*s+'px';i.style.transform=`translate(${-c[0]*s}px,${c[2]*innerHeight}px)`};
const spot8=k=>IL[k][port()?'po':land()?'ls':'pc'];
/* 그림을 겹쳐 바꾼다. k 가 없으면 걷는다 */
function show8(k,ms=500){const o=W;if(!o)return;for(const d of o.il)if(d.k!==k){d.style.transition=`opacity ${ms}ms`;d.style.opacity=0}if(!k)return;const d=o.il.find(d=>d.k===k),i=d.firstChild;wo.insertBefore(d,o.bl);i.style.transition='none';put8(i,port()&&IL[k].from||spot8(k));void d.offsetWidth;d.style.transition=`opacity ${ms}ms`;d.style.opacity=1}
const V9=()=>port()?{dig:[330,560,433],fence:[300,330,400],hole:[1050,680,330],rim:[862,318,300],wide:[930,470,433],up:[640,330,330]}:land()?{dig:[470,600,1000],fence:[520,330,1150],hole:[1000,700,860],rim:[862,290,700],wide:[900,440,1500],up:[600,350,900]}:{dig:[470,600,1100],fence:[520,330,1250],hole:[1010,690,920],rim:[862,300,760],wide:[880,470,1500],up:[600,370,980]};
const cutamb=()=>{if(!ac)return;const t=ac.currentTime;for(const k in am){const g=am[k].g.gain;g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.012);if(am[k].on)am[k].s.stop(t+.3);delete am[k]}};
function aim8(){const o=world(1672,941);o.a=pic('trench');o.b=pic('tunnel');o.il=Object.keys(IL).map(k=>{const d=document.createElement('div'),i=new Image;d.className='il';d.k=k;i.alt='';i.src=A.w[k];d.append(i);wo.append(d);return d});const re=()=>o.il.forEach(d=>{d.firstChild.style.transition='none';put8(d.firstChild,spot8(d.k))});addEventListener('resize',re);o.b.style.opacity=0;o.b.style.transition='opacity .6s';o.bl=document.createElement('div');o.bl.className='bl';wo.append(o.bl);o.dig=.3;let n=0;const id=setInterval(()=>{if(W!==o)return;if(o.dig)snd(n++%2?'dig1':'dig2',o.dig)},2300);o.off=()=>{clearInterval(id);removeEventListener('resize',re);wo.style.translate=wo.style.scale=''};return o}
/* 고개를 들면 굴, 나와 진기, 궁수가 한 그림에 보인다. 세로 화면에서는 굴에서 궁수 쪽으로 한 번만 훑는다 */
async function look(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');amb({fire:.3,wind:.1});o.dig=0;snd('slam',.4);snd('cloth',.4,.05);await sk.wait(250);if(!ok())return;show8('궁수선택',500);const i=o.il.find(d=>d.k==='궁수선택').firstChild;await sk.wait(port()?600:750);if(!ok())return;if(port()){i.style.transition=sk.on?'none':'transform 1200ms cubic-bezier(.45,.05,.3,1)';put8(i,spot8('궁수선택'));await sk.wait(1200)}sk.end();if(!ok())return;if(sk.on){i.style.transition='none';put8(i,spot8('궁수선택'))}play('');last=Date.now()+300;f()}
/* 화살이 나간다. 외친 말을 읽고 넘긴 다음에만 부른다 */
async function volley(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');await sk.wait(180);if(!ok())return;cutamb();snd('volley8',1);buzz([40,20,40]);await sk.wait(160);if(!ok())return;show8('',260);slow(420,...V9().hole);await sk.wait(1000);sk.end();if(!ok())return;if(sk.on)jump(...V9().hole);play('');last=Date.now()+300;f()}
/* 진기의 다리. 그림을 먼저 보고 글을 읽는다 */
async function wound(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');show8('궁수화살',600);dark(o,0,600);await sk.wait(1100);sk.end();if(!ok())return;play('');last=Date.now()+300;f()}
Object.assign(FXD,{
aim(){aim8();cam(...V9().dig,true);amb({wind:.16})},
shout8(){const o=W;if(!o)return;slow(1500,...V9().fence);amb({wind:.08,war5:.3});snd('cheer',.3)},
/* 옆벽이 무너지는 소리와 함께 구멍이 보인다. 화면은 흔들지 않는다 */
wall8(){const o=W;if(!o)return;o.dig=0;snd('cave',1);snd('spill',.5,.5);buzz([50]);dark(o,1,160);setTimeout(()=>{if(W!==o)return;o.b.style.transition='none';o.b.style.opacity=1;jump(...V9().wide);dark(o,0,700);slow(2600,...V9().hole)},260);amb({war5:.24})},
spear8(){snd('silk',.5);snd('bolt',.35,.05)},
fall8(){snd('slam',.4);snd('spill',.35,.1)},
/* 쏘지 말라고 했으니 궁수들은 그대로 겨누고 있다 */
stay8(){show8('궁수방패',500);amb({fire:.22,war5:.1});snd('stomp',.4,.1);snd('thud',.6,.6)},
ankle8(){amb({fire:.22,war5:.08})},
crowd8(){amb({fire:.22,war5:.2});snd('slam',.25,.3)},
drag8(){amb({fire:.22,war5:.1});snd('thud',.45,.25);snd('drag',.4,.5);snd('slam',.22,1.3)},
climb8(){if(!W)return;jump(...V9().up);show8('',700);amb({fire:.22,war5:.08});snd('cloth',.4,.2)},
down8(){amb({war5:.14,wind:.08});snd('spill',.3)},
/* 쏘고 난 뒤. 진기가 부를 때까지 아무 소리도 없다 */
hush8(){const o=W;if(!o)return;cutamb();dark(o,.5,900)},
stop8(){snd('few8',.35);amb({war5:.12})},
lift8(){show8('',700);if(W)jump(...V9().wide);snd('cloth',.4,.2)},
after8(){const o=W;if(!o)return;/* 도랑에는 아직 적이 있다. 땅 파던 그림으로 돌아가지 않는다 */dark(o,0,900);slow(2600,...V9().wide);amb({wind:.18})}});
