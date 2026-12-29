/* 그림 위에서 움직이는 장면(불화살, 손 펴기)이 같이 쓰는 것. 놀이.py 가 읽는다 */
const wo=document.createElement('div');wo.id='wo';wo.hidden=true;$('sh').before(wo);const vg=document.createElement('div');vg.id='vg';$('sh').after(vg);
const gg=document.createElement('div');gg.id='gg';vg.after(gg);
let W=null;const wait=ms=>new Promise(r=>setTimeout(r,ms)),lerp=(a,b,t)=>a+(b-a)*t,buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const land=()=>innerHeight<=500&&innerWidth>innerHeight,port=()=>innerWidth<innerHeight;
function world(w,h){wo.innerHTML='<div class="w"></div>';const e=wo.firstChild;e.style.width=w+'px';e.style.height=h+'px';W={e,w,h};wo.hidden=false;void wo.offsetWidth;wo.classList.add('on');return W}
function unworld(){vg.className='';gg.innerHTML='';if(!W)return;const o=W;W=null;o.off&&o.off();wo.classList.remove('on','aim');setTimeout(()=>{if(!W){wo.hidden=true;wo.innerHTML=''}},720)}
/* 화면 가운데에 놓을 그림 속 자리(cx,cy)와 보여 줄 너비 vw. 글 칸에 가리지 않게 위쪽에 맞춘다 */
function cam(cx,cy,vw,jump){if(!W)return;const o=W;o.c=[cx,cy,vw];const H=innerHeight,Z=innerWidth,s=Math.max(Z/vw,Z/o.w,H/o.h),mid=H*(port()?.36:land()?.34:.40);let x=Z/2-cx*s,y=mid-cy*s;x=Math.min(0,Math.max(Z-o.w*s,x));y=Math.min(0,Math.max(H-o.h*s,y));o.e.classList.toggle('j',!!jump);o.e.style.transform=`translate(${x}px,${y}px) scale(${s})`;o.s=s;o.x=x;o.y=y}
addEventListener('resize',()=>{if(W&&W.c)cam(...W.c,true)});
const pic=(k,c='')=>{const i=new Image;i.src=A.w[k];i.className=c;i.alt='';W.e.append(i);return i};
const cvs=()=>{const c=document.createElement('canvas');c.width=W.w;c.height=W.h;W.e.append(c);return c.getContext('2d')};
/* 누르면 주먹, 떼면 손을 편다 */
function press(on,off){let h=0;const dn=e=>{if(h||(e.target.closest&&e.target.closest('button')))return;h=1;audio();on()},up=()=>{if(!h)return;h=0;off()},kd=e=>{if((e.key===' '||e.key==='Enter')&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)dn(e)}},ku=e=>{if(e.key===' '||e.key==='Enter')up()},cm=e=>e.preventDefault();
const L=[['pointerdown',dn],['pointerup',up],['pointercancel',up],['blur',up],['keydown',kd],['keyup',ku],['contextmenu',cm]];L.forEach(([a,b])=>addEventListener(a,b));st.classList.add('hold');return()=>{L.forEach(([a,b])=>removeEventListener(a,b));st.classList.remove('hold')}}
const say=t=>{const s=$('say');$('who').textContent='';$('po').className='';s.textContent=t;s.classList.remove('in');void s.offsetWidth;s.classList.add('in')};
