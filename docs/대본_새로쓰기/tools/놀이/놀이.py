# 놀이 화면 여섯. 만들기.py 가 읽는다. 글은 원고에서 오고, 여기에는 그림과 조작만 있다
PLAY={}
PLAY['book1']=dict(ch=1,IMG={'c':('bg/ch1_road_back.webp',None,1500)},PO={},SND='open close rub',CSS='',JS=r"""
/* 1장: 책 속에서 이름 하나만 먹에 가려진다. 누를 것은 없다 */
function begin(){bg('c')}
function on(w,t){
 if(t.startsWith('이날 밤')){leaf('원소는 팔백여 기만 거느리고 황하를 건너 달아났다.',`<span class="ln">이날 밤, 조조의 군중에서 ${BLOT} 하나가 간 곳 없이 사라졌다.</span>`,'');const c=ink(),l=bd.querySelector('.ln');c.style.opacity=l.style.opacity=0;put('','');table(true);snd('open',.6);
  return later(1200,()=>{fade(l,0,1,1300);later(1500,()=>{fade(c,0,1,1300);snd('rub',.3);later(1500,nx)})})}
 show(w,t)}
""")
PLAY['book']=dict(ch=3,IMG={'c':('bg/ch4_campfire.webp',None,1500)},PO={},SND='page1 page2 open close rub write',CSS='',JS=r"""
/* 앞줄, 바뀐 문장, 뒷줄. nw 는 먹에 가려진 이름 */
const P={d:['장합과 고람, 한맹과 순우경이 그 좌우에 늘어섰다. 맞은편 깃발이 갈라지며 조조가 나왔다.','허저<span class="nw">와 전위가 좌우에서</span> 조조를 호위하였다.','장료가 달려 나가 장합과 사오십 합을 싸웠으나 승부가 나지 않았다.'],
a:['급한 소식이 허도에 닿자 군사 칠만이 모였다.','조조는 순욱<span class="nw">과 맏아들 조앙</span>에게 허도를 지키게 하고, 몸소 대군을 이끌고 관도로 나아갔다.','순유가 말하였다. “우리 군사는 하나가 열을 당합니다. 다만 군량이 넉넉하지 못합니다.”']};
let R,n=0;
function begin(){bg('c')}
/* 책장을 넘기다가 먹 자국이 있는 줄에서 멈춘다. 첫 이름만 손으로 문지르고, 둘째 이름은 저절로 드러난다 */
function flip(k,t){play('');put('','');let i=0;const f=()=>{if(mode==='gone')return;if(i++<2){turn(1);return setTimeout(f,430)}leaf(...P[k]);turn(1);const w=bd.querySelector('.nw');put('',t);
 if(n++){rub(w,'erase');const v=w.querySelector('canvas');return later(2000,()=>{fade(v,1,0,1500);snd('rub',.4);later(1600,nx)})}
 play('rub');R=rub(w,'erase',nx,.35);hint('먹 자국을 한 번 문질러 보세요',()=>R.end())};f()}
function on(w,t){
 if(t.startsWith('이날 밤')){leaf('원소는 팔백여 기만 거느리고 황하를 건너 달아났다.',`이날 밤, 조조의 군중에서 ${BLOT} 하나가 간 곳 없이 사라졌다.<span class="wr"></span>`,'');ink();table(true);snd('open',.6);put('','');return later(1300,nx)}
 if(t.startsWith('보고 있는데')){play('');put('',t);let i=0;bd.querySelector('.wr').innerHTML=[...' 사람들은 그가 앞일을 내다보는 듯하였다고 일렀다.'].map(c=>c===' '?' ':`<i style="animation-delay:${i++*75}ms">${c}</i>`).join('');snd('write',.8);return later(1500+i*75,()=>{if(mode==='')show('',t)})}
 if(/^(사람들은 그가|문지르자|닦아 내자|허저와 전위|조조는 순욱)/.test(t))return nx();
 if(t.startsWith('손가락으로 이름'))return talk([[w,t]],()=>{play('');put('','');snd('rub',.5);bd.querySelector('.ik').animate([{transform:'none'},{transform:'scale(1.03,1.18) translateX(4px)'},{transform:'scale(1.05,1.1)'}],{duration:1500,fill:'forwards'});later(1600,nx)});
 if(/^(그러다 손이|몇 장을 더)/.test(t))return flip(t.includes('허저')?'d':'a',t);
 show(w,t)}
""")
PLAY['list4']=dict(ch=4,IMG={'c':('bg/ch5_night.webp',None,1500)},PO={},SND='cloth write',CSS=r"""
.ls{align-items:center}.ls p{display:flex;gap:1.6em;align-items:baseline;font-size:1.05em;line-height:2.3}.ls .hd{font-size:.9em;opacity:.6}.ls em{font-style:normal;opacity:.75}.ls b{font-size:1.7em;font-weight:800;position:relative;letter-spacing:.12em}.ls svg{position:absolute;left:-12%;top:14%;width:118%;height:72%;overflow:visible}.ls path{fill:none;stroke:#15181b;stroke-width:5;stroke-linecap:round;stroke-dasharray:210;stroke-dashoffset:210;opacity:0}.go path{opacity:1;animation:sk .9s .1s ease-in-out forwards}@keyframes sk{to{stroke-dashoffset:0}}
@media(max-height:500px) and (orientation:landscape){.ls p{line-height:1.7}.ls b{font-size:1.4em}}
""",JS=r"""
/* 4장: 죽은 조대의 이름에 줄이 한 번 그어진다. 누를 것은 없다 */
function begin(){bg('c')}
function on(w,t){bd.innerHTML='<div id="bk"><div class="w ls"><p class="hd">사다리 순서</p><p><em>첫째 사다리</em><b>왕삼</b></p><p><em>둘째 사다리</em><b class="dj">조대<svg viewBox="0 0 200 40" preserveAspectRatio="none"><path d="M4 23 C40 15 70 25 110 19 S170 17 196 21"/></svg></b></p></div></div>';put('','');table(true);snd('cloth',.5);
 later(1400,()=>{bd.querySelector('.dj').classList.add('go');snd('write',.9);later(1600,()=>show(w,t))})}
""")
PLAY['book5']=dict(ch=5,IMG={'c':('bg/ch5_night.webp',None,1500)},PO={},SND='open close write',CSS='.nl{opacity:0}',JS=r"""
/* 5장, 여포를 살린 판: 알던 문장이 지워지고 여포가 끼어든 뒤가 하얗게 빈다. 누를 것은 없다 */
function begin(){bg('c')}
function on(w,t){
 if(/^(하비에서 확인했을|전에 읽을 때는)/.test(t)){leaf('','원소가 안량을 보내 백마를 치니, <span class="old">관우가 말을 달려 만 명의 군사 가운데서 안량을 찔러 그 머리를 베어 돌아왔다.</span>','<span class="old">관우는 이로써 조조의 은혜를 갚았다 하고, 받은 금은을 봉하고 인끈을 걸어 두고 떠났다.</span>');bd.querySelector('.n2').className='n n2 cl';put('','');table(true);snd('open',.6);return later(1300,()=>show(w,t))}
 if(t.startsWith('오늘은 관우 앞에')){put('','');bd.querySelectorAll('.old').forEach((e,k)=>e.animate([{opacity:1,filter:'blur(0)'},{opacity:0,filter:'blur(5px)'}],{duration:1500,delay:k*400,fill:'forwards'}));
  return later(2100,()=>{bd.querySelector('.f').innerHTML='원소가 안량을 보내 백마를 치니, <span class="nl">조조가 <span class="lv">여포와 </span>관우를 보내 이를 맞게 하였다.</span>';fade(bd.querySelector('.nl'),0,1,1000);const l=bd.querySelector('.lv');l.style.opacity=0;
   later(1100,()=>{l.animate([{opacity:0,filter:'blur(8px)'},{opacity:1,filter:'none'}],{duration:1300,fill:'forwards'});snd('write',.8);later(1400,()=>show(w,t))})})}
 if(t.startsWith('원소가 안량을'))return nx();
 show(w,t)}
""")
PLAY['road']=dict(ch=9,IMG={'t':('bg/ch10_tent.webp',None,1500),'dry':('bg/ch9_field.webp',(520,330,1200,860),900),'mud':('bg/ch9_field.webp',(1130,540,1660,941),900),'side':('bg/ch14_ford_last.webp',(900,415,1230,600),900),'ford':('bg/ch9_ford_ambush.webp',(750,322,1100,530),900)},PO={'허유':'xuyou','조조':'caocao','순유':'xunyou'},SND='silk cloth write dirt1 dirt2 dirt3 dirt4 mud1 mud2 mud3 mud4 wet1 wet2 wet3 l_creek',CSS=r"""
#mp{position:absolute;inset:0;background:#0b0d0f}#mw{position:absolute;left:0;top:0;width:1000px;height:470px;transform-origin:0 0;background:#b4b9bb var(--cloth) center/100% 100%;box-shadow:0 20px 80px #000}#mw svg{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}
#me{position:absolute;width:var(--m);height:calc(var(--m)*.72);margin:calc(var(--m)*-.36) 0 0 calc(var(--m)*-.5);opacity:0;transition:opacity .8s;pointer-events:none;-webkit-mask:radial-gradient(closest-side,#000 48%,transparent);mask:radial-gradient(closest-side,#000 48%,transparent)}#me.on{opacity:1}
#me i{position:absolute;inset:0;background:center/cover;opacity:0;transition:opacity .9s}#me i.on{opacity:1}#me.w{animation:wk .52s ease-in-out infinite alternate}@keyframes wk{to{transform:translateY(5px)}}
#pn{position:absolute;width:16px;height:16px;margin:-8px;border-radius:50%;background:var(--r);box-shadow:0 0 0 5px #d0463c55,0 0 0 1.5px #fff inset;opacity:0;transition:opacity .4s}#pn.on{opacity:1}
.lb{font:800 25px NS;fill:#14171a;paint-order:stroke;stroke:#b4b9bb;stroke-width:6px;stroke-linejoin:round}.dr{stroke-dasharray:1;stroke-dashoffset:1;animation:dr .8s forwards}@keyframes dr{to{stroke-dashoffset:0}}
.tbl .bg{filter:brightness(.25)}
""",JS=r"""document.documentElement.style.setProperty('--cloth',`url(${A.cloth})`);
const D='M14 400C110 380 180 300 240 272C270 256 290 250 310 250L430 250C470 244 520 240 570 246C610 250 640 250 672 246';
/* 허유가 말한 여울은 갈림길 앞(310), 그날 건넌 자리는 갈림길 지나서(672) */
const SEG=[[0,'dry'],[252,'mud'],[425,'side'],[655,'ford']];let W,LEN,t,seg,walk,raf,lt,stp,cam,txt=[],asked=0;
function map(){const f=(x,y,c='')=>`<path ${c} d="M${x-16} ${y-34}L${x-19} ${y+34}M${x+16} ${y-34}L${x+13} ${y+34}"/>`;
bd.innerHTML=`<div id="mp"><div id="mw"><svg viewBox="0 0 1000 470" fill="none" stroke="#1a1e22" stroke-linecap="round" stroke-linejoin="round"><defs><filter id="ink" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter></defs>
<g filter="url(#ink)"><path d="M-60 178L0 178C120 152 220 176 310 174S520 158 672 172S880 186 1000 156L1060 140" stroke="#52616c" stroke-width="34" opacity=".42"/><path d="M0 162C120 136 220 160 310 158S520 142 672 156S880 170 1000 140M0 195C120 169 220 193 310 191S520 175 672 189S880 203 1000 173" stroke="#39464f" stroke-width="3" opacity=".75"/>
<path d="${D}C730 240 800 262 990 262" stroke-width="9" opacity=".85"/><path d="M430 250C470 300 540 350 640 372S820 392 990 388" stroke-width="7" opacity=".6"/>
<path d="M310 250C306 226 308 120 330 96S470 70 560 74S720 78 800 88" stroke-width="9" opacity=".85"/>
<path d="M846 14C820 60 836 118 868 134S940 150 990 140" stroke-width="15" opacity=".55"/><path d="M880 74L900 56L920 74V98H880ZM934 86L952 70L970 86V108H934Z" stroke-width="4"/><g stroke-width="6">${f(310,174)}</g></g>
<g id="nf" filter="url(#ink)" stroke-width="6"></g><g id="tr"></g>
<g stroke="none"><text class="lb" x="22" y="448">우리 진영</text><text class="lb" x="24" y="142">개울</text><text class="lb" x="292" y="98" text-anchor="end">허유가 짚은 곳</text><text class="lb" x="424" y="${300}" text-anchor="end">갈림길</text><text class="lb" x="925" y="42" text-anchor="middle">오소</text></g>
<path id="wy" d="${D}" stroke="none"/></svg></div><div id="me">${SEG.map(s=>`<i style="background-image:url(${A.img[s[1]]})"></i>`).join('')}</div><i id="pn"></i></div>`;W=$('wy');LEN=W.getTotalLength();t=0;seg=-1;cam=null;pos()}
/* 넓은 화면은 지도 전체, 좁은 화면은 걷는 자리를 따라간다 */
function pos(snap=1){if(!$('mw'))return;const H=innerHeight,w=innerWidth,tx=$('tx').offsetHeight||236,h=H-tx-24,top=innerHeight<=500?26:54,s=w/h>1.7?Math.min((w-40)/1000,(h-top)/470):(h-top)/470*.94,p=W.getPointAtLength(t*LEN),fw=1000*s;let x=fw<w?(w-fw)/2:Math.max(w-fw-14,Math.min(14,w*.42-p.x*s));if(cam==null||snap)cam=x;cam+=(x-cam)*.12;const y=top+(h-top-470*s)/2;$('mw').style.transform=`translate(${cam}px,${y}px) scale(${s})`;const X=cam+p.x*s,Y=y+p.y*s,m=Math.min(520,w*.8,h*1.05);const e=$('me'),n=$('pn');e.style.setProperty('--m',m+'px');e.style.left=n.style.left=X+'px';n.style.top=Y+'px';e.style.top=Y+'px'}
addEventListener('resize',()=>pos());

const idx=()=>{const x=W.getPointAtLength(t*LEN).x;let k=0;SEG.forEach((s,i)=>{if(x>=s[0])k=i});return k};
/* 걷는 자리의 글은 원고에서 한 줄씩 온다. 아직 안 온 줄은 불러 온다 */
function pull(){if(txt.length<=idx()&&asked<=txt.length){asked=txt.length+1;up({t:'next'})}}
function sg(){const k=idx();pull();const v=Math.min(k,txt.length-1);if(k!==seg){seg=k;$('me').querySelectorAll('i').forEach((e,i)=>e.classList.toggle('on',i===k));amb(k===2?{l_creek:.8}:{l_creek:[0,.35,0,.6][k]})}if(v!==sg.v){sg.v=v;put('',txt[v])}}
function tick(n){if(mode!=='walk')return;const d=Math.min(50,n-lt);lt=n;const go=walk&&t<1;$('me').classList.toggle('w',!!go);if(go){t=Math.min(1,t+d/(seg===1?9600:6100));stp-=d;if(stp<=0){stp=seg===1?760:520;snd([['dirt1','dirt2','dirt3','dirt4'],['mud1','mud2','mud3','mud4'],['dirt1','dirt2','dirt3','dirt4'],['wet1','wet2','wet3']][seg],.6)}sg();if(t>=1)ht.querySelector('span').textContent=''}pos(0);raf=requestAnimationFrame(tick)}
st.addEventListener('pointerdown',()=>{if(mode==='walk'){audio();walk=1}});for(const e of['pointerup','pointercancel','blur'])addEventListener(e,()=>walk=0);
addEventListener('keydown',e=>{if(mode==='walk'&&(e.key==='ArrowRight'||e.key===' '&&document.activeElement.tagName!=='BUTTON')){e.preventDefault();walk=1}});addEventListener('keyup',()=>walk=0);
function here(){if(mode!=='walk')return;walk=0;const k=idx();if(k===3){t=Math.max(t,.985);pull();return fin()}sg.v=-1;put('',['아직 개울까지 오지도 않았다.','여기는 아니다. 진흙탕이라 못 건너고 더 갔다.','아직 아니다. 조금 더 가서 건넜다.'][k])}
/* 남은 줄이 다 올 때까지 기다렸다가 끝낸다 */
function fin(){if(txt.length<4){pull();return later(60,fin)}play('');cancelAnimationFrame(raf);sg();$('me').className='on';ht.innerHTML='';snd('wet1',.7);snd('wet2',.7,.5);snd('wet3',.6,1);talk([['',txt[3]]],()=>{$('me').className=$('pn').className='';$('tr').innerHTML=own('dr');amb({});snd('cloth',.3);nx()})}
const own=c=>`<circle cx="672" cy="246" r="17" stroke="#d0463c" stroke-width="5" pathLength="1" class="${c}"/><path d="M672 226C676 206 668 190 673 168" stroke="#d0463c" stroke-width="6" pathLength="1" class="${c}"/>`;
function begin(){bg('t');bd.innerHTML='';map();txt=[];asked=0;sg.v=-1;table(true);snd('silk',.75)}
function on(w,s){
 if(mode==='walk'||(!txt.length&&!w)){txt.push(s);if(txt.length===1){play('walk');t=0;seg=-1;walk=0;stp=0;lt=performance.now();$('pn').className=$('me').className='on';sg();ht.innerHTML='<span>누르고 있으면 그날 걸은 길을 따라갑니다</span>';btn(ht,'여기로 건넜습니다',here,'k');raf=requestAnimationFrame(tick)}return}
 if(txt.length<4){txt.push(s);return}
 if(/^틀림없소/.test(s))table(false);
 if(/^허유가 붓을/.test(s)){table(true);$('nf').innerHTML='<path class="dr" pathLength="1" d="M656 138L653 206"/><path class="dr" pathLength="1" d="M688 138L685 206"/>';snd('write',.8)}
 show(w,s)}
""")
PLAY['names']=dict(ch='2 12',IMG={'t':('bg/ch2_sleepless.webp',None,1400),'sub':('bg/ch1_subway.webp',None,1500)},PO={},SND='page2 open close write rub',CSS=r"""
#bk .w{display:flex;align-items:center;justify-content:center}#ls{display:grid;gap:.25em;font-size:clamp(26px,5.6vh,46px);line-height:1.5}#ls p{font-weight:800;display:flex}.nm{position:relative;display:inline-block;color:#1b1f23;transform:rotate(var(--r2)) translateX(var(--x));letter-spacing:.06em;font-variant-ligatures:none}.nm.no{color:transparent}.nm.sm{opacity:.62;filter:blur(1.1px);text-shadow:5px 1px 6px #1b1f23b0,-4px 2px 9px #1b1f2390}
.nm.go{animation:go 1.1s both}@keyframes go{from{clip-path:inset(-10% 100% -10% -5%)}to{clip-path:inset(-10% -10% -10% -5%)}}
.nm.empty:after{content:'';position:absolute;left:0;right:-1.2em;bottom:.1em;height:1px;background:#1b1f2355}
.old #bk{filter:brightness(.88)}.old #bk .w:after{content:'';position:absolute;inset:0;background:radial-gradient(26% 24% at 70% 72%,#4b454055,transparent),radial-gradient(22% 20% at 22% 18%,#4b454040,transparent)}
@media(max-height:500px) and (orientation:landscape){#ls{font-size:27px;grid-auto-flow:column;gap:1.1em}}
""",JS=r"""
const N=['조평','왕삼','조노','소칠','석두'],R=[[-1.5,2],[1,0],[-2,5],[1.5,1],[-1,4]];let U;
function page(on,old){bd.className=old?'old':'';bd.innerHTML=`<div id="bk"><div class="w"><div id="ls">${N.map((n,i)=>`<p><span class="nm ${on.includes(i)?'':'no'} ${i===4&&O.smear?'sm':''}" data-t="${n}" style="--r2:${R[i][0]}deg;--x:${R[i][1]}%">${n}</span></p>`).join('')}</div></div></div>`}
const nm=i=>bd.querySelectorAll('.nm')[i],wr=i=>{nm(i).classList.remove('no');nm(i).classList.add('go');snd('write',.8)};
const was=()=>O.me?[0,1,2,3,4]:[1,2,3,4];
function begin(){bg(O.sub?'sub':'t')}
function on(w,t){
 if(t.startsWith('맨 뒷장을 펴고')){page([]);table(true);snd('open',.6);play('');put('',t);later(700,()=>wr(1));later(1700,()=>wr(2));return later(2400,()=>{if(mode==='')show('',t)})}
 if(t.startsWith('석두까지')){play('');put('',t);wr(3);later(900,()=>wr(4));return later(1700,()=>{nm(0).classList.add('empty');if(mode==='')show('',t)})}
 if(t.startsWith('조평이라고 적었다')){const e=nm(0);e.classList.remove('no','empty');play('rub');put('','');U=rub(e,'write',()=>{show('',t);last=Date.now()+900},.62);return hint('빈 줄을 문질러 이름을 적으세요',()=>U.end())}
 if(t.startsWith('비워 뒀다')){nm(0).classList.remove('empty');return show('',t)}
 if(t.startsWith('책 맨 뒷장에')){page(was());table(true);snd('open',.6);play('');put('',t);return later(900,()=>{play('rub');U=rub(nm(4),'smear',nx,.9);hint('석두의 이름을 문질러 보세요',()=>U.end())})}
 if(t.startsWith('숯만 번지고')){nm(4).classList.add('sm');return show('',t)}
 if(t.startsWith('맨 뒷장, 흙물')){page(was(),1);table(true);snd('page2',.6)}
 show(w,t)}
""")

