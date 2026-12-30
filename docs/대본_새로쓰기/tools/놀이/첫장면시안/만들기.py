import base64,io,json,re
from pathlib import Path
from PIL import Image,ImageDraw,ImageFilter
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as iv
R=Path('/home/user/threekingdoms');T=R/'docs/대본_새로쓰기/tools/놀이';S=Path('/tmp/claude-0/s/694889400154/scratchpad')
D=lambda m,b:'data:%s;base64,'%m+base64.b64encode(b).decode()
def enc(im,q=80):
    o=io.BytesIO();im.save(o,'WEBP',quality=q,method=6);return D('image/webp',o.getvalue())
def font(p,ch,w=None):
    f=TTFont(p);s=subset.Subsetter();s.populate(text=ch);s.subset(f)
    if w: t=io.BytesIO();f.save(t);t.seek(0);f=iv(TTFont(t),{'wght':w})
    f.flavor='woff2';b=io.BytesIO();f.save(b);return D('font/woff2',b.getvalue())
h=(T/'첫장면시안/틀.html').read_text();ch=''.join(set(h)|set(map(chr,range(32,127))))
m=Image.new('L',(1672,941),0);d=ImageDraw.Draw(m)
for p in ([(350,125),(372,108),(860,22),(1040,-4),(1000,110),(975,230),(955,345),(948,358),(905,328),(868,310),(862,285),(845,258),(800,248),(755,262),(740,300),(745,333),(702,347),(682,396),(365,360),(350,338)],
 [(62,155),(78,142),(180,125),(160,200),(150,260),(148,335),(65,322)],[(200,120),(250,112),(258,130),(258,345),(165,333),(165,270),(175,200)],[(1056,30),(1055,264),(1015,285),(998,308),(1003,240),(1030,110)]):
    d.polygon([(x+512,y) for x,y in p],fill=255)
m=m.filter(ImageFilter.GaussianBlur(2));mk=Image.new('RGBA',m.size,(0,0,0,0));mk.putalpha(m)
fire=Image.open(R/'assets/bg/ch1_fire.webp').convert('RGB').resize((1100,619));f2=Image.new('RGB',(2200,619));f2.paste(fire,(0,0));f2.paste(fire.transpose(Image.FLIP_LEFT_RIGHT),(1100,0))
sn={k:base64.b64encode((T/f'소리/{k}.mp3').read_bytes()).decode() for k in 'train hoof fire page1 page2 rub slam'.split()}
for k,v in {'@@NS':font(S/'m9/nskr.ttf',ch,600),'@@SM':font(T/'글꼴/SongMyung-Regular.ttf',ch),'@@SUB':enc(Image.open(R/'assets/bg/ch1_subway.webp').convert('RGB'),82),'@@MASK':enc(mk,80),'@@FIRE':enc(f2,66),'@@PAPER':enc(Image.open(T/'그림/책장.webp').convert('RGB'),82),'@@SND':json.dumps(sn)}.items(): h=h.replace(k,v)
o=R/'docs/대본_새로쓰기/체험판_1장_첫장면_시안.html';o.write_text(h);print(len(h)//1024,'KB')
