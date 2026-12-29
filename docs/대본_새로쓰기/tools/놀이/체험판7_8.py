"""7장 망루와 8장 땅 밑 소리를 따로 한 파일씩 묶는다. 화면은 본편의 assets/play 것 그대로, 글은 게임데이터.json 에서 읽는다.
틀은 체험판11.py 와 같다. 글은 여포가 죽은 판으로 읽는다.
쓰는 법: python3 체험판7_8.py 본명조.ttf (fontTools 필요)"""
import json,re,sys,base64,io
from pathlib import Path
T=Path(__file__).resolve().parent;DOC=T.parent.parent;ROOT=DOC.parent.parent
D=json.load(open(T.parent/'게임데이터.json',encoding='utf8'))
def font(f,name,text):
    from fontTools import subset
    from fontTools.ttLib import TTFont
    o=subset.Options();o.flavor='woff2';o.layout_features=['*'];t=TTFont(f);q=subset.Subsetter(o);q.populate(text=''.join(sorted(set(text+' .,?!'))));q.subset(t);b=io.BytesIO();t.flavor='woff2';t.save(b)
    return "@font-face{font-family:%s;src:url(data:font/woff2;base64,%s)}"%(name,base64.b64encode(b.getvalue()).decode())
def seq(c,a,b,on):
    E=D[c];i=next(i for i,e in enumerate(E) if e['t']=='line' and e['text'].startswith(a));o=[]
    for e in E[i:]:
        if e['t']!='line' or not set(e.get('c',[]))<=set(on)|{'!4장 살림'}:continue
        o.append({'w':e.get('who',''),'t':e['text'],'if':''})
        if e['text'].startswith(b):return o
    raise SystemExit('끝줄을 못 찾음: '+b)
W=[('체험판_7장_망루.html','관도지로 7장 망루','7장 망루','tower',[
  dict(k='tower',n='한 대로 먼저 쏜다',c='완성된 한 대부터 써 달라고 한 판',p='원소군이 흙산 위에 망루를 세우고 날마다 우리 진지에 화살을 쏜다. 나는 추를 매단 새 병기를 만들자고 했고, 오늘 아침 그 첫 돌이 날아간다. 나는 병사들과 앞쪽 목책에 서 있다.',l=seq('7','나는 우리 병사들과 앞쪽 목책을','망루가 무너졌는데 그럼',['c3=1'])),
  dict(k='tower',n='세 대로 한꺼번에 쏜다',c='더 버틸 테니 세 대를 함께 써 달라고 한 판',p='원소군이 흙산 위에 망루를 세우고 날마다 우리 진지에 화살을 쏜다. 새 병기가 한 대 완성됐을 때, 나는 세 대가 다 될 때까지 기다리자고 했다. 그동안 병사들이 더 다쳤다. 오늘 아침 세 대가 모두 모였다.',l=seq('7','이튿날 아침 기존 발석거들이','왕삼이 방패를 치켜든 채',['c3=2']))]),
 ('체험판_8장_땅밑소리.html','관도지로 8장 땅 밑 소리','8장 땅 밑 소리','dig8',[
  dict(k='dig8',n='땅 밑에서 소리가 난다',c='목책 안쪽, 한밤중',p='망루를 돌로 부순 지 열흘 뒤. 귀 밝은 병사 진기가 자는 나를 깨워, 목책 쪽 땅을 가리킨다.',l=seq('8','천막은 목책에서 스무','나무를 찍는 소리가',[]))])]
H=(T/'체험판11.py').read_text(encoding='utf8').split("H='''",1)[1].split("'''",1)[0]
for f,title,h1,k,L in W:
    h=(ROOT/f'assets/play/{k}.html').read_text(encoding='utf8')
    big=h1+'시작다시 보기장면 목록여기까지입니다'+''.join(x['n'] for x in L);small=big+'본편에서는 여기서 다음 글로 바로 이어집니다.'+''.join(x['c']+x['p'] for x in L)
    css=font(T/'글꼴/SongMyung-Regular.ttf','SM',big)+font(sys.argv[1],'NS',small)
    strip=''.join(re.findall(r':root\{--s1:url\([^)]*\)\}',(ROOT/'assets/play/banner.html').read_text(encoding='utf8')))
    s=H.replace('관도지로 6장 11장 체험판',title).replace('새 연출 세 장면',h1).replace('f.srcdoc=cur.h','f.srcdoc=PG')
    s=s.replace('<script>const L=','<script>const PG=@@P;const L=')
    J=lambda x:json.dumps(x,ensure_ascii=False).replace('</','<\\/').replace('<!--','<\\!--')
    s=s.replace('@@F',css).replace('@@S',strip).replace('@@L',J(L)).replace('@@P',J(h))
    (DOC/f).write_text(s,encoding='utf8');print(f,len(s.encode())//1024,'KB',[len(x['l']) for x in L])