# ---- 그림 위에서 움직이는 세 화면. W: 그림/ 에 둔 그림이나 assets 그림을 자르지 않고 쓴다 (파일, 너비, 색을 뺄지)
from pathlib import Path as _P
_T=_P(__file__).resolve().parent
_W=(_T/'그림위.js').read_text(encoding='utf8');_C=(_T/'그림위.css').read_text(encoding='utf8')
PLAY['dig8']=dict(ch=8,IMG={'night':('bg/ch9_night.webp',None,1500)},PO={},LOOP=dict(sleep=4.45),SND='ax1 ax2 dig1 dig2 wind cloth sleep',CSS=r"""
#dk{position:absolute;inset:0;z-index:5;background:#040506;animation:dk 1.6s;overflow:hidden}@keyframes dk{from{opacity:0}}#dk.out{opacity:0;transition:opacity 1.4s}
#br{position:absolute;left:-10%;right:-10%;bottom:-35%;height:90%;background:radial-gradient(closest-side,#9fb0bd42,transparent);animation:br 3.4s ease-in-out infinite;transition:opacity .5s;transform-origin:50% 100%}@keyframes br{0%,100%{transform:scaleY(.62);opacity:.35}42%{transform:scaleY(1.05);opacity:1}}#dk.hold #br{animation-play-state:paused;opacity:0!important;filter:opacity(0)}
#wd span{position:absolute;font-weight:800;color:#e9edef;line-height:1.2;white-space:nowrap;transition:opacity 1.6s;opacity:.26}#wd span.n{opacity:1;transition:none;animation:kn .16s 2 alternate}@keyframes kn{to{transform:translateY(5px)}}#wd span.r{animation:rs .5s cubic-bezier(.2,.9,.3,1)}@keyframes rs{from{transform:translateY(-22px);opacity:0}40%{transform:translateY(5px);opacity:1}}
""",JS=r"""
const dk=document.createElement('div');dk.id='dk';dk.hidden=true;dk.innerHTML='<i id="br"></i><div id="wd"></div>';$('sh').after(dk);$('tx').style.zIndex=6;$('top').style.zIndex=7;
const say=t=>{const s=$('say');s.textContent=t;s.classList.remove('in');void s.offsetWidth;s.classList.add('in')};let DUG='나무를 찍는 소리가 잠깐 멎더니 흙 파는 소리가 뒤따랐다.';
/* 꾹 누르는 동안만 숨을 참고, 그동안만 땅 밑이 들린다(모두 6초). 손을 떼면 숨을 쉬고, 다시 누르면 멈춘 데서 이어진다. 건너뛰기는 늘 보인다 */
function hear(){play('hear');put('','');amb({sleep:.3});dk.className='';dk.hidden=false;const w=$('wd');w.innerHTML='';
const word=(t,x,y,s,c)=>{const e=document.createElement('span');e.textContent=t;e.style.cssText=`left:${x}%;top:${y}%;font-size:${s}`;e.className='n '+(c||'');w.append(e);setTimeout(()=>e.classList.remove('n'),c?1300:420)};
const knock=k=>{snd(k,1);try{navigator.vibrate&&navigator.vibrate(22)}catch(e){}};
const E=[[800,()=>{word('딱.',30,44,'clamp(38px,6vw,64px)');knock('ax1')}],[1700,()=>{word('딱.',52,35,'clamp(46px,7.4vw,82px)');knock('ax2')}],[2600,()=>say(DUG)],[3300,()=>{word('푹.',36,14,'clamp(40px,6.2vw,68px)','r');knock('dig1')}],[4600,()=>{word('푹.',57,17,'clamp(44px,6.8vw,76px)','r');knock('dig2')}],[6000,null]];
let i=0,t=0,h=0,p=0,iv,tip=0;const HT='화면을 꾹 누르고 있으면 숨을 참는다';
const rest=()=>{dk.classList.remove('hold');amb({sleep:.3});if(i<3)say('내 숨소리만 크게 들렸다.');hint(HT,done)};
const down=e=>{if(h||e.target.closest&&e.target.closest('button'))return;audio();h=1;p=performance.now();dk.classList.add('hold');amb({});if(i<3)say('숨을 참았다.');hint('그대로 누르고 있는다',done)},upx=()=>{if(!h)return;h=0;rest()};
const kd=e=>{if((e.key===' '||e.key==='Enter')&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)down(e)}},ku=e=>{if(e.key===' '||e.key==='Enter')upx()},cm=e=>e.preventDefault();
const L=[['pointerdown',down],['pointerup',upx],['pointercancel',upx],['blur',upx],['keydown',kd],['keyup',ku],['contextmenu',cm]];L.forEach(([a,b])=>addEventListener(a,b));
const off=()=>{clearInterval(iv);L.forEach(([a,b])=>removeEventListener(a,b))};
function done(){off();if(mode==='gone')return;ht.innerHTML='';play('');put('','');dk.className='out';amb({wind:.25});setTimeout(()=>{if(mode!=='gone')nx()},900)}
iv=setInterval(()=>{if(mode==='gone'){off();return}if(!h)return;const n=performance.now();t+=Math.min(200,n-p);p=n;while(i<E.length&&t>=E[i][0]){const g=E[i++][1];if(!g)return done();g()}},40);rest()}
function begin(){bg('night');amb({wind:.25})}
/* '딱.' 두 번은 화면 가운데에 소리와 같이 뜬다. 글은 기록에만 남기고 바로 다음 줄을 받는다 */
function on(w,t){if(t.startsWith('천막은 목책에서')){const i=t.indexOf(' 내 숨소리만');if(i>0)t=t.slice(0,i)}   /* 숨소리와 숨 참는 글은 누를 때 나온다 */
 if(t.startsWith('딱')){play('');return later(30,()=>up({t:'next'}))}
 if(t.startsWith('나무를 찍는')){DUG=t.replace(/(\s*푹\.)+$/,'');return hear()}
 show(w,t)}
""")
PLAY['fire10']=dict(ch=10,IMG={},PO={},W={'dark':('그림/들판_어둠.webp',1672,0),'lit':('그림/들판_엎드림.webp',1672,0),'run':('그림/들판_뜀.webp',1672,0)},SND='bow ig pass dirt1 bolt thud fire wind cloth',CSS=_C,JS=_W+r"""
/* 1. 불화살 */
const TO=[[699,366],[727,366],[830,364],[888,365],[946,367],[977,369],[1147,366],[1178,366],[1236,363],[1295,362]];
function field(){const o=world(1672,940);pic('dark');o.lit=pic('lit','lt');o.run=pic('run','lt');o.run.style.opacity=0;const g=cvs();o.g=g;o.L={x:836,y:790,r:0};o.ar=[];o.sp=[];let raf,pt=0,lt=0;
const mask=()=>{const f=1+.05*Math.sin(pt/70)+.04*Math.sin(pt/31),r=Math.max(1,o.L.r*f),m=`radial-gradient(ellipse ${r}px ${r*.6}px at ${o.L.x}px ${o.L.y}px,#000 18%,#000b 45%,transparent)`;for(const i of [o.lit,o.run]){i.style.webkitMaskImage=m;i.style.maskImage=m}};
const flame=(x,y,k)=>{g.globalCompositeOperation='lighter';let G=g.createRadialGradient(x,y,0,x,y,46*k);G.addColorStop(0,'rgba(255,150,60,.55)');G.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=G;g.fillRect(x-50*k,y-50*k,100*k,100*k);for(let i=0;i<4;i++){const a=Math.sin(pt/(60+i*17)+i)*3*k,h=(17-i*3)*k*(1+.16*Math.sin(pt/(43+i*9)));g.fillStyle=['rgba(255,96,24,.5)','rgba(255,140,44,.6)','rgba(255,196,96,.75)','rgba(255,240,206,.9)'][i];g.beginPath();g.moveTo(x-(6-i*1.2)*k,y);g.quadraticCurveTo(x-(7-i*1.4)*k,y-h*.5,x+a,y-h);g.quadraticCurveTo(x+(7-i*1.4)*k,y-h*.5,x+(6-i*1.2)*k,y);g.quadraticCurveTo(x,y+4*k,x-(6-i*1.2)*k,y);g.fill()}g.globalCompositeOperation='source-over'};
const loop=t=>{if(W!==o)return;raf=requestAnimationFrame(loop);const dt=Math.min(50,t-pt);pt=t;if(t-lt>45){lt=t;mask()}g.clearRect(0,0,1672,940);
 g.globalCompositeOperation='lighter';TO.forEach(([x,y],i)=>{const a=.12+.09*Math.sin(t/(90+i*13)+i*2),G=g.createRadialGradient(x,y,0,x,y,26);G.addColorStop(0,`rgba(255,150,70,${a+.12})`);G.addColorStop(1,'rgba(255,110,40,0)');g.fillStyle=G;g.fillRect(x-26,y-26,52,52)});g.globalCompositeOperation='source-over';
 if(o.F){if(o.F.v){g.strokeStyle='#6d5136';g.lineWidth=3;g.beginPath();g.moveTo(o.F.x,o.F.y);g.lineTo(o.F.x-o.F.v[0]*46,o.F.y-o.F.v[1]*46);g.stroke()}flame(o.F.x,o.F.y,o.F.k);if(Math.random()<.5)o.sp.push({x:o.F.x,y:o.F.y,a:Math.random()*20-10,b:-Math.random()*26,l:1})}
 o.sp=o.sp.filter(s=>(s.l-=dt/700)>0);for(const s of o.sp){s.x+=s.a*dt/1000;s.y+=s.b*dt/1000;g.fillStyle=`rgba(255,${150+60*s.l|0},90,${s.l*.8})`;g.fillRect(s.x,s.y,2,2)}
 o.ar=o.ar.filter(a=>t<a.t+a.d+900);for(const a of o.ar){const p=(t-a.t)/a.d;if(p<0)continue;const q=Math.min(1,p),P=u=>[lerp(a.x0,a.x1,u),lerp(a.y0,a.y1,u)-Math.sin(Math.PI*u)*a.h],e=P(q),b=P(Math.max(0,q-a.l));g.strokeStyle=`rgba(${a.c},${p>1?Math.max(0,.8-(p-1)):.85})`;g.lineWidth=lerp(a.w0,a.w1,q);g.beginPath();g.moveTo(...b);g.lineTo(...e);g.stroke()}};
raf=requestAnimationFrame(loop);o.off=()=>cancelAnimationFrame(raf);mask();return o}
const wide=()=>port()?[640,430,900]:[760,450,1672];
let left=0;
function aim(opts){play('fire');const o=W;o.F={x:836,y:796,k:1.5};o.L={x:836,y:800,r:150};amb({wind:.2,fire:.35});snd('ig',.55);wo.classList.add('aim');
let fin=0;const shoot=async(x,y)=>{if(fin||mode==='gone')return;fin=1;wo.classList.remove('aim');$('nt')?.remove();ht.innerHTML='';$('ch').innerHTML='';$('tx').className='';put('','');left=x<620;
 const D=1250,x0=836,y0=796,t0=performance.now();snd('bow',1);snd('pass',.5,.02);buzz(18);amb({wind:.2});
 await new Promise(ok=>{const st=()=>{if(W!==o)return ok();const u=Math.min(1,(performance.now()-t0)/D),p=v=>[lerp(x0,x,v),lerp(y0,y,v)-Math.sin(Math.PI*v)*330],a=p(u),b=p(Math.max(0,u-.02)),l=Math.hypot(a[0]-b[0],a[1]-b[1])||1;o.F={x:a[0],y:a[1],k:lerp(1.5,.72,u),v:[(a[0]-b[0])/l*lerp(1,.6,u),(a[1]-b[1])/l*lerp(1,.6,u)]};o.L={x:lerp(x0,x,u),y:lerp(y0,y,u),r:lerp(110,150,u)*(.35+.65*Math.abs(2*u-1))};if(u<1)requestAnimationFrame(st);else ok()};setTimeout(()=>{if(W===o)cam(x,y-10,port()?560:land()?1150:1120)},260);st()});
 if(mode==='gone')return;o.F={x,y,k:.72,v:[(x-x0)/900,.62]};snd('dirt1',.8);snd('ig',.4,.1);amb({wind:.2,fire:.3});
 const t1=performance.now();await new Promise(ok=>{const st=()=>{if(W!==o)return ok();const u=Math.min(1,(performance.now()-t1)/1500);o.L.r=lerp(150,left?345:300,1-Math.pow(1-u,3));if(u<1)requestAnimationFrame(st);else ok()};st()});
 if(mode!=='gone')opts.find(([t])=>t.includes('왼쪽')===left)[1]()};
const pd=e=>{if(!wo.classList.contains('aim'))return;const x=(e.clientX-o.x)/o.s,y=(e.clientY-o.y)/o.s;if(e.clientY>$('tx').getBoundingClientRect().top)return;e.preventDefault();audio();shoot(Math.max(280,Math.min(1190,x))<620?Math.max(330,Math.min(470,x)):Math.max(880,Math.min(1120,x)),Math.max(462,Math.min(498,y)))};wo.onpointerdown=pd;
$('ch').innerHTML='';$('tx').className='ch';for(const[t]of opts)btn($('ch'),t,()=>shoot(t.includes('왼쪽')?400:1000,478));
$('nt')?.remove();const n=document.createElement('p');n.id='nt';n.textContent='들판을 바로 눌러도 그 자리로 쏜다.';$('ch').after(n)}
function volley(back,n=14){const o=W;if(!o||!o.ar)return;const t=performance.now();for(let i=0;i<n;i++){const w=150+i*(back?90:75)+Math.random()*80,x=back?820+Math.random()*340:330+Math.random()*300,y=back?380+Math.random()*20:430+Math.random()*110,x0=back?x:300+Math.random()*1000,y0=back?y:800;o.ar.push(back?{t:t+w,d:760,x0:x,y0:y,x1:200+Math.random()*1200,y1:830+Math.random()*60,h:240,l:.06,w0:1,w1:4,c:'150,160,172'}:{t:t+w,d:680,x0,y0,x1:x,y1:y,h:170,l:.09,w0:3.4,w1:1.4,c:'214,190,160'});if(i%2===0)snd('bow',back?.3:.62,w/1000);if(back&&i%2)snd('thud',.55,(w+700)/1000)}}
const hot={run(){if(!W||!W.run)return;W.run.style.opacity=1;W.lit.style.opacity=0;setTimeout(()=>volley(0),250)},back(){if(!W)return;cam(...wide());volley(1);const o=W,t=performance.now(),r0=o.L.r;const st=()=>{if(W!==o)return;const u=Math.min(1,(performance.now()-t)/2600);o.L.r=lerp(r0,90,u);if(o.F)o.F.k=lerp(.72,.3,u);if(u<1)requestAnimationFrame(st)};st();amb({wind:.25,fire:.12})},shout(){snd('thud',1);snd('bolt',.8,.5);buzz([30,120,30]);if(W)cam(300,560,port()?520:900)}};
ask=aim;
function begin(){field();cam(...wide(),true);W.F={x:836,y:796,k:.01};W.L={x:836,y:800,r:1};amb({wind:.25})}
function on(w,t){
 if(t.startsWith('가운데는 횃불이')){W.F.k=1.5;W.L.r=150;snd('ig',.55);amb({wind:.2,fire:.35})}
 if(w==='궁수'){play('');put(w,t);return later(60,()=>up({t:'next'}))}
 if(t.startsWith('저기다!'))hot.run();
 if(t.startsWith('곧 저쪽에서도'))hot.back();
 if(t.startsWith('왼쪽 끝에서 고함'))hot.shout();
 show(w,t)}
""")
PLAY['hand10']=dict(ch=10,IMG={'scene':('bg/ch12_gate_scene.webp',None,1500)},PO={},W={'gate':('bg/ch12_gate_practice.webp',1600,1),'car':('그림/들것.webp',620,0)},SND='bolt shut drag gong fire wind cloth',CSS=_C,JS=_W+r"""
/* 문짝: 열린 그림의 두 짝을 세로로 잘게 썰어, 경첩을 축으로 돌아간 만큼 그린다 */
function leaf2(o){const g=o.g;g.clearRect(0,0,1600,900);if(o.op>.985&&!o.walk)return;
if(o.op<=.985)for(const[h,i,ht,it,hb,ib,c]of[[329,684,112,206,664,632,811.5],[1293,955,112,206,664,632,811.5]]){const e=lerp(c,i,o.op),tt=lerp(116,it,o.op),bb=lerp(662,ib,o.op),n=Math.ceil(Math.abs(e-h)),sg=Math.sign(e-h);for(let k=0;k<n;k++){const u=k/n,sx=h+(i-h)*u,s0=lerp(ht,it,u),s1=lerp(hb,ib,u),d0=lerp(ht,tt,u),d1=lerp(hb,bb,u);g.drawImage(o.im,sx-(sg<0?1.6:0),s0,1.6,s1-s0,h+sg*k-(sg<0?1.6:0),d0,1.8,d1-d0)}}
if(o.op<.04){g.fillStyle='#0b0705';g.fillRect(810,118,3,545)}}
function door(to,ms){const o=W;if(!o)return Promise.resolve();const a=o.op,t=performance.now();return new Promise(ok=>{const st=()=>{if(W!==o)return ok();const u=Math.min(1,(performance.now()-t)/ms);o.op=lerp(a,to,u*u*(3-2*u));draw2(o);if(u<1)requestAnimationFrame(st);else ok()};st()})}
function draw2(o){leaf2(o);if(o.cr==null)return;const g=o.g,u=o.cr,h=lerp(390,225,u),w=h*o.car.width/o.car.height,y=lerp(745,652,u)+Math.sin(u*26)*4*(1-u*.6);g.save();g.globalAlpha=Math.min(1,u*8,(1-u)*5);g.filter=`brightness(${lerp(.72,.26,u)})`;g.drawImage(o.car,lerp(840,822,u)-w/2,y-h,w,h);g.restore()}
async function carry(){const o=W;if(!o)return;for(let n=0;n<3;n++){const t=performance.now();await new Promise(ok=>{const st=()=>{if(W!==o)return ok();const u=Math.min(1,(performance.now()-t)/850);o.cr=u;draw2(o);if(u<1)requestAnimationFrame(st);else ok()};st()})}o.cr=null;draw2(o)}
function handA(){play('hand');gg.innerHTML='';say('문 위의 군관이 내 손을 내려다봤다.');const H1='<span>화면을 꾹 누르면 주먹을 쥔다</span>',H2='<span>손을 떼면 손이 펴진다</span>';const L=!O.end;ht.innerHTML=L?'<span>화면을 누르면 손을 편다</span>':H1;
const off=press(()=>{if(L)return;ht.innerHTML=H2;vg.className='on';snd('cloth',.3);buzz(15);say('주먹을 쥐어 보이자 군관이 고개를 저었다. 빗장은 그대로였다.');if(W)cam(811,400,port()?900:1380)},async()=>{off();ht.innerHTML='';vg.className='';play('');if(mode==='gone')return;say('손을 폈다.');snd('cloth',.25);await wait(650);if(mode==='gone')return;snd('bolt',.95);buzz(30);await wait(480);snd('drag',.7);await door(1,L?1100:1700);if(mode==='gone')return;if(O.end){last=Date.now()+200;return talk([['',O.end]],()=>end('open'))}say('다친 셋이 차례로 문 안으로 들어갔다.');if(W)cam(811,420,port()?860:1300);await carry();if(mode==='gone')return;snd('drag',.6);await door(0,900);snd('shut',1);buzz(35);await wait(500);if(mode==='gone')return;last=Date.now()+200;talk([['','셋을 들이고, 문은 도로 닫혔다.']],()=>end('open'))})}
function handB(){play('hand');const T=O.hold;say('문 위의 군관이 아직 내 손을 기다리고 있었다.');let i=-1,t=0,p=0,h=0,iv,g=0;const NEED=[0,1700,3800,6500,9800];
const bar='<div id="hb"><i></i></div>',ah=t=>{ht.innerHTML=`<span>${t}</span>`;btn(ht,'버튼으로 고르기',pick,'s')};
const fin=v=>{clearInterval(iv);off();clearTimeout(g);ht.innerHTML='';$('hb')?.remove();vg.className='';play('');if(mode==='gone')return;if(v==='open'){snd('bolt',.95,.25);snd('drag',.7,.7)}put('','');setTimeout(()=>end(v),v==='open'?900:350)};
const pick=()=>{clearInterval(iv);off();clearTimeout(g);$('hb')?.remove();ht.innerHTML='';vg.className='';say(T[2]);ask(O.opts.map(([t,v])=>[t,()=>fin(v)]))};
const show=n=>{i=n;if(n<3)say(T[n]);else{put(...O.cry);$('hb')?.remove();$('tx').insertAdjacentHTML('beforeend',bar)}hs()};
const hs=()=>ah(i<0?'화면을 꾹 누르면 주먹을 쥔다':h?(i===3?'손을 떼면 문이 열린다. 끝까지 쥐고 있으면 안 열린다':'그대로 쥐고 있는다'):i===3?'손이 풀린다. 다시 누르면 도로 쥔다':'다시 누르면 주먹을 쥔다');
const off=press(()=>{h=1;p=performance.now();clearTimeout(g);vg.className='on';snd('cloth',.3);buzz(15);if(i<0)show(0);else hs()},()=>{h=0;vg.className='';hs();if(i===3)g=setTimeout(()=>{if(!h)fin('open')},1300)});
iv=setInterval(()=>{if(mode==='gone'){clearInterval(iv);off();return}if(!h)return;const n=performance.now();t+=Math.min(200,n-p);p=n;if(i>=0&&i<3&&t>=NEED[i+1])show(i+1);if(i===3){const k=(t-NEED[3])/(NEED[4]-NEED[3]);const b=document.querySelector('#hb i');if(b)b.style.transform=`scaleX(${Math.min(1,k)})`;if(k>=1)fin('hold')}},50);hs()}
const three=()=>{gg.innerHTML='<span>징</span><span>징</span><span>징</span>';[...gg.children].forEach((e,i)=>setTimeout(()=>{if(!e.isConnected)return;e.classList.add('n');snd('gong',.62);buzz(25)},150+i*1050))};
const end=v=>{if(mode==='gone')return;play('');up({t:'done',v})};
/* O.kind: try(저녁 연습) / litter(다친 셋) / hold(가짜 지원병 앞). 글은 게임10장장면.js 가 원고에서 떼어 준다 */
function begin(){if(O.kind==='hold'){bg('scene');amb({wind:.25,fire:.12});return handB()}
 const o=world(1600,900);pic('gate');o.g=cvs();o.im=new Image;o.im.src=A.w.gate;o.car=new Image;o.car.src=A.w.car;o.op=0;o.im.decode().then(()=>leaf2(o));cam(811,400,port()?1000:land()?1500:1560,true);amb({wind:.2,fire:.25});
 const a=()=>{three();last=Date.now()+700;talk([['',O.start]],handA)};if(O.pre)talk([['',O.pre]],a);else a()}
function on(){}
""")

