/* 실사풍 망루 삽화, 원고의 타격 순서에 맞춘 짧은 연출 */
let tableau=null;
function startTableau(){
 const o=world(1672,1081);pic('hill');const g=cvs();
 o.T=[{x:770,y:511,s:.66,stage:0},{x:1222,y:508,s:.70,stage:0},{x:1000,y:508,s:.95,stage:0}];o.M=o.T[2];o.shoots=[];o.d=[];o.active=true;o.ar=[];let nextArrow=0,prev=performance.now(),raf;
 tableau=o;cam(...V.wide(),true);amb({wind:.20});
 const paint=(T,t)=>{
  const z=.49*T.s,im=IM.towerAtlas;
  if(!im||!im.width||im.complete===false)return;
  g.save();g.translate(T.x,T.y);
  const f=T.fall?cl((t-T.fall)/1050):0;
  if(T.stage<3&&f<.83){
   if(f){g.rotate(-.53*f*f);g.translate(-34*f,34*f*f);g.scale(1,1-.48*f*f);g.globalAlpha=1-cl((f-.63)/.2)}
   const lv=T.stage,frame=Math.min(2,lv);
   if(T.roof){g.drawImage(im,frame*543,185,543,539,-271.5*z,-455*z,543*z,539*z);g.save();g.translate(80*z,-455*z);g.rotate(-.23);g.drawImage(im,frame*543,0,543,185,-351.5*z,-160*z,543*z,185*z);g.restore()}
   else g.drawImage(im,frame*543,0,543,724,-271.5*z,-640*z,543*z,724*z);
   if(T===o.M&&IM.flag.width){g.drawImage(IM.flag,-16*z,-692*z,95*z,172*z)}
   /* 난간과 지붕 사이로 보이는 궁수들 */
   if(!T.empty&&lv<3&&IM.sol.width){g.save();g.beginPath();g.moveTo(-128*z,-470*z);g.lineTo(88*z,-486*z);g.lineTo(88*z,-426*z);g.lineTo(-128*z,-410*z);g.clip();for(let i=0;i<3;i++){const x=-88+i*68;g.drawImage(IM.sol,(x-37)*z,(-474-x*.07)*z,74*z,79*z)}g.restore()}
  }
  g.restore();
  if(T.stage===3||f>.63){g.save();g.globalAlpha=T.stage===3?1:cl((f-.63)/.28);g.drawImage(im,1629,0,543,724,T.x-271.5*z,T.y-640*z,543*z,724*z);if(T===o.M&&IM.flag.width){g.translate(T.x+30*z,T.y-24*z);g.rotate(-1.2);g.drawImage(IM.flag,-16*z,-153*z,95*z,172*z)}g.restore()}
 };
 const dust=(x,y,n=7)=>{for(let i=0;i<n;i++)o.d.push({x:x+rnd(-25,25),y:y+rnd(-15,8),vx:rnd(-40,44),vy:rnd(-45,-10),up:3,r:rnd(22,44),k:1.8,a:0,l:rnd(1100,2000),o:rnd(.45,.75),q:rnd(0,6),w:rnd(-.3,.3),c:i%3})};
 o.impact=(s,silent=false)=>{if(s.done)return;s.done=true;const T=s.T;if(s.kind==='fall'){T.empty=true;if(silent||calm){T.stage=3;T.fall=0}else{T.fall=performance.now();dust(T.x,T.y-75,12);dust(T.x,T.y,10)}}else if(s.kind==='roof'){T.roof=true;T.empty=true;T.stage=2;if(!silent)dust(T.x,T.y-175,6)}else if(s.kind==='rail'){T.stage=2;T.empty=true;if(!silent)dust(T.x,T.y-145,6)}else if(s.kind==='tear'){T.stage=Math.max(T.stage,1);if(!silent)dust(T.x-65,T.y,6)}else if(!silent)dust(s.x,s.y,6);
 if(!silent){snd(s.kind==='fall'?'crack':s.kind==='miss'||s.kind==='tear'?'miss':'rail',.55);if(s.kind==='fall')snd('fall',.56,.12);shake(s.kind==='fall'?7:3,300)}
 };
 function loop(t){if(W!==o)return;raf=requestAnimationFrame(loop);let dt=Math.min(45,t-prev);prev=t;g.clearRect(0,0,1672,1081);
 for(const T of o.T){if(T.fall&&t-T.fall>=1050){T.stage=3;T.fall=0}paint(T,t)}
 if(o.active&&t>nextArrow){nextArrow=t+rnd(1100,2100);let T=o.T.find(T=>!T.empty&&T.stage<3);if(T){o.ar.push({t,x:T.x,y:T.y-190*T.s,ex:T.x+rnd(-160,160)});snd('bow',.08)}}
 o.ar=o.ar.filter(a=>t-a.t<850);for(const a of o.ar){const u=cl((t-a.t)/850),x=lerp(a.x,a.ex,u),y=lerp(a.y,940,u*u)-90*Math.sin(u*Math.PI);g.strokeStyle='rgba(45,36,29,.7)';g.lineWidth=1.7;g.beginPath();g.moveTo(x-7,y-12);g.lineTo(x,y);g.stroke()}
 for(const s of o.shoots){if(s.done||t<s.t)continue;let u=cl((t-s.t)/s.d);if(!s.started){s.started=true;snd('launch',.44)}if(u===1){o.impact(s);continue}const p=1-(1-u)**1.4;stone(g,lerp(s.x-180,s.x,p),lerp(710,s.y,p)-220*Math.sin(Math.PI*p),lerp(24,8,p),u*4)}
 o.d=step(o.d,dt);dusty(o,g,o.d,1672,1081,'tableDust');
 }
 raf=requestAnimationFrame(loop);o.off=()=>cancelAnimationFrame(raf);
}
/* pre: 돌이 날아가기 전에 읽는 앞 문장. 맞은 뒤의 글은 돌이 맞고 나서 나온다 */
function strikeRows(w,t,cues,focus,after,key){
 const o=tableau;if(!o||W!==o)return roll(w,[t]);if(focus)cam(...focus);const[a,b]=key?cut(t,key):['',t];
 if(a&&b){const pg=fit(w,a);return talk(pg.map(x=>[w,x]),()=>strikeHit(w,pg[pg.length-1],b,cues,after))}strikeHit(w,'',t,cues,after);
}
function strikeHit(w,pre,t,cues,after){
 const o=tableau;if(W!==o||mode==='gone')return;const first=fit(w,t),now=performance.now();let ended=false,timer;
 mode='hit';$('tx').className='';$('ct').hidden=true;$('ch').innerHTML='';put(w,pre);
 const shots=cues.map(([i,k,delay])=>{const T=o.T[i];return{T,kind:k,t:now+delay,d:760,x:T.x+(k==='miss'?85:k==='tear'?-68:0),y:T.y-(k==='miss'||k==='tear'?0:k==='roof'?230:154)*T.s}});
 o.shoots=shots;
 function finish(skip){if(ended)return;ended=true;clearTimeout(timer);removeEventListener('keydown',keys,true);removeEventListener('pointerdown',tap,true);if(W!==o||mode==='gone')return;for(const s of shots){if(!s.done)o.impact(s,true);if(s.kind==='fall'){s.T.stage=3;s.T.fall=0}}if(skip)o.d=[];o.shoots=[];if(after)after();last=Date.now()+180;talk(first.map(x=>[w,x]),nx)}
 function keys(e){if(mode==='hit'&&!e.repeat&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopImmediatePropagation();finish(true)}}
 /* 화면을 누르면 건너뛴다. 넘기려고 연달아 누른 것은 0.5초 동안 세지 않는다 */
 function tap(e){if(performance.now()-now<500||(e.target.closest&&e.target.closest('button')))return;finish(true)}
 addEventListener('keydown',keys,true);addEventListener('pointerdown',tap,true);if(!strikeHit.said){strikeHit.said=1;hint('화면을 누르면 건너뜁니다')}else ht.innerHTML='';timer=setTimeout(()=>finish(false),Math.max(...shots.map(s=>s.t-now+s.d+(s.kind==='fall'?1150:350)))+200);
 if(calm)finish(true);
}
begin=function(){startTableau()};
on=function(w,t){
 const o=tableau, M=o.M, wide=V.wide(),near=V.near();
 if(t.startsWith('장인이 마지막으로'))return strikeRows(w,t,[[2,'tear',0]],near,null,'돌은 가죽 가장자리');
 if(t.startsWith('두 번째 큰 돌은'))return strikeRows(w,t,[[2,'rail',0]],near);
 if(t.startsWith('돌은 가죽째 난간을'))return strikeRows(w,t,[[2,'fall',0]],near,()=>{o.active=false});
 if(t.startsWith('큰 돌 하나가 가죽'))return strikeRows(w,t,[[2,'rail',0],[0,'rail',400],[1,'miss',800]],wide);
 if(t.startsWith('등 뒤에서 다시 구령이'))return strikeRows(w,t,[[2,'fall',0],[0,'miss',320]],wide,()=>{o.T[0].empty=true},'가장 가까운');
 if(t.startsWith('세 번째 망루는')){o.T[1].empty=false;o.active=true;cam(...(port()?[1222,405,440]:[1190,403,740]))}
 if(t.startsWith('유엽의 전령이'))return strikeRows(w,t,[[1,'miss',0],[1,'rail',470],[1,'roof',950]],port()?[1222,405,440]:[1190,403,740],()=>{o.active=false},'처음 몇 발은');
 if(t.startsWith('적은 한꺼번에 활을')||t.startsWith('우리 앞의 사격이')){o.active=false;o.ar=[]}
 if(t.startsWith('적 보병들이 뒤를')||t.startsWith('왕삼이 방패를 치켜든')){cam(...wide);snd('cheer',.44)}
 if(t.startsWith('세 번째 돌을 준비하는'))cam(...V.men());
 roll(w,[t]);
};
