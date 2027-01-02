/* AVIVANDO EL FUEGO · Radio · v37 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var jo=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function qo(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let o of jo)a.save(),a.translate(
o.x,o.y),a.scale(o.e,o.e),a.fill(new Path2D(o.d)),a.restore();return e}function xn(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+jo.map(o=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+o.x+" "+o.y+") scale("+o.e+')" d="'+o.d+'"/>').join("")+"</svg>"}var kt="Programado desde la Cabina",Pn=kt+" (sin terminar)",Gt="10_Programas",Ar={programa:Gt+"/Grabados",jingle:Gt+"/Jingles"},ln=1572864,ot=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],Lo=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Tr=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],zo=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,xo=e=>`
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
  </div></div>`,mt=e=>String(e).padStart(2,"0"),$a=e=>Array.isArray(e)?e:e&&e.rows||[],Dn=e=>new Promise(a=>setTimeout(a,e)),Wt=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",Ot=(e,a)=>(e%12||12)+":"+mt(a)+(e<12?" a. m.":" p. m."),Rt=e=>Ot(Math.floor(e/100),e%100),bt=e=>Math.floor(e/100)*60+e%100,fn=e=>Math.floor(e/60)*100+e%60,Mt=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",Dt=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+mt(e%60)),Za=e=>e.replace(/\.?$/,"."),Ya=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var Mr=(e,a,o)=>e+"-"+mt(a)+"-"+mt(o),_t=e=>{let[a,o,w]=e.split("-").map(Number);return new Date(Date.UTC(a,o-1,w))},st=(e,a)=>{let o=_t(e);return o.setUTCDate(o.getUTCDate()+a),Mr(o.getUTCFullYear(),o.getUTCMonth()+1,o.
getUTCDate())},Ct=e=>(_t(e).getUTCDay()+6)%7+1,cn=(e,a)=>e===a?"hoy":e===st(a,1)?"mañana":"el "+ot[Ct(e)-1]+" "+un(e,a),un=(e,a)=>{let[o,w,s]=e.split("-").map(Number);return s+" de "+Lo[w-1]+(a&&Math.abs(_t(a)-_t(e))>26e9?
" de "+o:"")};function Va(e,a=new Date){let o={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
w=>{o[w.type]=w.value})}catch{return Va("",a)}return{d:o.year+"-"+o.month+"-"+o.day,m:Number(o.hour)%24*60+Number(o.minute)}}var dn=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function On(e){let a=dn.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+Lo[Number(a[2])-1]+", "+Ot(Number(a[4]),Number(a[5])):""}function Po(e,a){let o=bt(e.start_time),w=a.m<o?a.d:st(a.d,1);e.start_date&&e.start_date>w&&(w=e.start_date);for(let s=0;s<
8;s++,w=st(w,1)){if(e.end_date&&w>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(Ct(w)))return{d:w,m:o}}return null}var et=e=>!!e.start_date&&e.start_date===e.end_date;function xt(e,a){let o=Rt(
e.start_time),w=(e.days||[]).map(Number).sort();if(et(e)){let s=cn(e.start_date,a).replace(/^el /,"");return s.charAt(0).toUpperCase()+s.slice(1)+", "+o}return(!w.length||w.length===7?"Cada día":w.join("")==="12345"?"De\
 lunes a viernes":"Cada "+Ya(w.map(s=>ot[s-1])))+", "+o}var yt=e=>Math.round(_t(e)/864e5),Do=e=>new Date(e*864e5).toISOString().slice(0,10),pn=e=>(e+3)%7+1,Qt=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],wt=(e,a)=>(!e.
start_date||a>=yt(e.start_date))&&(!e.end_date||a<=yt(e.end_date))&&Qt(e).includes(pn(a));function Pt(e,a,o,w,s){let j=bt(e.start_time),E=bt(o.start_time),l=Math.max(1,a/60-2),b=Math.max(1,w/60-2),c=yt(s.d),u=new Set;for(let T=c-
1;T<c+400;T++)if(wt(e,T))for(let m=-1;m<2;m++){let G=m*1440+E-j;(G>=0?G<l:-G<b)&&wt(o,T+m)&&((T-c)*1440+j>s.m||(T+m-c)*1440+E>s.m)&&u.add(T)}return[...u]}function _n(e,a,o,w){if(!a.length)return[e];if(et(e))return[];if(!et(
o)){let j=a.map(pn),E=Qt(e).filter(l=>!j.includes(l));return E.length?[{...e,days:E}]:[]}let s=[e];for(let j of a){let E=s.pop(),l=Do(j);if(s.push({...E,end_date:st(l,-1)}),E.end_date&&E.end_date<=l)break;s.push({...E,id:void 0,
start_date:st(l,1)})}return s=s.filter(j=>Po(j,w)),s.length&&(s[0].id=e.id),s}function _o(e){let{$:a,I:o,O:w,recordar:s}=e,j="/api/station/"+e.CFG.shortcode+"/",E=(t,f)=>{t.textContent!==f&&(t.textContent=f)},l=(t,f,A)=>{
let M=document.createElement(t);return f&&(M.className=f),A!=null&&(M.textContent=A),t==="button"&&(M.type="button"),M},b="nada",c=[],u=[],T="",m="",G="",S=null,_=null,le=0,oe=40;async function ae(){let t=await fetch("/p\
rofile",{credentials:"same-origin"}),f=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await t.text());if(!f)throw Object.assign(new Error("sesión"),{cerrada:!0});return G=f[1]}async function R(t,f={},A){let M={Accept:"applicat\
ion/json"},B=!!f.method,re=f.cuerpo;f.json&&(M["Content-Type"]="application/json",re=JSON.stringify(f.json)),B&&(M["X-API-CSRF"]=G||await ae());let $=await fetch(j+t,{method:f.method||"GET",headers:M,body:re,cache:"no-st\
ore"});if($.status===401||$.status===403){if(B&&!A)return G="",R(t,f,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!$.ok){let H=await $.json().catch(()=>null);throw Object.assign(new Error(H&&(H.formatted_message||
H.message)||String($.status)),{estado:$.status})}return f.crudo?$:$.status===204?null:$.json().catch(()=>null)}async function Z(t,f,A,M){let B=Math.max(1,Math.ceil(t.size/ln)),re="cabina-"+Date.now().toString(36)+"-"+t.size,
$=1,H=0,X=0;for(;$<=B;){let de=t.slice(($-1)*ln,Math.min(t.size,$*ln)),Se=new FormData,be={currentDirectory:f,flowChunkNumber:$,flowChunkSize:ln,flowCurrentChunkSize:de.size,flowTotalSize:t.size,flowTotalChunks:B,flowIdentifier:re,
flowFilename:A,flowRelativePath:A};Object.keys(be).forEach(ue=>Se.append(ue,be[ue])),Se.append("file_data",de,A);try{let ue=await R("files/upload",{method:"POST",cuerpo:Se,crudo:!0});if($===B){if(ue.status===204){if(++X>
2)throw Object.assign(new Error("faltan partes"),{fijo:!0});$=1;continue}let Je=await ue.json().catch(()=>null);if(!Je||Je.success===!1)throw Object.assign(new Error(Je&&Je.message||"la radio no lo aceptó"),{fijo:!0})}M(
$++/B),H=0}catch(ue){if(ue.cerrada||ue.fijo||navigator.onLine!==!1&&++H>5)throw ue;if(navigator.onLine===!1){M(($-1)/B,"Sin internet: sigo en cuanto vuelva…");let Je=Date.now();for(;navigator.onLine===!1;){if(Date.now()-
Je>9e5)throw ue;await Dn(1e3)}}else await Dn(1200*H)}}}let q=async(t,f)=>$a(await R("files/list?currentDirectory="+encodeURIComponent(t)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(A=>String(A.path).
split("/").pop()===f&&A.media&&A.media.id);async function O({blob:t,tipo:f,titulo:A,artista:M,creada:B,ext:re,segundos:$,alir:H}){let X=new Date(B),de=""+X.getFullYear()+mt(X.getMonth()+1)+mt(X.getDate())+"-"+mt(X.getHours())+
mt(X.getMinutes())+mt(X.getSeconds())+"_"+Wt(A)+"."+re,Se=Ar[f];await Z(t,Se,de,H),H(1,"Comprobando que llegó entera…");let be=null;for(let ue=0;ue<7&&!be;ue++)ue&&await Dn(900*ue),be=await q(Se,de).catch(Je=>{if(Je.cerrada)
throw Je;return null});if(!be)throw new Error("no aparece en la radio");if(be.size&&Math.abs(be.size-t.size)>4096&&Math.abs((be.media.length||0)-$)>3)throw new Error("llegó incompleta");return be.media.title!==A&&await R(
"file/"+be.media.id,{method:"PUT",json:M?{title:A,artist:M}:{title:A}}).catch(()=>{}),b="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(f==="jingle"?"el jingle":"la grabación")+" «"+A+"»",{t:A,s:Math.
round($)}),{id:be.media.id,t:A,s:$,tipo:f,listas:[]}}let y=t=>t.description===kt,L=(t,f)=>!t.end_date||t.end_date>=f,te=()=>Va(e.zona()).d,Ae=t=>(w.emisiones||[]).find(f=>t>f.en-24e4&&t<Math.max(f.en+24e4,f.fin||0));function ne(t,f){
let A=[],M=new Map,B=$=>!$||!$.title||dn.test($.title),re=($,H)=>{let X=B($)&&H&&Ae(H);return B($)?X&&X.t?X.t+(H-X.en>24e4?" (sigue)":""):"":$.title};return $a(f).forEach($=>{let H=$.recording,X=Date.parse($.timestampStart),
de=$.timestampEnd?Date.parse($.timestampEnd):0,Se=de?(de-X)/1e3:0;if(!H){(!de||Date.now()-de<6e5)&&A.push({k:"b"+$.id,tipo:"vivo",t:de?"Tu programa de hace un momento":"En vivo ahora",en:X,s:Se,espera:de?"La radio lo est\
á guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let be=j+"streamer/"+$.streamer.id+"/broadcast/"+$.id;M.set(H.path.split("/").pop(),A.push({k:"b"+$.id,tipo:"vivo",en:X,s:Se,b:$.id,dj:$.
streamer.id,peso:H.size,listas:[],t:re(null,X),toca:be+"/download",ruta:H.path})-1)}),$a(t).forEach($=>{let H=String($.path||""),X=H.split("/");if(X[0].toLowerCase()!==Gt.toLowerCase())return;let de=X[X.length-1],Se=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.
exec(de),be=/^jingles$/i.test(X[1])?"jingle":/^en_vivo$/i.test(X[1])?"vivo":"programa",ue=M.get(de),Je=ue==null?null:A[ue],sa=Je||{k:"m"+$.id,tipo:be,en:Se?new Date(+Se[1],Se[2]-1,+Se[3],+Se[4],+Se[5]).getTime():($.uploaded_at||
$.mtime||0)*1e3};Je||A.push(sa),Object.assign(sa,{id:$.id,s:$.length||sa.s||0,ruta:H,a:$.artist||"",crudo:sa.tipo==="vivo"&&B($),t:re($,sa.en)||sa.t,toca:j+"file/"+$.id+"/play",listas:($.playlists||[]).filter(fa=>!fa.folder).
map(fa=>fa.id),deCarpeta:($.playlists||[]).filter(fa=>fa.folder).map(fa=>fa.id)})}),A.forEach($=>{let H=Va(e.zona(),new Date($.en));$.dia=H.d,$.min=H.m,$.t||($.t=$.tipo==="vivo"?"En vivo del "+un(H.d,te()):"Grabación del\
 "+un(H.d,te()),$.sinNombre=!0)}),A.sort(($,H)=>H.en-$.en)}async function W(){for(let t of c.slice()){let f=t.id&&t.crudo&&Ae(t.en);if(!(!f||!f.t)){t.crudo=!1;try{await R("file/"+t.id,{method:"PUT",json:{title:t.t,artist:f.
h||e.CFG.station}}),f.ok=1,s()}catch{}}}}let qe=t=>u.filter(f=>f.is_enabled&&y(f)&&(t.listas||[]).includes(f.id)),Fe=()=>u.find(t=>t.is_enabled&&t.is_jingle&&/separador|jingle/i.test(t.name))||u.find(t=>t.is_enabled&&t.is_jingle);
async function Ne(t){if(b==="cargando")return _;let f=b;return b="cargando",(!t||f!=="lista")&&Y(),_=(async()=>{try{let[A,M,B]=await Promise.all([R("files?searchPhrase="+Gt),R("streamers/broadcasts?per_page=200"),R("play\
lists")]);u=$a(B),c=ne(A,M),b="lista",Oe(),W()}catch(A){b=t&&f==="lista"&&!A.cerrada?"lista":A.cerrada?"cerrada":"error"}Y()})(),_}function ia(t){let f=Va(e.zona()),A=[];return qe(t).forEach(M=>(M.schedule_items||[]).filter(
B=>L(B,f.d)).forEach(B=>{let re=xt(B,f.d),$=!et(B)&&A.find(H=>H.l===M&&H.t===re);$?$.xs.push(B):A.push({l:M,t:re,xs:[B],no:""})})),A.forEach(M=>{let B=M.xs[0],re=[],$=Math.max(...M.xs.map(H=>H.start_date?yt(H.start_date):
0));if(!et(B))for(let H=yt(f.d)+(f.m>=bt(B.start_time)?1:0);H<$&&re.length<3;H++)Qt(B).includes(pn(H))&&!M.xs.some(X=>wt(X,H))&&re.push(cn(Do(H),f.d));re.length&&(M.no=", menos "+Ya(re))}),A}function Oe(){if(De)return;let t=st(
te(),-1);u.filter(f=>f.description===Pn||y(f)&&(f.num_songs===0||Array.isArray(f.schedule_items)&&f.schedule_items.every(A=>A.end_date&&A.end_date<t))).forEach(f=>{u=u.filter(A=>A!==f),R("playlist/"+f.id,{method:"DELETE"}).
catch(()=>{})})}let De=0,Ve=(t,f)=>({name:t,description:Pn,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:[
"interrupt","single_track"],schedule_items:f}),ie=t=>t.map(({id:f,start_time:A,end_time:M,start_date:B,end_date:re,days:$})=>({...f?{id:f}:{},start_time:A,end_time:M,start_date:B||null,end_date:re||null,days:($||[]).map(
Number),loop_once:!1}));async function Pe(t,f){De++;try{if(!t.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y vuelve a intentar.");if(t.sinNombre||t.crudo){let $=Ae(t.en);await R("file/"+t.
id,{method:"PUT",json:{title:t.t,artist:t.a&&!dn.test(t.a)?t.a:$&&$.h||e.CFG.station}}),t.sinNombre=t.crudo=!1}let A=qe(t)[0],M=Va(e.zona());if(A){let $=await R("playlist/"+A.id),H=($.schedule_items||[]).flatMap(X=>_n(X,
Pt(X,t.s,f,t.s,M),f,M)).concat([f]);await R("playlist/"+A.id,{method:"PUT",json:{schedule_items:ie(H),backend_options:["interrupt","single_track"],is_enabled:!0}}),await Me(A.id,H.length);return}let B=await R("playlists",
{method:"POST",json:Ve(t.t,ie([f]))}),re=B&&(B.id||B.data&&B.data.id);if(!re){let $=$a(await R("playlists")).filter(H=>H.description===Pn&&H.name===t.t&&!Number(H.num_songs)).pop();re=$&&$.id}if(!re)throw new Error("La r\
adio no creó el horario.");try{await Me(re,1),await R("file/"+t.id,{method:"PUT",json:{playlists:t.listas.concat([re])}}),await R("playlist/"+re,{method:"PUT",json:{is_enabled:!0,description:kt}});let $=await Me(re,1);if(!$.
is_enabled||!Number($.num_songs))throw new Error("La radio no guardó el horario.")}catch($){throw await R("playlist/"+re,{method:"DELETE"}).catch(()=>{}),$}}finally{De--}}async function Me(t,f){let A=await R("playlist/"+
t);if((A.schedule_items||[]).length<f)throw new Error("La radio no guardó la hora.");return A}async function ra(t,f){De++;try{let A=await R("playlist/"+t.id),M=f(A.schedule_items||[]);M.length?await R("playlist/"+t.id,{
method:"PUT",json:{schedule_items:ie(M)}}):await R("playlist/"+t.id,{method:"DELETE"})}catch(A){if(A.estado!==404)throw A}finally{De--}}async function Xe(t,f){let A=Fe()||await R("playlists").then(B=>(u=$a(B),Fe()));if(!A)
throw new Error("No encuentro la lista de separadores.");let M=(t.listas||[]).filter(B=>B!==A.id);f&&M.push(A.id),await R("file/"+t.id,{method:"PUT",json:{playlists:M}}),t.listas=M}let se=null,Ue="semana",$e=[6],Ge=!1,x=null;
function we(t){se=t;let f=Va(e.zona());x=null,Ge=!1,Ue="semana",$e=[Ct(f.d)],a("ponle-f").min=f.d,a("ponle-f").value=st(f.d,1),a("ponle-h").value||(a("ponle-h").value="19:00"),a("ponle-nl").hidden=!t.sinNombre,a("ponle-n\
n").value="",a("ponle-nn").placeholder=t.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(_e),F(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus({preventScroll:!0})}function _e(){a("ponle").hidden||
(a("ponle").hidden=!0,se=null,e.tapar(!1),e.atras.cerrar(_e))}function Qe(){let[t,f]=(a("ponle-h").value||"").split(":").map(Number),A=a("ponle-f").value;if(isNaN(t)||isNaN(f))return{falta:"Elige la hora."};if(Ue==="vez"&&
!A)return{falta:"Elige el día."};if(Ue==="semana"&&!$e.length)return{falta:"Elige al menos un día de la semana."};let M=Va(e.zona()),B=t*60+f,re=Math.min(1435,Math.max(5,Math.ceil((se.s/60+1)/5)*5)),$={start_time:fn(B),
end_time:fn((B+re)%1440),start_date:null,end_date:null,days:Ue==="semana"?$e.slice().sort():[]};if(Ue==="vez"){if(A<M.d||A===M.d&&B<=M.m)return{falta:"Esa hora ya pasó. Elige otra."};$.start_date=$.end_date=A}else(M.m-B+
1440)%1440<=re&&($.start_date=M.m>=B?st(M.d,1):M.d);return{x:$}}function F(){if(!se)return;let t=te(),f=a("ponle-ya"),A=ia(se);E(a("ponle-n"),"«"+se.t+"» · "+Mt(se.s)),f.textContent="",f.hidden=!A.length,A.forEach(Se=>{
let be=l("li"),ue=l("button","cb-redondo"),Je=Se.xs.map(sa=>sa.id);ue.innerHTML=o.quitar,ue.setAttribute("aria-label","Quitar "+Se.t),ue.disabled=Ge,ue.onclick=()=>ve(async()=>(await ra(Se.l,sa=>sa.filter(fa=>!Je.includes(
fa.id))),e.hizo("quito","Quitó una hora de «"+se.t+"»: "+Se.t,{t:se.t}),"Listo: ya no sale a esa hora.")),be.append(l("span","",Se.t+Se.no),ue),f.appendChild(be)}),a("ponle").querySelectorAll("[data-cada]").forEach(Se=>Se.
setAttribute("aria-pressed",String(Se.dataset.cada===Ue))),a("ponle-fl").hidden=Ue!=="vez",a("ponle-d").hidden=Ue!=="semana",a("ponle-d").querySelectorAll("button").forEach(Se=>Se.setAttribute("aria-pressed",String($e.includes(
Number(Se.dataset.d)))));let M=Qe(),B=a("ponle-dice"),re=a("ponle-si");if(re.disabled=Ge||!!M.falta,E(re,Ge?"Guardando…":x?M.x&&et(M.x)&&!et(x[0].y[0])?"Cambiar ese día":"Cambiarlo por este":A.length?"Agregar esta hor\
a":"Programar"),Ge)return;if(x){E(B,fe(M.x)),B.dataset.tono="ojo";return}if(B.dataset.tono=M.falta?"ojo":"",M.falta){E(B,M.falta);return}let $=Va(e.zona()),H=Po(M.x,$),X=new Date().getTimezoneOffset()!==Le()?", hora de l\
a radio":"",de=Ue==="vez"?cn(M.x.start_date,$.d):Ue==="dia"?"todos los días":M.x.days.join("")==="12345"?"de lunes a viernes":"cada "+Ya(M.x.days.map(Se=>ot[Se-1]));E(B,Za("Sale "+de+" a las "+Rt(M.x.start_time)+X)+(Ue!==
"vez"&&H?" La próxima: "+cn(H.d,$.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function pe(t,f){let A=Va(e.zona()),M=[];for(let B of u){if(!B.is_enabled||!y(B)||(t.listas||[]).includes(B.id))continue;
let re=(c.find(H=>(H.listas||[]).includes(B.id))||{}).s||Number(B.total_length)||3600,$=(B.schedule_items||[]).filter(H=>L(H,A.d)&&Pt(H,re,f,t.s,A).length);$.length&&M.push({l:B,s:re,y:$})}return M}function fe(t){let f=Va(
e.zona()),A=X=>X.replace(/^./,de=>de.toLowerCase()),M="«"+x[0].l.name+"»",{s:B,y:re}=x[0];if(x.length>1)return"A esa hora ya salen "+Ya(x.map(X=>"«"+X.l.name+"»"))+". Si lo cambias, "+(et(t)?"ese día sale este en su \
lugar.":"este ocupa su lugar.");if(et(re[0]))return M+" ya está para "+Za(A(xt(re[0],f.d)))+" Si lo cambias, no sale.";if(et(t))return"A esa hora ya sale "+M+". Si lo cambias, ese día sale este y después "+M+" sigue c\
omo siempre.";let $=[...new Set(re.flatMap(X=>Pt(X,B,t,se.s,f).map(pn)))].sort(),H=x[0].l.schedule_items.some(X=>L(X,f.d)&&_n(X,Pt(X,B,t,se.s,f),t,f).length);return"A esa hora ya sale "+M+", "+Za(A(xt(re[0],f.d)))+" Si l\
o cambias, "+(H?"ya no sale a esa hora"+($.length>6?"":" los "+Ya($.map(X=>ot[X-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function Le(){let t=new Date,f=Va(e.zona(),t),A=_t(f.d).getTime()+f.m*6e4;return Math.round(
(Math.floor(t/6e4)*6e4-A)/6e4)}async function ve(t){Ge=!0,F();let f="",A=!1;try{f=await t()}catch(B){A=!0,B.cerrada?(Ke(),f="Entra al panel de la radio y vuelve a intentar."):f=/^(La radio|No encuentro)/.test(B.message)?
B.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let M=se&&se.k;return await Ne(!0),Ge=!1,x=null,M&&(se=c.find(B=>B.k===M)||se),F(),se&&(E(a("ponle-dice"),f),a("ponle-dice").dataset.tono=
A?"mal":"bien"),!A}function r(){let t=Qe();if(t.falta||!se)return;let f=se,A=t.x,M=Va(e.zona()),B=qe(f).flatMap(X=>X.schedule_items||[]).filter(X=>L(X,M.d)&&Pt(X,f.s,A,f.s,M).length),re=B.length>0&&(et(A)||Qt(A).every(X=>B.
some(de=>!et(de)&&Qt(de).includes(X))));if(!x){let X=pe(f,A);if(X.length){x=X,F();return}if(re){E(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let $=x||[],H=a("ponle-nn").
value.trim();f.sinNombre&&H&&(f.t=H),ve(async()=>{re||await Pe(f,A);for(let{l:X,s:de}of $)await ra(X,Se=>Se.flatMap(be=>_n(be,Pt(be,de,A,f.s,M),A,M)));return e.hizo("programo","Programó «"+f.t+"»: "+xt(A,te()),{t:f.t}),
Za("Listo. "+xt(A,te()))}).then(X=>{X&&(_e(),ze(Za("«"+f.t+"» quedó programado: "+xt(A,te()).replace(/^./,de=>de.toLowerCase()))))})}ot.forEach((t,f)=>{let A=l("button","",t.slice(0,2).replace(/^./,M=>M.toUpperCase()));
A.dataset.d=f+1,A.setAttribute("aria-label",t),A.onclick=()=>{$e=$e.includes(f+1)?$e.filter(M=>M!==f+1):$e.concat([f+1]),x=null,F()},a("ponle-d").appendChild(A)}),a("ponle").querySelectorAll("[data-cada]").forEach(t=>{t.
onclick=()=>{Ue=t.dataset.cada,x=null,F()}}),["ponle-f","ponle-h"].forEach(t=>{a(t).oninput=a(t).onchange=()=>{x=null,F()}}),a("ponle-no").onclick=_e,a("ponle-si").onclick=r,a("ponle").addEventListener("click",t=>{t.target.
id==="cb-ponle"&&_e()});let D=null;function U(){let t=D;if(t){D=null,clearInterval(t.t),t.a.pause();try{t.g.disconnect()}catch{}t.a.removeAttribute("src"),Y()}}function g(t){if(D&&D.k===t.k){D.a.paused?D.a.play().catch(()=>{}):
D.a.pause(),Y();return}U();let f=e.motor(),A=new Audio,M=f.createGain();f.createMediaElementSource(A).connect(M),M.connect(e.casa()),A.src=t.toca;let B=D={k:t.k,a:A,g:M,t:0,s:t.s};A.onended=U,A.onplay=A.onpause=()=>{D===
B&&Y()},A.onerror=()=>{D===B&&(U(),R("playlists").then(()=>ze("No se pudo oír «"+t.t+"». Intenta otra vez.",!0),re=>{re.cerrada&&(b="cerrada",Y())}))},B.t=setInterval(ye,250),A.play().catch(()=>{}),Y()}let ce=!1,ye=()=>{
if(!D)return;let t=a("mis-l").querySelector(".cb-mi-oye");if(!t)return;let f=isFinite(D.a.duration)&&D.a.duration?D.a.duration:D.s||1;ce||(t.querySelector("input").value=Math.round(D.a.currentTime/f*1e3)),E(t.querySelector(
"small"),Dt(D.a.currentTime)+" de "+Dt(f))};function ze(t,f){S={t,mal:f},clearTimeout(le),le=setTimeout(()=>{S=null,Y()},9e3),Y(),a("mis").hidden&&e.contarle(t,!f)}function Ke(){e.hoja("Entra al panel de la radio","<p>Tu\
 sesión del panel está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noo\
pener"),e.cerrarHoja()},"fuerte"]])}function ta(t){t&&(m=t,T=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(da),a("mis-x").focus({preventScroll:!0})),oe=40,e.grabadora().refrescar(),Ne(b==="lista"&&!t),
t&&b!=="lista"&&(a("mis-l").scrollTop=0)}function da(){a("mis").hidden||(U(),a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(da))}let i=(t,f,A)=>{let M=l("button",A||"cb-suave",t);return M.onclick=f,M},V=t=>[t.sinNombre?"":
t.tipo==="vivo"?"En vivo":t.tipo==="jingle"?"Jingle":"Grabado",(t.dia===te()?"hoy, ":t.sinNombre?ot[Ct(t.dia)-1]+", ":ot[Ct(t.dia)-1]+" "+un(t.dia,te())+", ")+Ot(Math.floor(t.min/60),t.min%60),t.s?Mt(t.s):""].filter(Boolean).
join(" · ");function me(t){let f=l("li"),A=l("div","cb-mi"),M=D&&D.k===t.k,B=l("button","cb-mi-t");if(f.dataset.k=t.k,f.dataset.tipo=t.tipo,B.append(l("b","",t.t),l("small","",V(t))),t.espera)return f.classList.add("cb-\
espera"),B.append(l("small","",t.espera)),B.disabled=!0,A.append(B),f.append(A),f;let re=l("button","cb-redondo cb-oir"),$=l("button","cb-redondo cb-mi-m"),H=m===t.k,X=()=>{m=H?"":t.k,Y()};if(re.innerHTML=M&&!D.a.paused?
o.pausa:o.play,re.setAttribute("aria-label",(M&&!D.a.paused?"Pausar «":"Oír «")+t.t+"»"),re.onclick=()=>g(t),B.setAttribute("aria-expanded",String(H)),B.onclick=X,$.innerHTML=o.puntos,$.setAttribute("aria-label","Más\
 opciones de «"+t.t+"»"),$.setAttribute("aria-expanded",String(H)),$.onclick=X,A.append(re,B,$),f.append(A),M){let Se=l("div","cb-mi-oye"),be=l("input");be.type="range",be.min=0,be.max=1e3,be.value=0,be.setAttribute("a\
ria-label","Por dónde va"),be.oninput=()=>{ce=!0},be.onchange=()=>{ce=!1;let ue=D&&isFinite(D.a.duration)?D.a.duration:t.s;D&&(D.a.currentTime=be.value/1e3*ue)},Se.append(be,l("small","","0:00")),f.append(Se)}let de=l("\
div","cb-mi-f");if(t.tipo==="jingle"){let Se=Fe(),be=!!Se&&(t.listas.includes(Se.id)||(t.deCarpeta||[]).includes(Se.id)),ue=i("Suena entre canciones",()=>z(ue,async()=>(await Xe(t,!be),e.hizo("lista","«"+t.t+"» "+(be?"\
ya no suena":"suena")+" entre canciones",{t:t.t}),be?"«"+t.t+"» ya no suena entre canciones.":"«"+t.t+"» va a sonar entre canciones."))),Je=e.mesa().tieneSep(t.id),sa=i("En mis separadores",()=>{if(Je)e.mesa().quitarSep(
t.id);else if(!e.mesa().ponerSep({id:t.id,t:t.t,a:"Tuyo",s:Math.round(t.s),k:""})){ze("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}Y()});ue.setAttribute("aria-pressed",String(be)),sa.setAttribute(
"aria-pressed",String(Je)),de.append(ue,sa)}else{let Se=ia(t),be=i("",()=>we(t));be.innerHTML=o.hora,be.append(l("span","",Se.length?Ya(Se.slice(0,2).map((ue,Je)=>Je?ue.t.toLowerCase():ue.t))+(Se.length>2?" y más":""):"\
Programar")),be.setAttribute("aria-label",Se.length?"Cambiar el horario de «"+t.t+"»":"Programar «"+t.t+"»"),be.setAttribute("aria-pressed",String(!!Se.length)),de.append(be)}if(f.append(de),H){let Se=l("div","cb-mi-\
mas"),be=t.id?{id:t.id,t:t.t,a:t.a&&!dn.test(t.a)?t.a:t.tipo==="vivo"?"En vivo":"",s:t.s}:null;be&&Se.append(i("Cambiar el nombre",()=>I(t)),i("Poner en mi fila",()=>{e.mesa().meter(be),ze("«"+t.t+"» está en tu fila de \
música.")}));let ue=l("a","cb-suave","Descargar");ue.href=t.toca,ue.download=t.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(t.ruta.split(".").pop()||"mp3"),Se.append(ue,i("Borrar",()=>ee(t))),f.append(Se)}return f}function h(t){
let f=l("li","cb-local"),A=l("div","cb-mi"),M=l("button","cb-mi-t"),B=t.trabajo;if(M.append(l("b","",t.t),l("small","",B?B.t:"Solo en este equipo · "+Mt(t.s)+(t.cortada?" · se cerró la página mientras grababas":""))),
M.onclick=()=>e.grabadora().abrir(t.id),A.append(M,i(B&&!B.mal?"Ver":"Abrir",M.onclick,"cb-fuerte")),f.append(A),B&&!B.mal){let re=l("i","cb-progreso"),$=l("b");$.style.transform=`scaleX(${B.n||0})`,re.append($),f.append(
re)}return f}async function z(t,f){t.disabled=!0;try{let A=await f();await Ne(!0),ze(A)}catch(A){t.disabled=!1,A.cerrada?Ke():ze("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function I(t){e.hoja("Cambiar el n\
ombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let A=a("nuevo").
value.trim();A&&(e.cerrarHoja(),z({},async()=>{await R("file/"+t.id,{method:"PUT",json:{title:A}});for(let M of qe(t))await R("playlist/"+M.id,{method:"PUT",json:{name:A}});return e.mesa().renombrar(t.id,A),"Ahora se lla\
ma «"+A+"»."}))},"fuerte"]]);let f=a("nuevo");f.value=t.t,f.focus({preventScroll:!0}),f.select(),f.onkeydown=A=>{A.key==="Enter"&&a("hoja-b").lastChild.click()}}function ee(t){let f=ia(t),A=l("p","","Se borra de la rad\
io y no se puede recuperar."+(f.length?Za(" También deja de salir: "+Ya(f.map(M=>M.t.toLowerCase()))):""));e.hoja("¿Borrar «"+t.t+"»?",A.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),D&&D.k===t.k&&U(),z({},async()=>{
for(let M of qe(t))await R("playlist/"+M.id,{method:"DELETE"});return t.id&&await R("file/"+t.id,{method:"DELETE"}),t.b&&await R("streamer/"+t.dj+"/broadcast/"+t.b,{method:"DELETE"}),t.id&&e.mesa().olvidar(t.id),e.hizo("\
borro","Borró «"+t.t+"» de la radio",{t:t.t}),m="","«"+t.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function Y(){let t=e.grabadora()?e.grabadora().piezas():[],f=a("a-mis-t"),A=t.find(ue=>ue.trabajo&&
!ue.trabajo.mal);if(E(f,A?A.trabajo.t:t.length?t.length===1?"Tienes una grabación sin guardar":"Tienes "+t.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").
dataset.falta=A?"sube":String(!!t.length),a("mis").hidden)return;let M=a("mis-l"),B=a("mis-f"),re=a("mis-dice"),$=M.scrollTop,H=b==="lista"||b==="cargando"&&c.length,X=document.activeElement&&M.contains(document.activeElement)?
[document.activeElement.closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),re.textContent="",S){let ue=l("p","cb-aviso",S.t);ue.dataset.tono=S.mal?"mal":
"bien",re.append(ue)}if(!H)if(re.append(l("p","",b==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":b==="error"?"No se pudo traer la lista. Revisa el inte\
rnet y vuelve a intentar.":"Trayendo tus programas de la radio…")),b==="cerrada"){let ue=l("a","cb-fuerte","Entrar al panel");ue.href="/login",ue.target="_blank",ue.rel="noopener",re.append(ue,i("Ya entré",()=>Ne()))}else
b==="error"&&re.append(i("Intentar otra vez",()=>Ne()));let de=ue=>ia(ue).length>0||ue.tipo==="jingle"&&Fe()&&(ue.listas||[]).includes(Fe().id),Se=(ue,Je)=>!Je||(Je==="hora"?de(ue):ue.tipo===Je),be=H?c.filter(ue=>Se(ue,T)):
[];if(B.textContent="",B.hidden=!H||!c.length,Tr.forEach(([ue,Je])=>{let sa=c.filter(wa=>Se(wa,ue)).length;if(ue&&!sa&&T!==ue)return;let fa=i(Je+" "+sa,()=>{T=ue,oe=40,M.scrollTop=0,Y()},"");fa.setAttribute("aria-pressed",
String(T===ue)),B.append(fa)}),M.textContent="",T||t.forEach(ue=>M.append(h(ue))),be.slice(0,oe).forEach(ue=>M.append(me(ue))),be.length>oe){let ue=l("li");ue.append(i("Ver más",()=>{oe+=40,Y()})),M.append(ue)}if(H&&!be.
length&&!t.length&&M.append(l("li","cb-vacio",T?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.")),E(a("mis-cuenta"),H?"Están en la r\
adio, en la carpeta «"+Gt+"»":""),M.scrollTop=$,ye(),X){let ue=[...M.children].find(sa=>sa.dataset.k===X[0]),Je=ue&&[...ue.querySelectorAll("button")].find(sa=>sa.className===X[1]);Je&&Je.focus({preventScroll:!0})}}a("\
a-mis").onclick=a("para-mis").onclick=()=>ta(),a("mis-x").onclick=da,a("mis").addEventListener("click",t=>{t.target.id==="cb-mis"&&da()}),a("mis-graba").onclick=()=>{da(),e.grabar()},document.addEventListener("visibility\
change",()=>{!document.hidden&&!a("mis").hidden&&b==="cerrada"&&Ne()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&b==="lista"&&c.some(t=>t.espera)&&a("ponle").hidden&&!D&&Ne(!0)},2e4),setTimeout(()=>{(w.emisiones||
[]).some(t=>t.t&&!t.ok&&Date.now()-t.en>9e5&&Date.now()-t.en<3*864e5)&&b==="nada"&&Ne(!0)},8e3);function Ce(t,f,A,M){let B="«"+f.titulo+"» quedó guardado en la radio."+(M||"");A?(ta("m"+t.id),Ne().then(()=>ze(B,!!M))):
(e.contarle(B,!M),a("mis").hidden||Ne(!0))}async function v(t){ta(),b!=="lista"&&(b==="cargando"?await _:await Ne());let f=c.find(M=>M.id===t);if(!f)throw Object.assign(new Error("no"),{motivo:"no"});m=f.k,g(f);let A=[...a(
"mis-l").children].find(M=>M.dataset.k===f.k);return A&&A.scrollIntoView({block:"center"}),!0}return{abrir:ta,cerrar:da,pide:R,enviar:Z,buscar:q,oirlo:v,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:O,entreCanciones:Xe,
guardado:Ce,entrar:Ke,pintar:Y,tecla:t=>t.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(da(),!0):(_e(),!0),_:()=>({estado:b,items:c.map(t=>({k:t.k,tipo:t.tipo,t:t.t,id:t.id||null,s:Math.round(t.s),horas:qe(t).length})),
filtro:T,oye:D?D.k:""})}}var Oo='<button type="button" class="cb-suave cb-otra" id="cb-m-otra" aria-pressed="false" hidden>Pasar el sonido de otra página</button>';function Ro({$:e,O:a,movil:o,motor:w,piezas:s,avisar:j,pintar:E,anota:l}){let b=null,
c=null,u=null,T=null,m=null,G=0,S=1,_=!1,le=e("m-otra"),oe=!o&&/Chrome\//.test(navigator.userAgent)&&!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia),ae=()=>{le.hidden=!oe,le.setAttribute("aria-pressed",
String(!!b)),le.textContent=b?"Quitar el sonido de la otra página":"Pasar el sonido de otra página"};async function R(){if(_)return;_=!0,w();let y=null;try{y=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"\
browser",width:32,height:32,frameRate:1},audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"exclude",monitorTypeSurfaces:"exclude",selfBrowserSurface:"exclude",surfaceSwitching:"\
exclude"})}catch(W){/NotAllowed|Abort/.test(W.name)||j("El navegador no dejó pasar el sonido de otra página.")}finally{_=!1}if(!y)return;let L=y.getAudioTracks()[0];if(!L){y.getTracks().forEach(W=>W.stop()),j("Esa pági\
na se compartió sin su sonido. Elige una pestaña y deja encendido «Compartir también el audio de la pestaña».");return}Z();let{ctx:te,maestro:Ae,G:ne}=s();b=y,u=ne(0),S=1,c=te.createMediaStreamSource(new MediaStream(
[L])),c.connect(u),u.connect(Ae),T=te.createAnalyser(),T.fftSize=2048,m=new Float32Array(2048),c.connect(T),G=Date.now(),u.gain.setTargetAtTime(1,te.currentTime,.08),y.getTracks().forEach(W=>W.addEventListener("ended",()=>{
b===y&&(Z(),j("Se quitó el sonido de la otra página."))})),l("otra",{}),ae(),E()}function Z(){if(!b)return;let y=b,L=c,te=u;b=c=u=T=null;try{te.gain.setTargetAtTime(0,te.context.currentTime,.03)}catch{}setTimeout(()=>{
try{L.disconnect(),te.disconnect()}catch{}y.getTracks().forEach(Ae=>Ae.stop())},160),ae(),E()}function q(){T&&(T.getFloatTimeDomainData(m),m.some(y=>y>.0015||y<-.0015)&&(G=Date.now()))}function O(y){q();let L=y&&a.baja!==
!1?.18:1;!u||L===S||(S=L,u.gain.setTargetAtTime(L,u.context.currentTime,L<1?.09:.5))}return le.onclick=y=>{y.detail&&le.blur(),b?Z():R()},ae(),{nivelar:O,quitar:Z,puesta:()=>!!b,suena:()=>!!b&&Date.now()-G<8e3,cuando:()=>b?
G:0,_:()=>({f:b,nivel:S,g:u&&u.gain.value})}}var Rn=1.4,No=3,Jt=12,jt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),Io=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
Nn=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Cr=e=>e.charAt(0).toUpperCase()+e.slice(1),kr=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Bo=e=>Cr(kr.reduce((a,[o,w])=>a.replace(o,w),e)),Vo=e=>e+(e===1?" canción":" canciones"),In=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],jr=e=>{let a=In.find(([o])=>o.test(e));
return a?a[1]:e},Bn='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',Vn='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',Uo=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,Ho=e=>`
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
      </div>${Oo}
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,Fo=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,$o=e=>`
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
    <div class="cb-bib-aire">${Bn}${Vn}</div>
  </div></div>`;function Go(e){let{$:a,I:o,CFG:w,O:s,recordar:j,motor:E,limpiarTitulo:l,movil:b}=e,c="/api/station/"+w.shortcode+"/",u=p=>p.f?p.u||(p.u=URL.createObjectURL(p.f)):c+"file/"+p.id+"/play",T=(p,k,J)=>{let ge=document.
createElement(p);return k&&(ge.className=k),J!=null&&(ge.textContent=J),p==="button"&&(ge.type="button"),ge},m=(p,k)=>{p.textContent!==k&&(p.textContent=k)},G=null,S,_,le,oe,ae,R,Z,q=null,O=!1,y=!1,L=1,te=0,Ae=0,ne=(s.fila||
[]).slice(),W=ne.length?0:-1,qe=(p,k)=>(p==null?k:p)/100,Fe=(p,k,J)=>{let ge=G.currentTime,xe=p.gain,je=xe.value;xe.cancelScheduledValues(ge),xe.setValueAtTime(je,ge),xe.linearRampToValueAtTime(k,ge+J)};function Ne(p){G=
p.ctx,S=p.G(qe(s.volMus,60)),_=p.G(1),le=p.G(qe(s.volSep,80)),S.connect(_),[_,le].forEach(J=>{J.connect(p.maestro),J.connect(p.casa)});let k=(J,ge)=>{let xe=new Audio,je=p.G(ge);xe.preload="auto",G.createMediaElementSource(
xe).connect(je),je.connect(J);try{xe.load()}catch{}return{a:xe,g:je,m:null,src:"",t:0,espera:!1}};oe=k(S,0),ae=k(S,0),R=k(le,1),Z=k(p.casa,1),[oe,ae].forEach(J=>{J.a.addEventListener("timeupdate",()=>{J===q&&!J.a.loop&&!J.
a.paused&&!O&&ia()&&J.a.duration>20&&J.a.duration-J.a.currentTime<Rn+.8&&De(W+1)}),J.a.addEventListener("ended",()=>{J===q&&Xe()}),J.a.addEventListener("error",()=>{J===q&&J.src&&J.m&&se(J)}),["playing","pause","waiting"].
forEach(ge=>J.a.addEventListener(ge,()=>{J===q&&(J.espera=ge==="waiting",da())}))}),R.a.addEventListener("ended",()=>{te=0,Y()}),R.a.addEventListener("error",()=>{!te||!R.src||(te=0,Y(),Je())}),Z.a.addEventListener("ende\
d",()=>ke())}let ia=()=>s.sola!==!1&&!!ne[W+1]&&!e.hablaLuego(),Oe=()=>!!(q&&q.m&&!q.a.paused&&!q.a.ended);function De(p){let k=ne[p];if(!k)return;E(),ke(),e.empieza();let J=q===oe?ae:oe,ge=q,xe=Oe();clearTimeout(J.t),O=
y=!1,ge&&(clearTimeout(ge.t),Fe(ge.g,0,xe?Rn:.04),ge.t=setTimeout(()=>{ge.a.pause(),ge.m=null,Pe()},xe?Rn*1e3+80:60)),q=J,W=p,J.m=k,J.espera=!0;let je=u(k);J.src!==je||J.a.error?(J.src=je,J.a.src=je):J.a.currentTime>.2&&
(J.a.currentTime=0),J.a.loop=Ve(),Fe(J.g,1,xe?.5:.05);let aa=J.a.play();aa&&aa.catch(()=>{J===q&&da()}),i(),ge||setTimeout(Pe,1500)}let Ve=()=>!!s.repite&&!e.hablaLuego();function ie(){q&&(q.a.loop=Ve()),da()}function Pe(){
if(!G||!q)return;let p=q===oe?ae:oe,k=ne[W+1];if(!k||!p.a.paused)return;let J=u(k);p.src!==J&&(p.src=J,p.a.src=J)}function Me(){if(Oe()&&!O){let p=q;clearTimeout(p.t),Fe(p.g,0,.12),p.t=setTimeout(()=>p.a.pause(),140);return}
if(q&&q.m&&q.m===ne[W]&&!q.a.ended&&!q.a.error){E(),e.empieza(),clearTimeout(q.t),O=!1,Fe(q.g,1,.15);let p=q.a.play();p&&p.catch(()=>{}),da();return}De(Math.max(W,0))}function ra(){if(!Oe()||O)return;let p=q;O=!0,clearTimeout(
p.t),Fe(p.g,0,No),p.t=setTimeout(()=>{p.a.pause(),p.m=null,O=!1,ne[W+1]&&W++,i(),e.sinMusica()},No*1e3+60),da()}function Xe(){if(ia()){De(W+1);return}q.m=null,ne[W+1]?W++:y=!0,i(),e.sinMusica()}function se(p){let k=p.m;if(p.
m=null,p.src="",Ue="«"+k.t+"» no se pudo tocar.",$e=Date.now()+6e3,k.id&&Je(),i(),e.hablaLuego()){e.sinMusica();return}s.sola!==!1&&ne[W+1]&&f.e!=="cerrada"&&setTimeout(()=>{!Oe()&&ne[W+1]&&De(W+1)},900)}let Ue="",$e=0;
function Ge(){if(ke(),Oe()){clearTimeout(q.t),O=!1,Fe(q.g,0,.2);let p=q;p.t=setTimeout(()=>p.a.pause(),230)}te&&(te=0,R.a.pause(),Y())}let x=!1,we=!1;function _e(p){if(we=p,!G)return;let k=Math.min(p&&s.baja!==!1?.18:1,te?
.3:1,x?.3:1);k!==L&&(_.gain.setTargetAtTime(k,G.currentTime,k<L?x?.03:.09:.5),L=k);let J=qe(s.volSep,80)*(p&&s.baja!==!1?.5:1);J!==Qe&&(le.gain.setTargetAtTime(J,G.currentTime,.1),Qe=J)}let Qe=-1,F=p=>{x!==p&&(x=p,_e(we))};
function pe(){if(!Oe()||O)return;let p=q;O=!0,clearTimeout(p.t),Fe(p.g,0,1.3),p.t=setTimeout(()=>{p.a.pause(),O=!1,da(),e.sinMusica()},1360),da()}function fe(){if(!Oe()||O)return!1;let p=q,k=p.a,J=performance.now(),ge=1500;
O=!0,clearTimeout(p.t);let xe=ga=>{k.preservesPitch=k.webkitPreservesPitch=k.mozPreservesPitch=ga};xe(!1);let je=G.currentTime,aa=p.g.gain;aa.cancelScheduledValues(je),aa.setValueAtTime(aa.value,je),aa.setValueAtTime(1,je+
ge/1e3-.35),aa.linearRampToValueAtTime(0,je+ge/1e3);let ma=setInterval(()=>{let ga=(performance.now()-J)/ge;if(ga<1&&q===p&&O){try{k.playbackRate=Math.max(.07,Math.pow(1-ga,1.25))}catch{}return}clearInterval(ma);try{k.playbackRate=
1}catch{}xe(!0),!(ga<1)&&(k.pause(),p.m=null,O=!1,ne[W+1]&&W++,i(),e.sinMusica())},16);return da(),!0}function Le(){let p=ne[W];return Oe()&&!O?p:!p||y||p.id&&f.e==="cerrada"?null:(Me(),p)}let ve=()=>{ne[W+1]&&De(W+1)},r=()=>{
s.fila=ne.filter(p=>p.id).slice(0,80).map(({id:p,t:k,a:J,s:ge,art:xe})=>({id:p,t:k,a:J,s:ge,art:xe})),j()};function D(p){ne.push(p),W<0?W=0:y&&!Oe()&&(W=ne.length-1,y=!1),r(),Pe(),i()}function U(p){for(let k of p){if(k.type&&
!/^(audio|video)\//.test(k.type))continue;let J={f:k,t:l(k.name.replace(/\.[^.]+$/,""))||k.name,a:"De este equipo",s:0},ge=new Audio;ge.preload="metadata",ge.onloadedmetadata=()=>{isFinite(ge.duration)&&(J.s=ge.duration,
i()),ge.removeAttribute("src")},ge.src=u(J),D(J)}}function g(p){let k=ne[p];if(k){if(q&&q.m===k){let J=q;clearTimeout(J.t),O=!1,Fe(J.g,0,.3),J.m=null,J.t=setTimeout(()=>{J.a.pause(),Oe()||e.sinMusica()},320)}ne.splice(p,
1),k.u&&setTimeout(()=>URL.revokeObjectURL(k.u),800),(p<W||W>=ne.length)&&(W=ne.length?Math.max(W-1,0):-1),r(),i()}}function ce(p,k){if(k<0||k>=ne.length||k===p)return;let J=ne[W],[ge]=ne.splice(p,1);ne.splice(k,0,ge),W=
ne.indexOf(J),r(),Pe(),ta()}let ye=p=>ce(p,p<W?W:W+1),ze=!1;function Ke(p,k,J){if(p.button)return;p.preventDefault();let ge=p.currentTarget,xe=[...a("lista").children],je=xe.length>1?Math.abs(xe[1].offsetTop-xe[0].offsetTop):
k.offsetHeight,aa=p.clientY,ma=J;ze=!0;try{ge.setPointerCapture(p.pointerId)}catch{}k.classList.add("cb-lleva");let ga=Ha=>{let qa=Ha.clientY-aa;k.style.transform=`translateY(${qa}px)`,ma=Math.max(0,Math.min(xe.length-1,
J+Math.round(qa/je))),xe.forEach((Na,Qa)=>{Na!==k&&(Na.style.transform=Qa>J&&Qa<=ma?`translateY(${-je}px)`:Qa<J&&Qa>=ma?`translateY(${je}px)`:"")})},Sa=()=>{ge.removeEventListener("pointermove",ga),ze=!1,ma!==J?ce(J,ma):
ta()};ge.addEventListener("pointermove",ga),ge.addEventListener("pointerup",Sa,{once:!0}),ge.addEventListener("pointercancel",Sa,{once:!0})}function ta(){if(ze)return;let p=a("lista");p.textContent="",ne.forEach((J,ge)=>{
let xe=T("li",ge===W?"on":ge<W?"ya":""),je=T("button","cb-mango"),aa=T("button","cb-cancion"),ma=T("button","cb-x"),ga=T("span"),Sa=ge===W?"Ahora":ge===W+1?"Sigue":"";je.innerHTML=o.mango,je.setAttribute("aria-label","Mo\
ver «"+J.t+"»: arrastra, o usa las flechas"),je.onpointerdown=qa=>Ke(qa,xe,ge),je.onkeydown=qa=>{let Na=qa.key==="ArrowUp"?-1:qa.key==="ArrowDown"?1:0;if(!Na)return;qa.preventDefault(),ce(ge,ge+Na);let Qa=p.children[Math.
max(0,Math.min(ne.length-1,ge+Na))];Qa&&Qa.firstChild.focus()};let Ha=T("small","",[J.a,J.s?jt(J.s):""].filter(Boolean).join(" · "));if(Sa&&Ha.prepend(T("em","",Sa)),ga.append(T("b","",J.t),Ha),aa.append(ga),aa.setAttribute(
"aria-label","Tocar ya «"+J.t+"»"),aa.onclick=()=>De(ge),ma.innerHTML=o.quitar,ma.setAttribute("aria-label","Quitar «"+J.t+"» de la fila"),ma.onclick=()=>g(ge),xe.append(je,aa),!Sa&&ne.length>2){let qa=T("button","cb\
-luego-b","Que siga");qa.setAttribute("aria-label","Que «"+J.t+"» sea la que sigue"),qa.onclick=()=>ye(ge),xe.append(qa)}xe.append(ma),p.appendChild(xe)});let k=ne.reduce((J,ge)=>J+(ge.s||0),0);a("m-cabeza").hidden=!ne.
length,m(a("m-total"),Vo(ne.length)+(k?" · "+Io(k):""))}function da(){let p=ne[W],k=Oe(),J=ne[W+1];if(a("mini").hidden=!p||!(k||e.alAire()),a("plato").hidden=!p,a("m-vacia").hidden=!!p,!p)return;m(a("m-que"),p.t),m(a("m\
-quien"),Date.now()<$e?Ue:k&&q.espera?"Cargando…":O?"Bajando…":p.a||"De la radio");let ge=a("m-foto"),xe=p.art||"/static/img/generic_song.jpg";ge.dataset.de!==xe&&(ge.dataset.de=xe,ge.src=xe);let je=a("m-play"),aa=k&&
!O;je.dataset.va!==String(aa)&&(je.dataset.va=String(aa),je.firstChild.innerHTML=aa?o.pausa:o.play,m(je.lastChild,aa?"Pausa":"Tocar")),a("m-sigue").disabled=!ne[W+1],a("m-parar").disabled=!aa,a("m-repite").setAttribute("\
aria-pressed",String(!!s.repite));let ma=e.hablaLuego()?"Al terminar se abre tu micrófono":s.repite?"Se repite hasta que la pares":J?s.sola===!1?"Al terminar se detiene. Después: "+J.t:"Sigue: "+J.t:"No hay otra despué\
s";m(a("m-luego"),ma);let ga=a("mini-play");ga.dataset.va!==String(aa)&&(ga.dataset.va=String(aa),ga.innerHTML=aa?o.pausa:o.play,ga.setAttribute("aria-label",aa?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=
!J,m(a("mini-que"),p.t),me=ma,z()}let i=()=>{ta(),da()},V=!1,me="",h=()=>Oe()&&isFinite(q.a.duration)?Math.max(0,q.a.duration-q.a.currentTime):0;function z(){let p=ne[W];if(p){let k=q&&q.m===p?q.a:null,J=k&&isFinite(k.duration)&&
k.duration?k.duration:p.s||0,ge=k?k.currentTime:0,xe=a("m-avance");V||(xe.value=J?Math.round(ge/J*1e3):0,m(a("m-va"),jt(ge)),m(a("m-falta"),"-"+jt(J-ge))),xe.disabled=!k,m(a("mini-luego"),(Oe()?"Quedan "+jt(J-ge):"En pau\
sa")+" · "+me),a("m-falta").dataset.tono=Oe()&&!s.repite&&J-ge<20?"ojo":""}if(te){let k=a("pads").querySelector("[aria-pressed=true]"),J=R.a;k&&J.duration&&(k.querySelector("i").style.transform=`scaleX(${J.currentTime/J.
duration})`,m(k.querySelector("small"),"Quedan "+Math.ceil(J.duration-J.currentTime)+" s"))}}setInterval(z,250);let I=new Map,ee=()=>(s.sep||[]).slice(0,Jt);function Y(){let p=a("pads"),k=ee();p.textContent="",k.forEach(
(J,ge)=>{let xe=T("button","cb-pad");xe.dataset.k=J.k||"",xe.setAttribute("aria-pressed",String(te===J.id)),xe.append(T("i"),T("b","",J.t),T("small","",[J.a,J.s?Math.round(J.s)+" s":""].filter(Boolean).join(" · "))),ge<
9&&!b&&xe.append(T("kbd","",String(ge+1))),xe.onclick=()=>Ce(J),p.appendChild(xe)}),a("s-volumen").hidden=!k.length,m(a("s-nota"),k.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":f.e==="ce\
rrada"?"Entra al panel en este navegador para traer los separadores de la radio.":f.e==="lista"?"Elige los que quieras tener a mano.":f.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayend\
o los separadores de la radio…")}function Ce(p){if(E(),clearTimeout(R.t),te===p.id){te=0,Fe(R.g,0,.25),R.t=setTimeout(()=>R.a.pause(),270),Y();return}e.anota("separador",{t:p.t}),te=p.id,R.g.gain.cancelScheduledValues(
0),R.g.gain.value=1,R.src=I.get(p.id)||u(p),R.a.src=R.src;let k=R.a.play();k&&k.catch(()=>{}),Y(),setTimeout(t,400)}let v=!1;async function t(){if(!(v||f.e!=="lista")){v=!0;for(let p of ee())if(!I.has(p.id))try{let k=await fetch(
u(p));k.ok&&I.set(p.id,URL.createObjectURL(await k.blob()))}catch{}v=!1}}let f={e:"nada",todas:[],grupos:[],p:null},A=async p=>{let k=await fetch(c+p,{headers:{Accept:"application/json"}});if(k.status===401||k.status===403)
throw Object.assign(new Error("sesión"),{cerrada:!0});if(!k.ok)throw new Error(String(k.status));return k.json()},M=p=>{let k=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(p||"");if(!k)return{t:l(p)||"Separador",a:"",k:""};let J=Nn(
k[2]);return{t:Bo(k[3]),a:Bo(k[1]),k:/fuego/.test(J)?"fuego":/adorac/.test(J)?"adoracion":/alabanza/.test(J)?"alabanza":""}};function B(){return f.e==="cargando"||f.e==="lista"?f.p:(f.e="cargando",Te(),f.p=Promise.all([A(
"files"),A("playlists").catch(()=>[])]).then(([p,k])=>{let J=new Set(k.filter(je=>je.is_enabled&&je.description!==kt).map(je=>je.id)),ge=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});f.todas=(Array.isArray(p)?p:
p.rows||[]).map(je=>{let aa=[...new Set((je.playlists||[]).filter(Na=>!J.size||J.has(Na.id)).map(Na=>jr(Na.name)).concat(/^10_programas\//i.test(je.path||"")?["Mis grabaciones"]:[]))],ma=/^10_programas\//i.test(je.path||
""),ga=ma&&(On(je.title)||je.title),Sa=aa.includes("Separadores")?M(je.title):null,Ha=ga||(Sa?Sa.t:l(je.title))||String(je.path||"").split("/").pop().replace(/\.[^.]+$/,""),qa=ga?On(je.title)?"En vivo":je.artist||"Tuyo":
Sa?Sa.a:l(je.artist)||"";return{id:je.id,t:Ha,a:qa,s:je.length||0,art:je.art?String(je.art).replace(/^https?:\/\/[^/]+/,""):"",g:aa,k:Sa?Sa.k:"",n:Sa?je.artist||"":Ha,q:Nn([Ha,qa,je.title,je.artist,je.album].concat(aa).join(
" "))}}).sort((je,aa)=>ge.compare(je.n,aa.n));let xe=new Map;f.todas.forEach(je=>je.g.forEach(aa=>xe.set(aa,(xe.get(aa)||0)+1))),f.grupos=In.map(je=>je[1]).filter(je=>xe.has(je)).concat([...xe.keys()].filter(je=>!In.some(
aa=>aa[1]===je))).map(je=>[je,xe.get(je)]),f.e="lista",s.sep||(s.sep=f.todas.filter(je=>je.g.includes("Separadores")).slice(0,8).map(fa),j())}).catch(p=>{f.e=p.cerrada?"cerrada":"error"}).then(()=>{Te(),Y()}))}let re=p=>D(
{id:p.id,t:p.t,a:p.a,s:p.s}),$=p=>ee().some(k=>k.id===p),H=()=>ee().length<Jt,X=p=>{s.sep=ee().filter(k=>k.id!==p),j(),Y()};function de(p){return!s.sep&&f.e!=="error"&&f.e!=="cerrada"?(Promise.resolve(B()).then(()=>{s.sep=
s.sep||[],de(p)}),!0):$(p.id)?!0:H()?(s.sep=ee().concat([fa(p)]),j(),Y(),t(),!0):!1}let Se=()=>{f.e==="lista"&&(f.e="nada",B())};function be(p,k){[...ne,...ee()].forEach(J=>{J.id===p&&(J.t=k)}),r(),i(),Y(),Se()}function ue(p){
X(p);for(let k=ne.length-1;k>=0;k--)ne[k].id===p&&g(k);Se()}function Je(){A("playlists").catch(p=>{p.cerrada&&(f.e="cerrada",Y(),e.alAire()||d("fila"))})}let sa=()=>{(f.e==="cerrada"||f.e==="error")&&(f.e="nada",B())};document.
addEventListener("visibilitychange",()=>{!document.hidden&&f.e==="cerrada"&&sa()});let fa=({id:p,t:k,a:J,s:ge,k:xe})=>({id:p,t:k,a:J,s:ge,k:xe}),wa=()=>{try{return document.activeElement.matches("button:focus-visible, a:\
focus-visible")}catch{return!1}},ya="fila",ja="",_a="",Ra=80,Pa=null;function d(p){ya=p,ja=p==="sep"?"Separadores":"",_a="",Ra=80,a("busca").value="",a("bib").hidden&&(Pa=wa()?document.activeElement:null),m(a("bib-t"),p===
"sep"?"Elige tus separadores":"Canciones de la radio"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}sa(),B(),Te(),a(b?"bib-x":"busca").focus({preventScroll:!0})}let P=0;
function Q(p){if(!a("bib").hidden&&(ke(),a("bib").hidden=!0,e.tapar(!1),Pa?Pa.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!p))try{history.state&&history.state.afBib&&(P++,history.back())}catch{}}
let K=()=>P?(P--,!0):a("bib").hidden?!1:(Q(!0),!0),Ee=p=>ya==="sep"?ee().some(k=>k.id===p.id):ne.some(k=>k.id===p.id);function Ie(p,k){let J=Ee(k);p.classList.toggle("on",J);let ge=p.querySelector(".cb-signo");ge.innerHTML=
J?o.bien:o.mas,p.querySelector(".cb-cancion").setAttribute("aria-label",(ya==="sep"?J?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+k.t+"»")}function Be(p){let k=T("li"),J=T("button","cb-redondo cb-oir"),ge=T("button","\
cb-cancion"),xe=T("span");return k.dataset.id=p.id,J.innerHTML=Ae===p.id?o.pausa:o.play,J.setAttribute("aria-label","Oír antes «"+p.t+"», solo tú"),J.onclick=()=>na(p),xe.append(T("b","",p.t),T("small","",[p.a,jt(p.s)].
filter(Boolean).join(" · "))),ge.append(xe,T("i","cb-signo")),ge.onclick=()=>{if(ya==="fila")D({id:p.id,t:p.t,a:p.a,s:p.s,art:p.art});else if(Ee(p))s.sep=ee().filter(je=>je.id!==p.id),j(),Y();else if(ee().length>=Jt){m(
a("bib-cuenta"),`Caben ${Jt}: quita uno para poner otro.`);return}else s.sep=ee().concat([fa(p)]),j(),Y(),t();Ie(k,p),Re()},k.append(J,ge),Ie(k,p),k}function Re(){let p=ne.length,k=ne.reduce((J,ge)=>J+(ge.s||0),0);m(a("b\
ib-cuenta"),f.e!=="lista"?"":ya==="sep"?ee().length+" de "+Jt+" a mano":p?"En tu fila: "+Vo(p)+" · "+Io(k):"Toca una canción para agregarla")}function Te(){if(a("bib").hidden)return;let p=a("canciones"),k=a("bib-dice"),
J=a("grupos"),ge=f.e==="lista";if(p.textContent="",k.textContent="",J.textContent="",a("busca").disabled=!ge,Re(),!ge){let aa=T("p","",f.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al p\
anel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":f.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(k.appendChild(aa),
f.e==="cerrada"){let ma=T("a","cb-fuerte","Entrar al panel");ma.href="/login",ma.target="_blank",ma.rel="noopener",k.appendChild(ma)}if(f.e!=="cargando"){let ma=T("button","cb-suave",f.e==="cerrada"?"Ya entré":"Intentar\
 otra vez");ma.onclick=()=>{sa()},k.appendChild(ma)}return}[["",f.todas.length]].concat(f.grupos).forEach(([aa,ma])=>{let ga=T("button","",(aa||"Todas")+" "+ma);ga.setAttribute("aria-pressed",String(aa===ja)),ga.onclick=
()=>{ja=aa,Ra=80,Te(),p.scrollTop=0},J.appendChild(ga)});let xe=Nn(_a).split(/\s+/).filter(Boolean),je=f.todas.filter(aa=>(!ja||aa.g.includes(ja))&&xe.every(ma=>aa.q.includes(ma)));je.length||k.appendChild(T("p","",_a?`N\
o encuentro «${_a}»${ja?" en "+ja:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),je.slice(0,Ra).forEach(aa=>p.appendChild(Be(aa))),p.dataset.hay=String(je.length>Ra)}a("canciones").addEventListener("scroll",
p=>{let k=p.currentTarget;if(k.dataset.hay==="true"&&k.scrollTop+k.clientHeight>k.scrollHeight-500){let J=k.scrollTop;Ra+=80,Te(),k.scrollTop=J}},{passive:!0});function Ye(){a("canciones").querySelectorAll("li").forEach(
p=>{let k=Number(p.dataset.id)===Ae;p.firstChild.innerHTML=k?o.pausa:o.play,p.firstChild.classList.toggle("on",k)})}function na(p){if(E(),Ae===p.id){ke();return}Ae=p.id,Z.src=u(p),Z.a.src=Z.src;let k=Z.a.play();k&&k.catch(
()=>{}),Ye(),m(a("bib-cuenta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+p.t+"». Esto no sale al aire.")}function ke(){Ae&&(Ae=0,Z.a.pause(),Ye(),Re())}a("m-vol").value=s.
volMus==null?60:s.volMus,a("s-vol").value=s.volSep==null?80:s.volSep,a("m-baja").checked=s.baja!==!1,a("m-sola").checked=s.sola!==!1,a("m-play").onclick=Me,a("m-sigue").onclick=()=>De(W+1),a("m-parar").onclick=ra,a("m-re\
pite").onclick=()=>{s.repite=!s.repite,j(),ie()},a("mini-play").onclick=Me,a("mini-otra").onclick=()=>De(W+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=p=>{s.volMus=Number(p.target.value),j(),G&&S.gain.
setTargetAtTime(s.volMus/100,G.currentTime,.03)},a("s-vol").oninput=p=>{s.volSep=Number(p.target.value),j()},a("m-baja").onchange=p=>{s.baja=p.target.checked,j()},a("m-sola").onchange=p=>{s.sola=p.target.checked,j(),da()},
a("m-avance").oninput=p=>{let k=q&&q.a;if(!k||!isFinite(k.duration))return;V=!0;let J=Number(p.target.value)/1e3*k.duration;m(a("m-va"),jt(J)),m(a("m-falta"),"-"+jt(k.duration-J))},a("m-avance").onchange=p=>{let k=q&&q.a;
V=!1,k&&isFinite(k.duration)&&(k.currentTime=Math.min(Number(p.target.value)/1e3*k.duration,k.duration-1))},a("m-vaciar").onclick=()=>{let p=Oe()?q.m:null;for(let k=ne.length-1;k>=0;k--)ne[k]!==p&&g(k);p||(W=-1,i())},a("\
m-radio").onclick=()=>d("fila"),a("s-elige").onclick=()=>d("sep"),a("archivos").onchange=p=>{U(p.target.files),p.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>Q(),a("bib").addEventListener("click",p=>{p.
target.id==="cb-bib"&&Q()});let la=0;a("busca").oninput=p=>{clearTimeout(la);let k=p.target.value.trim();la=setTimeout(()=>{_a=k,Ra=80,Te(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=p=>{p.key==="Enter"&&p.target.
blur()},a("m-foto").onerror=p=>{let k=p.target;k.src.indexOf("generic_song")<0&&(k.src="/static/img/generic_song.jpg")};function ca(p){if(!a("bib").hidden)return p.key==="Escape"?(Q(),!0):!1;if(p.key===" "&&ne.length&&!wa())
return p.preventDefault(),document.activeElement&&document.activeElement.blur(),Me(),!0;let k=/^[1-9]$/.test(p.key)?ee()[Number(p.key)-1]:null;return k?(Ce(k),!0):!1}return i(),Y(),setTimeout(B,700),{conectar:Ne,nivelar:_e,
agachar:F,hacerSitio:pe,frenar:fe,seguirla:Le,otra:ve,alternar:Me,callar:Ge,alDia:ie,queda:h,precargar:t,tecla:ca,atras:K,cerrar:Q,abierta:()=>!a("bib").hidden,meter:re,ponerSep:de,quitarSep:X,tieneSep:$,hayHueco:H,refrescar:Se,
renombrar:be,olvidar:ue,cancion:()=>Oe()&&!O?q.m:null,separador:()=>te,_:()=>({lista:ne.map(p=>p.t),i:W,suena:Oe(),bib:f.e,todas:f.todas.length,va:q?q.a.currentTime:0,nivel:L,guardados:I.size,plato:q===oe?"A":q===ae?"B":
""})}}var Jo="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",Zt=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Zo=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Qo={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},qr=[["platillo","Platillo","",{}]],Wo=([e,a,o,w],s)=>Object.assign({id:e,
n:a,d:o,g:s},s==="fondos"?{fondo:!0}:{},w),mn=Object.keys(Qo).flatMap(e=>Qo[e].map(a=>Wo(a,e))).concat(qr.map(e=>Wo(e,"")));var Hn='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',Lr='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',Un=12,zr=30*1048576,Yo=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${Hn}Favoritos</button>${Zt.map(([a,o,w])=>`<button type="button" \
data-grupo="${a}" data-k="${w}" aria-pressed="false">${o}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${Hn}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${Lr}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Xo(e){let{$:a,O:o,recordar:w,motor:s,movil:j}=e,
E=window.AF_SONIDOS||Jo,l=null,b,c,u,T,m,G=!1,S="",_=!1,le=[],oe=null,ae=0,R=new Map,Z=new Map,q=new Set,O=new Map,y=new Set,L=()=>o.favs||Zo,te=new Map(mn.map(h=>[h.id,h])),Ae=h=>te.get(h)||le.find(z=>z.id===h),ne=(h,z,I)=>{
let ee=l.currentTime,Y=h.gain,Ce=Y.value;Y.cancelScheduledValues(ee),Y.setValueAtTime(Ce,ee),Y.linearRampToValueAtTime(z,ee+I)},W=h=>Math.pow(h/80,1.5),qe=()=>W(o.volSon==null?80:o.volSon),Fe=()=>.55*W(o.volFon==null?80:
o.volFon);function Ne(h,z){l=h.ctx,b=h.G,m=z,c=b(qe()),u=b(Fe()),T=b(1),c.connect(m),u.connect(T),T.connect(m);let I=b(1);return c.connect(I),T.connect(I),I}let ia=h=>new Promise((z,I)=>{let ee=l.decodeAudioData(h,z,I);ee&&
ee.then&&ee.then(z,I)});async function Oe(h){if(h.mio)return h.blob.arrayBuffer();let z=E+(h.archivo||h.id)+".mp3",I=null;try{I=await caches.open("af-sonidos");let Y=await I.match(z);if(Y)return Y.arrayBuffer()}catch{}let ee=await fetch(
z,{credentials:"omit"});if(!ee.ok)throw new Error(String(ee.status));return I&&I.put(z,ee.clone()).catch(()=>{}),ee.arrayBuffer()}function De(h){if(R.has(h)){let ee=R.get(h);return R.delete(h),R.set(h,ee),Promise.resolve(
ee)}if(Z.has(h))return Z.get(h);let z=Ae(h),I=Oe(z).then(ia).then(ee=>{Z.delete(h),y.delete(h),R.set(h,ee);let Y=j?26:70;if(z.fondo)for(let Ce of R.keys())Ce!==h&&Ae(Ce)&&Ae(Ce).fondo&&!O.has(Ce)&&R.delete(Ce);for(let Ce of R.
keys()){if(R.size<=Y)break;!O.has(Ce)&&!L().includes(Ce)&&R.delete(Ce)}return ee},ee=>{throw Z.delete(h),ee});return Z.set(h,I),I}let Ve=0;function ie(){if(!l||Ve)return;let h=L().concat(F().map(z=>z.id),j?[]:mn.map(z=>z.
id)).find(z=>{let I=Ae(z);return I&&!I.fondo&&!R.has(z)&&!y.has(z)});h&&(Ve=1,De(h).catch(()=>{y.add(h)}).then(()=>{Ve=0,setTimeout(ie,30)}))}async function Pe(h){let z=Ae(h);if(z){if(s(),O.has(h)){z.remate&&!O.get(h).cae?
se(h):Xe(h);return}if(q.delete(h)){g(h);return}if(z.frena&&e.frenar&&!G&&e.frenar()){ce(h,1.5);return}if(!R.has(h)){q.add(h),y.delete(h),g(h);let I=Date.now();try{await De(h)}catch{let Y=q.delete(h);y.add(h),g(h),Y&&U("«"+
z.n+"» no se pudo bajar. Revisa tu internet y tócalo otra vez.","mal");return}if(!q.delete(h))return;if(Date.now()-I>(z.fondo?9e3:2500)){g(h),U("«"+z.n+"» ya está listo. Tócalo otra vez.");return}}Me(z,R.get(h)),z.
remate&&De(z.remate).catch(()=>{})}}function Me(h,z){!G&&!h.fondo&&e.anota("sonido",{t:h.n,g:h.mio?"Los míos":(Zt.find(Ce=>Ce[0]===h.g)||[])[1]});let I=l.createBufferSource(),ee=b(h.fondo?0:h.gana||1),Y={n:I,g:ee,s:h,t:0};
if(I.buffer=z,I.connect(ee),ee.connect(h.fondo?u:c),h.vuelta||h.fondo){let[Ce,v]=h.vuelta||[0,z.duration];I.loop=!0,I.loopStart=Ce,I.loopEnd=v}if(h.fondo){for(let[Ce,v]of O)v.s.fondo&&Xe(Ce,1.4);G||(e.calla(),o.ultFon=h.
id,w()),ne(ee,h.gana||1,.9),I.start(0,h.vuelta?h.vuelta[0]:0)}else I.start(),I.loop||(Y.t=setTimeout(()=>ra(h.id,Y),z.duration*1e3),Y.cola=setTimeout(()=>{Y.cae=!0,$e()},Math.max(150,(z.duration-Math.min(1.2,z.duration*.3))*
1e3)));O.set(h.id,Y),Y.desde=Date.now(),Y.dura=I.loop?0:z.duration,$e(),g(h.id),e.pintar()}let ra=(h,z)=>{if(O.get(h)===z){O.delete(h);try{z.g.disconnect()}catch{}$e(),g(h),e.pintar()}};function Xe(h,z){let I=O.get(h);if(!I)
return;clearTimeout(I.t),clearTimeout(I.cola);let ee=z||(I.s.fondo?1.6:.16);ne(I.g,0,ee),O.delete(h),setTimeout(()=>{try{I.n.stop(),I.g.disconnect()}catch{}},ee*1e3+60),$e(),g(h),e.pintar()}function se(h){let z=Ae(h).remate;
Xe(h,.12),De(z).then(I=>Me(Object.assign({},Ae(z),{id:h}),I)).catch(()=>{})}let Ue=h=>{q.clear();for(let z of[...O.keys()])Xe(z,h);Le()},$e=()=>e.agachar(!G&&[...O.values()].some(h=>!h.s.fondo&&!h.cae));function Ge(h){if(!l)
return;let z=(h?.42:1)*([...O.values()].some(I=>!I.s.fondo&&!I.cae)?.5:1);z!==oe&&(T.gain.setTargetAtTime(z,l.currentTime,oe==null||z<oe?.12:.6),oe=z)}let x=()=>{for(let h of O.values())if(h.s.fondo)return h.s;return null},
we=()=>Ae(o.ultFon)&&Ae(o.ultFon).fondo?o.ultFon:"fondo-oracion";async function _e(){if(!x()){let h=we(),z=await De(h);x()||Me(Ae(h),z)}return x()}let Qe=h=>{let z=x();z&&Xe(z.id,h||1.6)};function F(){return S==="favorit\
os"?L().map(Ae).filter(Boolean):S==="mios"?le:mn.filter(h=>h.g===S)}let pe=h=>h.mio?"mio":(Zt.find(z=>z[0]===h.g)||[])[2],fe=h=>q.has(h.id)?"Cargando…":y.has(h.id)?"No se pudo bajar":O.has(h.id)&&h.remate&&!O.get(h.id).
cae?"Toca: platillo":O.has(h.id)&&h.fondo?"Sonando":h.d||"";function Le(){let h=a("sonidos"),z=F(),I=L();h.textContent="",h.dataset.elige=String(_),z.forEach((Y,Ce)=>{let v=document.createElement("button"),t=(A,M)=>{let B=document.
createElement(A);return M&&(B.textContent=M),v.append(B),B};v.type="button",v.className="cb-pad",v.dataset.sonido=Y.id,v.dataset.k=pe(Y),Y.fondo&&(v.dataset.fondo=""),t("i"),t("b",Y.n),t("small");let f=t("em");if(f.innerHTML=
Hn,f.hidden=!I.includes(Y.id)||S==="favoritos",S==="favoritos"&&!j&&Ce<9&&!_&&t("kbd","⇧"+(Ce+1)),v.onclick=()=>_?ze(Y.id):Pe(Y.id),h.append(v),_&&Y.mio){let A=document.createElement("div");A.className="cb-mio",A.innerHTML=
'<input type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[M,B]=A.querySelectorAll(
"input");M.value=Y.n,B.checked=!!Y.fondo,M.onchange=()=>{Y.n=M.value.trim()||Y.n,ta(Y)},B.onchange=()=>{Xe(Y.id),Y.fondo=B.checked,ta(Y)},A.lastChild.onclick=()=>da(Y),h.append(A)}g(Y.id)});let ee=S==="mios"&&!le.length?
"Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":S==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":_?"Toca\
 los que quieras tener a mano. Hasta "+Un+".":S==="favoritos"&&!z.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(r),D(ee),a("son-elige").setAttribute("aria-pressed",String(_)),a("son-elige").
lastChild.textContent=_?"Listo":S==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(Y=>Y.setAttribute("aria-pressed",String(Y.dataset.grupo===S)))}let ve="",r=0,D=h=>{ve=
h;let z=a("son-nota");z.dataset.tono="",z.textContent=h,z.hidden=!h},U=(h,z)=>{let I=a("son-nota");I.hidden=!1,I.dataset.tono=z||"",I.textContent=h,clearTimeout(r),r=setTimeout(()=>D(ve),6e3)};function g(h){let z=a("soni\
dos").querySelector('[data-sonido="'+h+'"]'),I=Ae(h);if(!z||!I)return;let ee=O.get(h),Y=z.firstChild;if(z.setAttribute("aria-pressed",String(!!ee)),z.toggleAttribute("data-espera",q.has(h)),z.toggleAttribute("data-sigue",
!!ee&&!ee.dura),z.querySelector("small").textContent=fe(I),Y.style.transition="none",Y.style.transform="",ee&&ee.dura){let Ce=(Date.now()-ee.desde)/1e3;Y.style.transform=`scaleX(${Math.min(1,Ce/ee.dura)})`,Y.offsetWidth,
Y.style.transition="transform "+Math.max(0,ee.dura-Ce)+"s linear",Y.style.transform="scaleX(1)"}}let ce=(h,z)=>{let I=a("sonidos").querySelector('[data-sonido="'+h+'"]');I&&(I.setAttribute("aria-pressed","true"),setTimeout(
()=>g(h),z*1e3))},ye=h=>{S=h,o.grupoSon=h,w(),Le(),ie()};function ze(h){let z=L().slice(),I=z.indexOf(h);if(I>=0)z.splice(I,1);else if(z.length>=Un){U("Ya tienes "+Un+". Quita uno para poner otro.","ojo");return}else z.push(
h);o.favs=z,w();let ee=a("sonidos").scrollTop;Le(),a("sonidos").scrollTop=ee}let Ke=(h,z)=>new Promise((I,ee)=>{let Y=indexedDB.open("af-cabina",1);Y.onupgradeneeded=()=>Y.result.createObjectStore("sonidos",{keyPath:"id"}),
Y.onerror=()=>ee(Y.error),Y.onsuccess=()=>{let Ce=Y.result,v=Ce.transaction("sonidos",h),t=z(v.objectStore("sonidos"));v.oncomplete=()=>{Ce.close(),I(t&&t.result)},v.onabort=v.onerror=()=>{Ce.close(),ee(v.error)}}}),ta=({
id:h,n:z,d:I,fondo:ee,gana:Y,blob:Ce,cuando:v})=>Ke("readwrite",t=>t.put({id:h,n:z,d:I,fondo:ee,gana:Y,blob:Ce,cuando:v,mio:!0})).catch(()=>U("No se pudo guardar en este equipo.","mal"));async function da(h){Xe(h.id),le=
le.filter(z=>z!==h),R.delete(h.id),o.favs&&(o.favs=o.favs.filter(z=>z!==h.id),w()),Le(),await Ke("readwrite",z=>z.delete(h.id)).catch(()=>{})}function i(h){let z=h.getChannelData(0),I=h.numberOfChannels>1?h.getChannelData(
1):z,ee=Math.round(h.sampleRate*.4),Y=0,Ce=0;for(let v=0;v<z.length;v+=ee>>1){let t=0,f=Math.min(z.length,v+ee);for(let A=v;A<f;A++){let M=z[A],B=I[A];t+=M*M+B*B;let re=Math.max(Math.abs(M),Math.abs(B));re>Ce&&(Ce=re)}Y=
Math.max(Y,t/(2*ee))}return Math.min(6,.26/(Math.sqrt(Y)+1e-6),1.3/(Ce+1e-6))}async function V(h){s();let z=0,I=null;for(let ee of h){if(ee.size>zr){U("«"+ee.name+"» pesa demasiado: hasta 30 MB.","mal");continue}U("Pre\
parando «"+ee.name+"»…");try{let Y=await ia(await ee.arrayBuffer()),Ce="mio-"+Date.now().toString(36)+z,v=(ee.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);I={
id:Ce,n:v.charAt(0).toUpperCase()+v.slice(1),d:Y.duration<60?Math.max(1,Math.round(Y.duration))+" s":Math.round(Y.duration/60)+" min",fondo:Y.duration>45,gana:i(Y),blob:ee,cuando:Date.now(),mio:!0},await ta(I),le.push(I),
R.set(Ce,Y),z++}catch{U("«"+ee.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}z&&(S="mios",o.grupoSon=S,w(),Le(),me(),U(z===1?"«"+I.n+"» quedó en «Míos».":z+" sonidos quedaron en «Míos»\
."))}Ke("readonly",h=>h.getAll()).then(h=>{le=(h||[]).sort((z,I)=>z.cuando-I.cuando),Le()}).catch(()=>{});function me(){let h=a("son-g"),z=h.querySelector("[aria-pressed=true]");z&&h.scrollTo({left:z.offsetLeft-h.offsetLeft-
(h.clientWidth-z.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(h=>{h.onclick=()=>{ye(h.dataset.grupo),me()}}),a("son-elige").onclick=()=>{_=!_,Le()},a("son-mas").querySelector(
"input").onchange=h=>{let z=[...h.target.files];h.target.value="",z.length&&V(z)},a("e-vol").value=o.volSon==null?80:o.volSon,a("e-vol").oninput=h=>{o.volSon=Number(h.target.value),w(),l&&c.gain.setTargetAtTime(qe(),l.currentTime,
.03)},a("e-fon").value=o.volFon==null?80:o.volFon,a("e-fon").oninput=h=>{o.volFon=Number(h.target.value),w(),l&&u.gain.setTargetAtTime(Fe(),l.currentTime,.03)},S=["favoritos",...Zt.map(h=>h[0])].includes(o.grupoSon)?o.grupoSon:
"favoritos",Le(),{conectar:Ne,preparar:ie,tocar:Pe,parar:Xe,pararTodo:Ue,pararFondo:Qe,nivelar:Ge,fondo:x,acompana:_e,alistarFondo:()=>De(we()).catch(()=>{}),suenan:()=>O.size,largo:()=>[...O.values()].some(h=>!h.dura||h.
dura>2.5),probar:h=>{G=h,Ue(.05)},favorito:h=>{let z=L()[h];z&&Pe(z)},_:()=>({vivos:[...O.keys()],hechos:R.size,pide:[...q],fallo:[...y],grupo:S,favs:L(),mios:le.map(h=>({id:h.id,n:h.n,gana:h.gana,fondo:h.fondo})),fondo:(x()||
{}).id||"",volumen:c?c.gain.value:0,baja:T?T.gain.value:1})}}var ei=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],xr=["Suave","Normal","Fuerte"],ai=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${Yo(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${ei.map(([a,o,w])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${o}</b><small>${w}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${xr.map((a,o)=>`<button type="button" data-fuerza="${o}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,Pr=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,Fn=new WeakMap;async function Ko(e){if(!Fn.has(e)){let a=URL.createObjectURL(new Blob([Pr],{type:"text/javas\
cript"}));Fn.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await Fn.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function Dr(e,a){let o=Math.
round(a*e.sampleRate),w=e.createBuffer(2,o,e.sampleRate);for(let s=0;s<2;s++){let j=w.getChannelData(s),E=0;for(let l=0;l<o;l++){let b=l/o,c=.5*Math.pow(1-b,1.5)+.05;E+=(Math.random()*2-1-E)*c,j[l]=E/Math.sqrt(c)*Math.pow(
10,-3*b)*Math.min(1,l/500)}}return w}function _r(e){let a=e.sampleRate*3,o=e.createBuffer(1,a,e.sampleRate),w=o.getChannelData(0);for(let s=0;s<a;s++)w[s]=(Math.random()*2-1)*.1;for(let s=0;s<46;s++){let j=Math.floor(Math.
random()*(a-300)),E=Math.pow(Math.random(),3)*1.6+.25;for(let l=0;l<120;l++)w[j+l]+=(Math.random()*2-1)*E*Math.exp(-l/16)}return o}var Or=e=>{let a=new Float32Array(1025);for(let o=0;o<1025;o++)a[o]=Math.tanh(e*(o/512-1))/
Math.tanh(e);return a};function Rr(e,a,o,w){let s=S=>{let _=e.createGain();return _.gain.value=S,_},j=s(1),E=s(1),l=[],b=(S,_,le,oe)=>{let ae=e.createBiquadFilter();return ae.type=S,ae.frequency.value=_,le!=null&&(ae.Q.value=
le),oe!=null&&(ae.gain.value=oe),ae},c=(...S)=>{S.reduce((_,le)=>(_.connect(le),le))},u=(S,_)=>{let le=e.createDynamicsCompressor();return le.threshold.value=S,le.knee.value=10,le.ratio.value=_,le.attack.value=.004,le.release.
value=.16,le},T=S=>{let _=e.createWaveShaper();return _.curve=Or(S),_.oversample="2x",_},m=!1,G=.06;if(a==="locutor")c(j,b("lowshelf",160,null,[3,5,7][o]),b("peaking",390,1,[-2,-3,-4][o]),b("peaking",3300,.9,[2.5,4,5.5][o]),
b("highshelf",9500,null,[1,2,3][o]),u(-30,4),s([.8,.72,.64][o]),E);else if(a==="templo"){m=!0,G=3.2;let S=e.createDelay(.1),_=e.createConvolver();S.delayTime.value=.022,_.buffer=Dr(e,3),c(j,S,b("highpass",220),b("lowpass",
5200),_,s([.45,.85,1.5][o]),E)}else if(a==="eco"){m=!0,G=4;let S=e.createDelay(1),_=s([.3,.42,.55][o]),le=b("lowpass",3200),oe=b("highpass",240);S.delayTime.value=.33,c(j,le,oe,S,s([.34,.5,.68][o]),E),S.connect(_),_.connect(
le)}else if(a==="telefono")c(j,b("highpass",430),b("highpass",430),b("lowpass",3e3),b("lowpass",3e3),b("peaking",1700,1,5),u(-26,6),s([1.4,2.2,3.4][o]),T([1.2,2,3.2][o]),s([.66,.39,.26][o]),E);else if(a==="antigua"){let S=e.
createDelay(.05),_=e.createOscillator(),le=s(5e-4),oe=e.createBufferSource(),ae=s([.1,.17,.28][o]),R=b("highpass",520);S.delayTime.value=.008,_.frequency.value=.9,_.connect(le),le.connect(S.delayTime),_.start(),oe.buffer=
_r(e),oe.loop=!0,oe.start(),c(j,u(-28,5),s([1.8,2.8,4.4][o]),T([1.6,2.6,4][o]),S,R,b("highpass",520),b("lowpass",2500),b("lowpass",2500),b("peaking",1150,1.1,4),s([.56,.4,.31][o]),E),oe.connect(ae),ae.connect(R),l.push(_,
oe)}else a==="profunda"&&(w.parameters.get("r").value=[.87,.8,.73][o],c(j,w,b("lowshelf",170,null,3),b("peaking",2600,.8,3),s(.8),E),G=.08);return{e:j,s:E,seco:m,cola:G,quitar:()=>{l.forEach(S=>{try{S.stop()}catch{}});try{
E.disconnect(),a==="profunda"&&w.disconnect()}catch{}}}}function ti({anota:e,$:a,O:o,recordar:w,motor:s,pintar:j,yo:E,movil:l,mesa:b}){let c=null,u,T,m,G,S,_=!1,le=0,oe=!1,ae={id:o.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},R={id:"natural",rama:null,grave:null},Z=()=>_?R:ae,q=Xo({$:a,O:o,recordar:w,motor:s,movil:l,pintar:j,agachar:ie=>b().agachar(ie),frenar:()=>b().frenar(),calla:()=>b().hacerSitio(),anota:e}),O=(ie,Pe)=>a("p-vo\
z").querySelectorAll(ie).forEach(Pe),y=ie=>{let Pe=(o.fuerza||{})[ie];return Pe==null?1:Pe},L=(ie,Pe,Me)=>{let ra=c.currentTime,Xe=ie.gain,se=Xe.value;Xe.cancelScheduledValues(ra),Xe.setValueAtTime(se,ra),Xe.linearRampToValueAtTime(
Pe,ra+Me)};function te(ie){c=ie.ctx,u=ie.G,T=u(1),ae.seco=u(1),ae.sale=u(1),m=u(1),G=u(1),S=u(1),R.seco=u(1),R.sale=u(0),T.connect(ae.seco),ae.seco.connect(ae.sale),ae.sale.connect(G),G.connect(S),R.seco.connect(R.sale),
R.sale.connect(S),m.connect(ie.maestro);let Pe=q.conectar(ie,m);return c.audioWorklet?Ko(c).then(Me=>{ae.grave=Me,ae.id==="profunda"&&ne(ae)}).catch(Ae):Ae(),ae.id!=="natural"&&ne(ae),{entra:T,sale:ae.sale,oreja:S,sonidos:Pe}}
let Ae=()=>{oe=!0,O("[data-voz=profunda]",ie=>{ie.hidden=!0}),Z().id==="profunda"&&W("natural")};function ne(ie){if(!c)return;let Pe=ie.rama;if(ie.rama=null,Pe)try{L(Pe.e,0,.03),Pe.seco||L(Pe.s,0,.03),setTimeout(()=>{(!ie.
rama||ie.rama.id!=="profunda"||Pe.id!=="profunda")&&Pe.quitar();try{T.disconnect(Pe.e)}catch{}},Pe.cola*1e3+60)}catch{}if(ie.id!=="natural"&&(ie.id!=="profunda"||ie.grave)){if(Pe&&Pe.id==="profunda"&&ie.id==="profunda"){
ie.rama=Pe,ie.grave.parameters.get("r").value=[.87,.8,.73][y(ie.id)],L(Pe.e,1,.03),L(Pe.s,1,.03);return}ie.rama=Rr(c,ie.id,y(ie.id),ie.grave),ie.rama.id=ie.id,ie.rama.e.gain.value=0,T.connect(ie.rama.e),ie.rama.s.connect(
ie.sale),L(ie.rama.e,1,.03)}L(ie.seco,!ie.rama||ie.rama.seco?1:0,.03)}function W(ie){let Pe=Z();ie===Pe.id||ie==="profunda"&&oe||(Pe.id=ie,_||(o.voz=ie,w()),ne(Pe),De(),j())}function qe(ie){if(ie!==_){if(s(),clearTimeout(
le),q.probar(ie),_=ie,ie)R.id=ae.id,T.connect(R.seco),!R.grave&&!oe&&Ko(c).then(Pe=>{R.grave=Pe,_&&R.id==="profunda"&&ne(R)}).catch(()=>{}),ne(R),L(m,0,.01);else{R.id="natural",ne(R);try{T.disconnect(R.seco)}catch{}le=setTimeout(
()=>L(m,1,.03),260)}L(R.sale,ie?1:0,.04),L(G,ie?0:1,.04),De(),j()}}let Fe=()=>{let ie=R.id;qe(!1),W(ie)};function Ne(ie,Pe){let Me=0,ra=0,Xe="",se=!1,Ue=0,$e=0;ie.addEventListener("pointerdown",x=>{x.button||(s(),Xe=Z().
id,se=!1,ra=performance.now(),Ue=x.clientX,$e=x.clientY,clearTimeout(Me),Me=setTimeout(()=>{se=!0,W(Pe)},x.pointerType==="mouse"?0:80))});let Ge=x=>{if(!ra)return;clearTimeout(Me);let we=performance.now()-ra>450;ra=0,x.type===
"pointercancel"?se&&W(Xe):W(we?Xe:Xe===Pe?"natural":Pe)};ie.addEventListener("pointermove",x=>{ra&&performance.now()-ra<350&&Math.hypot(x.clientX-Ue,x.clientY-$e)>14&&Ge({type:"pointercancel"})}),ie.addEventListener("poi\
nterup",Ge),ie.addEventListener("pointercancel",Ge),ie.addEventListener("contextmenu",x=>x.preventDefault()),ie.addEventListener("click",x=>{x.detail===0&&(s(),W(Z().id===Pe?"natural":Pe))})}let ia="";function Oe(ie){if(ie){
if(ia)return;ia=Z().id==="eco"?"natural":Z().id,s(),W("eco")}else ia&&(W(ia),ia="")}function De(){let ie=E(),Pe=Z();O("[data-voz]",x=>x.setAttribute("aria-pressed",String(x.dataset.voz===Pe.id))),a("fuerza").hidden=Pe.id===
"natural",O("[data-fuerza]",x=>x.setAttribute("aria-pressed",String(Number(x.dataset.fuerza)===y(Pe.id))));let Me=a("e-prueba"),ra=a("e-sacar"),Xe=_?ie.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis a\
udífonos»":ie.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los oyentes, no",se=ie.graba?"Ponerlo":"Sacar al aire",Ue=se+": "+Ve(R.id);Me.hidden=!ie.aire,Me.firstChild.checked=_,Me.dataset.si=String(_),a("p-\
efectos").dataset.prueba=a("p-voz").dataset.prueba=String(_),Me.querySelector("small").textContent!==Xe&&(Me.querySelector("small").textContent=Xe),ra.hidden=!_||R.id===ae.id,ra.setAttribute("aria-label",Ue),ra.textContent!==
se&&(ra.textContent=se);let $e="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(ie.aire||ie.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),Ge=a("e-dice");Ge.textContent!==$e&&(Ge.
textContent=$e),a("e-probar").hidden=ie.aire||!ie.abierto}O("[data-voz]",ie=>{ie.dataset.voz==="natural"?ie.onclick=()=>W("natural"):Ne(ie,ie.dataset.voz)}),O("[data-fuerza]",ie=>{ie.onclick=()=>{o.fuerza=Object.assign({},
o.fuerza,{[Z().id]:Number(ie.dataset.fuerza)}),w(),ne(Z()),De()}}),a("e-prueba").firstChild.onchange=ie=>qe(ie.target.checked),a("e-sacar").onclick=Fe;function Ve(ie){return(ei.find(Pe=>Pe[0]===ie)||[])[1]}return De(),{conectar:te,
son:q,dejarPrueba:()=>{_&&qe(!1)},tecla:Oe,pintar:De,voz:W,activa:()=>ae.id,nombre:()=>Ve(ae.id),quitar:()=>{qe(!1),W("natural")},acabo:()=>{qe(!1),q.pararTodo(.3),ae.id!=="locutor"&&W("natural")},_:()=>({activa:Z().id,enAire:ae.
id,prueba:_,nivel:y(Z().id),son:q._(),grave:!!ae.grave,aire:m?m.gain.value:1})}}var Nr=[1875,2344,2812],$n=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,Ir=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,ni=e=>new Promise(a=>setTimeout(a,e)),oi=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Br(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),o=a?a[1]:e,w=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+o:($n.test(o)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(o)?"Parlantes":o)+(w?" · "+w:"")}function ii({$:e,O:a,recordar:o,motor:w,suave:s,hoja:j,cerrarHoja:E,avisar:l,pintar:b,abrirMic:c,yo:u}){let T=null,m=null,G=null,S=null,_=!1,le=!1,oe=!1,ae="",R="",Z="",q=0,O=[],y=()=>a.
volOido==null?100:a.volOido,L=(g,ce)=>{g.textContent!==ce&&(g.textContent=ce)};function te(g){T=g.ctx,m=g.G(1),G=g.G(0),S=g.G(y()/100);let ce=g.limitador();return g.voz.connect(G),G.connect(m),m.connect(ce),ce.connect(S),
S.connect(T.destination),Fe(),m}function Ae(g){g=g.filter(ye=>ye.kind==="audiooutput"&&ye.label);let ce=g.find(ye=>ye.deviceId==="default");O=g.filter(ye=>ye.deviceId&&!/^(default|communications)$/.test(ye.deviceId)).map(
ye=>({id:ye.deviceId,t:ye.label,n:Br(ye.label),base:!!ce&&ce.label.endsWith(ye.label)})),Fe()}let ne=()=>O.find(g=>g.id===a.salida)||O.find(g=>g.base)||{id:"",t:"",n:""},W=()=>O.length>1&&!!(T&&T.setSinkId),qe=()=>[a.salida||
""].concat(u().mics.map(g=>g.id),O.map(g=>g.id)).join("|");async function Fe(){if(!T||!T.setSinkId)return;let g=O.some(ce=>ce.id===a.salida)?a.salida:"";if(T.sinkId!==g){try{await T.setSinkId(g)}catch{if(g)try{await T.setSinkId(
"")}catch{}}T.state!=="running"&&T.resume().catch(()=>{})}}let Ne=g=>{g.setSinkId&&O.some(ce=>ce.id===a.salida)&&g.setSinkId(a.salida).catch(()=>{})};function ia(g,ce){let ye=(Ke,ta)=>{let da=document.createElement("opti\
on");da.value=Ke,da.textContent=ta,g.appendChild(da)},ze=O.find(Ke=>Ke.base);ye("",ze?ze.n+" (la de este equipo)":"La de este equipo"),O.forEach(Ke=>{Ke!==ze&&ye(Ke.id,Ke.n)}),g.value=O.some(Ke=>Ke.id===a.salida&&Ke!==ze)?
a.salida:"",g.onchange=async()=>{a.salida=g.value,o(),ae="",_&&s(G,0,.005),await Fe(),ce()}}let Oe=()=>{let g=u().flujo,ce=g&&g.getAudioTracks()[0].getSettings().echoCancellation;return!!ce&&ce!=="false"},De=()=>le||_||!!a.
oirme&&!oe,Ve=()=>{u().flujo&&a.modo!=="mesa"&&!Oe()&&!De()&&c(!0)};async function ie(g){if(le||u().ocupado)return;if(_){a.oirme=!1,o(),Me();return}a.oirme=!0,o(),le=!0,oe=!1,w(),b();let ce="";try{if((!u().flujo||Oe())&&
!await c(!!u().flujo))return;ce=u().fase==="lista"?await ra():ae===qe()||$n.test(ne().t)?"bien":"aire"}finally{le=!1,b()}ce==="bien"?Pe():ce==="bocina"?(oe=!0,Ve(),g?l("Eso suena por la bocina. Conecta tus audífonos para\
 oírte."):Xe("bocina")):ce==="aire"?Xe("aire"):g||l("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function Pe(){u().flujo&&(_=!0,oe=!1,ae=qe(),_e=x=fe=pe=0,Ge.length=
0,s(G,1,.04),b(),setTimeout(b,1600))}function Me(){_=!1,G&&s(G,0,.008),b(),u().fase==="lista"&&Ve()}async function ra(){for(let me=0;me<12&&!u().senal;me++)await ni(100);if(!u().senal)return"sordo";let g=u().crudo,ce=new Float32Array(
g.frequencyBinCount),ye=T.sampleRate/g.fftSize,ze=Nr.map(me=>Math.round(me/ye)),Ke=T.currentTime+.14,ta=[];g.smoothingTimeConstant=0,ze.forEach((me,h)=>{let z=T.createOscillator(),I=T.createGain(),ee=Ke+h*.17;z.frequency.
value=me*ye,I.gain.setValueAtTime(0,ee),I.gain.linearRampToValueAtTime(.13,ee+.012),I.gain.setValueAtTime(.13,ee+.09),I.gain.exponentialRampToValueAtTime(4e-4,ee+.27),z.connect(I),I.connect(T.destination),z.start(ee),z.stop(
ee+.3)});for(let me=performance.now()+1250;performance.now()<me;await ni(15))g.getFloatFrequencyData(ce),ta.push({t:T.currentTime,nota:ze.map(h=>Math.max(ce[h-1],ce[h],ce[h+1])),lado:ze.map(h=>Math.max(ce[h-5],ce[h+5]))});
if(ta.length<20)return"sordo";let da=me=>me.sort((h,z)=>h-z)[me.length>>1],i=a.fuga&&a.fuga.con===qe()?Math.min(-40,a.fuga.db+8):-66,V=0;q=-99;for(let me=0;me<.6;me+=.015){let h=ze.map((z,I)=>{let ee=Ke+I*.17+me,Y=ta.filter(
t=>t.t>=ee+.02&&t.t<=ee+.1),Ce=ta.filter(t=>t.t>=ee-.075&&t.t<=ee-.01);if(!Y.length||!Ce.length)return 0;let v=da(Y.map(t=>t.nota[I]));return v>i&&v-da(Y.map(t=>t.lado[I]))>8&&v-da(Ce.map(t=>t.nota[I]))>8?v:0}).filter(Boolean);
h.length>V&&(V=h.length,q=Math.min(...h),Z=V+" de 3, "+Math.round(q)+" dB, "+Math.round(me*1e3)+" ms")}return V||(Z="ninguno"),V>1?"bocina":"bien"}function Xe(g){let ce=()=>{E(),a.oirme=!1,o()},ye=()=>{E(),_&&(_=!1,s(G,0,
.008)),ie()},ze=()=>{E(),oe=!1,Oe()?c(!0).then(Pe):Pe()},[Ke,ta,da]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>\
Conecta tus audífonos</b> y prueba otra vez.</p>",[["Ahora no",ce],["Sí, son audífonos",()=>{a.fuga={con:qe(),db:Math.round(q)},o(),ze()}],["Probar otra vez",ye,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",u().
fase==="graba"?"<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{ce(),Ve()}],["S\
í, oírme",ze,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(u().
fase==="lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",u().fase==="lista"?[["Cerrar",E],["Probar",ye,"fuerte"]]:[["Entendido",E,"fuerte"]]]}[g];j(Ke,ta+(W()?'<label>Por dónde escucho<select id=\
"cb-salida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),da),e("salida")&&ia(e("salida"),()=>{(g!=="aire"||$n.test(ne().t))&&ye()})}function se(){R||
(R=qe()),_&&s(G,0,.005)}function Ue(){let g=R!==qe();if(R="",Fe(),!g){_&&s(G,1,.05);return}let ce=_;_=!1,ae="",oe=!1,b(),u().fase==="lista"?a.oirme&&u().flujo&&setTimeout(()=>{!_&&a.oirme&&ie(!0)},700):ce&&(l("Cambiaron \
tus audífonos. Cuando los tengas puestos, toca «Oírme»."),oe=!0,Ve())}let $e=new Float32Array(512),Ge=[],x=0,we=0,_e=0,Qe=0,F=0,pe=0,fe=0;function Le(g){if(!_){Ge.length=0;return}let ce=u().crudo;ce.smoothingTimeConstant=
0,ce.getFloatFrequencyData($e);let ye=8,ze=1e-12,Ke=0;for(let i=8;i<420;i++)ze+=Math.pow(10,$e[i]/10),$e[i]>$e[ye]&&(ye=i);let ta=10*Math.log10(ze);if(_e){if(g-_e>150&&(F=Math.min(F,ta)),g-_e<560)return;if(_e=0,Ge.length=
0,x=-30,F>Qe-10){pe=g+Math.min(9e4,4e3*Math.pow(3,fe++)),s(G,1,.05);return}_=!1,oe=!0,ae="",b(),l("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Ve();return}Ge.push(ta),Ge.length>12&&Ge.shift(),
Qe=Ge.reduce((i,V)=>i+V,0)/Ge.length;for(let i=ye-2;i<=ye+2;i++)Ke+=Math.pow(10,$e[i]/10);x=$e[ye]>-34&&Ke>.8*ze&&Math.abs(ye-we)<2?x+1:Math.min(x,0),we=ye;let da=g>pe&&Ge.length===12&&Qe>-42&&Math.max(...Ge)-Math.min(...Ge)<
8;(x>=4||da)&&(da||(Qe=ta),_e=g,F=0,s(G,0,.004))}let ve=()=>Ir.test(ne().t)||!!T&&(T.baseLatency||0)+(T.outputLatency||0)>.15;function r(){let g=e("oirme"),ce=u();g.setAttribute("aria-checked",String(_)),g.dataset.prueba=
String(le),L(g.querySelector("b"),le?"Un momento…":_?"Te estás oyendo":"Oírme en mis audífonos"),L(g.querySelector("small"),le?ce.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":_?ce.mudo?ce.fase===
"graba"?"Solo tú: tu voz no se graba":"Solo tú: los oyentes no te escuchan":ve()?"Sin cable te llega un poco tarde":ce.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),
e("oidos-mas").hidden=!_&&y()===100,e("oido-no").hidden=!_}e("oirme").onclick=()=>ie(),e("oido-no").onclick=()=>Xe("nada"),e("voido").value=y(),e("voido").oninput=g=>{a.volOido=Number(g.target.value),o(),S&&s(S,a.volOido/
100,.03)};let D=null,U=null;return{conectar:te,leer:Ae,por:Ne,oye:()=>_,sinEco:De,alternar:ie,antes:se,cambio:Ue,vigilar:Le,pintar:r,revisar:Fe,abierto:()=>{a.oirme&&!_&&u().fase==="lista"&&ie(!0)},cerrado:()=>{_=!1,G&&s(
G,0,.008)},_:()=>{m&&!D&&(D=T.createAnalyser(),D.fftSize=2048,S.connect(D),U=new Float32Array(2048));let g=0;if(D){D.getFloatTimeDomainData(U);for(let ce of U)g=Math.max(g,Math.abs(ce))}return{si:_,probando:le,bocina:oe,
eco:Oe(),oye:g,medida:Z,sale:ne().n,salidas:O.map(ce=>ce.n)}}}}function Vr(){let a=new DataView(new ArrayBuffer(160044)),o=(w,s)=>{for(let j=0;j<s.length;j++)a.setUint8(w+j,s.charCodeAt(j))};o(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,8e4*2,!0);for(let w=0;w<8e4;w++)a.setInt16(44+w*2,Math.round(66*Math.sin(2*
Math.PI*20*w/8e3)),!0);return new Blob([a.buffer],{type:"audio/wav"})}function ri(e){let a=null,o=!1,w=null,s=0,j=0,E=0,l=null,b="",c=!1;function u(){a||(a=new Audio(URL.createObjectURL(Vr())),a.loop=!0,a.addEventListener(
"pause",()=>{o&&setTimeout(()=>{o&&a.paused&&a.play().catch(()=>{})},250)})),o=!0,a.play().catch(()=>{}),m()}function T(){o=!1,a&&a.pause(),S(),l=null,c=!1,b="";let Z=navigator.mediaSession;if(Z)try{Z.metadata=null,Z.playbackState=
"none",["play","pause","nexttrack"].forEach(q=>Z.setActionHandler(q,null))}catch{}}function m(){let Z=navigator.mediaSession;if(!Z||!o)return;let q=e.yo(),O=q.pausa?"Grabación en pausa":q.graba?"Estás grabando":"Estás \
al aire",y=q.pausa?"Toca para seguir":q.cancion?"Suena «"+q.cancion.t+"»":q.mudo?"Micrófono cerrado":"Tu micrófono está abierto";if(O+y!==b){b=O+y;try{Z.metadata=new MediaMetadata({title:O,artist:y,album:"Avivando e\
l Fuego Radio",artwork:[{src:q.cancion&&q.cancion.art||e.foto}]}),Z.playbackState="playing";let L=()=>{e.yo().graba?e.pausar():e.mesa().alternar(),a.play().catch(()=>{})};Z.setActionHandler("play",L),Z.setActionHandler("\
pause",L),Z.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function G(){try{let Z=URL.createObjectURL(new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),q=new Worker(Z);q.onmessage=
le,w=()=>{q.terminate(),URL.revokeObjectURL(Z)}}catch{let q=setInterval(le,200);w=()=>clearInterval(q)}}let S=()=>{w&&(w(),w=null)};function _(){l={en:Date.now(),nada:0,sinVoz:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},
s=0,E=Date.now(),c=!1,w||G()}function le(){let Z=Date.now(),q=e.yo();if(!l||!q.aire){S();return}e.mirar(),m();let O=Math.min(Z-E,2e3);if(E=Z,!q.mudo&&!q.voz&&(l.sinVoz+=O),!(l.cedida||q.parado)){if(l.fondoEn&&q.habla>l.fondoEn&&
(l.fondoEn=0,l.fondo="",e.son().pararFondo(5)),q.suena||q.voz){s=0,l.fondoEn&&!q.voz&&!q.abierto&&e.son().fondo()&&Z-l.fondoEn>(window.AF_RATO||18e4)&&(l.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}l.nada+=O,s=s||
Z,Z-s>(e.movil?100:1500)&&Z>j&&oe(Z,q.abierto||q.otra)}}function oe(Z,q){j=Z+4e3,e.sinPrueba();let O=!q&&l.canciones.length<40&&e.mesa().seguirla();if(O){l.canciones[l.canciones.length-1]!==O.t&&l.canciones.push(O.t),j=Z+
1500;return}let y=l;e.son().acompana().then(L=>{l!==y||!L||(l.fondo=L.n,l.fondoEn=l.fondoEn||Date.now())},()=>{l===y&&!l.cedida&&e.yo().aire&&(l.cedida=!0,e.ceder())})}function ae(){S();let Z=l;if(l=null,!Z)return null;if(Z.
cedida){let q=()=>{c=!!e.son().fondo(),e.retomar()};e.son().acompana().then(q,q)}else c=!!Z.fondo&&!!e.son().fondo();return Z}function R(){c&&(c=!1,e.son().pararFondo(5))}return{sostener:u,soltar:T,rotular:m,sale:_,vuelve:ae,
habla:R,_:()=>({puesto:o,suena:!!a&&!a.paused,r:l,sueltaFondo:c,dicho:b})}}var Ga=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Yt=()=>navigator.standalone===!0||!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),Ur=location.
pathname.replace(/(\/dj).*$/,"$1"),Hr="Cabina · Avivando el Fuego",si=`
        <div class="cb-app" id="cb-app" hidden><button class="cb-suave" type="button" id="cb-app-poner">${Ga?"Dejar la Cabina en mi pantalla de inicio":"Poner la Cabina como aplicación"}</button>
        <p class="cb-nota">${Ga?"Un ícono para abrirla de un toque.":"Con su ícono y su propia ventana, como los demás programas."}</p></div>`,bn=(e,a)=>{let o=document.createElement(e);return Object.assign(o,a),document.
head.appendChild(o),o},Fr=e=>new Promise(a=>{let o=new Image;o.onload=()=>a(!0),o.onerror=()=>a(!1),o.src=e,setTimeout(()=>a(!1),4e3)});function li({$:e,WEB:a,hoja:o,cerrarHoja:w,avisar:s,alAire:j}){let E=()=>{e("app").hidden=
Yt()};async function l(){let S=q=>a+"/icons/cabina/"+q,_=await Fr(S("cabina-192.png")),le=(document.querySelector('link[rel="icon"][sizes="192x192"]')||{}).href;if(_&&(document.querySelectorAll('link[rel~="icon"], link[r\
el="apple-touch-icon"]').forEach(q=>q.remove()),bn("link",{rel:"icon",type:"image/png",href:S("cabina-192.png")}),bn("link",{rel:"apple-touch-icon",href:S("cabina-180.png")})),bn("meta",{name:"apple-mobile-web-app-title",
content:"Cabina"}),Ga||document.querySelector('link[rel="manifest"]'))return;let oe=(q,O,y)=>({src:q,sizes:O+"x"+O,type:"image/png",purpose:y||"any"}),ae=location.origin+Ur,R=(document.querySelector('meta[name="theme-col\
or"]')||{}).content||"#12061f",Z=_?[oe(S("cabina-192.png"),192),oe(S("cabina-512.png"),512),oe(S("cabina-holgada-512.png"),512,"maskable")]:le?[oe(le,192)]:[];Z.length&&bn("link",{rel:"manifest",href:"data:application/ma\
nifest+json,"+encodeURIComponent(JSON.stringify({id:ae,start_url:ae,scope:ae,name:Hr,short_name:"Cabina",description:"Para transmitir y grabar programas de la radio.",lang:"es",display:"standalone",background_color:R,theme_color:R,
categories:["music"],launch_handler:{client_mode:"focus-existing"},icons:Z}))})}let b={iphone:["La Cabina en tu iPhone",`<ol class="cb-lista">${/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent)?"<li>Abre esta misma página e\
n <b>Safari</b>.</li>":""}<li>Toca <b>Compartir</b> (si no lo ves, está en los tres puntos) y luego <b>Agregar a inicio</b>.</li><li>Si aparece «Abrir como app web», <b>apágalo</b>. Después toca <b>Agregar</b>.</li></ol>\
<p>Así el ícono la abre en Safari, y ahí tu voz sigue saliendo cuando pasas a otra aplicación.</p>`],edge:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca los tres puntos.</li><li>Ent\
ra en <b>Más herramientas</b> y luego en <b>Aplicaciones</b>.</li><li>Toca la opción que empieza con <b>Instalar</b>.</li></ol>'],chrome:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca\
 los tres puntos.</li><li>Entra en la opción que termina en <b>guardar y compartir</b>.</li><li>Toca la que empieza con <b>Instalar</b>.</li></ol>'],android:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba\
 a la derecha, toca los tres puntos.</li><li>Toca <b>Agregar a la pantalla principal</b> y luego <b>Instalar</b>.</li></ol>'],otro:["La Cabina como aplicación","<p>Este navegador no la deja instalar. Ábrela en Edge o en\
 Chrome y vuelve a tocar aquí.</p>"]};async function c(){let S=window.__afInstallPrompt;if(S&&!Ga){window.__afInstallPrompt=null;try{await S.prompt(),await S.userChoice}catch{}E();return}let _=navigator.userAgent,le=Ga?
"":"<p>Si ya la pusiste, ábrela con su ícono."+(/Android/.test(_)?"":" Si dice «Abrir en…» en vez de «Instalar», es por la aplicación de la radio: quítala, pon la Cabina y vuelve a ponerla.")+"</p>",[oe,ae]=b[Ga?
"iphone":/Android/.test(_)?"android":/Edg\//.test(_)?"edge":/Chrome\//.test(_)?"chrome":"otro"];o(oe,ae+(ae.includes("<ol")?le:""),[["Entendido",w,"fuerte"]])}window.addEventListener("appinstalled",()=>{E(),s("La Cabina \
ya está en tu equipo. Ábrela con su ícono.")});let u=0,T="Ya estás al aire",m=()=>Date.now()-u<15e3,G=()=>o(T,"<p>La Cabina está abierta y transmitiendo en otra ventana. Vuelve a esa para seguir.</p>",[["Entendido",
w,"fuerte"]]);if(window.BroadcastChannel){let S=new BroadcastChannel("af:cabina"),_=!1;S.onmessage=le=>{if(le.data==="quien")j()&&S.postMessage("yo");else if(le.data==="yo"){let oe=!m();u=Date.now(),oe&&!j()&&G()}else le.
data==="ya"&&(u=0,!e("hoja").hidden&&e("hoja-t").textContent===T&&w())},S.postMessage("quien"),setInterval(()=>{let le=j();(le||_)&&S.postMessage(le?"yo":"ya"),_=le},3e3)}return e("app-poner").onclick=c,E(),l(),{enOtra:m,
avisarOtra:G}}var ci={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},Gn=["guion","mensajes","reportes"],Qn=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${ci[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,ui=()=>Qn("guion","Abriendo tu guion…"),di=()=>Qn("mensajes","Abr\
iendo los mensajes…"),fi=()=>Qn("reportes","Abriendo tus reportes…");function pi(e){let{$:a}=e,o={guion:null,mensajes:null,reportes:null},w=!1,s=!1,j=0,E=0,l=0,b="",c=0,u={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function T(O){let y=o[O];if(y&&!y.fallo)return;let L=a("p-"+O),te=L.querySelector(".cb-marco-dice");y&&y.f.remove();let Ae=document.createElement("iframe"),ne=o[O]={f:Ae,hola:!1,fallo:!1,t:0};Ae.title=ci[O],
Ae.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",Ae.src=e.web+"/cabina/"+O+"?incrustado=cabina",te.hidden=!1,te.firstChild.textContent="Abriendo "+u[O]+"…",te.lastChild.hidden=!0;let W=()=>{ne.hola||
o[O]!==ne||(ne.fallo=!0,te.hidden=!1,te.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+u[O]+".",te.lastChild.hidden=!1)};ne.t=setTimeout(()=>{ne.cargo||W()},15e3),Ae.onload=
()=>{fetch(Ae.src,{mode:"no-cors",credentials:"omit"}).then(()=>{ne.cargo=!0,ne.fallo=!1,te.hidden=!0,O==="mensajes"&&setTimeout(()=>{o[O]===ne&&!ne.hola&&(ne.sinHola=!0,oe())},2500)},()=>{clearTimeout(ne.t),W()})},L.append(
Ae)}function m(O,y){T(O);let L=o[O];L.hola=L.cargo=!1,L.f.src=e.web+"/cabina/"+O+y+"?incrustado=cabina"}let G=(O,y)=>{let L=o[O];if(L&&(L.hola||y.tipo==="guarda"))try{L.f.contentWindow.postMessage(Object.assign({af:"cabi\
na"},y),e.web)}catch{}};window.addEventListener("message",O=>{if(O.origin!==e.web||!O.data)return;let y=O.data.af,L=o[y];if(!L||O.source!==L.f.contentWindow)return;let te=O.data;if(te.tipo==="hola")L.hola=!0,L.fallo=!1,clearTimeout(
L.t),a("p-"+y).querySelector(".cb-marco-dice").hidden=!0,G(y,{tipo:"hola"}),G(y,ae()),G(y,{tipo:"visible",si:e.seVe(y)}),y==="mensajes"&&oe();else if(y==="mensajes"&&te.tipo==="guardado"){let Ae=S.get(te.id);if(!Ae)return;
S.delete(te.id),clearTimeout(Ae.t),te.ok?Ae.si(te.datos):Ae.no({motivo:te.motivo||"no"})}else y==="reportes"&&te.tipo==="pide"?e.trae(String(te.que||""),te.datos||{}).then(Ae=>G(y,{tipo:"trae",id:te.id,ok:!0,datos:Ae}),Ae=>G(
y,{tipo:"trae",id:te.id,ok:!1,motivo:Ae&&Ae.cerrada?"cerrada":Ae&&Ae.motivo||(navigator.onLine===!1?"red":"no")})):y==="guion"&&te.tipo==="voz"?(w=!!te.quiero,w&&G(y,{tipo:"voz",hablando:s})):y==="guion"&&te.tipo==="pant\
alla"?e.pantalla(!!te.completa):y==="mensajes"&&te.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(te.cuantos)||0))):y==="mensajes"&&te.tipo==="ir"&&te.parte==="guion"&&(T("guion"),e.ver("guion"))}),Gn.forEach(
O=>{a("p-"+O).querySelector("[data-otra-vez]").onclick=()=>T(O)});let S=new Map,_=0;function le(O,y,L){return T("mensajes"),new Promise((te,Ae)=>{let ne=++_,W={si:te,no:Ae,que:O,datos:y,ida:!1};S.set(ne,W),oe(),W.t=setTimeout(
()=>{S.delete(ne);let qe=o.mensajes;Ae({motivo:qe&&qe.cargo&&!qe.hola?"sesion":"red"})},L||25e3)})}function oe(){let O=o.mensajes;O&&(O.hola||O.sinHola)&&S.forEach((y,L)=>{y.ida||(y.ida=!0,G("mensajes",{tipo:"guarda",id:L,
que:y.que,datos:y.datos}))})}let ae=()=>Object.assign({tipo:"estado"},e.yo());function R(){if(!o.guion&&!o.mensajes&&!o.reportes)return;let O=e.yo(),y=[O.alAire,O.desde,O.microfono,O.cancion].join("|"),L=Date.now();if(y===
b&&!(O.cancion&&L-c>5e3))return;b=y,c=L;let te=ae();Gn.forEach(Ae=>G(Ae,te))}function Z(O){if(!w)return;let y=Date.now();O?(j=j||y,E=y):s||(j=0);let L=s;!s&&j&&y-j>=150?s=!0:s&&y-E>=700&&(s=!1,j=0),(s!==L||s&&y-l>1e3)&&(l=
y,G("guion",{tipo:"voz",hablando:s}))}function q(O){for(let y of Gn){let L=O.includes(y),te=a("p-"+y);L&&T(y),te.dataset.si!==String(L)&&(te.dataset.si=String(L),te.setAttribute("aria-hidden",String(!L)),G(y,{tipo:"visib\
le",si:L}))}}return{abrir:T,irA:m,mostrar:q,estado:R,voz:Z,correo:le,sesion:()=>{let O=o.mensajes;return!!(O&&O.hola)},_:()=>({guion:!!o.guion,mensajes:!!o.mensajes,reportes:!!(o.reportes&&o.reportes.hola),cartas:S.size,
holaG:!!(o.guion&&o.guion.hola),holaM:!!(o.mensajes&&o.mensajes.hola),habla:s,quiereVoz:w})}}function mi(){let e=[],a=!1,o=0,w=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(s){e.push(s),w()},cerrar(s){let j=e.lastIndexOf(s);j<0||(e.splice(j,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let E=!1;try{E=history.state&&history.state.af}catch{}E&&(o++,setTimeout(()=>{o=0},700),history.back())},0))},atras(){if(o)return o--,!0;if(!e.length)return a=!1,!1;a=!1;let s=e.pop();return s()===!1&&e.push(s),e.length&&
w(),!0},hay:()=>e.length}}var vn={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},it=(e,a)=>e==="ogg"?.02:vn[e].cuadro/a;async function Jn(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(vi(a,e))).supported)return a}catch{}return null}var vi=(e,a)=>({codec:vn[e].codec,sampleRate:a,numberOfChannels:2,bitrate:vn[e].
kbps*1e3});function Zn(e,a,o,w){let s=0,j=new AudioEncoder({error:w,output:(E,l)=>{let b=l&&l.decoderConfig&&l.decoderConfig.description,c=new Uint8Array(E.byteLength);E.copyTo(c),o(c,b?new Uint8Array(b.buffer?b.buffer.slice(
b.byteOffset,b.byteOffset+b.byteLength):b.slice(0)):null)}});return j.configure(vi(e,a)),{poner(E){let l=E.length/2,b=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:l,timestamp:Math.round(
s/a*1e6),data:E});s+=l,j.encode(b),b.close()},cola:()=>j.encodeQueueSize,turno:()=>new Promise(E=>{j.addEventListener("dequeue",E,{once:!0}),setTimeout(E,400)}),acabar:()=>j.flush().then(()=>{try{j.close()}catch{}}),cerrar:()=>{
try{j.close()}catch{}}}}function bi(e){let a=Math.tan(Math.PI*1681.974450955533/e),o=.7071752369554196,w=Math.pow(10,3.999843853973347/20),s=Math.pow(w,.4996667741545416),j=1+a/o+a*a,E=[(w+s*a/o+a*a)/j,2*(a*a-w)/j,(w-s*a/
o+a*a)/j,2*(a*a-1)/j,(1-a/o+a*a)/j];a=Math.tan(Math.PI*38.13547087602444/e);let l=.5003270373238773,b=1+a/l+a*a,c=[1,-2,1,2*(a*a-1)/b,(1-a/l+a*a)/b],u=new Float64Array(4);return T=>{let m=E[0]*T+u[0];return u[0]=E[1]*T-E[3]*
m+u[1],u[1]=E[2]*T-E[4]*m,T=m,m=c[0]*T+u[2],u[2]=c[1]*T-c[3]*m+u[3],u[3]=c[2]*T-c[4]*m,m}}function Yn(e,a){let o=bi(a),w=bi(a),s=it(e,a)*a,j=0,E=0,l=0,b=s,c=0,u={pico:[],fuerza:[],ahora:0,poner(T){let m=T.length/2;for(let G=0;G<
m;G++){let S=T[G],_=T[m+G],le=Math.max(S<0?-S:S,_<0?-_:_);le>j&&(j=le);let oe=o(S),ae=w(_);E+=oe*oe+ae*ae,l++,c++,c>=b&&(u.pico.push($r(j)),u.fuerza.push(E/l),u.ahora=j,j=E=l=0,b+=s)}}};return u}var $r=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),Xn=e=>e?(e-255)/3:-90;function Kn(e,a,o=0,w=e.length){let s=Math.max(1,Math.round(.4/a)),j=Math.max(1,Math.round(.1/a)),E=[],l=m=>-.691+10*Math.log10(m||1e-12);if(w-o<s){
let m=0;for(let G=o;G<w;G++)m+=e[G];return l(m/Math.max(1,w-o))}for(let m=o;m+s<=w;m+=j){let G=0;for(let S=0;S<s;S++)G+=e[m+S];E.push(G/s)}let b=m=>m.reduce((G,S)=>G+S,0)/m.length,c=E.filter(m=>l(m)>-70);if(!c.length)return-90;
let u=l(b(c))-10,T=c.filter(m=>l(m)>u);return l(b(T.length?T:c))}function gi(e,a){let o=0;for(let l of e)l>o&&(o=l);if(Xn(o)<-50)return[0,e.length];let w=Math.max(117,o-114),s=l=>e[l]>w&&(e[l+1]>w||e[l-1]>w),j=0,E=e.length-
1;for(;j<E&&!s(j);)j++;for(;E>j&&!s(E);)E--;return[Math.max(0,j-Math.round(.12/a)),Math.min(e.length,E+1+Math.round(.35/a))]}function Gr(e,a){let o=Math.round(e*.005),w=1-Math.exp(-1/(e*.12)),s=new Float32Array(o),j=new Float32Array(
o),E=new Float32Array(o).fill(1),l=new Float32Array(o).fill(1),b=0,c=o,u=1,T=1,m=-1,G=0;return(S,_,le,oe,ae,R)=>{for(let Z=0;Z<le;Z++){let q=Math.max(Math.abs(S[Z]),Math.abs(_[Z])),O=q>a?a/q:1;if(l[b]=O,O<=T)T=O,m=G+o;else if(G>=
m){T=1;for(let L=0;L<o;L++)l[L]<T&&(T=l[L]);m=T<1?G+1:G+o}u=T<u?T:u+(T-u)*w,c+=u-E[b],E[b]=u;let y=c/o;oe[R+Z]=s[b]*y,ae[R+Z]=j[b]*y,s[b]=S[Z],j[b]=_[Z],b=(b+1)%o,G++}}}async function yi({f:e,hz:a,desc:o,tramos:w,gana:s,
cuadros:j,alir:E,sigue:l}){e==="ogg"&&(a=48e3);let b=Math.round(it(e,a)*a),c=it(e,a)*1e6,u=Math.round(a*.005),T=Math.round(a*.008),m=Gr(a,.89),G={datos:[],tam:[],desc:o},S=[],_=0,le=0,oe=[],ae=null,R=0,Z=u,q=0,O=0,y=0;for(let[
W,qe]of w){let Fe=Math.min(W,2);S.push({d:(_+Fe)*b,h:(_+Fe+qe-W)*b}),_+=Fe+qe-W,le+=(qe-W)*b}let L=W=>{ae=ae||W},te=Zn(e,a,(W,qe)=>{G.tam.push(W.length),oe.push(W),qe&&(G.desc=qe),e==="m4a"&&oe.length>1500&&(G.datos.push(
new Blob(oe)),oe=[])},L),Ae=(W,qe,Fe)=>{let Ne=new Float32Array(Fe),ia=new Float32Array(Fe);m(W,qe,Fe,Ne,ia,0);let Oe=Math.min(Z,Fe),De=Math.min(Fe-Oe,le-R);if(Z-=Oe,De<=0)return;let Ve=new Float32Array(De*2);Ve.set(Ne.subarray(
Oe,Oe+De)),Ve.set(ia.subarray(Oe,Oe+De),De),R+=De,te.poner(Ve)},ne=new AudioDecoder({error:L,output:W=>{try{let qe=W.numberOfFrames,Fe=Math.round(W.timestamp*a/1e6),Ne=new Float32Array(qe),ia=new Float32Array(qe);for(W.copyTo(
Ne,{planeIndex:0,format:"f32-planar"}),W.copyTo(ia,{planeIndex:W.numberOfChannels>1?1:0,format:"f32-planar"});q<S.length&&S[q].h<=Fe;)q++;for(let Oe=q;Oe<S.length&&S[Oe].d<Fe+qe;Oe++){let De=S[Oe],Ve=Math.max(0,De.d-Fe),
ie=Math.min(qe,De.h-Fe),Pe=De.h-De.d;if(!(ie<=Ve)){for(let Me=Ve;Me<ie;Me++){let ra=Fe+Me-De.d,Xe=ra<T||Pe-ra<=T?Math.min(1,(ra+1)/T,(Pe-ra)/T)*s:s;Ne[Me]*=Xe,ia[Me]*=Xe}Ae(Ne.subarray(Ve,ie),ia.subarray(Ve,ie),ie-Ve)}}}catch(qe){
L(qe)}finally{W.close()}}});ne.configure({codec:vn[e].codec,sampleRate:a,numberOfChannels:2,...o?{description:o}:{}});for(let[W,qe]of w)for await(let Fe of j(W-Math.min(W,2),qe)){if(ae||l&&!l())break;for(ne.decode(new EncodedAudioChunk(
{type:"key",timestamp:Math.round(y*c),duration:Math.round(c),data:Fe})),y++,ne.decodeQueueSize>40&&await new Promise(Ne=>{ne.addEventListener("dequeue",Ne,{once:!0}),setTimeout(Ne,400)});te.cola()>40&&!ae;)await te.turno();
E&&performance.now()-O>120&&(O=performance.now(),E(y/_),await new Promise(Ne=>setTimeout(Ne)))}if(!ae)try{await ne.flush()}catch(W){L(W)}try{ne.close()}catch{}if(ae||l&&!l())throw te.cerrar(),ae||new Error("parado");for(;R<
le;)Ae(new Float32Array(1024),new Float32Array(1024),1024);if(await te.acabar(),ae)throw ae;return G.datos=G.datos.concat(oe),G}var ct=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),wi=e=>new TextEncoder().encode(e),lt=(...e)=>Uint8Array.
from(e),Nt=(...e)=>{let a=new Uint8Array(e.length*2),o=new DataView(a.buffer);return e.forEach((w,s)=>o.setUint16(s*2,w)),a},Ca=(...e)=>Wn(e),Wn=e=>{let a=new Uint8Array(e.length*4),o=new DataView(a.buffer);for(let w=0;w<
e.length;w++)o.setUint32(w*4,e[w]);return a},Et=(...e)=>{let a=new Uint8Array(e.reduce((w,s)=>w+s.length,0)),o=0;for(let w of e)a.set(w,o),o+=w.length;return a},Ea=(e,...a)=>{let o=Et(...a);return Et(Ca(o.length+8),ct(e),
o)},hi=[65536,0,0,0,65536,0,0,0,1073741824],hn=48;function eo({hz:e,desc:a,tam:o,partes:w,d:s={}}){let j=o.length,E=j*1024/e,l=Math.round(E*1e3),b=o.reduce((Z,q)=>Z+q,0),c=Math.round(b*8/Math.max(E,.1)),u=(Z,q)=>Et(lt(Z,
128,128,128,q.length),q),T=Ea("esds",Ca(0),u(3,Et(Nt(1),lt(0),u(4,Et(lt(64,21,0,0,0),Ca(Math.round(c*1.3),c),u(5,a))),u(6,lt(2))))),m=Math.ceil(j/hn),G=j%hn,S=[];m-(G?1:0)>0&&S.push(1,hn,1),G&&S.push(m,G,1);let _=(Z,q)=>q?
Ea(Z,Ea("data",Ca(1,0),wi(q))):lt(),le=Ea("udta",Ea("meta",Ca(0),Ea("hdlr",Ca(0,0),ct("mdirappl"),Ca(0,0),lt(0)),Ea("ilst",_("©nam",s.titulo),_("©ART",s.artista),_("©alb",s.album),_("©day",s.fecha)))),oe=Z=>{let q=new Array(
m),O=Z;for(let y=0,L=0;y<m;y++){q[y]=O;for(let te=0;te<hn&&L<j;te++)O+=o[L++]}return Ea("moov",Ea("mvhd",Ca(0,0,0,1e3,l,65536),Nt(256,0),Ca(0,0,...hi,0,0,0,0,0,0,2)),Ea("trak",Ea("tkhd",Ca(7,0,0,1,0,l,0,0),Nt(0,0,256,0),
Ca(...hi,0,0)),Ea("mdia",Ea("mdhd",Ca(0,0,0,e,j*1024),Nt(21956,0)),Ea("hdlr",Ca(0,0),ct("soun"),Ca(0,0,0),ct("Sonido\0")),Ea("minf",Ea("smhd",Ca(0,0)),Ea("dinf",Ea("dref",Ca(0,1),Ea("url ",Ca(1)))),Ea("stbl",Ea("stsd",Ca(
0,1),Ea("mp4a",lt(0,0,0,0,0,0),Nt(1),Ca(0,0),Nt(2,16,0,0),Ca(e*65536),T)),Ea("stts",Ca(0,1,j,1024)),Ea("stsc",Ca(0,S.length/3,...S)),Ea("stsz",Ca(0,0,j),Wn(o)),Ea("stco",Ca(0,m),Wn(q)))))),le)},ae=Ea("ftyp",ct("M4A "),Ca(
0),ct("M4A mp42isom")),R=ae.length+oe(0).length+8;return new Blob([ae,oe(R),Ca(b+8),ct("mdat"),...w],{type:"audio/mp4"})}var Qr=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let o=a<<24;for(let w=0;w<8;w++)o=o&
2147483648?o<<1^79764919:o<<1;e[a]=o>>>0}return e})();function ao({hz:e,desc:a,cuadros:o,d:w={}}){let s=(Date.now()&2147483647)>>>0,j=[],E=0,l=(_,le,oe)=>{let ae=[];for(let y of oe){let L=y.length;for(;L>=255;)ae.push(255),
L-=255;ae.push(L)}let R=new Uint8Array(27+ae.length+oe.reduce((y,L)=>y+L.length,0)),Z=new DataView(R.buffer);R.set(ct("OggS")),R[5]=_,Z.setUint32(6,le>>>0,!0),Z.setUint32(10,Math.floor(le/4294967296),!0),Z.setUint32(14,s,
!0),Z.setUint32(18,E++,!0),R[26]=ae.length,R.set(ae,27);let q=27+ae.length;for(let y of oe)R.set(y,q),q+=y.length;let O=0;for(let y=0;y<R.length;y++)O=(O<<8^Qr[(O>>>24^R[y])&255])>>>0;Z.setUint32(22,O,!0),j.push(R)},b=_=>lt(
_&255,_>>8&255,_>>16&255,_>>24&255),c=a&&a.length>=19?a[10]|a[11]<<8:312,u=_=>{let le=wi(_);return Et(b(le.length),le)},T=[["TITLE",w.titulo],["ARTIST",w.artista],["ALBUM",w.album],["DATE",w.fecha]].filter(_=>_[1]).map(_=>u(
_[0]+"="+_[1]));l(2,0,[Et(ct("OpusHead"),lt(1,2,c&255,c>>8),b(e),lt(0,0,0))]),l(0,0,[Et(ct("OpusTags"),u("Cabina"),b(T.length),...T)]);let m=[],G=0,S=0;return o.forEach((_,le)=>{let oe=Math.floor(_.length/255)+1;(G+oe>250||
m.length>=50)&&(l(0,S*960,m),m=[],G=0),m.push(_),G+=oe,S++,le===o.length-1&&l(4,S*960,m)}),new Blob(j,{type:"audio/ogg"})}var Wr=3,Ei=90,Jr=3*3600,Zr=-14,Yr=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,Ai=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,Ti=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,Mi='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',Ci=e=>`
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
  </div></div>`;function Xr(){let e={piezas:new Map,trozos:new Map},a=null,o=!1,w=()=>a||(a=new Promise((E,l)=>{let b=indexedDB.open("af-grabaciones",1);b.onerror=()=>l(b.error),b.onblocked=()=>l(new Error("ocupada")),b.
onupgradeneeded=()=>{b.result.createObjectStore("piezas",{keyPath:"id"}),b.result.createObjectStore("trozos",{keyPath:["id","k"]})},b.onsuccess=()=>{let c=b.result;c.onclose=()=>{a=null},c.onversionchange=()=>{c.close(),
a=null},E(c)}}).catch(E=>{throw a=null,E})),s=async(E,l,b)=>{let c=await w();return new Promise((u,T)=>{let m=c.transaction(E,l),G=b(m);m.oncomplete=()=>u(G&&G.result),m.onabort=m.onerror=()=>T(m.error||new Error("no se \
guardó"))})},j=E=>IDBKeyRange.bound([E,0],[E,1e9]);return{sinDisco:()=>o,pieza:E=>(o?Promise.resolve(e.piezas.set(E.id,E)):s(["piezas"],"readwrite",l=>l.objectStore("piezas").put(E))).catch(l=>{throw o=!0,e.piezas.set(E.
id,E),l}),trozo:(E,l)=>o?(e.trozos.set(E.id+":"+E.k,E),Promise.resolve()):s(["piezas","trozos"],"readwrite",b=>(b.objectStore("trozos").put(E),b.objectStore("piezas").put(l))),enMemoria(E){e.trozos.set(E.id+":"+E.k,E)},async piezas(){
let E=[];try{E=await s(["piezas"],"readonly",l=>l.objectStore("piezas").getAll())}catch{}return E.filter(l=>!e.piezas.has(l.id)).concat([...e.piezas.values()])},async trozos(E){let l=[];try{l=await s(["trozos"],"readonly",
c=>c.objectStore("trozos").getAll(j(E)))}catch{}let b=[...e.trozos.values()].filter(c=>c.id===E&&!l.some(u=>u.k===c.k));return l.concat(b).sort((c,u)=>c.k-u.k)},async borrar(E){e.piezas.delete(E),[...e.trozos.keys()].forEach(
l=>{l.indexOf(E+":")===0&&e.trozos.delete(l)});try{await s(["piezas","trozos"],"readwrite",l=>(l.objectStore("trozos").delete(j(E)),l.objectStore("piezas").delete(E)))}catch{}}}}var Xt=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),o=Math.floor(e/60)%60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},Kt=e=>e.reduce((a,[o,w])=>a+w-o,0);function to(e,a,o){let w=[],s=0;for(let[j,E]of e){let l=Math.max(a-s,0),
b=Math.min(o-s,E-j);b>l&&w.push([j+l,j+b]),s+=E-j}return w}var Si=e=>e.reduce((a,[o,w])=>{let s=a[a.length-1];return w>o&&(s&&s[1]===o?s[1]=w:a.push([o,w])),a},[]);function ki(e){let{$:a,I:o,O:w,recordar:s}=e,j=Xr(),E=(i,V)=>{
i.textContent!==V&&(i.textContent=V)},l=null,b="vivo",c=null,u=[],T=new WeakSet,m=!1;async function G(){if(!(m||l)){m=!0;try{await S()}finally{m=!1}}}async function S(){e.faltar("");let i=await _();if(!i)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let V=e.yo();if(!V.flujo&&!V.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?le(i):e.esperarVoz(
()=>le(i))}async function _(){let i=e.motor(),V=await Jn(i.sampleRate);if(V)return{ctx:i,f:V,hz:i.sampleRate};let me=await Jn(48e3);if(!me)return null;try{return c=c||new AudioContext({sampleRate:48e3}),{ctx:c,f:me,hz:48e3,
puente:!0}}catch{return null}}function le(i){let V=3,me=0;e.mesa().cerrar();let h=()=>{clearTimeout(me),e.pronto(!1),e.cerrarHoja()},z=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cu\
enta">3</p><p>Esto <b>no sale al aire</b>. '+(z?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(z?[["Abri\
r mi micrófono",()=>{h(),e.habla(),G()}]]:[]).concat([["Todavía no",h]]));let I=()=>{if(a("hoja").hidden){e.pronto(!1);return}let ee=a("cuenta");ee&&(ee.textContent=V),V-- >0?me=setTimeout(I,1e3):(h(),oe(i))};I()}async function oe({
ctx:i,f:V,hz:me,puente:h}){let z=new Date;e.faltar(""),e.motor(),h&&i.resume().catch(()=>{});try{if(!T.has(i)){let ee=URL.createObjectURL(new Blob([Yr],{type:"text/javascript"}));await i.audioWorklet.addModule(ee),URL.revokeObjectURL(
ee),T.add(i)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let I=l={p:{id:"g"+z.getTime().toString(36),creada:z.getTime(),late:Date.now(),estado:"grab\
a",f:V,hz:me,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};I.mide=Yn(V,me),I.cada=Math.round(Wr/it(V,me)),R(I),I.nodo=
new AudioWorkletNode(i,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),I.nodo.port.onmessage=ee=>{if(ee.data==="fin"){I.fin&&I.fin();return}if(!I.
cerrado){I.mide.poner(ee.data);try{I.com.poner(ee.data)}catch(Y){Z(I,Y)}}},I.nada=i.createGain(),I.nada.gain.value=0,I.de=h?i.createMediaStreamSource(e.chorro()):e.nodo(),I.de.connect(I.nodo),I.nodo.connect(I.nada),I.nada.
connect(i.destination),e.fase("graba"),I.nodo.port.postMessage(1),e.atras.abrir(ae),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),j.pieza(I.p).catch(()=>q(I)),e.despierta(),e.pintar()}
let ae=()=>(W(),!1),R=i=>{i.com=Zn(i.p.f,i.p.hz,(V,me)=>{me&&!i.p.desc&&(i.p.desc=me),i.tam.push(V.length),i.buf.push(V),i.buf.length>=i.cada&&O(i)},V=>Z(i,V))};function Z(i,V){i.mal||l!==i||(i.mal=String(V&&V.message||V),
L().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function q(i){i.avisado||(i.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigue, \
pero no cierres la página hasta guardarla en la radio."))}function O(i){let V=i.buf.length;if(!V)return i.cola;for(;i.mide.pico.length<i.van+V;)i.mide.pico.push(0),i.mide.fuerza.push(0);let me=i.van,h={id:i.p.id,k:i.k++,
d:me,b:new Blob(i.buf),tam:Uint16Array.from(i.tam.slice(me,me+V)),pico:Uint8Array.from(i.mide.pico.slice(me,me+V)),fuerza:Float32Array.from(i.mide.fuerza.slice(me,me+V))};i.buf=[],i.van+=V,i.p.n=i.van,i.p.late=Date.now(),
i.lista||(i.p.tramos[i.p.tramos.length-1][1]=i.van);let z=Object.assign({},i.p,{tramos:i.p.tramos.map(I=>I.slice())});return i.cola=i.cola.then(()=>j.trozo(h,z)).catch(()=>{j.enMemoria(h),q(i)}),i.cola}let y=()=>{if(!l)return 0;
let i=l.p.tramos,V=l.pausa?0:l.mide.pico.length-i[i.length-1][1];return(Kt(i)+Math.max(0,V))*it(l.p.f,l.p.hz)};async function L(){let i=l;if(i){if(i.pausa){for(;l===i&&!i.lista;)await new Promise(V=>setTimeout(V,40));return}
i.pausa=!0,i.cancion=!!e.mesa().cancion(),i.cancion&&e.mesa().alternar(),e.pintar(),ta(),await new Promise(V=>{i.fin=V,i.nodo.port.postMessage(0),setTimeout(V,400)}),i.fin=null,i.cerrado=!0;try{await i.com.acabar()}catch{}
i.mide.pico.length=i.mide.fuerza.length=Math.min(i.mide.pico.length,i.tam.length),O(i),i.p.tramos[i.p.tramos.length-1][1]=i.van,i.p.tramos=Si(i.p.tramos),i.p.tramos.length||(i.p.tramos=[[0,0]]),i.quitado=[],await i.cola,
i.lista=!0,ta(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}async function te(){let i=l;if(!i||!i.pausa||!i.lista)return;De(),e.faltar("");let V=e.yo();if(!V.mudo&&(!V.flujo||Date.now()-
V.conSenal>1500)&&!await e.abrirMic(!0))return l!==i?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(l!==i)return;let me=i.tam.
length,h=i.mide=Yn(i.p.f,i.p.hz);h.pico=new Array(me).fill(0),h.fuerza=new Array(me).fill(0),R(i),i.p.tramos.push([me,me]),i.pausa=i.lista=i.cerrado=!1,i.mal="",i.quitado=[],e.motor(),i.nodo.port.postMessage(1),i.cancion&&
!e.mesa().cancion()&&e.mesa().alternar(),i.cancion=!1,e.despierta(),e.pintar(),ta()}function Ae(i){let V=l;if(!V||!V.lista)return;De();let me=Math.round(i/it(V.p.f,V.p.hz)),h=V.p.tramos,z=Kt(h);V.quitado.push(h),V.p.tramos=
to(h,0,Math.max(0,z-me)),V.p.tramos.length||(V.p.tramos=[[0,0]]),j.pieza(Object.assign({},V.p)).catch(()=>{}),ta(),e.pintar()}function ne(){let i=l;!i||!i.quitado.length||(De(),i.p.tramos=i.quitado.pop(),j.pieza(Object.assign(
{},i.p)).catch(()=>{}),ta(),e.pintar())}async function W(){let i=l;if(!i||(await L(),l!==i))return;let V=y();if(V>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${Xt(V)}</b>. Ya está guardada en este equipo.</p>`,
[["Seguir grabando",()=>{e.cerrarHoja(),te()}],["Sí, terminar",()=>{e.cerrarHoja(),qe(i)},"fuerte"]]);return}qe(i)}async function qe(i){De(),l=null,e.atras.cerrar(ae);try{i.de.disconnect(i.nodo),i.nodo.disconnect(),i.nada.
disconnect()}catch{}i.com.cerrar();let V=Kt(i.p.tramos)*it(i.p.f,i.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),ta(),V<.5){await j.borrar(i.p.id),e.contarle("No quedó nada grabado.");
return}i.p.estado="lista",i.p.tipo=V<=Ei?"jingle":"programa",await j.pieza(i.p).catch(()=>{}),await ze(),Qe(i.p)}function Fe(){!l||l.pausa||e.sigueFuera()||(l.sola=!0,L())}function Ne(){!l||!l.sola||(l.sola=!1,e.contarle(
l.corto?"Otra aplicación usó el sonido y la grabación quedó en pausa. Lo que dijiste después no se grabó: toca «Seguir grabando».":"La grabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando\
».",!0),l.corto=!1)}function ia(){!l||l.pausa||(l.sola=l.corto=document.hidden,L(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo y toca «Seguir grabando»."))}
let Oe=null;function De(){let i=Oe;if(i){Oe=null,clearInterval(i.t),i.a.pause();try{i.g.disconnect(),i.l.disconnect()}catch{}URL.revokeObjectURL(i.u),ta()}}function Ve(i,V,me,h,z){De();let I=e.motor(),ee=new Audio(URL.createObjectURL(
i)),Y=I.createGain(),Ce=I.createDynamicsCompressor();Ce.threshold.value=-2,Ce.knee.value=0,Ce.ratio.value=20,Ce.attack.value=.002,Ce.release.value=.1,Y.gain.value=Math.pow(10,(h||0)/20),I.createMediaElementSource(ee).connect(
Y),Y.connect(Ce),Ce.connect(e.casa());let v=Oe={a:ee,g:Y,l:Ce,u:ee.src,t:0},t=()=>{Oe===v&&(De(),z&&z(null))};return ee.onended=ee.onerror=t,ee.onloadedmetadata=()=>{V>0&&(ee.currentTime=V)},v.t=setInterval(()=>{Oe===v&&
(ee.currentTime>=me-.02&&ee.currentTime>V?t():z&&z(ee.currentTime))},40),ee.play().catch(t),ta(),v}async function ie(i){let V=await j.trozos(i.id);if(!V.length&&i.n>0&&(await new Promise(M=>setTimeout(M,400)),V=await j.trozos(
i.id),!V.length))throw new Error("no se pudo leer");let me=[],h=[],z=[],I=[];for(let M of V){I.push(me.length);for(let B=0;B<M.tam.length;B++)me.push(M.tam[B]),h.push(M.pico[B]),z.push(M.fuerza[B])}let ee=Si(i.tramos.map(
([M,B])=>[Math.min(M,me.length),Math.min(B,me.length)]));!ee.length&&me.length&&(ee=i.tramos=[[0,me.length]]);let Y=M=>[].concat(...ee.map(([B,re])=>M.slice(B,re))),Ce=-1,v=null,t=null;async function*f(M,B){let re=Math.max(
0,I.findIndex(($,H)=>M<(H+1<I.length?I[H+1]:me.length)));for(let $=M;$<B;$++){for(;re+1<I.length&&$>=I[re+1];)re++;if(Ce!==re){v=new Uint8Array(await V[re].b.arrayBuffer()),t=[0];for(let X of V[re].tam)t.push(t[t.length-
1]+X);Ce=re}let H=$-I[re];yield v.subarray(t[H],t[H+1])}}function A(M){let B=[];for(let[re,$]of M)V.forEach((H,X)=>{let de=Math.max(re,I[X]),Se=Math.min($,I[X]+H.tam.length);if(Se<=de)return;let be=0,ue=0;for(let Je=0;Je<
Se-I[X];Je++)Je<de-I[X]&&(be+=H.tam[Je]),ue+=H.tam[Je];B.push(H.b.slice(be,ue))});return B}return{p:i,tam:me,tramos:ee,pico:Y(h),fuerza:Y(z),cuadros:f,partes:A,seg:it(i.f,i.hz)}}let Pe=i=>({titulo:i.titulo||Xe(i),artista:i.
tipo==="programa"&&w.habla||"Avivando el Fuego Radio",album:i.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(i.creada-new Date(i.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function Me(i,V,me){
let{f:h,hz:z,desc:I}=i.p;if(h==="m4a")return eo({hz:z,desc:I,tam:[].concat(...V.map(([Y,Ce])=>i.tam.slice(Y,Ce))),partes:i.partes(V),d:me});let ee=[];for(let[Y,Ce]of V)for await(let v of i.cuadros(Y,Ce))ee.push(v.slice());
return ao({hz:z,desc:I,cuadros:ee,d:me})}async function ra(i,V,me,h,z){let I=to(i.tramos,V,me),ee=Pe(i.p),{f:Y,hz:Ce,desc:v}=i.p;if(Math.abs(h)<1.2)return Me(i,I,ee);let t=await yi({f:Y,hz:Ce,desc:v,tramos:I,gana:Math.pow(
10,h/20),cuadros:i.cuadros,alir:z});return Y==="m4a"?eo({hz:Ce,desc:t.desc||v,tam:t.tam,partes:t.datos,d:ee}):ao({hz:Ce,desc:t.desc||v,cuadros:t.datos,d:ee})}let Xe=i=>{let V=new Date(i.creada),me=V.toLocaleDateString("e\
s-US",{day:"numeric",month:"long"});return i.tipo==="jingle"?"Jingle del "+me+", "+V.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):w.titulo&&w.titulo.trim()||"Programa del "+me},se=null,
Ue=0,$e=0,Ge=0,x=new Map,we=null,_e=0;a("ficha").addEventListener("click",i=>{Date.now()-_e<450&&(_e=Date.now(),i.stopPropagation(),i.preventDefault())},!0);async function Qe(i){i.tipo||(i.tipo=Kt(i.tramos)*it(i.f,i.hz)<=
Ei?"jingle":"programa");let V;try{V=await ie(i)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(se=V,we=null,!se.pico.length){se=
null,e.contarle("Esa grabación está vacía."),await j.borrar(i.id),ze();return}i.silencio==null&&(i.silencio=!0),i.pareja==null&&(i.pareja=!0),i.mano==null&&(i.mano=!0),Ge=0,i.corte?[Ue,$e]=i.corte:F(),a("f-nombre").value=
i.titulo||Xe(i),a("ficha").hidden=!1,_e=Date.now(),e.tapar(!0),e.atras.abrir(fe),a("f-cuerpo").scrollTop=0,Le(),requestAnimationFrame(ve),a("f-x").focus({preventScroll:!0})}let F=()=>{[Ue,$e]=se.p.silencio?gi(se.pico,se.
seg):[0,se.pico.length]},pe=()=>{if(!se.p.pareja)return 0;let i=Kn(se.fuerza,se.seg,Ue,$e);return i<-60?0:Math.max(-12,Math.min(18,Zr-i))};function fe(){if(!a("ficha").hidden){if(De(),se){se.p.titulo=a("f-nombre").value.
trim();let i=x.get(se.p.id);(!i||i.mal)&&j.pieza(se.p).catch(()=>{})}se=null,we=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(fe)}}function Le(){if(!se)return;let i=se.p,V=x.get(i.id),me=($e-Ue)*se.seg;E(a("f-dura"),
" de "+Xt(me)),E(a("f-va"),Xt(Math.max(0,Ge-Ue)*se.seg)),a("f-silen").checked=i.silencio,a("f-pareja").checked=i.pareja,a("f-suena").checked=!!i.suena,a("f-mano").checked=!!i.mano,a("f-jingle").hidden=i.tipo!=="jingle",a(
"f-mano").parentNode.hidden=!e.mesa().hayHueco(),a("ficha").querySelectorAll("[data-tipo]").forEach(Y=>Y.setAttribute("aria-pressed",String(Y.dataset.tipo===i.tipo))),a("f-oye").innerHTML=Oe?o.pausa:o.play;let h=se.pico.
length;[["f-de",Ue],["f-a",$e]].forEach(([Y,Ce])=>{let v=a(Y);v.style.left=Ce/h*100+"%",v.setAttribute("aria-valuemin",0),v.setAttribute("aria-valuemax",Math.round(h*se.seg)),v.setAttribute("aria-valuenow",Math.round(Ce*
se.seg)),v.setAttribute("aria-valuetext",Xt(Ce*se.seg))}),a("f-aqui").style.left=Math.max(Ue,Ge)/h*100+"%";let z=!!V&&!V.mal;a("f-cuerpo").dataset.ocupada=String(z);let I=a("f-guarda");I.disabled=z,E(I,z?"Guardando…":V?
"Intentar otra vez":"Guardar en la radio");let ee=a("f-dice");ee.hidden=!V,V&&(E(ee,V.t),ee.dataset.tono=V.mal?"mal":""),a("f-prog").hidden=!z,z&&(a("f-prog").firstChild.style.transform=`scaleX(${V.n||0})`)}function ve(){
if(!se)return;let i=a("f-pinta"),V=i.clientWidth,me=i.clientHeight,h=Math.min(window.devicePixelRatio||1,2),z=i.getContext("2d");i.width=V*h,i.height=me*h,z.setTransform(h,0,0,h,0,0);let I=se.pico.length,ee=Math.max(1,Math.
floor(V/4)),Y=I/ee;for(let Ce=0;Ce<ee;Ce++){let v=0;for(let A=Math.floor(Ce*Y);A<Math.max(Math.floor(Ce*Y)+1,Math.floor((Ce+1)*Y))&&A<I;A++)se.pico[A]>v&&(v=se.pico[A]);let t=Math.max(2,Math.pow(Math.max(0,(Xn(v)+48)/48),
1.3)*(me-8)),f=(Ce+.5)*Y;z.fillStyle=f>=Ue&&f<=$e?"#ffb347":"rgba(251,238,214,.2)",z.fillRect(Ce*4+.5,(me-t)/2,3,t)}}let r=()=>{se.p.corte=[Ue,$e],Ge=Math.max(Ue,Math.min($e,Ge)),Le(),ve()};function D(i,V){let me=Math.max(
1,Math.round(.4/se.seg));V=Math.round(Math.max(0,Math.min(se.pico.length,V))),i==="f-de"?Ue=Math.min(V,$e-me):$e=Math.max(V,Ue+me),Ue=Math.max(0,Ue),De(),r()}["f-de","f-a"].forEach(i=>{let V=a(i);V.addEventListener("poin\
terdown",me=>{if(!se||me.button)return;me.preventDefault(),V.focus({preventScroll:!0});try{V.setPointerCapture(me.pointerId)}catch{}let h=a("f-onda").getBoundingClientRect(),z=ee=>D(i,(ee.clientX-h.left)/h.width*se.pico.
length),I=()=>{V.removeEventListener("pointermove",z)};V.addEventListener("pointermove",z),V.addEventListener("pointerup",I,{once:!0}),V.addEventListener("pointercancel",I,{once:!0})}),V.addEventListener("keydown",me=>{let h={
ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[me.key];!se||!h||(me.preventDefault(),D(i,(i==="f-de"?Ue:$e)+h/se.seg))})}),a("f-onda").addEventListener("click",i=>{if(!se||i.target.closest(".cb-tope"))return;let V=a("\
f-onda").getBoundingClientRect();Ge=Math.max(Ue,Math.min($e,(i.clientX-V.left)/V.width*se.pico.length));let me=!!Oe;De(),Le(),me&&U()});async function U(){if(!se)return;if(Oe){De(),Le();return}let i=se;we||(we=await Me(i,
i.tramos,{})),se===i&&((Ge<Ue||Ge>=$e-2)&&(Ge=Ue),Ve(we,Ge*i.seg,$e*i.seg,pe(),V=>{se===i&&(Ge=V==null?Ue:V/i.seg,Le())}),Le())}a("f-oye").onclick=U,a("f-desde").onclick=()=>se&&D("f-de",Ge),a("f-hasta").onclick=()=>se&&
D("f-a",Ge),a("f-silen").onchange=i=>{se.p.silencio=i.target.checked,De(),F(),r(),i.target.checked&&(se.p.corte=null)},a("f-pareja").onchange=i=>{se.p.pareja=i.target.checked,De(),Le()},a("f-suena").onchange=i=>{se.p.suena=
i.target.checked},a("f-mano").onchange=i=>{se.p.mano=i.target.checked},a("ficha").querySelectorAll("[data-tipo]").forEach(i=>{i.onclick=()=>{let V=a("f-nombre"),me=Xe(se.p);se.p.tipo=i.dataset.tipo,(!V.value.trim()||V.value===
me)&&(V.value=Xe(se.p)),Le()}}),a("f-nombre").oninput=i=>{se&&(se.p.titulo=i.target.value.trim())},a("f-x").onclick=()=>fe(),window.addEventListener("resize",()=>{se&&ve()}),a("f-guarda").onclick=()=>{se.p.titulo=a("f-no\
mbre").value.trim()||Xe(se.p),ce(se,Ue,$e,pe())},a("f-baja").onclick=async()=>{let i=se,V=pe(),me=Ue,h=$e;se.p.titulo=a("f-nombre").value.trim()||Xe(se.p),E(a("f-baja"),"Preparando…");try{let z=await ra(i,me,h,V),I=document.
createElement("a");I.href=URL.createObjectURL(z),I.download=i.p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+(i.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(I),I.click(),I.remove(),setTimeout(()=>URL.revokeObjectURL(
I.href),6e4)}catch{e.contarle("No se pudo preparar el archivo. Intenta otra vez.")}E(a("f-baja"),"Descargar")};let g=(i,V)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recup\
erar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),se&&se.p.id===i.id){let me=j;fe(),await me.borrar(i.id)}else await j.borrar(i.id);await ze(),V&&V()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>g(
se.p),a("f-otra").onclick=()=>g(se.p,()=>{Ke("grabar"),G()});async function ce(i,V,me,h){let z=i.p;if(x.has(z.id)&&!x.get(z.id).mal)return;let I={t:"Preparando el sonido…",n:0,mal:!1};x.set(z.id,I),j.pieza(z).catch(()=>{}),
De();let ee="",Y=(Ce,v)=>{I.t=Ce,I.n=v,se&&se.p.id===z.id&&Le(),e.programas().pintar()};Y(I.t,0);try{I.blob||(I.blob=await ra(i,V,me,h,A=>Y("Preparando el sonido… "+Math.round(A*100)+" %",A*.3)));let Ce=e.programas(),v=(me-
V)*i.seg,t=await Ce.subir({blob:I.blob,tipo:z.tipo,titulo:z.titulo,artista:Pe(z).artista,creada:z.creada,ext:z.f,segundos:v,alir:(A,M)=>Y(M||"Subiendo a la radio… "+Math.round(A*100)+" %",.3+A*.7)});e.guardada({creada:z.
creada,id:t.id,s:v}),z.tipo==="jingle"&&(z.suena&&await Ce.entreCanciones(t,!0).catch(()=>{ee=" Falta ponerlo entre canciones: toca «Suena entre canciones»."}),z.mano&&e.mesa().ponerSep({id:t.id,t:z.titulo,a:"Tuyo",s:Math.
round(v),k:""}));let f=se&&se.p.id===z.id;f&&fe(),await j.borrar(z.id),x.delete(z.id),await ze(),Ce.guardado(t,z,f&&!e.yo().aire,ee)}catch(Ce){I.mal=!0,Y(Ce&&Ce.cerrada?"Para guardarla, entra al panel de la radio en este\
 navegador y toca «Intentar otra vez». La grabación sigue a salvo aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en es\
te equipo: intenta otra vez.",0),Ce&&Ce.cerrada&&e.programas().entrar()}}let ye=0;async function ze(){let i=await j.piezas(),V=Date.now(),me=!1;for(let h of i)if(h.estado==="graba"&&!(l&&l.p.id===h.id)){if(V-h.late<2e4){
clearTimeout(ye),ye=setTimeout(ze,21e3);continue}h.estado="lista",h.cortada=me=!0,await j.pieza(h).catch(()=>{})}return me&&e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin gua\
rdar.",!0),u=i.filter(h=>h.estado==="lista").sort((h,z)=>z.creada-h.creada),e.programas().pintar(),ta(),u}function Ke(i){b=i,document.getElementById("cb").dataset.para=i,a("para").querySelectorAll("[data-para]").forEach(
V=>V.setAttribute("aria-pressed",String(V.dataset.para===i))),e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(i=>{i.onclick=()=>Ke(i.dataset.para)});function ta(){let i=l,V=a("g-pausa");if(V.hidden=
!i,a("pausa").hidden=!i||!i.pausa||!i.lista,!i)return;let me=String(i.pausa);V.dataset.cerrado!==me&&(V.dataset.cerrado=me,V.firstChild.innerHTML=i.pausa?o.punto:o.pausa),E(V.querySelector("b"),i.pausa?"Seguir":"Grabando"),
E(V.querySelector("small"),i.pausa?"Llevas "+Xt(Math.floor(y())):"Toca para pausar"),V.disabled=i.pausa&&!i.lista,a("g-dev").hidden=!i.quitado.length;let h=a("g-oir");h.dataset.va!==String(!!Oe)&&(h.dataset.va=String(!!Oe),
h.innerHTML=(Oe?o.pausa:o.play)+(Oe?"Parar":"Oír el final"))}a("g-pausa").onclick=()=>da(),a("g-dev").onclick=ne,a("pausa").querySelectorAll("[data-quita]").forEach(i=>{i.onclick=()=>Ae(Number(i.dataset.quita))}),a("g-o\
ir").onclick=async()=>{let i=l;if(!i||!i.lista)return;if(Oe){De();return}let V=await ie(i.p),me=V.pico.length,h=Math.max(0,me-Math.round(8/V.seg)),z=await Me(V,to(V.tramos,h,me),{});l===i&&i.pausa&&Ve(z,0,1e9,0)},setInterval(
()=>{if(l&&!l.pausa&&y()>Jr){let i=l;e.contarle("Llegaste a tres horas: la grabación se cerró sola. Está a salvo.",!0),L().then(()=>{l===i&&qe(i)})}l&&l.lista&&Date.now()-l.latio>8e3&&(l.latio=l.p.late=Date.now(),j.pieza(
Object.assign({},l.p)).catch(()=>{}))},1e3),ze(),ta();let da=()=>l&&l.pausa?te():L();return{empezar:G,terminar:W,alternar:da,sale:Fe,vuelve:Ne,corte:ia,refrescar:ze,dura:y,abrir:i=>{let V=u.find(me=>me.id===i);V&&Qe(V)},
borrar:g,para:()=>b,elegir:Ke,graba:()=>!!l,enPausa:()=>!!l&&l.pausa,abierta:()=>!a("ficha").hidden,subiendo:()=>[...x.values()].some(i=>!i.mal),tecla:i=>i.key!=="Escape"||a("ficha").hidden?!1:(fe(),!0),piezas:()=>u.map(
i=>({id:i.id,t:i.titulo||Xe(i),creada:i.creada,s:(i.corte?i.corte[1]-i.corte[0]:Kt(i.tramos))*it(i.f,i.hz),cortada:!!i.cortada,trabajo:x.get(i.id)||null})),pintar:ta,_:()=>({para:b,va:l&&{f:l.p.f,hz:l.p.hz,n:l.tam.length,
pausa:l.pausa,lista:l.lista,tramos:l.p.tramos,mal:l.mal},z:se&&{a:Ue,b:$e,n:se.pico.length,gana:pe(),volumen:Kn(se.fuerza,se.seg,Ue,$e)},piezas:u.length,sinDisco:j.sinDisco()})}}var ji=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var yn=40,It=48e3,no=24e3,xi={codec:"opus",sampleRate:It,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:yn*1e3}},qi=null,Pi=()=>qi||(qi=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(xi),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:It,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),Di=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},_i=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},gn=256;function Oi(e,a){let o=e/a;if(o===1)return b=>b;let w=Math.min(1,a/e)*.9,s=Math.ceil(10/w),j=new Float32Array(2*s*(gn+1));for(let b=0;b<=gn;b++)for(let c=0;c<2*s;c++){let u=c-
s+1-b/gn,T=Math.PI*w*u;j[b*2*s+c]=Math.abs(u)<s?w*(T?Math.sin(T)/T:1)*(.5+.5*Math.cos(Math.PI*u/s)):0}let E=new Float32Array(s-1),l=s-1;return b=>{let c=new Float32Array(E.length+b.length);c.set(E),c.set(b,E.length);let u=new Float32Array(
Math.max(0,Math.ceil((c.length-s-l)/o)));for(let G=0;G<u.length;G++){let S=l+G*o,_=Math.floor(S),le=Math.round((S-_)*gn)*2*s,oe=_-s+1,ae=0;for(let R=0;R<2*s;R++)ae+=c[oe+R]*j[le+R];u[G]=ae}let T=l+u.length*o,m=Math.floor(
T)-s+1;return E=c.slice(m),l=T-m,u}}var Ri=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),es=[-1,-1,-1,-1,2,4,6,8];function Ni(e,a){let o=Ri[e.i],w=(o>>3)+(a&4?o:0)+(a&2?o>>1:0)+(a&1?o>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-w:w))),e.i=Math.max(0,Math.min(88,e.i+es[a&7]))}function as(e,a){let o=new Uint8Array(3+Math.ceil(e.length/2));new DataView(o.buffer).setInt16(0,a.v,!0),o[2]=a.i;for(let w=0;w<e.length;w++){
let s=Ri[a.i],j=Math.max(-32768,Math.min(32767,Math.round(e[w]*32767)))-a.v,E=0;j<0&&(E=8,j=-j),j>=s&&(E|=4,j-=s),j>=s>>1&&(E|=2,j-=s>>1),j>=s>>2&&(E|=1),Ni(a,E),o[3+(w>>1)]|=w&1?E<<4:E}return o}function ts(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},o=new Float32Array((e.length-3)*2);for(let w=0;w<o.length;w++){let s=e[3+(w>>1)];Ni(a,w&1?s>>4:s&15),o[w]=a.v/32768}return o}var Li=null,zi=null,Ii=e=>(zi!==
e&&(zi=e,Li=e.audioWorklet.addModule(URL.createObjectURL(new Blob([ji],{type:"text/javascript"})))),Li);async function Bi(e,a,o){await Ii(e);let w=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),s={v:0,i:0},j=!1,E=!1,l=null,b=!1,c=0,u=null,T=new Float32Array(0),m=()=>{u=Oi(e.sampleRate,E&&!b?It:no),T=new Float32Array(0)};return w.port.onmessage=({data:G})=>{if(!j||!u)return;let S=E&&!b,_=(S?It:no)*yn/1e3,
le=u(G),oe=new Float32Array(T.length+le.length);oe.set(T),oe.set(le,T.length);let ae=0;for(;ae+_<=oe.length;ae+=_){let R=oe.slice(ae,ae+_);if(!S){o({opus:!1,datos:as(R,s)});continue}(!l||l.state!=="configured")&&(l=new AudioEncoder(
{output:q=>{let O=new Uint8Array(q.byteLength);q.copyTo(O),j&&o({opus:!0,datos:O})},error:()=>{b=!0,m()}}),l.configure(xi));let Z=new AudioData({format:"f32-planar",sampleRate:It,numberOfFrames:_,numberOfChannels:1,timestamp:c+=
yn*1e3,data:R});l.encode(Z),Z.close()}T=oe.slice(ae)},a.connect(w),w.connect(e.destination),{pon(G,S){G===j&&S===E||(E=S,j=G,G&&m(),w.port.postMessage(G))},quita(){j=!1,w.port.onmessage=null;try{a.disconnect(w)}catch{}w.
disconnect(),l&&l.state!=="closed"&&l.close()}}}async function Vi(e,a){await Ii(e);let o=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),w={},s=null,j=0;o.connect(a);let E=(l,b)=>{let c=(w[b]||
(w[b]=Oi(b,e.sampleRate)))(l);o.port.postMessage(c,[c.buffer])};return{llega(l){if(!l.opus)return E(ts(l.datos),no);typeof AudioDecoder=="function"&&((!s||s.state!=="configured")&&(s=new AudioDecoder({output:b=>{let c=new Float32Array(
b.numberOfFrames),u=b.sampleRate;b.copyTo(c,{planeIndex:0,format:"f32-planar"}),b.close(),E(c,u)},error:()=>{}}),s.configure({codec:"opus",sampleRate:It,numberOfChannels:1})),s.decode(new EncodedAudioChunk({type:"key",timestamp:j+=
yn*1e3,data:l.datos})))},quita(){o.disconnect(),s&&s.state!=="closed"&&s.close()}}}var ns={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},os=1500,is=12e3;function rs(e,a){let o=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!o)return e;let w=o[1],
s=new RegExp("a=fmtp:"+w+" ([^\\r\\n]*)"),j=s.exec(e),E={};(j&&j[1]||"").split(";").forEach(b=>{let[c,u]=b.trim().split("=");c&&(E[c]=u)}),Object.assign(E,a);let l="a=fmtp:"+w+" "+Object.keys(E).map(b=>b+"="+E[b]).join("\
;");return j?e.replace(s,l):e.replace(new RegExp("(a=rtpmap:"+w+" [^\\r\\n]*)"),`$1\r
`+l)}var ss={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Ui(e){let a=new Map,o=null,w=null,s=!1,j=0,E=0,l=0,b=!0,c=0,u=!1,T=!1,m=null,G="",S=0,_=Array.from(crypto.getRandomValues(new Uint8Array(8)),r=>r.toString(
16).padStart(2,"0")).join(""),le=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",oe=r=>{w&&w.readyState===1&&w.send(JSON.stringify(r))},ae=(r,D)=>oe({t:"r",a:r,r:D}),R=()=>[...a.values()].filter(r=>r.dentro);function Z(r){
r&&o&&r.codigo===o.codigo&&w||(o=r,u=!1,q(),r&&O(),e.cambio())}function q(){clearTimeout(l);let r=w;if(w=null,s=!1,r){r.onclose=r.onmessage=null;try{r.close()}catch{}}}async function O(r){if(clearTimeout(l),!o||(c=await Pi(),
!o||w))return;let D;try{D=new WebSocket(le())}catch{return y()}w=D,D.binaryType="arraybuffer",E=Date.now(),D.onopen=()=>oe({t:"hola",soy:"cabina",codigo:o.codigo,llave:o.llave,equipo:_,toma:!!r,dentro:R().map(U=>U.id)}),
D.onmessage=({data:U})=>{if(E=Date.now(),w!==D||U===".")return;if(typeof U!="string"){Qe(new Uint8Array(U));return}let g;try{g=JSON.parse(U)}catch{return}L(g)},D.onclose=U=>{w===D&&(w=null,s=!1,!u&&o&&y(U.code===1012?250:
0),e.cambio())}}let y=r=>{clearTimeout(l),l=setTimeout(O,r||Math.min(15e3,500*Math.pow(1.8,j++)))};function L(r){if(r.t==="hola")s=!0,j=0,b=r.pagina,W(!0),Ae="",R().forEach(D=>{D.dicho=""}),e.cambio();else if(r.t==="gent\
e")qe(r.gente);else if(r.t==="salio")Oe(r.id,"se fue");else if(r.t==="pagina")b=r.si;else if(r.t==="r"){let D=a.get(r.de);D&&x(D,r.r||{})}else r.t==="no"&&(r.porque==="hay-otra"||r.porque==="otra"?(u=!0,r.porque==="otra"&&
[...a.keys()].forEach(D=>Oe(D,""))):(o=null,e.vencida()),e.cambio())}let te=null,Ae="",ne=()=>R().length>0||e.yo().fase!=="lista";function W(r){let D=ne();(r||D!==te)&&(te=D,oe({t:"ocupada",si:D}))}function qe(r){let D=new Set(
r.map(U=>U.id));r.forEach(U=>{let g=a.get(U.id),ce=!g;g||(g={id:U.id,desde:Date.now(),dentro:!1,aire:!0,vol:100,mic:!0,mano:!1,pantalla:!0,camara:!1,n:U.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,
ms:0},a.set(U.id,g)),Object.assign(g,{n:U.n,nombre:U.nombre,aparato:U.aparato,r:U.r,ausente:0}),U.dentro&&!g.dentro?Ne(g):ce&&e.llego(g)}),a.forEach(U=>{D.has(U.id)||(U.dentro?U.ausente||(U.ausente=Date.now()):a.delete(U.
id))}),e.cambio()}function Fe(r){let D=a.get(r);if(!(!D||D.dentro)){if(R().length>=4){e.lleno();return}oe({t:"deja",id:r}),Ne(D),e.cambio()}}function Ne(r){r.dentro=!0,r.sin=Date.now(),e.motor(),De(r),W(),e.anota("invita\
do",{id:r.id,n:r.nombre,si:!0}),!r.pc&&(se(r),F())}function ia(r){oe({t:"saca",id:r}),Oe(r,"")}function Oe(r,D){let U=a.get(r);if(U){if(a.delete(r),ra(U),U.dentro){e.anota("invitado",{id:U.id,n:U.nombre,si:!1}),e.anota("\
invitado-habla",{id:U.id,n:U.nombre,s:Math.round(U.hablo/1e3)}),U.dentro=!1,D&&e.seFue(U);let g=U.son;g&&(g.suave(g.vol,0,.05),setTimeout(()=>{[g.entra,g.grave,g.pareja,g.vol,g.puerta,g.fuera,g.mezcla,g.limite].forEach(ce=>{
try{ce.disconnect()}catch{}}),a.forEach(ce=>{if(ce.son)try{g.vol.disconnect(ce.son.mezcla)}catch{}}),_e(U);try{e.nodos().maestro.disconnect(g.fuera)}catch{}try{e.nodos().intimo.disconnect(g.mezcla)}catch{}g.velo&&(g.velo.
srcObject=null)},300))}!R().length&&T&&e.solo(),W(),F(),e.cambio()}}function De(r){if(r.son)return;let D=e.nodos(),{ctx:U}=D,g=r.son={entra:D.G(1),grave:U.createBiquadFilter(),pareja:U.createDynamicsCompressor(),vol:D.G(
r.vol/100),puerta:D.G(0),fuera:D.G(1),mezcla:D.G(1),limite:D.limitador(),mide:U.createAnalyser(),porPagina:D.G(1),porDirecto:D.G(1),suave:(ce,ye,ze=.03)=>ce.gain.setTargetAtTime(ye,U.currentTime,ze)};g.grave.type="highpa\
ss",g.grave.frequency.value=80,g.pareja.threshold.value=-26,g.pareja.knee.value=14,g.pareja.ratio.value=3,g.pareja.attack.value=.005,g.pareja.release.value=.25,g.mide.fftSize=1024,g.porDirecto.connect(g.entra),g.porPagina.
connect(g.entra),g.entra.connect(g.grave),g.grave.connect(g.pareja),g.pareja.connect(g.vol),g.vol.connect(g.mide),g.vol.connect(g.puerta),g.puerta.connect(D.bus),g.vol.connect(D.casa),D.maestro.connect(g.fuera),g.fuera.connect(
g.mezcla),D.intimo.connect(g.mezcla),g.mezcla.connect(g.limite),a.forEach(ce=>{ce!==r&&ce.son&&ce.dentro&&(g.vol.connect(ce.son.mezcla),ce.son.vol.connect(g.mezcla))}),g.sale=U.createMediaStreamDestination(),g.limite.connect(
g.sale),Ve()}function Ve(){let r=e.nodos(),D=e.yo();r&&(R().forEach(U=>{let g=U.son;g&&(g.suave(g.puerta,U.aire&&!T?1:0,.015),g.suave(g.fuera,T?.3:1,.2))}),r.intimo.gain.setTargetAtTime(T||D.fase==="lista"&&D.mudo?1:0,r.
ctx.currentTime,.015),r.musica.gain.setTargetAtTime(T?.3:1,r.ctx.currentTime,.2))}function ie(r){T!==r&&(T=r,Ve(),e.anota("privado",{si:r}),F(),e.cambio())}function Pe(r,D){let U=a.get(r);!U||U.aire===D||(U.aire=D,Ve(),e.
anota("invitado-mic",{id:r,n:U.nombre,si:D}),F(),e.cambio())}function Me(r,D){let U=a.get(r);U&&(U.vol=D,U.son&&U.son.suave(U.son.vol,D/100))}function ra(r){let D=r.pc;if(r.pc=null,r.directo=!1,clearTimeout(r.reloj),D){D.
onconnectionstatechange=D.ontrack=D.onicecandidate=null;try{D.close()}catch{}}if(r.src){try{r.src.disconnect()}catch{}r.src=null}r.cuadros=null,Xe(r)}function Xe(r){let D=r.camara&&r.cuadros||null;r.imagen!==D&&(r.imagen=
D,e.cambio())}function se(r){if(ra(r),!r.dentro||!s)return;let D=r.intentos=r.intentos%9e3+1,U=r.son,g;try{g=new RTCPeerConnection(ns)}catch{return}r.pc=g,r.intento=D,r.espera=[],r.lista=!1,r.naciste=Date.now(),g.onicecandidate=
ze=>{ze.candidate&&r.pc===g&&ae(r.id,{k:"camino",n:D,c:ze.candidate.toJSON()})},g.ontrack=({track:ze})=>{let Ke=new MediaStream([ze]);if(ze.kind==="audio"){if(U.velo||(U.velo=new Audio,U.velo.muted=!0),U.velo.srcObject=Ke,
U.velo.play().catch(()=>{}),r.src)try{r.src.disconnect()}catch{}r.src=e.nodos().ctx.createMediaStreamSource(Ke),r.src.connect(U.porDirecto)}else r.cuadros=Ke,Xe(r)},g.onconnectionstatechange=()=>{if(r.pc!==g)return;let ze=g.
connectionState;ze==="connected"?(clearTimeout(r.reloj),r.falla=0,Ge(r,!0)):ze==="disconnected"?(Ge(r,!1),clearTimeout(r.reloj),r.reloj=setTimeout(()=>{r.pc===g&&g.connectionState!=="connected"&&se(r)},2500)):ze==="faile\
d"&&(Ge(r,!1),Ue(r))};let ce=g.addTransceiver(U.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[U.sale.stream]}),ye=g.addTransceiver("video",{direction:"sendrecv"});r.video=ye.sender,m&&ye.sender.replaceTrack(
m.getVideoTracks()[0]).catch(()=>{}),g.createOffer().then(ze=>g.setLocalDescription(ze)).then(()=>{r.pc===g&&ae(r.id,{k:"oferta",n:D,sdp:rs(g.localDescription.sdp,ss)})}).catch(()=>Ue(r)),$e(ce.sender,128e3,"high"),$e(ye.
sender,45e4,"low"),clearTimeout(r.reloj),r.reloj=setTimeout(()=>{r.pc===g&&g.connectionState!=="connected"&&Ue(r)},is)}function Ue(r){clearTimeout(r.reloj),r.falla=(r.falla||0)+1,r.reloj=setTimeout(()=>{a.get(r.id)===r&&
r.dentro&&!r.directo&&se(r)},Math.min(6e4,1e3*Math.pow(2,r.falla)))}async function $e(r,D,U){try{let g=r.getParameters();(!g.encodings||!g.encodings.length)&&(g.encodings=[{}]),Object.assign(g.encodings[0],{maxBitrate:D,
priority:U,networkPriority:U}),await r.setParameters(g)}catch{}}function Ge(r,D){r.directo!==D&&(r.sin=Date.now()),r.directo=D;let U=r.son;U&&U.suave(U.porPagina,D?0:1,.04),we(r),e.cambio()}function x(r,D){if(D.k==="resp\
uesta"&&r.pc&&D.n===r.intento&&r.pc.signalingState==="have-local-offer"){let U=r.pc;U.setRemoteDescription({type:"answer",sdp:String(D.sdp)}).then(()=>{r.lista=!0,r.espera.splice(0).forEach(g=>U.addIceCandidate(g).catch(
()=>{}))}).catch(()=>Ue(r))}else if(D.k==="camino"&&r.pc&&D.n===r.intento)r.lista?r.pc.addIceCandidate(D.c).catch(()=>{}):r.espera.length<60&&r.espera.push(D.c);else if(D.k==="otra")r.dentro&&Date.now()-(r.naciste||0)>2e3&&
se(r);else if(D.k==="soy")r.mic=D.mic!==!1,r.mano=!!D.mano,r.camara=!!D.camara,Xe(r),r.dicho="";else if(D.k==="mic")r.mic=!!D.si;else if(D.k==="mano")r.mano=!!D.si,r.mano&&e.mano(r);else if(D.k==="camara")r.camara=!!D.si,
Xe(r);else if(D.k==="pantalla")r.pantalla=!!D.si;else return;e.cambio()}function we(r){let D=r.dentro&&!r.directo&&Date.now()-r.sin>os&&s&&b&&r.r>0&&c>0;r.porPagina=D,D&&!r.toma&&(r.toma=1,Bi(e.nodos().ctx,r.son.limite,({
opus:U,datos:g})=>{w&&w.readyState===1&&w.bufferedAmount<12e3&&w.send(Di({opus:U,n:r.n,cuenta:r.cuenta=(r.cuenta||0)+1,datos:g}))}).then(U=>{r.toma=U,we(r)},()=>{r.toma=null})),r.toma&&r.toma.pon&&r.toma.pon(!!D,c===2&&r.
r===2)}function _e(r){r.toma&&r.toma.quita&&r.toma.quita(),r.suelta&&r.suelta.quita&&r.suelta.quita(),r.toma=r.suelta=null}function Qe(r){let D=_i(r);if(!D)return;let U=null;a.forEach(g=>{g.n===D.n&&g.dentro&&(U=g)}),!(!U||
!U.son)&&(U.trozos=(U.trozos||0)+1,U.trozoEn=Date.now(),U.suelta?U.suelta.llega&&U.suelta.llega(D):(U.suelta=1,Vi(e.nodos().ctx,U.son.porPagina).then(g=>{U.suelta=g},()=>{U.suelta=null})))}function F(){if(!s)return;let r=e.
yo(),D=R(),U=r.fase==="aire"||r.fase==="volviendo"?"aire":r.fase==="graba"?"graba":"lista";D.forEach(g=>{let ce={k:"estado",r:c,fase:U,pausa:!!r.pausa,pronto:r.pronto||"",corte:r.fase==="volviendo",privado:T&&U!=="lista",
titulo:r.titulo,tu:g.aire&&!T,yo:{nombre:r.habla||"",micro:!!r.flujo&&(!r.mudo||T||U==="lista"),camara:!!m},gente:D.filter(ze=>ze!==g).map(ze=>({id:ze.id,nombre:ze.nombre,micro:ze.mic&&ze.aire}))},ye=JSON.stringify(ce);ye!==
g.dicho&&(g.dicho=ye,ae(g.id,Object.assign(ce,{hace:r.hace})))})}let pe=new Float32Array(1024);function fe(){let r=Date.now(),D=!1;if(a.forEach(U=>{if(!U.dentro||!U.son)return;U.son.mide.getFloatTimeDomainData(pe);let g=0;
for(let ye of pe)g+=ye*ye;U.db=10*Math.log10(g/pe.length+1e-10),U.db>-40&&(r-U.habla<500&&(U.hablo+=Math.min(200,r-U.habla)),U.habla=r),r-U.habla<900&&U.aire&&!T&&(D=!0)}),r-S>220&&a.size){S=r;let U=e.yo(),g=R().filter(ye=>r-
ye.habla<350).map(ye=>ye.id);U.nivel>-40&&(!U.mudo||T||U.fase==="lista")&&g.push("yo");let ce=g.join();ce!==G&&(G=ce,R().forEach(ye=>ae(ye.id,{k:"hablan",l:g.filter(ze=>ze!==ye.id)})),e.hablan(g))}return D}setInterval(()=>{
if(w&&w.readyState===1)if(Date.now()-E>24e3)try{w.close()}catch{}else Date.now()-E>9e3&&w.send(".");a.size&&(W(),F(),Ve(),a.forEach(r=>{r.dentro&&(we(r),r.ausente&&!r.directo&&Date.now()-r.ausente>45e3?Oe(r.id,"se cortó"):
!r.pc&&!r.reloj&&s&&se(r),r.directo&&r.pc&&Date.now()-(r.midio||0)>3e3&&(r.midio=Date.now(),Le(r)))}))},500);function Le(r){r.pc.getStats().then(D=>{let U=0,g=0;D.forEach(ce=>{if(ce.type==="candidate-pair"&&ce.nominated&&
ce.currentRoundTripTime&&(U=ce.currentRoundTripTime/2),ce.type==="inbound-rtp"&&ce.kind==="audio"&&ce.jitterBufferEmittedCount&&(g=ce.jitterBufferDelay/ce.jitterBufferEmittedCount),ce.type==="inbound-rtp"&&ce.kind==="aud\
io"){let ye=ce.packetsLost||0,ze=(ce.packetsReceived||0)+ye;r.cuentas&&ze>r.cuentas.t&&(r.pierde=(ye-r.cuentas.p)/(ze-r.cuentas.t)),r.cuentas={p:ye,t:ze}}}),r.ms=Math.round((U+g)*1e3)}).catch(()=>{})}async function ve(r){
return r?(m=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),m.getVideoTracks()[0].onended=()=>ve(!1)):(m&&m.getTracks().forEach(D=>D.
stop()),m=null),R().forEach(D=>{D.video&&D.video.replaceTrack(m?m.getVideoTracks()[0]:null).catch(()=>{})}),F(),e.cambio(),!0}return{pon:Z,deja:Fe,saca:ia,aire:Pe,volumen:Me,ponPrivado:ie,ponCamara:ve,medir:fe,traer:()=>{
u=!1,q(),O(!0),e.cambio()},baja:r=>{let D=a.get(r);D&&(D.mano=!1,ae(r,{k:"mano",si:!1}),e.cambio())},recado:(r,D)=>(r?[r]:R().map(U=>U.id)).forEach(U=>ae(U,{k:"recado",x:D})),cambio:()=>{Ve(),F(),W()},cuentas:()=>{R().forEach(
r=>{e.anota("invitado-habla",{id:r.id,n:r.nombre,s:Math.round(r.hablo/1e3)}),r.hablo=0})},empieza:()=>{R().forEach(r=>{r.hablo=0,e.anota("invitado",{id:r.id,n:r.nombre,si:!0}),r.aire||e.anota("invitado-mic",{id:r.id,n:r.
nombre,si:!1})}),T&&e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:R,privado:()=>T,camara:()=>m,invitacion:()=>o,estado:()=>({puesta:s,otra:u,pagina:b,misabe:c}),_:()=>({puesta:s,otra:u,pagina:b,misabe:c,privado:T,
equipo:_,gente:[...a.values()].map(r=>({id:r.id,n:r.n,nombre:r.nombre,r:r.r,dentro:r.dentro,directo:r.directo,porPagina:!!r.porPagina,trozos:r.trozos||0,db:Math.round(r.db),ms:r.ms,aire:r.aire,mic:r.mic,mano:r.mano,imagen:!!r.
imagen,estado:r.pc&&r.pc.connectionState}))})}}var ls=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],cs=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],us=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],wn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,ds=wn('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),fs=wn('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),ps=wn('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),ms=wn('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),Fi=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${ms}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${fs}<span>Que te vean</\
span></button></div>
      </section>`,$i=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${ds}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,Gi=`
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" d\
ata-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`,Qi=e=>`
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
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${us.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,Hi=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function Wi(e){let{$:a,I:o,hoja:w,cerrarHoja:s,tapar:j,atras:E,motor:l}=e,b=(x,we)=>{x.textContent!==we&&(x.textContent=we)},c="",u=!1,
T=null,m=!1,G=new Set,S=Ui({web:e.web,motor:l,nodos:e.nodos,yo:e.yo,anota:e.anota,solo:()=>Ae(!1),cambio:()=>Ve(),hablan:x=>$e(x),llego:x=>{e.timbre(),!e.yo().flujo&&!S.dentro().length&&l(),Ve()},lleno:()=>e.contarle("Ya\
 hay cuatro invitados. Saca a uno para que entre otro."),seFue:x=>e.contarle(x.nombre+" salió del programa.",!0),mano:x=>{e.timbre(),e.contarle(x.nombre+" pide la palabra.",!0)},vencida:()=>e.contarle("El enlace de tus \
invitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),_="",le=()=>a("habla").value.trim().slice(0,40),oe=x=>(_=le(),_?Object.assign(x,{quien:_}):x),ae=()=>e.correo("invitacion",{ver:!0},6e4).then(x=>{x&&
x.codigo&&S.pon(x)},()=>{});async function R(x){if(!u){u=!0,Z("Preparando tu enlace…");try{S.pon(await e.correo("invitacion",oe(x?{cambiar:!0}:{}),9e3)),u=!1,Z(),x&&e.hizo("invito","Cambió el enlace de los invitados")}catch(we){
u=!1,Z(we&&we.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del ministerio en «Mensajes».":we&&we.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"\
No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",we&&/sesion|no/.test(we.motivo)?"sesion":"red")}}}function Z(x,we){let _e=S.invitacion(),Qe=!!_e&&!x,F=a("invita-e"),pe=a("invita-c"),fe=a("invita-o"),
Le=a("invita-n"),ve=a("invita-w");F.dataset.tono=we?"mal":Qe?"bien":"";let r=x||(Qe?_e.enlace.replace(/^https?:\/\//,""):"");if(F.textContent!==r&&(F.textContent=r,Qe)){let ce=r.indexOf("/")+1;F.textContent=r.slice(0,ce),
F.append(document.createElement("wbr"),r.slice(ce))}if(pe.disabled=!Qe&&!we,ve.hidden=!Qe,a("invita-b").dataset.uno=String(!Qe),b(pe,we==="sesion"?"Ir a «Mensajes»":we?"Intentar otra vez":"Copiar el enlace"),pe.dataset.
falla=we||"",fe.hidden=!Qe||!navigator.share,Le.hidden=!Qe,!Qe)return;let D="Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+_e.enlace;ve.href="https://wa.me/?text\
="+encodeURIComponent(D),ve.onclick=()=>e.hizo("invito","Mandó el enlace para un invitado"),fe.onclick=()=>navigator.share({text:D}).catch(()=>{});let U=new Date(_e.vence);Le.textContent="Sirve hasta el "+ls[U.getDay()]+
" "+U.getDate()+" de "+cs[U.getMonth()]+". ";let g=document.createElement("button");g.type="button",g.className="cb-enlace",g.textContent="Cambiar el enlace",g.onclick=q,Le.append(g)}let q=()=>w("¿Cambiar el enlace?","<\
p>El de ahora deja de servir: quien lo tenga ya no podrá entrar. Los que están contigo se quedan.</p>",[["Dejarlo así",s],["Sí, cambiarlo",()=>{s(),R(!0)},"fuerte"]]);function O(){a("invita").hidden&&(a("invita").hidden=
!1,j(!0),E.abrir(y),Z(),a("invita-x").focus({preventScroll:!0}),S.invitacion()?S.invitacion().vence-Date.now()<864e5&&!S.dentro().length?R(!0):le()&&le()!==_&&e.correo("invitacion",oe({}),2e4).catch(()=>{_=""}):R())}function y(){
a("invita").hidden||(a("invita").hidden=!0,E.cerrar(y),j(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=O,a("invita-x").onclick=y,a("invita-c").onclick=async()=>{let x=a("invita-c"),we=x.dataset.falla;if(we===
"sesion"){y(),e.aMensajes();return}if(we){R();return}let _e=S.invitacion().enlace,Qe=!0;try{await navigator.clipboard.writeText(_e)}catch{let pe=document.createElement("textarea");pe.value=_e,pe.style.cssText="position:f\
ixed;opacity:0",a("invita").append(pe),pe.select();try{Qe=document.execCommand("copy")}catch{Qe=!1}pe.remove()}b(x,Qe?"Copiado":"No se pudo copiar"),Qe&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>b(
x,"Copiar el enlace"),1800)};let L=()=>S.gente().filter(x=>!x.dentro&&!G.has(x.id));function te(x){l();let we=S.gente().find(Qe=>Qe.id===x);if(!we)return;S.deja(x);let _e=e.yo();_e.flujo?(e.ecoDe(),m?e.contarle(we.nombre+
" ya está contigo.",!0):(m=!0,e.contarle((_e.fase==="aire"||_e.fase==="graba"?we.nombre+" ya está en el programa.":we.nombre+" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):
e.contarle(we.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let x=L()[0];x&&te(x.id)},a("llega-no").onclick=()=>{let x=L()[0];x&&(G.add(x.id),Ve(),e.contarle(x.nombre+" s\
igue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function Ae(x){if(x!==S.privado())if(x)T=e.yo().mudo,S.ponPrivado(!0),e.silenciar(!0);else{let we=T;T=null,S.ponPrivado(!1),e.silenciar(!!we)}}a("inv-pri\
v").onclick=()=>Ae(!S.privado()),a("secreto-no").onclick=()=>Ae(!1),a("inv-cam").onclick=async()=>{let x=a("inv-cam");x.disabled=!0;try{await S.ponCamara(!S.camara())}catch(we){e.contarle(we&&/NotAllowed|Security/.test(we.
name)?"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}x.disabled=!1,Ve()};function ne(x){c=x,a("uno").hidden=!1,j(!0),E.abrir(W),Ne(),a("uno-x").focus(
{preventScroll:!0})}function W(){a("uno").hidden||(c="",a("uno").hidden=!0,E.cerrar(W),j(!1))}let qe=x=>{let we=e.yo(),_e=we.fase==="aire"||we.fase==="volviendo"||we.fase==="graba";return{va:_e,graba:we.fase==="graba",sale:_e&&
x.aire&&!S.privado()}};function Fe(x){let we=qe(x);return!x.directo&&!x.porPagina?"Conectando el sonido…":!x.pantalla&&x.aparato==="telefono"?"Salió de la página un momento":x.mic?x.aire?S.privado()?"Solo lo oyes tú":
we.sale?we.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":we.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono cerrado"}function Ne(){if(!c)return;let x=S.gente().find(fe=>fe.id===
c);if(!x||!x.dentro){W();return}b(a("uno-i"),ia(x.nombre)),b(a("uno-t"),x.nombre);let we=x.directo?x.pierde>.06?"Su internet está fallando: puede oírse cortado.":x.ms>350?"Su internet va lento: su voz llega un poco tar\
de.":"La conexión va bien.":x.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";b(a("uno-d"),Fe(x)+". "+we);let _e=a("uno-v");document.activeElement!==_e&&(_e.value=x.vol);let Qe=a("uno-m"),F=x.
aire?"Cerrar su micrófono":"Abrir su micrófono",pe=x.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(Qe.dataset.t!==F){Qe.dataset.t=F,Qe.textContent=F;let fe=document.createElement("small");fe.textContent=pe,Qe.append(
fe)}Qe.setAttribute("aria-pressed",String(!x.aire))}a("uno-x").onclick=W,a("uno-v").oninput=x=>S.volumen(c,Number(x.target.value)),a("uno-m").onclick=()=>{let x=S.gente().find(we=>we.id===c);x&&S.aire(c,!x.aire),Ne()},a(
"uno-a").onclick=x=>{let we=x.target.closest("button");if(!we||we.dataset.si)return;let _e=we.textContent;S.recado(c,_e),we.dataset.si="true",we.textContent="Enviado",setTimeout(()=>{we.textContent=_e,delete we.dataset.si},
1600)},a("uno-s").onclick=()=>{let x=c,we=S.gente().find(_e=>_e.id===x);we&&(W(),w("¿Sacar del programa?","<p></p>",[["Dejarlo",s],["Sí, sacar",()=>{s(),S.saca(x)},"fuerte"]]),a("hoja-c").firstChild.textContent="Se le \
va a cerrar la conversación a "+we.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let ia=x=>(Array.from((x||"").trim())[0]||"·").toUpperCase(),Oe=new Map,De=0,Ve=()=>{if(De)return;De=1;let x=()=>{De&&(De=
0,Xe())};document.hidden||requestAnimationFrame(x),setTimeout(x,document.hidden?30:250)};function ie(x){let we=document.createElement("li");we.innerHTML=`<button type="button" class="cb-inv-c"><i class="cb-cara" aria-hid\
den="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${ps}</em><button type="button" class="cb-redondo cb-inv-m"></button><di\
v hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[_e,Qe,F,pe]=we.children,[fe,Le]=pe.children;return _e.onclick=()=>{x.dentro&&ne(x.id)},Qe.
onclick=()=>S.baja(x.id),F.onclick=()=>S.aire(x.id,!x.aire),fe.onclick=()=>te(x.id),Le.onclick=()=>S.saca(x.id),{li:we,cuerpo:_e,mano:Qe,mic:F,espera:pe,video:_e.children[1],cara:_e.children[0],b:_e.querySelector("b"),s:_e.
querySelector("small")}}let Pe=window.matchMedia("(min-width: 900px)"),Me=document.createComment(" invitados ");a("inv").before(Me);function ra(){let x=a("inv"),we=e.cb.querySelector(".cb-cuerpo");Pe.matches?x.parentNode!==
we&&we.insertBefore(x,we.children[1]||null):x.previousSibling!==Me&&Me.after(x),x.querySelectorAll("video").forEach(_e=>{_e.srcObject&&_e.play().catch(()=>{})})}ra(),Pe.addEventListener("change",()=>{ra(),Ve()});function Xe(){
let x=S.gente(),we=e.yo(),_e=we.fase==="aire"||we.fase==="volviendo"||we.fase==="graba",Qe=S.dentro(),F=S.estado(),pe=S.privado();G.forEach(g=>{x.some(ce=>ce.id===g)||G.delete(g)}),a("inv").hidden=!x.length,e.cb.dataset.
invitados=String(Qe.length),e.cb.dataset.banda=String(!!x.length&&Pe.matches),e.cb.dataset.imagen=String(Qe.some(g=>g.imagen));let fe=a("inv-l");fe.dataset.n=String(x.length),Oe.forEach((g,ce)=>{x.some(ye=>ye.id===ce)||(g.
li.remove(),Oe.delete(ce))}),x.sort((g,ce)=>ce.dentro-g.dentro||g.n-ce.n).forEach((g,ce)=>{let ye=Oe.get(g.id);ye||(ye=ie(g),Oe.set(g.id,ye)),fe.children[ce]!==ye.li&&fe.insertBefore(ye.li,fe.children[ce]||null),b(ye.b,g.
nombre),b(ye.cara,ia(g.nombre)),b(ye.s,g.dentro?Fe(g):"Quiere entrar"),ye.li.dataset.dentro=String(g.dentro),ye.li.dataset.sale=String(g.dentro&&qe(g).sale),ye.li.dataset.mal=String(g.dentro&&(!g.directo&&!g.porPagina||g.
directo&&g.pierde>.06)),ye.espera.hidden=g.dentro,ye.mic.hidden=!g.dentro,ye.mano.hidden=!g.mano;let ze=String(g.aire);ye.mic.dataset.si!==ze&&(ye.mic.dataset.si=ze,ye.mic.innerHTML=g.aire?o.mic:o.micno),ye.mic.setAttribute(
"aria-label",(g.aire?"Cerrar el micrófono de ":"Abrir el micrófono de ")+g.nombre),ye.cuerpo.setAttribute("aria-label",g.nombre+". "+ye.s.textContent),ye.cuerpo.disabled=!g.dentro;let Ke=g.dentro&&g.imagen;ye.li.dataset.
video=String(!!Ke),ye.video.hidden=!Ke,ye.cara.hidden=!!Ke,ye.video.srcObject!==(Ke||null)&&(ye.video.srcObject=Ke||null,Ke&&ye.video.play().catch(()=>{}))});let Le=a("inv-priv");Le.hidden=!_e||!Qe.length||pe,a("inv-cam").
hidden=!Qe.length,a("inv-cam").setAttribute("aria-pressed",String(!!S.camara())),b(a("inv-cam").querySelector("span"),S.camara()?"Apagar tu cámara":"Que te vean");let ve=L(),r=a("llega");r.hidden=!ve.length||F.otra,ve.length&&
b(r.firstChild,ve.length>1?ve[0].nombre+" y "+(ve.length-1)+" más quieren entrar":ve[0].nombre+" quiere entrar"),a("secreto").hidden=!pe,pe&&b(a("secreto").firstChild,we.fase==="graba"?"Solo entre ustedes: no se graba l\
o que dicen":"Solo entre ustedes: los oyentes no los oyen");let D=a("a-inv-t"),U=S.invitacion();b(D,F.otra?"Te esperan en tu otra Cabina abierta":Qe.length?"Está contigo "+Hi(Qe.map(g=>g.nombre)):U?"Tu enlace está listo\
. Nadie ha llegado todavía":"Hablan juntos, cada uno desde donde esté"),Ne(),e.pintar(),F.otra&&!se&&a("invita").hidden&&Ue()}let se=!1;function Ue(){se=!0,!(e.yo().fase!=="lista"||!document.hasFocus())&&w("Tus invitad\
os están en otra pantalla","<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",s],["Traerlos aquí",()=>{s(),se=!1,S.traer()},"fuerte"]])}let $e=x=>{Oe.forEach(
(_e,Qe)=>_e.li.toggleAttribute("data-habla",x.includes(Qe)));let we=S.dentro().filter(_e=>x.includes(_e.id)).map(_e=>_e.nombre);e.hablan(we)},Ge=x=>x.key!=="Escape"?!1:a("uno").hidden?a("invita").hidden?!1:(y(),!0):(W(),
!0);return["uno","invita"].forEach(x=>a(x).addEventListener("click",we=>{we.target===a(x)&&(x==="uno"?W:y)()})),Ve(),{mira:ae,medir:S.medir,cambio:()=>{S.cambio(),Ve()},empieza:()=>{G.clear(),S.empieza()},cuentas:S.cuentas,
privado:S.privado,secreto:Ae,tecla:Ge,dentro:S.dentro,esperan:L,acompanan:()=>!S.privado()&&S.dentro().some(x=>x.aire&&Date.now()-x.habla<6e3),nombres:()=>Hi(S.dentro().filter(x=>x.aire).map(x=>x.nombre)),abierta:()=>!a(
"invita").hidden||!a("uno").hidden,abrir:O,juntos:S,_:()=>Object.assign(S._(),{invitacion:!!S.invitacion(),esperan:L().length})}}var oo={hechos:4e3,oyentes:2e3,minutos:720},Ji=7*864e5;function bs(){let e={programas:new Map,hechos:new Map},a=null,o=()=>a||(a=new Promise((s,j)=>{let E=indexedDB.open("af-diario",1);E.onerror=()=>j(E.error),E.onupgradeneeded=
()=>{["programas","hechos"].forEach(l=>E.result.createObjectStore(l,{keyPath:"clave"}))},E.onsuccess=()=>{let l=E.result;l.onclose=()=>{a=null},l.onversionchange=()=>{l.close(),a=null},s(l)}}).catch(s=>{throw a=null,s})),
w=async(s,j,E)=>{let l=await o();return new Promise((b,c)=>{let u=l.transaction([s],j),T=E(u.objectStore(s));u.oncomplete=()=>b(T&&T.result),u.onabort=u.onerror=()=>c(u.error)})};return{pon:(s,j)=>w(s,"readwrite",E=>E.put(
j)).catch(()=>{e[s].set(j.clave,j)}),quita:(s,j)=>(e[s].delete(j),w(s,"readwrite",E=>E.delete(j)).catch(()=>{})),todos:async s=>{let j=[];try{j=await w(s,"readonly",E=>E.getAll())}catch{}return j.concat([...e[s].values()])}}}
var Zi=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),at=e=>String(e||"").slice(0,160);function Yi(e){let a=bs(),o=null,w=null,s=0,j=0,E=0,l=0,b="",c=!1,u=null,T=()=>Date.
now()-o.empezo;function m(y,L){!o||o.hechos.length>=oo.hechos||o.hechos.push(L?[T(),y,L]:[T(),y])}let G=y=>({clave:y.clave,tipo:y.tipo,titulo:y.titulo,habla:y.habla,empezo:y.empezo,termino:y.termino,hechos:y.hechos,oyentes:y.
oyentes,minutos:Array.from(y.minutos,L=>(L||[0,0,0]).map(te=>Math.min(60,Math.round(te)))),aparato:y.aparato,grabacion:y.grabacion}),S=()=>{o&&(j=Date.now(),o.late=j,a.pon("programas",o))};async function _(y){E=Date.now();
try{return await e.correo("programa",G(y)),y.enviado=y.termino?y.termino:0,y.falla=0,!0}catch(L){return L&&L.motivo==="no"&&(y.falla=(y.falla||0)+1),!1}}function le(y,L){o={clave:Zi(),tipo:L,titulo:at(y.titulo),habla:at(
y.habla),empezo:y.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},w={mic:!0,cancion:"",fondo:"",efecto:"",titulo:o.titulo+
"|"+o.habla,caida:0,fuera:0,pausa:!1},b="",s=Date.now(),l=E=0,m("sale"),e.empieza(),S()}function oe(){let y=o;if(e.cuentas(),ae(Object.assign(e.mira(),{cancion:null,fondo:null,fase:y.tipo==="vivo"?"aire":"graba",pausa:!1})),
m("termina",b?{porque:at(b)}:null),y.termino=Date.now(),o=null,y.late=y.termino,y.termino-y.empezo<3e3){a.quita("programas",y.clave);return}a.pon("programas",y),u={clave:y.clave,ida:_(y).then(L=>(a.pon("programas",y),L))}}
function ae(y){let L=w,te=Date.now(),Ae=y.flujo&&!y.mudo;Ae!==L.mic&&(L.mic=Ae,m("mic",{si:Ae}));let ne=y.cancion,W=ne?(ne.id||"")+"|"+ne.t:"";if(W!==L.cancion&&(L.cancion&&!W&&m("cancion-fin"),L.cancion=W,ne)){let Ne={t:at(
ne.t)};ne.a&&(Ne.a=at(ne.a)),ne.id&&!ne.f&&(Ne.id=String(ne.id).slice(0,40)),ne.s&&(Ne.s=Math.round(ne.s)),m("cancion",Ne)}let qe=y.fondo?y.fondo.n:"";qe!==L.fondo&&(L.fondo=qe,qe?m("fondo",{t:at(qe)}):m("fondo-fin")),y.
efecto!==L.efecto&&(L.efecto=y.efecto,m("voz",y.efecto?{t:at(y.efecto)}:{}));let Fe=at(y.titulo)+"|"+at(y.habla);if(Fe!==L.titulo&&(L.titulo=Fe,o.titulo=at(y.titulo),o.habla=at(y.habla),m("titulo",{t:o.titulo,h:o.habla})),
y.fase==="volviendo"&&!L.caida)L.caida=te,L.cedio=y.cedida,m(y.cedida?"cede":"corte");else if(y.fase==="aire"&&L.caida){let Ne=Math.round((te-L.caida)/1e3);L.caida=0,L.cedio?m("retoma"):m("vuelve",{s:Ne})}y.fuera&&!L.fuera?
(L.fuera=te,m("fuera")):!y.fuera&&L.fuera&&(m("dentro",{s:Math.round((te-L.fuera)/1e3)}),L.fuera=0),y.pausa!==L.pausa&&(L.pausa=y.pausa,m(y.pausa?"pausa":"sigue"))}function R(){let y=Date.now(),L=e.mira(),te=L.fase==="ai\
re"||L.fase==="volviendo";if(!o)if(L.fase==="aire"||L.fase==="graba")le(L,L.fase==="graba"?"grabado":"vivo");else return;if(o.tipo==="vivo"?!te:L.fase!=="graba"){oe();return}ae(L);let Ae=Math.min(3e3,y-s)/1e3,ne=Math.floor(
T()/6e4);if(s=y,ne>=0&&ne<oo.minutos&&!L.pausa&&L.fase!=="volviendo"){let qe=o.minutos[ne]||(o.minutos[ne]=[0,0,0]);L.habla1&&(qe[0]+=Ae),L.suena&&(qe[1]+=Ae),L.ellos&&(qe[2]+=Ae)}let W=o.oyentes[o.oyentes.length-1];o.tipo===
"vivo"&&L.oyentes!=null&&y-l>(W&&W[1]!==L.oyentes?3e3:3e4)&&o.oyentes.length<oo.oyentes&&(l=y,o.oyentes.push([T(),L.oyentes])),y-j>5e3&&S(),y-E>(E?6e4:4e3)&&T()>4e3&&_(o)}let Z=0;function q(y,L,te){a.pon("hechos",{clave:Zi(),
cuando:Date.now(),que:y,texto:at(L),datos:te||{}}),clearTimeout(Z),Z=setTimeout(O,2500)}async function O(){if(!c){c=!0;try{let y=await a.todos("hechos");for(let L=0;L<y.length;L+=100){let te=y.slice(L,L+100);try{await e.
correo("hechos",{hechos:te})}catch(Ae){if(!Ae||Ae.motivo!=="no"||Date.now()-te[0].cuando<Ji)break}for(let Ae of te)await a.quita("hechos",Ae.clave)}for(let L of await a.todos("programas")){if(o&&L.clave===o.clave)continue;
if(!L.termino){if(Date.now()-L.late<12e4)continue;if(L.termino=L.late,L.hechos.push([L.termino-L.empezo,"termina",{porque:"Se cerró la página"}]),L.termino-L.empezo<3e3){await a.quita("programas",L.clave);continue}await a.
pon("programas",L)}if(L.enviado){Date.now()-L.termino>Ji&&await a.quita("programas",L.clave);continue}if(L.falla>4)continue;let te=await _(L);if(await a.pon("programas",L),!te)break}}finally{c=!1}}}return setTimeout(O,15e3),
setInterval(O,5*6e4),window.addEventListener("online",()=>setTimeout(O,4e3)),window.addEventListener("pagehide",S),{tic:R,anota:m,hizo:q,async reporte(){R();let y=u;return y&&await Promise.race([y.ida,new Promise(L=>setTimeout(
L,7e3))])?y.clave:""},porque:y=>{b=y},clave:()=>o?o.clave:"",async guardada({creada:y,id:L,s:te}){let Ae=(await a.todos("programas")).filter(ne=>ne.tipo==="grabado"&&Math.abs(ne.empezo-y)<2e4).sort((ne,W)=>Math.abs(ne.empezo-
y)-Math.abs(W.empezo-y))[0];Ae&&(Ae.grabacion={id:L,s:Math.round(te)},await _(Ae),await a.pon("programas",Ae))},_:()=>({programa:o&&G(o),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:O})}}var hs="11_Musica_subida",vs=15,gs=["lun","mar","mié","jue","vie","sáb","dom"],ys=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,io=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap=\
"round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,En={salta:io('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'),sube:io('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'),ve:io('<path d="M9 5l7 7\
-7 7"/>')},Ki=e=>`
    <section class="cb-emi" id="cb-p-radio" aria-label="La radio">
      <div id="cb-emi-dice" role="status"></div>
      <div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-va">
        <h2>Suena en la radio<span id="cb-emi-n" hidden></span></h2>
        <p class="cb-emi-s"><b id="cb-emi-t"></b><small id="cb-emi-a"></small></p>
        <i class="cb-progreso" aria-hidden="true"><b id="cb-emi-pr"></b></i><p class="cb-emi-r"><small id="cb-emi-r1"></small><small id="cb-emi-r2"></small></p>
        <p class="cb-nota" id="cb-emi-vivo" hidden></p>
        <div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-salta">${En.salta}Saltar esta</button><button type="button" class="cb-fuerte" id="cb-emi-pon">${e.lupa}Poner otra</button></div>
      </div>
      <div class="cb-tarjeta cb-emi-viene"><h2>Lo que viene</h2><ul id="cb-emi-cola"></ul><button type="button" class="cb-enlace" id="cb-emi-ya">Ver lo que ya sonó</button></div>
      </div><div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-pro"><h2>Programación</h2><div class="cb-fichas" id="cb-emi-dias" role="group" aria-label="Qué día"></div><ul id="cb-emi-prog"></ul><p class="cb-nota" id="cb-emi-resto"></p></div>
      <div class="cb-tarjeta cb-emi-lis"><h2>Tus listas de música</h2><ul id="cb-emi-l"></ul><div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-nueva">${e.mas}Crear una lista</button><button type="but\
ton" class="cb-suave" id="cb-emi-sube">${En.sube}Subir música</button></div>
        <button type="button" class="cb-enlace" id="cb-emi-reinicia">¿La radio no suena?</button></div>
      </div>
      <input type="file" id="cb-emi-file" accept="audio/*,.mp3,.m4a,.ogg,.opus,.flac,.wav" multiple hidden>
    </section>`,er=e=>`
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
  </div></div>`,Xi=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),ro=e=>new Promise(a=>setTimeout(a,e)),ht=e=>e===1?"1 canción":e+" canciones",ws=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let o=Math.floor(Math.random()*(a+1));[e[a],e[o]]=[e[o],e[a]]}return e};function ar(e){let{$:a,I:o,hoja:w,cerrarHoja:s,tapar:j,atras:E,pide:l,limpiarTitulo:b}=e,c=(d,P)=>{d.textContent!==P&&(d.textContent=P)},u=(d,P,Q)=>{
let K=document.createElement(d);return P&&(K.className=P),Q!=null&&(K.textContent=Q),d==="button"&&(K.type="button"),K},T=(d,P,Q)=>{let K=u("button",Q||"cb-suave",d);return K.onclick=P,K},m="nada",G=[],S=[],_=null,le=!1,
oe=0,ae=null,R=0,Z=0,q=!1,O=d=>{let P=b(d&&(d.title||d.text)||""),Q=b(d&&d.artist||"");return{t:P||Q||"Sin nombre",a:P?Q:""}},y=d=>Object.assign(O(d.song),{id:(/queue\/(\d+)/.exec(d.links&&d.links.self||"")||[])[1],va:!!d.
sent_to_autodj,s:Number(d.duration)||0,en:Number(d.played_at)||0,de:d.playlist||"",pedida:!!d.is_request}),L=d=>String(d.description||"").startsWith(kt),te=()=>S.filter(d=>!L(d)&&d.source!=="remote_url");async function Ae(d){
if(m==="cargando")return;let P=m;m!=="lista"&&(m="cargando",fa());try{let[Q,K,Ee]=await Promise.all([l("queue"),d||!S.length?l("playlists"):null,l("status").catch(()=>null)]);G=$a(Q).map(y),K&&(S=$a(K)),le=!!Ee&&Ee.backendRunning===
!1,m="lista",Z=Date.now()}catch(Q){m=Q.cerrada?"cerrada":P==="lista"?"lista":"error"}fa()}async function ne(d){return _&&!d||(_=$a(await l("files")).filter(P=>P.id&&P.path).map(P=>{let Q=O(P);return{id:P.id,path:P.path,t:Q.
t,a:Q.a,s:Number(P.length)||0,l:(P.playlists||[]).map(K=>K.id),deCarpeta:(P.playlists||[]).filter(K=>K.folder).map(K=>K.id),q:Xi([P.title,P.artist,P.album].join(" "))}}).sort((P,Q)=>P.t.localeCompare(Q.t,"es"))),_}let W=(d,P)=>(ve()&&
!h?D:h?v:Ne)(d,P);async function qe(d){if(q)return!1;q=!0;let P=!1;fa();try{let Q=await d();P=!0,Q&&W(Q)}catch(Q){Q.cerrada?(e.entrar(),W("Entra al panel de la radio y vuelve a intentar.",!0)):W(Q.mia?Q.message:navigator.
onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return q=!1,await Ae(!0),setTimeout(()=>{ue()||Ae()},9e3),P}let Fe=d=>Object.assign(new Error(d),{mia:!0});function Ne(d,P){
if(window.innerWidth<900||!e.seVe()){e.contarle(d,!P);return}ae={t:d,mal:P},clearTimeout(R),R=setTimeout(()=>{ae=null,fa()},12e3),fa()}let ia=async d=>{let P=await l("files/batch",{method:"PUT",json:d});if(P&&P.success===
!1)throw new Error((P.errors||[]).join(" "));return P},Oe=()=>{let d=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":d&&d.live&&d.live.is_live?d.live.streamer_name||"otra persona":""},De=()=>{let d=e.np();
return d&&d.now_playing?Object.assign(O(d.now_playing.song),{de:d.now_playing.playlist||"",en:d.now_playing.played_at||0,s:d.now_playing.duration||0}):null},Ve=()=>{let d=G.find(Q=>Q.va),P=De();return d?"«"+d.t+"»":P&&
!Oe()?"«"+P.t+"»":""};function ie(d){return qe(async()=>{let P=Oe();return await ia({do:"queue",files:[d.path]}),e.hizo("cola","Puso «"+d.t+"» para que siguiera en la radio",{t:d.t}),P==="yo"?"«"+d.t+"» suena cuando\
 termines tu programa.":P?"«"+d.t+"» suena cuando termine el programa en vivo.":"«"+d.t+"» suena después de "+(Ve()||"la que está sonando")+"."})}function Pe(d){let P=De();w("¿Ponerla ya?","<p></p>",[["No",s],["Sí\
, ponerla ya",()=>{s(),qe(async()=>(await ia({do:"immediate",files:[d.path]}),e.hizo("puso","Puso «"+d.t+"» en la radio al momento",{t:d.t}),"«"+d.t+"» entra en unos segundos."))},"fuerte"]]),a("hoja-c").firstChild.textContent=
(P?"Se corta «"+P.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+d.t+"»."}function Me(){let d=De();w("¿Saltar esta canción?","<p></p>",[["Dejarla",s],["Sí, saltarla",()=>{
s(),qe(async()=>(await l("backend/skip",{method:"POST"}),e.hizo("salto",d?"Saltó «"+d.t+"»":"Saltó la canción que sonaba",d?{t:d.t}:{}),"Listo: en unos segundos empieza la que sigue."))},"fuerte"]]),a("hoja-c").firstChild.
textContent="Se corta"+(d?" «"+d.t+"»":"")+" para todos los oyentes y empieza "+(G[0]?"«"+G[0].t+"».":"la que sigue.")}let ra=d=>qe(async()=>(await l("queue/"+d.id,{method:"DELETE"}),e.hizo("quito","Quitó «"+d.t+"»\
 de lo que venía en la radio",{t:d.t}),"«"+d.t+"» ya no viene.")),Xe=(d,P)=>qe(async()=>{let Q=(await ne()).filter(Re=>Re.l.includes(d.id));if(!Q.length)throw Fe("Esa lista todavía no tiene canciones.");let K=d.order===
"sequential"?Q.slice().sort((Re,Te)=>Re.path.localeCompare(Te.path)):ws(Q),Ee=[],Ie=0;if(d.order==="sequential"){let Re=$a(await l("playlist/"+d.id+"/queue").catch(()=>[])).map(Te=>Q.find(Ye=>Ye.id===(Te.id||Te.media&&Te.
media.id))).filter(Boolean);Re.length&&(K=Re)}for(let Re of K){if(Ee.length>=vs||Ie>=P*60)break;Ee.length&&Ie+Re.s>P*60+420||(Ee.push(Re),Ie+=Re.s)}await ia({do:"queue",files:Ee.map(Re=>Re.path).reverse()}),e.hizo("cola",
"Puso «"+d.name+"» por "+Mt(Ie)+" en la radio",{lista:d.name,n:Ee.length});let Be=Oe();return"«"+d.name+"» suena "+Mt(Ie)+" ("+ht(Ee.length)+"), "+(Be?"cuando termine el programa en vivo.":"después de "+(Ve()||"la q\
ue está sonando")+".")}),se=d=>Rt(d%100===59?(d+41)%2400:d),Ue=d=>Ot(Math.floor(d/60)%24,d%60),$e=d=>{let P=(d.days||[]).map(Number).sort(),Q=P.join("");return(!P.length||P.length===7?"todos los días":Q==="12345"?"de l\
unes a viernes":Q==="67"?"sábados y domingos":Ya(P.map(K=>(P.length>2?gs:ot)[K-1])))+", "+Rt(d.start_time)+" a "+se(d.end_time)},Ge=d=>{let P=d.schedule_items||[],Q={once_per_x_songs:"cada "+ht(d.play_per_songs||0),once_per_x_minutes:"\
cada "+d.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[d.type];return[Q,P.length?$e(P[0])+(P.length>1?" y "+(P.length-1)+" más":""):Q?"":"todo el día"].filter(Boolean).join(" · ")};function x(d,P){let Q=d.
filter(Be=>Be.is_enabled&&!Be.is_jingle&&Number(Be.num_songs)&&/^(default|once_per_hour)$/.test(Be.type||"default")),K=[];if(Q.some(Be=>(Be.type||"default")==="default"&&!(Be.schedule_items||[]).length))return[];Q.forEach(
Be=>(Be.schedule_items||[]).forEach(Re=>{let Te=bt(Re.start_time),Ye=bt(Re.end_time);wt(Re,P)&&K.push(Ye>Te?[Te,Ye+1]:[Te,1440]),Ye<=Te&&wt(Re,P-1)&&K.push([0,Ye+1])}));let Ee=[],Ie=0;return K.sort((Be,Re)=>Be[0]-Re[0]).
forEach(([Be,Re])=>{Be-Ie>3&&Ee.push([Ie,Be]),Ie=Math.max(Ie,Re)}),1440-Ie>3&&Ee.push([Ie,1440]),Ee}let we=d=>d.some(([P,Q])=>Q-P>1435)?"en todo el día":Ya(d.slice(0,4).map(([P,Q])=>"de "+Ue(P)+" a "+Ue(Q)));function _e(d,P,Q){
let K=yt(Va(e.zona()).d),Ee=S.filter(Be=>Be!==d||P).map(Be=>Be===d?{...d,...P}:Be),Ie=[];for(let Be=0;Be<8&&!Ie.length;Be++){let Re=x(S,K+Be);Ie=x(Ee,K+Be).filter(([Te,Ye])=>!Re.some(([na,ke])=>na<=Te&&ke>=Ye))}return Ie.
length?new Promise(Be=>{w("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{s(),Be(Q())}],["Dejarla como está",()=>{s(),Be(!1)},"fuerte"]]),a("hoja-c").firstChild.textContent=Za("Con ese cambio no sue\
na nada "+we(Ie))}):Q()}let Qe=(d,P)=>{let Q=()=>qe(async()=>(await l("playlist/"+d.id,{method:"PUT",json:{is_enabled:P}}),e.hizo("lista",(P?"Encendió":"Apagó")+" la lista «"+d.name+"»",{lista:d.name,si:P}),P?"«"+d.
name+"» ya entra en la radio.":"«"+d.name+"» ya no suena."));if(P&&!Number(d.num_songs)){W("Primero agrégale canciones.",!0);return}P?Q():_e(d,{is_enabled:!1},Q)},F=d=>{let P=u("button","cb-emi-sw");return P.setAttribute(
"role","switch"),P.setAttribute("aria-checked",String(!!d.is_enabled)),P.setAttribute("aria-label","«"+d.name+"» encendida"),P.append(u("i")),P.disabled=q,P.onclick=()=>Qe(d,!d.is_enabled),P},pe=0,fe=null,Le=60,ve=()=>!a(
"el").hidden,r=()=>S.find(d=>d.id===pe);function D(d,P){let Q=a("el-dice");c(Q,d),Q.dataset.tono=P?"mal":"bien"}function U(d){pe=d,fe=null,Le=60,D(""),a("el").hidden=!1,j(!0),E.abrir(g),a("el-c").scrollTop=0,ze(),a("el-x").
focus({preventScroll:!0}),ne().then(ze,()=>{})}function g(){a("el").hidden||(a("el").hidden=!0,pe=0,re(),j(!1),E.cerrar(g),fa())}let ce=(d,P,Q)=>_e(d,{schedule_items:P},()=>qe(async()=>{let K={schedule_items:P.map(Ie=>({
...Ie,start_date:Ie.start_date||null,end_date:Ie.end_date||null,days:(Ie.days||[]).map(Number)}))};if(P.length||(K.backend_options=(d.backend_options||[]).filter(Ie=>Ie!=="interrupt")),await l("playlist/"+d.id,{method:"P\
UT",json:K}),((await l("playlist/"+d.id)).schedule_items||[]).length!==P.length)throw Fe("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Cambió las horas de «"+d.name+"»: "+(P.length?Ya(P.
map($e)):"todo el día"),{lista:d.name}),Q}));async function ye(d,P,Q){let K=new Map;P.filter(Ee=>!Ee.deCarpeta.includes(d.id)).forEach(Ee=>{let Ie=Ee.l.filter(Re=>Re!==d.id&&!Ee.deCarpeta.includes(Re)).concat(Q?[d.id]:[]),
Be=Ie.sort().join();K.has(Be)||K.set(Be,{q:Ie,f:[]}),K.get(Be).f.push(Ee)});for(let{q:Ee,f:Ie}of K.values())await ia({do:"playlist",files:Ie.map(Be=>Be.path),playlists:Ee}),Ie.forEach(Be=>{Be.l=Ee.concat(Be.deCarpeta.filter(
Re=>!Ee.includes(Re)))})}function ze(){let d=r();if(!d||a("el").hidden){!d&&ve()&&g();return}let P=a("el-c"),Q=P.scrollTop,K=d.schedule_items||[];c(a("el-t"),d.name),P.textContent="";let Ee=u("p","cb-el-a");Ee.append(u("\
span","",d.is_enabled?"Encendida: entra en la radio":"Apagada: no suena"),F(d)),P.append(Ee);let Ie=u("div","cb-el-s");Ie.append(u("h3","","Ponerla ahora por un rato"));let Be=u("div","cb-dos");[[30,"Media hora"],[60,"Un\
a hora"]].forEach(([ge,xe])=>{let je=T(xe,()=>Xe(d,ge));je.disabled=q||!Number(d.num_songs),Be.append(je)}),Ie.append(Be),d.is_jingle||P.append(Ie);let Re=u("div","cb-el-s");if(Re.append(u("h3","","Cuándo suena")),d.type!==
"default")Re.append(u("p","cb-nota",Za("Suena "+Ge(d))));else{let ge=u("div","cb-tres cb-dos-t");if([["Todo el día",()=>{K.length?w("¿Que suene todo el día?","<p>Se le quitan sus horas y entra en la mezcla de siempre.\
</p>",[["No",s],["Sí",()=>{s(),fe=null,ce(d,[],"Ahora suena todo el día.")},"fuerte"]]):(fe=null,ze())},!K.length&&!fe],["A ciertas horas",()=>{K.length||(fe=fe||Ke(),ze())},!!K.length||!!fe]].forEach(([xe,je,aa])=>{let ma=T(
xe,je,"");ma.setAttribute("aria-pressed",String(aa)),ge.append(ma)}),Re.append(ge),K.length){let xe=u("ul","cb-el-h");K.forEach((je,aa)=>{let ma=u("li"),ga=u("button","cb-redondo");ga.innerHTML=o.quitar,ga.setAttribute("\
aria-label","Quitar "+$e(je)),ga.disabled=q,ga.onclick=()=>{K.length===1?w("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes apagarla.</p>",[["Dejarla",s],["Que suene todo el día",()=>{s(),
ce(d,[],"Ahora suena todo el día.")}]]):ce(d,K.filter((Ha,qa)=>qa!==aa),"Listo: ya no suena a esa hora.")};let Sa=$e(je);ma.append(u("span","",Sa.charAt(0).toUpperCase()+Sa.slice(1)),ga),xe.append(ma)}),Re.append(xe)}fe?
Re.append(ta(d,K)):K.length&&Re.append(T("Agregar otras horas",()=>{fe=Ke(),ze()}))}P.append(Re);let Te=_?_.filter(ge=>ge.l.includes(d.id)):null,Ye=u("div","cb-el-s");Ye.append(u("h3","","Canciones"+(Te?" ("+Te.length+")":
"")));let na=u("div","cb-dos"),ke=T("",()=>t(d)),la=T("",()=>de(d.id));ke.innerHTML=o.mas+"Agregar",la.innerHTML=En.sube+"Subir de mi equipo",na.append(ke,la),Ye.append(na);let ca=u("ul","cb-el-m");Te?Te.length?Te.slice(
0,Le).forEach(ge=>{let xe=u("button","cb-redondo");xe.innerHTML=o.quitar,xe.setAttribute("aria-label","Quitar «"+ge.t+"» de la lista"),xe.disabled=q||ge.deCarpeta.includes(d.id),xe.onclick=()=>qe(async()=>(await ye(d,[
ge],!1),e.hizo("quito","Quitó «"+ge.t+"» de la lista «"+d.name+"»",{t:ge.t,lista:d.name}),"«"+ge.t+"» ya no está en esta lista. Sigue guardada en la radio.")),ca.append(A(ge,xe))}):ca.append(u("li","cb-vacio","To\
davía no tiene canciones.")):ca.append(u("li","cb-vacio","Trayendo sus canciones…")),Ye.append(ca),Te&&Te.length>Le&&Ye.append(T("Ver más",()=>{Le+=100,ze()})),P.append(Ye);let p=u("p","cb-el-f"),k=T("Cambiar el nomb\
re",()=>i(d),"cb-enlace"),J=T("Borrar la lista",()=>me(d),"cb-enlace");p.append(k,J),P.append(p),P.scrollTop=Q}let Ke=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});function ta(d,P){let Q=u("div","cb-el-n"),K=u("div","cb\
-dias");K.setAttribute("role","group"),K.setAttribute("aria-label","Qué días"),ot.forEach((la,ca)=>{let p=T(la.slice(0,2).replace(/^./,k=>k.toUpperCase()),()=>{fe.d=fe.d.includes(ca+1)?fe.d.filter(k=>k!==ca+1):fe.d.concat(
[ca+1]),p.setAttribute("aria-pressed",String(fe.d.includes(ca+1))),ke()},"");p.setAttribute("aria-pressed",String(fe.d.includes(ca+1))),p.setAttribute("aria-label",la),K.append(p)});let Ee=u("div","cb-dos"),Ie=(la,ca)=>{
let p=u("label","",la),k=u("input");return k.type="time",k.value=fe[ca],k.oninput=k.onchange=()=>{fe[ca]=k.value,ke()},p.append(k),p};Ee.append(Ie("Empieza","de"),Ie("Termina","a"));let Be=la=>{let[ca,p]=String(la||"").split(
":").map(Number);return isNaN(ca)||isNaN(p)?null:ca*100+p},Re=()=>({start_time:Be(fe.de),end_time:Be(fe.a),start_date:null,end_date:null,days:fe.d.length===7?[]:fe.d.slice().sort()}),Te=u("p","cb-frase"),Ye=u("div","cb-d\
os"),na=T("Guardar",()=>{let la=Re();ce(d,P.concat([la]),Za("Listo: suena "+$e(la))).then(ca=>{ca&&(fe=null,ze())})},"cb-fuerte"),ke=()=>{let la=Re(),ca=fe.d.length?la.start_time==null||la.end_time==null?"Elige las dos h\
oras.":la.start_time===la.end_time?"Empieza y termina a la misma hora.":"":"Elige al menos un día.";c(Te,ca||Za("Suena "+$e(la)+(la.end_time<la.start_time?" del día siguiente":""))+" Si a esa hora ya suena otra, se tur\
nan."),Te.dataset.tono=ca?"ojo":"",na.disabled=q||!!ca};return Ye.append(T("Cancelar",()=>{fe=null,ze()}),na),Q.append(K,Ee,Te,Ye),ke(),Q}function da(d,P,Q){w(d,'<label>Nombre<input id="cb-nuevo" type="text" maxlength="8\
0" autocomplete="off"></label>',[["Cancelar",s],["Guardar",()=>{let Ee=a("nuevo").value.trim();Ee&&(s(),Q(Ee))},"fuerte"]]);let K=a("nuevo");K.value=P,K.focus({preventScroll:!0})}let i=d=>da("Cambiar el nombre",d.name,P=>qe(
async()=>(await l("playlist/"+d.id,{method:"PUT",json:{name:P}}),e.hizo("lista","La lista «"+d.name+"» ahora se llama «"+P+"»",{lista:P}),"Ahora se llama «"+P+"»."))),V=()=>da("Crear una lista","",d=>qe(async()=>{let P=await l(
"playlists",{method:"POST",json:{name:d,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!0,backend_options:[],
schedule_items:[]}});e.hizo("lista","Creó la lista «"+d+"»",{lista:d}),await Ae(!0);let Q=S.find(K=>P&&K.id===P.id)||S.filter(K=>K.name===d).pop();return Q&&U(Q.id),"«"+d+"» está creada y apagada. Agrégale canciones \
y enciéndela."})),me=d=>{w("¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, borrarla",()=>{s(),_e(d,null,()=>qe(async()=>(await l("playlist/"+
d.id,{method:"DELETE"}),e.hizo("borro","Borró la lista «"+d.name+"»",{lista:d.name}),_=null,g(),"La lista «"+d.name+"» se borró.")))}],["No borrarla",s,"fuerte"]]),a("hoja-c").firstChild.textContent="Se borra «"+d.
name+"»"+(Number(d.num_songs)?", con "+ht(Number(d.num_songs)):"")+" y sus horas."},h=!1,z=0,I="",ee=0,Y=new Set,Ce=80;function v(d,P){let Q=a("eb-dice");c(Q,d),Q.dataset.tono=P?"mal":"bien"}function t(d){h=!0,z=d?d.id:
0,I="",ee=0,Y.clear(),Ce=80,a("eb-q").value="",c(a("eb-t"),d?"Agregar a «"+d.name+"»":"Poner otra"),v(""),a("eb").hidden=!1,j(!0),E.abrir(f),M(),a("eb-l").scrollTop=0,(e.movil?a("eb-x"):a("eb-q")).focus({preventScroll:!0}),
ne(!d).then(M,P=>{P.cerrada?(f(),e.entrar()):v("No se pudieron traer las canciones. Revisa el internet.",!0)})}function f(){a("eb").hidden||(a("eb").hidden=!0,h=!1,re(),j(!1),E.cerrar(f))}function A(d,...P){let Q=u("li"),
K=u("button","cb-redondo cb-oir"),Ee=B&&B.id===d.id,Ie=u("span","cb-emi-c");return K.innerHTML=Ee?o.pausa:o.play,Ee&&K.classList.add("on"),K.setAttribute("aria-label",(Ee?"Parar «":"Oír solo tú «")+d.t+"»"),K.onclick=
()=>$(d),Ie.append(u("b","",d.t),u("small","",[d.a,Dt(d.s)].filter(Boolean).join(" · "))),Q.append(K,Ie,...P),Q}function M(){if(!h)return;let d=a("eb-l"),P=a("eb-g"),Q=d.scrollTop;if(P.textContent=d.textContent="",!_){d.
append(u("li","cb-vacio","Trayendo las canciones de la radio…"));return}let K=S.find(Te=>Te.id===z),Ee=Te=>_.filter(Ye=>Ye.l.includes(Te)).length;[["","Todas",_.length]].concat(te().filter(Te=>Te.id!==z).map(Te=>[Te.id,
Te.name,Ee(Te.id)]).filter(Te=>Te[2])).forEach(([Te,Ye,na])=>{let ke=T(Ye+" "+na,()=>{I=Te,Ce=80,d.scrollTop=0,M()},"");ke.setAttribute("aria-pressed",String(I===Te)),P.append(ke)});let Ie=Xi(a("eb-q").value).split(/\s+/).
filter(Boolean),Be=_.filter(Te=>(!I||Te.l.includes(I))&&Ie.every(Ye=>Te.q.includes(Ye)));if(Be.slice(0,Ce).forEach(Te=>{if(K){let ca=Te.l.includes(K.id),p=Y.has(Te.id),k=u("button","cb-redondo cb-emi-mar");k.innerHTML=ca||
p?o.bien:o.mas,k.disabled=ca,k.setAttribute("aria-pressed",String(ca||p)),k.setAttribute("aria-label",ca?"Ya está en la lista":(p?"Quitar":"Agregar")+" «"+Te.t+"»"),k.onclick=()=>{p?Y.delete(Te.id):Y.add(Te.id),M()},d.
append(A(Te,k));return}let Ye=ee===Te.id,na=A(Te),ke=na.children[1],la=T("",()=>{ee=Ye?0:Te.id,M()},"cb-emi-c");if(la.append(...ke.childNodes),la.setAttribute("aria-expanded",String(Ye)),ke.replaceWith(la),d.append(na),Ye){
let ca=u("div","cb-emi-o"),p=T("Que siga",()=>ie(Te),"cb-fuerte"),k=T("Ponerla ya",()=>Pe(Te));p.disabled=k.disabled=q,ca.append(p),Oe()||ca.append(k),na.append(ca),na.dataset.elegida="true"}}),Be.length>Ce){let Te=u("li");
Te.append(T("Ver más",()=>{Ce+=100,M()})),d.append(Te)}Be.length||d.append(u("li","cb-vacio","No hay ninguna con ese nombre.")),d.scrollTop=Q;let Re=Y.size;c(a("eb-ok"),K&&Re?"Agregar "+Re:"Listo"),K?v(Re?"":"Toca el + \
de las que quieras."):a("eb-dice").textContent||v("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{Ce=80,a("eb-l").scrollTop=0,M()},a("eb-x").onclick=f,a("eb-ok").onclick=()=>{let d=S.find(Q=>Q.id===z),P=[...Y].
map(Q=>_.find(K=>K.id===Q)).filter(Boolean);f(),d&&P.length&&qe(async()=>(await ye(d,P,!0),e.hizo("lista","Agregó "+ht(P.length)+" a la lista «"+d.name+"»",{lista:d.name,n:P.length}),P.length===1?"«"+P[0].t+"» ya est\
á en la lista.":"Se agregaron "+ht(P.length)+"."))};let B=null;function re(){let d=B;if(d){B=null,d.a.pause();try{d.g.disconnect()}catch{}d.a.removeAttribute("src"),M(),ze()}}function $(d){let P=B&&B.id===d.id;if(re(),P)
return;let Q=e.motor(),K=new Audio,Ee=Q.createGain();Q.createMediaElementSource(K).connect(Ee),Ee.connect(e.casa()),K.src="/api/station/"+e.CFG.shortcode+"/file/"+d.id+"/play",K.onended=K.onerror=()=>{B&&B.a===K&&re()},B=
{id:d.id,a:K,g:Ee},K.play().catch(()=>{}),M(),ze()}let H=0;function X(d,P){let Q=new Map;return d&&P.filter(K=>K.l.includes(d.id)).forEach(K=>{let Ee=K.path.split("/").slice(0,-1).join("/");Ee&&Q.set(Ee,(Q.get(Ee)||0)+1)}),
[...Q].sort((K,Ee)=>Ee[1]-K[1]).map(K=>K[0])[0]||hs}function de(d){H=d||0,a("emi-file").value="",a("emi-file").click()}let Se=()=>{let d=te().filter(K=>!K.is_jingle);w("Subir música",'<p>Elige a qué lista va. Puedes sub\
ir varias a la vez.</p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",s],["Elegir las canciones",()=>{let K=Number(a("aqui").value)||0;s(),de(K)},"fuerte"]]);let P=a("aqui");d.forEach(K=>{let Ee=u("opti\
on","",K.name);Ee.value=K.id,P.append(Ee)});let Q=u("option","","Ninguna por ahora");Q.value=0,P.append(Q)};a("emi-file").onchange=()=>{let d=[...a("emi-file").files],P=d.filter(K=>(/^audio\//.test(K.type)||ys.test(K.name))&&
K.size<314572800),Q=S.find(K=>K.id===H);if(d.length){if(!P.length){W("Eso no es música que la radio pueda tocar. Prueba con un MP3.",!0);return}qe(async()=>{let K=X(Q,await ne()),Ee=Object.assign([],{nombres:new Set}),Ie=[];
for(let[Re,Te]of P.entries()){let Ye=P.length>1?" ("+(Re+1)+" de "+P.length+")":"",na=Te.name.lastIndexOf("."),ke=Te.name.slice(0,na).normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",la=Te.name.
slice(na).toLowerCase(),ca="Subiendo «"+ke.slice(0,60)+"»"+Ye,p=Wt(ke)+la;for(let k=2;_.some(J=>J.path===K+"/"+p)||Ee.nombres.has(p);k++)p=Wt(ke)+"-"+k+la;Ee.nombres.add(p),W(ca+"…");try{await e.enviar(Te,K,p,(xe,je)=>W(
je||ca+"… "+Math.round(xe*100)+" %"));let k=null;for(let xe=0;xe<6&&!k;xe++)xe&&await ro(700*xe),k=await e.buscar(K,p);if(!k)throw new Error("no aparece");let J=String(k.media.title||""),ge=ke.split(/\s+[-–]\s+/);(!J||
Wt(J.replace(/\.\w{2,5}$/,""))===p.slice(0,-la.length))&&await l("file/"+k.media.id,{method:"PUT",json:ge.length>1?{title:ge.slice(1).join(" - "),artist:ge[0]}:{title:ke}}).catch(()=>{}),Ee.push(k.media.id)}catch(k){if(k.
cerrada)throw k;Ie.push(Te.name)}}if(!Ee.length)throw Fe("No se pudo subir. Revisa el internet e intenta otra vez.");let Be=(await ne(!0)).filter(Re=>Ee.includes(Re.id));return Q&&await ye(Q,Be,!0),e.mesa().refrescar(),e.
hizo("subio","Subió "+ht(Ee.length)+(Q?" a la lista «"+Q.name+"»":""),{n:Ee.length,lista:Q?Q.name:""}),(Ee.length===1?"«"+(Be[0]?Be[0].t:"La canción")+"» ya está en la radio":"Ya están en la radio "+ht(Ee.length))+
(Q?", en «"+Q.name+"».":".")+(Ie.length?" No se pudo con "+ht(Ie.length)+".":"")})}};function be(){if(e.yo().fase!=="lista"){w("Estás al aire","<p>Para reiniciar la radio, termina primero tu programa.</p>",[["Entendid\
o",s,"fuerte"]]);return}let d=Oe();w("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 20 segundos y vuelve sola con su programación.</p>"+(d?"<p><b>Ahora mismo hay al\
guien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",s],["Sí, reiniciarla",()=>{s(),qe(async()=>{Ne("Reiniciando la radio…"),await l("restart",{method:"POST"}),e.hizo("reinicio","Reinició la\
 radio"),await ro(4e3);for(let P=0;P<12;P++){let Q=await l("status").catch(()=>null);if(Q&&Q.backendRunning&&Q.frontendRunning)return"La radio ya volvió. Dale unos segundos y debe sonar.";await ro(2500)}throw Fe("La rad\
io todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let ue=()=>!a("el").hidden||!a("eb").hidden,Je=d=>{let P=Va(e.zona(),new Date(d*1e3));return Ot(Math.floor(P.m/60),P.m%60)};function sa(){let d=De(),
P=Oe(),Q=Date.now()/1e3;c(a("emi-t"),P==="yo"?"Tú, en vivo":d?d.t:"Mirando qué suena…"),c(a("emi-a"),P==="yo"?"La programación espera a que termines":d?[d.a,P?"en vivo":d.de?"de «"+d.de+"»":""].filter(Boolean).join(
" · "):"");let K=d&&!P?d.s:0,Ee=K?Math.max(0,Math.min(K,Q-d.en)):0,Ie=a("emi-pr");Ie.parentNode.hidden=!K,Ie.style.transform=`scaleX(${K?Ee/K:0})`,c(a("emi-r1"),K?Dt(Ee):""),c(a("emi-r2"),K?Dt(K):""),a("emi-r1").parentNode.
hidden=!K;let Be=a("emi-vivo");Be.hidden=!P,P&&c(Be,P==="yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu programa, usa «Música».":"Está transmitiendo "+P+". Lo que pongas aquí suena cuando te\
rmine."),a("emi-salta").hidden=!!P;let Re=e.np()&&e.np().listeners&&e.np().listeners.current||0;a("emi-n").hidden=!Re,c(a("emi-n"),Re===1?"1 oyente":Re+" oyentes"),a("emi-salta").disabled=a("emi-pon").disabled=q||m!=="li\
sta"}function fa(){let d=a("emi-dice"),P=a("p-radio");if(P.dataset.e=m==="cargando"&&S.length?"lista":m,d.textContent="",m==="cerrada"){d.append(u("p","cb-aviso","Para administrar la radio, entra una vez al panel en este\
 navegador y vuelve aquí."));let Q=u("a","cb-fuerte","Entrar al panel");Q.href="/login",Q.target="_blank",Q.rel="noopener",d.append(Q,T("Ya entré",()=>{m="nada",Ae(!0)}))}else if(m==="error")d.append(u("p","cb-aviso","\
No se pudo hablar con la radio. Revisa el internet."),T("Intentar otra vez",()=>{m="nada",Ae(!0)}));else if(m==="cargando"&&!S.length)d.append(u("p","cb-aviso","Mirando cómo está la radio…"));else if(ae){let Q=u("p",
"cb-aviso",ae.t);Q.dataset.tono=ae.mal?"mal":"bien",d.append(Q)}else if(le){let Q=u("p","cb-aviso","La radio está apagada: no suena.");Q.dataset.tono="mal",d.append(Q,T("Encenderla",be,"cb-fuerte"))}sa(),(m==="lista"||S.
length)&&(wa(),ya(),ja()),ze(),M()}function wa(){let d=a("emi-cola");if(d.textContent="",!G.length){d.append(u("li","cb-vacio","La radio está eligiendo lo que sigue."));return}let P=Oe();G.forEach(Q=>{let K=u("li"),Ee=u(
"span","cb-emi-c");if(Ee.append(u("b","",Q.t),u("small","",[Q.a,Q.de?"«"+Q.de+"»":Q.pedida?"la pidió un oyente":"la pusiste tú"].filter(Boolean).join(" · "))),K.append(u("time","",Q.va?"Enseguida":Q.en&&!P?Je(Q.en):
"Después"),Ee),!Q.va&&Q.id){let Ie=u("button","cb-redondo");Ie.innerHTML=o.quitar,Ie.disabled=q,Ie.setAttribute("aria-label","Quitar «"+Q.t+"»"),Ie.onclick=()=>ra(Q),K.append(Ie)}d.append(K)})}function ya(){let d=Va(e.
zona()),P=a("emi-dias"),Q=a("emi-prog");if(P.dataset.de!==d.d+oe){P.dataset.de=d.d+oe,P.textContent="";for(let ke=0;ke<7;ke++){let la=st(d.d,ke),ca=T(ke===0?"Hoy":ke===1?"Mañana":ot[Ct(la)-1].replace(/^./,p=>p.toUpperCase()),
()=>{oe=ke,ya()},"");ca.setAttribute("aria-pressed",String(ke===oe)),P.append(ca)}}let K=yt(d.d)+oe,Ee=[];S.filter(ke=>ke.is_enabled&&!ke.is_jingle&&Number(ke.num_songs)).forEach(ke=>(ke.schedule_items||[]).forEach(la=>{
let ca=bt(la.start_time),p=bt(la.end_time);wt(la,K)&&Ee.push({l:ke,p:ca,q:p,x:la}),p<ca&&p>0&&wt(la,K-1)&&Ee.push({l:ke,p:0,q:p,x:la,sigue:!0})})),Ee.sort((ke,la)=>ke.p-la.p||ke.q-la.q),Q.textContent="";let Ie=Ee.length;
if(oe===0)for(let ke=Ee.length-1;ke>=0;ke--)Ee[ke].q>Ee[ke].p&&d.m>=Ee[ke].q+1&&Ee.splice(ke,1);Ee.forEach(({l:ke,p:la,q:ca,x:p,sigue:k})=>{let J=L(ke),ge=oe===0&&d.m>=la&&(d.m<ca||ca<la),xe=T("",()=>J?e.misProgramas():U(
ke.id),"cb-emi-p"),je=u("span","cb-emi-c");je.append(u("b","",ke.name),u("small","",(J?"Tu programa":k?"Sigue desde anoche, hasta las "+se(fn(ca)):"Hasta las "+se(p.end_time))+(ge?" · ahora":""))),xe.append(u("time","",
k?"12:00 a. m.":Rt(p.start_time)),je),xe.insertAdjacentHTML("beforeend",En.ve);let aa=u("li");ge&&(aa.dataset.ya="true"),aa.append(xe),Q.append(aa)}),Ee.length||Q.append(u("li","cb-vacio",Ie?"Hoy ya no queda nada a una h\
ora fija.":"Ese día no hay nada a una hora fija."));let Be=te().filter(ke=>ke.is_enabled&&Number(ke.num_songs)&&!(ke.schedule_items||[]).length),Re=Be.filter(ke=>ke.type==="default"&&!ke.is_jingle).map(ke=>"«"+ke.name+
"»"),Te=Be.filter(ke=>ke.type!=="default"||ke.is_jingle).map(ke=>"«"+ke.name+"» "+Ge(ke)),Ye=x(S,K),na=a("emi-resto");na.dataset.tono=Ye.length?"ojo":"",c(na,[Ye.length?Za("No hay ninguna lista "+we(Ye))+" La radio se\
 queda en silencio.":Re.length?(Ie?"El resto del día ":"Todo el día ")+(Re.length>1?"se mezclan ":"suena ")+Ya(Re)+".":"",Te.length?Za((Ye.length||Re.length?"También ":"Entre canciones ")+(Te.length>1?"suenan ":"suena\
 ")+Ya(Te)):""].filter(Boolean).join(" "))}function ja(){let d=a("emi-l");d.textContent="",te().sort((P,Q)=>Number(Q.is_enabled)-Number(P.is_enabled)||P.name.localeCompare(Q.name,"es")).forEach(P=>{let Q=u("li"),K=T("",()=>U(
P.id),"cb-emi-n"),Ee=Ge(P);K.append(u("b","",P.name),u("small","",[ht(Number(P.num_songs)||0),P.total_length?Mt(P.total_length):"",P.is_enabled?Ee:"apagada"].filter(Boolean).join(" · "))),Q.dataset.si=String(!!P.is_enabled),
Q.append(K,F(P)),d.append(Q)})}a("emi-salta").onclick=Me,a("emi-pon").onclick=()=>t(),a("emi-nueva").onclick=V,a("emi-sube").onclick=Se,a("emi-reinicia").onclick=be,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=
a("el-ok").onclick=g,["el","eb"].forEach(d=>a(d).addEventListener("click",P=>{P.target===a(d)&&(d==="el"?g:f)()})),setInterval(()=>{document.hidden||!e.seVe()||(sa(),Date.now()-Z>12e3&&m==="lista"&&!q&&!ue()&&(Z=Date.now(),
Ae(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&m==="cerrada"&&e.seVe()&&(m="nada",Ae(!0))});let _a=d=>Math.floor(Date.parse(d)/1e3)||null,Ra=d=>new Date(d*1e3).toISOString();
async function Pa(d,P){if(d==="historial")return $a(await l("history?start="+encodeURIComponent(Ra(Number(P.desde)||0))+"&end="+encodeURIComponent(Ra(Number(P.hasta)||Date.now()/1e3)))).map(Q=>Object.assign(O(Q.song),{cuando:Q.
played_at,dura:Q.duration||0,lista:Q.playlist||"",locutor:Q.streamer||"",antes:Q.listeners_start||0,despues:Q.listeners_end||0}));if(d==="transmisiones"){let[Q,K]=await Promise.all([l("streamers/broadcasts?per_page=300"),
l("files?searchPhrase=10_Programas").catch(()=>[])]),Ee=new Map($a(K).map(Ie=>[String(Ie.path).split("/").pop(),Ie]));return $a(Q).map(Ie=>{let Be=_a(Ie.timestampStart),Re=Ie.recording&&Ee.get(Ie.recording.path.split("/").
pop()),Te=Re&&!/^stream[\s_]+\d/i.test(Re.title||"")?O(Re):null;return{id:Ie.id,desde:Be,hasta:Ie.timestampEnd?_a(Ie.timestampEnd):null,t:Te?Te.t:"",a:Te?Te.a:"",s:Ie.streamer&&Ie.streamer.display_name||"",archivo:Re?Re.
id:null,programa:null}})}if(d==="oir"&&Number(P.archivo))return e.oirPrograma(Number(P.archivo));throw Object.assign(new Error("no"),{motivo:"no"})}return{abrir:()=>{oe=0,m!=="lista"||Date.now()-Z>4e3?Ae(!0):fa()},trae:Pa,
abierta:ue,tecla:d=>d.key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(g(),!0):(f(),!0),_:()=>({e:m,cola:G,listas:S.map(d=>({id:d.id,n:d.name,si:d.is_enabled,h:(d.schedule_items||[]).length,c:d.num_songs,o:d.backend_options})),
todas:_?_.length:0,aviso:ae,ocupado:q,una:pe})}}var Bt="audio/webm;codecs=opus",tr=[1e3,2e3,4e3,8e3,15e3],Es=600*1e3,nr=1600,Ss=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,pa={mic:'<\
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
V12l3.200 2"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},or=e=>{
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),o=Math.floor(e/60)%60,w=e%60;return(a?a+":":"")+String(o).padStart(2,"0")+":"+String(w).padStart(2,"0")},As=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
round(e/1048576))+" MB",Ts=(e,a)=>`
<div id="cb" data-fase="lista" data-vista="mic" data-para="vivo">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${a.shortcode}" aria-label="Volver a la radio">${pa.atras}</a>
    <nav class="cb-espacios" aria-label="Espacios"><button type="button" data-espacio="mic" aria-current="page">Cabina</button><button type="button" data-espacio="radio">La radio</button><button type="button" data-espaci\
o="reportes">Reportes</button></nav>
    <div class="cb-marca">${e}<h1>Cabina</h1><span class="cb-vivito" aria-hidden="true"><i></i><b id="cb-vivito"></b></span></div>
    <span class="cb-hora" id="cb-hora"></span>
    <button class="cb-pastilla" type="button" data-hoja="ayuda" aria-label="Ayuda"><span>Ayuda</span><b>?</b></button>
  </header>
  <div class="cb-cuerpo">
    <div class="cb-izq">
    <section class="cb-frente" aria-label="Estado y micrófono">${Ai(pa)}
      <div class="cb-estado">
        <p class="cb-luz" role="status"><i></i><b id="cb-luz">Fuera del aire</b></p>
        <p class="cb-reloj" id="cb-reloj" hidden>00:00</p>
        <p class="cb-suena" id="cb-suena">Buscando la emisora…</p>
        <p class="cb-datos"><span id="cb-oyentes" hidden></span><span id="cb-senal" hidden></span></p>
      </div>
      <div class="cb-brasa">
        <canvas id="cb-fuego" aria-hidden="true"></canvas>
        <button id="cb-mic" type="button"><span class="cb-i"></span><b>Probar micrófono</b></button>
      </div>
      <p class="cb-dice" id="cb-dice" role="status">Toca el micrófono para probarlo. Esto todavía no sale al aire.</p>
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Fi(pa)}${oi(pa)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${pa.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${pa.atras}</button>
      <div class="cb-a-dos">${$i(pa)}${zo(pa)}</div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${Bn}${Gi}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-otra-on" aria-label="Otra página al aire. Quitar su sonido" hidden>Otra página${pa.quitar}</button><button type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden\
="true"></i><span></span></button></div>${Ti(pa)}${Uo(pa)}
        <div class="cb-mando">${Vn}${Mi}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${pa.mic}Micrófono</button>
          <button type="button" data-ver="musica">${pa.nota}Música</button>
          <button type="button" data-ver="sonidos">${pa.efecto}Sonidos</button>
          <button type="button" data-ver="guion">${pa.hojita}Guion</button>
          <button type="button" data-ver="mensajes" id="cb-ver-mens">${pa.globo}Mensajes<em class="cb-cuantos" hidden></em></button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${pa.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
    <div class="cb-centro">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-centro="musica" aria-pressed="true">${pa.nota}Música</button><button type="button" data-centro="guion" aria-pressed="false">${pa.
hojita}Guion</button></div>
${Ho(pa)}
${ui()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${pa.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${pa.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${Fo(pa)}
${ai(pa)}
${di()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${pa.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${pa.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${pa.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${pa.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>${si}
      </section>
    </div>
    <div class="cb-espacio">${Ki(pa)}
${fi()}
    </div>
  </div>
${$o(pa)}${xo(pa)}${Ci(pa)}${Qi(pa)}${er(pa)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Ms=e=>Ga?`<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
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
    <li>Lo que suene en otra página <b>no sale al aire</b>. Ponte audífonos: así tampoco lo recoge tu micrófono.</li>
    ${/Chrome\//.test(navigator.userAgent)?"<li>¿Quieres que los oyentes oigan un video? En <b>Música</b>, toca <b>Pasar el sonido de otra página</b> y elige la pestaña. Tócalo otra vez para quitarlo.</li>":""}
    <li>No cierres la ventana de la Cabina: eso sí termina la transmisión.</li></ul>`,Cs=(e,a)=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    ${Ga?"<li>En Safari puedes salir de la página mientras grabas: no se detiene. Si otra aplicación usa el sonido, se pone en pausa sola.</li>":a?"<li>Si sales de la página, la grabación se pone en pausa sola.</li>":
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
    ${Ms(a)}
    <h3>Oírte mientras hablas</h3><ul class="cb-lista">
    <li>Conecta tus audífonos y toca <b>Oírme en mis audífonos</b>. Oyes tu voz con la música, al momento y como sale al aire.</li>
    <li>El volumen de ahí solo cambia lo que oyes tú.</li>
    <li>Con cable es mejor: los inalámbricos llegan un poco tarde. Si eso te confunde, apágalo y oye solo la música.</li>
    <li>Si te oyes doble, tu micrófono ya te deja oírte por su cuenta: apaga este.</li></ul>
    <h3>Para que salga bien</h3><ul class="cb-lista">
    <li>Usa audífonos y no dejes la radio sonando cerca: se oiría doble.</li>
    <li>Los oyentes te escuchan entre 20 segundos y un minuto después. Es normal: para oírte, no abras la radio.</li>
    <li>En el teléfono, conéctalo a la corriente y al wifi.</li>
    <li>Si se va el internet, la cabina vuelve a entrar sola y mientras tanto suena la programación.</li></ul>`],clave:["Poner tu clave de locutor",`<p>Para salir al aire hay una cuenta aparte, la de <b>locutor</b>. Se \
pone una vez, en el panel de la radio:</p><ol class="cb-lista">
    <li>Abre <a href="/station/1/streamers" target="_blank" rel="noopener">Cuentas de streamer/DJ</a> (pide entrar al panel) y en tu cuenta toca <b>Editar</b>.</li>
    <li>En <b>Nombre de usuario del streamer</b> pon uno corto, por ejemplo <b>luis</b>, distinto al del panel.</li>
    <li>En <b>Nombre para mostrar del streamer</b> pon el que verán los oyentes.</li>
    <li>En <b>Contraseña del streamer</b> escribe una nueva y toca <b>Guardar cambios</b>.</li></ol><p>Después vuelve aquí y escríbela. No hace falta reiniciar nada.</p>`],programas:["Con otro programa",`<p>Con BUTT,\
 Mixxx u otra aplicación, usa estos datos:</p><dl class="cb-dl">
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${e.officialHost}</dd><dt>Puerto</dt><dd>${e.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps\
</dd></dl>`]});function ir({CFG:e,letras:a,donde:o,limpiarTitulo:w,movil:s}){let j=document.getElementById("webdj-original");j&&(j.hidden=!0);let E=document.getElementById("footer");E&&(E.hidden=!0);let l=document.createElement(
"div");l.innerHTML=Ts(a,e).trim(),o.insertAdjacentElement("afterbegin",l.firstChild);let b=document.getElementById("cb"),c=n=>document.getElementById("cb-"+n),u={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{u=Object.assign(u,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in u&&(s?u.microfono=u.mic:u.mic&&u.vol>130&&(u.vol=100),delete u.mic);let T=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(u))}catch{}},m="lista",G=!1,S=!1,_=!1,le=0,oe=0,ae=null,R=null,Z=null,q=!1,O=0,y=0,L=0,te=0,Ae=0,ne=!1,W=null,qe=null,Fe=!1,Ne=null,ia=null,Oe=null,De=null,Ve=!1,ie=-99,Pe="",Me=null,ra,Xe,se,Ue,
$e,Ge,x,we,_e,Qe,F,pe,fe,Le=s||Ga||/^Linux (arm|aarch)/i.test(navigator.platform)&&!/CrOS/.test(navigator.userAgent),ve=null,r=null,D=!1,U=0,g=!1,ce,ye=u.microfono||"",ze=0,Ke=0,ta=!1,da=!1,i="",V=0,me=new Set,h=new Float32Array(
1024);function z(){let n=navigator.audioSession;if(!n)return;let C=ve||U?"play-and-record":m==="lista"?"auto":"playback";if(n.type!==C)try{n.type=C}catch{}}function I(){if(z(),!Me){Me=new(window.AudioContext||window.webkitAudioContext);
let n=ea=>{let ua=Me.createGain();return ua.gain.value=ea,ua},C=()=>{let ea=Me.createDynamicsCompressor();return ea.threshold.value=-3,ea.knee.value=0,ea.ratio.value=20,ea.attack.value=.002,ea.release.value=.2,ea};ra=n(1),
Xe=n(1),se=n(0),Ue=C(),$e=Me.createMediaStreamDestination();try{$e.channelCount=2}catch{}ra.connect(Xe),Xe.connect(Ue),Ue.connect($e),Ge=n(u.vol/100),Qe=n(1),x=Me.createBiquadFilter(),x.type="highpass",x.frequency.value=
80,we=Me.createDynamicsCompressor(),we.threshold.value=-26,we.knee.value=14,we.ratio.value=3,we.attack.value=.005,we.release.value=.25,F=Me.createAnalyser(),F.fftSize=1024,fe=Me.createAnalyser(),fe.fftSize=256,fe.smoothingTimeConstant=
.72,Ge.connect(F),Ge.connect(fe);let N=va.conectar({ctx:Me,G:n,maestro:ra});_e=N.entra,N.sale.connect(Qe),Qe.connect(ra);let he=R=La.conectar({ctx:Me,voz:N.oreja,G:n,limitador:C});N.sonidos.connect(he),N.oreja.connect(se);
let He=n(1);He.connect(he),De={ctx:Me,bus:Xe,casa:he,maestro:ra,intimo:se,musica:He,G:n,limitador:C},ee(),pe=Me.createAnalyser(),pe.fftSize=512,Ue.connect(pe),ha.conectar({ctx:Me,maestro:ra,casa:He,G:n});let We=Me.createConstantSource();
We.offset.value=0,We.connect(ra),We.start(),setTimeout(va.son.preparar,s?600:1500)}return Me.state!=="running"&&Me.resume().catch(()=>{}),Me}function ee(){if(Me){try{Ge.disconnect(x)}catch{}try{Ge.disconnect(_e)}catch{}x.
disconnect(),we.disconnect(),u.modo==="mesa"?Ge.connect(_e):(Ge.connect(x),x.connect(we),we.connect(_e))}}let Y=()=>(u.modo!=="mesa"||Ta.dentro().length>0)&&!La.sinEco(),Ce=(n,C,N=.02)=>{Me&&n.gain.setTargetAtTime(C,Me.currentTime,
N)};async function v(n){if(D)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return xa("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;D=!0,U++,z(),
I(),ka(),!ta&&!n&&xa("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let C=setTimeout(()=>{D=!1,ka(),xa("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérra\
lo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),N=u.modo!=="mesa",he={echoCancellation:Y()&&(s||"all"),noiseSuppression:N,autoGainControl:N,channelCount:{ideal:N?1:2}},He=async()=>{try{return await navigator.
mediaDevices.getUserMedia({audio:he})}catch(ea){if(he.echoCancellation!=="all"||/NotAllowed|Security|NotFound|Overconstrained/.test(ea.name))throw ea;return he.echoCancellation=!0,navigator.mediaDevices.getUserMedia({audio:he})}};
await re();let We=$();We?he.deviceId={exact:We.id}:ye&&(he.deviceId={exact:ye});try{let ea;try{ea=await He()}catch(Ma){if(!he.deviceId||!/NotFound|Overconstrained/.test(Ma.name))throw Ma;ye="",delete he.deviceId,ea=await He()}
!s&&!he.deviceId&&(await re(),We=$(),We&&A(ea.getAudioTracks()[0].label)!==We.n&&(ea.getTracks().forEach(Ma=>Ma.stop()),he.deviceId={exact:We.id},ea=await He()));let ua=X();return t(),ve=ea,r=Me.createMediaStreamSource(ea),
r.connect(Ge),ce=Me.createAnalyser(),ce.fftSize=1024,r.connect(ce),ze=Date.now(),Ke=0,ea.getAudioTracks()[0].addEventListener("ended",()=>{ve===ea&&(t(),La.cerrado(),xa("El micrófono se desconectó. Conéctalo y toca el cí\
rculo.","mal"),ka(),m==="graba"&&!q&&Aa.corte(),m!=="lista"&&f())}),sa=Date.now(),Je=-99,ua!==X()&&(g=!1),await H(),!0}catch(ea){let ua=ea&&ea.name;return xa(ua==="NotAllowedError"||ua==="SecurityError"?s?"El micrófono e\
stá bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a\
 intentar.":ua==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":ua==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micró\
fono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(C),D=!1,U--,ka()}}function t(){if(r){try{r.disconnect()}catch{}r=null}if(ve){let n=ve;ve=null,n.getTracks().forEach(C=>C.stop())}z()}function f(){
setTimeout(()=>{if(Le&&document.hidden)return f();!ve&&m!=="lista"&&v().then(n=>{n||f()})},2500)}let A=n=>n.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,
"$1"),M=[],B=0;async function re(){let n=[];try{n=await navigator.mediaDevices.enumerateDevices()}catch{}La.leer(n),n=n.filter(N=>N.kind==="audioinput"&&N.label);let C=n.find(N=>N.deviceId==="default");M=n.filter(N=>N.deviceId&&
!/^(default|communications)$/.test(N.deviceId)).map(N=>({id:N.deviceId,n:A(N.label),raro:Ss.test(N.label),equipo:!!C&&C.label.endsWith(N.label)})),M.sort((N,he)=>N.raro-he.raro||he.equipo-N.equipo)}let $=()=>M.find(n=>n.
id===ye)||(s?null:M[0])||null;async function H(){if(await re(),!M.length)return;let n=c("cual");n.textContent="";let C=(he,He)=>{let We=document.createElement("option");We.value=he,We.textContent=He,n.appendChild(We)};s&&
C("","El de este equipo"),M.forEach(he=>C(he.id,he.n+(he.equipo?" (el de este equipo)":he.raro?" · programa, no micrófono":"")));let N=ve&&!s&&M.find(he=>he.n===X());n.value=(N||$()||{id:""}).id}navigator.mediaDevices&&
navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{La.antes(),clearTimeout(B),B=setTimeout(async()=>{await re(),await H(),La.cambio()},250)});let X=()=>ve?A(ve.getAudioTracks()[0].
label):"",de=!1,Se=(n,C)=>{i=n,de=!!C,V=Date.now()+7e3,xa(n,"ojo")};async function be(){if(ta||s||m!=="lista")return;ta=!0;let n=X(),C=ye;me.add(n),xa(`«${n}» no da sonido. Pruebo otro micrófono…`,"ojo");let N=new Set(
[n]);for(let{id:he,n:He}of M.slice())if(!(N.has(He)||!ve||m!=="lista")&&(N.add(He),ye=he,!!await v())){for(let We=0;We<14&&!Ke;We++)await new Promise(ea=>setTimeout(ea,100));if(Ke){ta=!1,Se(`«${n}» no da sonido, así que\
 puse «${He}». Habla para probarlo.`),La.abierto();return}me.add(He)}ve&&m==="lista"&&(ye=C,await v()),ta=!1,da=!0}let ue=0,Je=-99,sa=0,fa=0,wa=0,ya=0,ja=0,_a=()=>{F.getFloatTimeDomainData(h);let n=0,C=0;for(let N of h){
n+=N*N;let he=Math.abs(N);he>C&&(C=he)}return C>.985&&(fa=Date.now()),10*Math.log10(n/h.length+1e-10)};function Ra(n){if(!(!ve||Me.state!=="running")){ce.getFloatTimeDomainData(h);for(let C of h)if(C>1e-5||C<-1e-5){!Ke&&
u.microfono!==ye&&(u.microfono=ye,T()),Ke=n;return}}}let Pa=Ga?!Yt():!Le;function d(){if(!ve||q||Me.state!=="running")return!1;let n=ve.getAudioTracks()[0],C=Date.now()-Ke;return C<(document.hidden?400:700)||Pa&&!n.muted&&
n.readyState==="live"&&C<(Le?8e3:2e4)}let P=0;setInterval(Q,100);function Q(){if(!Me)return;let n=P=Date.now();m!=="lista"&&Me.state!=="running"&&n-ue>1200&&(ue=n,La.revisar(),Me.resume().catch(()=>{}),xa("El sonido se d\
etuvo. Lo estoy encendiendo otra vez…","mal"));let C=m==="graba",N=C&&Aa.enPausa(),he=Ve=Ta.medir(),He=Ta.privado(),We=m==="lista"?"":Ta.nombres(),ea=[m,q,!!ve,N].join();if(ea!==Pe&&(Pe=ea,Ta.cambio()),he&&!Z&&Xa.habla(),
!ve){ie=-99,ha.nivelar(he),Wa.nivelar(he),va.son.nivelar(he),rt.voz(!1),b.style.setProperty("--n",0),C&&!D&&xa(N?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abrir tu micrófono.","o\
jo");return}let ua=ie=_a();Ra(n);let Da=n-Math.max(Ke,ze);C&&Le&&!q&&!N&&!D&&Ke&&Da>2e3&&Aa.corte(),!Ke&&Da>1500&&!da&&!ta&&!s&&m==="lista"&&be(),Je=Math.max(Je-1.1,ua),ua>-52&&(sa=n),ua>-38&&(wa=n,g=!0);let Ma=!q&&n-wa<
900;Ma&&!Z&&Xa.habla(),ha.nivelar(Ma||he),Wa.nivelar(Ma||he),va.son.nivelar(Ma||he),rt.voz(!q&&ua>-38),La.vigilar(n),b.style.setProperty("--n",Math.max(0,Math.min(1,(ua+58)/46)).toFixed(2));let Ba=String(q&&m!=="lista"&&
n-wa<700);b.dataset.habla!==Ba&&(b.dataset.habla=Ba);let nt=q&&m==="aire"&&Ye<.01&&!ha.cancion()&&!ha.separador()&&!va.son.suenan()&&!Wa.suena();nt||(ja=n),!(p||D||ta||n-ya<700)&&(ya=n,N?xa("En pausa: no se está grabando\
 nada.","ojo"):q?xa(n<V&&de?i:He?C?"Hablan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":We?"Tu micrófono está cerrado. Se oye a "+We+(ha.cancion()?" y la música.":"."):Wa.
suena()?"Micrófono cerrado: se oye la otra página"+(ha.cancion()?" y la música.":"."):ha.cancion()?"Micrófono cerrado: solo se oye la música.":va.son.fondo()?"Micrófono cerrado: solo se oye el fondo.":nt?"Micrófono\
 cerrado y sin música: la radio está en silencio.":C?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyentes no te escuchan.",n-ja>4e3&&!We&&!He?"mal":"ojo"):Da>2500&&!(s&&Ke)?xa(Ke?"No entra nada po\
r el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y\
 vuelve a abrirlo.","mal"):n<V&&(de||!g)?xa(i,"ojo"):n-sa>3500?xa(m==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo\
 va bien.","ojo"):n-fa<1800?xa("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):Je<-34?xa("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):m==="volviendo"?xa("Tu micrófono está l\
isto: en cuanto vuelva la conexión te oyen.","ojo"):xa(m==="aire"?"Te están oyendo bien.":C?"Se está grabando bien.":Aa.para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, \
sal al aire.","bien"))}let K=c("fuego"),Ee=K.getContext("2d"),Ie=new Uint8Array(128),Be=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,Re=0,Te=0,Ye=0,na=c("nivel"),ke=new Float32Array(72);function la(){
let n=K.clientWidth||260,C=Math.min(window.devicePixelRatio||1,2);Re=n,K.width=K.height=Math.round(n*C),Ee.setTransform(C,0,0,C,0,0)}function ca(n){if(requestAnimationFrame(ca),document.hidden||n-Te<32)return;Te=n,(!Re||
K.clientWidth!==Re)&&la();let C=Re/2,N=Re*.315,he=!!(Me&&ve),He=m==="aire";he&&fe.getByteFrequencyData(Ie),Ee.clearRect(0,0,Re,Re),Ee.lineCap="round";for(let We=0;We<72;We++){let ea=Math.abs((We+36)%72-36)/36,ua=he?Math.
pow(Ie[2+Math.floor(ea*58)]/255,1.5):0,Da=Be?.05:.05+.035*Math.sin(n/700+We*.7);ke[We]+=(Math.max(ua,Da)-ke[We])*.38;let Ma=We/72*Math.PI*2+Math.PI/2,Ba=3+ke[We]*Re*.15,nt=Math.cos(Ma),pt=Math.sin(Ma);Ee.strokeStyle=q?"r\
gba(180,160,200,.35)":`hsla(${8+ke[We]*42},100%,${46+ke[We]*24}%,${he?.95:.4})`,Ee.lineWidth=Re*.0135,Ee.beginPath(),Ee.moveTo(C+nt*N,C+pt*N),Ee.lineTo(C+nt*(N+Ba),C+pt*(N+Ba)),Ee.stroke()}if(Me){pe.getFloatTimeDomainData(
h);let We=0;for(let ea=0;ea<512;ea++){let ua=Math.abs(h[ea]);ua>We&&(We=ua)}Ye=Math.max(We,Ye*.9),na.style.transform=`scaleX(${Math.min(1,Math.pow(Ye,.6)).toFixed(3)})`}if(He||m==="graba"&&!Aa.enPausa()){let We=.5+.5*Math.
sin(n/420);Ee.strokeStyle=`rgba(${He?"255,70,20":"251,238,214"},${.25+We*.35})`,Ee.lineWidth=2,Ee.beginPath(),Ee.arc(C,C,N-5,0,7),Ee.stroke()}}requestAnimationFrame(ca);let p=null,k=null,J=n=>b.querySelectorAll("[data-gr\
abarme]").forEach(C=>za(C,n));function ge(){if(p||m!=="lista")return;if(k){k.pause(),k=null,ka();return}if(!ve||!window.MediaRecorder)return;let n=MediaRecorder.isTypeSupported(Bt)?Bt:"",C=new MediaRecorder($e.stream,n?{
mimeType:n}:{}),N=[];p=C;let he=6,He=()=>{J(he?"Habla ahora… "+he:"Un momento…"),xa("Grabando tu prueba. Solo la oyes tú.","bien"),he-- >0?setTimeout(He,1e3):C.stop()};C.ondataavailable=We=>{We.data.size&&N.push(We.
data)},C.onstop=()=>{p=null;let We=URL.createObjectURL(new Blob(N,{type:C.mimeType})),ea=new Audio(We);k=ea,La.por(ea),ea.onended=ea.onpause=()=>{URL.revokeObjectURL(We),k===ea&&(k=null),ka()},ea.play().catch(()=>{k=null,
ka()}),ka()},C.start(),He()}let xe=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",je=(n,C)=>JSON.stringify({type:"hello",data:{mime:Bt,user:n.u,password:n.p,audio:{channels:2,
bitrate:C}}});function aa(n,C){let N=String(n&&n.reason||"");return/auth/i.test(N)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(N)?{clave:!0,t:"Falta el usuari\
o o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(N)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:C?"La emisor\
a cortó la conexión"+(N?" («"+N+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let ma=()=>{let n=c("usuario").value.trim(),C=c("clave").value;return n&&C?{u:n,
p:C}:null};function ga(){let n=ma();if(!n)return zt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let C=c("comprobar");return C.disabled=!0,C.textContent="Comprobando…",zt(""),new Promise(N=>{let he=!1,
He=!1,We=0,ea=(Da,Ma,Ba)=>{He||(He=!0,clearTimeout(We),C.disabled=!1,C.textContent="Comprobar la clave",Fe=Da,zt(Ma,Ba),Da&&Sa(n),ka(),N(Da))},ua;try{ua=new WebSocket(xe(),"webcast")}catch{ea(!1,"No se pudo llegar a la e\
misora.","mal");return}We=setTimeout(()=>{try{ua.close()}catch{}ea(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),ua.onopen=()=>{he=!0,ua.send(je(n,128)),setTimeout(()=>{ua.readyState===1&&(ea(!0,"Clave cor\
recta. No salió nada al aire.","bien"),ua.close(1e3))},nr)},ua.onclose=Da=>{let Ma=aa(Da,he);ea(!1,Ma.t,"mal")}})}function Sa(n){if(u.usuario=n.u,T(),Fe=!0,window.PasswordCredential&&navigator.credentials)try{navigator.
credentials.store(new window.PasswordCredential({id:n.u,password:n.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function Ha(){if(m==="graba")return Aa.terminar();if(m==="lista"&&Aa.para()==="graba\
r")return Aa.empezar();if(m!=="lista")return Vt();if(Ja(""),Co.enOtra())return Co.avisarOtra();if(!window.MediaRecorder||!MediaRecorder.isTypeSupported(Bt))return Ja(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone n\
ecesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(I(),!c("titulo").value.trim())return Ja("Ponle nombre a tu programa.","t\
itulo");if(!ma())return Ja("Falta tu clave de locutor.",c("usuario").value.trim()?"clave":"usuario");Xa.sostener();let n=C=>(Xa.soltar(),Ja(C));if(!ve){if(!await v())return n("Primero hay que abrir el micrófono.");La.abierto()}
if(k&&k.pause(),Ne&&Ne.live&&Ne.live.is_live&&(await qt(),Ne&&Ne.live&&Ne.live.is_live))return n("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");tt(S),g||q?Ze():Na()}function qa(){tt(
!1),S&&ve&&(t(),La.cerrado())}function Na(n=Ze,C="Salir así"){let N=0,he=He=>()=>{clearInterval(N),Fa(),He()};gt("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya h\
ablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",he(()=>Ja("Elige otro micrófono y habla para probarlo.","cual"))],[C,he(n)]]),N=setInterval(()=>{c("hoja").hidden?clearInterval(N):g&&he(n)()},150)}let Qa=0;
function Ze(){let n=q?5:3;m="conectando",ha.cerrar(),Ua("mic"),ka(),window.scrollTo(0,0);let C=()=>gt("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${n+1}</p><p>${q?"<b>Entras con el micrófono cerrado</b>, para\
 empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(q?[["Abrir mi micrófono",()=>{S=!1,tt(!1),C()}]]:[]).concat([["Todavía no",()=>{clearTimeout(Qa),Xa.soltar(),
m="lista",qa(),Fa(),ka()}]]));C();let N=()=>{let he=c("cuenta");if(he&&(he.textContent=n),n-- >0){Qa=setTimeout(N,1e3);return}Ft=c("mic"),Fa(),qe=ma(),O=0,y=0,L=0,Ae=0,ne=!1,oa()};N()}function oa(){clearTimeout(te),te=0;
let n=Number(u.kbps)||128,C={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};W=C,ka();try{C.ws=new WebSocket(xe(),"webcast")}catch{return Ia(C,null)}let N=setTimeout(()=>{if(!C.abierto){try{C.ws.close()}catch{}Ia(C,null)}},
12e3);C.ws.onopen=()=>{if(clearTimeout(N),C.abierto=!0,W!==C){C.ws.close(1e3);return}C.ws.send(je(qe,n)),C.rec=new MediaRecorder($e.stream,{mimeType:Bt,audioBitsPerSecond:n*1e3}),C.rec.ondataavailable=he=>{he.data.size&&
C.ws.readyState===1&&C.ws.send(he.data)},C.rec.start(1e3),setTimeout(()=>{W===C&&C.ws.readyState===1&&ba(C)},nr)},C.ws.onclose=he=>{clearTimeout(N),Ia(C,he)}}function ba(n){n.seguro=!0;let C=m==="volviendo";if(m="aire",L=
0,O||(O=Date.now()),Sa(qe),zt(""),po(),!C){pr(),mo(),u.emisiones=[{en:Date.now(),t:u.titulo,h:u.habla}].concat(u.emisiones||[]).slice(0,80),T();try{history.pushState({afCabina:1},"")}catch{}}Sn(),ha.alDia(),ka(),setTimeout(
qt,4e3),va.son.alistarFondo()}function Ia(n,C){if(n.fin)return;if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}if(W!==n||(W=null,G))return;let N=aa(C,n.abierto);if(!O||N.clave){vt(!!O?N.t:""),N.clave&&
(Fe=!1,zt(N.t,"mal")),Ja(N.t,N.clave?"clave":"");return}if(Z&&(Z.cayo=!0),m="volviendo",ne=!1,L||(L=Date.now(),y=0),Date.now()-L>Es&&!Z){vt("Se perdió la conexión y no se pudo volver.");return}te=setTimeout(oa,tr[Math.
min(y++,tr.length-1)]),ka()}window.addEventListener("online",()=>{m==="volviendo"&&!W&&!G&&(clearTimeout(te),oa())});function en(){clearTimeout(te),te=0;let n=W;if(W=null,G=!0,L=0,m="volviendo",ne=!1,n){if(n.fin=!0,n.rec&&
n.rec.state!=="inactive")try{n.rec.stop()}catch{}try{n.ws.close(1e3)}catch{}}ka()}function ut(){G=!1,y=0,tt(!0),oa()}function Vt(){if(m==="conectando"){vt("");return}gt("¿Terminar la transmisión?","<p>La radio sigue so\
la con su programación.</p>",[["Seguir al aire",Fa],["Sí, terminar",()=>{Fa(),Ce(Xe,0,.25),setTimeout(()=>{vt("fin"),Ce(Xe,1)},900)},"fuerte"]])}function vt(n){ft.porque(n==="fin"?"":n),Ta.privado()&&Ta.secreto(!1),clearTimeout(
te),clearTimeout(Qa),te=0;let C=O?(Date.now()-O)/1e3:0,N=W;if(W=null,qe=null,C&&u.emisiones&&u.emisiones[0]&&(u.emisiones[0].fin=Date.now(),T()),N){if(N.fin=!0,N.rec&&N.rec.state!=="inactive")try{N.rec.stop()}catch{}try{
N.ws.close(1e3)}catch{}}G=!1,Xa.soltar(),m="lista",O=0,C&&(S=!1),qa(),C&&(ha.callar(),va.acabo(),Wa.quitar()),ia&&(ia.release().catch(()=>{}),ia=null);let he=mr();try{history.state&&history.state.afCabina&&history.back()}catch{}
ka(),qt(),C&&he.then(He=>{Oe=He,gt(n==="fin"?"Programa terminado":"Se cortó el programa",`<p>${n==="fin"?"Gracias por servir. La radio ya sigue con su programación.":n}${C>15?" Lo que salió al aire queda guardado en «M\
is programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${or(C)}</dd>${Ae?`<dt>Máximo de oyentes</dt><dd>${Ae}</dd>`:""}${He?`<dt>Tu copia</dt><dd>${As(He.peso)}</dd>`:""}</dl>`,(He?[["Descargar la copia",()=>{let We=document.
createElement("a");We.href=He.url,We.download=He.nombre,document.body.appendChild(We),We.click(),We.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{Fa(),Ka.abrir()}]],C>15?[["Ver el reporte",St]]:[],[["Listo",Fa,
"fuerte"]]))})}function St(){Fa();let n=ft.reporte();Ua("reportes"),n.then(C=>{C&&b.dataset.vista==="reportes"&&rt.irA("reportes","/"+C)})}let dt=null,uo="",Ut=0,fo=n=>{uo=n.title+"|"+n.artist,Ut=0,W&&W.ws&&W.ws.readyState===
1&&W.ws.send(JSON.stringify({type:"metadata",data:n}))};function po(){let n=c("titulo").value.trim(),C=c("habla").value.trim();u.titulo=n,u.habla=C,T(),dt={title:n||"En vivo",artist:C||e.station},fo(dt)}function fr(){if(m!==
"aire"||!dt)return;let n=u.anuncia!==!1&&q&&ha.cancion(),C=n?{title:n.t,artist:n.f?e.station:n.a||e.station}:dt;C.title+"|"+C.artist===uo?Ut=0:Ut?Date.now()-Ut>1400&&fo(C):Ut=Date.now()}function mo(){let n=c("titulo").value.
trim(),C=c("habla").value.trim();n&&(u.recientes=[{t:n,h:C}].concat((u.recientes||[]).filter(N=>N.t!==n)).slice(0,5),T(),an())}function an(){let n=c("recientes"),C=(u.recientes||[]).filter(N=>N.t!==c("titulo").value.trim());
n.textContent="",n.hidden=!C.length||m!=="lista",C.forEach(N=>{let he=document.createElement("button");he.type="button",he.textContent=N.t,he.onclick=()=>{c("titulo").value=N.t,c("habla").value=N.h||"",u.titulo=N.t,u.habla=
N.h||"",T(),an()},n.appendChild(he)})}let tn=null;function pr(){if(u.copia)try{let n=new MediaRecorder($e.stream,{mimeType:Bt,audioBitsPerSecond:128e3}),C=[];n.ondataavailable=N=>{N.data.size&&C.push(N.data)},n.start(5e3),
tn={r:n,partes:C,t:c("titulo").value.trim(),d:new Date}}catch{tn=null}}function mr(){let n=tn;return tn=null,n?(Oe&&(URL.revokeObjectURL(Oe.url),Oe=null),new Promise(C=>{let N=()=>{let he=new Blob(n.partes,{type:"audio/w\
ebm"}),He=n.d,We=ea=>String(ea).padStart(2,"0");C(he.size?{url:URL.createObjectURL(he),peso:he.size,nombre:(n.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+He.getFullYear()+"-"+We(He.getMonth()+1)+"-"+We(He.getDate())+
" "+We(He.getHours())+"."+We(He.getMinutes())+".webm"}:null)};if(n.r.state==="inactive")N();else{n.r.onstop=N;try{n.r.stop()}catch{N()}}})):Promise.resolve(null)}let bo=0,ho=0;function qt(){return clearTimeout(bo),fetch(
"/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(n=>n.ok?n.json():Promise.reject()).then(n=>{Ne=n,ho=Date.now();let C=n.listeners&&n.listeners.current||0,N=!!(n.live&&n.live.is_live);m==="aire"&&(Ae=Math.max(Ae,C),
N&&(ne=!0)),c("oyentes").innerHTML=pa.gente+" "+C+(C===1?" oyente":" oyentes"),c("oyentes").hidden=!1,nn()}).catch(()=>{Ne=null,nn()}).then(()=>{bo=setTimeout(qt,m==="aire"&&!ne?4e3:12e3)})}function nn(){let n=Ne&&Ne.now_playing&&
Ne.now_playing.song,C=c("suena");if(m==="graba")C.textContent="La radio sigue con lo suyo: esto no sale al aire.";else if(m==="aire")C.textContent=ne?Pa?s||Ga?"Estás en toda la radio. Puedes leer en otra aplicación: sigu\
es al aire.":"La emisora confirma: estás en toda la radio. Puedes mirar otras páginas.":"Estás en toda la radio. Si sales de aquí, tu música sigue.":"Entrando… los oyentes te oirán en unos segundos.";else if(m===
"volviendo")C.textContent=G?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(m==="conectando")C.textContent="Entrando a la emisora…";else if(!Ne)C.textContent=
navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(Ne.live&&Ne.live.is_live)C.textContent="Ahora mismo hay alguien al aire: "+(w(n&&n.title)||"programa en v\
ivo");else{let N=Math.round((Ne.now_playing&&Ne.now_playing.remaining||0)-(Date.now()-ho)/1e3);za(C,"En la radio suena "+(w(n&&n.title)||"la programación")+(N>0?" · le quedan "+Math.floor(N/60)+":"+String(N%60).padStart(
2,"0"):""))}}async function Sn(){try{navigator.wakeLock&&m!=="lista"&&!ia&&(ia=await navigator.wakeLock.request("screen"),ia.addEventListener("release",()=>{ia=null}))}catch{}}document.addEventListener("visibilitychange",
()=>{if(m==="graba"&&Aa[document.hidden?"sale":"vuelve"](),document.hidden){(m==="aire"||m==="volviendo")&&Me&&(Z={en:Date.now(),reloj:Me.currentTime,cayo:!1},Xa.sale());return}let n=Z;Z=null,Sn(),Me&&Me.state!=="running"&&
Me.resume().catch(()=>{}),m==="lista"?qt():n&&br(n)});let vo=n=>n<60?Math.round(n)+" segundos":Math.floor(n/60)+" min "+Math.round(n%60)+" s";function go(){ve&&!q&&setTimeout(()=>{m!=="lista"&&ve&&!q&&!D&&!document.hidden&&
(Date.now()-Ke>1200||ve.getAudioTracks()[0].muted)&&v(!0)},1300)}function br(n){let C=(Date.now()-n.en)/1e3,N=Xa.vuelve()||{canciones:[],nada:0},he=C-(Me.currentTime-n.reloj),He=N.canciones,We="la radio siguió con su pro\
gramación.",ea=Ga&&!q&&N.sinVoz>3e3?Yt()?" Tu voz se cortó al salir: para que siga, abre la Cabina en Safari, no desde su ícono.":" Tu voz se cortó "+vo(N.sinVoz/1e3)+": otra aplicación usó el sonido, o no abriste la\
 Cabina en Safari.":"";if(go(),N.cedida){At("Volviste al aire"+(va.son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+We+" Abre tu micrófono para hablar.",!0);return}if(n.cayo){At((m==="aire"?"Estás otra ve\
z al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+We,!0);return}if(he>7){At("Sigues al aire. Tu teléfono detuvo la Cabina "+vo(he)+" y en ese rato "+We+ea,!0);return}C<3||!s&&!He.length&&!N.
fondo&&!n.cerro||At("Sigues al aire. "+(He.length?"Mientras no estabas siguió tu música: «"+He[He.length-1]+"».":N.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":ea?"":"Nada se cortó.")+(q?" \
Tu micrófono está cerrado.":ea),!0)}window.addEventListener("beforeunload",n=>{(m==="aire"||m==="volviendo"||m==="graba"||Aa.subiendo()||Ta.dentro().length)&&(n.preventDefault(),n.returnValue="")}),window.addEventListener(
"popstate",()=>{if(!(ha.atras()||yo.atras())&&(m==="aire"||m==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}Vt()}});let yo=mi(),An=n=>document.documentElement.classList.toggle("cb-tapado",n||!c("hoja").hidden||
ha.abierta()||Aa.abierta()||Ka.abierta()||Ta.abierta()||Lt.abierta()),on=(n,C)=>ft.anota(n,C),ha=Go({anota:on,$:c,I:pa,CFG:e,O:u,recordar:T,motor:I,limpiarTitulo:w,movil:s,tapar:An,ver:n=>Ua(n),alAire:()=>m!=="lista",hablaLuego:()=>_&&
Ln(),sinFonos:()=>m!=="lista"&&!!ve&&!q&&!La.oye(),sinMusica:()=>wr(),empieza:()=>va.son.pararFondo()}),Tn=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},La=ii({$:c,O:u,recordar:T,motor:I,suave:Ce,hoja:gt,cerrarHoja:Fa,
abrirMic:v,avisar:n=>Se(n,!0),pintar:()=>ka(),yo:()=>({fase:m,mudo:q,flujo:ve,crudo:ce,senal:Ke,mics:M,ocupado:!!p||D||ta})}),va=ti({anota:on,$:c,O:u,recordar:T,motor:I,movil:s,mesa:()=>ha,pintar:()=>ka(),yo:()=>({aire:m!==
"lista",graba:m==="graba",abierto:!!ve,oye:La.oye()})}),Xa=ri({movil:Le,foto:e.logo,mirar:()=>{Date.now()-P>150?Q():(Ra(Date.now()),Ve=Ta.medir())},mesa:()=>ha,pausar:()=>Aa.alternar(),son:()=>va.son,sinPrueba:()=>va.dejarPrueba(),
ceder:en,retomar:ut,yo:()=>({aire:m==="aire"||m==="volviendo",graba:m==="graba",pausa:m==="graba"&&Aa.enPausa(),mudo:q,abierto:!Le&&!!ve&&!q,parado:!!Me&&Me.state!=="running",voz:d()||Ta.acompanan(),habla:Math.max(ve&&!q?
wa:0,Wa.cuando()),otra:Wa.puesta(),suena:!!ha.cancion()||!!ha.separador()||va.son.suenan()>0||Wa.suena(),cancion:ha.cancion()})}),Wa=Ro({$:c,O:u,movil:s,motor:I,piezas:()=>De,avisar:n=>Se(n,!0),pintar:()=>ka(),anota:on}),
Mn=window.AF_WEB||e.webOrigin,rt=pi({$:c,web:Mn,ver:n=>Ua(n),seVe:n=>(window.innerWidth<900||jn()?b.dataset.vista:n==="guion"?b.dataset.centro:b.dataset.derecha)===n,sinLeer:hr,pantalla:n=>{b.dataset.pantalla=String(n),sn()},
trae:(n,C)=>Lt.trae(n,C),yo:()=>{let n=ha.cancion(),C=ha.queda();return{alAire:m==="aire"||m==="volviendo",desde:O||null,microfono:ve?q?"cerrado":"abierto":"apagado",cancion:n?n.t:null,quedan:n&&C?Math.round(C):null}}});
function hr(n){Cn=n,b.querySelectorAll(".cb-cuantos").forEach(C=>{C.hidden=!n,za(C,n>99?"99+":String(n))}),c("ver-mens").setAttribute("aria-label",n?"Mensajes, "+n+" sin leer":"Mensajes"),Ao()}let Cn=0,rn={$:c,I:pa,CFG:e,
O:u,recordar:T,motor:I,movil:s,limpiarTitulo:w,hoja:gt,cerrarHoja:Fa,tapar:An,atras:yo,faltar:n=>Ja(n),contarle:(n,C)=>At(n,!!C),pintar:()=>ka(),mesa:()=>ha,efectos:()=>va,audifonos:La,casa:()=>R},Ka=_o(Object.assign({hizo:(...n)=>ft.
hizo(...n),grabadora:()=>Aa,zona:()=>Ne&&Ne.station&&Ne.station.timezone||"America/Chicago",aire:()=>m!=="lista"&&m!=="graba",grabar:()=>{Ua("mic"),Aa.elegir("grabar"),window.scrollTo(0,0)}},rn)),wo=!1,Aa=ki(Object.assign(
{pronto:n=>{wo=n,Ta.cambio()},guardada:n=>ft.guardada(n),programas:()=>Ka,abrirMic:n=>v(n),voz:n=>tt(n),habla:()=>{S=!1},despierta:()=>Sn(),sigueFuera:()=>Pa,esperarVoz:n=>Na(n,"Grabar así"),nodo:()=>Ue,chorro:()=>$e.stream,
yo:()=>({aire:m==="aire"||m==="volviendo",mudo:q,callado:S,flujo:ve,oida:g,conSenal:Ke}),fase:n=>{n==="lista"&&Ta.privado()&&Ta.secreto(!1),m=n,ya=0,n==="graba"?Pa&&Xa.sostener():n==="lista"&&(Xa.soltar(),Wa.quitar()),n===
"graba"&&Ua("mic"),Ta.cambio()},suelta:()=>{S=!1,qa(),ia&&(ia.release().catch(()=>{}),ia=null)}},rn)),Ta=Wi(Object.assign({cb:b,web:Mn,correo:(...n)=>rt.correo(...n),nodos:()=>De,anota:on,hizo:(...n)=>ft.hizo(...n),silenciar:n=>tt(
n),aMensajes:()=>Ua("mensajes"),yo:()=>({fase:m,mudo:q,flujo:ve,pausa:m==="graba"&&Aa.enPausa(),pronto:m==="conectando"?"aire":wo?"graba":"",titulo:u.titulo||"",habla:(u.habla||"").trim(),nivel:ie,hace:m==="graba"?Math.round(
Aa.dura()*1e3):O?Date.now()-O:null}),ecoDe:()=>{if(!ve||D||!Y())return;ve.getAudioTracks()[0].getSettings().echoCancellation===!1&&v(!0)},timbre:()=>{Tn([90,60,90]),!(!Me||Me.state!=="running"||m!=="lista"&&!La.oye())&&[
[784,0],[1047,.16]].forEach(([n,C])=>{let N=Me.createOscillator(),he=Me.createGain(),He=Me.currentTime+C;N.frequency.value=n,he.gain.setValueAtTime(0,He),he.gain.linearRampToValueAtTime(.16,He+.015),he.gain.exponentialRampToValueAtTime(
.001,He+.5),N.connect(he),he.connect(R),N.start(He),N.stop(He+.55)})},hablan:n=>c("inv-on").toggleAttribute("data-habla",n.length>0)},rn)),ft=Yi({movil:s,correo:(...n)=>rt.correo(...n),empieza:()=>Ta.empieza(),cuentas:()=>Ta.
cuentas(),mira:()=>({fase:m,desde:O,cedida:G,flujo:!!ve,mudo:q,pausa:m==="graba"&&Aa.enPausa(),fuera:!Pa&&!!Z,cancion:ha.cancion(),fondo:va.son.fondo(),efecto:va.activa()==="natural"?"":va.nombre(),titulo:dt&&m!=="graba"?
dt.title:u.titulo,habla:u.habla,habla1:!!ve&&!q&&Date.now()-wa<900,suena:!!ha.cancion()||!!va.son.fondo()||Wa.suena(),ellos:Ve,oyentes:Ne&&Ne.listeners?Ne.listeners.current||0:null})}),Lt=ar(Object.assign({pide:Ka.pide,enviar:Ka.
enviar,buscar:Ka.buscar,entrar:Ka.entrar,misProgramas:n=>Ka.abrir(n),oirPrograma:Ka.oirlo,aReportes:()=>Ua("reportes"),hizo:(...n)=>ft.hizo(...n),zona:()=>Ne&&Ne.station&&Ne.station.timezone||"America/Chicago",np:()=>Ne,
yo:()=>({fase:m}),seVe:()=>b.dataset.vista==="radio"},rn)),za=(n,C)=>{n.textContent!==C&&(n.textContent=C)};function xa(n,C){let N=c("dice");za(N,n),N.dataset.tono=C||""}function zt(n,C){let N=c("entrada-dice");N.hidden=
!n,za(N,n),N.dataset.tono=C||""}let vr={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},Eo={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},kn="efectos";function Ua(n){n===
"sonidos"?n=kn:Eo[n]==="sonidos"&&(kn=n);let C=Eo[n]||n;n==="guion"||n==="musica"?Ht("centro",n):(n==="mensajes"||C==="sonidos")&&Ht("derecha",n==="mensajes"?n:"sonidos"),b.dataset.vista!==n&&(b.dataset.vista=n,b.querySelectorAll(
"[data-ver]").forEach(N=>{N.dataset.ver===C?N.setAttribute("aria-current","page"):N.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),b.querySelectorAll(".cb-lados button").forEach(N=>N.setAttribute(
"aria-pressed",String(N.dataset.lado===kn))),b.querySelectorAll("[data-espacio]").forEach(N=>{N.dataset.espacio===(jn()?n:"mic")?N.setAttribute("aria-current","page"):N.removeAttribute("aria-current")}),n==="separadores"&&
ha.precargar(),n==="efectos"&&(I(),va.son.preparar()),n==="radio"&&Lt.abrir(),qn()}function Ht(n,C){b.dataset[n]=C,b.querySelectorAll("[data-"+n+"]").forEach(N=>{N!==b&&N.setAttribute("aria-pressed",String(N.dataset[n]===
C))}),qn()}function jn(){return b.dataset.vista==="radio"||b.dataset.vista==="reportes"}let qn=()=>{rt.mostrar(window.innerWidth<900||jn()?[b.dataset.vista]:[b.dataset.centro,b.dataset.derecha]),sn()};function sn(){let n=window.
visualViewport,C=window.innerHeight,N=window.innerWidth<900&&!!n&&n.scale<1.1&&C-n.height>130&&["guion","mensajes","reportes"].includes(b.dataset.vista);b.dataset.teclado=String(N);let he=N?n.offsetTop:b.querySelector(".\
cb-alto").getBoundingClientRect().bottom+window.scrollY,He=N?C-n.offsetTop-n.height:C-b.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;b.style.setProperty("--arriba",Math.round(b.dataset.pantalla==="tr\
ue"&&!N?0:he)+"px"),b.style.setProperty("--abajo",Math.round(Math.max(0,He))+"px")}function Ja(n,C){let N=c("falta");if(N.hidden=!n,N.dataset.bien="false",za(N,n),C){Ua(vr[C]);let he=c(C);he.scrollIntoView({block:"center",
behavior:Be?"auto":"smooth"}),setTimeout(()=>he.focus({preventScroll:!0}),Be?0:350)}}let So=0;function At(n,C){Ja(n),c("falta").dataset.bien=String(C),clearTimeout(So),So=setTimeout(()=>{c("falta").textContent===n&&Ja("")},
C?8e3:25e3)}let Ft=null;function gt(n,C,N){c("hoja").hidden&&(Ft=document.activeElement),c("hoja-t").textContent=n,c("hoja-c").innerHTML=C;let he=c("hoja-b");he.textContent="",(N||[["Entendido",Fa,"fuerte"]]).forEach(([He,
We,ea])=>{let ua=document.createElement("button");ua.type="button",ua.textContent=He,ua.className=ea==="fuerte"?"cb-fuerte":"cb-suave",ua.onclick=We,he.appendChild(ua)}),c("hoja").hidden=!1,document.documentElement.classList.
add("cb-tapado"),he.lastChild.focus({preventScroll:!0})}function Fa(){c("hoja").hidden=!0,An(!1),Ft&&Ft.focus&&Ft.focus({preventScroll:!0})}function ka(){z();let n=m==="aire",C=n||m==="volviendo",N=m==="graba",he=N&&Aa.enPausa(),
He=Aa.para()==="grabar";b.dataset.fase=m,b.dataset.pausa=String(he),c("para").hidden=m!=="lista",b.dataset.mic=ve?q?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",C),za(c("luz"),{lista:"Fu\
era del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:he?"En pausa":"Grabando"}[m]),c("reloj").hidden=!C&&!N;let We=c("mic");We.querySelector(".cb-i").innerHTML=(ve?q:S)?pa.micno:pa.mic;let ea=D?
"Abriendo…":ve?C||N?q?"Hablar":"Silenciar":"Cerrar":S||N?"Abrir micrófono":"Probar micrófono";za(We.querySelector("b"),ea),c("prueba").hidden=!ve||m!=="lista"||He,c("listos").hidden=m!=="lista"||He,za(c("m-donde"),C?
"Sale al aire":N?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),c("m-donde").classList.toggle("cb-sale",C||N),p||J(k?"Parar la prueba":"Grabar 6 segundos y oírme");let ua=c("aire");ua.classList.toggle("cb-f\
in",m!=="lista"),za(ua.querySelector("b"),m==="lista"?He?"Empezar a grabar":"Salir al aire":m==="conectando"?"Cancelar":"Terminar"),za(ua.querySelector("small"),m==="lista"?He?"No sale al aire":"Te escucharán en toda la \
radio":m==="conectando"?"Todavía no te oyen":N?"Para oírla y guardarla":"La radio sigue con su programación"),c("cambiar").hidden=!n,c("p-entrada").hidden=C,c("entrada-bien").hidden=!Fe,["kbps","copia"].forEach(Ba=>{c(
Ba).disabled=C}),b.querySelectorAll("[data-modo]").forEach(Ba=>Ba.setAttribute("aria-pressed",String(Ba.dataset.modo===u.modo))),an(),nn(),La.pintar(),va.pintar(),$t(),Ao();let Da=c("titulo").value.trim(),Ma=c("habla").value.
trim();za(c("a-prog"),Da?[Da,Ma].filter(Boolean).join(" · "):"Nombre, quién habla y tu clave"),rt.estado()}let Ao=()=>{let n=Ta.esperan(),C=(n.length?n[0].nombre+" quiere entrar · ":"")+(Cn?"("+Cn+") ":"")+(m==="aire"||
m==="volviendo"?"● AL AIRE · Cabina":m==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==C&&(document.title=C)};function $t(){let n=yr(),C=n!=null&&n<=10;if(C){if(oe||(oe=Date.now(),
Tn([60,80,60])),n<=3.6&&Er(n),le&&Date.now()>=le){To();return}}else oe&&(oe=0,Mo());b.querySelectorAll("[data-abre]").forEach(Oa=>{Oa.hidden=!C,C&&za(Oa.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(n)))});
let N=m==="graba",he=m==="aire"||m==="volviendo"||N,He=ha.queda(),We=q&&(He>0||!!ha.cancion());b.querySelectorAll("[data-llave]").forEach(Oa=>{Oa.hidden=!he;let Tt=String(q);Oa.dataset.cerrado!==Tt&&(Oa.dataset.cerrado=Tt,
Oa.firstChild.innerHTML=q?pa.micno:pa.mic);let ko=Ta.privado();za(Oa.querySelector("b"),ko?"Hablan en privado":q?"Micrófono cerrado":N?"Tu voz se graba":"Te oyen"),za(Oa.querySelector("small"),ko?"Toca para volver al pr\
ograma":q?"Toca para hablar":"Toca para silenciar tu voz")});let ea=c("alfin"),ua=c("voz-on"),Da=va.activa();if(ua.hidden=Da==="natural"||Da==="locutor",ea.hidden=!he||!q||C||!(We||_),ea.setAttribute("aria-pressed",String(
_)),za(ea,(_?"Hablas al terminar":"Hablar al terminar")+(ua.hidden?" la canción":"")+(_&&He?" · "+Math.floor(He/60)+":"+String(Math.floor(He%60)).padStart(2,"0"):"")),!ua.hidden){let Oa=va.nombre(),Tt=/^voz/i.test(Oa)?
Oa:"Voz: "+Oa;ua.dataset.t!==Tt&&(ua.dataset.t=Tt,ua.innerHTML=Tt+pa.quitar,ua.setAttribute("aria-label",Tt+". Quitar el efecto"))}let Ma=c("son-on"),Ba=va.son.fondo();if(Ma.hidden=!Ba&&!va.son.largo(),!Ma.hidden){let Oa=Ba?
"Fondo: "+Ba.n:"Parar sonidos";Ma.dataset.t!==Oa&&(Ma.dataset.t=Oa,Ma.innerHTML=Oa+pa.quitar,Ma.setAttribute("aria-label",Ba?Oa+". Quitar":Oa))}let nt=c("inv-on"),pt=Ta.dentro();nt.hidden=!pt.length||b.dataset.vista==="m\
ic"||window.innerWidth>=900,nt.hidden||(za(nt.firstChild,Array.from(pt[0].nombre)[0].toUpperCase()),za(nt.lastChild,pt.length>1?pt[0].nombre+" y "+(pt.length-1)+" más":pt[0].nombre));let Sr=+!c("llega").hidden+ +!c("sec\
reto").hidden;c("otra-on").hidden=!Wa.puesta(),c("chips").hidden=ea.hidden&&ua.hidden&&Ma.hidden&&nt.hidden&&!Wa.puesta(),b.dataset.extra=Sr?"3":String(Math.min(2,(C?2:+!c("chips").hidden)+ +!c("mini").hidden))}setInterval(
()=>{ft.tic(),$t(),Xa.rotular(),rt.estado();let n=new Date;if(za(c("hora"),(n.getHours()%12||12)+":"+String(n.getMinutes()).padStart(2,"0")+(n.getHours()<12?" a. m.":" p. m.")),fr(),m==="lista"&&(nn(),gr()),O||m==="graba"){
let he=or(O?(Date.now()-O)/1e3:Aa.dura());za(c("reloj"),he),za(c("vivito"),he),O||Aa.pintar()}let C=c("senal"),N=W&&W.ws?W.ws.bufferedAmount:0;if(C.hidden=m!=="aire",m==="aire"){let he=N>u.kbps*125*4;za(C,he?"Internet le\
nto: puede cortarse":"Conexión buena"),C.dataset.tono=he?"mal":"bien"}},500);function gr(){let n=!!c("clave").value;try{n=n||c("clave").matches(":-webkit-autofill")}catch{}let C={mic:!!ve&&g||S,titulo:!!c("titulo").value.
trim(),clave:Fe||n&&!!c("usuario").value.trim()};b.querySelectorAll("[data-ir]").forEach(N=>{let he=String(C[N.dataset.ir]);N.dataset.si!==he&&(N.dataset.si=he,N.setAttribute("aria-label",N.textContent+(C[N.dataset.ir]?"\
: listo":": falta")))})}function tt(n){!n&&Ta.privado()&&(Ta.secreto(!1),!q)||(_=!1,le=oe=0,Mo(),q=n,Me&&Ce(Qe,n?0:1,.012),ya=0,ha.alDia(),ka(),!n&&Le&&go())}let Ln=()=>!document.hidden||La.oye(),yr=()=>{if(!_||!q||!Ln())
return null;if(le)return Math.max(0,(le-Date.now())/1e3);let n=ha.queda();return n>0?n:null};function To(){tt(!1),Se(m==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",
!0),Tn([220])}function wr(){if(_){if(!Ln()){_=!1,Z&&(Z.cerro=!0),$t();return}oe&&Date.now()-oe>3500?To():(le=Date.now()+5e3,oe=oe||Date.now(),$t())}}function Mo(){if(ae){try{ae.disconnect()}catch{}ae=null}}function Er(n){
ae||!R||!La.oye()||(ae=Me.createGain(),ae.gain.value=.14,ae.connect(R),[3,2,1].forEach(C=>{let N=Me.currentTime+n-C;if(N<Me.currentTime)return;let he=Me.createOscillator(),He=Me.createGain();he.frequency.value=C>1?880:1320,
He.gain.setValueAtTime(0,N),He.gain.linearRampToValueAtTime(1,N+.01),He.gain.exponentialRampToValueAtTime(.001,N+.16),he.connect(He),He.connect(ae),he.start(N),he.stop(N+.18)}))}b.querySelectorAll("[data-abre-ya]").forEach(
n=>{n.onclick=()=>tt(!1)}),b.querySelectorAll("[data-abre-no]").forEach(n=>{n.onclick=()=>{tt(!0),Se("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let zn=()=>{ve?tt(!q):c("mic").click()};if(b.querySelectorAll(
"[data-llave]").forEach(n=>{n.onclick=zn}),c("inv-on").onclick=()=>Ua("mic"),b.querySelectorAll("[data-espacio]").forEach(n=>{n.onclick=()=>Ua(n.dataset.espacio)}),c("alfin").onclick=()=>{_=!_,ha.alDia(),$t()},c("otra-on").
onclick=()=>Wa.quitar(),c("voz-on").onclick=()=>va.quitar(),c("son-on").onclick=()=>{va.son.largo()&&!va.son.fondo()?va.son.pararTodo():va.son.pararFondo()},c("e-probar").onclick=()=>ge(),c("mic").onclick=async()=>{if(!ve){
await v()&&(S=!1,m==="graba"&&tt(!1),ka(),xa("Habla para probar: el fuego se mueve con tu voz.","bien"),La.abierto());return}if(m==="lista"){t(),La.cerrado(),S=!0,xa("Micrófono cerrado: si sales así, no te oyen."),ka();
return}zn()},c("aire").onclick=Ha,c("grabarme").onclick=ge,c("entrada").addEventListener("submit",n=>{n.preventDefault(),ga()}),c("ver").onclick=n=>{let C=c("clave"),N=C.type==="password";C.type=N?"text":"password",n.currentTarget.
setAttribute("aria-pressed",String(N)),n.currentTarget.setAttribute("aria-label",N?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(n=>c(n).addEventListener("input",()=>{Fe=!1,c("entrada-bien").hidden=
!0,zt(n==="usuario"&&/@/.test(c("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),Ja("")})),c("titulo").addEventListener("input",()=>{u.titulo=c("titulo").value,T(),Ja(""),an()}),c("h\
abla").addEventListener("input",()=>{u.habla=c("habla").value,T()}),c("cambiar").onclick=()=>{po(),mo(),u.emisiones&&u.emisiones[0]&&(Object.assign(u.emisiones[0],{t:u.titulo,h:u.habla}),T());let n=c("cambiar");n.textContent=
"Cambiado",setTimeout(()=>{n.textContent="Cambiar lo que ven los oyentes"},1800)},c("cual").onchange=n=>{ye=n.target.value,V=0,da=me.has(n.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,
"")),ve&&v()},b.querySelectorAll("[data-modo]").forEach(n=>{n.onclick=()=>{u.modo=n.dataset.modo,T(),ee(),ka(),ve&&v()}}),c("vol").oninput=n=>{u.vol=Number(n.target.value),T(),Me&&Ce(Ge,u.vol/100)},c("kbps").onchange=n=>{
u.kbps=Number(n.target.value),T()},c("copia").onchange=n=>{u.copia=n.target.checked,T()},c("anuncia").onchange=n=>{u.anuncia=n.target.checked,T()},b.querySelectorAll("[data-ver]").forEach(n=>{n.onclick=()=>Ua(n.dataset.ver)}),
b.querySelectorAll(".cb-lados button").forEach(n=>{n.onclick=()=>Ua(n.dataset.lado)}),["centro","derecha"].forEach(n=>b.querySelectorAll(".cb-pest [data-"+n+"]").forEach(C=>{C.onclick=()=>Ht(n,C.dataset[n])})),b.querySelector(
".cb-alto a").addEventListener("click",n=>{window.innerWidth<900&&["programa","radio","reportes"].includes(b.dataset.vista)&&(n.preventDefault(),Ua("mic"))}),window.ResizeObserver){let n=new ResizeObserver(sn);n.observe(
b.querySelector(".cb-barra")),n.observe(b.querySelector(".cb-alto"))}window.addEventListener("resize",qn),window.visualViewport&&["resize","scroll"].forEach(n=>window.visualViewport.addEventListener(n,sn)),b.querySelectorAll(
"[data-ir]").forEach(n=>{n.onclick=()=>{n.dataset.ir==="mic"?(Ua("mic"),ve||c("mic").click()):Ja("",n.dataset.ir)}}),b.addEventListener("click",n=>{let C=n.target.closest("[data-hoja]");if(C){let[N,he]=Cs(e,s)[C.dataset.
hoja];gt(N,he)}else n.target.id==="cb-hoja"&&m!=="conectando"&&Fa()}),document.addEventListener("keydown",n=>{if(n.key==="Escape"&&!c("hoja").hidden&&m!=="conectando"){Fa();return}if(c("hoja").hidden&&(Aa.tecla(n)||Ka.tecla(
n)||Ta.tecla(n)||Lt.tecla(n))||Aa.abierta()||Ka.abierta()||Ta.abierta()||Lt.abierta())return;let C=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!=="range",N=!n.ctrlKey&&!n.
metaKey&&!n.altKey&&!C&&c("hoja").hidden;if((n.key==="m"||n.key==="M")&&N&&!n.repeat&&ve&&m!=="lista"){zn();return}if((n.key==="p"||n.key==="P")&&N&&!n.repeat&&m==="graba"){Aa.alternar();return}if((n.key==="e"||n.key==="\
E")&&N&&ve){va.tecla(!0);return}if(n.shiftKey&&N&&!n.repeat&&!ha.abierta()&&/^Digit[1-9]$/.test(n.code)){n.preventDefault(),va.son.favorito(Number(n.code.slice(5))-1);return}!n.ctrlKey&&!n.metaKey&&!n.altKey&&c("hoja").hidden&&
(ha.abierta()||!C)&&ha.tecla(n)||ha.abierta()||(n.key==="o"||n.key==="O")&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&c("hoja").hidden&&La.alternar()}),document.
addEventListener("keyup",n=>{(n.key==="e"||n.key==="E")&&va.tecla(!1)}),window.addEventListener("blur",()=>va.tecla(!1)),H(),c("titulo").value=u.titulo||"",c("habla").value=u.habla||"",c("vol").value=u.vol,c("kbps").value=
String(u.kbps),c("copia").checked=u.copia!==!1,c("anuncia").checked=u.anuncia!==!1,u.usuario&&(c("usuario").value=u.usuario,c("usuario").autocomplete="username",c("clave").autocomplete="current-password"),location.pathname.
indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&xa("Estás en la dirección antigua. Mejor abre la cabina en "+e.officialHost+".","ojo");let Co=li({$:c,WEB:Mn,hoja:gt,cerrarHoja:Fa,
avisar:n=>At(n,!0),alAire:()=>m==="aire"||m==="volviendo"});Ga&&Yt()&&At("La abriste desde su ícono. Para seguir hablando mientras usas otras aplicaciones, ábrela en Safari.",!0),Ht("centro","musica"),Ht("derecha","son\
idos"),ka(),qt(),setTimeout(()=>{rt.abrir("mensajes"),Ta.mira()},1200),window.__afCabina={fase:()=>m,mudo:()=>q,confirmada:()=>ne,nivel:()=>Je,sale:()=>Ye,mesa:()=>ha._(),efectos:()=>va._(),parar:()=>va.son.pararTodo(.1),
audifonos:()=>La._(),ausencia:()=>Xa._(),marcos:()=>rt._(),grabadora:()=>Aa._(),programas:()=>Ka._(),invitados:()=>Ta._(),diario:()=>ft._(),radio:()=>Lt._(),opciones:()=>Object.assign({},u)}}var so="af:escribenos",lo="af:escribenos:mas";var rr=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],ks="Escribe tu respuesta",js={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},sr='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',qs='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',Ls='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',zs='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',xs=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${zs}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${rr.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${sr}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${Ls}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function lr(e){let a=document.documentElement,o={},w=F=>{try{return localStorage.getItem(F)||o[F]||""}catch{return o[F]||""}},s=(F,pe)=>{o[F]=pe;try{pe?localStorage.setItem(F,pe):localStorage.removeItem(F)}catch{}},
j=w(so),E={};try{E=JSON.parse(w(lo)||"{}")||{}}catch{}let l=F=>{Object.assign(E,F),s(lo,JSON.stringify(E))},b=null,c=!1,u="saludo",T={},m=new Map,G=0,S=new Set,_=0,le=!1,oe=!1,ae=600,R=!0,Z={},q=!1,O=null,y=F=>b.querySelector(
F),L=()=>window.innerWidth<760;function te(F,pe,fe){let Le=new AbortController,ve=setTimeout(()=>Le.abort(),15e3),r={};return j&&(r["X-Conversacion"]=j),pe&&(r["Content-Type"]="application/json"),fetch(e.api+(fe||""),{method:F,
mode:"cors",credentials:"omit",cache:"no-store",headers:r,body:pe?JSON.stringify(pe):void 0,signal:Le.signal}).then(D=>(D.status===204?Promise.resolve({}):D.json().catch(()=>({}))).then(U=>{if(!D.ok){let g=new Error(U.message||
"No se pudo. Prueba otra vez en un momento.");throw g.suyo=!0,g}return U})).finally(()=>clearTimeout(ve))}let Ae=()=>{let F=0;return m.forEach(pe=>{F=Math.max(F,pe.id)}),F},ne=()=>{let F=0;return m.forEach(pe=>{!pe.mio&&
pe.id>(E.visto||0)&&F++}),F};function W(F,pe){pe&&(m=new Map);let fe=ne();if((F.mensajes||[]).forEach(Le=>m.set(Le.id,Le)),G=F.vistoHasta||0,S=new Set(F.atendidos||[]),F.maximo&&(ae=F.maximo),R=F.abierto!==!1,b){y(".af-c\
-saludo").textContent=F.saludo||"";let Le=y(".af-c-preg"),ve=Le.hidden?"":Le.querySelector("span").textContent;Le.hidden=!F.pregunta||!R,Le.querySelector("span").textContent=F.pregunta||"",!F.pregunta&&u==="opinion"&&Me(
"saludo"),F.pregunta&&F.pregunta!==ve&&c&&De(),!E.nombre&&F.nombre&&l({nombre:F.nombre,lugar:F.lugar||""}),Ve()}ne()>fe&&!c&&e.aviso("Te contestaron en la radio"),ie()}function qe(F){if(clearTimeout(_),le||document.hidden)
return Fe();le=!0;let pe=Ae();te("GET",null,!F&&pe?"?desde="+pe:"").then(fe=>{W(fe,F),c&&ia("")},fe=>{c&&F&&!m.size&&ia(navigator.onLine===!1?"Este equipo está sin internet.":fe.suyo?fe.message:"No se pudo abrir la conv\
ersación. Seguimos intentando.")}).then(()=>{le=!1,Fe()})}function Fe(){if(clearTimeout(_),document.hidden)return;let F=c?6e3:j&&Date.now()-(E.escribio||0)<108e5?3e4:0;F&&(_=setTimeout(qe,F))}let Ne=F=>{let pe=new Date(
F),fe=pe.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return pe.toDateString()===new Date().toDateString()?fe:pe.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+fe},ia=F=>{let pe=y(".af-c-\
mal");pe.hidden=!F,pe.textContent=F||""},Oe=()=>{let F=y(".af-c-lista");return F.scrollHeight-F.scrollTop-F.clientHeight<60},De=()=>{let F=y(".af-c-lista");F.scrollTop=F.scrollHeight};function Ve(){let F=Oe(),pe=y(".af-c\
-mens"),fe=[...m.values()].sort((ve,r)=>ve.id-r.id),Le=JSON.stringify([fe.map(ve=>ve.id),G,[...S],Z]);if(y(".af-c-fuera").hidden=!fe.length,y(".af-c-pie").hidden=!R,pe.dataset.huella!==Le){pe.dataset.huella=Le,pe.textContent=
"";for(let ve of fe){let r=document.createElement("div"),D=document.createElement("p"),U=document.createElement("small");if(r.className="af-c-m "+(ve.mio?"mio":"suyo"),D.textContent=ve.texto,U.textContent=ve.mio?[js[ve.tipo]||
"",Ne(ve.cuando),S.has(ve.id)?"Atendido":ve.id<=G?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+Ne(ve.cuando),r.append(D,U),pe.append(r),Z[ve.id]){let g=document.createElement("p");g.className="af-c-urge",
/988/.test(Z[ve.id])?g.innerHTML=sr:g.textContent=Z[ve.id],pe.append(g)}}F&&De()}}function ie(){let F=document.getElementById("af-escribe"),pe=c?0:ne();if(!F)return;F.classList.toggle("af-nuevo",!!pe);let fe=F.querySelector(
"small"),Le=pe?"Te contestaron. Toca para leer":"Saluda o pide oración";fe.textContent!==Le&&(fe.textContent=Le)}function Pe(){let F=document.getElementById("af-envivo"),pe=a.classList.contains("af-envivo")&&F&&!F.hidden?
[F.querySelector("b"),F.querySelector("span")].map(ve=>ve?ve.textContent.trim():"").filter(Boolean).join(" · "):"",fe=pe?"En vivo: "+pe:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",Le=document.getElementById(
"af-c-sub");Le.textContent!==fe&&(Le.textContent=fe),b.classList.toggle("af-c-suena",e.sonando())}function Me(F){u=F,b.querySelectorAll("[data-tipo]").forEach(fe=>fe.setAttribute("aria-pressed",String(fe.dataset.tipo===F)));
let pe=rr.find(fe=>fe[0]===F);y("textarea").placeholder=pe?pe[2]:ks,y(".af-c-pie > .af-c-urge").hidden=F!=="oracion",y("select").value=T[F]||(F==="oracion"?"no":"nombre"),y(".af-c-preg").classList.toggle("on",F==="opinio\
n"),Oe()&&requestAnimationFrame(De)}function ra(){let F=E.sabe&&!q;y(".af-c-quien").hidden=!!F,y(".af-c-soy").hidden=!F,y(".af-c-soy span").textContent=[E.nombre,E.lugar].filter(Boolean).join(" · ")||"Escribes sin nombr\
e",y(".af-c-soy button").textContent=E.nombre?"Cambiar":"Poner mi nombre",y("[name=nombre]").value=E.nombre||"",y("[name=lugar]").value=E.lugar||""}function Xe(){let F=y("textarea");F.style.height="auto",F.style.height=Math.
min(F.scrollHeight,132)+"px";let pe=F.value.length,fe=y(".af-c-van");fe.hidden=pe<ae-100,fe.textContent=pe>ae?"Te pasaste por "+(pe-ae)+" letras.":"Te quedan "+(ae-pe)+" letras.",fe.classList.toggle("mucho",pe>ae)}function se(){
let F=window.visualViewport;if(!F||!c)return;let pe=L()&&window.innerHeight-F.height>130&&F.scale<1.1;b.classList.toggle("af-c-teclado",pe),b.style.setProperty("--abajo",pe?Math.max(0,window.innerHeight-F.height-F.offsetTop)+
"px":"0px"),b.style.setProperty("--alto",pe?Math.round(F.height-6)+"px":""),pe&&De()}function Ue(){let F=y("textarea"),pe=F.value.trim();if(oe)return;if(!pe){ia("Escribe algo primero."),F.focus();return}if(pe.length>ae)return;
if(!j){let ve=crypto.getRandomValues(new Uint8Array(32));j=btoa(String.fromCharCode(...ve)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),s(so,j)}let fe=y("[name=nombre]").value.trim(),Le=y("[name=lugar]").value.
trim();oe=!0,b.classList.add("af-c-manda"),ia(""),te("POST",{texto:pe,tipo:u,nombre:fe,lugar:Le,lectura:y("select").value,web:y(".af-c-web").value}).then(ve=>{ve.mensaje&&(m.set(ve.mensaje.id,Object.assign({mio:!0,tipo:u,
texto:pe,cuando:new Date().toISOString()},ve.mensaje)),ve.ayuda&&(Z[ve.mensaje.id]=ve.ayuda)),F.value="",l({escribio:Date.now(),nombre:fe,lugar:Le,sabe:!0}),q=!1,ra(),Xe(),u==="opinion"&&Me("saludo"),Ve(),De()},ve=>ia(ve.
suyo?ve.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{oe=!1,b.classList.remove("af-c-manda"),Fe()})}
function $e(F){let pe=y(".af-c-fuera");if(F==="pide"){pe.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',De();return}
let fe=()=>{pe.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if(F==="no")return fe();te("DELETE").then(()=>{j="",s(so,""),E={},s(lo,""),m=new Map,Z={},fe(),ra(),Ve(),ie(),e.aviso("\
Tu conversación se borró")},Le=>{fe(),ia(Le.suyo?Le.message:"No se pudo borrar. Prueba otra vez.")})}function Ge(){let F=document.createElement("div");F.innerHTML=xs,b=F.firstElementChild,document.body.append(b);let pe=document.
createElement("div");pe.id="af-c-sombra",pe.onclick=we,b.before(pe),b.addEventListener("click",fe=>{let Le=fe.target.closest("button");Le&&(Le.classList.contains("af-c-x")?we():Le.classList.contains("af-c-radio")?(e.tocar(),
setTimeout(Pe,300)):Le.dataset.tipo?(Me(Le.dataset.tipo),L()||y("textarea").focus()):Le.dataset.borra?$e(Le.dataset.borra):Le.parentNode.classList.contains("af-c-preg")?(Me("opinion"),y("textarea").focus()):Le.parentNode.
classList.contains("af-c-soy")&&(q=!0,ra(),y("[name=nombre]").focus()))}),y("form").addEventListener("submit",fe=>{fe.preventDefault(),Ue()}),y("textarea").addEventListener("input",()=>{Xe(),ia("")}),y("textarea").addEventListener(
"keydown",fe=>{fe.key==="Enter"&&!fe.shiftKey&&!fe.isComposing&&!L()&&(fe.preventDefault(),Ue())}),y("select").addEventListener("change",()=>{T[u]=y("select").value}),b.addEventListener("keydown",fe=>{fe.key==="Escape"&&
(fe.stopPropagation(),we())}),window.visualViewport&&["resize","scroll"].forEach(fe=>window.visualViewport.addEventListener(fe,se)),Me("saludo"),ra()}function x(){if(c)return;b||Ge(),O=document.activeElement,c=!0;let F=document.
getElementById("af-toast");F&&F.classList.remove("show"),b.hidden=!1,a.classList.add("af-chat-abierto"),Pe(),Ve(),De(),ie(),se(),L()?b.querySelector(".af-c-x").focus({preventScroll:!0}):y("textarea").focus(),_e(),qe(!0)}
function we(){c&&(_e(),c=!1,b.hidden=!0,a.classList.remove("af-chat-abierto"),ie(),Fe(),O&&O.focus&&O.focus({preventScroll:!0}))}function _e(){let F=Ae();F>(E.visto||0)&&l({visto:F})}function Qe(){if(document.getElementById(
"af-escribe"))return;let F=document.querySelector(".public-page .radio-control-play-button");if(!F)return;let pe=document.createElement("button");pe.id="af-escribe",pe.type="button",pe.innerHTML=qs+'<span><b>Escríbenos</\
b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>',pe.onclick=x,F.after(pe),ie()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(_);return}(c||j&&Date.now()-
(E.escribio||0)<108e5)&&qe()}),setInterval(()=>{c&&(Pe(),_e())},1e3),j&&qe(!0),{poner:Qe,abrir:x,cerrar:we,abierta:()=>c,ocupado:()=>c||!!(b&&y("textarea").value.trim())}}var co="af:oyente",Ps="af:escribenos";var cr="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",ur=e=>{let a=new Uint8Array(e);return(window.crypto||window.msCrypto).getRandomValues(a),Array.from(a,o=>cr[o%cr.length]).join("")};function Ds(e,a){let o=/iPad/.
test(e)||/Macintosh/.test(e)&&a>1,w=/Android/.test(e);return{tipo:o||w&&!/Mobile/.test(e)?"tableta":w||/iPhone|iPod/.test(e)?"telefono":"computadora",sistema:o?"iPad":/iPhone|iPod/.test(e)?"iPhone":w?"Android":/CrOS/.test(
e)?"ChromeOS":/Windows/.test(e)?"Windows":/Macintosh/.test(e)?"Mac":/Linux/.test(e)?"Linux":""}}function dr(e){let a={},o=R=>{try{return localStorage.getItem(R)||a[R]||""}catch{return a[R]||""}},w=o(co),s="",j="",E=0,l=0,
b=0,c=0,u=!1,T=!navigator.webdriver&&!!window.fetch,m=0;/^[A-Za-z0-9_-]{32}$/.test(w)||(w="");let G=()=>{if(!w){w=ur(32),a[co]=w;try{localStorage.setItem(co,w)}catch{}}return w},S=Ds(navigator.userAgent,navigator.maxTouchPoints||
0),_="";try{_=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}function le(R,Z){b=Date.now();let q={aparato:G(),rato:j,s:Math.round(E),zona:_,tipo:S.tipo,sistema:S.sistema,en:e.en(),fin:!!R};s&&(q.pase=s);let O=!Z&&
!u?o(Ps):"",y={"Content-Type":"text/plain"};O&&(y["X-Conversacion"]=O);let L=j;try{fetch(e.api,{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",keepalive:!O,headers:y,body:JSON.stringify(q)}).then(te=>{te.ok?
(m++,O&&L===j&&(u=!0)):(te.status===404||te.status===403)&&(T=!1)},()=>{})}catch{}}function oe(R){j&&b&&le(!0,R),j="",E=b=c=0,u=!1}function ae(){if(!T)return;let R=Date.now();e.suena()?(j?E+=Math.min(6e4*1.5,R-l)/1e3:(j=
ur(16),E=0),c=0,(b?R-b>=6e4:E>=4)&&le()):j&&(c||(c=R),(!e.quiere()||R-c>9e4)&&oe()),l=R}return setInterval(ae,1e3),window.addEventListener("pagehide",()=>{T&&(ae(),oe(!0))}),{pase:R=>{let Z=typeof R=="string"&&R.length<=
200?R:"";Z&&Z!==s&&(s=Z,j&&b&&le())},_:()=>({rato:j,s:E,mando:b,mandados:m,conto:u,sirve:T,pase:!!s,aparato:S,zona:_})}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="37";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var v="";try{var t=location.ancestorOrigins;t&&t.length&&(v=t[0])}catch{}if(!v)try{v=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(v)?v:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(v){v.preventDefault(),window.__afInstallPrompt=
v;var t=document.getElementById("af-cta-install");t&&t.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),w=/[?&]afforce=1/.test(location.search),s=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);s&&document.documentElement.classList.add("af-account");var j="Vol\
vemos en un momento";s||(function(){var v=window.vueComponent;function t(f){return typeof f!="function"?f:function(A,M){try{M.locale="es_ES",M.localeShort="es",M.localeWithDashes="es-US";var B=M.componentProps&&M.componentProps.
player;B&&!B.offlineText&&(B.offlineText=j)}catch{}return f.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return v},set:function(f){v=t(f)}}),v&&(window.vueComponent=
v)}catch{}})();var E=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),l=E&&/[?&]original=1/.test(location.search),b=E&&!l,c=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),u=!s&&/^(embed|history|embed-requests)$/.test(c),T=!s&&/^(podcasts?|ondemand)(\/|$)/.test(c);if(u?document.documentElement.classList.add("af-widget"):T?document.documentElement.classList.add("af-segunda"):!s&&!E&&
document.documentElement.classList.add("af-radio"),c==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(b){document.documentElement.classList.add("af-cabina");var m=function(){var v=document.
getElementById("webdj");return v&&(v.id="webdj-original",v.hidden=!0),!!v};if(!m()){var G=new MutationObserver(function(){m()&&G.disconnect()});G.observe(document.documentElement,{childList:!0,subtree:!0})}}var S=(function(){
try{return window.self!==window.top}catch{return!0}})();S&&document.documentElement.classList.add("af-embedded");var _=!S&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);_&&document.documentElement.classList.add("af-standalone");var le=!1,oe=null,ae="";if(S){window.addEventListener("message",function(v){if(!(v.source!==window.parent||v.origin!==e.webOrigin)){var t=v.data;t&&t.af==="w\
eb"&&t.tipo==="hola"?le=!0:t&&t.af==="web"&&t.tipo==="pase"&&(ae=t.pase,oe&&oe.pase(ae))}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function R(v){if(!le)return!1;try{return window.parent.
postMessage({af:"radio",tipo:"ir",ruta:v},e.webOrigin),!0}catch{return!1}}function Z(v){try{window.open(v,"_blank","noopener")}catch{}}(function(){var v=document.querySelector('meta[name="theme-color"]');v||(v=document.createElement(
"meta"),v.name="theme-color",document.head.appendChild(v)),v.content=e.themeColor,s||(document.title=E?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var q=(function(){var v,t,f,A,M=0,
B=!1,re=0,$=0,H,X,de,Se,be,ue=[],Je=0,sa=.75,fa=.75,wa=12,ya=new Float32Array(wa*3),ja=1e3/30,_a=!1,Ra="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Pa=["precision highp floa\
t;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+wa+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*437\
58.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float \
fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," floa\
t m=M(uv);"," float th=0.0;"," for(int i=0;i<"+wa+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1))\
;"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5\
)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," \
col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,\
0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0\
,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function d(Te,Ye){var na=t.createShader(Te);return t.shaderSource(na,Ye),t.compileShader(na),t.getShaderParameter(na,t.COMPILE_STATUS)?na:(console.warn("[af13]",t.getShaderInfoLog(na)),null)}function P(){var Te=d(t.VERTEX_SHADER,
Ra),Ye=d(t.FRAGMENT_SHADER,Pa);if(!Te||!Ye||(f=t.createProgram(),t.attachShader(f,Te),t.attachShader(f,Ye),t.linkProgram(f),!t.getProgramParameter(f,t.LINK_STATUS)))return!1;t.useProgram(f);var na=t.createBuffer();t.bindBuffer(
t.ARRAY_BUFFER,na),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);var ke=t.getAttribLocation(f,"p");return t.enableVertexAttribArray(ke),t.vertexAttribPointer(ke,2,t.FLOAT,!1,0,0),H=t.
getUniformLocation(f,"uTime"),X=t.getUniformLocation(f,"uTrail"),de=t.getUniformLocation(f,"uAspect"),Se=t.getUniformLocation(f,"uBoost"),A=t.createTexture(),t.bindTexture(t.TEXTURE_2D,A),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,
t.RGBA,t.UNSIGNED_BYTE,qo()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(
t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.uniform1i(t.getUniformLocation(f,"uMask"),0),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),!0}function Q(Te){if(be=Te,v=document.createElement("canvas"),v.
id="af-firetext-canvas",t=v.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!t||!P())return t=null,!1;Te.appendChild(v),K(),window.addEventListener("resize",K,{passive:!0}),v.addEventListener("webglcont\
extlost",function(na){na.preventDefault(),_a=!0,Be(),be.classList.remove("af-arde")}),v.addEventListener("webglcontextrestored",function(){_a=!1,P()&&(K(),a?Re():document.hidden||Ie())});function Ye(na,ke){var la=be.getBoundingClientRect(),
ca=(na-la.left)/la.width,p=1-(ke-la.top)/la.height;ca<-.1||ca>1.1||p<-.1||p>1.1||(ue.unshift({x:ca,y:p,s:1}),ue.length>wa&&(ue.length=wa),Je=performance.now())}return window.addEventListener("pointermove",function(na){Ye(
na.clientX,na.clientY)},{passive:!0}),window.addEventListener("touchmove",function(na){var ke=na.touches[0];ke&&Ye(ke.clientX,ke.clientY)},{passive:!0}),!0}function K(){if(v){var Te=Math.min(window.devicePixelRatio||1,o?
3:2),Ye=v.clientWidth||700,na=v.clientHeight||350;v.width=Math.round(Ye*Te),v.height=Math.round(na*Te),t.viewport(0,0,v.width,v.height),de&&(t.useProgram(f),t.uniform1f(de,Ye/na))}}function Ee(Te){if(B&&(w?M=setTimeout(function(){
Ee(performance.now())},50):M=requestAnimationFrame(Ee),!(!w&&Te-$<ja))){$=Te,re||(re=Te);var Ye=(Te-re)/1e3;sa+=(fa-sa)*.06,Te-Je>2200&&(ue.unshift({x:.5+.38*Math.sin(Ye*.5),y:.62+.18*Math.sin(Ye*.33+1.7),s:.6}),ue.length>
wa&&(ue.length=wa));for(var na=0;na<wa;na++){var ke=ue[na];ke?(ke.s*=.945,ya[na*3]=ke.x,ya[na*3+1]=ke.y,ya[na*3+2]=ke.s):ya[na*3+2]=0}t.uniform1f(H,Ye),t.uniform1f(Se,sa),t.uniform3fv(X,ya),t.drawArrays(t.TRIANGLE_STRIP,
0,4),be.classList.add("af-arde")}}function Ie(){B||!t||_a||(B=!0,$=0,w?M=setTimeout(function(){Ee(performance.now())},30):M=requestAnimationFrame(Ee))}function Be(){w||(B=!1,M&&(cancelAnimationFrame(M),clearTimeout(M)),M=
0)}function Re(){!t||_a||(t.uniform1f(H,6),t.uniform1f(Se,.9),ya[0]=.5,ya[1]=.6,ya[2]=.9,t.uniform3fv(X,ya),t.drawArrays(t.TRIANGLE_STRIP,0,4),be.classList.add("af-arde"))}return{mount:function(Te){Te.setAttribute("role",
"img"),Te.setAttribute("aria-label","Avivando el Fuego"),Te.innerHTML=xn("grande");var Ye=!1;try{Ye=Q(Te)}catch{}Ye&&(a?Re():Ie())},play:function(){a||Ie()},pause:Be,setIntensity:function(Te){fa=.55+Math.max(0,Math.min(1,
Te))*.75}}})(),O=(function(){var v=28,t=[],f,A=0,M=!1,B=0;function re(H){f=document.createElement("div"),f.id="af-viz";for(var X=0;X<v;X++){var de=document.createElement("span");de.className="af-viz-bar",f.appendChild(de),
t.push(de)}H.appendChild(f)}function $(){if(M){var H=0;B+=.06;for(var X=0;X<v;X++){var de=.45+.4*Math.sin(B+X*.5)*Math.sin(B*.7+X);de=.15+Math.abs(de)*.85,t[X].style.transform="scaleY("+de.toFixed(3)+")",H+=de}q.setIntensity(
H/v||0),w?A=setTimeout($,90):A=requestAnimationFrame($)}}return{mount:function(H){re(H)},play:function(){M||(M=!0,$())},pause:function(){w||(M=!1,A&&(cancelAnimationFrame(A),clearTimeout(A)),A=0)}}})();function y(v){var t=document.
createElement("div");return t.innerHTML=v.trim(),t.firstChild}var L='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="\
M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',te='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-h\
idden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Ae='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" st\
roke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',ne='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" str\
oke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" \
r="1"/></svg>',W='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></sv\
g>',qe='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id\
="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+ne+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+L+'<span>Ministe\
rio</span></a><button id="af-cta-share" type="button">'+te+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+Ae+"<span>Instalar app</span></button></div></header>",Fe='<div id="af-np" class="af-\
overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p>\
<div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',Ne='<div id="af-inst" class="af-overlay"><div class="af-s\
heet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af\
-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><l\
i>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></d\
iv><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</\
li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).<\
/li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',ia='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cer\
rar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button \
class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-can\
cel" type="button" hidden>Quitar el temporizador</button></div></div>',Oe='<div id="af-toast" role="status" aria-live="polite"></div>',De='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del min\
isterio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-mini\
stry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+L+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></se\
ction>',Ve=(function(){var v=[1e3,2e3,4e3,8e3,15e3,3e4],t=12e3,f=15e3,A=2e4,M="/listen/"+e.shortcode+"/",B="/hls/"+e.shortcode+"/",re={normal:[["mp3",M+"radio.mp3"],["hls",B+"aac_hifi.m3u8"],["aac",M+"ligero.aac"]],ligero:[
["aac",M+"ligero.aac"],["hls",B+"aac_lofi.m3u8"],["mp3",M+"radio.mp3"]]},$=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,H={},X=0;(function(){try{var Ze=JSON.parse(localStorage.
getItem("af:senal")||"null");Ze&&Ze.ua===navigator.userAgent&&Ze.no.forEach(function(oa){H[oa]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(H.mp3=2)})();var de=null,Se=!1,be="idle",ue=0,Je=0,sa=0,fa=0,wa=0,ya=0,
ja=0,_a=-1,Ra=0,Pa=P(),d=[];function P(){try{var Ze=localStorage.getItem("af:calidad");if(Ze==="normal"||Ze==="ligero")return Ze}catch{}var oa=navigator.connection;return oa&&(oa.saveData||/(^|-)(2g|3g)$/.test(String(oa.
effectiveType||"")))?"ligero":"normal"}function Q(){for(var Ze=[],oa=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),ba=0;ba<oa.length;ba++)oa[ba]&&Ze.indexOf(oa[ba])<
0&&Ze.push(oa[ba]);return Ze}function K(){for(var Ze=re[Pa],oa=0;oa<Ze.length;oa++)if(!H[Ze[oa][0]])return Ze[oa];return H={},Ze[0]}function Ee(Ze){if(Se){H[K()[0]]=Ze;for(var oa=0,ba=re[Pa];oa<ba.length;oa++)if(!H[ba[oa][0]]){
na();return}ge()}}function Ie(){var Ze=Q(),oa=K(),ba=Ze[Je%Ze.length]+oa[1];return oa[0]==="hls"?ba:ba+"?af="+Date.now()}function Be(Ze){be!==Ze&&(be=Ze,Re())}function Re(){for(var Ze=0;Ze<d.length;Ze++)try{d[Ze](be)}catch{}}
function Te(){return v[Math.min(Math.max(ue,1)-1,v.length-1)]}function Ye(){return de||(de=new Audio,de.preload="none",de.setAttribute("playsinline",""),de.addEventListener("playing",ke),de.addEventListener("timeupdate",
ca),de.addEventListener("waiting",k),de.addEventListener("stalled",k),de.addEventListener("progress",function(){!X&&de.readyState===0&&(X=setTimeout(function(){de.readyState===0&&Ee(2)},$))}),de.addEventListener("error",
function(){de.getAttribute("src")&&(Se&&K()[0]==="hls"?Ee(1):ge())}),de.addEventListener("ended",function(){ge()}),de.addEventListener("pause",xe),Sa(),de)}function na(){if(clearTimeout(sa),clearTimeout(fa),clearTimeout(
X),sa=X=0,!!Se){if(Ye(),navigator.onLine===!1){Be("offline");return}Be(ue?"reconnecting":"connecting"),Ra=Date.now()+1500;try{de.pause()}catch{}de.src=Ie(),ja=Date.now(),_a=-1;var Ze=null;try{Ze=de.play()}catch{}Ze&&Ze.catch&&
Ze.catch(function(oa){if(Se){var ba=oa&&oa.name;if(ba!=="AbortError"){if(ba==="NotAllowedError"){Be("tap");return}ge()}}}),fa=setTimeout(ge,f),J()}}function ke(){clearTimeout(fa),ja=Date.now(),Be("playing"),la(),clearTimeout(
wa),ue&&(wa=setTimeout(function(){ue=0,Re()},A))}function la(){var Ze=[];for(var oa in H)H[oa]===2&&Ze.push(oa);try{Ze.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:Ze}))}catch{}}function ca(){
var Ze=de.currentTime;Ze!==_a&&(_a=Ze,ja=Date.now(),Se&&(be==="buffering"||be==="reconnecting"||be==="connecting")&&!de.paused&&Be("playing"))}var p=0;function k(){p||!Se||be!=="playing"||de.readyState>2||(p=setTimeout(function(){
p=0,Se&&be==="playing"&&de.readyState<3&&Be("buffering")},450))}function J(){clearInterval(ya),ya=setInterval(function(){if(!Se){clearInterval(ya),ya=0;return}(be==="playing"||be==="buffering")&&Date.now()-ja>t&&ge()},2e3)}
function ge(){if(Se&&!(be==="reconnecting"&&sa)){clearTimeout(fa),clearTimeout(wa),clearTimeout(X);for(var Ze in H)H[Ze]===1&&delete H[Ze];if(ue++,Je++,navigator.onLine===!1){Be("offline");return}Be("reconnecting"),sa=setTimeout(
na,Te())}}function xe(){!Se||Date.now()<Ra||be==="reconnecting"&&sa||(clearTimeout(fa),ue++,Be("reconnecting"),sa=setTimeout(na,ue<=1?1500:Te()))}function je(){Se=!0,ue=0,Je=0,Ye(),na(),Pe.manejar(),Pe.actualizar()}function aa(){
if(Se=!1,clearTimeout(sa),clearTimeout(fa),clearTimeout(wa),clearTimeout(X),clearInterval(ya),sa=fa=wa=ya=0,de){Ra=Date.now()+1500;try{de.pause()}catch{}de.removeAttribute("src");try{de.load()}catch{}}Be(de?"paused":"idl\
e")}function ma(){Se&&be!=="tap"?aa():je()}function ga(Ze){if(!(Ze!=="normal"&&Ze!=="ligero")){try{localStorage.setItem("af:calidad",Ze)}catch{}Ze!==Pa&&(Pa=Ze,Je=0,Se&&(ue=0,na()),Re())}}function Sa(){if(de){var Ze=document.
querySelector('.radio-control-volume-slider input[type="range"]');if(Ze){var oa=Number(Ze.value)/(Number(Ze.max)||100);isFinite(oa)&&(de.volume=Math.max(0,Math.min(1,oa)))}var ba=document.querySelector(".radio-control-vo\
lume button");if(ba){var Ia=String(ba.getAttribute("aria-label")||ba.getAttribute("title")||"").toLowerCase();de.muted=!!Ia&&!/^(silenciar|mute)/.test(Ia)}}}function Ha(Ze){var oa=Ze.closest&&Ze.closest(".dropdown");if(oa){
var ba=oa.querySelector(".dropdown-toggle"),Ia=oa.querySelector(".dropdown-menu");ba&&(ba.classList.remove("show"),ba.setAttribute("aria-expanded","false")),Ia&&Ia.classList.remove("show")}}var qa={connecting:"Conectando\
 con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Na(){var Ze=document.documentElement,oa=Se&&be!==
"tap";Ze.classList.toggle("af-sonando",oa),Ze.classList.toggle("af-ocupado",oa&&be!=="playing");var ba=document.querySelector(".radio-control-play-button");if(ba){var Ia=oa?"Pausar la radio":"Escuchar la radio",en=oa?be===
"playing"?"Detener":be==="offline"?"Sin internet":be==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";ba.getAttribute("data-af")!==en&&ba.setAttribute("data-af",en),ba.getAttribute("aria-label")!==Ia&&(ba.setAttribute(
"aria-label",Ia),ba.setAttribute("title",Ia))}var ut=document.getElementById("af-estado"),Vt=document.querySelector(".radio-controls");if(!ut&&Vt&&(ut=y('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),Vt.
insertAdjacentElement("afterend",ut)),ut){var vt=Se?be==="reconnecting"?ue>2?"Se cortó la señal · reconectando sola (intento "+ue+")…":"Se cortó la señal · volviendo a conectar…":qa[be]||"":"";ut.textContent!==
vt&&(ut.textContent=vt),ut.hidden=!vt}var St=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(St&&St.firstChild&&St.firstChild.nodeType===3){var dt=Pa==="ligero"?"Ahorra datos":"Calidad normal";
St.firstChild.nodeValue!==dt&&(St.firstChild.nodeValue=dt)}}function Qa(){document.addEventListener("click",function(oa){var ba=oa.target;if(!(!ba||!ba.closest)){if(ba.closest(".radio-control-play-button")){oa.preventDefault(),
oa.stopImmediatePropagation(),ma();return}var Ia=ba.closest(".radio-control-select-stream .dropdown-item");if(Ia){oa.preventDefault(),oa.stopImmediatePropagation(),ga(/ahorra|ligero|64\s?kbps|\.aac/i.test(Ia.textContent||
"")?"ligero":"normal"),Ha(Ia),Na();return}ba.closest(".radio-control-volume button")&&setTimeout(Sa,0)}},!0),document.addEventListener("input",function(oa){oa.target&&oa.target.closest&&oa.target.closest(".radio-control-\
volume-slider")&&Sa()},!0),window.addEventListener("online",function(){Se&&be!=="playing"&&(ue=Math.max(ue,1),na())}),window.addEventListener("offline",function(){Se&&be!=="playing"&&(clearTimeout(sa),sa=0,Be("offline"))});
function Ze(){document.hidden||!Se||(be==="reconnecting"||be==="offline"||de&&de.paused&&be!=="tap"||(be==="playing"||be==="buffering")&&Date.now()-ja>t)&&(ue=Math.max(ue,1),na())}document.addEventListener("visibilitycha\
nge",Ze),window.addEventListener("pageshow",Ze),window.addEventListener("focus",Ze),d.push(function(){Na(),Pe.actualizar()})}return{instalar:Qa,play:je,pause:aa,toggle:ma,pintar:Na,ponerCalidad:ga,estado:function(){return be},
sonando:function(){return Se&&be!=="tap"},calidad:function(){return Pa},_audio:function(){return de},_intento:function(){return ue},_forma:function(){return K()[0]}}})();function ie(v){return String(v||"").replace(/\|/g,
" ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi," ").replace(/\s{2,}/g," ").replace(
/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var Pe=(function(){var v="mediaSession"in navigator?navigator.mediaSession:null,t="",f=null,A=0;function M(){if(!v)return;function H(X,de){try{v.setActionHandler(X,de)}catch{}}
H("play",function(){Ve.play()}),H("pause",function(){Ve.pause()}),H("stop",function(){Ve.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(X){H(X,null)})}function B(){var H=Ge();
return f&&(!H.title||f.at>Date.now()-3e4)&&(H={title:f.title||H.title,artist:f.artist||H.artist,art:f.art||H.art}),H}function re(){if(v){var H=B(),X=ie(H.title)||e.station,de=ie(H.artist)||(H.title?e.station:e.tagline),Se=H.
art||e.logo,be=X+"|"+de+"|"+Se,ue=v.metadata,Je=!!ue&&ue.title===X&&ue.artist===de&&!!ue.artwork&&ue.artwork.length===6;if((be!==t||!Je)&&typeof window.MediaMetadata=="function")try{v.metadata=new window.MediaMetadata({title:X,
artist:de,album:e.station,artwork:[96,128,192,256,384,512].map(function(sa){return{src:Se,sizes:sa+"x"+sa}})}),t=be}catch{}try{v.playbackState=Ve.sonando()?"playing":Ve.estado()==="idle"?"none":"paused"}catch{}clearTimeout(
A),Ve.sonando()&&(A=setTimeout($,2e4))}}function $(){!window.fetch||!Ve.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(H){return H.json()}).then(function(H){var X=H&&H.now_playing&&H.now_playing.
song;X&&(f={title:X.title||X.text||"",artist:X.artist||"",art:X.art||"",at:Date.now()})}).catch(function(){}).then(re)}return{manejar:M,actualizar:re,consultar:$}})();!s&&!E&&Ve.instalar(),window.__afRadio=Ve;function Me(){
var v=navigator.userAgent;return/iPhone|iPad|iPod/i.test(v)?"ios":/Android/i.test(v)?"android":"desktop"}var ra='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-l\
inejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Xe=(function(){var v=0;function t(H){var X=String(H.title||H.name||"").trim();return H.
type==="streamer"?/@/.test(X)||!X?"Programa en vivo":X:/^pr[eé]dicas programadas/i.test(X)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(X)?"Adoración y ministración":/^alabanza y coros/i.test(X)?"A\
labanza y coros":X}function f(H){return new Date(H).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function A(H){var X=new Date(H),de=new Date,Se=new Date(Date.now()+
864e5);return X.toDateString()===de.toDateString()?"Hoy":X.toDateString()===Se.toDateString()?"Mañana":X.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(be){return be.toUpperCase()})}function M(H){var X=[];
return H.slice().sort(function(de,Se){return de.start_timestamp-Se.start_timestamp}).forEach(function(de){var Se=de.start_timestamp*1e3,be=Math.ceil(de.end_timestamp/300)*3e5,ue=t(de),Je=X[X.length-1];if(Je&&Je.n===ue&&Se<=
Je.f+6e4){Je.f=Math.max(Je.f,be);return}X.push({n:ue,a:Se,f:be,vivo:de.type==="streamer"})}),X}function B(H){var X=document.getElementById("af-prog-lista"),de=Date.now(),Se="";X&&(X.textContent="",M(H).filter(function(be){
return be.f>de}).forEach(function(be){var ue=be.a<=de+6e4,Je=ue?"Ahora":A(be.a);if(Je!==Se){var sa=document.createElement("li");sa.className="af-dia",sa.textContent=Je,X.appendChild(sa),Se=Je}var fa=document.createElement(
"li"),wa=document.createElement("b"),ya=document.createElement("span");if(fa.className="af-bloque"+(ue?" on":"")+(be.vivo?" vivo":""),wa.textContent=be.n,ya.textContent=(ue?"Hasta las ":f(be.a)+" a ")+f(be.f),fa.appendChild(
wa),fa.appendChild(ya),ue){var ja=document.createElement("i");ja.style.width=Math.min(100,Math.max(3,(de-be.a)/(be.f-be.a)*100))+"%",fa.appendChild(ja)}X.appendChild(fa)}),X.children.length||re("Música cristiana las 24 h\
oras."))}function re(H){var X=document.getElementById("af-prog-lista");if(X){X.textContent="";var de=document.createElement("li");de.className="af-dia",de.textContent=H,X.appendChild(de)}}function $(){_e("af-prog"),!(Date.
now()-v<6e4)&&(v||re("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(H){return H.ok?H.json():Promise.reject()}).then(function(H){v=Date.now(),B(H)}).
catch(function(){v=0,re("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:$}})(),se='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-clo\
se="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',Ue=null;function $e(){if(!(s||l||document.getElementById(
"af-hero"))){var v=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(u){we(),setInterval(function(){Ve.pintar(),Pe.actualizar()},1500);return}if(b){ir({CFG:e,letras:xn("chico"),donde:v,
limpiarTitulo:ie,movil:o});return}v.insertAdjacentElement("afterbegin",y(qe)),document.body.appendChild(y(se)),T&&document.getElementById("af-hero").appendChild(y('<a id="af-volver" href="/public/'+e.shortcode+'">Volver \
a la radio</a>')),document.body.appendChild(y(Fe)),document.body.appendChild(y(Ne)),document.body.appendChild(y(ia)),document.body.appendChild(y(Oe)),S||document.body.appendChild(y(De)),q.mount(document.getElementById("a\
f-firetext")),O.mount(document.getElementById("af-viz-mount")),a||O.play();var t=Me(),f=document.querySelector('.af-tab[data-tab="'+t+'"]'),A=document.querySelector('.af-pane[data-pane="'+t+'"]');if(f&&f.classList.add("a\
ctive"),A&&A.classList.add("active"),Ue=lr({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:D,sonando:function(){return Ve.sonando()},tocar:function(){Ve.toggle()}}),oe=dr({api:(window.AF_WEB||e.webOrigin)+
"/api/radio/escucha",quiere:function(){return Ve.sonando()},suena:function(){return Ve.estado()==="playing"},en:function(){return/\bAvivandoApp\b/.test(navigator.userAgent)?"app":le?"web":"radio"}}),ae&&oe.pase(ae),pe(),
we(),Ce(),!S&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}fe.open()}if(location.hash==="#escribenos"){try{history.replaceState(
history.state,"",location.pathname+location.search)}catch{}Ue.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Xe.abrir()}if(!S&&location.hash===
"#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}_||_e("af-inst")}}}function Ge(){function v(A){var M=document.querySelector(A);return M?(M.innerText||"").trim():""}var t=document.
querySelector("img.album_art"),f=v(".now-playing-title");return f===j&&(f=""),{title:f,artist:v(".now-playing-artist"),art:t?t.src:""}}function x(){var v=Ge();document.getElementById("af-np-art").src=v.art||"",document.getElementById(
"af-np-title").textContent=v.title||"—",document.getElementById("af-np-artist").textContent=v.artist||""}function we(){Pe.manejar(),Pe.actualizar(),Ve.pintar()}function _e(v){var t=document.getElementById(v);t&&(v==="a\
f-np"&&(x(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(x,1500)),t.classList.add("show"),document.body.style.overflow="hidden")}function Qe(v){var t=document.getElementById(v);t&&(t.classList.
remove("show"),document.body.style.overflow="",v==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function F(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.
userChoice.then(function(){window.__afInstallPrompt=null})),_e("af-inst")}function pe(){document.addEventListener("click",function(v){var t=v.target.closest&&v.target.closest("a.album-art");if(t){v.preventDefault(),_e("a\
f-np");return}if(v.target.closest&&v.target.closest("#af-cta-install")){if(v.preventDefault(),S){Z(e.radioUrl+"#instalar");return}F();return}if(v.target.closest&&v.target.closest("#af-cta-share")){v.preventDefault(),g();
return}if(v.target.closest&&v.target.closest("#af-cta-games")){if(v.preventDefault(),R(e.webGames))return;if(S){Z(e.radioUrl+"#juegos");return}fe.open();return}if(v.target.closest&&v.target.closest("#af-cta-ministry")&&R(
e.webMinistry)){v.preventDefault();return}if(v.target.closest&&v.target.closest("#af-games-x")){v.preventDefault(),fe.close(!0);return}if(v.target.closest&&v.target.closest("#af-games-play")){v.preventDefault();var f=document.
querySelector(".radio-control-play-button");f&&f.click(),setTimeout(fe.sync,250);return}if(v.target.closest&&v.target.closest("#af-prog-chip")){v.preventDefault(),Xe.abrir();return}if(v.target.closest&&v.target.closest("\
#af-timer-chip")){v.preventDefault();var A=document.getElementById("af-timer-cancel");A&&(A.hidden=!ta.end),_e("af-timer");return}var M=v.target.closest&&v.target.closest(".af-opt");if(M){ee(parseInt(M.getAttribute("data\
-min"),10));return}if(v.target.closest&&v.target.closest("#af-timer-cancel")){Y(!1);return}var B=v.target.getAttribute&&v.target.getAttribute("data-close");if(B){Qe(B);return}if(v.target.classList&&v.target.classList.contains(
"af-overlay")){Qe(v.target.id);return}var re=v.target.getAttribute&&v.target.getAttribute("data-tab");if(re){document.querySelectorAll(".af-tab").forEach(function(H){H.classList.remove("active")}),document.querySelectorAll(
".af-pane").forEach(function(H){H.classList.remove("active")}),v.target.classList.add("active");var $=document.querySelector('.af-pane[data-pane="'+re+'"]');$&&$.classList.add("active")}}),document.addEventListener("keyd\
own",function(v){v.key==="Escape"&&(Qe("af-np"),Qe("af-inst"),Qe("af-timer"))})}var fe=(function(){var v=null,t=!1,f=0;function A(){if(v){var re=da(),$=document.getElementById("af-games-play");$&&($.classList.toggle("on",
re),$.setAttribute("aria-label",re?"Pausar la radio":"Seguir la radio"));var H=Ge(),X=document.getElementById("af-games-np");X&&(X.querySelector("span").textContent=re?"La radio sigue sonando":"La radio está en pausa",X.
querySelector("b").textContent=H.title?H.title+(H.artist?" · "+H.artist:""):"")}}function M(){if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(v=v||document.getElementById("af-games"),
!(!v||t)){var re=document.getElementById("af-games-frame");if(!re.firstChild){var $=document.createElement("iframe");$.src=e.gamesUrl,$.title="Juegos del ministerio",$.setAttribute("allow","fullscreen; autoplay; gamepad;\
 screen-wake-lock; clipboard-write"),$.setAttribute("allowfullscreen",""),re.appendChild($)}v.hidden=!1,t=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}A(),clearInterval(
f),f=setInterval(A,2e3)}}function B(re){if(!(!v||!t)&&(v.hidden=!0,t=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(f),f=0,re))try{history.state&&history.state.afGames&&history.back()}catch{}}
return window.addEventListener("popstate",function(){t&&B(!1)}),{open:M,close:B,sync:A}})(),Le=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function ve(){
for(var v=document.querySelectorAll(".radio-control-select-stream"),t=0;t<v.length;t++)for(var f=document.createTreeWalker(v[t],NodeFilter.SHOW_TEXT,null),A;A=f.nextNode();){var M=(A.nodeValue||"").trim();if(M){for(var B=0;B<
Le.length;B++)if(Le[B][0].test(M)){M!==Le[B][1]&&(A.nodeValue=Le[B][1]);break}}}}var r=0;function D(v){var t=document.getElementById("af-toast");t&&(t.textContent=v,t.classList.add("show"),clearTimeout(r),r=setTimeout(function(){
t.classList.remove("show")},3400))}function U(){var v=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){D("Enlace copiado: "+
v)},function(){D("Comparte: "+v)}):D("Comparte: "+v)}function g(){var v={title:e.station,text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(v).catch(function(t){(!t||t.
name!=="AbortError")&&U()});return}U()}function ce(){Ue&&Ue.poner();var v=document.querySelector(".public-page .card .card-body.buttons");if(v){document.getElementById("af-next")||(v.insertAdjacentElement("afterbegin",y(
'<p id="af-next" hidden><span>A continuación</span><b></b></p>')),ye="",ze()),document.getElementById("af-timer-chip")||(v.appendChild(y('<button id="af-timer-chip" type="button">'+W+"<span>Temporizador</span></button>")),
z()),document.getElementById("af-prog-chip")||v.appendChild(y('<button id="af-prog-chip" type="button">'+ra+"<span>Programación</span></button>"));var t=v.querySelector('a:not([href$=".pls"]) span');t&&t.textContent!=="\
Historial"&&(t.textContent="Historial")}}var ye="";function ze(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(v){return v.json()}).then(function(v){Ke.poner(v);var t=v&&
!(v.live&&v.live.is_live)&&v.playing_next&&v.playing_next.song,f=document.getElementById("af-next");if(f){var A=t?t.title?t.title+(t.artist?" · "+t.artist:""):t.text||"":"";A&&A!==ye&&(f.querySelector("b").textContent=A,
ye=A),f.hidden=!A}}).catch(function(){})}var Ke=(function(){var v="";function t(f){var A=f&&f.live&&f.live.is_live,M=A&&f.now_playing&&f.now_playing.song||{},B=A&&!/@/.test(f.live.streamer_name||"")?ie(f.live.streamer_name):
"",re=A?ie(M.title):"",$=A?ie(M.artist):"";(/^en vivo\b/i.test(re)||re===e.station)&&(re="");var H=A?"v|"+B+"|"+re+"|"+$:"";if(H!==v){v=H,document.documentElement.classList.toggle("af-envivo",!!A);var X=document.querySelector(
"#af-live b"),de=document.getElementById("af-envivo"),Se=document.querySelector(".af-np-live b");if(X&&(X.textContent=A?"EN VIVO AHORA":"AL AIRE · 24/7"),Se&&(Se.textContent=A?"EN VIVO AHORA":"AL AIRE"),de&&(de.textContent=
"",de.hidden=!A,A)){var be=document.createElement("b");be.textContent=re||"Estamos en vivo",de.appendChild(be);var ue=$||B;if(ue){var Je=document.createElement("span");Je.textContent="con "+ue,de.appendChild(Je)}}document.
title=A?"● En vivo: "+(re||B||$||e.station):e.title}}return{poner:t}})();(function(){if(s||E||!window.fetch)return;var v=Date.now(),t=!1;function f(){return!Ve.sonando()&&!(Ue&&Ue.ocupado())&&!document.querySelector(".\
af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function A(){t&&f()&&!document.hidden&&(t=!1,location.reload())}function M(B){if(!document.hidden){if(t){A();return}Date.now()-v<B||(v=Date.
now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(re){return re.ok?re.text():""}).then(function(re){var $=/__afVersion\s*=\s*["']([^"']+)["']/.exec(re);$&&$[1]!==window.__afVersion&&(t=!0,A())}).
catch(function(){}))}}document.addEventListener("visibilitychange",function(){M(20*6e4)}),window.addEventListener("pageshow",function(B){M(B.persisted?6e4:20*6e4)}),window.__afMirarVersion=M})();var ta={end:0,iv:0};function da(){
return Ve.sonando()}function i(){for(var v=document.querySelectorAll("audio"),t=0;t<v.length;t++){var f=v[t];if(f.getAttribute("src")){var A=!f.paused;try{f.pause()}catch{}f.removeAttribute("src");try{f.load()}catch{}A&&
!Ve.sonando()&&Ve.play()}}}function V(){Ve.sonando()&&Ve.pause()}function me(v){return(v<10?"0":"")+v}function h(v){return v<60?v+" min":Math.floor(v/60)+" h"+(v%60?" "+v%60:"")}function z(){var v=document.getElementById(
"af-timer-chip");if(v){var t=v.querySelector("span"),f=ta.end-Date.now();if(!ta.end||f<=0){t.textContent="Temporizador",v.classList.remove("on"),v.setAttribute("aria-label","Temporizador para apagar la radio");return}var A=Math.
floor(f/6e4),M=Math.floor(f%6e4/1e3);t.textContent="Se apaga en "+A+":"+me(M),v.classList.add("on"),v.setAttribute("aria-label","La radio se apaga en "+(A+1)+" minutos. Toca para cambiarlo")}}function I(){if(ta.end&&Date.
now()>=ta.end){Y(!0),V(),D("La radio se apagó. ¡Que descanses!");return}z()}function ee(v){v&&(ta.end=Date.now()+v*6e4,clearInterval(ta.iv),ta.iv=setInterval(I,1e3),z(),Qe("af-timer"),D("La radio se apagará en "+h(v)+
"."))}function Y(v){ta.end=0,clearInterval(ta.iv),ta.iv=0,z(),v||(Qe("af-timer"),D("Temporizador quitado."))}function Ce(){ve(),ce();var v=!1,t=new MutationObserver(function(){v||(v=!0,setTimeout(function(){v=!1,ve(),ce(),
i(),Ve.pintar(),Pe.actualizar()},60))});t.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(ze,3e4),window.addEventListener("pageshow",I),window.addEventListener(
"focus",I)}document.addEventListener("visibilitychange",function(){s||E||(document.hidden?(q.pause(),O.pause()):(q.play(),a||O.play(),ze(),I()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoad\
ed",$e):$e()})();})();