# ---- 먼저 만든 화면도 연출과 같은 글자와 꾸밈으로. 책과 지도 글씨는 송명, 손으로 쓴 이름은 동해독도
_B="#bk .f,#bk .n{font-family:SM,NS;font-weight:400}#bk .f{font-size:1.72em}@media(max-width:820px) and (orientation:portrait){#bk .f{font-size:1.5em}}@media(max-width:380px) and (orientation:portrait){#bk .f{font-size:1.32em}}@media(max-height:500px) and (orientation:landscape){#bk .f{font-size:1.22em}}"
for _n,_x,_f in(
 ('book1',_B,{'SM':'화면'}),('book',_B,{'SM':'화면'}),('book5',_B,{'SM':'화면'}),
 ('list4',".ls p{font-family:BR,NS;font-weight:400;font-size:1.5em;line-height:1.75}.ls b{font-weight:400;font-size:1.5em;letter-spacing:.04em}.ls em{opacity:.95;font-size:1.2em}.ls .hd{font-size:1.65em;opacity:.8}@media(max-height:500px) and (orientation:landscape){.ls p{font-size:1.4em;line-height:1.35}}",{'SM':'이름','BR':'화면'}),
 ('names',"#ls{font-family:BR,NS;font-size:clamp(36px,7.4vh,62px);line-height:1.25}#ls p{font-weight:400}@media(max-height:500px) and (orientation:landscape){#ls{font-size:38px}}",{'SM':'이름','BR':'화면'}),
 ('road',".lb{font:400 31px SM,NS}@media(max-height:500px) and (orientation:landscape){.lb{font-size:36px}}",{'SM':'화면'}),
 ('dig8',"",{'SM':'화면'}),('fire10',"",{'SM':'이름'}),('hand10',"",{'SM':'화면'})):
    PLAY[_n]['CSS']+=(_T/'연출.css').read_text(encoding='utf8')+_x;PLAY[_n]['FT']=_f

