"""5장 '안량의 군기'(여포가 죽은 판) 체험판. 만들기.py 로 yanl 을 만든 다음 돌린다. 틀은 체험판11.py, 글은 아래 NEW 로 새로 쓴 것이다(원고에는 아직 안 넣음).
쓰는 법: python3 체험판5.py 본명조.ttf (fontTools 필요)"""
import sys
from pathlib import Path
T=Path(__file__).resolve().parent;src=(T/'체험판7_8.py').read_text(encoding='utf8')
exec(src.split("W=[(")[0])
E=D['5'];i=next(i for i,e in enumerate(E) if e['t']=='line' and e['text'].startswith('적의 큰 군기가'))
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
NEW={
'적의 큰 군기가':'안량의 군기가 다시 앞으로 나온다. 흩어지던 적병들이 안량의 말 곁으로 모여든다. 안량이 긴 칼을 크게 휘두르자, 달려들던 기병들이 말머리를 돌려 피한다.',
'앞의 적이 밀려나자':'앞의 적이 밀려나자 관우가 우리 줄 바로 옆으로 말을 몰고 나온다. 전령의 말을 들은 기병 몇이 뒤늦게 돌아서서, 관우 옆으로 파고들던 창병들을 쳐낸다. 그 틈에 관우가 혼자 앞으로 달려 나간다.',
'우리가 창병들을':'우리가 창병들을 막고 있는 사이, 관우가 바로 옆을 지나 혼자 앞으로 달려 나간다. 방패 사이로 들어온 창 하나가 내 팔뚝을 긁고 지나간다. 소매가 젖는데도 방패는 못 내린다.',
'적들 사이가':'적병들이 양옆으로 밀려나고, 관우가 청룡언월도를 치켜들고 안량에게 달려든다. 안량이 칼을 들어 막는다.',
'두 말이 서로를':'안량이 칼을 다시 들기도 전에 관우가 한 번 더 벤다. 안량의 몸이 한쪽으로 기울더니 말에서 떨어진다.',
'관우가 말에서':'관우가 말에서 내린다. 적병들 사이로 청룡언월도가 한 번 더 올라갔다 내려온다. 다시 말에 오른 관우의 손에는 안량의 머리가 들려 있다.',
'누군가 먼저':'군기 옆에 있던 병사들부터 달아난다. 앞에서 버티던 적들도 창을 버리고 뛴다.',
'내 창을 먼저':'내가 창을 내리자 옆 병사가 눈치를 보다 따라 내린다. 그 옆도, 또 그 옆도 내린다. 그제야 뒤쪽 어딘가에서 웃음이 터진다.',
'옆 병사의 창대':'옆 병사의 창대를 잡아 내린다.',
'이제 놔도':'힘 빼. 끝났어.','놨습니다':'뺐습니다.',
'두 손은 아직':'그러면서도 두 손은 창대를 꽉 쥐고 있다. 뒤쪽 어딘가에서 웃음이 터진다.'}
def fresh(l,battle):
    m=[];use=set()
    for e in l:
        if 'ask' in e:e=dict(e,ask=['옆 병사의 창대를 잡아 내린다' if v=='press' else a for a,v in zip(e['ask'],e['vals'])]);m.append(e);continue
        # 자리를 지킨 판은 바로 앞(7절 끝)에서 이미 붉은 말을 봤다
        if battle=='press' and e['t'].startswith('그때, 붉은 말이'):continue
        k=next((k for k in NEW if e['t'].startswith(k)),None)
        if k:use.add(k);e=dict(e,t=NEW[k])
        m.append(e)
    assert len(use)==len(NEW)-1,set(NEW)-use
    return m
P='백마에서 원소의 장수 안량과 맞붙었다. 조조 밑에 있는 관우가 기병을 이끌고 때를 기다리는데, 적 창병들이 그 옆을 찌르려고 돌아 나왔다. '
L=[dict(k='yanl',n='자리를 지킨다',c='관우에게 전령을 보낸 판',p=P+'나는 전령만 보내고 부하들과 자리를 지켰다.',l=fresh(take('press'),'press')),
 dict(k='yanl',n='관우 옆을 막는다',c='앞줄을 이끌고 달려간 판',p=P+'나는 앞줄을 이끌고 달려가 그 창병들을 막아섰다.',l=fresh(take('guard'),'guard'))]
src2="W=[('체험판_5장_안량의군기.html','관도지로 5장 안량의 군기','5장 안량의 군기','yanl',L)]\n"+src[src.index("H=(T/'체험판11.py')"):]
exec(src2)
