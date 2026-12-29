"""1~3장 연출 네 장면을 한 파일로 묶는다. 화면은 본편의 assets/play 것 그대로, 글은 게임데이터.json 에서 읽는다. 틀은 체험판11.py 와 같다.
쓰는 법: python3 체험판1_3.py 본명조.ttf (fontTools 필요)"""
import sys
from pathlib import Path
T=Path(__file__).resolve().parent;src=(T/'체험판7_8.py').read_text(encoding='utf8')
exec(src.split("def seq(")[0])
def seq(c,a,b,on=(),key=None):
    E=D[c];i=next(i for i,e in enumerate(E) if e['t']=='line' and e['text'].startswith(a));o=[]
    for e in E[i:]:
        k=e.get('c',[])
        if e['t']=='choice' and e['key']==key:o.append({'ask':[x['text'] for x in e['opts']],'vals':[x['val'] for x in e['opts']]});continue
        if e['t']!='line':continue
        v=k[0].split('=')[1] if key and k and k[0].startswith(key+'=') else ''
        if not v and not set(k)<=set(on):continue
        o.append({'w':e.get('who',''),'t':e['text'],'if':v})
        if e['text'].startswith(b):return o
    raise SystemExit('끝줄을 못 찾음: '+b)
L=[dict(k='book1',o={},n='가려진 이름',c='1장, 책갈피',p='눈을 떠 보니 삼국지 속 병사가 되어 있었다. 품에는 지하철에서 읽던 책이 그대로 있다. 행군이 잠깐 멈춘 사이, 젖었다 마른 책을 처음 편다. 마지막으로 읽던 쪽 끝에 처음 보는 줄이 하나 있다.',l=seq('1','이날 밤, 조조의 군중에서','하필')),
 dict(k='names',o={},n='책 맨 뒷장에 이름을 적다',c='2장, 십장이 된 날 밤',p='열 명을 맡는 십장이 됐다. 새 막사에서 조원들이 하나둘 잠들자 품의 책을 꺼냈다.',l=seq('2','맨 뒷장을 펴고, 숯 토막으로','비워 뒀다',key='toprow')),
 dict(k='names',o={'me':True},n='지워지지 않는 이름',c='2장, 석두가 죽은 판',p='흉년에 배급이 줄었고, 앓던 석두가 끝내 죽었다. 왕삼이 석두를 업고 나갔다가 혼자 돌아온 그날 밤, 명부에서 석두 이름에 줄을 그었다.',l=seq('2','책 맨 뒷장에 적은 이름도','숯만 번지고',('단서 있음','빈손','석두 죽음'))),
 dict(k='book',o={},n='바뀐 줄',c='3장, 전위와 조앙을 둘 다 살린 판',p='완성의 밤, 원래 죽었어야 할 전위와 조앙을 살렸다. 다들 막사에 들어간 뒤, 불가에 혼자 남아 책을 폈다.',l=seq('3','이날 밤, 조조의 군중에서','내가 살린 두 사람이',('전위 생존 또는 조앙 생존','전위 생존','조앙 생존','조앙 생존, 전위 생존','전위 생존, 조앙 생존')))]
H=(T/'체험판11.py').read_text(encoding='utf8').split("H='''",1)[1].split("'''",1)[0]
h1='1~3장 연출';big=h1+'시작다시 보기장면 목록여기까지입니다'+''.join(x['n'] for x in L);small=big+'본편에서는 여기서 다음 글로 바로 이어집니다.'+''.join(x['c']+x['p'] for x in L)
def r(a,b):
    global H
    assert H.count(a)==1,a;H=H.replace(a,b)
r('관도지로 6장 11장 체험판','관도지로 1~3장 연출');r('새 연출 세 장면',h1);r('f.srcdoc=cur.h','f.srcdoc=PG[cur.k]');r('<script>const L=','<script>const PG=@@P;const L=')
r("t:'open',o:{}","t:'open',o:cur.o");r("ps({t:'bye'})","ps({t:'bye',shut:'close'})")
A=ROOT/'assets/play';J=lambda x:json.dumps(x,ensure_ascii=False).replace('</','<\\/').replace('<!--','<\\!--')
strip=''.join(re.findall(r':root\{--s1:url\([^)]*\)\}',(A/'banner.html').read_text(encoding='utf8')))
for a,b in(('@@F',font(T/'글꼴/SongMyung-Regular.ttf','SM',big)+font(sys.argv[1],'NS',small)),('@@S',strip),('@@L',J(L)),('@@P',J({k:(A/f'{k}.html').read_text(encoding='utf8') for k in('book1','names','book')}))):H=H.replace(a,b)
P=DOC/'체험판_1-3장_연출.html';P.write_text(H,encoding='utf8');print(P.name,len(H.encode())//1024,'KB');[print(x['n'],[y.get('t',y.get('ask')) for y in x['l']]) for x in L]