# ---- 6장 말발굽, 7장 망루, 12장 편지 태우기와 눈 감기 ----
_R=lambda f:(_T/f).read_text(encoding='utf8')
_E=_R('연출.js')
_P=lambda *k:{x:(f'그림/{x}.webp',0,2) for x in k}
_PO7={'왕삼':'wangsam','조노':'jono'}
PLAY['moor']=dict(ch=6,IMG={},PO=_PO7,W=_P('road','host','horse','hoof','spear','mud'),FT={'SM':'이름'},LOOP=dict(hoof=7.6),SND='cloth wind bow thud bolt hoof near neigh stomp slam',CSS=_C+_R('연출6_7.css')+_R('연출.css'),JS=_R('연출6_7.js')+_E+r"""
const CUE=[
 ['발밑에서 땅이',t=>[act(()=>{W.want=.55;amb({hoof:.42,wind:.2});shake(3,1600)}),t]],
 ['창끝 낮춰!',t=>[act(()=>{W.lw=1;W.want=.8;buzz(20);snd('cloth',.5);snd('cloth',.35,.09);snd('bolt',.22,.16);shake(4,300);amb({hoof:.6,wind:.15})}),t]],
 ['적 기병들이 비스듬히',t=>[fx('cross'),...cut(t,'관우를 피한')]],
 ['곁의 병사가 뒷걸음치는',t=>{const[a,b,c]=cut(t,'말 어깨에','입에 튄');return[a,n=>hit(n,run),b,c]}],
 ['왕삼이 내 위에',t=>{const[a,b,c,d]=cut(t,'무릎 아래가','조노가 겨드랑이를','떨어진 창을');return[fx('up'),a,b,c,fx('again'),d]}],
 ['내 자리로 돌아가',t=>[fx('stand'),t]],['창을 받아 쥐고',t=>[fx('stand'),t]],
 ['왕삼이 양옆에 붙으라고',t=>{const[a,b]=cut(t,'꽂아 둔 창을');return[a,fx('stand'),b]}],['부상자를 넘기고',t=>{const[a,b]=cut(t,'꽂아 둔 창을');return[a,fx('stand'),b]}]];
function begin(){FXD.road()}
""")
PLAY['tower']=dict(ch=7,IMG={},PO=_PO7,W=_P('hill','sol','flag'),FT={'SM':'이름'},SND='cloth wind bow thud launch stone crack fall rail miss cheer',CSS=_C+_R('연출6_7.css')+_R('연출.css'),JS=_R('연출6_7.js')+_E+r"""
const CUE=[
 ['아침 사격이 시작되자',t=>cut(t,'그 뒤에서')],
 ['장인이 마지막으로 물러나자',t=>[fx('one'),...cut(t,'돌은 가죽')]],
 ['두 번째 큰 돌은',t=>[fx('two'),...cut(t,'망루 앞면이')]],
 ['세 번째 돌을 준비하는',t=>[fx('face'),t]],
 ['나는 발석거를 돌아보지',t=>cut(t,'조노가 "붙어')],
 ['등 뒤에서 큰 틀이',t=>[n=>{OVER=t;boom(n,run)}]],
 ['적 보병들이 뒤를',t=>[fx('cheer'),t]],
 ['큰 돌 하나가 가죽',t=>[fx('tri'),...cut(t,'세 번째 돌은')]],
 ['적은 한꺼번에 활을',t=>[fx('hush'),t]],
 ['등 뒤에서 다시 구령이',t=>{const[a,b,c]=cut(t,'가장 가까운','곁의 망루에서는');return[n=>{OVER=a;boom3(n,run)},b,c]}],
 ['세 번째 망루는 버텼다',t=>[fx('third'),...cut(t,'군관 하나가')]],
 ['유엽의 전령이',t=>{const[a,b]=cut(t,'처음 몇 발은');return[a,fx('throw3'),b]}],
 ['우리 앞의 사격이 멎었다',t=>[fx('wide','hush','still7'),t]],
 ['왕삼이 방패를 치켜든',t=>{const[a,b]=cut(t,'그 뒤를 따라');return[a,fx('cheer'),b]}]];
function begin(){FXD.hill()}
""")
_LE=lambda k:"document.documentElement.style.setProperty('--le',`url(${A.w['"+k+"']})`);\n"
PLAY['feast']=dict(ch=12,IMG={},PO={'순유':'xunyou','조조':'caocao','허유':'xuyou'},W=_P('feast','bowl','b1','b2','b3','letter','편지'),FT={'SM':'이름','BR':'화로 쪽으로 돌아서서'},LOOP=dict(fire=7.6,crowd=22),SND='cloth page1 fire=fire12 crowd catch sigh bowl',CSS=_R('연출12.css')+_R('연출.css'),JS=_LE('편지')+_R('연출12.js')+_E+r"""
const CUE=[
 ['술잔 부딪치는 소리가',t=>[fx('hush'),t]],
 ['첫 묶음에 불이',t=>[n=>burn('1',n,run),fx('sigh'),t]],
 ['한 묶음씩 화로에',t=>[fx('loose'),t]],
 ['화로 쪽으로 돌아서서',t=>{const q=t.match(/["“](.+)["”]/);return q?[t.slice(0,q.index).trim(),n=>letter(q[1],n),n=>burn('letter',n,run)]:[t]}],
 ['그대로 불에 넣었다',t=>[n=>burn('letter',n,run),fx('plate'),t]],
 ['마지막 묶음이 다',t=>[fx('rest','noisy'),t]]];
function begin(){FXD.feast()}
""")
PLAY['sleep']=dict(ch=12,IMG={'dawn':('bg/ch14_dawn.webp',None,1400)},PO={},W=_P('sleep','sub','책장'),FT={'SM':'전부'},LOOP=dict(sleep=4.45,snore=8.6,train=4.4),SND='cloth page1 sleep snore train cough',CSS=_R('연출12.css')+_R('연출.css'),JS=_LE('책장')+_R('연출12.js')+_E+r"""
/* 책을 편다는 글 → 책 쪽 → 그 쪽을 본 다음 글 차례로 보이게, 뒷말은 들고 있다가 책 쪽 뒤에 붙인다 */
let AFT='',BOOK='',LAST=0;
const page=t=>{const[a,b]=cut(t,'뭉개져');AFT=b||'';return[a]};
const CUE=[
 ['잠이 오지 않아',page],['먹이 마르기를 기다렸다가',page],
 ['이날 밤, 조조의 군중에서',t=>{BOOK=t;const a=[n=>book(t,1,n)];if(AFT)a.push(AFT);AFT='';return a}],
 ['몸이 한쪽으로',t=>[fx('sway'),t]],
 ['여섯 해를 기다린',t=>cut(t,'늦어서 미안하다고')],
 ['곁에서 조노가 잠결에',t=>[fx('cough'),t]],
 ['눈을 감으면 바닥의',()=>[n=>eye(n,run)]],
 ['책을 품에 안고 누웠다',t=>[fx('go'),t,n=>{play('wait');put('','');FXD.home();later(2600,n)}]],
 ['책을 품에 넣고 천막',t=>[fx('stay'),t]],
 ['목책에 등을 대고',t=>[fx('out'),t]],
 ['날이 희부옇게',t=>{const[a,b]=cut(t,'관도 대목의');return BOOK&&b?[a,n=>book(BOOK,0,n),b]:[t]}],
 ['사라졌다는 줄도',t=>cut(t,'지은이한테')]];
/* 고르는 동안에도 눈을 감았다 뜰 수 있다 */
const ask0=ask;ask=o=>{if(!W)return ask0(o);let f;const g=eyeAsk(W,run,()=>f());ask0(o.map(([t,h])=>[t,()=>{f=h;g()}]))};
function begin(){FXD.sleep()}
""")

