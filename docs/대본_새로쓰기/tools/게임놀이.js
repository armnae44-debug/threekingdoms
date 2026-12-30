/* ==========================================================
   v140 · 본문 사이에 끼어드는 화면
   - 보기만 하는 것: 1장 가려진 이름(book1) · 4장 순서표(list4) · 5장 하얗게 비는 책(book5, 여포를 살린 판)
   - 손으로 하는 것: 3장 바뀐 줄(book) · 9장 허유의 지도(road) · 책 맨 뒷장(names, 2장 두 번과 12장)
   - 그림 위에서 움직이는 것: 8장 땅 밑 소리(dig8) · 10장 불화살(fire10, 여포가 죽은 판) · 10장 손 펴기(hand10, 여포를 살린 판. 게임10장장면.js 가 hand() 로 연다)
   - 연출: 6장 말발굽(moor, 여포를 살린 판) · 7장 망루(tower) · 12장 편지 태우기(feast) · 12장 눈 감기(sleep)
     6장 수레 뒤 반격(cart, 여포가 죽은 판) · 11장 관우의 비단(silk, 여포를 살린 판) · 11장 장합의 깃발(banner, 여포가 죽은 판) · 5장 안량의 군기(yanl, 여포가 죽은 판) · 8장 궁수들이 기다린다(aim, 여포가 죽은 판)
   - 화면은 assets/play/*.html(tools/놀이/만들기.py 가 만든다). 글은 원고에서 한 줄씩 건네준다
   - LINES 의 첫머리는 원고 문장 앞부분이다. 원고를 고치면 연결검사.py 가 끊긴 곳을 알려 준다
   - 화면을 못 열면 원고 글이 평소처럼 그대로 나온다
   tools/게임에넣기.py 가 index.html 끝에 넣는다. index.html 에서 손으로 고치지 않는다.
   ========================================================== */
