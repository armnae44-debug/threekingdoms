"""4~12장 연출을 세 파일로 묶는다(4~6장, 7~9장, 10~12장). 화면은 본편의 assets/play 것 그대로, 글은 게임데이터.json 에서 읽는다. 1~3장은 체험판1_3.py.
쓰는 법: python3 체험판묶음.py 본명조.ttf [4-5장 ...] (fontTools 필요)"""
import sys
from pathlib import Path
T=Path(__file__).resolve().parent;src=(T/'체험판7_8.py').read_text(encoding='utf8')
exec(src.split("def seq(")[0])
def ev(c,st):
    def cut(s,sep):
        o=[];d=0;b='';i=0
        while i<len(s):
            d+=(s[i]=='(')-(s[i]==')')
            if not d and s.startswith(sep,i):o.append(b);b='';i+=len(sep);continue
            b+=s[i];i+=1
        return o+[b]
    c=c.strip();p=cut(c,',')
    if len(p)>1:return all(ev(x,st) for x in p)
    p=cut(c,' 또는 ')
    if len(p)>1:return any(ev(x,st) for x in p)
    if c.startswith('!'):return not ev(c[1:],st)
    if c.startswith('('):return ev(c[1:-1],st)
    if '≠' in c:a,b=c.split('≠');return st.get(a.strip())!=b.strip()
    if '=' in c:a,b=c.split('=');return st.get(a.strip())==b.strip()
    return bool(st.get(c))
def cs(e):c=e.get('c') or [];return [c] if isinstance(c,str) else c
# 여포가 산 판은 '4장 살림':1. ask 는 화면 안에서 고르는 선택, 첫 글부터 끝 글(그중 하나)까지 싣는다
def seq(c,a,ends,st,ask=None):
    E=D[c];ok=lambda e,s:all(ev(x,s) for x in cs(e));o=[];vals=[];end=0
    i=next(i for i,e in enumerate(E) if e['t']=='line' and e['text'].startswith(a) and ok(e,st))
    for e in E[i:]:
        if e['t']=='choice':
            if e['key']!=ask or not ok(e,st):continue
            p=[x for x in e['opts'] if all(ev(y,st) for y in cs(x))];vals=[x['val'] for x in p];o.append({'ask':[x['text'] for x in p],'vals':vals});continue
        if e['t']=='scene':break
        if e['t']!='line':continue
        w=[v for v in vals if ok(e,{**st,ask:v})] if vals else ok(e,st)
        if not w:continue
        assert '{' not in e['text'],e['text']
        o.append({'w':e.get('who',''),'t':e['text'],'if':w if vals and len(w)<len(vals) else 0})
        if e['text'].startswith(ends[-1]):end=1;break
    assert end or len(ends)>1,(a,ends);n=[x.get('t','') for x in o]
    for x in ends:assert any(t.startswith(x) for t in n),x
    k=max(j for j,t in enumerate(n) if any(t.startswith(x) for x in ends));return o[:k+1]