# ---- 11장 관우의 비단, 장합의 깃발 / 6장 여포가 죽은 판 수레 뒤. 아직 체험판(체험판11.py)에만 쓴다 ----
_J11=_R('연출6_7.js')+_E+_R('연출11.js');_C11=_C+_R('연출6_7.css')+_R('연출11.css')+_R('연출.css')
PLAY['silk']=dict(ch=11,IMG={},PO={'조조':'caocao'},W=_P('gatebg','jong','guan'),FT={'SM':'이름'},SND='cloth wind silk bolt',CSS=_C11,JS=_J11+r"""
const CUE=[
 ['관우는 말에서 내리지',t=>[n=>blade(n,run),t]],
 ['종자가 비단을 받아',t=>[n=>take(n,run),t]],
 ['조조의 호위 하나가',t=>{const[a,b]=cut(t,'조조가 손을 들어');return[fx('hilt'),a,fx('back'),b]}],
 ['받았으면 됐소',t=>[fx('cao'),t]]];
function begin(){FXD.silk()}
""")
PLAY['banner']=dict(ch=11,IMG={},PO={'곽가':'guojia','조홍':'caohong','가후':'jiaxu','순유':'xunyou','조조':'caocao'},W=_P('line','rider','spm','zflag'),FT={'SM':'이름'},LOOP=dict(hoof=7.6),SND='cloth wind hoof neigh slam bow',CSS=_C11,JS=_J11+r"""
const CUE=[
 ['멀찍이 따라오던 횃불들이',t=>[fx('charge'),...cut(t,'들것을 메던')]],
 ['자다 불려 나온 궁수들이',t=>[fx('shy'),t]],
 ['목책 아래 문 안쪽에서는',t=>[fx('below'),t]],
 ['행렬 꼬리에서 들것이',t=>{const[a,b,c]=cut(t,'그러자 장합의','어젯밤 우리');return[fx('turn11'),a,n=>goes(n,run),b,c]}],
 ['원소의 기병은 우리가',t=>[fx('hold11'),t]],
 ['굴러떨어졌던 부상자가',t=>[fx('foot'),t]],
 ['조조가 계단을 오르자',t=>[fx('again'),t]]];
function begin(){FXD.line()}
""")
PLAY['cart']=dict(ch=6,IMG={},PO={'왕삼':'wangsam','조노':'jono','조조':'caocao','전위':'dianwei'},W=_P('cart','charge','spear')|{'horse':('그림/말그늘.webp',0,2)},FT={'SM':'이름'},LOOP=dict(hoof=7.6),SND='cloth wind hoof near neigh stomp slam bow thud bolt cheer',CSS=_C11,JS=_J11+r"""
const CUE=[
 ['수레를 지나친 기병',t=>[fx('nearer'),t]],
 ['적장 뒤의 기병들이',t=>[fx('nearer'),t]],
 ['화살이 날아와 방패에',t=>[n=>shaft(n,run),t]],
 ['창끝 낮춰!',t=>[fx('low6'),t]],
 ['맨 앞의 말이 우리 창끝',t=>{const[a,b]=cut(t,'다음 칼은');return[fx('blow'),a,fx('blow2'),b]}],
 ['언덕 뒤에서 기병들이',t=>{const[a,b,c]=cut(t,'장료가 맨 앞에','땅이 울리고');return[a,n=>pour(n,run),b,fx('rain'),c]}]];
function begin(){FXD.cart()}
""")

