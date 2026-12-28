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
function tick(n){if(mode!=='walk')return;const d=Math.min(50,n-lt);lt=n;const go=walk&&t<1;$('me').classList.toggle('w',!!go);if(go){t=Math.min(1,t+d/(seg===1?15000:9500));stp-=d;if(stp<=0){stp=seg===1?760:520;snd([['dirt1','dirt2','dirt3','dirt4'],['mud1','mud2','mud3','mud4'],['dirt1','dirt2','dirt3','dirt4'],['wet1','wet2','wet3']][seg],.6)}sg();if(t>=1)ht.querySelector('span').textContent=''}pos(0);raf=requestAnimationFrame(tick)}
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