def pick(c,a,st):return next(e['text'] for e in D[c] if e['t']=='line' and e['text'].startswith(a) and all(ev(x,st) for x in cs(e)))
A0={};B0={'4장 살림':1}
g=next(e for e in D['10'] if e.get('key')=='gate');gs={**B0,'endure':'back','decoy':'wounded'}
go=[[x['text'],x['val']] for x in g['opts'] if all(ev(y,gs) for y in cs(x))]
W=[('4-6장','4~6장 연출',[
 dict(k='list4',n='사다리 순서표',c='4장, 하비',p='하비성에 사다리를 걸고 올라가는 날들이다. 맨 앞에 설 병사는 내가 정해서 순서표에 적는다. 지난번 맨 앞이던 조대는 돌아오지 못했다.',l=seq('4','다음 사다리 순서를',['다음 사다리 순서를'],A0)),
 dict(k='book5',n='하얗게 비는 책',c='5장, 여포가 산 판',p='하비에서 죽었어야 할 여포가 살아 있다. 원소와의 싸움을 앞둔 밤, 품의 책을 꺼내 백마 대목을 폈다.',l=seq('5','전에 읽을 때는 안량을',['여포 하나 살렸다고'],B0)),
 dict(k='yanl',n='안량의 군기',c='5장, 여포가 죽은 판',p='백마 싸움이 한창이다. 원소의 장수 안량이 밀고 들어와 우리 줄이 흔들린다. 나는 병사들과 방패를 맞대고 서 있다.',l=seq('5','안량의 군기가 다시',['쫓지 마시오'],{'battle':'guard'},'lower5')),
 dict(k='moor',n='말발굽',c='6장, 여포가 산 판',p='조조가 수레와 군량을 길에 버려두고 문추의 기병을 끌어들였다. 나는 우리 병사들과 길가에 방패를 세우고 섰다. 왕삼과 조노가 양옆에 있다.',l=seq('6','발밑에서 땅이 울리더니',['내 자리로 돌아가 창끝을','왕삼 방패 쪽을','부상자를 넘기고 돌아왔을'],{**B0,'2장 소칠 가르침':1,'3장 전위 생존':1,'장수 군 앙금':1},'fall')),
 dict(k='cart',n='수레 뒤에서',c='6장, 여포가 죽은 판',p='조조가 짐수레를 길에 버려 원소군을 꾀었다. 나는 부하들과 수레 뒤에 엎드려 있고, 원소군은 말에서 내려 상자를 뒤지는 중이다.',l=seq('6','文 자를 박은',['언덕 뒤에서 기병들이'],{'sortie':'hold','2장 소칠 가르침':1}))]),
('7-9장','7~9장 연출',[
 dict(k='tower',n='한 대로 먼저 쏜다',c='7장, 완성된 한 대부터 써 달라고 한 판',p='원소군이 흙산 위에 망루를 세우고 날마다 우리 진지에 화살을 쏜다. 나는 추를 매단 새 병기를 만들자고 했고, 오늘 아침 그 첫 돌이 날아간다.',l=seq('7','나는 우리 병사들과 앞쪽 목책을',['망루가 무너졌는데 그럼'],{'c3':'1'})),
 dict(k='tower',n='세 대로 한꺼번에 쏜다',c='7장, 세 대를 함께 써 달라고 한 판',p='새 병기가 한 대 완성됐을 때, 나는 세 대가 다 될 때까지 기다리자고 했다. 그동안 병사들이 더 다쳤다. 오늘 아침 세 대가 모두 모였다.',l=seq('7','이튿날 아침 기존 발석거들이',['왕삼이 방패를 치켜든 채'],{'c3':'2'})),
 dict(k='dig8',n='땅 밑에서 소리가 난다',c='8장, 한밤중',p='망루를 돌로 부순 지 열흘 뒤. 귀 밝은 병사 진기가 자는 나를 깨워, 목책 쪽 땅을 가리킨다.',l=seq('8','천막은 목책에서 스무',['나무를 찍는 소리가'],A0)),
 dict(k='aim',n='궁수들이 기다린다',c='8장, 여포가 죽은 판',p='원소군이 땅굴을 파고 있다. 조조군은 목책 안쪽에 깊은 도랑을 파서 굴을 막기로 했고, 안쪽 둑에는 궁수를 세웠다. 나와 진기가 밤새 도랑을 파는 중이다.',l=seq('8','양쪽에서 파 들어온',['조노가 진기의 발목에','우리 화살입니다'],A0,'a9_breach')),
 dict(k='road',n='허유의 지도',c='9장, 순유의 군막',p='원소 밑에 있던 허유가 넘어와, 원소의 군량이 쌓인 오소로 가는 길을 천에 그렸다. 나도 며칠 전 새벽에 그 길을 걸었는데, 개울을 건넌 자리가 다르다.',l=seq('9','허유의 천 앞으로 가서',['허유가 입을 다물자'],A0,'a10_report'))]),
('10-12장','10~12장 연출',[
 dict(k='fire10',n='불화살 한 발',c='10장, 여포가 죽은 판',p='조조가 오소를 치러 간 밤이다. 원소의 장수 장합이 빈 본영을 치러 왔다. 나는 목책 한쪽을 맡았다.',l=seq('10','목책 앞 백 걸음에서',['왼쪽에 엎드려 있던 자들도','왼쪽 끝에서 고함이'],A0,'fire10')),
 dict(k='hand10',n='피난문 앞에서',c='10장, 여포가 산 판',p='장합군이 목책을 넘어왔다. 피난문은 내 손짓으로 여닫는다. 손을 펴면 열고, 주먹을 쥐면 안 연다. 방금 조조군 갑옷을 입은 사람들이 들것을 메고 와 문을 열라고 외친다. 그 속에 아까 장합에게 끌려간 우리 병사 마오가 있다.',l=[],
  o=dict(kind='hold',hold=[(lambda t:t[t.index('나는 문 위를'):])(pick('10','문 앞의 틈을 다시',gs)),pick('10','우리 들것 둘은 아직',gs),pick('10','마오를 내보낸 건',gs)],cry=['마오',pick('10','군후! 저 마오',gs)],opts=go)),
 dict(k='silk',n='관우가 비단을 받다',c='11장, 여포가 산 판',p='원소가 크게 진 이튿날 오후. 조조 밑에 있던 관우가 유비에게 돌아가겠다고 했고, 조조는 본영 문까지 따라 나와 그를 보낸다.',l=seq('11','병사들이 창을 거뒀다',['받았으면 됐소'],{**B0,'sword8':'hold'})),
 dict(k='banner',n='장합의 깃발',c='11장, 여포가 죽은 판',p='원소의 장수 장합이 부상자들을 데리고 조조군 문 앞에 왔다. 항복하겠다고 한다. 그 뒤를 원소의 기병이 횃불을 들고 따라온다. 진짜 항복인지는 아무도 모른다.',l=seq('11','그때 목책 위에서 외침',['가후는 이번에는','대답 한번 빨랐다'],A0,'vouch')),
 dict(k='feast',n='편지를 태우다',c='12장, 승전의 잔치',p='관도에서 이긴 날 밤이다. 조조가 장수들을 불러 술을 내렸고, 나도 그 자리에 있다.',l=seq('12','병사 둘이 나무 상자를',['조조가 웃었다. 허유가'],A0,'oldletter')),
 dict(k='sleep',n='눈을 감다',c='12장, 마지막 밤',p='잔치가 끝난 밤, 부하들이 잠든 천막이다. 나는 서울에서 퇴근하던 지하철에서 삼국지를 읽다가 잠들었고, 깨어 보니 이 세상이었다. 벌써 여섯 해째다.',l=seq('12','잠이 오지 않아 품에서',['책을 품에 안고 누웠다','여기 있소'],{'cheers':'roll','mail12':'me','3장 조앙 생존':1},'last')),
 dict(k='names',n='종이에 남은 이름들',c='12장, 돌아간 판',p='눈을 뜨니 퇴근길 지하철이다. 날짜는 책을 읽다 잠든 그날이고, 무릎에는 책이 놓여 있다. 인쇄된 글을 끝까지 넘겨 봐도 왕삼과 조노, 소칠의 이름은 없다.',o={'me':True,'smear':False,'sub':1},l=seq('12','맨 뒷장, 흙물이 번진',['맨 윗줄에는 조평이라고'],{'last':'go','2장 toprow':'write'}))])]
