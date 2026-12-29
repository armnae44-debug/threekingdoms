"""8장 '굴이 뚫리다'(여포가 죽은 판) 체험판. 만들기.py 로 gul 을 만든 다음 돌린다. 틀은 체험판11.py, 글은 게임데이터.json 그대로다.
쓰는 법: python3 체험판8굴.py 본명조.ttf (fontTools 필요)"""
import sys
from pathlib import Path
T=Path(__file__).resolve().parent;src=(T/'체험판7_8.py').read_text(encoding='utf8')
exec(src.split("W=[(")[0])
E=D['8'];i=next(i for i,e in enumerate(E) if e['t']=='line' and e['text'].startswith('허리까지 파'));l=[];END={'나리도 좀 비키십쇼','화살이 멎자 병사들이'}
for e in E[i:]:
    if e['t']=='page':break
    if e['t']=='choice':l.append({'ask':[x['text'] for x in e['opts']],'vals':[x['val'] for x in e['opts']]});continue
    if e['t']!='line' or '4장 살림' in e.get('c',[]) or e['text'].startswith('손바닥'):continue
    k=[x for x in e.get('c',[]) if x.startswith('a9_breach=')];l.append({'w':e.get('who',''),'t':e['text'],'if':k[0].split('=')[1] if k else ''})
N='굴이 뚫리다'
L=[dict(k='gul',n=N,c='8장, 여포가 죽은 판',p='원소군이 땅굴을 파고 있다. 조조군은 목책 안쪽에 깊은 도랑을 파서 굴을 막기로 했다. 나와 귀 밝은 병사 진기가 교대로 삽질을 하는 새벽이다.',l=l)]
src2="W=[('체험판_8장_굴.html','관도지로 8장 굴이 뚫리다','8장 굴이 뚫리다','gul',L)]\n"+src[src.index("H=(T/'체험판11.py')"):]
exec(src2)
