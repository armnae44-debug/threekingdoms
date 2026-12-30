#!/usr/bin/env python3
"""원고 재생기를 index.html 에 넣는다. 원고를 고친 뒤에는 이것만 다시 돌리면 게임 본문이 따라온다.

    python3 tools/게임에넣기.py

1. tools/게임변환.py 로 원고를 데이터로 바꾸고
2. 데이터 · 규칙(게임규칙.js) · 엔진(게임엔진.js) · 화면 연결을 index.html 의 <!--MS_BEGIN--> … <!--MS_END--> 사이에 넣는다.
3. 시작 화면 다음에 원고 1장이 이어지게 한다(옛 1장 대신).
4. 10장에서 그림 위에 띄우는 장면(게임10장장면.js)을 index.html 맨 끝 <!--S139_BEGIN--> … <!--S139_END--> 사이에 넣는다.
5. 본문 사이에 끼어드는 놀이와 연출(게임놀이.js)을 그 뒤 <!--S140_BEGIN--> … <!--S140_END--> 사이에 넣는다.
"""
import json
import subprocess
import sys
from pathlib import Path

T = Path(__file__).resolve().parent
ROOT = T.parent.parent.parent
HTML = ROOT / "index.html"

UI = r"""
/* 원고 재생기를 게임 화면에 잇는다 */
const MS_SAVE_KIND='ms';
/* 게임 화면은 옛 장 번호(14장)를 받아 지금 번호(12장)로 바꿔 보여 준다. 원고 장 번호를 옛 번호로 넘긴다 */
const MS_OLD={1:1,2:2,3:4,4:5,5:6,6:7,7:8,8:9,9:10,10:12,11:13,12:14};
const MSG={
  random:()=>Math.random(), flags:()=>state.flags, state:()=>state,
  bond:(id,n,m)=>{ if(sq(id)){ bond(id,n,m); render(); } }, bondOf:id=>(sq(id)||{bond:0}).bond,
  rec:(id,n)=>{ try{ rec(id,n); render(); }catch(e){} }, susp:()=>state.suspicion||0,
  alive:()=>alive().map(s=>s.id), addSq:(id,n,t)=>{ addSquad(id,n,t); render(); }, sq:id=>sq(id),
  warn:w=>console.warn('[원고 재생기] 조건을 못 풀었다:',w),
  say:(who,text,cb,kind,label)=>{   /* label: 이름을 아직 모르는 사람은 '???'로 띄운다(그림은 그 사람 그대로) */
    const act = who==='나' ? 'me' : (who ? (AB_ACTORS[who]||'general') : null);
    /* 후일담에서 조노의 집을 찾아간 대목: 갑옷 입은 그림이 맞지 않아 인물 그림을 숨긴다 */
    document.body.classList.toggle('noActor', (((MS.state()||{}).choices||{})[12]||{}).jonohome==='visit');
    setActor(act, label||who||'');
    say(label||who, kind==='book'?text:q96(who,text), ()=>read74Ready(cb));
  },
  render:()=>render(),
  /* 뒤로 가기: 그 줄이 뜨기 직전의 배경과 지난 글로 되돌린다 */
  mark:()=>({bg:bgKey76,log:LOG.length}),
  unmark:v=>{ if(!v) return; clearInterval(urgTimer); urgTimer=null; dom.choices.classList.remove('show'); document.getElementById('urgent').className='';
    if(v.bg&&v.bg!==bgKey76) setBg(v.bg); LOG.length=Math.min(LOG.length,v.log); trail75Clear();
    LOG.slice(-4).forEach(l=>trail75Add(l.who==='선택'?'':l.who,l.text,l.who==='선택')); render(); },
  death:(epitaph,note,cb)=>{ setActor(null); deathScene('', [], epitaph||'여기서 끝났다.', cb); },
  engrave:(lines,cb)=>{ setActor(null); engrave(lines.map(l=>['',l]), cb); },
  scene:(bg,title,cb)=>{ setActor(null); document.getElementById('a74Location').textContent=title.replace(/<[^>]+>/g,' · ').replace(/\s+·\s+$/,''); scene(bg,title,()=>read74Ready(cb)); },
  choose:(list,timer,cb,info)=>{   /* info={ch,key}: 어느 선택인지. 그림 위에서 고르는 장면(v139)이 쓴다 */
    const L=list.map(o=>({text:o.text, sub:o.sub, act:o.val, need:o.need||undefined, needMsg:o.lock||undefined}));
    choose(L, c=>cb(list.find(o=>o.val===c.act)));
  },
  chapterEnd:(ch,cb)=>{ setActor(null); state.chapter=MS_OLD[ch+1]||state.chapter; render();   /* 장 끝 정리 카드(第N章 終)가 뜨면 그걸 닫은 뒤 다음 장으로 */
    setTimeout(function w(){ const e=document.getElementById('end113'); if(e&&e.classList.contains('on')) return setTimeout(w,200); cb(); },400); },
  finish:()=>{ setActor(null); const el=dom.engrave; dom.narr.classList.remove('show'); dom.cont.classList.remove('show'); el.className='show'; el.innerHTML='<div class="egBox" style="text-align:center;position:relative"><div class="egLine narrLine" style="font-size:54px!important;letter-spacing:.1em">끝</div></div>'; el.querySelector('.egLine').style.setProperty('font-size','54px','important');
    setTimeout(()=>{ const n=document.createElement('button'); n.type='button'; n.textContent='처음으로'; n.style.cssText='position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:36px;white-space:nowrap;padding:12px 26px;background:none;border:0;color:#b9b2a2;font:inherit;font-family:var(--font120),var(--serif);font-size:17px;letter-spacing:.08em;cursor:pointer;opacity:0;transition:opacity .7s'; setTimeout(()=>n.style.opacity=1,30); n.onclick=()=>{ try{ location.reload(); }catch(e){} }; el.firstChild.appendChild(n); },2500); },
  save:s=>{ state.chapter=MS_OLD[s.ch]; render(); try{ save82Mark({kind:MS_SAVE_KIND, ms:s}); }catch(e){} }
};
function msStart(saved,at){
  document.body.classList.add('a74Reading');
  if(!saved){ state.squad=[]; state.suspicion=0; state.flags=state.flags||{}; }
  state.flags.msMode=true;
  MS.start(MSG, saved||null, undefined, at);
}
/* '책에 적힌 결말' 화면의 저수 칸 */
function jushou82(){ try{ if(state.flags.msMode){ const S=MS.state(); const w=MS.value('jushouStay',12), C=(S&&S.choices&&S.choices[12])||{}; return S.ch===12&&(C.plead==='jushou'||C.pleadJ==='jushou')&&(C.jsTrust!==undefined||C.last!==undefined)&&w!=='no'; } }catch(e){} return !!state.flags.jushouSaved; }
/* 불러오기: 원고 재생기에서 남긴 자리는 원고 재생기로 다시 연다 */
const save82LoadMS0=save82Load;
save82Load=function(s){
  if(s&&s.ptr&&s.ptr.kind===MS_SAVE_KIND){
    try{ abStop(); abMenu(false); }catch(e){}
    ['engrave','interlude','overwrite','slipDeath'].forEach(id=>{ const el=document.getElementById(id); if(el) el.className=''; });
    dom.center.innerHTML=''; dom.choices.classList.remove('show'); dom.narr.classList.remove('show'); dom.cont.classList.remove('show');
    document.getElementById('nameCard')?.classList.remove('show'); document.getElementById('titleCard')?.classList.remove('show');
    document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));
    for(const k of Object.keys(state)) delete state[k];
    Object.assign(state, JSON.parse(JSON.stringify(s.ptr.state)));
    LOG=(s.log||[]).slice(); dom.topBar.classList.add('show'); dom.black.classList.add('hide'); render();
    msStart(JSON.parse(JSON.stringify(s.ptr.ms)), s.ptr.at);
    return;
  }
  return save82LoadMS0(s);
};
/* 서막: 지하철 대목부터 퇴근길 지하철 그림을 깐다 */
const proNextMS=proNext;
proNext=function(){ try{ const b=PRO[pi]; if(b&&/지하철/.test(String(b.sub||b.c||''))){ setBg('ch1_subway'); dom.black.style.transition='opacity 1.6s'; dom.black.style.opacity='.55'; } }catch(e){} return proNextMS.apply(this,arguments); };
const proWakeMS=pro_wake;
pro_wake=function(){ dom.black.style.opacity=''; return proWakeMS.apply(this,arguments); };   // 깨어날 때는 원래대로 검은 화면에서 불바다로
/* 장 이동: 원고 재생기의 그 장 처음으로 간다. A선은 여포가 죽은 판, B선은 여포를 살린 판 */
dev75Go=function(r,c){
  try{ abStop(); abMenu(false); }catch(e){}
  document.getElementById('titleCard')?.classList.remove('show'); document.getElementById('nameCard')?.classList.remove('show');
  dom.topBar.classList.add('show'); dom.black.classList.add('hide');
  state.flags={}; state.squad=[]; state.suspicion=0; state.silver=0; LOG=[];
  const B=r==='B';
  const saved={ch:c,i:0,loop:null,seen:{},rnd:{'4-spare':B},choices:{4:{lvbu:B?'spare':'kill',spare:'leash',tent:'obs',pin:'w'}}};
  document.body.classList.add('a74Reading'); state.flags.msMode=true;
  MS.start(MSG, saved, c);
  ['jono','wangsam','sochil'].forEach(id=>{ const s=sq(id); if(s) s.bond=Math.max(s.bond,6); }); render();
};
"""

