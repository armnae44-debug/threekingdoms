/* 6, 7, 12장 연출이 같이 쓰는 것. 놀이.py 가 읽는다
   원고 한 문단을 받아 장면 신호와 섞어 차례로 내보낸다. CUE 의 첫머리는 원고 문장 앞부분이다 */
/* 그림을 다 풀어 놓은 다음에 화면을 연다. 늦어도 2.5초 */
var RDY=Promise.race([Promise.all(Object.values(A.w).map(s=>{const i=new Image;i.src=s;return i.decode().catch(()=>{})})),new Promise(r=>setTimeout(r,2500))]);
/* 본문은 설정에서 고른 글꼴. 본명조는 파일 안에 있다 */
const BF={ham:['Hahmlet','Hahmlet:wght@600;700'],nanum:['Nanum Myeongjo','Nanum+Myeongjo:wght@700;800'],gowun:['Gowun Batang','Gowun+Batang:wght@400;700']};
addEventListener('message',e=>{const m=e.data;if(e.source!==parent||!m||m.t!=='open'||!BF[m.font])return;const[n,u]=BF[m.font],l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+u+'&display=swap';document.head.append(l);document.documentElement.style.setProperty('--bf',`'${n}'`)});
const cut=(t,...ks)=>{const o=[];let a=0;for(const k of ks){const i=t.indexOf(k,a);if(i>0){o.push(t.slice(a,i).trim());a=i}}o.push(t.slice(a));return o};
/* 글 칸보다 긴 문단은 문장 끝에서 나눈다 */
const fit=(w,t)=>{const x=$('tx'),d=document.createElement('div');d.style.cssText='position:absolute;left:0;right:0;visibility:hidden;font-size:'+getComputedStyle($('say')).fontSize+';line-height:'+getComputedStyle($('say')).lineHeight;x.append(d);const H=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tx'))-$('who').offsetHeight-(land()?18:40),ok=s=>{d.textContent=w?`“${s}”`:s;return d.offsetHeight<=H},o=[];let c='';for(const s of t.split(/(?<=[.?!]["”]?) /)){const n=c?c+' '+s:s;if(c&&!ok(n)){o.push(c);c=s}else c=n}o.push(c);d.remove();return o};
const act=f=>n=>{f();n()},fx=(...ks)=>act(()=>ks.forEach(k=>FXD[k]()));
/* 글자는 글로, 함수는 끝나면 다음으로. 다 하면 원고의 다음 줄을 받는다 */
function roll(w,a){const go=()=>{if(mode==='gone')return;if(!a.length)return nx();const s=a.shift();if(typeof s==='function')return s(go);talk(fit(w,s).map(c=>[w,c]),()=>{play('');setTimeout(go,0)})};go()}
function on(w,t){if(typeof settle==='function')settle();const c=CUE.find(c=>t.startsWith(c[0]));roll(w,c?c[1](t):[t])}
