"""본편에 얹는 놀이 화면(assets/play/*.html)을 만든다.

    python3 만들기.py 본명조_가변.ttf 붓글씨.ttf [이름 ...]   # 이름을 적으면 그 화면만. fontTools, Pillow, numpy 가 있어야 한다

- 틀.html(공통 화면) + 놀이.py(놀이마다 다른 그림·조작) + 소리/ 를 한 파일로 묶는다.
- 글은 원고에서 한 줄씩 온다(게임놀이.js). 원고 글자가 늘어 네모로 보이면 이것을 다시 돌린다.
"""
import base64,io,json,random,re,sys
from pathlib import Path
from PIL import Image,ImageEnhance,ImageFilter
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as iv
T=Path(__file__).resolve().parent;DOC=T.parent.parent;ROOT=DOC.parent.parent;R=str(ROOT/'assets')+'/'
D=lambda m,b:'data:%s;base64,'%m+base64.b64encode(b).decode()
def enc(im,w,q):
    im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS);o=io.BytesIO();im.save(o,'WEBP',quality=q,method=6);return D('image/webp',o.getvalue())
# 누런 기를 빼고 차갑게
def cool(im,s=.5):
    a=im.getchannel('A') if im.mode=='RGBA' else None;im=ImageEnhance.Color(im.convert('RGB')).enhance(s);r,g,b=im.split();im=Image.merge('RGB',(r.point(lambda v:v*.93),g.point(lambda v:v*.985),b.point(lambda v:min(255,v*1.08+2))))
    if a: im.putalpha(a)
    return im
def paper(soft):
    random.seed(3);n=Image.effect_noise((600,600),26).filter(ImageFilter.GaussianBlur(.8));m=Image.effect_noise((40,40),60).resize((600,600),Image.BICUBIC).filter(ImageFilter.GaussianBlur(12))
    x=Image.blend(n,m,.5).point(lambda v:int(208+(v-128)*soft));return Image.merge('RGB',(x,x.point(lambda v:v+2),x.point(lambda v:v+3)))