# ---- 8장 굴이 뚫리다(여포가 죽은 판). 아직 체험판(체험판8굴.py)에만 쓴다 ----
PLAY['gul']=dict(ch=8,IMG={},PO={'왕삼':'wangsam','조홍':'caohong'},W={'trench':('bg/ch9_trench.webp',1672,0),'tunnel':('bg/ev_tunnel.webp',1672,0),'gw':('그림/굴벽.webp',0,2),'pike':('그림/창.webp',0,2)},FT={'SM':'이름'},SND='cloth wind dig1 dig2 spill cave slam bolt pass silk bow thud stomp rail crack drag dirt1 cheer',CSS=_C+_R('연출6_7.css')+_R('연출8.css')+_R('연출.css'),JS=_R('연출6_7.js')+_E+_R('연출8.js')+r"""
/* 옆벽이 무너졌다는 글은 들고 있다가, 벽이 터지고 창이 나온 다음에 그다음 줄과 같이 보인다 */
let HELD='';
const CUE=[
 ['양쪽에서 파 온',t=>{const[a,b]=cut(t,'삽을 넘겨받으려고');return[a,fx('alarm'),b]}],
 ['어둠 속에서 방패들이',t=>[fx('war'),t]],
 ['머리 위로 화살이',t=>{const[a,b]=cut(t,'그때 목책');HELD=b||'';return[fx('wall'),a,n=>take(n,run)]}],
 ['그 구멍에서 창날이',t=>{const s=HELD?HELD+' '+t:t;HELD='';return[s]}],
 ['창날이 진기의',t=>{const[a,b,c]=cut(t,'구멍으로 투구가','뒤에서 그대로');return[fx('rip'),a,fx('helm'),b,fx('next8'),c]}],
 ['진기의 뒷덜미를',t=>{const[a,b]=cut(t,'머리 위에서');return[a,fx('bows'),b]}],
 ['아군 있다',t=>[fx('hole'),t]],
 ['왕삼이 방패를 앞세우고',t=>[fx('shield'),t]],
 ['구멍에서는 사람이',t=>[fx('crowd8'),t]],
 ['비탈까지 몇 걸음',t=>[fx('clash'),t]],
 ['둑 위 병사들이 팔을',t=>[fx('climb'),t]],
 ['시위가 한꺼번에',t=>[n=>rain8(12,n,run),t]],
 ['화살이 머리 위를',t=>[n=>rain8(20,n,run),t]],
 ['진기를 끌어안고',t=>[fx('leg'),t]]];
function begin(){FXD.gul()}
""")

