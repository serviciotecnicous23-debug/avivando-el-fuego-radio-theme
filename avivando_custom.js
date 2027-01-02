/* AVIVANDO EL FUEGO · Radio · v39 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var No=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function Io(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let n of No)a.save(),a.translate(
n.x,n.y),a.scale(n.e,n.e),a.fill(new Path2D(n.d)),a.restore();return e}function Nn(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+No.map(n=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+n.x+" "+n.y+") scale("+n.e+')" d="'+n.d+'"/>').join("")+"</svg>"}var Lt="Programado desde la Cabina",In=Lt+" (sin terminar)",Xt="10_Programas",Or={programa:Xt+"/Grabados",jingle:Xt+"/Jingles"},mn=1572864,rt=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],Vo=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Rr=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],Bo=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,Uo=e=>`
  <div class="cb-hoja cb-grande cb-mis" id="cb-mis" hidden role="dialog" aria-modal="true" aria-labelledby="cb-mis-t"><div class="cb-papel">
    <div class="cb-bib-alto"><h2 id="cb-mis-t">Mis programas</h2><button type="button" class="cb-redondo" id="cb-mis-x" aria-label="Cerrar">${e.quitar}</button>
      <div class="cb-fichas" id="cb-mis-f" role="group" aria-label="Qué ver"></div></div>
    <div id="cb-mis-dice" role="status"></div>
    <ul id="cb-mis-l"></ul>
    <div class="cb-bib-pie"><p id="cb-mis-cuenta"></p><button type="button" class="cb-fuerte" id="cb-mis-graba">Grabar uno nuevo</button></div>
  </div></div>
  <div class="cb-hoja" id="cb-ponle" hidden role="dialog" aria-modal="true" aria-labelledby="cb-ponle-t"><div class="cb-papel">
    <h2 id="cb-ponle-t">¿Cuándo sale?</h2><p id="cb-ponle-n"></p><label id="cb-ponle-nl" hidden>Nombre, como lo leen los oyentes<input id="cb-ponle-nn" type="text" maxlength="80" autocomplete="off"></label><ul id="cb-pon\
le-ya"></ul>
    <div class="cb-tres" role="group" aria-label="Cada cuánto"><button type="button" data-cada="vez">Una vez</button><button type="button" data-cada="semana">Cada semana</button><button type="button" data-cada="dia">Cada\
 día</button></div>
    <label id="cb-ponle-fl">Qué día<input id="cb-ponle-f" type="date"></label>
    <div class="cb-dias" id="cb-ponle-d" role="group" aria-label="Qué días"></div>
    <label>A qué hora<input id="cb-ponle-h" type="time"></label>
    <p class="cb-frase" id="cb-ponle-dice" role="status"></p>
    <div class="cb-botones"><button type="button" class="cb-suave" id="cb-ponle-no">Cerrar</button><button type="button" class="cb-fuerte" id="cb-ponle-si">Programar</button></div>
  </div></div>`,vt=e=>String(e).padStart(2,"0"),Ja=e=>Array.isArray(e)?e:e&&e.rows||[],Vn=e=>new Promise(a=>setTimeout(a,e)),en=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",It=(e,a)=>(e%12||12)+":"+vt(a)+(e<12?" a. m.":" p. m."),Vt=e=>It(Math.floor(e/100),e%100),gt=e=>Math.floor(e/100)*60+e%100,vn=e=>Math.floor(e/60)*100+e%60,jt=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",Rt=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+vt(e%60)),et=e=>e.replace(/\.?$/,"."),at=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var Nr=(e,a,n)=>e+"-"+vt(a)+"-"+vt(n),Nt=e=>{let[a,n,E]=e.split("-").map(Number);return new Date(Date.UTC(a,n-1,E))},ct=(e,a)=>{let n=Nt(e);return n.setUTCDate(n.getUTCDate()+a),Nr(n.getUTCFullYear(),n.getUTCMonth()+1,n.
getUTCDate())},qt=e=>(Nt(e).getUTCDay()+6)%7+1,bn=(e,a)=>e===a?"hoy":e===ct(a,1)?"mañana":"el "+rt[qt(e)-1]+" "+hn(e,a),hn=(e,a)=>{let[n,E,c]=e.split("-").map(Number);return c+" de "+Vo[E-1]+(a&&Math.abs(Nt(a)-Nt(e))>26e9?
" de "+n:"")};function Ha(e,a=new Date){let n={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
E=>{n[E.type]=E.value})}catch{return Ha("",a)}return{d:n.year+"-"+n.month+"-"+n.day,m:Number(n.hour)%24*60+Number(n.minute)}}var Zt=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function Un(e){let a=Zt.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+Vo[Number(a[2])-1]+", "+It(Number(a[4]),Number(a[5])):""}function Ho(e,a){let n=gt(e.start_time),E=a.m<n?a.d:ct(a.d,1);e.start_date&&e.start_date>E&&(E=e.start_date);for(let c=0;c<
8;c++,E=ct(E,1)){if(e.end_date&&E>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(qt(E)))return{d:E,m:n}}return null}var nt=e=>!!e.start_date&&e.start_date===e.end_date;function _t(e,a){let n=Vt(
e.start_time),E=(e.days||[]).map(Number).sort();if(nt(e)){let c=bn(e.start_date,a).replace(/^el /,"");return c.charAt(0).toUpperCase()+c.slice(1)+", "+n}return(!E.length||E.length===7?"Cada día":E.join("")==="12345"?"De\
 lunes a viernes":"Cada "+at(E.map(c=>rt[c-1])))+", "+n}var Et=e=>Math.round(Nt(e)/864e5),Fo=e=>new Date(e*864e5).toISOString().slice(0,10),gn=e=>(e+3)%7+1,Kt=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],St=(e,a)=>(!e.
start_date||a>=Et(e.start_date))&&(!e.end_date||a<=Et(e.end_date))&&Kt(e).includes(gn(a));function Ot(e,a,n,E,c){let C=gt(e.start_time),A=gt(n.start_time),l=Math.max(1,a/60-2),p=Math.max(1,E/60-2),d=Et(c.d),i=new Set;for(let m=d-
1;m<d+400;m++)if(St(e,m))for(let L=-1;L<2;L++){let b=L*1440+A-C;(b>=0?b<l:-b<p)&&St(n,m+L)&&((m-d)*1440+C>c.m||(m+L-d)*1440+A>c.m)&&i.add(m)}return[...i]}function Bn(e,a,n,E){if(!a.length)return[e];if(nt(e))return[];if(!nt(
n)){let C=a.map(gn),A=Kt(e).filter(l=>!C.includes(l));return A.length?[{...e,days:A}]:[]}let c=[e];for(let C of a){let A=c.pop(),l=Fo(C);if(c.push({...A,end_date:ct(l,-1)}),A.end_date&&A.end_date<=l)break;c.push({...A,id:void 0,
start_date:ct(l,1)})}return c=c.filter(C=>Ho(C,E)),c.length&&(c[0].id=e.id),c}function $o(e){let{$:a,I:n,O:E,recordar:c}=e,C="/api/station/"+e.CFG.shortcode+"/",A=(o,w)=>{o.textContent!==w&&(o.textContent=w)},l=(o,w,P)=>{
let H=document.createElement(o);return w&&(H.className=w),P!=null&&(H.textContent=P),o==="button"&&(H.type="button"),H},p="nada",d=[],i=[],m="",L="",b="",T=null,z=null,se=0,oe=40;async function X(){let o=await fetch("/pr\
ofile",{credentials:"same-origin"}),w=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await o.text());if(!w)throw Object.assign(new Error("sesión"),{cerrada:!0});return b=w[1]}async function R(o,w={},P){let H={Accept:"applicati\
on/json"},K=!!w.method,Z=w.cuerpo;w.json&&(H["Content-Type"]="application/json",Z=JSON.stringify(w.json)),K&&(H["X-API-CSRF"]=b||await X());let V=await fetch(C+o,{method:w.method||"GET",headers:H,body:Z,cache:"no-store"});
if(V.status===401||V.status===403){if(K&&!P)return b="",R(o,w,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!V.ok){let J=await V.json().catch(()=>null);throw Object.assign(new Error(J&&(J.formatted_message||
J.message)||String(V.status)),{estado:V.status})}return w.crudo?V:V.status===204?null:V.json().catch(()=>null)}async function W(o,w,P,H){let K=Math.max(1,Math.ceil(o.size/mn)),Z="cabina-"+Date.now().toString(36)+"-"+o.size,
V=1,J=0,ge=0;for(;V<=K;){let je=o.slice((V-1)*mn,Math.min(o.size,V*mn)),Te=new FormData,_e={currentDirectory:w,flowChunkNumber:V,flowChunkSize:mn,flowCurrentChunkSize:je.size,flowTotalSize:o.size,flowTotalChunks:K,flowIdentifier:Z,
flowFilename:P,flowRelativePath:P};Object.keys(_e).forEach(Ce=>Te.append(Ce,_e[Ce])),Te.append("file_data",je,P);try{let Ce=await R("files/upload",{method:"POST",cuerpo:Te,crudo:!0});if(V===K){if(Ce.status===204){if(++ge>
2)throw Object.assign(new Error("faltan partes"),{fijo:!0});V=1;continue}let ra=await Ce.json().catch(()=>null);if(!ra||ra.success===!1)throw Object.assign(new Error(ra&&ra.message||"la radio no lo aceptó"),{fijo:!0})}H(
V++/K),J=0}catch(Ce){if(Ce.cerrada||Ce.fijo||navigator.onLine!==!1&&++J>5)throw Ce;if(navigator.onLine===!1){H((V-1)/K,"Sin internet: sigo en cuanto vuelva…");let ra=Date.now();for(;navigator.onLine===!1;){if(Date.now()-
ra>9e5)throw Ce;await Vn(1e3)}}else await Vn(1200*J)}}}let le=async(o,w)=>Ja(await R("files/list?currentDirectory="+encodeURIComponent(o)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(P=>String(P.path).
split("/").pop()===w&&P.media&&P.media.id);async function O({blob:o,tipo:w,titulo:P,artista:H,creada:K,ext:Z,segundos:V,alir:J}){let ge=new Date(K),je=""+ge.getFullYear()+vt(ge.getMonth()+1)+vt(ge.getDate())+"-"+vt(ge.getHours())+
vt(ge.getMinutes())+vt(ge.getSeconds())+"_"+en(P)+"."+Z,Te=Or[w];await W(o,Te,je,J),J(1,"Comprobando que llegó entera…");let _e=null;for(let Ce=0;Ce<7&&!_e;Ce++)Ce&&await Vn(900*Ce),_e=await le(Te,je).catch(ra=>{if(ra.
cerrada)throw ra;return null});if(!_e)throw new Error("no aparece en la radio");if(_e.size&&Math.abs(_e.size-o.size)>4096&&Math.abs((_e.media.length||0)-V)>3)throw new Error("llegó incompleta");return _e.media.title!==P&&
await R("file/"+_e.media.id,{method:"PUT",json:H?{title:P,artist:H}:{title:P}}).catch(()=>{}),p="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(w==="jingle"?"el jingle":"la grabación")+" «"+P+"»",{t:P,
s:Math.round(V)}),{id:_e.media.id,t:P,s:V,tipo:w,listas:[]}}let v=o=>o.description===Lt,j=(o,w)=>!o.end_date||o.end_date>=w,G=()=>Ha(e.zona()).d,N=o=>(E.emisiones||[]).find(w=>o>w.en-24e4&&o<Math.max(w.en+24e4,w.fin||0));
function de(o,w){let P=[],H=new Map,K=V=>!V||!V.title||Zt.test(V.title),Z=(V,J)=>{let ge=K(V)&&J&&N(J);return K(V)?ge&&ge.t?ge.t+(J-ge.en>24e4?" (sigue)":""):"":V.title};return Ja(w).forEach(V=>{let J=V.recording,ge=Date.
parse(V.timestampStart),je=V.timestampEnd?Date.parse(V.timestampEnd):0,Te=je?(je-ge)/1e3:0;if(!J){(!je||Date.now()-je<6e5)&&P.push({k:"b"+V.id,tipo:"vivo",t:je?"Tu programa de hace un momento":"En vivo ahora",en:ge,s:Te,
espera:je?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let _e=C+"streamer/"+V.streamer.id+"/broadcast/"+V.id;H.set(J.path.split("/").pop(),P.push({k:"b"+V.id,tipo:"\
vivo",en:ge,s:Te,b:V.id,dj:V.streamer.id,peso:J.size,listas:[],t:Z(null,ge),toca:_e+"/download",ruta:J.path})-1)}),Ja(o).forEach(V=>{let J=String(V.path||""),ge=J.split("/");if(ge[0].toLowerCase()!==Xt.toLowerCase())return;
let je=ge[ge.length-1],Te=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(je),_e=/^jingles$/i.test(ge[1])?"jingle":/^en_vivo$/i.test(ge[1])?"vivo":"programa",Ce=H.get(je),ra=Ce==null?null:P[Ce],sa=ra||{k:"m"+V.id,tipo:_e,en:Te?
new Date(+Te[1],Te[2]-1,+Te[3],+Te[4],+Te[5]).getTime():(V.uploaded_at||V.mtime||0)*1e3};ra||P.push(sa),Object.assign(sa,{id:V.id,s:V.length||sa.s||0,ruta:J,a:V.artist||"",crudo:sa.tipo==="vivo"&&K(V),t:Z(V,sa.en)||sa.t,
toca:C+"file/"+V.id+"/play",listas:(V.playlists||[]).filter(fa=>!fa.folder).map(fa=>fa.id),deCarpeta:(V.playlists||[]).filter(fa=>fa.folder).map(fa=>fa.id)})}),P.forEach(V=>{let J=Ha(e.zona(),new Date(V.en));V.dia=J.d,V.
min=J.m,V.t||(V.t=V.tipo==="vivo"?"En vivo del "+hn(J.d,G()):"Grabación del "+hn(J.d,G()),V.sinNombre=!0)}),P.sort((V,J)=>J.en-V.en)}async function ie(){for(let o of d.slice()){let w=o.id&&o.crudo&&N(o.en);if(!(!w||!w.t)){
o.crudo=!1;try{await R("file/"+o.id,{method:"PUT",json:{title:o.t,artist:w.h||e.CFG.station}}),w.ok=1,c()}catch{}}}}let ye=o=>i.filter(w=>w.is_enabled&&v(w)&&(o.listas||[]).includes(w.id)),$e=()=>i.find(o=>o.is_enabled&&
o.is_jingle&&/separador|jingle/i.test(o.name))||i.find(o=>o.is_enabled&&o.is_jingle);async function Be(o){if(p==="cargando")return z;let w=p;return p="cargando",(!o||w!=="lista")&&h(),z=(async()=>{try{let[P,H,K]=await Promise.
all([R("files?searchPhrase="+Xt),R("streamers/broadcasts?per_page=200"),R("playlists")]);i=Ja(K),d=de(P,H),p="lista",te(),ie()}catch(P){p=o&&w==="lista"&&!P.cerrada?"lista":P.cerrada?"cerrada":"error"}h()})(),z}function Ve(o){
let w=Ha(e.zona()),P=[];return ye(o).forEach(H=>(H.schedule_items||[]).filter(K=>j(K,w.d)).forEach(K=>{let Z=_t(K,w.d),V=!nt(K)&&P.find(J=>J.l===H&&J.t===Z);V?V.xs.push(K):P.push({l:H,t:Z,xs:[K],no:""})})),P.forEach(H=>{
let K=H.xs[0],Z=[],V=Math.max(...H.xs.map(J=>J.start_date?Et(J.start_date):0));if(!nt(K))for(let J=Et(w.d)+(w.m>=gt(K.start_time)?1:0);J<V&&Z.length<3;J++)Kt(K).includes(gn(J))&&!H.xs.some(ge=>St(ge,J))&&Z.push(bn(Fo(J),
w.d));Z.length&&(H.no=", menos "+at(Z))}),P}function te(){if(ue)return;let o=ct(G(),-1);i.filter(w=>w.description===In||v(w)&&(w.num_songs===0||Array.isArray(w.schedule_items)&&w.schedule_items.every(P=>P.end_date&&P.end_date<
o))).forEach(w=>{i=i.filter(P=>P!==w),R("playlist/"+w.id,{method:"DELETE"}).catch(()=>{})})}let ue=0,xe=(o,w)=>({name:o,description:In,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,
include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:["interrupt","single_track"],schedule_items:w}),ee=o=>o.map(({id:w,start_time:P,end_time:H,start_date:K,end_date:Z,days:V})=>({...w?{id:w}:
{},start_time:P,end_time:H,start_date:K||null,end_date:Z||null,days:(V||[]).map(Number),loop_once:!1}));async function Pe(o,w){ue++;try{if(!o.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y \
vuelve a intentar.");if(o.sinNombre||o.crudo){let V=N(o.en);await R("file/"+o.id,{method:"PUT",json:{title:o.t,artist:o.a&&!Zt.test(o.a)?o.a:V&&V.h||e.CFG.station}}),o.sinNombre=o.crudo=!1}let P=ye(o)[0],H=Ha(e.zona());if(P){
let V=await R("playlist/"+P.id),J=(V.schedule_items||[]).flatMap(ge=>Bn(ge,Ot(ge,o.s,w,o.s,H),w,H)).concat([w]);await R("playlist/"+P.id,{method:"PUT",json:{schedule_items:ee(J),backend_options:["interrupt","single_track"],
is_enabled:!0}}),await Ze(P.id,J.length);return}let K=await R("playlists",{method:"POST",json:xe(o.t,ee([w]))}),Z=K&&(K.id||K.data&&K.data.id);if(!Z){let V=Ja(await R("playlists")).filter(J=>J.description===In&&J.name===
o.t&&!Number(J.num_songs)).pop();Z=V&&V.id}if(!Z)throw new Error("La radio no creó el horario.");try{await Ze(Z,1),await R("file/"+o.id,{method:"PUT",json:{playlists:o.listas.concat([Z])}}),await R("playlist/"+Z,{method:"\
PUT",json:{is_enabled:!0,description:Lt}});let V=await Ze(Z,1);if(!V.is_enabled||!Number(V.num_songs))throw new Error("La radio no guardó el horario.")}catch(V){throw await R("playlist/"+Z,{method:"DELETE"}).catch(()=>{}),
V}}finally{ue--}}async function Ze(o,w){let P=await R("playlist/"+o);if((P.schedule_items||[]).length<w)throw new Error("La radio no guardó la hora.");return P}async function qe(o,w){ue++;try{let P=await R("playlist/"+o.
id),H=w(P.schedule_items||[]);H.length?await R("playlist/"+o.id,{method:"PUT",json:{schedule_items:ee(H)}}):await R("playlist/"+o.id,{method:"DELETE"})}catch(P){if(P.estado!==404)throw P}finally{ue--}}async function ta(o,w){
let P=$e()||await R("playlists").then(K=>(i=Ja(K),$e()));if(!P)throw new Error("No encuentro la lista de separadores.");let H=(o.listas||[]).filter(K=>K!==P.id);w&&H.push(P.id),await R("file/"+o.id,{method:"PUT",json:{playlists:H}}),
o.listas=H}let ce=null,Xe="semana",We=[6],ea=!1,_=null;function Ee(o){ce=o;let w=Ha(e.zona());_=null,ea=!1,Xe="semana",We=[qt(w.d)],a("ponle-f").min=w.d,a("ponle-f").value=ct(w.d,1),a("ponle-h").value||(a("ponle-h").value=
"19:00"),a("ponle-nl").hidden=!o.sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=o.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(Re),Q(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus(
{preventScroll:!0})}function Re(){a("ponle").hidden||(a("ponle").hidden=!0,ce=null,e.tapar(!1),e.atras.cerrar(Re))}function Ke(){let[o,w]=(a("ponle-h").value||"").split(":").map(Number),P=a("ponle-f").value;if(isNaN(o)||
isNaN(w))return{falta:"Elige la hora."};if(Xe==="vez"&&!P)return{falta:"Elige el día."};if(Xe==="semana"&&!We.length)return{falta:"Elige al menos un día de la semana."};let H=Ha(e.zona()),K=o*60+w,Z=Math.min(1435,Math.
max(5,Math.ceil((ce.s/60+1)/5)*5)),V={start_time:vn(K),end_time:vn((K+Z)%1440),start_date:null,end_date:null,days:Xe==="semana"?We.slice().sort():[]};if(Xe==="vez"){if(P<H.d||P===H.d&&K<=H.m)return{falta:"Esa hora ya pas\
ó. Elige otra."};V.start_date=V.end_date=P}else(H.m-K+1440)%1440<=Z&&(V.start_date=H.m>=K?ct(H.d,1):H.d);return{x:V}}function Q(){if(!ce)return;let o=G(),w=a("ponle-ya"),P=Ve(ce);A(a("ponle-n"),"«"+ce.t+"» · "+jt(ce.
s)),w.textContent="",w.hidden=!P.length,P.forEach(Te=>{let _e=l("li"),Ce=l("button","cb-redondo"),ra=Te.xs.map(sa=>sa.id);Ce.innerHTML=n.quitar,Ce.setAttribute("aria-label","Quitar "+Te.t),Ce.disabled=ea,Ce.onclick=()=>Qe(
async()=>(await qe(Te.l,sa=>sa.filter(fa=>!ra.includes(fa.id))),e.hizo("quito","Quitó una hora de «"+ce.t+"»: "+Te.t,{t:ce.t}),"Listo: ya no sale a esa hora.")),_e.append(l("span","",Te.t+Te.no),Ce),w.appendChild(_e)}),
a("ponle").querySelectorAll("[data-cada]").forEach(Te=>Te.setAttribute("aria-pressed",String(Te.dataset.cada===Xe))),a("ponle-fl").hidden=Xe!=="vez",a("ponle-d").hidden=Xe!=="semana",a("ponle-d").querySelectorAll("button").
forEach(Te=>Te.setAttribute("aria-pressed",String(We.includes(Number(Te.dataset.d)))));let H=Ke(),K=a("ponle-dice"),Z=a("ponle-si");if(Z.disabled=ea||!!H.falta,A(Z,ea?"Guardando…":_?H.x&&nt(H.x)&&!nt(_[0].y[0])?"Cambia\
r ese día":"Cambiarlo por este":P.length?"Agregar esta hora":"Programar"),ea)return;if(_){A(K,he(H.x)),K.dataset.tono="ojo";return}if(K.dataset.tono=H.falta?"ojo":"",H.falta){A(K,H.falta);return}let V=Ha(e.zona()),J=Ho(
H.x,V),ge=new Date().getTimezoneOffset()!==Ie()?", hora de la radio":"",je=Xe==="vez"?bn(H.x.start_date,V.d):Xe==="dia"?"todos los días":H.x.days.join("")==="12345"?"de lunes a viernes":"cada "+at(H.x.days.map(Te=>rt[Te-
1]));A(K,et("Sale "+je+" a las "+Vt(H.x.start_time)+ge)+(Xe!=="vez"&&J?" La próxima: "+bn(J.d,V.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function ve(o,w){let P=Ha(e.zona()),H=[];for(let K of i){
if(!K.is_enabled||!v(K)||(o.listas||[]).includes(K.id))continue;let Z=(d.find(J=>(J.listas||[]).includes(K.id))||{}).s||Number(K.total_length)||3600,V=(K.schedule_items||[]).filter(J=>j(J,P.d)&&Ot(J,Z,w,o.s,P).length);V.
length&&H.push({l:K,s:Z,y:V})}return H}function he(o){let w=Ha(e.zona()),P=ge=>ge.replace(/^./,je=>je.toLowerCase()),H="«"+_[0].l.name+"»",{s:K,y:Z}=_[0];if(_.length>1)return"A esa hora ya salen "+at(_.map(ge=>"«"+ge.
l.name+"»"))+". Si lo cambias, "+(nt(o)?"ese día sale este en su lugar.":"este ocupa su lugar.");if(nt(Z[0]))return H+" ya está para "+et(P(_t(Z[0],w.d)))+" Si lo cambias, no sale.";if(nt(o))return"A esa hora ya sale "+
H+". Si lo cambias, ese día sale este y después "+H+" sigue como siempre.";let V=[...new Set(Z.flatMap(ge=>Ot(ge,K,o,ce.s,w).map(gn)))].sort(),J=_[0].l.schedule_items.some(ge=>j(ge,w.d)&&Bn(ge,Ot(ge,K,o,ce.s,w),o,w).length);
return"A esa hora ya sale "+H+", "+et(P(_t(Z[0],w.d)))+" Si lo cambias, "+(J?"ya no sale a esa hora"+(V.length>6?"":" los "+at(V.map(ge=>rt[ge-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function Ie(){let o=new Date,
w=Ha(e.zona(),o),P=Nt(w.d).getTime()+w.m*6e4;return Math.round((Math.floor(o/6e4)*6e4-P)/6e4)}async function Qe(o){ea=!0,Q();let w="",P=!1;try{w=await o()}catch(K){P=!0,K.cerrada?(pa(),w="Entra al panel de la radio y vue\
lve a intentar."):w=/^(La radio|No encuentro)/.test(K.message)?K.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let H=ce&&ce.k;return await Be(!0),ea=!1,_=null,H&&(ce=d.find(K=>K.k===H)||
ce),Q(),ce&&(A(a("ponle-dice"),w),a("ponle-dice").dataset.tono=P?"mal":"bien"),!P}function s(){let o=Ke();if(o.falta||!ce)return;let w=ce,P=o.x,H=Ha(e.zona()),K=ye(w).flatMap(ge=>ge.schedule_items||[]).filter(ge=>j(ge,H.
d)&&Ot(ge,w.s,P,w.s,H).length),Z=K.length>0&&(nt(P)||Kt(P).every(ge=>K.some(je=>!nt(je)&&Kt(je).includes(ge))));if(!_){let ge=ve(w,P);if(ge.length){_=ge,Q();return}if(Z){A(a("ponle-dice"),"Este programa ya sale a esa hor\
a."),a("ponle-dice").dataset.tono="ojo";return}}let V=_||[],J=a("ponle-nn").value.trim();w.sinNombre&&J&&(w.t=J),Qe(async()=>{Z||await Pe(w,P);for(let{l:ge,s:je}of V)await qe(ge,Te=>Te.flatMap(_e=>Bn(_e,Ot(_e,je,P,w.s,H),
P,H)));return e.hizo("programo","Programó «"+w.t+"»: "+_t(P,G()),{t:w.t}),et("Listo. "+_t(P,G()))}).then(ge=>{ge&&(Re(),Je(et("«"+w.t+"» quedó programado: "+_t(P,G()).replace(/^./,je=>je.toLowerCase()))))})}rt.forEach(
(o,w)=>{let P=l("button","",o.slice(0,2).replace(/^./,H=>H.toUpperCase()));P.dataset.d=w+1,P.setAttribute("aria-label",o),P.onclick=()=>{We=We.includes(w+1)?We.filter(H=>H!==w+1):We.concat([w+1]),_=null,Q()},a("ponle-d").
appendChild(P)}),a("ponle").querySelectorAll("[data-cada]").forEach(o=>{o.onclick=()=>{Xe=o.dataset.cada,_=null,Q()}}),["ponle-f","ponle-h"].forEach(o=>{a(o).oninput=a(o).onchange=()=>{_=null,Q()}}),a("ponle-no").onclick=
Re,a("ponle-si").onclick=s,a("ponle").addEventListener("click",o=>{o.target.id==="cb-ponle"&&Re()});let x=()=>e.oir().parar(),$=o=>{let w=e.oir().va();return w&&w.k===o.k?w:null},y=o=>e.oir().tocar({k:o.k,t:o.t,a:o.a&&!Zt.
test(o.a)?o.a:o.tipo==="vivo"?"En vivo":"",u:o.toca,s:o.s,sigue:!0,falla:()=>R("playlists").then(()=>Je("No se pudo oír «"+o.t+"». Intenta otra vez.",!0),w=>{w.cerrada?(p="cerrada",h(),a("mis").hidden&&pa()):Je("No se\
 pudo oír «"+o.t+"». Revisa el internet.",!0)})}),me="";function Me(){let o=e.oir().va(),w=o?o.k+"|"+o.pausa:"";w!==me&&(me=w,a("mis").hidden||h())}let Ne=!1,ia=()=>{if(a("mis").hidden)return;let o=e.oir().va(),w=o&&a(
"mis-l").querySelector(".cb-mi-oye");if(!w)return;let P=o.dura||1;Ne||(w.querySelector("input").value=Math.round(o.en/P*1e3)),A(w.querySelector("small"),Rt(o.en)+" de "+Rt(P))};setInterval(ia,250);function Je(o,w){T={t:o,
mal:w},clearTimeout(se),se=setTimeout(()=>{T=null,h()},9e3),h(),a("mis").hidden&&e.contarle(o,!w)}function pa(){e.hoja("Entra al panel de la radio","<p>Tu sesión del panel está cerrada en este navegador. Ábrela, entra co\
mo siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noopener"),e.cerrarHoja()},"fuerte"]])}function r(o){o&&(L=o,m=""),a("mi\
s").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(F),a("mis-x").focus({preventScroll:!0})),oe=40,e.grabadora().refrescar(),Be(p==="lista"&&!o),o&&p!=="lista"&&(a("mis-l").scrollTop=0)}function F(){a("mis").hidden||
(a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(F))}let pe=(o,w,P)=>{let H=l("button",P||"cb-suave",o);return H.onclick=w,H},g=o=>[o.sinNombre?"":o.tipo==="vivo"?"En vivo":o.tipo==="jingle"?"Jingle":"Grabado",(o.dia===G()?
"hoy, ":o.sinNombre?rt[qt(o.dia)-1]+", ":rt[qt(o.dia)-1]+" "+hn(o.dia,G())+", ")+It(Math.floor(o.min/60),o.min%60),o.s?jt(o.s):""].filter(Boolean).join(" · ");function D(o){let w=l("li"),P=l("div","cb-mi"),H=$(o),K=l("b\
utton","cb-mi-t");if(w.dataset.k=o.k,w.dataset.tipo=o.tipo,K.append(l("b","",o.t),l("small","",g(o))),o.espera)return w.classList.add("cb-espera"),K.append(l("small","",o.espera)),K.disabled=!0,P.append(K),w.append(P),w;
let Z=l("button","cb-redondo cb-oir"),V=l("button","cb-redondo cb-mi-m"),J=L===o.k,ge=()=>{L=J?"":o.k,h()};if(Z.innerHTML=H&&!H.pausa?n.pausa:n.play,Z.setAttribute("aria-label",(H&&!H.pausa?"Pausar «":"Oír «")+o.t+"»"),
Z.onclick=()=>y(o),K.setAttribute("aria-expanded",String(J)),K.onclick=ge,V.innerHTML=n.puntos,V.setAttribute("aria-label","Más opciones de «"+o.t+"»"),V.setAttribute("aria-expanded",String(J)),V.onclick=ge,P.append(Z,
K,V),w.append(P),H){let Te=l("div","cb-mi-oye"),_e=l("input");_e.type="range",_e.min=0,_e.max=1e3,_e.value=0,_e.setAttribute("aria-label","Por dónde va"),_e.oninput=()=>{Ne=!0},_e.onchange=()=>{Ne=!1;let Ce=$(o);Ce&&e.oir().
ir(_e.value/1e3*Ce.dura)},Te.append(_e,l("small","","0:00")),w.append(Te)}let je=l("div","cb-mi-f");if(o.tipo==="jingle"){let Te=$e(),_e=!!Te&&(o.listas.includes(Te.id)||(o.deCarpeta||[]).includes(Te.id)),Ce=pe("Suena en\
tre canciones",()=>ae(Ce,async()=>(await ta(o,!_e),e.hizo("lista","«"+o.t+"» "+(_e?"ya no suena":"suena")+" entre canciones",{t:o.t}),_e?"«"+o.t+"» ya no suena entre canciones.":"«"+o.t+"» va a sonar entre canciones\
."))),ra=e.mesa().tieneSep(o.id),sa=pe("En mis separadores",()=>{if(ra)e.mesa().quitarSep(o.id);else if(!e.mesa().ponerSep({id:o.id,t:o.t,a:"Tuyo",s:Math.round(o.s),k:""})){Je("Ya tienes 12 separadores a mano. Quita uno \
para poner este.",!0);return}h()});Ce.setAttribute("aria-pressed",String(_e)),sa.setAttribute("aria-pressed",String(ra)),je.append(Ce,sa)}else{let Te=Ve(o),_e=pe("",()=>Ee(o));_e.innerHTML=n.hora,_e.append(l("span","",Te.
length?at(Te.slice(0,2).map((Ce,ra)=>ra?Ce.t.toLowerCase():Ce.t))+(Te.length>2?" y más":""):"Programar")),_e.setAttribute("aria-label",Te.length?"Cambiar el horario de «"+o.t+"»":"Programar «"+o.t+"»"),_e.setAttribute(
"aria-pressed",String(!!Te.length)),je.append(_e)}if(w.append(je),J){let Te=l("div","cb-mi-mas"),_e=o.id?{id:o.id,t:o.t,a:o.a&&!Zt.test(o.a)?o.a:o.tipo==="vivo"?"En vivo":"",s:o.s}:null;_e&&Te.append(pe("Cambiar el nombr\
e",()=>fe(o)),pe("Poner en mi fila",()=>{e.mesa().meter(_e),Je("«"+o.t+"» está en tu fila de música.")}));let Ce=l("a","cb-suave","Descargar");Ce.href=o.toca,Ce.download=o.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(o.
ruta.split(".").pop()||"mp3"),Te.append(Ce,pe("Borrar",()=>ke(o))),w.append(Te)}return w}function U(o){let w=l("li","cb-local"),P=l("div","cb-mi"),H=l("button","cb-mi-t"),K=o.trabajo;if(H.append(l("b","",o.t),l("small","",
K?K.t:"Solo en este equipo · "+jt(o.s)+(o.cortada?" · se cerró la página mientras grababas":""))),H.onclick=()=>e.grabadora().abrir(o.id),P.append(H,pe(K&&!K.mal?"Ver":"Abrir",H.onclick,"cb-fuerte")),w.append(P),K&&!K.
mal){let Z=l("i","cb-progreso"),V=l("b");V.style.transform=`scaleX(${K.n||0})`,Z.append(V),w.append(Z)}return w}async function ae(o,w){o.disabled=!0;try{let P=await w();await Be(!0),Je(P)}catch(P){o.disabled=!1,P.cerrada?
pa():Je("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function fe(o){e.hoja("Cambiar el nombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo\
 que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let P=a("nuevo").value.trim();P&&(e.cerrarHoja(),ae({},async()=>{await R("file/"+o.id,{method:"PUT",json:{title:P}});for(let H of ye(o))
await R("playlist/"+H.id,{method:"PUT",json:{name:P}});return e.mesa().renombrar(o.id,P),"Ahora se llama «"+P+"»."}))},"fuerte"]]);let w=a("nuevo");w.value=o.t,w.focus({preventScroll:!0}),w.select(),w.onkeydown=P=>{P.key===
"Enter"&&a("hoja-b").lastChild.click()}}function ke(o){let w=Ve(o),P=l("p","","Se borra de la radio y no se puede recuperar."+(w.length?et(" También deja de salir: "+at(w.map(H=>H.t.toLowerCase()))):""));e.hoja("¿Borrar\
 «"+o.t+"»?",P.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),$(o)&&x(),ae({},async()=>{for(let H of ye(o))await R("playlist/"+H.id,{method:"DELETE"});return o.id&&await R("file/"+o.id,{method:"DELETE"}),o.b&&await R("s\
treamer/"+o.dj+"/broadcast/"+o.b,{method:"DELETE"}),o.id&&e.mesa().olvidar(o.id),e.hizo("borro","Borró «"+o.t+"» de la radio",{t:o.t}),L="","«"+o.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function h(){
let o=e.grabadora()?e.grabadora().piezas():[],w=a("a-mis-t"),P=o.find(Ce=>Ce.trabajo&&!Ce.trabajo.mal);if(A(w,P?P.trabajo.t:o.length?o.length===1?"Tienes una grabación sin guardar":"Tienes "+o.length+" grabaciones sin g\
uardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=P?"sube":String(!!o.length),a("mis").hidden)return;let H=a("mis-l"),K=a("mis-f"),Z=a("mis-dice"),V=H.scrollTop,J=p==="l\
ista"||p==="cargando"&&d.length,ge=document.activeElement&&H.contains(document.activeElement)?[document.activeElement.closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().
graba(),Z.textContent="",T){let Ce=l("p","cb-aviso",T.t);Ce.dataset.tono=T.mal?"mal":"bien",Z.append(Ce)}if(!J)if(Z.append(l("p","",p==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este\
 navegador y vuelve aquí.":p==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo tus programas de la radio…")),p==="cerrada"){let Ce=l("a","cb-fuerte","Entrar al panel");Ce.href="/\
login",Ce.target="_blank",Ce.rel="noopener",Z.append(Ce,pe("Ya entré",()=>Be()))}else p==="error"&&Z.append(pe("Intentar otra vez",()=>Be()));let je=Ce=>Ve(Ce).length>0||Ce.tipo==="jingle"&&$e()&&(Ce.listas||[]).includes(
$e().id),Te=(Ce,ra)=>!ra||(ra==="hora"?je(Ce):Ce.tipo===ra),_e=J?d.filter(Ce=>Te(Ce,m)):[];if(K.textContent="",K.hidden=!J||!d.length,Rr.forEach(([Ce,ra])=>{let sa=d.filter(ya=>Te(ya,Ce)).length;if(Ce&&!sa&&m!==Ce)return;
let fa=pe(ra+" "+sa,()=>{m=Ce,oe=40,H.scrollTop=0,h()},"");fa.setAttribute("aria-pressed",String(m===Ce)),K.append(fa)}),H.textContent="",m||o.forEach(Ce=>H.append(U(Ce))),_e.slice(0,oe).forEach(Ce=>H.append(D(Ce))),_e.length>
oe){let Ce=l("li");Ce.append(pe("Ver más",()=>{oe+=40,h()})),H.append(Ce)}if(J&&!_e.length&&!o.length&&H.append(l("li","cb-vacio",m?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se g\
uardan aquí solos, y los que grabes también.")),A(a("mis-cuenta"),J?"Están en la radio, en la carpeta «"+Xt+"»":""),H.scrollTop=V,ia(),ge){let Ce=[...H.children].find(sa=>sa.dataset.k===ge[0]),ra=Ce&&[...Ce.querySelectorAll(
"button")].find(sa=>sa.className===ge[1]);ra&&ra.focus({preventScroll:!0})}}a("a-mis").onclick=a("para-mis").onclick=()=>r(),a("mis-x").onclick=F,a("mis").addEventListener("click",o=>{o.target.id==="cb-mis"&&F()}),a("mis\
-graba").onclick=()=>{F(),e.grabar()},document.addEventListener("visibilitychange",()=>{!document.hidden&&!a("mis").hidden&&p==="cerrada"&&Be()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&p==="lista"&&d.some(o=>o.
espera)&&a("ponle").hidden&&!e.oir().va()&&Be(!0)},2e4),setTimeout(()=>{(E.emisiones||[]).some(o=>o.t&&!o.ok&&Date.now()-o.en>9e5&&Date.now()-o.en<3*864e5)&&p==="nada"&&Be(!0)},8e3);function S(o,w,P,H){let K="«"+w.titulo+
"» quedó guardado en la radio."+(H||"");P?(r("m"+o.id),Be().then(()=>Je(K,!!H))):(e.contarle(K,!H),a("mis").hidden||Be(!0))}async function Se(o){r(),p!=="lista"&&(p==="cargando"?await z:await Be());let w=d.find(H=>H.id===
o);if(!w)throw Object.assign(new Error("no"),{motivo:"no"});L=w.k,!$(w)||$(w).pausa?y(w):h();let P=[...a("mis-l").children].find(H=>H.dataset.k===w.k);return P&&P.scrollIntoView({block:"center"}),!0}return{abrir:r,cerrar:F,
pide:R,enviar:W,buscar:le,oirlo:Se,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:O,entreCanciones:ta,guardado:S,entrar:pa,pintar:h,oido:Me,tecla:o=>o.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(F(),!0):
(Re(),!0),_:()=>({estado:p,items:d.map(o=>({k:o.k,tipo:o.tipo,t:o.t,id:o.id||null,s:Math.round(o.s),horas:ye(o).length})),filtro:m,oye:(e.oir().va()||{k:""}).k})}}var Go='<button type="button" class="cb-suave cb-otra" id="cb-m-otra" aria-pressed="false" hidden>Pasar el sonido de otra página</button>';function Qo({$:e,O:a,movil:n,motor:E,piezas:c,avisar:C,pintar:A,anota:l}){let p=null,
d=null,i=null,m=null,L=null,b=0,T=1,z=!1,se=e("m-otra"),oe=!n&&/Chrome\//.test(navigator.userAgent)&&!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia),X=()=>{se.hidden=!oe,se.setAttribute("aria-pressed",
String(!!p)),se.textContent=p?"Quitar el sonido de la otra página":"Pasar el sonido de otra página"};async function R(){if(z)return;z=!0,E();let v=null;try{v=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"\
browser",width:32,height:32,frameRate:1},audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"exclude",monitorTypeSurfaces:"exclude",selfBrowserSurface:"exclude",surfaceSwitching:"\
exclude"})}catch(ie){/NotAllowed|Abort/.test(ie.name)||C("El navegador no dejó pasar el sonido de otra página.")}finally{z=!1}if(!v)return;let j=v.getAudioTracks()[0];if(!j){v.getTracks().forEach(ie=>ie.stop()),C("Esa \
página se compartió sin su sonido. Elige una pestaña y deja encendido «Compartir también el audio de la pestaña».");return}W();let{ctx:G,maestro:N,G:de}=c();p=v,i=de(0),T=1,d=G.createMediaStreamSource(new MediaStream(
[j])),d.connect(i),i.connect(N),m=G.createAnalyser(),m.fftSize=2048,L=new Float32Array(2048),d.connect(m),b=Date.now(),i.gain.setTargetAtTime(1,G.currentTime,.08),v.getTracks().forEach(ie=>ie.addEventListener("ended",()=>{
p===v&&(W(),C("Se quitó el sonido de la otra página."))})),l("otra",{}),X(),A()}function W(){if(!p)return;l("otra-fin",{});let v=p,j=d,G=i;p=d=i=m=null;try{G.gain.setTargetAtTime(0,G.context.currentTime,.03)}catch{}setTimeout(
()=>{try{j.disconnect(),G.disconnect()}catch{}v.getTracks().forEach(N=>N.stop())},160),X(),A()}function le(){m&&(m.getFloatTimeDomainData(L),L.some(v=>v>.0015||v<-.0015)&&(b=Date.now()))}function O(v){le();let j=v&&a.baja!==
!1?.18:1;!i||j===T||(T=j,i.gain.setTargetAtTime(j,i.context.currentTime,j<1?.09:.5))}return se.onclick=v=>{v.detail&&se.blur(),p?W():R()},X(),{nivelar:O,quitar:W,puesta:()=>!!p,suena:()=>!!p&&Date.now()-b<8e3,cuando:()=>p?
b:0,_:()=>({f:p,nivel:T,g:i&&i.gain.value})}}var Hn=1.4,Wo=3,an=12,zt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),Jo=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
Fn=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Ir=e=>e.charAt(0).toUpperCase()+e.slice(1),Vr=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Yo=e=>Ir(Vr.reduce((a,[n,E])=>a.replace(n,E),e)),Zo=e=>e+(e===1?" canción":" canciones"),$n=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],Br=e=>{let a=$n.find(([n])=>n.test(e));
return a?a[1]:e},Gn='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',Qn='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',Xo=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,Ko=e=>`
    <section class="cb-tarjeta" id="cb-p-musica" data-parte="musica">
      <h2><i class="cb-nota-i">${e.nota}</i>Música<span class="cb-opcional" id="cb-m-donde"></span></h2>
      <div id="cb-plato" hidden>
        <div class="cb-m-que"><img id="cb-m-foto" alt="" width="64" height="64"><p><b id="cb-m-que"></b><small id="cb-m-quien"></small></p></div>
        <p class="cb-luego" id="cb-m-luego"></p>
        <div class="cb-m-tiempo"><span id="cb-m-va">0:00</span><input id="cb-m-avance" type="range" min="0" max="1000" value="0" aria-label="Avance de la canción"><span id="cb-m-falta">0:00</span></div>
        <div class="cb-mandos">
          <button type="button" id="cb-m-repite" aria-pressed="false"><i>${e.repite}</i>Repetir</button>
          <button type="button" id="cb-m-play"><i>${e.play}</i><span>Tocar</span></button>
          <button type="button" id="cb-m-sigue"><i>${e.sigue}</i>Siguiente</button>
          <button type="button" id="cb-m-parar"><i>${e.baja}</i>Bajar y parar</button>
        </div>
        <label class="cb-volumen">${e.bocina}<input id="cb-m-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de la música"></label>
      </div>
      <p class="cb-m-vacia" id="cb-m-vacia">Arma aquí la música de tu programa. Agrega canciones y tócalas cuando quieras.</p>
      <div class="cb-m-agrega">
        <button type="button" class="cb-fuerte" id="cb-m-radio">${e.nota}Canciones de la radio</button>
        <label class="cb-suave cb-archivo">De este equipo<input id="cb-archivos" type="file" accept="audio/*" multiple></label>
      </div>${Go}
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,ei=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,ai=e=>`
  <div class="cb-hoja cb-grande" id="cb-bib" hidden role="dialog" aria-modal="true" aria-labelledby="cb-bib-t"><div class="cb-papel">
    <div class="cb-bib-alto">
      <h2 id="cb-bib-t"></h2><button type="button" class="cb-redondo" id="cb-bib-x" aria-label="Cerrar">${e.quitar}</button>
      <div class="cb-busca">${e.lupa}<input id="cb-busca" type="search" placeholder="Busca una canción o un cantante" aria-label="Buscar una canción o un cantante" autocomplete="off" autocapitalize="none" spellcheck="fal\
se" enterkeyhint="search"></div>
      <div class="cb-fichas" id="cb-grupos"></div>
    </div>
    <div id="cb-bib-dice" role="status"></div>
    <ul id="cb-canciones"></ul>
    <div class="cb-bib-pie"><p id="cb-bib-cuenta" role="status"></p><button type="button" class="cb-fuerte" id="cb-bib-listo">Listo</button></div>
    <div class="cb-bib-aire">${Gn}${Qn}</div>
  </div></div>`;function ti(e){let{$:a,I:n,CFG:E,O:c,recordar:C,motor:A,limpiarTitulo:l,movil:p}=e,d="/api/station/"+E.shortcode+"/",i=f=>f.f?f.u||(f.u=URL.createObjectURL(f.f)):d+"file/"+f.id+"/play",m=(f,k,B)=>{let re=document.
createElement(f);return k&&(re.className=k),B!=null&&(re.textContent=B),f==="button"&&(re.type="button"),re},L=(f,k)=>{f.textContent!==k&&(f.textContent=k)},b=null,T,z,se,oe,X,R,W=null,le=!1,O=!1,v=1,j=0,G=(c.fila||[]).slice(),
N=G.length?0:-1,de=(f,k)=>(f==null?k:f)/100,ie=(f,k,B)=>{let re=b.currentTime,Ye=f.gain,Le=Ye.value;Ye.cancelScheduledValues(re),Ye.setValueAtTime(Le,re),Ye.linearRampToValueAtTime(k,re+B)};function ye(f){b=f.ctx,T=f.G(de(
c.volMus,60)),z=f.G(1),se=f.G(de(c.volSep,80)),T.connect(z),[z,se].forEach(B=>{B.connect(f.maestro),B.connect(f.casa)});let k=(B,re)=>{let Ye=new Audio,Le=f.G(re);Ye.preload="auto",b.createMediaElementSource(Ye).connect(
Le),Le.connect(B);try{Ye.load()}catch{}return{a:Ye,g:Le,m:null,src:"",t:0,espera:!1}};oe=k(T,0),X=k(T,0),R=k(se,1),[oe,X].forEach(B=>{B.a.addEventListener("timeupdate",()=>{B===W&&!B.a.loop&&!B.a.paused&&!le&&$e()&&B.a.duration>
20&&B.a.duration-B.a.currentTime<Hn+.8&&te(N+1)}),B.a.addEventListener("ended",()=>{B===W&&qe()}),B.a.addEventListener("error",()=>{B===W&&B.src&&B.m&&ta(B)}),["playing","pause","waiting"].forEach(re=>B.a.addEventListener(
re,()=>{B===W&&(B.espera=re==="waiting",Je())}))}),R.a.addEventListener("ended",()=>{j=0,ae()}),R.a.addEventListener("error",()=>{!j||!R.src||(j=0,ae(),Te())})}let $e=()=>c.sola!==!1&&!!G[N+1]&&!e.hablaLuego(),Be=()=>!!(W&&
W.m&&!W.a.paused&&!W.a.ended),Ve=()=>{Be()&&!le&&Pe()};function te(f){let k=G[f];if(!k)return;A(),De(),e.empieza();let B=W===oe?X:oe,re=W,Ye=Be();clearTimeout(B.t),le=O=!1,re&&(clearTimeout(re.t),ie(re.g,0,Ye?Hn:.04),re.
t=setTimeout(()=>{re.a.pause(),re.m=null,ee()},Ye?Hn*1e3+80:60)),W=B,N=f,B.m=k,B.espera=!0;let Le=i(k);B.src!==Le||B.a.error?(B.src=Le,B.a.src=Le):B.a.currentTime>.2&&(B.a.currentTime=0),B.a.loop=ue(),ie(B.g,1,Ye?.5:.05);
let Ge=B.a.play();Ge&&Ge.catch(()=>{B===W&&Je()}),pa(),re||setTimeout(ee,1500)}let ue=()=>!!c.repite&&!e.hablaLuego();function xe(){W&&(W.a.loop=ue()),Je()}function ee(){if(!b||!W)return;let f=W===oe?X:oe,k=G[N+1];if(!k||
!f.a.paused)return;let B=i(k);f.src!==B&&(f.src=B,f.a.src=B)}function Pe(){if(Be()&&!le){let f=W;clearTimeout(f.t),ie(f.g,0,.12),f.t=setTimeout(()=>f.a.pause(),140);return}if(W&&W.m&&W.m===G[N]&&!W.a.ended&&!W.a.error){A(),
e.empieza(),clearTimeout(W.t),le=!1,ie(W.g,1,.15);let f=W.a.play();f&&f.catch(()=>{}),Je();return}te(Math.max(N,0))}function Ze(){if(!Be()||le)return;let f=W;le=!0,clearTimeout(f.t),ie(f.g,0,Wo),f.t=setTimeout(()=>{f.a.pause(),
f.m=null,le=!1,G[N+1]&&N++,pa(),e.sinMusica()},Wo*1e3+60),Je()}function qe(){if($e()){te(N+1);return}W.m=null,G[N+1]?N++:O=!0,pa(),e.sinMusica()}function ta(f){let k=f.m;if(f.m=null,f.src="",ce="«"+k.t+"» no se pudo toc\
ar.",Xe=Date.now()+6e3,k.id&&Te(),pa(),e.hablaLuego()){e.sinMusica();return}c.sola!==!1&&G[N+1]&&S.e!=="cerrada"&&setTimeout(()=>{!Be()&&G[N+1]&&te(N+1)},900)}let ce="",Xe=0;function We(){if(De(),Be()){clearTimeout(W.t),
le=!1,ie(W.g,0,.2);let f=W;f.t=setTimeout(()=>f.a.pause(),230)}j&&(j=0,R.a.pause(),ae())}let ea=!1,_=!1;function Ee(f){if(_=f,!b)return;let k=Math.min(f&&c.baja!==!1?.18:1,j?.3:1,ea?.3:1);k!==v&&(z.gain.setTargetAtTime(k,
b.currentTime,k<v?ea?.03:.09:.5),v=k);let B=de(c.volSep,80)*(f&&c.baja!==!1?.5:1);B!==Re&&(se.gain.setTargetAtTime(B,b.currentTime,.1),Re=B)}let Re=-1,Ke=f=>{ea!==f&&(ea=f,Ee(_))};function Q(){if(!Be()||le)return;let f=W;
le=!0,clearTimeout(f.t),ie(f.g,0,1.3),f.t=setTimeout(()=>{f.a.pause(),le=!1,Je(),e.sinMusica()},1360),Je()}function ve(){if(!Be()||le)return!1;let f=W,k=f.a,B=performance.now(),re=1500;le=!0,clearTimeout(f.t);let Ye=ha=>{
k.preservesPitch=k.webkitPreservesPitch=k.mozPreservesPitch=ha};Ye(!1);let Le=b.currentTime,Ge=f.g.gain;Ge.cancelScheduledValues(Le),Ge.setValueAtTime(Ge.value,Le),Ge.setValueAtTime(1,Le+re/1e3-.35),Ge.linearRampToValueAtTime(
0,Le+re/1e3);let ca=setInterval(()=>{let ha=(performance.now()-B)/re;if(ha<1&&W===f&&le){try{k.playbackRate=Math.max(.07,Math.pow(1-ha,1.25))}catch{}return}clearInterval(ca);try{k.playbackRate=1}catch{}Ye(!0),!(ha<1)&&(k.
pause(),f.m=null,le=!1,G[N+1]&&N++,pa(),e.sinMusica())},16);return Je(),!0}function he(){let f=G[N];return Be()&&!le?f:!f||O||f.id&&S.e==="cerrada"?null:(Pe(),f)}let Ie=()=>{G[N+1]&&te(N+1)},Qe=()=>{c.fila=G.filter(f=>f.
id).slice(0,80).map(({id:f,t:k,a:B,s:re,art:Ye})=>({id:f,t:k,a:B,s:re,art:Ye})),C()};function s(f){G.push(f),N<0?N=0:O&&!Be()&&(N=G.length-1,O=!1),Qe(),ee(),pa()}function x(f){for(let k of f){if(k.type&&!/^(audio|video)\//.
test(k.type))continue;let B={f:k,t:l(k.name.replace(/\.[^.]+$/,""))||k.name,a:"De este equipo",s:0},re=new Audio;re.preload="metadata",re.onloadedmetadata=()=>{isFinite(re.duration)&&(B.s=re.duration,pa()),re.removeAttribute(
"src")},re.src=i(B),s(B)}}function $(f){let k=G[f];if(k){if(W&&W.m===k){let B=W;clearTimeout(B.t),le=!1,ie(B.g,0,.3),B.m=null,B.t=setTimeout(()=>{B.a.pause(),Be()||e.sinMusica()},320)}G.splice(f,1),k.u&&setTimeout(()=>URL.
revokeObjectURL(k.u),800),(f<N||N>=G.length)&&(N=G.length?Math.max(N-1,0):-1),Qe(),pa()}}function y(f,k){if(k<0||k>=G.length||k===f)return;let B=G[N],[re]=G.splice(f,1);G.splice(k,0,re),N=G.indexOf(B),Qe(),ee(),ia()}let me=f=>y(
f,f<N?N:N+1),Me=!1;function Ne(f,k,B){if(f.button)return;f.preventDefault();let re=f.currentTarget,Ye=[...a("lista").children],Le=Ye.length>1?Math.abs(Ye[1].offsetTop-Ye[0].offsetTop):k.offsetHeight,Ge=f.clientY,ca=B;Me=
!0;try{re.setPointerCapture(f.pointerId)}catch{}k.classList.add("cb-lleva");let ha=Pa=>{let Ca=Pa.clientY-Ge;k.style.transform=`translateY(${Ca}px)`,ca=Math.max(0,Math.min(Ye.length-1,B+Math.round(Ca/Le))),Ye.forEach((Fa,Ua)=>{
Fa!==k&&(Fa.style.transform=Ua>B&&Ua<=ca?`translateY(${-Le}px)`:Ua<B&&Ua>=ca?`translateY(${Le}px)`:"")})},wa=()=>{re.removeEventListener("pointermove",ha),Me=!1,ca!==B?y(B,ca):ia()};re.addEventListener("pointermove",ha),
re.addEventListener("pointerup",wa,{once:!0}),re.addEventListener("pointercancel",wa,{once:!0})}function ia(){if(Me)return;let f=a("lista");f.textContent="",G.forEach((B,re)=>{let Ye=m("li",re===N?"on":re<N?"ya":""),Le=m(
"button","cb-mango"),Ge=m("button","cb-cancion"),ca=m("button","cb-x"),ha=m("span"),wa=re===N?"Ahora":re===N+1?"Sigue":"";Le.innerHTML=n.mango,Le.setAttribute("aria-label","Mover «"+B.t+"»: arrastra, o usa las flechas"),
Le.onpointerdown=Ca=>Ne(Ca,Ye,re),Le.onkeydown=Ca=>{let Fa=Ca.key==="ArrowUp"?-1:Ca.key==="ArrowDown"?1:0;if(!Fa)return;Ca.preventDefault(),y(re,re+Fa);let Ua=f.children[Math.max(0,Math.min(G.length-1,re+Fa))];Ua&&Ua.firstChild.
focus()};let Pa=m("small","",[B.a,B.s?zt(B.s):""].filter(Boolean).join(" · "));if(wa&&Pa.prepend(m("em","",wa)),ha.append(m("b","",B.t),Pa),Ge.append(ha),Ge.setAttribute("aria-label","Tocar ya «"+B.t+"»"),Ge.onclick=()=>te(
re),ca.innerHTML=n.quitar,ca.setAttribute("aria-label","Quitar «"+B.t+"» de la fila"),ca.onclick=()=>$(re),Ye.append(Le,Ge),!wa&&G.length>2){let Ca=m("button","cb-luego-b","Que siga");Ca.setAttribute("aria-label","Que \
«"+B.t+"» sea la que sigue"),Ca.onclick=()=>me(re),Ye.append(Ca)}Ye.append(ca),f.appendChild(Ye)});let k=G.reduce((B,re)=>B+(re.s||0),0);a("m-cabeza").hidden=!G.length,L(a("m-total"),Zo(G.length)+(k?" · "+Jo(k):""))}function Je(){
let f=G[N],k=Be(),B=G[N+1];if(a("mini").hidden=!f||!(k||e.alAire()),a("plato").hidden=!f,a("m-vacia").hidden=!!f,!f)return;L(a("m-que"),f.t),L(a("m-quien"),Date.now()<Xe?ce:k&&W.espera?"Cargando…":le?"Bajando…":f.a||
"De la radio");let re=a("m-foto"),Ye=f.art||"/static/img/generic_song.jpg";re.dataset.de!==Ye&&(re.dataset.de=Ye,re.src=Ye);let Le=a("m-play"),Ge=k&&!le;Le.dataset.va!==String(Ge)&&(Le.dataset.va=String(Ge),Le.firstChild.
innerHTML=Ge?n.pausa:n.play,L(Le.lastChild,Ge?"Pausa":"Tocar")),a("m-sigue").disabled=!G[N+1],a("m-parar").disabled=!Ge,a("m-repite").setAttribute("aria-pressed",String(!!c.repite));let ca=e.hablaLuego()?"Al terminar se \
abre tu micrófono":c.repite?"Se repite hasta que la pares":B?c.sola===!1?"Al terminar se detiene. Después: "+B.t:"Sigue: "+B.t:"No hay otra después";L(a("m-luego"),ca);let ha=a("mini-play");ha.dataset.va!==String(Ge)&&
(ha.dataset.va=String(Ge),ha.innerHTML=Ge?n.pausa:n.play,ha.setAttribute("aria-label",Ge?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=!B,L(a("mini-que"),f.t),F=ca,g()}let pa=()=>{ia(),Je()},r=!1,F="",
pe=()=>Be()&&isFinite(W.a.duration)?Math.max(0,W.a.duration-W.a.currentTime):0;function g(){let f=G[N];if(f){let k=W&&W.m===f?W.a:null,B=k&&isFinite(k.duration)&&k.duration?k.duration:f.s||0,re=k?k.currentTime:0,Ye=a("m-\
avance");r||(Ye.value=B?Math.round(re/B*1e3):0,L(a("m-va"),zt(re)),L(a("m-falta"),"-"+zt(B-re))),Ye.disabled=!k,L(a("mini-luego"),(Be()?"Quedan "+zt(B-re):"En pausa")+" · "+F),a("m-falta").dataset.tono=Be()&&!c.repite&&
B-re<20?"ojo":""}if(j){let k=a("pads").querySelector("[aria-pressed=true]"),B=R.a;k&&B.duration&&(k.querySelector("i").style.transform=`scaleX(${B.currentTime/B.duration})`,L(k.querySelector("small"),"Quedan "+Math.ceil(
B.duration-B.currentTime)+" s"))}}setInterval(g,250);let D=new Map,U=()=>(c.sep||[]).slice(0,an);function ae(){let f=a("pads"),k=U();f.textContent="",k.forEach((B,re)=>{let Ye=m("button","cb-pad");Ye.dataset.k=B.k||"",Ye.
setAttribute("aria-pressed",String(j===B.id)),Ye.append(m("i"),m("b","",B.t),m("small","",[B.a,B.s?Math.round(B.s)+" s":""].filter(Boolean).join(" · "))),re<9&&!p&&Ye.append(m("kbd","",String(re+1))),Ye.onclick=()=>fe(B),
f.appendChild(Ye)}),a("s-volumen").hidden=!k.length,L(a("s-nota"),k.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":S.e==="cerrada"?"Entra al panel en este navegador para traer los separado\
res de la radio.":S.e==="lista"?"Elige los que quieras tener a mano.":S.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separadores de la radio…")}function fe(f){if(A(),clearTimeout(
R.t),j===f.id){j=0,ie(R.g,0,.25),R.t=setTimeout(()=>R.a.pause(),270),ae();return}e.anota("separador",{t:f.t}),j=f.id,R.g.gain.cancelScheduledValues(0),R.g.gain.value=1,R.src=D.get(f.id)||i(f),R.a.src=R.src;let k=R.a.play();
k&&k.catch(()=>{}),ae(),setTimeout(h,400)}let ke=!1;async function h(){if(!(ke||S.e!=="lista")){ke=!0;for(let f of U())if(!D.has(f.id))try{let k=await fetch(i(f));k.ok&&D.set(f.id,URL.createObjectURL(await k.blob()))}catch{}
ke=!1}}let S={e:"nada",todas:[],grupos:[],p:null},Se=async f=>{let k=await fetch(d+f,{headers:{Accept:"application/json"}});if(k.status===401||k.status===403)throw Object.assign(new Error("sesión"),{cerrada:!0});if(!k.ok)
throw new Error(String(k.status));return k.json()},o=f=>{let k=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(f||"");if(!k)return{t:l(f)||"Separador",a:"",k:""};let B=Fn(k[2]);return{t:Yo(k[3]),a:Yo(k[1]),k:/fuego/.test(B)?"fuego":
/adorac/.test(B)?"adoracion":/alabanza/.test(B)?"alabanza":""}};function w(){return S.e==="cargando"||S.e==="lista"?S.p:(S.e="cargando",we(),S.p=Promise.all([Se("files"),Se("playlists").catch(()=>[])]).then(([f,k])=>{let B=new Set(
k.filter(Le=>Le.is_enabled&&Le.description!==Lt).map(Le=>Le.id)),re=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});S.todas=(Array.isArray(f)?f:f.rows||[]).map(Le=>{let Ge=[...new Set((Le.playlists||[]).filter(Fa=>!B.
size||B.has(Fa.id)).map(Fa=>Br(Fa.name)).concat(/^10_programas\//i.test(Le.path||"")?["Mis grabaciones"]:[]))],ca=/^10_programas\//i.test(Le.path||""),ha=ca&&(Un(Le.title)||Le.title),wa=Ge.includes("Separadores")?o(Le.title):
null,Pa=ha||(wa?wa.t:l(Le.title))||String(Le.path||"").split("/").pop().replace(/\.[^.]+$/,""),Ca=ha?Un(Le.title)?"En vivo":Le.artist||"Tuyo":wa?wa.a:l(Le.artist)||"";return{id:Le.id,t:Pa,a:Ca,s:Le.length||0,art:Le.art?String(
Le.art).replace(/^https?:\/\/[^/]+/,""):"",g:Ge,k:wa?wa.k:"",n:wa?Le.artist||"":Pa,q:Fn([Pa,Ca,Le.title,Le.artist,Le.album].concat(Ge).join(" "))}}).sort((Le,Ge)=>re.compare(Le.n,Ge.n));let Ye=new Map;S.todas.forEach(Le=>Le.
g.forEach(Ge=>Ye.set(Ge,(Ye.get(Ge)||0)+1))),S.grupos=$n.map(Le=>Le[1]).filter(Le=>Ye.has(Le)).concat([...Ye.keys()].filter(Le=>!$n.some(Ge=>Ge[1]===Le))).map(Le=>[Le,Ye.get(Le)]),S.e="lista",c.sep||(c.sep=S.todas.filter(
Le=>Le.g.includes("Separadores")).slice(0,8).map(Ce),C())}).catch(f=>{S.e=f.cerrada?"cerrada":"error"}).then(()=>{we(),ae()}))}let P=f=>s({id:f.id,t:f.t,a:f.a,s:f.s}),H=f=>U().some(k=>k.id===f),K=()=>U().length<an,Z=f=>{
c.sep=U().filter(k=>k.id!==f),C(),ae()};function V(f){return!c.sep&&S.e!=="error"&&S.e!=="cerrada"?(Promise.resolve(w()).then(()=>{c.sep=c.sep||[],V(f)}),!0):H(f.id)?!0:K()?(c.sep=U().concat([Ce(f)]),C(),ae(),h(),!0):!1}
let J=()=>{S.e==="lista"&&(S.e="nada",w())};function ge(f,k){[...G,...U()].forEach(B=>{B.id===f&&(B.t=k)}),Qe(),pa(),ae(),J()}function je(f){Z(f);for(let k=G.length-1;k>=0;k--)G[k].id===f&&$(k);J()}function Te(){Se("play\
lists").catch(f=>{f.cerrada&&(S.e="cerrada",ae(),e.alAire()||Ra("fila"))})}let _e=()=>{(S.e==="cerrada"||S.e==="error")&&(S.e="nada",w())};document.addEventListener("visibilitychange",()=>{!document.hidden&&S.e==="cerrad\
a"&&_e()});let Ce=({id:f,t:k,a:B,s:re,k:Ye})=>({id:f,t:k,a:B,s:re,k:Ye}),ra=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{return!1}},sa="fila",fa="",ya="",La=80,Oa=null;function Ra(f){
sa=f,fa=f==="sep"?"Separadores":"",ya="",La=80,a("busca").value="",a("bib").hidden&&(Oa=ra()?document.activeElement:null),L(a("bib-t"),f==="sep"?"Elige tus separadores":"Canciones de la radio"),a("bib").hidden=!1,e.tapar(
!0),a("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}_e(),w(),we(),a(p?"bib-x":"busca").focus({preventScroll:!0})}let Va=0;function Ba(f){if(!a("bib").hidden&&(De(),a("bib").hidden=!0,e.tapar(!1),Oa?
Oa.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!f))try{history.state&&history.state.afBib&&(Va++,history.back())}catch{}}let Ya=()=>Va?(Va--,!0):a("bib").hidden?!1:(Ba(!0),!0),u=f=>sa===
"sep"?U().some(k=>k.id===f.id):G.some(k=>k.id===f.id);function q(f,k){let B=u(k);f.classList.toggle("on",B);let re=f.querySelector(".cb-signo");re.innerHTML=B?n.bien:n.mas,f.querySelector(".cb-cancion").setAttribute("ari\
a-label",(sa==="sep"?B?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+k.t+"»")}function Y(f){let k=m("li"),B=m("button","cb-redondo cb-oir"),re=m("button","cb-cancion"),Ye=m("span");return k.dataset.id=f.id,B.innerHTML=Oe(
f.id)?n.pausa:n.play,B.setAttribute("aria-label","Oír antes «"+f.t+"», solo tú"),B.onclick=()=>Ae(f),Ye.append(m("b","",f.t),m("small","",[f.a,zt(f.s)].filter(Boolean).join(" · "))),re.append(Ye,m("i","cb-signo")),re.
onclick=()=>{if(sa==="fila")s({id:f.id,t:f.t,a:f.a,s:f.s,art:f.art});else if(u(f))c.sep=U().filter(Le=>Le.id!==f.id),C(),ae();else if(U().length>=an){L(a("bib-cuenta"),`Caben ${an}: quita uno para poner otro.`);return}else
c.sep=U().concat([Ce(f)]),C(),ae(),h();q(k,f),ne()},k.append(B,re),q(k,f),k}function ne(){let f=G.length,k=G.reduce((B,re)=>B+(re.s||0),0);L(a("bib-cuenta"),S.e!=="lista"?"":sa==="sep"?U().length+" de "+an+" a mano":f?"E\
n tu fila: "+Zo(f)+" · "+Jo(k):"Toca una canción para agregarla")}function we(){if(a("bib").hidden)return;let f=a("canciones"),k=a("bib-dice"),B=a("grupos"),re=S.e==="lista";if(f.textContent="",k.textContent="",B.textContent=
"",a("busca").disabled=!re,ne(),!re){let Ge=m("p","",S.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":S.e===
"error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(k.appendChild(Ge),S.e==="cerrada"){let ca=m("a","cb-fuerte","Entrar al panel");ca.href="/login",ca.
target="_blank",ca.rel="noopener",k.appendChild(ca)}if(S.e!=="cargando"){let ca=m("button","cb-suave",S.e==="cerrada"?"Ya entré":"Intentar otra vez");ca.onclick=()=>{_e()},k.appendChild(ca)}return}[["",S.todas.length]].
concat(S.grupos).forEach(([Ge,ca])=>{let ha=m("button","",(Ge||"Todas")+" "+ca);ha.setAttribute("aria-pressed",String(Ge===fa)),ha.onclick=()=>{fa=Ge,La=80,we(),f.scrollTop=0},B.appendChild(ha)});let Ye=Fn(ya).split(/\s+/).
filter(Boolean),Le=S.todas.filter(Ge=>(!fa||Ge.g.includes(fa))&&Ye.every(ca=>Ge.q.includes(ca)));Le.length||k.appendChild(m("p","",ya?`No encuentro «${ya}»${fa?" en "+fa:""}. Prueba con otra palabra.`:"No hay canciones\
 aquí.")),Le.slice(0,La).forEach(Ge=>f.appendChild(Y(Ge))),f.dataset.hay=String(Le.length>La)}a("canciones").addEventListener("scroll",f=>{let k=f.currentTarget;if(k.dataset.hay==="true"&&k.scrollTop+k.clientHeight>k.scrollHeight-
500){let B=k.scrollTop;La+=80,we(),k.scrollTop=B}},{passive:!0});function ze(){a("canciones").querySelectorAll("li").forEach(f=>{let k=Oe(f.dataset.id);f.firstChild.innerHTML=k?n.pausa:n.play,f.firstChild.classList.toggle(
"on",k)})}let Oe=f=>e.oir().es("c"+f)&&e.oir().suena();function Ae(f){let k=e.oir();if(Oe(f.id)){k.parar();return}k.tocar({k:"c"+f.id,t:f.t,a:f.a,foto:f.art,u:i(f),s:f.s}),L(a("bib-cuenta"),e.sinFonos()?"Suena en tu equi\
po. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+f.t+"». Esto no sale al aire.")}function De(){let f=e.oir(),k=f.va();k&&k.k[0]==="c"&&f.parar()}function la(){if(a("bib").hidden)return;let f=e.oir().va();ze(),
(!f||f.k[0]!=="c")&&ne()}a("m-vol").value=c.volMus==null?60:c.volMus,a("s-vol").value=c.volSep==null?80:c.volSep,a("m-baja").checked=c.baja!==!1,a("m-sola").checked=c.sola!==!1,a("m-play").onclick=Pe,a("m-sigue").onclick=
()=>te(N+1),a("m-parar").onclick=Ze,a("m-repite").onclick=()=>{c.repite=!c.repite,C(),xe()},a("mini-play").onclick=Pe,a("mini-otra").onclick=()=>te(N+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=f=>{c.
volMus=Number(f.target.value),C(),b&&T.gain.setTargetAtTime(c.volMus/100,b.currentTime,.03)},a("s-vol").oninput=f=>{c.volSep=Number(f.target.value),C()},a("m-baja").onchange=f=>{c.baja=f.target.checked,C()},a("m-sola").onchange=
f=>{c.sola=f.target.checked,C(),Je()},a("m-avance").oninput=f=>{let k=W&&W.a;if(!k||!isFinite(k.duration))return;r=!0;let B=Number(f.target.value)/1e3*k.duration;L(a("m-va"),zt(B)),L(a("m-falta"),"-"+zt(k.duration-B))},a(
"m-avance").onchange=f=>{let k=W&&W.a;r=!1,k&&isFinite(k.duration)&&(k.currentTime=Math.min(Number(f.target.value)/1e3*k.duration,k.duration-1))},a("m-vaciar").onclick=()=>{let f=Be()?W.m:null;for(let k=G.length-1;k>=0;k--)
G[k]!==f&&$(k);f||(N=-1,pa())},a("m-radio").onclick=()=>Ra("fila"),a("s-elige").onclick=()=>Ra("sep"),a("archivos").onchange=f=>{x(f.target.files),f.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>Ba(),a("\
bib").addEventListener("click",f=>{f.target.id==="cb-bib"&&Ba()});let ga=0;a("busca").oninput=f=>{clearTimeout(ga);let k=f.target.value.trim();ga=setTimeout(()=>{ya=k,La=80,we(),a("canciones").scrollTop=0},120)},a("busca").
onkeydown=f=>{f.key==="Enter"&&f.target.blur()},a("m-foto").onerror=f=>{let k=f.target;k.src.indexOf("generic_song")<0&&(k.src="/static/img/generic_song.jpg")};function Ue(f){if(!a("bib").hidden)return f.key==="Escape"?(Ba(),
!0):!1;if(f.key===" "&&G.length&&!ra())return f.preventDefault(),document.activeElement&&document.activeElement.blur(),Pe(),!0;let k=/^[1-9]$/.test(f.key)?U()[Number(f.key)-1]:null;return k?(fe(k),!0):!1}return pa(),ae(),
setTimeout(w,700),{conectar:ye,nivelar:Ee,agachar:Ke,hacerSitio:Q,frenar:ve,seguirla:he,otra:Ie,alternar:Pe,pausar:Ve,oido:la,callar:We,alDia:xe,queda:pe,precargar:h,tecla:Ue,atras:Ya,cerrar:Ba,abierta:()=>!a("bib").hidden,
meter:P,ponerSep:V,quitarSep:Z,tieneSep:H,hayHueco:K,refrescar:J,renombrar:ge,olvidar:je,cancion:()=>Be()&&!le?W.m:null,separador:()=>j,_:()=>({lista:G.map(f=>f.t),i:N,suena:Be(),bib:S.e,todas:S.todas.length,va:W?W.a.currentTime:
0,nivel:v,guardados:D.size,plato:W===oe?"A":W===X?"B":""})}}var ii="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",tn=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],ri=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],ni={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
latigazo","Latigazo","Cambio rápido"],["impacto","Impacto","Algo fuerte"],["subida","Subida","Crear expectativa"],["subida-golpe","Subida y golpe","Presentar algo grande"],["bajada","Bajada","Cerrar un tema"],["fuego","\
Fuego","Se enciende la llama"],["viento","Viento recio","Como en Pentecostés"],["arpa","Arpa","Algo bonito"],["freno","Frenar la música","Se detiene el disco",{frena:!0}],["rebobinar","Rebobinar","Volver atrás"],["sin\
tonizar","Sintonizar","Buscar emisora"]],noticias:[["noticias","Cortinilla","Empiezan las noticias"],["ultima-hora","Última hora","Una noticia urgente"],["titular","Titular","Entre una y otra"],["teletipo","Teletipo","S\
ala de redacción"],["hora","Hora exacta","Seis señales"],["cuenta","Cuenta regresiva","Del cinco al uno"],["atencion","Atención","Un anuncio"],["mensaje","Mensaje","Alguien escribió"]],concurso:[["correcto","¡Correct\
o!","Acertó"],["incorrecto","Incorrecto","Falló"],["tiempo","Tiempo","Diez segundos y campana"],["redoble","Redoble","Otro toque: platillo",{remate:"platillo",vuelta:[1,5.2]}],["remate","Remate","Después de un chiste"],
["tachan","¡Tachán!","Presentar a alguien"],["fanfarria","Fanfarria","Hay ganador"],["suspenso","Suspenso","Qué pasará"],["trompeta-triste","Trompeta triste","Casi, casi"],["bocina","Bocina","Fiesta"],["grillos","Gri\
llos","Nadie contesta"],["rayado","Disco rayado","¿Qué dijo?"]],publico:[["aplausos","Aplausos","Un templo lleno"],["ovacion","Ovación","Aplausos y gritos"],["risas","Risas","Todos se ríen"],["asombro","¡Oooh!","Aso\
mbro"],["ternura","¡Aaay!","Qué lindo"],["ninos","¡Bieeen!","Los niños celebran"]],iglesia:[["amen","¡Amén!","Toda la iglesia",{archivo:"amen-2"}],["gloria","¡Gloria a Dios!","Toda la iglesia",{archivo:"gloria-2"}],
["aleluya","¡Aleluya!","Toda la iglesia",{archivo:"aleluya-2"}],["clamor","Clamor","Todos oran a la vez"],["jubilo","Júbilo","La música del gozo"],["organo","Órgano","Detrás de una frase"],["coro","Coro","Voces del \
cielo"],["pandero","Pandero","Alegría"],["shofar","Shofar","Llamar a orar"],["campanas","Campanas","Llamar la atención"],["trueno","Trueno","Voz de Jehová"],["campanitas","Campanitas","Algo del cielo"],["acorde","Gran\
 acorde","Órgano de tubos"]],fondos:[["fondo-oracion","Oración","Suave, para orar",{vuelta:[.5,57.2434]}],["fondo-testimonio","Testimonio","Guitarra y piano",{vuelta:[.5,51.0207]}],["fondo-mensaje","Mensaje","Órgano de\
 fondo",{vuelta:[.5,56.9533]}],["fondo-reflexion","Lectura bíblica","Cuerdas y piano",{vuelta:[.5,72.5]}],["fondo-noticias","Noticias","Con ritmo",{vuelta:[.5,49.2016]}],["fondo-alegre","Alegre","Para conversar",{vuelta:[
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},Ur=[["platillo","Platillo","",{}]],oi=([e,a,n,E],c)=>Object.assign({id:e,
n:a,d:n,g:c},c==="fondos"?{fondo:!0}:{},E),yn=Object.keys(ni).flatMap(e=>ni[e].map(a=>oi(a,e))).concat(Ur.map(e=>oi(e,"")));var Jn='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',Hr='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',Wn=12,Fr=30*1048576,si=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${Jn}Favoritos</button>${tn.map(([a,n,E])=>`<button type="button" \
data-grupo="${a}" data-k="${E}" aria-pressed="false">${n}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${Jn}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${Hr}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function li(e){let{$:a,O:n,recordar:E,motor:c,movil:C}=e,
A=window.AF_SONIDOS||ii,l=null,p,d,i,m,L,b=!1,T="",z=!1,se=[],oe=null,X=0,R=new Map,W=new Map,le=new Set,O=new Map,v=new Set,j=()=>n.favs||ri,G=new Map(yn.map(g=>[g.id,g])),N=g=>G.get(g)||se.find(D=>D.id===g),de=(g,D,U)=>{
let ae=l.currentTime,fe=g.gain,ke=fe.value;fe.cancelScheduledValues(ae),fe.setValueAtTime(ke,ae),fe.linearRampToValueAtTime(D,ae+U)},ie=g=>Math.pow(g/80,1.5),ye=()=>ie(n.volSon==null?80:n.volSon),$e=()=>.55*ie(n.volFon==
null?80:n.volFon);function Be(g,D){l=g.ctx,p=g.G,L=D,d=p(ye()),i=p($e()),m=p(1),d.connect(L),i.connect(m),m.connect(L);let U=p(1);return d.connect(U),m.connect(U),U}let Ve=g=>new Promise((D,U)=>{let ae=l.decodeAudioData(
g,D,U);ae&&ae.then&&ae.then(D,U)});async function te(g){if(g.mio)return g.blob.arrayBuffer();let D=A+(g.archivo||g.id)+".mp3",U=null;try{U=await caches.open("af-sonidos");let fe=await U.match(D);if(fe)return fe.arrayBuffer()}catch{}
let ae=await fetch(D,{credentials:"omit"});if(!ae.ok)throw new Error(String(ae.status));return U&&U.put(D,ae.clone()).catch(()=>{}),ae.arrayBuffer()}function ue(g){if(R.has(g)){let ae=R.get(g);return R.delete(g),R.set(g,
ae),Promise.resolve(ae)}if(W.has(g))return W.get(g);let D=N(g),U=te(D).then(Ve).then(ae=>{W.delete(g),v.delete(g),R.set(g,ae);let fe=C?26:70;if(D.fondo)for(let ke of R.keys())ke!==g&&N(ke)&&N(ke).fondo&&!O.has(ke)&&R.delete(
ke);for(let ke of R.keys()){if(R.size<=fe)break;!O.has(ke)&&!j().includes(ke)&&R.delete(ke)}return ae},ae=>{throw W.delete(g),ae});return W.set(g,U),U}let xe=0;function ee(){if(!l||xe)return;let g=j().concat(Q().map(D=>D.
id),C?[]:yn.map(D=>D.id)).find(D=>{let U=N(D);return U&&!U.fondo&&!R.has(D)&&!v.has(D)});g&&(xe=1,ue(g).catch(()=>{v.add(g)}).then(()=>{xe=0,setTimeout(ee,30)}))}async function Pe(g){let D=N(g);if(D){if(c(),O.has(g)){D.remate&&
!O.get(g).cae?ce(g):ta(g);return}if(le.delete(g)){y(g);return}if(D.frena&&e.frenar&&!b&&e.frenar()){me(g,1.5);return}if(!R.has(g)){le.add(g),v.delete(g),y(g);let U=Date.now();try{await ue(g)}catch{let fe=le.delete(g);v.add(
g),y(g),fe&&$("«"+D.n+"» no se pudo bajar. Revisa tu internet y tócalo otra vez.","mal");return}if(!le.delete(g))return;if(Date.now()-U>(D.fondo?9e3:2500)){y(g),$("«"+D.n+"» ya está listo. Tócalo otra vez.");return}}
Ze(D,R.get(g)),D.remate&&ue(D.remate).catch(()=>{})}}function Ze(g,D){!b&&!g.fondo&&e.anota("sonido",{t:g.n,g:g.mio?"Los míos":(tn.find(ke=>ke[0]===g.g)||[])[1]});let U=l.createBufferSource(),ae=p(g.fondo?0:g.gana||1),fe={
n:U,g:ae,s:g,t:0};if(U.buffer=D,U.connect(ae),ae.connect(g.fondo?i:d),g.vuelta||g.fondo){let[ke,h]=g.vuelta||[0,D.duration];U.loop=!0,U.loopStart=ke,U.loopEnd=h}if(g.fondo){for(let[ke,h]of O)h.s.fondo&&ta(ke,1.4);b||(e.calla(),
n.ultFon=g.id,E()),de(ae,g.gana||1,.9),U.start(0,g.vuelta?g.vuelta[0]:0)}else U.start(),U.loop||(fe.t=setTimeout(()=>qe(g.id,fe),D.duration*1e3),fe.cola=setTimeout(()=>{fe.cae=!0,We()},Math.max(150,(D.duration-Math.min(1.2,
D.duration*.3))*1e3)));O.set(g.id,fe),fe.desde=Date.now(),fe.dura=U.loop?0:D.duration,We(),y(g.id),e.pintar()}let qe=(g,D)=>{if(O.get(g)===D){O.delete(g);try{D.g.disconnect()}catch{}We(),y(g),e.pintar()}};function ta(g,D){
let U=O.get(g);if(!U)return;clearTimeout(U.t),clearTimeout(U.cola);let ae=D||(U.s.fondo?1.6:.16);de(U.g,0,ae),O.delete(g),setTimeout(()=>{try{U.n.stop(),U.g.disconnect()}catch{}},ae*1e3+60),We(),y(g),e.pintar()}function ce(g){
let D=N(g).remate;ta(g,.12),ue(D).then(U=>Ze(Object.assign({},N(D),{id:g}),U)).catch(()=>{})}let Xe=g=>{le.clear();for(let D of[...O.keys()])ta(D,g);Ie()},We=()=>e.agachar(!b&&[...O.values()].some(g=>!g.s.fondo&&!g.cae));
function ea(g){if(!l)return;let D=(g?.42:1)*([...O.values()].some(U=>!U.s.fondo&&!U.cae)?.5:1);D!==oe&&(m.gain.setTargetAtTime(D,l.currentTime,oe==null||D<oe?.12:.6),oe=D)}let _=()=>{for(let g of O.values())if(g.s.fondo)
return g.s;return null},Ee=()=>N(n.ultFon)&&N(n.ultFon).fondo?n.ultFon:"fondo-oracion";async function Re(){if(!_()){let g=Ee(),D=await ue(g);_()||Ze(N(g),D)}return _()}let Ke=g=>{let D=_();D&&ta(D.id,g||1.6)};function Q(){
return T==="favoritos"?j().map(N).filter(Boolean):T==="mios"?se:yn.filter(g=>g.g===T)}let ve=g=>g.mio?"mio":(tn.find(D=>D[0]===g.g)||[])[2],he=g=>le.has(g.id)?"Cargando…":v.has(g.id)?"No se pudo bajar":O.has(g.id)&&g.remate&&
!O.get(g.id).cae?"Toca: platillo":O.has(g.id)&&g.fondo?"Sonando":g.d||"";function Ie(){let g=a("sonidos"),D=Q(),U=j();g.textContent="",g.dataset.elige=String(z),D.forEach((fe,ke)=>{let h=document.createElement("button"),
S=(o,w)=>{let P=document.createElement(o);return w&&(P.textContent=w),h.append(P),P};h.type="button",h.className="cb-pad",h.dataset.sonido=fe.id,h.dataset.k=ve(fe),fe.fondo&&(h.dataset.fondo=""),S("i"),S("b",fe.n),S("sma\
ll");let Se=S("em");if(Se.innerHTML=Jn,Se.hidden=!U.includes(fe.id)||T==="favoritos",T==="favoritos"&&!C&&ke<9&&!z&&S("kbd","⇧"+(ke+1)),h.onclick=()=>z?Ne(fe.id):Pe(fe.id),g.append(h),z&&fe.mio){let o=document.createElement(
"div");o.className="cb-mio",o.innerHTML='<input type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">\
Quitar</button>';let[w,P]=o.querySelectorAll("input");w.value=fe.n,P.checked=!!fe.fondo,w.onchange=()=>{fe.n=w.value.trim()||fe.n,Je(fe)},P.onchange=()=>{ta(fe.id),fe.fondo=P.checked,Je(fe)},o.lastChild.onclick=()=>pa(fe),
g.append(o)}y(fe.id)});let ae=T==="mios"&&!se.length?"Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":T==="fondos"?"Suenan sin parar y bajan solos cuando ha\
blas. Al poner una canción, el fondo se va.":z?"Toca los que quieras tener a mano. Hasta "+Wn+".":T==="favoritos"&&!D.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(s),x(ae),a("son-elige").
setAttribute("aria-pressed",String(z)),a("son-elige").lastChild.textContent=z?"Listo":T==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(fe=>fe.setAttribute("aria-press\
ed",String(fe.dataset.grupo===T)))}let Qe="",s=0,x=g=>{Qe=g;let D=a("son-nota");D.dataset.tono="",D.textContent=g,D.hidden=!g},$=(g,D)=>{let U=a("son-nota");U.hidden=!1,U.dataset.tono=D||"",U.textContent=g,clearTimeout(s),
s=setTimeout(()=>x(Qe),6e3)};function y(g){let D=a("sonidos").querySelector('[data-sonido="'+g+'"]'),U=N(g);if(!D||!U)return;let ae=O.get(g),fe=D.firstChild;if(D.setAttribute("aria-pressed",String(!!ae)),D.toggleAttribute(
"data-espera",le.has(g)),D.toggleAttribute("data-sigue",!!ae&&!ae.dura),D.querySelector("small").textContent=he(U),fe.style.transition="none",fe.style.transform="",ae&&ae.dura){let ke=(Date.now()-ae.desde)/1e3;fe.style.transform=
`scaleX(${Math.min(1,ke/ae.dura)})`,fe.offsetWidth,fe.style.transition="transform "+Math.max(0,ae.dura-ke)+"s linear",fe.style.transform="scaleX(1)"}}let me=(g,D)=>{let U=a("sonidos").querySelector('[data-sonido="'+g+'"]');
U&&(U.setAttribute("aria-pressed","true"),setTimeout(()=>y(g),D*1e3))},Me=g=>{T=g,n.grupoSon=g,E(),Ie(),ee()};function Ne(g){let D=j().slice(),U=D.indexOf(g);if(U>=0)D.splice(U,1);else if(D.length>=Wn){$("Ya tienes "+Wn+
". Quita uno para poner otro.","ojo");return}else D.push(g);n.favs=D,E();let ae=a("sonidos").scrollTop;Ie(),a("sonidos").scrollTop=ae}let ia=(g,D)=>new Promise((U,ae)=>{let fe=indexedDB.open("af-cabina",1);fe.onupgradeneeded=
()=>fe.result.createObjectStore("sonidos",{keyPath:"id"}),fe.onerror=()=>ae(fe.error),fe.onsuccess=()=>{let ke=fe.result,h=ke.transaction("sonidos",g),S=D(h.objectStore("sonidos"));h.oncomplete=()=>{ke.close(),U(S&&S.result)},
h.onabort=h.onerror=()=>{ke.close(),ae(h.error)}}}),Je=({id:g,n:D,d:U,fondo:ae,gana:fe,blob:ke,cuando:h})=>ia("readwrite",S=>S.put({id:g,n:D,d:U,fondo:ae,gana:fe,blob:ke,cuando:h,mio:!0})).catch(()=>$("No se pudo guardar\
 en este equipo.","mal"));async function pa(g){ta(g.id),se=se.filter(D=>D!==g),R.delete(g.id),n.favs&&(n.favs=n.favs.filter(D=>D!==g.id),E()),Ie(),await ia("readwrite",D=>D.delete(g.id)).catch(()=>{})}function r(g){let D=g.
getChannelData(0),U=g.numberOfChannels>1?g.getChannelData(1):D,ae=Math.round(g.sampleRate*.4),fe=0,ke=0;for(let h=0;h<D.length;h+=ae>>1){let S=0,Se=Math.min(D.length,h+ae);for(let o=h;o<Se;o++){let w=D[o],P=U[o];S+=w*w+P*
P;let H=Math.max(Math.abs(w),Math.abs(P));H>ke&&(ke=H)}fe=Math.max(fe,S/(2*ae))}return Math.min(6,.26/(Math.sqrt(fe)+1e-6),1.3/(ke+1e-6))}async function F(g){c();let D=0,U=null;for(let ae of g){if(ae.size>Fr){$("«"+ae.name+
"» pesa demasiado: hasta 30 MB.","mal");continue}$("Preparando «"+ae.name+"»…");try{let fe=await Ve(await ae.arrayBuffer()),ke="mio-"+Date.now().toString(36)+D,h=(ae.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").
replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);U={id:ke,n:h.charAt(0).toUpperCase()+h.slice(1),d:fe.duration<60?Math.max(1,Math.round(fe.duration))+" s":Math.round(fe.duration/60)+" min",fondo:fe.duration>45,gana:r(
fe),blob:ae,cuando:Date.now(),mio:!0},await Je(U),se.push(U),R.set(ke,fe),D++}catch{$("«"+ae.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}D&&(T="mios",n.grupoSon=T,E(),Ie(),pe(),$(D===1?"«"+
U.n+"» quedó en «Míos».":D+" sonidos quedaron en «Míos»."))}ia("readonly",g=>g.getAll()).then(g=>{se=(g||[]).sort((D,U)=>D.cuando-U.cuando),Ie()}).catch(()=>{});function pe(){let g=a("son-g"),D=g.querySelector("[\
aria-pressed=true]");D&&g.scrollTo({left:D.offsetLeft-g.offsetLeft-(g.clientWidth-D.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(g=>{g.onclick=()=>{Me(g.dataset.grupo),pe()}}),
a("son-elige").onclick=()=>{z=!z,Ie()},a("son-mas").querySelector("input").onchange=g=>{let D=[...g.target.files];g.target.value="",D.length&&F(D)},a("e-vol").value=n.volSon==null?80:n.volSon,a("e-vol").oninput=g=>{n.volSon=
Number(g.target.value),E(),l&&d.gain.setTargetAtTime(ye(),l.currentTime,.03)},a("e-fon").value=n.volFon==null?80:n.volFon,a("e-fon").oninput=g=>{n.volFon=Number(g.target.value),E(),l&&i.gain.setTargetAtTime($e(),l.currentTime,
.03)},T=["favoritos",...tn.map(g=>g[0])].includes(n.grupoSon)?n.grupoSon:"favoritos",Ie(),{conectar:Be,preparar:ee,tocar:Pe,parar:ta,pararTodo:Xe,pararFondo:Ke,nivelar:ea,fondo:_,acompana:Re,alistarFondo:()=>ue(Ee()).catch(
()=>{}),suenan:()=>b?0:O.size,largo:()=>[...O.values()].some(g=>!g.dura||g.dura>2.5),probar:g=>{b=g,Xe(.05)},favorito:g=>{let D=j()[g];D&&Pe(D)},_:()=>({vivos:[...O.keys()],hechos:R.size,pide:[...le],fallo:[...v],grupo:T,
favs:j(),mios:se.map(g=>({id:g.id,n:g.n,gana:g.gana,fondo:g.fondo})),fondo:(_()||{}).id||"",volumen:d?d.gain.value:0,baja:m?m.gain.value:1})}}var ui=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],$r=["Suave","Normal","Fuerte"],di=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${si(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${ui.map(([a,n,E])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${n}</b><small>${E}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${$r.map((a,n)=>`<button type="button" data-fuerza="${n}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,Gr=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,Yn=new WeakMap;async function ci(e){if(!Yn.has(e)){let a=URL.createObjectURL(new Blob([Gr],{type:"text/javas\
cript"}));Yn.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await Yn.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function Qr(e,a){let n=Math.
round(a*e.sampleRate),E=e.createBuffer(2,n,e.sampleRate);for(let c=0;c<2;c++){let C=E.getChannelData(c),A=0;for(let l=0;l<n;l++){let p=l/n,d=.5*Math.pow(1-p,1.5)+.05;A+=(Math.random()*2-1-A)*d,C[l]=A/Math.sqrt(d)*Math.pow(
10,-3*p)*Math.min(1,l/500)}}return E}function Wr(e){let a=e.sampleRate*3,n=e.createBuffer(1,a,e.sampleRate),E=n.getChannelData(0);for(let c=0;c<a;c++)E[c]=(Math.random()*2-1)*.1;for(let c=0;c<46;c++){let C=Math.floor(Math.
random()*(a-300)),A=Math.pow(Math.random(),3)*1.6+.25;for(let l=0;l<120;l++)E[C+l]+=(Math.random()*2-1)*A*Math.exp(-l/16)}return n}var Jr=e=>{let a=new Float32Array(1025);for(let n=0;n<1025;n++)a[n]=Math.tanh(e*(n/512-1))/
Math.tanh(e);return a};function Yr(e,a,n,E){let c=T=>{let z=e.createGain();return z.gain.value=T,z},C=c(1),A=c(1),l=[],p=(T,z,se,oe)=>{let X=e.createBiquadFilter();return X.type=T,X.frequency.value=z,se!=null&&(X.Q.value=
se),oe!=null&&(X.gain.value=oe),X},d=(...T)=>{T.reduce((z,se)=>(z.connect(se),se))},i=(T,z)=>{let se=e.createDynamicsCompressor();return se.threshold.value=T,se.knee.value=10,se.ratio.value=z,se.attack.value=.004,se.release.
value=.16,se},m=T=>{let z=e.createWaveShaper();return z.curve=Jr(T),z.oversample="2x",z},L=!1,b=.06;if(a==="locutor")d(C,p("lowshelf",160,null,[3,5,7][n]),p("peaking",390,1,[-2,-3,-4][n]),p("peaking",3300,.9,[2.5,4,5.5][n]),
p("highshelf",9500,null,[1,2,3][n]),i(-30,4),c([.8,.72,.64][n]),A);else if(a==="templo"){L=!0,b=3.2;let T=e.createDelay(.1),z=e.createConvolver();T.delayTime.value=.022,z.buffer=Qr(e,3),d(C,T,p("highpass",220),p("lowpass",
5200),z,c([.45,.85,1.5][n]),A)}else if(a==="eco"){L=!0,b=4;let T=e.createDelay(1),z=c([.3,.42,.55][n]),se=p("lowpass",3200),oe=p("highpass",240);T.delayTime.value=.33,d(C,se,oe,T,c([.34,.5,.68][n]),A),T.connect(z),z.connect(
se)}else if(a==="telefono")d(C,p("highpass",430),p("highpass",430),p("lowpass",3e3),p("lowpass",3e3),p("peaking",1700,1,5),i(-26,6),c([1.4,2.2,3.4][n]),m([1.2,2,3.2][n]),c([.66,.39,.26][n]),A);else if(a==="antigua"){let T=e.
createDelay(.05),z=e.createOscillator(),se=c(5e-4),oe=e.createBufferSource(),X=c([.1,.17,.28][n]),R=p("highpass",520);T.delayTime.value=.008,z.frequency.value=.9,z.connect(se),se.connect(T.delayTime),z.start(),oe.buffer=
Wr(e),oe.loop=!0,oe.start(),d(C,i(-28,5),c([1.8,2.8,4.4][n]),m([1.6,2.6,4][n]),T,R,p("highpass",520),p("lowpass",2500),p("lowpass",2500),p("peaking",1150,1.1,4),c([.56,.4,.31][n]),A),oe.connect(X),X.connect(R),l.push(z,oe)}else
a==="profunda"&&(E.parameters.get("r").value=[.87,.8,.73][n],d(C,E,p("lowshelf",170,null,3),p("peaking",2600,.8,3),c(.8),A),b=.08);return{e:C,s:A,seco:L,cola:b,quitar:()=>{l.forEach(T=>{try{T.stop()}catch{}});try{A.disconnect(),
a==="profunda"&&E.disconnect()}catch{}}}}function fi({anota:e,$:a,O:n,recordar:E,motor:c,pintar:C,yo:A,movil:l,mesa:p}){let d=null,i,m,L,b,T,z=!1,se=0,oe=!1,X={id:n.voz==="locutor"?"locutor":"natural",rama:null,grave:null},
R={id:"natural",rama:null,grave:null},W=()=>z?R:X,le=li({$:a,O:n,recordar:E,motor:c,movil:l,pintar:C,agachar:ee=>p().agachar(ee),frenar:()=>p().frenar(),calla:()=>p().hacerSitio(),anota:e}),O=(ee,Pe)=>a("p-voz").querySelectorAll(
ee).forEach(Pe),v=ee=>{let Pe=(n.fuerza||{})[ee];return Pe==null?1:Pe},j=(ee,Pe,Ze)=>{let qe=d.currentTime,ta=ee.gain,ce=ta.value;ta.cancelScheduledValues(qe),ta.setValueAtTime(ce,qe),ta.linearRampToValueAtTime(Pe,qe+Ze)};
function G(ee){d=ee.ctx,i=ee.G,m=i(1),X.seco=i(1),X.sale=i(1),L=i(1),b=i(1),T=i(1),R.seco=i(1),R.sale=i(0),m.connect(X.seco),X.seco.connect(X.sale),X.sale.connect(b),b.connect(T),R.seco.connect(R.sale),R.sale.connect(T),
L.connect(ee.maestro);let Pe=le.conectar(ee,L);return d.audioWorklet?ci(d).then(Ze=>{X.grave=Ze,X.id==="profunda"&&de(X)}).catch(N):N(),X.id!=="natural"&&de(X),{entra:m,sale:X.sale,oreja:T,sonidos:Pe}}let N=()=>{oe=!0,O(
"[data-voz=profunda]",ee=>{ee.hidden=!0}),W().id==="profunda"&&ie("natural")};function de(ee){if(!d)return;let Pe=ee.rama;if(ee.rama=null,Pe)try{j(Pe.e,0,.03),Pe.seco||j(Pe.s,0,.03),setTimeout(()=>{(!ee.rama||ee.rama.id!==
"profunda"||Pe.id!=="profunda")&&Pe.quitar();try{m.disconnect(Pe.e)}catch{}},Pe.cola*1e3+60)}catch{}if(ee.id!=="natural"&&(ee.id!=="profunda"||ee.grave)){if(Pe&&Pe.id==="profunda"&&ee.id==="profunda"){ee.rama=Pe,ee.grave.
parameters.get("r").value=[.87,.8,.73][v(ee.id)],j(Pe.e,1,.03),j(Pe.s,1,.03);return}ee.rama=Yr(d,ee.id,v(ee.id),ee.grave),ee.rama.id=ee.id,ee.rama.e.gain.value=0,m.connect(ee.rama.e),ee.rama.s.connect(ee.sale),j(ee.rama.
e,1,.03)}j(ee.seco,!ee.rama||ee.rama.seco?1:0,.03)}function ie(ee){let Pe=W();ee===Pe.id||ee==="profunda"&&oe||(Pe.id=ee,z||(n.voz=ee,E()),de(Pe),ue(),C())}function ye(ee){if(ee!==z){if(c(),clearTimeout(se),le.probar(ee),
z=ee,ee)R.id=X.id,m.connect(R.seco),!R.grave&&!oe&&ci(d).then(Pe=>{R.grave=Pe,z&&R.id==="profunda"&&de(R)}).catch(()=>{}),de(R),j(L,0,.01);else{R.id="natural",de(R);try{m.disconnect(R.seco)}catch{}se=setTimeout(()=>j(L,1,
.03),260)}j(R.sale,ee?1:0,.04),j(b,ee?0:1,.04),ue(),C()}}let $e=()=>{let ee=R.id;ye(!1),ie(ee)};function Be(ee,Pe){let Ze=0,qe=0,ta="",ce=!1,Xe=0,We=0;ee.addEventListener("pointerdown",_=>{_.button||(c(),ta=W().id,ce=!1,
qe=performance.now(),Xe=_.clientX,We=_.clientY,clearTimeout(Ze),Ze=setTimeout(()=>{ce=!0,ie(Pe)},_.pointerType==="mouse"?0:80))});let ea=_=>{if(!qe)return;clearTimeout(Ze);let Ee=performance.now()-qe>450;qe=0,_.type==="p\
ointercancel"?ce&&ie(ta):ie(Ee?ta:ta===Pe?"natural":Pe)};ee.addEventListener("pointermove",_=>{qe&&performance.now()-qe<350&&Math.hypot(_.clientX-Xe,_.clientY-We)>14&&ea({type:"pointercancel"})}),ee.addEventListener("poi\
nterup",ea),ee.addEventListener("pointercancel",ea),ee.addEventListener("contextmenu",_=>_.preventDefault()),ee.addEventListener("click",_=>{_.detail===0&&(c(),ie(W().id===Pe?"natural":Pe))})}let Ve="";function te(ee){if(ee){
if(Ve)return;Ve=W().id==="eco"?"natural":W().id,c(),ie("eco")}else Ve&&(ie(Ve),Ve="")}function ue(){let ee=A(),Pe=W();O("[data-voz]",_=>_.setAttribute("aria-pressed",String(_.dataset.voz===Pe.id))),a("fuerza").hidden=Pe.
id==="natural",O("[data-fuerza]",_=>_.setAttribute("aria-pressed",String(Number(_.dataset.fuerza)===v(Pe.id))));let Ze=a("e-prueba"),qe=a("e-sacar"),ta=z?ee.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en \
mis audífonos»":ee.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los oyentes, no",ce=ee.graba?"Ponerlo":"Sacar al aire",Xe=ce+": "+xe(R.id);Ze.hidden=!ee.aire,Ze.firstChild.checked=z,Ze.dataset.si=String(z),
a("p-efectos").dataset.prueba=a("p-voz").dataset.prueba=String(z),Ze.querySelector("small").textContent!==ta&&(Ze.querySelector("small").textContent=ta),qe.hidden=!z||R.id===X.id,qe.setAttribute("aria-label",Xe),qe.textContent!==
ce&&(qe.textContent=ce);let We="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(ee.aire||ee.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),ea=a("e-dice");ea.textContent!==We&&(ea.
textContent=We),a("e-probar").hidden=ee.aire||!ee.abierto}O("[data-voz]",ee=>{ee.dataset.voz==="natural"?ee.onclick=()=>ie("natural"):Be(ee,ee.dataset.voz)}),O("[data-fuerza]",ee=>{ee.onclick=()=>{n.fuerza=Object.assign(
{},n.fuerza,{[W().id]:Number(ee.dataset.fuerza)}),E(),de(W()),ue()}}),a("e-prueba").firstChild.onchange=ee=>ye(ee.target.checked),a("e-sacar").onclick=$e;function xe(ee){return(ui.find(Pe=>Pe[0]===ee)||[])[1]}return ue(),
{conectar:G,son:le,dejarPrueba:()=>{z&&ye(!1)},tecla:te,pintar:ue,voz:ie,activa:()=>X.id,nombre:()=>xe(X.id),quitar:()=>{ye(!1),ie("natural")},acabo:()=>{ye(!1),le.pararTodo(.3),X.id!=="locutor"&&ie("natural")},_:()=>({activa:W().
id,enAire:X.id,prueba:z,nivel:v(W().id),son:le._(),grave:!!X.grave,aire:L?L.gain.value:1})}}var Zr=[1875,2344,2812],Zn=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,Xr=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,pi=e=>new Promise(a=>setTimeout(a,e)),mi=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Kr(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),n=a?a[1]:e,E=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+n:(Zn.test(n)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(n)?"Parlantes":n)+(E?" · "+E:"")}function bi({$:e,O:a,recordar:n,motor:E,suave:c,hoja:C,cerrarHoja:A,avisar:l,pintar:p,abrirMic:d,yo:i}){let m=null,L=null,b=null,T=null,z=!1,se=!1,oe=!1,X="",R="",W="",le=0,O=[],v=()=>a.
volOido==null?100:a.volOido,j=(y,me)=>{y.textContent!==me&&(y.textContent=me)};function G(y){m=y.ctx,L=y.G(1),b=y.G(0),T=y.G(v()/100);let me=y.limitador();return y.voz.connect(b),b.connect(L),L.connect(me),me.connect(T),
T.connect(m.destination),$e(),L}function N(y){y=y.filter(Me=>Me.kind==="audiooutput"&&Me.label);let me=y.find(Me=>Me.deviceId==="default");O=y.filter(Me=>Me.deviceId&&!/^(default|communications)$/.test(Me.deviceId)).map(
Me=>({id:Me.deviceId,t:Me.label,n:Kr(Me.label),base:!!me&&me.label.endsWith(Me.label)})),$e()}let de=()=>O.find(y=>y.id===a.salida)||O.find(y=>y.base)||{id:"",t:"",n:""},ie=()=>O.length>1&&!!(m&&m.setSinkId),ye=()=>[a.salida||
""].concat(i().mics.map(y=>y.id),O.map(y=>y.id)).join("|");async function $e(){if(!m||!m.setSinkId)return;let y=O.some(me=>me.id===a.salida)?a.salida:"";if(m.sinkId!==y){try{await m.setSinkId(y)}catch{if(y)try{await m.setSinkId(
"")}catch{}}m.state!=="running"&&m.resume().catch(()=>{})}}let Be=y=>{y.setSinkId&&O.some(me=>me.id===a.salida)&&y.setSinkId(a.salida).catch(()=>{})};function Ve(y,me){let Me=(ia,Je)=>{let pa=document.createElement("opti\
on");pa.value=ia,pa.textContent=Je,y.appendChild(pa)},Ne=O.find(ia=>ia.base);Me("",Ne?Ne.n+" (la de este equipo)":"La de este equipo"),O.forEach(ia=>{ia!==Ne&&Me(ia.id,ia.n)}),y.value=O.some(ia=>ia.id===a.salida&&ia!==Ne)?
a.salida:"",y.onchange=async()=>{a.salida=y.value,n(),X="",z&&c(b,0,.005),await $e(),me()}}let te=()=>{let y=i().flujo,me=y&&y.getAudioTracks()[0].getSettings().echoCancellation;return!!me&&me!=="false"},ue=()=>se||z||!!a.
oirme&&!oe,xe=()=>{i().flujo&&a.modo!=="mesa"&&!te()&&!ue()&&d(!0)};async function ee(y){if(se||i().ocupado)return;if(z){a.oirme=!1,n(),Ze();return}a.oirme=!0,n(),se=!0,oe=!1,E(),p();let me="";try{if((!i().flujo||te())&&
!await d(!!i().flujo))return;me=i().fase==="lista"?await qe():X===ye()||Zn.test(de().t)?"bien":"aire"}finally{se=!1,p()}me==="bien"?Pe():me==="bocina"?(oe=!0,xe(),y?l("Eso suena por la bocina. Conecta tus audífonos para \
oírte."):ta("bocina")):me==="aire"?ta("aire"):y||l("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function Pe(){i().flujo&&(z=!0,oe=!1,X=ye(),Re=_=he=ve=0,ea.length=
0,c(b,1,.04),p(),setTimeout(p,1600))}function Ze(){z=!1,b&&c(b,0,.008),p(),i().fase==="lista"&&xe()}async function qe(){for(let pe=0;pe<12&&!i().senal;pe++)await pi(100);if(!i().senal)return"sordo";let y=i().crudo,me=new Float32Array(
y.frequencyBinCount),Me=m.sampleRate/y.fftSize,Ne=Zr.map(pe=>Math.round(pe/Me)),ia=m.currentTime+.14,Je=[];y.smoothingTimeConstant=0,Ne.forEach((pe,g)=>{let D=m.createOscillator(),U=m.createGain(),ae=ia+g*.17;D.frequency.
value=pe*Me,U.gain.setValueAtTime(0,ae),U.gain.linearRampToValueAtTime(.13,ae+.012),U.gain.setValueAtTime(.13,ae+.09),U.gain.exponentialRampToValueAtTime(4e-4,ae+.27),D.connect(U),U.connect(m.destination),D.start(ae),D.stop(
ae+.3)});for(let pe=performance.now()+1250;performance.now()<pe;await pi(15))y.getFloatFrequencyData(me),Je.push({t:m.currentTime,nota:Ne.map(g=>Math.max(me[g-1],me[g],me[g+1])),lado:Ne.map(g=>Math.max(me[g-5],me[g+5]))});
if(Je.length<20)return"sordo";let pa=pe=>pe.sort((g,D)=>g-D)[pe.length>>1],r=a.fuga&&a.fuga.con===ye()?Math.min(-40,a.fuga.db+8):-66,F=0;le=-99;for(let pe=0;pe<.6;pe+=.015){let g=Ne.map((D,U)=>{let ae=ia+U*.17+pe,fe=Je.filter(
S=>S.t>=ae+.02&&S.t<=ae+.1),ke=Je.filter(S=>S.t>=ae-.075&&S.t<=ae-.01);if(!fe.length||!ke.length)return 0;let h=pa(fe.map(S=>S.nota[U]));return h>r&&h-pa(fe.map(S=>S.lado[U]))>8&&h-pa(ke.map(S=>S.nota[U]))>8?h:0}).filter(
Boolean);g.length>F&&(F=g.length,le=Math.min(...g),W=F+" de 3, "+Math.round(le)+" dB, "+Math.round(pe*1e3)+" ms")}return F||(W="ninguno"),F>1?"bocina":"bien"}function ta(y){let me=()=>{A(),a.oirme=!1,n()},Me=()=>{A(),z&&
(z=!1,c(b,0,.008)),ee()},Ne=()=>{A(),oe=!1,te()?d(!0).then(Pe):Pe()},[ia,Je,pa]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitid\
o.</p><p><b>Conecta tus audífonos</b> y prueba otra vez.</p>",[["Ahora no",me],["Sí, son audífonos",()=>{a.fuga={con:ye(),db:Math.round(le)},n(),Ne()}],["Probar otra vez",Me,"fuerte"]]],aire:["¿Tienes puestos los audí\
fonos?",i().fase==="graba"?"<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{me(),
xe()}],["Sí, oírme",Ne,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</l\
i>'+(i().fase==="lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",i().fase==="lista"?[["Cerrar",A],["Probar",Me,"fuerte"]]:[["Entendido",A,"fuerte"]]]}[y];C(ia,Je+(ie()?'<label>Por dónde escucho<\
select id="cb-salida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),pa),e("salida")&&Ve(e("salida"),()=>{(y!=="aire"||Zn.test(de().t))&&Me()})}function ce(){
R||(R=ye()),z&&c(b,0,.005)}function Xe(){let y=R!==ye();if(R="",$e(),!y){z&&c(b,1,.05);return}let me=z;z=!1,X="",oe=!1,p(),i().fase==="lista"?a.oirme&&i().flujo&&setTimeout(()=>{!z&&a.oirme&&ee(!0)},700):me&&(l("Cambiaro\
n tus audífonos. Cuando los tengas puestos, toca «Oírme»."),oe=!0,xe())}let We=new Float32Array(512),ea=[],_=0,Ee=0,Re=0,Ke=0,Q=0,ve=0,he=0;function Ie(y){if(!z){ea.length=0;return}let me=i().crudo;me.smoothingTimeConstant=
0,me.getFloatFrequencyData(We);let Me=8,Ne=1e-12,ia=0;for(let r=8;r<420;r++)Ne+=Math.pow(10,We[r]/10),We[r]>We[Me]&&(Me=r);let Je=10*Math.log10(Ne);if(Re){if(y-Re>150&&(Q=Math.min(Q,Je)),y-Re<560)return;if(Re=0,ea.length=
0,_=-30,Q>Ke-10){ve=y+Math.min(9e4,4e3*Math.pow(3,he++)),c(b,1,.05);return}z=!1,oe=!0,X="",p(),l("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),xe();return}ea.push(Je),ea.length>12&&ea.shift(),
Ke=ea.reduce((r,F)=>r+F,0)/ea.length;for(let r=Me-2;r<=Me+2;r++)ia+=Math.pow(10,We[r]/10);_=We[Me]>-34&&ia>.8*Ne&&Math.abs(Me-Ee)<2?_+1:Math.min(_,0),Ee=Me;let pa=y>ve&&ea.length===12&&Ke>-42&&Math.max(...ea)-Math.min(...ea)<
8;(_>=4||pa)&&(pa||(Ke=Je),Re=y,Q=0,c(b,0,.004))}let Qe=()=>Xr.test(de().t)||!!m&&(m.baseLatency||0)+(m.outputLatency||0)>.15;function s(){let y=e("oirme"),me=i();y.setAttribute("aria-checked",String(z)),y.dataset.prueba=
String(se),j(y.querySelector("b"),se?"Un momento…":z?"Te estás oyendo":"Oírme en mis audífonos"),j(y.querySelector("small"),se?me.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":z?me.mudo?me.fase===
"graba"?"Solo tú: tu voz no se graba":"Solo tú: los oyentes no te escuchan":Qe()?"Sin cable te llega un poco tarde":me.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),
e("oidos-mas").hidden=!z&&v()===100,e("oido-no").hidden=!z}e("oirme").onclick=()=>ee(),e("oido-no").onclick=()=>ta("nada"),e("voido").value=v(),e("voido").oninput=y=>{a.volOido=Number(y.target.value),n(),T&&c(T,a.volOido/
100,.03)};let x=null,$=null;return{conectar:G,leer:N,por:Be,oye:()=>z,sinEco:ue,alternar:ee,antes:ce,cambio:Xe,vigilar:Ie,pintar:s,revisar:$e,abierto:()=>{a.oirme&&!z&&i().fase==="lista"&&ee(!0)},cerrado:()=>{z=!1,b&&c(b,
0,.008)},_:()=>{L&&!x&&(x=m.createAnalyser(),x.fftSize=2048,T.connect(x),$=new Float32Array(2048));let y=0;if(x){x.getFloatTimeDomainData($);for(let me of $)y=Math.max(y,Math.abs(me))}return{si:z,probando:se,bocina:oe,eco:te(),
oye:y,medida:W,sale:de().n,salidas:O.map(me=>me.n)}}}}function es(){let a=new DataView(new ArrayBuffer(160044)),n=(E,c)=>{for(let C=0;C<c.length;C++)a.setUint8(E+C,c.charCodeAt(C))};n(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),n(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),n(36,"data"),a.setUint32(40,8e4*2,!0);for(let E=0;E<8e4;E++)a.setInt16(44+E*2,Math.round(66*Math.sin(2*
Math.PI*20*E/8e3)),!0);return new Blob([a.buffer],{type:"audio/wav"})}function hi(e){let a=null,n=!1,E=null,c=0,C=0,A=0,l=null,p="",d=!1;function i(){if(!a){a=new Audio(URL.createObjectURL(es())),a.loop=!0,a.addEventListener(
"pause",()=>{n&&setTimeout(()=>{n&&a.paused&&a.play().catch(()=>{})},250)});try{a.load()}catch{}}}function m(){i(),T=null,z=!1,p="",n=!0,a.play().catch(()=>{}),X()}let L=()=>{p="";let N=navigator.mediaSession;if(N)try{N.
metadata=null,N.playbackState="none",["play","pause","nexttrack"].forEach(de=>N.setActionHandler(de,null))}catch{}};function b(){n=!1,a&&a.pause(),W(),l=null,d=!1,L()}let T=null,z=!1,se=0;function oe(N,de){if(n)return;let ie=navigator.
mediaSession;if(de){z&&a.pause(),T=null,z=!1,p="";return}if(!N){z?(z=!1,a.pause(),se=Date.now(),ie&&(ie.playbackState="paused")):T&&Date.now()-se>6e5&&(T=null,L());return}if(T=N,(!z||a.paused)&&(z=!0,i(),a.play().catch(()=>{})),
!ie)return;ie.playbackState="playing";let ye=N.t+"|"+N.a+"|"+!!N.otra;if(ye!==p){p=ye;try{ie.metadata=new MediaMetadata({title:N.t,artist:N.a||"Avivando el Fuego Radio",album:"Cabina · Avivando el Fuego",artwork:[{src:N.
foto||e.foto}]});let $e=()=>{T&&T.alterna(),setTimeout(e.otraVez,200)};ie.setActionHandler("play",$e),ie.setActionHandler("pause",$e),ie.setActionHandler("nexttrack",N.otra?()=>T&&T.otra&&T.otra():null)}catch{}}}function X(){
let N=navigator.mediaSession;if(!N||!n)return;let de=e.yo(),ie=de.pausa?"Grabación en pausa":de.graba?"Estás grabando":"Estás al aire",ye=de.pausa?"Toca para seguir":de.cancion?"Suena «"+de.cancion.t+"»":de.mudo?"Mi\
crófono cerrado":"Tu micrófono está abierto";if(ie+ye!==p){p=ie+ye;try{N.metadata=new MediaMetadata({title:ie,artist:ye,album:"Avivando el Fuego Radio",artwork:[{src:de.cancion&&de.cancion.art||e.foto}]}),N.playbackState=
"playing";let $e=()=>{e.yo().graba?e.pausar():e.mesa().alternar(),a.play().catch(()=>{})};N.setActionHandler("play",$e),N.setActionHandler("pause",$e),N.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function R(){
try{let N=URL.createObjectURL(new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),de=new Worker(N);de.onmessage=O,E=()=>{de.terminate(),URL.revokeObjectURL(N)}}catch{let de=setInterval(O,200);
E=()=>clearInterval(de)}}let W=()=>{E&&(E(),E=null)};function le(){let N=d&&e.son().fondo();l={en:Date.now(),nada:0,sinVoz:0,canciones:[],fondo:N?N.n:"",fondoEn:N?Date.now():0,cedida:!1},c=0,A=Date.now(),d=!1,E||R()}function O(){
let N=Date.now(),de=e.yo();if(!l||!de.aire){W();return}e.mirar(),X();let ie=Math.min(N-A,2e3);if(A=N,!de.mudo&&!de.voz&&(l.sinVoz+=ie),!(l.cedida||de.parado)){if(l.fondoEn&&de.habla>l.fondoEn&&(l.fondoEn=0,l.fondo="",e.son().
pararFondo(5)),de.suena||de.voz){c=0,l.fondoEn&&!de.voz&&!de.abierto&&e.son().fondo()&&N-l.fondoEn>(window.AF_RATO||18e4)&&(l.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}l.nada+=ie,c=c||N,N-c>(e.movil?100:1500)&&N>
C&&v(N,de.abierto||de.otra)}}function v(N,de){C=N+4e3,e.sinPrueba();let ie=!de&&l.canciones.length<40&&e.mesa().seguirla();if(ie){l.canciones[l.canciones.length-1]!==ie.t&&l.canciones.push(ie.t),C=N+1500;return}let ye=l;
e.son().acompana().then($e=>{l!==ye||!$e||(l.fondo=$e.n,l.fondoEn=l.fondoEn||Date.now())},()=>{l===ye&&!l.cedida&&e.yo().aire&&!e.yo().abierto&&(l.cedida=!0,e.ceder())})}function j(){W();let N=l;if(l=null,!N)return null;
if(N.cedida){let de=()=>{d=!!e.son().fondo(),e.retomar()};e.son().acompana().then(de,de)}else d=!!N.fondo&&!!e.son().fondo();return N}function G(){d&&(d=!1,e.son().pararFondo(5))}return{preparar:i,sostener:m,soltar:b,deAqui:oe,
sostiene:()=>z,rotular:X,sale:le,vuelve:j,habla:G,_:()=>({puesto:n,suena:!!a&&!a.paused,r:l,sueltaFondo:d,dicho:p,aqui:z})}}var Qa=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,nn=()=>navigator.standalone===!0||!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),as=location.
pathname.replace(/(\/dj).*$/,"$1"),ts="Cabina · Avivando el Fuego",vi=`
        <div class="cb-app" id="cb-app" hidden><button class="cb-suave" type="button" id="cb-app-poner">${Qa?"Dejar la Cabina en mi pantalla de inicio":"Poner la Cabina como aplicación"}</button>
        <p class="cb-nota">${Qa?"Un ícono para abrirla de un toque.":"Con su ícono y su propia ventana, como los demás programas."}</p></div>`,wn=(e,a)=>{let n=document.createElement(e);return Object.assign(n,a),document.
head.appendChild(n),n},ns=e=>new Promise(a=>{let n=new Image;n.onload=()=>a(!0),n.onerror=()=>a(!1),n.src=e,setTimeout(()=>a(!1),4e3)});function gi({$:e,WEB:a,hoja:n,cerrarHoja:E,avisar:c,alAire:C}){let A=()=>{e("app").hidden=
nn()};async function l(){let T=le=>a+"/icons/cabina/"+le,z=await ns(T("cabina-192.png")),se=(document.querySelector('link[rel="icon"][sizes="192x192"]')||{}).href;if(z&&(document.querySelectorAll('link[rel~="icon"], link\
[rel="apple-touch-icon"]').forEach(le=>le.remove()),wn("link",{rel:"icon",type:"image/png",href:T("cabina-192.png")}),wn("link",{rel:"apple-touch-icon",href:T("cabina-180.png")})),wn("meta",{name:"apple-mobile-web-app-ti\
tle",content:"Cabina"}),Qa||document.querySelector('link[rel="manifest"]'))return;let oe=(le,O,v)=>({src:le,sizes:O+"x"+O,type:"image/png",purpose:v||"any"}),X=location.origin+as,R=(document.querySelector('meta[name="the\
me-color"]')||{}).content||"#12061f",W=z?[oe(T("cabina-192.png"),192),oe(T("cabina-512.png"),512),oe(T("cabina-holgada-512.png"),512,"maskable")]:se?[oe(se,192)]:[];W.length&&wn("link",{rel:"manifest",href:"data:applicat\
ion/manifest+json,"+encodeURIComponent(JSON.stringify({id:X,start_url:X,scope:X,name:ts,short_name:"Cabina",description:"Para transmitir y grabar programas de la radio.",lang:"es",display:"standalone",background_color:R,
theme_color:R,categories:["music"],launch_handler:{client_mode:"focus-existing"},icons:W}))})}let p={iphone:["La Cabina en tu iPhone",`<ol class="cb-lista">${/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent)?"<li>Abre esta \
misma página en <b>Safari</b>.</li>":""}<li>Toca <b>Compartir</b> (si no lo ves, está en los tres puntos) y luego <b>Agregar a inicio</b>.</li><li>Si aparece «Abrir como app web», <b>apágalo</b>. Después toca <b>Agregar\
</b>.</li></ol><p>Así el ícono la abre en Safari, y ahí tu voz sigue saliendo cuando pasas a otra aplicación.</p>`],edge:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca los tres punt\
os.</li><li>Entra en <b>Más herramientas</b> y luego en <b>Aplicaciones</b>.</li><li>Toca la opción que empieza con <b>Instalar</b>.</li></ol>'],chrome:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a l\
a derecha, toca los tres puntos.</li><li>Entra en la opción que termina en <b>guardar y compartir</b>.</li><li>Toca la que empieza con <b>Instalar</b>.</li></ol>'],android:["La Cabina como aplicación",'<ol class="cb-li\
sta"><li>Arriba a la derecha, toca los tres puntos.</li><li>Toca <b>Agregar a la pantalla principal</b> y luego <b>Instalar</b>.</li></ol>'],otro:["La Cabina como aplicación","<p>Este navegador no la deja instalar. Ábre\
la en Edge o en Chrome y vuelve a tocar aquí.</p>"]};async function d(){let T=window.__afInstallPrompt;if(T&&!Qa){window.__afInstallPrompt=null;try{await T.prompt(),await T.userChoice}catch{}A();return}let z=navigator.userAgent,
se=Qa?"":"<p>Si ya la pusiste, ábrela con su ícono."+(/Android/.test(z)?"":" Si dice «Abrir en…» en vez de «Instalar», es por la aplicación de la radio: quítala, pon la Cabina y vuelve a ponerla.")+"</p>",[oe,X]=p[Qa?
"iphone":/Android/.test(z)?"android":/Edg\//.test(z)?"edge":/Chrome\//.test(z)?"chrome":"otro"];n(oe,X+(X.includes("<ol")?se:""),[["Entendido",E,"fuerte"]])}window.addEventListener("appinstalled",()=>{A(),c("La Cabina ya\
 está en tu equipo. Ábrela con su ícono.")});let i=0,m="Ya estás al aire",L=()=>Date.now()-i<15e3,b=()=>n(m,"<p>La Cabina está abierta y transmitiendo en otra ventana. Vuelve a esa para seguir.</p>",[["Entendido",E,
"fuerte"]]);if(window.BroadcastChannel){let T=new BroadcastChannel("af:cabina"),z=!1;T.onmessage=se=>{if(se.data==="quien")C()&&T.postMessage("yo");else if(se.data==="yo"){let oe=!L();i=Date.now(),oe&&!C()&&b()}else se.data===
"ya"&&(i=0,!e("hoja").hidden&&e("hoja-t").textContent===m&&E())},T.postMessage("quien"),setInterval(()=>{let se=C();(se||z)&&T.postMessage(se?"yo":"ya"),z=se},3e3)}return e("app-poner").onclick=d,A(),l(),{enOtra:L,avisarOtra:b}}var yi={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},Xn=["guion","mensajes","reportes"],Kn=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${yi[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,wi=()=>Kn("guion","Abriendo tu guion…"),Ei=()=>Kn("mensajes","Abr\
iendo los mensajes…"),Si=()=>Kn("reportes","Abriendo tus reportes…");function Ai(e){let{$:a}=e,n={guion:null,mensajes:null,reportes:null},E=!1,c=!1,C=0,A=0,l=0,p="",d=0,i={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function m(O){let v=n[O];if(v&&!v.fallo)return;let j=a("p-"+O),G=j.querySelector(".cb-marco-dice");v&&v.f.remove();let N=document.createElement("iframe"),de=n[O]={f:N,hola:!1,fallo:!1,t:0};N.title=yi[O],N.
allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",N.src=e.web+"/cabina/"+O+"?incrustado=cabina",G.hidden=!1,G.firstChild.textContent="Abriendo "+i[O]+"…",G.lastChild.hidden=!0;let ie=()=>{de.hola||n[O]!==
de||(de.fallo=!0,G.hidden=!1,G.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+i[O]+".",G.lastChild.hidden=!1)};de.t=setTimeout(()=>{de.cargo||ie()},15e3),N.onload=()=>{
fetch(N.src,{mode:"no-cors",credentials:"omit"}).then(()=>{de.cargo=!0,de.fallo=!1,G.hidden=!0,O==="mensajes"&&setTimeout(()=>{n[O]===de&&!de.hola&&(de.sinHola=!0,oe())},2500)},()=>{clearTimeout(de.t),ie()})},j.append(N)}
function L(O,v){m(O);let j=n[O];j.hola=j.cargo=!1,j.f.src=e.web+"/cabina/"+O+v+"?incrustado=cabina"}let b=(O,v)=>{let j=n[O];if(j&&(j.hola||v.tipo==="guarda"))try{j.f.contentWindow.postMessage(Object.assign({af:"cabina"},
v),e.web)}catch{}};window.addEventListener("message",O=>{if(O.origin!==e.web||!O.data)return;let v=O.data.af,j=n[v];if(!j||O.source!==j.f.contentWindow)return;let G=O.data;if(G.tipo==="hola")j.hola=!0,j.fallo=!1,clearTimeout(
j.t),a("p-"+v).querySelector(".cb-marco-dice").hidden=!0,b(v,{tipo:"hola"}),b(v,X()),b(v,{tipo:"visible",si:e.seVe(v)}),v==="mensajes"&&oe();else if(v==="mensajes"&&G.tipo==="guardado"){let N=T.get(G.id);if(!N)return;T.delete(
G.id),clearTimeout(N.t),G.ok?N.si(G.datos):N.no({motivo:G.motivo||"no"})}else v==="reportes"&&G.tipo==="pide"?e.trae(String(G.que||""),G.datos||{}).then(N=>b(v,{tipo:"trae",id:G.id,ok:!0,datos:N}),N=>b(v,{tipo:"trae",id:G.
id,ok:!1,motivo:N&&N.cerrada?"cerrada":N&&N.motivo||(navigator.onLine===!1?"red":"no")})):v==="guion"&&G.tipo==="voz"?(E=!!G.quiero,E&&b(v,{tipo:"voz",hablando:c})):v==="guion"&&G.tipo==="pantalla"?e.pantalla(!!G.completa):
v==="mensajes"&&G.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(G.cuantos)||0))):v==="mensajes"&&G.tipo==="ir"&&G.parte==="guion"&&(m("guion"),e.ver("guion"))}),Xn.forEach(O=>{a("p-"+O).querySelector("[data-\
otra-vez]").onclick=()=>m(O)});let T=new Map,z=0;function se(O,v,j){return m("mensajes"),new Promise((G,N)=>{let de=++z,ie={si:G,no:N,que:O,datos:v,ida:!1};T.set(de,ie),oe(),ie.t=setTimeout(()=>{T.delete(de);let ye=n.mensajes;
N({motivo:ye&&ye.cargo&&!ye.hola?"sesion":"red"})},j||25e3)})}function oe(){let O=n.mensajes;O&&(O.hola||O.sinHola)&&T.forEach((v,j)=>{v.ida||(v.ida=!0,b("mensajes",{tipo:"guarda",id:j,que:v.que,datos:v.datos}))})}let X=()=>Object.
assign({tipo:"estado"},e.yo());function R(){if(!n.guion&&!n.mensajes&&!n.reportes)return;let O=e.yo(),v=[O.alAire,O.desde,O.microfono,O.cancion].join("|"),j=Date.now();if(v===p&&!(O.cancion&&j-d>5e3))return;p=v,d=j;let G=X();
Xn.forEach(N=>b(N,G))}function W(O){if(!E)return;let v=Date.now();O?(C=C||v,A=v):c||(C=0);let j=c;!c&&C&&v-C>=150?c=!0:c&&v-A>=700&&(c=!1,C=0),(c!==j||c&&v-l>1e3)&&(l=v,b("guion",{tipo:"voz",hablando:c}))}function le(O){
for(let v of Xn){let j=O.includes(v),G=a("p-"+v);j&&m(v),G.dataset.si!==String(j)&&(G.dataset.si=String(j),G.setAttribute("aria-hidden",String(!j)),b(v,{tipo:"visible",si:j}))}}return{abrir:m,irA:L,mostrar:le,estado:R,voz:W,
correo:se,sesion:()=>{let O=n.mensajes;return!!(O&&O.hola)},_:()=>({guion:!!n.guion,mensajes:!!n.mensajes,reportes:!!(n.reportes&&n.reportes.hola),cartas:T.size,holaG:!!(n.guion&&n.guion.hola),holaM:!!(n.mensajes&&n.mensajes.
hola),habla:c,quiereVoz:E})}}function Ti(){let e=[],a=!1,n=0,E=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(c){e.push(c),E()},cerrar(c){let C=e.lastIndexOf(c);C<0||(e.splice(C,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let A=!1;try{A=history.state&&history.state.af}catch{}A&&(n++,setTimeout(()=>{n=0},700),history.back())},0))},atras(){if(n)return n--,!0;if(!e.length)return a=!1,!1;a=!1;let c=e.pop();return c()===!1&&e.push(c),e.length&&
E(),!0},hay:()=>e.length}}var Sn={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},st=(e,a)=>e==="ogg"?.02:Sn[e].cuadro/a;async function ao(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(ki(a,e))).supported)return a}catch{}return null}var ki=(e,a)=>({codec:Sn[e].codec,sampleRate:a,numberOfChannels:2,bitrate:Sn[e].
kbps*1e3});function to(e,a,n,E){let c=0,C=new AudioEncoder({error:E,output:(A,l)=>{let p=l&&l.decoderConfig&&l.decoderConfig.description,d=new Uint8Array(A.byteLength);A.copyTo(d),n(d,p?new Uint8Array(p.buffer?p.buffer.slice(
p.byteOffset,p.byteOffset+p.byteLength):p.slice(0)):null)}});return C.configure(ki(e,a)),{poner(A){let l=A.length/2,p=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:l,timestamp:Math.round(
c/a*1e6),data:A});c+=l,C.encode(p),p.close()},cola:()=>C.encodeQueueSize,turno:()=>new Promise(A=>{C.addEventListener("dequeue",A,{once:!0}),setTimeout(A,400)}),acabar:()=>C.flush().then(()=>{try{C.close()}catch{}}),cerrar:()=>{
try{C.close()}catch{}}}}function Mi(e){let a=Math.tan(Math.PI*1681.974450955533/e),n=.7071752369554196,E=Math.pow(10,3.999843853973347/20),c=Math.pow(E,.4996667741545416),C=1+a/n+a*a,A=[(E+c*a/n+a*a)/C,2*(a*a-E)/C,(E-c*a/
n+a*a)/C,2*(a*a-1)/C,(1-a/n+a*a)/C];a=Math.tan(Math.PI*38.13547087602444/e);let l=.5003270373238773,p=1+a/l+a*a,d=[1,-2,1,2*(a*a-1)/p,(1-a/l+a*a)/p],i=new Float64Array(4);return m=>{let L=A[0]*m+i[0];return i[0]=A[1]*m-A[3]*
L+i[1],i[1]=A[2]*m-A[4]*L,m=L,L=d[0]*m+i[2],i[2]=d[1]*m-d[3]*L+i[3],i[3]=d[2]*m-d[4]*L,L}}function no(e,a){let n=Mi(a),E=Mi(a),c=st(e,a)*a,C=0,A=0,l=0,p=c,d=0,i={pico:[],fuerza:[],ahora:0,poner(m){let L=m.length/2;for(let b=0;b<
L;b++){let T=m[b],z=m[L+b],se=Math.max(T<0?-T:T,z<0?-z:z);se>C&&(C=se);let oe=n(T),X=E(z);A+=oe*oe+X*X,l++,d++,d>=p&&(i.pico.push(os(C)),i.fuerza.push(A/l),i.ahora=C,C=A=l=0,p+=c)}}};return i}var os=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),oo=e=>e?(e-255)/3:-90;function io(e,a,n=0,E=e.length){let c=Math.max(1,Math.round(.4/a)),C=Math.max(1,Math.round(.1/a)),A=[],l=L=>-.691+10*Math.log10(L||1e-12);if(E-n<c){
let L=0;for(let b=n;b<E;b++)L+=e[b];return l(L/Math.max(1,E-n))}for(let L=n;L+c<=E;L+=C){let b=0;for(let T=0;T<c;T++)b+=e[L+T];A.push(b/c)}let p=L=>L.reduce((b,T)=>b+T,0)/L.length,d=A.filter(L=>l(L)>-70);if(!d.length)return-90;
let i=l(p(d))-10,m=d.filter(L=>l(L)>i);return l(p(m.length?m:d))}function ji(e,a){let n=0;for(let l of e)l>n&&(n=l);if(oo(n)<-50)return[0,e.length];let E=Math.max(117,n-114),c=l=>e[l]>E&&(e[l+1]>E||e[l-1]>E),C=0,A=e.length-
1;for(;C<A&&!c(C);)C++;for(;A>C&&!c(A);)A--;return[Math.max(0,C-Math.round(.12/a)),Math.min(e.length,A+1+Math.round(.35/a))]}function is(e,a){let n=Math.round(e*.005),E=1-Math.exp(-1/(e*.12)),c=new Float32Array(n),C=new Float32Array(
n),A=new Float32Array(n).fill(1),l=new Float32Array(n).fill(1),p=0,d=n,i=1,m=1,L=-1,b=0;return(T,z,se,oe,X,R)=>{for(let W=0;W<se;W++){let le=Math.max(Math.abs(T[W]),Math.abs(z[W])),O=le>a?a/le:1;if(l[p]=O,O<=m)m=O,L=b+n;else if(b>=
L){m=1;for(let j=0;j<n;j++)l[j]<m&&(m=l[j]);L=m<1?b+1:b+n}i=m<i?m:i+(m-i)*E,d+=i-A[p],A[p]=i;let v=d/n;oe[R+W]=c[p]*v,X[R+W]=C[p]*v,c[p]=T[W],C[p]=z[W],p=(p+1)%n,b++}}}async function qi({f:e,hz:a,desc:n,tramos:E,gana:c,cuadros:C,
alir:A,sigue:l}){e==="ogg"&&(a=48e3);let p=Math.round(st(e,a)*a),d=st(e,a)*1e6,i=Math.round(a*.005),m=Math.round(a*.008),L=is(a,.89),b={datos:[],tam:[],desc:n},T=[],z=0,se=0,oe=[],X=null,R=0,W=i,le=0,O=0,v=0;for(let[ie,ye]of E){
let $e=Math.min(ie,2);T.push({d:(z+$e)*p,h:(z+$e+ye-ie)*p}),z+=$e+ye-ie,se+=(ye-ie)*p}let j=ie=>{X=X||ie},G=to(e,a,(ie,ye)=>{b.tam.push(ie.length),oe.push(ie),ye&&(b.desc=ye),e==="m4a"&&oe.length>1500&&(b.datos.push(new Blob(
oe)),oe=[])},j),N=(ie,ye,$e)=>{let Be=new Float32Array($e),Ve=new Float32Array($e);L(ie,ye,$e,Be,Ve,0);let te=Math.min(W,$e),ue=Math.min($e-te,se-R);if(W-=te,ue<=0)return;let xe=new Float32Array(ue*2);xe.set(Be.subarray(
te,te+ue)),xe.set(Ve.subarray(te,te+ue),ue),R+=ue,G.poner(xe)},de=new AudioDecoder({error:j,output:ie=>{try{let ye=ie.numberOfFrames,$e=Math.round(ie.timestamp*a/1e6),Be=new Float32Array(ye),Ve=new Float32Array(ye);for(ie.
copyTo(Be,{planeIndex:0,format:"f32-planar"}),ie.copyTo(Ve,{planeIndex:ie.numberOfChannels>1?1:0,format:"f32-planar"});le<T.length&&T[le].h<=$e;)le++;for(let te=le;te<T.length&&T[te].d<$e+ye;te++){let ue=T[te],xe=Math.max(
0,ue.d-$e),ee=Math.min(ye,ue.h-$e),Pe=ue.h-ue.d;if(!(ee<=xe)){for(let Ze=xe;Ze<ee;Ze++){let qe=$e+Ze-ue.d,ta=qe<m||Pe-qe<=m?Math.min(1,(qe+1)/m,(Pe-qe)/m)*c:c;Be[Ze]*=ta,Ve[Ze]*=ta}N(Be.subarray(xe,ee),Ve.subarray(xe,ee),
ee-xe)}}}catch(ye){j(ye)}finally{ie.close()}}});de.configure({codec:Sn[e].codec,sampleRate:a,numberOfChannels:2,...n?{description:n}:{}});for(let[ie,ye]of E)for await(let $e of C(ie-Math.min(ie,2),ye)){if(X||l&&!l())break;
for(de.decode(new EncodedAudioChunk({type:"key",timestamp:Math.round(v*d),duration:Math.round(d),data:$e})),v++,de.decodeQueueSize>40&&await new Promise(Be=>{de.addEventListener("dequeue",Be,{once:!0}),setTimeout(Be,400)});G.
cola()>40&&!X;)await G.turno();A&&performance.now()-O>120&&(O=performance.now(),A(v/z),await new Promise(Be=>setTimeout(Be)))}if(!X)try{await de.flush()}catch(ie){j(ie)}try{de.close()}catch{}if(X||l&&!l())throw G.cerrar(),
X||new Error("parado");for(;R<se;)N(new Float32Array(1024),new Float32Array(1024),1024);if(await G.acabar(),X)throw X;return b.datos=b.datos.concat(oe),b}var dt=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),Li=e=>new TextEncoder().
encode(e),ut=(...e)=>Uint8Array.from(e),Bt=(...e)=>{let a=new Uint8Array(e.length*2),n=new DataView(a.buffer);return e.forEach((E,c)=>n.setUint16(c*2,E)),a},Ma=(...e)=>eo(e),eo=e=>{let a=new Uint8Array(e.length*4),n=new DataView(
a.buffer);for(let E=0;E<e.length;E++)n.setUint32(E*4,e[E]);return a},At=(...e)=>{let a=new Uint8Array(e.reduce((E,c)=>E+c.length,0)),n=0;for(let E of e)a.set(E,n),n+=E.length;return a},Aa=(e,...a)=>{let n=At(...a);return At(
Ma(n.length+8),dt(e),n)},Ci=[65536,0,0,0,65536,0,0,0,1073741824],En=48;function ro({hz:e,desc:a,tam:n,partes:E,d:c={}}){let C=n.length,A=C*1024/e,l=Math.round(A*1e3),p=n.reduce((W,le)=>W+le,0),d=Math.round(p*8/Math.max(A,
.1)),i=(W,le)=>At(ut(W,128,128,128,le.length),le),m=Aa("esds",Ma(0),i(3,At(Bt(1),ut(0),i(4,At(ut(64,21,0,0,0),Ma(Math.round(d*1.3),d),i(5,a))),i(6,ut(2))))),L=Math.ceil(C/En),b=C%En,T=[];L-(b?1:0)>0&&T.push(1,En,1),b&&T.
push(L,b,1);let z=(W,le)=>le?Aa(W,Aa("data",Ma(1,0),Li(le))):ut(),se=Aa("udta",Aa("meta",Ma(0),Aa("hdlr",Ma(0,0),dt("mdirappl"),Ma(0,0),ut(0)),Aa("ilst",z("©nam",c.titulo),z("©ART",c.artista),z("©alb",c.album),z("©day",
c.fecha)))),oe=W=>{let le=new Array(L),O=W;for(let v=0,j=0;v<L;v++){le[v]=O;for(let G=0;G<En&&j<C;G++)O+=n[j++]}return Aa("moov",Aa("mvhd",Ma(0,0,0,1e3,l,65536),Bt(256,0),Ma(0,0,...Ci,0,0,0,0,0,0,2)),Aa("trak",Aa("tkhd",
Ma(7,0,0,1,0,l,0,0),Bt(0,0,256,0),Ma(...Ci,0,0)),Aa("mdia",Aa("mdhd",Ma(0,0,0,e,C*1024),Bt(21956,0)),Aa("hdlr",Ma(0,0),dt("soun"),Ma(0,0,0),dt("Sonido\0")),Aa("minf",Aa("smhd",Ma(0,0)),Aa("dinf",Aa("dref",Ma(0,1),Aa("url\
 ",Ma(1)))),Aa("stbl",Aa("stsd",Ma(0,1),Aa("mp4a",ut(0,0,0,0,0,0),Bt(1),Ma(0,0),Bt(2,16,0,0),Ma(e*65536),m)),Aa("stts",Ma(0,1,C,1024)),Aa("stsc",Ma(0,T.length/3,...T)),Aa("stsz",Ma(0,0,C),eo(n)),Aa("stco",Ma(0,L),eo(le)))))),
se)},X=Aa("ftyp",dt("M4A "),Ma(0),dt("M4A mp42isom")),R=X.length+oe(0).length+8;return new Blob([X,oe(R),Ma(p+8),dt("mdat"),...E],{type:"audio/mp4"})}var rs=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let n=a<<
24;for(let E=0;E<8;E++)n=n&2147483648?n<<1^79764919:n<<1;e[a]=n>>>0}return e})();function so({hz:e,desc:a,cuadros:n,d:E={}}){let c=(Date.now()&2147483647)>>>0,C=[],A=0,l=(z,se,oe)=>{let X=[];for(let v of oe){let j=v.length;
for(;j>=255;)X.push(255),j-=255;X.push(j)}let R=new Uint8Array(27+X.length+oe.reduce((v,j)=>v+j.length,0)),W=new DataView(R.buffer);R.set(dt("OggS")),R[5]=z,W.setUint32(6,se>>>0,!0),W.setUint32(10,Math.floor(se/4294967296),
!0),W.setUint32(14,c,!0),W.setUint32(18,A++,!0),R[26]=X.length,R.set(X,27);let le=27+X.length;for(let v of oe)R.set(v,le),le+=v.length;let O=0;for(let v=0;v<R.length;v++)O=(O<<8^rs[(O>>>24^R[v])&255])>>>0;W.setUint32(22,
O,!0),C.push(R)},p=z=>ut(z&255,z>>8&255,z>>16&255,z>>24&255),d=a&&a.length>=19?a[10]|a[11]<<8:312,i=z=>{let se=Li(z);return At(p(se.length),se)},m=[["TITLE",E.titulo],["ARTIST",E.artista],["ALBUM",E.album],["DATE",E.fecha]].
filter(z=>z[1]).map(z=>i(z[0]+"="+z[1]));l(2,0,[At(dt("OpusHead"),ut(1,2,d&255,d>>8),p(e),ut(0,0,0))]),l(0,0,[At(dt("OpusTags"),i("Cabina"),p(m.length),...m)]);let L=[],b=0,T=0;return n.forEach((z,se)=>{let oe=Math.floor(
z.length/255)+1;(b+oe>250||L.length>=50)&&(l(0,T*960,L),L=[],b=0),L.push(z),b+=oe,T++,se===n.length-1&&l(4,T*960,L)}),new Blob(C,{type:"audio/ogg"})}var ss=3,zi=90,ls=3*3600,cs=-14,us=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,Di=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,Pi=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,_i='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',Oi=e=>`
  <div class="cb-hoja cb-grande cb-ficha" id="cb-ficha" hidden role="dialog" aria-modal="true" aria-labelledby="cb-f-t"><div class="cb-papel">
    <div class="cb-bib-alto"><h2 id="cb-f-t">Tu grabación</h2><button type="button" class="cb-redondo" id="cb-f-x" aria-label="Cerrar">${e.quitar}</button></div>
    <div class="cb-f-cuerpo" id="cb-f-cuerpo">
      <div class="cb-onda" id="cb-f-onda"><canvas id="cb-f-pinta" aria-hidden="true"></canvas><i id="cb-f-aqui"></i>
        <button type="button" class="cb-tope" id="cb-f-de" role="slider" aria-label="Dónde empieza"></button><button type="button" class="cb-tope" id="cb-f-a" role="slider" aria-label="Dónde termina"></button></div>
      <div class="cb-f-toca"><button type="button" class="cb-redondo" id="cb-f-oye" aria-label="Oír la grabación">${e.play}</button><p><b id="cb-f-va">0:00</b><small id="cb-f-dura"></small></p><button type="button" cla\
ss="cb-suave" id="cb-f-desde">Que empiece aquí</button><button type="button" class="cb-suave" id="cb-f-hasta">Que termine aquí</button></div>
      <div class="cb-dos" role="group" aria-label="Qué es"><button type="button" data-tipo="jingle">Jingle<small>Corto, entre canciones</small></button><button type="button" data-tipo="programa">Programa<small>Para poner\
 a una hora</small></button></div>
      <label>Nombre<input id="cb-f-nombre" type="text" maxlength="80" autocomplete="off"></label>
      <div id="cb-f-jingle"><label class="cb-si"><input id="cb-f-suena" type="checkbox"><span>Que suene en la radio, entre canciones</span></label><label class="cb-si"><input id="cb-f-mano" type="checkbox"><span>Tenerlo \
a mano en mis separadores</span></label></div>
      <label class="cb-si"><input id="cb-f-silen" type="checkbox"><span>Quitar el silencio del principio y del final</span></label>
      <label class="cb-si"><input id="cb-f-pareja" type="checkbox"><span>Dejar el volumen parejo con lo demás de la radio</span></label>
      <div class="cb-f-otros"><button type="button" class="cb-enlace" id="cb-f-baja">Descargar</button><button type="button" class="cb-enlace" id="cb-f-otra">Grabar otra vez</button><button type="button" class="cb-enlace\
" id="cb-f-borra">Borrar</button></div>
    </div>
    <div class="cb-f-pie"><p id="cb-f-dice" role="status" hidden></p><i class="cb-progreso" id="cb-f-prog" hidden><b></b></i><div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-f-guarda">Guardar en la \
radio</button></div></div>
  </div></div>`;function ds(){let e={piezas:new Map,trozos:new Map},a=null,n=!1,E=()=>a||(a=new Promise((A,l)=>{let p=indexedDB.open("af-grabaciones",1);p.onerror=()=>l(p.error),p.onblocked=()=>l(new Error("ocupada")),p.
onupgradeneeded=()=>{p.result.createObjectStore("piezas",{keyPath:"id"}),p.result.createObjectStore("trozos",{keyPath:["id","k"]})},p.onsuccess=()=>{let d=p.result;d.onclose=()=>{a=null},d.onversionchange=()=>{d.close(),
a=null},A(d)}}).catch(A=>{throw a=null,A})),c=async(A,l,p)=>{let d=await E();return new Promise((i,m)=>{let L=d.transaction(A,l),b=p(L);L.oncomplete=()=>i(b&&b.result),L.onabort=L.onerror=()=>m(L.error||new Error("no se \
guardó"))})},C=A=>IDBKeyRange.bound([A,0],[A,1e9]);return{sinDisco:()=>n,pieza:A=>(n?Promise.resolve(e.piezas.set(A.id,A)):c(["piezas"],"readwrite",l=>l.objectStore("piezas").put(A))).catch(l=>{throw n=!0,e.piezas.set(A.
id,A),l}),trozo:(A,l)=>n?(e.trozos.set(A.id+":"+A.k,A),Promise.resolve()):c(["piezas","trozos"],"readwrite",p=>(p.objectStore("trozos").put(A),p.objectStore("piezas").put(l))),enMemoria(A){e.trozos.set(A.id+":"+A.k,A)},async piezas(){
let A=[];try{A=await c(["piezas"],"readonly",l=>l.objectStore("piezas").getAll())}catch{}return A.filter(l=>!e.piezas.has(l.id)).concat([...e.piezas.values()])},async trozos(A){let l=[];try{l=await c(["trozos"],"readonly",
d=>d.objectStore("trozos").getAll(C(A)))}catch{}let p=[...e.trozos.values()].filter(d=>d.id===A&&!l.some(i=>i.k===d.k));return l.concat(p).sort((d,i)=>d.k-i.k)},async borrar(A){e.piezas.delete(A),[...e.trozos.keys()].forEach(
l=>{l.indexOf(A+":")===0&&e.trozos.delete(l)});try{await c(["piezas","trozos"],"readwrite",l=>(l.objectStore("trozos").delete(C(A)),l.objectStore("piezas").delete(A)))}catch{}}}}var on=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),n=Math.floor(e/60)%60;return(a?a+":"+String(n).padStart(2,"0"):n)+":"+String(e%60).padStart(2,"0")},rn=e=>e.reduce((a,[n,E])=>a+E-n,0);function lo(e,a,n){let E=[],c=0;for(let[C,A]of e){let l=Math.max(a-c,0),
p=Math.min(n-c,A-C);p>l&&E.push([C+l,C+p]),c+=A-C}return E}var xi=e=>e.reduce((a,[n,E])=>{let c=a[a.length-1];return E>n&&(c&&c[1]===n?c[1]=E:a.push([n,E])),a},[]);function Ri(e){let{$:a,I:n,O:E,recordar:c}=e,C=ds(),A=(r,F)=>{
r.textContent!==F&&(r.textContent=F)},l=null,p="vivo",d=null,i=[],m=new WeakSet,L=!1;async function b(){if(!(L||l)){L=!0;try{await T()}finally{L=!1}}}async function T(){e.faltar("");let r=await z();if(!r)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let F=e.yo();if(!F.flujo&&!F.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?se(r):e.esperarVoz(
()=>se(r))}async function z(){let r=e.motor(),F=await ao(r.sampleRate);if(F)return{ctx:r,f:F,hz:r.sampleRate};let pe=await ao(48e3);if(!pe)return null;try{return d=d||new AudioContext({sampleRate:48e3}),{ctx:d,f:pe,hz:48e3,
puente:!0}}catch{return null}}function se(r){let F=3,pe=0;e.mesa().cerrar();let g=()=>{clearTimeout(pe),e.pronto(!1),e.cerrarHoja()},D=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cu\
enta">3</p><p>Esto <b>no sale al aire</b>. '+(D?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(D?[["Abri\
r mi micrófono",()=>{g(),e.habla(),b()}]]:[]).concat([["Todavía no",g]]));let U=()=>{if(a("hoja").hidden){e.pronto(!1);return}let ae=a("cuenta");ae&&(ae.textContent=F),F-- >0?pe=setTimeout(U,1e3):(g(),oe(r))};U()}async function oe({
ctx:r,f:F,hz:pe,puente:g}){let D=new Date;e.faltar(""),e.motor(),g&&r.resume().catch(()=>{});try{if(!m.has(r)){let ae=URL.createObjectURL(new Blob([us],{type:"text/javascript"}));await r.audioWorklet.addModule(ae),URL.revokeObjectURL(
ae),m.add(r)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let U=l={p:{id:"g"+D.getTime().toString(36),creada:D.getTime(),late:Date.now(),estado:"grab\
a",f:F,hz:pe,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};U.mide=no(F,pe),U.cada=Math.round(ss/st(F,pe)),R(U),U.nodo=
new AudioWorkletNode(r,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),U.nodo.port.onmessage=ae=>{if(ae.data==="fin"){U.fin&&U.fin();return}if(!U.
cerrado){U.mide.poner(ae.data);try{U.com.poner(ae.data)}catch(fe){W(U,fe)}}},U.nada=r.createGain(),U.nada.gain.value=0,U.de=g?r.createMediaStreamSource(e.chorro()):e.nodo(),U.de.connect(U.nodo),U.nodo.connect(U.nada),U.nada.
connect(r.destination),e.fase("graba"),U.nodo.port.postMessage(1),e.atras.abrir(X),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),C.pieza(U.p).catch(()=>le(U)),e.despierta(),e.pintar()}
let X=()=>(ie(),!1),R=r=>{r.com=to(r.p.f,r.p.hz,(F,pe)=>{pe&&!r.p.desc&&(r.p.desc=pe),r.tam.push(F.length),r.buf.push(F),r.buf.length>=r.cada&&O(r)},F=>W(r,F))};function W(r,F){r.mal||l!==r||(r.mal=String(F&&F.message||F),
j().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function le(r){r.avisado||(r.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigue,\
 pero no cierres la página hasta guardarla en la radio."))}function O(r){let F=r.buf.length;if(!F)return r.cola;for(;r.mide.pico.length<r.van+F;)r.mide.pico.push(0),r.mide.fuerza.push(0);let pe=r.van,g={id:r.p.id,k:r.k++,
d:pe,b:new Blob(r.buf),tam:Uint16Array.from(r.tam.slice(pe,pe+F)),pico:Uint8Array.from(r.mide.pico.slice(pe,pe+F)),fuerza:Float32Array.from(r.mide.fuerza.slice(pe,pe+F))};r.buf=[],r.van+=F,r.p.n=r.van,r.p.late=Date.now(),
r.lista||(r.p.tramos[r.p.tramos.length-1][1]=r.van);let D=Object.assign({},r.p,{tramos:r.p.tramos.map(U=>U.slice())});return r.cola=r.cola.then(()=>C.trozo(g,D)).catch(()=>{C.enMemoria(g),le(r)}),r.cola}let v=()=>{if(!l)
return 0;let r=l.p.tramos,F=l.pausa?0:l.mide.pico.length-r[r.length-1][1];return(rn(r)+Math.max(0,F))*st(l.p.f,l.p.hz)};async function j(){let r=l;if(r){if(r.pausa){for(;l===r&&!r.lista;)await new Promise(F=>setTimeout(F,
40));return}r.pausa=!0,r.cancion=!!e.mesa().cancion(),r.cancion&&e.mesa().alternar(),e.pintar(),Je(),await new Promise(F=>{r.fin=F,r.nodo.port.postMessage(0),setTimeout(F,400)}),r.fin=null,r.cerrado=!0;try{await r.com.acabar()}catch{}
r.mide.pico.length=r.mide.fuerza.length=Math.min(r.mide.pico.length,r.tam.length),O(r),r.p.tramos[r.p.tramos.length-1][1]=r.van,r.p.tramos=xi(r.p.tramos),r.p.tramos.length||(r.p.tramos=[[0,0]]),r.quitado=[],await r.cola,
r.lista=!0,Je(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}async function G(){let r=l;if(!r||!r.pausa||!r.lista)return;ue(),e.faltar("");let F=e.yo();if(!F.mudo&&(!F.flujo||Date.now()-
F.conSenal>1500)&&!await e.abrirMic(!0))return l!==r?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(l!==r)return;let pe=r.tam.
length,g=r.mide=no(r.p.f,r.p.hz);g.pico=new Array(pe).fill(0),g.fuerza=new Array(pe).fill(0),R(r),r.p.tramos.push([pe,pe]),r.pausa=r.lista=r.cerrado=!1,r.mal="",r.quitado=[],e.motor(),r.nodo.port.postMessage(1),r.cancion&&
!e.mesa().cancion()&&e.mesa().alternar(),r.cancion=!1,e.despierta(),e.pintar(),Je()}function N(r){let F=l;if(!F||!F.lista)return;ue();let pe=Math.round(r/st(F.p.f,F.p.hz)),g=F.p.tramos,D=rn(g);F.quitado.push(g),F.p.tramos=
lo(g,0,Math.max(0,D-pe)),F.p.tramos.length||(F.p.tramos=[[0,0]]),C.pieza(Object.assign({},F.p)).catch(()=>{}),Je(),e.pintar()}function de(){let r=l;!r||!r.quitado.length||(ue(),r.p.tramos=r.quitado.pop(),C.pieza(Object.assign(
{},r.p)).catch(()=>{}),Je(),e.pintar())}async function ie(){let r=l;if(!r||(await j(),l!==r))return;let F=v();if(F>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${on(F)}</b>. Ya está guardada en este equipo.</p>`,
[["Seguir grabando",()=>{e.cerrarHoja(),G()}],["Sí, terminar",()=>{e.cerrarHoja(),ye(r)},"fuerte"]]);return}ye(r)}async function ye(r){ue(),l=null,e.atras.cerrar(X);try{r.de.disconnect(r.nodo),r.nodo.disconnect(),r.nada.
disconnect()}catch{}r.com.cerrar();let F=rn(r.p.tramos)*st(r.p.f,r.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),Je(),F<.5){await C.borrar(r.p.id),e.contarle("No quedó nada grabado.");
return}r.p.estado="lista",r.p.tipo=F<=zi?"jingle":"programa",await C.pieza(r.p).catch(()=>{}),await Ne(),Ke(r.p)}function $e(){!l||l.pausa||e.sigueFuera()||(l.sola=!0,j())}function Be(){!l||!l.sola||(l.sola=!1,e.contarle(
l.corto?"Otra aplicación usó el sonido y la grabación quedó en pausa. Lo que dijiste después no se grabó: toca «Seguir grabando».":"La grabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando\
».",!0),l.corto=!1)}function Ve(){!l||l.pausa||(l.sola=l.corto=document.hidden,j(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo y toca «Seguir grabando»."))}
let te=null;function ue(){let r=te;if(r){te=null,clearInterval(r.t),r.a.pause();try{r.g.disconnect(),r.l.disconnect()}catch{}URL.revokeObjectURL(r.u),Je()}}function xe(r,F,pe,g,D){ue();let U=e.motor(),ae=new Audio(URL.createObjectURL(
r)),fe=U.createGain(),ke=U.createDynamicsCompressor();ke.threshold.value=-2,ke.knee.value=0,ke.ratio.value=20,ke.attack.value=.002,ke.release.value=.1,fe.gain.value=Math.pow(10,(g||0)/20),U.createMediaElementSource(ae).connect(
fe),fe.connect(ke),ke.connect(e.casa());let h=te={a:ae,g:fe,l:ke,u:ae.src,t:0},S=()=>{te===h&&(ue(),D&&D(null))};return ae.onended=ae.onerror=S,ae.onloadedmetadata=()=>{F>0&&(ae.currentTime=F)},h.t=setInterval(()=>{te===
h&&(ae.currentTime>=pe-.02&&ae.currentTime>F?S():D&&D(ae.currentTime))},40),ae.play().catch(S),Je(),h}async function ee(r){let F=await C.trozos(r.id);if(!F.length&&r.n>0&&(await new Promise(w=>setTimeout(w,400)),F=await C.
trozos(r.id),!F.length))throw new Error("no se pudo leer");let pe=[],g=[],D=[],U=[];for(let w of F){U.push(pe.length);for(let P=0;P<w.tam.length;P++)pe.push(w.tam[P]),g.push(w.pico[P]),D.push(w.fuerza[P])}let ae=xi(r.tramos.
map(([w,P])=>[Math.min(w,pe.length),Math.min(P,pe.length)]));!ae.length&&pe.length&&(ae=r.tramos=[[0,pe.length]]);let fe=w=>[].concat(...ae.map(([P,H])=>w.slice(P,H))),ke=-1,h=null,S=null;async function*Se(w,P){let H=Math.
max(0,U.findIndex((K,Z)=>w<(Z+1<U.length?U[Z+1]:pe.length)));for(let K=w;K<P;K++){for(;H+1<U.length&&K>=U[H+1];)H++;if(ke!==H){h=new Uint8Array(await F[H].b.arrayBuffer()),S=[0];for(let V of F[H].tam)S.push(S[S.length-1]+
V);ke=H}let Z=K-U[H];yield h.subarray(S[Z],S[Z+1])}}function o(w){let P=[];for(let[H,K]of w)F.forEach((Z,V)=>{let J=Math.max(H,U[V]),ge=Math.min(K,U[V]+Z.tam.length);if(ge<=J)return;let je=0,Te=0;for(let _e=0;_e<ge-U[V];_e++)
_e<J-U[V]&&(je+=Z.tam[_e]),Te+=Z.tam[_e];P.push(Z.b.slice(je,Te))});return P}return{p:r,tam:pe,tramos:ae,pico:fe(g),fuerza:fe(D),cuadros:Se,partes:o,seg:st(r.f,r.hz)}}let Pe=r=>({titulo:r.titulo||ta(r),artista:r.tipo==="\
programa"&&E.habla||"Avivando el Fuego Radio",album:r.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(r.creada-new Date(r.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function Ze(r,F,pe){let{f:g,
hz:D,desc:U}=r.p;if(g==="m4a")return ro({hz:D,desc:U,tam:[].concat(...F.map(([fe,ke])=>r.tam.slice(fe,ke))),partes:r.partes(F),d:pe});let ae=[];for(let[fe,ke]of F)for await(let h of r.cuadros(fe,ke))ae.push(h.slice());return so(
{hz:D,desc:U,cuadros:ae,d:pe})}async function qe(r,F,pe,g,D){let U=lo(r.tramos,F,pe),ae=Pe(r.p),{f:fe,hz:ke,desc:h}=r.p;if(Math.abs(g)<1.2)return Ze(r,U,ae);let S=await qi({f:fe,hz:ke,desc:h,tramos:U,gana:Math.pow(10,g/20),
cuadros:r.cuadros,alir:D});return fe==="m4a"?ro({hz:ke,desc:S.desc||h,tam:S.tam,partes:S.datos,d:ae}):so({hz:ke,desc:S.desc||h,cuadros:S.datos,d:ae})}let ta=r=>{let F=new Date(r.creada),pe=F.toLocaleDateString("es-US",{day:"\
numeric",month:"long"});return r.tipo==="jingle"?"Jingle del "+pe+", "+F.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):E.titulo&&E.titulo.trim()||"Programa del "+pe},ce=null,Xe=0,We=0,
ea=0,_=new Map,Ee=null,Re=0;a("ficha").addEventListener("click",r=>{Date.now()-Re<450&&(Re=Date.now(),r.stopPropagation(),r.preventDefault())},!0);async function Ke(r){r.tipo||(r.tipo=rn(r.tramos)*st(r.f,r.hz)<=zi?"jingl\
e":"programa");let F;try{F=await ee(r)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(ce=F,Ee=null,!ce.pico.length){ce=null,e.contarle(
"Esa grabación está vacía."),await C.borrar(r.id),Ne();return}r.silencio==null&&(r.silencio=!0),r.pareja==null&&(r.pareja=!0),r.mano==null&&(r.mano=!0),ea=0,r.corte?[Xe,We]=r.corte:Q(),a("f-nombre").value=r.titulo||ta(
r),a("ficha").hidden=!1,Re=Date.now(),e.tapar(!0),e.atras.abrir(he),a("f-cuerpo").scrollTop=0,Ie(),requestAnimationFrame(Qe),a("f-x").focus({preventScroll:!0})}let Q=()=>{[Xe,We]=ce.p.silencio?ji(ce.pico,ce.seg):[0,ce.pico.
length]},ve=()=>{if(!ce.p.pareja)return 0;let r=io(ce.fuerza,ce.seg,Xe,We);return r<-60?0:Math.max(-12,Math.min(18,cs-r))};function he(){if(!a("ficha").hidden){if(ue(),ce){ce.p.titulo=a("f-nombre").value.trim();let r=_.get(
ce.p.id);(!r||r.mal)&&C.pieza(ce.p).catch(()=>{})}ce=null,Ee=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(he)}}function Ie(){if(!ce)return;let r=ce.p,F=_.get(r.id),pe=(We-Xe)*ce.seg;A(a("f-dura")," de "+on(pe)),A(
a("f-va"),on(Math.max(0,ea-Xe)*ce.seg)),a("f-silen").checked=r.silencio,a("f-pareja").checked=r.pareja,a("f-suena").checked=!!r.suena,a("f-mano").checked=!!r.mano,a("f-jingle").hidden=r.tipo!=="jingle",a("f-mano").parentNode.
hidden=!e.mesa().hayHueco(),a("ficha").querySelectorAll("[data-tipo]").forEach(fe=>fe.setAttribute("aria-pressed",String(fe.dataset.tipo===r.tipo))),a("f-oye").innerHTML=te?n.pausa:n.play;let g=ce.pico.length;[["f-de",Xe],
["f-a",We]].forEach(([fe,ke])=>{let h=a(fe);h.style.left=ke/g*100+"%",h.setAttribute("aria-valuemin",0),h.setAttribute("aria-valuemax",Math.round(g*ce.seg)),h.setAttribute("aria-valuenow",Math.round(ke*ce.seg)),h.setAttribute(
"aria-valuetext",on(ke*ce.seg))}),a("f-aqui").style.left=Math.max(Xe,ea)/g*100+"%";let D=!!F&&!F.mal;a("f-cuerpo").dataset.ocupada=String(D);let U=a("f-guarda");U.disabled=D,A(U,D?"Guardando…":F?"Intentar otra vez":"Gu\
ardar en la radio");let ae=a("f-dice");ae.hidden=!F,F&&(A(ae,F.t),ae.dataset.tono=F.mal?"mal":""),a("f-prog").hidden=!D,D&&(a("f-prog").firstChild.style.transform=`scaleX(${F.n||0})`)}function Qe(){if(!ce)return;let r=a(
"f-pinta"),F=r.clientWidth,pe=r.clientHeight,g=Math.min(window.devicePixelRatio||1,2),D=r.getContext("2d");r.width=F*g,r.height=pe*g,D.setTransform(g,0,0,g,0,0);let U=ce.pico.length,ae=Math.max(1,Math.floor(F/4)),fe=U/ae;
for(let ke=0;ke<ae;ke++){let h=0;for(let o=Math.floor(ke*fe);o<Math.max(Math.floor(ke*fe)+1,Math.floor((ke+1)*fe))&&o<U;o++)ce.pico[o]>h&&(h=ce.pico[o]);let S=Math.max(2,Math.pow(Math.max(0,(oo(h)+48)/48),1.3)*(pe-8)),Se=(ke+
.5)*fe;D.fillStyle=Se>=Xe&&Se<=We?"#ffb347":"rgba(251,238,214,.2)",D.fillRect(ke*4+.5,(pe-S)/2,3,S)}}let s=()=>{ce.p.corte=[Xe,We],ea=Math.max(Xe,Math.min(We,ea)),Ie(),Qe()};function x(r,F){let pe=Math.max(1,Math.round(.4/
ce.seg));F=Math.round(Math.max(0,Math.min(ce.pico.length,F))),r==="f-de"?Xe=Math.min(F,We-pe):We=Math.max(F,Xe+pe),Xe=Math.max(0,Xe),ue(),s()}["f-de","f-a"].forEach(r=>{let F=a(r);F.addEventListener("pointerdown",pe=>{if(!ce||
pe.button)return;pe.preventDefault(),F.focus({preventScroll:!0});try{F.setPointerCapture(pe.pointerId)}catch{}let g=a("f-onda").getBoundingClientRect(),D=ae=>x(r,(ae.clientX-g.left)/g.width*ce.pico.length),U=()=>{F.removeEventListener(
"pointermove",D)};F.addEventListener("pointermove",D),F.addEventListener("pointerup",U,{once:!0}),F.addEventListener("pointercancel",U,{once:!0})}),F.addEventListener("keydown",pe=>{let g={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,
PageUp:2}[pe.key];!ce||!g||(pe.preventDefault(),x(r,(r==="f-de"?Xe:We)+g/ce.seg))})}),a("f-onda").addEventListener("click",r=>{if(!ce||r.target.closest(".cb-tope"))return;let F=a("f-onda").getBoundingClientRect();ea=Math.
max(Xe,Math.min(We,(r.clientX-F.left)/F.width*ce.pico.length));let pe=!!te;ue(),Ie(),pe&&$()});async function $(){if(!ce)return;if(te){ue(),Ie();return}let r=ce;Ee||(Ee=await Ze(r,r.tramos,{})),ce===r&&((ea<Xe||ea>=We-2)&&
(ea=Xe),xe(Ee,ea*r.seg,We*r.seg,ve(),F=>{ce===r&&(ea=F==null?Xe:F/r.seg,Ie())}),Ie())}a("f-oye").onclick=$,a("f-desde").onclick=()=>ce&&x("f-de",ea),a("f-hasta").onclick=()=>ce&&x("f-a",ea),a("f-silen").onchange=r=>{ce.p.
silencio=r.target.checked,ue(),Q(),s(),r.target.checked&&(ce.p.corte=null)},a("f-pareja").onchange=r=>{ce.p.pareja=r.target.checked,ue(),Ie()},a("f-suena").onchange=r=>{ce.p.suena=r.target.checked},a("f-mano").onchange=r=>{
ce.p.mano=r.target.checked},a("ficha").querySelectorAll("[data-tipo]").forEach(r=>{r.onclick=()=>{let F=a("f-nombre"),pe=ta(ce.p);ce.p.tipo=r.dataset.tipo,(!F.value.trim()||F.value===pe)&&(F.value=ta(ce.p)),Ie()}}),a("f-\
nombre").oninput=r=>{ce&&(ce.p.titulo=r.target.value.trim())},a("f-x").onclick=()=>he(),window.addEventListener("resize",()=>{ce&&Qe()}),a("f-guarda").onclick=()=>{ce.p.titulo=a("f-nombre").value.trim()||ta(ce.p),me(ce,Xe,
We,ve())},a("f-baja").onclick=async()=>{let r=ce,F=ve(),pe=Xe,g=We;ce.p.titulo=a("f-nombre").value.trim()||ta(ce.p),A(a("f-baja"),"Preparando…");try{let D=await qe(r,pe,g,F),U=document.createElement("a");U.href=URL.createObjectURL(
D),U.download=r.p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+(r.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(U),U.click(),U.remove(),setTimeout(()=>URL.revokeObjectURL(U.href),6e4)}catch{e.contarle("No se pudo p\
reparar el archivo. Intenta otra vez.")}A(a("f-baja"),"Descargar")};let y=(r,F)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.
cerrarHoja(),ce&&ce.p.id===r.id){let pe=C;he(),await pe.borrar(r.id)}else await C.borrar(r.id);await Ne(),F&&F()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>y(ce.p),a("f-otra").onclick=()=>y(ce.p,()=>{
ia("grabar"),b()});async function me(r,F,pe,g){let D=r.p;if(_.has(D.id)&&!_.get(D.id).mal)return;let U={t:"Preparando el sonido…",n:0,mal:!1};_.set(D.id,U),C.pieza(D).catch(()=>{}),ue();let ae="",fe=(ke,h)=>{U.t=ke,U.n=
h,ce&&ce.p.id===D.id&&Ie(),e.programas().pintar()};fe(U.t,0);try{U.blob||(U.blob=await qe(r,F,pe,g,o=>fe("Preparando el sonido… "+Math.round(o*100)+" %",o*.3)));let ke=e.programas(),h=(pe-F)*r.seg,S=await ke.subir({blob:U.
blob,tipo:D.tipo,titulo:D.titulo,artista:Pe(D).artista,creada:D.creada,ext:D.f,segundos:h,alir:(o,w)=>fe(w||"Subiendo a la radio… "+Math.round(o*100)+" %",.3+o*.7)});e.guardada({creada:D.creada,id:S.id,s:h}),D.tipo==="\
jingle"&&(D.suena&&await ke.entreCanciones(S,!0).catch(()=>{ae=" Falta ponerlo entre canciones: toca «Suena entre canciones»."}),D.mano&&e.mesa().ponerSep({id:S.id,t:D.titulo,a:"Tuyo",s:Math.round(h),k:""}));let Se=ce&&
ce.p.id===D.id;Se&&he(),await C.borrar(D.id),_.delete(D.id),await Ne(),ke.guardado(S,D,Se&&!e.yo().aire,ae)}catch(ke){U.mal=!0,fe(ke&&ke.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Inten\
tar otra vez». La grabación sigue a salvo aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra v\
ez.",0),ke&&ke.cerrada&&e.programas().entrar()}}let Me=0;async function Ne(){let r=await C.piezas(),F=Date.now(),pe=!1;for(let g of r)if(g.estado==="graba"&&!(l&&l.p.id===g.id)){if(F-g.late<2e4){clearTimeout(Me),Me=setTimeout(
Ne,21e3);continue}g.estado="lista",g.cortada=pe=!0,await C.pieza(g).catch(()=>{})}return pe&&e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),i=r.filter(g=>g.
estado==="lista").sort((g,D)=>D.creada-g.creada),e.programas().pintar(),Je(),i}function ia(r){p=r,document.getElementById("cb").dataset.para=r,a("para").querySelectorAll("[data-para]").forEach(F=>F.setAttribute("aria-pre\
ssed",String(F.dataset.para===r))),e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(r=>{r.onclick=()=>ia(r.dataset.para)});function Je(){let r=l,F=a("g-pausa");if(F.hidden=!r,a("pausa").hidden=!r||
!r.pausa||!r.lista,!r)return;let pe=String(r.pausa);F.dataset.cerrado!==pe&&(F.dataset.cerrado=pe,F.firstChild.innerHTML=r.pausa?n.punto:n.pausa),A(F.querySelector("b"),r.pausa?"Seguir":"Grabando"),A(F.querySelector("sma\
ll"),r.pausa?"Llevas "+on(Math.floor(v())):"Toca para pausar"),F.disabled=r.pausa&&!r.lista,a("g-dev").hidden=!r.quitado.length;let g=a("g-oir");g.dataset.va!==String(!!te)&&(g.dataset.va=String(!!te),g.innerHTML=(te?n.pausa:
n.play)+(te?"Parar":"Oír el final"))}a("g-pausa").onclick=()=>pa(),a("g-dev").onclick=de,a("pausa").querySelectorAll("[data-quita]").forEach(r=>{r.onclick=()=>N(Number(r.dataset.quita))}),a("g-oir").onclick=async()=>{let r=l;
if(!r||!r.lista)return;if(te){ue();return}let F=await ee(r.p),pe=F.pico.length,g=Math.max(0,pe-Math.round(8/F.seg)),D=await Ze(F,lo(F.tramos,g,pe),{});l===r&&r.pausa&&xe(D,0,1e9,0)},setInterval(()=>{if(l&&!l.pausa&&v()>ls){
let r=l;e.contarle("Llegaste a tres horas: la grabación se cerró sola. Está a salvo.",!0),j().then(()=>{l===r&&ye(r)})}l&&l.lista&&Date.now()-l.latio>8e3&&(l.latio=l.p.late=Date.now(),C.pieza(Object.assign({},l.p)).catch(
()=>{}))},1e3),Ne(),Je();let pa=()=>l&&l.pausa?G():j();return{empezar:b,terminar:ie,alternar:pa,sale:$e,vuelve:Be,corte:Ve,refrescar:Ne,dura:v,abrir:r=>{let F=i.find(pe=>pe.id===r);F&&Ke(F)},borrar:y,para:()=>p,elegir:ia,
graba:()=>!!l,enPausa:()=>!!l&&l.pausa,abierta:()=>!a("ficha").hidden,oyendo:()=>te&&ce?{t:a("f-nombre").value.trim()||"Tu grabación",alterna:$}:null,subiendo:()=>[..._.values()].some(r=>!r.mal),tecla:r=>r.key!=="Escape"||
a("ficha").hidden?!1:(he(),!0),piezas:()=>i.map(r=>({id:r.id,t:r.titulo||ta(r),creada:r.creada,s:(r.corte?r.corte[1]-r.corte[0]:rn(r.tramos))*st(r.f,r.hz),cortada:!!r.cortada,trabajo:_.get(r.id)||null})),pintar:Je,_:()=>({
para:p,va:l&&{f:l.p.f,hz:l.p.hz,n:l.tam.length,pausa:l.pausa,lista:l.lista,tramos:l.p.tramos,mal:l.mal},z:ce&&{a:Xe,b:We,n:ce.pico.length,gana:ve(),volumen:io(ce.fuerza,ce.seg,Xe,We)},piezas:i.length,sinDisco:C.sinDisco()})}}var Ni=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var Tn=40,Ut=48e3,co=24e3,Ui={codec:"opus",sampleRate:Ut,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:Tn*1e3}},Ii=null,Hi=()=>Ii||(Ii=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(Ui),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:Ut,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),Fi=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},$i=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},An=256;function Gi(e,a){let n=e/a;if(n===1)return p=>p;let E=Math.min(1,a/e)*.9,c=Math.ceil(10/E),C=new Float32Array(2*c*(An+1));for(let p=0;p<=An;p++)for(let d=0;d<2*c;d++){let i=d-
c+1-p/An,m=Math.PI*E*i;C[p*2*c+d]=Math.abs(i)<c?E*(m?Math.sin(m)/m:1)*(.5+.5*Math.cos(Math.PI*i/c)):0}let A=new Float32Array(c-1),l=c-1;return p=>{let d=new Float32Array(A.length+p.length);d.set(A),d.set(p,A.length);let i=new Float32Array(
Math.max(0,Math.ceil((d.length-c-l)/n)));for(let b=0;b<i.length;b++){let T=l+b*n,z=Math.floor(T),se=Math.round((T-z)*An)*2*c,oe=z-c+1,X=0;for(let R=0;R<2*c;R++)X+=d[oe+R]*C[se+R];i[b]=X}let m=l+i.length*n,L=Math.floor(m)-
c+1;return A=d.slice(L),l=m-L,i}}var Qi=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),ps=[-1,-1,-1,-1,2,4,6,8];function Wi(e,a){let n=Qi[e.i],E=(n>>3)+(a&4?n:0)+(a&2?n>>1:0)+(a&1?n>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-E:E))),e.i=Math.max(0,Math.min(88,e.i+ps[a&7]))}function ms(e,a){let n=new Uint8Array(3+Math.ceil(e.length/2));new DataView(n.buffer).setInt16(0,a.v,!0),n[2]=a.i;for(let E=0;E<e.length;E++){
let c=Qi[a.i],C=Math.max(-32768,Math.min(32767,Math.round(e[E]*32767)))-a.v,A=0;C<0&&(A=8,C=-C),C>=c&&(A|=4,C-=c),C>=c>>1&&(A|=2,C-=c>>1),C>=c>>2&&(A|=1),Wi(a,A),n[3+(E>>1)]|=E&1?A<<4:A}return n}function bs(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},n=new Float32Array((e.length-3)*2);for(let E=0;E<n.length;E++){let c=e[3+(E>>1)];Wi(a,E&1?c>>4:c&15),n[E]=a.v/32768}return n}var Vi=null,Bi=null,Ji=e=>(Bi!==
e&&(Bi=e,Vi=e.audioWorklet.addModule(URL.createObjectURL(new Blob([Ni],{type:"text/javascript"})))),Vi);async function Yi(e,a,n){await Ji(e);let E=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),c={v:0,i:0},C=!1,A=!1,l=null,p=!1,d=0,i=null,m=new Float32Array(0),L=()=>{i=Gi(e.sampleRate,A&&!p?Ut:co),m=new Float32Array(0)};return E.port.onmessage=({data:b})=>{if(!C||!i)return;let T=A&&!p,z=(T?Ut:co)*Tn/1e3,
se=i(b),oe=new Float32Array(m.length+se.length);oe.set(m),oe.set(se,m.length);let X=0;for(;X+z<=oe.length;X+=z){let R=oe.slice(X,X+z);if(!T){n({opus:!1,datos:ms(R,c)});continue}(!l||l.state!=="configured")&&(l=new AudioEncoder(
{output:le=>{let O=new Uint8Array(le.byteLength);le.copyTo(O),C&&n({opus:!0,datos:O})},error:()=>{p=!0,L()}}),l.configure(Ui));let W=new AudioData({format:"f32-planar",sampleRate:Ut,numberOfFrames:z,numberOfChannels:1,timestamp:d+=
Tn*1e3,data:R});l.encode(W),W.close()}m=oe.slice(X)},a.connect(E),E.connect(e.destination),{pon(b,T){b===C&&T===A||(A=T,C=b,b&&L(),E.port.postMessage(b))},quita(){C=!1,E.port.onmessage=null;try{a.disconnect(E)}catch{}E.disconnect(),
l&&l.state!=="closed"&&l.close()}}}async function Zi(e,a){await Ji(e);let n=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),E={},c=null,C=0;n.connect(a);let A=(l,p)=>{let d=(E[p]||(E[p]=Gi(p,
e.sampleRate)))(l);n.port.postMessage(d,[d.buffer])};return{llega(l){if(!l.opus)return A(bs(l.datos),co);typeof AudioDecoder=="function"&&((!c||c.state!=="configured")&&(c=new AudioDecoder({output:p=>{let d=new Float32Array(
p.numberOfFrames),i=p.sampleRate;p.copyTo(d,{planeIndex:0,format:"f32-planar"}),p.close(),A(d,i)},error:()=>{}}),c.configure({codec:"opus",sampleRate:Ut,numberOfChannels:1})),c.decode(new EncodedAudioChunk({type:"key",timestamp:C+=
Tn*1e3,data:l.datos})))},quita(){n.disconnect(),c&&c.state!=="closed"&&c.close()}}}var hs={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},vs=1500,gs=12e3;function ys(e,a){let n=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!n)return e;let E=n[1],
c=new RegExp("a=fmtp:"+E+" ([^\\r\\n]*)"),C=c.exec(e),A={};(C&&C[1]||"").split(";").forEach(p=>{let[d,i]=p.trim().split("=");d&&(A[d]=i)}),Object.assign(A,a);let l="a=fmtp:"+E+" "+Object.keys(A).map(p=>p+"="+A[p]).join("\
;");return C?e.replace(c,l):e.replace(new RegExp("(a=rtpmap:"+E+" [^\\r\\n]*)"),`$1\r
`+l)}var ws={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Xi(e){let a=new Map,n=null,E=null,c=!1,C=0,A=0,l=0,p=!0,d=0,i=!1,m=!1,L=null,b="",T=0,z=Array.from(crypto.getRandomValues(new Uint8Array(8)),s=>s.toString(
16).padStart(2,"0")).join(""),se=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",oe=s=>{E&&E.readyState===1&&E.send(JSON.stringify(s))},X=(s,x)=>oe({t:"r",a:s,r:x}),R=()=>[...a.values()].filter(s=>s.dentro);function W(s){
s&&n&&s.codigo===n.codigo&&E||(n=s,i=!1,le(),s&&O(),e.cambio())}function le(){clearTimeout(l);let s=E;if(E=null,c=!1,s){s.onclose=s.onmessage=null;try{s.close()}catch{}}}async function O(s){if(clearTimeout(l),!n||(d=await Hi(),
!n||E))return;let x;try{x=new WebSocket(se())}catch{return v()}E=x,x.binaryType="arraybuffer",A=Date.now(),x.onopen=()=>oe({t:"hola",soy:"cabina",codigo:n.codigo,llave:n.llave,equipo:z,toma:!!s,dentro:R().map($=>$.id)}),
x.onmessage=({data:$})=>{if(A=Date.now(),E!==x||$===".")return;if(typeof $!="string"){Ke(new Uint8Array($));return}let y;try{y=JSON.parse($)}catch{return}j(y)},x.onclose=$=>{E===x&&(E=null,c=!1,!i&&n&&v($.code===1012?250:
0),e.cambio())}}let v=s=>{clearTimeout(l),l=setTimeout(O,s||Math.min(15e3,500*Math.pow(1.8,C++)))};function j(s){if(s.t==="hola")c=!0,C=0,p=s.pagina,ie(!0),N="",R().forEach(x=>{x.dicho=""}),e.cambio();else if(s.t==="gent\
e")ye(s.gente);else if(s.t==="salio")te(s.id,"se fue");else if(s.t==="pagina")p=s.si;else if(s.t==="r"){let x=a.get(s.de);x&&_(x,s.r||{})}else s.t==="no"&&(s.porque==="hay-otra"||s.porque==="otra"?(i=!0,s.porque==="otra"&&
[...a.keys()].forEach(x=>te(x,""))):(n=null,e.vencida()),e.cambio())}let G=null,N="",de=()=>R().length>0||e.yo().fase!=="lista";function ie(s){let x=de();(s||x!==G)&&(G=x,oe({t:"ocupada",si:x}))}function ye(s){let x=new Set(
s.map($=>$.id));s.forEach($=>{let y=a.get($.id),me=!y;y||(y={id:$.id,desde:Date.now(),dentro:!1,aire:!0,vol:100,mic:!0,mano:!1,pantalla:!0,camara:!1,n:$.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,
ms:0},a.set($.id,y)),Object.assign(y,{n:$.n,nombre:$.nombre,aparato:$.aparato,r:$.r,ausente:0}),$.dentro&&!y.dentro?Be(y):me&&e.llego(y)}),a.forEach($=>{x.has($.id)||($.dentro?$.ausente||($.ausente=Date.now()):a.delete($.
id))}),e.cambio()}function $e(s){let x=a.get(s);if(!(!x||x.dentro)){if(R().length>=4){e.lleno();return}oe({t:"deja",id:s}),Be(x),e.cambio()}}function Be(s){s.dentro=!0,s.sin=Date.now(),e.motor(),ue(s),ie(),e.anota("invit\
ado",{id:s.id,n:s.nombre,si:!0}),!s.pc&&(ce(s),Q())}function Ve(s){oe({t:"saca",id:s}),te(s,"")}function te(s,x){let $=a.get(s);if($){if(a.delete(s),qe($),$.dentro){e.anota("invitado",{id:$.id,n:$.nombre,si:!1}),e.anota(
"invitado-habla",{id:$.id,n:$.nombre,s:Math.round($.hablo/1e3)}),$.dentro=!1,x&&e.seFue($);let y=$.son;y&&(y.suave(y.vol,0,.05),setTimeout(()=>{[y.entra,y.grave,y.pareja,y.vol,y.puerta,y.fuera,y.mezcla,y.limite].forEach(
me=>{try{me.disconnect()}catch{}}),a.forEach(me=>{if(me.son)try{y.vol.disconnect(me.son.mezcla)}catch{}}),Re($);try{e.nodos().maestro.disconnect(y.fuera)}catch{}try{e.nodos().intimo.disconnect(y.mezcla)}catch{}y.velo&&(y.
velo.srcObject=null)},300))}!R().length&&m&&e.solo(),ie(),Q(),e.cambio()}}function ue(s){if(s.son)return;let x=e.nodos(),{ctx:$}=x,y=s.son={entra:x.G(1),grave:$.createBiquadFilter(),pareja:$.createDynamicsCompressor(),vol:x.
G(s.vol/100),puerta:x.G(0),fuera:x.G(1),mezcla:x.G(1),limite:x.limitador(),mide:$.createAnalyser(),porPagina:x.G(1),porDirecto:x.G(1),suave:(me,Me,Ne=.03)=>me.gain.setTargetAtTime(Me,$.currentTime,Ne)};y.grave.type="high\
pass",y.grave.frequency.value=80,y.pareja.threshold.value=-26,y.pareja.knee.value=14,y.pareja.ratio.value=3,y.pareja.attack.value=.005,y.pareja.release.value=.25,y.mide.fftSize=1024,y.porDirecto.connect(y.entra),y.porPagina.
connect(y.entra),y.entra.connect(y.grave),y.grave.connect(y.pareja),y.pareja.connect(y.vol),y.vol.connect(y.mide),y.vol.connect(y.puerta),y.puerta.connect(x.bus),y.vol.connect(x.casa),x.maestro.connect(y.fuera),y.fuera.connect(
y.mezcla),x.intimo.connect(y.mezcla),y.mezcla.connect(y.limite),a.forEach(me=>{me!==s&&me.son&&me.dentro&&(y.vol.connect(me.son.mezcla),me.son.vol.connect(y.mezcla))}),y.sale=$.createMediaStreamDestination(),y.limite.connect(
y.sale),xe()}function xe(){let s=e.nodos(),x=e.yo();s&&(R().forEach($=>{let y=$.son;y&&(y.suave(y.puerta,$.aire&&!m?1:0,.015),y.suave(y.fuera,m?.3:1,.2))}),s.intimo.gain.setTargetAtTime(m||x.fase==="lista"&&x.mudo?1:0,s.
ctx.currentTime,.015),s.musica.gain.setTargetAtTime(m?.3:1,s.ctx.currentTime,.2))}function ee(s){m!==s&&(m=s,xe(),e.anota("privado",{si:s}),Q(),e.cambio())}function Pe(s,x){let $=a.get(s);!$||$.aire===x||($.aire=x,xe(),e.
anota("invitado-mic",{id:s,n:$.nombre,si:x}),Q(),e.cambio())}function Ze(s,x){let $=a.get(s);$&&($.vol=x,$.son&&$.son.suave($.son.vol,x/100))}function qe(s){let x=s.pc;if(s.pc=null,s.directo=!1,clearTimeout(s.reloj),x){x.
onconnectionstatechange=x.ontrack=x.onicecandidate=null;try{x.close()}catch{}}if(s.src){try{s.src.disconnect()}catch{}s.src=null}s.cuadros=null,ta(s)}function ta(s){let x=s.camara&&s.cuadros||null;s.imagen!==x&&(s.imagen=
x,e.cambio())}function ce(s){if(qe(s),!s.dentro||!c)return;let x=s.intentos=s.intentos%9e3+1,$=s.son,y;try{y=new RTCPeerConnection(hs)}catch{return}s.pc=y,s.intento=x,s.espera=[],s.lista=!1,s.naciste=Date.now(),y.onicecandidate=
Ne=>{Ne.candidate&&s.pc===y&&X(s.id,{k:"camino",n:x,c:Ne.candidate.toJSON()})},y.ontrack=({track:Ne})=>{let ia=new MediaStream([Ne]);if(Ne.kind==="audio"){if($.velo||($.velo=new Audio,$.velo.muted=!0),$.velo.srcObject=ia,
$.velo.play().catch(()=>{}),s.src)try{s.src.disconnect()}catch{}s.src=e.nodos().ctx.createMediaStreamSource(ia),s.src.connect($.porDirecto)}else s.cuadros=ia,ta(s)},y.onconnectionstatechange=()=>{if(s.pc!==y)return;let Ne=y.
connectionState;Ne==="connected"?(clearTimeout(s.reloj),s.falla=0,ea(s,!0)):Ne==="disconnected"?(ea(s,!1),clearTimeout(s.reloj),s.reloj=setTimeout(()=>{s.pc===y&&y.connectionState!=="connected"&&ce(s)},2500)):Ne==="faile\
d"&&(ea(s,!1),Xe(s))};let me=y.addTransceiver($.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[$.sale.stream]}),Me=y.addTransceiver("video",{direction:"sendrecv"});s.video=Me.sender,L&&Me.sender.replaceTrack(
L.getVideoTracks()[0]).catch(()=>{}),y.createOffer().then(Ne=>y.setLocalDescription(Ne)).then(()=>{s.pc===y&&X(s.id,{k:"oferta",n:x,sdp:ys(y.localDescription.sdp,ws)})}).catch(()=>Xe(s)),We(me.sender,128e3,"high"),We(Me.
sender,45e4,"low"),clearTimeout(s.reloj),s.reloj=setTimeout(()=>{s.pc===y&&y.connectionState!=="connected"&&Xe(s)},gs)}function Xe(s){clearTimeout(s.reloj),s.falla=(s.falla||0)+1,s.reloj=setTimeout(()=>{a.get(s.id)===s&&
s.dentro&&!s.directo&&ce(s)},Math.min(6e4,1e3*Math.pow(2,s.falla)))}async function We(s,x,$){try{let y=s.getParameters();(!y.encodings||!y.encodings.length)&&(y.encodings=[{}]),Object.assign(y.encodings[0],{maxBitrate:x,
priority:$,networkPriority:$}),await s.setParameters(y)}catch{}}function ea(s,x){s.directo!==x&&(s.sin=Date.now()),s.directo=x;let $=s.son;$&&$.suave($.porPagina,x?0:1,.04),Ee(s),e.cambio()}function _(s,x){if(x.k==="resp\
uesta"&&s.pc&&x.n===s.intento&&s.pc.signalingState==="have-local-offer"){let $=s.pc;$.setRemoteDescription({type:"answer",sdp:String(x.sdp)}).then(()=>{s.lista=!0,s.espera.splice(0).forEach(y=>$.addIceCandidate(y).catch(
()=>{}))}).catch(()=>Xe(s))}else if(x.k==="camino"&&s.pc&&x.n===s.intento)s.lista?s.pc.addIceCandidate(x.c).catch(()=>{}):s.espera.length<60&&s.espera.push(x.c);else if(x.k==="otra")s.dentro&&Date.now()-(s.naciste||0)>2e3&&
ce(s);else if(x.k==="soy")s.mic=x.mic!==!1,s.mano=!!x.mano,s.camara=!!x.camara,ta(s),s.dicho="";else if(x.k==="mic")s.mic=!!x.si;else if(x.k==="mano")s.mano=!!x.si,s.mano&&e.mano(s);else if(x.k==="camara")s.camara=!!x.si,
ta(s);else if(x.k==="pantalla")s.pantalla=!!x.si;else return;e.cambio()}function Ee(s){let x=s.dentro&&!s.directo&&Date.now()-s.sin>vs&&c&&p&&s.r>0&&d>0;s.porPagina=x,x&&!s.toma&&(s.toma=1,Yi(e.nodos().ctx,s.son.limite,({
opus:$,datos:y})=>{E&&E.readyState===1&&E.bufferedAmount<12e3&&E.send(Fi({opus:$,n:s.n,cuenta:s.cuenta=(s.cuenta||0)+1,datos:y}))}).then($=>{s.toma=$,Ee(s)},()=>{s.toma=null})),s.toma&&s.toma.pon&&s.toma.pon(!!x,d===2&&s.
r===2)}function Re(s){s.toma&&s.toma.quita&&s.toma.quita(),s.suelta&&s.suelta.quita&&s.suelta.quita(),s.toma=s.suelta=null}function Ke(s){let x=$i(s);if(!x)return;let $=null;a.forEach(y=>{y.n===x.n&&y.dentro&&($=y)}),!(!$||
!$.son)&&($.trozos=($.trozos||0)+1,$.trozoEn=Date.now(),$.suelta?$.suelta.llega&&$.suelta.llega(x):($.suelta=1,Zi(e.nodos().ctx,$.son.porPagina).then(y=>{$.suelta=y},()=>{$.suelta=null})))}function Q(){if(!c)return;let s=e.
yo(),x=R(),$=s.fase==="aire"||s.fase==="volviendo"?"aire":s.fase==="graba"?"graba":"lista";x.forEach(y=>{let me={k:"estado",r:d,fase:$,pausa:!!s.pausa,pronto:s.pronto||"",corte:s.fase==="volviendo",privado:m&&$!=="lista",
titulo:s.titulo,tu:y.aire&&!m,yo:{nombre:s.habla||"",micro:!!s.flujo&&(!s.mudo||m||$==="lista"),camara:!!L},gente:x.filter(Ne=>Ne!==y).map(Ne=>({id:Ne.id,nombre:Ne.nombre,micro:Ne.mic&&Ne.aire}))},Me=JSON.stringify(me);Me!==
y.dicho&&(y.dicho=Me,X(y.id,Object.assign(me,{hace:s.hace})))})}let ve=new Float32Array(1024);function he(){let s=Date.now(),x=!1;if(a.forEach($=>{if(!$.dentro||!$.son)return;$.son.mide.getFloatTimeDomainData(ve);let y=0;
for(let Me of ve)y+=Me*Me;$.db=10*Math.log10(y/ve.length+1e-10),$.db>-40&&(s-$.habla<500&&($.hablo+=Math.min(200,s-$.habla)),$.habla=s),s-$.habla<900&&$.aire&&!m&&(x=!0)}),s-T>220&&a.size){T=s;let $=e.yo(),y=R().filter(Me=>s-
Me.habla<350).map(Me=>Me.id);$.nivel>-40&&(!$.mudo||m||$.fase==="lista")&&y.push("yo");let me=y.join();me!==b&&(b=me,R().forEach(Me=>X(Me.id,{k:"hablan",l:y.filter(Ne=>Ne!==Me.id)})),e.hablan(y))}return x}setInterval(()=>{
if(E&&E.readyState===1)if(Date.now()-A>24e3)try{E.close()}catch{}else Date.now()-A>9e3&&E.send(".");a.size&&(ie(),Q(),xe(),a.forEach(s=>{s.dentro&&(Ee(s),s.ausente&&!s.directo&&Date.now()-s.ausente>45e3?te(s.id,"se cortó"):
!s.pc&&!s.reloj&&c&&ce(s),s.directo&&s.pc&&Date.now()-(s.midio||0)>3e3&&(s.midio=Date.now(),Ie(s)))}))},500);function Ie(s){s.pc.getStats().then(x=>{let $=0,y=0;x.forEach(me=>{if(me.type==="candidate-pair"&&me.nominated&&
me.currentRoundTripTime&&($=me.currentRoundTripTime/2),me.type==="inbound-rtp"&&me.kind==="audio"&&me.jitterBufferEmittedCount&&(y=me.jitterBufferDelay/me.jitterBufferEmittedCount),me.type==="inbound-rtp"&&me.kind==="aud\
io"){let Me=me.packetsLost||0,Ne=(me.packetsReceived||0)+Me;s.cuentas&&Ne>s.cuentas.t&&(s.pierde=(Me-s.cuentas.p)/(Ne-s.cuentas.t)),s.cuentas={p:Me,t:Ne}}}),s.ms=Math.round(($+y)*1e3)}).catch(()=>{})}async function Qe(s){
return s?(L=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),L.getVideoTracks()[0].onended=()=>Qe(!1)):(L&&L.getTracks().forEach(x=>x.
stop()),L=null),R().forEach(x=>{x.video&&x.video.replaceTrack(L?L.getVideoTracks()[0]:null).catch(()=>{})}),Q(),e.cambio(),!0}return{pon:W,deja:$e,saca:Ve,aire:Pe,volumen:Ze,ponPrivado:ee,ponCamara:Qe,medir:he,traer:()=>{
i=!1,le(),O(!0),e.cambio()},baja:s=>{let x=a.get(s);x&&(x.mano=!1,X(s,{k:"mano",si:!1}),e.cambio())},recado:(s,x)=>(s?[s]:R().map($=>$.id)).forEach($=>X($,{k:"recado",x})),cambio:()=>{xe(),Q(),ie()},cuentas:()=>{R().forEach(
s=>{e.anota("invitado-habla",{id:s.id,n:s.nombre,s:Math.round(s.hablo/1e3)}),s.hablo=0})},empieza:()=>{R().forEach(s=>{s.hablo=0,e.anota("invitado",{id:s.id,n:s.nombre,si:!0}),s.aire||e.anota("invitado-mic",{id:s.id,n:s.
nombre,si:!1})}),m&&e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:R,privado:()=>m,camara:()=>L,invitacion:()=>n,estado:()=>({puesta:c,otra:i,pagina:p,misabe:d}),_:()=>({puesta:c,otra:i,pagina:p,misabe:d,privado:m,
equipo:z,gente:[...a.values()].map(s=>({id:s.id,n:s.n,nombre:s.nombre,r:s.r,dentro:s.dentro,directo:s.directo,porPagina:!!s.porPagina,trozos:s.trozos||0,db:Math.round(s.db),ms:s.ms,aire:s.aire,mic:s.mic,mano:s.mano,imagen:!!s.
imagen,estado:s.pc&&s.pc.connectionState}))})}}var Es=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],Ss=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],As=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],Mn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,Ts=Mn('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),Ms=Mn('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),Cs=Mn('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),ks=Mn('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),er=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${ks}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${Ms}<span>Que te vean</\
span></button></div>
      </section>`,ar=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${Ts}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,tr=`
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" d\
ata-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`,nr=e=>`
  <div class="cb-hoja" id="cb-invita" hidden role="dialog" aria-modal="true" aria-labelledby="cb-invita-t"><div class="cb-papel">
    <h2 id="cb-invita-t">Invitar a alguien</h2>
    <p>Mándale este enlace. Lo abre en su teléfono o su computadora, escribe su nombre y espera a que tú lo dejes entrar. No necesita cuenta.</p>
    <p class="cb-invita-e" id="cb-invita-e" role="status"></p>
    <div class="cb-dos" id="cb-invita-b"><a id="cb-invita-w" target="_blank" rel="noopener">WhatsApp</a><button type="button" id="cb-invita-c">Copiar el enlace</button></div>
    <button type="button" class="cb-suave cb-ancho" id="cb-invita-o">Mandarlo por otro lado</button>
    <p class="cb-nota" id="cb-invita-n"></p>
    <ul class="cb-lista"><li>Sirve <b>en vivo</b> y también para <b>grabar</b>. Fuera del aire conversan sin que nadie los oiga.</li><li>Caben hasta cuatro personas a la vez.</li><li>Con <b>audífonos</b>, los dos se oyen\
 mejor y sin eco.</li></ul>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-invita-x">Listo</button></div>
  </div></div>
  <div class="cb-hoja" id="cb-uno" hidden role="dialog" aria-modal="true" aria-labelledby="cb-uno-t"><div class="cb-papel">
    <h2><i class="cb-cara" id="cb-uno-i" aria-hidden="true"></i><span id="cb-uno-t"></span></h2><p id="cb-uno-d" role="status"></p>
    <label>Su volumen<input id="cb-uno-v" type="range" min="0" max="200" step="5"></label>
    <div class="cb-dos"><button type="button" id="cb-uno-m"></button><button type="button" id="cb-uno-s">Sacar del programa<small>Puede volver a tocar el enlace</small></button></div>
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${As.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,Ki=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function or(e){let{$:a,I:n,hoja:E,cerrarHoja:c,tapar:C,atras:A,motor:l}=e,p=(_,Ee)=>{_.textContent!==Ee&&(_.textContent=Ee)},d="",i=!1,
m=null,L=!1,b=new Set,T=Xi({web:e.web,motor:l,nodos:e.nodos,yo:e.yo,anota:e.anota,solo:()=>N(!1),cambio:()=>xe(),hablan:_=>We(_),llego:_=>{e.timbre(),!e.yo().flujo&&!T.dentro().length&&l(),xe()},lleno:()=>e.contarle("Ya \
hay cuatro invitados. Saca a uno para que entre otro."),seFue:_=>e.contarle(_.nombre+" salió del programa.",!0),mano:_=>{e.timbre(),e.contarle(_.nombre+" pide la palabra.",!0)},vencida:()=>e.contarle("El enlace de tus i\
nvitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),z="",se=()=>a("habla").value.trim().slice(0,40),oe=_=>(z=se(),z?Object.assign(_,{quien:z}):_),X=()=>e.correo("invitacion",{ver:!0},6e4).then(_=>{_&&_.
codigo&&T.pon(_)},()=>{});async function R(_){if(!i){i=!0,W("Preparando tu enlace…");try{T.pon(await e.correo("invitacion",oe(_?{cambiar:!0}:{}),9e3)),i=!1,W(),_&&e.hizo("invito","Cambió el enlace de los invitados")}catch(Ee){
i=!1,W(Ee&&Ee.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del ministerio en «Mensajes».":Ee&&Ee.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"\
No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",Ee&&/sesion|no/.test(Ee.motivo)?"sesion":"red")}}}function W(_,Ee){let Re=T.invitacion(),Ke=!!Re&&!_,Q=a("invita-e"),ve=a("invita-c"),he=a("invita-o"),
Ie=a("invita-n"),Qe=a("invita-w");Q.dataset.tono=Ee?"mal":Ke?"bien":"";let s=_||(Ke?Re.enlace.replace(/^https?:\/\//,""):"");if(Q.textContent!==s&&(Q.textContent=s,Ke)){let me=s.indexOf("/")+1;Q.textContent=s.slice(0,me),
Q.append(document.createElement("wbr"),s.slice(me))}if(ve.disabled=!Ke&&!Ee,Qe.hidden=!Ke,a("invita-b").dataset.uno=String(!Ke),p(ve,Ee==="sesion"?"Ir a «Mensajes»":Ee?"Intentar otra vez":"Copiar el enlace"),ve.dataset.
falla=Ee||"",he.hidden=!Ke||!navigator.share,Ie.hidden=!Ke,!Ke)return;let x="Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+Re.enlace;Qe.href="https://wa.me/?text\
="+encodeURIComponent(x),Qe.onclick=()=>e.hizo("invito","Mandó el enlace para un invitado"),he.onclick=()=>navigator.share({text:x}).catch(()=>{});let $=new Date(Re.vence);Ie.textContent="Sirve hasta el "+Es[$.getDay()]+
" "+$.getDate()+" de "+Ss[$.getMonth()]+". ";let y=document.createElement("button");y.type="button",y.className="cb-enlace",y.textContent="Cambiar el enlace",y.onclick=le,Ie.append(y)}let le=()=>E("¿Cambiar el enlace?",
"<p>El de ahora deja de servir: quien lo tenga ya no podrá entrar. Los que están contigo se quedan.</p>",[["Dejarlo así",c],["Sí, cambiarlo",()=>{c(),R(!0)},"fuerte"]]);function O(){a("invita").hidden&&(a("invita").hidden=
!1,C(!0),A.abrir(v),W(),a("invita-x").focus({preventScroll:!0}),T.invitacion()?T.invitacion().vence-Date.now()<864e5&&!T.dentro().length?R(!0):se()&&se()!==z&&e.correo("invitacion",oe({}),2e4).catch(()=>{z=""}):R())}function v(){
a("invita").hidden||(a("invita").hidden=!0,A.cerrar(v),C(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=O,a("invita-x").onclick=v,a("invita-c").onclick=async()=>{let _=a("invita-c"),Ee=_.dataset.falla;if(Ee===
"sesion"){v(),e.aMensajes();return}if(Ee){R();return}let Re=T.invitacion().enlace,Ke=!0;try{await navigator.clipboard.writeText(Re)}catch{let ve=document.createElement("textarea");ve.value=Re,ve.style.cssText="position:f\
ixed;opacity:0",a("invita").append(ve),ve.select();try{Ke=document.execCommand("copy")}catch{Ke=!1}ve.remove()}p(_,Ke?"Copiado":"No se pudo copiar"),Ke&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>p(
_,"Copiar el enlace"),1800)};let j=()=>T.gente().filter(_=>!_.dentro&&!b.has(_.id));function G(_){l();let Ee=T.gente().find(Ke=>Ke.id===_);if(!Ee)return;T.deja(_);let Re=e.yo();Re.flujo?(e.ecoDe(),L?e.contarle(Ee.nombre+
" ya está contigo.",!0):(L=!0,e.contarle((Re.fase==="aire"||Re.fase==="graba"?Ee.nombre+" ya está en el programa.":Ee.nombre+" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):
e.contarle(Ee.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let _=j()[0];_&&G(_.id)},a("llega-no").onclick=()=>{let _=j()[0];_&&(b.add(_.id),xe(),e.contarle(_.nombre+" si\
gue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function N(_){if(_!==T.privado())if(_)m=e.yo().mudo,T.ponPrivado(!0),e.silenciar(!0);else{let Ee=m;m=null,T.ponPrivado(!1),e.silenciar(!!Ee)}}a("inv-priv").
onclick=()=>N(!T.privado()),a("secreto-no").onclick=()=>N(!1),a("inv-cam").onclick=async()=>{let _=a("inv-cam");_.disabled=!0;try{await T.ponCamara(!T.camara())}catch(Ee){e.contarle(Ee&&/NotAllowed|Security/.test(Ee.name)?
"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}_.disabled=!1,xe()};function de(_){d=_,a("uno").hidden=!1,C(!0),A.abrir(ie),Be(),a("uno-x").focus({preventScroll:!0})}
function ie(){a("uno").hidden||(d="",a("uno").hidden=!0,A.cerrar(ie),C(!1))}let ye=_=>{let Ee=e.yo(),Re=Ee.fase==="aire"||Ee.fase==="volviendo"||Ee.fase==="graba";return{va:Re,graba:Ee.fase==="graba",sale:Re&&_.aire&&!T.
privado()}};function $e(_){let Ee=ye(_);return!_.directo&&!_.porPagina?"Conectando el sonido…":!_.pantalla&&_.aparato==="telefono"?"Salió de la página un momento":_.mic?_.aire?T.privado()?"Solo lo oyes tú":Ee.sale?Ee.
graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":Ee.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono cerrado"}function Be(){if(!d)return;let _=T.gente().find(he=>he.id===d);if(!_||!_.
dentro){ie();return}p(a("uno-i"),Ve(_.nombre)),p(a("uno-t"),_.nombre);let Ee=_.directo?_.pierde>.06?"Su internet está fallando: puede oírse cortado.":_.ms>350?"Su internet va lento: su voz llega un poco tarde.":"La con\
exión va bien.":_.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";p(a("uno-d"),$e(_)+". "+Ee);let Re=a("uno-v");document.activeElement!==Re&&(Re.value=_.vol);let Ke=a("uno-m"),Q=_.aire?"Cerra\
r su micrófono":"Abrir su micrófono",ve=_.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(Ke.dataset.t!==Q){Ke.dataset.t=Q,Ke.textContent=Q;let he=document.createElement("small");he.textContent=ve,Ke.append(he)}Ke.setAttribute(
"aria-pressed",String(!_.aire))}a("uno-x").onclick=ie,a("uno-v").oninput=_=>T.volumen(d,Number(_.target.value)),a("uno-m").onclick=()=>{let _=T.gente().find(Ee=>Ee.id===d);_&&T.aire(d,!_.aire),Be()},a("uno-a").onclick=_=>{
let Ee=_.target.closest("button");if(!Ee||Ee.dataset.si)return;let Re=Ee.textContent;T.recado(d,Re),Ee.dataset.si="true",Ee.textContent="Enviado",setTimeout(()=>{Ee.textContent=Re,delete Ee.dataset.si},1600)},a("uno-s").
onclick=()=>{let _=d,Ee=T.gente().find(Re=>Re.id===_);Ee&&(ie(),E("¿Sacar del programa?","<p></p>",[["Dejarlo",c],["Sí, sacar",()=>{c(),T.saca(_)},"fuerte"]]),a("hoja-c").firstChild.textContent="Se le va a cerrar la co\
nversación a "+Ee.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let Ve=_=>(Array.from((_||"").trim())[0]||"·").toUpperCase(),te=new Map,ue=0,xe=()=>{if(ue)return;ue=1;let _=()=>{ue&&(ue=0,ta())};document.
hidden||requestAnimationFrame(_),setTimeout(_,document.hidden?30:250)};function ee(_){let Ee=document.createElement("li");Ee.innerHTML=`<button type="button" class="cb-inv-c"><i class="cb-cara" aria-hidden="true"></i><vi\
deo muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${Cs}</em><button type="button" class="cb-redondo cb-inv-m"></button><div hidden><button t\
ype="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[Re,Ke,Q,ve]=Ee.children,[he,Ie]=ve.children;return Re.onclick=()=>{_.dentro&&de(_.id)},Ke.onclick=()=>T.baja(
_.id),Q.onclick=()=>T.aire(_.id,!_.aire),he.onclick=()=>G(_.id),Ie.onclick=()=>T.saca(_.id),{li:Ee,cuerpo:Re,mano:Ke,mic:Q,espera:ve,video:Re.children[1],cara:Re.children[0],b:Re.querySelector("b"),s:Re.querySelector("sm\
all")}}let Pe=window.matchMedia("(min-width: 900px)"),Ze=document.createComment(" invitados ");a("inv").before(Ze);function qe(){let _=a("inv"),Ee=e.cb.querySelector(".cb-cuerpo");Pe.matches?_.parentNode!==Ee&&Ee.insertBefore(
_,Ee.children[1]||null):_.previousSibling!==Ze&&Ze.after(_),_.querySelectorAll("video").forEach(Re=>{Re.srcObject&&Re.play().catch(()=>{})})}qe(),Pe.addEventListener("change",()=>{qe(),xe()});function ta(){let _=T.gente(),
Ee=e.yo(),Re=Ee.fase==="aire"||Ee.fase==="volviendo"||Ee.fase==="graba",Ke=T.dentro(),Q=T.estado(),ve=T.privado();b.forEach(y=>{_.some(me=>me.id===y)||b.delete(y)}),a("inv").hidden=!_.length,e.cb.dataset.invitados=String(
Ke.length),e.cb.dataset.banda=String(!!_.length&&Pe.matches),e.cb.dataset.imagen=String(Ke.some(y=>y.imagen));let he=a("inv-l");he.dataset.n=String(_.length),te.forEach((y,me)=>{_.some(Me=>Me.id===me)||(y.li.remove(),te.
delete(me))}),_.sort((y,me)=>me.dentro-y.dentro||y.n-me.n).forEach((y,me)=>{let Me=te.get(y.id);Me||(Me=ee(y),te.set(y.id,Me)),he.children[me]!==Me.li&&he.insertBefore(Me.li,he.children[me]||null),p(Me.b,y.nombre),p(Me.cara,
Ve(y.nombre)),p(Me.s,y.dentro?$e(y):"Quiere entrar"),Me.li.dataset.dentro=String(y.dentro),Me.li.dataset.sale=String(y.dentro&&ye(y).sale),Me.li.dataset.mal=String(y.dentro&&(!y.directo&&!y.porPagina||y.directo&&y.pierde>
.06)),Me.espera.hidden=y.dentro,Me.mic.hidden=!y.dentro,Me.mano.hidden=!y.mano;let Ne=String(y.aire);Me.mic.dataset.si!==Ne&&(Me.mic.dataset.si=Ne,Me.mic.innerHTML=y.aire?n.mic:n.micno),Me.mic.setAttribute("aria-label",(y.
aire?"Cerrar el micrófono de ":"Abrir el micrófono de ")+y.nombre),Me.cuerpo.setAttribute("aria-label",y.nombre+". "+Me.s.textContent),Me.cuerpo.disabled=!y.dentro;let ia=y.dentro&&y.imagen;Me.li.dataset.video=String(!!ia),
Me.video.hidden=!ia,Me.cara.hidden=!!ia,Me.video.srcObject!==(ia||null)&&(Me.video.srcObject=ia||null,ia&&Me.video.play().catch(()=>{}))});let Ie=a("inv-priv");Ie.hidden=!Re||!Ke.length||ve,a("inv-cam").hidden=!Ke.length,
a("inv-cam").setAttribute("aria-pressed",String(!!T.camara())),p(a("inv-cam").querySelector("span"),T.camara()?"Apagar tu cámara":"Que te vean");let Qe=j(),s=a("llega");s.hidden=!Qe.length||Q.otra,Qe.length&&p(s.firstChild,
Qe.length>1?Qe[0].nombre+" y "+(Qe.length-1)+" más quieren entrar":Qe[0].nombre+" quiere entrar"),a("secreto").hidden=!ve,ve&&p(a("secreto").firstChild,Ee.fase==="graba"?"Solo entre ustedes: no se graba lo que dicen":"S\
olo entre ustedes: los oyentes no los oyen");let x=a("a-inv-t"),$=T.invitacion();p(x,Q.otra?"Te esperan en tu otra Cabina abierta":Ke.length?"Está contigo "+Ki(Ke.map(y=>y.nombre)):$?"Tu enlace está listo. Nadie ha lleg\
ado todavía":"Hablan juntos, cada uno desde donde esté"),Be(),e.pintar(),Q.otra&&!ce&&a("invita").hidden&&Xe()}let ce=!1;function Xe(){ce=!0,!(e.yo().fase!=="lista"||!document.hasFocus())&&E("Tus invitados están en otr\
a pantalla","<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",c],["Traerlos aquí",()=>{c(),ce=!1,T.traer()},"fuerte"]])}let We=_=>{te.forEach((Re,Ke)=>Re.
li.toggleAttribute("data-habla",_.includes(Ke)));let Ee=T.dentro().filter(Re=>_.includes(Re.id)).map(Re=>Re.nombre);e.hablan(Ee)},ea=_=>_.key!=="Escape"?!1:a("uno").hidden?a("invita").hidden?!1:(v(),!0):(ie(),!0);return[
"uno","invita"].forEach(_=>a(_).addEventListener("click",Ee=>{Ee.target===a(_)&&(_==="uno"?ie:v)()})),xe(),{mira:X,medir:T.medir,cambio:()=>{T.cambio(),xe()},empieza:()=>{b.clear(),T.empieza()},cuentas:T.cuentas,privado:T.
privado,secreto:N,tecla:ea,dentro:T.dentro,esperan:j,cuando:()=>T.privado()?0:Math.max(0,...T.dentro().filter(_=>_.aire).map(_=>_.habla||0)),acompanan:()=>!T.privado()&&T.dentro().some(_=>_.aire&&Date.now()-_.habla<6e3),
nombres:()=>Ki(T.dentro().filter(_=>_.aire).map(_=>_.nombre)),abierta:()=>!a("invita").hidden||!a("uno").hidden,abrir:O,juntos:T,_:()=>Object.assign(T._(),{invitacion:!!T.invitacion(),esperan:j().length})}}var uo={hechos:4e3,oyentes:2e3,minutos:720},ir=7*864e5;function js(){let e={programas:new Map,hechos:new Map},a=null,n=()=>a||(a=new Promise((c,C)=>{let A=indexedDB.open("af-diario",1);A.onerror=()=>C(A.error),A.onupgradeneeded=
()=>{["programas","hechos"].forEach(l=>A.result.createObjectStore(l,{keyPath:"clave"}))},A.onsuccess=()=>{let l=A.result;l.onclose=()=>{a=null},l.onversionchange=()=>{l.close(),a=null},c(l)}}).catch(c=>{throw a=null,c})),
E=async(c,C,A)=>{let l=await n();return new Promise((p,d)=>{let i=l.transaction([c],C),m=A(i.objectStore(c));i.oncomplete=()=>p(m&&m.result),i.onabort=i.onerror=()=>d(i.error)})};return{pon:(c,C)=>E(c,"readwrite",A=>A.put(
C)).catch(()=>{e[c].set(C.clave,C)}),quita:(c,C)=>(e[c].delete(C),E(c,"readwrite",A=>A.delete(C)).catch(()=>{})),todos:async c=>{let C=[];try{C=await E(c,"readonly",A=>A.getAll())}catch{}return C.concat([...e[c].values()])}}}
var rr=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),ot=e=>String(e||"").slice(0,160);function sr(e){let a=js(),n=null,E=null,c=0,C=0,A=0,l=0,p="",d=!1,i=null,m=()=>Date.
now()-n.empezo;function L(v,j){!n||n.hechos.length>=uo.hechos||n.hechos.push(j?[m(),v,j]:[m(),v])}let b=v=>({clave:v.clave,tipo:v.tipo,titulo:v.titulo,habla:v.habla,empezo:v.empezo,termino:v.termino,hechos:v.hechos,oyentes:v.
oyentes,minutos:Array.from(v.minutos,j=>(j||[0,0,0]).map(G=>Math.min(60,Math.round(G)))),aparato:v.aparato,grabacion:v.grabacion}),T=()=>{n&&(C=Date.now(),n.late=C,a.pon("programas",n))};async function z(v){A=Date.now();
try{return await e.correo("programa",b(v)),v.enviado=v.termino?v.termino:0,v.falla=0,!0}catch(j){return j&&j.motivo==="no"&&(v.falla=(v.falla||0)+1),!1}}function se(v,j){n={clave:rr(),tipo:j,titulo:ot(v.titulo),habla:ot(
v.habla),empezo:v.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},E={mic:!0,cancion:"",fondo:"",efecto:"",titulo:n.titulo+
"|"+n.habla,caida:0,fuera:0,pausa:!1},p="",c=Date.now(),l=A=0,L("sale"),e.empieza(),T()}function oe(){let v=n;if(e.cuentas(),X(Object.assign(e.mira(),{cancion:null,fondo:null,fase:v.tipo==="vivo"?"aire":"graba",pausa:!1})),
L("termina",p?{porque:ot(p)}:null),v.termino=Date.now(),n=null,v.late=v.termino,v.termino-v.empezo<3e3){a.quita("programas",v.clave);return}a.pon("programas",v),i={clave:v.clave,ida:z(v).then(j=>(a.pon("programas",v),j))}}
function X(v){let j=E,G=Date.now(),N=v.flujo&&!v.mudo;N!==j.mic&&(j.mic=N,L("mic",{si:N}));let de=v.cancion,ie=de?(de.id||"")+"|"+de.t:"";if(ie!==j.cancion&&(j.cancion&&!ie&&L("cancion-fin"),j.cancion=ie,de)){let Be={t:ot(
de.t)};de.a&&(Be.a=ot(de.a)),de.id&&!de.f&&(Be.id=String(de.id).slice(0,40)),de.s&&(Be.s=Math.round(de.s)),L("cancion",Be)}let ye=v.fondo?v.fondo.n:"";ye!==j.fondo&&(j.fondo=ye,ye?L("fondo",{t:ot(ye)}):L("fondo-fin")),v.
efecto!==j.efecto&&(j.efecto=v.efecto,L("voz",v.efecto?{t:ot(v.efecto)}:{}));let $e=ot(v.titulo)+"|"+ot(v.habla);if($e!==j.titulo&&(j.titulo=$e,n.titulo=ot(v.titulo),n.habla=ot(v.habla),L("titulo",{t:n.titulo,h:n.habla})),
v.fase==="volviendo"&&!j.caida)j.caida=G,j.cedio=v.cedida,L(v.cedida?"cede":"corte");else if(v.fase==="aire"&&j.caida){let Be=Math.round((G-j.caida)/1e3);j.caida=0,j.cedio?L("retoma"):L("vuelve",{s:Be})}v.fuera&&!j.fuera?
(j.fuera=G,L("fuera")):!v.fuera&&j.fuera&&(L("dentro",{s:Math.round((G-j.fuera)/1e3)}),j.fuera=0),v.pausa!==j.pausa&&(j.pausa=v.pausa,L(v.pausa?"pausa":"sigue"))}function R(){let v=Date.now(),j=e.mira(),G=j.fase==="aire"||
j.fase==="volviendo";if(!n)if(j.fase==="aire"||j.fase==="graba")se(j,j.fase==="graba"?"grabado":"vivo");else return;if(n.tipo==="vivo"?!G:j.fase!=="graba"){oe();return}X(j);let N=Math.min(3e3,v-c)/1e3,de=Math.floor(m()/6e4);
if(c=v,de>=0&&de<uo.minutos&&!j.pausa&&j.fase!=="volviendo"){let ye=n.minutos[de]||(n.minutos[de]=[0,0,0]);j.habla1&&(ye[0]+=N),j.suena&&(ye[1]+=N),j.ellos&&(ye[2]+=N)}let ie=n.oyentes[n.oyentes.length-1];n.tipo==="vivo"&&
j.oyentes!=null&&v-l>(ie&&ie[1]!==j.oyentes?3e3:3e4)&&n.oyentes.length<uo.oyentes&&(l=v,n.oyentes.push([m(),j.oyentes])),v-C>5e3&&T(),v-A>(A?6e4:4e3)&&m()>4e3&&z(n)}let W=0;function le(v,j,G){a.pon("hechos",{clave:rr(),cuando:Date.
now(),que:v,texto:ot(j),datos:G||{}}),clearTimeout(W),W=setTimeout(O,2500)}async function O(){if(!d){d=!0;try{let v=await a.todos("hechos");for(let j=0;j<v.length;j+=100){let G=v.slice(j,j+100);try{await e.correo("hechos",
{hechos:G})}catch(N){if(!N||N.motivo!=="no"||Date.now()-G[0].cuando<ir)break}for(let N of G)await a.quita("hechos",N.clave)}for(let j of await a.todos("programas")){if(n&&j.clave===n.clave)continue;if(!j.termino){if(Date.
now()-j.late<12e4)continue;if(j.termino=j.late,j.hechos.push([j.termino-j.empezo,"termina",{porque:"Se cerró la página"}]),j.termino-j.empezo<3e3){await a.quita("programas",j.clave);continue}await a.pon("programas",j)}
if(j.enviado){Date.now()-j.termino>ir&&await a.quita("programas",j.clave);continue}if(j.falla>4)continue;let G=await z(j);if(await a.pon("programas",j),!G)break}}finally{d=!1}}}return setTimeout(O,15e3),setInterval(O,5*6e4),
window.addEventListener("online",()=>setTimeout(O,4e3)),window.addEventListener("pagehide",T),{tic:R,anota:L,hizo:le,async reporte(){R();let v=i;return v&&await Promise.race([v.ida,new Promise(j=>setTimeout(j,7e3))])?v.clave:
""},porque:v=>{p=v},clave:()=>n?n.clave:"",async guardada({creada:v,id:j,s:G}){let N=(await a.todos("programas")).filter(de=>de.tipo==="grabado"&&Math.abs(de.empezo-v)<2e4).sort((de,ie)=>Math.abs(de.empezo-v)-Math.abs(ie.
empezo-v))[0];N&&(N.grabacion={id:j,s:Math.round(G)},await z(N),await a.pon("programas",N))},_:()=>({programa:n&&b(n),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:O})}}var qs="11_Musica_subida",Ls=15,zs=["lun","mar","mié","jue","vie","sáb","dom"],xs=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,fo=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap=\
"round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,Cn={salta:fo('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'),sube:fo('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'),ve:fo('<path d="M9 5l7 7\
-7 7"/>')},cr=e=>`
    <section class="cb-emi" id="cb-p-radio" aria-label="La radio">
      <div id="cb-emi-dice" role="status"></div>
      <div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-va">
        <h2>Suena en la radio<span id="cb-emi-n" hidden></span></h2>
        <p class="cb-emi-s"><b id="cb-emi-t"></b><small id="cb-emi-a"></small></p>
        <i class="cb-progreso" aria-hidden="true"><b id="cb-emi-pr"></b></i><p class="cb-emi-r"><small id="cb-emi-r1"></small><small id="cb-emi-r2"></small></p>
        <button type="button" class="cb-emi-oye" id="cb-emi-oye" aria-pressed="false"><i>${e.play}</i><span><b>Escuchar la radio</b><small></small></span></button>
        <label class="cb-volumen" id="cb-emi-vol" hidden>${e.bocina}<input type="range" min="0" max="100" step="2" aria-label="Volumen de la radio, solo para ti"></label>
        <p class="cb-nota" id="cb-emi-vivo" hidden></p>
        <div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-salta">${Cn.salta}Saltar esta</button><button type="button" class="cb-fuerte" id="cb-emi-pon">${e.lupa}Poner otra</button></div>
      </div>
      <div class="cb-tarjeta cb-emi-viene"><h2>Lo que viene</h2><ul id="cb-emi-cola"></ul><button type="button" class="cb-enlace" id="cb-emi-ya">Ver lo que ya sonó</button></div>
      </div><div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-pro"><h2>Programación</h2><div class="cb-fichas" id="cb-emi-dias" role="group" aria-label="Qué día"></div><ul id="cb-emi-prog"></ul><p class="cb-nota" id="cb-emi-resto"></p></div>
      <div class="cb-tarjeta cb-emi-lis"><h2>Tus listas de música</h2><ul id="cb-emi-l"></ul><div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-nueva">${e.mas}Crear una lista</button><button type="but\
ton" class="cb-suave" id="cb-emi-sube">${Cn.sube}Subir música</button></div>
        <button type="button" class="cb-enlace" id="cb-emi-reinicia">¿La radio no suena?</button></div>
      </div>
      <input type="file" id="cb-emi-file" accept="audio/*,.mp3,.m4a,.ogg,.opus,.flac,.wav" multiple hidden>
    </section>`,ur=e=>`
  <div class="cb-hoja cb-grande cb-eh" id="cb-el" hidden role="dialog" aria-modal="true" aria-labelledby="cb-el-t"><div class="cb-papel">
    <div class="cb-bib-alto"><h2 id="cb-el-t"></h2><button type="button" class="cb-redondo" id="cb-el-x" aria-label="Cerrar">${e.quitar}</button></div>
    <div class="cb-el-c" id="cb-el-c"></div>
    <div class="cb-bib-pie"><p id="cb-el-dice" role="status"></p><button type="button" class="cb-fuerte" id="cb-el-ok">Listo</button></div>
  </div></div>
  <div class="cb-hoja cb-grande cb-eh" id="cb-eb" hidden role="dialog" aria-modal="true" aria-labelledby="cb-eb-t"><div class="cb-papel">
    <div class="cb-bib-alto"><h2 id="cb-eb-t"></h2><button type="button" class="cb-redondo" id="cb-eb-x" aria-label="Cerrar">${e.quitar}</button>
      <div class="cb-busca">${e.lupa}<input id="cb-eb-q" type="search" placeholder="Busca una canción o un cantante" aria-label="Buscar una canción o un cantante" autocomplete="off" autocapitalize="none" spellcheck="fals\
e" enterkeyhint="search"></div>
      <div class="cb-fichas" id="cb-eb-g" role="group" aria-label="De qué lista"></div></div>
    <ul id="cb-eb-l"></ul>
    <div class="cb-bib-pie"><p id="cb-eb-dice" role="status"></p><button type="button" class="cb-fuerte" id="cb-eb-ok">Listo</button></div>
  </div></div>`,lr=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),po=e=>new Promise(a=>setTimeout(a,e)),yt=e=>e===1?"1 canción":e+" canciones",Ds=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let n=Math.floor(Math.random()*(a+1));[e[a],e[n]]=[e[n],e[a]]}return e};function dr(e){let{$:a,I:n,hoja:E,cerrarHoja:c,tapar:C,atras:A,pide:l,limpiarTitulo:p}=e,d=(u,q)=>{u.textContent!==q&&(u.textContent=q)},i=(u,q,Y)=>{
let ne=document.createElement(u);return q&&(ne.className=q),Y!=null&&(ne.textContent=Y),u==="button"&&(ne.type="button"),ne},m=(u,q,Y)=>{let ne=i("button",Y||"cb-suave",u);return ne.onclick=q,ne},L="nada",b=[],T=[],z=null,
se=!1,oe=0,X=null,R=0,W=0,le=!1,O=u=>{let q=p(u&&(u.title||u.text)||""),Y=p(u&&u.artist||"");return{t:q||Y||"Sin nombre",a:q?Y:""}},v=u=>Object.assign(O(u.song),{id:(/queue\/(\d+)/.exec(u.links&&u.links.self||"")||[])[1],
va:!!u.sent_to_autodj,s:Number(u.duration)||0,en:Number(u.played_at)||0,de:u.playlist||"",pedida:!!u.is_request}),j=u=>String(u.description||"").startsWith(Lt),G=()=>T.filter(u=>!j(u)&&u.source!=="remote_url");async function N(u){
if(L==="cargando")return;let q=L;L!=="lista"&&(L="cargando",ya());try{let[Y,ne,we]=await Promise.all([l("queue"),u||!T.length?l("playlists"):null,l("status").catch(()=>null)]);b=Ja(Y).map(v),ne&&(T=Ja(ne)),se=!!we&&we.backendRunning===
!1,L="lista",W=Date.now()}catch(Y){L=Y.cerrada?"cerrada":q==="lista"?"lista":"error"}ya()}async function de(u){return z&&!u||(z=Ja(await l("files")).filter(q=>q.id&&q.path).map(q=>{let Y=O(q);return{id:q.id,path:q.path,t:Y.
t,a:Y.a,s:Number(q.length)||0,l:(q.playlists||[]).map(ne=>ne.id),deCarpeta:(q.playlists||[]).filter(ne=>ne.folder).map(ne=>ne.id),q:lr([q.title,q.artist,q.album].join(" "))}}).sort((q,Y)=>q.t.localeCompare(Y.t,"es"))),z}
let ie=(u,q)=>(Qe()&&!g?x:g?h:Be)(u,q);async function ye(u){if(le)return!1;le=!0;let q=!1;ya();try{let Y=await u();q=!0,Y&&ie(Y)}catch(Y){Y.cerrada?(e.entrar(),ie("Entra al panel de la radio y vuelve a intentar.",!0)):ie(
Y.mia?Y.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return le=!1,await N(!0),setTimeout(()=>{Te()||N()},9e3),q}let $e=u=>Object.assign(new Error(u),
{mia:!0});function Be(u,q){if(window.innerWidth<900||!e.seVe()){e.contarle(u,!q);return}X={t:u,mal:q},clearTimeout(R),R=setTimeout(()=>{X=null,ya()},12e3),ya()}let Ve=async u=>{let q=await l("files/batch",{method:"PUT",json:u});
if(q&&q.success===!1)throw new Error((q.errors||[]).join(" "));return q},te=()=>{let u=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":u&&u.live&&u.live.is_live?u.live.streamer_name||"otra persona":""},
ue=()=>{let u=e.np();return u&&u.now_playing?Object.assign(O(u.now_playing.song),{de:u.now_playing.playlist||"",en:u.now_playing.played_at||0,s:u.now_playing.duration||0}):null},xe=()=>{let u=b.find(Y=>Y.va),q=ue();return u?
"«"+u.t+"»":q&&!te()?"«"+q.t+"»":""};function ee(u){return ye(async()=>{let q=te();return await Ve({do:"queue",files:[u.path]}),e.hizo("cola","Puso «"+u.t+"» para que siguiera en la radio",{t:u.t}),q==="yo"?"«"+u.
t+"» suena cuando termines tu programa.":q?"«"+u.t+"» suena cuando termine el programa en vivo.":"«"+u.t+"» suena después de "+(xe()||"la que está sonando")+"."})}function Pe(u){let q=ue();E("¿Ponerla ya?","<p></\
p>",[["No",c],["Sí, ponerla ya",()=>{c(),ye(async()=>(await Ve({do:"immediate",files:[u.path]}),e.hizo("puso","Puso «"+u.t+"» en la radio al momento",{t:u.t}),"«"+u.t+"» entra en unos segundos."))},"fuerte"]]),a("ho\
ja-c").firstChild.textContent=(q?"Se corta «"+q.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+u.t+"»."}function Ze(){let u=ue();E("¿Saltar esta canción?","<p></p>",[["D\
ejarla",c],["Sí, saltarla",()=>{c(),ye(async()=>(await l("backend/skip",{method:"POST"}),e.hizo("salto",u?"Saltó «"+u.t+"»":"Saltó la canción que sonaba",u?{t:u.t}:{}),"Listo: en unos segundos empieza la que sigue."))},
"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(u?" «"+u.t+"»":"")+" para todos los oyentes y empieza "+(b[0]?"«"+b[0].t+"».":"la que sigue.")}let qe=u=>ye(async()=>(await l("queue/"+u.id,{method:"DELETE"}),
e.hizo("quito","Quitó «"+u.t+"» de lo que venía en la radio",{t:u.t}),"«"+u.t+"» ya no viene.")),ta=(u,q)=>ye(async()=>{let Y=(await de()).filter(Ae=>Ae.l.includes(u.id));if(!Y.length)throw $e("Esa lista todavía no\
 tiene canciones.");let ne=u.order==="sequential"?Y.slice().sort((Ae,De)=>Ae.path.localeCompare(De.path)):Ds(Y),we=[],ze=0;if(u.order==="sequential"){let Ae=Ja(await l("playlist/"+u.id+"/queue").catch(()=>[])).map(De=>Y.
find(la=>la.id===(De.id||De.media&&De.media.id))).filter(Boolean);Ae.length&&(ne=Ae)}for(let Ae of ne){if(we.length>=Ls||ze>=q*60)break;we.length&&ze+Ae.s>q*60+420||(we.push(Ae),ze+=Ae.s)}await Ve({do:"queue",files:we.map(
Ae=>Ae.path).reverse()}),e.hizo("cola","Puso «"+u.name+"» por "+jt(ze)+" en la radio",{lista:u.name,n:we.length});let Oe=te();return"«"+u.name+"» suena "+jt(ze)+" ("+yt(we.length)+"), "+(Oe?"cuando termine el program\
a en vivo.":"después de "+(xe()||"la que está sonando")+".")}),ce=u=>Vt(u%100===59?(u+41)%2400:u),Xe=u=>It(Math.floor(u/60)%24,u%60),We=u=>{let q=(u.days||[]).map(Number).sort(),Y=q.join("");return(!q.length||q.length===
7?"todos los días":Y==="12345"?"de lunes a viernes":Y==="67"?"sábados y domingos":at(q.map(ne=>(q.length>2?zs:rt)[ne-1])))+", "+Vt(u.start_time)+" a "+ce(u.end_time)},ea=u=>{let q=u.schedule_items||[],Y={once_per_x_songs:"\
cada "+yt(u.play_per_songs||0),once_per_x_minutes:"cada "+u.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[u.type];return[Y,q.length?We(q[0])+(q.length>1?" y "+(q.length-1)+" más":""):Y?"":"todo el día"].
filter(Boolean).join(" · ")};function _(u,q){let Y=u.filter(Oe=>Oe.is_enabled&&!Oe.is_jingle&&Number(Oe.num_songs)&&/^(default|once_per_hour)$/.test(Oe.type||"default")),ne=[];if(Y.some(Oe=>(Oe.type||"default")==="defau\
lt"&&!(Oe.schedule_items||[]).length))return[];Y.forEach(Oe=>(Oe.schedule_items||[]).forEach(Ae=>{let De=gt(Ae.start_time),la=gt(Ae.end_time);St(Ae,q)&&ne.push(la>De?[De,la+1]:[De,1440]),la<=De&&St(Ae,q-1)&&ne.push([0,la+
1])}));let we=[],ze=0;return ne.sort((Oe,Ae)=>Oe[0]-Ae[0]).forEach(([Oe,Ae])=>{Oe-ze>3&&we.push([ze,Oe]),ze=Math.max(ze,Ae)}),1440-ze>3&&we.push([ze,1440]),we}let Ee=u=>u.some(([q,Y])=>Y-q>1435)?"en todo el día":at(u.slice(
0,4).map(([q,Y])=>"de "+Xe(q)+" a "+Xe(Y)));function Re(u,q,Y){let ne=Et(Ha(e.zona()).d),we=T.filter(Oe=>Oe!==u||q).map(Oe=>Oe===u?{...u,...q}:Oe),ze=[];for(let Oe=0;Oe<8&&!ze.length;Oe++){let Ae=_(T,ne+Oe);ze=_(we,ne+Oe).
filter(([De,la])=>!Ae.some(([ga,Ue])=>ga<=De&&Ue>=la))}return ze.length?new Promise(Oe=>{E("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{c(),Oe(Y())}],["Dejarla como está",()=>{c(),Oe(!1)},"fuerte"]]),
a("hoja-c").firstChild.textContent=et("Con ese cambio no suena nada "+Ee(ze))}):Y()}let Ke=(u,q)=>{let Y=()=>ye(async()=>(await l("playlist/"+u.id,{method:"PUT",json:{is_enabled:q}}),e.hizo("lista",(q?"Encendió":"Apagó")+
" la lista «"+u.name+"»",{lista:u.name,si:q}),q?"«"+u.name+"» ya entra en la radio.":"«"+u.name+"» ya no suena."));if(q&&!Number(u.num_songs)){ie("Primero agrégale canciones.",!0);return}q?Y():Re(u,{is_enabled:!1},
Y)},Q=u=>{let q=i("button","cb-emi-sw");return q.setAttribute("role","switch"),q.setAttribute("aria-checked",String(!!u.is_enabled)),q.setAttribute("aria-label","«"+u.name+"» encendida"),q.append(i("i")),q.disabled=le,
q.onclick=()=>Ke(u,!u.is_enabled),q},ve=0,he=null,Ie=60,Qe=()=>!a("el").hidden,s=()=>T.find(u=>u.id===ve);function x(u,q){let Y=a("el-dice");d(Y,u),Y.dataset.tono=q?"mal":"bien"}function $(u){ve=u,he=null,Ie=60,x(""),a("\
el").hidden=!1,C(!0),A.abrir(y),a("el-c").scrollTop=0,Ne(),a("el-x").focus({preventScroll:!0}),de().then(Ne,()=>{})}function y(){a("el").hidden||(a("el").hidden=!0,ve=0,H(),C(!1),A.cerrar(y),ya())}let me=(u,q,Y)=>Re(u,{schedule_items:q},
()=>ye(async()=>{let ne={schedule_items:q.map(ze=>({...ze,start_date:ze.start_date||null,end_date:ze.end_date||null,days:(ze.days||[]).map(Number)}))};if(q.length||(ne.backend_options=(u.backend_options||[]).filter(ze=>ze!==
"interrupt")),await l("playlist/"+u.id,{method:"PUT",json:ne}),((await l("playlist/"+u.id)).schedule_items||[]).length!==q.length)throw $e("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Camb\
ió las horas de «"+u.name+"»: "+(q.length?at(q.map(We)):"todo el día"),{lista:u.name}),Y}));async function Me(u,q,Y){let ne=new Map;q.filter(we=>!we.deCarpeta.includes(u.id)).forEach(we=>{let ze=we.l.filter(Ae=>Ae!==
u.id&&!we.deCarpeta.includes(Ae)).concat(Y?[u.id]:[]),Oe=ze.sort().join();ne.has(Oe)||ne.set(Oe,{q:ze,f:[]}),ne.get(Oe).f.push(we)});for(let{q:we,f:ze}of ne.values())await Ve({do:"playlist",files:ze.map(Oe=>Oe.path),playlists:we}),
ze.forEach(Oe=>{Oe.l=we.concat(Oe.deCarpeta.filter(Ae=>!we.includes(Ae)))})}function Ne(){let u=s();if(!u||a("el").hidden){!u&&Qe()&&y();return}let q=a("el-c"),Y=q.scrollTop,ne=u.schedule_items||[];d(a("el-t"),u.name),q.
textContent="";let we=i("p","cb-el-a");we.append(i("span","",u.is_enabled?"Encendida: entra en la radio":"Apagada: no suena"),Q(u)),q.append(we);let ze=i("div","cb-el-s");ze.append(i("h3","","Ponerla ahora por un rato"));
let Oe=i("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([Le,Ge])=>{let ca=m(Ge,()=>ta(u,Le));ca.disabled=le||!Number(u.num_songs),Oe.append(ca)}),ze.append(Oe),u.is_jingle||q.append(ze);let Ae=i("div","cb-e\
l-s");if(Ae.append(i("h3","","Cuándo suena")),u.type!=="default")Ae.append(i("p","cb-nota",et("Suena "+ea(u))));else{let Le=i("div","cb-tres cb-dos-t");if([["Todo el día",()=>{ne.length?E("¿Que suene todo el día?","<\
p>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",c],["Sí",()=>{c(),he=null,me(u,[],"Ahora suena todo el día.")},"fuerte"]]):(he=null,Ne())},!ne.length&&!he],["A ciertas horas",()=>{ne.length||(he=he||
ia(),Ne())},!!ne.length||!!he]].forEach(([Ge,ca,ha])=>{let wa=m(Ge,ca,"");wa.setAttribute("aria-pressed",String(ha)),Le.append(wa)}),Ae.append(Le),ne.length){let Ge=i("ul","cb-el-h");ne.forEach((ca,ha)=>{let wa=i("li"),Pa=i(
"button","cb-redondo");Pa.innerHTML=n.quitar,Pa.setAttribute("aria-label","Quitar "+We(ca)),Pa.disabled=le,Pa.onclick=()=>{ne.length===1?E("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes \
apagarla.</p>",[["Dejarla",c],["Que suene todo el día",()=>{c(),me(u,[],"Ahora suena todo el día.")}]]):me(u,ne.filter((Fa,Ua)=>Ua!==ha),"Listo: ya no suena a esa hora.")};let Ca=We(ca);wa.append(i("span","",Ca.charAt(
0).toUpperCase()+Ca.slice(1)),Pa),Ge.append(wa)}),Ae.append(Ge)}he?Ae.append(Je(u,ne)):ne.length&&Ae.append(m("Agregar otras horas",()=>{he=ia(),Ne()}))}q.append(Ae);let De=z?z.filter(Le=>Le.l.includes(u.id)):null,la=i("\
div","cb-el-s");la.append(i("h3","","Canciones"+(De?" ("+De.length+")":"")));let ga=i("div","cb-dos"),Ue=m("",()=>S(u)),f=m("",()=>J(u.id));Ue.innerHTML=n.mas+"Agregar",f.innerHTML=Cn.sube+"Subir de mi equipo",ga.append(
Ue,f),la.append(ga);let k=i("ul","cb-el-m");De?De.length?De.slice(0,Ie).forEach(Le=>{let Ge=i("button","cb-redondo");Ge.innerHTML=n.quitar,Ge.setAttribute("aria-label","Quitar «"+Le.t+"» de la lista"),Ge.disabled=le||Le.
deCarpeta.includes(u.id),Ge.onclick=()=>ye(async()=>(await Me(u,[Le],!1),e.hizo("quito","Quitó «"+Le.t+"» de la lista «"+u.name+"»",{t:Le.t,lista:u.name}),"«"+Le.t+"» ya no está en esta lista. Sigue guardada en la \
radio.")),k.append(o(Le,Ge))}):k.append(i("li","cb-vacio","Todavía no tiene canciones.")):k.append(i("li","cb-vacio","Trayendo sus canciones…")),la.append(k),De&&De.length>Ie&&la.append(m("Ver más",()=>{Ie+=100,Ne()})),
q.append(la);let B=i("p","cb-el-f"),re=m("Cambiar el nombre",()=>r(u),"cb-enlace"),Ye=m("Borrar la lista",()=>pe(u),"cb-enlace");B.append(re,Ye),q.append(B),q.scrollTop=Y}let ia=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:0\
0"});function Je(u,q){let Y=i("div","cb-el-n"),ne=i("div","cb-dias");ne.setAttribute("role","group"),ne.setAttribute("aria-label","Qué días"),rt.forEach((f,k)=>{let B=m(f.slice(0,2).replace(/^./,re=>re.toUpperCase()),()=>{
he.d=he.d.includes(k+1)?he.d.filter(re=>re!==k+1):he.d.concat([k+1]),B.setAttribute("aria-pressed",String(he.d.includes(k+1))),Ue()},"");B.setAttribute("aria-pressed",String(he.d.includes(k+1))),B.setAttribute("aria-labe\
l",f),ne.append(B)});let we=i("div","cb-dos"),ze=(f,k)=>{let B=i("label","",f),re=i("input");return re.type="time",re.value=he[k],re.oninput=re.onchange=()=>{he[k]=re.value,Ue()},B.append(re),B};we.append(ze("Empieza","d\
e"),ze("Termina","a"));let Oe=f=>{let[k,B]=String(f||"").split(":").map(Number);return isNaN(k)||isNaN(B)?null:k*100+B},Ae=()=>({start_time:Oe(he.de),end_time:Oe(he.a),start_date:null,end_date:null,days:he.d.length===7?[]:
he.d.slice().sort()}),De=i("p","cb-frase"),la=i("div","cb-dos"),ga=m("Guardar",()=>{let f=Ae();me(u,q.concat([f]),et("Listo: suena "+We(f))).then(k=>{k&&(he=null,Ne())})},"cb-fuerte"),Ue=()=>{let f=Ae(),k=he.d.length?f.start_time==
null||f.end_time==null?"Elige las dos horas.":f.start_time===f.end_time?"Empieza y termina a la misma hora.":"":"Elige al menos un día.";d(De,k||et("Suena "+We(f)+(f.end_time<f.start_time?" del día siguiente":""))+" Si\
 a esa hora ya suena otra, se turnan."),De.dataset.tono=k?"ojo":"",ga.disabled=le||!!k};return la.append(m("Cancelar",()=>{he=null,Ne()}),ga),Y.append(ne,we,De,la),Ue(),Y}function pa(u,q,Y){E(u,'<label>Nombre<input id="c\
b-nuevo" type="text" maxlength="80" autocomplete="off"></label>',[["Cancelar",c],["Guardar",()=>{let we=a("nuevo").value.trim();we&&(c(),Y(we))},"fuerte"]]);let ne=a("nuevo");ne.value=q,ne.focus({preventScroll:!0})}let r=u=>pa(
"Cambiar el nombre",u.name,q=>ye(async()=>(await l("playlist/"+u.id,{method:"PUT",json:{name:q}}),e.hizo("lista","La lista «"+u.name+"» ahora se llama «"+q+"»",{lista:q}),"Ahora se llama «"+q+"»."))),F=()=>pa("Crea\
r una lista","",u=>ye(async()=>{let q=await l("playlists",{method:"POST",json:{name:u,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,
avoid_duplicates:!0,backend_options:[],schedule_items:[]}});e.hizo("lista","Creó la lista «"+u+"»",{lista:u}),await N(!0);let Y=T.find(ne=>q&&ne.id===q.id)||T.filter(ne=>ne.name===u).pop();return Y&&$(Y.id),"«"+u+"» \
está creada y apagada. Agrégale canciones y enciéndela."})),pe=u=>{E("¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, borrarla",()=>{c(),Re(
u,null,()=>ye(async()=>(await l("playlist/"+u.id,{method:"DELETE"}),e.hizo("borro","Borró la lista «"+u.name+"»",{lista:u.name}),z=null,y(),"La lista «"+u.name+"» se borró.")))}],["No borrarla",c,"fuerte"]]),a("hoj\
a-c").firstChild.textContent="Se borra «"+u.name+"»"+(Number(u.num_songs)?", con "+yt(Number(u.num_songs)):"")+" y sus horas."},g=!1,D=0,U="",ae=0,fe=new Set,ke=80;function h(u,q){let Y=a("eb-dice");d(Y,u),Y.dataset.tono=
q?"mal":"bien"}function S(u){g=!0,D=u?u.id:0,U="",ae=0,fe.clear(),ke=80,a("eb-q").value="",d(a("eb-t"),u?"Agregar a «"+u.name+"»":"Poner otra"),h(""),a("eb").hidden=!1,C(!0),A.abrir(Se),w(),a("eb-l").scrollTop=0,(e.movil?
a("eb-x"):a("eb-q")).focus({preventScroll:!0}),de(!u).then(w,q=>{q.cerrada?(Se(),e.entrar()):h("No se pudieron traer las canciones. Revisa el internet.",!0)})}function Se(){a("eb").hidden||(a("eb").hidden=!0,g=!1,H(),C(!1),
A.cerrar(Se))}function o(u,...q){let Y=i("li"),ne=i("button","cb-redondo cb-oir"),we=P(u),ze=i("span","cb-emi-c");return ne.innerHTML=we?n.pausa:n.play,we&&ne.classList.add("on"),ne.setAttribute("aria-label",(we?"Parar «":
"Oír solo tú «")+u.t+"»"),ne.onclick=()=>K(u),ze.append(i("b","",u.t),i("small","",[u.a,Rt(u.s)].filter(Boolean).join(" · "))),Y.append(ne,ze,...q),Y}function w(){if(!g)return;let u=a("eb-l"),q=a("eb-g"),Y=u.scrollTop;
if(q.textContent=u.textContent="",!z){u.append(i("li","cb-vacio","Trayendo las canciones de la radio…"));return}let ne=T.find(De=>De.id===D),we=De=>z.filter(la=>la.l.includes(De)).length;[["","Todas",z.length]].concat(
G().filter(De=>De.id!==D).map(De=>[De.id,De.name,we(De.id)]).filter(De=>De[2])).forEach(([De,la,ga])=>{let Ue=m(la+" "+ga,()=>{U=De,ke=80,u.scrollTop=0,w()},"");Ue.setAttribute("aria-pressed",String(U===De)),q.append(Ue)});
let ze=lr(a("eb-q").value).split(/\s+/).filter(Boolean),Oe=z.filter(De=>(!U||De.l.includes(U))&&ze.every(la=>De.q.includes(la)));if(Oe.slice(0,ke).forEach(De=>{if(ne){let k=De.l.includes(ne.id),B=fe.has(De.id),re=i("butt\
on","cb-redondo cb-emi-mar");re.innerHTML=k||B?n.bien:n.mas,re.disabled=k,re.setAttribute("aria-pressed",String(k||B)),re.setAttribute("aria-label",k?"Ya está en la lista":(B?"Quitar":"Agregar")+" «"+De.t+"»"),re.onclick=
()=>{B?fe.delete(De.id):fe.add(De.id),w()},u.append(o(De,re));return}let la=ae===De.id,ga=o(De),Ue=ga.children[1],f=m("",()=>{ae=la?0:De.id,w()},"cb-emi-c");if(f.append(...Ue.childNodes),f.setAttribute("aria-expanded",String(
la)),Ue.replaceWith(f),u.append(ga),la){let k=i("div","cb-emi-o"),B=m("Que siga",()=>ee(De),"cb-fuerte"),re=m("Ponerla ya",()=>Pe(De));B.disabled=re.disabled=le,k.append(B),te()||k.append(re),ga.append(k),ga.dataset.elegida=
"true"}}),Oe.length>ke){let De=i("li");De.append(m("Ver más",()=>{ke+=100,w()})),u.append(De)}Oe.length||u.append(i("li","cb-vacio","No hay ninguna con ese nombre.")),u.scrollTop=Y;let Ae=fe.size;d(a("eb-ok"),ne&&Ae?"Ag\
regar "+Ae:"Listo"),ne?h(Ae?"":"Toca el + de las que quieras."):a("eb-dice").textContent||h("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{ke=80,a("eb-l").scrollTop=0,w()},a("eb-x").onclick=Se,a("eb-ok").onclick=
()=>{let u=T.find(Y=>Y.id===D),q=[...fe].map(Y=>z.find(ne=>ne.id===Y)).filter(Boolean);Se(),u&&q.length&&ye(async()=>(await Me(u,q,!0),e.hizo("lista","Agregó "+yt(q.length)+" a la lista «"+u.name+"»",{lista:u.name,n:q.
length}),q.length===1?"«"+q[0].t+"» ya está en la lista.":"Se agregaron "+yt(q.length)+"."))};let P=u=>e.oir().es("c"+u.id)&&e.oir().suena();function H(){let u=e.oir(),q=u.va();q&&q.k[0]==="c"&&u.parar()}function K(u){
let q=e.oir();if(P(u)){q.parar();return}q.tocar({k:"c"+u.id,t:u.t,a:u.a,u:"/api/station/"+e.CFG.shortcode+"/file/"+u.id+"/play",s:u.s})}let Z=0;function V(u,q){let Y=new Map;return u&&q.filter(ne=>ne.l.includes(u.id)).forEach(
ne=>{let we=ne.path.split("/").slice(0,-1).join("/");we&&Y.set(we,(Y.get(we)||0)+1)}),[...Y].sort((ne,we)=>we[1]-ne[1]).map(ne=>ne[0])[0]||qs}function J(u){Z=u||0,a("emi-file").value="",a("emi-file").click()}let ge=()=>{
let u=G().filter(ne=>!ne.is_jingle);E("Subir música",'<p>Elige a qué lista va. Puedes subir varias a la vez.</p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",c],["Elegir las canciones",()=>{let ne=Number(
a("aqui").value)||0;c(),J(ne)},"fuerte"]]);let q=a("aqui");u.forEach(ne=>{let we=i("option","",ne.name);we.value=ne.id,q.append(we)});let Y=i("option","","Ninguna por ahora");Y.value=0,q.append(Y)};a("emi-file").onchange=
()=>{let u=[...a("emi-file").files],q=u.filter(ne=>(/^audio\//.test(ne.type)||xs.test(ne.name))&&ne.size<314572800),Y=T.find(ne=>ne.id===Z);if(u.length){if(!q.length){ie("Eso no es música que la radio pueda tocar. Prueba\
 con un MP3.",!0);return}ye(async()=>{let ne=V(Y,await de()),we=Object.assign([],{nombres:new Set}),ze=[];for(let[Ae,De]of q.entries()){let la=q.length>1?" ("+(Ae+1)+" de "+q.length+")":"",ga=De.name.lastIndexOf("."),Ue=De.
name.slice(0,ga).normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",f=De.name.slice(ga).toLowerCase(),k="Subiendo «"+Ue.slice(0,60)+"»"+la,B=en(Ue)+f;for(let re=2;z.some(Ye=>Ye.path===ne+"/"+B)||
we.nombres.has(B);re++)B=en(Ue)+"-"+re+f;we.nombres.add(B),ie(k+"…");try{await e.enviar(De,ne,B,(Ge,ca)=>ie(ca||k+"… "+Math.round(Ge*100)+" %"));let re=null;for(let Ge=0;Ge<6&&!re;Ge++)Ge&&await po(700*Ge),re=await e.
buscar(ne,B);if(!re)throw new Error("no aparece");let Ye=String(re.media.title||""),Le=Ue.split(/\s+[-–]\s+/);(!Ye||en(Ye.replace(/\.\w{2,5}$/,""))===B.slice(0,-f.length))&&await l("file/"+re.media.id,{method:"PUT",json:Le.
length>1?{title:Le.slice(1).join(" - "),artist:Le[0]}:{title:Ue}}).catch(()=>{}),we.push(re.media.id)}catch(re){if(re.cerrada)throw re;ze.push(De.name)}}if(!we.length)throw $e("No se pudo subir. Revisa el internet e inte\
nta otra vez.");let Oe=(await de(!0)).filter(Ae=>we.includes(Ae.id));return Y&&await Me(Y,Oe,!0),e.mesa().refrescar(),e.hizo("subio","Subió "+yt(we.length)+(Y?" a la lista «"+Y.name+"»":""),{n:we.length,lista:Y?Y.name:
""}),(we.length===1?"«"+(Oe[0]?Oe[0].t:"La canción")+"» ya está en la radio":"Ya están en la radio "+yt(we.length))+(Y?", en «"+Y.name+"».":".")+(ze.length?" No se pudo con "+yt(ze.length)+".":"")})}};function je(){
if(e.yo().fase!=="lista"){E("Estás al aire","<p>Para reiniciar la radio, termina primero tu programa.</p>",[["Entendido",c,"fuerte"]]);return}let u=te();E("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. \
Se corta para todos los oyentes unos 20 segundos y vuelve sola con su programación.</p>"+(u?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",c],["Sí, reiniciarla",
()=>{c(),ye(async()=>{Be("Reiniciando la radio…"),await l("restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await po(4e3);for(let q=0;q<12;q++){let Y=await l("status").catch(()=>null);if(Y&&Y.backendRunning&&
Y.frontendRunning)return"La radio ya volvió. Dale unos segundos y debe sonar.";await po(2500)}throw $e("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let Te=()=>!a("el").hidden||!a("e\
b").hidden,_e=u=>{let q=Ha(e.zona(),new Date(u*1e3));return It(Math.floor(q.m/60),q.m%60)};function Ce(){let u=ue(),q=te(),Y=Date.now()/1e3;d(a("emi-t"),q==="yo"?"Tú, en vivo":u?u.t:"Mirando qué suena…"),d(a("emi-a"),
q==="yo"?"La programación espera a que termines":u?[u.a,q?"en vivo":u.de?"de «"+u.de+"»":""].filter(Boolean).join(" · "):"");let ne=u&&!q?u.s:0,we=ne?Math.max(0,Math.min(ne,Y-u.en)):0,ze=a("emi-pr");ze.parentNode.hidden=
!ne,ze.style.transform=`scaleX(${ne?we/ne:0})`,d(a("emi-r1"),ne?Rt(we):""),d(a("emi-r2"),ne?Rt(ne):""),a("emi-r1").parentNode.hidden=!ne;let Oe=a("emi-vivo");Oe.hidden=!q,q&&d(Oe,q==="yo"?"Lo que pongas aquí suena cuando\
 termines. Para poner música en tu programa, usa «Música».":"Está transmitiendo "+q+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!q;let Ae=e.np()&&e.np().listeners&&e.np().listeners.current||
0;a("emi-n").hidden=!Ae,d(a("emi-n"),Ae===1?"1 oyente":Ae+" oyentes"),a("emi-salta").disabled=a("emi-pon").disabled=le||L!=="lista",ra()}function ra(){let u=e.oir(),q=a("emi-oye"),Y=u.radio()&&u.suena(),ne=te()==="yo",we=String(
Y);q.hidden=!u.hayRadio()||e.yo().fase==="graba"||e.yo().fase==="conectando",q.dataset.va!==we&&(q.dataset.va=we,q.setAttribute("aria-pressed",we),q.firstChild.innerHTML=Y?n.pausa:n.play),d(q.querySelector("b"),Y?"Dejar \
de escuchar":ne?"Oír cómo sale":"Escuchar la radio"),d(q.querySelector("small"),Y?u.comoVa()||(ne?"Así te oyen, entre 20 segundos y un minuto detrás":"Lo que cambies aquí lo oyes unos segundos después"):ne?"Tu prog\
rama, como lo oyen todos":"Como la oyen todos ahora mismo"),a("emi-vol").hidden=!Y||e.sinVolumen}let sa="";function fa(){ra();let u=e.oir().va(),q=u?u.k+u.pausa:"";q!==sa&&(sa=q,w(),Ne())}a("emi-oye").onclick=()=>e.escuchar();
{let u=a("emi-vol").querySelector("input");u.value=e.O.volRadio==null?100:e.O.volRadio,u.oninput=()=>e.oir().volumen(Number(u.value))}function ya(){let u=a("emi-dice"),q=a("p-radio");if(q.dataset.e=L==="cargando"&&T.length?
"lista":L,u.textContent="",L==="cerrada"){u.append(i("p","cb-aviso","Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí."));let Y=i("a","cb-fuerte","Entrar al panel");Y.href="/login",Y.target=
"_blank",Y.rel="noopener",u.append(Y,m("Ya entré",()=>{L="nada",N(!0)}))}else if(L==="error")u.append(i("p","cb-aviso","No se pudo hablar con la radio. Revisa el internet."),m("Intentar otra vez",()=>{L="nada",N(!0)}));else if(L===
"cargando"&&!T.length)u.append(i("p","cb-aviso","Mirando cómo está la radio…"));else if(X){let Y=i("p","cb-aviso",X.t);Y.dataset.tono=X.mal?"mal":"bien",u.append(Y)}else if(se){let Y=i("p","cb-aviso","La radio está a\
pagada: no suena.");Y.dataset.tono="mal",u.append(Y,m("Encenderla",je,"cb-fuerte"))}Ce(),(L==="lista"||T.length)&&(La(),Oa(),Ra()),Ne(),w()}function La(){let u=a("emi-cola");if(u.textContent="",!b.length){u.append(i("li",
"cb-vacio","La radio está eligiendo lo que sigue."));return}let q=te();b.forEach(Y=>{let ne=i("li"),we=i("span","cb-emi-c");if(we.append(i("b","",Y.t),i("small","",[Y.a,Y.de?"«"+Y.de+"»":Y.pedida?"la pidió un oyente":
"la pusiste tú"].filter(Boolean).join(" · "))),ne.append(i("time","",Y.va?"Enseguida":Y.en&&!q?_e(Y.en):"Después"),we),!Y.va&&Y.id){let ze=i("button","cb-redondo");ze.innerHTML=n.quitar,ze.disabled=le,ze.setAttribute(
"aria-label","Quitar «"+Y.t+"»"),ze.onclick=()=>qe(Y),ne.append(ze)}u.append(ne)})}function Oa(){let u=Ha(e.zona()),q=a("emi-dias"),Y=a("emi-prog");if(q.dataset.de!==u.d+oe){q.dataset.de=u.d+oe,q.textContent="";for(let Ue=0;Ue<
7;Ue++){let f=ct(u.d,Ue),k=m(Ue===0?"Hoy":Ue===1?"Mañana":rt[qt(f)-1].replace(/^./,B=>B.toUpperCase()),()=>{oe=Ue,Oa()},"");k.setAttribute("aria-pressed",String(Ue===oe)),q.append(k)}}let ne=Et(u.d)+oe,we=[];T.filter(Ue=>Ue.
is_enabled&&!Ue.is_jingle&&Number(Ue.num_songs)).forEach(Ue=>(Ue.schedule_items||[]).forEach(f=>{let k=gt(f.start_time),B=gt(f.end_time);St(f,ne)&&we.push({l:Ue,p:k,q:B,x:f}),B<k&&B>0&&St(f,ne-1)&&we.push({l:Ue,p:0,q:B,x:f,
sigue:!0})})),we.sort((Ue,f)=>Ue.p-f.p||Ue.q-f.q),Y.textContent="";let ze=we.length;if(oe===0)for(let Ue=we.length-1;Ue>=0;Ue--)we[Ue].q>we[Ue].p&&u.m>=we[Ue].q+1&&we.splice(Ue,1);we.forEach(({l:Ue,p:f,q:k,x:B,sigue:re})=>{
let Ye=j(Ue),Le=oe===0&&u.m>=f&&(u.m<k||k<f),Ge=m("",()=>Ye?e.misProgramas():$(Ue.id),"cb-emi-p"),ca=i("span","cb-emi-c");ca.append(i("b","",Ue.name),i("small","",(Ye?"Tu programa":re?"Sigue desde anoche, hasta las "+ce(
vn(k)):"Hasta las "+ce(B.end_time))+(Le?" · ahora":""))),Ge.append(i("time","",re?"12:00 a. m.":Vt(B.start_time)),ca),Ge.insertAdjacentHTML("beforeend",Cn.ve);let ha=i("li");Le&&(ha.dataset.ya="true"),ha.append(Ge),Y.append(
ha)}),we.length||Y.append(i("li","cb-vacio",ze?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let Oe=G().filter(Ue=>Ue.is_enabled&&Number(Ue.num_songs)&&!(Ue.schedule_items||[]).length),
Ae=Oe.filter(Ue=>Ue.type==="default"&&!Ue.is_jingle).map(Ue=>"«"+Ue.name+"»"),De=Oe.filter(Ue=>Ue.type!=="default"||Ue.is_jingle).map(Ue=>"«"+Ue.name+"» "+ea(Ue)),la=_(T,ne),ga=a("emi-resto");ga.dataset.tono=la.length?
"ojo":"",d(ga,[la.length?et("No hay ninguna lista "+Ee(la))+" La radio se queda en silencio.":Ae.length?(ze?"El resto del día ":"Todo el día ")+(Ae.length>1?"se mezclan ":"suena ")+at(Ae)+".":"",De.length?et((la.length||
Ae.length?"También ":"Entre canciones ")+(De.length>1?"suenan ":"suena ")+at(De)):""].filter(Boolean).join(" "))}function Ra(){let u=a("emi-l");u.textContent="",G().sort((q,Y)=>Number(Y.is_enabled)-Number(q.is_enabled)||
q.name.localeCompare(Y.name,"es")).forEach(q=>{let Y=i("li"),ne=m("",()=>$(q.id),"cb-emi-n"),we=ea(q);ne.append(i("b","",q.name),i("small","",[yt(Number(q.num_songs)||0),q.total_length?jt(q.total_length):"",q.is_enabled?
we:"apagada"].filter(Boolean).join(" · "))),Y.dataset.si=String(!!q.is_enabled),Y.append(ne,Q(q)),u.append(Y)})}a("emi-salta").onclick=Ze,a("emi-pon").onclick=()=>S(),a("emi-nueva").onclick=F,a("emi-sube").onclick=ge,a(
"emi-reinicia").onclick=je,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=y,["el","eb"].forEach(u=>a(u).addEventListener("click",q=>{q.target===a(u)&&(u==="el"?y:Se)()})),setInterval(()=>{document.
hidden||!e.seVe()||(Ce(),Date.now()-W>12e3&&L==="lista"&&!le&&!Te()&&(W=Date.now(),N(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&L==="cerrada"&&e.seVe()&&(L="nada",N(!0))});
let Va=u=>Math.floor(Date.parse(u)/1e3)||null,Ba=u=>new Date(u*1e3).toISOString();async function Ya(u,q){if(u==="historial")return Ja(await l("history?start="+encodeURIComponent(Ba(Number(q.desde)||0))+"&end="+encodeURIComponent(
Ba(Number(q.hasta)||Date.now()/1e3)))).map(Y=>Object.assign(O(Y.song),{cuando:Y.played_at,dura:Y.duration||0,lista:Y.playlist||"",locutor:Y.streamer||"",antes:Y.listeners_start||0,despues:Y.listeners_end||0}));if(u==="tr\
ansmisiones"){let[Y,ne]=await Promise.all([l("streamers/broadcasts?per_page=300"),l("files?searchPhrase=10_Programas").catch(()=>[])]),we=new Map(Ja(ne).map(ze=>[String(ze.path).split("/").pop(),ze]));return Ja(Y).map(ze=>{
let Oe=Va(ze.timestampStart),Ae=ze.recording&&we.get(ze.recording.path.split("/").pop()),De=Ae&&!/^stream[\s_]+\d/i.test(Ae.title||"")?O(Ae):null;return{id:ze.id,desde:Oe,hasta:ze.timestampEnd?Va(ze.timestampEnd):null,t:De?
De.t:"",a:De?De.a:"",s:ze.streamer&&ze.streamer.display_name||"",archivo:Ae?Ae.id:null,programa:null}})}if(u==="oir"&&Number(q.archivo))return e.oirPrograma(Number(q.archivo));throw Object.assign(new Error("no"),{motivo:"\
no"})}return{oido:fa,abrir:()=>{oe=0,L!=="lista"||Date.now()-W>4e3?N(!0):ya()},trae:Ya,abierta:Te,tecla:u=>u.key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(y(),!0):(Se(),!0),_:()=>({e:L,cola:b,listas:T.map(u=>({id:u.
id,n:u.name,si:u.is_enabled,h:(u.schedule_items||[]).length,c:u.num_songs,o:u.backend_options})),todas:z?z.length:0,aviso:X,ocupado:le,una:ve})}}var fr=e=>{e=Math.max(0,Math.floor(e||0));let a=Math.floor(e/3600),n=Math.floor(e/60)%60;return(a?a+":"+String(n).padStart(2,"0"):n)+":"+String(e%60).padStart(2,"0")},pr=e=>`
        <div class="cb-oye" id="cb-oye" role="group" aria-label="Lo que estás escuchando" hidden>
          <button type="button" class="cb-redondo" id="cb-oye-va" aria-label="Pausar">${e.pausa}</button>
          <p><b id="cb-oye-t"></b><small id="cb-oye-s"></small></p>
          <button type="button" class="cb-redondo" id="cb-oye-x" aria-label="Dejar de escuchar">${e.quitar}</button>
        </div>`;function mr(e){let{$:a,I:n,O:E,recordar:c,CFG:C,limpiarTitulo:A}=e,l=(te,ue)=>{te.textContent!==ue&&(te.textContent=ue)},p=null,d=null,i="",m=!1,L=0,b=e.radio?e.radio(()=>{d&&d.radio&&Ve()}):null;function T(){
if(p)return p;p=new Audio,p.preload="auto",p.setAttribute("playsinline","");let te=ue=>()=>{d&&!d.radio&&p.getAttribute("src")&&ue()};return["play","playing","pause","waiting","loadedmetadata","seeked"].forEach(ue=>p.addEventListener(
ue,te(Ve))),p.addEventListener("pause",te(j)),p.addEventListener("timeupdate",te(()=>{Date.now()-L>5e3&&(L=Date.now(),j(),ie())})),p.addEventListener("ended",te(()=>{let ue=d;v(ue.k),X(),ue.acaba&&ue.acaba()})),p.addEventListener(
"error",te(()=>{let ue=d;X(),ue.falla&&ue.falla()})),p}let z=()=>!!d&&(d.radio?b.sonando():!!p&&!p.paused&&!p.ended);function se(te){if(d&&d.k===te.k){oe();return}X(),d=Object.assign({},te),e.calla(),e.sesion();let ue=T(),
xe=te.sigue&&E.oidos&&E.oidos[te.k];e.audifonos.por(ue),ue.volume=(E.volOido==null?100:E.volOido)/100,ue.src=te.u,L=Date.now(),xe&&xe.s<(te.s||1e9)-20&&ue.addEventListener("loadedmetadata",()=>{d&&d.k===te.k&&xe.s<ue.duration-
10&&(ue.currentTime=xe.s)},{once:!0});let ee=ue.play();ee&&ee.catch(()=>Ve()),Ve()}function oe(){if(d){if(d.radio)b.sonando()?b.pause():le();else if(p.paused){e.calla(),e.sesion();let te=p.play();te&&te.catch(()=>Ve())}else
p.pause();Ve()}}function X(){let te=d;if(te){if(te.radio||j(),d=null,te.radio)b.pause();else{p.pause(),p.removeAttribute("src");try{p.load()}catch{}}e.sesion(),Ve()}}function R(te){if(!d||d.radio)return;let ue=isFinite(p.
duration)&&p.duration?p.duration:d.s||0;p.currentTime=Math.max(0,ue?Math.min(te,ue-.5):te),Ve()}function W(){if(b){if(d&&d.radio){oe();return}X(),d={k:"radio",radio:!0},e.calla(),le(),Ve()}}function le(){e.sesion();let te=b.
audio();e.audifonos.por(te),O(),b.play()}function O(te){te!=null&&(E.volRadio=te,c()),b&&(b.audio().volume=(E.volRadio==null?100:E.volRadio)/100)}let v=te=>{E.oidos&&E.oidos[te]&&(delete E.oidos[te],c())};function j(){if(!d||
!d.sigue||!(p.duration>0))return;let te=Math.floor(p.currentTime);if(te<90||te>p.duration-30){te>p.duration-30&&v(d.k);return}let ue=E.oidos=E.oidos||{};ue[d.k]={s:te,en:Date.now()},Object.keys(ue).sort((xe,ee)=>ue[ee].en-
ue[xe].en).slice(20).forEach(xe=>delete ue[xe]),c()}let G=()=>{let te=e.np(),ue=te&&te.now_playing&&te.now_playing.song;return{t:A(ue&&ue.title)||C.station,a:A(ue&&ue.artist),foto:ue&&ue.art}},N=(te,ue)=>["play","pause",
"stop","seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(xe=>{try{te.setActionHandler(xe,ue[xe]||null)}catch{}});function de(){let te=navigator.mediaSession;if(!te)return;if(!d||e.yo().fase!=="li\
sta"){if(m&&(m=!1,i="",e.yo().fase==="lista")){N(te,{});try{te.metadata=null,te.playbackState="none",te.setPositionState&&te.setPositionState()}catch{}}return}let ue=d.radio?G():d,xe=[d.k,ue.t,ue.a,ue.foto].join("|");if(m=
!0,xe!==i){i=xe;try{let Ze=ue.foto||C.logo;te.metadata=new MediaMetadata({title:ue.t,artist:ue.a||C.station,album:d.radio?"En vivo":"Cabina · Avivando el Fuego",artwork:[96,192,512].map(qe=>({src:Ze,sizes:qe+"x"+qe}))})}catch{}
let ee=()=>{z()||oe()},Pe=()=>{z()&&oe()};if(N(te,d.radio?{play:ee,pause:Pe,stop:Pe}:{play:ee,pause:Pe,stop:X,seekbackward:Ze=>R(p.currentTime-(Ze&&Ze.seekOffset||15)),seekforward:Ze=>R(p.currentTime+(Ze&&Ze.seekOffset||
15)),seekto:Ze=>{Ze&&Ze.seekTime!=null&&R(Ze.seekTime)}}),d.radio&&te.setPositionState)try{te.setPositionState()}catch{}}try{te.playbackState=z()?"playing":"paused"}catch{}ie()}function ie(){let te=navigator.mediaSession;
if(!(!m||!d||d.radio||!te||!te.setPositionState||!(p.duration>0)||!isFinite(p.duration)))try{te.setPositionState({duration:p.duration,position:Math.min(p.currentTime,p.duration),playbackRate:p.playbackRate||1})}catch{}}let ye={
connecting:"Conectando…",buffering:"Cargando…",reconnecting:"Se cortó. Vuelve sola…",offline:"Sin internet. Vuelve sola.",tap:"Toca para seguir",paused:"En pausa",idle:"En pausa"},$e=()=>b&&ye[b.estado()]||"";function Be(){
de();let te=a("oye"),ue=!d||d.radio&&e.conBoton();if(te.hidden!==ue&&(te.hidden=ue),ue)return;let xe=z(),ee=a("oye-va"),Pe=/^(aire|volviendo)$/.test(e.yo().fase);if(ee.dataset.va!==String(xe)&&(ee.dataset.va=String(xe),ee.
innerHTML=xe?n.pausa:n.play,ee.setAttribute("aria-label",xe?"Pausar":"Seguir escuchando")),d.radio){let qe=G();l(a("oye-t"),Pe?"Así sale tu programa":"La radio"),l(a("oye-s"),$e()||(Pe?"Entre 20 segundos y un minuto det\
rás":"«"+qe.t+"»"));return}let Ze=isFinite(p.duration)&&p.duration?p.duration:d.s||0;l(a("oye-t"),d.t),l(a("oye-s"),(xe&&p.readyState<2?"Cargando…":fr(p.currentTime)+(Ze?" de "+fr(Ze):""))+" · solo tú")}function Ve(){
Be(),e.cambia()}return a("oye-va").onclick=oe,a("oye-x").onclick=X,setInterval(()=>{(d||m)&&Be()},500),window.addEventListener("pagehide",()=>{d&&!d.radio&&j()}),{tocar:se,alternar:oe,parar:X,ir:R,oirRadio:W,volumen:O,comoVa:$e,
suena:z,pintar:Be,activo:()=>!!d,es:te=>!!d&&d.k===te,radio:()=>!!d&&!!d.radio,hayRadio:()=>!!b,va:()=>d&&!d.radio?{k:d.k,pausa:p.paused,en:p.currentTime,dura:isFinite(p.duration)&&p.duration?p.duration:d.s||0}:null,_:()=>({
k:d?d.k:"",suena:z(),estado:b?b.estado():"",en:d&&!d.radio?p.currentTime:0,dicho:i,mio:m,volumen:d&&!d.radio?p.volume:b&&d?b.audio().volume:null})}}var Ht="audio/webm;codecs=opus",br=[1e3,2e3,4e3,8e3,15e3],Ps=600*1e3,hr=1600,_s=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,da={mic:'<\
svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11.5a7 7 0 0 0 \
14 0M12 18.5V22M8.5 22h7"/></svg>',micno:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 10V5.500a3 3 0 0 0-5.\
900-.8M9 9.500v2a3 3 0 0 0 4.600 2.500M5 11.500a7 7 0 0 0 11 5.700M19 11.500a7 7 0 0 1-.6 2.800M12 18.500V22M8.500 22h7M3.500 3l17 18"/></svg>',atras:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-wid\
th="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.2\
00.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg>',pausa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.50\
0" y="5" width="4" height="14" rx="1.200"/></svg>',sigue:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5.500v13l9-6.500zM16 5h2.600v14H16z"/></svg>',quitar:'<svg viewBox="0 0 24 24" fill="n\
one" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',ojo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" strok\
e-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/></svg>',gente:'<svg viewBox="0 \
0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.800" y="13.500" width="4.400" height="6.50\
0" rx="2"/><rect x="16.800" y="13.500" width="4.400" height="6.500" rx="2"/></svg>',nota:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hi\
dden="true"><path d="M9 18V5.500l10-2V16"/><circle cx="6.300" cy="18" r="2.700"/><circle cx="16.300" cy="16" r="2.700"/></svg>',rayo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-lin\
ecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2.500L4.500 13.500H11l-1 8 8.500-11H12z"/></svg>',efecto:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="r\
ound" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h2.500l2.200-6.500 3.600 13.500 3.200-11 2 6.500 1.300-2.500H21"/></svg>',globo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" \
stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.500h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11h.01M15.500 11h.01"/></svg>',hojita:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor\
" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8.500L19 7.500V21H6zM14 3v5h5M9 12.500h7M9 16.500h5"/></svg>',lupa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentC\
olor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/></svg>',mas:'<svg viewBox="0 0 24 24" fill="none" stroke="currentC\
olor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',bien:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-lineca\
p="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',mango:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-line\
join="round" aria-hidden="true"><path d="M5 8h14M5 12h14M5 16h14"/></svg>',repite:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="t\
rue"><path d="M4 11V9.500A3.500 3.500 0 0 1 7.500 6H18M15 3l3 3-3 3M20 13v1.500a3.500 3.500 0 0 1-3.500 3.500H6M9 21l-3-3 3-3"/></svg>',bocina:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" \
stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>',baja:'<svg viewBox="0 0 24 2\
4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6v12M9.700 9v9M14.300 12.500V18M19 15.500V18"/></svg>',antena:'<svg viewBox="0 0 24 24" \
fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="10" r="1.800"/><path d="M12 12v9M8.500 21h7M7.900 14a6 6 0 0 1 0-8M16.100 6a6 6 0 0\
 1 0 8M5 17a10 10 0 0 1 0-14M19 3a10 10 0 0 1 0 14"/></svg>',punto:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx\
="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.600" fill="currentColor" stroke="none"/></svg>',disco:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin=\
"round" aria-hidden="true"><rect x="3" y="5.500" width="18" height="13" rx="2.500"/><circle cx="8.500" cy="11" r="1.900"/><circle cx="15.500" cy="11" r="1.900"/><path d="M8.500 12.900h7M7.500 18.500l1.300-2.700h6.400l1.3\
00 2.700"/></svg>',hora:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.500"/><path d="M12 7.300\
V12l3.200 2"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},vr=e=>{
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),n=Math.floor(e/60)%60,E=e%60;return(a?a+":":"")+String(n).padStart(2,"0")+":"+String(E).padStart(2,"0")},Os=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
round(e/1048576))+" MB",Rs=(e,a)=>`
<div id="cb" data-fase="lista" data-vista="mic" data-para="vivo">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${a.shortcode}" aria-label="Volver a la radio">${da.atras}</a>
    <nav class="cb-espacios" aria-label="Espacios"><button type="button" data-espacio="mic" aria-current="page">Cabina</button><button type="button" data-espacio="radio">La radio</button><button type="button" data-espaci\
o="reportes">Reportes</button></nav>
    <div class="cb-marca">${e}<h1>Cabina</h1><span class="cb-vivito" aria-hidden="true"><i></i><b id="cb-vivito"></b></span></div>
    <span class="cb-hora" id="cb-hora"></span>
    <button class="cb-pastilla" type="button" data-hoja="ayuda" aria-label="Ayuda"><span>Ayuda</span><b>?</b></button>
  </header>
  <div class="cb-cuerpo">
    <div class="cb-izq">
    <section class="cb-frente" aria-label="Estado y micrófono">${Di(da)}
      <div class="cb-estado">
        <p class="cb-luz" role="status"><i></i><b id="cb-luz">Fuera del aire</b></p>
        <p class="cb-reloj" id="cb-reloj" hidden>00:00</p>
        <p class="cb-suena" id="cb-suena">Buscando la emisora…</p>
        <p class="cb-datos"><span id="cb-oyentes" hidden></span><span id="cb-senal" hidden></span></p>
        <button type="button" class="cb-escucha" id="cb-escucha" aria-pressed="false" hidden><i>${da.play}</i><span>Escuchar la radio</span></button>
      </div>
      <div class="cb-brasa">
        <canvas id="cb-fuego" aria-hidden="true"></canvas>
        <button id="cb-mic" type="button"><span class="cb-i"></span><b>Probar micrófono</b></button>
      </div>
      <p class="cb-dice" id="cb-dice" role="status">Toca el micrófono para probarlo. Esto todavía no sale al aire.</p>
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${er(da)}${mi(da)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${da.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${da.atras}</button>
      <div class="cb-a-dos">${ar(da)}${Bo(da)}</div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${Gn}${tr}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-otra-on" aria-label="Otra página al aire. Quitar su sonido" hidden>Otra página${da.quitar}</button><button type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden\
="true"></i><span></span></button></div>${Pi(da)}${Xo(da)}${pr(da)}
        <div class="cb-mando">${Qn}${_i}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${da.mic}Micrófono</button>
          <button type="button" data-ver="musica">${da.nota}Música</button>
          <button type="button" data-ver="sonidos">${da.efecto}Sonidos</button>
          <button type="button" data-ver="guion">${da.hojita}Guion</button>
          <button type="button" data-ver="mensajes" id="cb-ver-mens">${da.globo}Mensajes<em class="cb-cuantos" hidden></em></button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${da.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
    <div class="cb-centro">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-centro="musica" aria-pressed="true">${da.nota}Música</button><button type="button" data-centro="guion" aria-pressed="false">${da.
hojita}Guion</button></div>
${Ko(da)}
${wi()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${da.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${da.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${ei(da)}
${di(da)}
${Ei()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${da.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${da.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${da.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${da.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>${vi}
      </section>
    </div>
    <div class="cb-espacio">${cr(da)}
${Si()}
    </div>
  </div>
${ai(da)}${Uo(da)}${Oi(da)}${nr(da)}${ur(da)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Ns=e=>Qa?`<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
    <li><b>Tu voz sigue al aire.</b> Puedes leer noticias en X, en Instagram o donde quieras.</li>
    <li>Para eso, abre la Cabina en <b>Safari</b>. Si la abres como aplicación, sin la barra de Safari, el iPhone le cierra el micrófono al salir.</li>
    <li>Si en la otra aplicación <b>suena</b> un video, el iPhone le da el sonido a ella y a ti te calla mientras dure. El video no sale al aire. Déjalo en silencio y no pasa nada.</li>
    <li>Cuando ese sonido termina, tu micrófono vuelve. Si no vuelve, regresa a la Cabina: se conecta sin que toques nada.</li></ul>`:e?`<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
    <li><b>La radio no se corta.</b> Tu teléfono cierra el micrófono a los pocos segundos, y en ese momento sigue tu música: la fila que preparaste o, si no hay canciones, un fondo suave.</li>
    <li><b>¿Quieres hablar mientras lees otra cosa?</b> Usa la pantalla dividida: la Cabina en una mitad y la otra aplicación en la otra. Así tu micrófono sigue abierto.</li>
    <li>Al volver sigues al aire, sin tocar nada. Tu micrófono se conecta otra vez y la Cabina te cuenta qué sonó mientras tanto.</li>
    <li>Si tardas mucho y ya no quedan canciones, sigue la programación de la radio. Cuando regresas, vuelves a entrar con tu micrófono cerrado: lo abres tú.</li>
    <li>Con el teléfono bloqueado puedes pausar la música o pasar a la que sigue desde la pantalla.</li></ul>`:`<h3>Mientras lees otras páginas</h3><ul class="cb-lista">
    <li><b>Tu micrófono sigue abierto.</b> Cambia de pestaña, minimiza la Cabina o abre otro programa: te siguen oyendo igual. Solo se cierra si lo silencias tú.</li>
    <li>Lo que suene en otra página <b>no sale al aire</b>. Ponte audífonos: así tampoco lo recoge tu micrófono. Las otras páginas suenan por donde diga Windows, así que elige ahí esos mismos audífonos.</li>
    ${/Chrome\//.test(navigator.userAgent)?"<li>¿Quieres que los oyentes oigan un video? En <b>Música</b>, toca <b>Pasar el sonido de otra página</b> y elige la pestaña. Tócalo otra vez para quitarlo.</li>":""}
    <li>No cierres la ventana de la Cabina: eso sí termina la transmisión.</li></ul>`,Is=(e,a)=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
    <li><b>Prueba el micrófono.</b> Toca el círculo y habla: el fuego tiene que moverse con tu voz.</li>
    <li><b>Escribe el programa</b> y quién habla.</li>
    <li><b>Pon tu clave de locutor</b> y compruébala. Si el navegador ofrece guardarla, dile que sí.</li>
    <li><b>Toca «Salir al aire».</b> La música de la radio se quita sola y entras tú.</li>
    <li><b>Al acabar, toca «Terminar».</b> La radio sigue sola con su programación, y tu programa queda guardado en <b>Mis programas</b>.</li></ol>
    <h3>Grabar sin salir al aire</h3><ul class="cb-lista">
    <li>Arriba, toca <b>Grabar</b> y luego <b>Empezar a grabar</b>. Tienes lo mismo que en vivo: tu voz con sus efectos, la música, los separadores y los sonidos. Nadie lo oye en la radio.</li>
    <li>¿Te equivocaste? Toca <b>Grabando</b> para hacer una pausa, quita los últimos segundos y sigue desde ahí.</li>
    <li>Al terminar lo oyes, recortas el principio y el final, le pones nombre y dices si es un <b>jingle</b> o un <b>programa</b>.</li>
    <li>Mientras grabas se va guardando en este equipo. Si se cierra la página o se acaba la batería, lo encuentras en <b>Mis programas</b>.</li>
    ${Qa?"<li>En Safari puedes salir de la página mientras grabas: no se detiene. Si otra aplicación usa el sonido, se pone en pausa sola.</li>":a?"<li>Si sales de la página, la grabación se pone en pausa sola.</li>":
"<li>Puedes mirar otras páginas mientras grabas: no se detiene.</li>"}</ul>
    <h3>Mis programas</h3><ul class="cb-lista">
    <li>Se abre arriba, en <b>Programas</b>. Ahí están los que salieron en vivo, los que grabaste y tus jingles. Tócalos para oírlos: solo los oyes tú.</li>
    <li>Con <b>Programar</b> les pones cuándo salen: una vez, cada semana o cada día. Entran solos a esa hora. Si en ese momento estás en vivo, salen cuando termines.</li>
    <li>Un jingle puede sonar <b>entre canciones</b>, con los demás de la radio, o quedar a mano en tus separadores.</li></ul>
    <h3>Un programa entre varios</h3><ul class="cb-lista">
    <li>Toca <b>Invitar a alguien</b> y mándale el enlace por WhatsApp. Lo abre en su teléfono o su computadora y escribe su nombre. No necesita cuenta. Caben hasta cuatro.</li>
    <li>Cuando llegue, toca <b>Dejar entrar</b>. Hablan como en una llamada, y a los dos los oye la radio. Él también oye tu música y tus sonidos.</li>
    <li>Sirve <b>en vivo</b> y también para <b>grabar</b>. Si no has salido al aire ni estás grabando, conversan sin que nadie los oiga: así pueden ensayar.</li>
    <li>Cada invitado tiene su volumen y su botón para cerrarle el micrófono. Con <b>Que te vean</b> enciendes tu cámara; lo que se ve queda entre ustedes, la radio solo manda la voz.</li>
    <li><b>Hablar entre ustedes</b> los saca un momento de la radio, sin cortar la música: sirve para ponerse de acuerdo.</li>
    <li>Con <b>audífonos</b> en los dos lados se oye mucho mejor y sin eco.</li></ul>
    <h3>La radio</h3><ul class="cb-lista">
    <li>Arriba, en <b>La radio</b>, ves lo que está sonando y lo que viene, y puedes cambiarlo: <b>Saltar esta</b>, <b>Poner otra</b> o quitar una de las que vienen.</li>
    <li>En <b>Programación</b> está cada día con sus horas. Toca una para cambiarla.</li>
    <li>En <b>Tus listas de música</b> enciendes y apagas listas, les pones sus horas, les agregas canciones y subes música desde tu equipo.</li>
    <li>Con <b>Ponerla ahora por un rato</b>, una lista suena media hora o una hora y después sigue lo de siempre.</li>
    <li>Si un cambio dejaría la radio en silencio, te avisa antes. Mientras estás en vivo, lo que pongas ahí suena cuando termines.</li></ul>
    <h3>Escuchar desde aquí</h3><ul class="cb-lista">
    <li>Con <b>Escuchar la radio</b> la oyes como la oyen todos. Si cambias algo, lo notas unos segundos después.</li>
    <li>Al aire, ese botón dice <b>Oír cómo sale</b>: es tu programa como le llega a la gente, un rato detrás. Mientras lo oyes, tu música y tus sonidos no te suenan dos veces. Hazlo con audífonos o con el micrófono cerr\
ado.</li>
    <li>Lo que escuches aquí, la radio, un programa guardado o una canción, sigue con la <b>pantalla apagada</b> y en otra aplicación. Desde la pantalla bloqueada lo pausas y lo adelantas.</li>
    <li>Un programa largo sigue donde lo dejaste, aunque cierres la Cabina.</li></ul>
    <h3>Reportes</h3><ul class="cb-lista">
    <li>Cada programa deja su reporte: cuánto duró, cuánta gente te oyó y cuándo, la música que pusiste, quién te acompañó, los mensajes que llegaron y lo que pasó minuto a minuto. Se puede bajar en Excel.</li>
    <li>En <b>Oyentes</b> ves quién oye la radio: de qué país, con qué aparato y cuánto rato. El nombre sale cuando entró con su cuenta o te escribió.</li>
    <li>En <b>La radio</b>, lo que más ha sonado y a qué hora oye más gente. En <b>Lo que se ha hecho</b>, cada cambio y quién lo hizo.</li></ul>
    <h3>Silenciar tu micrófono</h3><ul class="cb-lista">
    <li>Al aire, el botón grande de abajo cierra <b>solo tu voz</b>: la transmisión y la música siguen, y tú te sigues oyendo en los audífonos.</li>
    <li>Sirve para un espacio musical: pon la canción, silencia y habla tranquilo con quien esté contigo.</li>
    <li>Con <b>Hablar al terminar</b>, tu micrófono se abre solo cuando se acaba la canción. Diez segundos antes te avisa y puedes tocar <b>Abrir ya</b> o <b>Dejar cerrado</b>.</li>
    <li>¿Quieres empezar con música? Cierra el micrófono antes de tocar «Salir al aire».</li></ul>
    <h3>Música y separadores</h3><ul class="cb-lista">
    <li>Puedes buscar, oír antes y cambiar canciones <b>mientras hablas</b>: pasar de una parte a otra no corta nada.</li>
    <li><b>Que siga</b> pone esa canción justo después de la que suena.</li>
    <li>En <b>Música</b>, agrega canciones de la radio o de tu equipo. Arrastra las tres rayas para cambiar el orden y toca una para que suene ya.</li>
    <li>Los <b>separadores</b> suenan al tocarlos, encima de la música. Con «Elegir» pones los que quieras a mano.</li>
    <li>Fuera del aire solo lo oyes tú: prueba con confianza.</li>
    <li>Si silencias tu micrófono mientras suena una canción, los oyentes ven el nombre de la canción.</li>
    <li>En la computadora: <b>Espacio</b> toca o pausa la música, del <b>1</b> al <b>9</b> suenan los separadores, <b>M</b> silencia tu micrófono, <b>O</b> es para oírte y <b>E</b> da eco mientras la aprietas.</li></ul>
    <h3>Sonidos</h3><ul class="cb-lista">
    <li>Un toque y suena encima de todo, también con el micrófono cerrado. La música baja sola para que se oiga, y vuelve a subir.</li>
    <li>Están por grupos: pasar de tema, noticias, concursos, público, iglesia y fondos. Con <b>Elegir favoritos</b> dejas a mano los que más usas.</li>
    <li>Los <b>fondos</b> dan vueltas hasta que los quites y se hacen bajitos cuando hablas. Sirven para orar, contar un testimonio o dar noticias.</li>
    <li><b>Redoble</b> suena hasta que lo toques otra vez: entonces entra el platillo. <b>Frenar la música</b> detiene la canción como un disco.</li>
    <li>En <b>Míos</b> añades tus propios sonidos desde este equipo.</li>
    <li>En la computadora, <b>Mayús</b> y un número del <b>1</b> al <b>9</b> tocan tus favoritos.</li></ul>
    <h3>Efectos de tu voz</h3><ul class="cb-lista">
    <li>Un toque deja puesto el efecto y otro lo quita. Apretado, dura lo que lo aprietas: así se usa el eco al final de una frase.</li>
    <li><b>Locutor</b>, para todo el programa. <b>Templo</b>, para leer la Biblia u orar. <b>Eco</b>, para remarcar el final de una frase. <b>Teléfono</b>, para imitar una llamada. <b>Radio antigua</b>, para contar algo \
de antes. <b>Voz profunda</b>, para una presentación solemne.</li>
    <li>Al aire, enciende <b>Probar antes</b> y lo oyes solo tú, en tus audífonos. Si te gusta la voz, toca <b>Sacar al aire</b>.</li></ul>
    <h3>Guion y mensajes</h3><ul class="cb-lista">
    <li>En <b>Guion</b> tienes lo que vas a decir. Puedes ir a la música o a los sonidos y al volver sigue en el mismo renglón.</li>
    <li>En <b>Mensajes</b> llega lo que te escriben los oyentes desde «Escríbenos». Solo lo ves tú; ellos no ven lo de los demás.</li>
    <li>El número rojo son los que no has leído. Tu micrófono y la música se quedan siempre a la vista.</li></ul>
    ${Ns(a)}
    <h3>Oírte mientras hablas</h3><ul class="cb-lista">
    <li>Conecta tus audífonos y toca <b>Oírme en mis audífonos</b>. Oyes tu voz con la música, al momento y como sale al aire.</li>
    <li>El volumen de ahí solo cambia lo que oyes tú.</li>
    <li>Con cable es mejor: los inalámbricos llegan un poco tarde. Si eso te confunde, apágalo y oye solo la música.</li>
    <li>Si te oyes doble, tu micrófono ya te deja oírte por su cuenta: apaga este.</li></ul>
    <h3>Para que salga bien</h3><ul class="cb-lista">
    <li>Usa audífonos y no dejes la radio sonando cerca: se oiría doble.</li>
    <li>Los oyentes te escuchan entre 20 segundos y un minuto después. Es normal: para guiarte al hablar usa <b>Oírme en mis audífonos</b>, que va al momento.</li>
    <li>En el teléfono, conéctalo a la corriente y al wifi.</li>
    <li>Si se va el internet, la cabina vuelve a entrar sola y mientras tanto suena la programación.</li></ul>`],clave:["Poner tu clave de locutor",`<p>Para salir al aire hay una cuenta aparte, la de <b>locutor</b>. Se \
pone una vez, en el panel de la radio:</p><ol class="cb-lista">
    <li>Abre <a href="/station/1/streamers" target="_blank" rel="noopener">Cuentas de streamer/DJ</a> (pide entrar al panel) y en tu cuenta toca <b>Editar</b>.</li>
    <li>En <b>Nombre de usuario del streamer</b> pon uno corto, por ejemplo <b>luis</b>, distinto al del panel.</li>
    <li>En <b>Nombre para mostrar del streamer</b> pon el que verán los oyentes.</li>
    <li>En <b>Contraseña del streamer</b> escribe una nueva y toca <b>Guardar cambios</b>.</li></ol><p>Después vuelve aquí y escríbela. No hace falta reiniciar nada.</p>`],programas:["Con otro programa",`<p>Con BUTT,\
 Mixxx u otra aplicación, usa estos datos:</p><dl class="cb-dl">
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${e.officialHost}</dd><dt>Puerto</dt><dd>${e.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps\
</dd></dl>`]});function gr({CFG:e,letras:a,donde:n,limpiarTitulo:E,movil:c,radio:C}){let A=document.getElementById("webdj-original");A&&(A.hidden=!0);let l=document.getElementById("footer");l&&(l.hidden=!0);let p=document.
createElement("div");p.innerHTML=Rs(a,e).trim(),n.insertAdjacentElement("afterbegin",p.firstChild);let d=document.getElementById("cb"),i=t=>document.getElementById("cb-"+t),m={usuario:"",microfono:"",modo:"voz",kbps:128,
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{m=Object.assign(m,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in m&&(c?m.microfono=m.mic:m.mic&&m.vol>130&&(m.vol=100),delete m.mic);let L=()=>{try{
localStorage.setItem("af:cabina",JSON.stringify(m))}catch{}},b="lista",T=!1,z=!1,se=!1,oe=0,X=0,R=null,W=null,le=null,O=!1,v=0,j=0,G=0,N=0,de=0,ie=!1,ye=null,$e=null,Be=!1,Ve=null,te=null,ue=null,xe=null,ee=!1,Pe=-99,Ze="",
qe=null,ta,ce,Xe,We,ea,_,Ee,Re,Ke,Q,ve,he,Ie,Qe,s=c||Qa||/^Linux (arm|aarch)/i.test(navigator.platform)&&!/CrOS/.test(navigator.userAgent),x=null,$=null,y=!1,me=0,Me=0,Ne=!1,ia,Je=m.microfono||"",pa=0,r=0,F=!1,pe=!1,g="",
D=0,U=new Set,ae=new Float32Array(1024);function fe(){let t=navigator.audioSession;if(!t)return;let M=x||me?"play-and-record":b!=="lista"||ja.activo()||Lo()?"playback":"auto";if(t.type!==M)try{t.type=M}catch{}}function ke(){
if(fe(),!qe){qe=new(window.AudioContext||window.webkitAudioContext);let t=na=>{let ua=qe.createGain();return ua.gain.value=na,ua},M=()=>{let na=qe.createDynamicsCompressor();return na.threshold.value=-3,na.knee.value=0,na.
ratio.value=20,na.attack.value=.002,na.release.value=.2,na};ta=t(1),ce=t(1),Xe=t(0),ea=M(),_=qe.createMediaStreamDestination();try{_.channelCount=2}catch{}ta.connect(ce),ce.connect(ea),ea.connect(_),Ee=t(m.vol/100),ve=t(
1),Re=qe.createBiquadFilter(),Re.type="highpass",Re.frequency.value=80,Ke=qe.createDynamicsCompressor(),Ke.threshold.value=-26,Ke.knee.value=14,Ke.ratio.value=3,Ke.attack.value=.005,Ke.release.value=.25,he=qe.createAnalyser(),
he.fftSize=1024,Qe=qe.createAnalyser(),Qe.fftSize=256,Qe.smoothingTimeConstant=.72,Ee.connect(he),Ee.connect(Qe);let I=ma.conectar({ctx:qe,G:t,maestro:ta});Q=I.entra,I.sale.connect(ve),ve.connect(ta);let be=W=ka.conectar(
{ctx:qe,voz:I.oreja,G:t,limitador:M});I.oreja.connect(Xe),We=t(1),We.connect(be),I.sonidos.connect(We);let Fe=t(1);Fe.connect(We),xe={ctx:qe,bus:ce,casa:be,maestro:ta,intimo:Xe,musica:Fe,G:t,limitador:M},$a.preparar(),h(),
Ie=qe.createAnalyser(),Ie.fftSize=512,ea.connect(Ie),ba.conectar({ctx:qe,maestro:ta,casa:Fe,G:t});let aa=qe.createConstantSource();aa.offset.value=0,aa.connect(ta),aa.start(),setTimeout(ma.son.preparar,c?600:1500)}return qe.
state!=="running"&&qe.resume().catch(()=>{}),qe}function h(){if(qe){try{Ee.disconnect(Re)}catch{}try{Ee.disconnect(Q)}catch{}Re.disconnect(),Ke.disconnect(),m.modo==="mesa"?Ee.connect(Q):(Ee.connect(Re),Re.connect(Ke),Ke.
connect(Q))}}let S=()=>(m.modo!=="mesa"||Sa.dentro().length>0)&&!ka.sinEco(),Se=(t,M,I=.02)=>{qe&&t.gain.setTargetAtTime(M,qe.currentTime,I)};async function o(t){if(y)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.
getUserMedia)return xa("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;y=!0,me++,fe(),ke(),qa(),!F&&!t&&xa("Abriendo el micrófono… Si el navegador te pregunta, toca «Permit\
ir».","ojo");let M=setTimeout(()=>{y=!1,qa(),xa("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),I=m.modo!=="mesa",be={echoCancellation:S()&&
(c||"all"),noiseSuppression:I,autoGainControl:I,channelCount:{ideal:I?1:2}},Fe=async()=>{try{return await navigator.mediaDevices.getUserMedia({audio:be})}catch(na){if(be.echoCancellation!=="all"||/NotAllowed|Security|NotFound|Overconstrained/.
test(na.name))throw na;return be.echoCancellation=!0,navigator.mediaDevices.getUserMedia({audio:be})}};await V();let aa=J();aa?be.deviceId={exact:aa.id}:Je&&(be.deviceId={exact:Je});try{let na;try{na=await Fe()}catch(Ta){
if(!be.deviceId||!/NotFound|Overconstrained/.test(Ta.name))throw Ta;Je="",delete be.deviceId,na=await Fe()}!c&&!be.deviceId&&(await V(),aa=J(),aa&&H(na.getAudioTracks()[0].label)!==aa.n&&(na.getTracks().forEach(Ta=>Ta.stop()),
be.deviceId={exact:aa.id},na=await Fe()));let ua=je();return w(),x=na,$=qe.createMediaStreamSource(na),$.connect(Ee),ia=qe.createAnalyser(),ia.fftSize=1024,$.connect(ia),pa=Date.now(),r=0,na.getAudioTracks()[0].addEventListener(
"ended",()=>{x===na&&(Me=Date.now(),w(),ka.cerrado(),xa("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),qa(),b==="graba"&&!O&&Ea.corte(),b!=="lista"&&P())}),fa=Date.now(),sa=-99,ua!==je()&&(Ne=!1),await ge(),
!0}catch(na){let ua=na&&na.name;return xa(ua==="NotAllowedError"||ua==="SecurityError"?c?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El m\
icrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":ua==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":ua==="NotRe\
adableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(M),y=!1,me--,qa()}}function w(){
if($){try{$.disconnect()}catch{}$=null}if(x){let t=x;x=null,t.getTracks().forEach(M=>M.stop())}fe()}function P(){setTimeout(()=>{if(s&&document.hidden)return P();!x&&b!=="lista"&&o().then(t=>{t||P()})},2500)}let H=t=>t.replace(
/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),K=[],Z=0;async function V(){let t=[];try{t=await navigator.mediaDevices.
enumerateDevices()}catch{}ka.leer(t),t=t.filter(I=>I.kind==="audioinput"&&I.label);let M=t.find(I=>I.deviceId==="default");K=t.filter(I=>I.deviceId&&!/^(default|communications)$/.test(I.deviceId)).map(I=>({id:I.deviceId,
n:H(I.label),raro:_s.test(I.label),equipo:!!M&&M.label.endsWith(I.label)})),K.sort((I,be)=>I.raro-be.raro||be.equipo-I.equipo)}let J=()=>K.find(t=>t.id===Je)||(c?null:K[0])||null;async function ge(){if(await V(),!K.length)
return;let t=i("cual");t.textContent="";let M=(be,Fe)=>{let aa=document.createElement("option");aa.value=be,aa.textContent=Fe,t.appendChild(aa)};c&&M("","El de este equipo"),K.forEach(be=>M(be.id,be.n+(be.equipo?" (el de\
 este equipo)":be.raro?" · programa, no micrófono":"")));let I=x&&!c&&K.find(be=>be.n===je());t.value=(I||J()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener(
"devicechange",()=>{fn=!1,ka.antes(),clearTimeout(Z),Z=setTimeout(async()=>{await V(),await ge(),ka.cambio()},250)});let je=()=>x?H(x.getAudioTracks()[0].label):"",Te=!1,_e=(t,M)=>{g=t,Te=!!M,D=Date.now()+7e3,xa(t,"ojo")};
async function Ce(){if(F||c||b!=="lista")return;F=!0;let t=je(),M=Je;U.add(t),xa(`«${t}» no da sonido. Pruebo otro micrófono…`,"ojo");let I=new Set([t]);for(let{id:be,n:Fe}of K.slice())if(!(I.has(Fe)||!x||b!=="lista")&&
(I.add(Fe),Je=be,!!await o())){for(let aa=0;aa<14&&!r;aa++)await new Promise(na=>setTimeout(na,100));if(r){F=!1,_e(`«${t}» no da sonido, así que puse «${Fe}». Habla para probarlo.`),ka.abierto();return}U.add(Fe)}x&&
b==="lista"&&(Je=M,await o()),F=!1,pe=!0}let ra=0,sa=-99,fa=0,ya=0,La=0,Oa=0,Ra=0,Va=()=>{he.getFloatTimeDomainData(ae);let t=0,M=0;for(let I of ae){t+=I*I;let be=Math.abs(I);be>M&&(M=be)}return M>.985&&(ya=Date.now()),10*
Math.log10(t/ae.length+1e-10)};function Ba(t){if(!(!x||qe.state!=="running")){ia.getFloatTimeDomainData(ae);for(let M of ae)if(M>1e-5||M<-1e-5){!r&&m.microfono!==Je&&(m.microfono=Je,L()),r=t;return}}}let Ya=Qa?!nn():!s;function u(){
if(!x||O||qe.state!=="running")return!1;let t=x.getAudioTracks()[0],M=Date.now()-Math.max(r,pa);return M<(document.hidden?400:700)||Ya&&!t.muted&&t.readyState==="live"&&M<(s?8e3:2e4)}let q=0;setInterval(Y,100);function Y(){
if(!qe)return;let t=q=Date.now();b!=="lista"&&qe.state!=="running"&&t-ra>1200&&(ra=t,ka.revisar(),qe.resume().catch(()=>{}),xa("El sonido se detuvo. Lo estoy encendiendo otra vez…","mal"));let M=b==="graba",I=M&&Ea.enPausa(),
be=ee=Sa.medir(),Fe=Sa.privado(),aa=b==="lista"?"":Sa.nombres(),na=[b,O,!!x,I].join();if(na!==Ze&&(Ze=na,Sa.cambio()),be&&!le&&$a.habla(),!x){Pe=-99,ba.nivelar(be),Wa.nivelar(be),ma.son.nivelar(be),lt.voz(!1),d.style.setProperty(
"--n",0),M&&!y&&xa(I?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abrir tu micrófono.","ojo");return}let ua=Pe=Va();Ba(t);let Da=t-Math.max(r,pa);M&&s&&!O&&!I&&!y&&r&&Da>2e3&&Ea.corte(),
!r&&Da>1500&&!pe&&!F&&!c&&b==="lista"&&Ce(),sa=Math.max(sa-1.1,ua),ua>-52&&(fa=t),ua>-38&&(La=t,Ne=!0);let Ta=!O&&t-La<900;(Ta||Wa.suena())&&!le&&$a.habla(),ba.nivelar(Ta||be),Wa.nivelar(Ta||be),ma.son.nivelar(Ta||be),lt.
voz(!O&&ua>-38),ka.vigilar(t),d.style.setProperty("--n",Math.max(0,Math.min(1,(ua+58)/46)).toFixed(2));let Ia=String(O&&b!=="lista"&&t-La<700);d.dataset.habla!==Ia&&(d.dataset.habla=Ia);let it=O&&b==="aire"&&la<.01&&!ba.
cancion()&&!ba.separador()&&!ma.son.suenan()&&!Wa.suena();it||(Ra=t),!(B||y||F||t-Oa<700)&&(Oa=t,I?xa("En pausa: no se está grabando nada.","ojo"):O?xa(t<D&&Te?g:Fe?M?"Hablan entre ustedes: no se graba lo que dicen.":"H\
ablan entre ustedes: los oyentes no los oyen.":aa?"Tu micrófono está cerrado. Se oye a "+aa+(ba.cancion()?" y la música.":"."):Wa.suena()?"Micrófono cerrado: se oye la otra página"+(ba.cancion()?" y la música.":"."):
ba.cancion()?"Micrófono cerrado: solo se oye la música.":ma.son.fondo()&&ma.son.suenan()?"Micrófono cerrado: solo se oye el fondo.":it?"Micrófono cerrado y sin música: la radio está en silencio.":M?"Micrófono cerra\
do: tu voz no se graba.":"Micrófono cerrado: los oyentes no te escuchan.",t-Ra>4e3&&!aa&&!Fe?"mal":"ojo"):Da>2500&&!(c&&r)?xa(r?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apaga\
r.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):t<D&&(Te||!Ne)?xa(g,"ojo"):t-fa>3500?xa(b==="li\
sta"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):t-ya<1800?xa("Muy fuerte: aléjate un poco o baja el vo\
lumen del micrófono.","ojo"):sa<-34?xa("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):b==="volviendo"?xa("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):xa(b==="aire"?"Te \
están oyendo bien.":M?"Se está grabando bien.":Ea.para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))}let ne=i("fuego"),we=ne.getContext("2d"),ze=new Uint8Array(
128),Oe=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,Ae=0,De=0,la=0,ga=i("nivel"),Ue=new Float32Array(72);function f(){let t=ne.clientWidth||260,M=Math.min(window.devicePixelRatio||1,2);Ae=t,
ne.width=ne.height=Math.round(t*M),we.setTransform(M,0,0,M,0,0)}function k(t){if(requestAnimationFrame(k),document.hidden||t-De<32)return;De=t,(!Ae||ne.clientWidth!==Ae)&&f();let M=Ae/2,I=Ae*.315,be=!!(qe&&x),Fe=b==="air\
e";be&&Qe.getByteFrequencyData(ze),we.clearRect(0,0,Ae,Ae),we.lineCap="round";for(let aa=0;aa<72;aa++){let na=Math.abs((aa+36)%72-36)/36,ua=be?Math.pow(ze[2+Math.floor(na*58)]/255,1.5):0,Da=Oe?.05:.05+.035*Math.sin(t/700+
aa*.7);Ue[aa]+=(Math.max(ua,Da)-Ue[aa])*.38;let Ta=aa/72*Math.PI*2+Math.PI/2,Ia=3+Ue[aa]*Ae*.15,it=Math.cos(Ta),ht=Math.sin(Ta);we.strokeStyle=O?"rgba(180,160,200,.35)":`hsla(${8+Ue[aa]*42},100%,${46+Ue[aa]*24}%,${be?.95:
.4})`,we.lineWidth=Ae*.0135,we.beginPath(),we.moveTo(M+it*I,M+ht*I),we.lineTo(M+it*(I+Ia),M+ht*(I+Ia)),we.stroke()}if(qe){Ie.getFloatTimeDomainData(ae);let aa=0;for(let na=0;na<512;na++){let ua=Math.abs(ae[na]);ua>aa&&(aa=
ua)}la=Math.max(aa,la*.9),ga.style.transform=`scaleX(${Math.min(1,Math.pow(la,.6)).toFixed(3)})`}if(Fe||b==="graba"&&!Ea.enPausa()){let aa=.5+.5*Math.sin(t/420);we.strokeStyle=`rgba(${Fe?"255,70,20":"251,238,214"},${.25+
aa*.35})`,we.lineWidth=2,we.beginPath(),we.arc(M,M,I-5,0,7),we.stroke()}}requestAnimationFrame(k);let B=null,re=null,Ye=t=>d.querySelectorAll("[data-grabarme]").forEach(M=>za(M,t));function Le(){if(B||b!=="lista")return;
if(re){re.pause(),re=null,qa();return}if(!x||!window.MediaRecorder)return;let t=MediaRecorder.isTypeSupported(Ht)?Ht:"",M=new MediaRecorder(_.stream,t?{mimeType:t}:{}),I=[];B=M;let be=6,Fe=()=>{Ye(be?"Habla ahora… "+be:
"Un momento…"),xa("Grabando tu prueba. Solo la oyes tú.","bien"),be-- >0?setTimeout(Fe,1e3):M.stop()};M.ondataavailable=aa=>{aa.data.size&&I.push(aa.data)},M.onstop=()=>{B=null;let aa=URL.createObjectURL(new Blob(I,{type:M.
mimeType})),na=new Audio(aa);re=na,ka.por(na),na.onended=na.onpause=()=>{URL.revokeObjectURL(aa),re===na&&(re=null),qa()},na.play().catch(()=>{re=null,qa()}),qa()},M.start(),Fe()}let Ge=()=>(location.protocol==="https:"?
"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",ca=(t,M)=>JSON.stringify({type:"hello",data:{mime:Ht,user:t.u,password:t.p,audio:{channels:2,bitrate:M}}});function ha(t,M){let I=String(t&&t.reason||"");return/auth/i.
test(I)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(I)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(I)?{t:"\
Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:M?"La emisora cortó la conexión"+(I?" («"+I+"»)":"")+". Vuelve a intentar.":"No se pu\
do llegar a la emisora. Revisa el internet y vuelve a intentar."}}let wa=()=>{let t=i("usuario").value.trim(),M=i("clave").value;return t&&M?{u:t,p:M}:null};function Pa(){let t=wa();if(!t)return Pt("Escribe tu usuario y \
tu clave de locutor.","mal"),Promise.resolve(!1);let M=i("comprobar");return M.disabled=!0,M.textContent="Comprobando…",Pt(""),new Promise(I=>{let be=!1,Fe=!1,aa=0,na=(Da,Ta,Ia)=>{Fe||(Fe=!0,clearTimeout(aa),M.disabled=
!1,M.textContent="Comprobar la clave",Be=Da,Pt(Ta,Ia),Da&&Ca(t),qa(),I(Da))},ua;try{ua=new WebSocket(Ge(),"webcast")}catch{na(!1,"No se pudo llegar a la emisora.","mal");return}aa=setTimeout(()=>{try{ua.close()}catch{}na(
!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),ua.onopen=()=>{be=!0,ua.send(ca(t,128)),setTimeout(()=>{ua.readyState===1&&(na(!0,"Clave correcta. No salió nada al aire.","bien"),ua.close(1e3))},hr)},ua.onclose=
Da=>{let Ta=ha(Da,be);na(!1,Ta.t,"mal")}})}function Ca(t){if(m.usuario=t.u,L(),Be=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:t.u,password:t.p,name:"\
Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function Fa(){if(b==="graba")return Ea.terminar();if(b==="lista"&&Ea.para()==="grabar")return Ea.empezar();if(b!=="lista")return $t();if(Ka(""),Oo.enOtra())return Oo.
avisarOtra();if(!window.MediaRecorder||!MediaRecorder.isTypeSupported(Ht))return Ka(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"E\
ste navegador no puede transmitir. Abre la cabina en Chrome.");if(ke(),!i("titulo").value.trim())return Ka("Ponle nombre a tu programa.","titulo");if(!wa())return Ka("Falta tu clave de locutor.",i("usuario").value.trim()?
"clave":"usuario");ja.parar(),$a.sostener();let t=M=>($a.soltar(),Ka(M));if(!x){if(!await o())return t("Primero hay que abrir el micrófono.");ka.abierto()}if(re&&re.pause(),Ve&&Ve.live&&Ve.live.is_live&&(await Dt(),Ve&&
Ve.live&&Ve.live.is_live))return t("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");tt(z),Ne||O?He():xt()}function Ua(){tt(!1),z&&x&&(w(),ka.cerrado())}function xt(t=He,M="Salir así"){
let I=0,be=Fe=>()=>{clearInterval(I),Na(),Fe()};bt("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegi\
r otro",be(()=>Ka("Elige otro micrófono y habla para probarlo.","cual"))],[M,be(t)]]),I=setInterval(()=>{i("hoja").hidden?clearInterval(I):Ne&&be(t)()},150)}let Ft=0;function He(){let t=O?5:3;b="conectando",ba.cerrar(),
Ga("mic"),qa(),window.scrollTo(0,0);let M=()=>bt("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${t+1}</p><p>${O?"<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":
"Respira. En cuanto llegue a cero te escuchan."}</p>`,(O?[["Abrir mi micrófono",()=>{z=!1,tt(!1),M()}]]:[]).concat([["Todavía no",()=>{clearTimeout(Ft),$a.soltar(),b="lista",Ua(),Na(),qa()}]]));M();let I=()=>{let be=i(
"cuenta");if(be&&(be.textContent=t),t-- >0){Ft=setTimeout(I,1e3);return}Jt=i("mic"),Na(),$e=wa(),v=0,j=0,G=0,de=0,ie=!1,oa()};I()}function oa(){clearTimeout(N),N=0;let t=Number(m.kbps)||128,M={ws:null,rec:null,abierto:!1,
seguro:!1,fin:!1};ye=M,qa();try{M.ws=new WebSocket(Ge(),"webcast")}catch{return Za(M,null)}let I=setTimeout(()=>{if(!M.abierto){try{M.ws.close()}catch{}Za(M,null)}},12e3);M.ws.onopen=()=>{if(clearTimeout(I),M.abierto=!0,
ye!==M){M.ws.close(1e3);return}M.ws.send(ca($e,t)),M.rec=new MediaRecorder(_.stream,{mimeType:Ht,audioBitsPerSecond:t*1e3}),M.rec.ondataavailable=be=>{be.data.size&&M.ws.readyState===1&&M.ws.send(be.data)},M.rec.start(1e3),
setTimeout(()=>{ye===M&&M.ws.readyState===1&&va(M)},hr)},M.ws.onclose=be=>{clearTimeout(I),Za(M,be)}}function va(t){t.seguro=!0;let M=b==="volviendo";if(b="aire",G=0,v||(v=Date.now()),Ca($e),Pt(""),yo(),!M){Cr(),wo(),m.emisiones=
[{en:Date.now(),t:m.titulo,h:m.habla}].concat(m.emisiones||[]).slice(0,80),L();try{history.pushState({afCabina:1},"")}catch{}}kn(),ba.alDia(),qa(),setTimeout(Dt,4e3),ma.son.alistarFondo(),document.hidden&&!le&&(le={en:Date.
now(),reloj:qe.currentTime,cayo:!1},$a.sale())}function Za(t,M){if(t.fin)return;if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}if(ye!==t||(ye=null,T))return;let I=ha(M,t.abierto);if(!v||I.clave){wt(!!v?
I.t:""),I.clave&&(Be=!1,Pt(I.t,"mal")),Ka(I.t,I.clave?"clave":"");return}if(le&&(le.cayo=!0),b="volviendo",ie=!1,G||(G=Date.now(),j=0),Date.now()-G>Ps&&!le){wt("Se perdió la conexión y no se pudo volver.");return}N=setTimeout(
oa,br[Math.min(j++,br.length-1)]),qa()}window.addEventListener("online",()=>{b==="volviendo"&&!ye&&!T&&(clearTimeout(N),oa())});function sn(){clearTimeout(N),N=0;let t=ye;if(ye=null,T=!0,G=0,b="volviendo",ie=!1,t){if(t.fin=
!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}try{t.ws.close(1e3)}catch{}}qa()}function ft(){T=!1,j=0,tt(!0),oa()}function $t(){if(b==="conectando"){wt("");return}bt("¿Terminar la transmisión?","<p>La radi\
o sigue sola con su programación.</p>",[["Seguir al aire",Na],["Sí, terminar",()=>{Na(),Se(ce,0,.25),setTimeout(()=>{wt("fin"),Se(ce,1)},900)},"fuerte"]])}function wt(t){mt.porque(t==="fin"?"":t),Sa.privado()&&Sa.secreto(
!1),clearTimeout(N),clearTimeout(Ft),N=0;let M=v?(Date.now()-v)/1e3:0,I=ye;if(ye=null,$e=null,M&&m.emisiones&&m.emisiones[0]&&(m.emisiones[0].fin=Date.now(),L()),I){if(I.fin=!0,I.rec&&I.rec.state!=="inactive")try{I.rec.stop()}catch{}
try{I.ws.close(1e3)}catch{}}T=!1,$a.soltar(),b="lista",v=0,M&&(z=!1),Ua(),M&&(ba.callar(),ma.acabo(),Wa.quitar()),te&&(te.release().catch(()=>{}),te=null);let be=kr();try{history.state&&history.state.afCabina&&history.back()}catch{}
qa(),Dt(),M&&be.then(Fe=>{ue=Fe,bt(t==="fin"?"Programa terminado":"Se cortó el programa",`<p>${t==="fin"?"Gracias por servir. La radio ya sigue con su programación.":t}${M>15?" Lo que salió al aire queda guardado en «M\
is programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${vr(M)}</dd>${de?`<dt>Máximo de oyentes</dt><dd>${de}</dd>`:""}${Fe?`<dt>Tu copia</dt><dd>${Os(Fe.peso)}</dd>`:""}</dl>`,(Fe?[["Descargar la copia",()=>{let aa=document.
createElement("a");aa.href=Fe.url,aa.download=Fe.nombre,document.body.appendChild(aa),aa.click(),aa.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{Na(),Xa.abrir()}]],M>15?[["Ver el reporte",Tt]]:[],[["Listo",Na,
"fuerte"]]))})}function Tt(){Na();let t=mt.reporte();Ga("reportes"),t.then(M=>{M&&d.dataset.vista==="reportes"&&lt.irA("reportes","/"+M)})}let pt=null,vo="",Gt=0,go=t=>{vo=t.title+"|"+t.artist,Gt=0,ye&&ye.ws&&ye.ws.readyState===
1&&ye.ws.send(JSON.stringify({type:"metadata",data:t}))};function yo(){let t=i("titulo").value.trim(),M=i("habla").value.trim();m.titulo=t,m.habla=M,L(),pt={title:t||"En vivo",artist:M||e.station},go(pt)}function Mr(){if(b!==
"aire"||!pt)return;let t=m.anuncia!==!1&&O&&ba.cancion(),M=t?{title:t.t,artist:t.f?e.station:t.a||e.station}:pt;M.title+"|"+M.artist===vo?Gt=0:Gt?Date.now()-Gt>1400&&go(M):Gt=Date.now()}function wo(){let t=i("titulo").value.
trim(),M=i("habla").value.trim();t&&(m.recientes=[{t,h:M}].concat((m.recientes||[]).filter(I=>I.t!==t)).slice(0,5),L(),ln())}function ln(){let t=i("recientes"),M=(m.recientes||[]).filter(I=>I.t!==i("titulo").value.trim());
t.textContent="",t.hidden=!M.length||b!=="lista",M.forEach(I=>{let be=document.createElement("button");be.type="button",be.textContent=I.t,be.onclick=()=>{i("titulo").value=I.t,i("habla").value=I.h||"",m.titulo=I.t,m.habla=
I.h||"",L(),ln()},t.appendChild(be)})}let cn=null;function Cr(){if(m.copia)try{let t=new MediaRecorder(_.stream,{mimeType:Ht,audioBitsPerSecond:128e3}),M=[];t.ondataavailable=I=>{I.data.size&&M.push(I.data)},t.start(5e3),
cn={r:t,partes:M,t:i("titulo").value.trim(),d:new Date}}catch{cn=null}}function kr(){let t=cn;return cn=null,t?(ue&&(URL.revokeObjectURL(ue.url),ue=null),new Promise(M=>{let I=()=>{let be=new Blob(t.partes,{type:"audio/w\
ebm"}),Fe=t.d,aa=na=>String(na).padStart(2,"0");M(be.size?{url:URL.createObjectURL(be),peso:be.size,nombre:(t.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+Fe.getFullYear()+"-"+aa(Fe.getMonth()+1)+"-"+aa(Fe.getDate())+
" "+aa(Fe.getHours())+"."+aa(Fe.getMinutes())+".webm"}:null)};if(t.r.state==="inactive")I();else{t.r.onstop=I;try{t.r.stop()}catch{I()}}})):Promise.resolve(null)}let Eo=0,So=0;function Dt(){return clearTimeout(Eo),fetch(
"/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(t=>t.ok?t.json():Promise.reject()).then(t=>{Ve=t,So=Date.now();let M=t.listeners&&t.listeners.current||0,I=!!(t.live&&t.live.is_live);b==="aire"&&(de=Math.max(de,M),
I&&(ie=!0)),i("oyentes").innerHTML=da.gente+" "+M+(M===1?" oyente":" oyentes"),i("oyentes").hidden=!1,un()}).catch(()=>{Ve=null,un()}).then(()=>{Eo=setTimeout(Dt,b==="aire"&&!ie?4e3:12e3)})}function un(){let t=Ve&&Ve.now_playing&&
Ve.now_playing.song,M=i("suena");if(b==="graba")M.textContent="La radio sigue con lo suyo: esto no sale al aire.";else if(b==="aire")M.textContent=ie?Ya?c||Qa?"Estás en toda la radio. Puedes leer en otra aplicación: sigu\
es al aire.":"La emisora confirma: estás en toda la radio. Puedes mirar otras páginas.":"Estás en toda la radio. Si sales de aquí, tu música sigue.":"Entrando… los oyentes te oirán en unos segundos.";else if(b===
"volviendo")M.textContent=T?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(b==="conectando")M.textContent="Entrando a la emisora…";else if(!Ve)M.textContent=
navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(Ve.live&&Ve.live.is_live)M.textContent="Ahora mismo hay alguien al aire: "+(E(t&&t.title)||"programa en v\
ivo");else{let I=Math.round((Ve.now_playing&&Ve.now_playing.remaining||0)-(Date.now()-So)/1e3);za(M,"En la radio suena "+(E(t&&t.title)||"la programación")+(I>0?" · le quedan "+Math.floor(I/60)+":"+String(I%60).padStart(
2,"0"):""))}}async function kn(){try{navigator.wakeLock&&b!=="lista"&&!te&&(te=await navigator.wakeLock.request("screen"),te.addEventListener("release",()=>{te=null}))}catch{}}document.addEventListener("visibilitychange",
()=>{if(b==="graba"&&Ea[document.hidden?"sale":"vuelve"](),document.hidden){(b==="aire"||b==="volviendo")&&qe&&(le={en:Date.now(),reloj:qe.currentTime,cayo:!1},$a.sale());return}let t=le;le=null,kn(),qe&&qe.state!=="runn\
ing"&&qe.resume().catch(()=>{}),b==="lista"?Dt():t&&jr(t)});let Ao=t=>t<60?Math.round(t)+" segundos":Math.floor(t/60)+" min "+Math.round(t%60)+" s";function To(){x&&!O&&setTimeout(()=>{b!=="lista"&&x&&!O&&!y&&!document.hidden&&
(s?Date.now()-r>1200||x.getAudioTracks()[0].muted:!u())&&o(!0)},1300)}function jr(t){let M=(Date.now()-t.en)/1e3,I=$a.vuelve()||{canciones:[],nada:0},be=M-(qe.currentTime-t.reloj),Fe=I.canciones,aa="la radio siguió con s\
u programación.",na=Qa&&!O&&I.sinVoz>3e3?nn()?" Tu voz se cortó al salir: para que siga, abre la Cabina en Safari, no desde su ícono.":" Tu voz se cortó "+Ao(I.sinVoz/1e3)+": otra aplicación usó el sonido, o no abris\
te la Cabina en Safari.":"";if(To(),I.cedida){Ct("Volviste al aire"+(ma.son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+aa+" Abre tu micrófono para hablar.",!0);return}if(t.cayo){Ct((b==="aire"?"Estás ot\
ra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+aa,!0);return}if(be>7){Ct("Sigues al aire. Tu teléfono detuvo la Cabina "+Ao(be)+" y en ese rato "+aa+na,!0);return}M<3||!c&&!Fe.length&&
!I.fondo&&!t.cerro||Ct("Sigues al aire. "+(Fe.length?"Mientras no estabas siguió tu música: «"+Fe[Fe.length-1]+"».":I.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":na?"":"Nada se cortó.")+(O?
" Tu micrófono está cerrado.":na),!0)}window.addEventListener("beforeunload",t=>{(b==="aire"||b==="volviendo"||b==="graba"||Ea.subiendo()||Sa.dentro().length)&&(t.preventDefault(),t.returnValue="")}),window.addEventListener(
"popstate",()=>{if(!(ba.atras()||Mo.atras())&&(b==="aire"||b==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}$t()}});let Mo=Ti(),jn=t=>document.documentElement.classList.toggle("cb-tapado",t||!i("hoja").hidden||
ba.abierta()||Ea.abierta()||Xa.abierta()||Sa.abierta()||Mt.abierta()),dn=(t,M)=>mt.anota(t,M),ba=ti({anota:dn,$:i,I:da,CFG:e,O:m,recordar:L,motor:ke,limpiarTitulo:E,movil:c,tapar:jn,ver:t=>Ga(t),alAire:()=>b!=="lista",hablaLuego:()=>se&&
On(),sinFonos:()=>b!=="lista"&&!!x&&!O&&!ka.oye(),sinMusica:()=>Dr(),empieza:()=>{ma.son.pararFondo(),b==="lista"&&ja.parar(),setTimeout(xn,60)},oir:()=>ja}),qn=t=>{try{navigator.vibrate&&navigator.vibrate(t)}catch{}},ka=bi(
{$:i,O:m,recordar:L,motor:ke,suave:Se,hoja:bt,cerrarHoja:Na,abrirMic:o,avisar:t=>_e(t,!0),pintar:()=>qa(),yo:()=>({fase:b,mudo:O,flujo:x,crudo:ia,senal:r,mics:K,ocupado:!!B||y||F})}),ma=fi({anota:dn,$:i,O:m,recordar:L,motor:ke,
movil:c,mesa:()=>ba,pintar:()=>qa(),yo:()=>({aire:b!=="lista",graba:b==="graba",abierto:!!x,oye:ka.oye()})}),$a=hi({movil:s,foto:e.logo,otraVez:()=>xn(),mirar:()=>{Date.now()-q>150?Y():(Ba(Date.now()),ee=Sa.medir())},mesa:()=>ba,
pausar:()=>Ea.alternar(),son:()=>ma.son,sinPrueba:()=>ma.dejarPrueba(),ceder:sn,retomar:ft,yo:()=>({aire:b==="aire"||b==="volviendo",graba:b==="graba",pausa:b==="graba"&&Ea.enPausa(),mudo:O,abierto:!s&&!O&&(!!x||Date.now()-
Me<1e4),parado:!!qe&&qe.state!=="running",voz:u()||Sa.acompanan(),habla:Math.max(x&&!O?La:0,Wa.cuando(),Sa.cuando()),otra:Wa.puesta(),suena:!!ba.cancion()||!!ba.separador()||ma.son.suenan()>0||Wa.suena(),cancion:ba.cancion()})}),
Wa=Qo({$:i,O:m,movil:c,motor:ke,piezas:()=>xe,avisar:t=>_e(t,!0),pintar:()=>qa(),anota:dn}),Ln=window.AF_WEB||e.webOrigin,lt=Ai({$:i,web:Ln,ver:t=>Ga(t),seVe:t=>(window.innerWidth<900||Pn()?d.dataset.vista:t==="guion"?d.
dataset.centro:d.dataset.derecha)===t,sinLeer:qr,pantalla:t=>{d.dataset.pantalla=String(t),pn()},trae:(t,M)=>Mt.trae(t,M),yo:()=>{let t=ba.cancion(),M=ba.queda();return{alAire:b==="aire"||b==="volviendo",desde:v||null,microfono:x?
O?"cerrado":"abierto":"apagado",cancion:t?t.t:null,quedan:t&&M?Math.round(M):null}}});function qr(t){zn=t,d.querySelectorAll(".cb-cuantos").forEach(M=>{M.hidden=!t,za(M,t>99?"99+":String(t))}),i("ver-mens").setAttribute(
"aria-label",t?"Mensajes, "+t+" sin leer":"Mensajes"),Do()}let zn=0,Qt={$:i,I:da,CFG:e,O:m,recordar:L,motor:ke,movil:c,limpiarTitulo:E,hoja:bt,cerrarHoja:Na,tapar:jn,atras:Mo,faltar:t=>Ka(t),contarle:(t,M)=>Ct(t,!!M),pintar:()=>qa(),
mesa:()=>ba,efectos:()=>ma,audifonos:ka,casa:()=>W,oir:()=>ja,escuchar:()=>jo(),sinVolumen:Qa},Xa=$o(Object.assign({hizo:(...t)=>mt.hizo(...t),grabadora:()=>Ea,zona:()=>Ve&&Ve.station&&Ve.station.timezone||"America/Chica\
go",aire:()=>b!=="lista"&&b!=="graba",grabar:()=>{Ga("mic"),Ea.elegir("grabar"),window.scrollTo(0,0)}},Qt)),Co=!1,Ea=Ri(Object.assign({pronto:t=>{Co=t,t&&ja.parar(),Sa.cambio()},guardada:t=>mt.guardada(t),programas:()=>Xa,
abrirMic:t=>o(t),voz:t=>tt(t),habla:()=>{z=!1},despierta:()=>kn(),sigueFuera:()=>Ya,esperarVoz:t=>xt(t,"Grabar así"),nodo:()=>ea,chorro:()=>_.stream,yo:()=>({aire:b==="aire"||b==="volviendo",mudo:O,callado:z,flujo:x,oida:Ne,
conSenal:r}),fase:t=>{t==="lista"&&Sa.privado()&&Sa.secreto(!1),b=t,Oa=0,t==="graba"?Ya&&$a.sostener():t==="lista"&&($a.soltar(),Wa.quitar()),t==="graba"&&Ga("mic"),Sa.cambio()},suelta:()=>{z=!1,Ua(),te&&(te.release().catch(
()=>{}),te=null)}},Qt)),Sa=or(Object.assign({cb:d,web:Ln,correo:(...t)=>lt.correo(...t),nodos:()=>xe,anota:dn,hizo:(...t)=>mt.hizo(...t),silenciar:t=>tt(t),aMensajes:()=>Ga("mensajes"),yo:()=>({fase:b,mudo:O,flujo:x,pausa:b===
"graba"&&Ea.enPausa(),pronto:b==="conectando"?"aire":Co?"graba":"",titulo:m.titulo||"",habla:(m.habla||"").trim(),nivel:Pe,hace:b==="graba"?Math.round(Ea.dura()*1e3):v?Date.now()-v:null}),ecoDe:()=>{if(!x||y||!S())return;
x.getAudioTracks()[0].getSettings().echoCancellation===!1&&o(!0)},timbre:()=>{qn([90,60,90]),!(!qe||qe.state!=="running"||b!=="lista"&&!ka.oye())&&[[784,0],[1047,.16]].forEach(([t,M])=>{let I=qe.createOscillator(),be=qe.
createGain(),Fe=qe.currentTime+M;I.frequency.value=t,be.gain.setValueAtTime(0,Fe),be.gain.linearRampToValueAtTime(.16,Fe+.015),be.gain.exponentialRampToValueAtTime(.001,Fe+.5),I.connect(be),be.connect(W),I.start(Fe),I.stop(
Fe+.55)})},hablan:t=>i("inv-on").toggleAttribute("data-habla",t.length>0)},Qt)),mt=sr({movil:c,correo:(...t)=>lt.correo(...t),empieza:()=>Sa.empieza(),cuentas:()=>Sa.cuentas(),mira:()=>({fase:b,desde:v,cedida:T,flujo:!!x,
mudo:O,pausa:b==="graba"&&Ea.enPausa(),fuera:!Ya&&!!le,cancion:ba.cancion(),fondo:ma.son.suenan()?ma.son.fondo():null,efecto:ma.activa()==="natural"?"":ma.nombre(),titulo:pt&&b!=="graba"?pt.title:m.titulo,habla:m.habla,habla1:!!x&&
!O&&Date.now()-La<900,suena:!!ba.cancion()||!!ma.son.fondo()&&ma.son.suenan()>0||Wa.suena(),ellos:ee,oyentes:Ve&&Ve.listeners?Ve.listeners.current||0:null})}),Mt=dr(Object.assign({pide:Xa.pide,enviar:Xa.enviar,buscar:Xa.
buscar,entrar:Xa.entrar,misProgramas:t=>Xa.abrir(t),oirPrograma:Xa.oirlo,aReportes:()=>Ga("reportes"),hizo:(...t)=>mt.hizo(...t),zona:()=>Ve&&Ve.station&&Ve.station.timezone||"America/Chicago",np:()=>Ve,yo:()=>({fase:b}),
seVe:()=>d.dataset.vista==="radio"},Qt)),fn=!1,ko=()=>b==="aire"||b==="volviendo",ja=mr(Object.assign({radio:C,sesion:()=>fe(),np:()=>Ve,yo:()=>({fase:b}),conBoton:()=>d.dataset.pantalla!=="true"&&(window.innerWidth>=900||
["mic","radio"].includes(d.dataset.vista)),calla:()=>{b==="lista"&&(ba.pausar(),ma.son.pararFondo())},cambia:()=>{ba.oido(),Xa.oido(),Mt.oido(),qo()}},Qt));function jo(){if(ja.radio()&&ja.suena()){ja.parar();return}if(b===
"lista"||!x||O||ka.oye()||fn){ja.oirRadio();return}bt("¿Tienes puestos tus audífonos?","<p>Tu micrófono está abierto. Si la radio suena por los parlantes, el micrófono la recoge y tu programa se oye repetido.</p>",[
["Ahora no",Na],["Silenciarme y escuchar",()=>{Na(),tt(!0),ja.oirRadio()}],["Sí, los tengo",()=>{Na(),fn=!0,ja.oirRadio()},"fuerte"]])}function qo(){let t=i("escucha"),M=ja.radio()&&ja.suena(),I=ko(),be=String(M);t.hidden=
!ja.hayRadio()||b==="graba"||b==="conectando"||!!ja.va(),t.dataset.va!==be&&(t.dataset.va=be,t.setAttribute("aria-pressed",be),t.firstChild.innerHTML=M?da.pausa:da.play),za(t.lastChild,M?ja.comoVa()||"Dejar de escuchar":
I?"Oír cómo sale":"Escuchar la radio");let Fe=I&&M&&!ja.comoVa();We&&We.calla!==Fe&&(We.calla=Fe,Se(We,Fe?0:1,.12))}function Lo(){if(b!=="lista")return null;let t=Ea.oyendo(),M=ba.cancion();if(t)return{t:t.t,a:"Tu grab\
ación",alterna:t.alterna};if(M)return{t:M.t,a:M.a,foto:M.art,alterna:ba.alternar,otra:ba.otra};let I=ma.son.suenan()?ma.son.fondo():null;return I?{t:I.n,a:"Fondo",alterna:()=>ma.son.pararFondo()}:null}function xn(){b===
"lista"&&(fe(),$a.deAqui(Lo(),ja.activo()))}i("escucha").onclick=()=>jo();let za=(t,M)=>{t.textContent!==M&&(t.textContent=M)};function xa(t,M){let I=i("dice");za(I,t),I.dataset.tono=M||""}function Pt(t,M){let I=i("entra\
da-dice");I.hidden=!t,za(I,t),I.dataset.tono=M||""}let Lr={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},zo={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},Dn="efectos";
function Ga(t){t==="sonidos"?t=Dn:zo[t]==="sonidos"&&(Dn=t);let M=zo[t]||t;t==="guion"||t==="musica"?Wt("centro",t):(t==="mensajes"||M==="sonidos")&&Wt("derecha",t==="mensajes"?t:"sonidos"),d.dataset.vista!==t&&(d.dataset.
vista=t,d.querySelectorAll("[data-ver]").forEach(I=>{I.dataset.ver===M?I.setAttribute("aria-current","page"):I.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),d.querySelectorAll(".cb-lados \
button").forEach(I=>I.setAttribute("aria-pressed",String(I.dataset.lado===Dn))),d.querySelectorAll("[data-espacio]").forEach(I=>{I.dataset.espacio===(Pn()?t:"mic")?I.setAttribute("aria-current","page"):I.removeAttribute(
"aria-current")}),t==="separadores"&&ba.precargar(),t==="efectos"&&(ke(),ma.son.preparar()),t==="radio"&&Mt.abrir(),_n(),ja.pintar()}function Wt(t,M){d.dataset[t]=M,d.querySelectorAll("[data-"+t+"]").forEach(I=>{I!==d&&I.
setAttribute("aria-pressed",String(I.dataset[t]===M))}),_n()}function Pn(){return d.dataset.vista==="radio"||d.dataset.vista==="reportes"}let _n=()=>{lt.mostrar(window.innerWidth<900||Pn()?[d.dataset.vista]:[d.dataset.centro,
d.dataset.derecha]),pn()};function pn(){let t=window.visualViewport,M=window.innerHeight,I=window.innerWidth<900&&!!t&&t.scale<1.1&&M-t.height>130&&["guion","mensajes","reportes"].includes(d.dataset.vista);d.dataset.teclado=
String(I);let be=I?t.offsetTop:d.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,Fe=I?M-t.offsetTop-t.height:M-d.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;d.style.setProperty(
"--arriba",Math.round(d.dataset.pantalla==="true"&&!I?0:be)+"px"),d.style.setProperty("--abajo",Math.round(Math.max(0,Fe))+"px")}function Ka(t,M){let I=i("falta");if(I.hidden=!t,I.dataset.bien="false",za(I,t),M){Ga(Lr[M]);
let be=i(M);be.scrollIntoView({block:"center",behavior:Oe?"auto":"smooth"}),setTimeout(()=>be.focus({preventScroll:!0}),Oe?0:350)}}let xo=0;function Ct(t,M){Ka(t),i("falta").dataset.bien=String(M),clearTimeout(xo),xo=setTimeout(
()=>{i("falta").textContent===t&&Ka("")},M?8e3:25e3)}let Jt=null;function bt(t,M,I){i("hoja").hidden&&(Jt=document.activeElement),i("hoja-t").textContent=t,i("hoja-c").innerHTML=M;let be=i("hoja-b");be.textContent="",(I||
[["Entendido",Na,"fuerte"]]).forEach(([Fe,aa,na])=>{let ua=document.createElement("button");ua.type="button",ua.textContent=Fe,ua.className=na==="fuerte"?"cb-fuerte":"cb-suave",ua.onclick=aa,be.appendChild(ua)}),i("hoja").
hidden=!1,document.documentElement.classList.add("cb-tapado"),be.lastChild.focus({preventScroll:!0})}function Na(){i("hoja").hidden=!0,jn(!1),Jt&&Jt.focus&&Jt.focus({preventScroll:!0})}function qa(){fe();let t=b==="aire",
M=t||b==="volviendo",I=b==="graba",be=I&&Ea.enPausa(),Fe=Ea.para()==="grabar";d.dataset.fase=b,d.dataset.pausa=String(be),i("para").hidden=b!=="lista",d.dataset.mic=x?O?"mudo":"abierto":"cerrado",document.documentElement.
classList.toggle("cb-vivo",M),za(i("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:be?"En pausa":"Grabando"}[b]),i("reloj").hidden=!M&&!I;let aa=i("mic");aa.querySelector(
".cb-i").innerHTML=(x?O:z)?da.micno:da.mic;let na=y?"Abriendo…":x?M||I?O?"Hablar":"Silenciar":"Cerrar":z||I?"Abrir micrófono":"Probar micrófono";za(aa.querySelector("b"),na),i("prueba").hidden=!x||b!=="lista"||Fe,i("\
listos").hidden=b!=="lista"||Fe,za(i("m-donde"),M?"Sale al aire":I?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),i("m-donde").classList.toggle("cb-sale",M||I),B||Ye(re?"Parar la prueba":"Grabar 6 segundos y\
 oírme");let ua=i("aire");ua.classList.toggle("cb-fin",b!=="lista"),za(ua.querySelector("b"),b==="lista"?Fe?"Empezar a grabar":"Salir al aire":b==="conectando"?"Cancelar":"Terminar"),za(ua.querySelector("small"),b==="li\
sta"?Fe?"No sale al aire":"Te escucharán en toda la radio":b==="conectando"?"Todavía no te oyen":I?"Para oírla y guardarla":"La radio sigue con su programación"),i("cambiar").hidden=!t,i("p-entrada").hidden=M,i("entr\
ada-bien").hidden=!Be,["kbps","copia"].forEach(Ia=>{i(Ia).disabled=M}),d.querySelectorAll("[data-modo]").forEach(Ia=>Ia.setAttribute("aria-pressed",String(Ia.dataset.modo===m.modo))),ln(),un(),ka.pintar(),ma.pintar(),qo(),
ja.pintar(),Yt(),Do();let Da=i("titulo").value.trim(),Ta=i("habla").value.trim();za(i("a-prog"),Da?[Da,Ta].filter(Boolean).join(" · "):"Nombre, quién habla y tu clave"),lt.estado()}let Do=()=>{let t=Sa.esperan(),M=(t.length?
t[0].nombre+" quiere entrar · ":"")+(zn?"("+zn+") ":"")+(b==="aire"||b==="volviendo"?"● AL AIRE · Cabina":b==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==M&&(document.title=
M)};function Yt(){let t=xr(),M=t!=null&&t<=10;if(M){if(X||(X=Date.now(),qn([60,80,60])),t<=3.6&&Pr(t),oe&&Date.now()>=oe){Po();return}}else X&&(X=0,_o());d.querySelectorAll("[data-abre]").forEach(_a=>{_a.hidden=!M,M&&za(
_a.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(t)))});let I=b==="graba",be=b==="aire"||b==="volviendo"||I,Fe=ba.queda(),aa=O&&(Fe>0||!!ba.cancion());d.querySelectorAll("[data-llave]").forEach(_a=>{_a.hidden=
!be;let kt=String(O);_a.dataset.cerrado!==kt&&(_a.dataset.cerrado=kt,_a.firstChild.innerHTML=O?da.micno:da.mic);let Ro=Sa.privado();za(_a.querySelector("b"),Ro?"Hablan en privado":O?"Micrófono cerrado":I?"Tu voz se grab\
a":"Te oyen"),za(_a.querySelector("small"),Ro?"Toca para volver al programa":O?"Toca para hablar":"Toca para silenciar tu voz")});let na=i("alfin"),ua=i("voz-on"),Da=ma.activa();if(ua.hidden=Da==="natural"||Da==="locutor",
na.hidden=!be||!O||M||!(aa||se),na.setAttribute("aria-pressed",String(se)),za(na,(se?"Hablas al terminar":"Hablar al terminar")+(ua.hidden?" la canción":"")+(se&&Fe?" · "+Math.floor(Fe/60)+":"+String(Math.floor(Fe%60)).
padStart(2,"0"):"")),!ua.hidden){let _a=ma.nombre(),kt=/^voz/i.test(_a)?_a:"Voz: "+_a;ua.dataset.t!==kt&&(ua.dataset.t=kt,ua.innerHTML=kt+da.quitar,ua.setAttribute("aria-label",kt+". Quitar el efecto"))}let Ta=i("son-on"),
Ia=ma.son.fondo();if(Ta.hidden=!Ia&&!ma.son.largo(),!Ta.hidden){let _a=Ia?"Fondo: "+Ia.n:"Parar sonidos";Ta.dataset.t!==_a&&(Ta.dataset.t=_a,Ta.innerHTML=_a+da.quitar,Ta.setAttribute("aria-label",Ia?_a+". Quitar":_a))}let it=i(
"inv-on"),ht=Sa.dentro();it.hidden=!ht.length||d.dataset.vista==="mic"||window.innerWidth>=900,it.hidden||(za(it.firstChild,Array.from(ht[0].nombre)[0].toUpperCase()),za(it.lastChild,ht.length>1?ht[0].nombre+" y "+(ht.length-
1)+" más":ht[0].nombre));let _r=+!i("llega").hidden+ +!i("secreto").hidden;i("otra-on").hidden=!Wa.puesta(),i("chips").hidden=na.hidden&&ua.hidden&&Ta.hidden&&it.hidden&&!Wa.puesta(),d.dataset.extra=_r?"3":String(Math.min(
3,(M?2:+!i("chips").hidden)+ +!i("mini").hidden+ +!i("oye").hidden))}setInterval(()=>{mt.tic(),Yt(),$a.rotular(),xn(),lt.estado();let t=new Date;if(za(i("hora"),(t.getHours()%12||12)+":"+String(t.getMinutes()).padStart(2,
"0")+(t.getHours()<12?" a. m.":" p. m.")),Mr(),b==="lista"&&(un(),zr()),v||b==="graba"){let be=vr(v?(Date.now()-v)/1e3:Ea.dura());za(i("reloj"),be),za(i("vivito"),be),v||Ea.pintar()}let M=i("senal"),I=ye&&ye.ws?ye.ws.bufferedAmount:
0;if(M.hidden=b!=="aire",b==="aire"){let be=I>m.kbps*125*4;za(M,be?"Internet lento: puede cortarse":"Conexión buena"),M.dataset.tono=be?"mal":"bien"}},500);function zr(){let t=!!i("clave").value;try{t=t||i("clave").matches(
":-webkit-autofill")}catch{}let M={mic:!!x&&Ne||z,titulo:!!i("titulo").value.trim(),clave:Be||t&&!!i("usuario").value.trim()};d.querySelectorAll("[data-ir]").forEach(I=>{let be=String(M[I.dataset.ir]);I.dataset.si!==be&&
(I.dataset.si=be,I.setAttribute("aria-label",I.textContent+(M[I.dataset.ir]?": listo":": falta")))})}function tt(t){if(!t&&Sa.privado()&&(Sa.secreto(!1),!O))return;se=!1,oe=X=0,_o(),O=t,t||(pa=Date.now()),qe&&Se(ve,t?0:1,
.012);let M=!t&&ko()&&!!x&&ja.radio()&&ja.suena()&&!ka.oye()&&!fn;M&&ja.parar(),Oa=0,ba.alDia(),qa(),!t&&s&&To(),M&&_e("Quité la radio para que no se metiera por tu micrófono. Con audífonos puedes volver a ponerla.",!0)}
let On=()=>!document.hidden||ka.oye(),xr=()=>{if(!se||!O||!On())return null;if(oe)return Math.max(0,(oe-Date.now())/1e3);let t=ba.queda();return t>0?t:null};function Po(){tt(!1),_e(b==="graba"?"Tu micrófono está abierto:\
 tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),qn([220])}function Dr(){if(se){if(!On()){se=!1,le&&(le.cerro=!0),Yt();return}X&&Date.now()-X>3500?Po():(oe=Date.now()+5e3,X=X||Date.now(),Yt())}}function _o(){
if(R){try{R.disconnect()}catch{}R=null}}function Pr(t){R||!W||!ka.oye()||(R=qe.createGain(),R.gain.value=.14,R.connect(W),[3,2,1].forEach(M=>{let I=qe.currentTime+t-M;if(I<qe.currentTime)return;let be=qe.createOscillator(),
Fe=qe.createGain();be.frequency.value=M>1?880:1320,Fe.gain.setValueAtTime(0,I),Fe.gain.linearRampToValueAtTime(1,I+.01),Fe.gain.exponentialRampToValueAtTime(.001,I+.16),be.connect(Fe),Fe.connect(R),be.start(I),be.stop(I+
.18)}))}d.querySelectorAll("[data-abre-ya]").forEach(t=>{t.onclick=()=>tt(!1)}),d.querySelectorAll("[data-abre-no]").forEach(t=>{t.onclick=()=>{tt(!0),_e("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let Rn=()=>{
x?tt(!O):i("mic").click()};if(d.querySelectorAll("[data-llave]").forEach(t=>{t.onclick=Rn}),i("inv-on").onclick=()=>Ga("mic"),d.querySelectorAll("[data-espacio]").forEach(t=>{t.onclick=()=>Ga(t.dataset.espacio)}),i("alfi\
n").onclick=()=>{se=!se,ba.alDia(),Yt()},i("otra-on").onclick=()=>Wa.quitar(),i("voz-on").onclick=()=>ma.quitar(),i("son-on").onclick=()=>{ma.son.largo()&&!ma.son.fondo()?ma.son.pararTodo():ma.son.pararFondo()},i("e-prob\
ar").onclick=()=>Le(),i("mic").onclick=async()=>{if(!x){await o()&&(z=!1,b==="graba"&&tt(!1),qa(),xa("Habla para probar: el fuego se mueve con tu voz.","bien"),ka.abierto());return}if(b==="lista"){w(),ka.cerrado(),z=!0,xa(
"Micrófono cerrado: si sales así, no te oyen."),qa();return}Rn()},i("aire").onclick=Fa,i("grabarme").onclick=Le,i("entrada").addEventListener("submit",t=>{t.preventDefault(),Pa()}),i("ver").onclick=t=>{let M=i("clave"),
I=M.type==="password";M.type=I?"text":"password",t.currentTarget.setAttribute("aria-pressed",String(I)),t.currentTarget.setAttribute("aria-label",I?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(t=>i(
t).addEventListener("input",()=>{Be=!1,i("entrada-bien").hidden=!0,Pt(t==="usuario"&&/@/.test(i("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),Ka("")})),i("titulo").addEventListener(
"input",()=>{m.titulo=i("titulo").value,L(),Ka(""),ln()}),i("habla").addEventListener("input",()=>{m.habla=i("habla").value,L()}),i("cambiar").onclick=()=>{yo(),wo(),m.emisiones&&m.emisiones[0]&&(Object.assign(m.emisiones[0],
{t:m.titulo,h:m.habla}),L());let t=i("cambiar");t.textContent="Cambiado",setTimeout(()=>{t.textContent="Cambiar lo que ven los oyentes"},1800)},i("cual").onchange=t=>{Je=t.target.value,D=0,pe=U.has(t.target.selectedOptions[0].
textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),x&&o()},d.querySelectorAll("[data-modo]").forEach(t=>{t.onclick=()=>{m.modo=t.dataset.modo,L(),h(),qa(),x&&o()}}),i("vol").oninput=t=>{m.vol=
Number(t.target.value),L(),qe&&Se(Ee,m.vol/100)},i("kbps").onchange=t=>{m.kbps=Number(t.target.value),L()},i("copia").onchange=t=>{m.copia=t.target.checked,L()},i("anuncia").onchange=t=>{m.anuncia=t.target.checked,L()},d.
querySelectorAll("[data-ver]").forEach(t=>{t.onclick=()=>Ga(t.dataset.ver)}),d.querySelectorAll(".cb-lados button").forEach(t=>{t.onclick=()=>Ga(t.dataset.lado)}),["centro","derecha"].forEach(t=>d.querySelectorAll(".cb-p\
est [data-"+t+"]").forEach(M=>{M.onclick=()=>Wt(t,M.dataset[t])})),d.querySelector(".cb-alto a").addEventListener("click",t=>{window.innerWidth<900&&["programa","radio","reportes"].includes(d.dataset.vista)&&(t.preventDefault(),
Ga("mic"))}),window.ResizeObserver){let t=new ResizeObserver(pn);t.observe(d.querySelector(".cb-barra")),t.observe(d.querySelector(".cb-alto"))}window.addEventListener("resize",_n),window.visualViewport&&["resize","scrol\
l"].forEach(t=>window.visualViewport.addEventListener(t,pn)),d.querySelectorAll("[data-ir]").forEach(t=>{t.onclick=()=>{t.dataset.ir==="mic"?(Ga("mic"),x||i("mic").click()):Ka("",t.dataset.ir)}}),d.addEventListener("clic\
k",t=>{let M=t.target.closest("[data-hoja]");if(M){let[I,be]=Is(e,c)[M.dataset.hoja];bt(I,be)}else t.target.id==="cb-hoja"&&b!=="conectando"&&Na()}),document.addEventListener("keydown",t=>{if(t.key==="Escape"&&!i("hoja").
hidden&&b!=="conectando"){Na();return}if(i("hoja").hidden&&(Ea.tecla(t)||Xa.tecla(t)||Sa.tecla(t)||Mt.tecla(t))||Ea.abierta()||Xa.abierta()||Sa.abierta()||Mt.abierta())return;let M=/^(input|select|textarea)$/i.test(document.
activeElement.tagName)&&document.activeElement.type!=="range",I=!t.ctrlKey&&!t.metaKey&&!t.altKey&&!M&&i("hoja").hidden;if((t.key==="m"||t.key==="M")&&I&&!t.repeat&&x&&b!=="lista"){Rn();return}if((t.key==="p"||t.key==="P")&&
I&&!t.repeat&&b==="graba"){Ea.alternar();return}if((t.key==="e"||t.key==="E")&&I&&x){ma.tecla(!0);return}if(t.shiftKey&&I&&!t.repeat&&!ba.abierta()&&/^Digit[1-9]$/.test(t.code)){t.preventDefault(),ma.son.favorito(Number(
t.code.slice(5))-1);return}!t.ctrlKey&&!t.metaKey&&!t.altKey&&i("hoja").hidden&&(ba.abierta()||!M)&&ba.tecla(t)||ba.abierta()||(t.key==="o"||t.key==="O")&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&i("hoja").hidden&&ka.alternar()}),document.addEventListener("keyup",t=>{(t.key==="e"||t.key==="E")&&ma.tecla(!1)}),window.addEventListener("blur",()=>ma.tecla(!1)),ge(),i("titulo").value=
m.titulo||"",i("habla").value=m.habla||"",i("vol").value=m.vol,i("kbps").value=String(m.kbps),i("copia").checked=m.copia!==!1,i("anuncia").checked=m.anuncia!==!1,m.usuario&&(i("usuario").value=m.usuario,i("usuario").autocomplete=
"username",i("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&xa("Estás en la dirección antigua. Mejor abre la cabina\
 en "+e.officialHost+".","ojo");let Oo=gi({$:i,WEB:Ln,hoja:bt,cerrarHoja:Na,avisar:t=>Ct(t,!0),alAire:()=>b==="aire"||b==="volviendo"});Qa&&nn()&&Ct("La abriste desde su ícono. Para seguir hablando mientras usas otras ap\
licaciones, ábrela en Safari.",!0),Wt("centro","musica"),Wt("derecha","sonidos"),qa(),Dt(),setTimeout(()=>{lt.abrir("mensajes"),Sa.mira()},1200),window.__afCabina={fase:()=>b,mudo:()=>O,confirmada:()=>ie,nivel:()=>sa,sale:()=>la,
mesa:()=>ba._(),efectos:()=>ma._(),parar:()=>ma.son.pararTodo(.1),audifonos:()=>ka._(),ausencia:()=>$a._(),marcos:()=>lt._(),grabadora:()=>Ea._(),programas:()=>Xa._(),invitados:()=>Sa._(),diario:()=>mt._(),radio:()=>Mt._(),
oir:()=>ja._(),directo:()=>We?We.gain.value:null,opciones:()=>Object.assign({},m)}}var mo="af:escribenos",bo="af:escribenos:mas";var yr=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],Vs="Escribe tu respuesta",Bs={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},wr='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',Us='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',Hs='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',Fs='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',$s=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${Fs}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${yr.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${wr}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${Hs}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function Er(e){let a=document.documentElement,n={},E=Q=>{try{return localStorage.getItem(Q)||n[Q]||""}catch{return n[Q]||""}},c=(Q,ve)=>{n[Q]=ve;try{ve?localStorage.setItem(Q,ve):localStorage.removeItem(Q)}catch{}},
C=E(mo),A={};try{A=JSON.parse(E(bo)||"{}")||{}}catch{}let l=Q=>{Object.assign(A,Q),c(bo,JSON.stringify(A))},p=null,d=!1,i="saludo",m={},L=new Map,b=0,T=new Set,z=0,se=!1,oe=!1,X=600,R=!0,W={},le=!1,O=null,v=Q=>p.querySelector(
Q),j=()=>window.innerWidth<760;function G(Q,ve,he){let Ie=new AbortController,Qe=setTimeout(()=>Ie.abort(),15e3),s={};return C&&(s["X-Conversacion"]=C),ve&&(s["Content-Type"]="application/json"),fetch(e.api+(he||""),{method:Q,
mode:"cors",credentials:"omit",cache:"no-store",headers:s,body:ve?JSON.stringify(ve):void 0,signal:Ie.signal}).then(x=>(x.status===204?Promise.resolve({}):x.json().catch(()=>({}))).then($=>{if(!x.ok){let y=new Error($.message||
"No se pudo. Prueba otra vez en un momento.");throw y.suyo=!0,y}return $})).finally(()=>clearTimeout(Qe))}let N=()=>{let Q=0;return L.forEach(ve=>{Q=Math.max(Q,ve.id)}),Q},de=()=>{let Q=0;return L.forEach(ve=>{!ve.mio&&ve.
id>(A.visto||0)&&Q++}),Q};function ie(Q,ve){ve&&(L=new Map);let he=de();if((Q.mensajes||[]).forEach(Ie=>L.set(Ie.id,Ie)),b=Q.vistoHasta||0,T=new Set(Q.atendidos||[]),Q.maximo&&(X=Q.maximo),R=Q.abierto!==!1,p){v(".af-c-sa\
ludo").textContent=Q.saludo||"";let Ie=v(".af-c-preg"),Qe=Ie.hidden?"":Ie.querySelector("span").textContent;Ie.hidden=!Q.pregunta||!R,Ie.querySelector("span").textContent=Q.pregunta||"",!Q.pregunta&&i==="opinion"&&Ze("sa\
ludo"),Q.pregunta&&Q.pregunta!==Qe&&d&&ue(),!A.nombre&&Q.nombre&&l({nombre:Q.nombre,lugar:Q.lugar||""}),xe()}de()>he&&!d&&e.aviso("Te contestaron en la radio"),ee()}function ye(Q){if(clearTimeout(z),se||document.hidden)return $e();
se=!0;let ve=N();G("GET",null,!Q&&ve?"?desde="+ve:"").then(he=>{ie(he,Q),d&&Ve("")},he=>{d&&Q&&!L.size&&Ve(navigator.onLine===!1?"Este equipo está sin internet.":he.suyo?he.message:"No se pudo abrir la conversación. Seg\
uimos intentando.")}).then(()=>{se=!1,$e()})}function $e(){if(clearTimeout(z),document.hidden)return;let Q=d?6e3:C&&Date.now()-(A.escribio||0)<108e5?3e4:0;Q&&(z=setTimeout(ye,Q))}let Be=Q=>{let ve=new Date(Q),he=ve.toLocaleTimeString(
"es-US",{hour:"numeric",minute:"2-digit"});return ve.toDateString()===new Date().toDateString()?he:ve.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+he},Ve=Q=>{let ve=v(".af-c-mal");ve.hidden=!Q,ve.textContent=
Q||""},te=()=>{let Q=v(".af-c-lista");return Q.scrollHeight-Q.scrollTop-Q.clientHeight<60},ue=()=>{let Q=v(".af-c-lista");Q.scrollTop=Q.scrollHeight};function xe(){let Q=te(),ve=v(".af-c-mens"),he=[...L.values()].sort((Qe,s)=>Qe.
id-s.id),Ie=JSON.stringify([he.map(Qe=>Qe.id),b,[...T],W]);if(v(".af-c-fuera").hidden=!he.length,v(".af-c-pie").hidden=!R,ve.dataset.huella!==Ie){ve.dataset.huella=Ie,ve.textContent="";for(let Qe of he){let s=document.createElement(
"div"),x=document.createElement("p"),$=document.createElement("small");if(s.className="af-c-m "+(Qe.mio?"mio":"suyo"),x.textContent=Qe.texto,$.textContent=Qe.mio?[Bs[Qe.tipo]||"",Be(Qe.cuando),T.has(Qe.id)?"Atendido":Qe.
id<=b?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+Be(Qe.cuando),s.append(x,$),ve.append(s),W[Qe.id]){let y=document.createElement("p");y.className="af-c-urge",/988/.test(W[Qe.id])?y.innerHTML=wr:y.textContent=
W[Qe.id],ve.append(y)}}Q&&ue()}}function ee(){let Q=document.getElementById("af-escribe"),ve=d?0:de();if(!Q)return;Q.classList.toggle("af-nuevo",!!ve);let he=Q.querySelector("small"),Ie=ve?"Te contestaron. Toca para leer":
"Saluda o pide oración";he.textContent!==Ie&&(he.textContent=Ie)}function Pe(){let Q=document.getElementById("af-envivo"),ve=a.classList.contains("af-envivo")&&Q&&!Q.hidden?[Q.querySelector("b"),Q.querySelector("span")].
map(Qe=>Qe?Qe.textContent.trim():"").filter(Boolean).join(" · "):"",he=ve?"En vivo: "+ve:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",Ie=document.getElementById("af-c-sub");Ie.textContent!==he&&(Ie.textContent=
he),p.classList.toggle("af-c-suena",e.sonando())}function Ze(Q){i=Q,p.querySelectorAll("[data-tipo]").forEach(he=>he.setAttribute("aria-pressed",String(he.dataset.tipo===Q)));let ve=yr.find(he=>he[0]===Q);v("textarea").placeholder=
ve?ve[2]:Vs,v(".af-c-pie > .af-c-urge").hidden=Q!=="oracion",v("select").value=m[Q]||(Q==="oracion"?"no":"nombre"),v(".af-c-preg").classList.toggle("on",Q==="opinion"),te()&&requestAnimationFrame(ue)}function qe(){let Q=A.
sabe&&!le;v(".af-c-quien").hidden=!!Q,v(".af-c-soy").hidden=!Q,v(".af-c-soy span").textContent=[A.nombre,A.lugar].filter(Boolean).join(" · ")||"Escribes sin nombre",v(".af-c-soy button").textContent=A.nombre?"Cambiar":"\
Poner mi nombre",v("[name=nombre]").value=A.nombre||"",v("[name=lugar]").value=A.lugar||""}function ta(){let Q=v("textarea");Q.style.height="auto",Q.style.height=Math.min(Q.scrollHeight,132)+"px";let ve=Q.value.length,he=v(
".af-c-van");he.hidden=ve<X-100,he.textContent=ve>X?"Te pasaste por "+(ve-X)+" letras.":"Te quedan "+(X-ve)+" letras.",he.classList.toggle("mucho",ve>X)}function ce(){let Q=window.visualViewport;if(!Q||!d)return;let ve=j()&&
window.innerHeight-Q.height>130&&Q.scale<1.1;p.classList.toggle("af-c-teclado",ve),p.style.setProperty("--abajo",ve?Math.max(0,window.innerHeight-Q.height-Q.offsetTop)+"px":"0px"),p.style.setProperty("--alto",ve?Math.round(
Q.height-6)+"px":""),ve&&ue()}function Xe(){let Q=v("textarea"),ve=Q.value.trim();if(oe)return;if(!ve){Ve("Escribe algo primero."),Q.focus();return}if(ve.length>X)return;if(!C){let Qe=crypto.getRandomValues(new Uint8Array(
32));C=btoa(String.fromCharCode(...Qe)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),c(mo,C)}let he=v("[name=nombre]").value.trim(),Ie=v("[name=lugar]").value.trim();oe=!0,p.classList.add("af-c-manda"),Ve(""),
G("POST",{texto:ve,tipo:i,nombre:he,lugar:Ie,lectura:v("select").value,web:v(".af-c-web").value}).then(Qe=>{Qe.mensaje&&(L.set(Qe.mensaje.id,Object.assign({mio:!0,tipo:i,texto:ve,cuando:new Date().toISOString()},Qe.mensaje)),
Qe.ayuda&&(W[Qe.mensaje.id]=Qe.ayuda)),Q.value="",l({escribio:Date.now(),nombre:he,lugar:Ie,sabe:!0}),le=!1,qe(),ta(),i==="opinion"&&Ze("saludo"),xe(),ue()},Qe=>Ve(Qe.suyo?Qe.message:navigator.onLine===!1?"Este equipo es\
tá sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{oe=!1,p.classList.remove("af-c-manda"),$e()})}function We(Q){let ve=v(".af-c-fuera");if(Q==="pide"){
ve.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',ue();return}let he=()=>{ve.innerHTML='<button type="button" dat\
a-borra="pide">Borrar mi conversación</button>'};if(Q==="no")return he();G("DELETE").then(()=>{C="",c(mo,""),A={},c(bo,""),L=new Map,W={},he(),qe(),xe(),ee(),e.aviso("Tu conversación se borró")},Ie=>{he(),Ve(Ie.suyo?Ie.
message:"No se pudo borrar. Prueba otra vez.")})}function ea(){let Q=document.createElement("div");Q.innerHTML=$s,p=Q.firstElementChild,document.body.append(p);let ve=document.createElement("div");ve.id="af-c-sombra",ve.
onclick=Ee,p.before(ve),p.addEventListener("click",he=>{let Ie=he.target.closest("button");Ie&&(Ie.classList.contains("af-c-x")?Ee():Ie.classList.contains("af-c-radio")?(e.tocar(),setTimeout(Pe,300)):Ie.dataset.tipo?(Ze(
Ie.dataset.tipo),j()||v("textarea").focus()):Ie.dataset.borra?We(Ie.dataset.borra):Ie.parentNode.classList.contains("af-c-preg")?(Ze("opinion"),v("textarea").focus()):Ie.parentNode.classList.contains("af-c-soy")&&(le=!0,
qe(),v("[name=nombre]").focus()))}),v("form").addEventListener("submit",he=>{he.preventDefault(),Xe()}),v("textarea").addEventListener("input",()=>{ta(),Ve("")}),v("textarea").addEventListener("keydown",he=>{he.key==="En\
ter"&&!he.shiftKey&&!he.isComposing&&!j()&&(he.preventDefault(),Xe())}),v("select").addEventListener("change",()=>{m[i]=v("select").value}),p.addEventListener("keydown",he=>{he.key==="Escape"&&(he.stopPropagation(),Ee())}),
window.visualViewport&&["resize","scroll"].forEach(he=>window.visualViewport.addEventListener(he,ce)),Ze("saludo"),qe()}function _(){if(d)return;p||ea(),O=document.activeElement,d=!0;let Q=document.getElementById("af-toa\
st");Q&&Q.classList.remove("show"),p.hidden=!1,a.classList.add("af-chat-abierto"),Pe(),xe(),ue(),ee(),ce(),j()?p.querySelector(".af-c-x").focus({preventScroll:!0}):v("textarea").focus(),Re(),ye(!0)}function Ee(){d&&(Re(),
d=!1,p.hidden=!0,a.classList.remove("af-chat-abierto"),ee(),$e(),O&&O.focus&&O.focus({preventScroll:!0}))}function Re(){let Q=N();Q>(A.visto||0)&&l({visto:Q})}function Ke(){if(document.getElementById("af-escribe"))return;
let Q=document.querySelector(".public-page .radio-control-play-button");if(!Q)return;let ve=document.createElement("button");ve.id="af-escribe",ve.type="button",ve.innerHTML=Us+'<span><b>Escríbenos</b><small>Saluda o pid\
e oración</small></span><i aria-hidden="true"></i>',ve.onclick=_,Q.after(ve),ee()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(z);return}(d||C&&Date.now()-(A.escribio||0)<108e5)&&
ye()}),setInterval(()=>{d&&(Pe(),Re())},1e3),C&&ye(!0),{poner:Ke,abrir:_,cerrar:Ee,abierta:()=>d,ocupado:()=>d||!!(p&&v("textarea").value.trim())}}var ho="af:oyente",Gs="af:escribenos";var Sr="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",Ar=e=>{let a=new Uint8Array(e);return(window.crypto||window.msCrypto).getRandomValues(a),Array.from(a,n=>Sr[n%Sr.length]).join("")};function Qs(e,a){let n=/iPad/.
test(e)||/Macintosh/.test(e)&&a>1,E=/Android/.test(e);return{tipo:n||E&&!/Mobile/.test(e)?"tableta":E||/iPhone|iPod/.test(e)?"telefono":"computadora",sistema:n?"iPad":/iPhone|iPod/.test(e)?"iPhone":E?"Android":/CrOS/.test(
e)?"ChromeOS":/Windows/.test(e)?"Windows":/Macintosh/.test(e)?"Mac":/Linux/.test(e)?"Linux":""}}function Tr(e){let a={},n=R=>{try{return localStorage.getItem(R)||a[R]||""}catch{return a[R]||""}},E=n(ho),c="",C="",A=0,l=0,
p=0,d=0,i=!1,m=!navigator.webdriver&&!!window.fetch,L=0;/^[A-Za-z0-9_-]{32}$/.test(E)||(E="");let b=()=>{if(!E){E=Ar(32),a[ho]=E;try{localStorage.setItem(ho,E)}catch{}}return E},T=Qs(navigator.userAgent,navigator.maxTouchPoints||
0),z="";try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}function se(R,W){p=Date.now();let le={aparato:b(),rato:C,s:Math.round(A),zona:z,tipo:T.tipo,sistema:T.sistema,en:e.en(),fin:!!R};c&&(le.pase=c);let O=!W&&
!i?n(Gs):"",v={"Content-Type":"text/plain"};O&&(v["X-Conversacion"]=O);let j=C;try{fetch(e.api,{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",keepalive:!O,headers:v,body:JSON.stringify(le)}).then(G=>{G.ok?
(L++,O&&j===C&&(i=!0)):(G.status===404||G.status===403)&&(m=!1)},()=>{})}catch{}}function oe(R){C&&p&&se(!0,R),C="",A=p=d=0,i=!1}function X(){if(!m)return;let R=Date.now();e.suena()?(C?A+=Math.min(6e4*1.5,R-l)/1e3:(C=Ar(
16),A=0),d=0,(p?R-p>=6e4:A>=4)&&se()):C&&(d||(d=R),(!e.quiere()||R-d>9e4)&&oe()),l=R}return setInterval(X,1e3),window.addEventListener("pagehide",()=>{m&&(X(),oe(!0))}),{pase:R=>{let W=typeof R=="string"&&R.length<=200?R:
"";W&&W!==c&&(c=W,C&&p&&se())},_:()=>({rato:C,s:A,mando:p,mandados:L,conto:i,sirve:m,pase:!!c,aparato:T,zona:z})}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="39";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var h="";try{var S=location.ancestorOrigins;S&&S.length&&(h=S[0])}catch{}if(!h)try{h=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(h)?h:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(h){h.preventDefault(),window.__afInstallPrompt=
h;var S=document.getElementById("af-cta-install");S&&S.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),E=/[?&]afforce=1/.test(location.search),c=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);c&&document.documentElement.classList.add("af-account");var C="Vol\
vemos en un momento";c||(function(){var h=window.vueComponent;function S(Se){return typeof Se!="function"?Se:function(o,w){try{w.locale="es_ES",w.localeShort="es",w.localeWithDashes="es-US";var P=w.componentProps&&w.componentProps.
player;P&&!P.offlineText&&(P.offlineText=C)}catch{}return Se.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return h},set:function(Se){h=S(Se)}}),h&&(window.vueComponent=
h)}catch{}})();var A=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),l=A&&/[?&]original=1/.test(location.search),p=A&&!l,d=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),i=!c&&/^(embed|history|embed-requests)$/.test(d),m=!c&&/^(podcasts?|ondemand)(\/|$)/.test(d);if(i?document.documentElement.classList.add("af-widget"):m?document.documentElement.classList.add("af-segunda"):!c&&!A&&
document.documentElement.classList.add("af-radio"),d==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(p){document.documentElement.classList.add("af-cabina");var L=function(){var h=document.
getElementById("webdj");return h&&(h.id="webdj-original",h.hidden=!0),!!h};if(!L()){var b=new MutationObserver(function(){L()&&b.disconnect()});b.observe(document.documentElement,{childList:!0,subtree:!0})}}var T=(function(){
try{return window.self!==window.top}catch{return!0}})();T&&document.documentElement.classList.add("af-embedded");var z=!T&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);z&&document.documentElement.classList.add("af-standalone");var se=!1,oe=null,X="";if(T){window.addEventListener("message",function(h){if(!(h.source!==window.parent||h.origin!==e.webOrigin)){var S=h.data;S&&S.af==="we\
b"&&S.tipo==="hola"?se=!0:S&&S.af==="web"&&S.tipo==="pase"&&(X=S.pase,oe&&oe.pase(X))}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function R(h){if(!se)return!1;try{return window.parent.
postMessage({af:"radio",tipo:"ir",ruta:h},e.webOrigin),!0}catch{return!1}}function W(h){try{window.open(h,"_blank","noopener")}catch{}}(function(){var h=document.querySelector('meta[name="theme-color"]');h||(h=document.createElement(
"meta"),h.name="theme-color",document.head.appendChild(h)),h.content=e.themeColor,c||(document.title=A?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var le=(function(){var h,S,Se,o,w=0,
P=!1,H=0,K=0,Z,V,J,ge,je,Te=[],_e=0,Ce=.75,ra=.75,sa=12,fa=new Float32Array(sa*3),ya=1e3/30,La=!1,Oa="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Ra=["precision highp float;",
"varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+sa+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5\
453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(\
vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=\
M(uv);"," float th=0.0;"," for(int i=0;i<"+sa+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));","\
 float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.\
05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=\
mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16\
),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8\
,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function Va(ze,Oe){var Ae=S.createShader(ze);return S.shaderSource(Ae,Oe),S.compileShader(Ae),S.getShaderParameter(Ae,S.COMPILE_STATUS)?Ae:(console.warn("[af13]",S.getShaderInfoLog(Ae)),null)}function Ba(){var ze=Va(S.
VERTEX_SHADER,Oa),Oe=Va(S.FRAGMENT_SHADER,Ra);if(!ze||!Oe||(Se=S.createProgram(),S.attachShader(Se,ze),S.attachShader(Se,Oe),S.linkProgram(Se),!S.getProgramParameter(Se,S.LINK_STATUS)))return!1;S.useProgram(Se);var Ae=S.
createBuffer();S.bindBuffer(S.ARRAY_BUFFER,Ae),S.bufferData(S.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),S.STATIC_DRAW);var De=S.getAttribLocation(Se,"p");return S.enableVertexAttribArray(De),S.vertexAttribPointer(
De,2,S.FLOAT,!1,0,0),Z=S.getUniformLocation(Se,"uTime"),V=S.getUniformLocation(Se,"uTrail"),J=S.getUniformLocation(Se,"uAspect"),ge=S.getUniformLocation(Se,"uBoost"),o=S.createTexture(),S.bindTexture(S.TEXTURE_2D,o),S.texImage2D(
S.TEXTURE_2D,0,S.RGBA,S.RGBA,S.UNSIGNED_BYTE,Io()),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_S,S.CLAMP_TO_EDGE),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_T,S.CLAMP_TO_EDGE),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MIN_FILTER,
S.LINEAR),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MAG_FILTER,S.LINEAR),S.uniform1i(S.getUniformLocation(Se,"uMask"),0),S.enable(S.BLEND),S.blendFunc(S.SRC_ALPHA,S.ONE_MINUS_SRC_ALPHA),!0}function Ya(ze){if(je=ze,h=document.
createElement("canvas"),h.id="af-firetext-canvas",S=h.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!S||!Ba())return S=null,!1;ze.appendChild(h),u(),window.addEventListener("resize",u,{passive:!0}),h.
addEventListener("webglcontextlost",function(Ae){Ae.preventDefault(),La=!0,ne(),je.classList.remove("af-arde")}),h.addEventListener("webglcontextrestored",function(){La=!1,Ba()&&(u(),a?we():document.hidden||Y())});function Oe(Ae,De){
var la=je.getBoundingClientRect(),ga=(Ae-la.left)/la.width,Ue=1-(De-la.top)/la.height;ga<-.1||ga>1.1||Ue<-.1||Ue>1.1||(Te.unshift({x:ga,y:Ue,s:1}),Te.length>sa&&(Te.length=sa),_e=performance.now())}return window.addEventListener(
"pointermove",function(Ae){Oe(Ae.clientX,Ae.clientY)},{passive:!0}),window.addEventListener("touchmove",function(Ae){var De=Ae.touches[0];De&&Oe(De.clientX,De.clientY)},{passive:!0}),!0}function u(){if(h){var ze=Math.min(
window.devicePixelRatio||1,n?3:2),Oe=h.clientWidth||700,Ae=h.clientHeight||350;h.width=Math.round(Oe*ze),h.height=Math.round(Ae*ze),S.viewport(0,0,h.width,h.height),J&&(S.useProgram(Se),S.uniform1f(J,Oe/Ae))}}function q(ze){
if(P&&(E?w=setTimeout(function(){q(performance.now())},50):w=requestAnimationFrame(q),!(!E&&ze-K<ya))){K=ze,H||(H=ze);var Oe=(ze-H)/1e3;Ce+=(ra-Ce)*.06,ze-_e>2200&&(Te.unshift({x:.5+.38*Math.sin(Oe*.5),y:.62+.18*Math.sin(
Oe*.33+1.7),s:.6}),Te.length>sa&&(Te.length=sa));for(var Ae=0;Ae<sa;Ae++){var De=Te[Ae];De?(De.s*=.945,fa[Ae*3]=De.x,fa[Ae*3+1]=De.y,fa[Ae*3+2]=De.s):fa[Ae*3+2]=0}S.uniform1f(Z,Oe),S.uniform1f(ge,Ce),S.uniform3fv(V,fa),S.
drawArrays(S.TRIANGLE_STRIP,0,4),je.classList.add("af-arde")}}function Y(){P||!S||La||(P=!0,K=0,E?w=setTimeout(function(){q(performance.now())},30):w=requestAnimationFrame(q))}function ne(){E||(P=!1,w&&(cancelAnimationFrame(
w),clearTimeout(w)),w=0)}function we(){!S||La||(S.uniform1f(Z,6),S.uniform1f(ge,.9),fa[0]=.5,fa[1]=.6,fa[2]=.9,S.uniform3fv(V,fa),S.drawArrays(S.TRIANGLE_STRIP,0,4),je.classList.add("af-arde"))}return{mount:function(ze){
ze.setAttribute("role","img"),ze.setAttribute("aria-label","Avivando el Fuego"),ze.innerHTML=Nn("grande");var Oe=!1;try{Oe=Ya(ze)}catch{}Oe&&(a?we():Y())},play:function(){a||Y()},pause:ne,setIntensity:function(ze){ra=.55+
Math.max(0,Math.min(1,ze))*.75}}})(),O=(function(){var h=28,S=[],Se,o=0,w=!1,P=0;function H(Z){Se=document.createElement("div"),Se.id="af-viz";for(var V=0;V<h;V++){var J=document.createElement("span");J.className="af-viz\
-bar",Se.appendChild(J),S.push(J)}Z.appendChild(Se)}function K(){if(w){var Z=0;P+=.06;for(var V=0;V<h;V++){var J=.45+.4*Math.sin(P+V*.5)*Math.sin(P*.7+V);J=.15+Math.abs(J)*.85,S[V].style.transform="scaleY("+J.toFixed(3)+
")",Z+=J}le.setIntensity(Z/h||0),E?o=setTimeout(K,90):o=requestAnimationFrame(K)}}return{mount:function(Z){H(Z)},play:function(){w||(w=!0,K())},pause:function(){E||(w=!1,o&&(cancelAnimationFrame(o),clearTimeout(o)),o=0)}}})();
function v(h){var S=document.createElement("div");return S.innerHTML=h.trim(),S.firstChild}var j='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\
 aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',G='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" st\
roke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',N='<svg viewBox="0 0 24 24" fill="non\
e" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',de='<svg viewBox="0 0 24 24" fill="none\
" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/\
><circle cx="18" cy="13.5" r="1"/></svg>',ie='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2\
 3a7 7 0 0 0 9.8 9.8z"/></svg>',ye='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="a\
f-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+de+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="\
noopener">'+j+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+G+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+N+"<span>Instalar app</span></button></div></header>",$e='\
<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3\
><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',Be='<div id="af-inst" class="af\
-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en t\
u pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pa\
ne" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Aña\
dir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añad\
ir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</stro\
ng> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',Ve='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close=\
"af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="1\
5">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></di\
v><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',te='<div id="af-toast" role="status" aria-live="polite"></div>',ue='<section id="af-games" role="dialog" aria-modal="true" \
aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></\
b></p><a id="af-games-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+j+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="\
af-games-frame"></div></section>',xe=(function(){var h=[1e3,2e3,4e3,8e3,15e3,3e4],S=12e3,Se=15e3,o=2e4,w="/listen/"+e.shortcode+"/",P="/hls/"+e.shortcode+"/",H={normal:[["mp3",w+"radio.mp3"],["hls",P+"aac_hifi.m3u8"],["a\
ac",w+"ligero.aac"]],ligero:[["aac",w+"ligero.aac"],["hls",P+"aac_lofi.m3u8"],["mp3",w+"radio.mp3"]]},K=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,Z={},V=0;(function(){try{
var He=JSON.parse(localStorage.getItem("af:senal")||"null");He&&He.ua===navigator.userAgent&&He.no.forEach(function(oa){Z[oa]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(Z.mp3=2)})();var J=null,ge=!1,je="idle",
Te=0,_e=0,Ce=0,ra=0,sa=0,fa=0,ya=0,La=-1,Oa=0,Ra=Ba(),Va=[];function Ba(){try{var He=localStorage.getItem("af:calidad");if(He==="normal"||He==="ligero")return He}catch{}var oa=navigator.connection;return oa&&(oa.saveData||
/(^|-)(2g|3g)$/.test(String(oa.effectiveType||"")))?"ligero":"normal"}function Ya(){for(var He=[],oa=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),va=0;va<oa.
length;va++)oa[va]&&He.indexOf(oa[va])<0&&He.push(oa[va]);return He}function u(){for(var He=H[Ra],oa=0;oa<He.length;oa++)if(!Z[He[oa][0]])return He[oa];return Z={},He[0]}function q(He){if(ge){Z[u()[0]]=He;for(var oa=0,va=H[Ra];oa<
va.length;oa++)if(!Z[va[oa][0]]){Ae();return}B()}}function Y(){var He=Ya(),oa=u(),va=He[_e%He.length]+oa[1];return oa[0]==="hls"?va:va+"?af="+Date.now()}function ne(He){je!==He&&(je=He,we())}function we(){for(var He=0;He<
Va.length;He++)try{Va[He](je)}catch{}}function ze(){return h[Math.min(Math.max(Te,1)-1,h.length-1)]}function Oe(){return J||(J=new Audio,J.preload="none",J.setAttribute("playsinline",""),J.addEventListener("playing",De),
J.addEventListener("timeupdate",ga),J.addEventListener("waiting",f),J.addEventListener("stalled",f),J.addEventListener("progress",function(){!V&&J.readyState===0&&(V=setTimeout(function(){J.readyState===0&&q(2)},K))}),J.
addEventListener("error",function(){J.getAttribute("src")&&(ge&&u()[0]==="hls"?q(1):B())}),J.addEventListener("ended",function(){B()}),J.addEventListener("pause",re),ha(),J)}function Ae(){if(clearTimeout(Ce),clearTimeout(
ra),clearTimeout(V),Ce=V=0,!!ge){if(Oe(),navigator.onLine===!1){ne("offline");return}ne(Te?"reconnecting":"connecting"),Oa=Date.now()+1500;try{J.pause()}catch{}J.src=Y(),ya=Date.now(),La=-1;var He=null;try{He=J.play()}catch{}
He&&He.catch&&He.catch(function(oa){if(ge){var va=oa&&oa.name;if(va!=="AbortError"){if(va==="NotAllowedError"){ne("tap");return}B()}}}),ra=setTimeout(B,Se),k()}}function De(){clearTimeout(ra),ya=Date.now(),ne("playing"),
la(),clearTimeout(sa),Te&&(sa=setTimeout(function(){Te=0,we()},o))}function la(){var He=[];for(var oa in Z)Z[oa]===2&&He.push(oa);try{He.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:He}))}catch{}}
function ga(){var He=J.currentTime;He!==La&&(La=He,ya=Date.now(),ge&&(je==="buffering"||je==="reconnecting"||je==="connecting")&&!J.paused&&ne("playing"))}var Ue=0;function f(){Ue||!ge||je!=="playing"||J.readyState>2||(Ue=
setTimeout(function(){Ue=0,ge&&je==="playing"&&J.readyState<3&&ne("buffering")},450))}function k(){clearInterval(fa),fa=setInterval(function(){if(!ge){clearInterval(fa),fa=0;return}(je==="playing"||je==="buffering")&&Date.
now()-ya>S&&B()},2e3)}function B(){if(ge&&!(je==="reconnecting"&&Ce)){clearTimeout(ra),clearTimeout(sa),clearTimeout(V);for(var He in Z)Z[He]===1&&delete Z[He];if(Te++,_e++,navigator.onLine===!1){ne("offline");return}ne(
"reconnecting"),Ce=setTimeout(Ae,ze())}}function re(){!ge||Date.now()<Oa||je==="reconnecting"&&Ce||(clearTimeout(ra),Te++,ne("reconnecting"),Ce=setTimeout(Ae,Te<=1?1500:ze()))}function Ye(){ge=!0,Te=0,_e=0,Oe(),Ae(),xt||
(Pe.manejar(),Pe.actualizar())}function Le(){if(ge=!1,clearTimeout(Ce),clearTimeout(ra),clearTimeout(sa),clearTimeout(V),clearInterval(fa),Ce=ra=sa=fa=0,J){Oa=Date.now()+1500;try{J.pause()}catch{}J.removeAttribute("src");
try{J.load()}catch{}}ne(J?"paused":"idle")}function Ge(){ge&&je!=="tap"?Le():Ye()}function ca(He){if(!(He!=="normal"&&He!=="ligero")){try{localStorage.setItem("af:calidad",He)}catch{}He!==Ra&&(Ra=He,_e=0,ge&&(Te=0,Ae()),
we())}}function ha(){if(!(!J||xt)){var He=document.querySelector('.radio-control-volume-slider input[type="range"]');if(He){var oa=Number(He.value)/(Number(He.max)||100);isFinite(oa)&&(J.volume=Math.max(0,Math.min(1,oa)))}
var va=document.querySelector(".radio-control-volume button");if(va){var Za=String(va.getAttribute("aria-label")||va.getAttribute("title")||"").toLowerCase();J.muted=!!Za&&!/^(silenciar|mute)/.test(Za)}}}function wa(He){
var oa=He.closest&&He.closest(".dropdown");if(oa){var va=oa.querySelector(".dropdown-toggle"),Za=oa.querySelector(".dropdown-menu");va&&(va.classList.remove("show"),va.setAttribute("aria-expanded","false")),Za&&Za.classList.
remove("show")}}var Pa={connecting:"Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Ca(){
var He=document.documentElement,oa=ge&&je!=="tap";He.classList.toggle("af-sonando",oa),He.classList.toggle("af-ocupado",oa&&je!=="playing");var va=document.querySelector(".radio-control-play-button");if(va){var Za=oa?"Pa\
usar la radio":"Escuchar la radio",sn=oa?je==="playing"?"Detener":je==="offline"?"Sin internet":je==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";va.getAttribute("data-af")!==sn&&va.setAttribute("data-af",sn),
va.getAttribute("aria-label")!==Za&&(va.setAttribute("aria-label",Za),va.setAttribute("title",Za))}var ft=document.getElementById("af-estado"),$t=document.querySelector(".radio-controls");if(!ft&&$t&&(ft=v('<p id="af-est\
ado" role="status" aria-live="polite" hidden></p>'),$t.insertAdjacentElement("afterend",ft)),ft){var wt=ge?je==="reconnecting"?Te>2?"Se cortó la señal · reconectando sola (intento "+Te+")…":"Se cortó la señal · volv\
iendo a conectar…":Pa[je]||"":"";ft.textContent!==wt&&(ft.textContent=wt),ft.hidden=!wt}var Tt=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(Tt&&Tt.firstChild&&Tt.firstChild.nodeType===3){var pt=Ra===
"ligero"?"Ahorra datos":"Calidad normal";Tt.firstChild.nodeValue!==pt&&(Tt.firstChild.nodeValue=pt)}}function Fa(){document.addEventListener("click",function(He){var oa=He.target;if(!(!oa||!oa.closest)){if(oa.closest(".r\
adio-control-play-button")){He.preventDefault(),He.stopImmediatePropagation(),Ge();return}var va=oa.closest(".radio-control-select-stream .dropdown-item");if(va){He.preventDefault(),He.stopImmediatePropagation(),ca(/ahorra|ligero|64\s?kbps|\.aac/i.
test(va.textContent||"")?"ligero":"normal"),wa(va),Ca();return}oa.closest(".radio-control-volume button")&&setTimeout(ha,0)}},!0),document.addEventListener("input",function(He){He.target&&He.target.closest&&He.target.closest(
".radio-control-volume-slider")&&ha()},!0),Ua(),Va.push(function(){Ca(),Pe.actualizar()})}function Ua(){window.addEventListener("online",function(){ge&&je!=="playing"&&(Te=Math.max(Te,1),Ae())}),window.addEventListener("\
offline",function(){ge&&je!=="playing"&&(clearTimeout(Ce),Ce=0,ne("offline"))});function He(){document.hidden||!ge||(je==="reconnecting"||je==="offline"||J&&J.paused&&je!=="tap"||(je==="playing"||je==="buffering")&&Date.
now()-ya>S)&&(Te=Math.max(Te,1),Ae())}document.addEventListener("visibilitychange",He),window.addEventListener("pageshow",He),window.addEventListener("focus",He)}var xt=!1;function Ft(He){return xt=!0,Ua(),Va.push(He),{play:Ye,
pause:Le,audio:Oe,sonando:function(){return ge&&je!=="tap"},estado:function(){return je}}}return{instalar:Fa,prestar:Ft,play:Ye,pause:Le,toggle:Ge,pintar:Ca,ponerCalidad:ca,estado:function(){return je},sonando:function(){
return ge&&je!=="tap"},calidad:function(){return Ra},_audio:function(){return J},_intento:function(){return Te},_forma:function(){return u()[0]}}})();function ee(h){return String(h||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var Pe=(function(){var h="mediaSession"in navigator?navigator.mediaSession:null,S="",Se=null,o=0;function w(){if(!h)return;function Z(V,J){
try{h.setActionHandler(V,J)}catch{}}Z("play",function(){xe.play()}),Z("pause",function(){xe.pause()}),Z("stop",function(){xe.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(V){
Z(V,null)})}function P(){var Z=ea();return Se&&(!Z.title||Se.at>Date.now()-3e4)&&(Z={title:Se.title||Z.title,artist:Se.artist||Z.artist,art:Se.art||Z.art}),Z}function H(){if(h){var Z=P(),V=ee(Z.title)||e.station,J=ee(Z.artist)||
(Z.title?e.station:e.tagline),ge=Z.art||e.logo,je=V+"|"+J+"|"+ge,Te=h.metadata,_e=!!Te&&Te.title===V&&Te.artist===J&&!!Te.artwork&&Te.artwork.length===6;if((je!==S||!_e)&&typeof window.MediaMetadata=="function")try{h.metadata=
new window.MediaMetadata({title:V,artist:J,album:e.station,artwork:[96,128,192,256,384,512].map(function(Ce){return{src:ge,sizes:Ce+"x"+Ce}})}),S=je}catch{}try{h.playbackState=xe.sonando()?"playing":xe.estado()==="idle"?
"none":"paused"}catch{}clearTimeout(o),xe.sonando()&&(o=setTimeout(K,2e4))}}function K(){!window.fetch||!xe.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(Z){return Z.json()}).then(function(Z){
var V=Z&&Z.now_playing&&Z.now_playing.song;V&&(Se={title:V.title||V.text||"",artist:V.artist||"",art:V.art||"",at:Date.now()})}).catch(function(){}).then(H)}return{manejar:w,actualizar:H,consultar:K}})();!c&&!A&&xe.instalar(),
window.__afRadio=xe;function Ze(){var h=navigator.userAgent;return/iPhone|iPad|iPod/i.test(h)?"ios":/Android/i.test(h)?"android":"desktop"}var qe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="\
2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',ta=(function(){var h=0;function S(Z){var V=String(Z.
title||Z.name||"").trim();return Z.type==="streamer"?/@/.test(V)||!V?"Programa en vivo":V:/^pr[eé]dicas programadas/i.test(V)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(V)?"Adoración y ministración":
/^alabanza y coros/i.test(V)?"Alabanza y coros":V}function Se(Z){return new Date(Z).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function o(Z){var V=new Date(Z),J=new Date,
ge=new Date(Date.now()+864e5);return V.toDateString()===J.toDateString()?"Hoy":V.toDateString()===ge.toDateString()?"Mañana":V.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(je){return je.toUpperCase()})}
function w(Z){var V=[];return Z.slice().sort(function(J,ge){return J.start_timestamp-ge.start_timestamp}).forEach(function(J){var ge=J.start_timestamp*1e3,je=Math.ceil(J.end_timestamp/300)*3e5,Te=S(J),_e=V[V.length-1];if(_e&&
_e.n===Te&&ge<=_e.f+6e4){_e.f=Math.max(_e.f,je);return}V.push({n:Te,a:ge,f:je,vivo:J.type==="streamer"})}),V}function P(Z){var V=document.getElementById("af-prog-lista"),J=Date.now(),ge="";V&&(V.textContent="",w(Z).filter(
function(je){return je.f>J}).forEach(function(je){var Te=je.a<=J+6e4,_e=Te?"Ahora":o(je.a);if(_e!==ge){var Ce=document.createElement("li");Ce.className="af-dia",Ce.textContent=_e,V.appendChild(Ce),ge=_e}var ra=document.createElement(
"li"),sa=document.createElement("b"),fa=document.createElement("span");if(ra.className="af-bloque"+(Te?" on":"")+(je.vivo?" vivo":""),sa.textContent=je.n,fa.textContent=(Te?"Hasta las ":Se(je.a)+" a ")+Se(je.f),ra.appendChild(
sa),ra.appendChild(fa),Te){var ya=document.createElement("i");ya.style.width=Math.min(100,Math.max(3,(J-je.a)/(je.f-je.a)*100))+"%",ra.appendChild(ya)}V.appendChild(ra)}),V.children.length||H("Música cristiana las 24 hor\
as."))}function H(Z){var V=document.getElementById("af-prog-lista");if(V){V.textContent="";var J=document.createElement("li");J.className="af-dia",J.textContent=Z,V.appendChild(J)}}function K(){Re("af-prog"),!(Date.now()-
h<6e4)&&(h||H("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(Z){return Z.ok?Z.json():Promise.reject()}).then(function(Z){h=Date.now(),P(Z)}).catch(
function(){h=0,H("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:K}})(),ce='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-\
prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',Xe=null;function We(){if(!(c||l||document.getElementById("af-\
hero"))){var h=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(i){Ee(),setInterval(function(){xe.pintar(),Pe.actualizar()},1500);return}if(p){gr({CFG:e,letras:Nn("chico"),donde:h,
limpiarTitulo:ee,movil:n,radio:xe.prestar});return}h.insertAdjacentElement("afterbegin",v(ye)),document.body.appendChild(v(ce)),m&&document.getElementById("af-hero").appendChild(v('<a id="af-volver" href="/public/'+e.shortcode+
'">Volver a la radio</a>')),document.body.appendChild(v($e)),document.body.appendChild(v(Be)),document.body.appendChild(v(Ve)),document.body.appendChild(v(te)),T||document.body.appendChild(v(ue)),le.mount(document.getElementById(
"af-firetext")),O.mount(document.getElementById("af-viz-mount")),a||O.play();var S=Ze(),Se=document.querySelector('.af-tab[data-tab="'+S+'"]'),o=document.querySelector('.af-pane[data-pane="'+S+'"]');if(Se&&Se.classList.add(
"active"),o&&o.classList.add("active"),Xe=Er({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:x,sonando:function(){return xe.sonando()},tocar:function(){xe.toggle()}}),oe=Tr({api:(window.AF_WEB||e.webOrigin)+
"/api/radio/escucha",quiere:function(){return xe.sonando()},suena:function(){return xe.estado()==="playing"},en:function(){return/\bAvivandoApp\b/.test(navigator.userAgent)?"app":se?"web":"radio"}}),X&&oe.pase(X),ve(),Ee(),
ke(),!T&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}he.open()}if(location.hash==="#escribenos"){try{history.replaceState(
history.state,"",location.pathname+location.search)}catch{}Xe.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}ta.abrir()}if(!T&&location.hash===
"#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}z||Re("af-inst")}}}function ea(){function h(o){var w=document.querySelector(o);return w?(w.innerText||"").trim():""}var S=document.
querySelector("img.album_art"),Se=h(".now-playing-title");return Se===C&&(Se=""),{title:Se,artist:h(".now-playing-artist"),art:S?S.src:""}}function _(){var h=ea();document.getElementById("af-np-art").src=h.art||"",document.
getElementById("af-np-title").textContent=h.title||"—",document.getElementById("af-np-artist").textContent=h.artist||""}function Ee(){Pe.manejar(),Pe.actualizar(),xe.pintar()}function Re(h){var S=document.getElementById(
h);S&&(h==="af-np"&&(_(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(_,1500)),S.classList.add("show"),document.body.style.overflow="hidden")}function Ke(h){var S=document.getElementById(h);S&&
(S.classList.remove("show"),document.body.style.overflow="",h==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function Q(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.
__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),Re("af-inst")}function ve(){document.addEventListener("click",function(h){var S=h.target.closest&&h.target.closest("a.album-art");if(S){h.preventDefault(),
Re("af-np");return}if(h.target.closest&&h.target.closest("#af-cta-install")){if(h.preventDefault(),T){W(e.radioUrl+"#instalar");return}Q();return}if(h.target.closest&&h.target.closest("#af-cta-share")){h.preventDefault(),
y();return}if(h.target.closest&&h.target.closest("#af-cta-games")){if(h.preventDefault(),R(e.webGames))return;if(T){W(e.radioUrl+"#juegos");return}he.open();return}if(h.target.closest&&h.target.closest("#af-cta-ministry")&&
R(e.webMinistry)){h.preventDefault();return}if(h.target.closest&&h.target.closest("#af-games-x")){h.preventDefault(),he.close(!0);return}if(h.target.closest&&h.target.closest("#af-games-play")){h.preventDefault();var Se=document.
querySelector(".radio-control-play-button");Se&&Se.click(),setTimeout(he.sync,250);return}if(h.target.closest&&h.target.closest("#af-prog-chip")){h.preventDefault(),ta.abrir();return}if(h.target.closest&&h.target.closest(
"#af-timer-chip")){h.preventDefault();var o=document.getElementById("af-timer-cancel");o&&(o.hidden=!Je.end),Re("af-timer");return}var w=h.target.closest&&h.target.closest(".af-opt");if(w){ae(parseInt(w.getAttribute("dat\
a-min"),10));return}if(h.target.closest&&h.target.closest("#af-timer-cancel")){fe(!1);return}var P=h.target.getAttribute&&h.target.getAttribute("data-close");if(P){Ke(P);return}if(h.target.classList&&h.target.classList.contains(
"af-overlay")){Ke(h.target.id);return}var H=h.target.getAttribute&&h.target.getAttribute("data-tab");if(H){document.querySelectorAll(".af-tab").forEach(function(Z){Z.classList.remove("active")}),document.querySelectorAll(
".af-pane").forEach(function(Z){Z.classList.remove("active")}),h.target.classList.add("active");var K=document.querySelector('.af-pane[data-pane="'+H+'"]');K&&K.classList.add("active")}}),document.addEventListener("keydo\
wn",function(h){h.key==="Escape"&&(Ke("af-np"),Ke("af-inst"),Ke("af-timer"))})}var he=(function(){var h=null,S=!1,Se=0;function o(){if(h){var H=pa(),K=document.getElementById("af-games-play");K&&(K.classList.toggle("on",
H),K.setAttribute("aria-label",H?"Pausar la radio":"Seguir la radio"));var Z=ea(),V=document.getElementById("af-games-np");V&&(V.querySelector("span").textContent=H?"La radio sigue sonando":"La radio está en pausa",V.querySelector(
"b").textContent=Z.title?Z.title+(Z.artist?" · "+Z.artist:""):"")}}function w(){if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(h=h||document.getElementById("af-games"),!(!h||S)){var H=document.
getElementById("af-games-frame");if(!H.firstChild){var K=document.createElement("iframe");K.src=e.gamesUrl,K.title="Juegos del ministerio",K.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboar\
d-write"),K.setAttribute("allowfullscreen",""),H.appendChild(K)}h.hidden=!1,S=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}o(),clearInterval(Se),Se=setInterval(o,
2e3)}}function P(H){if(!(!h||!S)&&(h.hidden=!0,S=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(Se),Se=0,H))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener(
"popstate",function(){S&&P(!1)}),{open:w,close:P,sync:o}})(),Ie=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function Qe(){for(var h=document.querySelectorAll(
".radio-control-select-stream"),S=0;S<h.length;S++)for(var Se=document.createTreeWalker(h[S],NodeFilter.SHOW_TEXT,null),o;o=Se.nextNode();){var w=(o.nodeValue||"").trim();if(w){for(var P=0;P<Ie.length;P++)if(Ie[P][0].test(
w)){w!==Ie[P][1]&&(o.nodeValue=Ie[P][1]);break}}}}var s=0;function x(h){var S=document.getElementById("af-toast");S&&(S.textContent=h,S.classList.add("show"),clearTimeout(s),s=setTimeout(function(){S.classList.remove("sh\
ow")},3400))}function $(){var h=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){x("Enlace copiado: "+h)},function(){x("Co\
mparte: "+h)}):x("Comparte: "+h)}function y(){var h={title:e.station,text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(h).catch(function(S){(!S||S.name!=="AbortError")&&
$()});return}$()}function me(){Xe&&Xe.poner();var h=document.querySelector(".public-page .card .card-body.buttons");if(h){document.getElementById("af-next")||(h.insertAdjacentElement("afterbegin",v('<p id="af-next" hidde\
n><span>A continuación</span><b></b></p>')),Me="",Ne()),document.getElementById("af-timer-chip")||(h.appendChild(v('<button id="af-timer-chip" type="button">'+ie+"<span>Temporizador</span></button>")),D()),document.getElementById(
"af-prog-chip")||h.appendChild(v('<button id="af-prog-chip" type="button">'+qe+"<span>Programación</span></button>"));var S=h.querySelector('a:not([href$=".pls"]) span');S&&S.textContent!=="Historial"&&(S.textContent="H\
istorial")}}var Me="";function Ne(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(h){return h.json()}).then(function(h){ia.poner(h);var S=h&&!(h.live&&h.live.is_live)&&
h.playing_next&&h.playing_next.song,Se=document.getElementById("af-next");if(Se){var o=S?S.title?S.title+(S.artist?" · "+S.artist:""):S.text||"":"";o&&o!==Me&&(Se.querySelector("b").textContent=o,Me=o),Se.hidden=!o}}).catch(
function(){})}var ia=(function(){var h="";function S(Se){var o=Se&&Se.live&&Se.live.is_live,w=o&&Se.now_playing&&Se.now_playing.song||{},P=o&&!/@/.test(Se.live.streamer_name||"")?ee(Se.live.streamer_name):"",H=o?ee(w.title):
"",K=o?ee(w.artist):"";(/^en vivo\b/i.test(H)||H===e.station)&&(H="");var Z=o?"v|"+P+"|"+H+"|"+K:"";if(Z!==h){h=Z,document.documentElement.classList.toggle("af-envivo",!!o);var V=document.querySelector("#af-live b"),J=document.
getElementById("af-envivo"),ge=document.querySelector(".af-np-live b");if(V&&(V.textContent=o?"EN VIVO AHORA":"AL AIRE · 24/7"),ge&&(ge.textContent=o?"EN VIVO AHORA":"AL AIRE"),J&&(J.textContent="",J.hidden=!o,o)){var je=document.
createElement("b");je.textContent=H||"Estamos en vivo",J.appendChild(je);var Te=K||P;if(Te){var _e=document.createElement("span");_e.textContent="con "+Te,J.appendChild(_e)}}document.title=o?"● En vivo: "+(H||P||K||e.station):
e.title}}return{poner:S}})();(function(){if(c||A||!window.fetch)return;var h=Date.now(),S=!1;function Se(){return!xe.sonando()&&!(Xe&&Xe.ocupado())&&!document.querySelector(".af-overlay.show")&&!document.documentElement.
classList.contains("af-games-open")}function o(){S&&Se()&&!document.hidden&&(S=!1,location.reload())}function w(P){if(!document.hidden){if(S){o();return}Date.now()-h<P||(h=Date.now(),fetch(location.pathname+location.search,
{cache:"no-store"}).then(function(H){return H.ok?H.text():""}).then(function(H){var K=/__afVersion\s*=\s*["']([^"']+)["']/.exec(H);K&&K[1]!==window.__afVersion&&(S=!0,o())}).catch(function(){}))}}document.addEventListener(
"visibilitychange",function(){w(20*6e4)}),window.addEventListener("pageshow",function(P){w(P.persisted?6e4:20*6e4)}),window.__afMirarVersion=w})();var Je={end:0,iv:0};function pa(){return xe.sonando()}function r(){for(var h=document.
querySelectorAll("audio"),S=0;S<h.length;S++){var Se=h[S];if(Se.getAttribute("src")){var o=!Se.paused;try{Se.pause()}catch{}Se.removeAttribute("src");try{Se.load()}catch{}o&&!xe.sonando()&&xe.play()}}}function F(){xe.sonando()&&
xe.pause()}function pe(h){return(h<10?"0":"")+h}function g(h){return h<60?h+" min":Math.floor(h/60)+" h"+(h%60?" "+h%60:"")}function D(){var h=document.getElementById("af-timer-chip");if(h){var S=h.querySelector("span"),
Se=Je.end-Date.now();if(!Je.end||Se<=0){S.textContent="Temporizador",h.classList.remove("on"),h.setAttribute("aria-label","Temporizador para apagar la radio");return}var o=Math.floor(Se/6e4),w=Math.floor(Se%6e4/1e3);S.textContent=
"Se apaga en "+o+":"+pe(w),h.classList.add("on"),h.setAttribute("aria-label","La radio se apaga en "+(o+1)+" minutos. Toca para cambiarlo")}}function U(){if(Je.end&&Date.now()>=Je.end){fe(!0),F(),x("La radio se apagó. ¡Q\
ue descanses!");return}D()}function ae(h){h&&(Je.end=Date.now()+h*6e4,clearInterval(Je.iv),Je.iv=setInterval(U,1e3),D(),Ke("af-timer"),x("La radio se apagará en "+g(h)+"."))}function fe(h){Je.end=0,clearInterval(Je.iv),
Je.iv=0,D(),h||(Ke("af-timer"),x("Temporizador quitado."))}function ke(){Qe(),me();var h=!1,S=new MutationObserver(function(){h||(h=!0,setTimeout(function(){h=!1,Qe(),me(),r(),xe.pintar(),Pe.actualizar()},60))});S.observe(
document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(Ne,3e4),window.addEventListener("pageshow",U),window.addEventListener("focus",U)}document.addEventListener("vi\
sibilitychange",function(){c||A||(document.hidden?(le.pause(),O.pause()):(le.play(),a||O.play(),Ne(),U()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",We):We()})();})();