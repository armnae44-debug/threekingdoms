/* ==========================================================
   v140 · 본문 사이에 끼어드는 화면
   - 보기만 하는 것: 1장 가려진 이름(book1) · 4장 순서표(list4) · 5장 하얗게 비는 책(book5, 여포를 살린 판)
   - 손으로 하는 것: 3장 바뀐 줄(book) · 9장 허유의 지도(road) · 책 맨 뒷장(names, 2장 두 번과 12장)
   - 그림 위에서 움직이는 것: 8장 땅 밑 소리(dig8) · 10장 불화살(fire10, 여포가 죽은 판) · 10장 손 펴기(hand10, 여포를 살린 판. 게임10장장면.js 가 hand() 로 연다)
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
    book1:[1,'이날 밤, 조조의 군중에서 ▒▒▒','하필','지하철에서 눈을 감았다가'],
    list4:[4,'다음 사다리 순서를 다시 짜면서'],
    book5:[5,'하비에서 확인했을 때만','전에 읽을 때는 안량을','오늘은 관우 앞에','여포.','원소가 안량을 보내 백마를 치니, 조조가','두 사람이 출전한다는','여포 하나 살렸다고'],
    book:[3,'이날 밤, 조조의 군중에서 ▒▒▒','보고 있는데, 그 줄 끝','사람들은 그가 앞일을 내다보는','원래는 없던 문장이었다','손가락으로 이름 자리를','먹만 더 번졌다','끝이 바뀌었으면 앞쪽도','그러다 손이 멈췄다','몇 장을 더 넘기자','문지르자 밑에서','닦아 내자 이름이','허저와 전위가 좌우에서','조조는 순욱과 맏아들','전위였다. 원래 이','조앙이었다. 원래 이','내가 살린 사람이','내가 살린 두 사람이'],
    road:[9,'허유의 천 앞으로 가서','갈림길 앞, 허유가 그려 둔','갈림길을 지나 개울을','여기다. 물이 얕았고','여기로 건넜습니다','허유가 천 위로 몸을','틀림없소?','예. 갈림길을 지나 이백','사람이야 아무 데로나','순유가 두 자리를 다','예. 그날 갈림길 앞은','허유가 천을 끌어당겼다','그럼 두 군데 다','허유가 붓을 들고','예. 하지만 제가 가 본','군후가 내 길잡이까지','길잡이는 내가 정하네','허유가 입을 다물자'],
    dig8:[8,'천막은 목책에서 스무','딱','나무를 찍는 소리가 잠깐 멎더니'],
    fire10:[10,'목책 앞 백 걸음에서','가운데는 횃불이 빽빽한데','하나 쏴서 비춰','불화살이 왼쪽 풀밭','저기다! 다 저기로','불화살은 횃불 사이','곧 저쪽에서도 화살이','횃불 사이에서 사다리 여섯이','왼쪽 끝으로 오던 사다리','왼쪽 끝에서 고함이'],
    names3:[12,'맨 뒷장, 흙물이 번진','맨 윗줄에는 조평이라고','맨 윗줄은 비워 둔']
  };
  /* 놀이가 끝난 바로 다음 문장. 놀이 글과 한 화면에 붙지 않게 끊는다 */
  const AFTER=['소칠은 그 뒤로 살이 붙지','열차 문이 열렸다','책을 덮는다. 잠깐 뒤에','왕삼의 이름도 빼고, 두','조대가 서던 둘째 사다리','사다리가 목책에 부딪혔다. 나무가'];
  /* 첫 문장이 판마다 다른 화면 */
  const FIRST={ book5:['하비에서 확인했을 때만','전에 읽을 때는 안량을'] };
  /* 놀이 화면 안에서 고르는 선택 */
  const ASKS={ names1:['toprow'], road:['a10_report','b11_report'], fire10:['fire10'] };
  const FILE=k=>'assets/play/'+(k.startsWith('names')?'names':k)+'.html';
  const SHUT={ names1:'close', names2:'close', book:'close', book1:'close', book5:'close', names3:'' };
  const top=()=>(((MS.state()||{}).choices||{})[2]||{}).toprow;
  const OPT={ names2:()=>({me:top()==='write'}), names3:()=>({me:top()==='write',smear:MS.label('석두 죽음',2)===true,sub:1}) };
  const plain=t=>String(t||'').replace(/<[^>]*>/g,'').trim();
  const chNow=()=>{ const s=MS.state(); return s&&s.ch; };
  const has=(k,t)=>LINES[k].slice(1).some(h=>t.startsWith(h));

  const st=document.createElement('style'); st.id='css140';
  st.textContent='#play140{position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483000;background:#090b0d;opacity:0;transition:opacity .6s}#play140.on{opacity:1}#cr140{margin:14px 0 10px;font-size:12px;line-height:1.6;opacity:.65}#cr140 a{color:inherit}@media(max-height:700px){#cr140{margin:6px 0;font-size:11px;line-height:1.45}#set110>*{max-height:100vh;max-height:100dvh;overflow-y:auto;box-sizing:border-box}}';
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
  function close(){ const c=cur; if(!c) return; cur=null; clearTimeout(c.t); const s=SHUT[c.k]; post(c,{t:'bye',shut:s});
    c.el.style.pointerEvents='none'; setTimeout(()=>c.el.classList.remove('on'),s?500:0); setTimeout(()=>c.el.remove(),s?1300:700); try{ window.focus(); }catch(e){} }
  addEventListener('message',e=>{ const c=cur, m=e.data; if(!c||!m||!m.play140||e.source!==c.el.contentWindow) return;
    if(m.t==='ready'){ if(c.ready) return; c.ready=true; clearTimeout(c.t); c.pending=null; c.el.classList.add('on'); let o=c.data||{}; try{ if(OPT[c.k]) o=OPT[c.k](); }catch(x){}
      const b=c.box; c.box=[]; post(c,{t:'open',o,vol:vol(),quiet:muted()}); b.forEach(x=>post(c,x)); }
    else if(m.t==='next'){ const f=c.wait; c.wait=null; if(f) f(); }
    else if(m.t==='done'){ const f=c.done; c.done=null; close(); if(f) f(m.v); }
    else if(m.t==='pick'){ const f=c.pick; c.pick=null; if(f) f(m.i); } });

  const ALL=[].concat(...Object.keys(LINES).map(k=>LINES[k].slice(1).map(h=>[LINES[k][0],h])));
  const brk=MS_BREAK; MS_BREAK=function(t){ if(brk(t)) return true; try{ const p=plain(t), ch=chNow(); return ALL.some(([c,h])=>c===ch&&p.startsWith(h))||([1,2,4,10,12].includes(ch)&&AFTER.some(h=>p.startsWith(h))); }catch(e){ return false; } };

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
    if(cur&&!(info&&(ASKS[cur.k]||[]).includes(info.key))) close();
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
  if(ok){ const p=document.createElement('p'); p.id='cr140'; p.innerHTML='일부 효과음: “Oculus Audio Pack 01”, Oculus VR, LLC, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, 편집해서 사용. “Fire ignition” 34172, Glaneur de sons(Freesound), <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>, 편집해서 사용'; ok.before(p); }

  window.play140={ LINES, now:()=>cur&&cur.k, broken:()=>broken, hand };
})();
