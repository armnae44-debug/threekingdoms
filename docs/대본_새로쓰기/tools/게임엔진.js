/* 원고 재생기. MS_DATA(게임변환.py가 만든 원고 데이터)와 MS_RULES(게임규칙.js)를 읽어 1~12장을 차례로 돌린다.
   화면은 game.say / game.choose / game.scene / game.bg 네 가지로만 건드린다(브라우저에서는 index.html의 함수, 시험할 때는 가짜). */
var MS=(function(){
const RU=MS_RULES;
const KEYS={}; /* 장마다 선택 값 이름 */
for(const ch in MS_DATA){ KEYS[ch]=new Set(MS_DATA[ch].filter(e=>e.t==='choice').map(e=>e.key)); }
/* 되풀이 선택의 범위: 선택 바로 뒤부터, 조건에 그 값 이름이 들어간 사건이 이어지는 데까지 */
const LOOP={};
for(const ch in MS_DATA){ const ev=MS_DATA[ch];
  ev.forEach((e,i)=>{ if(e.t!=='choice'||e.mode!=='repeat') return; const re=new RegExp('(^|[\\s(!,])'+e.key+'\\s*[=≠]');
    let j=i+1; while(j<ev.length&&(ev[j].c||[]).some(c=>re.test(c))) j++; LOOP[ch+':'+i]={start:i,end:j}; }); }

let S=null, game=null, warnSet=new Set();
/* 이름을 듣기 전에는 말하는 사람을 '???'로 띄운다. 그 장에서 이름이 처음 나오는 줄부터 이름을 쓴다 */
const MASK={'조노':{ch:1,id:'jono',full:'조노(趙老)'},'왕삼':{ch:2,id:'wangsam',full:'왕삼(王三)'},'소칠':{ch:2,id:'sochil',full:'소칠(小七)'}};
/* 처음 말을 걸 때만 이름을 가리는 줄. 바로 다음 줄에서 누구인지 밝혀진다 */
const VEIL=[[2,'석두','십장님. 문 쪽 자리는'],[3,'조앙','누구요. 어느 부대요']];
function veiled(n,t){ return VEIL.some(v=>v[0]===S.ch&&v[1]===n&&String(t).startsWith(v[2])); }
function known(n){ const m=MASK[n]; return !m||S.ch>m.ch||!!(S.seen&&S.seen['name:'+n]); }
function reveal(n){ S.seen=S.seen||{}; S.seen['name:'+n]=true; const m=MASK[n]; const q=game.sq&&game.sq(m.id); if(q&&q.name!==m.full){ q.name=m.full; game.render&&game.render(); } }
function syncNames(){ for(const n in MASK){ const m=MASK[n], q=game.sq&&game.sq(m.id); if(!q) continue; const nm=known(n)?m.full:'???'; if(q.name!==nm){ q.name=nm; game.render&&game.render(); } } }
function revealIn(text){ for(const n in MASK) if(!known(n)&&String(text).includes(n)) reveal(n); }
/* 죽는 판에서 되돌아갈 자리: 마지막 선택 직전의 재생기 상태와 게임 상태 */
let SNAP=null;
const clone=o=>JSON.parse(JSON.stringify(o));
function fresh(){ return {ch:1,i:0,choices:{},rnd:{},loop:null,seen:{}}; }
function M(){ return S; }

function splitTop(s,sep){ const out=[]; let d=0,cur='',i=0; while(i<s.length){ const c=s[i]; if(c==='(')d++; else if(c===')')d--;
  if(d===0&&s.startsWith(sep,i)){ out.push(cur); cur=''; i+=sep.length; continue; } cur+=c; i++; } out.push(cur); return out.map(x=>x.trim()).filter(Boolean); }

function keyCh(key,ch){ if(KEYS[ch]&&KEYS[ch].has(key)) return ch; for(let c=ch-1;c>=1;c--) if(KEYS[c]&&KEYS[c].has(key)) return c; return null; }
function rawV(key,ch){ const c=keyCh(key,ch); if(c===null) return undefined; return (S.choices[c]||{})[key]; }
function has(key,val,ch){ ch=ch||S.ch; val=String(val);
  const c=keyCh(key,ch);
  if(S.loop&&S.loop.ch===c&&S.loop.key===key&&c===S.ch) return S.loop.cur===val;
  const v=c===null?undefined:(S.choices[c]||{})[key];
  if(Array.isArray(v)) return v.map(String).includes(val);
  return v!==undefined&&String(v)===val; }

const API={
  v:(k,ch)=>rawV(k,ch||S.ch), has:(k,v,ch)=>has(k,v,ch),
  L:(n,ch)=>label(n,ch||S.ch), V:(n,ch)=>value(n,ch||S.ch), c:(s,ch)=>expr(s,ch||S.ch),
  chance:(id,p)=>{ if(S.rnd[id]===undefined) S.rnd[id]=(game.random?game.random():Math.random())<p; return S.rnd[id]; },
  bond:(id,n,m)=>game.bond(id,n,m), b:id=>game.bondOf(id), F:null, st:()=>game.state(), rec:(id,n)=>game.rec(id,n),
  susp:()=>game.susp(), alive:()=>game.alive(), addSq:(id,n,t)=>game.addSq(id,n,t), sq:id=>game.sq(id)
};
function label(name,ch){
  if(RU.L[ch]&&RU.L[ch][name]) return !!RU.L[ch][name](API);
  if(RU.G[name]) return !!RU.G[name](API);
  return undefined; }
function value(name,ch){
  for(let c=ch;c>=1;c--){ if(RU.V[c]&&RU.V[c][name]) return RU.V[c][name](API); }
  return undefined; }
let TEST=null; /* 시험용: route.py 와 같은 방식으로 조건을 판다 */
function tatom(t){ if(TEST.flags.has(t)) return true; const ne=t.indexOf('≠');
  if(ne>0){ const k=t.slice(0,ne).trim(), v=t.slice(ne+1).trim(); return !thas(k,v); }
  const eq=t.indexOf('='); if(eq>0){ const k=t.slice(0,eq).trim(), v=t.slice(eq+1).trim(); return (k in TEST.vals)?thas(k,v):false; } return false; }
function thas(k,v){ if(S.loop&&S.loop.key===k) return S.loop.cur===v; const c=TEST.vals[k]; return Array.isArray(c)?c.includes(v):c===v; }
function atom(t,ch){ t=t.trim();
  if(TEST){ if(t.startsWith('(')&&t.endsWith(')')) return expr(t.slice(1,-1),ch); if(t.startsWith('!')) return !atom(t.slice(1),ch); return tatom(t); }
  if(t.startsWith('(')&&t.endsWith(')')) return expr(t.slice(1,-1),ch);
  if(t.startsWith('!')) return !atom(t.slice(1),ch);
  if(RU.G[t]) return !!RU.G[t](API);
  let c=ch, rest=t; const m=t.match(/^(\d+)장\s+(.+)$/); if(m){ c=+m[1]; rest=m[2]; }
  const lb=label(rest,c); if(lb!==undefined) return lb;
  const ne=rest.indexOf('≠'), eq=rest.indexOf('=');
  if(ne>0||eq>0){ const neg=ne>0&&(eq<0||ne<eq); const i=neg?ne:eq; const k=rest.slice(0,i).trim(), v=rest.slice(i+1).trim();
    let ok; const jv=value(k,c);
    if(jv!==undefined) ok=String(jv)===v;
    else if(keyCh(k,c)!==null) ok=has(k,v,m?c:ch);
    else { const known=Object.keys(RU.V).some(cc=>RU.V[cc][k]); if(!known) warn(t,ch); ok=false; }
    return neg?!ok:ok; }
  warn(t,ch); return false; }
function expr(s,ch){ if(!s) return true; for(const p of splitTop(s,', ')){ if(!splitTop(p,' 또는 ').some(a=>atom(a,ch))) return false; } return true; }
function ok(e){ return (e.c||[]).every(c=>expr(c,S.ch)); }
function warn(t,ch){ const k=ch+':'+t; if(!warnSet.has(k)){ warnSet.add(k); if(game&&game.warn) game.warn(k); } }
function fill(text){ if(TEST&&TEST.slots) return String(text).replace(/\{([^{}]+)\}/g,(m0,n)=>TEST.slots[n]!==undefined?TEST.slots[n]:m0); return String(text).replace(/\{([^{}]+)\}/g,(m0,n)=>{ for(let c=S.ch;c>=1;c--){ const f=RU.S[c]&&RU.S[c][n]; if(f) return f(API); } return m0; }); }

const BGK=[[/불|화염|불길/, 'fire'],[/강|물속|육수|나루|개울|둑/, 'river'],[/연회|술/, 'feast'],[/새벽|동틀/, 'dawn'],[/군막|막사|천막|막간|본영 안|처소/, 'tent'],[/궁|허도|대궐/, 'palace'],[/들|길|평원|백마|연진/, 'field'],[/싸움|전장|목책|토산|성벽|사다리|진지/, 'battlefield'],[/밤/, 'night']];
/* 장면마다 따로 그린 배경. 장 번호(새 번호)와 장면 제목 → 그림 파일 이름 */
const SCENEBG={ '1:2. 도랑':'ch1_ditch_night', '1:4. 물':'ch1_ditch_day', '6:3. 연진 남쪽 언덕':'ch7_hill',
  '2:4. 빗':'ch2_ration_line', '2:8. 지렁이 같은 것':'ch2_camp_dusk', '2:6. 십장':'ch2_camp_autumn',
  '3:10. 모닥불':'ch4_campfire', '6:11. 철단':'ch7_medic_morning', '5:7. 백마 성 밖':'ch6_battlefield', '5:12. 장료의 군막 앞':'ch6_night', '10:빈 군막':'ch12_decoy', '3:6. 새벽':'ch4_campfire', '6:7. 숙영지':'ch7_night', '4:4. 순유의 막사':'ch3_tent',
  '7:2. 벽력':'ch8_workshop_old', '8:발밑':'ch9_night',
 '12:원소의 본진 앞':'ch14_battlefield',
  '1:3. 첫날 밤':'ch1_ditch_search', '1:5. 조(曹) 자 깃발':'ch1_ditch_dawn', '1:6. 책갈피':'ch1_road_back',
  '2:2. 배급 줄의 덩치':'ch2_ration_line', '2:3. 지게':'ch2_earthwork', '4:1. 백 명':'ch5_drill', '4:3. 사다리':'ch5_ladder', '12:종점':'ch1_subway',
  '4:11. 백문루':'ch5_baimen', '5:1. 동쪽 문':'ch6_east_gate', '6:7. 누구의 군사인가':'ch7_lvbu_halt',
  '2:9. 가벼운 자루':'ch2_tuntian', '2:12. 품 안의 종이':'ch2_sleepless', '4:14. 하비를 떠나기 전날 밤':'ch5_pot_night',
  '5:5. 물 긷는 곳':'ch6_well_clash', '5:10. 승전의 밤':'ch6_victory_night',
  '6:1. 백마를 떠나는 아침':'ch7_medic_morning', '6:6. 반격':'ch7_charge', '6:8. 관우의 군막 앞':'ch7_guanyu_pack', '6:5. 쓰러진 군기':'ch7_banner_fight', '6:8. 공을 아뢰는 자리':'ch7_merit',
  '7:막간 · 원소군':'ch8_yuan_tosan', '8:바깥 진지':'ch9_battlefield', '8:목책 위':'ch9_wall_guanyu', '8:막간 · 다른 손':'ch9_jushou_desk',
  '10:두 번째 말뚝':'ch12_second_stakes', '11:아침':'ch13_covered', '11:삼백 명':'ch13_three_hundred', '12:갇힌 밤':'ch14_bound',
  /* 1~12장 그림 점검(11월 30일): 그림이 없거나 맞지 않던 장면. 같은 제목이 여러 번 나오는 장면은 #순번 */
  '2:1. 연주의 겨울':'ch3_camp',
  '2:7. 목책':'ch2_palisade_work',
  '2:13. 출정 전날 밤':'ch2_eve_march',
  '3:1. 항복한 성':'ch4_surrender',
  '3:2. 항복 잔치':'ch4_feast',
  '8:풀지 않은 짐':'ch9_camp',
  '4:2. 하비':'ch5_field',
  '4:5. 이틀':'ch5_paddy',
  '4:6. 짚기':'ch5_tent',
  '4:7. 물':'ch5_river',
  '4:8. 성 안':'ch5_flooded',
  '4:9. 성문':'ch5_gate',
  '4:10. 파수':'ch5_night',
  '4:12. 진궁':'ch5_baimen',
  '4:15. 막간 · 허도':'ch13_xuchang',
  '5:2. 봄 배급':'ch6_spring_ration',
  '5:4. 장료의 군막':'ch6_camp',
  '5:8. 안량의 군기':'ch6_battlefield',
  '5:11. 관우의 군막':'ch6_night2',
  '6:2. 행렬과 수레':'ch7_cart_stuck',
  '6:5. 말에서 내린 기병들':'ch7_battlefield',
  '6:6. 문추':'ch7_battlefield',
  '6:10. 길 위의 송별':'ch7_farewell',
  '6:10. 병사들 곁으로':'ch7_battlefield2',
  '6:막간 · 강동에서 온 소식':'ch7_envoy',
  '7:4. 첫 돌을 기다리는 사람들':'ch8_catapult',
  '7:막간 · 조조군 군사의 자리':'ch8_guojia_doc',
  '8:도랑':'ch9_trench',
  '8:원소군 본영':'ch9_jushou',
  '8:마구간 앞':'ch9_stable',
  '8:흙더미 셋':'ch9_council_mound',
  '8:고시로 가는 길':'ch9_ford_ambush',
  '9:본영 앞':'ch10_xuyou_arrive',
  '9:군막 밖':'ch10_xuyou_night',
  '9:원소의 군막':'ch10_yuan',
  '9:저수의 막사':'ch9_jushou_desk',
  '9:본영 목책#1':'ch10_road',
  '9:본영 목책#2':'ch12_wall',
  '10:동쪽 목책':'ch12_wall',
  '10:막간 · 같은 밤, 맞은편':'ch10_yuan',
  '10:무너진 목책과 창고 앞':'ch12_assault',
  '10:빈 진영':'ch12_wall',
  '10:내 진지#1':'ch12_wall',
  '10:내 진지#2':'ch12_wall',
  '10:내 진지#3':'ch12_flag',
  '10:막간 · 마구간':'ch12_stable',
  '10:막간 · 삽과 도끼':'ch8_night',
  '10:가후의 군막':'ch12_tent',
  '10:막간 · 오소가 습격받았다':'ch12_yuan',
  '10:목책 위':'ch12_redsky',
  '10:막간 · 서쪽 진지':'ch12_west',
  '10:막간 · 같은 밤, 오소':'ch8_night',
  '10:내 진지 뒤':'ch12_second_stakes',
  '10:막간 · 고람의 언덕':'ch12_hill',
  '11:막간 · 북 세 통':'ch13_yuan_court',
  '11:막간 · 추격대':'ch13_zhanghe_empty',
  '11:닫힌 문 앞':'ch13_gate',
  '11:문밖 · 장합의 행렬':'ch13_stretcher_gate',
  '11:막간 · 저수의 그림':'ch13_outside',
  '11:문 앞':'ch13_sword',
  '11:문 안':'ch13_infirmary',
  '11:부대 천막 앞':'ch13_squad_tent',
  '11:진류의 깃발':'ch13_fire',
  '11:막간 · 저수의 아침':'ch10_yuan',
  '11:막간 · 병부':'ch13_yuan_court',
  '11:본영 문 앞':'ch14_base',
  '11:장합':'ch13_surrender',
  '11:떠나는 사람':'ch13_map_council',
  '11:조평의 부대':'ch13_march_out',
  '11:막간 · 허도':'ch13_xuchang',
  '12:막간 · 강을 등진 본진':'ch14_yuan_retreat',
  '12:새벽의 북문':'ch14_north_dawn',
  '12:원소군 진영 입구':'ch14_yuan_gate',
  '12:막간 · 마지막 부대':'ch14_ford_last',
  '12:낮의 귀환':'ch14_base',
  '12:치료소 앞':'ch13_infirmary',
  '12:부대 천막':'ch14_base',
  '12:아홉 이름':'ch14_nine_names',
  '12:조조의 군막':'ch14_hall',
  '12:큰 군막 앞':'ch14_retreat',
  '12:승전':'ch14_camp',
  '12:저수의 죽간':'ch14_slip',
  '12:공을 적다':'ch14_hall_day',
  '12:승전의 잔치':'ch14_feast',
  '12:조조의 군막 앞':'ch10_night',
  '12:저수의 막사':'ch14_prison',
  '12:천거':'ch14_hall',
  '12:자네는 누군가':'ch14_hall',
  '12:조 사마':'ch14_tent',
  '12:이튿날':'ch14_hall',
  '12:빈 막사':'ch14_prison_empty',
  '12:떠나는 날':'ch14_leave',
  '12:맨 뒷장':'ch7_night',
  '12:부대의 천막 · 밤':'ch14_tent',
  '12:군의의 천막 앞':'ch14_medic_dawn',
  '12:떠나는 날 · 본진':'ch14_camp_cao',
  '12:후일담':'ch14_epilogue' };
function bgOf(title,loc,idx){ let n=1; if(idx!==undefined){ const ev=MS_DATA[S.ch]; for(let j=0;j<idx;j++) if(ev[j].t==='scene'&&ev[j].title===title) n++; } const sb=SCENEBG[S.ch+':'+(title||'')+'#'+n]||SCENEBG[S.ch+':'+(title||'')]; if(sb) return sb; const t=(title||'')+' '+(loc||''); for(const [re,k] of BGK) if(re.test(t)) return k; return 'camp'; }

/* 장소가 판에 따라 다른 장면은 locs 에서 지금 판의 것을 고른다 */
function locOf(e){ if(!e.locs) return e.loc; const l=e.locs.find(x=>expr(x.c,S.ch)); return l?l.text:(e.loc||''); }

/* ---- 저장 자리 ----
   줄 번호는 원고를 고칠 때마다 밀리므로, 저장에는 장면 이름표('제목#몇 번째')를 함께 남기고 불러올 때 이름표로 찾는다. */
function sceneName(ev,idx){ const t=ev[idx].title; let n=0; for(let j=0;j<=idx;j++) if(ev[j].t==='scene'&&ev[j].title===t) n++; return t+'#'+n; }
function sceneAt(ch,name){ const ev=MS_DATA[ch], k=name.lastIndexOf('#'), t=name.slice(0,k); let n=+name.slice(k+1), last=-1;
  for(let j=0;j<ev.length;j++) if(ev[j].t==='scene'&&ev[j].title===t){ last=j; if(--n===0) return j; } return last; }
/* 원고에서 없어진 장면은 바로 뒤 장면으로 보낸다 */
const GONE={ '1:5. 땅 밑의 물길':'5. 조(曹) 자 깃발#1', '1:6. 조(曹) 자 깃발':'5. 조(曹) 자 깃발#1', '1:7. 책갈피':'6. 책갈피#1', '12:막간 · 나루':'원소군 진영 입구#1' };
/* 이름표가 없던 때의 저장: MS_OLDSC(옛 원고의 줄 번호 → 이름표)로 이름표를 찾는다 */
function oldName(ch,i,at){
  if(typeof MS_OLDSC==='undefined') return null;
  const c=[]; MS_OLDSC.forEach(v=>{ const L=v[ch]; if(!L) return; if(i>=L.end) return c.push('END'); const h=L.sc.find(x=>x[0]===i); if(h) c.push(h[1]); });
  const u=[...new Set(c)];
  if(u.length>1&&at){ /* 원고 판마다 답이 다르면, 저장할 때 마지막으로 읽던 글 뒤에 오는 장면을 고른다 */
    const key=String(at).slice(0,24), ev=MS_DATA[ch], p=ev.findIndex(e=>e.t==='line'&&String(e.text).replace(/\*\*/g,'').replace(/\s+/g,' ').startsWith(key));
    if(p>=0){ const d=x=>{ if(x==='END') return 1e9; const q=sceneAt(ch,x); return q>p?q-p:1e9; }; return u.sort((a,b)=>d(a)-d(b))[0]; } }
  if(u.length) return u[0];
  const L=MS_OLDSC[0][ch]; let r=null; if(L) L.sc.forEach(x=>{ if(x[0]<=i) r=x[1]; }); return r; }
/* 예전 저장에 없던 새 선택: 이미 지나온 자리면 이 값으로 본다 */
const PASSED={ 10:{wall:'front',jonoRescue:'ask'} };
function place(s,at){ const ch=s.ch, ev=MS_DATA[ch]; S=s; s.choices=s.choices||{}; s.rnd=s.rnd||{}; s.seen=s.seen||{};
  const old=!s.sc;
  if(s.i>0||s.sc){ let nm=s.sc||oldName(ch,s.i,at);
    if(nm==='END') s.i=ev.length;
    else if(nm){ const g=GONE[ch+':'+nm.slice(0,nm.lastIndexOf('#'))]; if(g) nm=g; const j=sceneAt(ch,nm); if(j>=0) s.i=j; } else s.i=0;
    s.loop=null; s.again=null; }
  if(old){
    /* 11장 '막간 · 허도'는 여포를 살린 판에서 장 끝에 있다가 장합 뒤로 옮겨 왔다. 그 뒤에서 저장한 판은 막간을 먼저 읽고 제자리로 간다 */
    if(ch===11&&label('살림',4)){ const h=sceneAt(11,'막간 · 허도#1'), b=sceneAt(11,'떠나는 사람#1');
      if(s.i>=b){ s.jump={at:b,to:ev[s.i]&&ev[s.i].title==='막간 · 허도'?ev.length:s.i}; s.i=h; } }
    for(const c in PASSED){ if(+c>ch) continue; const E=MS_DATA[c]; s.choices[c]=s.choices[c]||{};
      for(const k in PASSED[c]){ if(s.choices[c][k]!==undefined) continue; const q=E.findIndex(e=>e.t==='choice'&&e.key===k);
        if(q<0||(+c===ch&&q>=s.i)||!(E[q].c||[]).every(x=>expr(x,+c))) continue; s.choices[c][k]=PASSED[c][k]; } } }
  delete s.sc; return s; }

/* 뒤로 가기: 화면에 글이나 선택지를 띄우기 직전의 자리를 쌓아 둔다. 선택을 고르면 비워서, 고른 선택 앞으로는 못 간다 */
let HIST=[], TOK=0;
const put=i=>{ HIST.push({s:clone(Object.assign({},S,{i})), g:clone(game.state()), v:game.mark&&game.mark()}); if(HIST.length>80) HIST.shift(); };
const nx=()=>{ const k=++TOK; return ()=>{ if(k===TOK) run(); }; };
function back(){ if(HIST.length<2) return false;
  HIST.pop(); const h=HIST.pop(); TOK++; S=clone(h.s); const st=game.state(); for(const k of Object.keys(st)) delete st[k]; Object.assign(st, clone(h.g)); API.F=game.flags(); syncNames(); game.unmark&&game.unmark(h.v); run(); return true; }

function run(){ const ev=MS_DATA[S.ch];
  while(S.i<ev.length){
    if(S.jump&&S.i===S.jump.at){ S.i=S.jump.to; S.jump=null; continue; }   /* 옮겨 온 막간을 읽었으니 저장했던 자리로 */
    const idx=S.i, e=ev[idx];
    if(S.again&&idx===S.again.at){ const ag=S.again; S.again=null;
      const back=ev.findIndex(x=>x.t==='choice'&&x.key===ag.key); const lp=LOOP[S.ch+':'+back]; const prev=(S.choices[S.ch]||{})[ag.key]||[];
      S.loop={ch:S.ch,key:ag.key,start:back,end:lp.end,times:prev.length+1,count:prev.length,picked:prev.filter(x=>x!=='stop'),cur:null};
      S.i=back; continue; }
    /* 되풀이 한 바퀴가 끝났나 */
    if(S.loop&&S.loop.ch===S.ch&&idx===S.loop.end){ const L0=S.loop;
      if(L0.cur!=='stop'&&(L0.times===0||L0.count<L0.times)&&remaining(L0).length){ S.i=L0.start; continue; }
      S.loop=null; }
    S.i++;
    if(!ok(e)) continue;
    if(e.t==='page') continue;
    if(e.t==='scene'){ syncNames(); if(e.title) revealIn(e.title); game.save&&game.save(JSON.parse(JSON.stringify(Object.assign({},S,{i:idx,sc:sceneName(ev,idx)})))); if(e.title){ const lo=locOf(e); return game.scene(bgOf(e.title,lo,idx), e.title+(lo?'<br><small>'+lo+'</small>':''), run); } continue; }
    if(e.t==='line'){ put(idx);
      let text=fill(e.text);
      if(e.who===''&&!e.book){ /* 이어지는 서술 문단은 한 화면에 모은다 */
        let n=0; while(S.i<ev.length&&n<2){ if((S.loop&&S.i===S.loop.end)||(S.again&&S.i===S.again.at)) break; const f=ev[S.i]; if(f.t!=='line'||f.who!==''||f.book) break; if(typeof MS_BREAK==='function'&&MS_BREAK(f.text)) break;   /* 배경이 바뀌는 문단은 새 화면에서 시작한다 */ if(!ok(f)){ S.i++; continue; } text+='\n\n'+fill(f.text); S.i++; n++; }
      }
      if(e.book){ return game.say('', '<span class=msBook>'+text+'</span>', nx(), 'book'); }   /* 따옴표를 쓰면 화면 쪽(fmt)이 대사 따옴표로 보고 태그를 깨뜨린다 */
      revealIn(text);
      return game.say(e.who, text, nx(), undefined, known(e.who)&&!veiled(e.who,text)?undefined:'???');
    }
    if(e.t==='engrave'){ const ls=e.lines.filter(ok).map(x=>fill(x.text)); if(!ls.length) continue; return game.engrave(ls, run); }
    if(e.t==='card') return game.scene('camp', e.text, run);
    if(e.t==='choice') return doChoice(e,idx);
    if(e.t==='death') return doDeath(e,idx);
  }
  endCh(); }

function doDeath(e,idx){
  const back=()=>{
    if(SNAP&&SNAP.s.ch===S.ch){ const sn=SNAP; SNAP=null; S=clone(sn.s); const st=game.state(); for(const k of Object.keys(st)) delete st[k]; Object.assign(st, clone(sn.g)); API.F=game.flags(); syncNames(); game.render&&game.render(); return run(); }
    /* 불러온 뒤라 되돌릴 자리가 없으면, 이 장에서 마지막으로 고른 선택으로 간다 */
    const ev=MS_DATA[S.ch]; let j=idx; while(j>=0&&!(ev[j].t==='choice'&&(S.choices[S.ch]||{})[ev[j].key]!==undefined)) j--;
    if(j<0){ S.i=0; S.choices[S.ch]={}; } else { delete S.choices[S.ch][ev[j].key]; S.i=j; }
    S.loop=null; S.again=null; run(); };
  if(game.death) return game.death(e.epitaph||'', e.text||'', back);
  return game.say('', e.epitaph||e.text||'', back);
}

function remaining(L0){ const e=MS_DATA[L0.ch][L0.start]; return e.opts.filter(o=>o.val!=='stop'&&!L0.picked.includes(o.val)&&(!o.c||expr(o.c,S.ch))); }

function doChoice(e,idx){
  const key=e.key, ch=S.ch, rep=e.mode==='repeat';
  let L0=rep?(S.loop&&S.loop.key===key&&S.loop.ch===ch?S.loop:null):null;
  if(rep&&!L0){ const lp=LOOP[ch+':'+idx]; L0=S.loop={ch,key,start:idx,end:lp.end,times:e.times||0,count:0,picked:[],cur:null}; }
  let opts=e.opts.filter(o=>!o.c||expr(o.c,ch));
  if(rep) opts=opts.filter(o=>!L0.picked.includes(o.val));
  /* 같은 값을 가진 선택지가 여럿 남으면 앞의 것만 */
  const seen=new Set(); opts=opts.filter(o=>{ if(seen.has(o.val)) return false; seen.add(o.val); return true; });
  if(!opts.length){ warn('선택지 없음 '+key,ch); S.loop=null; return run(); }
  const list=opts.map(o=>({text:o.text, sub:o.sub, val:o.val, need:o.need?(()=>expr(o.need,ch)):null, lock:o.lock}));
  const onPick=pick=>{   /* 넷째 값: 어느 선택인지(그림 위에서 고르는 장면이 쓴다) */
    const val=pick.val;
    if(!rep) SNAP={s:clone(Object.assign({},S,{i:idx})), g:clone(game.state())};
    S.choices[ch]=S.choices[ch]||{};
    if(rep){ const arr=S.choices[ch][key]=Array.isArray(S.choices[ch][key])?S.choices[ch][key]:[]; arr.push(val); L0.picked.push(val); L0.cur=val; L0.count++; }
    else S.choices[ch][key]=val;
    const r=RU.on(ch,key,val,API);
    if(r&&r.again){ /* 은을 써서 한 번 더: 이 선택에 딸린 문단을 읽은 뒤 되풀이 선택으로 돌아간다 */
      const ev=MS_DATA[ch]; let j=S.i; const mine=new RegExp(key+'\\s*[=≠]');
      while(j<ev.length&&(ev[j].c||[]).some(c=>mine.test(c))) j++;
      S.again={at:j,key:r.again}; }
    run();
  };
  /* 고를 것이 하나뿐이면 버튼을 띄우지 않고 그대로 이어 간다 */
  if(!rep&&list.length===1&&!list[0].need&&!list[0].lock) return onPick(list[0]);
  put(idx); if(e.mode==='timer') HIST=[];   /* 시간이 걸린 선택에서는 되돌아가지 않는다 */
  const k=++TOK; game.choose(list, e.mode==='timer', p=>{ if(k!==TOK) return; TOK++; HIST=[]; onPick(p); }, {ch,key});
}

function endCh(){ const ch=S.ch;
  RU.end(ch,API);
  if(ch>=12){ game.save&&game.save(S); return game.finish(); }
  game.chapterEnd(ch, ()=>{ S.ch=ch+1; S.i=0; S.loop=null; SNAP=null; RU.start(S.ch,API); syncNames(); game.save&&game.save(S); run(); });
}

return {
  back, canBack:()=>HIST.length>1,
  start(g,saved,ch,at){ HIST=[]; TOK++; game=g; API.F=g.flags(); S=saved||fresh(); if(ch){ S.ch=ch; S.i=0; S.loop=null; } else if(saved) S=place(S,at); if(!saved||ch){ if(ch&&ch>1){ RU.start(1,API); RU.start(2,API); } RU.start(S.ch,API); } syncNames(); run(); },
  stopAtEnd:false,
  test(spec){ TEST=spec?{flags:new Set(spec.flags),vals:spec.vals,slots:spec.slots}:null; },
  state:()=>S, expr:(s,ch)=>expr(s,ch||S.ch), label, value, warns:()=>[...warnSet]
};
})();
