#!/bin/bash
# 안드로이드 앱(APK) 만들기
# 쓰는 법: 만들기.sh 작업폴더 글꼴폴더 서명열쇠.jks 결과.apk 판번호
#   글꼴폴더: 구글 글꼴 css(c0.css ...), 그 주소 목록(urls.txt), 받은 글꼴(f/주소md5앞12자.woff2)
#   깔 것: apt-get install aapt apksigner zipalign dalvik-exchange libandroid-23-java
#   서명 열쇠는 저장소에 올리지 않는다. 열쇠가 바뀌면 전에 깐 앱을 지워야 새 앱이 깔린다.
set -e; export LC_ALL=C.UTF-8
H=$(cd "$(dirname "$0")" && pwd); R=$(cd "$H/../.." && pwd); W=$1; G=$2; K=$3; OUT=$4; V=$5
J=/usr/lib/android-sdk/platforms/android-23/android.jar
mkdir -p "$W/a/www" "$W/cls" "$W/dex"
python3 - "$R" "$G" "$W/a/www" <<'P'
import os,re,sys,shutil,hashlib
R,G,O=sys.argv[1:]
s=open(R+'/index.html',encoding='utf8').read()
n=0   # 이름을 조합해 부르는 그림이 있어서 하나도 빼지 않는다
for d,_,fs in os.walk(R+'/assets'):
    for f in fs:
        t=O+d[len(R):]; os.makedirs(t,exist_ok=True); shutil.copy(d+'/'+f,t); n+=1
os.makedirs(O+'/fonts',exist_ok=True)
for i,u in enumerate(open(G+'/urls.txt').read().split()):
    c=open(f'{G}/c{i}.css',encoding='utf8').read()
    def loc(m):
        k=hashlib.md5(m[0].encode()).hexdigest()[:12]+'.woff2'
        if not os.path.exists(O+'/fonts/'+k): shutil.copy(G+'/f/'+k,O+'/fonts/')
        return k
    c=re.sub(r'https://fonts\.gstatic[^)]+',loc,c)
    open(f'{O}/fonts/c{i}.css','w',encoding='utf8').write(c)
    assert u in s; s=s.replace(u,f'fonts/c{i}.css')
s=re.sub(r'<link rel="preconnect"[^>]*>','',s)
assert 'fonts.googleapis' not in s and 'fonts.gstatic' not in s
open(O+'/index.html','w',encoding='utf8').write(s); print('게임 파일',n)
P
mkdir -p "$W/res/mipmap-xxxhdpi" && cp -r "$H/res/." "$W/res/"
javac -nowarn -source 8 -target 8 -bootclasspath $J -d "$W/cls" "$H/src/com/gwandojiro/game/Main.java"
dalvik-exchange --dex --min-sdk-version=24 --output="$W/dex/classes.dex" "$W/cls"
aapt package -f -M "$H/AndroidManifest.xml" -S "$W/res" -A "$W/a" -I $J --min-sdk-version 24 --target-sdk-version 34 \
  --version-code "$V" --version-name "0.$V" -0 woff2 -0 webp -0 m4a -0 mp3 -F "$W/u.apk"
(cd "$W/dex" && aapt add "$W/u.apk" classes.dex)
zipalign -f 4 "$W/u.apk" "$W/z.apk"
apksigner sign --ks "$K" --ks-pass env:APK_PASS --out "$OUT" "$W/z.apk"
apksigner verify --verbose "$OUT" | head -5; ls -la "$OUT"
