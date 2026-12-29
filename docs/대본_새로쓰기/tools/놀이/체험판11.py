"""11장 두 장면과 6장 수레 장면을 한 파일로 묶은 체험판. 만들기.py 로 silk banner cart 를 만든 다음 돌린다.
화면은 본편에 넣을 때 쓰는 것과 같고, 글은 원고(게임데이터.json)에서 그대로 읽는다."""
import json
from pathlib import Path
T=Path(__file__).resolve().parent;DOC=T.parent.parent;ROOT=DOC.parent.parent
D=json.load(open(T.parent/'게임데이터.json',encoding='utf8'))
ON={'tail11≠bed','sortie=hold','withdraw≠cart','!장수 군 앙금'}
def seq(c,a,b):
    E=D[str(c)];i=next(i for i,e in enumerate(E) if e['t']=='line' and e['text'].startswith(a));o=[]
    for e in E[i:]:
        k=[x for x in e.get('c',[]) if '4장 살림' not in x]
        if e['t']=='choice': o.append({'ask':[x['text'] for x in e['opts']],'vals':[x['val'] for x in e['opts']]});continue
        if e['t']!='line':continue
        pick=k[0].split('=')[1] if len(k)==1 and k[0].startswith('vouch=') else ''
        if k and not pick and not set(k)<=ON:continue
        o.append({'w':e.get('who',''),'t':e['text'],'if':pick})
        if e['text'].startswith(b):return o
    raise SystemExit('끝줄을 못 찾음: '+b)
L=[dict(k='silk',n='관우가 비단을 받다',c='11장, 여포가 산 판',p='원소가 크게 진 이튿날 오후. 조조 밑에 있던 관우가 유비에게 돌아가겠다고 했고, 조조는 본영 문까지 따라 나와 그를 보낸다.',l=seq(11,'병사들이 창을 거뒀다','받았으면 됐소')),
 dict(k='banner',n='장합의 깃발',c='11장, 여포가 죽은 판',p='원소의 장수 장합이 부상자들을 데리고 조조군 문 앞에 왔다. 항복하겠다고 한다. 그 뒤를 원소의 기병이 횃불을 들고 따라온다. 진짜 항복인지는 아무도 모른다.',l=seq(11,'그때 목책 위에서 외침','조조가 계단을 올라가')),
 dict(k='cart',n='수레 뒤에서',c='6장, 여포가 죽은 판',p='조조가 짐수레를 길에 버려 원소군을 꾀었다. 나는 부하들과 수레 뒤에 엎드려 있고, 원소군은 말에서 내려 상자를 뒤지는 중이다.',l=seq(6,'文 자를 박은','언덕 뒤에서 기병들이'))]
