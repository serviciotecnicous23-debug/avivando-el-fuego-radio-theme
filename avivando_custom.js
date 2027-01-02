/* AVIVANDO EL FUEGO · Radio · v38 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var qo=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function Lo(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let o of qo)a.save(),a.translate(
o.x,o.y),a.scale(o.e,o.e),a.fill(new Path2D(o.d)),a.restore();return e}function Dn(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+qo.map(o=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+o.x+" "+o.y+") scale("+o.e+')" d="'+o.d+'"/>').join("")+"</svg>"}var Mt="Programado desde la Cabina",Pn=Mt+" (sin terminar)",Gt="10_Programas",Tr={programa:Gt+"/Grabados",jingle:Gt+"/Jingles"},cn=1572864,ot=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],zo=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Mr=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],xo=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,Do=e=>`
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
  </div></div>`,mt=e=>String(e).padStart(2,"0"),Ga=e=>Array.isArray(e)?e:e&&e.rows||[],_n=e=>new Promise(a=>setTimeout(a,e)),Wt=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",Rt=(e,a)=>(e%12||12)+":"+mt(a)+(e<12?" a. m.":" p. m."),Nt=e=>Rt(Math.floor(e/100),e%100),bt=e=>Math.floor(e/100)*60+e%100,pn=e=>Math.floor(e/60)*100+e%60,At=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",_t=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+mt(e%60)),Za=e=>e.replace(/\.?$/,"."),Ya=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var Cr=(e,a,o)=>e+"-"+mt(a)+"-"+mt(o),Ot=e=>{let[a,o,w]=e.split("-").map(Number);return new Date(Date.UTC(a,o-1,w))},lt=(e,a)=>{let o=Ot(e);return o.setUTCDate(o.getUTCDate()+a),Cr(o.getUTCFullYear(),o.getUTCMonth()+1,o.
getUTCDate())},Tt=e=>(Ot(e).getUTCDay()+6)%7+1,un=(e,a)=>e===a?"hoy":e===lt(a,1)?"mañana":"el "+ot[Tt(e)-1]+" "+dn(e,a),dn=(e,a)=>{let[o,w,s]=e.split("-").map(Number);return s+" de "+zo[w-1]+(a&&Math.abs(Ot(a)-Ot(e))>26e9?
" de "+o:"")};function Ba(e,a=new Date){let o={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
w=>{o[w.type]=w.value})}catch{return Ba("",a)}return{d:o.year+"-"+o.month+"-"+o.day,m:Number(o.hour)%24*60+Number(o.minute)}}var fn=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function Rn(e){let a=fn.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+zo[Number(a[2])-1]+", "+Rt(Number(a[4]),Number(a[5])):""}function Po(e,a){let o=bt(e.start_time),w=a.m<o?a.d:lt(a.d,1);e.start_date&&e.start_date>w&&(w=e.start_date);for(let s=0;s<
8;s++,w=lt(w,1)){if(e.end_date&&w>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(Tt(w)))return{d:w,m:o}}return null}var et=e=>!!e.start_date&&e.start_date===e.end_date;function Dt(e,a){let o=Nt(
e.start_time),w=(e.days||[]).map(Number).sort();if(et(e)){let s=un(e.start_date,a).replace(/^el /,"");return s.charAt(0).toUpperCase()+s.slice(1)+", "+o}return(!w.length||w.length===7?"Cada día":w.join("")==="12345"?"De\
 lunes a viernes":"Cada "+Ya(w.map(s=>ot[s-1])))+", "+o}var gt=e=>Math.round(Ot(e)/864e5),_o=e=>new Date(e*864e5).toISOString().slice(0,10),mn=e=>(e+3)%7+1,Qt=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],yt=(e,a)=>(!e.
start_date||a>=gt(e.start_date))&&(!e.end_date||a<=gt(e.end_date))&&Qt(e).includes(mn(a));function Pt(e,a,o,w,s){let C=bt(e.start_time),E=bt(o.start_time),l=Math.max(1,a/60-2),m=Math.max(1,w/60-2),c=gt(s.d),d=new Set;for(let T=c-
1;T<c+400;T++)if(yt(e,T))for(let p=-1;p<2;p++){let G=p*1440+E-C;(G>=0?G<l:-G<m)&&yt(o,T+p)&&((T-c)*1440+C>s.m||(T+p-c)*1440+E>s.m)&&d.add(T)}return[...d]}function On(e,a,o,w){if(!a.length)return[e];if(et(e))return[];if(!et(
o)){let C=a.map(mn),E=Qt(e).filter(l=>!C.includes(l));return E.length?[{...e,days:E}]:[]}let s=[e];for(let C of a){let E=s.pop(),l=_o(C);if(s.push({...E,end_date:lt(l,-1)}),E.end_date&&E.end_date<=l)break;s.push({...E,id:void 0,
start_date:lt(l,1)})}return s=s.filter(C=>Po(C,w)),s.length&&(s[0].id=e.id),s}function Oo(e){let{$:a,I:o,O:w,recordar:s}=e,C="/api/station/"+e.CFG.shortcode+"/",E=(t,f)=>{t.textContent!==f&&(t.textContent=f)},l=(t,f,A)=>{
let j=document.createElement(t);return f&&(j.className=f),A!=null&&(j.textContent=A),t==="button"&&(j.type="button"),j},m="nada",c=[],d=[],T="",p="",G="",S=null,_=null,le=0,oe=40;async function ae(){let t=await fetch("/p\
rofile",{credentials:"same-origin"}),f=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await t.text());if(!f)throw Object.assign(new Error("sesión"),{cerrada:!0});return G=f[1]}async function R(t,f={},A){let j={Accept:"applicat\
ion/json"},I=!!f.method,ce=f.cuerpo;f.json&&(j["Content-Type"]="application/json",ce=JSON.stringify(f.json)),I&&(j["X-API-CSRF"]=G||await ae());let $=await fetch(C+t,{method:f.method||"GET",headers:j,body:ce,cache:"no-st\
ore"});if($.status===401||$.status===403){if(I&&!A)return G="",R(t,f,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!$.ok){let H=await $.json().catch(()=>null);throw Object.assign(new Error(H&&(H.formatted_message||
H.message)||String($.status)),{estado:$.status})}return f.crudo?$:$.status===204?null:$.json().catch(()=>null)}async function Z(t,f,A,j){let I=Math.max(1,Math.ceil(t.size/cn)),ce="cabina-"+Date.now().toString(36)+"-"+t.size,
$=1,H=0,K=0;for(;$<=I;){let de=t.slice(($-1)*cn,Math.min(t.size,$*cn)),Te=new FormData,fe={currentDirectory:f,flowChunkNumber:$,flowChunkSize:cn,flowCurrentChunkSize:de.size,flowTotalSize:t.size,flowTotalChunks:I,flowIdentifier:ce,
flowFilename:A,flowRelativePath:A};Object.keys(fe).forEach(ue=>Te.append(ue,fe[ue])),Te.append("file_data",de,A);try{let ue=await R("files/upload",{method:"POST",cuerpo:Te,crudo:!0});if($===I){if(ue.status===204){if(++K>
2)throw Object.assign(new Error("faltan partes"),{fijo:!0});$=1;continue}let Ye=await ue.json().catch(()=>null);if(!Ye||Ye.success===!1)throw Object.assign(new Error(Ye&&Ye.message||"la radio no lo aceptó"),{fijo:!0})}j(
$++/I),H=0}catch(ue){if(ue.cerrada||ue.fijo||navigator.onLine!==!1&&++H>5)throw ue;if(navigator.onLine===!1){j(($-1)/I,"Sin internet: sigo en cuanto vuelva…");let Ye=Date.now();for(;navigator.onLine===!1;){if(Date.now()-
Ye>9e5)throw ue;await _n(1e3)}}else await _n(1200*H)}}}let k=async(t,f)=>Ga(await R("files/list?currentDirectory="+encodeURIComponent(t)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(A=>String(A.path).
split("/").pop()===f&&A.media&&A.media.id);async function O({blob:t,tipo:f,titulo:A,artista:j,creada:I,ext:ce,segundos:$,alir:H}){let K=new Date(I),de=""+K.getFullYear()+mt(K.getMonth()+1)+mt(K.getDate())+"-"+mt(K.getHours())+
mt(K.getMinutes())+mt(K.getSeconds())+"_"+Wt(A)+"."+ce,Te=Tr[f];await Z(t,Te,de,H),H(1,"Comprobando que llegó entera…");let fe=null;for(let ue=0;ue<7&&!fe;ue++)ue&&await _n(900*ue),fe=await k(Te,de).catch(Ye=>{if(Ye.cerrada)
throw Ye;return null});if(!fe)throw new Error("no aparece en la radio");if(fe.size&&Math.abs(fe.size-t.size)>4096&&Math.abs((fe.media.length||0)-$)>3)throw new Error("llegó incompleta");return fe.media.title!==A&&await R(
"file/"+fe.media.id,{method:"PUT",json:j?{title:A,artist:j}:{title:A}}).catch(()=>{}),m="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(f==="jingle"?"el jingle":"la grabación")+" «"+A+"»",{t:A,s:Math.
round($)}),{id:fe.media.id,t:A,s:$,tipo:f,listas:[]}}let g=t=>t.description===Mt,L=(t,f)=>!t.end_date||t.end_date>=f,te=()=>Ba(e.zona()).d,Se=t=>(w.emisiones||[]).find(f=>t>f.en-24e4&&t<Math.max(f.en+24e4,f.fin||0));function ne(t,f){
let A=[],j=new Map,I=$=>!$||!$.title||fn.test($.title),ce=($,H)=>{let K=I($)&&H&&Se(H);return I($)?K&&K.t?K.t+(H-K.en>24e4?" (sigue)":""):"":$.title};return Ga(f).forEach($=>{let H=$.recording,K=Date.parse($.timestampStart),
de=$.timestampEnd?Date.parse($.timestampEnd):0,Te=de?(de-K)/1e3:0;if(!H){(!de||Date.now()-de<6e5)&&A.push({k:"b"+$.id,tipo:"vivo",t:de?"Tu programa de hace un momento":"En vivo ahora",en:K,s:Te,espera:de?"La radio lo est\
á guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let fe=C+"streamer/"+$.streamer.id+"/broadcast/"+$.id;j.set(H.path.split("/").pop(),A.push({k:"b"+$.id,tipo:"vivo",en:K,s:Te,b:$.id,dj:$.
streamer.id,peso:H.size,listas:[],t:ce(null,K),toca:fe+"/download",ruta:H.path})-1)}),Ga(t).forEach($=>{let H=String($.path||""),K=H.split("/");if(K[0].toLowerCase()!==Gt.toLowerCase())return;let de=K[K.length-1],Te=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.
exec(de),fe=/^jingles$/i.test(K[1])?"jingle":/^en_vivo$/i.test(K[1])?"vivo":"programa",ue=j.get(de),Ye=ue==null?null:A[ue],ra=Ye||{k:"m"+$.id,tipo:fe,en:Te?new Date(+Te[1],Te[2]-1,+Te[3],+Te[4],+Te[5]).getTime():($.uploaded_at||
$.mtime||0)*1e3};Ye||A.push(ra),Object.assign(ra,{id:$.id,s:$.length||ra.s||0,ruta:H,a:$.artist||"",crudo:ra.tipo==="vivo"&&I($),t:ce($,ra.en)||ra.t,toca:C+"file/"+$.id+"/play",listas:($.playlists||[]).filter(fa=>!fa.folder).
map(fa=>fa.id),deCarpeta:($.playlists||[]).filter(fa=>fa.folder).map(fa=>fa.id)})}),A.forEach($=>{let H=Ba(e.zona(),new Date($.en));$.dia=H.d,$.min=H.m,$.t||($.t=$.tipo==="vivo"?"En vivo del "+dn(H.d,te()):"Grabación del\
 "+dn(H.d,te()),$.sinNombre=!0)}),A.sort(($,H)=>H.en-$.en)}async function J(){for(let t of c.slice()){let f=t.id&&t.crudo&&Se(t.en);if(!(!f||!f.t)){t.crudo=!1;try{await R("file/"+t.id,{method:"PUT",json:{title:t.t,artist:f.
h||e.CFG.station}}),f.ok=1,s()}catch{}}}}let Le=t=>d.filter(f=>f.is_enabled&&g(f)&&(t.listas||[]).includes(f.id)),Fe=()=>d.find(t=>t.is_enabled&&t.is_jingle&&/separador|jingle/i.test(t.name))||d.find(t=>t.is_enabled&&t.is_jingle);
async function Ne(t){if(m==="cargando")return _;let f=m;return m="cargando",(!t||f!=="lista")&&X(),_=(async()=>{try{let[A,j,I]=await Promise.all([R("files?searchPhrase="+Gt),R("streamers/broadcasts?per_page=200"),R("play\
lists")]);d=Ga(I),c=ne(A,j),m="lista",Re(),J()}catch(A){m=t&&f==="lista"&&!A.cerrada?"lista":A.cerrada?"cerrada":"error"}X()})(),_}function oa(t){let f=Ba(e.zona()),A=[];return Le(t).forEach(j=>(j.schedule_items||[]).filter(
I=>L(I,f.d)).forEach(I=>{let ce=Dt(I,f.d),$=!et(I)&&A.find(H=>H.l===j&&H.t===ce);$?$.xs.push(I):A.push({l:j,t:ce,xs:[I],no:""})})),A.forEach(j=>{let I=j.xs[0],ce=[],$=Math.max(...j.xs.map(H=>H.start_date?gt(H.start_date):
0));if(!et(I))for(let H=gt(f.d)+(f.m>=bt(I.start_time)?1:0);H<$&&ce.length<3;H++)Qt(I).includes(mn(H))&&!j.xs.some(K=>yt(K,H))&&ce.push(un(_o(H),f.d));ce.length&&(j.no=", menos "+Ya(ce))}),A}function Re(){if(_e)return;let t=lt(
te(),-1);d.filter(f=>f.description===Pn||g(f)&&(f.num_songs===0||Array.isArray(f.schedule_items)&&f.schedule_items.every(A=>A.end_date&&A.end_date<t))).forEach(f=>{d=d.filter(A=>A!==f),R("playlist/"+f.id,{method:"DELETE"}).
catch(()=>{})})}let _e=0,Be=(t,f)=>({name:t,description:Pn,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:[
"interrupt","single_track"],schedule_items:f}),ie=t=>t.map(({id:f,start_time:A,end_time:j,start_date:I,end_date:ce,days:$})=>({...f?{id:f}:{},start_time:A,end_time:j,start_date:I||null,end_date:ce||null,days:($||[]).map(
Number),loop_once:!1}));async function Pe(t,f){_e++;try{if(!t.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y vuelve a intentar.");if(t.sinNombre||t.crudo){let $=Se(t.en);await R("file/"+t.
id,{method:"PUT",json:{title:t.t,artist:t.a&&!fn.test(t.a)?t.a:$&&$.h||e.CFG.station}}),t.sinNombre=t.crudo=!1}let A=Le(t)[0],j=Ba(e.zona());if(A){let $=await R("playlist/"+A.id),H=($.schedule_items||[]).flatMap(K=>On(K,
Pt(K,t.s,f,t.s,j),f,j)).concat([f]);await R("playlist/"+A.id,{method:"PUT",json:{schedule_items:ie(H),backend_options:["interrupt","single_track"],is_enabled:!0}}),await Ae(A.id,H.length);return}let I=await R("playlists",
{method:"POST",json:Be(t.t,ie([f]))}),ce=I&&(I.id||I.data&&I.data.id);if(!ce){let $=Ga(await R("playlists")).filter(H=>H.description===Pn&&H.name===t.t&&!Number(H.num_songs)).pop();ce=$&&$.id}if(!ce)throw new Error("La r\
adio no creó el horario.");try{await Ae(ce,1),await R("file/"+t.id,{method:"PUT",json:{playlists:t.listas.concat([ce])}}),await R("playlist/"+ce,{method:"PUT",json:{is_enabled:!0,description:Mt}});let $=await Ae(ce,1);if(!$.
is_enabled||!Number($.num_songs))throw new Error("La radio no guardó el horario.")}catch($){throw await R("playlist/"+ce,{method:"DELETE"}).catch(()=>{}),$}}finally{_e--}}async function Ae(t,f){let A=await R("playlist/"+
t);if((A.schedule_items||[]).length<f)throw new Error("La radio no guardó la hora.");return A}async function sa(t,f){_e++;try{let A=await R("playlist/"+t.id),j=f(A.schedule_items||[]);j.length?await R("playlist/"+t.id,{
method:"PUT",json:{schedule_items:ie(j)}}):await R("playlist/"+t.id,{method:"DELETE"})}catch(A){if(A.estado!==404)throw A}finally{_e--}}async function Ke(t,f){let A=Fe()||await R("playlists").then(I=>(d=Ga(I),Fe()));if(!A)
throw new Error("No encuentro la lista de separadores.");let j=(t.listas||[]).filter(I=>I!==A.id);f&&j.push(A.id),await R("file/"+t.id,{method:"PUT",json:{playlists:j}}),t.listas=j}let se=null,Ue="semana",$e=[6],Ge=!1,x=null;
function we(t){se=t;let f=Ba(e.zona());x=null,Ge=!1,Ue="semana",$e=[Tt(f.d)],a("ponle-f").min=f.d,a("ponle-f").value=lt(f.d,1),a("ponle-h").value||(a("ponle-h").value="19:00"),a("ponle-nl").hidden=!t.sinNombre,a("ponle-n\
n").value="",a("ponle-nn").placeholder=t.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(Oe),F(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus({preventScroll:!0})}function Oe(){a("ponle").hidden||
(a("ponle").hidden=!0,se=null,e.tapar(!1),e.atras.cerrar(Oe))}function Qe(){let[t,f]=(a("ponle-h").value||"").split(":").map(Number),A=a("ponle-f").value;if(isNaN(t)||isNaN(f))return{falta:"Elige la hora."};if(Ue==="vez"&&
!A)return{falta:"Elige el día."};if(Ue==="semana"&&!$e.length)return{falta:"Elige al menos un día de la semana."};let j=Ba(e.zona()),I=t*60+f,ce=Math.min(1435,Math.max(5,Math.ceil((se.s/60+1)/5)*5)),$={start_time:pn(I),
end_time:pn((I+ce)%1440),start_date:null,end_date:null,days:Ue==="semana"?$e.slice().sort():[]};if(Ue==="vez"){if(A<j.d||A===j.d&&I<=j.m)return{falta:"Esa hora ya pasó. Elige otra."};$.start_date=$.end_date=A}else(j.m-I+
1440)%1440<=ce&&($.start_date=j.m>=I?lt(j.d,1):j.d);return{x:$}}function F(){if(!se)return;let t=te(),f=a("ponle-ya"),A=oa(se);E(a("ponle-n"),"«"+se.t+"» · "+At(se.s)),f.textContent="",f.hidden=!A.length,A.forEach(Te=>{
let fe=l("li"),ue=l("button","cb-redondo"),Ye=Te.xs.map(ra=>ra.id);ue.innerHTML=o.quitar,ue.setAttribute("aria-label","Quitar "+Te.t),ue.disabled=Ge,ue.onclick=()=>ve(async()=>(await sa(Te.l,ra=>ra.filter(fa=>!Ye.includes(
fa.id))),e.hizo("quito","Quitó una hora de «"+se.t+"»: "+Te.t,{t:se.t}),"Listo: ya no sale a esa hora.")),fe.append(l("span","",Te.t+Te.no),ue),f.appendChild(fe)}),a("ponle").querySelectorAll("[data-cada]").forEach(Te=>Te.
setAttribute("aria-pressed",String(Te.dataset.cada===Ue))),a("ponle-fl").hidden=Ue!=="vez",a("ponle-d").hidden=Ue!=="semana",a("ponle-d").querySelectorAll("button").forEach(Te=>Te.setAttribute("aria-pressed",String($e.includes(
Number(Te.dataset.d)))));let j=Qe(),I=a("ponle-dice"),ce=a("ponle-si");if(ce.disabled=Ge||!!j.falta,E(ce,Ge?"Guardando…":x?j.x&&et(j.x)&&!et(x[0].y[0])?"Cambiar ese día":"Cambiarlo por este":A.length?"Agregar esta hor\
a":"Programar"),Ge)return;if(x){E(I,pe(j.x)),I.dataset.tono="ojo";return}if(I.dataset.tono=j.falta?"ojo":"",j.falta){E(I,j.falta);return}let $=Ba(e.zona()),H=Po(j.x,$),K=new Date().getTimezoneOffset()!==xe()?", hora de l\
a radio":"",de=Ue==="vez"?un(j.x.start_date,$.d):Ue==="dia"?"todos los días":j.x.days.join("")==="12345"?"de lunes a viernes":"cada "+Ya(j.x.days.map(Te=>ot[Te-1]));E(I,Za("Sale "+de+" a las "+Nt(j.x.start_time)+K)+(Ue!==
"vez"&&H?" La próxima: "+un(H.d,$.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function be(t,f){let A=Ba(e.zona()),j=[];for(let I of d){if(!I.is_enabled||!g(I)||(t.listas||[]).includes(I.id))continue;
let ce=(c.find(H=>(H.listas||[]).includes(I.id))||{}).s||Number(I.total_length)||3600,$=(I.schedule_items||[]).filter(H=>L(H,A.d)&&Pt(H,ce,f,t.s,A).length);$.length&&j.push({l:I,s:ce,y:$})}return j}function pe(t){let f=Ba(
e.zona()),A=K=>K.replace(/^./,de=>de.toLowerCase()),j="«"+x[0].l.name+"»",{s:I,y:ce}=x[0];if(x.length>1)return"A esa hora ya salen "+Ya(x.map(K=>"«"+K.l.name+"»"))+". Si lo cambias, "+(et(t)?"ese día sale este en su \
lugar.":"este ocupa su lugar.");if(et(ce[0]))return j+" ya está para "+Za(A(Dt(ce[0],f.d)))+" Si lo cambias, no sale.";if(et(t))return"A esa hora ya sale "+j+". Si lo cambias, ese día sale este y después "+j+" sigue c\
omo siempre.";let $=[...new Set(ce.flatMap(K=>Pt(K,I,t,se.s,f).map(mn)))].sort(),H=x[0].l.schedule_items.some(K=>L(K,f.d)&&On(K,Pt(K,I,t,se.s,f),t,f).length);return"A esa hora ya sale "+j+", "+Za(A(Dt(ce[0],f.d)))+" Si l\
o cambias, "+(H?"ya no sale a esa hora"+($.length>6?"":" los "+Ya($.map(K=>ot[K-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function xe(){let t=new Date,f=Ba(e.zona(),t),A=Ot(f.d).getTime()+f.m*6e4;return Math.round(
(Math.floor(t/6e4)*6e4-A)/6e4)}async function ve(t){Ge=!0,F();let f="",A=!1;try{f=await t()}catch(I){A=!0,I.cerrada?(ca(),f="Entra al panel de la radio y vuelve a intentar."):f=/^(La radio|No encuentro)/.test(I.message)?
I.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let j=se&&se.k;return await Ne(!0),Ge=!1,x=null,j&&(se=c.find(I=>I.k===j)||se),F(),se&&(E(a("ponle-dice"),f),a("ponle-dice").dataset.tono=
A?"mal":"bien"),!A}function r(){let t=Qe();if(t.falta||!se)return;let f=se,A=t.x,j=Ba(e.zona()),I=Le(f).flatMap(K=>K.schedule_items||[]).filter(K=>L(K,j.d)&&Pt(K,f.s,A,f.s,j).length),ce=I.length>0&&(et(A)||Qt(A).every(K=>I.
some(de=>!et(de)&&Qt(de).includes(K))));if(!x){let K=be(f,A);if(K.length){x=K,F();return}if(ce){E(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let $=x||[],H=a("ponle-nn").
value.trim();f.sinNombre&&H&&(f.t=H),ve(async()=>{ce||await Pe(f,A);for(let{l:K,s:de}of $)await sa(K,Te=>Te.flatMap(fe=>On(fe,Pt(fe,de,A,f.s,j),A,j)));return e.hizo("programo","Programó «"+f.t+"»: "+Dt(A,te()),{t:f.t}),
Za("Listo. "+Dt(A,te()))}).then(K=>{K&&(Oe(),ke(Za("«"+f.t+"» quedó programado: "+Dt(A,te()).replace(/^./,de=>de.toLowerCase()))))})}ot.forEach((t,f)=>{let A=l("button","",t.slice(0,2).replace(/^./,j=>j.toUpperCase()));
A.dataset.d=f+1,A.setAttribute("aria-label",t),A.onclick=()=>{$e=$e.includes(f+1)?$e.filter(j=>j!==f+1):$e.concat([f+1]),x=null,F()},a("ponle-d").appendChild(A)}),a("ponle").querySelectorAll("[data-cada]").forEach(t=>{t.
onclick=()=>{Ue=t.dataset.cada,x=null,F()}}),["ponle-f","ponle-h"].forEach(t=>{a(t).oninput=a(t).onchange=()=>{x=null,F()}}),a("ponle-no").onclick=Oe,a("ponle-si").onclick=r,a("ponle").addEventListener("click",t=>{t.target.
id==="cb-ponle"&&Oe()});let P=null;function U(){let t=P;if(t){P=null,clearInterval(t.t),t.a.pause();try{t.g.disconnect()}catch{}t.a.removeAttribute("src"),X()}}function y(t){if(P&&P.k===t.k){P.a.paused?P.a.play().catch(()=>{}):
P.a.pause(),X();return}U();let f=e.motor(),A=new Audio,j=f.createGain();f.createMediaElementSource(A).connect(j),j.connect(e.casa()),A.src=t.toca;let I=P={k:t.k,a:A,g:j,t:0,s:t.s};A.onended=U,A.onplay=A.onpause=()=>{P===
I&&X()},A.onerror=()=>{P===I&&(U(),R("playlists").then(()=>ke("No se pudo oír «"+t.t+"». Intenta otra vez.",!0),ce=>{ce.cerrada&&(m="cerrada",X())}))},I.t=setInterval(Ee,250),A.play().catch(()=>{}),X()}let re=!1,Ee=()=>{
if(!P)return;let t=a("mis-l").querySelector(".cb-mi-oye");if(!t)return;let f=isFinite(P.a.duration)&&P.a.duration?P.a.duration:P.s||1;re||(t.querySelector("input").value=Math.round(P.a.currentTime/f*1e3)),E(t.querySelector(
"small"),_t(P.a.currentTime)+" de "+_t(f))};function ke(t,f){S={t,mal:f},clearTimeout(le),le=setTimeout(()=>{S=null,X()},9e3),X(),a("mis").hidden&&e.contarle(t,!f)}function ca(){e.hoja("Entra al panel de la radio","<p>Tu\
 sesión del panel está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noo\
pener"),e.cerrarHoja()},"fuerte"]])}function Ze(t){t&&(p=t,T=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(ua),a("mis-x").focus({preventScroll:!0})),oe=40,e.grabadora().refrescar(),Ne(m==="lista"&&!t),
t&&m!=="lista"&&(a("mis-l").scrollTop=0)}function ua(){a("mis").hidden||(U(),a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(ua))}let i=(t,f,A)=>{let j=l("button",A||"cb-suave",t);return j.onclick=f,j},V=t=>[t.sinNombre?"":
t.tipo==="vivo"?"En vivo":t.tipo==="jingle"?"Jingle":"Grabado",(t.dia===te()?"hoy, ":t.sinNombre?ot[Tt(t.dia)-1]+", ":ot[Tt(t.dia)-1]+" "+dn(t.dia,te())+", ")+Rt(Math.floor(t.min/60),t.min%60),t.s?At(t.s):""].filter(Boolean).
join(" · ");function me(t){let f=l("li"),A=l("div","cb-mi"),j=P&&P.k===t.k,I=l("button","cb-mi-t");if(f.dataset.k=t.k,f.dataset.tipo=t.tipo,I.append(l("b","",t.t),l("small","",V(t))),t.espera)return f.classList.add("cb-\
espera"),I.append(l("small","",t.espera)),I.disabled=!0,A.append(I),f.append(A),f;let ce=l("button","cb-redondo cb-oir"),$=l("button","cb-redondo cb-mi-m"),H=p===t.k,K=()=>{p=H?"":t.k,X()};if(ce.innerHTML=j&&!P.a.paused?
o.pausa:o.play,ce.setAttribute("aria-label",(j&&!P.a.paused?"Pausar «":"Oír «")+t.t+"»"),ce.onclick=()=>y(t),I.setAttribute("aria-expanded",String(H)),I.onclick=K,$.innerHTML=o.puntos,$.setAttribute("aria-label","Más\
 opciones de «"+t.t+"»"),$.setAttribute("aria-expanded",String(H)),$.onclick=K,A.append(ce,I,$),f.append(A),j){let Te=l("div","cb-mi-oye"),fe=l("input");fe.type="range",fe.min=0,fe.max=1e3,fe.value=0,fe.setAttribute("a\
ria-label","Por dónde va"),fe.oninput=()=>{re=!0},fe.onchange=()=>{re=!1;let ue=P&&isFinite(P.a.duration)?P.a.duration:t.s;P&&(P.a.currentTime=fe.value/1e3*ue)},Te.append(fe,l("small","","0:00")),f.append(Te)}let de=l("\
div","cb-mi-f");if(t.tipo==="jingle"){let Te=Fe(),fe=!!Te&&(t.listas.includes(Te.id)||(t.deCarpeta||[]).includes(Te.id)),ue=i("Suena entre canciones",()=>z(ue,async()=>(await Ke(t,!fe),e.hizo("lista","«"+t.t+"» "+(fe?"\
ya no suena":"suena")+" entre canciones",{t:t.t}),fe?"«"+t.t+"» ya no suena entre canciones.":"«"+t.t+"» va a sonar entre canciones."))),Ye=e.mesa().tieneSep(t.id),ra=i("En mis separadores",()=>{if(Ye)e.mesa().quitarSep(
t.id);else if(!e.mesa().ponerSep({id:t.id,t:t.t,a:"Tuyo",s:Math.round(t.s),k:""})){ke("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}X()});ue.setAttribute("aria-pressed",String(fe)),ra.setAttribute(
"aria-pressed",String(Ye)),de.append(ue,ra)}else{let Te=oa(t),fe=i("",()=>we(t));fe.innerHTML=o.hora,fe.append(l("span","",Te.length?Ya(Te.slice(0,2).map((ue,Ye)=>Ye?ue.t.toLowerCase():ue.t))+(Te.length>2?" y más":""):"\
Programar")),fe.setAttribute("aria-label",Te.length?"Cambiar el horario de «"+t.t+"»":"Programar «"+t.t+"»"),fe.setAttribute("aria-pressed",String(!!Te.length)),de.append(fe)}if(f.append(de),H){let Te=l("div","cb-mi-\
mas"),fe=t.id?{id:t.id,t:t.t,a:t.a&&!fn.test(t.a)?t.a:t.tipo==="vivo"?"En vivo":"",s:t.s}:null;fe&&Te.append(i("Cambiar el nombre",()=>B(t)),i("Poner en mi fila",()=>{e.mesa().meter(fe),ke("«"+t.t+"» está en tu fila de \
música.")}));let ue=l("a","cb-suave","Descargar");ue.href=t.toca,ue.download=t.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(t.ruta.split(".").pop()||"mp3"),Te.append(ue,i("Borrar",()=>Y(t))),f.append(Te)}return f}function h(t){
let f=l("li","cb-local"),A=l("div","cb-mi"),j=l("button","cb-mi-t"),I=t.trabajo;if(j.append(l("b","",t.t),l("small","",I?I.t:"Solo en este equipo · "+At(t.s)+(t.cortada?" · se cerró la página mientras grababas":""))),
j.onclick=()=>e.grabadora().abrir(t.id),A.append(j,i(I&&!I.mal?"Ver":"Abrir",j.onclick,"cb-fuerte")),f.append(A),I&&!I.mal){let ce=l("i","cb-progreso"),$=l("b");$.style.transform=`scaleX(${I.n||0})`,ce.append($),f.append(
ce)}return f}async function z(t,f){t.disabled=!0;try{let A=await f();await Ne(!0),ke(A)}catch(A){t.disabled=!1,A.cerrada?ca():ke("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function B(t){e.hoja("Cambiar el n\
ombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let A=a("nuevo").
value.trim();A&&(e.cerrarHoja(),z({},async()=>{await R("file/"+t.id,{method:"PUT",json:{title:A}});for(let j of Le(t))await R("playlist/"+j.id,{method:"PUT",json:{name:A}});return e.mesa().renombrar(t.id,A),"Ahora se lla\
ma «"+A+"»."}))},"fuerte"]]);let f=a("nuevo");f.value=t.t,f.focus({preventScroll:!0}),f.select(),f.onkeydown=A=>{A.key==="Enter"&&a("hoja-b").lastChild.click()}}function Y(t){let f=oa(t),A=l("p","","Se borra de la radi\
o y no se puede recuperar."+(f.length?Za(" También deja de salir: "+Ya(f.map(j=>j.t.toLowerCase()))):""));e.hoja("¿Borrar «"+t.t+"»?",A.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),P&&P.k===t.k&&U(),z({},async()=>{for(let j of Le(
t))await R("playlist/"+j.id,{method:"DELETE"});return t.id&&await R("file/"+t.id,{method:"DELETE"}),t.b&&await R("streamer/"+t.dj+"/broadcast/"+t.b,{method:"DELETE"}),t.id&&e.mesa().olvidar(t.id),e.hizo("borro","Borró «"+
t.t+"» de la radio",{t:t.t}),p="","«"+t.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function X(){let t=e.grabadora()?e.grabadora().piezas():[],f=a("a-mis-t"),A=t.find(ue=>ue.trabajo&&!ue.trabajo.mal);if(E(
f,A?A.trabajo.t:t.length?t.length===1?"Tienes una grabación sin guardar":"Tienes "+t.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=A?"sube":
String(!!t.length),a("mis").hidden)return;let j=a("mis-l"),I=a("mis-f"),ce=a("mis-dice"),$=j.scrollTop,H=m==="lista"||m==="cargando"&&c.length,K=document.activeElement&&j.contains(document.activeElement)?[document.activeElement.
closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),ce.textContent="",S){let ue=l("p","cb-aviso",S.t);ue.dataset.tono=S.mal?"mal":"bien",ce.append(ue)}if(!H)
if(ce.append(l("p","",m==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":m==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":
"Trayendo tus programas de la radio…")),m==="cerrada"){let ue=l("a","cb-fuerte","Entrar al panel");ue.href="/login",ue.target="_blank",ue.rel="noopener",ce.append(ue,i("Ya entré",()=>Ne()))}else m==="error"&&ce.append(
i("Intentar otra vez",()=>Ne()));let de=ue=>oa(ue).length>0||ue.tipo==="jingle"&&Fe()&&(ue.listas||[]).includes(Fe().id),Te=(ue,Ye)=>!Ye||(Ye==="hora"?de(ue):ue.tipo===Ye),fe=H?c.filter(ue=>Te(ue,T)):[];if(I.textContent=
"",I.hidden=!H||!c.length,Mr.forEach(([ue,Ye])=>{let ra=c.filter(wa=>Te(wa,ue)).length;if(ue&&!ra&&T!==ue)return;let fa=i(Ye+" "+ra,()=>{T=ue,oe=40,j.scrollTop=0,X()},"");fa.setAttribute("aria-pressed",String(T===ue)),I.
append(fa)}),j.textContent="",T||t.forEach(ue=>j.append(h(ue))),fe.slice(0,oe).forEach(ue=>j.append(me(ue))),fe.length>oe){let ue=l("li");ue.append(i("Ver más",()=>{oe+=40,X()})),j.append(ue)}if(H&&!fe.length&&!t.length&&
j.append(l("li","cb-vacio",T?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.")),E(a("mis-cuenta"),H?"Están en la radio, en la carpeta\
 «"+Gt+"»":""),j.scrollTop=$,Ee(),K){let ue=[...j.children].find(ra=>ra.dataset.k===K[0]),Ye=ue&&[...ue.querySelectorAll("button")].find(ra=>ra.className===K[1]);Ye&&Ye.focus({preventScroll:!0})}}a("a-mis").onclick=a("\
para-mis").onclick=()=>Ze(),a("mis-x").onclick=ua,a("mis").addEventListener("click",t=>{t.target.id==="cb-mis"&&ua()}),a("mis-graba").onclick=()=>{ua(),e.grabar()},document.addEventListener("visibilitychange",()=>{!document.
hidden&&!a("mis").hidden&&m==="cerrada"&&Ne()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&m==="lista"&&c.some(t=>t.espera)&&a("ponle").hidden&&!P&&Ne(!0)},2e4),setTimeout(()=>{(w.emisiones||[]).some(t=>t.t&&!t.
ok&&Date.now()-t.en>9e5&&Date.now()-t.en<3*864e5)&&m==="nada"&&Ne(!0)},8e3);function Ce(t,f,A,j){let I="«"+f.titulo+"» quedó guardado en la radio."+(j||"");A?(Ze("m"+t.id),Ne().then(()=>ke(I,!!j))):(e.contarle(I,!j),a(
"mis").hidden||Ne(!0))}async function v(t){Ze(),m!=="lista"&&(m==="cargando"?await _:await Ne());let f=c.find(j=>j.id===t);if(!f)throw Object.assign(new Error("no"),{motivo:"no"});p=f.k,y(f);let A=[...a("mis-l").children].
find(j=>j.dataset.k===f.k);return A&&A.scrollIntoView({block:"center"}),!0}return{abrir:Ze,cerrar:ua,pide:R,enviar:Z,buscar:k,oirlo:v,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:O,entreCanciones:Ke,guardado:Ce,
entrar:ca,pintar:X,tecla:t=>t.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(ua(),!0):(Oe(),!0),_:()=>({estado:m,items:c.map(t=>({k:t.k,tipo:t.tipo,t:t.t,id:t.id||null,s:Math.round(t.s),horas:Le(t).length})),filtro:T,
oye:P?P.k:""})}}var Ro='<button type="button" class="cb-suave cb-otra" id="cb-m-otra" aria-pressed="false" hidden>Pasar el sonido de otra página</button>';function No({$:e,O:a,movil:o,motor:w,piezas:s,avisar:C,pintar:E,anota:l}){let m=null,
c=null,d=null,T=null,p=null,G=0,S=1,_=!1,le=e("m-otra"),oe=!o&&/Chrome\//.test(navigator.userAgent)&&!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia),ae=()=>{le.hidden=!oe,le.setAttribute("aria-pressed",
String(!!m)),le.textContent=m?"Quitar el sonido de la otra página":"Pasar el sonido de otra página"};async function R(){if(_)return;_=!0,w();let g=null;try{g=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"\
browser",width:32,height:32,frameRate:1},audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"exclude",monitorTypeSurfaces:"exclude",selfBrowserSurface:"exclude",surfaceSwitching:"\
exclude"})}catch(J){/NotAllowed|Abort/.test(J.name)||C("El navegador no dejó pasar el sonido de otra página.")}finally{_=!1}if(!g)return;let L=g.getAudioTracks()[0];if(!L){g.getTracks().forEach(J=>J.stop()),C("Esa pági\
na se compartió sin su sonido. Elige una pestaña y deja encendido «Compartir también el audio de la pestaña».");return}Z();let{ctx:te,maestro:Se,G:ne}=s();m=g,d=ne(0),S=1,c=te.createMediaStreamSource(new MediaStream(
[L])),c.connect(d),d.connect(Se),T=te.createAnalyser(),T.fftSize=2048,p=new Float32Array(2048),c.connect(T),G=Date.now(),d.gain.setTargetAtTime(1,te.currentTime,.08),g.getTracks().forEach(J=>J.addEventListener("ended",()=>{
m===g&&(Z(),C("Se quitó el sonido de la otra página."))})),l("otra",{}),ae(),E()}function Z(){if(!m)return;l("otra-fin",{});let g=m,L=c,te=d;m=c=d=T=null;try{te.gain.setTargetAtTime(0,te.context.currentTime,.03)}catch{}
setTimeout(()=>{try{L.disconnect(),te.disconnect()}catch{}g.getTracks().forEach(Se=>Se.stop())},160),ae(),E()}function k(){T&&(T.getFloatTimeDomainData(p),p.some(g=>g>.0015||g<-.0015)&&(G=Date.now()))}function O(g){k();let L=g&&
a.baja!==!1?.18:1;!d||L===S||(S=L,d.gain.setTargetAtTime(L,d.context.currentTime,L<1?.09:.5))}return le.onclick=g=>{g.detail&&le.blur(),m?Z():R()},ae(),{nivelar:O,quitar:Z,puesta:()=>!!m,suena:()=>!!m&&Date.now()-G<8e3,cuando:()=>m?
G:0,_:()=>({f:m,nivel:S,g:d&&d.gain.value})}}var Nn=1.4,Io=3,Jt=12,Ct=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),Bo=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
In=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),kr=e=>e.charAt(0).toUpperCase()+e.slice(1),jr=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Vo=e=>kr(jr.reduce((a,[o,w])=>a.replace(o,w),e)),Uo=e=>e+(e===1?" canción":" canciones"),Bn=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],qr=e=>{let a=Bn.find(([o])=>o.test(e));
return a?a[1]:e},Vn='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',Un='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',Ho=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,Fo=e=>`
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
      </div>${Ro}
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,$o=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,Go=e=>`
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
    <div class="cb-bib-aire">${Vn}${Un}</div>
  </div></div>`;function Qo(e){let{$:a,I:o,CFG:w,O:s,recordar:C,motor:E,limpiarTitulo:l,movil:m}=e,c="/api/station/"+w.shortcode+"/",d=b=>b.f?b.u||(b.u=URL.createObjectURL(b.f)):c+"file/"+b.id+"/play",T=(b,q,Q)=>{let ye=document.
createElement(b);return q&&(ye.className=q),Q!=null&&(ye.textContent=Q),b==="button"&&(ye.type="button"),ye},p=(b,q)=>{b.textContent!==q&&(b.textContent=q)},G=null,S,_,le,oe,ae,R,Z,k=null,O=!1,g=!1,L=1,te=0,Se=0,ne=(s.fila||
[]).slice(),J=ne.length?0:-1,Le=(b,q)=>(b==null?q:b)/100,Fe=(b,q,Q)=>{let ye=G.currentTime,De=b.gain,qe=De.value;De.cancelScheduledValues(ye),De.setValueAtTime(qe,ye),De.linearRampToValueAtTime(q,ye+Q)};function Ne(b){G=
b.ctx,S=b.G(Le(s.volMus,60)),_=b.G(1),le=b.G(Le(s.volSep,80)),S.connect(_),[_,le].forEach(Q=>{Q.connect(b.maestro),Q.connect(b.casa)});let q=(Q,ye)=>{let De=new Audio,qe=b.G(ye);De.preload="auto",G.createMediaElementSource(
De).connect(qe),qe.connect(Q);try{De.load()}catch{}return{a:De,g:qe,m:null,src:"",t:0,espera:!1}};oe=q(S,0),ae=q(S,0),R=q(le,1),Z=q(b.casa,1),[oe,ae].forEach(Q=>{Q.a.addEventListener("timeupdate",()=>{Q===k&&!Q.a.loop&&!Q.
a.paused&&!O&&oa()&&Q.a.duration>20&&Q.a.duration-Q.a.currentTime<Nn+.8&&_e(J+1)}),Q.a.addEventListener("ended",()=>{Q===k&&Ke()}),Q.a.addEventListener("error",()=>{Q===k&&Q.src&&Q.m&&se(Q)}),["playing","pause","waiting"].
forEach(ye=>Q.a.addEventListener(ye,()=>{Q===k&&(Q.espera=ye==="waiting",ua())}))}),R.a.addEventListener("ended",()=>{te=0,X()}),R.a.addEventListener("error",()=>{!te||!R.src||(te=0,X(),Ye())}),Z.a.addEventListener("ende\
d",()=>ze())}let oa=()=>s.sola!==!1&&!!ne[J+1]&&!e.hablaLuego(),Re=()=>!!(k&&k.m&&!k.a.paused&&!k.a.ended);function _e(b){let q=ne[b];if(!q)return;E(),ze(),e.empieza();let Q=k===oe?ae:oe,ye=k,De=Re();clearTimeout(Q.t),O=
g=!1,ye&&(clearTimeout(ye.t),Fe(ye.g,0,De?Nn:.04),ye.t=setTimeout(()=>{ye.a.pause(),ye.m=null,Pe()},De?Nn*1e3+80:60)),k=Q,J=b,Q.m=q,Q.espera=!0;let qe=d(q);Q.src!==qe||Q.a.error?(Q.src=qe,Q.a.src=qe):Q.a.currentTime>.2&&
(Q.a.currentTime=0),Q.a.loop=Be(),Fe(Q.g,1,De?.5:.05);let aa=Q.a.play();aa&&aa.catch(()=>{Q===k&&ua()}),i(),ye||setTimeout(Pe,1500)}let Be=()=>!!s.repite&&!e.hablaLuego();function ie(){k&&(k.a.loop=Be()),ua()}function Pe(){
if(!G||!k)return;let b=k===oe?ae:oe,q=ne[J+1];if(!q||!b.a.paused)return;let Q=d(q);b.src!==Q&&(b.src=Q,b.a.src=Q)}function Ae(){if(Re()&&!O){let b=k;clearTimeout(b.t),Fe(b.g,0,.12),b.t=setTimeout(()=>b.a.pause(),140);return}
if(k&&k.m&&k.m===ne[J]&&!k.a.ended&&!k.a.error){E(),e.empieza(),clearTimeout(k.t),O=!1,Fe(k.g,1,.15);let b=k.a.play();b&&b.catch(()=>{}),ua();return}_e(Math.max(J,0))}function sa(){if(!Re()||O)return;let b=k;O=!0,clearTimeout(
b.t),Fe(b.g,0,Io),b.t=setTimeout(()=>{b.a.pause(),b.m=null,O=!1,ne[J+1]&&J++,i(),e.sinMusica()},Io*1e3+60),ua()}function Ke(){if(oa()){_e(J+1);return}k.m=null,ne[J+1]?J++:g=!0,i(),e.sinMusica()}function se(b){let q=b.m;if(b.
m=null,b.src="",Ue="«"+q.t+"» no se pudo tocar.",$e=Date.now()+6e3,q.id&&Ye(),i(),e.hablaLuego()){e.sinMusica();return}s.sola!==!1&&ne[J+1]&&f.e!=="cerrada"&&setTimeout(()=>{!Re()&&ne[J+1]&&_e(J+1)},900)}let Ue="",$e=0;
function Ge(){if(ze(),Re()){clearTimeout(k.t),O=!1,Fe(k.g,0,.2);let b=k;b.t=setTimeout(()=>b.a.pause(),230)}te&&(te=0,R.a.pause(),X())}let x=!1,we=!1;function Oe(b){if(we=b,!G)return;let q=Math.min(b&&s.baja!==!1?.18:1,te?
.3:1,x?.3:1);q!==L&&(_.gain.setTargetAtTime(q,G.currentTime,q<L?x?.03:.09:.5),L=q);let Q=Le(s.volSep,80)*(b&&s.baja!==!1?.5:1);Q!==Qe&&(le.gain.setTargetAtTime(Q,G.currentTime,.1),Qe=Q)}let Qe=-1,F=b=>{x!==b&&(x=b,Oe(we))};
function be(){if(!Re()||O)return;let b=k;O=!0,clearTimeout(b.t),Fe(b.g,0,1.3),b.t=setTimeout(()=>{b.a.pause(),O=!1,ua(),e.sinMusica()},1360),ua()}function pe(){if(!Re()||O)return!1;let b=k,q=b.a,Q=performance.now(),ye=1500;
O=!0,clearTimeout(b.t);let De=va=>{q.preservesPitch=q.webkitPreservesPitch=q.mozPreservesPitch=va};De(!1);let qe=G.currentTime,aa=b.g.gain;aa.cancelScheduledValues(qe),aa.setValueAtTime(aa.value,qe),aa.setValueAtTime(1,qe+
ye/1e3-.35),aa.linearRampToValueAtTime(0,qe+ye/1e3);let ba=setInterval(()=>{let va=(performance.now()-Q)/ye;if(va<1&&k===b&&O){try{q.playbackRate=Math.max(.07,Math.pow(1-va,1.25))}catch{}return}clearInterval(ba);try{q.playbackRate=
1}catch{}De(!0),!(va<1)&&(q.pause(),b.m=null,O=!1,ne[J+1]&&J++,i(),e.sinMusica())},16);return ua(),!0}function xe(){let b=ne[J];return Re()&&!O?b:!b||g||b.id&&f.e==="cerrada"?null:(Ae(),b)}let ve=()=>{ne[J+1]&&_e(J+1)},r=()=>{
s.fila=ne.filter(b=>b.id).slice(0,80).map(({id:b,t:q,a:Q,s:ye,art:De})=>({id:b,t:q,a:Q,s:ye,art:De})),C()};function P(b){ne.push(b),J<0?J=0:g&&!Re()&&(J=ne.length-1,g=!1),r(),Pe(),i()}function U(b){for(let q of b){if(q.type&&
!/^(audio|video)\//.test(q.type))continue;let Q={f:q,t:l(q.name.replace(/\.[^.]+$/,""))||q.name,a:"De este equipo",s:0},ye=new Audio;ye.preload="metadata",ye.onloadedmetadata=()=>{isFinite(ye.duration)&&(Q.s=ye.duration,
i()),ye.removeAttribute("src")},ye.src=d(Q),P(Q)}}function y(b){let q=ne[b];if(q){if(k&&k.m===q){let Q=k;clearTimeout(Q.t),O=!1,Fe(Q.g,0,.3),Q.m=null,Q.t=setTimeout(()=>{Q.a.pause(),Re()||e.sinMusica()},320)}ne.splice(b,
1),q.u&&setTimeout(()=>URL.revokeObjectURL(q.u),800),(b<J||J>=ne.length)&&(J=ne.length?Math.max(J-1,0):-1),r(),i()}}function re(b,q){if(q<0||q>=ne.length||q===b)return;let Q=ne[J],[ye]=ne.splice(b,1);ne.splice(q,0,ye),J=
ne.indexOf(Q),r(),Pe(),Ze()}let Ee=b=>re(b,b<J?J:J+1),ke=!1;function ca(b,q,Q){if(b.button)return;b.preventDefault();let ye=b.currentTarget,De=[...a("lista").children],qe=De.length>1?Math.abs(De[1].offsetTop-De[0].offsetTop):
q.offsetHeight,aa=b.clientY,ba=Q;ke=!0;try{ye.setPointerCapture(b.pointerId)}catch{}q.classList.add("cb-lleva");let va=Va=>{let xa=Va.clientY-aa;q.style.transform=`translateY(${xa}px)`,ba=Math.max(0,Math.min(De.length-1,
Q+Math.round(xa/qe))),De.forEach((Oa,Xa)=>{Oa!==q&&(Oa.style.transform=Xa>Q&&Xa<=ba?`translateY(${-qe}px)`:Xa<Q&&Xa>=ba?`translateY(${qe}px)`:"")})},ka=()=>{ye.removeEventListener("pointermove",va),ke=!1,ba!==Q?re(Q,ba):
Ze()};ye.addEventListener("pointermove",va),ye.addEventListener("pointerup",ka,{once:!0}),ye.addEventListener("pointercancel",ka,{once:!0})}function Ze(){if(ke)return;let b=a("lista");b.textContent="",ne.forEach((Q,ye)=>{
let De=T("li",ye===J?"on":ye<J?"ya":""),qe=T("button","cb-mango"),aa=T("button","cb-cancion"),ba=T("button","cb-x"),va=T("span"),ka=ye===J?"Ahora":ye===J+1?"Sigue":"";qe.innerHTML=o.mango,qe.setAttribute("aria-label","Mo\
ver «"+Q.t+"»: arrastra, o usa las flechas"),qe.onpointerdown=xa=>ca(xa,De,ye),qe.onkeydown=xa=>{let Oa=xa.key==="ArrowUp"?-1:xa.key==="ArrowDown"?1:0;if(!Oa)return;xa.preventDefault(),re(ye,ye+Oa);let Xa=b.children[Math.
max(0,Math.min(ne.length-1,ye+Oa))];Xa&&Xa.firstChild.focus()};let Va=T("small","",[Q.a,Q.s?Ct(Q.s):""].filter(Boolean).join(" · "));if(ka&&Va.prepend(T("em","",ka)),va.append(T("b","",Q.t),Va),aa.append(va),aa.setAttribute(
"aria-label","Tocar ya «"+Q.t+"»"),aa.onclick=()=>_e(ye),ba.innerHTML=o.quitar,ba.setAttribute("aria-label","Quitar «"+Q.t+"» de la fila"),ba.onclick=()=>y(ye),De.append(qe,aa),!ka&&ne.length>2){let xa=T("button","cb\
-luego-b","Que siga");xa.setAttribute("aria-label","Que «"+Q.t+"» sea la que sigue"),xa.onclick=()=>Ee(ye),De.append(xa)}De.append(ba),b.appendChild(De)});let q=ne.reduce((Q,ye)=>Q+(ye.s||0),0);a("m-cabeza").hidden=!ne.
length,p(a("m-total"),Uo(ne.length)+(q?" · "+Bo(q):""))}function ua(){let b=ne[J],q=Re(),Q=ne[J+1];if(a("mini").hidden=!b||!(q||e.alAire()),a("plato").hidden=!b,a("m-vacia").hidden=!!b,!b)return;p(a("m-que"),b.t),p(a("m\
-quien"),Date.now()<$e?Ue:q&&k.espera?"Cargando…":O?"Bajando…":b.a||"De la radio");let ye=a("m-foto"),De=b.art||"/static/img/generic_song.jpg";ye.dataset.de!==De&&(ye.dataset.de=De,ye.src=De);let qe=a("m-play"),aa=q&&
!O;qe.dataset.va!==String(aa)&&(qe.dataset.va=String(aa),qe.firstChild.innerHTML=aa?o.pausa:o.play,p(qe.lastChild,aa?"Pausa":"Tocar")),a("m-sigue").disabled=!ne[J+1],a("m-parar").disabled=!aa,a("m-repite").setAttribute("\
aria-pressed",String(!!s.repite));let ba=e.hablaLuego()?"Al terminar se abre tu micrófono":s.repite?"Se repite hasta que la pares":Q?s.sola===!1?"Al terminar se detiene. Después: "+Q.t:"Sigue: "+Q.t:"No hay otra despué\
s";p(a("m-luego"),ba);let va=a("mini-play");va.dataset.va!==String(aa)&&(va.dataset.va=String(aa),va.innerHTML=aa?o.pausa:o.play,va.setAttribute("aria-label",aa?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=
!Q,p(a("mini-que"),b.t),me=ba,z()}let i=()=>{Ze(),ua()},V=!1,me="",h=()=>Re()&&isFinite(k.a.duration)?Math.max(0,k.a.duration-k.a.currentTime):0;function z(){let b=ne[J];if(b){let q=k&&k.m===b?k.a:null,Q=q&&isFinite(q.duration)&&
q.duration?q.duration:b.s||0,ye=q?q.currentTime:0,De=a("m-avance");V||(De.value=Q?Math.round(ye/Q*1e3):0,p(a("m-va"),Ct(ye)),p(a("m-falta"),"-"+Ct(Q-ye))),De.disabled=!q,p(a("mini-luego"),(Re()?"Quedan "+Ct(Q-ye):"En pau\
sa")+" · "+me),a("m-falta").dataset.tono=Re()&&!s.repite&&Q-ye<20?"ojo":""}if(te){let q=a("pads").querySelector("[aria-pressed=true]"),Q=R.a;q&&Q.duration&&(q.querySelector("i").style.transform=`scaleX(${Q.currentTime/Q.
duration})`,p(q.querySelector("small"),"Quedan "+Math.ceil(Q.duration-Q.currentTime)+" s"))}}setInterval(z,250);let B=new Map,Y=()=>(s.sep||[]).slice(0,Jt);function X(){let b=a("pads"),q=Y();b.textContent="",q.forEach((Q,ye)=>{
let De=T("button","cb-pad");De.dataset.k=Q.k||"",De.setAttribute("aria-pressed",String(te===Q.id)),De.append(T("i"),T("b","",Q.t),T("small","",[Q.a,Q.s?Math.round(Q.s)+" s":""].filter(Boolean).join(" · "))),ye<9&&!m&&De.
append(T("kbd","",String(ye+1))),De.onclick=()=>Ce(Q),b.appendChild(De)}),a("s-volumen").hidden=!q.length,p(a("s-nota"),q.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":f.e==="cerrada"?"En\
tra al panel en este navegador para traer los separadores de la radio.":f.e==="lista"?"Elige los que quieras tener a mano.":f.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los sepa\
radores de la radio…")}function Ce(b){if(E(),clearTimeout(R.t),te===b.id){te=0,Fe(R.g,0,.25),R.t=setTimeout(()=>R.a.pause(),270),X();return}e.anota("separador",{t:b.t}),te=b.id,R.g.gain.cancelScheduledValues(0),R.g.gain.
value=1,R.src=B.get(b.id)||d(b),R.a.src=R.src;let q=R.a.play();q&&q.catch(()=>{}),X(),setTimeout(t,400)}let v=!1;async function t(){if(!(v||f.e!=="lista")){v=!0;for(let b of Y())if(!B.has(b.id))try{let q=await fetch(d(b));
q.ok&&B.set(b.id,URL.createObjectURL(await q.blob()))}catch{}v=!1}}let f={e:"nada",todas:[],grupos:[],p:null},A=async b=>{let q=await fetch(c+b,{headers:{Accept:"application/json"}});if(q.status===401||q.status===403)throw Object.
assign(new Error("sesión"),{cerrada:!0});if(!q.ok)throw new Error(String(q.status));return q.json()},j=b=>{let q=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(b||"");if(!q)return{t:l(b)||"Separador",a:"",k:""};let Q=In(q[2]);return{
t:Vo(q[3]),a:Vo(q[1]),k:/fuego/.test(Q)?"fuego":/adorac/.test(Q)?"adoracion":/alabanza/.test(Q)?"alabanza":""}};function I(){return f.e==="cargando"||f.e==="lista"?f.p:(f.e="cargando",ge(),f.p=Promise.all([A("files"),A("\
playlists").catch(()=>[])]).then(([b,q])=>{let Q=new Set(q.filter(qe=>qe.is_enabled&&qe.description!==Mt).map(qe=>qe.id)),ye=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});f.todas=(Array.isArray(b)?b:b.rows||[]).
map(qe=>{let aa=[...new Set((qe.playlists||[]).filter(Oa=>!Q.size||Q.has(Oa.id)).map(Oa=>qr(Oa.name)).concat(/^10_programas\//i.test(qe.path||"")?["Mis grabaciones"]:[]))],ba=/^10_programas\//i.test(qe.path||""),va=ba&&(Rn(
qe.title)||qe.title),ka=aa.includes("Separadores")?j(qe.title):null,Va=va||(ka?ka.t:l(qe.title))||String(qe.path||"").split("/").pop().replace(/\.[^.]+$/,""),xa=va?Rn(qe.title)?"En vivo":qe.artist||"Tuyo":ka?ka.a:l(qe.artist)||
"";return{id:qe.id,t:Va,a:xa,s:qe.length||0,art:qe.art?String(qe.art).replace(/^https?:\/\/[^/]+/,""):"",g:aa,k:ka?ka.k:"",n:ka?qe.artist||"":Va,q:In([Va,xa,qe.title,qe.artist,qe.album].concat(aa).join(" "))}}).sort((qe,aa)=>ye.
compare(qe.n,aa.n));let De=new Map;f.todas.forEach(qe=>qe.g.forEach(aa=>De.set(aa,(De.get(aa)||0)+1))),f.grupos=Bn.map(qe=>qe[1]).filter(qe=>De.has(qe)).concat([...De.keys()].filter(qe=>!Bn.some(aa=>aa[1]===qe))).map(qe=>[
qe,De.get(qe)]),f.e="lista",s.sep||(s.sep=f.todas.filter(qe=>qe.g.includes("Separadores")).slice(0,8).map(fa),C())}).catch(b=>{f.e=b.cerrada?"cerrada":"error"}).then(()=>{ge(),X()}))}let ce=b=>P({id:b.id,t:b.t,a:b.a,s:b.
s}),$=b=>Y().some(q=>q.id===b),H=()=>Y().length<Jt,K=b=>{s.sep=Y().filter(q=>q.id!==b),C(),X()};function de(b){return!s.sep&&f.e!=="error"&&f.e!=="cerrada"?(Promise.resolve(I()).then(()=>{s.sep=s.sep||[],de(b)}),!0):$(b.
id)?!0:H()?(s.sep=Y().concat([fa(b)]),C(),X(),t(),!0):!1}let Te=()=>{f.e==="lista"&&(f.e="nada",I())};function fe(b,q){[...ne,...Y()].forEach(Q=>{Q.id===b&&(Q.t=q)}),r(),i(),X(),Te()}function ue(b){K(b);for(let q=ne.length-
1;q>=0;q--)ne[q].id===b&&y(q);Te()}function Ye(){A("playlists").catch(b=>{b.cerrada&&(f.e="cerrada",X(),e.alAire()||u("fila"))})}let ra=()=>{(f.e==="cerrada"||f.e==="error")&&(f.e="nada",I())};document.addEventListener("\
visibilitychange",()=>{!document.hidden&&f.e==="cerrada"&&ra()});let fa=({id:b,t:q,a:Q,s:ye,k:De})=>({id:b,t:q,a:Q,s:ye,k:De}),wa=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{
return!1}},ya="fila",Ca="",Da="",Ra=80,Na=null;function u(b){ya=b,Ca=b==="sep"?"Separadores":"",Da="",Ra=80,a("busca").value="",a("bib").hidden&&(Na=wa()?document.activeElement:null),p(a("bib-t"),b==="sep"?"Elige tus sep\
aradores":"Canciones de la radio"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}ra(),I(),ge(),a(m?"bib-x":"busca").focus({preventScroll:!0})}let D=0;function W(b){if(!a(
"bib").hidden&&(ze(),a("bib").hidden=!0,e.tapar(!1),Na?Na.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!b))try{history.state&&history.state.afBib&&(D++,history.back())}catch{}}let ee=()=>D?
(D--,!0):a("bib").hidden?!1:(W(!0),!0),Me=b=>ya==="sep"?Y().some(q=>q.id===b.id):ne.some(q=>q.id===b.id);function je(b,q){let Q=Me(q);b.classList.toggle("on",Q);let ye=b.querySelector(".cb-signo");ye.innerHTML=Q?o.bien:o.
mas,b.querySelector(".cb-cancion").setAttribute("aria-label",(ya==="sep"?Q?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+q.t+"»")}function Ie(b){let q=T("li"),Q=T("button","cb-redondo cb-oir"),ye=T("button","cb-cancion"),
De=T("span");return q.dataset.id=b.id,Q.innerHTML=Se===b.id?o.pausa:o.play,Q.setAttribute("aria-label","Oír antes «"+b.t+"», solo tú"),Q.onclick=()=>Xe(b),De.append(T("b","",b.t),T("small","",[b.a,Ct(b.s)].filter(Boolean).
join(" · "))),ye.append(De,T("i","cb-signo")),ye.onclick=()=>{if(ya==="fila")P({id:b.id,t:b.t,a:b.a,s:b.s,art:b.art});else if(Me(b))s.sep=Y().filter(qe=>qe.id!==b.id),C(),X();else if(Y().length>=Jt){p(a("bib-cuenta"),`C\
aben ${Jt}: quita uno para poner otro.`);return}else s.sep=Y().concat([fa(b)]),C(),X(),t();je(q,b),Ve()},q.append(Q,ye),je(q,b),q}function Ve(){let b=ne.length,q=ne.reduce((Q,ye)=>Q+(ye.s||0),0);p(a("bib-cuenta"),f.e!=="\
lista"?"":ya==="sep"?Y().length+" de "+Jt+" a mano":b?"En tu fila: "+Uo(b)+" · "+Bo(q):"Toca una canción para agregarla")}function ge(){if(a("bib").hidden)return;let b=a("canciones"),q=a("bib-dice"),Q=a("grupos"),ye=f.
e==="lista";if(b.textContent="",q.textContent="",Q.textContent="",a("busca").disabled=!ye,Ve(),!ye){let aa=T("p","",f.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navega\
dor. La cabina queda abierta: al volver, aparecen aquí.":f.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(q.appendChild(aa),f.e==="cerrada"){
let ba=T("a","cb-fuerte","Entrar al panel");ba.href="/login",ba.target="_blank",ba.rel="noopener",q.appendChild(ba)}if(f.e!=="cargando"){let ba=T("button","cb-suave",f.e==="cerrada"?"Ya entré":"Intentar otra vez");ba.onclick=
()=>{ra()},q.appendChild(ba)}return}[["",f.todas.length]].concat(f.grupos).forEach(([aa,ba])=>{let va=T("button","",(aa||"Todas")+" "+ba);va.setAttribute("aria-pressed",String(aa===Ca)),va.onclick=()=>{Ca=aa,Ra=80,ge(),b.
scrollTop=0},Q.appendChild(va)});let De=In(Da).split(/\s+/).filter(Boolean),qe=f.todas.filter(aa=>(!Ca||aa.g.includes(Ca))&&De.every(ba=>aa.q.includes(ba)));qe.length||q.appendChild(T("p","",Da?`No encuentro «${Da}»${Ca?
" en "+Ca:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),qe.slice(0,Ra).forEach(aa=>b.appendChild(Ie(aa))),b.dataset.hay=String(qe.length>Ra)}a("canciones").addEventListener("scroll",b=>{let q=b.currentTarget;
if(q.dataset.hay==="true"&&q.scrollTop+q.clientHeight>q.scrollHeight-500){let Q=q.scrollTop;Ra+=80,ge(),q.scrollTop=Q}},{passive:!0});function ta(){a("canciones").querySelectorAll("li").forEach(b=>{let q=Number(b.dataset.
id)===Se;b.firstChild.innerHTML=q?o.pausa:o.play,b.firstChild.classList.toggle("on",q)})}function Xe(b){if(E(),Se===b.id){ze();return}Se=b.id,Z.src=d(b),Z.a.src=Z.src;let q=Z.a.play();q&&q.catch(()=>{}),ta(),p(a("bib-cue\
nta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+b.t+"». Esto no sale al aire.")}function ze(){Se&&(Se=0,Z.a.pause(),ta(),Ve())}a("m-vol").value=s.volMus==null?60:s.volMus,
a("s-vol").value=s.volSep==null?80:s.volSep,a("m-baja").checked=s.baja!==!1,a("m-sola").checked=s.sola!==!1,a("m-play").onclick=Ae,a("m-sigue").onclick=()=>_e(J+1),a("m-parar").onclick=sa,a("m-repite").onclick=()=>{s.repite=
!s.repite,C(),ie()},a("mini-play").onclick=Ae,a("mini-otra").onclick=()=>_e(J+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=b=>{s.volMus=Number(b.target.value),C(),G&&S.gain.setTargetAtTime(s.volMus/100,
G.currentTime,.03)},a("s-vol").oninput=b=>{s.volSep=Number(b.target.value),C()},a("m-baja").onchange=b=>{s.baja=b.target.checked,C()},a("m-sola").onchange=b=>{s.sola=b.target.checked,C(),ua()},a("m-avance").oninput=b=>{let q=k&&
k.a;if(!q||!isFinite(q.duration))return;V=!0;let Q=Number(b.target.value)/1e3*q.duration;p(a("m-va"),Ct(Q)),p(a("m-falta"),"-"+Ct(q.duration-Q))},a("m-avance").onchange=b=>{let q=k&&k.a;V=!1,q&&isFinite(q.duration)&&(q.currentTime=
Math.min(Number(b.target.value)/1e3*q.duration,q.duration-1))},a("m-vaciar").onclick=()=>{let b=Re()?k.m:null;for(let q=ne.length-1;q>=0;q--)ne[q]!==b&&y(q);b||(J=-1,i())},a("m-radio").onclick=()=>u("fila"),a("s-elige").
onclick=()=>u("sep"),a("archivos").onchange=b=>{U(b.target.files),b.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>W(),a("bib").addEventListener("click",b=>{b.target.id==="cb-bib"&&W()});let na=0;a("busca").
oninput=b=>{clearTimeout(na);let q=b.target.value.trim();na=setTimeout(()=>{Da=q,Ra=80,ge(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=b=>{b.key==="Enter"&&b.target.blur()},a("m-foto").onerror=b=>{let q=b.target;
q.src.indexOf("generic_song")<0&&(q.src="/static/img/generic_song.jpg")};function la(b){if(!a("bib").hidden)return b.key==="Escape"?(W(),!0):!1;if(b.key===" "&&ne.length&&!wa())return b.preventDefault(),document.activeElement&&
document.activeElement.blur(),Ae(),!0;let q=/^[1-9]$/.test(b.key)?Y()[Number(b.key)-1]:null;return q?(Ce(q),!0):!1}return i(),X(),setTimeout(I,700),{conectar:Ne,nivelar:Oe,agachar:F,hacerSitio:be,frenar:pe,seguirla:xe,otra:ve,
alternar:Ae,callar:Ge,alDia:ie,queda:h,precargar:t,tecla:la,atras:ee,cerrar:W,abierta:()=>!a("bib").hidden,meter:ce,ponerSep:de,quitarSep:K,tieneSep:$,hayHueco:H,refrescar:Te,renombrar:fe,olvidar:ue,cancion:()=>Re()&&!O?
k.m:null,separador:()=>te,_:()=>({lista:ne.map(b=>b.t),i:J,suena:Re(),bib:f.e,todas:f.todas.length,va:k?k.a.currentTime:0,nivel:L,guardados:B.size,plato:k===oe?"A":k===ae?"B":""})}}var Zo="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",Zt=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Yo=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Wo={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},Lr=[["platillo","Platillo","",{}]],Jo=([e,a,o,w],s)=>Object.assign({id:e,
n:a,d:o,g:s},s==="fondos"?{fondo:!0}:{},w),bn=Object.keys(Wo).flatMap(e=>Wo[e].map(a=>Jo(a,e))).concat(Lr.map(e=>Jo(e,"")));var Fn='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',zr='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',Hn=12,xr=30*1048576,Xo=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${Fn}Favoritos</button>${Zt.map(([a,o,w])=>`<button type="button" \
data-grupo="${a}" data-k="${w}" aria-pressed="false">${o}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${Fn}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${zr}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Ko(e){let{$:a,O:o,recordar:w,motor:s,movil:C}=e,
E=window.AF_SONIDOS||Zo,l=null,m,c,d,T,p,G=!1,S="",_=!1,le=[],oe=null,ae=0,R=new Map,Z=new Map,k=new Set,O=new Map,g=new Set,L=()=>o.favs||Yo,te=new Map(bn.map(h=>[h.id,h])),Se=h=>te.get(h)||le.find(z=>z.id===h),ne=(h,z,B)=>{
let Y=l.currentTime,X=h.gain,Ce=X.value;X.cancelScheduledValues(Y),X.setValueAtTime(Ce,Y),X.linearRampToValueAtTime(z,Y+B)},J=h=>Math.pow(h/80,1.5),Le=()=>J(o.volSon==null?80:o.volSon),Fe=()=>.55*J(o.volFon==null?80:o.volFon);
function Ne(h,z){l=h.ctx,m=h.G,p=z,c=m(Le()),d=m(Fe()),T=m(1),c.connect(p),d.connect(T),T.connect(p);let B=m(1);return c.connect(B),T.connect(B),B}let oa=h=>new Promise((z,B)=>{let Y=l.decodeAudioData(h,z,B);Y&&Y.then&&Y.
then(z,B)});async function Re(h){if(h.mio)return h.blob.arrayBuffer();let z=E+(h.archivo||h.id)+".mp3",B=null;try{B=await caches.open("af-sonidos");let X=await B.match(z);if(X)return X.arrayBuffer()}catch{}let Y=await fetch(
z,{credentials:"omit"});if(!Y.ok)throw new Error(String(Y.status));return B&&B.put(z,Y.clone()).catch(()=>{}),Y.arrayBuffer()}function _e(h){if(R.has(h)){let Y=R.get(h);return R.delete(h),R.set(h,Y),Promise.resolve(Y)}if(Z.
has(h))return Z.get(h);let z=Se(h),B=Re(z).then(oa).then(Y=>{Z.delete(h),g.delete(h),R.set(h,Y);let X=C?26:70;if(z.fondo)for(let Ce of R.keys())Ce!==h&&Se(Ce)&&Se(Ce).fondo&&!O.has(Ce)&&R.delete(Ce);for(let Ce of R.keys()){
if(R.size<=X)break;!O.has(Ce)&&!L().includes(Ce)&&R.delete(Ce)}return Y},Y=>{throw Z.delete(h),Y});return Z.set(h,B),B}let Be=0;function ie(){if(!l||Be)return;let h=L().concat(F().map(z=>z.id),C?[]:bn.map(z=>z.id)).find(
z=>{let B=Se(z);return B&&!B.fondo&&!R.has(z)&&!g.has(z)});h&&(Be=1,_e(h).catch(()=>{g.add(h)}).then(()=>{Be=0,setTimeout(ie,30)}))}async function Pe(h){let z=Se(h);if(z){if(s(),O.has(h)){z.remate&&!O.get(h).cae?se(h):Ke(
h);return}if(k.delete(h)){y(h);return}if(z.frena&&e.frenar&&!G&&e.frenar()){re(h,1.5);return}if(!R.has(h)){k.add(h),g.delete(h),y(h);let B=Date.now();try{await _e(h)}catch{let X=k.delete(h);g.add(h),y(h),X&&U("«"+z.n+"»\
 no se pudo bajar. Revisa tu internet y tócalo otra vez.","mal");return}if(!k.delete(h))return;if(Date.now()-B>(z.fondo?9e3:2500)){y(h),U("«"+z.n+"» ya está listo. Tócalo otra vez.");return}}Ae(z,R.get(h)),z.remate&&
_e(z.remate).catch(()=>{})}}function Ae(h,z){!G&&!h.fondo&&e.anota("sonido",{t:h.n,g:h.mio?"Los míos":(Zt.find(Ce=>Ce[0]===h.g)||[])[1]});let B=l.createBufferSource(),Y=m(h.fondo?0:h.gana||1),X={n:B,g:Y,s:h,t:0};if(B.buffer=
z,B.connect(Y),Y.connect(h.fondo?d:c),h.vuelta||h.fondo){let[Ce,v]=h.vuelta||[0,z.duration];B.loop=!0,B.loopStart=Ce,B.loopEnd=v}if(h.fondo){for(let[Ce,v]of O)v.s.fondo&&Ke(Ce,1.4);G||(e.calla(),o.ultFon=h.id,w()),ne(Y,h.
gana||1,.9),B.start(0,h.vuelta?h.vuelta[0]:0)}else B.start(),B.loop||(X.t=setTimeout(()=>sa(h.id,X),z.duration*1e3),X.cola=setTimeout(()=>{X.cae=!0,$e()},Math.max(150,(z.duration-Math.min(1.2,z.duration*.3))*1e3)));O.set(
h.id,X),X.desde=Date.now(),X.dura=B.loop?0:z.duration,$e(),y(h.id),e.pintar()}let sa=(h,z)=>{if(O.get(h)===z){O.delete(h);try{z.g.disconnect()}catch{}$e(),y(h),e.pintar()}};function Ke(h,z){let B=O.get(h);if(!B)return;clearTimeout(
B.t),clearTimeout(B.cola);let Y=z||(B.s.fondo?1.6:.16);ne(B.g,0,Y),O.delete(h),setTimeout(()=>{try{B.n.stop(),B.g.disconnect()}catch{}},Y*1e3+60),$e(),y(h),e.pintar()}function se(h){let z=Se(h).remate;Ke(h,.12),_e(z).then(
B=>Ae(Object.assign({},Se(z),{id:h}),B)).catch(()=>{})}let Ue=h=>{k.clear();for(let z of[...O.keys()])Ke(z,h);xe()},$e=()=>e.agachar(!G&&[...O.values()].some(h=>!h.s.fondo&&!h.cae));function Ge(h){if(!l)return;let z=(h?.42:
1)*([...O.values()].some(B=>!B.s.fondo&&!B.cae)?.5:1);z!==oe&&(T.gain.setTargetAtTime(z,l.currentTime,oe==null||z<oe?.12:.6),oe=z)}let x=()=>{for(let h of O.values())if(h.s.fondo)return h.s;return null},we=()=>Se(o.ultFon)&&
Se(o.ultFon).fondo?o.ultFon:"fondo-oracion";async function Oe(){if(!x()){let h=we(),z=await _e(h);x()||Ae(Se(h),z)}return x()}let Qe=h=>{let z=x();z&&Ke(z.id,h||1.6)};function F(){return S==="favoritos"?L().map(Se).filter(
Boolean):S==="mios"?le:bn.filter(h=>h.g===S)}let be=h=>h.mio?"mio":(Zt.find(z=>z[0]===h.g)||[])[2],pe=h=>k.has(h.id)?"Cargando…":g.has(h.id)?"No se pudo bajar":O.has(h.id)&&h.remate&&!O.get(h.id).cae?"Toca: platillo":O.
has(h.id)&&h.fondo?"Sonando":h.d||"";function xe(){let h=a("sonidos"),z=F(),B=L();h.textContent="",h.dataset.elige=String(_),z.forEach((X,Ce)=>{let v=document.createElement("button"),t=(A,j)=>{let I=document.createElement(
A);return j&&(I.textContent=j),v.append(I),I};v.type="button",v.className="cb-pad",v.dataset.sonido=X.id,v.dataset.k=be(X),X.fondo&&(v.dataset.fondo=""),t("i"),t("b",X.n),t("small");let f=t("em");if(f.innerHTML=Fn,f.hidden=
!B.includes(X.id)||S==="favoritos",S==="favoritos"&&!C&&Ce<9&&!_&&t("kbd","⇧"+(Ce+1)),v.onclick=()=>_?ke(X.id):Pe(X.id),h.append(v),_&&X.mio){let A=document.createElement("div");A.className="cb-mio",A.innerHTML='<input\
 type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[j,I]=A.querySelectorAll("i\
nput");j.value=X.n,I.checked=!!X.fondo,j.onchange=()=>{X.n=j.value.trim()||X.n,Ze(X)},I.onchange=()=>{Ke(X.id),X.fondo=I.checked,Ze(X)},A.lastChild.onclick=()=>ua(X),h.append(A)}y(X.id)});let Y=S==="mios"&&!le.length?"Aq\
uí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":S==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":_?"Toca lo\
s que quieras tener a mano. Hasta "+Hn+".":S==="favoritos"&&!z.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(r),P(Y),a("son-elige").setAttribute("aria-pressed",String(_)),a("son-elige").lastChild.
textContent=_?"Listo":S==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(X=>X.setAttribute("aria-pressed",String(X.dataset.grupo===S)))}let ve="",r=0,P=h=>{ve=h;let z=a(
"son-nota");z.dataset.tono="",z.textContent=h,z.hidden=!h},U=(h,z)=>{let B=a("son-nota");B.hidden=!1,B.dataset.tono=z||"",B.textContent=h,clearTimeout(r),r=setTimeout(()=>P(ve),6e3)};function y(h){let z=a("sonidos").querySelector(
'[data-sonido="'+h+'"]'),B=Se(h);if(!z||!B)return;let Y=O.get(h),X=z.firstChild;if(z.setAttribute("aria-pressed",String(!!Y)),z.toggleAttribute("data-espera",k.has(h)),z.toggleAttribute("data-sigue",!!Y&&!Y.dura),z.querySelector(
"small").textContent=pe(B),X.style.transition="none",X.style.transform="",Y&&Y.dura){let Ce=(Date.now()-Y.desde)/1e3;X.style.transform=`scaleX(${Math.min(1,Ce/Y.dura)})`,X.offsetWidth,X.style.transition="transform "+Math.
max(0,Y.dura-Ce)+"s linear",X.style.transform="scaleX(1)"}}let re=(h,z)=>{let B=a("sonidos").querySelector('[data-sonido="'+h+'"]');B&&(B.setAttribute("aria-pressed","true"),setTimeout(()=>y(h),z*1e3))},Ee=h=>{S=h,o.grupoSon=
h,w(),xe(),ie()};function ke(h){let z=L().slice(),B=z.indexOf(h);if(B>=0)z.splice(B,1);else if(z.length>=Hn){U("Ya tienes "+Hn+". Quita uno para poner otro.","ojo");return}else z.push(h);o.favs=z,w();let Y=a("sonidos").scrollTop;
xe(),a("sonidos").scrollTop=Y}let ca=(h,z)=>new Promise((B,Y)=>{let X=indexedDB.open("af-cabina",1);X.onupgradeneeded=()=>X.result.createObjectStore("sonidos",{keyPath:"id"}),X.onerror=()=>Y(X.error),X.onsuccess=()=>{let Ce=X.
result,v=Ce.transaction("sonidos",h),t=z(v.objectStore("sonidos"));v.oncomplete=()=>{Ce.close(),B(t&&t.result)},v.onabort=v.onerror=()=>{Ce.close(),Y(v.error)}}}),Ze=({id:h,n:z,d:B,fondo:Y,gana:X,blob:Ce,cuando:v})=>ca("\
readwrite",t=>t.put({id:h,n:z,d:B,fondo:Y,gana:X,blob:Ce,cuando:v,mio:!0})).catch(()=>U("No se pudo guardar en este equipo.","mal"));async function ua(h){Ke(h.id),le=le.filter(z=>z!==h),R.delete(h.id),o.favs&&(o.favs=o.favs.
filter(z=>z!==h.id),w()),xe(),await ca("readwrite",z=>z.delete(h.id)).catch(()=>{})}function i(h){let z=h.getChannelData(0),B=h.numberOfChannels>1?h.getChannelData(1):z,Y=Math.round(h.sampleRate*.4),X=0,Ce=0;for(let v=0;v<
z.length;v+=Y>>1){let t=0,f=Math.min(z.length,v+Y);for(let A=v;A<f;A++){let j=z[A],I=B[A];t+=j*j+I*I;let ce=Math.max(Math.abs(j),Math.abs(I));ce>Ce&&(Ce=ce)}X=Math.max(X,t/(2*Y))}return Math.min(6,.26/(Math.sqrt(X)+1e-6),
1.3/(Ce+1e-6))}async function V(h){s();let z=0,B=null;for(let Y of h){if(Y.size>xr){U("«"+Y.name+"» pesa demasiado: hasta 30 MB.","mal");continue}U("Preparando «"+Y.name+"»…");try{let X=await oa(await Y.arrayBuffer()),
Ce="mio-"+Date.now().toString(36)+z,v=(Y.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);B={id:Ce,n:v.charAt(0).toUpperCase()+v.slice(1),d:X.duration<60?Math.max(1,Math.
round(X.duration))+" s":Math.round(X.duration/60)+" min",fondo:X.duration>45,gana:i(X),blob:Y,cuando:Date.now(),mio:!0},await Ze(B),le.push(B),R.set(Ce,X),z++}catch{U("«"+Y.name+"» no se pudo abrir: no parece un archivo\
 de sonido.","mal");return}}z&&(S="mios",o.grupoSon=S,w(),xe(),me(),U(z===1?"«"+B.n+"» quedó en «Míos».":z+" sonidos quedaron en «Míos»."))}ca("readonly",h=>h.getAll()).then(h=>{le=(h||[]).sort((z,B)=>z.cuando-B.
cuando),xe()}).catch(()=>{});function me(){let h=a("son-g"),z=h.querySelector("[aria-pressed=true]");z&&h.scrollTo({left:z.offsetLeft-h.offsetLeft-(h.clientWidth-z.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll(
"#cb-son-g button").forEach(h=>{h.onclick=()=>{Ee(h.dataset.grupo),me()}}),a("son-elige").onclick=()=>{_=!_,xe()},a("son-mas").querySelector("input").onchange=h=>{let z=[...h.target.files];h.target.value="",z.length&&V(z)},
a("e-vol").value=o.volSon==null?80:o.volSon,a("e-vol").oninput=h=>{o.volSon=Number(h.target.value),w(),l&&c.gain.setTargetAtTime(Le(),l.currentTime,.03)},a("e-fon").value=o.volFon==null?80:o.volFon,a("e-fon").oninput=h=>{
o.volFon=Number(h.target.value),w(),l&&d.gain.setTargetAtTime(Fe(),l.currentTime,.03)},S=["favoritos",...Zt.map(h=>h[0])].includes(o.grupoSon)?o.grupoSon:"favoritos",xe(),{conectar:Ne,preparar:ie,tocar:Pe,parar:Ke,pararTodo:Ue,
pararFondo:Qe,nivelar:Ge,fondo:x,acompana:Oe,alistarFondo:()=>_e(we()).catch(()=>{}),suenan:()=>G?0:O.size,largo:()=>[...O.values()].some(h=>!h.dura||h.dura>2.5),probar:h=>{G=h,Ue(.05)},favorito:h=>{let z=L()[h];z&&Pe(z)},
_:()=>({vivos:[...O.keys()],hechos:R.size,pide:[...k],fallo:[...g],grupo:S,favs:L(),mios:le.map(h=>({id:h.id,n:h.n,gana:h.gana,fondo:h.fondo})),fondo:(x()||{}).id||"",volumen:c?c.gain.value:0,baja:T?T.gain.value:1})}}var ai=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],Dr=["Suave","Normal","Fuerte"],ti=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${Xo(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${ai.map(([a,o,w])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${o}</b><small>${w}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${Dr.map((a,o)=>`<button type="button" data-fuerza="${o}" aria-pressed="false">${a}</button>`).join("")}</div>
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
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,$n=new WeakMap;async function ei(e){if(!$n.has(e)){let a=URL.createObjectURL(new Blob([Pr],{type:"text/javas\
cript"}));$n.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await $n.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function _r(e,a){let o=Math.
round(a*e.sampleRate),w=e.createBuffer(2,o,e.sampleRate);for(let s=0;s<2;s++){let C=w.getChannelData(s),E=0;for(let l=0;l<o;l++){let m=l/o,c=.5*Math.pow(1-m,1.5)+.05;E+=(Math.random()*2-1-E)*c,C[l]=E/Math.sqrt(c)*Math.pow(
10,-3*m)*Math.min(1,l/500)}}return w}function Or(e){let a=e.sampleRate*3,o=e.createBuffer(1,a,e.sampleRate),w=o.getChannelData(0);for(let s=0;s<a;s++)w[s]=(Math.random()*2-1)*.1;for(let s=0;s<46;s++){let C=Math.floor(Math.
random()*(a-300)),E=Math.pow(Math.random(),3)*1.6+.25;for(let l=0;l<120;l++)w[C+l]+=(Math.random()*2-1)*E*Math.exp(-l/16)}return o}var Rr=e=>{let a=new Float32Array(1025);for(let o=0;o<1025;o++)a[o]=Math.tanh(e*(o/512-1))/
Math.tanh(e);return a};function Nr(e,a,o,w){let s=S=>{let _=e.createGain();return _.gain.value=S,_},C=s(1),E=s(1),l=[],m=(S,_,le,oe)=>{let ae=e.createBiquadFilter();return ae.type=S,ae.frequency.value=_,le!=null&&(ae.Q.value=
le),oe!=null&&(ae.gain.value=oe),ae},c=(...S)=>{S.reduce((_,le)=>(_.connect(le),le))},d=(S,_)=>{let le=e.createDynamicsCompressor();return le.threshold.value=S,le.knee.value=10,le.ratio.value=_,le.attack.value=.004,le.release.
value=.16,le},T=S=>{let _=e.createWaveShaper();return _.curve=Rr(S),_.oversample="2x",_},p=!1,G=.06;if(a==="locutor")c(C,m("lowshelf",160,null,[3,5,7][o]),m("peaking",390,1,[-2,-3,-4][o]),m("peaking",3300,.9,[2.5,4,5.5][o]),
m("highshelf",9500,null,[1,2,3][o]),d(-30,4),s([.8,.72,.64][o]),E);else if(a==="templo"){p=!0,G=3.2;let S=e.createDelay(.1),_=e.createConvolver();S.delayTime.value=.022,_.buffer=_r(e,3),c(C,S,m("highpass",220),m("lowpass",
5200),_,s([.45,.85,1.5][o]),E)}else if(a==="eco"){p=!0,G=4;let S=e.createDelay(1),_=s([.3,.42,.55][o]),le=m("lowpass",3200),oe=m("highpass",240);S.delayTime.value=.33,c(C,le,oe,S,s([.34,.5,.68][o]),E),S.connect(_),_.connect(
le)}else if(a==="telefono")c(C,m("highpass",430),m("highpass",430),m("lowpass",3e3),m("lowpass",3e3),m("peaking",1700,1,5),d(-26,6),s([1.4,2.2,3.4][o]),T([1.2,2,3.2][o]),s([.66,.39,.26][o]),E);else if(a==="antigua"){let S=e.
createDelay(.05),_=e.createOscillator(),le=s(5e-4),oe=e.createBufferSource(),ae=s([.1,.17,.28][o]),R=m("highpass",520);S.delayTime.value=.008,_.frequency.value=.9,_.connect(le),le.connect(S.delayTime),_.start(),oe.buffer=
Or(e),oe.loop=!0,oe.start(),c(C,d(-28,5),s([1.8,2.8,4.4][o]),T([1.6,2.6,4][o]),S,R,m("highpass",520),m("lowpass",2500),m("lowpass",2500),m("peaking",1150,1.1,4),s([.56,.4,.31][o]),E),oe.connect(ae),ae.connect(R),l.push(_,
oe)}else a==="profunda"&&(w.parameters.get("r").value=[.87,.8,.73][o],c(C,w,m("lowshelf",170,null,3),m("peaking",2600,.8,3),s(.8),E),G=.08);return{e:C,s:E,seco:p,cola:G,quitar:()=>{l.forEach(S=>{try{S.stop()}catch{}});try{
E.disconnect(),a==="profunda"&&w.disconnect()}catch{}}}}function ni({anota:e,$:a,O:o,recordar:w,motor:s,pintar:C,yo:E,movil:l,mesa:m}){let c=null,d,T,p,G,S,_=!1,le=0,oe=!1,ae={id:o.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},R={id:"natural",rama:null,grave:null},Z=()=>_?R:ae,k=Ko({$:a,O:o,recordar:w,motor:s,movil:l,pintar:C,agachar:ie=>m().agachar(ie),frenar:()=>m().frenar(),calla:()=>m().hacerSitio(),anota:e}),O=(ie,Pe)=>a("p-vo\
z").querySelectorAll(ie).forEach(Pe),g=ie=>{let Pe=(o.fuerza||{})[ie];return Pe==null?1:Pe},L=(ie,Pe,Ae)=>{let sa=c.currentTime,Ke=ie.gain,se=Ke.value;Ke.cancelScheduledValues(sa),Ke.setValueAtTime(se,sa),Ke.linearRampToValueAtTime(
Pe,sa+Ae)};function te(ie){c=ie.ctx,d=ie.G,T=d(1),ae.seco=d(1),ae.sale=d(1),p=d(1),G=d(1),S=d(1),R.seco=d(1),R.sale=d(0),T.connect(ae.seco),ae.seco.connect(ae.sale),ae.sale.connect(G),G.connect(S),R.seco.connect(R.sale),
R.sale.connect(S),p.connect(ie.maestro);let Pe=k.conectar(ie,p);return c.audioWorklet?ei(c).then(Ae=>{ae.grave=Ae,ae.id==="profunda"&&ne(ae)}).catch(Se):Se(),ae.id!=="natural"&&ne(ae),{entra:T,sale:ae.sale,oreja:S,sonidos:Pe}}
let Se=()=>{oe=!0,O("[data-voz=profunda]",ie=>{ie.hidden=!0}),Z().id==="profunda"&&J("natural")};function ne(ie){if(!c)return;let Pe=ie.rama;if(ie.rama=null,Pe)try{L(Pe.e,0,.03),Pe.seco||L(Pe.s,0,.03),setTimeout(()=>{(!ie.
rama||ie.rama.id!=="profunda"||Pe.id!=="profunda")&&Pe.quitar();try{T.disconnect(Pe.e)}catch{}},Pe.cola*1e3+60)}catch{}if(ie.id!=="natural"&&(ie.id!=="profunda"||ie.grave)){if(Pe&&Pe.id==="profunda"&&ie.id==="profunda"){
ie.rama=Pe,ie.grave.parameters.get("r").value=[.87,.8,.73][g(ie.id)],L(Pe.e,1,.03),L(Pe.s,1,.03);return}ie.rama=Nr(c,ie.id,g(ie.id),ie.grave),ie.rama.id=ie.id,ie.rama.e.gain.value=0,T.connect(ie.rama.e),ie.rama.s.connect(
ie.sale),L(ie.rama.e,1,.03)}L(ie.seco,!ie.rama||ie.rama.seco?1:0,.03)}function J(ie){let Pe=Z();ie===Pe.id||ie==="profunda"&&oe||(Pe.id=ie,_||(o.voz=ie,w()),ne(Pe),_e(),C())}function Le(ie){if(ie!==_){if(s(),clearTimeout(
le),k.probar(ie),_=ie,ie)R.id=ae.id,T.connect(R.seco),!R.grave&&!oe&&ei(c).then(Pe=>{R.grave=Pe,_&&R.id==="profunda"&&ne(R)}).catch(()=>{}),ne(R),L(p,0,.01);else{R.id="natural",ne(R);try{T.disconnect(R.seco)}catch{}le=setTimeout(
()=>L(p,1,.03),260)}L(R.sale,ie?1:0,.04),L(G,ie?0:1,.04),_e(),C()}}let Fe=()=>{let ie=R.id;Le(!1),J(ie)};function Ne(ie,Pe){let Ae=0,sa=0,Ke="",se=!1,Ue=0,$e=0;ie.addEventListener("pointerdown",x=>{x.button||(s(),Ke=Z().
id,se=!1,sa=performance.now(),Ue=x.clientX,$e=x.clientY,clearTimeout(Ae),Ae=setTimeout(()=>{se=!0,J(Pe)},x.pointerType==="mouse"?0:80))});let Ge=x=>{if(!sa)return;clearTimeout(Ae);let we=performance.now()-sa>450;sa=0,x.type===
"pointercancel"?se&&J(Ke):J(we?Ke:Ke===Pe?"natural":Pe)};ie.addEventListener("pointermove",x=>{sa&&performance.now()-sa<350&&Math.hypot(x.clientX-Ue,x.clientY-$e)>14&&Ge({type:"pointercancel"})}),ie.addEventListener("poi\
nterup",Ge),ie.addEventListener("pointercancel",Ge),ie.addEventListener("contextmenu",x=>x.preventDefault()),ie.addEventListener("click",x=>{x.detail===0&&(s(),J(Z().id===Pe?"natural":Pe))})}let oa="";function Re(ie){if(ie){
if(oa)return;oa=Z().id==="eco"?"natural":Z().id,s(),J("eco")}else oa&&(J(oa),oa="")}function _e(){let ie=E(),Pe=Z();O("[data-voz]",x=>x.setAttribute("aria-pressed",String(x.dataset.voz===Pe.id))),a("fuerza").hidden=Pe.id===
"natural",O("[data-fuerza]",x=>x.setAttribute("aria-pressed",String(Number(x.dataset.fuerza)===g(Pe.id))));let Ae=a("e-prueba"),sa=a("e-sacar"),Ke=_?ie.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis a\
udífonos»":ie.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los oyentes, no",se=ie.graba?"Ponerlo":"Sacar al aire",Ue=se+": "+Be(R.id);Ae.hidden=!ie.aire,Ae.firstChild.checked=_,Ae.dataset.si=String(_),a("p-\
efectos").dataset.prueba=a("p-voz").dataset.prueba=String(_),Ae.querySelector("small").textContent!==Ke&&(Ae.querySelector("small").textContent=Ke),sa.hidden=!_||R.id===ae.id,sa.setAttribute("aria-label",Ue),sa.textContent!==
se&&(sa.textContent=se);let $e="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(ie.aire||ie.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),Ge=a("e-dice");Ge.textContent!==$e&&(Ge.
textContent=$e),a("e-probar").hidden=ie.aire||!ie.abierto}O("[data-voz]",ie=>{ie.dataset.voz==="natural"?ie.onclick=()=>J("natural"):Ne(ie,ie.dataset.voz)}),O("[data-fuerza]",ie=>{ie.onclick=()=>{o.fuerza=Object.assign({},
o.fuerza,{[Z().id]:Number(ie.dataset.fuerza)}),w(),ne(Z()),_e()}}),a("e-prueba").firstChild.onchange=ie=>Le(ie.target.checked),a("e-sacar").onclick=Fe;function Be(ie){return(ai.find(Pe=>Pe[0]===ie)||[])[1]}return _e(),{conectar:te,
son:k,dejarPrueba:()=>{_&&Le(!1)},tecla:Re,pintar:_e,voz:J,activa:()=>ae.id,nombre:()=>Be(ae.id),quitar:()=>{Le(!1),J("natural")},acabo:()=>{Le(!1),k.pararTodo(.3),ae.id!=="locutor"&&J("natural")},_:()=>({activa:Z().id,enAire:ae.
id,prueba:_,nivel:g(Z().id),son:k._(),grave:!!ae.grave,aire:p?p.gain.value:1})}}var Ir=[1875,2344,2812],Gn=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,Br=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,oi=e=>new Promise(a=>setTimeout(a,e)),ii=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Vr(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),o=a?a[1]:e,w=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+o:(Gn.test(o)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(o)?"Parlantes":o)+(w?" · "+w:"")}function ri({$:e,O:a,recordar:o,motor:w,suave:s,hoja:C,cerrarHoja:E,avisar:l,pintar:m,abrirMic:c,yo:d}){let T=null,p=null,G=null,S=null,_=!1,le=!1,oe=!1,ae="",R="",Z="",k=0,O=[],g=()=>a.
volOido==null?100:a.volOido,L=(y,re)=>{y.textContent!==re&&(y.textContent=re)};function te(y){T=y.ctx,p=y.G(1),G=y.G(0),S=y.G(g()/100);let re=y.limitador();return y.voz.connect(G),G.connect(p),p.connect(re),re.connect(S),
S.connect(T.destination),Fe(),p}function Se(y){y=y.filter(Ee=>Ee.kind==="audiooutput"&&Ee.label);let re=y.find(Ee=>Ee.deviceId==="default");O=y.filter(Ee=>Ee.deviceId&&!/^(default|communications)$/.test(Ee.deviceId)).map(
Ee=>({id:Ee.deviceId,t:Ee.label,n:Vr(Ee.label),base:!!re&&re.label.endsWith(Ee.label)})),Fe()}let ne=()=>O.find(y=>y.id===a.salida)||O.find(y=>y.base)||{id:"",t:"",n:""},J=()=>O.length>1&&!!(T&&T.setSinkId),Le=()=>[a.salida||
""].concat(d().mics.map(y=>y.id),O.map(y=>y.id)).join("|");async function Fe(){if(!T||!T.setSinkId)return;let y=O.some(re=>re.id===a.salida)?a.salida:"";if(T.sinkId!==y){try{await T.setSinkId(y)}catch{if(y)try{await T.setSinkId(
"")}catch{}}T.state!=="running"&&T.resume().catch(()=>{})}}let Ne=y=>{y.setSinkId&&O.some(re=>re.id===a.salida)&&y.setSinkId(a.salida).catch(()=>{})};function oa(y,re){let Ee=(ca,Ze)=>{let ua=document.createElement("opti\
on");ua.value=ca,ua.textContent=Ze,y.appendChild(ua)},ke=O.find(ca=>ca.base);Ee("",ke?ke.n+" (la de este equipo)":"La de este equipo"),O.forEach(ca=>{ca!==ke&&Ee(ca.id,ca.n)}),y.value=O.some(ca=>ca.id===a.salida&&ca!==ke)?
a.salida:"",y.onchange=async()=>{a.salida=y.value,o(),ae="",_&&s(G,0,.005),await Fe(),re()}}let Re=()=>{let y=d().flujo,re=y&&y.getAudioTracks()[0].getSettings().echoCancellation;return!!re&&re!=="false"},_e=()=>le||_||!!a.
oirme&&!oe,Be=()=>{d().flujo&&a.modo!=="mesa"&&!Re()&&!_e()&&c(!0)};async function ie(y){if(le||d().ocupado)return;if(_){a.oirme=!1,o(),Ae();return}a.oirme=!0,o(),le=!0,oe=!1,w(),m();let re="";try{if((!d().flujo||Re())&&
!await c(!!d().flujo))return;re=d().fase==="lista"?await sa():ae===Le()||Gn.test(ne().t)?"bien":"aire"}finally{le=!1,m()}re==="bien"?Pe():re==="bocina"?(oe=!0,Be(),y?l("Eso suena por la bocina. Conecta tus audífonos para\
 oírte."):Ke("bocina")):re==="aire"?Ke("aire"):y||l("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function Pe(){d().flujo&&(_=!0,oe=!1,ae=Le(),Oe=x=pe=be=0,Ge.length=
0,s(G,1,.04),m(),setTimeout(m,1600))}function Ae(){_=!1,G&&s(G,0,.008),m(),d().fase==="lista"&&Be()}async function sa(){for(let me=0;me<12&&!d().senal;me++)await oi(100);if(!d().senal)return"sordo";let y=d().crudo,re=new Float32Array(
y.frequencyBinCount),Ee=T.sampleRate/y.fftSize,ke=Ir.map(me=>Math.round(me/Ee)),ca=T.currentTime+.14,Ze=[];y.smoothingTimeConstant=0,ke.forEach((me,h)=>{let z=T.createOscillator(),B=T.createGain(),Y=ca+h*.17;z.frequency.
value=me*Ee,B.gain.setValueAtTime(0,Y),B.gain.linearRampToValueAtTime(.13,Y+.012),B.gain.setValueAtTime(.13,Y+.09),B.gain.exponentialRampToValueAtTime(4e-4,Y+.27),z.connect(B),B.connect(T.destination),z.start(Y),z.stop(Y+
.3)});for(let me=performance.now()+1250;performance.now()<me;await oi(15))y.getFloatFrequencyData(re),Ze.push({t:T.currentTime,nota:ke.map(h=>Math.max(re[h-1],re[h],re[h+1])),lado:ke.map(h=>Math.max(re[h-5],re[h+5]))});if(Ze.
length<20)return"sordo";let ua=me=>me.sort((h,z)=>h-z)[me.length>>1],i=a.fuga&&a.fuga.con===Le()?Math.min(-40,a.fuga.db+8):-66,V=0;k=-99;for(let me=0;me<.6;me+=.015){let h=ke.map((z,B)=>{let Y=ca+B*.17+me,X=Ze.filter(t=>t.
t>=Y+.02&&t.t<=Y+.1),Ce=Ze.filter(t=>t.t>=Y-.075&&t.t<=Y-.01);if(!X.length||!Ce.length)return 0;let v=ua(X.map(t=>t.nota[B]));return v>i&&v-ua(X.map(t=>t.lado[B]))>8&&v-ua(Ce.map(t=>t.nota[B]))>8?v:0}).filter(Boolean);h.
length>V&&(V=h.length,k=Math.min(...h),Z=V+" de 3, "+Math.round(k)+" dB, "+Math.round(me*1e3)+" ms")}return V||(Z="ninguno"),V>1?"bocina":"bien"}function Ke(y){let re=()=>{E(),a.oirme=!1,o()},Ee=()=>{E(),_&&(_=!1,s(G,0,.008)),
ie()},ke=()=>{E(),oe=!1,Re()?c(!0).then(Pe):Pe()},[ca,Ze,ua]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta\
 tus audífonos</b> y prueba otra vez.</p>",[["Ahora no",re],["Sí, son audífonos",()=>{a.fuga={con:Le(),db:Math.round(k)},o(),ke()}],["Probar otra vez",Ee,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",d().fase===
"graba"?"<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{re(),Be()}],["Sí, oírm\
e",ke,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(d().fase===
"lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",d().fase==="lista"?[["Cerrar",E],["Probar",Ee,"fuerte"]]:[["Entendido",E,"fuerte"]]]}[y];C(ca,Ze+(J()?'<label>Por dónde escucho<select id="cb-sal\
ida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),ua),e("salida")&&oa(e("salida"),()=>{(y!=="aire"||Gn.test(ne().t))&&Ee()})}function se(){R||(R=Le()),
_&&s(G,0,.005)}function Ue(){let y=R!==Le();if(R="",Fe(),!y){_&&s(G,1,.05);return}let re=_;_=!1,ae="",oe=!1,m(),d().fase==="lista"?a.oirme&&d().flujo&&setTimeout(()=>{!_&&a.oirme&&ie(!0)},700):re&&(l("Cambiaron tus audíf\
onos. Cuando los tengas puestos, toca «Oírme»."),oe=!0,Be())}let $e=new Float32Array(512),Ge=[],x=0,we=0,Oe=0,Qe=0,F=0,be=0,pe=0;function xe(y){if(!_){Ge.length=0;return}let re=d().crudo;re.smoothingTimeConstant=0,re.
getFloatFrequencyData($e);let Ee=8,ke=1e-12,ca=0;for(let i=8;i<420;i++)ke+=Math.pow(10,$e[i]/10),$e[i]>$e[Ee]&&(Ee=i);let Ze=10*Math.log10(ke);if(Oe){if(y-Oe>150&&(F=Math.min(F,Ze)),y-Oe<560)return;if(Oe=0,Ge.length=0,x=
-30,F>Qe-10){be=y+Math.min(9e4,4e3*Math.pow(3,pe++)),s(G,1,.05);return}_=!1,oe=!0,ae="",m(),l("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Be();return}Ge.push(Ze),Ge.length>12&&Ge.shift(),
Qe=Ge.reduce((i,V)=>i+V,0)/Ge.length;for(let i=Ee-2;i<=Ee+2;i++)ca+=Math.pow(10,$e[i]/10);x=$e[Ee]>-34&&ca>.8*ke&&Math.abs(Ee-we)<2?x+1:Math.min(x,0),we=Ee;let ua=y>be&&Ge.length===12&&Qe>-42&&Math.max(...Ge)-Math.min(...Ge)<
8;(x>=4||ua)&&(ua||(Qe=Ze),Oe=y,F=0,s(G,0,.004))}let ve=()=>Br.test(ne().t)||!!T&&(T.baseLatency||0)+(T.outputLatency||0)>.15;function r(){let y=e("oirme"),re=d();y.setAttribute("aria-checked",String(_)),y.dataset.prueba=
String(le),L(y.querySelector("b"),le?"Un momento…":_?"Te estás oyendo":"Oírme en mis audífonos"),L(y.querySelector("small"),le?re.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":_?re.mudo?re.fase===
"graba"?"Solo tú: tu voz no se graba":"Solo tú: los oyentes no te escuchan":ve()?"Sin cable te llega un poco tarde":re.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),
e("oidos-mas").hidden=!_&&g()===100,e("oido-no").hidden=!_}e("oirme").onclick=()=>ie(),e("oido-no").onclick=()=>Ke("nada"),e("voido").value=g(),e("voido").oninput=y=>{a.volOido=Number(y.target.value),o(),S&&s(S,a.volOido/
100,.03)};let P=null,U=null;return{conectar:te,leer:Se,por:Ne,oye:()=>_,sinEco:_e,alternar:ie,antes:se,cambio:Ue,vigilar:xe,pintar:r,revisar:Fe,abierto:()=>{a.oirme&&!_&&d().fase==="lista"&&ie(!0)},cerrado:()=>{_=!1,G&&s(
G,0,.008)},_:()=>{p&&!P&&(P=T.createAnalyser(),P.fftSize=2048,S.connect(P),U=new Float32Array(2048));let y=0;if(P){P.getFloatTimeDomainData(U);for(let re of U)y=Math.max(y,Math.abs(re))}return{si:_,probando:le,bocina:oe,
eco:Re(),oye:y,medida:Z,sale:ne().n,salidas:O.map(re=>re.n)}}}}function Ur(){let a=new DataView(new ArrayBuffer(160044)),o=(w,s)=>{for(let C=0;C<s.length;C++)a.setUint8(w+C,s.charCodeAt(C))};o(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,8e4*2,!0);for(let w=0;w<8e4;w++)a.setInt16(44+w*2,Math.round(66*Math.sin(2*
Math.PI*20*w/8e3)),!0);return new Blob([a.buffer],{type:"audio/wav"})}function si(e){let a=null,o=!1,w=null,s=0,C=0,E=0,l=null,m="",c=!1;function d(){a||(a=new Audio(URL.createObjectURL(Ur())),a.loop=!0,a.addEventListener(
"pause",()=>{o&&setTimeout(()=>{o&&a.paused&&a.play().catch(()=>{})},250)})),o=!0,a.play().catch(()=>{}),p()}function T(){o=!1,a&&a.pause(),S(),l=null,c=!1,m="";let Z=navigator.mediaSession;if(Z)try{Z.metadata=null,Z.playbackState=
"none",["play","pause","nexttrack"].forEach(k=>Z.setActionHandler(k,null))}catch{}}function p(){let Z=navigator.mediaSession;if(!Z||!o)return;let k=e.yo(),O=k.pausa?"Grabación en pausa":k.graba?"Estás grabando":"Estás \
al aire",g=k.pausa?"Toca para seguir":k.cancion?"Suena «"+k.cancion.t+"»":k.mudo?"Micrófono cerrado":"Tu micrófono está abierto";if(O+g!==m){m=O+g;try{Z.metadata=new MediaMetadata({title:O,artist:g,album:"Avivando e\
l Fuego Radio",artwork:[{src:k.cancion&&k.cancion.art||e.foto}]}),Z.playbackState="playing";let L=()=>{e.yo().graba?e.pausar():e.mesa().alternar(),a.play().catch(()=>{})};Z.setActionHandler("play",L),Z.setActionHandler("\
pause",L),Z.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function G(){try{let Z=URL.createObjectURL(new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),k=new Worker(Z);k.onmessage=
le,w=()=>{k.terminate(),URL.revokeObjectURL(Z)}}catch{let k=setInterval(le,200);w=()=>clearInterval(k)}}let S=()=>{w&&(w(),w=null)};function _(){let Z=c&&e.son().fondo();l={en:Date.now(),nada:0,sinVoz:0,canciones:[],fondo:Z?
Z.n:"",fondoEn:Z?Date.now():0,cedida:!1},s=0,E=Date.now(),c=!1,w||G()}function le(){let Z=Date.now(),k=e.yo();if(!l||!k.aire){S();return}e.mirar(),p();let O=Math.min(Z-E,2e3);if(E=Z,!k.mudo&&!k.voz&&(l.sinVoz+=O),!(l.cedida||
k.parado)){if(l.fondoEn&&k.habla>l.fondoEn&&(l.fondoEn=0,l.fondo="",e.son().pararFondo(5)),k.suena||k.voz){s=0,l.fondoEn&&!k.voz&&!k.abierto&&e.son().fondo()&&Z-l.fondoEn>(window.AF_RATO||18e4)&&(l.cedida=!0,e.ceder(),e.
son().pararFondo(.1));return}l.nada+=O,s=s||Z,Z-s>(e.movil?100:1500)&&Z>C&&oe(Z,k.abierto||k.otra)}}function oe(Z,k){C=Z+4e3,e.sinPrueba();let O=!k&&l.canciones.length<40&&e.mesa().seguirla();if(O){l.canciones[l.canciones.
length-1]!==O.t&&l.canciones.push(O.t),C=Z+1500;return}let g=l;e.son().acompana().then(L=>{l!==g||!L||(l.fondo=L.n,l.fondoEn=l.fondoEn||Date.now())},()=>{l===g&&!l.cedida&&e.yo().aire&&!e.yo().abierto&&(l.cedida=!0,e.ceder())})}
function ae(){S();let Z=l;if(l=null,!Z)return null;if(Z.cedida){let k=()=>{c=!!e.son().fondo(),e.retomar()};e.son().acompana().then(k,k)}else c=!!Z.fondo&&!!e.son().fondo();return Z}function R(){c&&(c=!1,e.son().pararFondo(
5))}return{sostener:d,soltar:T,rotular:p,sale:_,vuelve:ae,habla:R,_:()=>({puesto:o,suena:!!a&&!a.paused,r:l,sueltaFondo:c,dicho:m})}}var Qa=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Yt=()=>navigator.standalone===!0||!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),Hr=location.
pathname.replace(/(\/dj).*$/,"$1"),Fr="Cabina · Avivando el Fuego",li=`
        <div class="cb-app" id="cb-app" hidden><button class="cb-suave" type="button" id="cb-app-poner">${Qa?"Dejar la Cabina en mi pantalla de inicio":"Poner la Cabina como aplicación"}</button>
        <p class="cb-nota">${Qa?"Un ícono para abrirla de un toque.":"Con su ícono y su propia ventana, como los demás programas."}</p></div>`,hn=(e,a)=>{let o=document.createElement(e);return Object.assign(o,a),document.
head.appendChild(o),o},$r=e=>new Promise(a=>{let o=new Image;o.onload=()=>a(!0),o.onerror=()=>a(!1),o.src=e,setTimeout(()=>a(!1),4e3)});function ci({$:e,WEB:a,hoja:o,cerrarHoja:w,avisar:s,alAire:C}){let E=()=>{e("app").hidden=
Yt()};async function l(){let S=k=>a+"/icons/cabina/"+k,_=await $r(S("cabina-192.png")),le=(document.querySelector('link[rel="icon"][sizes="192x192"]')||{}).href;if(_&&(document.querySelectorAll('link[rel~="icon"], link[r\
el="apple-touch-icon"]').forEach(k=>k.remove()),hn("link",{rel:"icon",type:"image/png",href:S("cabina-192.png")}),hn("link",{rel:"apple-touch-icon",href:S("cabina-180.png")})),hn("meta",{name:"apple-mobile-web-app-title",
content:"Cabina"}),Qa||document.querySelector('link[rel="manifest"]'))return;let oe=(k,O,g)=>({src:k,sizes:O+"x"+O,type:"image/png",purpose:g||"any"}),ae=location.origin+Hr,R=(document.querySelector('meta[name="theme-col\
or"]')||{}).content||"#12061f",Z=_?[oe(S("cabina-192.png"),192),oe(S("cabina-512.png"),512),oe(S("cabina-holgada-512.png"),512,"maskable")]:le?[oe(le,192)]:[];Z.length&&hn("link",{rel:"manifest",href:"data:application/ma\
nifest+json,"+encodeURIComponent(JSON.stringify({id:ae,start_url:ae,scope:ae,name:Fr,short_name:"Cabina",description:"Para transmitir y grabar programas de la radio.",lang:"es",display:"standalone",background_color:R,theme_color:R,
categories:["music"],launch_handler:{client_mode:"focus-existing"},icons:Z}))})}let m={iphone:["La Cabina en tu iPhone",`<ol class="cb-lista">${/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent)?"<li>Abre esta misma página e\
n <b>Safari</b>.</li>":""}<li>Toca <b>Compartir</b> (si no lo ves, está en los tres puntos) y luego <b>Agregar a inicio</b>.</li><li>Si aparece «Abrir como app web», <b>apágalo</b>. Después toca <b>Agregar</b>.</li></ol>\
<p>Así el ícono la abre en Safari, y ahí tu voz sigue saliendo cuando pasas a otra aplicación.</p>`],edge:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca los tres puntos.</li><li>Ent\
ra en <b>Más herramientas</b> y luego en <b>Aplicaciones</b>.</li><li>Toca la opción que empieza con <b>Instalar</b>.</li></ol>'],chrome:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca\
 los tres puntos.</li><li>Entra en la opción que termina en <b>guardar y compartir</b>.</li><li>Toca la que empieza con <b>Instalar</b>.</li></ol>'],android:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba\
 a la derecha, toca los tres puntos.</li><li>Toca <b>Agregar a la pantalla principal</b> y luego <b>Instalar</b>.</li></ol>'],otro:["La Cabina como aplicación","<p>Este navegador no la deja instalar. Ábrela en Edge o en\
 Chrome y vuelve a tocar aquí.</p>"]};async function c(){let S=window.__afInstallPrompt;if(S&&!Qa){window.__afInstallPrompt=null;try{await S.prompt(),await S.userChoice}catch{}E();return}let _=navigator.userAgent,le=Qa?
"":"<p>Si ya la pusiste, ábrela con su ícono."+(/Android/.test(_)?"":" Si dice «Abrir en…» en vez de «Instalar», es por la aplicación de la radio: quítala, pon la Cabina y vuelve a ponerla.")+"</p>",[oe,ae]=m[Qa?
"iphone":/Android/.test(_)?"android":/Edg\//.test(_)?"edge":/Chrome\//.test(_)?"chrome":"otro"];o(oe,ae+(ae.includes("<ol")?le:""),[["Entendido",w,"fuerte"]])}window.addEventListener("appinstalled",()=>{E(),s("La Cabina \
ya está en tu equipo. Ábrela con su ícono.")});let d=0,T="Ya estás al aire",p=()=>Date.now()-d<15e3,G=()=>o(T,"<p>La Cabina está abierta y transmitiendo en otra ventana. Vuelve a esa para seguir.</p>",[["Entendido",
w,"fuerte"]]);if(window.BroadcastChannel){let S=new BroadcastChannel("af:cabina"),_=!1;S.onmessage=le=>{if(le.data==="quien")C()&&S.postMessage("yo");else if(le.data==="yo"){let oe=!p();d=Date.now(),oe&&!C()&&G()}else le.
data==="ya"&&(d=0,!e("hoja").hidden&&e("hoja-t").textContent===T&&w())},S.postMessage("quien"),setInterval(()=>{let le=C();(le||_)&&S.postMessage(le?"yo":"ya"),_=le},3e3)}return e("app-poner").onclick=c,E(),l(),{enOtra:p,
avisarOtra:G}}var ui={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},Qn=["guion","mensajes","reportes"],Wn=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${ui[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,di=()=>Wn("guion","Abriendo tu guion…"),fi=()=>Wn("mensajes","Abr\
iendo los mensajes…"),pi=()=>Wn("reportes","Abriendo tus reportes…");function mi(e){let{$:a}=e,o={guion:null,mensajes:null,reportes:null},w=!1,s=!1,C=0,E=0,l=0,m="",c=0,d={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function T(O){let g=o[O];if(g&&!g.fallo)return;let L=a("p-"+O),te=L.querySelector(".cb-marco-dice");g&&g.f.remove();let Se=document.createElement("iframe"),ne=o[O]={f:Se,hola:!1,fallo:!1,t:0};Se.title=ui[O],
Se.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",Se.src=e.web+"/cabina/"+O+"?incrustado=cabina",te.hidden=!1,te.firstChild.textContent="Abriendo "+d[O]+"…",te.lastChild.hidden=!0;let J=()=>{ne.hola||
o[O]!==ne||(ne.fallo=!0,te.hidden=!1,te.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+d[O]+".",te.lastChild.hidden=!1)};ne.t=setTimeout(()=>{ne.cargo||J()},15e3),Se.onload=
()=>{fetch(Se.src,{mode:"no-cors",credentials:"omit"}).then(()=>{ne.cargo=!0,ne.fallo=!1,te.hidden=!0,O==="mensajes"&&setTimeout(()=>{o[O]===ne&&!ne.hola&&(ne.sinHola=!0,oe())},2500)},()=>{clearTimeout(ne.t),J()})},L.append(
Se)}function p(O,g){T(O);let L=o[O];L.hola=L.cargo=!1,L.f.src=e.web+"/cabina/"+O+g+"?incrustado=cabina"}let G=(O,g)=>{let L=o[O];if(L&&(L.hola||g.tipo==="guarda"))try{L.f.contentWindow.postMessage(Object.assign({af:"cabi\
na"},g),e.web)}catch{}};window.addEventListener("message",O=>{if(O.origin!==e.web||!O.data)return;let g=O.data.af,L=o[g];if(!L||O.source!==L.f.contentWindow)return;let te=O.data;if(te.tipo==="hola")L.hola=!0,L.fallo=!1,clearTimeout(
L.t),a("p-"+g).querySelector(".cb-marco-dice").hidden=!0,G(g,{tipo:"hola"}),G(g,ae()),G(g,{tipo:"visible",si:e.seVe(g)}),g==="mensajes"&&oe();else if(g==="mensajes"&&te.tipo==="guardado"){let Se=S.get(te.id);if(!Se)return;
S.delete(te.id),clearTimeout(Se.t),te.ok?Se.si(te.datos):Se.no({motivo:te.motivo||"no"})}else g==="reportes"&&te.tipo==="pide"?e.trae(String(te.que||""),te.datos||{}).then(Se=>G(g,{tipo:"trae",id:te.id,ok:!0,datos:Se}),Se=>G(
g,{tipo:"trae",id:te.id,ok:!1,motivo:Se&&Se.cerrada?"cerrada":Se&&Se.motivo||(navigator.onLine===!1?"red":"no")})):g==="guion"&&te.tipo==="voz"?(w=!!te.quiero,w&&G(g,{tipo:"voz",hablando:s})):g==="guion"&&te.tipo==="pant\
alla"?e.pantalla(!!te.completa):g==="mensajes"&&te.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(te.cuantos)||0))):g==="mensajes"&&te.tipo==="ir"&&te.parte==="guion"&&(T("guion"),e.ver("guion"))}),Qn.forEach(
O=>{a("p-"+O).querySelector("[data-otra-vez]").onclick=()=>T(O)});let S=new Map,_=0;function le(O,g,L){return T("mensajes"),new Promise((te,Se)=>{let ne=++_,J={si:te,no:Se,que:O,datos:g,ida:!1};S.set(ne,J),oe(),J.t=setTimeout(
()=>{S.delete(ne);let Le=o.mensajes;Se({motivo:Le&&Le.cargo&&!Le.hola?"sesion":"red"})},L||25e3)})}function oe(){let O=o.mensajes;O&&(O.hola||O.sinHola)&&S.forEach((g,L)=>{g.ida||(g.ida=!0,G("mensajes",{tipo:"guarda",id:L,
que:g.que,datos:g.datos}))})}let ae=()=>Object.assign({tipo:"estado"},e.yo());function R(){if(!o.guion&&!o.mensajes&&!o.reportes)return;let O=e.yo(),g=[O.alAire,O.desde,O.microfono,O.cancion].join("|"),L=Date.now();if(g===
m&&!(O.cancion&&L-c>5e3))return;m=g,c=L;let te=ae();Qn.forEach(Se=>G(Se,te))}function Z(O){if(!w)return;let g=Date.now();O?(C=C||g,E=g):s||(C=0);let L=s;!s&&C&&g-C>=150?s=!0:s&&g-E>=700&&(s=!1,C=0),(s!==L||s&&g-l>1e3)&&(l=
g,G("guion",{tipo:"voz",hablando:s}))}function k(O){for(let g of Qn){let L=O.includes(g),te=a("p-"+g);L&&T(g),te.dataset.si!==String(L)&&(te.dataset.si=String(L),te.setAttribute("aria-hidden",String(!L)),G(g,{tipo:"visib\
le",si:L}))}}return{abrir:T,irA:p,mostrar:k,estado:R,voz:Z,correo:le,sesion:()=>{let O=o.mensajes;return!!(O&&O.hola)},_:()=>({guion:!!o.guion,mensajes:!!o.mensajes,reportes:!!(o.reportes&&o.reportes.hola),cartas:S.size,
holaG:!!(o.guion&&o.guion.hola),holaM:!!(o.mensajes&&o.mensajes.hola),habla:s,quiereVoz:w})}}function bi(){let e=[],a=!1,o=0,w=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(s){e.push(s),w()},cerrar(s){let C=e.lastIndexOf(s);C<0||(e.splice(C,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let E=!1;try{E=history.state&&history.state.af}catch{}E&&(o++,setTimeout(()=>{o=0},700),history.back())},0))},atras(){if(o)return o--,!0;if(!e.length)return a=!1,!1;a=!1;let s=e.pop();return s()===!1&&e.push(s),e.length&&
w(),!0},hay:()=>e.length}}var gn={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},it=(e,a)=>e==="ogg"?.02:gn[e].cuadro/a;async function Zn(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(gi(a,e))).supported)return a}catch{}return null}var gi=(e,a)=>({codec:gn[e].codec,sampleRate:a,numberOfChannels:2,bitrate:gn[e].
kbps*1e3});function Yn(e,a,o,w){let s=0,C=new AudioEncoder({error:w,output:(E,l)=>{let m=l&&l.decoderConfig&&l.decoderConfig.description,c=new Uint8Array(E.byteLength);E.copyTo(c),o(c,m?new Uint8Array(m.buffer?m.buffer.slice(
m.byteOffset,m.byteOffset+m.byteLength):m.slice(0)):null)}});return C.configure(gi(e,a)),{poner(E){let l=E.length/2,m=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:l,timestamp:Math.round(
s/a*1e6),data:E});s+=l,C.encode(m),m.close()},cola:()=>C.encodeQueueSize,turno:()=>new Promise(E=>{C.addEventListener("dequeue",E,{once:!0}),setTimeout(E,400)}),acabar:()=>C.flush().then(()=>{try{C.close()}catch{}}),cerrar:()=>{
try{C.close()}catch{}}}}function hi(e){let a=Math.tan(Math.PI*1681.974450955533/e),o=.7071752369554196,w=Math.pow(10,3.999843853973347/20),s=Math.pow(w,.4996667741545416),C=1+a/o+a*a,E=[(w+s*a/o+a*a)/C,2*(a*a-w)/C,(w-s*a/
o+a*a)/C,2*(a*a-1)/C,(1-a/o+a*a)/C];a=Math.tan(Math.PI*38.13547087602444/e);let l=.5003270373238773,m=1+a/l+a*a,c=[1,-2,1,2*(a*a-1)/m,(1-a/l+a*a)/m],d=new Float64Array(4);return T=>{let p=E[0]*T+d[0];return d[0]=E[1]*T-E[3]*
p+d[1],d[1]=E[2]*T-E[4]*p,T=p,p=c[0]*T+d[2],d[2]=c[1]*T-c[3]*p+d[3],d[3]=c[2]*T-c[4]*p,p}}function Xn(e,a){let o=hi(a),w=hi(a),s=it(e,a)*a,C=0,E=0,l=0,m=s,c=0,d={pico:[],fuerza:[],ahora:0,poner(T){let p=T.length/2;for(let G=0;G<
p;G++){let S=T[G],_=T[p+G],le=Math.max(S<0?-S:S,_<0?-_:_);le>C&&(C=le);let oe=o(S),ae=w(_);E+=oe*oe+ae*ae,l++,c++,c>=m&&(d.pico.push(Gr(C)),d.fuerza.push(E/l),d.ahora=C,C=E=l=0,m+=s)}}};return d}var Gr=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),Kn=e=>e?(e-255)/3:-90;function eo(e,a,o=0,w=e.length){let s=Math.max(1,Math.round(.4/a)),C=Math.max(1,Math.round(.1/a)),E=[],l=p=>-.691+10*Math.log10(p||1e-12);if(w-o<s){
let p=0;for(let G=o;G<w;G++)p+=e[G];return l(p/Math.max(1,w-o))}for(let p=o;p+s<=w;p+=C){let G=0;for(let S=0;S<s;S++)G+=e[p+S];E.push(G/s)}let m=p=>p.reduce((G,S)=>G+S,0)/p.length,c=E.filter(p=>l(p)>-70);if(!c.length)return-90;
let d=l(m(c))-10,T=c.filter(p=>l(p)>d);return l(m(T.length?T:c))}function yi(e,a){let o=0;for(let l of e)l>o&&(o=l);if(Kn(o)<-50)return[0,e.length];let w=Math.max(117,o-114),s=l=>e[l]>w&&(e[l+1]>w||e[l-1]>w),C=0,E=e.length-
1;for(;C<E&&!s(C);)C++;for(;E>C&&!s(E);)E--;return[Math.max(0,C-Math.round(.12/a)),Math.min(e.length,E+1+Math.round(.35/a))]}function Qr(e,a){let o=Math.round(e*.005),w=1-Math.exp(-1/(e*.12)),s=new Float32Array(o),C=new Float32Array(
o),E=new Float32Array(o).fill(1),l=new Float32Array(o).fill(1),m=0,c=o,d=1,T=1,p=-1,G=0;return(S,_,le,oe,ae,R)=>{for(let Z=0;Z<le;Z++){let k=Math.max(Math.abs(S[Z]),Math.abs(_[Z])),O=k>a?a/k:1;if(l[m]=O,O<=T)T=O,p=G+o;else if(G>=
p){T=1;for(let L=0;L<o;L++)l[L]<T&&(T=l[L]);p=T<1?G+1:G+o}d=T<d?T:d+(T-d)*w,c+=d-E[m],E[m]=d;let g=c/o;oe[R+Z]=s[m]*g,ae[R+Z]=C[m]*g,s[m]=S[Z],C[m]=_[Z],m=(m+1)%o,G++}}}async function wi({f:e,hz:a,desc:o,tramos:w,gana:s,
cuadros:C,alir:E,sigue:l}){e==="ogg"&&(a=48e3);let m=Math.round(it(e,a)*a),c=it(e,a)*1e6,d=Math.round(a*.005),T=Math.round(a*.008),p=Qr(a,.89),G={datos:[],tam:[],desc:o},S=[],_=0,le=0,oe=[],ae=null,R=0,Z=d,k=0,O=0,g=0;for(let[
J,Le]of w){let Fe=Math.min(J,2);S.push({d:(_+Fe)*m,h:(_+Fe+Le-J)*m}),_+=Fe+Le-J,le+=(Le-J)*m}let L=J=>{ae=ae||J},te=Yn(e,a,(J,Le)=>{G.tam.push(J.length),oe.push(J),Le&&(G.desc=Le),e==="m4a"&&oe.length>1500&&(G.datos.push(
new Blob(oe)),oe=[])},L),Se=(J,Le,Fe)=>{let Ne=new Float32Array(Fe),oa=new Float32Array(Fe);p(J,Le,Fe,Ne,oa,0);let Re=Math.min(Z,Fe),_e=Math.min(Fe-Re,le-R);if(Z-=Re,_e<=0)return;let Be=new Float32Array(_e*2);Be.set(Ne.subarray(
Re,Re+_e)),Be.set(oa.subarray(Re,Re+_e),_e),R+=_e,te.poner(Be)},ne=new AudioDecoder({error:L,output:J=>{try{let Le=J.numberOfFrames,Fe=Math.round(J.timestamp*a/1e6),Ne=new Float32Array(Le),oa=new Float32Array(Le);for(J.copyTo(
Ne,{planeIndex:0,format:"f32-planar"}),J.copyTo(oa,{planeIndex:J.numberOfChannels>1?1:0,format:"f32-planar"});k<S.length&&S[k].h<=Fe;)k++;for(let Re=k;Re<S.length&&S[Re].d<Fe+Le;Re++){let _e=S[Re],Be=Math.max(0,_e.d-Fe),
ie=Math.min(Le,_e.h-Fe),Pe=_e.h-_e.d;if(!(ie<=Be)){for(let Ae=Be;Ae<ie;Ae++){let sa=Fe+Ae-_e.d,Ke=sa<T||Pe-sa<=T?Math.min(1,(sa+1)/T,(Pe-sa)/T)*s:s;Ne[Ae]*=Ke,oa[Ae]*=Ke}Se(Ne.subarray(Be,ie),oa.subarray(Be,ie),ie-Be)}}}catch(Le){
L(Le)}finally{J.close()}}});ne.configure({codec:gn[e].codec,sampleRate:a,numberOfChannels:2,...o?{description:o}:{}});for(let[J,Le]of w)for await(let Fe of C(J-Math.min(J,2),Le)){if(ae||l&&!l())break;for(ne.decode(new EncodedAudioChunk(
{type:"key",timestamp:Math.round(g*c),duration:Math.round(c),data:Fe})),g++,ne.decodeQueueSize>40&&await new Promise(Ne=>{ne.addEventListener("dequeue",Ne,{once:!0}),setTimeout(Ne,400)});te.cola()>40&&!ae;)await te.turno();
E&&performance.now()-O>120&&(O=performance.now(),E(g/_),await new Promise(Ne=>setTimeout(Ne)))}if(!ae)try{await ne.flush()}catch(J){L(J)}try{ne.close()}catch{}if(ae||l&&!l())throw te.cerrar(),ae||new Error("parado");for(;R<
le;)Se(new Float32Array(1024),new Float32Array(1024),1024);if(await te.acabar(),ae)throw ae;return G.datos=G.datos.concat(oe),G}var ut=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),Ei=e=>new TextEncoder().encode(e),ct=(...e)=>Uint8Array.
from(e),It=(...e)=>{let a=new Uint8Array(e.length*2),o=new DataView(a.buffer);return e.forEach((w,s)=>o.setUint16(s*2,w)),a},Ma=(...e)=>Jn(e),Jn=e=>{let a=new Uint8Array(e.length*4),o=new DataView(a.buffer);for(let w=0;w<
e.length;w++)o.setUint32(w*4,e[w]);return a},wt=(...e)=>{let a=new Uint8Array(e.reduce((w,s)=>w+s.length,0)),o=0;for(let w of e)a.set(w,o),o+=w.length;return a},Sa=(e,...a)=>{let o=wt(...a);return wt(Ma(o.length+8),ut(e),
o)},vi=[65536,0,0,0,65536,0,0,0,1073741824],vn=48;function ao({hz:e,desc:a,tam:o,partes:w,d:s={}}){let C=o.length,E=C*1024/e,l=Math.round(E*1e3),m=o.reduce((Z,k)=>Z+k,0),c=Math.round(m*8/Math.max(E,.1)),d=(Z,k)=>wt(ct(Z,
128,128,128,k.length),k),T=Sa("esds",Ma(0),d(3,wt(It(1),ct(0),d(4,wt(ct(64,21,0,0,0),Ma(Math.round(c*1.3),c),d(5,a))),d(6,ct(2))))),p=Math.ceil(C/vn),G=C%vn,S=[];p-(G?1:0)>0&&S.push(1,vn,1),G&&S.push(p,G,1);let _=(Z,k)=>k?
Sa(Z,Sa("data",Ma(1,0),Ei(k))):ct(),le=Sa("udta",Sa("meta",Ma(0),Sa("hdlr",Ma(0,0),ut("mdirappl"),Ma(0,0),ct(0)),Sa("ilst",_("©nam",s.titulo),_("©ART",s.artista),_("©alb",s.album),_("©day",s.fecha)))),oe=Z=>{let k=new Array(
p),O=Z;for(let g=0,L=0;g<p;g++){k[g]=O;for(let te=0;te<vn&&L<C;te++)O+=o[L++]}return Sa("moov",Sa("mvhd",Ma(0,0,0,1e3,l,65536),It(256,0),Ma(0,0,...vi,0,0,0,0,0,0,2)),Sa("trak",Sa("tkhd",Ma(7,0,0,1,0,l,0,0),It(0,0,256,0),
Ma(...vi,0,0)),Sa("mdia",Sa("mdhd",Ma(0,0,0,e,C*1024),It(21956,0)),Sa("hdlr",Ma(0,0),ut("soun"),Ma(0,0,0),ut("Sonido\0")),Sa("minf",Sa("smhd",Ma(0,0)),Sa("dinf",Sa("dref",Ma(0,1),Sa("url ",Ma(1)))),Sa("stbl",Sa("stsd",Ma(
0,1),Sa("mp4a",ct(0,0,0,0,0,0),It(1),Ma(0,0),It(2,16,0,0),Ma(e*65536),T)),Sa("stts",Ma(0,1,C,1024)),Sa("stsc",Ma(0,S.length/3,...S)),Sa("stsz",Ma(0,0,C),Jn(o)),Sa("stco",Ma(0,p),Jn(k)))))),le)},ae=Sa("ftyp",ut("M4A "),Ma(
0),ut("M4A mp42isom")),R=ae.length+oe(0).length+8;return new Blob([ae,oe(R),Ma(m+8),ut("mdat"),...w],{type:"audio/mp4"})}var Wr=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let o=a<<24;for(let w=0;w<8;w++)o=o&
2147483648?o<<1^79764919:o<<1;e[a]=o>>>0}return e})();function to({hz:e,desc:a,cuadros:o,d:w={}}){let s=(Date.now()&2147483647)>>>0,C=[],E=0,l=(_,le,oe)=>{let ae=[];for(let g of oe){let L=g.length;for(;L>=255;)ae.push(255),
L-=255;ae.push(L)}let R=new Uint8Array(27+ae.length+oe.reduce((g,L)=>g+L.length,0)),Z=new DataView(R.buffer);R.set(ut("OggS")),R[5]=_,Z.setUint32(6,le>>>0,!0),Z.setUint32(10,Math.floor(le/4294967296),!0),Z.setUint32(14,s,
!0),Z.setUint32(18,E++,!0),R[26]=ae.length,R.set(ae,27);let k=27+ae.length;for(let g of oe)R.set(g,k),k+=g.length;let O=0;for(let g=0;g<R.length;g++)O=(O<<8^Wr[(O>>>24^R[g])&255])>>>0;Z.setUint32(22,O,!0),C.push(R)},m=_=>ct(
_&255,_>>8&255,_>>16&255,_>>24&255),c=a&&a.length>=19?a[10]|a[11]<<8:312,d=_=>{let le=Ei(_);return wt(m(le.length),le)},T=[["TITLE",w.titulo],["ARTIST",w.artista],["ALBUM",w.album],["DATE",w.fecha]].filter(_=>_[1]).map(_=>d(
_[0]+"="+_[1]));l(2,0,[wt(ut("OpusHead"),ct(1,2,c&255,c>>8),m(e),ct(0,0,0))]),l(0,0,[wt(ut("OpusTags"),d("Cabina"),m(T.length),...T)]);let p=[],G=0,S=0;return o.forEach((_,le)=>{let oe=Math.floor(_.length/255)+1;(G+oe>250||
p.length>=50)&&(l(0,S*960,p),p=[],G=0),p.push(_),G+=oe,S++,le===o.length-1&&l(4,S*960,p)}),new Blob(C,{type:"audio/ogg"})}var Jr=3,Si=90,Zr=3*3600,Yr=-14,Xr=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,Ti=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,Mi=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,Ci='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',ki=e=>`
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
  </div></div>`;function Kr(){let e={piezas:new Map,trozos:new Map},a=null,o=!1,w=()=>a||(a=new Promise((E,l)=>{let m=indexedDB.open("af-grabaciones",1);m.onerror=()=>l(m.error),m.onblocked=()=>l(new Error("ocupada")),m.
onupgradeneeded=()=>{m.result.createObjectStore("piezas",{keyPath:"id"}),m.result.createObjectStore("trozos",{keyPath:["id","k"]})},m.onsuccess=()=>{let c=m.result;c.onclose=()=>{a=null},c.onversionchange=()=>{c.close(),
a=null},E(c)}}).catch(E=>{throw a=null,E})),s=async(E,l,m)=>{let c=await w();return new Promise((d,T)=>{let p=c.transaction(E,l),G=m(p);p.oncomplete=()=>d(G&&G.result),p.onabort=p.onerror=()=>T(p.error||new Error("no se \
guardó"))})},C=E=>IDBKeyRange.bound([E,0],[E,1e9]);return{sinDisco:()=>o,pieza:E=>(o?Promise.resolve(e.piezas.set(E.id,E)):s(["piezas"],"readwrite",l=>l.objectStore("piezas").put(E))).catch(l=>{throw o=!0,e.piezas.set(E.
id,E),l}),trozo:(E,l)=>o?(e.trozos.set(E.id+":"+E.k,E),Promise.resolve()):s(["piezas","trozos"],"readwrite",m=>(m.objectStore("trozos").put(E),m.objectStore("piezas").put(l))),enMemoria(E){e.trozos.set(E.id+":"+E.k,E)},async piezas(){
let E=[];try{E=await s(["piezas"],"readonly",l=>l.objectStore("piezas").getAll())}catch{}return E.filter(l=>!e.piezas.has(l.id)).concat([...e.piezas.values()])},async trozos(E){let l=[];try{l=await s(["trozos"],"readonly",
c=>c.objectStore("trozos").getAll(C(E)))}catch{}let m=[...e.trozos.values()].filter(c=>c.id===E&&!l.some(d=>d.k===c.k));return l.concat(m).sort((c,d)=>c.k-d.k)},async borrar(E){e.piezas.delete(E),[...e.trozos.keys()].forEach(
l=>{l.indexOf(E+":")===0&&e.trozos.delete(l)});try{await s(["piezas","trozos"],"readwrite",l=>(l.objectStore("trozos").delete(C(E)),l.objectStore("piezas").delete(E)))}catch{}}}}var Xt=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),o=Math.floor(e/60)%60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},Kt=e=>e.reduce((a,[o,w])=>a+w-o,0);function no(e,a,o){let w=[],s=0;for(let[C,E]of e){let l=Math.max(a-s,0),
m=Math.min(o-s,E-C);m>l&&w.push([C+l,C+m]),s+=E-C}return w}var Ai=e=>e.reduce((a,[o,w])=>{let s=a[a.length-1];return w>o&&(s&&s[1]===o?s[1]=w:a.push([o,w])),a},[]);function ji(e){let{$:a,I:o,O:w,recordar:s}=e,C=Kr(),E=(i,V)=>{
i.textContent!==V&&(i.textContent=V)},l=null,m="vivo",c=null,d=[],T=new WeakSet,p=!1;async function G(){if(!(p||l)){p=!0;try{await S()}finally{p=!1}}}async function S(){e.faltar("");let i=await _();if(!i)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let V=e.yo();if(!V.flujo&&!V.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?le(i):e.esperarVoz(
()=>le(i))}async function _(){let i=e.motor(),V=await Zn(i.sampleRate);if(V)return{ctx:i,f:V,hz:i.sampleRate};let me=await Zn(48e3);if(!me)return null;try{return c=c||new AudioContext({sampleRate:48e3}),{ctx:c,f:me,hz:48e3,
puente:!0}}catch{return null}}function le(i){let V=3,me=0;e.mesa().cerrar();let h=()=>{clearTimeout(me),e.pronto(!1),e.cerrarHoja()},z=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cu\
enta">3</p><p>Esto <b>no sale al aire</b>. '+(z?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(z?[["Abri\
r mi micrófono",()=>{h(),e.habla(),G()}]]:[]).concat([["Todavía no",h]]));let B=()=>{if(a("hoja").hidden){e.pronto(!1);return}let Y=a("cuenta");Y&&(Y.textContent=V),V-- >0?me=setTimeout(B,1e3):(h(),oe(i))};B()}async function oe({
ctx:i,f:V,hz:me,puente:h}){let z=new Date;e.faltar(""),e.motor(),h&&i.resume().catch(()=>{});try{if(!T.has(i)){let Y=URL.createObjectURL(new Blob([Xr],{type:"text/javascript"}));await i.audioWorklet.addModule(Y),URL.revokeObjectURL(
Y),T.add(i)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let B=l={p:{id:"g"+z.getTime().toString(36),creada:z.getTime(),late:Date.now(),estado:"graba",
f:V,hz:me,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};B.mide=Xn(V,me),B.cada=Math.round(Jr/it(V,me)),R(B),B.nodo=
new AudioWorkletNode(i,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),B.nodo.port.onmessage=Y=>{if(Y.data==="fin"){B.fin&&B.fin();return}if(!B.
cerrado){B.mide.poner(Y.data);try{B.com.poner(Y.data)}catch(X){Z(B,X)}}},B.nada=i.createGain(),B.nada.gain.value=0,B.de=h?i.createMediaStreamSource(e.chorro()):e.nodo(),B.de.connect(B.nodo),B.nodo.connect(B.nada),B.nada.
connect(i.destination),e.fase("graba"),B.nodo.port.postMessage(1),e.atras.abrir(ae),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),C.pieza(B.p).catch(()=>k(B)),e.despierta(),e.pintar()}
let ae=()=>(J(),!1),R=i=>{i.com=Yn(i.p.f,i.p.hz,(V,me)=>{me&&!i.p.desc&&(i.p.desc=me),i.tam.push(V.length),i.buf.push(V),i.buf.length>=i.cada&&O(i)},V=>Z(i,V))};function Z(i,V){i.mal||l!==i||(i.mal=String(V&&V.message||V),
L().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function k(i){i.avisado||(i.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigue, \
pero no cierres la página hasta guardarla en la radio."))}function O(i){let V=i.buf.length;if(!V)return i.cola;for(;i.mide.pico.length<i.van+V;)i.mide.pico.push(0),i.mide.fuerza.push(0);let me=i.van,h={id:i.p.id,k:i.k++,
d:me,b:new Blob(i.buf),tam:Uint16Array.from(i.tam.slice(me,me+V)),pico:Uint8Array.from(i.mide.pico.slice(me,me+V)),fuerza:Float32Array.from(i.mide.fuerza.slice(me,me+V))};i.buf=[],i.van+=V,i.p.n=i.van,i.p.late=Date.now(),
i.lista||(i.p.tramos[i.p.tramos.length-1][1]=i.van);let z=Object.assign({},i.p,{tramos:i.p.tramos.map(B=>B.slice())});return i.cola=i.cola.then(()=>C.trozo(h,z)).catch(()=>{C.enMemoria(h),k(i)}),i.cola}let g=()=>{if(!l)return 0;
let i=l.p.tramos,V=l.pausa?0:l.mide.pico.length-i[i.length-1][1];return(Kt(i)+Math.max(0,V))*it(l.p.f,l.p.hz)};async function L(){let i=l;if(i){if(i.pausa){for(;l===i&&!i.lista;)await new Promise(V=>setTimeout(V,40));return}
i.pausa=!0,i.cancion=!!e.mesa().cancion(),i.cancion&&e.mesa().alternar(),e.pintar(),Ze(),await new Promise(V=>{i.fin=V,i.nodo.port.postMessage(0),setTimeout(V,400)}),i.fin=null,i.cerrado=!0;try{await i.com.acabar()}catch{}
i.mide.pico.length=i.mide.fuerza.length=Math.min(i.mide.pico.length,i.tam.length),O(i),i.p.tramos[i.p.tramos.length-1][1]=i.van,i.p.tramos=Ai(i.p.tramos),i.p.tramos.length||(i.p.tramos=[[0,0]]),i.quitado=[],await i.cola,
i.lista=!0,Ze(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}async function te(){let i=l;if(!i||!i.pausa||!i.lista)return;_e(),e.faltar("");let V=e.yo();if(!V.mudo&&(!V.flujo||Date.now()-
V.conSenal>1500)&&!await e.abrirMic(!0))return l!==i?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(l!==i)return;let me=i.tam.
length,h=i.mide=Xn(i.p.f,i.p.hz);h.pico=new Array(me).fill(0),h.fuerza=new Array(me).fill(0),R(i),i.p.tramos.push([me,me]),i.pausa=i.lista=i.cerrado=!1,i.mal="",i.quitado=[],e.motor(),i.nodo.port.postMessage(1),i.cancion&&
!e.mesa().cancion()&&e.mesa().alternar(),i.cancion=!1,e.despierta(),e.pintar(),Ze()}function Se(i){let V=l;if(!V||!V.lista)return;_e();let me=Math.round(i/it(V.p.f,V.p.hz)),h=V.p.tramos,z=Kt(h);V.quitado.push(h),V.p.tramos=
no(h,0,Math.max(0,z-me)),V.p.tramos.length||(V.p.tramos=[[0,0]]),C.pieza(Object.assign({},V.p)).catch(()=>{}),Ze(),e.pintar()}function ne(){let i=l;!i||!i.quitado.length||(_e(),i.p.tramos=i.quitado.pop(),C.pieza(Object.assign(
{},i.p)).catch(()=>{}),Ze(),e.pintar())}async function J(){let i=l;if(!i||(await L(),l!==i))return;let V=g();if(V>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${Xt(V)}</b>. Ya está guardada en este equipo.</p>`,
[["Seguir grabando",()=>{e.cerrarHoja(),te()}],["Sí, terminar",()=>{e.cerrarHoja(),Le(i)},"fuerte"]]);return}Le(i)}async function Le(i){_e(),l=null,e.atras.cerrar(ae);try{i.de.disconnect(i.nodo),i.nodo.disconnect(),i.nada.
disconnect()}catch{}i.com.cerrar();let V=Kt(i.p.tramos)*it(i.p.f,i.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),Ze(),V<.5){await C.borrar(i.p.id),e.contarle("No quedó nada grabado.");
return}i.p.estado="lista",i.p.tipo=V<=Si?"jingle":"programa",await C.pieza(i.p).catch(()=>{}),await ke(),Qe(i.p)}function Fe(){!l||l.pausa||e.sigueFuera()||(l.sola=!0,L())}function Ne(){!l||!l.sola||(l.sola=!1,e.contarle(
l.corto?"Otra aplicación usó el sonido y la grabación quedó en pausa. Lo que dijiste después no se grabó: toca «Seguir grabando».":"La grabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando\
».",!0),l.corto=!1)}function oa(){!l||l.pausa||(l.sola=l.corto=document.hidden,L(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo y toca «Seguir grabando»."))}
let Re=null;function _e(){let i=Re;if(i){Re=null,clearInterval(i.t),i.a.pause();try{i.g.disconnect(),i.l.disconnect()}catch{}URL.revokeObjectURL(i.u),Ze()}}function Be(i,V,me,h,z){_e();let B=e.motor(),Y=new Audio(URL.createObjectURL(
i)),X=B.createGain(),Ce=B.createDynamicsCompressor();Ce.threshold.value=-2,Ce.knee.value=0,Ce.ratio.value=20,Ce.attack.value=.002,Ce.release.value=.1,X.gain.value=Math.pow(10,(h||0)/20),B.createMediaElementSource(Y).connect(
X),X.connect(Ce),Ce.connect(e.casa());let v=Re={a:Y,g:X,l:Ce,u:Y.src,t:0},t=()=>{Re===v&&(_e(),z&&z(null))};return Y.onended=Y.onerror=t,Y.onloadedmetadata=()=>{V>0&&(Y.currentTime=V)},v.t=setInterval(()=>{Re===v&&(Y.currentTime>=
me-.02&&Y.currentTime>V?t():z&&z(Y.currentTime))},40),Y.play().catch(t),Ze(),v}async function ie(i){let V=await C.trozos(i.id);if(!V.length&&i.n>0&&(await new Promise(j=>setTimeout(j,400)),V=await C.trozos(i.id),!V.length))
throw new Error("no se pudo leer");let me=[],h=[],z=[],B=[];for(let j of V){B.push(me.length);for(let I=0;I<j.tam.length;I++)me.push(j.tam[I]),h.push(j.pico[I]),z.push(j.fuerza[I])}let Y=Ai(i.tramos.map(([j,I])=>[Math.min(
j,me.length),Math.min(I,me.length)]));!Y.length&&me.length&&(Y=i.tramos=[[0,me.length]]);let X=j=>[].concat(...Y.map(([I,ce])=>j.slice(I,ce))),Ce=-1,v=null,t=null;async function*f(j,I){let ce=Math.max(0,B.findIndex(($,H)=>j<
(H+1<B.length?B[H+1]:me.length)));for(let $=j;$<I;$++){for(;ce+1<B.length&&$>=B[ce+1];)ce++;if(Ce!==ce){v=new Uint8Array(await V[ce].b.arrayBuffer()),t=[0];for(let K of V[ce].tam)t.push(t[t.length-1]+K);Ce=ce}let H=$-B[ce];
yield v.subarray(t[H],t[H+1])}}function A(j){let I=[];for(let[ce,$]of j)V.forEach((H,K)=>{let de=Math.max(ce,B[K]),Te=Math.min($,B[K]+H.tam.length);if(Te<=de)return;let fe=0,ue=0;for(let Ye=0;Ye<Te-B[K];Ye++)Ye<de-B[K]&&
(fe+=H.tam[Ye]),ue+=H.tam[Ye];I.push(H.b.slice(fe,ue))});return I}return{p:i,tam:me,tramos:Y,pico:X(h),fuerza:X(z),cuadros:f,partes:A,seg:it(i.f,i.hz)}}let Pe=i=>({titulo:i.titulo||Ke(i),artista:i.tipo==="programa"&&w.habla||
"Avivando el Fuego Radio",album:i.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(i.creada-new Date(i.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function Ae(i,V,me){let{f:h,hz:z,desc:B}=i.p;if(h===
"m4a")return ao({hz:z,desc:B,tam:[].concat(...V.map(([X,Ce])=>i.tam.slice(X,Ce))),partes:i.partes(V),d:me});let Y=[];for(let[X,Ce]of V)for await(let v of i.cuadros(X,Ce))Y.push(v.slice());return to({hz:z,desc:B,cuadros:Y,
d:me})}async function sa(i,V,me,h,z){let B=no(i.tramos,V,me),Y=Pe(i.p),{f:X,hz:Ce,desc:v}=i.p;if(Math.abs(h)<1.2)return Ae(i,B,Y);let t=await wi({f:X,hz:Ce,desc:v,tramos:B,gana:Math.pow(10,h/20),cuadros:i.cuadros,alir:z});
return X==="m4a"?ao({hz:Ce,desc:t.desc||v,tam:t.tam,partes:t.datos,d:Y}):to({hz:Ce,desc:t.desc||v,cuadros:t.datos,d:Y})}let Ke=i=>{let V=new Date(i.creada),me=V.toLocaleDateString("es-US",{day:"numeric",month:"long"});return i.
tipo==="jingle"?"Jingle del "+me+", "+V.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):w.titulo&&w.titulo.trim()||"Programa del "+me},se=null,Ue=0,$e=0,Ge=0,x=new Map,we=null,Oe=0;a(
"ficha").addEventListener("click",i=>{Date.now()-Oe<450&&(Oe=Date.now(),i.stopPropagation(),i.preventDefault())},!0);async function Qe(i){i.tipo||(i.tipo=Kt(i.tramos)*it(i.f,i.hz)<=Si?"jingle":"programa");let V;try{V=await ie(
i)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(se=V,we=null,!se.pico.length){se=null,e.contarle("Esa grabación está vacía."),
await C.borrar(i.id),ke();return}i.silencio==null&&(i.silencio=!0),i.pareja==null&&(i.pareja=!0),i.mano==null&&(i.mano=!0),Ge=0,i.corte?[Ue,$e]=i.corte:F(),a("f-nombre").value=i.titulo||Ke(i),a("ficha").hidden=!1,Oe=Date.
now(),e.tapar(!0),e.atras.abrir(pe),a("f-cuerpo").scrollTop=0,xe(),requestAnimationFrame(ve),a("f-x").focus({preventScroll:!0})}let F=()=>{[Ue,$e]=se.p.silencio?yi(se.pico,se.seg):[0,se.pico.length]},be=()=>{if(!se.p.pareja)
return 0;let i=eo(se.fuerza,se.seg,Ue,$e);return i<-60?0:Math.max(-12,Math.min(18,Yr-i))};function pe(){if(!a("ficha").hidden){if(_e(),se){se.p.titulo=a("f-nombre").value.trim();let i=x.get(se.p.id);(!i||i.mal)&&C.pieza(
se.p).catch(()=>{})}se=null,we=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(pe)}}function xe(){if(!se)return;let i=se.p,V=x.get(i.id),me=($e-Ue)*se.seg;E(a("f-dura")," de "+Xt(me)),E(a("f-va"),Xt(Math.max(0,Ge-Ue)*
se.seg)),a("f-silen").checked=i.silencio,a("f-pareja").checked=i.pareja,a("f-suena").checked=!!i.suena,a("f-mano").checked=!!i.mano,a("f-jingle").hidden=i.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),
a("ficha").querySelectorAll("[data-tipo]").forEach(X=>X.setAttribute("aria-pressed",String(X.dataset.tipo===i.tipo))),a("f-oye").innerHTML=Re?o.pausa:o.play;let h=se.pico.length;[["f-de",Ue],["f-a",$e]].forEach(([X,Ce])=>{
let v=a(X);v.style.left=Ce/h*100+"%",v.setAttribute("aria-valuemin",0),v.setAttribute("aria-valuemax",Math.round(h*se.seg)),v.setAttribute("aria-valuenow",Math.round(Ce*se.seg)),v.setAttribute("aria-valuetext",Xt(Ce*se.seg))}),
a("f-aqui").style.left=Math.max(Ue,Ge)/h*100+"%";let z=!!V&&!V.mal;a("f-cuerpo").dataset.ocupada=String(z);let B=a("f-guarda");B.disabled=z,E(B,z?"Guardando…":V?"Intentar otra vez":"Guardar en la radio");let Y=a("f-dic\
e");Y.hidden=!V,V&&(E(Y,V.t),Y.dataset.tono=V.mal?"mal":""),a("f-prog").hidden=!z,z&&(a("f-prog").firstChild.style.transform=`scaleX(${V.n||0})`)}function ve(){if(!se)return;let i=a("f-pinta"),V=i.clientWidth,me=i.clientHeight,
h=Math.min(window.devicePixelRatio||1,2),z=i.getContext("2d");i.width=V*h,i.height=me*h,z.setTransform(h,0,0,h,0,0);let B=se.pico.length,Y=Math.max(1,Math.floor(V/4)),X=B/Y;for(let Ce=0;Ce<Y;Ce++){let v=0;for(let A=Math.
floor(Ce*X);A<Math.max(Math.floor(Ce*X)+1,Math.floor((Ce+1)*X))&&A<B;A++)se.pico[A]>v&&(v=se.pico[A]);let t=Math.max(2,Math.pow(Math.max(0,(Kn(v)+48)/48),1.3)*(me-8)),f=(Ce+.5)*X;z.fillStyle=f>=Ue&&f<=$e?"#ffb347":"rgba(\
251,238,214,.2)",z.fillRect(Ce*4+.5,(me-t)/2,3,t)}}let r=()=>{se.p.corte=[Ue,$e],Ge=Math.max(Ue,Math.min($e,Ge)),xe(),ve()};function P(i,V){let me=Math.max(1,Math.round(.4/se.seg));V=Math.round(Math.max(0,Math.min(se.pico.
length,V))),i==="f-de"?Ue=Math.min(V,$e-me):$e=Math.max(V,Ue+me),Ue=Math.max(0,Ue),_e(),r()}["f-de","f-a"].forEach(i=>{let V=a(i);V.addEventListener("pointerdown",me=>{if(!se||me.button)return;me.preventDefault(),V.focus(
{preventScroll:!0});try{V.setPointerCapture(me.pointerId)}catch{}let h=a("f-onda").getBoundingClientRect(),z=Y=>P(i,(Y.clientX-h.left)/h.width*se.pico.length),B=()=>{V.removeEventListener("pointermove",z)};V.addEventListener(
"pointermove",z),V.addEventListener("pointerup",B,{once:!0}),V.addEventListener("pointercancel",B,{once:!0})}),V.addEventListener("keydown",me=>{let h={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[me.key];!se||!h||(me.
preventDefault(),P(i,(i==="f-de"?Ue:$e)+h/se.seg))})}),a("f-onda").addEventListener("click",i=>{if(!se||i.target.closest(".cb-tope"))return;let V=a("f-onda").getBoundingClientRect();Ge=Math.max(Ue,Math.min($e,(i.clientX-
V.left)/V.width*se.pico.length));let me=!!Re;_e(),xe(),me&&U()});async function U(){if(!se)return;if(Re){_e(),xe();return}let i=se;we||(we=await Ae(i,i.tramos,{})),se===i&&((Ge<Ue||Ge>=$e-2)&&(Ge=Ue),Be(we,Ge*i.seg,$e*i.
seg,be(),V=>{se===i&&(Ge=V==null?Ue:V/i.seg,xe())}),xe())}a("f-oye").onclick=U,a("f-desde").onclick=()=>se&&P("f-de",Ge),a("f-hasta").onclick=()=>se&&P("f-a",Ge),a("f-silen").onchange=i=>{se.p.silencio=i.target.checked,_e(),
F(),r(),i.target.checked&&(se.p.corte=null)},a("f-pareja").onchange=i=>{se.p.pareja=i.target.checked,_e(),xe()},a("f-suena").onchange=i=>{se.p.suena=i.target.checked},a("f-mano").onchange=i=>{se.p.mano=i.target.checked},
a("ficha").querySelectorAll("[data-tipo]").forEach(i=>{i.onclick=()=>{let V=a("f-nombre"),me=Ke(se.p);se.p.tipo=i.dataset.tipo,(!V.value.trim()||V.value===me)&&(V.value=Ke(se.p)),xe()}}),a("f-nombre").oninput=i=>{se&&(se.
p.titulo=i.target.value.trim())},a("f-x").onclick=()=>pe(),window.addEventListener("resize",()=>{se&&ve()}),a("f-guarda").onclick=()=>{se.p.titulo=a("f-nombre").value.trim()||Ke(se.p),re(se,Ue,$e,be())},a("f-baja").onclick=
async()=>{let i=se,V=be(),me=Ue,h=$e;se.p.titulo=a("f-nombre").value.trim()||Ke(se.p),E(a("f-baja"),"Preparando…");try{let z=await sa(i,me,h,V),B=document.createElement("a");B.href=URL.createObjectURL(z),B.download=i.p.
titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+(i.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(B),B.click(),B.remove(),setTimeout(()=>URL.revokeObjectURL(B.href),6e4)}catch{e.contarle("No se pudo preparar el archivo\
. Intenta otra vez.")}E(a("f-baja"),"Descargar")};let y=(i,V)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),se&&se.
p.id===i.id){let me=C;pe(),await me.borrar(i.id)}else await C.borrar(i.id);await ke(),V&&V()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>y(se.p),a("f-otra").onclick=()=>y(se.p,()=>{ca("grabar"),G()});
async function re(i,V,me,h){let z=i.p;if(x.has(z.id)&&!x.get(z.id).mal)return;let B={t:"Preparando el sonido…",n:0,mal:!1};x.set(z.id,B),C.pieza(z).catch(()=>{}),_e();let Y="",X=(Ce,v)=>{B.t=Ce,B.n=v,se&&se.p.id===z.id&&
xe(),e.programas().pintar()};X(B.t,0);try{B.blob||(B.blob=await sa(i,V,me,h,A=>X("Preparando el sonido… "+Math.round(A*100)+" %",A*.3)));let Ce=e.programas(),v=(me-V)*i.seg,t=await Ce.subir({blob:B.blob,tipo:z.tipo,titulo:z.
titulo,artista:Pe(z).artista,creada:z.creada,ext:z.f,segundos:v,alir:(A,j)=>X(j||"Subiendo a la radio… "+Math.round(A*100)+" %",.3+A*.7)});e.guardada({creada:z.creada,id:t.id,s:v}),z.tipo==="jingle"&&(z.suena&&await Ce.
entreCanciones(t,!0).catch(()=>{Y=" Falta ponerlo entre canciones: toca «Suena entre canciones»."}),z.mano&&e.mesa().ponerSep({id:t.id,t:z.titulo,a:"Tuyo",s:Math.round(v),k:""}));let f=se&&se.p.id===z.id;f&&pe(),await C.
borrar(z.id),x.delete(z.id),await ke(),Ce.guardado(t,z,f&&!e.yo().aire,Y)}catch(Ce){B.mal=!0,X(Ce&&Ce.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a\
 salvo aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),Ce&&Ce.cerrada&&e.programas().
entrar()}}let Ee=0;async function ke(){let i=await C.piezas(),V=Date.now(),me=!1;for(let h of i)if(h.estado==="graba"&&!(l&&l.p.id===h.id)){if(V-h.late<2e4){clearTimeout(Ee),Ee=setTimeout(ke,21e3);continue}h.estado="list\
a",h.cortada=me=!0,await C.pieza(h).catch(()=>{})}return me&&e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),d=i.filter(h=>h.estado==="lista").sort((h,z)=>z.
creada-h.creada),e.programas().pintar(),Ze(),d}function ca(i){m=i,document.getElementById("cb").dataset.para=i,a("para").querySelectorAll("[data-para]").forEach(V=>V.setAttribute("aria-pressed",String(V.dataset.para===i))),
e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(i=>{i.onclick=()=>ca(i.dataset.para)});function Ze(){let i=l,V=a("g-pausa");if(V.hidden=!i,a("pausa").hidden=!i||!i.pausa||!i.lista,!i)return;let me=String(
i.pausa);V.dataset.cerrado!==me&&(V.dataset.cerrado=me,V.firstChild.innerHTML=i.pausa?o.punto:o.pausa),E(V.querySelector("b"),i.pausa?"Seguir":"Grabando"),E(V.querySelector("small"),i.pausa?"Llevas "+Xt(Math.floor(g())):
"Toca para pausar"),V.disabled=i.pausa&&!i.lista,a("g-dev").hidden=!i.quitado.length;let h=a("g-oir");h.dataset.va!==String(!!Re)&&(h.dataset.va=String(!!Re),h.innerHTML=(Re?o.pausa:o.play)+(Re?"Parar":"Oír el final"))}
a("g-pausa").onclick=()=>ua(),a("g-dev").onclick=ne,a("pausa").querySelectorAll("[data-quita]").forEach(i=>{i.onclick=()=>Se(Number(i.dataset.quita))}),a("g-oir").onclick=async()=>{let i=l;if(!i||!i.lista)return;if(Re){_e();
return}let V=await ie(i.p),me=V.pico.length,h=Math.max(0,me-Math.round(8/V.seg)),z=await Ae(V,no(V.tramos,h,me),{});l===i&&i.pausa&&Be(z,0,1e9,0)},setInterval(()=>{if(l&&!l.pausa&&g()>Zr){let i=l;e.contarle("Llegaste a t\
res horas: la grabación se cerró sola. Está a salvo.",!0),L().then(()=>{l===i&&Le(i)})}l&&l.lista&&Date.now()-l.latio>8e3&&(l.latio=l.p.late=Date.now(),C.pieza(Object.assign({},l.p)).catch(()=>{}))},1e3),ke(),Ze();let ua=()=>l&&
l.pausa?te():L();return{empezar:G,terminar:J,alternar:ua,sale:Fe,vuelve:Ne,corte:oa,refrescar:ke,dura:g,abrir:i=>{let V=d.find(me=>me.id===i);V&&Qe(V)},borrar:y,para:()=>m,elegir:ca,graba:()=>!!l,enPausa:()=>!!l&&l.pausa,
abierta:()=>!a("ficha").hidden,subiendo:()=>[...x.values()].some(i=>!i.mal),tecla:i=>i.key!=="Escape"||a("ficha").hidden?!1:(pe(),!0),piezas:()=>d.map(i=>({id:i.id,t:i.titulo||Ke(i),creada:i.creada,s:(i.corte?i.corte[1]-
i.corte[0]:Kt(i.tramos))*it(i.f,i.hz),cortada:!!i.cortada,trabajo:x.get(i.id)||null})),pintar:Ze,_:()=>({para:m,va:l&&{f:l.p.f,hz:l.p.hz,n:l.tam.length,pausa:l.pausa,lista:l.lista,tramos:l.p.tramos,mal:l.mal},z:se&&{a:Ue,
b:$e,n:se.pico.length,gana:be(),volumen:eo(se.fuerza,se.seg,Ue,$e)},piezas:d.length,sinDisco:C.sinDisco()})}}var qi=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var wn=40,Bt=48e3,oo=24e3,Di={codec:"opus",sampleRate:Bt,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:wn*1e3}},Li=null,Pi=()=>Li||(Li=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(Di),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:Bt,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),_i=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},Oi=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},yn=256;function Ri(e,a){let o=e/a;if(o===1)return m=>m;let w=Math.min(1,a/e)*.9,s=Math.ceil(10/w),C=new Float32Array(2*s*(yn+1));for(let m=0;m<=yn;m++)for(let c=0;c<2*s;c++){let d=c-
s+1-m/yn,T=Math.PI*w*d;C[m*2*s+c]=Math.abs(d)<s?w*(T?Math.sin(T)/T:1)*(.5+.5*Math.cos(Math.PI*d/s)):0}let E=new Float32Array(s-1),l=s-1;return m=>{let c=new Float32Array(E.length+m.length);c.set(E),c.set(m,E.length);let d=new Float32Array(
Math.max(0,Math.ceil((c.length-s-l)/o)));for(let G=0;G<d.length;G++){let S=l+G*o,_=Math.floor(S),le=Math.round((S-_)*yn)*2*s,oe=_-s+1,ae=0;for(let R=0;R<2*s;R++)ae+=c[oe+R]*C[le+R];d[G]=ae}let T=l+d.length*o,p=Math.floor(
T)-s+1;return E=c.slice(p),l=T-p,d}}var Ni=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),as=[-1,-1,-1,-1,2,4,6,8];function Ii(e,a){let o=Ni[e.i],w=(o>>3)+(a&4?o:0)+(a&2?o>>1:0)+(a&1?o>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-w:w))),e.i=Math.max(0,Math.min(88,e.i+as[a&7]))}function ts(e,a){let o=new Uint8Array(3+Math.ceil(e.length/2));new DataView(o.buffer).setInt16(0,a.v,!0),o[2]=a.i;for(let w=0;w<e.length;w++){
let s=Ni[a.i],C=Math.max(-32768,Math.min(32767,Math.round(e[w]*32767)))-a.v,E=0;C<0&&(E=8,C=-C),C>=s&&(E|=4,C-=s),C>=s>>1&&(E|=2,C-=s>>1),C>=s>>2&&(E|=1),Ii(a,E),o[3+(w>>1)]|=w&1?E<<4:E}return o}function ns(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},o=new Float32Array((e.length-3)*2);for(let w=0;w<o.length;w++){let s=e[3+(w>>1)];Ii(a,w&1?s>>4:s&15),o[w]=a.v/32768}return o}var zi=null,xi=null,Bi=e=>(xi!==
e&&(xi=e,zi=e.audioWorklet.addModule(URL.createObjectURL(new Blob([qi],{type:"text/javascript"})))),zi);async function Vi(e,a,o){await Bi(e);let w=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),s={v:0,i:0},C=!1,E=!1,l=null,m=!1,c=0,d=null,T=new Float32Array(0),p=()=>{d=Ri(e.sampleRate,E&&!m?Bt:oo),T=new Float32Array(0)};return w.port.onmessage=({data:G})=>{if(!C||!d)return;let S=E&&!m,_=(S?Bt:oo)*wn/1e3,
le=d(G),oe=new Float32Array(T.length+le.length);oe.set(T),oe.set(le,T.length);let ae=0;for(;ae+_<=oe.length;ae+=_){let R=oe.slice(ae,ae+_);if(!S){o({opus:!1,datos:ts(R,s)});continue}(!l||l.state!=="configured")&&(l=new AudioEncoder(
{output:k=>{let O=new Uint8Array(k.byteLength);k.copyTo(O),C&&o({opus:!0,datos:O})},error:()=>{m=!0,p()}}),l.configure(Di));let Z=new AudioData({format:"f32-planar",sampleRate:Bt,numberOfFrames:_,numberOfChannels:1,timestamp:c+=
wn*1e3,data:R});l.encode(Z),Z.close()}T=oe.slice(ae)},a.connect(w),w.connect(e.destination),{pon(G,S){G===C&&S===E||(E=S,C=G,G&&p(),w.port.postMessage(G))},quita(){C=!1,w.port.onmessage=null;try{a.disconnect(w)}catch{}w.
disconnect(),l&&l.state!=="closed"&&l.close()}}}async function Ui(e,a){await Bi(e);let o=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),w={},s=null,C=0;o.connect(a);let E=(l,m)=>{let c=(w[m]||
(w[m]=Ri(m,e.sampleRate)))(l);o.port.postMessage(c,[c.buffer])};return{llega(l){if(!l.opus)return E(ns(l.datos),oo);typeof AudioDecoder=="function"&&((!s||s.state!=="configured")&&(s=new AudioDecoder({output:m=>{let c=new Float32Array(
m.numberOfFrames),d=m.sampleRate;m.copyTo(c,{planeIndex:0,format:"f32-planar"}),m.close(),E(c,d)},error:()=>{}}),s.configure({codec:"opus",sampleRate:Bt,numberOfChannels:1})),s.decode(new EncodedAudioChunk({type:"key",timestamp:C+=
wn*1e3,data:l.datos})))},quita(){o.disconnect(),s&&s.state!=="closed"&&s.close()}}}var os={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},is=1500,rs=12e3;function ss(e,a){let o=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!o)return e;let w=o[1],
s=new RegExp("a=fmtp:"+w+" ([^\\r\\n]*)"),C=s.exec(e),E={};(C&&C[1]||"").split(";").forEach(m=>{let[c,d]=m.trim().split("=");c&&(E[c]=d)}),Object.assign(E,a);let l="a=fmtp:"+w+" "+Object.keys(E).map(m=>m+"="+E[m]).join("\
;");return C?e.replace(s,l):e.replace(new RegExp("(a=rtpmap:"+w+" [^\\r\\n]*)"),`$1\r
`+l)}var ls={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Hi(e){let a=new Map,o=null,w=null,s=!1,C=0,E=0,l=0,m=!0,c=0,d=!1,T=!1,p=null,G="",S=0,_=Array.from(crypto.getRandomValues(new Uint8Array(8)),r=>r.toString(
16).padStart(2,"0")).join(""),le=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",oe=r=>{w&&w.readyState===1&&w.send(JSON.stringify(r))},ae=(r,P)=>oe({t:"r",a:r,r:P}),R=()=>[...a.values()].filter(r=>r.dentro);function Z(r){
r&&o&&r.codigo===o.codigo&&w||(o=r,d=!1,k(),r&&O(),e.cambio())}function k(){clearTimeout(l);let r=w;if(w=null,s=!1,r){r.onclose=r.onmessage=null;try{r.close()}catch{}}}async function O(r){if(clearTimeout(l),!o||(c=await Pi(),
!o||w))return;let P;try{P=new WebSocket(le())}catch{return g()}w=P,P.binaryType="arraybuffer",E=Date.now(),P.onopen=()=>oe({t:"hola",soy:"cabina",codigo:o.codigo,llave:o.llave,equipo:_,toma:!!r,dentro:R().map(U=>U.id)}),
P.onmessage=({data:U})=>{if(E=Date.now(),w!==P||U===".")return;if(typeof U!="string"){Qe(new Uint8Array(U));return}let y;try{y=JSON.parse(U)}catch{return}L(y)},P.onclose=U=>{w===P&&(w=null,s=!1,!d&&o&&g(U.code===1012?250:
0),e.cambio())}}let g=r=>{clearTimeout(l),l=setTimeout(O,r||Math.min(15e3,500*Math.pow(1.8,C++)))};function L(r){if(r.t==="hola")s=!0,C=0,m=r.pagina,J(!0),Se="",R().forEach(P=>{P.dicho=""}),e.cambio();else if(r.t==="gent\
e")Le(r.gente);else if(r.t==="salio")Re(r.id,"se fue");else if(r.t==="pagina")m=r.si;else if(r.t==="r"){let P=a.get(r.de);P&&x(P,r.r||{})}else r.t==="no"&&(r.porque==="hay-otra"||r.porque==="otra"?(d=!0,r.porque==="otra"&&
[...a.keys()].forEach(P=>Re(P,""))):(o=null,e.vencida()),e.cambio())}let te=null,Se="",ne=()=>R().length>0||e.yo().fase!=="lista";function J(r){let P=ne();(r||P!==te)&&(te=P,oe({t:"ocupada",si:P}))}function Le(r){let P=new Set(
r.map(U=>U.id));r.forEach(U=>{let y=a.get(U.id),re=!y;y||(y={id:U.id,desde:Date.now(),dentro:!1,aire:!0,vol:100,mic:!0,mano:!1,pantalla:!0,camara:!1,n:U.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,
ms:0},a.set(U.id,y)),Object.assign(y,{n:U.n,nombre:U.nombre,aparato:U.aparato,r:U.r,ausente:0}),U.dentro&&!y.dentro?Ne(y):re&&e.llego(y)}),a.forEach(U=>{P.has(U.id)||(U.dentro?U.ausente||(U.ausente=Date.now()):a.delete(U.
id))}),e.cambio()}function Fe(r){let P=a.get(r);if(!(!P||P.dentro)){if(R().length>=4){e.lleno();return}oe({t:"deja",id:r}),Ne(P),e.cambio()}}function Ne(r){r.dentro=!0,r.sin=Date.now(),e.motor(),_e(r),J(),e.anota("invita\
do",{id:r.id,n:r.nombre,si:!0}),!r.pc&&(se(r),F())}function oa(r){oe({t:"saca",id:r}),Re(r,"")}function Re(r,P){let U=a.get(r);if(U){if(a.delete(r),sa(U),U.dentro){e.anota("invitado",{id:U.id,n:U.nombre,si:!1}),e.anota("\
invitado-habla",{id:U.id,n:U.nombre,s:Math.round(U.hablo/1e3)}),U.dentro=!1,P&&e.seFue(U);let y=U.son;y&&(y.suave(y.vol,0,.05),setTimeout(()=>{[y.entra,y.grave,y.pareja,y.vol,y.puerta,y.fuera,y.mezcla,y.limite].forEach(re=>{
try{re.disconnect()}catch{}}),a.forEach(re=>{if(re.son)try{y.vol.disconnect(re.son.mezcla)}catch{}}),Oe(U);try{e.nodos().maestro.disconnect(y.fuera)}catch{}try{e.nodos().intimo.disconnect(y.mezcla)}catch{}y.velo&&(y.velo.
srcObject=null)},300))}!R().length&&T&&e.solo(),J(),F(),e.cambio()}}function _e(r){if(r.son)return;let P=e.nodos(),{ctx:U}=P,y=r.son={entra:P.G(1),grave:U.createBiquadFilter(),pareja:U.createDynamicsCompressor(),vol:P.G(
r.vol/100),puerta:P.G(0),fuera:P.G(1),mezcla:P.G(1),limite:P.limitador(),mide:U.createAnalyser(),porPagina:P.G(1),porDirecto:P.G(1),suave:(re,Ee,ke=.03)=>re.gain.setTargetAtTime(Ee,U.currentTime,ke)};y.grave.type="highpa\
ss",y.grave.frequency.value=80,y.pareja.threshold.value=-26,y.pareja.knee.value=14,y.pareja.ratio.value=3,y.pareja.attack.value=.005,y.pareja.release.value=.25,y.mide.fftSize=1024,y.porDirecto.connect(y.entra),y.porPagina.
connect(y.entra),y.entra.connect(y.grave),y.grave.connect(y.pareja),y.pareja.connect(y.vol),y.vol.connect(y.mide),y.vol.connect(y.puerta),y.puerta.connect(P.bus),y.vol.connect(P.casa),P.maestro.connect(y.fuera),y.fuera.connect(
y.mezcla),P.intimo.connect(y.mezcla),y.mezcla.connect(y.limite),a.forEach(re=>{re!==r&&re.son&&re.dentro&&(y.vol.connect(re.son.mezcla),re.son.vol.connect(y.mezcla))}),y.sale=U.createMediaStreamDestination(),y.limite.connect(
y.sale),Be()}function Be(){let r=e.nodos(),P=e.yo();r&&(R().forEach(U=>{let y=U.son;y&&(y.suave(y.puerta,U.aire&&!T?1:0,.015),y.suave(y.fuera,T?.3:1,.2))}),r.intimo.gain.setTargetAtTime(T||P.fase==="lista"&&P.mudo?1:0,r.
ctx.currentTime,.015),r.musica.gain.setTargetAtTime(T?.3:1,r.ctx.currentTime,.2))}function ie(r){T!==r&&(T=r,Be(),e.anota("privado",{si:r}),F(),e.cambio())}function Pe(r,P){let U=a.get(r);!U||U.aire===P||(U.aire=P,Be(),e.
anota("invitado-mic",{id:r,n:U.nombre,si:P}),F(),e.cambio())}function Ae(r,P){let U=a.get(r);U&&(U.vol=P,U.son&&U.son.suave(U.son.vol,P/100))}function sa(r){let P=r.pc;if(r.pc=null,r.directo=!1,clearTimeout(r.reloj),P){P.
onconnectionstatechange=P.ontrack=P.onicecandidate=null;try{P.close()}catch{}}if(r.src){try{r.src.disconnect()}catch{}r.src=null}r.cuadros=null,Ke(r)}function Ke(r){let P=r.camara&&r.cuadros||null;r.imagen!==P&&(r.imagen=
P,e.cambio())}function se(r){if(sa(r),!r.dentro||!s)return;let P=r.intentos=r.intentos%9e3+1,U=r.son,y;try{y=new RTCPeerConnection(os)}catch{return}r.pc=y,r.intento=P,r.espera=[],r.lista=!1,r.naciste=Date.now(),y.onicecandidate=
ke=>{ke.candidate&&r.pc===y&&ae(r.id,{k:"camino",n:P,c:ke.candidate.toJSON()})},y.ontrack=({track:ke})=>{let ca=new MediaStream([ke]);if(ke.kind==="audio"){if(U.velo||(U.velo=new Audio,U.velo.muted=!0),U.velo.srcObject=ca,
U.velo.play().catch(()=>{}),r.src)try{r.src.disconnect()}catch{}r.src=e.nodos().ctx.createMediaStreamSource(ca),r.src.connect(U.porDirecto)}else r.cuadros=ca,Ke(r)},y.onconnectionstatechange=()=>{if(r.pc!==y)return;let ke=y.
connectionState;ke==="connected"?(clearTimeout(r.reloj),r.falla=0,Ge(r,!0)):ke==="disconnected"?(Ge(r,!1),clearTimeout(r.reloj),r.reloj=setTimeout(()=>{r.pc===y&&y.connectionState!=="connected"&&se(r)},2500)):ke==="faile\
d"&&(Ge(r,!1),Ue(r))};let re=y.addTransceiver(U.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[U.sale.stream]}),Ee=y.addTransceiver("video",{direction:"sendrecv"});r.video=Ee.sender,p&&Ee.sender.replaceTrack(
p.getVideoTracks()[0]).catch(()=>{}),y.createOffer().then(ke=>y.setLocalDescription(ke)).then(()=>{r.pc===y&&ae(r.id,{k:"oferta",n:P,sdp:ss(y.localDescription.sdp,ls)})}).catch(()=>Ue(r)),$e(re.sender,128e3,"high"),$e(Ee.
sender,45e4,"low"),clearTimeout(r.reloj),r.reloj=setTimeout(()=>{r.pc===y&&y.connectionState!=="connected"&&Ue(r)},rs)}function Ue(r){clearTimeout(r.reloj),r.falla=(r.falla||0)+1,r.reloj=setTimeout(()=>{a.get(r.id)===r&&
r.dentro&&!r.directo&&se(r)},Math.min(6e4,1e3*Math.pow(2,r.falla)))}async function $e(r,P,U){try{let y=r.getParameters();(!y.encodings||!y.encodings.length)&&(y.encodings=[{}]),Object.assign(y.encodings[0],{maxBitrate:P,
priority:U,networkPriority:U}),await r.setParameters(y)}catch{}}function Ge(r,P){r.directo!==P&&(r.sin=Date.now()),r.directo=P;let U=r.son;U&&U.suave(U.porPagina,P?0:1,.04),we(r),e.cambio()}function x(r,P){if(P.k==="resp\
uesta"&&r.pc&&P.n===r.intento&&r.pc.signalingState==="have-local-offer"){let U=r.pc;U.setRemoteDescription({type:"answer",sdp:String(P.sdp)}).then(()=>{r.lista=!0,r.espera.splice(0).forEach(y=>U.addIceCandidate(y).catch(
()=>{}))}).catch(()=>Ue(r))}else if(P.k==="camino"&&r.pc&&P.n===r.intento)r.lista?r.pc.addIceCandidate(P.c).catch(()=>{}):r.espera.length<60&&r.espera.push(P.c);else if(P.k==="otra")r.dentro&&Date.now()-(r.naciste||0)>2e3&&
se(r);else if(P.k==="soy")r.mic=P.mic!==!1,r.mano=!!P.mano,r.camara=!!P.camara,Ke(r),r.dicho="";else if(P.k==="mic")r.mic=!!P.si;else if(P.k==="mano")r.mano=!!P.si,r.mano&&e.mano(r);else if(P.k==="camara")r.camara=!!P.si,
Ke(r);else if(P.k==="pantalla")r.pantalla=!!P.si;else return;e.cambio()}function we(r){let P=r.dentro&&!r.directo&&Date.now()-r.sin>is&&s&&m&&r.r>0&&c>0;r.porPagina=P,P&&!r.toma&&(r.toma=1,Vi(e.nodos().ctx,r.son.limite,({
opus:U,datos:y})=>{w&&w.readyState===1&&w.bufferedAmount<12e3&&w.send(_i({opus:U,n:r.n,cuenta:r.cuenta=(r.cuenta||0)+1,datos:y}))}).then(U=>{r.toma=U,we(r)},()=>{r.toma=null})),r.toma&&r.toma.pon&&r.toma.pon(!!P,c===2&&r.
r===2)}function Oe(r){r.toma&&r.toma.quita&&r.toma.quita(),r.suelta&&r.suelta.quita&&r.suelta.quita(),r.toma=r.suelta=null}function Qe(r){let P=Oi(r);if(!P)return;let U=null;a.forEach(y=>{y.n===P.n&&y.dentro&&(U=y)}),!(!U||
!U.son)&&(U.trozos=(U.trozos||0)+1,U.trozoEn=Date.now(),U.suelta?U.suelta.llega&&U.suelta.llega(P):(U.suelta=1,Ui(e.nodos().ctx,U.son.porPagina).then(y=>{U.suelta=y},()=>{U.suelta=null})))}function F(){if(!s)return;let r=e.
yo(),P=R(),U=r.fase==="aire"||r.fase==="volviendo"?"aire":r.fase==="graba"?"graba":"lista";P.forEach(y=>{let re={k:"estado",r:c,fase:U,pausa:!!r.pausa,pronto:r.pronto||"",corte:r.fase==="volviendo",privado:T&&U!=="lista",
titulo:r.titulo,tu:y.aire&&!T,yo:{nombre:r.habla||"",micro:!!r.flujo&&(!r.mudo||T||U==="lista"),camara:!!p},gente:P.filter(ke=>ke!==y).map(ke=>({id:ke.id,nombre:ke.nombre,micro:ke.mic&&ke.aire}))},Ee=JSON.stringify(re);Ee!==
y.dicho&&(y.dicho=Ee,ae(y.id,Object.assign(re,{hace:r.hace})))})}let be=new Float32Array(1024);function pe(){let r=Date.now(),P=!1;if(a.forEach(U=>{if(!U.dentro||!U.son)return;U.son.mide.getFloatTimeDomainData(be);let y=0;
for(let Ee of be)y+=Ee*Ee;U.db=10*Math.log10(y/be.length+1e-10),U.db>-40&&(r-U.habla<500&&(U.hablo+=Math.min(200,r-U.habla)),U.habla=r),r-U.habla<900&&U.aire&&!T&&(P=!0)}),r-S>220&&a.size){S=r;let U=e.yo(),y=R().filter(Ee=>r-
Ee.habla<350).map(Ee=>Ee.id);U.nivel>-40&&(!U.mudo||T||U.fase==="lista")&&y.push("yo");let re=y.join();re!==G&&(G=re,R().forEach(Ee=>ae(Ee.id,{k:"hablan",l:y.filter(ke=>ke!==Ee.id)})),e.hablan(y))}return P}setInterval(()=>{
if(w&&w.readyState===1)if(Date.now()-E>24e3)try{w.close()}catch{}else Date.now()-E>9e3&&w.send(".");a.size&&(J(),F(),Be(),a.forEach(r=>{r.dentro&&(we(r),r.ausente&&!r.directo&&Date.now()-r.ausente>45e3?Re(r.id,"se cortó"):
!r.pc&&!r.reloj&&s&&se(r),r.directo&&r.pc&&Date.now()-(r.midio||0)>3e3&&(r.midio=Date.now(),xe(r)))}))},500);function xe(r){r.pc.getStats().then(P=>{let U=0,y=0;P.forEach(re=>{if(re.type==="candidate-pair"&&re.nominated&&
re.currentRoundTripTime&&(U=re.currentRoundTripTime/2),re.type==="inbound-rtp"&&re.kind==="audio"&&re.jitterBufferEmittedCount&&(y=re.jitterBufferDelay/re.jitterBufferEmittedCount),re.type==="inbound-rtp"&&re.kind==="aud\
io"){let Ee=re.packetsLost||0,ke=(re.packetsReceived||0)+Ee;r.cuentas&&ke>r.cuentas.t&&(r.pierde=(Ee-r.cuentas.p)/(ke-r.cuentas.t)),r.cuentas={p:Ee,t:ke}}}),r.ms=Math.round((U+y)*1e3)}).catch(()=>{})}async function ve(r){
return r?(p=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),p.getVideoTracks()[0].onended=()=>ve(!1)):(p&&p.getTracks().forEach(P=>P.
stop()),p=null),R().forEach(P=>{P.video&&P.video.replaceTrack(p?p.getVideoTracks()[0]:null).catch(()=>{})}),F(),e.cambio(),!0}return{pon:Z,deja:Fe,saca:oa,aire:Pe,volumen:Ae,ponPrivado:ie,ponCamara:ve,medir:pe,traer:()=>{
d=!1,k(),O(!0),e.cambio()},baja:r=>{let P=a.get(r);P&&(P.mano=!1,ae(r,{k:"mano",si:!1}),e.cambio())},recado:(r,P)=>(r?[r]:R().map(U=>U.id)).forEach(U=>ae(U,{k:"recado",x:P})),cambio:()=>{Be(),F(),J()},cuentas:()=>{R().forEach(
r=>{e.anota("invitado-habla",{id:r.id,n:r.nombre,s:Math.round(r.hablo/1e3)}),r.hablo=0})},empieza:()=>{R().forEach(r=>{r.hablo=0,e.anota("invitado",{id:r.id,n:r.nombre,si:!0}),r.aire||e.anota("invitado-mic",{id:r.id,n:r.
nombre,si:!1})}),T&&e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:R,privado:()=>T,camara:()=>p,invitacion:()=>o,estado:()=>({puesta:s,otra:d,pagina:m,misabe:c}),_:()=>({puesta:s,otra:d,pagina:m,misabe:c,privado:T,
equipo:_,gente:[...a.values()].map(r=>({id:r.id,n:r.n,nombre:r.nombre,r:r.r,dentro:r.dentro,directo:r.directo,porPagina:!!r.porPagina,trozos:r.trozos||0,db:Math.round(r.db),ms:r.ms,aire:r.aire,mic:r.mic,mano:r.mano,imagen:!!r.
imagen,estado:r.pc&&r.pc.connectionState}))})}}var cs=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],us=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],ds=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],En=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,fs=En('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),ps=En('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),ms=En('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),bs=En('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),$i=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${bs}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${ps}<span>Que te vean</\
span></button></div>
      </section>`,Gi=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${fs}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,Qi=`
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" d\
ata-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`,Wi=e=>`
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
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${ds.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,Fi=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function Ji(e){let{$:a,I:o,hoja:w,cerrarHoja:s,tapar:C,atras:E,motor:l}=e,m=(x,we)=>{x.textContent!==we&&(x.textContent=we)},c="",d=!1,
T=null,p=!1,G=new Set,S=Hi({web:e.web,motor:l,nodos:e.nodos,yo:e.yo,anota:e.anota,solo:()=>Se(!1),cambio:()=>Be(),hablan:x=>$e(x),llego:x=>{e.timbre(),!e.yo().flujo&&!S.dentro().length&&l(),Be()},lleno:()=>e.contarle("Ya\
 hay cuatro invitados. Saca a uno para que entre otro."),seFue:x=>e.contarle(x.nombre+" salió del programa.",!0),mano:x=>{e.timbre(),e.contarle(x.nombre+" pide la palabra.",!0)},vencida:()=>e.contarle("El enlace de tus \
invitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),_="",le=()=>a("habla").value.trim().slice(0,40),oe=x=>(_=le(),_?Object.assign(x,{quien:_}):x),ae=()=>e.correo("invitacion",{ver:!0},6e4).then(x=>{x&&
x.codigo&&S.pon(x)},()=>{});async function R(x){if(!d){d=!0,Z("Preparando tu enlace…");try{S.pon(await e.correo("invitacion",oe(x?{cambiar:!0}:{}),9e3)),d=!1,Z(),x&&e.hizo("invito","Cambió el enlace de los invitados")}catch(we){
d=!1,Z(we&&we.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del ministerio en «Mensajes».":we&&we.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"\
No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",we&&/sesion|no/.test(we.motivo)?"sesion":"red")}}}function Z(x,we){let Oe=S.invitacion(),Qe=!!Oe&&!x,F=a("invita-e"),be=a("invita-c"),pe=a("invita-o"),
xe=a("invita-n"),ve=a("invita-w");F.dataset.tono=we?"mal":Qe?"bien":"";let r=x||(Qe?Oe.enlace.replace(/^https?:\/\//,""):"");if(F.textContent!==r&&(F.textContent=r,Qe)){let re=r.indexOf("/")+1;F.textContent=r.slice(0,re),
F.append(document.createElement("wbr"),r.slice(re))}if(be.disabled=!Qe&&!we,ve.hidden=!Qe,a("invita-b").dataset.uno=String(!Qe),m(be,we==="sesion"?"Ir a «Mensajes»":we?"Intentar otra vez":"Copiar el enlace"),be.dataset.
falla=we||"",pe.hidden=!Qe||!navigator.share,xe.hidden=!Qe,!Qe)return;let P="Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+Oe.enlace;ve.href="https://wa.me/?text\
="+encodeURIComponent(P),ve.onclick=()=>e.hizo("invito","Mandó el enlace para un invitado"),pe.onclick=()=>navigator.share({text:P}).catch(()=>{});let U=new Date(Oe.vence);xe.textContent="Sirve hasta el "+cs[U.getDay()]+
" "+U.getDate()+" de "+us[U.getMonth()]+". ";let y=document.createElement("button");y.type="button",y.className="cb-enlace",y.textContent="Cambiar el enlace",y.onclick=k,xe.append(y)}let k=()=>w("¿Cambiar el enlace?","<\
p>El de ahora deja de servir: quien lo tenga ya no podrá entrar. Los que están contigo se quedan.</p>",[["Dejarlo así",s],["Sí, cambiarlo",()=>{s(),R(!0)},"fuerte"]]);function O(){a("invita").hidden&&(a("invita").hidden=
!1,C(!0),E.abrir(g),Z(),a("invita-x").focus({preventScroll:!0}),S.invitacion()?S.invitacion().vence-Date.now()<864e5&&!S.dentro().length?R(!0):le()&&le()!==_&&e.correo("invitacion",oe({}),2e4).catch(()=>{_=""}):R())}function g(){
a("invita").hidden||(a("invita").hidden=!0,E.cerrar(g),C(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=O,a("invita-x").onclick=g,a("invita-c").onclick=async()=>{let x=a("invita-c"),we=x.dataset.falla;if(we===
"sesion"){g(),e.aMensajes();return}if(we){R();return}let Oe=S.invitacion().enlace,Qe=!0;try{await navigator.clipboard.writeText(Oe)}catch{let be=document.createElement("textarea");be.value=Oe,be.style.cssText="position:f\
ixed;opacity:0",a("invita").append(be),be.select();try{Qe=document.execCommand("copy")}catch{Qe=!1}be.remove()}m(x,Qe?"Copiado":"No se pudo copiar"),Qe&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>m(
x,"Copiar el enlace"),1800)};let L=()=>S.gente().filter(x=>!x.dentro&&!G.has(x.id));function te(x){l();let we=S.gente().find(Qe=>Qe.id===x);if(!we)return;S.deja(x);let Oe=e.yo();Oe.flujo?(e.ecoDe(),p?e.contarle(we.nombre+
" ya está contigo.",!0):(p=!0,e.contarle((Oe.fase==="aire"||Oe.fase==="graba"?we.nombre+" ya está en el programa.":we.nombre+" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):
e.contarle(we.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let x=L()[0];x&&te(x.id)},a("llega-no").onclick=()=>{let x=L()[0];x&&(G.add(x.id),Be(),e.contarle(x.nombre+" s\
igue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function Se(x){if(x!==S.privado())if(x)T=e.yo().mudo,S.ponPrivado(!0),e.silenciar(!0);else{let we=T;T=null,S.ponPrivado(!1),e.silenciar(!!we)}}a("inv-pri\
v").onclick=()=>Se(!S.privado()),a("secreto-no").onclick=()=>Se(!1),a("inv-cam").onclick=async()=>{let x=a("inv-cam");x.disabled=!0;try{await S.ponCamara(!S.camara())}catch(we){e.contarle(we&&/NotAllowed|Security/.test(we.
name)?"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}x.disabled=!1,Be()};function ne(x){c=x,a("uno").hidden=!1,C(!0),E.abrir(J),Ne(),a("uno-x").focus(
{preventScroll:!0})}function J(){a("uno").hidden||(c="",a("uno").hidden=!0,E.cerrar(J),C(!1))}let Le=x=>{let we=e.yo(),Oe=we.fase==="aire"||we.fase==="volviendo"||we.fase==="graba";return{va:Oe,graba:we.fase==="graba",sale:Oe&&
x.aire&&!S.privado()}};function Fe(x){let we=Le(x);return!x.directo&&!x.porPagina?"Conectando el sonido…":!x.pantalla&&x.aparato==="telefono"?"Salió de la página un momento":x.mic?x.aire?S.privado()?"Solo lo oyes tú":
we.sale?we.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":we.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono cerrado"}function Ne(){if(!c)return;let x=S.gente().find(pe=>pe.id===
c);if(!x||!x.dentro){J();return}m(a("uno-i"),oa(x.nombre)),m(a("uno-t"),x.nombre);let we=x.directo?x.pierde>.06?"Su internet está fallando: puede oírse cortado.":x.ms>350?"Su internet va lento: su voz llega un poco tar\
de.":"La conexión va bien.":x.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";m(a("uno-d"),Fe(x)+". "+we);let Oe=a("uno-v");document.activeElement!==Oe&&(Oe.value=x.vol);let Qe=a("uno-m"),F=x.
aire?"Cerrar su micrófono":"Abrir su micrófono",be=x.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(Qe.dataset.t!==F){Qe.dataset.t=F,Qe.textContent=F;let pe=document.createElement("small");pe.textContent=be,Qe.append(
pe)}Qe.setAttribute("aria-pressed",String(!x.aire))}a("uno-x").onclick=J,a("uno-v").oninput=x=>S.volumen(c,Number(x.target.value)),a("uno-m").onclick=()=>{let x=S.gente().find(we=>we.id===c);x&&S.aire(c,!x.aire),Ne()},a(
"uno-a").onclick=x=>{let we=x.target.closest("button");if(!we||we.dataset.si)return;let Oe=we.textContent;S.recado(c,Oe),we.dataset.si="true",we.textContent="Enviado",setTimeout(()=>{we.textContent=Oe,delete we.dataset.si},
1600)},a("uno-s").onclick=()=>{let x=c,we=S.gente().find(Oe=>Oe.id===x);we&&(J(),w("¿Sacar del programa?","<p></p>",[["Dejarlo",s],["Sí, sacar",()=>{s(),S.saca(x)},"fuerte"]]),a("hoja-c").firstChild.textContent="Se le \
va a cerrar la conversación a "+we.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let oa=x=>(Array.from((x||"").trim())[0]||"·").toUpperCase(),Re=new Map,_e=0,Be=()=>{if(_e)return;_e=1;let x=()=>{_e&&(_e=
0,Ke())};document.hidden||requestAnimationFrame(x),setTimeout(x,document.hidden?30:250)};function ie(x){let we=document.createElement("li");we.innerHTML=`<button type="button" class="cb-inv-c"><i class="cb-cara" aria-hid\
den="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${ms}</em><button type="button" class="cb-redondo cb-inv-m"></button><di\
v hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[Oe,Qe,F,be]=we.children,[pe,xe]=be.children;return Oe.onclick=()=>{x.dentro&&ne(x.id)},Qe.
onclick=()=>S.baja(x.id),F.onclick=()=>S.aire(x.id,!x.aire),pe.onclick=()=>te(x.id),xe.onclick=()=>S.saca(x.id),{li:we,cuerpo:Oe,mano:Qe,mic:F,espera:be,video:Oe.children[1],cara:Oe.children[0],b:Oe.querySelector("b"),s:Oe.
querySelector("small")}}let Pe=window.matchMedia("(min-width: 900px)"),Ae=document.createComment(" invitados ");a("inv").before(Ae);function sa(){let x=a("inv"),we=e.cb.querySelector(".cb-cuerpo");Pe.matches?x.parentNode!==
we&&we.insertBefore(x,we.children[1]||null):x.previousSibling!==Ae&&Ae.after(x),x.querySelectorAll("video").forEach(Oe=>{Oe.srcObject&&Oe.play().catch(()=>{})})}sa(),Pe.addEventListener("change",()=>{sa(),Be()});function Ke(){
let x=S.gente(),we=e.yo(),Oe=we.fase==="aire"||we.fase==="volviendo"||we.fase==="graba",Qe=S.dentro(),F=S.estado(),be=S.privado();G.forEach(y=>{x.some(re=>re.id===y)||G.delete(y)}),a("inv").hidden=!x.length,e.cb.dataset.
invitados=String(Qe.length),e.cb.dataset.banda=String(!!x.length&&Pe.matches),e.cb.dataset.imagen=String(Qe.some(y=>y.imagen));let pe=a("inv-l");pe.dataset.n=String(x.length),Re.forEach((y,re)=>{x.some(Ee=>Ee.id===re)||(y.
li.remove(),Re.delete(re))}),x.sort((y,re)=>re.dentro-y.dentro||y.n-re.n).forEach((y,re)=>{let Ee=Re.get(y.id);Ee||(Ee=ie(y),Re.set(y.id,Ee)),pe.children[re]!==Ee.li&&pe.insertBefore(Ee.li,pe.children[re]||null),m(Ee.b,y.
nombre),m(Ee.cara,oa(y.nombre)),m(Ee.s,y.dentro?Fe(y):"Quiere entrar"),Ee.li.dataset.dentro=String(y.dentro),Ee.li.dataset.sale=String(y.dentro&&Le(y).sale),Ee.li.dataset.mal=String(y.dentro&&(!y.directo&&!y.porPagina||y.
directo&&y.pierde>.06)),Ee.espera.hidden=y.dentro,Ee.mic.hidden=!y.dentro,Ee.mano.hidden=!y.mano;let ke=String(y.aire);Ee.mic.dataset.si!==ke&&(Ee.mic.dataset.si=ke,Ee.mic.innerHTML=y.aire?o.mic:o.micno),Ee.mic.setAttribute(
"aria-label",(y.aire?"Cerrar el micrófono de ":"Abrir el micrófono de ")+y.nombre),Ee.cuerpo.setAttribute("aria-label",y.nombre+". "+Ee.s.textContent),Ee.cuerpo.disabled=!y.dentro;let ca=y.dentro&&y.imagen;Ee.li.dataset.
video=String(!!ca),Ee.video.hidden=!ca,Ee.cara.hidden=!!ca,Ee.video.srcObject!==(ca||null)&&(Ee.video.srcObject=ca||null,ca&&Ee.video.play().catch(()=>{}))});let xe=a("inv-priv");xe.hidden=!Oe||!Qe.length||be,a("inv-cam").
hidden=!Qe.length,a("inv-cam").setAttribute("aria-pressed",String(!!S.camara())),m(a("inv-cam").querySelector("span"),S.camara()?"Apagar tu cámara":"Que te vean");let ve=L(),r=a("llega");r.hidden=!ve.length||F.otra,ve.length&&
m(r.firstChild,ve.length>1?ve[0].nombre+" y "+(ve.length-1)+" más quieren entrar":ve[0].nombre+" quiere entrar"),a("secreto").hidden=!be,be&&m(a("secreto").firstChild,we.fase==="graba"?"Solo entre ustedes: no se graba l\
o que dicen":"Solo entre ustedes: los oyentes no los oyen");let P=a("a-inv-t"),U=S.invitacion();m(P,F.otra?"Te esperan en tu otra Cabina abierta":Qe.length?"Está contigo "+Fi(Qe.map(y=>y.nombre)):U?"Tu enlace está listo\
. Nadie ha llegado todavía":"Hablan juntos, cada uno desde donde esté"),Ne(),e.pintar(),F.otra&&!se&&a("invita").hidden&&Ue()}let se=!1;function Ue(){se=!0,!(e.yo().fase!=="lista"||!document.hasFocus())&&w("Tus invitad\
os están en otra pantalla","<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",s],["Traerlos aquí",()=>{s(),se=!1,S.traer()},"fuerte"]])}let $e=x=>{Re.forEach(
(Oe,Qe)=>Oe.li.toggleAttribute("data-habla",x.includes(Qe)));let we=S.dentro().filter(Oe=>x.includes(Oe.id)).map(Oe=>Oe.nombre);e.hablan(we)},Ge=x=>x.key!=="Escape"?!1:a("uno").hidden?a("invita").hidden?!1:(g(),!0):(J(),
!0);return["uno","invita"].forEach(x=>a(x).addEventListener("click",we=>{we.target===a(x)&&(x==="uno"?J:g)()})),Be(),{mira:ae,medir:S.medir,cambio:()=>{S.cambio(),Be()},empieza:()=>{G.clear(),S.empieza()},cuentas:S.cuentas,
privado:S.privado,secreto:Se,tecla:Ge,dentro:S.dentro,esperan:L,cuando:()=>S.privado()?0:Math.max(0,...S.dentro().filter(x=>x.aire).map(x=>x.habla||0)),acompanan:()=>!S.privado()&&S.dentro().some(x=>x.aire&&Date.now()-x.
habla<6e3),nombres:()=>Fi(S.dentro().filter(x=>x.aire).map(x=>x.nombre)),abierta:()=>!a("invita").hidden||!a("uno").hidden,abrir:O,juntos:S,_:()=>Object.assign(S._(),{invitacion:!!S.invitacion(),esperan:L().length})}}var io={hechos:4e3,oyentes:2e3,minutos:720},Zi=7*864e5;function hs(){let e={programas:new Map,hechos:new Map},a=null,o=()=>a||(a=new Promise((s,C)=>{let E=indexedDB.open("af-diario",1);E.onerror=()=>C(E.error),E.onupgradeneeded=
()=>{["programas","hechos"].forEach(l=>E.result.createObjectStore(l,{keyPath:"clave"}))},E.onsuccess=()=>{let l=E.result;l.onclose=()=>{a=null},l.onversionchange=()=>{l.close(),a=null},s(l)}}).catch(s=>{throw a=null,s})),
w=async(s,C,E)=>{let l=await o();return new Promise((m,c)=>{let d=l.transaction([s],C),T=E(d.objectStore(s));d.oncomplete=()=>m(T&&T.result),d.onabort=d.onerror=()=>c(d.error)})};return{pon:(s,C)=>w(s,"readwrite",E=>E.put(
C)).catch(()=>{e[s].set(C.clave,C)}),quita:(s,C)=>(e[s].delete(C),w(s,"readwrite",E=>E.delete(C)).catch(()=>{})),todos:async s=>{let C=[];try{C=await w(s,"readonly",E=>E.getAll())}catch{}return C.concat([...e[s].values()])}}}
var Yi=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),at=e=>String(e||"").slice(0,160);function Xi(e){let a=hs(),o=null,w=null,s=0,C=0,E=0,l=0,m="",c=!1,d=null,T=()=>Date.
now()-o.empezo;function p(g,L){!o||o.hechos.length>=io.hechos||o.hechos.push(L?[T(),g,L]:[T(),g])}let G=g=>({clave:g.clave,tipo:g.tipo,titulo:g.titulo,habla:g.habla,empezo:g.empezo,termino:g.termino,hechos:g.hechos,oyentes:g.
oyentes,minutos:Array.from(g.minutos,L=>(L||[0,0,0]).map(te=>Math.min(60,Math.round(te)))),aparato:g.aparato,grabacion:g.grabacion}),S=()=>{o&&(C=Date.now(),o.late=C,a.pon("programas",o))};async function _(g){E=Date.now();
try{return await e.correo("programa",G(g)),g.enviado=g.termino?g.termino:0,g.falla=0,!0}catch(L){return L&&L.motivo==="no"&&(g.falla=(g.falla||0)+1),!1}}function le(g,L){o={clave:Yi(),tipo:L,titulo:at(g.titulo),habla:at(
g.habla),empezo:g.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},w={mic:!0,cancion:"",fondo:"",efecto:"",titulo:o.titulo+
"|"+o.habla,caida:0,fuera:0,pausa:!1},m="",s=Date.now(),l=E=0,p("sale"),e.empieza(),S()}function oe(){let g=o;if(e.cuentas(),ae(Object.assign(e.mira(),{cancion:null,fondo:null,fase:g.tipo==="vivo"?"aire":"graba",pausa:!1})),
p("termina",m?{porque:at(m)}:null),g.termino=Date.now(),o=null,g.late=g.termino,g.termino-g.empezo<3e3){a.quita("programas",g.clave);return}a.pon("programas",g),d={clave:g.clave,ida:_(g).then(L=>(a.pon("programas",g),L))}}
function ae(g){let L=w,te=Date.now(),Se=g.flujo&&!g.mudo;Se!==L.mic&&(L.mic=Se,p("mic",{si:Se}));let ne=g.cancion,J=ne?(ne.id||"")+"|"+ne.t:"";if(J!==L.cancion&&(L.cancion&&!J&&p("cancion-fin"),L.cancion=J,ne)){let Ne={t:at(
ne.t)};ne.a&&(Ne.a=at(ne.a)),ne.id&&!ne.f&&(Ne.id=String(ne.id).slice(0,40)),ne.s&&(Ne.s=Math.round(ne.s)),p("cancion",Ne)}let Le=g.fondo?g.fondo.n:"";Le!==L.fondo&&(L.fondo=Le,Le?p("fondo",{t:at(Le)}):p("fondo-fin")),g.
efecto!==L.efecto&&(L.efecto=g.efecto,p("voz",g.efecto?{t:at(g.efecto)}:{}));let Fe=at(g.titulo)+"|"+at(g.habla);if(Fe!==L.titulo&&(L.titulo=Fe,o.titulo=at(g.titulo),o.habla=at(g.habla),p("titulo",{t:o.titulo,h:o.habla})),
g.fase==="volviendo"&&!L.caida)L.caida=te,L.cedio=g.cedida,p(g.cedida?"cede":"corte");else if(g.fase==="aire"&&L.caida){let Ne=Math.round((te-L.caida)/1e3);L.caida=0,L.cedio?p("retoma"):p("vuelve",{s:Ne})}g.fuera&&!L.fuera?
(L.fuera=te,p("fuera")):!g.fuera&&L.fuera&&(p("dentro",{s:Math.round((te-L.fuera)/1e3)}),L.fuera=0),g.pausa!==L.pausa&&(L.pausa=g.pausa,p(g.pausa?"pausa":"sigue"))}function R(){let g=Date.now(),L=e.mira(),te=L.fase==="ai\
re"||L.fase==="volviendo";if(!o)if(L.fase==="aire"||L.fase==="graba")le(L,L.fase==="graba"?"grabado":"vivo");else return;if(o.tipo==="vivo"?!te:L.fase!=="graba"){oe();return}ae(L);let Se=Math.min(3e3,g-s)/1e3,ne=Math.floor(
T()/6e4);if(s=g,ne>=0&&ne<io.minutos&&!L.pausa&&L.fase!=="volviendo"){let Le=o.minutos[ne]||(o.minutos[ne]=[0,0,0]);L.habla1&&(Le[0]+=Se),L.suena&&(Le[1]+=Se),L.ellos&&(Le[2]+=Se)}let J=o.oyentes[o.oyentes.length-1];o.tipo===
"vivo"&&L.oyentes!=null&&g-l>(J&&J[1]!==L.oyentes?3e3:3e4)&&o.oyentes.length<io.oyentes&&(l=g,o.oyentes.push([T(),L.oyentes])),g-C>5e3&&S(),g-E>(E?6e4:4e3)&&T()>4e3&&_(o)}let Z=0;function k(g,L,te){a.pon("hechos",{clave:Yi(),
cuando:Date.now(),que:g,texto:at(L),datos:te||{}}),clearTimeout(Z),Z=setTimeout(O,2500)}async function O(){if(!c){c=!0;try{let g=await a.todos("hechos");for(let L=0;L<g.length;L+=100){let te=g.slice(L,L+100);try{await e.
correo("hechos",{hechos:te})}catch(Se){if(!Se||Se.motivo!=="no"||Date.now()-te[0].cuando<Zi)break}for(let Se of te)await a.quita("hechos",Se.clave)}for(let L of await a.todos("programas")){if(o&&L.clave===o.clave)continue;
if(!L.termino){if(Date.now()-L.late<12e4)continue;if(L.termino=L.late,L.hechos.push([L.termino-L.empezo,"termina",{porque:"Se cerró la página"}]),L.termino-L.empezo<3e3){await a.quita("programas",L.clave);continue}await a.
pon("programas",L)}if(L.enviado){Date.now()-L.termino>Zi&&await a.quita("programas",L.clave);continue}if(L.falla>4)continue;let te=await _(L);if(await a.pon("programas",L),!te)break}}finally{c=!1}}}return setTimeout(O,15e3),
setInterval(O,5*6e4),window.addEventListener("online",()=>setTimeout(O,4e3)),window.addEventListener("pagehide",S),{tic:R,anota:p,hizo:k,async reporte(){R();let g=d;return g&&await Promise.race([g.ida,new Promise(L=>setTimeout(
L,7e3))])?g.clave:""},porque:g=>{m=g},clave:()=>o?o.clave:"",async guardada({creada:g,id:L,s:te}){let Se=(await a.todos("programas")).filter(ne=>ne.tipo==="grabado"&&Math.abs(ne.empezo-g)<2e4).sort((ne,J)=>Math.abs(ne.empezo-
g)-Math.abs(J.empezo-g))[0];Se&&(Se.grabacion={id:L,s:Math.round(te)},await _(Se),await a.pon("programas",Se))},_:()=>({programa:o&&G(o),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:O})}}var vs="11_Musica_subida",gs=15,ys=["lun","mar","mié","jue","vie","sáb","dom"],ws=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,ro=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap=\
"round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,Sn={salta:ro('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'),sube:ro('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'),ve:ro('<path d="M9 5l7 7\
-7 7"/>')},er=e=>`
    <section class="cb-emi" id="cb-p-radio" aria-label="La radio">
      <div id="cb-emi-dice" role="status"></div>
      <div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-va">
        <h2>Suena en la radio<span id="cb-emi-n" hidden></span></h2>
        <p class="cb-emi-s"><b id="cb-emi-t"></b><small id="cb-emi-a"></small></p>
        <i class="cb-progreso" aria-hidden="true"><b id="cb-emi-pr"></b></i><p class="cb-emi-r"><small id="cb-emi-r1"></small><small id="cb-emi-r2"></small></p>
        <p class="cb-nota" id="cb-emi-vivo" hidden></p>
        <div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-salta">${Sn.salta}Saltar esta</button><button type="button" class="cb-fuerte" id="cb-emi-pon">${e.lupa}Poner otra</button></div>
      </div>
      <div class="cb-tarjeta cb-emi-viene"><h2>Lo que viene</h2><ul id="cb-emi-cola"></ul><button type="button" class="cb-enlace" id="cb-emi-ya">Ver lo que ya sonó</button></div>
      </div><div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-pro"><h2>Programación</h2><div class="cb-fichas" id="cb-emi-dias" role="group" aria-label="Qué día"></div><ul id="cb-emi-prog"></ul><p class="cb-nota" id="cb-emi-resto"></p></div>
      <div class="cb-tarjeta cb-emi-lis"><h2>Tus listas de música</h2><ul id="cb-emi-l"></ul><div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-nueva">${e.mas}Crear una lista</button><button type="but\
ton" class="cb-suave" id="cb-emi-sube">${Sn.sube}Subir música</button></div>
        <button type="button" class="cb-enlace" id="cb-emi-reinicia">¿La radio no suena?</button></div>
      </div>
      <input type="file" id="cb-emi-file" accept="audio/*,.mp3,.m4a,.ogg,.opus,.flac,.wav" multiple hidden>
    </section>`,ar=e=>`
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
  </div></div>`,Ki=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),so=e=>new Promise(a=>setTimeout(a,e)),ht=e=>e===1?"1 canción":e+" canciones",Es=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let o=Math.floor(Math.random()*(a+1));[e[a],e[o]]=[e[o],e[a]]}return e};function tr(e){let{$:a,I:o,hoja:w,cerrarHoja:s,tapar:C,atras:E,pide:l,limpiarTitulo:m}=e,c=(u,D)=>{u.textContent!==D&&(u.textContent=D)},d=(u,D,W)=>{
let ee=document.createElement(u);return D&&(ee.className=D),W!=null&&(ee.textContent=W),u==="button"&&(ee.type="button"),ee},T=(u,D,W)=>{let ee=d("button",W||"cb-suave",u);return ee.onclick=D,ee},p="nada",G=[],S=[],_=null,
le=!1,oe=0,ae=null,R=0,Z=0,k=!1,O=u=>{let D=m(u&&(u.title||u.text)||""),W=m(u&&u.artist||"");return{t:D||W||"Sin nombre",a:D?W:""}},g=u=>Object.assign(O(u.song),{id:(/queue\/(\d+)/.exec(u.links&&u.links.self||"")||[])[1],
va:!!u.sent_to_autodj,s:Number(u.duration)||0,en:Number(u.played_at)||0,de:u.playlist||"",pedida:!!u.is_request}),L=u=>String(u.description||"").startsWith(Mt),te=()=>S.filter(u=>!L(u)&&u.source!=="remote_url");async function Se(u){
if(p==="cargando")return;let D=p;p!=="lista"&&(p="cargando",fa());try{let[W,ee,Me]=await Promise.all([l("queue"),u||!S.length?l("playlists"):null,l("status").catch(()=>null)]);G=Ga(W).map(g),ee&&(S=Ga(ee)),le=!!Me&&Me.backendRunning===
!1,p="lista",Z=Date.now()}catch(W){p=W.cerrada?"cerrada":D==="lista"?"lista":"error"}fa()}async function ne(u){return _&&!u||(_=Ga(await l("files")).filter(D=>D.id&&D.path).map(D=>{let W=O(D);return{id:D.id,path:D.path,t:W.
t,a:W.a,s:Number(D.length)||0,l:(D.playlists||[]).map(ee=>ee.id),deCarpeta:(D.playlists||[]).filter(ee=>ee.folder).map(ee=>ee.id),q:Ki([D.title,D.artist,D.album].join(" "))}}).sort((D,W)=>D.t.localeCompare(W.t,"es"))),_}
let J=(u,D)=>(ve()&&!h?P:h?v:Ne)(u,D);async function Le(u){if(k)return!1;k=!0;let D=!1;fa();try{let W=await u();D=!0,W&&J(W)}catch(W){W.cerrada?(e.entrar(),J("Entra al panel de la radio y vuelve a intentar.",!0)):J(W.mia?
W.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return k=!1,await Se(!0),setTimeout(()=>{ue()||Se()},9e3),D}let Fe=u=>Object.assign(new Error(u),{mia:!0});
function Ne(u,D){if(window.innerWidth<900||!e.seVe()){e.contarle(u,!D);return}ae={t:u,mal:D},clearTimeout(R),R=setTimeout(()=>{ae=null,fa()},12e3),fa()}let oa=async u=>{let D=await l("files/batch",{method:"PUT",json:u});
if(D&&D.success===!1)throw new Error((D.errors||[]).join(" "));return D},Re=()=>{let u=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":u&&u.live&&u.live.is_live?u.live.streamer_name||"otra persona":""},
_e=()=>{let u=e.np();return u&&u.now_playing?Object.assign(O(u.now_playing.song),{de:u.now_playing.playlist||"",en:u.now_playing.played_at||0,s:u.now_playing.duration||0}):null},Be=()=>{let u=G.find(W=>W.va),D=_e();return u?
"«"+u.t+"»":D&&!Re()?"«"+D.t+"»":""};function ie(u){return Le(async()=>{let D=Re();return await oa({do:"queue",files:[u.path]}),e.hizo("cola","Puso «"+u.t+"» para que siguiera en la radio",{t:u.t}),D==="yo"?"«"+u.
t+"» suena cuando termines tu programa.":D?"«"+u.t+"» suena cuando termine el programa en vivo.":"«"+u.t+"» suena después de "+(Be()||"la que está sonando")+"."})}function Pe(u){let D=_e();w("¿Ponerla ya?","<p></\
p>",[["No",s],["Sí, ponerla ya",()=>{s(),Le(async()=>(await oa({do:"immediate",files:[u.path]}),e.hizo("puso","Puso «"+u.t+"» en la radio al momento",{t:u.t}),"«"+u.t+"» entra en unos segundos."))},"fuerte"]]),a("ho\
ja-c").firstChild.textContent=(D?"Se corta «"+D.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+u.t+"»."}function Ae(){let u=_e();w("¿Saltar esta canción?","<p></p>",[["D\
ejarla",s],["Sí, saltarla",()=>{s(),Le(async()=>(await l("backend/skip",{method:"POST"}),e.hizo("salto",u?"Saltó «"+u.t+"»":"Saltó la canción que sonaba",u?{t:u.t}:{}),"Listo: en unos segundos empieza la que sigue."))},
"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(u?" «"+u.t+"»":"")+" para todos los oyentes y empieza "+(G[0]?"«"+G[0].t+"».":"la que sigue.")}let sa=u=>Le(async()=>(await l("queue/"+u.id,{method:"DELETE"}),
e.hizo("quito","Quitó «"+u.t+"» de lo que venía en la radio",{t:u.t}),"«"+u.t+"» ya no viene.")),Ke=(u,D)=>Le(async()=>{let W=(await ne()).filter(Ve=>Ve.l.includes(u.id));if(!W.length)throw Fe("Esa lista todavía no\
 tiene canciones.");let ee=u.order==="sequential"?W.slice().sort((Ve,ge)=>Ve.path.localeCompare(ge.path)):Es(W),Me=[],je=0;if(u.order==="sequential"){let Ve=Ga(await l("playlist/"+u.id+"/queue").catch(()=>[])).map(ge=>W.
find(ta=>ta.id===(ge.id||ge.media&&ge.media.id))).filter(Boolean);Ve.length&&(ee=Ve)}for(let Ve of ee){if(Me.length>=gs||je>=D*60)break;Me.length&&je+Ve.s>D*60+420||(Me.push(Ve),je+=Ve.s)}await oa({do:"queue",files:Me.map(
Ve=>Ve.path).reverse()}),e.hizo("cola","Puso «"+u.name+"» por "+At(je)+" en la radio",{lista:u.name,n:Me.length});let Ie=Re();return"«"+u.name+"» suena "+At(je)+" ("+ht(Me.length)+"), "+(Ie?"cuando termine el program\
a en vivo.":"después de "+(Be()||"la que está sonando")+".")}),se=u=>Nt(u%100===59?(u+41)%2400:u),Ue=u=>Rt(Math.floor(u/60)%24,u%60),$e=u=>{let D=(u.days||[]).map(Number).sort(),W=D.join("");return(!D.length||D.length===
7?"todos los días":W==="12345"?"de lunes a viernes":W==="67"?"sábados y domingos":Ya(D.map(ee=>(D.length>2?ys:ot)[ee-1])))+", "+Nt(u.start_time)+" a "+se(u.end_time)},Ge=u=>{let D=u.schedule_items||[],W={once_per_x_songs:"\
cada "+ht(u.play_per_songs||0),once_per_x_minutes:"cada "+u.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[u.type];return[W,D.length?$e(D[0])+(D.length>1?" y "+(D.length-1)+" más":""):W?"":"todo el día"].
filter(Boolean).join(" · ")};function x(u,D){let W=u.filter(Ie=>Ie.is_enabled&&!Ie.is_jingle&&Number(Ie.num_songs)&&/^(default|once_per_hour)$/.test(Ie.type||"default")),ee=[];if(W.some(Ie=>(Ie.type||"default")==="defau\
lt"&&!(Ie.schedule_items||[]).length))return[];W.forEach(Ie=>(Ie.schedule_items||[]).forEach(Ve=>{let ge=bt(Ve.start_time),ta=bt(Ve.end_time);yt(Ve,D)&&ee.push(ta>ge?[ge,ta+1]:[ge,1440]),ta<=ge&&yt(Ve,D-1)&&ee.push([0,ta+
1])}));let Me=[],je=0;return ee.sort((Ie,Ve)=>Ie[0]-Ve[0]).forEach(([Ie,Ve])=>{Ie-je>3&&Me.push([je,Ie]),je=Math.max(je,Ve)}),1440-je>3&&Me.push([je,1440]),Me}let we=u=>u.some(([D,W])=>W-D>1435)?"en todo el día":Ya(u.slice(
0,4).map(([D,W])=>"de "+Ue(D)+" a "+Ue(W)));function Oe(u,D,W){let ee=gt(Ba(e.zona()).d),Me=S.filter(Ie=>Ie!==u||D).map(Ie=>Ie===u?{...u,...D}:Ie),je=[];for(let Ie=0;Ie<8&&!je.length;Ie++){let Ve=x(S,ee+Ie);je=x(Me,ee+Ie).
filter(([ge,ta])=>!Ve.some(([Xe,ze])=>Xe<=ge&&ze>=ta))}return je.length?new Promise(Ie=>{w("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{s(),Ie(W())}],["Dejarla como está",()=>{s(),Ie(!1)},"fuerte"]]),
a("hoja-c").firstChild.textContent=Za("Con ese cambio no suena nada "+we(je))}):W()}let Qe=(u,D)=>{let W=()=>Le(async()=>(await l("playlist/"+u.id,{method:"PUT",json:{is_enabled:D}}),e.hizo("lista",(D?"Encendió":"Apagó")+
" la lista «"+u.name+"»",{lista:u.name,si:D}),D?"«"+u.name+"» ya entra en la radio.":"«"+u.name+"» ya no suena."));if(D&&!Number(u.num_songs)){J("Primero agrégale canciones.",!0);return}D?W():Oe(u,{is_enabled:!1},
W)},F=u=>{let D=d("button","cb-emi-sw");return D.setAttribute("role","switch"),D.setAttribute("aria-checked",String(!!u.is_enabled)),D.setAttribute("aria-label","«"+u.name+"» encendida"),D.append(d("i")),D.disabled=k,D.
onclick=()=>Qe(u,!u.is_enabled),D},be=0,pe=null,xe=60,ve=()=>!a("el").hidden,r=()=>S.find(u=>u.id===be);function P(u,D){let W=a("el-dice");c(W,u),W.dataset.tono=D?"mal":"bien"}function U(u){be=u,pe=null,xe=60,P(""),a("el").
hidden=!1,C(!0),E.abrir(y),a("el-c").scrollTop=0,ke(),a("el-x").focus({preventScroll:!0}),ne().then(ke,()=>{})}function y(){a("el").hidden||(a("el").hidden=!0,be=0,ce(),C(!1),E.cerrar(y),fa())}let re=(u,D,W)=>Oe(u,{schedule_items:D},
()=>Le(async()=>{let ee={schedule_items:D.map(je=>({...je,start_date:je.start_date||null,end_date:je.end_date||null,days:(je.days||[]).map(Number)}))};if(D.length||(ee.backend_options=(u.backend_options||[]).filter(je=>je!==
"interrupt")),await l("playlist/"+u.id,{method:"PUT",json:ee}),((await l("playlist/"+u.id)).schedule_items||[]).length!==D.length)throw Fe("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Camb\
ió las horas de «"+u.name+"»: "+(D.length?Ya(D.map($e)):"todo el día"),{lista:u.name}),W}));async function Ee(u,D,W){let ee=new Map;D.filter(Me=>!Me.deCarpeta.includes(u.id)).forEach(Me=>{let je=Me.l.filter(Ve=>Ve!==
u.id&&!Me.deCarpeta.includes(Ve)).concat(W?[u.id]:[]),Ie=je.sort().join();ee.has(Ie)||ee.set(Ie,{q:je,f:[]}),ee.get(Ie).f.push(Me)});for(let{q:Me,f:je}of ee.values())await oa({do:"playlist",files:je.map(Ie=>Ie.path),playlists:Me}),
je.forEach(Ie=>{Ie.l=Me.concat(Ie.deCarpeta.filter(Ve=>!Me.includes(Ve)))})}function ke(){let u=r();if(!u||a("el").hidden){!u&&ve()&&y();return}let D=a("el-c"),W=D.scrollTop,ee=u.schedule_items||[];c(a("el-t"),u.name),D.
textContent="";let Me=d("p","cb-el-a");Me.append(d("span","",u.is_enabled?"Encendida: entra en la radio":"Apagada: no suena"),F(u)),D.append(Me);let je=d("div","cb-el-s");je.append(d("h3","","Ponerla ahora por un rato"));
let Ie=d("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([ye,De])=>{let qe=T(De,()=>Ke(u,ye));qe.disabled=k||!Number(u.num_songs),Ie.append(qe)}),je.append(Ie),u.is_jingle||D.append(je);let Ve=d("div","cb-el\
-s");if(Ve.append(d("h3","","Cuándo suena")),u.type!=="default")Ve.append(d("p","cb-nota",Za("Suena "+Ge(u))));else{let ye=d("div","cb-tres cb-dos-t");if([["Todo el día",()=>{ee.length?w("¿Que suene todo el día?","<p\
>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",s],["Sí",()=>{s(),pe=null,re(u,[],"Ahora suena todo el día.")},"fuerte"]]):(pe=null,ke())},!ee.length&&!pe],["A ciertas horas",()=>{ee.length||(pe=pe||
ca(),ke())},!!ee.length||!!pe]].forEach(([De,qe,aa])=>{let ba=T(De,qe,"");ba.setAttribute("aria-pressed",String(aa)),ye.append(ba)}),Ve.append(ye),ee.length){let De=d("ul","cb-el-h");ee.forEach((qe,aa)=>{let ba=d("li"),va=d(
"button","cb-redondo");va.innerHTML=o.quitar,va.setAttribute("aria-label","Quitar "+$e(qe)),va.disabled=k,va.onclick=()=>{ee.length===1?w("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes a\
pagarla.</p>",[["Dejarla",s],["Que suene todo el día",()=>{s(),re(u,[],"Ahora suena todo el día.")}]]):re(u,ee.filter((Va,xa)=>xa!==aa),"Listo: ya no suena a esa hora.")};let ka=$e(qe);ba.append(d("span","",ka.charAt(0).
toUpperCase()+ka.slice(1)),va),De.append(ba)}),Ve.append(De)}pe?Ve.append(Ze(u,ee)):ee.length&&Ve.append(T("Agregar otras horas",()=>{pe=ca(),ke()}))}D.append(Ve);let ge=_?_.filter(ye=>ye.l.includes(u.id)):null,ta=d("div",
"cb-el-s");ta.append(d("h3","","Canciones"+(ge?" ("+ge.length+")":"")));let Xe=d("div","cb-dos"),ze=T("",()=>t(u)),na=T("",()=>de(u.id));ze.innerHTML=o.mas+"Agregar",na.innerHTML=Sn.sube+"Subir de mi equipo",Xe.append(ze,
na),ta.append(Xe);let la=d("ul","cb-el-m");ge?ge.length?ge.slice(0,xe).forEach(ye=>{let De=d("button","cb-redondo");De.innerHTML=o.quitar,De.setAttribute("aria-label","Quitar «"+ye.t+"» de la lista"),De.disabled=k||ye.
deCarpeta.includes(u.id),De.onclick=()=>Le(async()=>(await Ee(u,[ye],!1),e.hizo("quito","Quitó «"+ye.t+"» de la lista «"+u.name+"»",{t:ye.t,lista:u.name}),"«"+ye.t+"» ya no está en esta lista. Sigue guardada en la \
radio.")),la.append(A(ye,De))}):la.append(d("li","cb-vacio","Todavía no tiene canciones.")):la.append(d("li","cb-vacio","Trayendo sus canciones…")),ta.append(la),ge&&ge.length>xe&&ta.append(T("Ver más",()=>{xe+=100,ke()})),
D.append(ta);let b=d("p","cb-el-f"),q=T("Cambiar el nombre",()=>i(u),"cb-enlace"),Q=T("Borrar la lista",()=>me(u),"cb-enlace");b.append(q,Q),D.append(b),D.scrollTop=W}let ca=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});
function Ze(u,D){let W=d("div","cb-el-n"),ee=d("div","cb-dias");ee.setAttribute("role","group"),ee.setAttribute("aria-label","Qué días"),ot.forEach((na,la)=>{let b=T(na.slice(0,2).replace(/^./,q=>q.toUpperCase()),()=>{
pe.d=pe.d.includes(la+1)?pe.d.filter(q=>q!==la+1):pe.d.concat([la+1]),b.setAttribute("aria-pressed",String(pe.d.includes(la+1))),ze()},"");b.setAttribute("aria-pressed",String(pe.d.includes(la+1))),b.setAttribute("aria-l\
abel",na),ee.append(b)});let Me=d("div","cb-dos"),je=(na,la)=>{let b=d("label","",na),q=d("input");return q.type="time",q.value=pe[la],q.oninput=q.onchange=()=>{pe[la]=q.value,ze()},b.append(q),b};Me.append(je("Empieza",
"de"),je("Termina","a"));let Ie=na=>{let[la,b]=String(na||"").split(":").map(Number);return isNaN(la)||isNaN(b)?null:la*100+b},Ve=()=>({start_time:Ie(pe.de),end_time:Ie(pe.a),start_date:null,end_date:null,days:pe.d.length===
7?[]:pe.d.slice().sort()}),ge=d("p","cb-frase"),ta=d("div","cb-dos"),Xe=T("Guardar",()=>{let na=Ve();re(u,D.concat([na]),Za("Listo: suena "+$e(na))).then(la=>{la&&(pe=null,ke())})},"cb-fuerte"),ze=()=>{let na=Ve(),la=pe.
d.length?na.start_time==null||na.end_time==null?"Elige las dos horas.":na.start_time===na.end_time?"Empieza y termina a la misma hora.":"":"Elige al menos un día.";c(ge,la||Za("Suena "+$e(na)+(na.end_time<na.start_time?
" del día siguiente":""))+" Si a esa hora ya suena otra, se turnan."),ge.dataset.tono=la?"ojo":"",Xe.disabled=k||!!la};return ta.append(T("Cancelar",()=>{pe=null,ke()}),Xe),W.append(ee,Me,ge,ta),ze(),W}function ua(u,D,W){
w(u,'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',[["Cancelar",s],["Guardar",()=>{let Me=a("nuevo").value.trim();Me&&(s(),W(Me))},"fuerte"]]);let ee=a("nuevo");ee.value=D,ee.focus(
{preventScroll:!0})}let i=u=>ua("Cambiar el nombre",u.name,D=>Le(async()=>(await l("playlist/"+u.id,{method:"PUT",json:{name:D}}),e.hizo("lista","La lista «"+u.name+"» ahora se llama «"+D+"»",{lista:D}),"Ahora se lla\
ma «"+D+"»."))),V=()=>ua("Crear una lista","",u=>Le(async()=>{let D=await l("playlists",{method:"POST",json:{name:u,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,
include_in_on_demand:!1,avoid_duplicates:!0,backend_options:[],schedule_items:[]}});e.hizo("lista","Creó la lista «"+u+"»",{lista:u}),await Se(!0);let W=S.find(ee=>D&&ee.id===D.id)||S.filter(ee=>ee.name===u).pop();return W&&
U(W.id),"«"+u+"» está creada y apagada. Agrégale canciones y enciéndela."})),me=u=>{w("¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, bor\
rarla",()=>{s(),Oe(u,null,()=>Le(async()=>(await l("playlist/"+u.id,{method:"DELETE"}),e.hizo("borro","Borró la lista «"+u.name+"»",{lista:u.name}),_=null,y(),"La lista «"+u.name+"» se borró.")))}],["No borrarla",s,
"fuerte"]]),a("hoja-c").firstChild.textContent="Se borra «"+u.name+"»"+(Number(u.num_songs)?", con "+ht(Number(u.num_songs)):"")+" y sus horas."},h=!1,z=0,B="",Y=0,X=new Set,Ce=80;function v(u,D){let W=a("eb-dice");c(W,
u),W.dataset.tono=D?"mal":"bien"}function t(u){h=!0,z=u?u.id:0,B="",Y=0,X.clear(),Ce=80,a("eb-q").value="",c(a("eb-t"),u?"Agregar a «"+u.name+"»":"Poner otra"),v(""),a("eb").hidden=!1,C(!0),E.abrir(f),j(),a("eb-l").scrollTop=
0,(e.movil?a("eb-x"):a("eb-q")).focus({preventScroll:!0}),ne(!u).then(j,D=>{D.cerrada?(f(),e.entrar()):v("No se pudieron traer las canciones. Revisa el internet.",!0)})}function f(){a("eb").hidden||(a("eb").hidden=!0,h=!1,
ce(),C(!1),E.cerrar(f))}function A(u,...D){let W=d("li"),ee=d("button","cb-redondo cb-oir"),Me=I&&I.id===u.id,je=d("span","cb-emi-c");return ee.innerHTML=Me?o.pausa:o.play,Me&&ee.classList.add("on"),ee.setAttribute("aria\
-label",(Me?"Parar «":"Oír solo tú «")+u.t+"»"),ee.onclick=()=>$(u),je.append(d("b","",u.t),d("small","",[u.a,_t(u.s)].filter(Boolean).join(" · "))),W.append(ee,je,...D),W}function j(){if(!h)return;let u=a("eb-l"),
D=a("eb-g"),W=u.scrollTop;if(D.textContent=u.textContent="",!_){u.append(d("li","cb-vacio","Trayendo las canciones de la radio…"));return}let ee=S.find(ge=>ge.id===z),Me=ge=>_.filter(ta=>ta.l.includes(ge)).length;[["",
"Todas",_.length]].concat(te().filter(ge=>ge.id!==z).map(ge=>[ge.id,ge.name,Me(ge.id)]).filter(ge=>ge[2])).forEach(([ge,ta,Xe])=>{let ze=T(ta+" "+Xe,()=>{B=ge,Ce=80,u.scrollTop=0,j()},"");ze.setAttribute("aria-pressed",String(
B===ge)),D.append(ze)});let je=Ki(a("eb-q").value).split(/\s+/).filter(Boolean),Ie=_.filter(ge=>(!B||ge.l.includes(B))&&je.every(ta=>ge.q.includes(ta)));if(Ie.slice(0,Ce).forEach(ge=>{if(ee){let la=ge.l.includes(ee.id),b=X.
has(ge.id),q=d("button","cb-redondo cb-emi-mar");q.innerHTML=la||b?o.bien:o.mas,q.disabled=la,q.setAttribute("aria-pressed",String(la||b)),q.setAttribute("aria-label",la?"Ya está en la lista":(b?"Quitar":"Agregar")+" «"+
ge.t+"»"),q.onclick=()=>{b?X.delete(ge.id):X.add(ge.id),j()},u.append(A(ge,q));return}let ta=Y===ge.id,Xe=A(ge),ze=Xe.children[1],na=T("",()=>{Y=ta?0:ge.id,j()},"cb-emi-c");if(na.append(...ze.childNodes),na.setAttribute(
"aria-expanded",String(ta)),ze.replaceWith(na),u.append(Xe),ta){let la=d("div","cb-emi-o"),b=T("Que siga",()=>ie(ge),"cb-fuerte"),q=T("Ponerla ya",()=>Pe(ge));b.disabled=q.disabled=k,la.append(b),Re()||la.append(q),Xe.append(
la),Xe.dataset.elegida="true"}}),Ie.length>Ce){let ge=d("li");ge.append(T("Ver más",()=>{Ce+=100,j()})),u.append(ge)}Ie.length||u.append(d("li","cb-vacio","No hay ninguna con ese nombre.")),u.scrollTop=W;let Ve=X.size;c(
a("eb-ok"),ee&&Ve?"Agregar "+Ve:"Listo"),ee?v(Ve?"":"Toca el + de las que quieras."):a("eb-dice").textContent||v("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{Ce=80,a("eb-l").scrollTop=0,j()},a("eb-x").onclick=
f,a("eb-ok").onclick=()=>{let u=S.find(W=>W.id===z),D=[...X].map(W=>_.find(ee=>ee.id===W)).filter(Boolean);f(),u&&D.length&&Le(async()=>(await Ee(u,D,!0),e.hizo("lista","Agregó "+ht(D.length)+" a la lista «"+u.name+"»",
{lista:u.name,n:D.length}),D.length===1?"«"+D[0].t+"» ya está en la lista.":"Se agregaron "+ht(D.length)+"."))};let I=null;function ce(){let u=I;if(u){I=null,u.a.pause();try{u.g.disconnect()}catch{}u.a.removeAttribute(
"src"),j(),ke()}}function $(u){let D=I&&I.id===u.id;if(ce(),D)return;let W=e.motor(),ee=new Audio,Me=W.createGain();W.createMediaElementSource(ee).connect(Me),Me.connect(e.casa()),ee.src="/api/station/"+e.CFG.shortcode+"\
/file/"+u.id+"/play",ee.onended=ee.onerror=()=>{I&&I.a===ee&&ce()},I={id:u.id,a:ee,g:Me},ee.play().catch(()=>{}),j(),ke()}let H=0;function K(u,D){let W=new Map;return u&&D.filter(ee=>ee.l.includes(u.id)).forEach(ee=>{let Me=ee.
path.split("/").slice(0,-1).join("/");Me&&W.set(Me,(W.get(Me)||0)+1)}),[...W].sort((ee,Me)=>Me[1]-ee[1]).map(ee=>ee[0])[0]||vs}function de(u){H=u||0,a("emi-file").value="",a("emi-file").click()}let Te=()=>{let u=te().filter(
ee=>!ee.is_jingle);w("Subir música",'<p>Elige a qué lista va. Puedes subir varias a la vez.</p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",s],["Elegir las canciones",()=>{let ee=Number(a("aqui").value)||
0;s(),de(ee)},"fuerte"]]);let D=a("aqui");u.forEach(ee=>{let Me=d("option","",ee.name);Me.value=ee.id,D.append(Me)});let W=d("option","","Ninguna por ahora");W.value=0,D.append(W)};a("emi-file").onchange=()=>{let u=[...a(
"emi-file").files],D=u.filter(ee=>(/^audio\//.test(ee.type)||ws.test(ee.name))&&ee.size<314572800),W=S.find(ee=>ee.id===H);if(u.length){if(!D.length){J("Eso no es música que la radio pueda tocar. Prueba con un MP3.",!0);
return}Le(async()=>{let ee=K(W,await ne()),Me=Object.assign([],{nombres:new Set}),je=[];for(let[Ve,ge]of D.entries()){let ta=D.length>1?" ("+(Ve+1)+" de "+D.length+")":"",Xe=ge.name.lastIndexOf("."),ze=ge.name.slice(0,Xe).
normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",na=ge.name.slice(Xe).toLowerCase(),la="Subiendo «"+ze.slice(0,60)+"»"+ta,b=Wt(ze)+na;for(let q=2;_.some(Q=>Q.path===ee+"/"+b)||Me.nombres.has(b);q++)
b=Wt(ze)+"-"+q+na;Me.nombres.add(b),J(la+"…");try{await e.enviar(ge,ee,b,(De,qe)=>J(qe||la+"… "+Math.round(De*100)+" %"));let q=null;for(let De=0;De<6&&!q;De++)De&&await so(700*De),q=await e.buscar(ee,b);if(!q)throw new Error(
"no aparece");let Q=String(q.media.title||""),ye=ze.split(/\s+[-–]\s+/);(!Q||Wt(Q.replace(/\.\w{2,5}$/,""))===b.slice(0,-na.length))&&await l("file/"+q.media.id,{method:"PUT",json:ye.length>1?{title:ye.slice(1).join(" \
- "),artist:ye[0]}:{title:ze}}).catch(()=>{}),Me.push(q.media.id)}catch(q){if(q.cerrada)throw q;je.push(ge.name)}}if(!Me.length)throw Fe("No se pudo subir. Revisa el internet e intenta otra vez.");let Ie=(await ne(!0)).filter(
Ve=>Me.includes(Ve.id));return W&&await Ee(W,Ie,!0),e.mesa().refrescar(),e.hizo("subio","Subió "+ht(Me.length)+(W?" a la lista «"+W.name+"»":""),{n:Me.length,lista:W?W.name:""}),(Me.length===1?"«"+(Ie[0]?Ie[0].t:"La \
canción")+"» ya está en la radio":"Ya están en la radio "+ht(Me.length))+(W?", en «"+W.name+"».":".")+(je.length?" No se pudo con "+ht(je.length)+".":"")})}};function fe(){if(e.yo().fase!=="lista"){w("Estás al aire",
"<p>Para reiniciar la radio, termina primero tu programa.</p>",[["Entendido",s,"fuerte"]]);return}let u=Re();w("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 20 segun\
dos y vuelve sola con su programación.</p>"+(u?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",s],["Sí, reiniciarla",()=>{s(),Le(async()=>{Ne("Reiniciando la rad\
io…"),await l("restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await so(4e3);for(let D=0;D<12;D++){let W=await l("status").catch(()=>null);if(W&&W.backendRunning&&W.frontendRunning)return"La radio ya \
volvió. Dale unos segundos y debe sonar.";await so(2500)}throw Fe("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let ue=()=>!a("el").hidden||!a("eb").hidden,Ye=u=>{let D=Ba(e.zona(),new Date(
u*1e3));return Rt(Math.floor(D.m/60),D.m%60)};function ra(){let u=_e(),D=Re(),W=Date.now()/1e3;c(a("emi-t"),D==="yo"?"Tú, en vivo":u?u.t:"Mirando qué suena…"),c(a("emi-a"),D==="yo"?"La programación espera a que termi\
nes":u?[u.a,D?"en vivo":u.de?"de «"+u.de+"»":""].filter(Boolean).join(" · "):"");let ee=u&&!D?u.s:0,Me=ee?Math.max(0,Math.min(ee,W-u.en)):0,je=a("emi-pr");je.parentNode.hidden=!ee,je.style.transform=`scaleX(${ee?Me/ee:
0})`,c(a("emi-r1"),ee?_t(Me):""),c(a("emi-r2"),ee?_t(ee):""),a("emi-r1").parentNode.hidden=!ee;let Ie=a("emi-vivo");Ie.hidden=!D,D&&c(Ie,D==="yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu program\
a, usa «Música».":"Está transmitiendo "+D+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!D;let Ve=e.np()&&e.np().listeners&&e.np().listeners.current||0;a("emi-n").hidden=!Ve,c(a("emi-n"),Ve===
1?"1 oyente":Ve+" oyentes"),a("emi-salta").disabled=a("emi-pon").disabled=k||p!=="lista"}function fa(){let u=a("emi-dice"),D=a("p-radio");if(D.dataset.e=p==="cargando"&&S.length?"lista":p,u.textContent="",p==="cerrada"){
u.append(d("p","cb-aviso","Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí."));let W=d("a","cb-fuerte","Entrar al panel");W.href="/login",W.target="_blank",W.rel="noopener",u.append(W,T(
"Ya entré",()=>{p="nada",Se(!0)}))}else if(p==="error")u.append(d("p","cb-aviso","No se pudo hablar con la radio. Revisa el internet."),T("Intentar otra vez",()=>{p="nada",Se(!0)}));else if(p==="cargando"&&!S.length)u.append(
d("p","cb-aviso","Mirando cómo está la radio…"));else if(ae){let W=d("p","cb-aviso",ae.t);W.dataset.tono=ae.mal?"mal":"bien",u.append(W)}else if(le){let W=d("p","cb-aviso","La radio está apagada: no suena.");W.dataset.
tono="mal",u.append(W,T("Encenderla",fe,"cb-fuerte"))}ra(),(p==="lista"||S.length)&&(wa(),ya(),Ca()),ke(),j()}function wa(){let u=a("emi-cola");if(u.textContent="",!G.length){u.append(d("li","cb-vacio","La radio está eli\
giendo lo que sigue."));return}let D=Re();G.forEach(W=>{let ee=d("li"),Me=d("span","cb-emi-c");if(Me.append(d("b","",W.t),d("small","",[W.a,W.de?"«"+W.de+"»":W.pedida?"la pidió un oyente":"la pusiste tú"].filter(Boolean).
join(" · "))),ee.append(d("time","",W.va?"Enseguida":W.en&&!D?Ye(W.en):"Después"),Me),!W.va&&W.id){let je=d("button","cb-redondo");je.innerHTML=o.quitar,je.disabled=k,je.setAttribute("aria-label","Quitar «"+W.t+"»"),
je.onclick=()=>sa(W),ee.append(je)}u.append(ee)})}function ya(){let u=Ba(e.zona()),D=a("emi-dias"),W=a("emi-prog");if(D.dataset.de!==u.d+oe){D.dataset.de=u.d+oe,D.textContent="";for(let ze=0;ze<7;ze++){let na=lt(u.d,ze),
la=T(ze===0?"Hoy":ze===1?"Mañana":ot[Tt(na)-1].replace(/^./,b=>b.toUpperCase()),()=>{oe=ze,ya()},"");la.setAttribute("aria-pressed",String(ze===oe)),D.append(la)}}let ee=gt(u.d)+oe,Me=[];S.filter(ze=>ze.is_enabled&&!ze.
is_jingle&&Number(ze.num_songs)).forEach(ze=>(ze.schedule_items||[]).forEach(na=>{let la=bt(na.start_time),b=bt(na.end_time);yt(na,ee)&&Me.push({l:ze,p:la,q:b,x:na}),b<la&&b>0&&yt(na,ee-1)&&Me.push({l:ze,p:0,q:b,x:na,sigue:!0})})),
Me.sort((ze,na)=>ze.p-na.p||ze.q-na.q),W.textContent="";let je=Me.length;if(oe===0)for(let ze=Me.length-1;ze>=0;ze--)Me[ze].q>Me[ze].p&&u.m>=Me[ze].q+1&&Me.splice(ze,1);Me.forEach(({l:ze,p:na,q:la,x:b,sigue:q})=>{let Q=L(
ze),ye=oe===0&&u.m>=na&&(u.m<la||la<na),De=T("",()=>Q?e.misProgramas():U(ze.id),"cb-emi-p"),qe=d("span","cb-emi-c");qe.append(d("b","",ze.name),d("small","",(Q?"Tu programa":q?"Sigue desde anoche, hasta las "+se(pn(la)):
"Hasta las "+se(b.end_time))+(ye?" · ahora":""))),De.append(d("time","",q?"12:00 a. m.":Nt(b.start_time)),qe),De.insertAdjacentHTML("beforeend",Sn.ve);let aa=d("li");ye&&(aa.dataset.ya="true"),aa.append(De),W.append(aa)}),
Me.length||W.append(d("li","cb-vacio",je?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let Ie=te().filter(ze=>ze.is_enabled&&Number(ze.num_songs)&&!(ze.schedule_items||[]).length),Ve=Ie.
filter(ze=>ze.type==="default"&&!ze.is_jingle).map(ze=>"«"+ze.name+"»"),ge=Ie.filter(ze=>ze.type!=="default"||ze.is_jingle).map(ze=>"«"+ze.name+"» "+Ge(ze)),ta=x(S,ee),Xe=a("emi-resto");Xe.dataset.tono=ta.length?"ojo":
"",c(Xe,[ta.length?Za("No hay ninguna lista "+we(ta))+" La radio se queda en silencio.":Ve.length?(je?"El resto del día ":"Todo el día ")+(Ve.length>1?"se mezclan ":"suena ")+Ya(Ve)+".":"",ge.length?Za((ta.length||Ve.length?
"También ":"Entre canciones ")+(ge.length>1?"suenan ":"suena ")+Ya(ge)):""].filter(Boolean).join(" "))}function Ca(){let u=a("emi-l");u.textContent="",te().sort((D,W)=>Number(W.is_enabled)-Number(D.is_enabled)||D.name.localeCompare(
W.name,"es")).forEach(D=>{let W=d("li"),ee=T("",()=>U(D.id),"cb-emi-n"),Me=Ge(D);ee.append(d("b","",D.name),d("small","",[ht(Number(D.num_songs)||0),D.total_length?At(D.total_length):"",D.is_enabled?Me:"apagada"].filter(
Boolean).join(" · "))),W.dataset.si=String(!!D.is_enabled),W.append(ee,F(D)),u.append(W)})}a("emi-salta").onclick=Ae,a("emi-pon").onclick=()=>t(),a("emi-nueva").onclick=V,a("emi-sube").onclick=Te,a("emi-reinicia").onclick=
fe,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=y,["el","eb"].forEach(u=>a(u).addEventListener("click",D=>{D.target===a(u)&&(u==="el"?y:f)()})),setInterval(()=>{document.hidden||!e.seVe()||(ra(),
Date.now()-Z>12e3&&p==="lista"&&!k&&!ue()&&(Z=Date.now(),Se(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&p==="cerrada"&&e.seVe()&&(p="nada",Se(!0))});let Da=u=>Math.floor(
Date.parse(u)/1e3)||null,Ra=u=>new Date(u*1e3).toISOString();async function Na(u,D){if(u==="historial")return Ga(await l("history?start="+encodeURIComponent(Ra(Number(D.desde)||0))+"&end="+encodeURIComponent(Ra(Number(D.
hasta)||Date.now()/1e3)))).map(W=>Object.assign(O(W.song),{cuando:W.played_at,dura:W.duration||0,lista:W.playlist||"",locutor:W.streamer||"",antes:W.listeners_start||0,despues:W.listeners_end||0}));if(u==="transmisiones"){
let[W,ee]=await Promise.all([l("streamers/broadcasts?per_page=300"),l("files?searchPhrase=10_Programas").catch(()=>[])]),Me=new Map(Ga(ee).map(je=>[String(je.path).split("/").pop(),je]));return Ga(W).map(je=>{let Ie=Da(je.
timestampStart),Ve=je.recording&&Me.get(je.recording.path.split("/").pop()),ge=Ve&&!/^stream[\s_]+\d/i.test(Ve.title||"")?O(Ve):null;return{id:je.id,desde:Ie,hasta:je.timestampEnd?Da(je.timestampEnd):null,t:ge?ge.t:"",a:ge?
ge.a:"",s:je.streamer&&je.streamer.display_name||"",archivo:Ve?Ve.id:null,programa:null}})}if(u==="oir"&&Number(D.archivo))return e.oirPrograma(Number(D.archivo));throw Object.assign(new Error("no"),{motivo:"no"})}return{
abrir:()=>{oe=0,p!=="lista"||Date.now()-Z>4e3?Se(!0):fa()},trae:Na,abierta:ue,tecla:u=>u.key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(y(),!0):(f(),!0),_:()=>({e:p,cola:G,listas:S.map(u=>({id:u.id,n:u.name,si:u.is_enabled,
h:(u.schedule_items||[]).length,c:u.num_songs,o:u.backend_options})),todas:_?_.length:0,aviso:ae,ocupado:k,una:be})}}var Vt="audio/webm;codecs=opus",nr=[1e3,2e3,4e3,8e3,15e3],Ss=600*1e3,or=1600,As=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,pa={mic:'<\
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
V12l3.200 2"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},ir=e=>{
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),o=Math.floor(e/60)%60,w=e%60;return(a?a+":":"")+String(o).padStart(2,"0")+":"+String(w).padStart(2,"0")},Ts=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
round(e/1048576))+" MB",Ms=(e,a)=>`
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
    <section class="cb-frente" aria-label="Estado y micrófono">${Ti(pa)}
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${$i(pa)}${ii(pa)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${pa.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${pa.atras}</button>
      <div class="cb-a-dos">${Gi(pa)}${xo(pa)}</div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${Vn}${Qi}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-otra-on" aria-label="Otra página al aire. Quitar su sonido" hidden>Otra página${pa.quitar}</button><button type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden\
="true"></i><span></span></button></div>${Mi(pa)}${Ho(pa)}
        <div class="cb-mando">${Un}${Ci}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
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
${Fo(pa)}
${di()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${pa.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${pa.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${$o(pa)}
${ti(pa)}
${fi()}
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
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>${li}
      </section>
    </div>
    <div class="cb-espacio">${er(pa)}
${pi()}
    </div>
  </div>
${Go(pa)}${Do(pa)}${ki(pa)}${Wi(pa)}${ar(pa)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Cs=e=>Qa?`<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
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
    <li>No cierres la ventana de la Cabina: eso sí termina la transmisión.</li></ul>`,ks=(e,a)=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    ${Cs(a)}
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
</dd></dl>`]});function rr({CFG:e,letras:a,donde:o,limpiarTitulo:w,movil:s}){let C=document.getElementById("webdj-original");C&&(C.hidden=!0);let E=document.getElementById("footer");E&&(E.hidden=!0);let l=document.createElement(
"div");l.innerHTML=Ms(a,e).trim(),o.insertAdjacentElement("afterbegin",l.firstChild);let m=document.getElementById("cb"),c=n=>document.getElementById("cb-"+n),d={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{d=Object.assign(d,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in d&&(s?d.microfono=d.mic:d.mic&&d.vol>130&&(d.vol=100),delete d.mic);let T=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(d))}catch{}},p="lista",G=!1,S=!1,_=!1,le=0,oe=0,ae=null,R=null,Z=null,k=!1,O=0,g=0,L=0,te=0,Se=0,ne=!1,J=null,Le=null,Fe=!1,Ne=null,oa=null,Re=null,_e=null,Be=!1,ie=-99,Pe="",Ae=null,sa,Ke,se,Ue,
$e,Ge,x,we,Oe,Qe,F,be,pe,xe=s||Qa||/^Linux (arm|aarch)/i.test(navigator.platform)&&!/CrOS/.test(navigator.userAgent),ve=null,r=null,P=!1,U=0,y=0,re=!1,Ee,ke=d.microfono||"",ca=0,Ze=0,ua=!1,i=!1,V="",me=0,h=new Set,z=new Float32Array(
1024);function B(){let n=navigator.audioSession;if(!n)return;let M=ve||U?"play-and-record":p==="lista"?"auto":"playback";if(n.type!==M)try{n.type=M}catch{}}function Y(){if(B(),!Ae){Ae=new(window.AudioContext||window.webkitAudioContext);
let n=ea=>{let da=Ae.createGain();return da.gain.value=ea,da},M=()=>{let ea=Ae.createDynamicsCompressor();return ea.threshold.value=-3,ea.knee.value=0,ea.ratio.value=20,ea.attack.value=.002,ea.release.value=.2,ea};sa=n(1),
Ke=n(1),se=n(0),Ue=M(),$e=Ae.createMediaStreamDestination();try{$e.channelCount=2}catch{}sa.connect(Ke),Ke.connect(Ue),Ue.connect($e),Ge=n(d.vol/100),Qe=n(1),x=Ae.createBiquadFilter(),x.type="highpass",x.frequency.value=
80,we=Ae.createDynamicsCompressor(),we.threshold.value=-26,we.knee.value=14,we.ratio.value=3,we.attack.value=.005,we.release.value=.25,F=Ae.createAnalyser(),F.fftSize=1024,pe=Ae.createAnalyser(),pe.fftSize=256,pe.smoothingTimeConstant=
.72,Ge.connect(F),Ge.connect(pe);let N=ha.conectar({ctx:Ae,G:n,maestro:sa});Oe=N.entra,N.sale.connect(Qe),Qe.connect(sa);let he=R=qa.conectar({ctx:Ae,voz:N.oreja,G:n,limitador:M});N.sonidos.connect(he),N.oreja.connect(se);
let He=n(1);He.connect(he),_e={ctx:Ae,bus:Ke,casa:he,maestro:sa,intimo:se,musica:He,G:n,limitador:M},X(),be=Ae.createAnalyser(),be.fftSize=512,Ue.connect(be),ga.conectar({ctx:Ae,maestro:sa,casa:He,G:n});let Je=Ae.createConstantSource();
Je.offset.value=0,Je.connect(sa),Je.start(),setTimeout(ha.son.preparar,s?600:1500)}return Ae.state!=="running"&&Ae.resume().catch(()=>{}),Ae}function X(){if(Ae){try{Ge.disconnect(x)}catch{}try{Ge.disconnect(Oe)}catch{}x.
disconnect(),we.disconnect(),d.modo==="mesa"?Ge.connect(Oe):(Ge.connect(x),x.connect(we),we.connect(Oe))}}let Ce=()=>(d.modo!=="mesa"||Ea.dentro().length>0)&&!qa.sinEco(),v=(n,M,N=.02)=>{Ae&&n.gain.setTargetAtTime(M,Ae.currentTime,
N)};async function t(n){if(P)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return za("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;P=!0,U++,B(),
Y(),ja(),!ua&&!n&&za("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let M=setTimeout(()=>{P=!1,ja(),za("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérra\
lo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),N=d.modo!=="mesa",he={echoCancellation:Ce()&&(s||"all"),noiseSuppression:N,autoGainControl:N,channelCount:{ideal:N?1:2}},He=async()=>{try{return await navigator.
mediaDevices.getUserMedia({audio:he})}catch(ea){if(he.echoCancellation!=="all"||/NotAllowed|Security|NotFound|Overconstrained/.test(ea.name))throw ea;return he.echoCancellation=!0,navigator.mediaDevices.getUserMedia({audio:he})}};
await $();let Je=H();Je?he.deviceId={exact:Je.id}:ke&&(he.deviceId={exact:ke});try{let ea;try{ea=await He()}catch(Ta){if(!he.deviceId||!/NotFound|Overconstrained/.test(Ta.name))throw Ta;ke="",delete he.deviceId,ea=await He()}
!s&&!he.deviceId&&(await $(),Je=H(),Je&&j(ea.getAudioTracks()[0].label)!==Je.n&&(ea.getTracks().forEach(Ta=>Ta.stop()),he.deviceId={exact:Je.id},ea=await He()));let da=de();return f(),ve=ea,r=Ae.createMediaStreamSource(ea),
r.connect(Ge),Ee=Ae.createAnalyser(),Ee.fftSize=1024,r.connect(Ee),ca=Date.now(),Ze=0,ea.getAudioTracks()[0].addEventListener("ended",()=>{ve===ea&&(y=Date.now(),f(),qa.cerrado(),za("El micrófono se desconectó. Conéctalo\
 y toca el círculo.","mal"),ja(),p==="graba"&&!k&&Aa.corte(),p!=="lista"&&A())}),fa=Date.now(),ra=-99,da!==de()&&(re=!1),await K(),!0}catch(ea){let da=ea&&ea.name;return za(da==="NotAllowedError"||da==="SecurityError"?s?
"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micr\
ófono y vuelve a intentar.":da==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":da==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pu\
do abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(M),P=!1,U--,ja()}}function f(){if(r){try{r.disconnect()}catch{}r=null}if(ve){let n=ve;ve=null,n.getTracks().forEach(M=>M.stop())}
B()}function A(){setTimeout(()=>{if(xe&&document.hidden)return A();!ve&&p!=="lista"&&t().then(n=>{n||A()})},2500)}let j=n=>n.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").
replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),I=[],ce=0;async function $(){let n=[];try{n=await navigator.mediaDevices.enumerateDevices()}catch{}qa.leer(n),n=n.filter(N=>N.kind==="audioinput"&&N.label);let M=n.
find(N=>N.deviceId==="default");I=n.filter(N=>N.deviceId&&!/^(default|communications)$/.test(N.deviceId)).map(N=>({id:N.deviceId,n:j(N.label),raro:As.test(N.label),equipo:!!M&&M.label.endsWith(N.label)})),I.sort((N,he)=>N.
raro-he.raro||he.equipo-N.equipo)}let H=()=>I.find(n=>n.id===ke)||(s?null:I[0])||null;async function K(){if(await $(),!I.length)return;let n=c("cual");n.textContent="";let M=(he,He)=>{let Je=document.createElement("optio\
n");Je.value=he,Je.textContent=He,n.appendChild(Je)};s&&M("","El de este equipo"),I.forEach(he=>M(he.id,he.n+(he.equipo?" (el de este equipo)":he.raro?" · programa, no micrófono":"")));let N=ve&&!s&&I.find(he=>he.n===de());
n.value=(N||H()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{qa.antes(),clearTimeout(ce),ce=setTimeout(async()=>{await $(),await K(),
qa.cambio()},250)});let de=()=>ve?j(ve.getAudioTracks()[0].label):"",Te=!1,fe=(n,M)=>{V=n,Te=!!M,me=Date.now()+7e3,za(n,"ojo")};async function ue(){if(ua||s||p!=="lista")return;ua=!0;let n=de(),M=ke;h.add(n),za(`«${n}» \
no da sonido. Pruebo otro micrófono…`,"ojo");let N=new Set([n]);for(let{id:he,n:He}of I.slice())if(!(N.has(He)||!ve||p!=="lista")&&(N.add(He),ke=he,!!await t())){for(let Je=0;Je<14&&!Ze;Je++)await new Promise(ea=>setTimeout(
ea,100));if(Ze){ua=!1,fe(`«${n}» no da sonido, así que puse «${He}». Habla para probarlo.`),qa.abierto();return}h.add(He)}ve&&p==="lista"&&(ke=M,await t()),ua=!1,i=!0}let Ye=0,ra=-99,fa=0,wa=0,ya=0,Ca=0,Da=0,Ra=()=>{
F.getFloatTimeDomainData(z);let n=0,M=0;for(let N of z){n+=N*N;let he=Math.abs(N);he>M&&(M=he)}return M>.985&&(wa=Date.now()),10*Math.log10(n/z.length+1e-10)};function Na(n){if(!(!ve||Ae.state!=="running")){Ee.getFloatTimeDomainData(
z);for(let M of z)if(M>1e-5||M<-1e-5){!Ze&&d.microfono!==ke&&(d.microfono=ke,T()),Ze=n;return}}}let u=Qa?!Yt():!xe;function D(){if(!ve||k||Ae.state!=="running")return!1;let n=ve.getAudioTracks()[0],M=Date.now()-Math.max(
Ze,ca);return M<(document.hidden?400:700)||u&&!n.muted&&n.readyState==="live"&&M<(xe?8e3:2e4)}let W=0;setInterval(ee,100);function ee(){if(!Ae)return;let n=W=Date.now();p!=="lista"&&Ae.state!=="running"&&n-Ye>1200&&(Ye=n,
qa.revisar(),Ae.resume().catch(()=>{}),za("El sonido se detuvo. Lo estoy encendiendo otra vez…","mal"));let M=p==="graba",N=M&&Aa.enPausa(),he=Be=Ea.medir(),He=Ea.privado(),Je=p==="lista"?"":Ea.nombres(),ea=[p,k,!!ve,N].
join();if(ea!==Pe&&(Pe=ea,Ea.cambio()),he&&!Z&&Wa.habla(),!ve){ie=-99,ga.nivelar(he),Fa.nivelar(he),ha.son.nivelar(he),st.voz(!1),m.style.setProperty("--n",0),M&&!P&&za(N?"En pausa: no se está grabando nada.":"Se graba \
sin tu voz. Toca el círculo para abrir tu micrófono.","ojo");return}let da=ie=Ra();Na(n);let Pa=n-Math.max(Ze,ca);M&&xe&&!k&&!N&&!P&&Ze&&Pa>2e3&&Aa.corte(),!Ze&&Pa>1500&&!i&&!ua&&!s&&p==="lista"&&ue(),ra=Math.max(ra-1.1,
da),da>-52&&(fa=n),da>-38&&(ya=n,re=!0);let Ta=!k&&n-ya<900;(Ta||Fa.suena())&&!Z&&Wa.habla(),ga.nivelar(Ta||he),Fa.nivelar(Ta||he),ha.son.nivelar(Ta||he),st.voz(!k&&da>-38),qa.vigilar(n),m.style.setProperty("--n",Math.max(
0,Math.min(1,(da+58)/46)).toFixed(2));let Ia=String(k&&p!=="lista"&&n-ya<700);m.dataset.habla!==Ia&&(m.dataset.habla=Ia);let nt=k&&p==="aire"&&Xe<.01&&!ga.cancion()&&!ga.separador()&&!ha.son.suenan()&&!Fa.suena();nt||(Da=
n),!(q||P||ua||n-Ca<700)&&(Ca=n,N?za("En pausa: no se está grabando nada.","ojo"):k?za(n<me&&Te?V:He?M?"Hablan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":Je?"Tu micrófono \
está cerrado. Se oye a "+Je+(ga.cancion()?" y la música.":"."):Fa.suena()?"Micrófono cerrado: se oye la otra página"+(ga.cancion()?" y la música.":"."):ga.cancion()?"Micrófono cerrado: solo se oye la música.":ha.son.
fondo()&&ha.son.suenan()?"Micrófono cerrado: solo se oye el fondo.":nt?"Micrófono cerrado y sin música: la radio está en silencio.":M?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyentes no te es\
cuchan.",n-Da>4e3&&!Je&&!He?"mal":"ojo"):Pa>2500&&!(s&&Ze)?za(Ze?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un bo\
tón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):n<me&&(Te||!re)?za(V,"ojo"):n-fa>3500?za(p==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hab\
lando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):n-wa<1800?za("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):ra<-34?za("Se oye bajito. Acércat\
e o sube el volumen del micrófono.","ojo"):p==="volviendo"?za("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):za(p==="aire"?"Te están oyendo bien.":M?"Se está grabando bien.":Aa.para()==="gr\
abar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))}let Me=c("fuego"),je=Me.getContext("2d"),Ie=new Uint8Array(128),Ve=window.matchMedia&&matchMedia("(prefers-reduc\
ed-motion: reduce)").matches,ge=0,ta=0,Xe=0,ze=c("nivel"),na=new Float32Array(72);function la(){let n=Me.clientWidth||260,M=Math.min(window.devicePixelRatio||1,2);ge=n,Me.width=Me.height=Math.round(n*M),je.setTransform(M,
0,0,M,0,0)}function b(n){if(requestAnimationFrame(b),document.hidden||n-ta<32)return;ta=n,(!ge||Me.clientWidth!==ge)&&la();let M=ge/2,N=ge*.315,he=!!(Ae&&ve),He=p==="aire";he&&pe.getByteFrequencyData(Ie),je.clearRect(0,0,
ge,ge),je.lineCap="round";for(let Je=0;Je<72;Je++){let ea=Math.abs((Je+36)%72-36)/36,da=he?Math.pow(Ie[2+Math.floor(ea*58)]/255,1.5):0,Pa=Ve?.05:.05+.035*Math.sin(n/700+Je*.7);na[Je]+=(Math.max(da,Pa)-na[Je])*.38;let Ta=Je/
72*Math.PI*2+Math.PI/2,Ia=3+na[Je]*ge*.15,nt=Math.cos(Ta),pt=Math.sin(Ta);je.strokeStyle=k?"rgba(180,160,200,.35)":`hsla(${8+na[Je]*42},100%,${46+na[Je]*24}%,${he?.95:.4})`,je.lineWidth=ge*.0135,je.beginPath(),je.moveTo(
M+nt*N,M+pt*N),je.lineTo(M+nt*(N+Ia),M+pt*(N+Ia)),je.stroke()}if(Ae){be.getFloatTimeDomainData(z);let Je=0;for(let ea=0;ea<512;ea++){let da=Math.abs(z[ea]);da>Je&&(Je=da)}Xe=Math.max(Je,Xe*.9),ze.style.transform=`scaleX(${Math.
min(1,Math.pow(Xe,.6)).toFixed(3)})`}if(He||p==="graba"&&!Aa.enPausa()){let Je=.5+.5*Math.sin(n/420);je.strokeStyle=`rgba(${He?"255,70,20":"251,238,214"},${.25+Je*.35})`,je.lineWidth=2,je.beginPath(),je.arc(M,M,N-5,0,7),
je.stroke()}}requestAnimationFrame(b);let q=null,Q=null,ye=n=>m.querySelectorAll("[data-grabarme]").forEach(M=>La(M,n));function De(){if(q||p!=="lista")return;if(Q){Q.pause(),Q=null,ja();return}if(!ve||!window.MediaRecorder)
return;let n=MediaRecorder.isTypeSupported(Vt)?Vt:"",M=new MediaRecorder($e.stream,n?{mimeType:n}:{}),N=[];q=M;let he=6,He=()=>{ye(he?"Habla ahora… "+he:"Un momento…"),za("Grabando tu prueba. Solo la oyes tú.","bien"),
he-- >0?setTimeout(He,1e3):M.stop()};M.ondataavailable=Je=>{Je.data.size&&N.push(Je.data)},M.onstop=()=>{q=null;let Je=URL.createObjectURL(new Blob(N,{type:M.mimeType})),ea=new Audio(Je);Q=ea,qa.por(ea),ea.onended=ea.onpause=
()=>{URL.revokeObjectURL(Je),Q===ea&&(Q=null),ja()},ea.play().catch(()=>{Q=null,ja()}),ja()},M.start(),He()}let qe=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",aa=(n,M)=>JSON.
stringify({type:"hello",data:{mime:Vt,user:n.u,password:n.p,audio:{channels:2,bitrate:M}}});function ba(n,M){let N=String(n&&n.reason||"");return/auth/i.test(N)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la d\
e locutor no es la del panel."}:/hello/i.test(N)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(N)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:
navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:M?"La emisora cortó la conexión"+(N?" («"+N+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let va=()=>{
let n=c("usuario").value.trim(),M=c("clave").value;return n&&M?{u:n,p:M}:null};function ka(){let n=va();if(!n)return xt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let M=c("comprobar");return M.
disabled=!0,M.textContent="Comprobando…",xt(""),new Promise(N=>{let he=!1,He=!1,Je=0,ea=(Pa,Ta,Ia)=>{He||(He=!0,clearTimeout(Je),M.disabled=!1,M.textContent="Comprobar la clave",Fe=Pa,xt(Ta,Ia),Pa&&Va(n),ja(),N(Pa))},da;
try{da=new WebSocket(qe(),"webcast")}catch{ea(!1,"No se pudo llegar a la emisora.","mal");return}Je=setTimeout(()=>{try{da.close()}catch{}ea(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),da.onopen=()=>{he=
!0,da.send(aa(n,128)),setTimeout(()=>{da.readyState===1&&(ea(!0,"Clave correcta. No salió nada al aire.","bien"),da.close(1e3))},or)},da.onclose=Pa=>{let Ta=ba(Pa,he);ea(!1,Ta.t,"mal")}})}function Va(n){if(d.usuario=n.u,
T(),Fe=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:n.u,password:n.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function xa(){
if(p==="graba")return Aa.terminar();if(p==="lista"&&Aa.para()==="grabar")return Aa.empezar();if(p!=="lista")return jt();if(Ja(""),ko.enOtra())return ko.avisarOtra();if(!window.MediaRecorder||!MediaRecorder.isTypeSupported(
Vt))return Ja(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(Y(),
!c("titulo").value.trim())return Ja("Ponle nombre a tu programa.","titulo");if(!va())return Ja("Falta tu clave de locutor.",c("usuario").value.trim()?"clave":"usuario");Wa.sostener();let n=M=>(Wa.soltar(),Ja(M));if(!ve){
if(!await t())return n("Primero hay que abrir el micrófono.");qa.abierto()}if(Q&&Q.pause(),Ne&&Ne.live&&Ne.live.is_live&&(await Lt(),Ne&&Ne.live&&Ne.live.is_live))return n("Ahora mismo hay alguien al aire. Si eras tú, e\
spera medio minuto y vuelve a tocar.");tt(S),re||k?ia():Xa()}function Oa(){tt(!1),S&&ve&&(f(),qa.cerrado())}function Xa(n=ia,M="Salir así"){let N=0,he=He=>()=>{clearInterval(N),$a(),He()};vt("Di unas palabras","<p>Todav\
ía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",he(()=>Ja("Elige otro micrófono y habla para probarlo.","cual"))],[M,he(
n)]]),N=setInterval(()=>{c("hoja").hidden?clearInterval(N):re&&he(n)()},150)}let We=0;function ia(){let n=k?5:3;p="conectando",ga.cerrar(),Ha("mic"),ja(),window.scrollTo(0,0);let M=()=>vt("Sales al aire en",`<p class="cb\
-cuenta" id="cb-cuenta">${n+1}</p><p>${k?"<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(k?[["Abrir mi micrófono",
()=>{S=!1,tt(!1),M()}]]:[]).concat([["Todavía no",()=>{clearTimeout(We),Wa.soltar(),p="lista",Oa(),$a(),ja()}]]));M();let N=()=>{let he=c("cuenta");if(he&&(he.textContent=n),n-- >0){We=setTimeout(N,1e3);return}Ft=c("mic"),
$a(),Le=va(),O=0,g=0,L=0,Se=0,ne=!1,ma()};N()}function ma(){clearTimeout(te),te=0;let n=Number(d.kbps)||128,M={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};J=M,ja();try{M.ws=new WebSocket(qe(),"webcast")}catch{return kt(
M,null)}let N=setTimeout(()=>{if(!M.abierto){try{M.ws.close()}catch{}kt(M,null)}},12e3);M.ws.onopen=()=>{if(clearTimeout(N),M.abierto=!0,J!==M){M.ws.close(1e3);return}M.ws.send(aa(Le,n)),M.rec=new MediaRecorder($e.stream,
{mimeType:Vt,audioBitsPerSecond:n*1e3}),M.rec.ondataavailable=he=>{he.data.size&&M.ws.readyState===1&&M.ws.send(he.data)},M.rec.start(1e3),setTimeout(()=>{J===M&&M.ws.readyState===1&&Ua(M)},or)},M.ws.onclose=he=>{clearTimeout(
N),kt(M,he)}}function Ua(n){n.seguro=!0;let M=p==="volviendo";if(p="aire",L=0,O||(O=Date.now()),Va(Le),xt(""),mo(),!M){mr(),bo(),d.emisiones=[{en:Date.now(),t:d.titulo,h:d.habla}].concat(d.emisiones||[]).slice(0,80),T();
try{history.pushState({afCabina:1},"")}catch{}}An(),ga.alDia(),ja(),setTimeout(Lt,4e3),ha.son.alistarFondo(),document.hidden&&!Z&&(Z={en:Date.now(),reloj:Ae.currentTime,cayo:!1},Wa.sale())}function kt(n,M){if(n.fin)return;
if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}if(J!==n||(J=null,G))return;let N=ba(M,n.abierto);if(!O||N.clave){rt(!!O?N.t:""),N.clave&&(Fe=!1,xt(N.t,"mal")),Ja(N.t,N.clave?"clave":"");return}if(Z&&
(Z.cayo=!0),p="volviendo",ne=!1,L||(L=Date.now(),g=0),Date.now()-L>Ss&&!Z){rt("Se perdió la conexión y no se pudo volver.");return}te=setTimeout(ma,nr[Math.min(g++,nr.length-1)]),ja()}window.addEventListener("online",()=>{
p==="volviendo"&&!J&&!G&&(clearTimeout(te),ma())});function dt(){clearTimeout(te),te=0;let n=J;if(J=null,G=!0,L=0,p="volviendo",ne=!1,n){if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}try{n.ws.close(
1e3)}catch{}}ja()}function en(){G=!1,g=0,tt(!0),ma()}function jt(){if(p==="conectando"){rt("");return}vt("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",$a],["Sí, termi\
nar",()=>{$a(),v(Ke,0,.25),setTimeout(()=>{rt("fin"),v(Ke,1)},900)},"fuerte"]])}function rt(n){ft.porque(n==="fin"?"":n),Ea.privado()&&Ea.secreto(!1),clearTimeout(te),clearTimeout(We),te=0;let M=O?(Date.now()-O)/1e3:0,N=J;
if(J=null,Le=null,M&&d.emisiones&&d.emisiones[0]&&(d.emisiones[0].fin=Date.now(),T()),N){if(N.fin=!0,N.rec&&N.rec.state!=="inactive")try{N.rec.stop()}catch{}try{N.ws.close(1e3)}catch{}}G=!1,Wa.soltar(),p="lista",O=0,M&&(S=
!1),Oa(),M&&(ga.callar(),ha.acabo(),Fa.quitar()),oa&&(oa.release().catch(()=>{}),oa=null);let he=br();try{history.state&&history.state.afCabina&&history.back()}catch{}ja(),Lt(),M&&he.then(He=>{Re=He,vt(n==="fin"?"Program\
a terminado":"Se cortó el programa",`<p>${n==="fin"?"Gracias por servir. La radio ya sigue con su programación.":n}${M>15?" Lo que salió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al ai\
re</dt><dd>${ir(M)}</dd>${Se?`<dt>Máximo de oyentes</dt><dd>${Se}</dd>`:""}${He?`<dt>Tu copia</dt><dd>${Ts(He.peso)}</dd>`:""}</dl>`,(He?[["Descargar la copia",()=>{let Je=document.createElement("a");Je.href=He.url,Je.download=
He.nombre,document.body.appendChild(Je),Je.click(),Je.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{$a(),Ka.abrir()}]],M>15?[["Ver el reporte",an]]:[],[["Listo",$a,"fuerte"]]))})}function an(){$a();let n=ft.reporte();
Ha("reportes"),n.then(M=>{M&&m.dataset.vista==="reportes"&&st.irA("reportes","/"+M)})}let qt=null,fo="",Ut=0,po=n=>{fo=n.title+"|"+n.artist,Ut=0,J&&J.ws&&J.ws.readyState===1&&J.ws.send(JSON.stringify({type:"metadata",data:n}))};
function mo(){let n=c("titulo").value.trim(),M=c("habla").value.trim();d.titulo=n,d.habla=M,T(),qt={title:n||"En vivo",artist:M||e.station},po(qt)}function pr(){if(p!=="aire"||!qt)return;let n=d.anuncia!==!1&&k&&ga.cancion(),
M=n?{title:n.t,artist:n.f?e.station:n.a||e.station}:qt;M.title+"|"+M.artist===fo?Ut=0:Ut?Date.now()-Ut>1400&&po(M):Ut=Date.now()}function bo(){let n=c("titulo").value.trim(),M=c("habla").value.trim();n&&(d.recientes=[{t:n,
h:M}].concat((d.recientes||[]).filter(N=>N.t!==n)).slice(0,5),T(),tn())}function tn(){let n=c("recientes"),M=(d.recientes||[]).filter(N=>N.t!==c("titulo").value.trim());n.textContent="",n.hidden=!M.length||p!=="lista",M.
forEach(N=>{let he=document.createElement("button");he.type="button",he.textContent=N.t,he.onclick=()=>{c("titulo").value=N.t,c("habla").value=N.h||"",d.titulo=N.t,d.habla=N.h||"",T(),tn()},n.appendChild(he)})}let nn=null;
function mr(){if(d.copia)try{let n=new MediaRecorder($e.stream,{mimeType:Vt,audioBitsPerSecond:128e3}),M=[];n.ondataavailable=N=>{N.data.size&&M.push(N.data)},n.start(5e3),nn={r:n,partes:M,t:c("titulo").value.trim(),d:new Date}}catch{
nn=null}}function br(){let n=nn;return nn=null,n?(Re&&(URL.revokeObjectURL(Re.url),Re=null),new Promise(M=>{let N=()=>{let he=new Blob(n.partes,{type:"audio/webm"}),He=n.d,Je=ea=>String(ea).padStart(2,"0");M(he.size?{url:URL.
createObjectURL(he),peso:he.size,nombre:(n.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+He.getFullYear()+"-"+Je(He.getMonth()+1)+"-"+Je(He.getDate())+" "+Je(He.getHours())+"."+Je(He.getMinutes())+".webm"}:null)};
if(n.r.state==="inactive")N();else{n.r.onstop=N;try{n.r.stop()}catch{N()}}})):Promise.resolve(null)}let ho=0,vo=0;function Lt(){return clearTimeout(ho),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(n=>n.ok?
n.json():Promise.reject()).then(n=>{Ne=n,vo=Date.now();let M=n.listeners&&n.listeners.current||0,N=!!(n.live&&n.live.is_live);p==="aire"&&(Se=Math.max(Se,M),N&&(ne=!0)),c("oyentes").innerHTML=pa.gente+" "+M+(M===1?" oyen\
te":" oyentes"),c("oyentes").hidden=!1,on()}).catch(()=>{Ne=null,on()}).then(()=>{ho=setTimeout(Lt,p==="aire"&&!ne?4e3:12e3)})}function on(){let n=Ne&&Ne.now_playing&&Ne.now_playing.song,M=c("suena");if(p==="graba")M.textContent=
"La radio sigue con lo suyo: esto no sale al aire.";else if(p==="aire")M.textContent=ne?u?s||Qa?"Estás en toda la radio. Puedes leer en otra aplicación: sigues al aire.":"La emisora confirma: estás en toda la radio. Pu\
edes mirar otras páginas.":"Estás en toda la radio. Si sales de aquí, tu música sigue.":"Entrando… los oyentes te oirán en unos segundos.";else if(p==="volviendo")M.textContent=G?"Suena la programación. Al volver \
entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(p==="conectando")M.textContent="Entrando a la emisora…";else if(!Ne)M.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"\
No se pudo consultar la emisora. Reintentando…";else if(Ne.live&&Ne.live.is_live)M.textContent="Ahora mismo hay alguien al aire: "+(w(n&&n.title)||"programa en vivo");else{let N=Math.round((Ne.now_playing&&Ne.now_playing.
remaining||0)-(Date.now()-vo)/1e3);La(M,"En la radio suena "+(w(n&&n.title)||"la programación")+(N>0?" · le quedan "+Math.floor(N/60)+":"+String(N%60).padStart(2,"0"):""))}}async function An(){try{navigator.wakeLock&&p!==
"lista"&&!oa&&(oa=await navigator.wakeLock.request("screen"),oa.addEventListener("release",()=>{oa=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(p==="graba"&&Aa[document.hidden?"sale":"vuelve"](),document.
hidden){(p==="aire"||p==="volviendo")&&Ae&&(Z={en:Date.now(),reloj:Ae.currentTime,cayo:!1},Wa.sale());return}let n=Z;Z=null,An(),Ae&&Ae.state!=="running"&&Ae.resume().catch(()=>{}),p==="lista"?Lt():n&&hr(n)});let go=n=>n<
60?Math.round(n)+" segundos":Math.floor(n/60)+" min "+Math.round(n%60)+" s";function yo(){ve&&!k&&setTimeout(()=>{p!=="lista"&&ve&&!k&&!P&&!document.hidden&&(xe?Date.now()-Ze>1200||ve.getAudioTracks()[0].muted:!D())&&t(!0)},
1300)}function hr(n){let M=(Date.now()-n.en)/1e3,N=Wa.vuelve()||{canciones:[],nada:0},he=M-(Ae.currentTime-n.reloj),He=N.canciones,Je="la radio siguió con su programación.",ea=Qa&&!k&&N.sinVoz>3e3?Yt()?" Tu voz se cort\
ó al salir: para que siga, abre la Cabina en Safari, no desde su ícono.":" Tu voz se cortó "+go(N.sinVoz/1e3)+": otra aplicación usó el sonido, o no abriste la Cabina en Safari.":"";if(yo(),N.cedida){Et("Volviste al\
 aire"+(ha.son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+Je+" Abre tu micrófono para hablar.",!0);return}if(n.cayo){Et((p==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la c\
onexión un momento y "+Je,!0);return}if(he>7){Et("Sigues al aire. Tu teléfono detuvo la Cabina "+go(he)+" y en ese rato "+Je+ea,!0);return}M<3||!s&&!He.length&&!N.fondo&&!n.cerro||Et("Sigues al aire. "+(He.length?"Mien\
tras no estabas siguió tu música: «"+He[He.length-1]+"».":N.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":ea?"":"Nada se cortó.")+(k?" Tu micrófono está cerrado.":ea),!0)}window.addEventListener(
"beforeunload",n=>{(p==="aire"||p==="volviendo"||p==="graba"||Aa.subiendo()||Ea.dentro().length)&&(n.preventDefault(),n.returnValue="")}),window.addEventListener("popstate",()=>{if(!(ga.atras()||wo.atras())&&(p==="aire"||
p==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}jt()}});let wo=bi(),Tn=n=>document.documentElement.classList.toggle("cb-tapado",n||!c("hoja").hidden||ga.abierta()||Aa.abierta()||Ka.abierta()||Ea.abierta()||
zt.abierta()),rn=(n,M)=>ft.anota(n,M),ga=Qo({anota:rn,$:c,I:pa,CFG:e,O:d,recordar:T,motor:Y,limpiarTitulo:w,movil:s,tapar:Tn,ver:n=>Ha(n),alAire:()=>p!=="lista",hablaLuego:()=>_&&zn(),sinFonos:()=>p!=="lista"&&!!ve&&!k&&
!qa.oye(),sinMusica:()=>Er(),empieza:()=>ha.son.pararFondo()}),Mn=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},qa=ri({$:c,O:d,recordar:T,motor:Y,suave:v,hoja:vt,cerrarHoja:$a,abrirMic:t,avisar:n=>fe(n,!0),pintar:()=>ja(),
yo:()=>({fase:p,mudo:k,flujo:ve,crudo:Ee,senal:Ze,mics:I,ocupado:!!q||P||ua})}),ha=ni({anota:rn,$:c,O:d,recordar:T,motor:Y,movil:s,mesa:()=>ga,pintar:()=>ja(),yo:()=>({aire:p!=="lista",graba:p==="graba",abierto:!!ve,oye:qa.
oye()})}),Wa=si({movil:xe,foto:e.logo,mirar:()=>{Date.now()-W>150?ee():(Na(Date.now()),Be=Ea.medir())},mesa:()=>ga,pausar:()=>Aa.alternar(),son:()=>ha.son,sinPrueba:()=>ha.dejarPrueba(),ceder:dt,retomar:en,yo:()=>({aire:p===
"aire"||p==="volviendo",graba:p==="graba",pausa:p==="graba"&&Aa.enPausa(),mudo:k,abierto:!xe&&!k&&(!!ve||Date.now()-y<1e4),parado:!!Ae&&Ae.state!=="running",voz:D()||Ea.acompanan(),habla:Math.max(ve&&!k?ya:0,Fa.cuando(),
Ea.cuando()),otra:Fa.puesta(),suena:!!ga.cancion()||!!ga.separador()||ha.son.suenan()>0||Fa.suena(),cancion:ga.cancion()})}),Fa=No({$:c,O:d,movil:s,motor:Y,piezas:()=>_e,avisar:n=>fe(n,!0),pintar:()=>ja(),anota:rn}),Cn=window.
AF_WEB||e.webOrigin,st=mi({$:c,web:Cn,ver:n=>Ha(n),seVe:n=>(window.innerWidth<900||qn()?m.dataset.vista:n==="guion"?m.dataset.centro:m.dataset.derecha)===n,sinLeer:vr,pantalla:n=>{m.dataset.pantalla=String(n),ln()},trae:(n,M)=>zt.
trae(n,M),yo:()=>{let n=ga.cancion(),M=ga.queda();return{alAire:p==="aire"||p==="volviendo",desde:O||null,microfono:ve?k?"cerrado":"abierto":"apagado",cancion:n?n.t:null,quedan:n&&M?Math.round(M):null}}});function vr(n){
kn=n,m.querySelectorAll(".cb-cuantos").forEach(M=>{M.hidden=!n,La(M,n>99?"99+":String(n))}),c("ver-mens").setAttribute("aria-label",n?"Mensajes, "+n+" sin leer":"Mensajes"),To()}let kn=0,sn={$:c,I:pa,CFG:e,O:d,recordar:T,
motor:Y,movil:s,limpiarTitulo:w,hoja:vt,cerrarHoja:$a,tapar:Tn,atras:wo,faltar:n=>Ja(n),contarle:(n,M)=>Et(n,!!M),pintar:()=>ja(),mesa:()=>ga,efectos:()=>ha,audifonos:qa,casa:()=>R},Ka=Oo(Object.assign({hizo:(...n)=>ft.hizo(
...n),grabadora:()=>Aa,zona:()=>Ne&&Ne.station&&Ne.station.timezone||"America/Chicago",aire:()=>p!=="lista"&&p!=="graba",grabar:()=>{Ha("mic"),Aa.elegir("grabar"),window.scrollTo(0,0)}},sn)),Eo=!1,Aa=ji(Object.assign({pronto:n=>{
Eo=n,Ea.cambio()},guardada:n=>ft.guardada(n),programas:()=>Ka,abrirMic:n=>t(n),voz:n=>tt(n),habla:()=>{S=!1},despierta:()=>An(),sigueFuera:()=>u,esperarVoz:n=>Xa(n,"Grabar así"),nodo:()=>Ue,chorro:()=>$e.stream,yo:()=>({
aire:p==="aire"||p==="volviendo",mudo:k,callado:S,flujo:ve,oida:re,conSenal:Ze}),fase:n=>{n==="lista"&&Ea.privado()&&Ea.secreto(!1),p=n,Ca=0,n==="graba"?u&&Wa.sostener():n==="lista"&&(Wa.soltar(),Fa.quitar()),n==="graba"&&
Ha("mic"),Ea.cambio()},suelta:()=>{S=!1,Oa(),oa&&(oa.release().catch(()=>{}),oa=null)}},sn)),Ea=Ji(Object.assign({cb:m,web:Cn,correo:(...n)=>st.correo(...n),nodos:()=>_e,anota:rn,hizo:(...n)=>ft.hizo(...n),silenciar:n=>tt(
n),aMensajes:()=>Ha("mensajes"),yo:()=>({fase:p,mudo:k,flujo:ve,pausa:p==="graba"&&Aa.enPausa(),pronto:p==="conectando"?"aire":Eo?"graba":"",titulo:d.titulo||"",habla:(d.habla||"").trim(),nivel:ie,hace:p==="graba"?Math.round(
Aa.dura()*1e3):O?Date.now()-O:null}),ecoDe:()=>{if(!ve||P||!Ce())return;ve.getAudioTracks()[0].getSettings().echoCancellation===!1&&t(!0)},timbre:()=>{Mn([90,60,90]),!(!Ae||Ae.state!=="running"||p!=="lista"&&!qa.oye())&&
[[784,0],[1047,.16]].forEach(([n,M])=>{let N=Ae.createOscillator(),he=Ae.createGain(),He=Ae.currentTime+M;N.frequency.value=n,he.gain.setValueAtTime(0,He),he.gain.linearRampToValueAtTime(.16,He+.015),he.gain.exponentialRampToValueAtTime(
.001,He+.5),N.connect(he),he.connect(R),N.start(He),N.stop(He+.55)})},hablan:n=>c("inv-on").toggleAttribute("data-habla",n.length>0)},sn)),ft=Xi({movil:s,correo:(...n)=>st.correo(...n),empieza:()=>Ea.empieza(),cuentas:()=>Ea.
cuentas(),mira:()=>({fase:p,desde:O,cedida:G,flujo:!!ve,mudo:k,pausa:p==="graba"&&Aa.enPausa(),fuera:!u&&!!Z,cancion:ga.cancion(),fondo:ha.son.suenan()?ha.son.fondo():null,efecto:ha.activa()==="natural"?"":ha.nombre(),titulo:qt&&
p!=="graba"?qt.title:d.titulo,habla:d.habla,habla1:!!ve&&!k&&Date.now()-ya<900,suena:!!ga.cancion()||!!ha.son.fondo()&&ha.son.suenan()>0||Fa.suena(),ellos:Be,oyentes:Ne&&Ne.listeners?Ne.listeners.current||0:null})}),zt=tr(
Object.assign({pide:Ka.pide,enviar:Ka.enviar,buscar:Ka.buscar,entrar:Ka.entrar,misProgramas:n=>Ka.abrir(n),oirPrograma:Ka.oirlo,aReportes:()=>Ha("reportes"),hizo:(...n)=>ft.hizo(...n),zona:()=>Ne&&Ne.station&&Ne.station.
timezone||"America/Chicago",np:()=>Ne,yo:()=>({fase:p}),seVe:()=>m.dataset.vista==="radio"},sn)),La=(n,M)=>{n.textContent!==M&&(n.textContent=M)};function za(n,M){let N=c("dice");La(N,n),N.dataset.tono=M||""}function xt(n,M){
let N=c("entrada-dice");N.hidden=!n,La(N,n),N.dataset.tono=M||""}let gr={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},So={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},
jn="efectos";function Ha(n){n==="sonidos"?n=jn:So[n]==="sonidos"&&(jn=n);let M=So[n]||n;n==="guion"||n==="musica"?Ht("centro",n):(n==="mensajes"||M==="sonidos")&&Ht("derecha",n==="mensajes"?n:"sonidos"),m.dataset.vista!==
n&&(m.dataset.vista=n,m.querySelectorAll("[data-ver]").forEach(N=>{N.dataset.ver===M?N.setAttribute("aria-current","page"):N.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),m.querySelectorAll(
".cb-lados button").forEach(N=>N.setAttribute("aria-pressed",String(N.dataset.lado===jn))),m.querySelectorAll("[data-espacio]").forEach(N=>{N.dataset.espacio===(qn()?n:"mic")?N.setAttribute("aria-current","page"):N.removeAttribute(
"aria-current")}),n==="separadores"&&ga.precargar(),n==="efectos"&&(Y(),ha.son.preparar()),n==="radio"&&zt.abrir(),Ln()}function Ht(n,M){m.dataset[n]=M,m.querySelectorAll("[data-"+n+"]").forEach(N=>{N!==m&&N.setAttribute(
"aria-pressed",String(N.dataset[n]===M))}),Ln()}function qn(){return m.dataset.vista==="radio"||m.dataset.vista==="reportes"}let Ln=()=>{st.mostrar(window.innerWidth<900||qn()?[m.dataset.vista]:[m.dataset.centro,m.dataset.
derecha]),ln()};function ln(){let n=window.visualViewport,M=window.innerHeight,N=window.innerWidth<900&&!!n&&n.scale<1.1&&M-n.height>130&&["guion","mensajes","reportes"].includes(m.dataset.vista);m.dataset.teclado=String(
N);let he=N?n.offsetTop:m.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,He=N?M-n.offsetTop-n.height:M-m.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;m.style.setProperty("--a\
rriba",Math.round(m.dataset.pantalla==="true"&&!N?0:he)+"px"),m.style.setProperty("--abajo",Math.round(Math.max(0,He))+"px")}function Ja(n,M){let N=c("falta");if(N.hidden=!n,N.dataset.bien="false",La(N,n),M){Ha(gr[M]);let he=c(
M);he.scrollIntoView({block:"center",behavior:Ve?"auto":"smooth"}),setTimeout(()=>he.focus({preventScroll:!0}),Ve?0:350)}}let Ao=0;function Et(n,M){Ja(n),c("falta").dataset.bien=String(M),clearTimeout(Ao),Ao=setTimeout(()=>{
c("falta").textContent===n&&Ja("")},M?8e3:25e3)}let Ft=null;function vt(n,M,N){c("hoja").hidden&&(Ft=document.activeElement),c("hoja-t").textContent=n,c("hoja-c").innerHTML=M;let he=c("hoja-b");he.textContent="",(N||[["E\
ntendido",$a,"fuerte"]]).forEach(([He,Je,ea])=>{let da=document.createElement("button");da.type="button",da.textContent=He,da.className=ea==="fuerte"?"cb-fuerte":"cb-suave",da.onclick=Je,he.appendChild(da)}),c("hoja").hidden=
!1,document.documentElement.classList.add("cb-tapado"),he.lastChild.focus({preventScroll:!0})}function $a(){c("hoja").hidden=!0,Tn(!1),Ft&&Ft.focus&&Ft.focus({preventScroll:!0})}function ja(){B();let n=p==="aire",M=n||p===
"volviendo",N=p==="graba",he=N&&Aa.enPausa(),He=Aa.para()==="grabar";m.dataset.fase=p,m.dataset.pausa=String(he),c("para").hidden=p!=="lista",m.dataset.mic=ve?k?"mudo":"abierto":"cerrado",document.documentElement.classList.
toggle("cb-vivo",M),La(c("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:he?"En pausa":"Grabando"}[p]),c("reloj").hidden=!M&&!N;let Je=c("mic");Je.querySelector(".cb-\
i").innerHTML=(ve?k:S)?pa.micno:pa.mic;let ea=P?"Abriendo…":ve?M||N?k?"Hablar":"Silenciar":"Cerrar":S||N?"Abrir micrófono":"Probar micrófono";La(Je.querySelector("b"),ea),c("prueba").hidden=!ve||p!=="lista"||He,c("li\
stos").hidden=p!=="lista"||He,La(c("m-donde"),M?"Sale al aire":N?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),c("m-donde").classList.toggle("cb-sale",M||N),q||ye(Q?"Parar la prueba":"Grabar 6 segundos y oí\
rme");let da=c("aire");da.classList.toggle("cb-fin",p!=="lista"),La(da.querySelector("b"),p==="lista"?He?"Empezar a grabar":"Salir al aire":p==="conectando"?"Cancelar":"Terminar"),La(da.querySelector("small"),p==="lista"?
He?"No sale al aire":"Te escucharán en toda la radio":p==="conectando"?"Todavía no te oyen":N?"Para oírla y guardarla":"La radio sigue con su programación"),c("cambiar").hidden=!n,c("p-entrada").hidden=M,c("entrada-b\
ien").hidden=!Fe,["kbps","copia"].forEach(Ia=>{c(Ia).disabled=M}),m.querySelectorAll("[data-modo]").forEach(Ia=>Ia.setAttribute("aria-pressed",String(Ia.dataset.modo===d.modo))),tn(),on(),qa.pintar(),ha.pintar(),$t(),To();
let Pa=c("titulo").value.trim(),Ta=c("habla").value.trim();La(c("a-prog"),Pa?[Pa,Ta].filter(Boolean).join(" · "):"Nombre, quién habla y tu clave"),st.estado()}let To=()=>{let n=Ea.esperan(),M=(n.length?n[0].nombre+" qu\
iere entrar · ":"")+(kn?"("+kn+") ":"")+(p==="aire"||p==="volviendo"?"● AL AIRE · Cabina":p==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==M&&(document.title=M)};function $t(){
let n=wr(),M=n!=null&&n<=10;if(M){if(oe||(oe=Date.now(),Mn([60,80,60])),n<=3.6&&Sr(n),le&&Date.now()>=le){Mo();return}}else oe&&(oe=0,Co());m.querySelectorAll("[data-abre]").forEach(_a=>{_a.hidden=!M,M&&La(_a.firstChild,
"Tu micrófono se abre en "+Math.max(1,Math.ceil(n)))});let N=p==="graba",he=p==="aire"||p==="volviendo"||N,He=ga.queda(),Je=k&&(He>0||!!ga.cancion());m.querySelectorAll("[data-llave]").forEach(_a=>{_a.hidden=!he;let St=String(
k);_a.dataset.cerrado!==St&&(_a.dataset.cerrado=St,_a.firstChild.innerHTML=k?pa.micno:pa.mic);let jo=Ea.privado();La(_a.querySelector("b"),jo?"Hablan en privado":k?"Micrófono cerrado":N?"Tu voz se graba":"Te oyen"),La(_a.
querySelector("small"),jo?"Toca para volver al programa":k?"Toca para hablar":"Toca para silenciar tu voz")});let ea=c("alfin"),da=c("voz-on"),Pa=ha.activa();if(da.hidden=Pa==="natural"||Pa==="locutor",ea.hidden=!he||!k||
M||!(Je||_),ea.setAttribute("aria-pressed",String(_)),La(ea,(_?"Hablas al terminar":"Hablar al terminar")+(da.hidden?" la canción":"")+(_&&He?" · "+Math.floor(He/60)+":"+String(Math.floor(He%60)).padStart(2,"0"):"")),!da.
hidden){let _a=ha.nombre(),St=/^voz/i.test(_a)?_a:"Voz: "+_a;da.dataset.t!==St&&(da.dataset.t=St,da.innerHTML=St+pa.quitar,da.setAttribute("aria-label",St+". Quitar el efecto"))}let Ta=c("son-on"),Ia=ha.son.fondo();if(Ta.
hidden=!Ia&&!ha.son.largo(),!Ta.hidden){let _a=Ia?"Fondo: "+Ia.n:"Parar sonidos";Ta.dataset.t!==_a&&(Ta.dataset.t=_a,Ta.innerHTML=_a+pa.quitar,Ta.setAttribute("aria-label",Ia?_a+". Quitar":_a))}let nt=c("inv-on"),pt=Ea.dentro();
nt.hidden=!pt.length||m.dataset.vista==="mic"||window.innerWidth>=900,nt.hidden||(La(nt.firstChild,Array.from(pt[0].nombre)[0].toUpperCase()),La(nt.lastChild,pt.length>1?pt[0].nombre+" y "+(pt.length-1)+" más":pt[0].nombre));
let Ar=+!c("llega").hidden+ +!c("secreto").hidden;c("otra-on").hidden=!Fa.puesta(),c("chips").hidden=ea.hidden&&da.hidden&&Ta.hidden&&nt.hidden&&!Fa.puesta(),m.dataset.extra=Ar?"3":String(Math.min(2,(M?2:+!c("chips").hidden)+
+!c("mini").hidden))}setInterval(()=>{ft.tic(),$t(),Wa.rotular(),st.estado();let n=new Date;if(La(c("hora"),(n.getHours()%12||12)+":"+String(n.getMinutes()).padStart(2,"0")+(n.getHours()<12?" a. m.":" p. m.")),pr(),p==="\
lista"&&(on(),yr()),O||p==="graba"){let he=ir(O?(Date.now()-O)/1e3:Aa.dura());La(c("reloj"),he),La(c("vivito"),he),O||Aa.pintar()}let M=c("senal"),N=J&&J.ws?J.ws.bufferedAmount:0;if(M.hidden=p!=="aire",p==="aire"){let he=N>
d.kbps*125*4;La(M,he?"Internet lento: puede cortarse":"Conexión buena"),M.dataset.tono=he?"mal":"bien"}},500);function yr(){let n=!!c("clave").value;try{n=n||c("clave").matches(":-webkit-autofill")}catch{}let M={mic:!!ve&&
re||S,titulo:!!c("titulo").value.trim(),clave:Fe||n&&!!c("usuario").value.trim()};m.querySelectorAll("[data-ir]").forEach(N=>{let he=String(M[N.dataset.ir]);N.dataset.si!==he&&(N.dataset.si=he,N.setAttribute("aria-label",
N.textContent+(M[N.dataset.ir]?": listo":": falta")))})}function tt(n){!n&&Ea.privado()&&(Ea.secreto(!1),!k)||(_=!1,le=oe=0,Co(),k=n,n||(ca=Date.now()),Ae&&v(Qe,n?0:1,.012),Ca=0,ga.alDia(),ja(),!n&&xe&&yo())}let zn=()=>!document.
hidden||qa.oye(),wr=()=>{if(!_||!k||!zn())return null;if(le)return Math.max(0,(le-Date.now())/1e3);let n=ga.queda();return n>0?n:null};function Mo(){tt(!1),fe(p==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":
"Tu micrófono está abierto: ya te oyen.",!0),Mn([220])}function Er(){if(_){if(!zn()){_=!1,Z&&(Z.cerro=!0),$t();return}oe&&Date.now()-oe>3500?Mo():(le=Date.now()+5e3,oe=oe||Date.now(),$t())}}function Co(){if(ae){try{ae.
disconnect()}catch{}ae=null}}function Sr(n){ae||!R||!qa.oye()||(ae=Ae.createGain(),ae.gain.value=.14,ae.connect(R),[3,2,1].forEach(M=>{let N=Ae.currentTime+n-M;if(N<Ae.currentTime)return;let he=Ae.createOscillator(),He=Ae.
createGain();he.frequency.value=M>1?880:1320,He.gain.setValueAtTime(0,N),He.gain.linearRampToValueAtTime(1,N+.01),He.gain.exponentialRampToValueAtTime(.001,N+.16),he.connect(He),He.connect(ae),he.start(N),he.stop(N+.18)}))}
m.querySelectorAll("[data-abre-ya]").forEach(n=>{n.onclick=()=>tt(!1)}),m.querySelectorAll("[data-abre-no]").forEach(n=>{n.onclick=()=>{tt(!0),fe("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let xn=()=>{
ve?tt(!k):c("mic").click()};if(m.querySelectorAll("[data-llave]").forEach(n=>{n.onclick=xn}),c("inv-on").onclick=()=>Ha("mic"),m.querySelectorAll("[data-espacio]").forEach(n=>{n.onclick=()=>Ha(n.dataset.espacio)}),c("alf\
in").onclick=()=>{_=!_,ga.alDia(),$t()},c("otra-on").onclick=()=>Fa.quitar(),c("voz-on").onclick=()=>ha.quitar(),c("son-on").onclick=()=>{ha.son.largo()&&!ha.son.fondo()?ha.son.pararTodo():ha.son.pararFondo()},c("e-proba\
r").onclick=()=>De(),c("mic").onclick=async()=>{if(!ve){await t()&&(S=!1,p==="graba"&&tt(!1),ja(),za("Habla para probar: el fuego se mueve con tu voz.","bien"),qa.abierto());return}if(p==="lista"){f(),qa.cerrado(),S=!0,za(
"Micrófono cerrado: si sales así, no te oyen."),ja();return}xn()},c("aire").onclick=xa,c("grabarme").onclick=De,c("entrada").addEventListener("submit",n=>{n.preventDefault(),ka()}),c("ver").onclick=n=>{let M=c("clave"),
N=M.type==="password";M.type=N?"text":"password",n.currentTarget.setAttribute("aria-pressed",String(N)),n.currentTarget.setAttribute("aria-label",N?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(n=>c(
n).addEventListener("input",()=>{Fe=!1,c("entrada-bien").hidden=!0,xt(n==="usuario"&&/@/.test(c("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),Ja("")})),c("titulo").addEventListener(
"input",()=>{d.titulo=c("titulo").value,T(),Ja(""),tn()}),c("habla").addEventListener("input",()=>{d.habla=c("habla").value,T()}),c("cambiar").onclick=()=>{mo(),bo(),d.emisiones&&d.emisiones[0]&&(Object.assign(d.emisiones[0],
{t:d.titulo,h:d.habla}),T());let n=c("cambiar");n.textContent="Cambiado",setTimeout(()=>{n.textContent="Cambiar lo que ven los oyentes"},1800)},c("cual").onchange=n=>{ke=n.target.value,me=0,i=h.has(n.target.selectedOptions[0].
textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),ve&&t()},m.querySelectorAll("[data-modo]").forEach(n=>{n.onclick=()=>{d.modo=n.dataset.modo,T(),X(),ja(),ve&&t()}}),c("vol").oninput=n=>{d.vol=
Number(n.target.value),T(),Ae&&v(Ge,d.vol/100)},c("kbps").onchange=n=>{d.kbps=Number(n.target.value),T()},c("copia").onchange=n=>{d.copia=n.target.checked,T()},c("anuncia").onchange=n=>{d.anuncia=n.target.checked,T()},m.
querySelectorAll("[data-ver]").forEach(n=>{n.onclick=()=>Ha(n.dataset.ver)}),m.querySelectorAll(".cb-lados button").forEach(n=>{n.onclick=()=>Ha(n.dataset.lado)}),["centro","derecha"].forEach(n=>m.querySelectorAll(".cb-p\
est [data-"+n+"]").forEach(M=>{M.onclick=()=>Ht(n,M.dataset[n])})),m.querySelector(".cb-alto a").addEventListener("click",n=>{window.innerWidth<900&&["programa","radio","reportes"].includes(m.dataset.vista)&&(n.preventDefault(),
Ha("mic"))}),window.ResizeObserver){let n=new ResizeObserver(ln);n.observe(m.querySelector(".cb-barra")),n.observe(m.querySelector(".cb-alto"))}window.addEventListener("resize",Ln),window.visualViewport&&["resize","scrol\
l"].forEach(n=>window.visualViewport.addEventListener(n,ln)),m.querySelectorAll("[data-ir]").forEach(n=>{n.onclick=()=>{n.dataset.ir==="mic"?(Ha("mic"),ve||c("mic").click()):Ja("",n.dataset.ir)}}),m.addEventListener("cli\
ck",n=>{let M=n.target.closest("[data-hoja]");if(M){let[N,he]=ks(e,s)[M.dataset.hoja];vt(N,he)}else n.target.id==="cb-hoja"&&p!=="conectando"&&$a()}),document.addEventListener("keydown",n=>{if(n.key==="Escape"&&!c("hoja").
hidden&&p!=="conectando"){$a();return}if(c("hoja").hidden&&(Aa.tecla(n)||Ka.tecla(n)||Ea.tecla(n)||zt.tecla(n))||Aa.abierta()||Ka.abierta()||Ea.abierta()||zt.abierta())return;let M=/^(input|select|textarea)$/i.test(document.
activeElement.tagName)&&document.activeElement.type!=="range",N=!n.ctrlKey&&!n.metaKey&&!n.altKey&&!M&&c("hoja").hidden;if((n.key==="m"||n.key==="M")&&N&&!n.repeat&&ve&&p!=="lista"){xn();return}if((n.key==="p"||n.key==="\
P")&&N&&!n.repeat&&p==="graba"){Aa.alternar();return}if((n.key==="e"||n.key==="E")&&N&&ve){ha.tecla(!0);return}if(n.shiftKey&&N&&!n.repeat&&!ga.abierta()&&/^Digit[1-9]$/.test(n.code)){n.preventDefault(),ha.son.favorito(Number(
n.code.slice(5))-1);return}!n.ctrlKey&&!n.metaKey&&!n.altKey&&c("hoja").hidden&&(ga.abierta()||!M)&&ga.tecla(n)||ga.abierta()||(n.key==="o"||n.key==="O")&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&c("hoja").hidden&&qa.alternar()}),document.addEventListener("keyup",n=>{(n.key==="e"||n.key==="E")&&ha.tecla(!1)}),window.addEventListener("blur",()=>ha.tecla(!1)),K(),c("titulo").value=
d.titulo||"",c("habla").value=d.habla||"",c("vol").value=d.vol,c("kbps").value=String(d.kbps),c("copia").checked=d.copia!==!1,c("anuncia").checked=d.anuncia!==!1,d.usuario&&(c("usuario").value=d.usuario,c("usuario").autocomplete=
"username",c("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&za("Estás en la dirección antigua. Mejor abre la cabina\
 en "+e.officialHost+".","ojo");let ko=ci({$:c,WEB:Cn,hoja:vt,cerrarHoja:$a,avisar:n=>Et(n,!0),alAire:()=>p==="aire"||p==="volviendo"});Qa&&Yt()&&Et("La abriste desde su ícono. Para seguir hablando mientras usas otras ap\
licaciones, ábrela en Safari.",!0),Ht("centro","musica"),Ht("derecha","sonidos"),ja(),Lt(),setTimeout(()=>{st.abrir("mensajes"),Ea.mira()},1200),window.__afCabina={fase:()=>p,mudo:()=>k,confirmada:()=>ne,nivel:()=>ra,sale:()=>Xe,
mesa:()=>ga._(),efectos:()=>ha._(),parar:()=>ha.son.pararTodo(.1),audifonos:()=>qa._(),ausencia:()=>Wa._(),marcos:()=>st._(),grabadora:()=>Aa._(),programas:()=>Ka._(),invitados:()=>Ea._(),diario:()=>ft._(),radio:()=>zt._(),
opciones:()=>Object.assign({},d)}}var lo="af:escribenos",co="af:escribenos:mas";var sr=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],js="Escribe tu respuesta",qs={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},lr='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',Ls='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',zs='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',xs='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',Ds=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${xs}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${sr.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${lr}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${zs}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function cr(e){let a=document.documentElement,o={},w=F=>{try{return localStorage.getItem(F)||o[F]||""}catch{return o[F]||""}},s=(F,be)=>{o[F]=be;try{be?localStorage.setItem(F,be):localStorage.removeItem(F)}catch{}},
C=w(lo),E={};try{E=JSON.parse(w(co)||"{}")||{}}catch{}let l=F=>{Object.assign(E,F),s(co,JSON.stringify(E))},m=null,c=!1,d="saludo",T={},p=new Map,G=0,S=new Set,_=0,le=!1,oe=!1,ae=600,R=!0,Z={},k=!1,O=null,g=F=>m.querySelector(
F),L=()=>window.innerWidth<760;function te(F,be,pe){let xe=new AbortController,ve=setTimeout(()=>xe.abort(),15e3),r={};return C&&(r["X-Conversacion"]=C),be&&(r["Content-Type"]="application/json"),fetch(e.api+(pe||""),{method:F,
mode:"cors",credentials:"omit",cache:"no-store",headers:r,body:be?JSON.stringify(be):void 0,signal:xe.signal}).then(P=>(P.status===204?Promise.resolve({}):P.json().catch(()=>({}))).then(U=>{if(!P.ok){let y=new Error(U.message||
"No se pudo. Prueba otra vez en un momento.");throw y.suyo=!0,y}return U})).finally(()=>clearTimeout(ve))}let Se=()=>{let F=0;return p.forEach(be=>{F=Math.max(F,be.id)}),F},ne=()=>{let F=0;return p.forEach(be=>{!be.mio&&
be.id>(E.visto||0)&&F++}),F};function J(F,be){be&&(p=new Map);let pe=ne();if((F.mensajes||[]).forEach(xe=>p.set(xe.id,xe)),G=F.vistoHasta||0,S=new Set(F.atendidos||[]),F.maximo&&(ae=F.maximo),R=F.abierto!==!1,m){g(".af-c\
-saludo").textContent=F.saludo||"";let xe=g(".af-c-preg"),ve=xe.hidden?"":xe.querySelector("span").textContent;xe.hidden=!F.pregunta||!R,xe.querySelector("span").textContent=F.pregunta||"",!F.pregunta&&d==="opinion"&&Ae(
"saludo"),F.pregunta&&F.pregunta!==ve&&c&&_e(),!E.nombre&&F.nombre&&l({nombre:F.nombre,lugar:F.lugar||""}),Be()}ne()>pe&&!c&&e.aviso("Te contestaron en la radio"),ie()}function Le(F){if(clearTimeout(_),le||document.hidden)
return Fe();le=!0;let be=Se();te("GET",null,!F&&be?"?desde="+be:"").then(pe=>{J(pe,F),c&&oa("")},pe=>{c&&F&&!p.size&&oa(navigator.onLine===!1?"Este equipo está sin internet.":pe.suyo?pe.message:"No se pudo abrir la conv\
ersación. Seguimos intentando.")}).then(()=>{le=!1,Fe()})}function Fe(){if(clearTimeout(_),document.hidden)return;let F=c?6e3:C&&Date.now()-(E.escribio||0)<108e5?3e4:0;F&&(_=setTimeout(Le,F))}let Ne=F=>{let be=new Date(
F),pe=be.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return be.toDateString()===new Date().toDateString()?pe:be.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+pe},oa=F=>{let be=g(".af-c-\
mal");be.hidden=!F,be.textContent=F||""},Re=()=>{let F=g(".af-c-lista");return F.scrollHeight-F.scrollTop-F.clientHeight<60},_e=()=>{let F=g(".af-c-lista");F.scrollTop=F.scrollHeight};function Be(){let F=Re(),be=g(".af-c\
-mens"),pe=[...p.values()].sort((ve,r)=>ve.id-r.id),xe=JSON.stringify([pe.map(ve=>ve.id),G,[...S],Z]);if(g(".af-c-fuera").hidden=!pe.length,g(".af-c-pie").hidden=!R,be.dataset.huella!==xe){be.dataset.huella=xe,be.textContent=
"";for(let ve of pe){let r=document.createElement("div"),P=document.createElement("p"),U=document.createElement("small");if(r.className="af-c-m "+(ve.mio?"mio":"suyo"),P.textContent=ve.texto,U.textContent=ve.mio?[qs[ve.tipo]||
"",Ne(ve.cuando),S.has(ve.id)?"Atendido":ve.id<=G?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+Ne(ve.cuando),r.append(P,U),be.append(r),Z[ve.id]){let y=document.createElement("p");y.className="af-c-urge",
/988/.test(Z[ve.id])?y.innerHTML=lr:y.textContent=Z[ve.id],be.append(y)}}F&&_e()}}function ie(){let F=document.getElementById("af-escribe"),be=c?0:ne();if(!F)return;F.classList.toggle("af-nuevo",!!be);let pe=F.querySelector(
"small"),xe=be?"Te contestaron. Toca para leer":"Saluda o pide oración";pe.textContent!==xe&&(pe.textContent=xe)}function Pe(){let F=document.getElementById("af-envivo"),be=a.classList.contains("af-envivo")&&F&&!F.hidden?
[F.querySelector("b"),F.querySelector("span")].map(ve=>ve?ve.textContent.trim():"").filter(Boolean).join(" · "):"",pe=be?"En vivo: "+be:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",xe=document.getElementById(
"af-c-sub");xe.textContent!==pe&&(xe.textContent=pe),m.classList.toggle("af-c-suena",e.sonando())}function Ae(F){d=F,m.querySelectorAll("[data-tipo]").forEach(pe=>pe.setAttribute("aria-pressed",String(pe.dataset.tipo===F)));
let be=sr.find(pe=>pe[0]===F);g("textarea").placeholder=be?be[2]:js,g(".af-c-pie > .af-c-urge").hidden=F!=="oracion",g("select").value=T[F]||(F==="oracion"?"no":"nombre"),g(".af-c-preg").classList.toggle("on",F==="opinio\
n"),Re()&&requestAnimationFrame(_e)}function sa(){let F=E.sabe&&!k;g(".af-c-quien").hidden=!!F,g(".af-c-soy").hidden=!F,g(".af-c-soy span").textContent=[E.nombre,E.lugar].filter(Boolean).join(" · ")||"Escribes sin nombr\
e",g(".af-c-soy button").textContent=E.nombre?"Cambiar":"Poner mi nombre",g("[name=nombre]").value=E.nombre||"",g("[name=lugar]").value=E.lugar||""}function Ke(){let F=g("textarea");F.style.height="auto",F.style.height=Math.
min(F.scrollHeight,132)+"px";let be=F.value.length,pe=g(".af-c-van");pe.hidden=be<ae-100,pe.textContent=be>ae?"Te pasaste por "+(be-ae)+" letras.":"Te quedan "+(ae-be)+" letras.",pe.classList.toggle("mucho",be>ae)}function se(){
let F=window.visualViewport;if(!F||!c)return;let be=L()&&window.innerHeight-F.height>130&&F.scale<1.1;m.classList.toggle("af-c-teclado",be),m.style.setProperty("--abajo",be?Math.max(0,window.innerHeight-F.height-F.offsetTop)+
"px":"0px"),m.style.setProperty("--alto",be?Math.round(F.height-6)+"px":""),be&&_e()}function Ue(){let F=g("textarea"),be=F.value.trim();if(oe)return;if(!be){oa("Escribe algo primero."),F.focus();return}if(be.length>ae)return;
if(!C){let ve=crypto.getRandomValues(new Uint8Array(32));C=btoa(String.fromCharCode(...ve)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),s(lo,C)}let pe=g("[name=nombre]").value.trim(),xe=g("[name=lugar]").value.
trim();oe=!0,m.classList.add("af-c-manda"),oa(""),te("POST",{texto:be,tipo:d,nombre:pe,lugar:xe,lectura:g("select").value,web:g(".af-c-web").value}).then(ve=>{ve.mensaje&&(p.set(ve.mensaje.id,Object.assign({mio:!0,tipo:d,
texto:be,cuando:new Date().toISOString()},ve.mensaje)),ve.ayuda&&(Z[ve.mensaje.id]=ve.ayuda)),F.value="",l({escribio:Date.now(),nombre:pe,lugar:xe,sabe:!0}),k=!1,sa(),Ke(),d==="opinion"&&Ae("saludo"),Be(),_e()},ve=>oa(ve.
suyo?ve.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{oe=!1,m.classList.remove("af-c-manda"),Fe()})}
function $e(F){let be=g(".af-c-fuera");if(F==="pide"){be.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',_e();return}
let pe=()=>{be.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if(F==="no")return pe();te("DELETE").then(()=>{C="",s(lo,""),E={},s(co,""),p=new Map,Z={},pe(),sa(),Be(),ie(),e.aviso("\
Tu conversación se borró")},xe=>{pe(),oa(xe.suyo?xe.message:"No se pudo borrar. Prueba otra vez.")})}function Ge(){let F=document.createElement("div");F.innerHTML=Ds,m=F.firstElementChild,document.body.append(m);let be=document.
createElement("div");be.id="af-c-sombra",be.onclick=we,m.before(be),m.addEventListener("click",pe=>{let xe=pe.target.closest("button");xe&&(xe.classList.contains("af-c-x")?we():xe.classList.contains("af-c-radio")?(e.tocar(),
setTimeout(Pe,300)):xe.dataset.tipo?(Ae(xe.dataset.tipo),L()||g("textarea").focus()):xe.dataset.borra?$e(xe.dataset.borra):xe.parentNode.classList.contains("af-c-preg")?(Ae("opinion"),g("textarea").focus()):xe.parentNode.
classList.contains("af-c-soy")&&(k=!0,sa(),g("[name=nombre]").focus()))}),g("form").addEventListener("submit",pe=>{pe.preventDefault(),Ue()}),g("textarea").addEventListener("input",()=>{Ke(),oa("")}),g("textarea").addEventListener(
"keydown",pe=>{pe.key==="Enter"&&!pe.shiftKey&&!pe.isComposing&&!L()&&(pe.preventDefault(),Ue())}),g("select").addEventListener("change",()=>{T[d]=g("select").value}),m.addEventListener("keydown",pe=>{pe.key==="Escape"&&
(pe.stopPropagation(),we())}),window.visualViewport&&["resize","scroll"].forEach(pe=>window.visualViewport.addEventListener(pe,se)),Ae("saludo"),sa()}function x(){if(c)return;m||Ge(),O=document.activeElement,c=!0;let F=document.
getElementById("af-toast");F&&F.classList.remove("show"),m.hidden=!1,a.classList.add("af-chat-abierto"),Pe(),Be(),_e(),ie(),se(),L()?m.querySelector(".af-c-x").focus({preventScroll:!0}):g("textarea").focus(),Oe(),Le(!0)}
function we(){c&&(Oe(),c=!1,m.hidden=!0,a.classList.remove("af-chat-abierto"),ie(),Fe(),O&&O.focus&&O.focus({preventScroll:!0}))}function Oe(){let F=Se();F>(E.visto||0)&&l({visto:F})}function Qe(){if(document.getElementById(
"af-escribe"))return;let F=document.querySelector(".public-page .radio-control-play-button");if(!F)return;let be=document.createElement("button");be.id="af-escribe",be.type="button",be.innerHTML=Ls+'<span><b>Escríbenos</\
b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>',be.onclick=x,F.after(be),ie()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(_);return}(c||C&&Date.now()-
(E.escribio||0)<108e5)&&Le()}),setInterval(()=>{c&&(Pe(),Oe())},1e3),C&&Le(!0),{poner:Qe,abrir:x,cerrar:we,abierta:()=>c,ocupado:()=>c||!!(m&&g("textarea").value.trim())}}var uo="af:oyente",Ps="af:escribenos";var ur="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",dr=e=>{let a=new Uint8Array(e);return(window.crypto||window.msCrypto).getRandomValues(a),Array.from(a,o=>ur[o%ur.length]).join("")};function _s(e,a){let o=/iPad/.
test(e)||/Macintosh/.test(e)&&a>1,w=/Android/.test(e);return{tipo:o||w&&!/Mobile/.test(e)?"tableta":w||/iPhone|iPod/.test(e)?"telefono":"computadora",sistema:o?"iPad":/iPhone|iPod/.test(e)?"iPhone":w?"Android":/CrOS/.test(
e)?"ChromeOS":/Windows/.test(e)?"Windows":/Macintosh/.test(e)?"Mac":/Linux/.test(e)?"Linux":""}}function fr(e){let a={},o=R=>{try{return localStorage.getItem(R)||a[R]||""}catch{return a[R]||""}},w=o(uo),s="",C="",E=0,l=0,
m=0,c=0,d=!1,T=!navigator.webdriver&&!!window.fetch,p=0;/^[A-Za-z0-9_-]{32}$/.test(w)||(w="");let G=()=>{if(!w){w=dr(32),a[uo]=w;try{localStorage.setItem(uo,w)}catch{}}return w},S=_s(navigator.userAgent,navigator.maxTouchPoints||
0),_="";try{_=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}function le(R,Z){m=Date.now();let k={aparato:G(),rato:C,s:Math.round(E),zona:_,tipo:S.tipo,sistema:S.sistema,en:e.en(),fin:!!R};s&&(k.pase=s);let O=!Z&&
!d?o(Ps):"",g={"Content-Type":"text/plain"};O&&(g["X-Conversacion"]=O);let L=C;try{fetch(e.api,{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",keepalive:!O,headers:g,body:JSON.stringify(k)}).then(te=>{te.ok?
(p++,O&&L===C&&(d=!0)):(te.status===404||te.status===403)&&(T=!1)},()=>{})}catch{}}function oe(R){C&&m&&le(!0,R),C="",E=m=c=0,d=!1}function ae(){if(!T)return;let R=Date.now();e.suena()?(C?E+=Math.min(6e4*1.5,R-l)/1e3:(C=
dr(16),E=0),c=0,(m?R-m>=6e4:E>=4)&&le()):C&&(c||(c=R),(!e.quiere()||R-c>9e4)&&oe()),l=R}return setInterval(ae,1e3),window.addEventListener("pagehide",()=>{T&&(ae(),oe(!0))}),{pase:R=>{let Z=typeof R=="string"&&R.length<=
200?R:"";Z&&Z!==s&&(s=Z,C&&m&&le())},_:()=>({rato:C,s:E,mando:m,mandados:p,conto:d,sirve:T,pase:!!s,aparato:S,zona:_})}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="38";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var v="";try{var t=location.ancestorOrigins;t&&t.length&&(v=t[0])}catch{}if(!v)try{v=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(v)?v:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(v){v.preventDefault(),window.__afInstallPrompt=
v;var t=document.getElementById("af-cta-install");t&&t.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),w=/[?&]afforce=1/.test(location.search),s=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);s&&document.documentElement.classList.add("af-account");var C="Vol\
vemos en un momento";s||(function(){var v=window.vueComponent;function t(f){return typeof f!="function"?f:function(A,j){try{j.locale="es_ES",j.localeShort="es",j.localeWithDashes="es-US";var I=j.componentProps&&j.componentProps.
player;I&&!I.offlineText&&(I.offlineText=C)}catch{}return f.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return v},set:function(f){v=t(f)}}),v&&(window.vueComponent=
v)}catch{}})();var E=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),l=E&&/[?&]original=1/.test(location.search),m=E&&!l,c=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),d=!s&&/^(embed|history|embed-requests)$/.test(c),T=!s&&/^(podcasts?|ondemand)(\/|$)/.test(c);if(d?document.documentElement.classList.add("af-widget"):T?document.documentElement.classList.add("af-segunda"):!s&&!E&&
document.documentElement.classList.add("af-radio"),c==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(m){document.documentElement.classList.add("af-cabina");var p=function(){var v=document.
getElementById("webdj");return v&&(v.id="webdj-original",v.hidden=!0),!!v};if(!p()){var G=new MutationObserver(function(){p()&&G.disconnect()});G.observe(document.documentElement,{childList:!0,subtree:!0})}}var S=(function(){
try{return window.self!==window.top}catch{return!0}})();S&&document.documentElement.classList.add("af-embedded");var _=!S&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);_&&document.documentElement.classList.add("af-standalone");var le=!1,oe=null,ae="";if(S){window.addEventListener("message",function(v){if(!(v.source!==window.parent||v.origin!==e.webOrigin)){var t=v.data;t&&t.af==="w\
eb"&&t.tipo==="hola"?le=!0:t&&t.af==="web"&&t.tipo==="pase"&&(ae=t.pase,oe&&oe.pase(ae))}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function R(v){if(!le)return!1;try{return window.parent.
postMessage({af:"radio",tipo:"ir",ruta:v},e.webOrigin),!0}catch{return!1}}function Z(v){try{window.open(v,"_blank","noopener")}catch{}}(function(){var v=document.querySelector('meta[name="theme-color"]');v||(v=document.createElement(
"meta"),v.name="theme-color",document.head.appendChild(v)),v.content=e.themeColor,s||(document.title=E?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var k=(function(){var v,t,f,A,j=0,
I=!1,ce=0,$=0,H,K,de,Te,fe,ue=[],Ye=0,ra=.75,fa=.75,wa=12,ya=new Float32Array(wa*3),Ca=1e3/30,Da=!1,Ra="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Na=["precision highp floa\
t;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+wa+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*437\
58.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float \
fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," floa\
t m=M(uv);"," float th=0.0;"," for(int i=0;i<"+wa+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1))\
;"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5\
)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," \
col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,\
0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0\
,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function u(ge,ta){var Xe=t.createShader(ge);return t.shaderSource(Xe,ta),t.compileShader(Xe),t.getShaderParameter(Xe,t.COMPILE_STATUS)?Xe:(console.warn("[af13]",t.getShaderInfoLog(Xe)),null)}function D(){var ge=u(t.VERTEX_SHADER,
Ra),ta=u(t.FRAGMENT_SHADER,Na);if(!ge||!ta||(f=t.createProgram(),t.attachShader(f,ge),t.attachShader(f,ta),t.linkProgram(f),!t.getProgramParameter(f,t.LINK_STATUS)))return!1;t.useProgram(f);var Xe=t.createBuffer();t.bindBuffer(
t.ARRAY_BUFFER,Xe),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);var ze=t.getAttribLocation(f,"p");return t.enableVertexAttribArray(ze),t.vertexAttribPointer(ze,2,t.FLOAT,!1,0,0),H=t.
getUniformLocation(f,"uTime"),K=t.getUniformLocation(f,"uTrail"),de=t.getUniformLocation(f,"uAspect"),Te=t.getUniformLocation(f,"uBoost"),A=t.createTexture(),t.bindTexture(t.TEXTURE_2D,A),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,
t.RGBA,t.UNSIGNED_BYTE,Lo()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(
t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.uniform1i(t.getUniformLocation(f,"uMask"),0),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),!0}function W(ge){if(fe=ge,v=document.createElement("canvas"),v.
id="af-firetext-canvas",t=v.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!t||!D())return t=null,!1;ge.appendChild(v),ee(),window.addEventListener("resize",ee,{passive:!0}),v.addEventListener("webglco\
ntextlost",function(Xe){Xe.preventDefault(),Da=!0,Ie(),fe.classList.remove("af-arde")}),v.addEventListener("webglcontextrestored",function(){Da=!1,D()&&(ee(),a?Ve():document.hidden||je())});function ta(Xe,ze){var na=fe.getBoundingClientRect(),
la=(Xe-na.left)/na.width,b=1-(ze-na.top)/na.height;la<-.1||la>1.1||b<-.1||b>1.1||(ue.unshift({x:la,y:b,s:1}),ue.length>wa&&(ue.length=wa),Ye=performance.now())}return window.addEventListener("pointermove",function(Xe){ta(
Xe.clientX,Xe.clientY)},{passive:!0}),window.addEventListener("touchmove",function(Xe){var ze=Xe.touches[0];ze&&ta(ze.clientX,ze.clientY)},{passive:!0}),!0}function ee(){if(v){var ge=Math.min(window.devicePixelRatio||1,o?
3:2),ta=v.clientWidth||700,Xe=v.clientHeight||350;v.width=Math.round(ta*ge),v.height=Math.round(Xe*ge),t.viewport(0,0,v.width,v.height),de&&(t.useProgram(f),t.uniform1f(de,ta/Xe))}}function Me(ge){if(I&&(w?j=setTimeout(function(){
Me(performance.now())},50):j=requestAnimationFrame(Me),!(!w&&ge-$<Ca))){$=ge,ce||(ce=ge);var ta=(ge-ce)/1e3;ra+=(fa-ra)*.06,ge-Ye>2200&&(ue.unshift({x:.5+.38*Math.sin(ta*.5),y:.62+.18*Math.sin(ta*.33+1.7),s:.6}),ue.length>
wa&&(ue.length=wa));for(var Xe=0;Xe<wa;Xe++){var ze=ue[Xe];ze?(ze.s*=.945,ya[Xe*3]=ze.x,ya[Xe*3+1]=ze.y,ya[Xe*3+2]=ze.s):ya[Xe*3+2]=0}t.uniform1f(H,ta),t.uniform1f(Te,ra),t.uniform3fv(K,ya),t.drawArrays(t.TRIANGLE_STRIP,
0,4),fe.classList.add("af-arde")}}function je(){I||!t||Da||(I=!0,$=0,w?j=setTimeout(function(){Me(performance.now())},30):j=requestAnimationFrame(Me))}function Ie(){w||(I=!1,j&&(cancelAnimationFrame(j),clearTimeout(j)),j=
0)}function Ve(){!t||Da||(t.uniform1f(H,6),t.uniform1f(Te,.9),ya[0]=.5,ya[1]=.6,ya[2]=.9,t.uniform3fv(K,ya),t.drawArrays(t.TRIANGLE_STRIP,0,4),fe.classList.add("af-arde"))}return{mount:function(ge){ge.setAttribute("role",
"img"),ge.setAttribute("aria-label","Avivando el Fuego"),ge.innerHTML=Dn("grande");var ta=!1;try{ta=W(ge)}catch{}ta&&(a?Ve():je())},play:function(){a||je()},pause:Ie,setIntensity:function(ge){fa=.55+Math.max(0,Math.min(1,
ge))*.75}}})(),O=(function(){var v=28,t=[],f,A=0,j=!1,I=0;function ce(H){f=document.createElement("div"),f.id="af-viz";for(var K=0;K<v;K++){var de=document.createElement("span");de.className="af-viz-bar",f.appendChild(de),
t.push(de)}H.appendChild(f)}function $(){if(j){var H=0;I+=.06;for(var K=0;K<v;K++){var de=.45+.4*Math.sin(I+K*.5)*Math.sin(I*.7+K);de=.15+Math.abs(de)*.85,t[K].style.transform="scaleY("+de.toFixed(3)+")",H+=de}k.setIntensity(
H/v||0),w?A=setTimeout($,90):A=requestAnimationFrame($)}}return{mount:function(H){ce(H)},play:function(){j||(j=!0,$())},pause:function(){w||(j=!1,A&&(cancelAnimationFrame(A),clearTimeout(A)),A=0)}}})();function g(v){var t=document.
createElement("div");return t.innerHTML=v.trim(),t.firstChild}var L='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="\
M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',te='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-h\
idden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Se='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" st\
roke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',ne='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" str\
oke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" \
r="1"/></svg>',J='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></sv\
g>',Le='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id\
="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+ne+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+L+'<span>Ministe\
rio</span></a><button id="af-cta-share" type="button">'+te+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+Se+"<span>Instalar app</span></button></div></header>",Fe='<div id="af-np" class="af-\
overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p>\
<div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',Ne='<div id="af-inst" class="af-overlay"><div class="af-s\
heet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af\
-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><l\
i>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></d\
iv><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</\
li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).<\
/li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',oa='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cer\
rar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button \
class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-can\
cel" type="button" hidden>Quitar el temporizador</button></div></div>',Re='<div id="af-toast" role="status" aria-live="polite"></div>',_e='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del min\
isterio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-mini\
stry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+L+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></se\
ction>',Be=(function(){var v=[1e3,2e3,4e3,8e3,15e3,3e4],t=12e3,f=15e3,A=2e4,j="/listen/"+e.shortcode+"/",I="/hls/"+e.shortcode+"/",ce={normal:[["mp3",j+"radio.mp3"],["hls",I+"aac_hifi.m3u8"],["aac",j+"ligero.aac"]],ligero:[
["aac",j+"ligero.aac"],["hls",I+"aac_lofi.m3u8"],["mp3",j+"radio.mp3"]]},$=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,H={},K=0;(function(){try{var We=JSON.parse(localStorage.
getItem("af:senal")||"null");We&&We.ua===navigator.userAgent&&We.no.forEach(function(ia){H[ia]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(H.mp3=2)})();var de=null,Te=!1,fe="idle",ue=0,Ye=0,ra=0,fa=0,wa=0,ya=0,
Ca=0,Da=-1,Ra=0,Na=D(),u=[];function D(){try{var We=localStorage.getItem("af:calidad");if(We==="normal"||We==="ligero")return We}catch{}var ia=navigator.connection;return ia&&(ia.saveData||/(^|-)(2g|3g)$/.test(String(ia.
effectiveType||"")))?"ligero":"normal"}function W(){for(var We=[],ia=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),ma=0;ma<ia.length;ma++)ia[ma]&&We.indexOf(ia[ma])<
0&&We.push(ia[ma]);return We}function ee(){for(var We=ce[Na],ia=0;ia<We.length;ia++)if(!H[We[ia][0]])return We[ia];return H={},We[0]}function Me(We){if(Te){H[ee()[0]]=We;for(var ia=0,ma=ce[Na];ia<ma.length;ia++)if(!H[ma[ia][0]]){
Xe();return}ye()}}function je(){var We=W(),ia=ee(),ma=We[Ye%We.length]+ia[1];return ia[0]==="hls"?ma:ma+"?af="+Date.now()}function Ie(We){fe!==We&&(fe=We,Ve())}function Ve(){for(var We=0;We<u.length;We++)try{u[We](fe)}catch{}}
function ge(){return v[Math.min(Math.max(ue,1)-1,v.length-1)]}function ta(){return de||(de=new Audio,de.preload="none",de.setAttribute("playsinline",""),de.addEventListener("playing",ze),de.addEventListener("timeupdate",
la),de.addEventListener("waiting",q),de.addEventListener("stalled",q),de.addEventListener("progress",function(){!K&&de.readyState===0&&(K=setTimeout(function(){de.readyState===0&&Me(2)},$))}),de.addEventListener("error",
function(){de.getAttribute("src")&&(Te&&ee()[0]==="hls"?Me(1):ye())}),de.addEventListener("ended",function(){ye()}),de.addEventListener("pause",De),ka(),de)}function Xe(){if(clearTimeout(ra),clearTimeout(fa),clearTimeout(
K),ra=K=0,!!Te){if(ta(),navigator.onLine===!1){Ie("offline");return}Ie(ue?"reconnecting":"connecting"),Ra=Date.now()+1500;try{de.pause()}catch{}de.src=je(),Ca=Date.now(),Da=-1;var We=null;try{We=de.play()}catch{}We&&We.catch&&
We.catch(function(ia){if(Te){var ma=ia&&ia.name;if(ma!=="AbortError"){if(ma==="NotAllowedError"){Ie("tap");return}ye()}}}),fa=setTimeout(ye,f),Q()}}function ze(){clearTimeout(fa),Ca=Date.now(),Ie("playing"),na(),clearTimeout(
wa),ue&&(wa=setTimeout(function(){ue=0,Ve()},A))}function na(){var We=[];for(var ia in H)H[ia]===2&&We.push(ia);try{We.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:We}))}catch{}}function la(){
var We=de.currentTime;We!==Da&&(Da=We,Ca=Date.now(),Te&&(fe==="buffering"||fe==="reconnecting"||fe==="connecting")&&!de.paused&&Ie("playing"))}var b=0;function q(){b||!Te||fe!=="playing"||de.readyState>2||(b=setTimeout(function(){
b=0,Te&&fe==="playing"&&de.readyState<3&&Ie("buffering")},450))}function Q(){clearInterval(ya),ya=setInterval(function(){if(!Te){clearInterval(ya),ya=0;return}(fe==="playing"||fe==="buffering")&&Date.now()-Ca>t&&ye()},2e3)}
function ye(){if(Te&&!(fe==="reconnecting"&&ra)){clearTimeout(fa),clearTimeout(wa),clearTimeout(K);for(var We in H)H[We]===1&&delete H[We];if(ue++,Ye++,navigator.onLine===!1){Ie("offline");return}Ie("reconnecting"),ra=setTimeout(
Xe,ge())}}function De(){!Te||Date.now()<Ra||fe==="reconnecting"&&ra||(clearTimeout(fa),ue++,Ie("reconnecting"),ra=setTimeout(Xe,ue<=1?1500:ge()))}function qe(){Te=!0,ue=0,Ye=0,ta(),Xe(),Pe.manejar(),Pe.actualizar()}function aa(){
if(Te=!1,clearTimeout(ra),clearTimeout(fa),clearTimeout(wa),clearTimeout(K),clearInterval(ya),ra=fa=wa=ya=0,de){Ra=Date.now()+1500;try{de.pause()}catch{}de.removeAttribute("src");try{de.load()}catch{}}Ie(de?"paused":"idl\
e")}function ba(){Te&&fe!=="tap"?aa():qe()}function va(We){if(!(We!=="normal"&&We!=="ligero")){try{localStorage.setItem("af:calidad",We)}catch{}We!==Na&&(Na=We,Ye=0,Te&&(ue=0,Xe()),Ve())}}function ka(){if(de){var We=document.
querySelector('.radio-control-volume-slider input[type="range"]');if(We){var ia=Number(We.value)/(Number(We.max)||100);isFinite(ia)&&(de.volume=Math.max(0,Math.min(1,ia)))}var ma=document.querySelector(".radio-control-vo\
lume button");if(ma){var Ua=String(ma.getAttribute("aria-label")||ma.getAttribute("title")||"").toLowerCase();de.muted=!!Ua&&!/^(silenciar|mute)/.test(Ua)}}}function Va(We){var ia=We.closest&&We.closest(".dropdown");if(ia){
var ma=ia.querySelector(".dropdown-toggle"),Ua=ia.querySelector(".dropdown-menu");ma&&(ma.classList.remove("show"),ma.setAttribute("aria-expanded","false")),Ua&&Ua.classList.remove("show")}}var xa={connecting:"Conectando\
 con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Oa(){var We=document.documentElement,ia=Te&&fe!==
"tap";We.classList.toggle("af-sonando",ia),We.classList.toggle("af-ocupado",ia&&fe!=="playing");var ma=document.querySelector(".radio-control-play-button");if(ma){var Ua=ia?"Pausar la radio":"Escuchar la radio",kt=ia?fe===
"playing"?"Detener":fe==="offline"?"Sin internet":fe==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";ma.getAttribute("data-af")!==kt&&ma.setAttribute("data-af",kt),ma.getAttribute("aria-label")!==Ua&&(ma.setAttribute(
"aria-label",Ua),ma.setAttribute("title",Ua))}var dt=document.getElementById("af-estado"),en=document.querySelector(".radio-controls");if(!dt&&en&&(dt=g('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),en.
insertAdjacentElement("afterend",dt)),dt){var jt=Te?fe==="reconnecting"?ue>2?"Se cortó la señal · reconectando sola (intento "+ue+")…":"Se cortó la señal · volviendo a conectar…":xa[fe]||"":"";dt.textContent!==
jt&&(dt.textContent=jt),dt.hidden=!jt}var rt=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(rt&&rt.firstChild&&rt.firstChild.nodeType===3){var an=Na==="ligero"?"Ahorra datos":"Calidad normal";
rt.firstChild.nodeValue!==an&&(rt.firstChild.nodeValue=an)}}function Xa(){document.addEventListener("click",function(ia){var ma=ia.target;if(!(!ma||!ma.closest)){if(ma.closest(".radio-control-play-button")){ia.preventDefault(),
ia.stopImmediatePropagation(),ba();return}var Ua=ma.closest(".radio-control-select-stream .dropdown-item");if(Ua){ia.preventDefault(),ia.stopImmediatePropagation(),va(/ahorra|ligero|64\s?kbps|\.aac/i.test(Ua.textContent||
"")?"ligero":"normal"),Va(Ua),Oa();return}ma.closest(".radio-control-volume button")&&setTimeout(ka,0)}},!0),document.addEventListener("input",function(ia){ia.target&&ia.target.closest&&ia.target.closest(".radio-control-\
volume-slider")&&ka()},!0),window.addEventListener("online",function(){Te&&fe!=="playing"&&(ue=Math.max(ue,1),Xe())}),window.addEventListener("offline",function(){Te&&fe!=="playing"&&(clearTimeout(ra),ra=0,Ie("offline"))});
function We(){document.hidden||!Te||(fe==="reconnecting"||fe==="offline"||de&&de.paused&&fe!=="tap"||(fe==="playing"||fe==="buffering")&&Date.now()-Ca>t)&&(ue=Math.max(ue,1),Xe())}document.addEventListener("visibilitycha\
nge",We),window.addEventListener("pageshow",We),window.addEventListener("focus",We),u.push(function(){Oa(),Pe.actualizar()})}return{instalar:Xa,play:qe,pause:aa,toggle:ba,pintar:Oa,ponerCalidad:va,estado:function(){return fe},
sonando:function(){return Te&&fe!=="tap"},calidad:function(){return Na},_audio:function(){return de},_intento:function(){return ue},_forma:function(){return ee()[0]}}})();function ie(v){return String(v||"").replace(/\|/g,
" ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi," ").replace(/\s{2,}/g," ").replace(
/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var Pe=(function(){var v="mediaSession"in navigator?navigator.mediaSession:null,t="",f=null,A=0;function j(){if(!v)return;function H(K,de){try{v.setActionHandler(K,de)}catch{}}
H("play",function(){Be.play()}),H("pause",function(){Be.pause()}),H("stop",function(){Be.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(K){H(K,null)})}function I(){var H=Ge();
return f&&(!H.title||f.at>Date.now()-3e4)&&(H={title:f.title||H.title,artist:f.artist||H.artist,art:f.art||H.art}),H}function ce(){if(v){var H=I(),K=ie(H.title)||e.station,de=ie(H.artist)||(H.title?e.station:e.tagline),Te=H.
art||e.logo,fe=K+"|"+de+"|"+Te,ue=v.metadata,Ye=!!ue&&ue.title===K&&ue.artist===de&&!!ue.artwork&&ue.artwork.length===6;if((fe!==t||!Ye)&&typeof window.MediaMetadata=="function")try{v.metadata=new window.MediaMetadata({title:K,
artist:de,album:e.station,artwork:[96,128,192,256,384,512].map(function(ra){return{src:Te,sizes:ra+"x"+ra}})}),t=fe}catch{}try{v.playbackState=Be.sonando()?"playing":Be.estado()==="idle"?"none":"paused"}catch{}clearTimeout(
A),Be.sonando()&&(A=setTimeout($,2e4))}}function $(){!window.fetch||!Be.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(H){return H.json()}).then(function(H){var K=H&&H.now_playing&&H.now_playing.
song;K&&(f={title:K.title||K.text||"",artist:K.artist||"",art:K.art||"",at:Date.now()})}).catch(function(){}).then(ce)}return{manejar:j,actualizar:ce,consultar:$}})();!s&&!E&&Be.instalar(),window.__afRadio=Be;function Ae(){
var v=navigator.userAgent;return/iPhone|iPad|iPod/i.test(v)?"ios":/Android/i.test(v)?"android":"desktop"}var sa='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-l\
inejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Ke=(function(){var v=0;function t(H){var K=String(H.title||H.name||"").trim();return H.
type==="streamer"?/@/.test(K)||!K?"Programa en vivo":K:/^pr[eé]dicas programadas/i.test(K)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(K)?"Adoración y ministración":/^alabanza y coros/i.test(K)?"A\
labanza y coros":K}function f(H){return new Date(H).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function A(H){var K=new Date(H),de=new Date,Te=new Date(Date.now()+
864e5);return K.toDateString()===de.toDateString()?"Hoy":K.toDateString()===Te.toDateString()?"Mañana":K.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(fe){return fe.toUpperCase()})}function j(H){var K=[];
return H.slice().sort(function(de,Te){return de.start_timestamp-Te.start_timestamp}).forEach(function(de){var Te=de.start_timestamp*1e3,fe=Math.ceil(de.end_timestamp/300)*3e5,ue=t(de),Ye=K[K.length-1];if(Ye&&Ye.n===ue&&Te<=
Ye.f+6e4){Ye.f=Math.max(Ye.f,fe);return}K.push({n:ue,a:Te,f:fe,vivo:de.type==="streamer"})}),K}function I(H){var K=document.getElementById("af-prog-lista"),de=Date.now(),Te="";K&&(K.textContent="",j(H).filter(function(fe){
return fe.f>de}).forEach(function(fe){var ue=fe.a<=de+6e4,Ye=ue?"Ahora":A(fe.a);if(Ye!==Te){var ra=document.createElement("li");ra.className="af-dia",ra.textContent=Ye,K.appendChild(ra),Te=Ye}var fa=document.createElement(
"li"),wa=document.createElement("b"),ya=document.createElement("span");if(fa.className="af-bloque"+(ue?" on":"")+(fe.vivo?" vivo":""),wa.textContent=fe.n,ya.textContent=(ue?"Hasta las ":f(fe.a)+" a ")+f(fe.f),fa.appendChild(
wa),fa.appendChild(ya),ue){var Ca=document.createElement("i");Ca.style.width=Math.min(100,Math.max(3,(de-fe.a)/(fe.f-fe.a)*100))+"%",fa.appendChild(Ca)}K.appendChild(fa)}),K.children.length||ce("Música cristiana las 24 h\
oras."))}function ce(H){var K=document.getElementById("af-prog-lista");if(K){K.textContent="";var de=document.createElement("li");de.className="af-dia",de.textContent=H,K.appendChild(de)}}function $(){Oe("af-prog"),!(Date.
now()-v<6e4)&&(v||ce("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(H){return H.ok?H.json():Promise.reject()}).then(function(H){v=Date.now(),I(H)}).
catch(function(){v=0,ce("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:$}})(),se='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-clo\
se="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',Ue=null;function $e(){if(!(s||l||document.getElementById(
"af-hero"))){var v=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(d){we(),setInterval(function(){Be.pintar(),Pe.actualizar()},1500);return}if(m){rr({CFG:e,letras:Dn("chico"),donde:v,
limpiarTitulo:ie,movil:o});return}v.insertAdjacentElement("afterbegin",g(Le)),document.body.appendChild(g(se)),T&&document.getElementById("af-hero").appendChild(g('<a id="af-volver" href="/public/'+e.shortcode+'">Volver \
a la radio</a>')),document.body.appendChild(g(Fe)),document.body.appendChild(g(Ne)),document.body.appendChild(g(oa)),document.body.appendChild(g(Re)),S||document.body.appendChild(g(_e)),k.mount(document.getElementById("a\
f-firetext")),O.mount(document.getElementById("af-viz-mount")),a||O.play();var t=Ae(),f=document.querySelector('.af-tab[data-tab="'+t+'"]'),A=document.querySelector('.af-pane[data-pane="'+t+'"]');if(f&&f.classList.add("a\
ctive"),A&&A.classList.add("active"),Ue=cr({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:P,sonando:function(){return Be.sonando()},tocar:function(){Be.toggle()}}),oe=fr({api:(window.AF_WEB||e.webOrigin)+
"/api/radio/escucha",quiere:function(){return Be.sonando()},suena:function(){return Be.estado()==="playing"},en:function(){return/\bAvivandoApp\b/.test(navigator.userAgent)?"app":le?"web":"radio"}}),ae&&oe.pase(ae),be(),
we(),Ce(),!S&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}pe.open()}if(location.hash==="#escribenos"){try{history.replaceState(
history.state,"",location.pathname+location.search)}catch{}Ue.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Ke.abrir()}if(!S&&location.hash===
"#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}_||Oe("af-inst")}}}function Ge(){function v(A){var j=document.querySelector(A);return j?(j.innerText||"").trim():""}var t=document.
querySelector("img.album_art"),f=v(".now-playing-title");return f===C&&(f=""),{title:f,artist:v(".now-playing-artist"),art:t?t.src:""}}function x(){var v=Ge();document.getElementById("af-np-art").src=v.art||"",document.getElementById(
"af-np-title").textContent=v.title||"—",document.getElementById("af-np-artist").textContent=v.artist||""}function we(){Pe.manejar(),Pe.actualizar(),Be.pintar()}function Oe(v){var t=document.getElementById(v);t&&(v==="a\
f-np"&&(x(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(x,1500)),t.classList.add("show"),document.body.style.overflow="hidden")}function Qe(v){var t=document.getElementById(v);t&&(t.classList.
remove("show"),document.body.style.overflow="",v==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function F(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.
userChoice.then(function(){window.__afInstallPrompt=null})),Oe("af-inst")}function be(){document.addEventListener("click",function(v){var t=v.target.closest&&v.target.closest("a.album-art");if(t){v.preventDefault(),Oe("a\
f-np");return}if(v.target.closest&&v.target.closest("#af-cta-install")){if(v.preventDefault(),S){Z(e.radioUrl+"#instalar");return}F();return}if(v.target.closest&&v.target.closest("#af-cta-share")){v.preventDefault(),y();
return}if(v.target.closest&&v.target.closest("#af-cta-games")){if(v.preventDefault(),R(e.webGames))return;if(S){Z(e.radioUrl+"#juegos");return}pe.open();return}if(v.target.closest&&v.target.closest("#af-cta-ministry")&&R(
e.webMinistry)){v.preventDefault();return}if(v.target.closest&&v.target.closest("#af-games-x")){v.preventDefault(),pe.close(!0);return}if(v.target.closest&&v.target.closest("#af-games-play")){v.preventDefault();var f=document.
querySelector(".radio-control-play-button");f&&f.click(),setTimeout(pe.sync,250);return}if(v.target.closest&&v.target.closest("#af-prog-chip")){v.preventDefault(),Ke.abrir();return}if(v.target.closest&&v.target.closest("\
#af-timer-chip")){v.preventDefault();var A=document.getElementById("af-timer-cancel");A&&(A.hidden=!Ze.end),Oe("af-timer");return}var j=v.target.closest&&v.target.closest(".af-opt");if(j){Y(parseInt(j.getAttribute("data-\
min"),10));return}if(v.target.closest&&v.target.closest("#af-timer-cancel")){X(!1);return}var I=v.target.getAttribute&&v.target.getAttribute("data-close");if(I){Qe(I);return}if(v.target.classList&&v.target.classList.contains(
"af-overlay")){Qe(v.target.id);return}var ce=v.target.getAttribute&&v.target.getAttribute("data-tab");if(ce){document.querySelectorAll(".af-tab").forEach(function(H){H.classList.remove("active")}),document.querySelectorAll(
".af-pane").forEach(function(H){H.classList.remove("active")}),v.target.classList.add("active");var $=document.querySelector('.af-pane[data-pane="'+ce+'"]');$&&$.classList.add("active")}}),document.addEventListener("keyd\
own",function(v){v.key==="Escape"&&(Qe("af-np"),Qe("af-inst"),Qe("af-timer"))})}var pe=(function(){var v=null,t=!1,f=0;function A(){if(v){var ce=ua(),$=document.getElementById("af-games-play");$&&($.classList.toggle("on",
ce),$.setAttribute("aria-label",ce?"Pausar la radio":"Seguir la radio"));var H=Ge(),K=document.getElementById("af-games-np");K&&(K.querySelector("span").textContent=ce?"La radio sigue sonando":"La radio está en pausa",K.
querySelector("b").textContent=H.title?H.title+(H.artist?" · "+H.artist:""):"")}}function j(){if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(v=v||document.getElementById("af-games"),
!(!v||t)){var ce=document.getElementById("af-games-frame");if(!ce.firstChild){var $=document.createElement("iframe");$.src=e.gamesUrl,$.title="Juegos del ministerio",$.setAttribute("allow","fullscreen; autoplay; gamepad;\
 screen-wake-lock; clipboard-write"),$.setAttribute("allowfullscreen",""),ce.appendChild($)}v.hidden=!1,t=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}A(),clearInterval(
f),f=setInterval(A,2e3)}}function I(ce){if(!(!v||!t)&&(v.hidden=!0,t=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(f),f=0,ce))try{history.state&&history.state.afGames&&history.back()}catch{}}
return window.addEventListener("popstate",function(){t&&I(!1)}),{open:j,close:I,sync:A}})(),xe=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function ve(){
for(var v=document.querySelectorAll(".radio-control-select-stream"),t=0;t<v.length;t++)for(var f=document.createTreeWalker(v[t],NodeFilter.SHOW_TEXT,null),A;A=f.nextNode();){var j=(A.nodeValue||"").trim();if(j){for(var I=0;I<
xe.length;I++)if(xe[I][0].test(j)){j!==xe[I][1]&&(A.nodeValue=xe[I][1]);break}}}}var r=0;function P(v){var t=document.getElementById("af-toast");t&&(t.textContent=v,t.classList.add("show"),clearTimeout(r),r=setTimeout(function(){
t.classList.remove("show")},3400))}function U(){var v=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){P("Enlace copiado: "+
v)},function(){P("Comparte: "+v)}):P("Comparte: "+v)}function y(){var v={title:e.station,text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(v).catch(function(t){(!t||t.
name!=="AbortError")&&U()});return}U()}function re(){Ue&&Ue.poner();var v=document.querySelector(".public-page .card .card-body.buttons");if(v){document.getElementById("af-next")||(v.insertAdjacentElement("afterbegin",g(
'<p id="af-next" hidden><span>A continuación</span><b></b></p>')),Ee="",ke()),document.getElementById("af-timer-chip")||(v.appendChild(g('<button id="af-timer-chip" type="button">'+J+"<span>Temporizador</span></button>")),
z()),document.getElementById("af-prog-chip")||v.appendChild(g('<button id="af-prog-chip" type="button">'+sa+"<span>Programación</span></button>"));var t=v.querySelector('a:not([href$=".pls"]) span');t&&t.textContent!=="\
Historial"&&(t.textContent="Historial")}}var Ee="";function ke(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(v){return v.json()}).then(function(v){ca.poner(v);var t=v&&
!(v.live&&v.live.is_live)&&v.playing_next&&v.playing_next.song,f=document.getElementById("af-next");if(f){var A=t?t.title?t.title+(t.artist?" · "+t.artist:""):t.text||"":"";A&&A!==Ee&&(f.querySelector("b").textContent=A,
Ee=A),f.hidden=!A}}).catch(function(){})}var ca=(function(){var v="";function t(f){var A=f&&f.live&&f.live.is_live,j=A&&f.now_playing&&f.now_playing.song||{},I=A&&!/@/.test(f.live.streamer_name||"")?ie(f.live.streamer_name):
"",ce=A?ie(j.title):"",$=A?ie(j.artist):"";(/^en vivo\b/i.test(ce)||ce===e.station)&&(ce="");var H=A?"v|"+I+"|"+ce+"|"+$:"";if(H!==v){v=H,document.documentElement.classList.toggle("af-envivo",!!A);var K=document.querySelector(
"#af-live b"),de=document.getElementById("af-envivo"),Te=document.querySelector(".af-np-live b");if(K&&(K.textContent=A?"EN VIVO AHORA":"AL AIRE · 24/7"),Te&&(Te.textContent=A?"EN VIVO AHORA":"AL AIRE"),de&&(de.textContent=
"",de.hidden=!A,A)){var fe=document.createElement("b");fe.textContent=ce||"Estamos en vivo",de.appendChild(fe);var ue=$||I;if(ue){var Ye=document.createElement("span");Ye.textContent="con "+ue,de.appendChild(Ye)}}document.
title=A?"● En vivo: "+(ce||I||$||e.station):e.title}}return{poner:t}})();(function(){if(s||E||!window.fetch)return;var v=Date.now(),t=!1;function f(){return!Be.sonando()&&!(Ue&&Ue.ocupado())&&!document.querySelector(".\
af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function A(){t&&f()&&!document.hidden&&(t=!1,location.reload())}function j(I){if(!document.hidden){if(t){A();return}Date.now()-v<I||(v=Date.
now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(ce){return ce.ok?ce.text():""}).then(function(ce){var $=/__afVersion\s*=\s*["']([^"']+)["']/.exec(ce);$&&$[1]!==window.__afVersion&&(t=!0,A())}).
catch(function(){}))}}document.addEventListener("visibilitychange",function(){j(20*6e4)}),window.addEventListener("pageshow",function(I){j(I.persisted?6e4:20*6e4)}),window.__afMirarVersion=j})();var Ze={end:0,iv:0};function ua(){
return Be.sonando()}function i(){for(var v=document.querySelectorAll("audio"),t=0;t<v.length;t++){var f=v[t];if(f.getAttribute("src")){var A=!f.paused;try{f.pause()}catch{}f.removeAttribute("src");try{f.load()}catch{}A&&
!Be.sonando()&&Be.play()}}}function V(){Be.sonando()&&Be.pause()}function me(v){return(v<10?"0":"")+v}function h(v){return v<60?v+" min":Math.floor(v/60)+" h"+(v%60?" "+v%60:"")}function z(){var v=document.getElementById(
"af-timer-chip");if(v){var t=v.querySelector("span"),f=Ze.end-Date.now();if(!Ze.end||f<=0){t.textContent="Temporizador",v.classList.remove("on"),v.setAttribute("aria-label","Temporizador para apagar la radio");return}var A=Math.
floor(f/6e4),j=Math.floor(f%6e4/1e3);t.textContent="Se apaga en "+A+":"+me(j),v.classList.add("on"),v.setAttribute("aria-label","La radio se apaga en "+(A+1)+" minutos. Toca para cambiarlo")}}function B(){if(Ze.end&&Date.
now()>=Ze.end){X(!0),V(),P("La radio se apagó. ¡Que descanses!");return}z()}function Y(v){v&&(Ze.end=Date.now()+v*6e4,clearInterval(Ze.iv),Ze.iv=setInterval(B,1e3),z(),Qe("af-timer"),P("La radio se apagará en "+h(v)+"\
."))}function X(v){Ze.end=0,clearInterval(Ze.iv),Ze.iv=0,z(),v||(Qe("af-timer"),P("Temporizador quitado."))}function Ce(){ve(),re();var v=!1,t=new MutationObserver(function(){v||(v=!0,setTimeout(function(){v=!1,ve(),re(),
i(),Be.pintar(),Pe.actualizar()},60))});t.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(ke,3e4),window.addEventListener("pageshow",B),window.addEventListener(
"focus",B)}document.addEventListener("visibilitychange",function(){s||E||(document.hidden?(k.pause(),O.pause()):(k.play(),a||O.play(),ke(),B()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoad\
ed",$e):$e()})();})();