# ---- 5장 안량의 군기(여포가 죽은 판). 아직 체험판(체험판5.py)에만 쓴다 ----
PLAY['yanl']=dict(ch=5,IMG={},PO={'왕삼':'wangsam'},W={'fld':('그림/백마들판.webp',0,2),'flag':('그림/안량기.webp',0,2),'men':('그림/안량군사.webp',0,2),'yan':('그림/안량.webp',0,2),'horse':('그림/적토마.webp',0,2),'spear':('그림/spear.webp',0,2)},FT={'SM':'이름'},LOOP=dict(hoof=7.6,drum5=3.690,war5=10),SND='cloth wind hoof near neigh stomp slam thud bolt silk crack cheer drum5 war5 clash1 clash2',CSS=_C11+_R('연출5.css'),JS=_J11+_R('연출5.js')+r"""
const CUE=[
 ['적의 큰 군기가',t=>{const[a,b]=cut(t,'안량이 긴 칼을');return[a,fx('push5'),b]}],
 ['그때, 붉은 말이',t=>[fx('red5'),t]],
 ['앞의 적이 밀려나자',t=>{const[a,b,c]=cut(t,'옆구리로 이미','그 틈으로');return[a,b,n=>ride(n,run),c]}],
 ['우리가 창병들을',t=>{const[a,b]=cut(t,'방패 사이로');return[n=>ride(n,run),a,fx('graze'),b]}],
 ['적들 사이가',t=>{const[a,b,c]=cut(t,'두 무기가','안량이 칼을 다시');return[fx('part5'),a,fx('clang5'),b,n=>still5(n,run),c]}],
 ['두 말이 서로를',t=>{const[a,b]=cut(t,'안량은 돌아보지');return[n=>seen(n,run),a,n=>pan5(n,run),b]}],
 ['관우가 말에서',t=>[fx('down5'),t]],
 ['안량의 군기가 바닥',t=>[n=>fell(n,run),t]],
 ['누군가 먼저',t=>[fx('rout5'),t]],
 ['적은 달아나는데',t=>[fx('ours5'),t]],
 ['내 창을 먼저',t=>[fx('lay5'),t]],
 ['옆 병사의 창대',t=>[fx('one5'),t]],
 ['두 손은 아직',t=>[fx('rest5'),t]]];
function begin(){FXD.yl()}
""")