(function(){
  if(typeof MSG==='undefined'||typeof MS==='undefined') return;
  const LINES={
    names1:[2,'맨 뒷장을 펴고, 숯 토막으로','소칠을 적으려다 손이 멈췄다','석두까지 적고 나니','조평이라고 적었다. 여기서는','비워 뒀다. 조평이라고 적으면'],
    names2:[2,'책 맨 뒷장에 적은 이름도','숯만 번지고 석두라는'],
    book1:[1,'이날 밤, 조조의 군중에서 ▒▒▒','하필','이런 줄은 없었다'],
    list4:[4,'다음 사다리 순서를 다시 짜면서'],
    book5:[5,'하비에서 확인했을 때만','전에 읽을 때는 안량을','오늘은 관우 앞에','여포.','원소가 안량을 보내 백마를 치니, 조조가','두 사람이 출전한다는','여포 하나 살렸다고'],
    yanl:[5,'안량의 군기가 다시','그때, 붉은 말이 보인다','전령의 말을 듣고 돌아선','우리가 창병들을 막고','적병들이 양옆으로 밀려난다','두 말이 엇갈리는 순간','관우가 말에서 내려','안량의 군기가 바닥으로','군기 옆에 있던 병사들부터','적은 달아나는데 우리 앞줄은','내가 방패를 내리자','이제 내려도 돼','알겠습니다.','대답만 하고 방패는','나리, 쫓습니까','쫓지 마시오. 흩어진'],
    aim:[8,'양쪽에서 파 들어온','목책 위로 사다리 끝이','파던 사람은 계속 파라','머리 위로 화살이 날아다니는데도','그 구멍에서 창날이','창은 진기의 옷만','이번에는 적병 하나가','진기의 뒷덜미를','비키십시오! 거기','고개를 드니 둑 위에서','쏘지 마! 우리부터','왕삼이 방패를 들고 뛰어내려','진기는 일어서려다','구멍에서는 적이 계속','끌고 가십쇼!','올라가는 비탈까지','둑 위에서 병사들이 손을','이제 쏴!','화살이 한꺼번에','나는 둑 위에 그대로','나리도 좀 비키십쇼','손바닥이 화끈거려서','쏴! 지금 쏴!','궁수들이 머뭇거렸다','쏘라고!','화살이 머리 바로','진기를 끌어안고','허벅지에 화살이','진기가 그걸 내려다보다가','나리.','뽑으려고 손을','그만 쏴!','화살이 멈추자','적이 사다리를 걷어','도랑에 남은 적은','도랑에는 화살에 맞은','우리 쪽은 다친 사람','다 올라왔습니다.','네가 쏘라 했느냐','예.','그럼 군의한테는','조노가 진기의 발목에','군의가 달려와 진기의','우리 화살입니다. 제가'],
    book:[3,'이날 밤, 조조의 군중에서 ▒▒▒','보고 있는데, 그 줄 끝','사람들은 그가 앞일을 내다보는','원래는 없던 문장이었다','손가락으로 이름 자리를','먹만 더 번졌다','끝이 바뀌었으면 앞쪽도','그러다 손이 멈췄다','몇 장을 더 넘기자','문지르자 밑에서','닦아 내자 이름이','허저와 전위가 좌우에서','조조는 순욱과 맏아들','전위였다. 원래 이','조앙이었다. 원래 이','내가 살린 사람이','내가 살린 두 사람이'],
    road:[9,'허유의 천 앞으로 가서','갈림길 앞, 허유가 그려 둔','갈림길을 지나 개울을','여기다. 물이 얕았고','여기로 건넜습니다','허유가 천 위로 몸을','틀림없소?','예. 갈림길을 지나 이백','사람이야 아무 데로나','순유가 두 자리를 다','예. 그날 갈림길 앞은','허유가 천을 끌어당겼다','그럼 두 군데 다','허유가 붓을 들고','예. 하지만 제가 가 본','군후가 내 길잡이까지','길잡이는 내가 정하네','허유가 입을 다물자'],
    dig8:[8,'천막은 목책에서 스무','딱','나무를 찍는 소리가 잠깐 멎더니'],
    fire10:[10,'목책 앞 백 걸음에서','가운데는 횃불이 빽빽한데','하나 쏴서 비춰','불화살이 왼쪽 풀밭','저기다! 다 저기로','불화살은 횃불 사이','곧 저쪽에서도 화살이','횃불 사이에서 사다리 넷이','왼쪽에 엎드려 있던 자들도','왼쪽 끝에서 고함이'],
    moor:[6,'발밑에서 땅이 울리더니','창끝 낮춰! 말 다리를','옆에서 소칠이 누구보다','적 기병들이 비스듬히','옆의 장수 군 방패병들','곁의 병사가 뒷걸음치는','전위의 친위병들이 달려와','허저의 호위병들이 달려와','친위병들이 달려와 말을','왕삼이 내 위에 엎어진','내 자리로 돌아가 창끝을','창을 내던지고 부상병의','돌아와 보니 왕삼이 내','왕삼이 오른손으로 내 창을','뒤로 빠지시오. 내가 서겠소','또 옵니다. 먼저 막으십시오','창을 받아 쥐고 끝을','왕삼 방패 쪽을 맡아','왕삼, 내 자리 좀 맡아','가십시오. 여긴 제가','창을 진흙에 꽂아 두고','왕삼이 양옆에 붙으라고','왕삼이 양옆 간격을','부상자를 넘기고 돌아왔을 때'],
    tower:[7,'나는 우리 병사들과 앞쪽 목책을','병기 앞 목책 끝에는','아침 사격이 시작되자','왕삼이 방패를 든 채 고개를','앞을 봐라. 깨지면','장인이 마지막으로 물러나자','우리 쪽에서 올라오던 함성이','빗나갔습니다','흙은 맞혔소. 다음','다음 돌 보시오','그렇게 말하면서 내 눈도','그사이 적이 우리 병기를','다음 발사까지는 오래','두 번째 큰 돌은','나는 그 망루만 봤다','세 번째 돌을 준비하는','나는 발석거를 돌아보지','도랑 왼쪽에서 관우의','등 뒤에서 큰 틀이','돌은 가죽째 난간을','저 망루 때문에 날마다','적 보병들이 뒤를 돌아보며','왕삼이 투구를 벗어','나리가 붙어 살던','장인들이 했소','그럼 나리는 왜 그렇게','망루가 무너졌는데 그럼','관우는 적병들이 다 물러갈','이튿날 아침 기존 발석거들이','뒤에서 첫 구령이','큰 돌 하나가 가죽','적은 한꺼번에 활을','조홍이 궁수들에게 쏘라고 하자','내가 기다리자고 했다','등 뒤에서 다시 구령이','세 번째 망루는 버텼다','유엽의 전령이 발석거','왕삼이 밖으로 나가려다가','우리 앞의 사격이 멎었다','왕삼이 방패를 치켜든 채','세 대 기다리자고 하신','언제 들었소','그 이튿날에요','왜 말 안 했소','나리도 안 하셨'],
    feast:[12,'병사 둘이 나무 상자를','허도와 우리 군중에서','술잔 부딪치는 소리가','책에서 이 대목을 읽을','원소가 한창 강할 때는','순유가 가까이 있던 나를','첫 묶음에 불이 붙었다','한 묶음씩 화로에 넣다가','그 군의가 지금 마당','화로 쪽으로 돌아서서','도로 접어 불에 넣고','그대로 불에 넣었다. 마당','마지막 묶음이 다 타고','술자리에서 제일 크게','아만. 내가 아니었으면','아만. 자네가 지금','조조가 웃었다. 허유가'],
    sleep:[12,'잠이 오지 않아 품에서','먹이 마르기를 기다렸다가','이날 밤, 조조의 군중에서 별부사마','별부사마. 오늘 내가','몸이 한쪽으로 기울었다','여섯 해를 기다린 게','지은이는 아직 나를','돌아가고 싶었다','곁에서 조노가 잠결에','아침에 내 자리가 비면','내 자리가 비면 제일','조노 소식은 내가 받겠다고','내일 점호 때 한 명도','고맙다는 말은 했는데','눈을 감으면 바닥의','책을 쥔 채 눈을','책을 품에 안고 누웠다','책을 품에 넣고 천막','목책에 등을 대고 앉았다','날이 희부옇게 밝을','사라졌다는 줄도','천막 안에서 조노가 일어나','여기 있소'],
    names3:[12,'맨 뒷장, 흙물이 번진','맨 윗줄에는 조평이라고','맨 윗줄은 비워 둔'],
    silk:[11,'병사들이 창을 거뒀','관우는 말에서 내리','저걸 한 손으로 내리','종자가 비단을 받아','조조의 호위 하나가','받았으면 됐소. 먼'],
    banner:[11,'그때 목책 위에서','기병이 붙습니다!','멀찍이 따라오던 횃','자다 불려 나온 궁','목책 아래 문 안쪽','줄곧 거리를 두고','열면 섞입니다. 문','닫으면 장합은 우리','고람부터 무기를 놓','조조는 대답하지 않','행렬 꼬리에서 들것','원소의 기병은 우리','굴러떨어졌던 부상자','함정일 수도 있다.','책에 두 장수가 넘','계단을 뛰어 내려갔','주공. 순유 공 말','장수 하나를 내주고','그럴 수도 있습니다','조조가 계단을 오르','들것은 문 앞에서','가후는 이번에는 토','주공. 장합이 진심','장합이 돌아서면?','그때는 제가 장합','조홍이 무언가 말하','병사들에게도 그대로','조조가 계단을 올라','들었느냐. 장합이','예.','대답 한번 빨랐다.'],
    cart:[6,'文 자를 박은 큰','문추입니다!','수레를 지나친 기병','적장 뒤의 기병들이','언덕 위에서 조조가 외','아직이다.','화살이 날아와 방패','창끝 낮춰! 말 다리를 노려!','옆에서 소칠이 누구보다 먼저 창끝을 내렸다.','맨 앞의 말이 우리','왕삼과 여섯을 들이','앞의 병사 하나가','등 뒤에서 전위가','조평! 그 자리 막','조노!','대답이 없었다. 아','조노! 데려가시오!','조노가 쓰러진 병사','우리 병사 둘이 남','옆의 장수 군 방패병들은 한 발 떨어져 있었다.','옆의 장수 군 방패병 하나가','수레에 몰려드는 적','지금이다. 말에 올','언덕 뒤에서 기병들']
  };
  /* 놀이가 끝난 바로 다음 문장. 놀이 글과 한 화면에 붙지 않게 끊는다 */
  const AFTER=['소칠은 그 뒤로 살이 붙지','열차 문이 열렸다','책을 덮는다. 잠깐 뒤에','흩어진 병사들을 모아 이름을','조홍은 치료받는 진기에게','왕삼의 이름도 빼고, 두','조대가 서던 둘째 사다리','사다리가 목책에 부딪혔다. 나무가','적 기병들이 말에서 내려 상자를','오후 교대 때, 병사들이','조노와 치료 막사로 가자','허유는 몇 해 뒤 업성','관우가 말 위에서 깊이 몸을','장합의 마지막 부대가 들어올'];
  /* 첫 문장이 판마다 다른 화면 */
  const FIRST={ tower:['나는 우리 병사들과 앞쪽 목책을','이튿날 아침 기존 발석거들이'], sleep:['잠이 오지 않아 품에서','먹이 마르기를 기다렸다가'], book5:['하비에서 확인했을 때만','전에 읽을 때는 안량을'] };
  /* 놀이 화면 안에서 고르는 선택 */
  const ASKS={ names1:['toprow'], road:['a10_report','b11_report'], fire10:['fire10'], moor:['fall'], feast:['oldletter'], sleep:['last'], banner:['vouch'], yanl:['lower5'], aim:['a9_breach'] };
  const FILE=k=>'assets/play/'+(k.startsWith('names')?'names':k)+'.html';
  const SHUT={ names1:'close', names2:'close', book:'close', book1:'close', book5:'close', names3:'' };
  const top=()=>(((MS.state()||{}).choices||{})[2]||{}).toprow;
  const OPT={ names2:()=>({me:top()==='write'}), names3:()=>({me:top()==='write',smear:MS.label('석두 죽음',2)===true,sub:1}) };
  const plain=t=>String(t||'').replace(/<[^>]*>/g,'').trim();
  const chNow=()=>{ const s=MS.state(); return s&&s.ch; };
  const has=(k,t)=>LINES[k].slice(1).some(h=>t.startsWith(h));

  const st=document.createElement('style'); st.id='css140';
  st.textContent='#play140{position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483000;background:#090b0d;opacity:0;transition:opacity .6s}#play140.on{opacity:1}body.on140 #stage{visibility:hidden}#cr140{margin:14px 0 10px;font-size:12px;line-height:1.6;opacity:.65}#cr140 a{color:inherit}@media(max-height:700px){#cr140{margin:6px 0;font-size:11px;line-height:1.45}#set110>*{max-height:100vh;max-height:100dvh;overflow-y:auto;box-sizing:border-box}}';
  document.head.appendChild(st);

  let cur=null;   /* {k, el, ready, wait(다음 줄로 넘기는 함수), pick, box(아직 못 보낸 말)} */
  const vol=()=>{ let v=null; try{ v=localStorage.getItem('sfx120'); }catch(e){} return v===null?.8:Math.max(0,Math.min(1,+v/100)); };   /* 효과음 크기를 따로 정해 둔 적이 있으면 그 값 */
  const muted=()=>{ try{ return !!mute85; }catch(e){ return false; } };
  function post(c,m){ m.play140=1; if(!c.ready) return c.box.push(m); c.el.contentWindow.postMessage(m,'*'); }
  function open(k){
    const el=document.createElement('iframe'); el.id='play140'; el.allow='autoplay'; el.title='놀이 화면'; el.src=FILE(k);
    const c=cur={k,el,ready:false,box:[],wait:null,pick:null};
    document.body.appendChild(el);
    c.t=setTimeout(()=>{ if(!c.ready) fail(c); },6000); el.onerror=()=>fail(c);
    return c; }
  /* 화면이 안 열리면: 기다리던 글을 평소처럼 보여 준다 */
  let broken=false;
  function fail(c){ if(cur!==c||c.ready) return; broken=true; clearTimeout(c.t); c.el.remove(); cur=null; const p=c.pending; if(p) p(); }
  function close(){ const c=cur; if(!c) return; cur=null; clearTimeout(c.t); clearTimeout(c.h); document.body.classList.remove('on140'); const s=SHUT[c.k]; post(c,{t:'bye',shut:s});
    c.el.style.pointerEvents='none'; setTimeout(()=>c.el.classList.remove('on'),s?500:0); setTimeout(()=>c.el.remove(),s?1300:700); try{ window.focus(); }catch(e){} }
  addEventListener('message',e=>{ const c=cur, m=e.data; if(!c||!m||!m.play140||e.source!==c.el.contentWindow) return;
    if(m.t==='ready'){ if(c.ready) return; c.ready=true; clearTimeout(c.t); c.pending=null; c.el.classList.add('on'); c.h=setTimeout(()=>{ if(cur===c) document.body.classList.add('on140'); },700); let o=c.data||{}; try{ if(OPT[c.k]) o=OPT[c.k](); }catch(x){}
      const b=c.box; c.box=[]; post(c,{t:'open',o,vol:vol(),quiet:muted(),font:(()=>{ try{ return localStorage.getItem('font110')||'noto'; }catch(x){ return 'noto'; } })()}); b.forEach(x=>post(c,x)); }
    else if(m.t==='next'){ const f=c.wait; c.wait=null; if(f) f(); }
    else if(m.t==='done'){ const f=c.done; c.done=null; close(); if(f) f(m.v); }
    else if(m.t==='pick'){ const f=c.pick; c.pick=null; if(f) f(m.i); } });

  const ALL=[].concat(...Object.keys(LINES).map(k=>LINES[k].slice(1).map(h=>[LINES[k][0],h,k])));   /* '예.'처럼 짧은 첫머리는 그 화면이 떠 있을 때만 끊는다 */
  const brk=MS_BREAK; MS_BREAK=function(t){ if(brk(t)) return true; try{ const p=plain(t), ch=chNow(); return ALL.some(([c,h,k])=>c===ch&&p.startsWith(h)&&(h.length>3||!!cur&&cur.k===k))||([1,2,4,5,6,7,8,10,11,12].includes(ch)&&AFTER.some(h=>p.startsWith(h))); }catch(e){ return false; } };

  const SAY=MSG.say, SCENE=MSG.scene, CHOOSE=MSG.choose, DEATH=MSG.death, START=MS.start;
  MSG.say=function(who,text,cb,kind,label){
    const self=this, a=arguments, t=plain(text);
    if(cur&&!has(cur.k,t)) close();
    if(!cur&&!broken){ const ch=chNow(), k=Object.keys(LINES).find(k=>LINES[k][0]===ch&&(FIRST[k]||[LINES[k][1]]).some(h=>t.startsWith(h))); if(k) open(k); }
    const c=cur; if(!c) return SAY.apply(self,a);
    if(!c.ready) c.pending=()=>SAY.apply(self,a);
    c.wait=cb; post(c,{t:'say',who:label||who||'',text:t});
    try{ logPush(label||who||'',who?q96(who,t):t); }catch(e){} };
  MSG.choose=function(list,timer,cb,info){
    if(cur&&!(info&&(ASKS[cur.k]||[]).includes(info.key))){ close(); const L=LOG[LOG.length-1];   /* 놀이에서 마지막으로 읽은 줄을 글 칸에 놓는다 */
      if(L&&L.who!=='선택'){ dom.who.textContent=L.who||''; dom.body.innerHTML=fmt(L.text); dom.narr.classList.add('show'); } }
    const c=cur; if(!c) return CHOOSE.apply(this,arguments);
    c.pick=i=>{ const o=list[i]; if(!o) return; try{ logPush('선택',plain(o.text)); }catch(e){} cb(o); };
    post(c,{t:'ask',list:list.map(o=>plain(o.text))}); };
  MSG.scene=function(){ close(); return SCENE.apply(this,arguments); };
  MSG.death=function(){ close(); return DEATH.apply(this,arguments); };
  MS.start=function(){ close(); return START.apply(this,arguments); };
  /* 10장 피난문: 누르면 주먹, 떼면 손을 편다. 화면을 못 열면 fail 로 돌려 원래 글과 버튼을 쓴다 */
  function hand(data,done,fail){ if(broken) return fail(); close(); const c=open('hand10'); c.data=data; c.done=done; c.pending=fail; }
  /* 놀이 소리의 출처(CC BY 4.0 이라 꼭 적어야 한다). 설정 창 맨 아래에 한 줄 */
  const set=document.getElementById('set110'), ok=set&&set.querySelector('.ok');
  if(ok){ const p=document.createElement('p'); p.id='cr140'; p.innerHTML='일부 효과음: “Oculus Audio Pack 01”, Oculus VR, LLC, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, 편집해서 사용. “Fire ignition” 34172, Glaneur de sons(Freesound), <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>, 편집해서 사용. “Horse gallop on different surfaces”, congusbongus(D4XX 녹음), <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, 편집해서 사용'; ok.before(p); }

  window.play140={ LINES, now:()=>cur&&cur.k, broken:()=>broken, hand };
})();