def blot(w=900,h=240):
    import numpy as np
    rs=np.random.RandomState(11);N=lambda c:np.asarray(Image.fromarray((rs.rand(max(2,h//c),max(2,w//c))*255).astype('uint8')).resize((w,h),Image.BICUBIC)).astype(float)/255-.5
    n=N(60)*.9+N(24)*.55+N(9)*.3+N(3)*.12
    y,x=np.mgrid[0:h,0:w];dx=np.minimum(x,w-1-x)/90.;dy=np.minimum(y,h-1-y)/(h*.42)
    d=np.minimum(np.clip(dx,0,1),np.clip(dy,0,1));e=np.minimum(dx,dy)
    v=d*1.25-.42+n*.62;core=np.clip(v*9,0,1);halo=np.clip((v+.2)*2.2,0,1)*.42;a=np.maximum(core*(.93+n*.1),halo)*np.clip(e*5,0,1)
    o=np.zeros((h,w,4),'uint8');o[...,0]=17;o[...,1]=20;o[...,2]=24;o[...,3]=(np.clip(a,0,1)*255).astype('uint8')
    im=Image.fromarray(o).filter(ImageFilter.GaussianBlur(.8));b=io.BytesIO();im.save(b,'WEBP',quality=80,method=6);return D('image/webp',b.getvalue())
def font(src,ch,w=None):
    f=TTFont(src);o=subset.Options();o.layout_features=['*'];s=subset.Subsetter(o);s.populate(text=ch);s.subset(f)
    if w: t=io.BytesIO();f.save(t);t.seek(0);f=iv(TTFont(t),{'wght':w})
    f.flavor='woff2';b=io.BytesIO();f.save(b);return D('font/woff2',b.getvalue())

CR='Oculus Audio Pack 01 (Oculus VR, LLC, CC BY 4.0, 다듬어 씀) / lavender-cc0-sounds, Kenney Impact Sounds (CC0)'
CR6=' / 글꼴과 6, 7, 12장 연출의 소리 출처는 docs/대본_새로쓰기/체험판_소리출처.md'
CR10=' / Freesound 34172 "Glaneur de sons" (CC BY 3.0, 다듬어 씀) / Freesound 178872 Hanbaal, 100 CC0 metal and wood SFX (CC0)'
ns={'__file__':str(T/'놀이.py')};exec((T/'놀이.py').read_text(encoding='utf8'),ns)
ms={p.name.split('장_')[0]:p for p in DOC.glob('*장_*.md') if p.name in('1장_복양.md','4장_하비.md','5장_백마.md','2장_연주_허도.md','3장_완성.md','9장_관도_허유.md','8장_관도_발밑.md','10장_관도_목책.md','12장_관도_완결.md','6장_연진.md','7장_관도_토산.md','11장_관도_장합.md')}
(ROOT/'assets/play').mkdir(exist_ok=True)
for name,g in ns['PLAY'].items():
    if len(sys.argv)>3 and name not in sys.argv[3:]: continue
    t=(T/'틀.html').read_text(encoding='utf8').replace('@@CSS',g['CSS']).replace('@@JS',g['JS']).replace('@@CREDIT',CR+(CR10 if name=='fire10' else '')+CR6)
    im={}
    for k,(f,c,w) in g['IMG'].items():
        x=Image.open(R+f).convert('RGB');x=x.crop(c) if c else x;im[k]=enc(cool(x,.45),w if w<=x.width*2.2 else int(x.width*2),74)
    po={k:enc(cool(Image.open(R+f'portrait/{a}.webp').convert('RGBA'),.55),620,80) for k,a in g['PO'].items()}
    A={'img':im,'po':po,'loop':dict(l_creek=16,wind=8.6,fire=8)|g.get('LOOP',{}),'paper':enc(paper(.32),600,60),'snd':{k:D('audio/mpeg',(T/f'소리/{f or k}.mp3').read_bytes()) for k,_,f in (x.partition('=') for x in g['SND'].split())}}
    if 'W' in g: A['w']={k:D('image/webp',(T/f).read_bytes()) if c==2 else enc((lambda i:cool(i.convert('RGB'),.6) if c else i)(Image.open(T/f if f.startswith('그림/') else R+f)),w,80) for k,(f,w,c) in g['W'].items()}
    if 'erase' in g['JS'] or 'ink()' in g['JS']: A['blot']=blot()
    if '--cloth' in t:
        c=cool(Image.open(R+'ui/silk.webp').convert('RGB'),.12);w,h=c.size;c=c.crop((int(w*.24),int(h*.2),int(w*.76),int(h*.8))).resize((1000,470));L=c.convert('L');m=sum(L.tobytes())/470000;c=Image.blend(c.point(lambda v:max(0,min(255,int((v-m)*.9+178)))),paper(.4).resize((1000,470)),.3)
        e=Image.new('L',(1000,470),0);from PIL import ImageDraw;ImageDraw.Draw(e).rectangle((40,30,960,440),fill=255);e=e.filter(ImageFilter.GaussianBlur(45));A['cloth']=enc(Image.composite(c,c.point(lambda v:int(v*.72)),e),1000,72)
    ch=''.join(sorted(set(t)|set(map(chr,range(32,127)))|set(''.join(ms[c].read_text(encoding='utf8') for c in str(g['ch']).split()))))
    # 꾸밈 글꼴: 이름 = 말하는 사람 이름만, 화면 = 이름과 화면 코드에 적힌 글자, 전부 = 그 장 글자 모두, 그 밖은 그 첫머리로 시작하는 원고 줄
    if 'FT' in g:
        md=''.join(ms[c].read_text(encoding='utf8') for c in str(g['ch']).split());ff=''
        for n,q in g['FT'].items():
            cs=ch if q=='전부' else ''.join(re.findall(r'^\*\*(.+?)\*\*:',md,re.M)) +(g['JS'] if q=='화면' else '') if q in('이름','화면') else ''.join(l for l in md.split('\n') if l.startswith(q))
            ff+='@font-face{font-family:%s;src:url(%s)}'%(n,font(T/('글꼴/'+{'SM':'SongMyung','BR':'EastSeaDokdo'}[n]+'-Regular.ttf'),cs))
        if 'BR' in g['FT']: t=t.replace('@font-face{font-family:BR;src:url(@@FB)}','')
        if name not in('book','book1','book5','list4','dig8'):  # 고르는 띠가 없는 화면
          for i in(1,2,3): ff+=':root{--s%d:url(%s)}'%(i,(lambda x:enc(x,1000,78))(Image.open(R+f'ui/choice_strip{i}.webp').convert('RGBA')))
        t=t.replace('<style>','<style>'+ff,1)
    for k,v in {'@@F6':font(sys.argv[1],ch,600),'@@F8':font(sys.argv[1],ch,800),'@@FB':font(sys.argv[2],'관도지로'),'@@A':json.dumps(A)}.items(): t=t.replace(k,v)
    (ROOT/f'assets/play/{name}.html').write_text(t,encoding='utf8');print(name,len(t)//1024,'KB')
