"""5장 '안량의 군기'(여포가 죽은 판) 체험판. 만들기.py 로 yanl 을 만든 다음 돌린다. 틀은 체험판11.py, 글은 게임데이터.json 그대로다.
쓰는 법: python3 체험판5.py 본명조.ttf (fontTools 필요)"""
import sys
from pathlib import Path
T=Path(__file__).resolve().parent;src=(T/'체험판7_8.py').read_text(encoding='utf8')
exec(src.split("W=[(")[0])
E=D['5'];i=next(i for i,e in enumerate(E) if e['t']=='line' and e['text'].startswith('안량의 군기가 다시'))
def take(battle):
    l=[]
    for e in E[i:]:
        c=e.get('c',[])
        if '4장 살림' in c or any('battle=' in x and x!='battle='+battle for x in c):continue
        if e['t']=='choice':l.append({'ask':[x['text'] for x in e['opts']],'vals':[x['val'] for x in e['opts']]});continue
        if e['t']!='line':continue
        k=[x for x in c if x.startswith('lower5')];l.append({'w':e.get('who',''),'t':e['text'],'if':('press' if k[0]=='lower5=press' else 'mine') if k else ''})
        if e['text'].startswith('쫓지 마시오'):return l
    raise SystemExit('끝줄을 못 찾음')
P='백마에서 원소의 장수 안량과 맞붙었다. 조조 밑에 있는 관우가 기병을 이끌고 때를 기다리는데, 적 창병들이 그 옆을 찌르려고 돌아 나왔다. '
L=[dict(k='yanl',n='자리를 지킨다',c='관우에게 전령을 보낸 판',p=P+'나는 전령만 보내고 부하들과 자리를 지켰다.',l=take('press')),
 dict(k='yanl',n='관우 옆을 막는다',c='앞줄을 이끌고 달려간 판',p=P+'나는 앞줄을 이끌고 달려가 그 창병들을 막아섰다.',l=take('guard'))]
src2="W=[('체험판_5장_안량의군기.html','관도지로 5장 안량의 군기','5장 안량의 군기','yanl',L)]\n"+src[src.index("H=(T/'체험판11.py')"):]
exec(src2)
