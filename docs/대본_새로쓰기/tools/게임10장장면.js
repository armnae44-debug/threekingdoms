/* ==========================================================
   v139 · 10장(여포를 살린 판) 그림 위에서 고르는 세 장면
   - 흙가마니(wall) · 밥 줄의 신호 연습 · 예비대 병력패(empty) · 피난문 살펴보기(gate)
   - 글은 모두 원고에서 온다. 여기서는 그림과 지도를 얹고, 고른 값을 원래 선택으로 돌려줄 뿐이다
   - CUE 의 첫머리는 원고 문장 앞부분이다. 원고를 고치면 연결검사.py 가 끊긴 곳을 알려 준다
   - 휴대폰을 가로로 들면 그림은 왼쪽, 글과 선택지는 오른쪽에 놓는다(모든 장면)
   tools/게임에넣기.py 가 index.html 끝에 넣는다. index.html 에서 손으로 고치지 않는다.
   ========================================================== */
(function(){
  if(/[?&]ui=[0-5]\b/.test(location.search)||typeof MSG==='undefined') return;
  const $i=i=>document.getElementById(i), body=document.body;
  const LANDQ=matchMedia('(orientation:landscape) and (max-height:500px)');
  const land=()=>LANDQ.matches&&!body.classList.contains('pc75'), pc=()=>body.classList.contains('pc75'), small=()=>!pc();
  const setLand=()=>body.classList.toggle('land139',land());
  setLand(); addEventListener('resize',setLand);

  /* ---------- 모양 ---------- */
  const A='body.ui110.v138', L='html body.ui110.v138.land139:not(.pc75)', M='html body.ui110.v138:not(.pc75):not(.land139)';
  const css=`
  #s139{position:absolute;inset:0;z-index:6;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .5s}
  #s139.on{opacity:1}
  body.on139 #actor,body.on139 #card86,body.sig139 #card86{opacity:0!important}
  #s139 .bk{position:absolute;inset:-40px;background:#0b0a09 center/cover;filter:blur(22px) brightness(.32);opacity:0}
  #s139.map .bk{opacity:1}
  #s139 .pic{position:absolute;left:0;right:0;top:0;bottom:0;background:center 38%/cover no-repeat;opacity:0;transition:opacity .7s}
  #s139:not(.map) .pic.on{opacity:1}
  #cam139{position:absolute;left:0;top:0;width:2000px;height:1125px;transform-origin:0 0;opacity:0;transition:transform 1.1s cubic-bezier(.3,.7,.2,1),opacity .6s}
  #s139.map #cam139{opacity:1}
  #s139.place #cam139{transition:opacity .6s}
  #cam139 img,#cam139 svg{position:absolute;inset:0;width:100%;height:100%}
  #cam139 svg{overflow:visible}
  #cam139 img{filter:brightness(.8) saturate(.85);-webkit-mask:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent),linear-gradient(transparent,#000 6%,#000 94%,transparent);-webkit-mask-composite:source-in;mask:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent),linear-gradient(transparent,#000 6%,#000 94%,transparent);mask-composite:intersect}
  #wl139{filter:brightness(.74) saturate(.62)}
  #s139 .un{transition:transform 1.2s cubic-bezier(.4,.1,.3,1),opacity .5s}
  #s139 .ap{animation:ap139 .7s both}@keyframes ap139{from{opacity:0}}
  #s139 .dr{stroke-dasharray:1;stroke-dashoffset:1;animation:dr139 .9s .15s ease-out forwards}@keyframes dr139{to{stroke-dashoffset:0}}
  #s139 .fl{animation:fl139 1.1s ease-in-out infinite alternate}#s139 .fl:nth-child(2n){animation-duration:.8s}@keyframes fl139{from{opacity:.62}to{opacity:1}}
  #s139 .tg{cursor:grab;touch-action:none;pointer-events:auto}
  #s139 .tg:focus-visible{outline:3px solid #f3da9d;outline-offset:4px}

  /* 신호 연습: 엇갈린 깃발, 징 */
  #fx139{position:absolute;z-index:7;left:50%;top:36%;width:min(400px,70%);transform:translate(-50%,-50%);filter:drop-shadow(0 8px 14px #000);opacity:0;transition:opacity .35s;pointer-events:none}#fx139.on{opacity:1}
  #rg139{position:absolute;z-index:7;left:50%;top:36%;width:120px;height:120px;margin:-60px;border-radius:50%;border:3px solid #e6bd6c;opacity:0;pointer-events:none}
  #rg139.on{animation:rg139 1.3s ease-out}@keyframes rg139{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:scale(5);border-width:1px}}
  #visual.sk139{animation:sk139 .35s}@keyframes sk139{25%{transform:translate(4px,-2px)}60%{transform:translate(-3px,2px)}}
  #sg139{position:absolute;z-index:7;top:112px;left:50%;transform:translateX(-50%);display:flex;gap:12px;align-items:center;padding:7px 16px;border:1px solid rgba(217,191,138,.4);background:rgba(12,10,8,.78);border-radius:4px;color:#f3e6c8;font-family:var(--font120),serif;font-size:15px;letter-spacing:.08em;pointer-events:none}
  #sg139 i{width:12px;height:12px;border:1px solid #b9a27c;border-radius:50%;background:#2b2720}#sg139 i.on{background:#e2bb7c;box-shadow:0 0 9px rgba(226,187,124,.4)}
  #sg139[hidden],#in139[hidden],#zm139[hidden],#ct139[hidden]{display:none!important}

  /* 살펴보기 */
  #in139{position:absolute;display:flex;align-items:center;justify-content:center}
  #in139 .fr{position:relative;aspect-ratio:1672/941;overflow:hidden;border:1px solid rgba(217,191,138,.45);background:#08090a center/100% 100%;box-shadow:0 9px 36px rgba(0,0,0,.6);pointer-events:auto}
  #in139 .sp{position:absolute;display:grid;place-items:center;transform:translate(-50%,-50%);width:40px;height:40px;padding:0;border:1px solid #eddbb7;border-radius:50%;background:rgba(18,16,12,.72);color:#f8e6bd;font:700 20px/1 var(--font120),serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.6)}
  #in139 .sp::before{content:'';position:absolute;inset:-6px;border-radius:50%}
  #in139 .sp b{position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:5px;padding:2px 8px;white-space:nowrap;background:rgba(12,10,8,.86);color:#f3e6cc;font-size:14px;font-weight:600;border-radius:2px}
  #in139 .sp:hover,#in139 .sp:focus-visible{background:#786341;color:#fff;outline:none}
  #in139 .sp.seen{border-color:#8f8468;color:#b7ab8e}
  #zm139{position:absolute;inset:0;z-index:2;background:#1b1a16 no-repeat}
  #zm139 button{position:absolute;right:10px;top:10px;height:40px;padding:0 14px;background:rgba(12,10,8,.86);border:1px solid rgba(217,191,138,.5);border-radius:3px;color:#f6e7c7;font-family:var(--font120),serif;font-size:15px;cursor:pointer}

  /* 글 칸 아래 단추 줄 */
  #stage #bottom #ct139{order:2;flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin:10px 0 0;font-family:var(--font120),serif;font-size:16px;color:#cdbf9f;pointer-events:auto}
  #ct139 button{height:40px;padding:0 14px;background:rgba(20,17,13,.86);border:1px solid rgba(217,191,138,.45);border-radius:3px;color:#f3e3bd;font:inherit;cursor:pointer}
  #ct139 button:hover,#ct139 button:focus-visible{background:rgba(70,55,32,.92);color:#fff;outline:none}
  #ct139 button.s{color:#a99f86;border-color:rgba(217,191,138,.25)}
  #ct139 .n{flex-basis:100%;color:#f0d9a8}
  #choices.wait139,#choices .hid139{display:none!important}
  html ${A}.hud139 #stage #bottom #trail75{display:none!important}
  ${M} #sg139{top:118px;font-size:13px;white-space:nowrap}
  ${M} #in139 .sp{width:34px;height:34px;font-size:17px}${M} #in139 .sp b{display:none}
  ${M} #stage #bottom #ct139{font-size:15px;gap:7px;margin-bottom:calc(14px + env(safe-area-inset-bottom))}${M} #ct139 button{padding:0 11px}
  ${M} #zm139 button{height:36px;font-size:14px;padding:0 10px}

  /* ---------- 휴대폰 가로: 그림은 왼쪽, 글은 오른쪽 ---------- */
  ${L} #stage{width:100vw!important;max-width:none!important;margin:0!important;height:100dvh!important;--side139:44vw}
  ${L} #stage #visual,${L}:not(:has(#narr.show,#choices.show)) #stage #visual{left:0!important;right:var(--side139)!important;top:0!important;bottom:0!important;width:auto!important;height:auto!important}
  ${L}:not(:has(#narr.show,#choices.show)) #stage #visual,${L}.hide110 #stage #visual,${L}:has(#center .pro101) #stage #visual{right:0!important}
  ${L} #visual::after{background:linear-gradient(180deg,rgba(6,5,4,.72) 0,rgba(6,5,4,.4) 46px,transparent 92px)!important}
  ${L} #stage #bottom{left:auto!important;right:0!important;top:0!important;bottom:0!important;width:var(--side139)!important;height:100dvh!important;min-height:0!important;max-height:none!important;box-sizing:border-box!important;
    padding:58px calc(16px + env(safe-area-inset-right)) calc(6px + env(safe-area-inset-bottom)) 18px!important;background:#0b0a09!important;border-left:1px solid rgba(217,191,138,.2)!important;justify-content:flex-start!important;overflow-y:auto!important;overflow-x:hidden!important}
  ${L}:not(:has(#narr.show,#choices.show)) #stage #bottom,${L}:has(#center .pro101) #stage #bottom{display:none!important}
  ${L} #stage #bottom #trail75{display:none!important}
  ${L} #stage #bottom #narr{flex:none!important;margin:auto 0!important;height:auto!important;min-height:0!important;padding:0 0 6px!important}
  ${L}:has(#choices.show) #stage #bottom #narr{margin:0!important}
  ${L} #stage #bottom #narr #body{min-height:0!important}
  ${L} #stage #bottom #choices.show{max-height:none!important;overflow:visible!important;margin:6px 0 0!important;padding:0 0 8px!important;flex:none!important}
  ${L} #stage #bottom #choices.show .ch{padding-top:9px!important;padding-bottom:10px!important}
  ${L} #stage #bottom #ctl75{flex:none!important;margin:4px 0 0!important}
  ${L} #stage #cont{right:calc(14px + env(safe-area-inset-right))!important;bottom:50px!important}
  ${L} #stage #topBar{padding:8px calc(10px + env(safe-area-inset-right)) 0 calc(10px + env(safe-area-inset-left))!important}
  ${L} #stage #eye110{display:none!important}
  ${L} #nav123 .b123{height:38px!important}
  ${L} #place123{-webkit-line-clamp:1!important;font-size:16px!important}
  ${L} #seal123{width:32px!important;height:32px!important;font-size:15px!important}
  ${L} #sg139{top:54px;font-size:12.5px;white-space:nowrap}${L} #fx139{width:210px;top:56%}${L} #rg139{top:56%}
  ${L} #in139 .sp{width:34px;height:34px;font-size:17px}${L} #in139 .sp b{display:none}
  ${L}.hud139 #stage #bottom #narr #body{font-size:15px!important;line-height:1.55!important}
  ${L} #ct139{font-size:14px;gap:6px;margin:4px 0 0}${L} #ct139 button{height:36px;padding:0 9px}
  ${L} #zm139 button{height:34px;font-size:13.5px;padding:0 10px}
  @media(prefers-reduced-motion:reduce){#s139 *,#fx139,#rg139,#visual.sk139{animation-duration:.01s!important;animation-iteration-count:1!important;transition-duration:.01s!important}}
  `;
  const st=document.createElement('style'); st.id='css139'; st.textContent=css; document.head.appendChild(st);

  /* ---------- 그림 층 ---------- */
  const vis=$i('visual'), bot=$i('bottom');
  const box=document.createElement('div'); box.id='s139';
  box.innerHTML=`<div class="bk"></div><div class="pic"></div><div class="pic"></div><div id="cam139"><img alt=""><svg viewBox="0 0 2000 1125"><defs>
<filter id="ro139" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="15"/></filter>
<filter id="rs139" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="9"/><feDisplacementMap in="SourceGraphic" scale="6"/></filter>
<filter id="bl139"><feGaussianBlur stdDeviation="9"/></filter>
<linearGradient id="gu139" x2="0" y2="1"><stop stop-color="#2b4468"/><stop offset="1" stop-color="#101c30"/></linearGradient><linearGradient id="ge139" x2="0" y2="1"><stop stop-color="#a5281d"/><stop offset="1" stop-color="#560f0a"/></linearGradient><linearGradient id="gq139" x2="0" y2="1"><stop stop-color="#6c6250"/><stop offset="1" stop-color="#38322a"/></linearGradient>
<linearGradient id="bag139" x2="0" y2="1"><stop stop-color="#a48d62"/><stop offset=".55" stop-color="#7b683f"/><stop offset="1" stop-color="#40341e"/></linearGradient>
<radialGradient id="fg139"><stop stop-color="#ffd98c"/><stop offset=".25" stop-color="#ff9a3a" stop-opacity=".85"/><stop offset=".6" stop-color="#c23c10" stop-opacity=".35"/><stop offset="1" stop-color="#701a05" stop-opacity="0"/></radialGradient>
<linearGradient id="lac139" x2="0" y2="1"><stop stop-color="#3a2417"/><stop offset=".5" stop-color="#24150d"/><stop offset="1" stop-color="#150c07"/></linearGradient></defs>
<g id="wl139"></g><g id="mk139"></g><g id="us139"></g><g id="tk139"></g></svg></div>
<div id="in139" hidden><div class="fr"><div class="sps"></div><div id="zm139" hidden><button type="button">전체 보기</button></div></div></div>`;
  vis.appendChild(box);
  const extra=document.createElement('div'); extra.style.display='contents';
  extra.innerHTML=`<div id="fx139"><svg viewBox="0 0 400 300"><defs><linearGradient id="cl139" x2="1" y2=".4"><stop stop-color="#1c2532"/><stop offset=".3" stop-color="#33404f"/><stop offset=".55" stop-color="#18202b"/><stop offset=".8" stop-color="#2a3644"/><stop offset="1" stop-color="#0d131b"/></linearGradient></defs><g filter="url(#rs139)"><g id="f139"><path d="M96 292L292 22" stroke="#1c120b" stroke-width="11"/><path d="M96 292L292 22" stroke="#7a5a36" stroke-width="5"/><path d="M288 27Q336 40 382 92Q350 104 336 146Q300 118 236 99Z" fill="url(#cl139)" stroke="#a98848" stroke-width="3.5"/><path d="M282 60Q322 78 340 128M262 84Q300 96 330 134" stroke="#000" stroke-opacity=".4" stroke-width="7" fill="none"/></g><use href="#f139" transform="matrix(-1 0 0 1 400 0)"/><g font-family="'Yuji Boku','Ma Shan Zheng',serif" font-size="56" fill="#d9b56a" text-anchor="middle"><text transform="translate(312 100) rotate(36)">曹</text><text transform="translate(88 100) rotate(-36)">曹</text></g></g></svg></div>
<div id="rg139"></div><div id="sg139" role="status" hidden><span>징</span><i></i><i></i><i></i></div>`;
  vis.appendChild(extra);
  const ctl=document.createElement('div'); ctl.id='ct139'; ctl.hidden=true; bot.insertBefore(ctl,$i('choices'));
  ctl.addEventListener('click',e=>e.stopPropagation());
  $i('in139').addEventListener('click',e=>e.stopPropagation());
  const PIC='assets/bg/ch12_', MAP={east:'assets/ui/map10_east.webp',all:'assets/ui/map10_all.webp'};
  const pics=[...box.querySelectorAll('.pic')], cam=$i('cam139'), camImg=cam.querySelector('img'), G=i=>$i(i+'139');
  const snd=(k,v,d)=>{ try{ window.sfx114&&sfx114(k,v==null?.6:v,d?d*1000:0); }catch(e){} };

  /* ---------- 지도 위 표시 ---------- */
  const Fz=()=>small()?44:30;
  const T=(x,y,t,c='#f3e6c8',s=Fz())=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="'Yuji Boku','Ma Shan Zheng',serif" font-weight="600" font-size="${s}" fill="${c}" stroke="#0a0706" stroke-width="${s*.24}" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
  const RING=(x,y,rx,ry)=>`<g filter="url(#ro139)" fill="none" stroke="#e8c67e" stroke-linecap="round"><path class="dr" pathLength="1" stroke-width="11" d="M${x+rx*.2} ${y-ry}C${x-rx*1.2} ${y-ry*1.05} ${x-rx*1.25} ${y+ry*.95} ${x} ${y+ry}C${x+rx*1.3} ${y+ry} ${x+rx*1.2} ${y-ry*.95} ${x-rx*.1} ${y-ry*1.1}"/></g>`;
  const GO=(x1,y1,x2,y2,u)=>{ const l=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1)*57.3; return `<g class="ap" transform="translate(${x1} ${y1}) rotate(${a})" filter="url(#ro139)" opacity=".94"><path d="M0 -3Q${l*.5} -20 ${l-52} -15L${l-66} -42Q${l-20} -20 ${l} 0Q${l-20} 20 ${l-66} 42L${l-52} 15Q${l*.5} 16 0 3Z" fill="${u?'#7fb0dc':'#c93a28'}" stroke="#0a0706" stroke-opacity=".6" stroke-width="5"/></g>`; };
  const NO=(x,y,t,dy=80)=>`<g class="ap"><g filter="url(#ro139)" stroke="#d9432f" stroke-width="17" stroke-linecap="round"><path d="M${x-34} ${y-32}L${x+34} ${y+32}M${x+32} ${y-34}L${x-34} ${y+32}"/></g>${T(x,y+dy,t,'#ffc9b8')}</g>`;
  const FIRE=()=>`<g class="ap" style="mix-blend-mode:screen">${[[600,320,1],[730,450,1.2],[640,640,.9]].map(([x,y,s])=>`<g class="fl"><circle cx="${x}" cy="${y}" r="${118*s}" fill="url(#fg139)" opacity=".75"/><path filter="url(#rs139)" transform="translate(${x} ${y+22}) scale(${s})" d="M-34 0Q-44 -40 -14 -72Q-14 -44 2 -36Q0 -78 22 -98Q20 -60 36 -44Q50 -22 34 2Q0 16 -34 0Z" fill="#ffb14e"/><path transform="translate(${x} ${y+20}) scale(${s*.5})" d="M-28 0Q-34 -34 -6 -62Q0 -30 22 -34Q36 -14 24 2Q0 12 -28 0Z" fill="#fff0c0"/></g>`).join('')}</g>`;
  const SMK=`<g class="ap" filter="url(#bl139)" fill="#b9b2a6" opacity=".34"><ellipse cx="730" cy="400" rx="34" ry="70"/><ellipse cx="752" cy="310" rx="52" ry="62"/><ellipse cx="722" cy="220" rx="66" ry="52"/></g>`;
  const ARR=`<g class="ap" fill="none" stroke="#ffae55" stroke-width="7" stroke-linecap="round" stroke-dasharray="46 40"><path d="M1330 420Q1050 170 760 420"/><path d="M1340 500Q1040 270 670 610"/></g>`;
  const LOW=`<g class="ap" fill="none" stroke="#ffae55" stroke-width="7" stroke-linecap="round" stroke-dasharray="46 40"><path d="M1600 430Q1360 190 1130 450"/><path d="M1610 510Q1350 320 1160 660"/></g><g class="fl"><circle cx="1128" cy="462" r="46" fill="url(#fg139)"/><circle cx="1158" cy="672" r="40" fill="url(#fg139)"/></g>`;
  const BRK=`<g><path d="M1748 450L1790 660" stroke="#0b0807" stroke-opacity=".88" stroke-width="30" stroke-linecap="round" filter="url(#ro139)"/><g class="fl"><circle cx="1768" cy="555" r="120" fill="url(#fg139)" opacity=".4"/></g></g>`;
  const SHUT=()=>NO(940,222,'막음')+NO(955,832,'막음')+NO(1411,985,'잠금',small()?-52:-46);
  const LINES=()=>`<g filter="url(#ro139)" stroke="#e8c67e" stroke-width="12" stroke-linecap="round" fill="none"><path class="dr" pathLength="1" d="M1213 200L1252 915"/><path class="dr" pathLength="1" d="M1397 200L1500 905"/></g>`+T(1150,330,'뒷줄','#ffe2a0',small()?48:36)+T(1340,330,'앞줄','#ffe2a0',small()?48:36);
  /* 흙가마니 벽: 1 앞줄, 2 뒷줄, 3 가운데가 터진 뒷줄 */
  function wall(m){ let o=''; if(m) for(let y=196,i=0;y<922;y+=25,i++){ const hole=m===3&&y>470&&y<665; const x=m===1?1397+(y-200)*.145:1213+(y-195)*.054; if(hole&&i%3===0) continue;
      for(const d of [-46,0]){ const j=(i*37+d*13)%11-5,h=hole?((i*53+d)%80):0; o+=`<g transform="translate(${x+d+(i%2?10:0)+h} ${y+j*.4}) rotate(${hole?j*9:j*.9})"><rect width="50" height="27" rx="11" fill="url(#bag139)" stroke="#1c1509" stroke-width="3"/><path d="M9 8Q25 4 41 9" stroke="#d2bd8c" stroke-opacity=".35" stroke-width="2" fill="none"/></g>`; } }
    G('wl').innerHTML=!m?'':`<path d="M${m===1?'1412 200L1512 910':'1232 200L1270 915'}" stroke="#000" stroke-opacity=".5" stroke-width="96" stroke-linecap="round" filter="url(#bl139)"/><g class="ap">${o}</g>`; }
  /* 부대: 깃발과 방패 줄. [x,y,편(u 우리·e 적·q 정체 모름·w 부상병),이름,방패 수,크기] */
  function unit(v){ const [,,s,t,n=6,z=1]=v,E=s==='e',Q=s==='q',c=E?'#e79a83':Q?'#c9b994':'#c9a768',g=(E?'ge':Q?'gq':'gu')+'139',r=n>6?4:3,F=Fz(),K=(small()?1.18:1)*z; let o='';
    if(s==='w'){ for(let i=0;i<n;i++) o+=`<g transform="translate(0 ${(i-(n-1)/2)*46})"><path d="M-66 -13H66M-66 13H66" stroke="#1a100a" stroke-width="9"/><path d="M-66 -13H66M-66 13H66" stroke="#9a7547" stroke-width="5"/><rect x="-46" y="-13" width="92" height="26" rx="9" fill="#8a7d66" stroke="#1a130c" stroke-width="3"/><circle cx="-34" r="9" fill="#c79a75" stroke="#1a130c" stroke-width="2"/></g>`; return `<g transform="scale(${K})">${o}${T(0,n*23+F*1.05,t,'#e8dcc0')}</g>`; }
    const rows=Math.ceil(n/r); for(let i=0;i<n;i++){ const x=(i%r-(r-1)/2)*37+(Math.floor(i/r)%2?6:0),y=Math.floor(i/r)*33; o+=`<g transform="translate(${x} ${y})"><path d="M-15 -17Q0 -24 15 -17V6Q12 18 0 23Q-12 18 -15 6Z" fill="url(#${g})" stroke="${c}" stroke-width="2.6"/><circle r="4.5" cy="-1" fill="${c}"/></g>`; }
    const fl=`<g filter="url(#rs139)"><path d="M0 -14V-128" stroke="#120b06" stroke-width="9"/><path d="M0 -14V-128" stroke="#8b673c" stroke-width="4.5"/><path d="M3 -124H66L62 -96L68 -64L50 -44L34 -52L18 -40L3 -48Z" fill="url(#${g})" stroke="${c}" stroke-width="3.5"/></g><text x="34" y="-70" text-anchor="middle" font-family="'Yuji Boku','Ma Shan Zheng',serif" font-size="42" fill="${E?'#ffe3d2':Q?'#efe4cc':'#efd08d'}">${E?'袁':Q?'？':'曹'}</text>`;
    return `<g transform="scale(${K})"><ellipse cy="${rows*17}" rx="${r*24}" ry="${rows*21}" fill="#000" opacity=".5" filter="url(#bl139)"/>${fl}${o}${T(0,rows*33+F*.72,t,E?'#ffb9a6':Q?'#e8dcc0':'#cfe2f6')}</g>`; }
  let live={};
  function units(o){ for(const k in live) if(!o[k]){ const e=live[k]; e.style.opacity=0; setTimeout(()=>e.remove(),500); delete live[k]; }
    for(const k in o){ const v=o[k]; if(!v) continue; let e=live[k]; if(!e){ e=document.createElementNS('http://www.w3.org/2000/svg','g'); e.setAttribute('class','un ap'); G('us').append(e); live[k]=e; } const s=JSON.stringify(v.slice(2))+small(); if(e.dataset.s!==s){ e.innerHTML=unit(v); e.dataset.s=s; } e.style.transform=`translate(${v[0]}px,${v[1]}px)`; } }

  /* ---------- 지금 띄운 것 ----------
     cur: null | {pic,pos} | {map,u,x,w,f} | {look:1}. x·u·f 는 화면 크기에 따라 달라서 그릴 때 부른다 */
  let cur=null, placing=false, pi139=0;
  const val=v=>typeof v==='function'?v():v;
  function region(){ const V=vis.getBoundingClientRect(); if(land()) return {W:V.width,H:V.height,y0:52,tb:V.height-10,L:true};
    let tb=V.bottom; ['trail75','narr','choices','ct139'].forEach(i=>{ const e=$i(i); if(!e||e.hidden) return; const r=e.getBoundingClientRect(); if(r.height>4&&getComputedStyle(e).visibility!=='hidden') tb=Math.min(tb,r.top); });
    const t=$i('topBar').getBoundingClientRect(); return {W:V.width,H:V.height,y0:Math.max(0,t.bottom-V.top),tb:Math.max(tb-V.top,t.bottom-V.top+120),L:false}; }
  /* 휴대폰 세로·가로에서 그림의 어느 쪽을 비출지 */
  const POS={ gate_scene:['30% 0','0 0'],gate_open:['14% 0','20% 0'],gate_jam:['5% 0','0 0'],gate_fight:['19% 0','0 0'],gate_charge:['36% 0','22% 0'],gate_down:['8% 0','0 0'] };
  function fit(){ if(!cur) return; const R=region();
    if(cur.pic){ const p=pics[pi139], q=POS[cur.pic]; p.style.bottom=(pc()||R.L)?'0':Math.max(0,R.H-R.tb-24)+'px'; p.style.backgroundPosition=pc()?(cur.pic==='gate_down'?'center top':''):q?q[R.L?1:0]:'';
      p.style.webkitMask=p.style.mask=(pc()||R.L)?'':'linear-gradient(#000 84%,transparent)'; return; }
    if(cur.look){ const f=box.querySelector('#in139 .fr'), I=G('in'), top=R.y0+(R.L?0:8), h=R.tb-top-(R.L?0:16), w=Math.min(R.W-(pc()?60:R.L?20:16),h*1672/941); I.style.cssText=`left:0;right:0;top:${top}px;height:${h}px`; f.style.width=w+'px'; return; }
    const S=cam.style;
    if(placing){ const y0=R.y0+(pc()?8:4), rh=Math.max(110,R.tb-y0-8), s=Math.min((R.W-16)/2000,rh/1125); S.transform=`translate(${(R.W-2000*s)/2}px,${y0+(rh-1125*s)/2}px) scale(${s})`; return; }
    const [cx,cy,w,h]=val(cur.f), y0=R.L?0:small()?R.y0:0, rh=(R.L?R.H:R.tb)-y0+(small()?0:34);
    const s=w===2000?Math.min(R.W/w,rh/h*.9):Math.max(Math.min(R.W/w,rh/h),R.W/2000);
    const cl=(c,size,view)=>size<=view?(view-size)/2:Math.min(0,Math.max(view-size,view/2-c*s));
    S.transform=`translate(${cl(cx,2000*s,R.W)}px,${y0+cl(cy,1125*s,rh)}px) scale(${s})`; }
  function draw(){ if(!cur) return; box.classList.add('on'); body.classList.add('on139'); box.classList.toggle('map',!!cur.map); G('in').hidden=!cur.look;
    if(cur.pic){ const a=pics[pi139]; if(a.dataset.k!==cur.pic||!a.classList.contains('on')){ const b=pics[1-pi139]; b.style.backgroundImage=`url(${PIC}${cur.pic}.webp)`; b.dataset.k=cur.pic; b.classList.add('on'); a.classList.remove('on'); pi139=1-pi139; } }
    else pics.forEach(p=>p.classList.remove('on'));
    if(cur.map){ const u=MAP[cur.map]; if(camImg.getAttribute('src')!==u){ camImg.src=u; box.querySelector('.bk').style.backgroundImage=`url(${u})`; } units(val(cur.u)||{}); wall(cur.w); G('mk').innerHTML=val(cur.x)||''; }
    if(!placing) G('tk').innerHTML='';
    fit(); requestAnimationFrame(fit); }
  const show=c=>{ cur=c; draw(); };
  const pic=k=>show({pic:k}), map=(k,o)=>show(Object.assign({map:k},o));
  function off(){ if(!cur) return; cur=null; placing=false; box.classList.remove('on','place'); body.classList.remove('on139'); G('in').hidden=true; units({}); G('tk').innerHTML=''; }
  addEventListener('resize',()=>{ if(cur&&!placing) draw(); else if(placing&&cur) cur.redraw(); });
  try{ const ro=new ResizeObserver(()=>fit()); ro.observe(bot); ro.observe(vis); ro.observe($i('narr')); ro.observe($i('choices')); }catch(e){}
  /* 다음 그림은 미리 받아 둔다 */
  const pre=()=>{ if(pre.done) return; pre.done=1; ['gate_scene','gate_open','gate_jam','gate_fight','gate_charge','gate_down','gate_practice','sandbag','reserve_fire','mao_shoes'].forEach(k=>{ new Image().src=PIC+k+'.webp'; }); for(const k in MAP) new Image().src=MAP[k]; };

  /* ---------- 신호 ---------- */
  let gT=[]; const stopG=()=>{ gT.forEach(clearTimeout); gT=[]; };
  const flags=o=>G('fx').classList.toggle('on',!!o);
  function gong(){ snd('gong',.8); const r=G('rg'); r.className=''; void r.offsetWidth; r.className='on'; vis.classList.add('sk139'); setTimeout(()=>vis.classList.remove('sk139'),380); }
  function count(n){ if(n==null) stopG(); body.classList.toggle('sig139',n!=null); const e=G('sg'); e.hidden=n==null; [...e.querySelectorAll('i')].forEach((x,i)=>x.classList.toggle('on',i<n)); }
    function three(){ stopG(); count(0); [180,810,1440].forEach((d,i)=>gT.push(setTimeout(()=>{ gong(); count(i+1); },d))); }

  /* ---------- 원고 문장마다 띄울 것 ---------- */
  const C=()=>((MS.state()||{}).choices||{})[10]||{};
  const fr=()=>C().wall!=='back', W=()=>fr()?1:2, late=()=>C().flag==='wait';
  const me=(x,y,n=6)=>[x,y,'u','내 부대',n], WD=[1370,545,1000,840], AL=[1130,560,1300,820];
  /* 첫 번째 말뚝의 싸움. 뒷줄에 쌓은 판은 왕삼 쪽만 흙가마니로 물러나고 조노 쪽은 말뚝에 남는다 */
  const HOLD=()=>fr()?{me:me(1290,600),zh:[1590,555,'e','장합 선봉',12]}:{me:[1110,390,'u','왕삼 쪽',3],jo:[1310,690,'u','조노 쪽',3],zh:[1580,520,'e','장합 선봉',12]};
  const BK=me(1095,560), V=[1390,555,'e','장합 선봉',9], MB=[1600,560,'e','장합 본대',16], MBout=[1895,470,'e','장합 본대',16];
  const X0=()=>BRK+(fr()?'':SMK), east=o=>map('east',Object.assign({w:W(),f:WD,x:X0},o));
  const GF=()=>small()?[1235,560,1080,880]:[1190,560,900,880], NU=()=>({me:small()?[1240,390,'u','내 부대',4]:[1185,300,'u','내 부대',4],our:small()?[1010,890,'w','우리 부상병',2]:[1060,770,'w','우리 부상병',2],zh:[1560,560,'e','장합군',16]});
  const AX=()=>({ax:[small()?970:1050,small()?620:555,'e','도끼 든 적',3]}), FK=(x,y)=>[x,y,'q','들것 든 병사들',9], gm=o=>map('east',Object.assign({w:fr()?1:3,f:GF,x:BRK},o));
  const EC={gw:[330,515,'u','관우',4],gl:[150,930,'e','고람군',12],me:[1530,480,'u','내 부대',6],zh:[1905,440,'e','장합군',12]}, WF=()=>small()?[420,740,900,800]:[520,740,1100,860];
  const CUE=[
    /* 내 진지: 흙가마니 */
    ['바깥 목책에서 서른 걸음 안쪽에 첫',()=>{ pre(); map('east',{x:LINES,f:WD}); }],
    ['왕삼이 흙가마니 더미를 발로',off],
    ['조노가 덕배를 흘겨봤지만',()=>map('east',{x:LINES,f:[1200,560,1000,700]})],
    ['가마니를 다 쌓았을 때는',()=>pic('sandbag')],
    ['늦은 밥 줄은 진지 한가운데에',off],
    ['그럼 바로 문을 열어 줍니까',()=>{ flags(0); count(null); }],
    ['여포가 우리 진지 앞을 지나다',()=>{ off(); count(null); }],
    /* 막간: 서쪽 진지 */
    ['언덕에서 달려온 예비대가 남쪽 칸에',()=>{ map('all',{u:Object.assign({},EC,{rw:[400,790,'u','예비대',9],gl:[140,950,'e','고람군',9]}),x:()=>GO(330,900,215,945),f:WF}); snd('horse'); }],
    ['언덕에서 온 예비대는 절반뿐이었다',()=>{ map('all',{u:Object.assign({},EC,{rv:[1700,790,'u','숨은 예비대',4],gw:[430,515,'u','관우',4],rw:[530,780,'u','예비대',4],gl:[270,810,'e','고람군',12]}),x:()=>GO(60,1000,190,900),f:WF}); snd('horse'); }],
    ['조홍이 남은 병력을 세어',off],['조홍이 동쪽으로 돌릴 병사를',off],
    /* 두 번째 말뚝 */
    ['첫 번째 말뚝에는 우리가 쌓은 흙가마니가',()=>{ pre(); east({u:HOLD,x:BRK}); }],
    ['첫 번째 말뚝에는 줄만 묶여',()=>{ pre(); east({u:HOLD,x:BRK}); }],
    ['화살 몇 대에는 불이 붙어',()=>{ east({u:HOLD,x:BRK+LOW,f:AL}); snd('volley',.55); }],
    ['그사이 적 궁수 몇이',()=>{ east({u:HOLD,x:()=>BRK+ARR+FIRE(),f:[1050,540,1200,780]}); snd('volley',.55); }],
    ['우리는 방패 밑에 엎드려',off],
    ['캄캄하던 언덕에서 횃불이',()=>{ pic('reserve_fire'); snd('horse',.55); }],
    ['흙가마니에서 물러나던 스무 걸음에서',()=>east({u:()=>({me:BK,zh:V}),x:()=>X0()+GO(1330,380,1130,380,1)})],
    ['흙가마니를 두고 물러나는 스무 걸음이',()=>east({u:()=>({me:BK,zh:V,mb:[1700,560,'e','장합 본대',16]}),x:()=>X0()+GO(1330,380,1130,380,1)})],
    ['뒤늦게 불화살이 창고로',()=>east({u:()=>({me:BK,zh:V,mb:late()?MB:null}),x:()=>BRK+SMK,f:AL})],
    ['걸을 수 있는 병사는 모두 흙가마니를',()=>east({u:()=>({me:BK,zh:V,mb:late()?MB:null})})],
    ['장합군 선봉은',()=>east({u:()=>({me:BK,zh:V,mb:MBout})})],
    ['남쪽 통로에서 전령이',off],
    ['장합의 본대가 첫 번째 말뚝을 넘고',()=>east({u:()=>({me:BK,zh:V,mb:MB}),x:()=>X0()+GO(1900,350,1720,350)})],
    ['그때 언덕에서 횃불이 한꺼번에',()=>{ pic('reserve_fire'); snd('horse',.55); }],
    ['남북 통로 쪽에서 징이 두 번',()=>{ east({u:()=>({me:BK,zh:V,mb:late()?MB:MBout}),x:()=>X0()+SHUT(),f:[1330,580,1240,1000]}); snd('gong',.6); snd('gong',.6,.7); }],
    /* 내 진지 뒤 */
    ['우리가 쌓은 흙가마니는 스무 걸음 앞에서',()=>{ pre(); east({u:()=>({me:BK,zh:V,mb:late()?MB:MBout})}); }],
    ['우리 앞에는 가슴 높이까지 쌓은',()=>{ pre(); east({u:()=>({me:BK,zh:V,mb:late()?MB:MBout})}); }],
    ['북동쪽 하늘이 붉어졌다',off],
    ['뒤를 보니 피난문은 닫혀',()=>{ gm({u:()=>Object.assign(NU(),AX())}); snd('sword',.55); }],
    ['후퇴 신호가 올랐지만 교대병은',off],
    ['그때 바깥 목책 쪽에서, 장합군이',()=>gm({u:()=>Object.assign(NU(),AX(),{q:small()?FK(1350,690):FK(1390,560),zh:[small()?1620:1640,small()?500:560,'e','장합군',16]})})],
    ['들것을 멘 스물은 뒤에서 멈추고',()=>{ gm({u:()=>Object.assign(NU(),{q:small()?FK(1090,680):FK(1130,575)}),x:()=>small()?BRK+GO(1260,760,1430,700):BRK+GO(1200,640,1380,640)}); snd('sword',.55); }],
    ['들것 옆의 병사 하나가 횃불',()=>pic('gate_scene')],
    ['마오였다. 끌려간 지',()=>{ pic('gate_scene'); three(); }],
    ['소칠이었다. 깃발 두 자루를',()=>{ pic('gate_scene'); three(); }],
    ['문 위의 군관이 몸을 내밀고',()=>{ count(null); pic('gate_scene'); }],
    ['마오를 내보낸 건 나다',()=>pic('gate_scene')],['소칠을 내보낸 건 나다',()=>pic('gate_scene')],
    ['쥐었던 주먹을 폈다',()=>pic('gate_scene')],
    ['빗장이 들리고 문이 조금',()=>pic('gate_open')],
    ['둘째 들것을 멘 병사들까지',()=>pic('gate_jam')],
    ['그 뒤로 거적 씌운 들것이 밀려와',()=>{ pic('gate_fight'); snd('sword',.55); }],
    ['창을 고쳐 쥐었다. 앞에서도',off],
    ['닫아 둬. 열지 마!',()=>pic('gate_scene')],
    ['그 목소리가 끝나기도 전에',()=>{ pic('gate_charge'); snd('sword',.55); }],
    ['문밖에 남은 우리 들것 위에서',()=>pic('gate_down')],
    ['조노는 왼쪽 말뚝 쪽으로',off],
    ['기병 열이 꺾여 반쯤 열린',()=>gm({u:()=>({me:NU().me,lv:[small()?970:1060,560,'u','여포의 기병',4],q:[small()?1290:1270,600,'e','변장한 장합군',9],zh:[small()?1620:1560,570,'e','장합군',12]}),x:()=>BRK+GO(1230,430,1430,430)})],
    ['첫 말이 돌아왔다. 극을 든',off]
  ];
  /* 피난문 앞에서 줄글로 흘려보내지 않고 '살펴보기'에 옮겨 두는 원고 문장. [첫머리, 단서 번호, 옮길 부분만 고르는 함수] */
  const CLUE=[
    ['들것으로 눈을 돌렸다. 하비에서',0,t=>[t.replace(/^들것으로 눈을 돌렸다\.\s*/,''),'']],
    ['저 들것들은 천이 판판하고',0,t=>[t,'']],
    ['마오의 발에는 짝이 맞는',1,t=>[t,'']],
    ['잡히면 하라고 내가 외우게 한',1,t=>[t,'']],
    ['문 앞의 틈을 다시 봤다',2,t=>{ const i=t.indexOf('나는 문 위를'); return i>0?[t.slice(0,i).trim(),t.slice(i)]:[t,'']; }],
    ['우리 들것 둘은 아직 문밖에',3,t=>[t,'']]
  ];
  const HANDS='밥 줄이 흩어진 뒤, 빈 들것', LITTER='그 틈에 다친 셋이 들것에 실려', NEXT='옆에 엎드린 덕배의 방패가', HELD='나는 문 위를 향해 주먹을', AGAIN='그 말은 적도 할 줄 안다! 처음부터';
  const HEADS=CUE.map(x=>x[0]).concat(CLUE.map(x=>x[0]),HANDS,LITTER,NEXT);
  const mine=()=>{ const s=MS.state(); return !!s&&s.ch===10&&MS.label('살림',4)===true; };
  const plain=t=>String(t||'').replace(/<[^>]*>/g,'').trim();
  const brk=MS_BREAK; MS_BREAK=function(t){ if(brk(t)) return true; try{ const p=plain(t); return mine()&&HEADS.some(h=>p.startsWith(h)); }catch(e){ return false; } };

  const SAY=MSG.say, SCENE=MSG.scene, CHOOSE=MSG.choose;
  /* 피난문 앞에서 주먹을 쥐고 있는 동안 나올 글. [주먹을 올리는 글, 우리 들것 둘, 내가 내보냈다는 글], 부르는 말 */
  let clues={}, held=[], cry=null;
  const canHand=()=>!!(window.play140&&play140.hand&&!play140.broken()), logp=(w,t)=>{ try{ logPush(w,t); }catch(e){} };
  MSG.scene=function(){ off(); stopG(); flags(0); count(null); links(null); clues={}; held=[]; cry=null; return SCENE.apply(this,arguments); };
  MSG.say=function(who,text,cb,kind,label){
    try{ if(mine()&&!kind){ const t=plain(text);
      const c=!who&&CLUE.find(x=>t.startsWith(x[0]));
      if(c){ const [k,rest]=c[2](t); clues[c[1]]=(clues[c[1]]?clues[c[1]]+' ':'')+k; if(!rest) return cb(); if(canHand()&&rest.startsWith(HELD)){ held[0]=plain(rest); return cb(); } text=rest; }
      else if(!who&&canHand()&&held[0]&&/^(마오|소칠)[을를] 내보낸 건 나다/.test(t)){ held[2]=t; return cb(); }
      else { const q=CUE.find(x=>t.startsWith(x[0])); if(q) q[1](); }
      if((who==='마오'&&t.startsWith('군후! 저 마오입니다'))||(who==='소칠'&&t.startsWith('나리! 소칠입니다'))) cry=[who,t];
      if(!who&&t.startsWith(LITTER)) return litter(text,cb);
      if(who==='왕삼'&&t.startsWith(AGAIN)) return SAY.call(this,who,text,()=>drill(cb),kind,label);
      if(!who&&t.startsWith(HANDS)) return hands(text,cb); } }catch(e){ console.warn('[10장 장면]',e); }
    return SAY.call(this,who,text,cb,kind,label); };

  /* 글을 띄우고 곧바로 고르게 한다 */
  const ask=(who,text,list,cb)=>{ SAY.call(MSG,who,text,()=>{}); CHOOSE.call(MSG,list.map(([t,v])=>({text:t,val:v})),false,o=>{ links(null); cb(o.val); }); };
  const closeCh=()=>$i('choices').classList.remove('show','wait139');
  function links(list,note){ ctl.innerHTML=''; ctl.hidden=!list; body.classList.toggle('hud139',!!list); if(!list) return; if(note){ const n=document.createElement('span'); n.className='n'; n.textContent=note; ctl.append(n); }
    list.forEach(([t,f,seen])=>{ const b=document.createElement('button'); b.type='button'; b.textContent=t; if(seen) b.className='s'; b.onclick=e=>{ e.stopPropagation(); f(); }; ctl.append(b); }); }

  /* ---------- 밥 줄: 신호 연습 ---------- */
  function drill(done){ let i=0; count(0);
    let had=false; try{ had=localStorage.getItem('drill139')==='1'; }catch(e){}
    const go=(w,t)=>{ ask(w,t,[['깃발 둘을 엇갈려 든다','f'],['징을 친다','g'],['문 열라고 소리친다','y']],hit); if(had) links([['연습 건너뛰기',()=>{ links(null); closeCh(); count(null); flags(0); done(); }]]); };
    const hit=k=>{ if(k===(i?'g':'f')){ if(k==='g'){ three(); try{ localStorage.setItem('drill139','1'); }catch(e){} return setTimeout(done,2100); }   /* 징은 한 번 고르면 세 번 울린다 */
        i=1; flags(1); return go('','깃발이 엇갈렸다. 이제 징이다.'); }
      if(!i) return go('왕삼',k==='y'?'입 말고 손을 써! 깃발부터 들고!':'깃발부터 들어야지!');
      go('왕삼',k==='f'?'깃발은 벌써 들었잖아! 징을 쳐야지!':'입 다물고 징을 쳐!'); };
    go('','덕배가 깃발을 고쳐 쥐었다.'); }
  /* 피난문 앞: 손을 펴면 열린다. 원고 한 문단을 손을 펴기 전과 뒤로 나눠 읽힌다 */
  function hands(text,cb){ const t=plain(text), m=t.match(/^(.*?징이 세 번) 울린 뒤, (내가 손을 펴 .*)$/); if(!m) return SAY.call(MSG,'',text,cb);
    if(canHand()){ logp('',m[1]+' 울렸다.'); logp('',m[2]); return play140.hand({kind:'try',start:m[1]+' 울렸다.',end:m[2]},cb,()=>handsBtn(m,cb)); }
    handsBtn(m,cb); }
  /* 다친 셋이 실려 갈 때: 문을 직접 열어 준다 */
  function litter(text,cb){ const t=plain(text), m=t.match(/^(.*?피난문으로 갔다\.) (깃발 .*? 울렸다\.) (.*)$/); if(!m||!canHand()) return SAY.call(MSG,'',text,cb);
    logp('',t); play140.hand({kind:'litter',pre:m[1],start:m[2]},cb,()=>SAY.call(MSG,'',text,cb)); }
  function handsBtn(m,cb){
    three();
    const open=()=>{ count(null); stopG(); pic('gate_practice'); SAY.call(MSG,'',m[2],cb); };
    ask('',m[1]+' 울렸다.',[['손을 편다','o'],['주먹을 쥔다','c']],v=>{ if(v==='o') return open();
      count(null); stopG(); ask('','주먹을 쥐어 보이자 문 위의 군관이 고개를 저었다. 문은 꿈쩍도 하지 않았다.',[['손을 편다','o']],open); }); }

  /* ---------- 고르는 장면 ---------- */
  MSG.choose=function(list,timer,cb,info){
    let h=null; try{ h=info&&info.ch===10&&mine()&&PICK[info.key]; }catch(e){}
    if(!h) return CHOOSE.call(this,list,timer,cb,info);
    return h.call(this,list,timer,cb,info); };
  const els=list=>{ const E=[...$i('choices').querySelectorAll('.ch')], o={}; list.forEach((x,i)=>o[x.val]=E[i]); return o; };
  /* 병력패를 놓기 전에는 숫자 키로 숨은 선택지를 고르지 못한다. 놓은 뒤에는 1이 화면에 보이는 그 하나다 */
  addEventListener('keydown',e=>{ if(!placing||!/^[1-9]$/.test(e.key)) return; e.preventDefault(); e.stopImmediatePropagation();
    const c=$i('choices'); if(e.key==='1'&&!c.classList.contains('wait139')){ const v=c.querySelector('.ch:not(.hid139)'); if(v) v.click(); } },true);
  const PICK={
    /* 흙가마니를 어느 줄에 쌓을까: 선택지에 손을 올리면 그 줄에 벽이 선다 */
    wall(list,timer,cb,info){ CHOOSE.call(this,list,timer,o=>{ map('east',{w:o.val==='front'?1:2,f:WD,u:{me:o.val==='front'?me(1290,600):me(1110,560)}}); snd('stamp',.5); cb(o); },info);
      const E=els(list); for(const v in E){ const e=E[v], on=()=>{ if(!cur||!cur.map) return; wall(v==='front'?1:2); G('mk').innerHTML=RING(950,515,86,96); }, no=()=>{ if(!cur||!cur.map||cur.w) return; wall(0); G('mk').innerHTML=LINES(); };
        e.addEventListener('mouseenter',on); e.addEventListener('mouseleave',no); e.addEventListener('focus',on); e.addEventListener('blur',no); }
      fit(); },
    /* 예비대: 병력패 두 개를 서쪽으로 옮긴다. 하나면 half, 둘이면 all */
    empty(list,timer,cb,info){ const at=[0,0], self=this; let gs=[];
      const finish=o=>{ placing=false; box.classList.remove('place'); links(null); $i('choices').classList.remove('wait139'); cur={map:'all',u:cur.u,f:cur.f,x:''}; fit(); snd('stamp',.6); cb(o); };
      CHOOSE.call(self,list,timer,finish,info); const E=els(list); $i('choices').classList.add('wait139');
      const Z=()=>small()?1.7:1.15, S=small, K=()=>S()?2.6:1.15, HM=()=>S()?[[1640,745],[1640,985]]:[[1790,850],[1790,965]], WE=()=>S()?[[360,745],[360,985]]:[[320,790],[320,905]];
      const U=()=>({gw:S()?[560,330,'u','관우',4,Z()]:[330,440,'u','관우',4,Z()],gl:[S()?170:80,S()?330:930,'e','고람군',S()?6:12,Z()],me:[S()?1330:1530,S()?330:460,'u','내 부대',6,Z()],zh:[S()?1790:1890,S()?330:440,'e','장합군',12,Z()]});
      const D=()=>({west:{x:S()?360:320,y:S()?865:825,rx:S()?345:240,ry:S()?245:180},home:{x:S()?1640:1790,y:S()?865:880,rx:S()?345:195,ry:S()?245:160}});
      const zone=(d,t)=>`<g pointer-events="none"><rect x="${d.x-d.rx}" y="${d.y-d.ry}" width="${2*d.rx}" height="${2*d.ry}" rx="16" fill="#0d0b08" fill-opacity=".72" stroke="#e4c38a" stroke-opacity=".85" stroke-width="5" stroke-dasharray="14 10"/>${T(d.x,S()?d.y+d.ry+76:d.y-d.ry+44,t,'#ffe3ab',S()?66:32)}</g>`;
      const TAG=i=>`<g class="tg" data-i="${i}" tabindex="0" role="switch"><path d="M-122 -34L-108 -44H108L122 -34V34L108 44H-108L-122 34Z" fill="#000" opacity=".55" transform="translate(5 8)" filter="url(#bl139)"/><path d="M-122 -34L-108 -44H108L122 -34V34L108 44H-108L-122 34Z" fill="url(#lac139)" stroke="#c9a768" stroke-width="4"/><path d="M-111 -29L-102 -35H102L111 -29V29L102 35H-102L-111 29Z" fill="none" stroke="#7a5a2c" stroke-width="2"/><circle cx="-88" r="7" fill="#070403" stroke="#c9a768" stroke-width="2.5"/><text x="15" y="12" text-anchor="middle" font-family="'Yuji Boku','Ma Shan Zheng',serif" font-weight="600" font-size="34" fill="#f0d79c">예비대 쉰</text></g>`;
      const pos=i=>{ gs[i].setAttribute('transform',`translate(${(at[i]?WE():HM())[i]}) scale(${K()})`); gs[i].setAttribute('aria-label',`예비대 쉰 명, ${at[i]?'서쪽 진지':'언덕 뒤'}`); gs[i].setAttribute('aria-checked',!!at[i]); };
      const upd=()=>{ const n=at[0]+at[1]; $i('choices').classList.toggle('wait139',!n); if(E.all) E.all.classList.toggle('hid139',n!==2); if(E.half) E.half.classList.toggle('hid139',n!==1);
        links([['절반 보내기',()=>set(1)],['모두 보내기',()=>set(2)],['원래대로',()=>set(0)]],['병력패를 끌어 서쪽 진지로 옮긴다.','서쪽 진지 쉰 명 · 언덕 뒤 쉰 명','서쪽 진지 백 명 · 언덕 뒤에는 아무도 없다'][n]); fit(); };
      const set=n=>{ at[0]=+(n>0); at[1]=+(n>1); gs.forEach((_,i)=>pos(i)); snd('stamp',.5); upd(); };
      const build=()=>{ const tk=G('tk'); tk.innerHTML=TAG(0)+TAG(1); gs=[...tk.children]; const svg=tk.ownerSVGElement, inside=(p,d)=>Math.abs(p[0]-d.x)<=d.rx&&Math.abs(p[1]-d.y)<=d.ry;
        gs.forEach((g,i)=>{ pos(i); let d=null,mv=0; const P=e=>{ const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [q.x,q.y]; }, live2=()=>placing;
          g.onclick=e=>e.stopPropagation();
          g.onpointerdown=e=>{ if(!live2()) return; g.setPointerCapture(e.pointerId); d=P(e); mv=0; e.preventDefault(); };
          g.onpointermove=e=>{ if(!d) return; const p=P(e); if(Math.hypot(p[0]-d[0],p[1]-d[1])>20) mv=1; if(mv) g.setAttribute('transform',`translate(${p}) scale(${K()*1.06})`); };
          g.onpointerup=e=>{ if(!d) return; const p=P(e), z=D(); let good=true; if(!mv) at[i]=1-at[i]; else if(inside(p,z.west)) at[i]=1; else if(inside(p,z.home)) at[i]=0; else good=false; d=null; pos(i); if(good) snd('stamp',.5); upd(); };
          g.onpointercancel=()=>{ d=null; pos(i); };
          g.onkeydown=e=>{ if(!live2()) return; if(e.key==='Enter'||e.key===' '){ e.preventDefault(); e.stopPropagation(); at[i]=1-at[i]; pos(i); upd(); } }; }); };
      placing=true; box.classList.add('place');
      const paint=()=>{ show(cur=Object.assign({map:'all',f:[1000,562,2000,1125],u:U,x:()=>zone(D().west,'서쪽 진지')+zone(D().home,'언덕 뒤')},{redraw:()=>paint()})); build(); upd(); };
      paint(); },
    /* 피난문: 네 군데를 눌러 살펴본다. 안 눌러도 고를 수 있다 */
    gate(list,timer,cb,info){ const keep=$i('body').innerHTML, sochil=C().decoy==='sochil', seen=new Set();
      const LOOK=[['들것',79,48,'78% 48%',235],[sochil?'소칠':'마오',45,sochil?46:76,sochil?'44% 48%':'',300],['장합군',91,26,'100% 17%',310],['우리 부상병',18,59,'18% 64%',235]];
      const self=this, out=o=>{ links(null); $i('in139').hidden=true; pic('gate_scene'); cb(o); };
      /* 다 살펴보면 손을 든다. 누르고 있으면 주먹이고, 떼면 문이 열린다 */
      const fist=()=>{ links(null); $i('in139').hidden=true; pic('gate_scene'); held.filter(Boolean).concat(clues[3]&&!seen.has(3)?[clues[3]]:[]).forEach(t=>logp('',t));
        const back=()=>{ const q=held.filter(Boolean), go=()=>{ const t=q.shift(); t?SAY.call(MSG,'',t,go):CHOOSE.call(self,list,timer,out,info); }; go(); };
        play140.hand({kind:'hold',hold:[held[0],clues[3]||held[2],held[2]],cry,opts:list.map(o=>[plain(o.text),o.val])},v=>{ const o=list.find(x=>x.val===v)||list[0]; logp('선택',plain(o.text)); out(o); },back); };
      if(canHand()&&held[0]&&held[2]&&cry) CHOOSE.call(this,[{text:'군관 쪽으로 돌아선다',val:'fist'}],false,fist,{ch:10,key:'fist10'});
      else CHOOSE.call(this,list,timer,out,info);
      const fr0=box.querySelector('#in139 .fr'), zm=G('zm'), sps=box.querySelector('#in139 .sps'); fr0.style.backgroundImage=`url(${PIC}gate_scene.webp)`; zm.hidden=true;
      const back=()=>{ zm.hidden=true; $i('body').innerHTML=keep; paint(); };
      const see=i=>{ if(!seen.has(i)){ seen.add(i); try{ logPush('',clues[i]||''); }catch(e){} } const shoe=i===1&&!sochil;
        zm.style.backgroundImage=`url(${PIC}${shoe?'mao_shoes':'gate_scene'}.webp)`; zm.style.backgroundSize=shoe?'auto 100%':LOOK[i][4]+'%'; zm.style.backgroundPosition=shoe?'center':LOOK[i][3]; zm.hidden=false;
        $i('who').textContent=''; $i('body').innerHTML=fmt(clues[i]||''); paint(); };
      zm.querySelector('button').onclick=e=>{ e.stopPropagation(); back(); };
      const paint=()=>{ sps.innerHTML=''; LOOK.forEach(([n,x,y],i)=>{ if(!clues[i]) return; const b=document.createElement('button'); b.type='button'; b.className='sp'+(seen.has(i)?' seen':''); b.style.left=x+'%'; b.style.top=y+'%'; b.setAttribute('aria-label',n+' 살펴보기'); b.innerHTML=`+<b>${n}</b>`; b.onclick=e=>{ e.stopPropagation(); see(i); }; sps.append(b); });
        links(LOOK.map(([n],i)=>[n,()=>see(i),seen.has(i)]).filter((_,i)=>clues[i])); fit(); requestAnimationFrame(fit); };
      show({look:1}); paint(); }
  };
  window.scene139={ CUE, state:()=>cur, clues:()=>clues };
})();