for x in L:x['h']=(ROOT/f"assets/play/{x['k']}.html").read_text(encoding='utf8')
import re
css=''.join(re.findall(r'@font-face\{font-family:(?:NS|SM);src:url\([^)]*\)[^}]*\}',L[1]['h']));strip=''.join(re.findall(r':root\{--s1:url\([^)]*\)\}',L[1]['h']))
H='''<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>관도지로 6장 11장 체험판</title>
<!-- 소리와 글꼴 출처: docs/대본_새로쓰기/체험판_소리출처.md. Oculus Audio Pack 01(Oculus VR, LLC, CC BY 4.0, 다듬어 씀), congusbongus Horse gallop(CC BY 4.0, 다듬어 씀), Freesound CC0 녹음 -->
<style>@@F@@S*{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}html,body{height:100%;background:#090b0d;color:#edf0f2;font:600 18px/1.7 NS,serif;word-break:keep-all;overflow:hidden}
iframe{position:fixed;inset:0;width:100%;height:100%;border:0}button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-align:left}[hidden]{display:none!important}
#m{position:fixed;inset:0;overflow:auto;display:flex;flex-direction:column;justify-content:safe center;padding:28px max(24px,calc(50vw - 380px))}h1{font:400 40px/1.3 SM,NS;margin-bottom:22px}
.b{display:block;width:100%;padding:17px 30px 18px 36px;margin:7px 0;background:var(--s1) center/100% 100% no-repeat;transition:filter .2s}.b:hover,.b:focus-visible{filter:brightness(1.3);outline:0}.b b{font:400 25px/1.4 SM,NS;display:block}.b small{font-size:15px;color:#bdb6aa;font-weight:400}
#s{position:fixed;inset:0;background:#090b0df2;display:flex;flex-direction:column;justify-content:center;padding:24px max(24px,calc(50vw - 330px));z-index:3}#s h2{font:400 34px/1.4 SM,NS;margin-bottom:12px}#s p{color:#cfcac0;margin-bottom:24px}#x{position:fixed;left:24px;top:16px;z-index:4;font-size:15px;color:#c9c4ba;padding:6px 0;text-shadow:0 1px 4px #000}
@media(max-width:600px){body{font-size:17px}h1{font-size:32px}.b{padding:14px 20px 15px 26px}.b b{font-size:22px}}@media(max-height:500px){h1{font-size:25px;margin-bottom:6px}.b{padding:7px 30px 8px 36px;margin:3px 0}.b b{font-size:19px}#s p{font-size:16px;margin-bottom:10px}#x{top:6px}}</style></head><body>
<div id="m"></div><div id="s" hidden></div><button id="x" hidden>장면 목록</button>
<script>const L=@@L;const $=i=>document.getElementById(i);let f=null,cur,i,pick,wait;const vals=l=>(l.find(x=>x.vals)||{}).vals||[];
const ps=m=>f&&f.contentWindow.postMessage(Object.assign({play140:1},m),'*');
function menu(){f&&f.remove();f=null;$('s').hidden=$('x').hidden=true;$('m').hidden=false;$('m').innerHTML='<h1>새 연출 세 장면</h1>';L.forEach((s,n)=>{const b=document.createElement('button');b.className='b';b.innerHTML='<b>'+s.n+'</b><small>'+s.c+'</small>';b.onclick=()=>intro(n);$('m').append(b)})}
function card(h,p,bs){const s=$('s');s.hidden=false;s.innerHTML='<h2>'+h+'</h2><p>'+p+'</p>';bs.forEach(([t,fn])=>{const b=document.createElement('button');b.className='b';b.textContent=t;b.onclick=fn;s.append(b)});s.querySelector('button').focus({preventScroll:true})}
/* 앞 이야기를 읽는 동안 화면을 받아 두고, 시작을 누르면 연다 */
function intro(n){cur=L[n];i=0;pick='';wait={r:0,g:0};$('m').hidden=true;$('x').hidden=false;f&&f.remove();f=document.createElement('iframe');f.allow='autoplay';f.srcdoc=cur.h;document.body.prepend(f);card(cur.n,cur.p,[['시작',()=>{wait.g=1;$('s').hidden=true;open()}]])}
function open(){if(!wait.r||!wait.g||wait.o)return;wait.o=1;ps({t:'open',o:{},vol:.8,quiet:0,font:'noto'});next()}
function next(){let e;while((e=cur.l[i++])){if(e.if&&e.if!==pick)continue;break}if(!e){ps({t:'bye'});return card('여기까지입니다','본편에서는 여기서 다음 글로 바로 이어집니다.',[['다시 보기',()=>intro(L.indexOf(cur))],['장면 목록',menu]])}e.ask?ps({t:'ask',list:e.ask}):ps({t:'say',who:e.w,text:e.t})}
addEventListener('message',e=>{if(!f||e.source!==f.contentWindow||!e.data||!e.data.play140)return;const m=e.data;if(m.t==='ready'){wait.r=1;open()}else if(m.t==='next')next();else if(m.t==='pick'){pick=vals(cur.l)[m.i];next()}});
$('x').onclick=menu;menu();</script></body></html>'''
H=H.replace('@@F',css).replace('@@S',strip).replace('@@L',json.dumps(L,ensure_ascii=False).replace('</','<\\/').replace('<!--','<\\!--'))
P=DOC/'체험판_6장_11장_새연출.html';P.write_text(H,encoding='utf8');print(P.name,len(H)//1024,'KB',[len(x['l']) for x in L])
