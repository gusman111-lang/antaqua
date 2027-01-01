'use strict';
class A_Settings_Secure{static getString(){return 'przegladarka'}}
Object.assign(A_Intent.prototype,{addCategory(){return this},setType(){return this}});A_Activity.prototype.startActivityForResult=function(){};
// ---------- laczenie gry z przegladarka
J_Web.call_StringStringStringDone=(how,url,body,d)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);fetch(url,{method:how,body:body===null?undefined:body,signal:c.signal,cache:'no-store',credentials:'omit',headers:body===null?{}:{'Content-Type':'application/json; charset=utf-8'}}).then(async r=>[r.status,await r.text()]).catch(()=>[0,null]).then(r=>{clearTimeout(t);$safe(()=>d.done_IString(r[0],r[1]))})};
J_Web.place_Place=p=>{const go=q=>$safe(()=>p.at_DD(q.coords.latitude,q.coords.longitude));if($pos){const q=$pos;$pos=null;setTimeout(()=>go(q),0);return}if(navigator.geolocation)navigator.geolocation.getCurrentPosition(go,()=>{J_Net.$why='Włącz lokalizację w telefonie.'},{timeout:15000,maximumAge:36e5})};
J_Web.langs_=()=>(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'en']).join(',');
J_Web.restart_=()=>{window.$off=true;location.reload()};
J_Web.cover_View=v=>{v.vd.style.objectFit='cover';v.vd.muted=true;v.vd.setAttribute('muted','')};
J_Web.loop_Runnable=r=>{$loops.push(r)};
J_Web.picture_String=n=>{const f=$file($res.getIdentifier(n,'drawable'));if(!f||!f.img||!f.img.naturalWidth)return false;$gl.texImage2D(3553,0,6408,6408,5121,f.img);return true};
// ---------- start
let $act=null,$on=false;
const $alone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
function $resize(){const a=document.activeElement;if(a&&a.tagName==='INPUT'){$need=true;return}const pr=document.getElementById('miara'),s=getComputedStyle(pr),h=$alone()?Math.max(innerHeight,pr.offsetHeight):innerHeight,w=document.documentElement.clientWidth;const W=Math.round(w*$D),H=Math.round(h*$D),t=Math.round(parseFloat(s.paddingTop)*$D),b=Math.round(parseFloat(s.paddingBottom)*$D);$app.style.height=h+'px';if(W===$W&&H===$H&&t===$ins.top&&b===$ins.bottom)return;$W=W;$H=H;$ins={top:t,bottom:b};$need=true;$safe($insets)}
function $resume(){if($on||!$act)return;$on=true;$safe(()=>$act.onStart());$safe(()=>$act.onResume())} function $pause(){if(!$on||!$act||window.$off)return;$on=false;$safe(()=>$act.onPause());$safe(()=>$act.onStop())}
async function $boot(list,ver,say){
 window.$VER=ver;$app=document.getElementById('app');for(const f of list)$files.push(f);let n=0;const im=list.filter(f=>f.t!=='raw');
 await Promise.all(im.map(f=>new Promise(ok=>{const i=new Image();f.img=i;const q=()=>{say(++n/im.length);ok()};i.onload=q;let again=true;i.onerror=()=>{if(again){again=false;setTimeout(()=>{i.src=f.u+'?r=1'},700)}else q()};i.src=f.u})));
 if(!$glinit())throw new Error('WebGL2');$glc.addEventListener('webglcontextlost',e=>{e.preventDefault()});$glc.addEventListener('webglcontextrestored',()=>{$gl.pixelStorei(37441,true);$gl.pixelStorei(37443,0);$ob.length=1;$us.length=1;$fb=0;if($act)$act.$t.lost_()});
 $resize();addEventListener('resize',()=>{$resize();setTimeout($resize,350)});addEventListener('orientationchange',()=>setTimeout($resize,400));if(window.visualViewport)visualViewport.addEventListener('resize',()=>{$need=true});
 const o={capture:true,passive:true};addEventListener('pointerdown',$down,o);addEventListener('pointermove',$move,o);addEventListener('pointerup',$up,o);addEventListener('pointercancel',$stop,o);
 document.addEventListener('touchmove',e=>{if(!e.target.closest||!e.target.closest('.sv,.sh,input'))e.preventDefault()},{passive:false});for(const g of['gesturestart','gesturechange','contextmenu','dblclick'])document.addEventListener(g,e=>e.preventDefault());document.addEventListener('focusout',()=>setTimeout(()=>{scrollTo(0,0);$resize()},120));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$act){if($dlg.length){const d=$dlg[$dlg.length-1];if(d.ca)d.dismiss()}else $safe(()=>$act.onBackPressed())}});
 $act=new J_MainActivity();$act.c_();$act.onCreate(null);requestAnimationFrame($frame);$resume();
 document.addEventListener('visibilitychange',()=>document.hidden?$pause():$resume());addEventListener('pagehide',$pause);addEventListener('pageshow',()=>{if(!document.hidden)$resume()});
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
}
