/* 8장: 궁수들이 내 명령을 기다린다(여포가 죽은 판). 연출11.js 뒤에 이어 읽는다
   그림은 있는 두 장을 그대로 쓴다. 화면이 구멍에서 둑 위로 올라가는 것과 소리만으로 간다 */
const V9=()=>port()?{dig:[330,560,433],fence:[300,330,400],hole:[1050,680,330],rim:[862,318,300],wide:[930,470,433],up:[640,330,330]}:land()?{dig:[470,600,1000],fence:[520,330,1150],hole:[1000,700,860],rim:[862,290,700],wide:[900,440,1500],up:[600,350,900]}:{dig:[470,600,1100],fence:[520,330,1250],hole:[1010,690,920],rim:[862,300,760],wide:[880,470,1500],up:[600,370,980]};
const cutamb=()=>{if(!ac)return;const t=ac.currentTime;for(const k in am){const g=am[k].g.gain;g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.012);if(am[k].on)am[k].s.stop(t+.3);delete am[k]}};
function aim8(){const o=world(1672,941);o.a=pic('trench');o.b=pic('tunnel');o.b.style.opacity=0;o.b.style.transition='opacity .6s';o.bl=document.createElement('div');o.bl.className='bl';wo.append(o.bl);o.dig=.3;let n=0;const id=setInterval(()=>{if(W!==o)return;if(o.dig)snd(n++%2?'dig1':'dig2',o.dig)},2300);o.off=()=>{clearInterval(id);wo.style.translate=wo.style.scale=''};return o}
/* 싸우는 소리가 멀어지고, 화면이 둑 위로 올라가고, 시위가 팽팽해진다 */
async function rise(f,r){const o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');amb({});o.dig=0;snd('slam',.4);snd('cloth',.4,.05);await sk.wait(650);if(!ok())return;slow(3000,...V9().rim);await sk.wait(700);if(!ok())return;snd('draw8',.85);await sk.wait(1500);if(!ok())return;amb({strain8:.5});await sk.wait(950);sk.end();if(!ok())return;if(sk.on)jump(...V9().rim);play('');last=Date.now()+300;f()}
/* 화살이 나간다. 화면은 화살을 따라 구멍으로 떨어진다. lag 는 궁수가 머뭇거리는 동안 */
const volley=lag=>async(f)=>{const r=run,o=W;if(!o)return f();play('hit');const sk=skipper(),ok=()=>r===run&&W===o;put('','');if(lag)slow(900,...V9().rim);else jump(...V9().rim);amb({strain8:.75});await sk.wait(lag||420);if(!ok())return;cutamb();snd('volley8',1);buzz([40,20,40]);await sk.wait(130);if(!ok())return;slow(420,...V9().hole);await sk.wait(1250);sk.end();if(!ok())return;if(sk.on)jump(...V9().hole);play('');last=Date.now()+300;f()};
Object.assign(FXD,{
aim(){aim8();cam(...V9().dig,true);amb({wind:.16})},
shout8(){const o=W;if(!o)return;slow(1500,...V9().fence);amb({wind:.08,war5:.3});snd('cheer',.3)},
/* 옆벽이 무너지는 소리와 함께 구멍이 보인다. 화면은 흔들지 않는다 */
wall8(){const o=W;if(!o)return;o.dig=0;snd('cave',1);snd('spill',.5,.5);buzz([50]);dark(o,1,160);setTimeout(()=>{if(W!==o)return;o.b.style.transition='none';o.b.style.opacity=1;jump(...V9().wide);dark(o,0,700);slow(2600,...V9().hole)},260);amb({war5:.24})},
spear8(){snd('silk',.5);snd('bolt',.35,.05)},
fall8(){snd('slam',.4);snd('spill',.35,.1)},
/* 쏘지 말라고 했으니 시위는 그대로 당겨져 있다 */
stay8(){if(W)slow(2200,...V9().wide);amb({strain8:.36,war5:.08});snd('stomp',.4,.25);snd('thud',.5,.75)},
ankle8(){amb({strain8:.3,war5:.08})},
crowd8(){if(W)slow(1500,...V9().hole);amb({strain8:.3,war5:.2});snd('slam',.25,.3)},
drag8(){amb({strain8:.5,war5:.1});snd('thud',.45,.25);snd('drag',.4,.5);snd('slam',.22,1.3)},
climb8(){if(W)slow(1800,...V9().up);amb({strain8:.5,war5:.08});snd('cloth',.4,.2)},
down8(){amb({war5:.14,wind:.08});snd('spill',.3)},
/* 쏘고 난 뒤. 진기가 부를 때까지 아무 소리도 없다 */
hush8(){const o=W;if(!o)return;cutamb();dark(o,.5,900)},
stop8(){const o=W;if(!o)return;snd('few8',.35);amb({war5:.12});dark(o,.15,500)},
after8(){const o=W;if(!o)return;/* 도랑에는 아직 적이 있다. 땅 파던 그림으로 돌아가지 않는다 */dark(o,0,900);slow(2600,...V9().wide);amb({wind:.18})}});