A=ROOT/'assets/play';J=lambda x:json.dumps(x,ensure_ascii=False).replace('</','<\\/').replace('<!--','<\\!--')
BASE=(T/'체험판11.py').read_text(encoding='utf8').split("H='''",1)[1].split("'''",1)[0]
strip=''.join(re.findall(r':root\{--s1:url\([^)]*\)\}',(A/'banner.html').read_text(encoding='utf8')))
W.append(('4-5장','4~5장 연출',W[0][2][:3]))
W.append(('6-7장','6~7장 연출',W[0][2][3:]+W[1][2][:2]))
if len(sys.argv)>2:W=[w for w in W if w[0] in sys.argv[2:]]   # 묶음 이름을 주면 그것만 만든다
for f,h1,L in W:
    for x in L:x.setdefault('o',{})
    slim=len(L)>5
    H=BASE;big=h1+'시작다시 보기장면 목록여기까지입니다'+''.join(x['n'] for x in L);small=big+'본편에서는 여기서 다음 글로 바로 이어집니다.'+''.join(x['c']+x['p'] for x in L)
    for a,b in (('관도지로 6장 11장 체험판','관도지로 '+h1),('새 연출 세 장면',h1),('f.srcdoc=cur.h','f.srcdoc=PG[cur.k]'),('<script>const L=','<script>const PG=@@P;const L='),("t:'open',o:{}","t:'open',o:cur.o"),
     ("vol:.8,quiet:0,font:'noto'});next()}","vol:.8,quiet:0,font:'noto'});cur.k==='hand10'||next()}"),('if(e.if&&e.if!==pick)continue','if(e.if&&!e.if.includes(pick))continue'),("if(m.t==='ready')","if(m.t==='done'){i=1e9;next()}else if(m.t==='ready')"),
     ('justify-content:safe center;padding:28px','justify-content:safe center;padding:22px')):
        assert H.count(a)==1,a;H=H.replace(a,b)
    if slim:H=H.replace('padding:17px 30px 18px 36px;margin:7px 0','padding:9px 30px 10px 36px;margin:4px 0')
    for a,b in(('@@F',font(T/'글꼴/SongMyung-Regular.ttf','SM',big)+font(sys.argv[1],'NS',small)),('@@S',strip),('@@L',J(L)),('@@P',J({k:(A/f'{k}.html').read_text(encoding='utf8') for k in dict.fromkeys(x['k'] for x in L)}))):H=H.replace(a,b)
    P=DOC/f'체험판_{f}_연출.html';P.write_text(H,encoding='utf8');print('\n#',P.name,len(H.encode())//1024,'KB')
    for x in L:print('*',x['n'],[(y['t'][:16]+(str(y['if']) if y['if'] else '')) if 't' in y else y['vals'] for y in x['l']] or x['o'])
