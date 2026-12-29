"""8장 '궁수들이 기다린다'(여포가 죽은 판) 체험판. 만들기.py 로 aim 을 만든 다음 돌린다. 틀은 체험판11.py, 글은 게임데이터.json 그대로다.
쓰는 법: python3 체험판8활.py 본명조.ttf (fontTools 필요)"""
import sys
from pathlib import Path
T=Path(__file__).resolve().parent;src=(T/'체험판7_8.py').read_text(encoding='utf8')
exec(src.split("W=[(")[0])
E=D['8'];i=next(i for i,e in enumerate(E) if e['t']=='line' and e['text'].startswith('밤이 깊어지자 병사들 입에서'));l=[]
for e in E[i:]:
    c=e.get('c',[])
    if e['t']=='choice':l.append({'ask':[x['text'] for x in e['opts']],'vals':[x['val'] for x in e['opts']]});continue
    if e['t']!='line' or '4장 살림' in c or e['text'].startswith('조노가 진기의 발목에'):continue
    k=[x for x in c if x.startswith('a9_breach=')];l.append({'w':e.get('who',''),'t':e['text'],'if':k[0].split('=')[1] if k else ''})
    if e['text'].startswith('우리 화살입니다'):break
else:raise SystemExit('끝줄을 못 찾음')
L=[dict(k='aim',n='궁수들이 기다린다',c='8장, 여포가 죽은 판',p='원소군이 땅굴을 파고 있다. 조조군은 목책 안쪽에 깊은 도랑을 파서 굴을 막기로 했고, 안쪽 둑에는 궁수를 세웠다. 나와 귀 밝은 병사 진기가 밤새 도랑을 파는 중이다.',l=l)]
src2="W=[('체험판_8장_궁수.html','관도지로 8장 궁수들이 기다린다','8장 궁수들이 기다린다','aim',L)]\n"+src[src.index("H=(T/'체험판11.py')"):]
exec(src2)