CSS = "<style>.msBook{display:block;font-style:italic;color:#c9b98f;border-left:2px solid #6b5a3a;padding-left:10px}body.noActor #actor,body.noActor #tag120,body.noActor #card86{display:none!important}</style>"

OLD_WAKE = "setTimeout(()=>{ setBg('fire'); dom.black.classList.add('hide'); dom.center.innerHTML=''; ch1_open(); },1200);"
NEW_WAKE = "setTimeout(()=>{ setBg('fire'); dom.black.classList.add('hide'); dom.center.innerHTML=''; msStart(); },1200);"


def main():
    subprocess.run([sys.executable, str(T / "게임변환.py")], check=True)
    data = (T / "게임데이터.json").read_text(encoding="utf-8")
    rules = (T / "게임규칙.js").read_text(encoding="utf-8")
    engine = (T / "게임엔진.js").read_text(encoding="utf-8")
    oldsc = (T / "옛저장표.json").read_text(encoding="utf-8").strip()
    for bad in ("</script", "<!--"):
        assert bad not in data and bad not in rules and bad not in engine, bad
    block = ("<!--MS_BEGIN-->\n" + CSS + "\n<script>\n/* 원고 재생기: 이 자리는 docs/대본_새로쓰기/tools/게임에넣기.py 가 만든다. 손으로 고치지 않는다. */\n"
             + "var MS_DATA=" + data + ";\n/* 저장에 장면 이름표가 없던 때의 줄 번호 표(tools/옛저장표.json) */\nvar MS_OLDSC=" + oldsc + ";\n" + rules + "\n" + engine + "\n" + UI + "\n</script>\n<!--MS_END-->\n")
    html = HTML.read_text(encoding="utf-8")
    if "<!--MS_BEGIN-->" in html:
        a = html.index("<!--MS_BEGIN-->")
        b = html.index("<!--MS_END-->") + len("<!--MS_END-->\n")
        html = html[:a] + block + html[b:]
    else:
        i = html.rindex("</body>")
        html = html[:i] + block + html[i:]
    # 10장 그림 위에서 고르는 장면(게임10장장면.js): 다른 화면 코드가 다 붙은 뒤, 맨 끝에 넣는다
    scene = (T / "게임10장장면.js").read_text(encoding="utf-8")
    assert "</script" not in scene and "<!--" not in scene
    if "<!--S139_BEGIN-->" in html:
        a, b = html.index("<!--S139_BEGIN-->"), html.index("<!--S139_END-->") + len("<!--S139_END-->\n")
        html = html[:a] + html[b:]
    i = html.rindex("</body>")
    html = html[:i] + "<!--S139_BEGIN-->\n<script>\n" + scene + "</script>\n<!--S139_END-->\n" + html[i:]
    # 본문 사이의 놀이 셋(게임놀이.js): 10장 장면 뒤에 넣는다. 화면은 assets/play/ 에 따로 있다
    play = (T / "게임놀이.js").read_text(encoding="utf-8")
    assert "</script" not in play and "<!--" not in play
    if "<!--S140_BEGIN-->" in html:
        a, b = html.index("<!--S140_BEGIN-->"), html.index("<!--S140_END-->") + len("<!--S140_END-->\n")
        html = html[:a] + html[b:]
    i = html.rindex("</body>")
    html = html[:i] + "<!--S140_BEGIN-->\n<script>\n" + play + "</script>\n<!--S140_END-->\n" + html[i:]
    if OLD_WAKE in html:
        html = html.replace(OLD_WAKE, NEW_WAKE)
    assert NEW_WAKE in html, "시작 화면 연결 자리를 못 찾았다"
    HTML.write_text(html, encoding="utf-8")
    print("index.html 갱신:", len(block) // 1024, "KB")
    sys.path.insert(0, str(T))
    import 연결검사
    연결검사.main()


if __name__ == "__main__":
    main()