# ---- 8장 궁수들이 내 명령을 기다린다(여포가 죽은 판). 아직 체험판(체험판8활.py)에만 쓴다. 굴 연출(gul)은 버렸다 ----
PLAY['aim']=dict(ch=8,IMG={},PO={'왕삼':'wangsam','조홍':'caohong'},W={'trench':('bg/ch9_trench.webp',1672,0),'tunnel':('bg/ev_tunnel.webp',1672,0)},FT={'SM':'이름'},LOOP=dict(war5=10,strain8=8),SND='cloth wind dig1 dig2 spill cave slam bolt silk thud stomp drag cheer war5 draw8 strain8 volley8 few8',CSS=_C11,JS=_J11+_R('연출8활.js')+r"""
const CUE=[
 ['양쪽에서 파 온',t=>{const[a,b]=cut(t,'삽을 넘겨받으려고');return[a,fx('shout8'),b]}],
 ['머리 위로 화살이',t=>{const[a,b]=cut(t,'그때 목책');return[a,fx('wall8'),b]}],
 ['그 구멍에서 창날이',t=>[fx('spear8'),t]],
 ['창날이 진기의',t=>{const[a,b]=cut(t,'뒤에서 그대로');return[a,fx('fall8'),b]}],
 ['진기의 뒷덜미를',t=>{const[a,b]=cut(t,'머리 위에서');return[a,n=>rise(n,run),b]}],
 ['왕삼이 방패를 앞세우고',t=>[fx('stay8'),t]],
 ['진기가 일어서려다',t=>[fx('ankle8'),t]],
 ['구멍에서는 사람이',t=>[fx('crowd8'),t]],
 ['비탈까지 몇 걸음',t=>[fx('drag8'),t]],
 ['둑 위 병사들이 팔을',t=>[fx('climb8'),t]],
 ['시위가 한꺼번에',t=>{const[a,b]=cut(t,'도랑을 기어오르던');return[volley(0),a,fx('down8'),b]}],
 ['둑 위에서 누군가',t=>[volley(1100),t]],
 ['진기를 끌어안고',t=>[fx('hush8'),t]],
 ['그만 쏴',t=>[fx('stop8'),t]],
 ['목책 싸움은 적이',t=>[fx('after8'),t]]];
function begin(){FXD.aim()}
""")
