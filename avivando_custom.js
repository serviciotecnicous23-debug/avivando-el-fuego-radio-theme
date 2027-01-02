/* AVIVANDO EL FUEGO · Radio · v35 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var Cn=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function Ln(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let l of Cn)a.save(),a.translate(
l.x,l.y),a.scale(l.e,l.e),a.fill(new Path2D(l.d)),a.restore();return e}function Gt(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+Cn.map(l=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+l.x+" "+l.y+") scale("+l.e+')" d="'+l.d+'"/>').join("")+"</svg>"}var Pt="Programado desde la Cabina",yt="10_Programas",Uo={programa:yt+"/Grabados",jingle:yt+"/Jingles"},Lt=1572864,ut=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],zn=["enero","febrero","marzo","\
abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Vo=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],Dn=e=>`
      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,Pn=e=>`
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
  </div></div>`,Ja=e=>String(e).padStart(2,"0"),ct=e=>Array.isArray(e)?e:e&&e.rows||[],Qt=e=>new Promise(a=>setTimeout(a,e)),Ho=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",Xt=(e,a)=>(e%12||12)+":"+Ja(a)+(e<12?" a. m.":" p. m."),_n=e=>Xt(Math.floor(e/100),e%100),gt=e=>Math.floor(e/100)*60+e%100,xn=e=>Math.floor(e/60)*100+e%60,Wt=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",jn=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+Ja(e%60)),xt=e=>e.replace(/\.?$/,"."),jt=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1],Fo=(e,a,l)=>e+"-"+Ja(a)+"-"+Ja(l),wt=e=>{let[a,l,L]=e.split("-").map(Number);return new Date(Date.UTC(a,l-1,L))},Et=(e,a)=>{let l=wt(e);return l.setUTCDate(l.getUTCDate()+a),Fo(l.getUTCFullYear(),
l.getUTCMonth()+1,l.getUTCDate())},dt=e=>(wt(e).getUTCDay()+6)%7+1,Jt=(e,a)=>e===a?"hoy":e===Et(a,1)?"mañana":"el "+ut[dt(e)-1]+" "+qt(e,a),qt=(e,a)=>{let[l,L,p]=e.split("-").map(Number);return p+" de "+zn[L-1]+(a&&Math.
abs(wt(a)-wt(e))>26e9?" de "+l:"")};function ot(e,a=new Date){let l={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).
formatToParts(a).forEach(L=>{l[L.type]=L.value})}catch{return ot("",a)}return{d:l.year+"-"+l.month+"-"+l.day,m:Number(l.hour)%24*60+Number(l.minute)}}var zt=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function Yt(e){
let a=zt.exec(e||"");return a?"En vivo del "+Number(a[3])+" de "+zn[Number(a[2])-1]+", "+Xt(Number(a[4]),Number(a[5])):""}function $o(e,a){let l=gt(e.start_time),L=a.m<l?a.d:Et(a.d,1);e.start_date&&e.start_date>L&&(L=e.start_date);
for(let p=0;p<8;p++,L=Et(L,1)){if(e.end_date&&L>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(dt(L)))return{d:L,m:l}}return null}var Dt=e=>!!e.start_date&&e.start_date===e.end_date;function nt(e,a){
let l=_n(e.start_time),L=(e.days||[]).map(Number).sort();if(Dt(e)){let p=Jt(e.start_date,a).replace(/^el /,"");return p.charAt(0).toUpperCase()+p.slice(1)+", "+l}return(!L.length||L.length===7?"Cada día":"Cada "+jt(L.map(
p=>ut[p-1])))+", "+l}function qn(e,a){let l=p=>Dt(p)?[dt(p.start_date)]:p.days&&p.days.length?p.days.map(Number):[1,2,3,4,5,6,7],L=p=>Math.max(gt(p.end_time),gt(p.start_time)+1);return Dt(e)&&Dt(a)&&e.start_date!==a.start_date||
!l(e).some(p=>l(a).includes(p))?!1:gt(e.start_time)<L(a)&&gt(a.start_time)<L(e)}function Rn(e){let{$:a,I:l,O:L,recordar:p}=e,D="/api/station/"+e.CFG.shortcode+"/",C=(o,c)=>{o.textContent!==c&&(o.textContent=c)},d=(o,c,t)=>{
let i=document.createElement(o);return c&&(i.className=c),t!=null&&(i.textContent=t),o==="button"&&(i.type="button"),i},h="nada",f=[],T=[],x="",m="",Z="",P=null,I=null,se=0,N=40;async function B(){let o=await fetch("/pro\
file",{credentials:"same-origin"}),c=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await o.text());if(!c)throw Object.assign(new Error("sesión"),{cerrada:!0});return Z=c[1]}async function j(o,c={},t){let i={Accept:"applicatio\
n/json"},v=!!c.method,k=c.cuerpo;c.json&&(i["Content-Type"]="application/json",k=JSON.stringify(c.json)),v&&(i["X-API-CSRF"]=Z||await B());let b=await fetch(D+o,{method:c.method||"GET",headers:i,body:k,cache:"no-store"});
if(b.status===401||b.status===403){if(v&&!t)return Z="",j(o,c,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!b.ok){let $=await b.json().catch(()=>null);throw Object.assign(new Error($&&($.formatted_message||
$.message)||String(b.status)),{estado:b.status})}return c.crudo?b:b.status===204?null:b.json().catch(()=>null)}async function _(o,c,t,i){let v=Math.max(1,Math.ceil(o.size/Lt)),k="cabina-"+Date.now().toString(36)+"-"+o.size,
b=1,$=0,ee=0;for(;b<=v;){let re=o.slice((b-1)*Lt,Math.min(o.size,b*Lt)),O=new FormData,F={currentDirectory:c,flowChunkNumber:b,flowChunkSize:Lt,flowCurrentChunkSize:re.size,flowTotalSize:o.size,flowTotalChunks:v,flowIdentifier:k,
flowFilename:t,flowRelativePath:t};Object.keys(F).forEach(A=>O.append(A,F[A])),O.append("file_data",re,t);try{let A=await j("files/upload",{method:"POST",cuerpo:O,crudo:!0});if(b===v){if(A.status===204){if(++ee>2)throw Object.
assign(new Error("faltan partes"),{fijo:!0});b=1;continue}let te=await A.json().catch(()=>null);if(!te||te.success===!1)throw Object.assign(new Error(te&&te.message||"la radio no lo aceptó"),{fijo:!0})}i(b++/v),$=0}catch(A){
if(A.cerrada||A.fijo||navigator.onLine!==!1&&++$>5)throw A;if(navigator.onLine===!1){i((b-1)/v,"Sin internet: sigo en cuanto vuelva…");let te=Date.now();for(;navigator.onLine===!1;){if(Date.now()-te>9e5)throw A;await Qt(
1e3)}}else await Qt(1200*$)}}}let y=async(o,c)=>ct(await j("files/list?currentDirectory="+encodeURIComponent(o)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(t=>String(t.path).split("/").pop()===c&&
t.media&&t.media.id);async function H({blob:o,tipo:c,titulo:t,artista:i,creada:v,ext:k,segundos:b,alir:$}){let ee=new Date(v),re=""+ee.getFullYear()+Ja(ee.getMonth()+1)+Ja(ee.getDate())+"-"+Ja(ee.getHours())+Ja(ee.getMinutes())+
Ja(ee.getSeconds())+"_"+Ho(t)+"."+k,O=Uo[c];await _(o,O,re,$),$(1,"Comprobando que llegó entera…");let F=null;for(let A=0;A<7&&!F;A++)A&&await Qt(900*A),F=await y(O,re).catch(te=>{if(te.cerrada)throw te;return null});
if(!F)throw new Error("no aparece en la radio");if(F.size&&Math.abs(F.size-o.size)>4096&&Math.abs((F.media.length||0)-b)>3)throw new Error("llegó incompleta");return F.media.title!==t&&await j("file/"+F.media.id,{method:"\
PUT",json:i?{title:t,artist:i}:{title:t}}).catch(()=>{}),h="nada",e.mesa().refrescar(),{id:F.media.id,t,s:b,tipo:c,listas:[]}}let W=o=>o.description===Pt,Ae=()=>ot(e.zona()).d,Re=o=>(L.emisiones||[]).find(c=>o>c.en-24e4&&
o<Math.max(c.en+24e4,c.fin||0));function Ne(o,c){let t=[],i=new Map,v=b=>!b||!b.title||zt.test(b.title),k=(b,$)=>{let ee=v(b)&&$&&Re($);return v(b)?ee&&ee.t?ee.t+($-ee.en>24e4?" (sigue)":""):"":b.title};return ct(c).forEach(
b=>{let $=b.recording,ee=Date.parse(b.timestampStart),re=b.timestampEnd?Date.parse(b.timestampEnd):0,O=re?(re-ee)/1e3:0;if(!$){(!re||Date.now()-re<6e5)&&t.push({k:"b"+b.id,tipo:"vivo",t:re?"Tu programa de hace un momento":
"En vivo ahora",en:ee,s:O,espera:re?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let F=D+"streamer/"+b.streamer.id+"/broadcast/"+b.id;i.set($.path.split("/").pop(),
t.push({k:"b"+b.id,tipo:"vivo",en:ee,s:O,b:b.id,dj:b.streamer.id,peso:$.size,listas:[],t:k(null,ee),toca:F+"/download",ruta:$.path})-1)}),ct(o).forEach(b=>{let $=String(b.path||""),ee=$.split("/");if(ee[0].toLowerCase()!==
yt.toLowerCase())return;let re=ee[ee.length-1],O=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(re),F=/^jingles$/i.test(ee[1])?"jingle":/^en_vivo$/i.test(ee[1])?"vivo":"programa",A=i.get(re),te=A==null?null:t[A],le=te||{k:"m"+
b.id,tipo:F,en:O?new Date(+O[1],O[2]-1,+O[3],+O[4],+O[5]).getTime():(b.uploaded_at||b.mtime||0)*1e3};te||t.push(le),Object.assign(le,{id:b.id,s:b.length||le.s||0,ruta:$,a:b.artist||"",crudo:le.tipo==="vivo"&&v(b),t:k(b,le.
en)||le.t,toca:D+"file/"+b.id+"/play",listas:(b.playlists||[]).filter(ge=>!ge.folder).map(ge=>ge.id),deCarpeta:(b.playlists||[]).filter(ge=>ge.folder).map(ge=>ge.id)})}),t.forEach(b=>{let $=ot(e.zona(),new Date(b.en));b.
dia=$.d,b.min=$.m,b.t||(b.t=b.tipo==="vivo"?"En vivo del "+qt($.d,Ae()):"Grabación del "+qt($.d,Ae()),b.sinNombre=!0)}),t.sort((b,$)=>$.en-b.en)}async function oe(){for(let o of f.slice()){let c=o.id&&o.crudo&&Re(o.en);
if(!(!c||!c.t)){o.crudo=!1;try{await j("file/"+o.id,{method:"PUT",json:{title:o.t,artist:c.h||e.CFG.station}}),c.ok=1,p()}catch{}}}}let G=o=>T.filter(c=>W(c)&&(o.listas||[]).includes(c.id)),ze=()=>T.find(o=>o.is_enabled&&
o.is_jingle&&/separador|jingle/i.test(o.name))||T.find(o=>o.is_enabled&&o.is_jingle);async function we(o){if(h==="cargando")return I;let c=h;return h="cargando",(!o||c!=="lista")&&s(),I=(async()=>{try{let[t,i,v]=await Promise.
all([j("files?searchPhrase="+yt),j("streamers/broadcasts?per_page=200"),j("playlists")]);T=ct(v),f=Ne(t,i),h="lista",ke(),oe()}catch(t){h=o&&c==="lista"&&!t.cerrada?"lista":t.cerrada?"cerrada":"error"}s()})(),I}function ke(){
let o=Ae();T.filter(c=>W(c)&&!xe&&(!Number(c.num_songs)||!(c.schedule_items||[]).length||c.schedule_items.every(t=>t.end_date&&t.end_date<o))).forEach(c=>{T=T.filter(t=>t!==c),j("playlist/"+c.id,{method:"DELETE"}).catch(
()=>{})})}let xe=0,be=(o,c)=>({name:o,description:Pt,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:[
"interrupt","single_track"],schedule_items:c}),ae=o=>o.map(({id:c,start_time:t,end_time:i,start_date:v,end_date:k,days:b})=>({...c?{id:c}:{},start_time:t,end_time:i,start_date:v||null,end_date:k||null,days:(b||[]).map(Number),
loop_once:!1}));async function R(o,c){xe++;try{if(!o.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y vuelve a intentar.");if(o.sinNombre||o.crudo){let k=Re(o.en);await j("file/"+o.id,{method:"\
PUT",json:{title:o.t,artist:o.a&&!zt.test(o.a)?o.a:k&&k.h||e.CFG.station}}),o.sinNombre=o.crudo=!1}let t=G(o)[0];if(t){let k=await j("playlist/"+t.id);await j("playlist/"+t.id,{method:"PUT",json:{schedule_items:ae((k.schedule_items||
[]).concat([c])),backend_options:["interrupt","single_track"],is_enabled:!0}}),await ue(t.id,(k.schedule_items||[]).length+1);return}let i=await j("playlists",{method:"POST",json:be(o.t,ae([c]))}),v=i&&(i.id||i.data&&i.data.
id);if(!v){let k=ct(await j("playlists")).filter(b=>W(b)&&b.name===o.t&&!Number(b.num_songs)).pop();v=k&&k.id}if(!v)throw new Error("La radio no creó el horario.");try{await ue(v,1),await j("file/"+o.id,{method:"PUT",json:{
playlists:o.listas.concat([v])}}),await j("playlist/"+v,{method:"PUT",json:{is_enabled:!0}});let k=await ue(v,1);if(!k.is_enabled||!Number(k.num_songs))throw new Error("La radio no guardó el horario.")}catch(k){throw await j(
"playlist/"+v,{method:"DELETE"}).catch(()=>{}),k}}finally{xe--}}async function ue(o,c){let t=await j("playlist/"+o);if((t.schedule_items||[]).length<c)throw new Error("La radio no guardó la hora.");return t}async function _e(o,c){
xe++;try{let t=await j("playlist/"+o.id),i=(t.schedule_items||[]).filter(v=>v.id!==c.id);i.length?await j("playlist/"+o.id,{method:"PUT",json:{schedule_items:ae(i)}}):await j("playlist/"+o.id,{method:"DELETE"})}finally{xe--}}
async function Ce(o,c){let t=ze()||await j("playlists").then(v=>(T=ct(v),ze()));if(!t)throw new Error("No encuentro la lista de separadores.");let i=(o.listas||[]).filter(v=>v!==t.id);c&&i.push(t.id),await j("file/"+o.id,
{method:"PUT",json:{playlists:i}}),o.listas=i}let U=null,ce="semana",Oe=[6],Ie=!1,Pe=null;function De(o){U=o;let c=ot(e.zona());Pe=null,Ie=!1,ce="semana",Oe=[dt(c.d)],a("ponle-f").min=c.d,a("ponle-f").value=Et(c.d,1),a("\
ponle-h").value||(a("ponle-h").value="19:00"),a("ponle-nl").hidden=!o.sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=o.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(Be),We(),a("ponle").querySelector(".cb-p\
apel").scrollTop=0,a("ponle-no").focus({preventScroll:!0})}function Be(){a("ponle").hidden||(a("ponle").hidden=!0,U=null,e.tapar(!1),e.atras.cerrar(Be))}function Ee(){let[o,c]=(a("ponle-h").value||"").split(":").map(Number),
t=a("ponle-f").value;if(isNaN(o)||isNaN(c))return{falta:"Elige la hora."};if(ce==="vez"&&!t)return{falta:"Elige el día."};if(ce==="semana"&&!Oe.length)return{falta:"Elige al menos un día de la semana."};let i=ot(e.zona()),
v=o*60+c,k=Math.min(1439,v+Math.max(5,Math.ceil((U.s/60+1)/5)*5)),b={start_time:xn(v),end_time:xn(k),start_date:null,end_date:null,days:ce==="semana"?Oe.slice().sort():[]};if(ce==="vez"){if(t<i.d||t===i.d&&v<=i.m)return{
falta:"Esa hora ya pasó. Elige otra."};b.start_date=b.end_date=t}else i.m>=v&&i.m<=k&&(b.start_date=Et(i.d,1));return{x:b}}function We(){if(!U)return;let o=Ae(),c=a("ponle-ya"),t=G(U).flatMap(O=>(O.schedule_items||[]).map(
F=>[O,F])).filter(([,O])=>!O.end_date||O.end_date>=o);C(a("ponle-n"),"«"+U.t+"» · "+Wt(U.s)),c.textContent="",c.hidden=!t.length,t.forEach(([O,F])=>{let A=d("li"),te=d("button","cb-redondo");te.innerHTML=l.quitar,te.setAttribute(
"aria-label","Quitar "+nt(F,o)),te.disabled=Ie,te.onclick=()=>q(async()=>(await _e(O,F),"Listo: ya no sale a esa hora.")),A.append(d("span","",nt(F,o)),te),c.appendChild(A)}),a("ponle").querySelectorAll("[data-cada]").forEach(
O=>O.setAttribute("aria-pressed",String(O.dataset.cada===ce))),a("ponle-fl").hidden=ce!=="vez",a("ponle-d").hidden=ce!=="semana",a("ponle-d").querySelectorAll("button").forEach(O=>O.setAttribute("aria-pressed",String(Oe.
includes(Number(O.dataset.d)))));let i=Ee(),v=a("ponle-dice"),k=a("ponle-si");if(k.disabled=Ie||!!i.falta,C(k,Ie?"Guardando…":Pe?"Cambiarlo por este":t.length?"Agregar esta hora":"Programar"),Ie)return;if(Pe){C(v,"A es\
a hora ya sale «"+Pe.l.name+"»."),v.dataset.tono="ojo";return}if(v.dataset.tono=i.falta?"ojo":"",i.falta){C(v,i.falta);return}let b=ot(e.zona()),$=$o(i.x,b),ee=new Date().getTimezoneOffset()!==Ze()?", hora de la radio":
"",re=ce==="vez"?Jt(i.x.start_date,b.d):ce==="dia"?"todos los días":"cada "+jt(i.x.days.map(O=>ut[O-1]));C(v,xt("Sale "+re+" a las "+_n(i.x.start_time)+ee)+(ce!=="vez"&&$?" La próxima: "+Jt($.d,b.d)+".":"")+" Si a esa \
hora estás en vivo, sale cuando termines.")}function Ze(){let o=new Date,c=ot(e.zona(),o),t=wt(c.d).getTime()+c.m*6e4;return Math.round((Math.floor(o/6e4)*6e4-t)/6e4)}async function q(o){Ie=!0,We();let c="",t=!1;try{c=await o()}catch(v){
t=!0,v.cerrada?(Q(),c="Entra al panel de la radio y vuelve a intentar."):c=/^(La radio|No encuentro)/.test(v.message)?v.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let i=U&&U.k;return await we(
!0),Ie=!1,Pe=null,i&&(U=f.find(v=>v.k===i)||U),We(),U&&(C(a("ponle-dice"),c),a("ponle-dice").dataset.tono=t?"mal":"bien"),!t}function ne(){let o=Ee();if(o.falta||!U)return;let c=U,t=G(c);if(t.some(k=>(k.schedule_items||[]).
some(b=>b.start_time===o.x.start_time&&qn(b,o.x)))){C(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}if(!Pe){for(let k of T)if(W(k)&&!t.includes(k)){let b=(k.schedule_items||
[]).find($=>(!$.end_date||$.end_date>=Ae())&&qn($,o.x));if(b){Pe={l:k,x:b},We();return}}}let i=Pe,v=a("ponle-nn").value.trim();c.sinNombre&&v&&(c.t=v),q(async()=>(await R(c,o.x),i&&await _e(i.l,i.x),xt("Listo. "+nt(o.x,Ae())))).
then(k=>{k&&(Be(),Ge(xt("«"+c.t+"» quedó programado: "+nt(o.x,Ae()).replace(/^./,b=>b.toLowerCase()))))})}ut.forEach((o,c)=>{let t=d("button","",o.slice(0,2).replace(/^./,i=>i.toUpperCase()));t.dataset.d=c+1,t.setAttribute(
"aria-label",o),t.onclick=()=>{Oe=Oe.includes(c+1)?Oe.filter(i=>i!==c+1):Oe.concat([c+1]),Pe=null,We()},a("ponle-d").appendChild(t)}),a("ponle").querySelectorAll("[data-cada]").forEach(o=>{o.onclick=()=>{ce=o.dataset.cada,
Pe=null,We()}}),["ponle-f","ponle-h"].forEach(o=>{a(o).oninput=a(o).onchange=()=>{Pe=null,We()}}),a("ponle-no").onclick=Be,a("ponle-si").onclick=ne,a("ponle").addEventListener("click",o=>{o.target.id==="cb-ponle"&&Be()});
let J=null;function Te(){let o=J;if(o){J=null,clearInterval(o.t),o.a.pause();try{o.g.disconnect()}catch{}o.a.removeAttribute("src"),s()}}function ve(o){if(J&&J.k===o.k){J.a.paused?J.a.play().catch(()=>{}):J.a.pause(),s();
return}Te();let c=e.motor(),t=new Audio,i=c.createGain();c.createMediaElementSource(t).connect(i),i.connect(e.casa()),t.src=o.toca;let v=J={k:o.k,a:t,g:i,t:0,s:o.s};t.onended=Te,t.onplay=t.onpause=()=>{J===v&&s()},t.onerror=
()=>{J===v&&(Te(),j("playlists").then(()=>Ge("No se pudo oír «"+o.t+"». Intenta otra vez.",!0),k=>{k.cerrada&&(h="cerrada",s())}))},v.t=setInterval(ea,250),t.play().catch(()=>{}),s()}let He=!1,ea=()=>{if(!J)return;let o=a(
"mis-l").querySelector(".cb-mi-oye");if(!o)return;let c=isFinite(J.a.duration)&&J.a.duration?J.a.duration:J.s||1;He||(o.querySelector("input").value=Math.round(J.a.currentTime/c*1e3)),C(o.querySelector("small"),jn(J.a.currentTime)+
" de "+jn(c))};function Ge(o,c){P={t:o,mal:c},clearTimeout(se),se=setTimeout(()=>{P=null,s()},9e3),s(),a("mis").hidden&&e.contarle(o,!c)}function Q(){e.hoja("Entra al panel de la radio","<p>Tu sesión del panel está cerra\
da en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noopener"),e.cerrarHoja()},"fuert\
e"]])}function ye(o){o&&(m=o,x=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(Se),a("mis-x").focus({preventScroll:!0})),N=40,e.grabadora().refrescar(),we(h==="lista"&&!o),o&&h!=="lista"&&(a("mis-l").scrollTop=
0)}function Se(){a("mis").hidden||(Te(),a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(Se))}let je=(o,c,t)=>{let i=d("button",t||"cb-suave",o);return i.onclick=c,i},r=o=>[o.sinNombre?"":o.tipo==="vivo"?"En vivo":o.tipo===
"jingle"?"Jingle":"Grabado",(o.dia===Ae()?"hoy, ":o.sinNombre?ut[dt(o.dia)-1]+", ":ut[dt(o.dia)-1]+" "+qt(o.dia,Ae())+", ")+Xt(Math.floor(o.min/60),o.min%60),o.s?Wt(o.s):""].filter(Boolean).join(" · ");function S(o){let c=d(
"li"),t=d("div","cb-mi"),i=J&&J.k===o.k,v=d("button","cb-mi-t");if(c.dataset.k=o.k,c.dataset.tipo=o.tipo,v.append(d("b","",o.t),d("small","",r(o))),o.espera)return c.classList.add("cb-espera"),v.append(d("small","",o.espera)),
v.disabled=!0,t.append(v),c.append(t),c;let k=d("button","cb-redondo cb-oir"),b=d("button","cb-redondo cb-mi-m"),$=m===o.k,ee=()=>{m=$?"":o.k,s()};if(k.innerHTML=i&&!J.a.paused?l.pausa:l.play,k.setAttribute("aria-label",
(i&&!J.a.paused?"Pausar «":"Oír «")+o.t+"»"),k.onclick=()=>ve(o),v.setAttribute("aria-expanded",String($)),v.onclick=ee,b.innerHTML=l.puntos,b.setAttribute("aria-label","Más opciones de «"+o.t+"»"),b.setAttribute(
"aria-expanded",String($)),b.onclick=ee,t.append(k,v,b),c.append(t),i){let F=d("div","cb-mi-oye"),A=d("input");A.type="range",A.min=0,A.max=1e3,A.value=0,A.setAttribute("aria-label","Por dónde va"),A.oninput=()=>{He=!0},
A.onchange=()=>{He=!1;let te=J&&isFinite(J.a.duration)?J.a.duration:o.s;J&&(J.a.currentTime=A.value/1e3*te)},F.append(A,d("small","","0:00")),c.append(F)}let re=d("div","cb-mi-f"),O=Ae();if(o.tipo==="jingle"){let F=ze(),
A=!!F&&(o.listas.includes(F.id)||(o.deCarpeta||[]).includes(F.id)),te=je("Suena entre canciones",()=>K(te,async()=>(await Ce(o,!A),A?"«"+o.t+"» ya no suena entre canciones.":"«"+o.t+"» va a sonar entre canciones."))),
le=e.mesa().tieneSep(o.id),ge=je("En mis separadores",()=>{if(le)e.mesa().quitarSep(o.id);else if(!e.mesa().ponerSep({id:o.id,t:o.t,a:"Tuyo",s:Math.round(o.s),k:""})){Ge("Ya tienes 12 separadores a mano. Quita uno para p\
oner este.",!0);return}s()});te.setAttribute("aria-pressed",String(A)),ge.setAttribute("aria-pressed",String(le)),re.append(te,ge)}else{let F=G(o).flatMap(te=>te.schedule_items||[]).filter(te=>!te.end_date||te.end_date>=
O),A=je("",()=>De(o));A.innerHTML=l.hora,A.append(d("span","",F.length?jt(F.slice(0,2).map((te,le)=>le?nt(te,O).toLowerCase():nt(te,O)))+(F.length>2?" y más":""):"Programar")),A.setAttribute("aria-label",F.length?"Cambi\
ar el horario de «"+o.t+"»":"Programar «"+o.t+"»"),A.setAttribute("aria-pressed",String(!!F.length)),re.append(A)}if(c.append(re),$){let F=d("div","cb-mi-mas"),A=o.id?{id:o.id,t:o.t,a:o.a&&!zt.test(o.a)?o.a:o.tipo===
"vivo"?"En vivo":"",s:o.s}:null;A&&F.append(je("Cambiar el nombre",()=>de(o)),je("Poner en mi fila",()=>{e.mesa().meter(A),Ge("«"+o.t+"» está en tu fila de música.")}));let te=d("a","cb-suave","Descargar");te.href=o.
toca,te.download=o.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(o.ruta.split(".").pop()||"mp3"),F.append(te,je("Borrar",()=>X(o))),c.append(F)}return c}function V(o){let c=d("li","cb-local"),t=d("div","cb-mi"),i=d("button",
"cb-mi-t"),v=o.trabajo;if(i.append(d("b","",o.t),d("small","",v?v.t:"Solo en este equipo · "+Wt(o.s)+(o.cortada?" · se cerró la página mientras grababas":""))),i.onclick=()=>e.grabadora().abrir(o.id),t.append(i,je(v&&
!v.mal?"Ver":"Abrir",i.onclick,"cb-fuerte")),c.append(t),v&&!v.mal){let k=d("i","cb-progreso"),b=d("b");b.style.transform=`scaleX(${v.n||0})`,k.append(b),c.append(k)}return c}async function K(o,c){o.disabled=!0;try{let t=await c();
await we(!0),Ge(t)}catch(t){o.disabled=!1,t.cerrada?Q():Ge("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function de(o){e.hoja("Cambiar el nombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" \
autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let t=a("nuevo").value.trim();t&&(e.cerrarHoja(),K({},async()=>{await j("file/"+o.id,
{method:"PUT",json:{title:t}});for(let i of G(o))await j("playlist/"+i.id,{method:"PUT",json:{name:t}});return e.mesa().renombrar(o.id,t),"Ahora se llama «"+t+"»."}))},"fuerte"]]);let c=a("nuevo");c.value=o.t,c.focus({
preventScroll:!0}),c.select(),c.onkeydown=t=>{t.key==="Enter"&&a("hoja-b").lastChild.click()}}function X(o){let c=G(o).flatMap(i=>i.schedule_items||[]),t=d("p","","Se borra de la radio y no se puede recuperar."+(c.length?
xt(" También deja de salir: "+jt(c.map(i=>nt(i,Ae()).toLowerCase()))):""));e.hoja("¿Borrar «"+o.t+"»?",t.outerHTML,[["No borrar",e.cerrarHoja],["Sí, borrar",()=>{e.cerrarHoja(),J&&J.k===o.k&&Te(),K({},async()=>{for(let i of G(
o))await j("playlist/"+i.id,{method:"DELETE"});return o.id&&await j("file/"+o.id,{method:"DELETE"}),o.b&&await j("streamer/"+o.dj+"/broadcast/"+o.b,{method:"DELETE"}),o.id&&e.mesa().olvidar(o.id),m="","«"+o.t+"» se borr\
ó."})},"fuerte"]])}function s(){let o=e.grabadora()?e.grabadora().piezas():[],c=a("a-mis-t"),t=o.find(A=>A.trabajo&&!A.trabajo.mal);if(C(c,t?t.trabajo.t:o.length?o.length===1?"Tienes una grabación sin guardar":"Tienes "+
o.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=t?"sube":String(!!o.length),a("mis").hidden)return;let i=a("mis-l"),v=a("mis-f"),k=a("mis-d\
ice"),b=i.scrollTop,$=h==="lista"||h==="cargando"&&f.length,ee=document.activeElement&&i.contains(document.activeElement)?[document.activeElement.closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-g\
raba").hidden=e.aire()||e.grabadora().graba(),k.textContent="",P){let A=d("p","cb-aviso",P.t);A.dataset.tono=P.mal?"mal":"bien",k.append(A)}if(!$)if(k.append(d("p","",h==="cerrada"?"Para ver lo que está guardado en la ra\
dio, entra una vez al panel en este navegador y vuelve aquí.":h==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo tus programas de la radio…")),h==="cerrada"){let A=d("a","cb-fue\
rte","Entrar al panel");A.href="/login",A.target="_blank",A.rel="noopener",k.append(A,je("Ya entré",()=>we()))}else h==="error"&&k.append(je("Intentar otra vez",()=>we()));let re=A=>G(A).length>0||A.tipo==="jingle"&&ze()&&
(A.listas||[]).includes(ze().id),O=(A,te)=>!te||(te==="hora"?re(A):A.tipo===te),F=$?f.filter(A=>O(A,x)):[];if(v.textContent="",v.hidden=!$||!f.length,Vo.forEach(([A,te])=>{let le=f.filter(Ke=>O(Ke,A)).length;if(A&&!le&&x!==
A)return;let ge=je(te+" "+le,()=>{x=A,N=40,i.scrollTop=0,s()},"");ge.setAttribute("aria-pressed",String(x===A)),v.append(ge)}),i.textContent="",x||o.forEach(A=>i.append(V(A))),F.slice(0,N).forEach(A=>i.append(S(A))),F.length>
N){let A=d("li");A.append(je("Ver más",()=>{N+=40,s()})),i.append(A)}if($&&!F.length&&!o.length&&i.append(d("li","cb-vacio",x?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan\
 aquí solos, y los que grabes también.")),C(a("mis-cuenta"),$?"Están en la radio, en la carpeta «"+yt+"»":""),i.scrollTop=b,ea(),ee){let A=[...i.children].find(le=>le.dataset.k===ee[0]),te=A&&[...A.querySelectorAll(
"button")].find(le=>le.className===ee[1]);te&&te.focus({preventScroll:!0})}}a("a-mis").onclick=a("para-mis").onclick=()=>ye(),a("mis-x").onclick=Se,a("mis").addEventListener("click",o=>{o.target.id==="cb-mis"&&Se()}),a("\
mis-graba").onclick=()=>{Se(),e.grabar()},document.addEventListener("visibilitychange",()=>{!document.hidden&&!a("mis").hidden&&h==="cerrada"&&we()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&h==="lista"&&f.some(
o=>o.espera)&&a("ponle").hidden&&!J&&we(!0)},2e4),setTimeout(()=>{(L.emisiones||[]).some(o=>o.t&&!o.ok&&Date.now()-o.en>9e5&&Date.now()-o.en<3*864e5)&&h==="nada"&&we(!0)},8e3);function M(o,c,t){t?(ye("m"+o.id),we().then(
()=>Ge("«"+c.titulo+"» quedó guardado en la radio."))):(e.contarle("«"+c.titulo+"» quedó guardado en la radio.",!0),a("mis").hidden||we(!0))}return{abrir:ye,cerrar:Se,abierta:()=>!a("mis").hidden||!a("ponle").hidden,
subir:H,entreCanciones:Ce,guardado:M,entrar:Q,pintar:s,tecla:o=>o.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(Se(),!0):(Be(),!0),_:()=>({estado:h,items:f.map(o=>({k:o.k,tipo:o.tipo,t:o.t,id:o.id||null,s:Math.
round(o.s),horas:G(o).length})),filtro:x,oye:J?J.k:""})}}var Zt=1.4,Nn=3,Tt=12,rt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),On=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
Kt=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Go=e=>e.charAt(0).toUpperCase()+e.slice(1),Qo=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],In=e=>Go(Qo.reduce((a,[l,L])=>a.replace(l,L),e)),Bn=e=>e+(e===1?" canción":" canciones"),en=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],Wo=e=>{let a=en.find(([l])=>l.test(e));
return a?a[1]:e},an='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',tn='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',Un=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,Vn=e=>`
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
      </div>
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,Hn=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,Fn=e=>`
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
    <div class="cb-bib-aire">${an}${tn}</div>
  </div></div>`;function $n(e){let{$:a,I:l,CFG:L,O:p,recordar:D,motor:C,limpiarTitulo:d,movil:h}=e,f="/api/station/"+L.shortcode+"/",T=u=>u.f?u.u||(u.u=URL.createObjectURL(u.f)):f+"file/"+u.id+"/play",x=(u,w,z)=>{let ie=document.
createElement(u);return w&&(ie.className=w),z!=null&&(ie.textContent=z),u==="button"&&(ie.type="button"),ie},m=(u,w)=>{u.textContent!==w&&(u.textContent=w)},Z=null,P,I,se,N,B,j,_,y=null,H=!1,W=!1,Ae=1,Re=0,Ne=0,oe=(p.fila||
[]).slice(),G=oe.length?0:-1,ze=(u,w)=>(u==null?w:u)/100,we=(u,w,z)=>{let ie=Z.currentTime,Le=u.gain,pe=Le.value;Le.cancelScheduledValues(ie),Le.setValueAtTime(pe,ie),Le.linearRampToValueAtTime(w,ie+z)};function ke(u){Z=
u.ctx,P=u.G(ze(p.volMus,60)),I=u.G(1),se=u.G(ze(p.volSep,80)),P.connect(I),[I,se].forEach(z=>{z.connect(u.maestro),z.connect(u.casa)});let w=(z,ie)=>{let Le=new Audio,pe=u.G(ie);Le.preload="auto",Z.createMediaElementSource(
Le).connect(pe),pe.connect(z);try{Le.load()}catch{}return{a:Le,g:pe,m:null,src:"",t:0,espera:!1}};N=w(P,0),B=w(P,0),j=w(se,1),_=w(u.casa,1),[N,B].forEach(z=>{z.a.addEventListener("timeupdate",()=>{z===y&&!z.a.loop&&!z.a.
paused&&!H&&xe()&&z.a.duration>20&&z.a.duration-z.a.currentTime<Zt+.8&&ae(G+1)}),z.a.addEventListener("ended",()=>{z===y&&ce()}),z.a.addEventListener("error",()=>{z===y&&z.src&&z.m&&Oe(z)}),["playing","pause","waiting"].
forEach(ie=>z.a.addEventListener(ie,()=>{z===y&&(z.espera=ie==="waiting",V())}))}),j.a.addEventListener("ended",()=>{Re=0,t()}),j.a.addEventListener("error",()=>{!Re||!j.src||(Re=0,t(),da())}),_.a.addEventListener("ended",
()=>qa())}let xe=()=>p.sola!==!1&&!!oe[G+1]&&!e.hablaLuego(),be=()=>!!(y&&y.m&&!y.a.paused&&!y.a.ended);function ae(u){let w=oe[u];if(!w)return;C(),qa(),e.empieza();let z=y===N?B:N,ie=y,Le=be();clearTimeout(z.t),H=W=!1,ie&&
(clearTimeout(ie.t),we(ie.g,0,Le?Zt:.04),ie.t=setTimeout(()=>{ie.a.pause(),ie.m=null,_e()},Le?Zt*1e3+80:60)),y=z,G=u,z.m=w,z.espera=!0;let pe=T(w);z.src!==pe||z.a.error?(z.src=pe,z.a.src=pe):z.a.currentTime>.2&&(z.a.currentTime=
0),z.a.loop=R(),we(z.g,1,Le?.5:.05);let qe=z.a.play();qe&&qe.catch(()=>{z===y&&V()}),K(),ie||setTimeout(_e,1500)}let R=()=>!!p.repite&&!e.hablaLuego();function ue(){y&&(y.a.loop=R()),V()}function _e(){if(!Z||!y)return;let u=y===
N?B:N,w=oe[G+1];if(!w||!u.a.paused)return;let z=T(w);u.src!==z&&(u.src=z,u.a.src=z)}function Ce(){if(be()&&!H){let u=y;clearTimeout(u.t),we(u.g,0,.12),u.t=setTimeout(()=>u.a.pause(),140);return}if(y&&y.m&&y.m===oe[G]&&!y.
a.ended&&!y.a.error){C(),e.empieza(),clearTimeout(y.t),H=!1,we(y.g,1,.15);let u=y.a.play();u&&u.catch(()=>{}),V();return}ae(Math.max(G,0))}function U(){if(!be()||H)return;let u=y;H=!0,clearTimeout(u.t),we(u.g,0,Nn),u.t=setTimeout(
()=>{u.a.pause(),u.m=null,H=!1,oe[G+1]&&G++,K(),e.sinMusica()},Nn*1e3+60),V()}function ce(){if(xe()){ae(G+1);return}y.m=null,oe[G+1]?G++:W=!0,K(),e.sinMusica()}function Oe(u){let w=u.m;if(u.m=null,u.src="",Ie="«"+w.t+"»\
 no se pudo tocar.",Pe=Date.now()+6e3,w.id&&da(),K(),e.hablaLuego()){e.sinMusica();return}p.sola!==!1&&oe[G+1]&&b.e!=="cerrada"&&setTimeout(()=>{!be()&&oe[G+1]&&ae(G+1)},900)}let Ie="",Pe=0;function De(){if(qa(),be()){clearTimeout(
y.t),H=!1,we(y.g,0,.2);let u=y;u.t=setTimeout(()=>u.a.pause(),230)}Re&&(Re=0,j.a.pause(),t())}let Be=!1,Ee=!1;function We(u){if(Ee=u,!Z)return;let w=Math.min(u&&p.baja!==!1?.18:1,Re?.3:1,Be?.3:1);w!==Ae&&(I.gain.setTargetAtTime(
w,Z.currentTime,w<Ae?Be?.03:.09:.5),Ae=w);let z=ze(p.volSep,80)*(u&&p.baja!==!1?.5:1);z!==Ze&&(se.gain.setTargetAtTime(z,Z.currentTime,.1),Ze=z)}let Ze=-1,q=u=>{Be!==u&&(Be=u,We(Ee))};function ne(){if(!be()||H)return;let u=y;
H=!0,clearTimeout(u.t),we(u.g,0,1.3),u.t=setTimeout(()=>{u.a.pause(),H=!1,V(),e.sinMusica()},1360),V()}function J(){if(!be()||H)return!1;let u=y,w=u.a,z=performance.now(),ie=1500;H=!0,clearTimeout(u.t);let Le=oa=>{w.preservesPitch=
w.webkitPreservesPitch=w.mozPreservesPitch=oa};Le(!1);let pe=Z.currentTime,qe=u.g.gain;qe.cancelScheduledValues(pe),qe.setValueAtTime(qe.value,pe),qe.setValueAtTime(1,pe+ie/1e3-.35),qe.linearRampToValueAtTime(0,pe+ie/1e3);
let Qe=setInterval(()=>{let oa=(performance.now()-z)/ie;if(oa<1&&y===u&&H){try{w.playbackRate=Math.max(.07,Math.pow(1-oa,1.25))}catch{}return}clearInterval(Qe);try{w.playbackRate=1}catch{}Le(!0),!(oa<1)&&(w.pause(),u.m=null,
H=!1,oe[G+1]&&G++,K(),e.sinMusica())},16);return V(),!0}function Te(){let u=oe[G];return be()&&!H?u:!u||W||u.id&&b.e==="cerrada"?null:(Ce(),u)}let ve=()=>{oe[G+1]&&ae(G+1)},He=()=>{p.fila=oe.filter(u=>u.id).slice(0,80).map(
({id:u,t:w,a:z,s:ie,art:Le})=>({id:u,t:w,a:z,s:ie,art:Le})),D()};function ea(u){oe.push(u),G<0?G=0:W&&!be()&&(G=oe.length-1,W=!1),He(),_e(),K()}function Ge(u){for(let w of u){if(w.type&&!/^(audio|video)\//.test(w.type))continue;
let z={f:w,t:d(w.name.replace(/\.[^.]+$/,""))||w.name,a:"De este equipo",s:0},ie=new Audio;ie.preload="metadata",ie.onloadedmetadata=()=>{isFinite(ie.duration)&&(z.s=ie.duration,K()),ie.removeAttribute("src")},ie.src=T(z),
ea(z)}}function Q(u){let w=oe[u];if(w){if(y&&y.m===w){let z=y;clearTimeout(z.t),H=!1,we(z.g,0,.3),z.m=null,z.t=setTimeout(()=>{z.a.pause(),be()||e.sinMusica()},320)}oe.splice(u,1),w.u&&setTimeout(()=>URL.revokeObjectURL(
w.u),800),(u<G||G>=oe.length)&&(G=oe.length?Math.max(G-1,0):-1),He(),K()}}function ye(u,w){if(w<0||w>=oe.length||w===u)return;let z=oe[G],[ie]=oe.splice(u,1);oe.splice(w,0,ie),G=oe.indexOf(z),He(),_e(),S()}let Se=u=>ye(u,
u<G?G:G+1),je=!1;function r(u,w,z){if(u.button)return;u.preventDefault();let ie=u.currentTarget,Le=[...a("lista").children],pe=Le.length>1?Math.abs(Le[1].offsetTop-Le[0].offsetTop):w.offsetHeight,qe=u.clientY,Qe=z;je=!0;
try{ie.setPointerCapture(u.pointerId)}catch{}w.classList.add("cb-lleva");let oa=Ma=>{let Ea=Ma.clientY-qe;w.style.transform=`translateY(${Ea}px)`,Qe=Math.max(0,Math.min(Le.length-1,z+Math.round(Ea/pe))),Le.forEach((me,Me)=>{
me!==w&&(me.style.transform=Me>z&&Me<=Qe?`translateY(${-pe}px)`:Me<z&&Me>=Qe?`translateY(${pe}px)`:"")})},ha=()=>{ie.removeEventListener("pointermove",oa),je=!1,Qe!==z?ye(z,Qe):S()};ie.addEventListener("pointermove",oa),
ie.addEventListener("pointerup",ha,{once:!0}),ie.addEventListener("pointercancel",ha,{once:!0})}function S(){if(je)return;let u=a("lista");u.textContent="",oe.forEach((z,ie)=>{let Le=x("li",ie===G?"on":ie<G?"ya":""),pe=x(
"button","cb-mango"),qe=x("button","cb-cancion"),Qe=x("button","cb-x"),oa=x("span"),ha=ie===G?"Ahora":ie===G+1?"Sigue":"";pe.innerHTML=l.mango,pe.setAttribute("aria-label","Mover «"+z.t+"»: arrastra, o usa las flechas"),
pe.onpointerdown=Ea=>r(Ea,Le,ie),pe.onkeydown=Ea=>{let me=Ea.key==="ArrowUp"?-1:Ea.key==="ArrowDown"?1:0;if(!me)return;Ea.preventDefault(),ye(ie,ie+me);let Me=u.children[Math.max(0,Math.min(oe.length-1,ie+me))];Me&&Me.firstChild.
focus()};let Ma=x("small","",[z.a,z.s?rt(z.s):""].filter(Boolean).join(" · "));if(ha&&Ma.prepend(x("em","",ha)),oa.append(x("b","",z.t),Ma),qe.append(oa),qe.setAttribute("aria-label","Tocar ya «"+z.t+"»"),qe.onclick=()=>ae(
ie),Qe.innerHTML=l.quitar,Qe.setAttribute("aria-label","Quitar «"+z.t+"» de la fila"),Qe.onclick=()=>Q(ie),Le.append(pe,qe),!ha&&oe.length>2){let Ea=x("button","cb-luego-b","Que siga");Ea.setAttribute("aria-label","Que\
 «"+z.t+"» sea la que sigue"),Ea.onclick=()=>Se(ie),Le.append(Ea)}Le.append(Qe),u.appendChild(Le)});let w=oe.reduce((z,ie)=>z+(ie.s||0),0);a("m-cabeza").hidden=!oe.length,m(a("m-total"),Bn(oe.length)+(w?" · "+On(w):""))}
function V(){let u=oe[G],w=be(),z=oe[G+1];if(a("mini").hidden=!u||!(w||e.alAire()),a("plato").hidden=!u,a("m-vacia").hidden=!!u,!u)return;m(a("m-que"),u.t),m(a("m-quien"),Date.now()<Pe?Ie:w&&y.espera?"Cargando…":H?"Baj\
ando…":u.a||"De la radio");let ie=a("m-foto"),Le=u.art||"/static/img/generic_song.jpg";ie.dataset.de!==Le&&(ie.dataset.de=Le,ie.src=Le);let pe=a("m-play"),qe=w&&!H;pe.dataset.va!==String(qe)&&(pe.dataset.va=String(qe),
pe.firstChild.innerHTML=qe?l.pausa:l.play,m(pe.lastChild,qe?"Pausa":"Tocar")),a("m-sigue").disabled=!oe[G+1],a("m-parar").disabled=!qe,a("m-repite").setAttribute("aria-pressed",String(!!p.repite));let Qe=e.hablaLuego()?"\
Al terminar se abre tu micrófono":p.repite?"Se repite hasta que la pares":z?p.sola===!1?"Al terminar se detiene. Después: "+z.t:"Sigue: "+z.t:"No hay otra después";m(a("m-luego"),Qe);let oa=a("mini-play");oa.dataset.va!==
String(qe)&&(oa.dataset.va=String(qe),oa.innerHTML=qe?l.pausa:l.play,oa.setAttribute("aria-label",qe?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=!z,m(a("mini-que"),u.t),X=Qe,M()}let K=()=>{S(),V()},de=!1,
X="",s=()=>be()&&isFinite(y.a.duration)?Math.max(0,y.a.duration-y.a.currentTime):0;function M(){let u=oe[G];if(u){let w=y&&y.m===u?y.a:null,z=w&&isFinite(w.duration)&&w.duration?w.duration:u.s||0,ie=w?w.currentTime:0,Le=a(
"m-avance");de||(Le.value=z?Math.round(ie/z*1e3):0,m(a("m-va"),rt(ie)),m(a("m-falta"),"-"+rt(z-ie))),Le.disabled=!w,m(a("mini-luego"),(be()?"Quedan "+rt(z-ie):"En pausa")+" · "+X),a("m-falta").dataset.tono=be()&&!p.repite&&
z-ie<20?"ojo":""}if(Re){let w=a("pads").querySelector("[aria-pressed=true]"),z=j.a;w&&z.duration&&(w.querySelector("i").style.transform=`scaleX(${z.currentTime/z.duration})`,m(w.querySelector("small"),"Quedan "+Math.ceil(
z.duration-z.currentTime)+" s"))}}setInterval(M,250);let o=new Map,c=()=>(p.sep||[]).slice(0,Tt);function t(){let u=a("pads"),w=c();u.textContent="",w.forEach((z,ie)=>{let Le=x("button","cb-pad");Le.dataset.k=z.k||"",Le.
setAttribute("aria-pressed",String(Re===z.id)),Le.append(x("i"),x("b","",z.t),x("small","",[z.a,z.s?Math.round(z.s)+" s":""].filter(Boolean).join(" · "))),ie<9&&!h&&Le.append(x("kbd","",String(ie+1))),Le.onclick=()=>i(z),
u.appendChild(Le)}),a("s-volumen").hidden=!w.length,m(a("s-nota"),w.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":b.e==="cerrada"?"Entra al panel en este navegador para traer los separado\
res de la radio.":b.e==="lista"?"Elige los que quieras tener a mano.":b.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separadores de la radio…")}function i(u){if(C(),clearTimeout(
j.t),Re===u.id){Re=0,we(j.g,0,.25),j.t=setTimeout(()=>j.a.pause(),270),t();return}Re=u.id,j.g.gain.cancelScheduledValues(0),j.g.gain.value=1,j.src=o.get(u.id)||T(u),j.a.src=j.src;let w=j.a.play();w&&w.catch(()=>{}),t(),setTimeout(
k,400)}let v=!1;async function k(){if(!(v||b.e!=="lista")){v=!0;for(let u of c())if(!o.has(u.id))try{let w=await fetch(T(u));w.ok&&o.set(u.id,URL.createObjectURL(await w.blob()))}catch{}v=!1}}let b={e:"nada",todas:[],grupos:[],
p:null},$=async u=>{let w=await fetch(f+u,{headers:{Accept:"application/json"}});if(w.status===401||w.status===403)throw Object.assign(new Error("sesión"),{cerrada:!0});if(!w.ok)throw new Error(String(w.status));return w.
json()},ee=u=>{let w=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(u||"");if(!w)return{t:d(u)||"Separador",a:"",k:""};let z=Kt(w[2]);return{t:In(w[3]),a:In(w[1]),k:/fuego/.test(z)?"fuego":/adorac/.test(z)?"adoracion":/alabanza/.
test(z)?"alabanza":""}};function re(){return b.e==="cargando"||b.e==="lista"?b.p:(b.e="cargando",Ue(),b.p=Promise.all([$("files"),$("playlists").catch(()=>[])]).then(([u,w])=>{let z=new Set(w.filter(pe=>pe.is_enabled&&pe.
description!==Pt).map(pe=>pe.id)),ie=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});b.todas=(Array.isArray(u)?u:u.rows||[]).map(pe=>{let qe=[...new Set((pe.playlists||[]).filter(me=>!z.size||z.has(me.id)).map(me=>Wo(
me.name)).concat(/^10_programas\//i.test(pe.path||"")?["Mis grabaciones"]:[]))],Qe=/^10_programas\//i.test(pe.path||""),oa=Qe&&(Yt(pe.title)||pe.title),ha=qe.includes("Separadores")?ee(pe.title):null,Ma=oa||(ha?ha.t:d(pe.
title))||String(pe.path||"").split("/").pop().replace(/\.[^.]+$/,""),Ea=oa?Yt(pe.title)?"En vivo":pe.artist||"Tuyo":ha?ha.a:d(pe.artist)||"";return{id:pe.id,t:Ma,a:Ea,s:pe.length||0,art:pe.art?String(pe.art).replace(/^https?:\/\/[^/]+/,
""):"",g:qe,k:ha?ha.k:"",n:ha?pe.artist||"":Ma,q:Kt([Ma,Ea,pe.title,pe.artist,pe.album].concat(qe).join(" "))}}).sort((pe,qe)=>ie.compare(pe.n,qe.n));let Le=new Map;b.todas.forEach(pe=>pe.g.forEach(qe=>Le.set(qe,(Le.get(
qe)||0)+1))),b.grupos=en.map(pe=>pe[1]).filter(pe=>Le.has(pe)).concat([...Le.keys()].filter(pe=>!en.some(qe=>qe[1]===pe))).map(pe=>[pe,Le.get(pe)]),b.e="lista",p.sep||(p.sep=b.todas.filter(pe=>pe.g.includes("Separadores")).
slice(0,8).map(Ye),D())}).catch(u=>{b.e=u.cerrada?"cerrada":"error"}).then(()=>{Ue(),t()}))}let O=u=>ea({id:u.id,t:u.t,a:u.a,s:u.s}),F=u=>c().some(w=>w.id===u),A=()=>c().length<Tt,te=u=>{p.sep=c().filter(w=>w.id!==u),D(),
t()};function le(u){return!p.sep&&b.e!=="error"&&b.e!=="cerrada"?(Promise.resolve(re()).then(()=>{p.sep=p.sep||[],le(u)}),!0):F(u.id)?!0:A()?(p.sep=c().concat([Ye(u)]),D(),t(),k(),!0):!1}let ge=()=>{b.e==="lista"&&(b.e="\
nada",re())};function Ke(u,w){[...oe,...c()].forEach(z=>{z.id===u&&(z.t=w)}),He(),K(),t(),ge()}function Fe(u){te(u);for(let w=oe.length-1;w>=0;w--)oe[w].id===u&&Q(w);ge()}function da(){$("playlists").catch(u=>{u.cerrada&&
(b.e="cerrada",t(),e.alAire()||za("fila"))})}let la=()=>{(b.e==="cerrada"||b.e==="error")&&(b.e="nada",re())};document.addEventListener("visibilitychange",()=>{!document.hidden&&b.e==="cerrada"&&la()});let Ye=({id:u,t:w,
a:z,s:ie,k:Le})=>({id:u,t:w,a:z,s:ie,k:Le}),ka=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{return!1}},ga="fila",xa="",ya="",ja=80,Oa=null;function za(u){ga=u,xa=u==="sep"?
"Separadores":"",ya="",ja=80,a("busca").value="",a("bib").hidden&&(Oa=ka()?document.activeElement:null),m(a("bib-t"),u==="sep"?"Elige tus separadores":"Canciones de la radio"),a("bib").hidden=!1,e.tapar(!0),a("canciones").
scrollTop=0;try{history.pushState({afBib:1},"")}catch{}la(),re(),Ue(),a(h?"bib-x":"busca").focus({preventScroll:!0})}let ua=0;function Ca(u){if(!a("bib").hidden&&(qa(),a("bib").hidden=!0,e.tapar(!1),Oa?Oa.focus({preventScroll:!0}):
document.activeElement&&document.activeElement.blur(),!u))try{history.state&&history.state.afBib&&(ua++,history.back())}catch{}}let Ba=()=>ua?(ua--,!0):a("bib").hidden?!1:(Ca(!0),!0),wa=u=>ga==="sep"?c().some(w=>w.id===u.
id):oe.some(w=>w.id===u.id);function Ra(u,w){let z=wa(w);u.classList.toggle("on",z);let ie=u.querySelector(".cb-signo");ie.innerHTML=z?l.bien:l.mas,u.querySelector(".cb-cancion").setAttribute("aria-label",(ga==="sep"?z?"\
Quitar ":"Poner ":"Agregar a la fila ")+"«"+w.t+"»")}function aa(u){let w=x("li"),z=x("button","cb-redondo cb-oir"),ie=x("button","cb-cancion"),Le=x("span");return w.dataset.id=u.id,z.innerHTML=Ne===u.id?l.pausa:l.play,
z.setAttribute("aria-label","Oír antes «"+u.t+"», solo tú"),z.onclick=()=>Ua(u),Le.append(x("b","",u.t),x("small","",[u.a,rt(u.s)].filter(Boolean).join(" · "))),ie.append(Le,x("i","cb-signo")),ie.onclick=()=>{if(ga===
"fila")ea({id:u.id,t:u.t,a:u.a,s:u.s,art:u.art});else if(wa(u))p.sep=c().filter(pe=>pe.id!==u.id),D(),t();else if(c().length>=Tt){m(a("bib-cuenta"),`Caben ${Tt}: quita uno para poner otro.`);return}else p.sep=c().concat(
[Ye(u)]),D(),t(),k();Ra(w,u),ra()},w.append(z,ie),Ra(w,u),w}function ra(){let u=oe.length,w=oe.reduce((z,ie)=>z+(ie.s||0),0);m(a("bib-cuenta"),b.e!=="lista"?"":ga==="sep"?c().length+" de "+Tt+" a mano":u?"En tu fila: "+Bn(
u)+" · "+On(w):"Toca una canción para agregarla")}function Ue(){if(a("bib").hidden)return;let u=a("canciones"),w=a("bib-dice"),z=a("grupos"),ie=b.e==="lista";if(u.textContent="",w.textContent="",z.textContent="",a("bus\
ca").disabled=!ie,ra(),!ie){let qe=x("p","",b.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":b.e==="error"?
"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(w.appendChild(qe),b.e==="cerrada"){let Qe=x("a","cb-fuerte","Entrar al panel");Qe.href="/login",Qe.target="\
_blank",Qe.rel="noopener",w.appendChild(Qe)}if(b.e!=="cargando"){let Qe=x("button","cb-suave",b.e==="cerrada"?"Ya entré":"Intentar otra vez");Qe.onclick=()=>{la()},w.appendChild(Qe)}return}[["",b.todas.length]].concat(b.
grupos).forEach(([qe,Qe])=>{let oa=x("button","",(qe||"Todas")+" "+Qe);oa.setAttribute("aria-pressed",String(qe===xa)),oa.onclick=()=>{xa=qe,ja=80,Ue(),u.scrollTop=0},z.appendChild(oa)});let Le=Kt(ya).split(/\s+/).filter(
Boolean),pe=b.todas.filter(qe=>(!xa||qe.g.includes(xa))&&Le.every(Qe=>qe.q.includes(Qe)));pe.length||w.appendChild(x("p","",ya?`No encuentro «${ya}»${xa?" en "+xa:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),
pe.slice(0,ja).forEach(qe=>u.appendChild(aa(qe))),u.dataset.hay=String(pe.length>ja)}a("canciones").addEventListener("scroll",u=>{let w=u.currentTarget;if(w.dataset.hay==="true"&&w.scrollTop+w.clientHeight>w.scrollHeight-
500){let z=w.scrollTop;ja+=80,Ue(),w.scrollTop=z}},{passive:!0});function fa(){a("canciones").querySelectorAll("li").forEach(u=>{let w=Number(u.dataset.id)===Ne;u.firstChild.innerHTML=w?l.pausa:l.play,u.firstChild.classList.
toggle("on",w)})}function Ua(u){if(C(),Ne===u.id){qa();return}Ne=u.id,_.src=T(u),_.a.src=_.src;let w=_.a.play();w&&w.catch(()=>{}),fa(),m(a("bib-cuenta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu\
 micrófono.":"Oyes «"+u.t+"». Esto no sale al aire.")}function qa(){Ne&&(Ne=0,_.a.pause(),fa(),ra())}a("m-vol").value=p.volMus==null?60:p.volMus,a("s-vol").value=p.volSep==null?80:p.volSep,a("m-baja").checked=p.baja!==
!1,a("m-sola").checked=p.sola!==!1,a("m-play").onclick=Ce,a("m-sigue").onclick=()=>ae(G+1),a("m-parar").onclick=U,a("m-repite").onclick=()=>{p.repite=!p.repite,D(),ue()},a("mini-play").onclick=Ce,a("mini-otra").onclick=()=>ae(
G+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=u=>{p.volMus=Number(u.target.value),D(),Z&&P.gain.setTargetAtTime(p.volMus/100,Z.currentTime,.03)},a("s-vol").oninput=u=>{p.volSep=Number(u.target.value),
D()},a("m-baja").onchange=u=>{p.baja=u.target.checked,D()},a("m-sola").onchange=u=>{p.sola=u.target.checked,D(),V()},a("m-avance").oninput=u=>{let w=y&&y.a;if(!w||!isFinite(w.duration))return;de=!0;let z=Number(u.target.
value)/1e3*w.duration;m(a("m-va"),rt(z)),m(a("m-falta"),"-"+rt(w.duration-z))},a("m-avance").onchange=u=>{let w=y&&y.a;de=!1,w&&isFinite(w.duration)&&(w.currentTime=Math.min(Number(u.target.value)/1e3*w.duration,w.duration-
1))},a("m-vaciar").onclick=()=>{let u=be()?y.m:null;for(let w=oe.length-1;w>=0;w--)oe[w]!==u&&Q(w);u||(G=-1,K())},a("m-radio").onclick=()=>za("fila"),a("s-elige").onclick=()=>za("sep"),a("archivos").onchange=u=>{Ge(u.target.
files),u.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>Ca(),a("bib").addEventListener("click",u=>{u.target.id==="cb-bib"&&Ca()});let Pa=0;a("busca").oninput=u=>{clearTimeout(Pa);let w=u.target.value.trim();
Pa=setTimeout(()=>{ya=w,ja=80,Ue(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=u=>{u.key==="Enter"&&u.target.blur()},a("m-foto").onerror=u=>{let w=u.target;w.src.indexOf("generic_song")<0&&(w.src="/static/img/\
generic_song.jpg")};function Xa(u){if(!a("bib").hidden)return u.key==="Escape"?(Ca(),!0):!1;if(u.key===" "&&oe.length&&!ka())return u.preventDefault(),document.activeElement&&document.activeElement.blur(),Ce(),!0;let w=/^[1-9]$/.
test(u.key)?c()[Number(u.key)-1]:null;return w?(i(w),!0):!1}return K(),t(),setTimeout(re,700),{conectar:ke,nivelar:We,agachar:q,hacerSitio:ne,frenar:J,seguirla:Te,otra:ve,alternar:Ce,callar:De,alDia:ue,queda:s,precargar:k,
tecla:Xa,atras:Ba,cerrar:Ca,abierta:()=>!a("bib").hidden,meter:O,ponerSep:le,quitarSep:te,tieneSep:F,hayHueco:A,refrescar:ge,renombrar:Ke,olvidar:Fe,cancion:()=>be()&&!H?y.m:null,separador:()=>Re,_:()=>({lista:oe.map(u=>u.
t),i:G,suena:be(),bib:b.e,todas:b.todas.length,va:y?y.a.currentTime:0,nivel:Ae,guardados:o.size,plato:y===N?"A":y===B?"B":""})}}var Wn="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",_t=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Jn=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Gn={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},Jo=[["platillo","Platillo","",{}]],Qn=([e,a,l,L],p)=>Object.assign({id:e,
n:a,d:l,g:p},p==="fondos"?{fondo:!0}:{},L),Rt=Object.keys(Gn).flatMap(e=>Gn[e].map(a=>Qn(a,e))).concat(Jo.map(e=>Qn(e,"")));var on='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',Xo='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',nn=12,Yo=30*1048576,Xn=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${on}Favoritos</button>${_t.map(([a,l,L])=>`<button type="button" \
data-grupo="${a}" data-k="${L}" aria-pressed="false">${l}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${on}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${Xo}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Yn(e){let{$:a,O:l,recordar:L,motor:p,movil:D}=e,
C=window.AF_SONIDOS||Wn,d=null,h,f,T,x,m,Z=!1,P="",I=!1,se=[],N=null,B=0,j=new Map,_=new Map,y=new Set,H=new Map,W=new Set,Ae=()=>l.favs||Jn,Re=new Map(Rt.map(s=>[s.id,s])),Ne=s=>Re.get(s)||se.find(M=>M.id===s),oe=(s,M,o)=>{
let c=d.currentTime,t=s.gain,i=t.value;t.cancelScheduledValues(c),t.setValueAtTime(i,c),t.linearRampToValueAtTime(M,c+o)},G=s=>Math.pow(s/80,1.5),ze=()=>G(l.volSon==null?80:l.volSon),we=()=>.55*G(l.volFon==null?80:l.volFon);
function ke(s,M){d=s.ctx,h=s.G,m=M,f=h(ze()),T=h(we()),x=h(1),f.connect(m),T.connect(x),x.connect(m);let o=h(1);return f.connect(o),x.connect(o),o}let xe=s=>new Promise((M,o)=>{let c=d.decodeAudioData(s,M,o);c&&c.then&&c.
then(M,o)});async function be(s){if(s.mio)return s.blob.arrayBuffer();let M=C+(s.archivo||s.id)+".mp3",o=null;try{o=await caches.open("af-sonidos");let t=await o.match(M);if(t)return t.arrayBuffer()}catch{}let c=await fetch(
M,{credentials:"omit"});if(!c.ok)throw new Error(String(c.status));return o&&o.put(M,c.clone()).catch(()=>{}),c.arrayBuffer()}function ae(s){if(j.has(s)){let c=j.get(s);return j.delete(s),j.set(s,c),Promise.resolve(c)}if(_.
has(s))return _.get(s);let M=Ne(s),o=be(M).then(xe).then(c=>{_.delete(s),W.delete(s),j.set(s,c);let t=D?26:70;if(M.fondo)for(let i of j.keys())i!==s&&Ne(i)&&Ne(i).fondo&&!H.has(i)&&j.delete(i);for(let i of j.keys()){if(j.
size<=t)break;!H.has(i)&&!Ae().includes(i)&&j.delete(i)}return c},c=>{throw _.delete(s),c});return _.set(s,o),o}let R=0;function ue(){if(!d||R)return;let s=Ae().concat(q().map(M=>M.id),D?[]:Rt.map(M=>M.id)).find(M=>{let o=Ne(
M);return o&&!o.fondo&&!j.has(M)&&!W.has(M)});s&&(R=1,ae(s).catch(()=>{W.add(s)}).then(()=>{R=0,setTimeout(ue,30)}))}async function _e(s){let M=Ne(s);if(M){if(p(),H.has(s)){M.remate&&!H.get(s).cae?Oe(s):ce(s);return}if(y.
delete(s)){Q(s);return}if(M.frena&&e.frenar&&!Z&&e.frenar()){ye(s,1.5);return}if(!j.has(s)){y.add(s),W.delete(s),Q(s);let o=Date.now();try{await ae(s)}catch{let t=y.delete(s);W.add(s),Q(s),t&&Ge("«"+M.n+"» no se pudo ba\
jar. Revisa tu internet y tócalo otra vez.","mal");return}if(!y.delete(s))return;if(Date.now()-o>(M.fondo?9e3:2500)){Q(s),Ge("«"+M.n+"» ya está listo. Tócalo otra vez.");return}}Ce(M,j.get(s)),M.remate&&ae(M.remate).
catch(()=>{})}}function Ce(s,M){let o=d.createBufferSource(),c=h(s.fondo?0:s.gana||1),t={n:o,g:c,s,t:0};if(o.buffer=M,o.connect(c),c.connect(s.fondo?T:f),s.vuelta||s.fondo){let[i,v]=s.vuelta||[0,M.duration];o.loop=!0,o.loopStart=
i,o.loopEnd=v}if(s.fondo){for(let[i,v]of H)v.s.fondo&&ce(i,1.4);Z||(e.calla(),l.ultFon=s.id,L()),oe(c,s.gana||1,.9),o.start(0,s.vuelta?s.vuelta[0]:0)}else o.start(),o.loop||(t.t=setTimeout(()=>U(s.id,t),M.duration*1e3),t.
cola=setTimeout(()=>{t.cae=!0,Pe()},Math.max(150,(M.duration-Math.min(1.2,M.duration*.3))*1e3)));H.set(s.id,t),t.desde=Date.now(),t.dura=o.loop?0:M.duration,Pe(),Q(s.id),e.pintar()}let U=(s,M)=>{if(H.get(s)===M){H.delete(
s);try{M.g.disconnect()}catch{}Pe(),Q(s),e.pintar()}};function ce(s,M){let o=H.get(s);if(!o)return;clearTimeout(o.t),clearTimeout(o.cola);let c=M||(o.s.fondo?1.6:.16);oe(o.g,0,c),H.delete(s),setTimeout(()=>{try{o.n.stop(),
o.g.disconnect()}catch{}},c*1e3+60),Pe(),Q(s),e.pintar()}function Oe(s){let M=Ne(s).remate;ce(s,.12),ae(M).then(o=>Ce(Object.assign({},Ne(M),{id:s}),o)).catch(()=>{})}let Ie=s=>{y.clear();for(let M of[...H.keys()])ce(M,s);
Te()},Pe=()=>e.agachar(!Z&&[...H.values()].some(s=>!s.s.fondo&&!s.cae));function De(s){if(!d)return;let M=(s?.42:1)*([...H.values()].some(o=>!o.s.fondo&&!o.cae)?.5:1);M!==N&&(x.gain.setTargetAtTime(M,d.currentTime,N==null||
M<N?.12:.6),N=M)}let Be=()=>{for(let s of H.values())if(s.s.fondo)return s.s;return null},Ee=()=>Ne(l.ultFon)&&Ne(l.ultFon).fondo?l.ultFon:"fondo-oracion";async function We(){if(!Be()){let s=Ee(),M=await ae(s);Be()||Ce(Ne(
s),M)}return Be()}let Ze=s=>{let M=Be();M&&ce(M.id,s||1.6)};function q(){return P==="favoritos"?Ae().map(Ne).filter(Boolean):P==="mios"?se:Rt.filter(s=>s.g===P)}let ne=s=>s.mio?"mio":(_t.find(M=>M[0]===s.g)||[])[2],J=s=>y.
has(s.id)?"Cargando…":W.has(s.id)?"No se pudo bajar":H.has(s.id)&&s.remate&&!H.get(s.id).cae?"Toca: platillo":H.has(s.id)&&s.fondo?"Sonando":s.d||"";function Te(){let s=a("sonidos"),M=q(),o=Ae();s.textContent="",s.dataset.
elige=String(I),M.forEach((t,i)=>{let v=document.createElement("button"),k=($,ee)=>{let re=document.createElement($);return ee&&(re.textContent=ee),v.append(re),re};v.type="button",v.className="cb-pad",v.dataset.sonido=t.
id,v.dataset.k=ne(t),t.fondo&&(v.dataset.fondo=""),k("i"),k("b",t.n),k("small");let b=k("em");if(b.innerHTML=on,b.hidden=!o.includes(t.id)||P==="favoritos",P==="favoritos"&&!D&&i<9&&!I&&k("kbd","⇧"+(i+1)),v.onclick=()=>I?
je(t.id):_e(t.id),s.append(v),I&&t.mio){let $=document.createElement("div");$.className="cb-mio",$.innerHTML='<input type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se rep\
ite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[ee,re]=$.querySelectorAll("input");ee.value=t.n,re.checked=!!t.fondo,ee.onchange=()=>{t.n=ee.value.trim()||t.n,S(t)},re.onchange=()=>{
ce(t.id),t.fondo=re.checked,S(t)},$.lastChild.onclick=()=>V(t),s.append($)}Q(t.id)});let c=P==="mios"&&!se.length?"Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equ\
ipo.":P==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":I?"Toca los que quieras tener a mano. Hasta "+nn+".":P==="favoritos"&&!M.length?"Toca «Elegir favoritos» y marca l\
os que más uses.":"";clearTimeout(He),ea(c),a("son-elige").setAttribute("aria-pressed",String(I)),a("son-elige").lastChild.textContent=I?"Listo":P==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll(
"#cb-son-g button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.grupo===P)))}let ve="",He=0,ea=s=>{ve=s;let M=a("son-nota");M.dataset.tono="",M.textContent=s,M.hidden=!s},Ge=(s,M)=>{let o=a("son-nota");o.hidden=
!1,o.dataset.tono=M||"",o.textContent=s,clearTimeout(He),He=setTimeout(()=>ea(ve),6e3)};function Q(s){let M=a("sonidos").querySelector('[data-sonido="'+s+'"]'),o=Ne(s);if(!M||!o)return;let c=H.get(s),t=M.firstChild;if(M.
setAttribute("aria-pressed",String(!!c)),M.toggleAttribute("data-espera",y.has(s)),M.toggleAttribute("data-sigue",!!c&&!c.dura),M.querySelector("small").textContent=J(o),t.style.transition="none",t.style.transform="",c&&
c.dura){let i=(Date.now()-c.desde)/1e3;t.style.transform=`scaleX(${Math.min(1,i/c.dura)})`,t.offsetWidth,t.style.transition="transform "+Math.max(0,c.dura-i)+"s linear",t.style.transform="scaleX(1)"}}let ye=(s,M)=>{let o=a(
"sonidos").querySelector('[data-sonido="'+s+'"]');o&&(o.setAttribute("aria-pressed","true"),setTimeout(()=>Q(s),M*1e3))},Se=s=>{P=s,l.grupoSon=s,L(),Te(),ue()};function je(s){let M=Ae().slice(),o=M.indexOf(s);if(o>=0)M.splice(
o,1);else if(M.length>=nn){Ge("Ya tienes "+nn+". Quita uno para poner otro.","ojo");return}else M.push(s);l.favs=M,L();let c=a("sonidos").scrollTop;Te(),a("sonidos").scrollTop=c}let r=(s,M)=>new Promise((o,c)=>{let t=indexedDB.
open("af-cabina",1);t.onupgradeneeded=()=>t.result.createObjectStore("sonidos",{keyPath:"id"}),t.onerror=()=>c(t.error),t.onsuccess=()=>{let i=t.result,v=i.transaction("sonidos",s),k=M(v.objectStore("sonidos"));v.oncomplete=
()=>{i.close(),o(k&&k.result)},v.onabort=v.onerror=()=>{i.close(),c(v.error)}}}),S=({id:s,n:M,d:o,fondo:c,gana:t,blob:i,cuando:v})=>r("readwrite",k=>k.put({id:s,n:M,d:o,fondo:c,gana:t,blob:i,cuando:v,mio:!0})).catch(()=>Ge(
"No se pudo guardar en este equipo.","mal"));async function V(s){ce(s.id),se=se.filter(M=>M!==s),j.delete(s.id),l.favs&&(l.favs=l.favs.filter(M=>M!==s.id),L()),Te(),await r("readwrite",M=>M.delete(s.id)).catch(()=>{})}function K(s){
let M=s.getChannelData(0),o=s.numberOfChannels>1?s.getChannelData(1):M,c=Math.round(s.sampleRate*.4),t=0,i=0;for(let v=0;v<M.length;v+=c>>1){let k=0,b=Math.min(M.length,v+c);for(let $=v;$<b;$++){let ee=M[$],re=o[$];k+=ee*
ee+re*re;let O=Math.max(Math.abs(ee),Math.abs(re));O>i&&(i=O)}t=Math.max(t,k/(2*c))}return Math.min(6,.26/(Math.sqrt(t)+1e-6),1.3/(i+1e-6))}async function de(s){p();let M=0,o=null;for(let c of s){if(c.size>Yo){Ge("«"+c.
name+"» pesa demasiado: hasta 30 MB.","mal");continue}Ge("Preparando «"+c.name+"»…");try{let t=await xe(await c.arrayBuffer()),i="mio-"+Date.now().toString(36)+M,v=(c.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").
replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);o={id:i,n:v.charAt(0).toUpperCase()+v.slice(1),d:t.duration<60?Math.max(1,Math.round(t.duration))+" s":Math.round(t.duration/60)+" min",fondo:t.duration>45,gana:K(t),blob:c,
cuando:Date.now(),mio:!0},await S(o),se.push(o),j.set(i,t),M++}catch{Ge("«"+c.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}M&&(P="mios",l.grupoSon=P,L(),Te(),X(),Ge(M===1?"«"+o.n+"» quedó \
en «Míos».":M+" sonidos quedaron en «Míos»."))}r("readonly",s=>s.getAll()).then(s=>{se=(s||[]).sort((M,o)=>M.cuando-o.cuando),Te()}).catch(()=>{});function X(){let s=a("son-g"),M=s.querySelector("[aria-pressed=true\
]");M&&s.scrollTo({left:M.offsetLeft-s.offsetLeft-(s.clientWidth-M.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(s=>{s.onclick=()=>{Se(s.dataset.grupo),X()}}),a("son-elig\
e").onclick=()=>{I=!I,Te()},a("son-mas").querySelector("input").onchange=s=>{let M=[...s.target.files];s.target.value="",M.length&&de(M)},a("e-vol").value=l.volSon==null?80:l.volSon,a("e-vol").oninput=s=>{l.volSon=Number(
s.target.value),L(),d&&f.gain.setTargetAtTime(ze(),d.currentTime,.03)},a("e-fon").value=l.volFon==null?80:l.volFon,a("e-fon").oninput=s=>{l.volFon=Number(s.target.value),L(),d&&T.gain.setTargetAtTime(we(),d.currentTime,.03)},
P=["favoritos",..._t.map(s=>s[0])].includes(l.grupoSon)?l.grupoSon:"favoritos",Te(),{conectar:ke,preparar:ue,tocar:_e,parar:ce,pararTodo:Ie,pararFondo:Ze,nivelar:De,fondo:Be,acompana:We,alistarFondo:()=>ae(Ee()).catch(()=>{}),
suenan:()=>H.size,largo:()=>[...H.values()].some(s=>!s.dura||s.dura>2.5),probar:s=>{Z=s,Ie(.05)},favorito:s=>{let M=Ae()[s];M&&_e(M)},_:()=>({vivos:[...H.keys()],hechos:j.size,pide:[...y],fallo:[...W],grupo:P,favs:Ae(),mios:se.
map(s=>({id:s.id,n:s.n,gana:s.gana,fondo:s.fondo})),fondo:(Be()||{}).id||"",volumen:f?f.gain.value:0,baja:x?x.gain.value:1})}}var Kn=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],Zo=["Suave","Normal","Fuerte"],eo=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${Xn(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Kn.map(([a,l,L])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${l}</b><small>${L}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${Zo.map((a,l)=>`<button type="button" data-fuerza="${l}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,Ko=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,rn=new WeakMap;async function Zn(e){if(!rn.has(e)){let a=URL.createObjectURL(new Blob([Ko],{type:"text/javas\
cript"}));rn.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await rn.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function er(e,a){let l=Math.
round(a*e.sampleRate),L=e.createBuffer(2,l,e.sampleRate);for(let p=0;p<2;p++){let D=L.getChannelData(p),C=0;for(let d=0;d<l;d++){let h=d/l,f=.5*Math.pow(1-h,1.5)+.05;C+=(Math.random()*2-1-C)*f,D[d]=C/Math.sqrt(f)*Math.pow(
10,-3*h)*Math.min(1,d/500)}}return L}function ar(e){let a=e.sampleRate*3,l=e.createBuffer(1,a,e.sampleRate),L=l.getChannelData(0);for(let p=0;p<a;p++)L[p]=(Math.random()*2-1)*.1;for(let p=0;p<46;p++){let D=Math.floor(Math.
random()*(a-300)),C=Math.pow(Math.random(),3)*1.6+.25;for(let d=0;d<120;d++)L[D+d]+=(Math.random()*2-1)*C*Math.exp(-d/16)}return l}var tr=e=>{let a=new Float32Array(1025);for(let l=0;l<1025;l++)a[l]=Math.tanh(e*(l/512-1))/
Math.tanh(e);return a};function nr(e,a,l,L){let p=P=>{let I=e.createGain();return I.gain.value=P,I},D=p(1),C=p(1),d=[],h=(P,I,se,N)=>{let B=e.createBiquadFilter();return B.type=P,B.frequency.value=I,se!=null&&(B.Q.value=
se),N!=null&&(B.gain.value=N),B},f=(...P)=>{P.reduce((I,se)=>(I.connect(se),se))},T=(P,I)=>{let se=e.createDynamicsCompressor();return se.threshold.value=P,se.knee.value=10,se.ratio.value=I,se.attack.value=.004,se.release.
value=.16,se},x=P=>{let I=e.createWaveShaper();return I.curve=tr(P),I.oversample="2x",I},m=!1,Z=.06;if(a==="locutor")f(D,h("lowshelf",160,null,[3,5,7][l]),h("peaking",390,1,[-2,-3,-4][l]),h("peaking",3300,.9,[2.5,4,5.5][l]),
h("highshelf",9500,null,[1,2,3][l]),T(-30,4),p([.8,.72,.64][l]),C);else if(a==="templo"){m=!0,Z=3.2;let P=e.createDelay(.1),I=e.createConvolver();P.delayTime.value=.022,I.buffer=er(e,3),f(D,P,h("highpass",220),h("lowpass",
5200),I,p([.45,.85,1.5][l]),C)}else if(a==="eco"){m=!0,Z=4;let P=e.createDelay(1),I=p([.3,.42,.55][l]),se=h("lowpass",3200),N=h("highpass",240);P.delayTime.value=.33,f(D,se,N,P,p([.34,.5,.68][l]),C),P.connect(I),I.connect(
se)}else if(a==="telefono")f(D,h("highpass",430),h("highpass",430),h("lowpass",3e3),h("lowpass",3e3),h("peaking",1700,1,5),T(-26,6),p([1.4,2.2,3.4][l]),x([1.2,2,3.2][l]),p([.66,.39,.26][l]),C);else if(a==="antigua"){let P=e.
createDelay(.05),I=e.createOscillator(),se=p(5e-4),N=e.createBufferSource(),B=p([.1,.17,.28][l]),j=h("highpass",520);P.delayTime.value=.008,I.frequency.value=.9,I.connect(se),se.connect(P.delayTime),I.start(),N.buffer=ar(
e),N.loop=!0,N.start(),f(D,T(-28,5),p([1.8,2.8,4.4][l]),x([1.6,2.6,4][l]),P,j,h("highpass",520),h("lowpass",2500),h("lowpass",2500),h("peaking",1150,1.1,4),p([.56,.4,.31][l]),C),N.connect(B),B.connect(j),d.push(I,N)}else
a==="profunda"&&(L.parameters.get("r").value=[.87,.8,.73][l],f(D,L,h("lowshelf",170,null,3),h("peaking",2600,.8,3),p(.8),C),Z=.08);return{e:D,s:C,seco:m,cola:Z,quitar:()=>{d.forEach(P=>{try{P.stop()}catch{}});try{C.disconnect(),
a==="profunda"&&L.disconnect()}catch{}}}}function ao({$:e,O:a,recordar:l,motor:L,pintar:p,yo:D,movil:C,mesa:d}){let h=null,f,T,x,m,Z,P=!1,I=0,se=!1,N={id:a.voz==="locutor"?"locutor":"natural",rama:null,grave:null},B={id:"\
natural",rama:null,grave:null},j=()=>P?B:N,_=Yn({$:e,O:a,recordar:l,motor:L,movil:C,pintar:p,agachar:R=>d().agachar(R),frenar:()=>d().frenar(),calla:()=>d().hacerSitio()}),y=(R,ue)=>e("p-voz").querySelectorAll(R).forEach(
ue),H=R=>{let ue=(a.fuerza||{})[R];return ue==null?1:ue},W=(R,ue,_e)=>{let Ce=h.currentTime,U=R.gain,ce=U.value;U.cancelScheduledValues(Ce),U.setValueAtTime(ce,Ce),U.linearRampToValueAtTime(ue,Ce+_e)};function Ae(R){h=R.
ctx,f=R.G,T=f(1),N.seco=f(1),N.sale=f(1),x=f(1),m=f(1),Z=f(1),B.seco=f(1),B.sale=f(0),T.connect(N.seco),N.seco.connect(N.sale),N.sale.connect(m),m.connect(Z),B.seco.connect(B.sale),B.sale.connect(Z),x.connect(R.maestro);
let ue=_.conectar(R,x);return h.audioWorklet?Zn(h).then(_e=>{N.grave=_e,N.id==="profunda"&&Ne(N)}).catch(Re):Re(),N.id!=="natural"&&Ne(N),{entra:T,sale:N.sale,oreja:Z,sonidos:ue}}let Re=()=>{se=!0,y("[data-voz=profunda]",
R=>{R.hidden=!0}),j().id==="profunda"&&oe("natural")};function Ne(R){if(!h)return;let ue=R.rama;if(R.rama=null,ue)try{W(ue.e,0,.03),ue.seco||W(ue.s,0,.03),setTimeout(()=>{(!R.rama||R.rama.id!=="profunda"||ue.id!=="profun\
da")&&ue.quitar();try{T.disconnect(ue.e)}catch{}},ue.cola*1e3+60)}catch{}if(R.id!=="natural"&&(R.id!=="profunda"||R.grave)){if(ue&&ue.id==="profunda"&&R.id==="profunda"){R.rama=ue,R.grave.parameters.get("r").value=[.87,.8,
.73][H(R.id)],W(ue.e,1,.03),W(ue.s,1,.03);return}R.rama=nr(h,R.id,H(R.id),R.grave),R.rama.id=R.id,R.rama.e.gain.value=0,T.connect(R.rama.e),R.rama.s.connect(R.sale),W(R.rama.e,1,.03)}W(R.seco,!R.rama||R.rama.seco?1:0,.03)}
function oe(R){let ue=j();R===ue.id||R==="profunda"&&se||(ue.id=R,P||(a.voz=R,l()),Ne(ue),be(),p())}function G(R){if(R!==P){if(L(),clearTimeout(I),_.probar(R),P=R,R)B.id=N.id,T.connect(B.seco),!B.grave&&!se&&Zn(h).then(ue=>{
B.grave=ue,P&&B.id==="profunda"&&Ne(B)}).catch(()=>{}),Ne(B),W(x,0,.01);else{B.id="natural",Ne(B);try{T.disconnect(B.seco)}catch{}I=setTimeout(()=>W(x,1,.03),260)}W(B.sale,R?1:0,.04),W(m,R?0:1,.04),be(),p()}}let ze=()=>{
let R=B.id;G(!1),oe(R)};function we(R,ue){let _e=0,Ce=0,U="",ce=!1,Oe=0,Ie=0;R.addEventListener("pointerdown",De=>{De.button||(L(),U=j().id,ce=!1,Ce=performance.now(),Oe=De.clientX,Ie=De.clientY,clearTimeout(_e),_e=setTimeout(
()=>{ce=!0,oe(ue)},De.pointerType==="mouse"?0:80))});let Pe=De=>{if(!Ce)return;clearTimeout(_e);let Be=performance.now()-Ce>450;Ce=0,De.type==="pointercancel"?ce&&oe(U):oe(Be?U:U===ue?"natural":ue)};R.addEventListener("p\
ointermove",De=>{Ce&&performance.now()-Ce<350&&Math.hypot(De.clientX-Oe,De.clientY-Ie)>14&&Pe({type:"pointercancel"})}),R.addEventListener("pointerup",Pe),R.addEventListener("pointercancel",Pe),R.addEventListener("contex\
tmenu",De=>De.preventDefault()),R.addEventListener("click",De=>{De.detail===0&&(L(),oe(j().id===ue?"natural":ue))})}let ke="";function xe(R){if(R){if(ke)return;ke=j().id==="eco"?"natural":j().id,L(),oe("eco")}else ke&&(oe(
ke),ke="")}function be(){let R=D(),ue=j();y("[data-voz]",De=>De.setAttribute("aria-pressed",String(De.dataset.voz===ue.id))),e("fuerza").hidden=ue.id==="natural",y("[data-fuerza]",De=>De.setAttribute("aria-pressed",String(
Number(De.dataset.fuerza)===H(ue.id))));let _e=e("e-prueba"),Ce=e("e-sacar"),U=P?R.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis audífonos»":R.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes \
tú; los oyentes, no",ce=R.graba?"Ponerlo":"Sacar al aire",Oe=ce+": "+ae(B.id);_e.hidden=!R.aire,_e.firstChild.checked=P,_e.dataset.si=String(P),e("p-efectos").dataset.prueba=e("p-voz").dataset.prueba=String(P),_e.querySelector(
"small").textContent!==U&&(_e.querySelector("small").textContent=U),Ce.hidden=!P||B.id===N.id,Ce.setAttribute("aria-label",Oe),Ce.textContent!==ce&&(Ce.textContent=ce);let Ie="Un toque lo deja puesto. Apretado, dura lo q\
ue aprietes."+(R.aire||R.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),Pe=e("e-dice");Pe.textContent!==Ie&&(Pe.textContent=Ie),e("e-probar").hidden=R.aire||!R.abierto}y("[data-voz]",R=>{R.dataset.
voz==="natural"?R.onclick=()=>oe("natural"):we(R,R.dataset.voz)}),y("[data-fuerza]",R=>{R.onclick=()=>{a.fuerza=Object.assign({},a.fuerza,{[j().id]:Number(R.dataset.fuerza)}),l(),Ne(j()),be()}}),e("e-prueba").firstChild.
onchange=R=>G(R.target.checked),e("e-sacar").onclick=ze;function ae(R){return(Kn.find(ue=>ue[0]===R)||[])[1]}return be(),{conectar:Ae,son:_,dejarPrueba:()=>{P&&G(!1)},tecla:xe,pintar:be,voz:oe,activa:()=>N.id,nombre:()=>ae(
N.id),quitar:()=>{G(!1),oe("natural")},acabo:()=>{G(!1),_.pararTodo(.3),N.id!=="locutor"&&oe("natural")},_:()=>({activa:j().id,enAire:N.id,prueba:P,nivel:H(j().id),son:_._(),grave:!!N.grave,aire:x?x.gain.value:1})}}var or=[1875,2344,2812],sn=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,rr=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,to=e=>new Promise(a=>setTimeout(a,e)),no=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function ir(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),l=a?a[1]:e,L=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+l:(sn.test(l)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(l)?"Parlantes":l)+(L?" · "+L:"")}function oo({$:e,O:a,recordar:l,motor:L,suave:p,hoja:D,cerrarHoja:C,avisar:d,pintar:h,abrirMic:f,yo:T}){let x=null,m=null,Z=null,P=null,I=!1,se=!1,N=!1,B="",j="",_="",y=0,H=[],W=()=>a.
volOido==null?100:a.volOido,Ae=(Q,ye)=>{Q.textContent!==ye&&(Q.textContent=ye)};function Re(Q){x=Q.ctx,m=Q.G(1),Z=Q.G(0),P=Q.G(W()/100);let ye=Q.limitador();return Q.voz.connect(Z),Z.connect(m),m.connect(ye),ye.connect(P),
P.connect(x.destination),we(),m}function Ne(Q){Q=Q.filter(Se=>Se.kind==="audiooutput"&&Se.label);let ye=Q.find(Se=>Se.deviceId==="default");H=Q.filter(Se=>Se.deviceId&&!/^(default|communications)$/.test(Se.deviceId)).map(
Se=>({id:Se.deviceId,t:Se.label,n:ir(Se.label),base:!!ye&&ye.label.endsWith(Se.label)})),we()}let oe=()=>H.find(Q=>Q.id===a.salida)||H.find(Q=>Q.base)||{id:"",t:"",n:""},G=()=>H.length>1&&!!(x&&x.setSinkId),ze=()=>[a.salida||
""].concat(T().mics.map(Q=>Q.id),H.map(Q=>Q.id)).join("|");async function we(){if(!x||!x.setSinkId)return;let Q=H.some(ye=>ye.id===a.salida)?a.salida:"";if(x.sinkId!==Q){try{await x.setSinkId(Q)}catch{if(Q)try{await x.setSinkId(
"")}catch{}}x.state!=="running"&&x.resume().catch(()=>{})}}let ke=Q=>{Q.setSinkId&&H.some(ye=>ye.id===a.salida)&&Q.setSinkId(a.salida).catch(()=>{})};function xe(Q,ye){let Se=(r,S)=>{let V=document.createElement("option");
V.value=r,V.textContent=S,Q.appendChild(V)},je=H.find(r=>r.base);Se("",je?je.n+" (la de este equipo)":"La de este equipo"),H.forEach(r=>{r!==je&&Se(r.id,r.n)}),Q.value=H.some(r=>r.id===a.salida&&r!==je)?a.salida:"",Q.onchange=
async()=>{a.salida=Q.value,l(),B="",I&&p(Z,0,.005),await we(),ye()}}let be=()=>{let Q=T().flujo;return!!Q&&Q.getAudioTracks()[0].getSettings().echoCancellation===!0},ae=()=>se||I||!!a.oirme&&!N,R=()=>{T().flujo&&a.modo!==
"mesa"&&!be()&&!ae()&&f(!0)};async function ue(Q){if(se||T().ocupado)return;if(I){a.oirme=!1,l(),Ce();return}a.oirme=!0,l(),se=!0,N=!1,L(),h();let ye="";try{if((!T().flujo||be())&&!await f(!!T().flujo))return;ye=T().fase===
"lista"?await U():B===ze()||sn.test(oe().t)?"bien":"aire"}finally{se=!1,h()}ye==="bien"?_e():ye==="bocina"?(N=!0,R(),Q?d("Eso suena por la bocina. Conecta tus audífonos para oírte."):ce("bocina")):ye==="aire"?ce("aire"):
Q||d("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function _e(){T().flujo&&(I=!0,N=!1,B=ze(),We=Be=J=ne=0,De.length=0,p(Z,1,.04),h(),setTimeout(h,1600))}function Ce(){
I=!1,Z&&p(Z,0,.008),h(),T().fase==="lista"&&R()}async function U(){for(let X=0;X<12&&!T().senal;X++)await to(100);if(!T().senal)return"sordo";let Q=T().crudo,ye=new Float32Array(Q.frequencyBinCount),Se=x.sampleRate/Q.fftSize,
je=or.map(X=>Math.round(X/Se)),r=x.currentTime+.14,S=[];Q.smoothingTimeConstant=0,je.forEach((X,s)=>{let M=x.createOscillator(),o=x.createGain(),c=r+s*.17;M.frequency.value=X*Se,o.gain.setValueAtTime(0,c),o.gain.linearRampToValueAtTime(
.13,c+.012),o.gain.setValueAtTime(.13,c+.09),o.gain.exponentialRampToValueAtTime(4e-4,c+.27),M.connect(o),o.connect(x.destination),M.start(c),M.stop(c+.3)});for(let X=performance.now()+1250;performance.now()<X;await to(15))
Q.getFloatFrequencyData(ye),S.push({t:x.currentTime,nota:je.map(s=>Math.max(ye[s-1],ye[s],ye[s+1])),lado:je.map(s=>Math.max(ye[s-5],ye[s+5]))});if(S.length<20)return"sordo";let V=X=>X.sort((s,M)=>s-M)[X.length>>1],K=a.fuga&&
a.fuga.con===ze()?Math.min(-40,a.fuga.db+8):-66,de=0;y=-99;for(let X=0;X<.6;X+=.015){let s=je.map((M,o)=>{let c=r+o*.17+X,t=S.filter(k=>k.t>=c+.02&&k.t<=c+.1),i=S.filter(k=>k.t>=c-.075&&k.t<=c-.01);if(!t.length||!i.length)
return 0;let v=V(t.map(k=>k.nota[o]));return v>K&&v-V(t.map(k=>k.lado[o]))>8&&v-V(i.map(k=>k.nota[o]))>8?v:0}).filter(Boolean);s.length>de&&(de=s.length,y=Math.min(...s),_=de+" de 3, "+Math.round(y)+" dB, "+Math.round(X*
1e3)+" ms")}return de||(_="ninguno"),de>1?"bocina":"bien"}function ce(Q){let ye=()=>{C(),a.oirme=!1,l()},Se=()=>{C(),I&&(I=!1,p(Z,0,.008)),ue()},je=()=>{C(),N=!1,be()?f(!0).then(_e):_e()},[r,S,V]={bocina:["Eso sonó por l\
a bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y prueba otra vez.</p>",[["Ahora no",ye],["Sí, son audífonos",
()=>{a.fuga={con:ze(),db:Math.round(y)},l(),je()}],["Probar otra vez",Se,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",T().fase==="graba"?"<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con e\
co.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{ye(),R()}],["Sí, oírme",je,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audíf\
onos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(T().fase==="lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",T().fase===
"lista"?[["Cerrar",C],["Probar",Se,"fuerte"]]:[["Entendido",C,"fuerte"]]]}[Q];D(r,S+(G()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige e\
l que lleva su nombre.</p>':""),V),e("salida")&&xe(e("salida"),()=>{(Q!=="aire"||sn.test(oe().t))&&Se()})}function Oe(){j||(j=ze()),I&&p(Z,0,.005)}function Ie(){let Q=j!==ze();if(j="",we(),!Q){I&&p(Z,1,.05);return}let ye=I;
I=!1,B="",N=!1,h(),T().fase==="lista"?a.oirme&&T().flujo&&setTimeout(()=>{!I&&a.oirme&&ue(!0)},700):ye&&(d("Cambiaron tus audífonos. Cuando los tengas puestos, toca «Oírme»."),N=!0,R())}let Pe=new Float32Array(512),De=[],
Be=0,Ee=0,We=0,Ze=0,q=0,ne=0,J=0;function Te(Q){if(!I){De.length=0;return}let ye=T().crudo;ye.smoothingTimeConstant=0,ye.getFloatFrequencyData(Pe);let Se=8,je=1e-12,r=0;for(let K=8;K<420;K++)je+=Math.pow(10,Pe[K]/10),Pe[K]>
Pe[Se]&&(Se=K);let S=10*Math.log10(je);if(We){if(Q-We>150&&(q=Math.min(q,S)),Q-We<560)return;if(We=0,De.length=0,Be=-30,q>Ze-10){ne=Q+Math.min(9e4,4e3*Math.pow(3,J++)),p(Z,1,.05);return}I=!1,N=!0,B="",h(),d("Tu voz estab\
a saliendo por la bocina y la apagué. Conecta tus audífonos."),R();return}De.push(S),De.length>12&&De.shift(),Ze=De.reduce((K,de)=>K+de,0)/De.length;for(let K=Se-2;K<=Se+2;K++)r+=Math.pow(10,Pe[K]/10);Be=Pe[Se]>-34&&r>
.8*je&&Math.abs(Se-Ee)<2?Be+1:Math.min(Be,0),Ee=Se;let V=Q>ne&&De.length===12&&Ze>-42&&Math.max(...De)-Math.min(...De)<8;(Be>=4||V)&&(V||(Ze=S),We=Q,q=0,p(Z,0,.004))}let ve=()=>rr.test(oe().t)||!!x&&(x.baseLatency||0)+(x.
outputLatency||0)>.15;function He(){let Q=e("oirme"),ye=T();Q.setAttribute("aria-checked",String(I)),Q.dataset.prueba=String(se),Ae(Q.querySelector("b"),se?"Un momento…":I?"Te estás oyendo":"Oírme en mis audífonos"),
Ae(Q.querySelector("small"),se?ye.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":I?ye.mudo?ye.fase==="graba"?"Solo tú: tu voz no se graba":"Solo tú: los oyentes no te escuchan":ve()?"Sin cable te\
 llega un poco tarde":ye.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),e("oidos-mas").hidden=!I&&W()===100,e("oido-no").hidden=!I}e("oirme").onclick=()=>ue(),e("oi\
do-no").onclick=()=>ce("nada"),e("voido").value=W(),e("voido").oninput=Q=>{a.volOido=Number(Q.target.value),l(),P&&p(P,a.volOido/100,.03)};let ea=null,Ge=null;return{conectar:Re,leer:Ne,por:ke,oye:()=>I,sinEco:ae,alternar:ue,
antes:Oe,cambio:Ie,vigilar:Te,pintar:He,revisar:we,abierto:()=>{a.oirme&&!I&&T().fase==="lista"&&ue(!0)},cerrado:()=>{I=!1,Z&&p(Z,0,.008)},_:()=>{m&&!ea&&(ea=x.createAnalyser(),ea.fftSize=2048,P.connect(ea),Ge=new Float32Array(
2048));let Q=0;if(ea){ea.getFloatTimeDomainData(Ge);for(let ye of Ge)Q=Math.max(Q,Math.abs(ye))}return{si:I,probando:se,bocina:N,eco:be(),oye:Q,medida:_,sale:oe().n,salidas:H.map(ye=>ye.n)}}}}function sr(){let a=new DataView(new ArrayBuffer(160044)),l=(L,p)=>{for(let D=0;D<p.length;D++)a.setUint8(L+D,p.charCodeAt(D))};l(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),l(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),l(36,"data"),a.setUint32(40,8e4*2,!0);for(let L=0;L<8e4;L++)a.setInt16(44+L*2,Math.round(Math.random()*
2-1),!0);return new Blob([a.buffer],{type:"audio/wav"})}function ro(e){let a=null,l=!1,L=null,p=0,D=0,C=0,d=null,h="",f=!1;function T(){a||(a=new Audio(URL.createObjectURL(sr())),a.loop=!0,a.addEventListener("pause",()=>{
l&&setTimeout(()=>{l&&a.paused&&a.play().catch(()=>{})},250)})),l=!0,a.play().catch(()=>{}),m()}function x(){l=!1,a&&a.pause(),P(),d=null,f=!1,h="";let _=navigator.mediaSession;if(_)try{_.metadata=null,_.playbackState="n\
one",["play","pause","nexttrack"].forEach(y=>_.setActionHandler(y,null))}catch{}}function m(){let _=navigator.mediaSession;if(!_||!l)return;let y=e.yo(),H=y.cancion?"Suena «"+y.cancion.t+"»":y.mudo?"Micrófono cerrado":
"Tu micrófono está abierto";if(H!==h){h=H;try{_.metadata=new MediaMetadata({title:"Estás al aire",artist:H,album:"Avivando el Fuego Radio",artwork:[{src:y.cancion&&y.cancion.art||e.foto}]}),_.playbackState="playing",_.
setActionHandler("play",()=>e.mesa().alternar()),_.setActionHandler("pause",()=>{e.mesa().alternar(),a.play().catch(()=>{})}),_.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function Z(){try{let _=URL.createObjectURL(
new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),y=new Worker(_);y.onmessage=se,L=()=>{y.terminate(),URL.revokeObjectURL(_)}}catch{let y=setInterval(se,200);L=()=>clearInterval(y)}}let P=()=>{
L&&(L(),L=null)};function I(){d={en:Date.now(),nada:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},p=0,C=Date.now(),f=!1,L||Z()}function se(){let _=Date.now(),y=e.yo();if(!d||!y.aire){P();return}e.mirar(),m();let H=Math.min(
_-C,2e3);if(C=_,!d.cedida){if(y.suena||y.voz){p=0,d.fondoEn&&!y.voz&&e.son().fondo()&&_-d.fondoEn>(window.AF_RATO||18e4)&&(d.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}d.nada+=H,p=p||_,_-p>(e.movil?100:1500)&&_>D&&
N(_)}}function N(_){D=_+4e3,e.sinPrueba();let y=d.canciones.length<40&&e.mesa().seguirla();if(y){d.canciones[d.canciones.length-1]!==y.t&&d.canciones.push(y.t),D=_+1500;return}let H=d;e.son().acompana().then(W=>{d!==H||!W||
(d.fondo=W.n,d.fondoEn=d.fondoEn||Date.now())},()=>{d===H&&!d.cedida&&e.yo().aire&&(d.cedida=!0,e.ceder())})}function B(){P();let _=d;if(d=null,!_)return null;if(_.cedida){let y=()=>{f=!!e.son().fondo(),e.retomar()};e.son().
acompana().then(y,y)}else f=!!_.fondo&&!!e.son().fondo();return _}function j(){f&&(f=!1,e.son().pararFondo(5))}return{sostener:T,soltar:x,rotular:m,sale:I,vuelve:B,habla:j,_:()=>({puesto:l,suena:!!a&&!a.paused,r:d,sueltaFondo:f,
dicho:h})}}var io=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${e==="guion"?"Guion":"Mensajes de los oyentes"}" aria-hidden="true"><div class="cb-marco-dice"><p>${a}</p><button type="button" class\
="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,so=()=>io("guion","Abriendo tu guion…"),lo=()=>io("mensajes","Abriendo los mensajes…");function co(e){let{$:a}=e,l={guion:null,mensajes:null},
L=!1,p=!1,D=0,C=0,d=0,h="",f=0,T={guion:"tu guion",mensajes:"los mensajes"};function x(N){let B=l[N];if(B&&!B.fallo)return;let j=a("p-"+N),_=j.querySelector(".cb-marco-dice");B&&B.f.remove();let y=document.createElement(
"iframe"),H=l[N]={f:y,hola:!1,fallo:!1,t:0};y.title=N==="guion"?"Guion":"Mensajes de los oyentes",y.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",y.src=e.web+"/cabina/"+N+"?incrustado=cabina",_.hidden=
!1,_.firstChild.textContent="Abriendo "+T[N]+"…",_.lastChild.hidden=!0;let W=()=>{H.hola||l[N]!==H||(H.fallo=!0,_.hidden=!1,_.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo a\
brir "+T[N]+".",_.lastChild.hidden=!1)};H.t=setTimeout(()=>{H.cargo||W()},15e3),y.onload=()=>{fetch(y.src,{mode:"no-cors",credentials:"omit"}).then(()=>{H.cargo=!0,H.fallo=!1,_.hidden=!0},()=>{clearTimeout(H.t),W()})},j.
append(y)}let m=(N,B)=>{let j=l[N];if(j&&j.hola)try{j.f.contentWindow.postMessage(Object.assign({af:"cabina"},B),e.web)}catch{}};window.addEventListener("message",N=>{if(N.origin!==e.web||!N.data)return;let B=N.data.af,j=l[B];
if(!j||N.source!==j.f.contentWindow)return;let _=N.data;_.tipo==="hola"?(j.hola=!0,j.fallo=!1,clearTimeout(j.t),a("p-"+B).querySelector(".cb-marco-dice").hidden=!0,m(B,{tipo:"hola"}),m(B,Z()),m(B,{tipo:"visible",si:e.seVe(
B)})):B==="guion"&&_.tipo==="voz"?(L=!!_.quiero,L&&m(B,{tipo:"voz",hablando:p})):B==="guion"&&_.tipo==="pantalla"?e.pantalla(!!_.completa):B==="mensajes"&&_.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(_.cuantos)||
0))):B==="mensajes"&&_.tipo==="ir"&&_.parte==="guion"&&(x("guion"),e.ver("guion"))}),["guion","mensajes"].forEach(N=>{a("p-"+N).querySelector("[data-otra-vez]").onclick=()=>x(N)});let Z=()=>Object.assign({tipo:"estado"},
e.yo());function P(){if(!l.guion&&!l.mensajes)return;let N=e.yo(),B=[N.alAire,N.desde,N.microfono,N.cancion].join("|"),j=Date.now();if(B===h&&!(N.cancion&&j-f>5e3))return;h=B,f=j;let _=Z();m("guion",_),m("mensajes",_)}function I(N){
if(!L)return;let B=Date.now();N?(D=D||B,C=B):p||(D=0);let j=p;!p&&D&&B-D>=150?p=!0:p&&B-C>=700&&(p=!1,D=0),(p!==j||p&&B-d>1e3)&&(d=B,m("guion",{tipo:"voz",hablando:p}))}function se(N){for(let B of["guion","mensajes"]){let j=N.
includes(B),_=a("p-"+B);j&&x(B),_.dataset.si!==String(j)&&(_.dataset.si=String(j),_.setAttribute("aria-hidden",String(!j)),m(B,{tipo:"visible",si:j}))}}return{abrir:x,mostrar:se,estado:P,voz:I,_:()=>({guion:!!l.guion,mensajes:!!l.
mensajes,holaG:!!(l.guion&&l.guion.hola),holaM:!!(l.mensajes&&l.mensajes.hola),habla:p,quiereVoz:L})}}function uo(){let e=[],a=!1,l=0,L=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(p){e.push(p),L()},cerrar(p){let D=e.lastIndexOf(p);D<0||(e.splice(D,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let C=!1;try{C=history.state&&history.state.af}catch{}C&&(l++,setTimeout(()=>{l=0},700),history.back())},0))},atras(){if(l)return l--,!0;if(!e.length)return a=!1,!1;a=!1;let p=e.pop();return p()===!1&&e.push(p),e.length&&
L(),!0},hay:()=>e.length}}var Ot={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},Ia=(e,a)=>e==="ogg"?.02:Ot[e].cuadro/a;async function cn(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(mo(a,e))).supported)return a}catch{}return null}var mo=(e,a)=>({codec:Ot[e].codec,sampleRate:a,numberOfChannels:2,bitrate:Ot[e].
kbps*1e3});function un(e,a,l,L){let p=0,D=new AudioEncoder({error:L,output:(C,d)=>{let h=d&&d.decoderConfig&&d.decoderConfig.description,f=new Uint8Array(C.byteLength);C.copyTo(f),l(f,h?new Uint8Array(h.buffer?h.buffer.slice(
h.byteOffset,h.byteOffset+h.byteLength):h.slice(0)):null)}});return D.configure(mo(e,a)),{poner(C){let d=C.length/2,h=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:d,timestamp:Math.round(
p/a*1e6),data:C});p+=d,D.encode(h),h.close()},cola:()=>D.encodeQueueSize,turno:()=>new Promise(C=>{D.addEventListener("dequeue",C,{once:!0}),setTimeout(C,400)}),acabar:()=>D.flush().then(()=>{try{D.close()}catch{}}),cerrar:()=>{
try{D.close()}catch{}}}}function fo(e){let a=Math.tan(Math.PI*1681.974450955533/e),l=.7071752369554196,L=Math.pow(10,3.999843853973347/20),p=Math.pow(L,.4996667741545416),D=1+a/l+a*a,C=[(L+p*a/l+a*a)/D,2*(a*a-L)/D,(L-p*a/
l+a*a)/D,2*(a*a-1)/D,(1-a/l+a*a)/D];a=Math.tan(Math.PI*38.13547087602444/e);let d=.5003270373238773,h=1+a/d+a*a,f=[1,-2,1,2*(a*a-1)/h,(1-a/d+a*a)/h],T=new Float64Array(4);return x=>{let m=C[0]*x+T[0];return T[0]=C[1]*x-C[3]*
m+T[1],T[1]=C[2]*x-C[4]*m,x=m,m=f[0]*x+T[2],T[2]=f[1]*x-f[3]*m+T[3],T[3]=f[2]*x-f[4]*m,m}}function dn(e,a){let l=fo(a),L=fo(a),p=Ia(e,a)*a,D=0,C=0,d=0,h=p,f=0,T={pico:[],fuerza:[],ahora:0,poner(x){let m=x.length/2;for(let Z=0;Z<
m;Z++){let P=x[Z],I=x[m+Z],se=Math.max(P<0?-P:P,I<0?-I:I);se>D&&(D=se);let N=l(P),B=L(I);C+=N*N+B*B,d++,f++,f>=h&&(T.pico.push(lr(D)),T.fuerza.push(C/d),T.ahora=D,D=C=d=0,h+=p)}}};return T}var lr=e=>e<1e-4?0:Math.min(255,
Math.max(1,Math.round(255+60*Math.log10(e)))),fn=e=>e?(e-255)/3:-90;function pn(e,a,l=0,L=e.length){let p=Math.max(1,Math.round(.4/a)),D=Math.max(1,Math.round(.1/a)),C=[],d=m=>-.691+10*Math.log10(m||1e-12);if(L-l<p){let m=0;
for(let Z=l;Z<L;Z++)m+=e[Z];return d(m/Math.max(1,L-l))}for(let m=l;m+p<=L;m+=D){let Z=0;for(let P=0;P<p;P++)Z+=e[m+P];C.push(Z/p)}let h=m=>m.reduce((Z,P)=>Z+P,0)/m.length,f=C.filter(m=>d(m)>-70);if(!f.length)return-90;let T=d(
h(f))-10,x=f.filter(m=>d(m)>T);return d(h(x.length?x:f))}function bo(e,a){let l=0;for(let d of e)d>l&&(l=d);if(fn(l)<-50)return[0,e.length];let L=Math.max(117,l-114),p=d=>e[d]>L&&(e[d+1]>L||e[d-1]>L),D=0,C=e.length-1;for(;D<
C&&!p(D);)D++;for(;C>D&&!p(C);)C--;return[Math.max(0,D-Math.round(.12/a)),Math.min(e.length,C+1+Math.round(.35/a))]}function cr(e,a){let l=Math.round(e*.005),L=1-Math.exp(-1/(e*.12)),p=new Float32Array(l),D=new Float32Array(
l),C=new Float32Array(l).fill(1),d=new Float32Array(l).fill(1),h=0,f=l,T=1,x=1,m=-1,Z=0;return(P,I,se,N,B,j)=>{for(let _=0;_<se;_++){let y=Math.max(Math.abs(P[_]),Math.abs(I[_])),H=y>a?a/y:1;if(d[h]=H,H<=x)x=H,m=Z+l;else if(Z>=
m){x=1;for(let Ae=0;Ae<l;Ae++)d[Ae]<x&&(x=d[Ae]);m=x<1?Z+1:Z+l}T=x<T?x:T+(x-T)*L,f+=T-C[h],C[h]=T;let W=f/l;N[j+_]=p[h]*W,B[j+_]=D[h]*W,p[h]=P[_],D[h]=I[_],h=(h+1)%l,Z++}}}async function ho({f:e,hz:a,desc:l,tramos:L,gana:p,
cuadros:D,alir:C,sigue:d}){e==="ogg"&&(a=48e3);let h=Math.round(Ia(e,a)*a),f=Ia(e,a)*1e6,T=Math.round(a*.005),x=Math.round(a*.008),m=cr(a,.89),Z={datos:[],tam:[],desc:l},P=[],I=0,se=0,N=[],B=null,j=0,_=T,y=0,H=0,W=0;for(let[
G,ze]of L){let we=Math.min(G,2);P.push({d:(I+we)*h,h:(I+we+ze-G)*h}),I+=we+ze-G,se+=(ze-G)*h}let Ae=G=>{B=B||G},Re=un(e,a,(G,ze)=>{Z.tam.push(G.length),N.push(G),ze&&(Z.desc=ze),e==="m4a"&&N.length>1500&&(Z.datos.push(new Blob(
N)),N=[])},Ae),Ne=(G,ze,we)=>{let ke=new Float32Array(we),xe=new Float32Array(we);m(G,ze,we,ke,xe,0);let be=Math.min(_,we),ae=Math.min(we-be,se-j);if(_-=be,ae<=0)return;let R=new Float32Array(ae*2);R.set(ke.subarray(be,be+
ae)),R.set(xe.subarray(be,be+ae),ae),j+=ae,Re.poner(R)},oe=new AudioDecoder({error:Ae,output:G=>{try{let ze=G.numberOfFrames,we=Math.round(G.timestamp*a/1e6),ke=new Float32Array(ze),xe=new Float32Array(ze);for(G.copyTo(ke,
{planeIndex:0,format:"f32-planar"}),G.copyTo(xe,{planeIndex:G.numberOfChannels>1?1:0,format:"f32-planar"});y<P.length&&P[y].h<=we;)y++;for(let be=y;be<P.length&&P[be].d<we+ze;be++){let ae=P[be],R=Math.max(0,ae.d-we),ue=Math.
min(ze,ae.h-we),_e=ae.h-ae.d;if(!(ue<=R)){for(let Ce=R;Ce<ue;Ce++){let U=we+Ce-ae.d,ce=U<x||_e-U<=x?Math.min(1,(U+1)/x,(_e-U)/x)*p:p;ke[Ce]*=ce,xe[Ce]*=ce}Ne(ke.subarray(R,ue),xe.subarray(R,ue),ue-R)}}}catch(ze){Ae(ze)}finally{
G.close()}}});oe.configure({codec:Ot[e].codec,sampleRate:a,numberOfChannels:2,...l?{description:l}:{}});for(let[G,ze]of L)for await(let we of D(G-Math.min(G,2),ze)){if(B||d&&!d())break;for(oe.decode(new EncodedAudioChunk(
{type:"key",timestamp:Math.round(W*f),duration:Math.round(f),data:we})),W++,oe.decodeQueueSize>40&&await new Promise(ke=>{oe.addEventListener("dequeue",ke,{once:!0}),setTimeout(ke,400)});Re.cola()>40&&!B;)await Re.turno();
C&&performance.now()-H>120&&(H=performance.now(),C(W/I),await new Promise(ke=>setTimeout(ke)))}if(!B)try{await oe.flush()}catch(G){Ae(G)}try{oe.close()}catch{}if(B||d&&!d())throw Re.cerrar(),B||new Error("parado");for(;j<
se;)Ne(new Float32Array(1024),new Float32Array(1024),1024);if(await Re.acabar(),B)throw B;return Z.datos=Z.datos.concat(N),Z}var Ga=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),vo=e=>new TextEncoder().encode(e),$a=(...e)=>Uint8Array.
from(e),ft=(...e)=>{let a=new Uint8Array(e.length*2),l=new DataView(a.buffer);return e.forEach((L,p)=>l.setUint16(p*2,L)),a},sa=(...e)=>ln(e),ln=e=>{let a=new Uint8Array(e.length*4),l=new DataView(a.buffer);for(let L=0;L<
e.length;L++)l.setUint32(L*4,e[L]);return a},Ka=(...e)=>{let a=new Uint8Array(e.reduce((L,p)=>L+p.length,0)),l=0;for(let L of e)a.set(L,l),l+=L.length;return a},ia=(e,...a)=>{let l=Ka(...a);return Ka(sa(l.length+8),Ga(e),
l)},po=[65536,0,0,0,65536,0,0,0,1073741824],Nt=48;function mn({hz:e,desc:a,tam:l,partes:L,d:p={}}){let D=l.length,C=D*1024/e,d=Math.round(C*1e3),h=l.reduce((_,y)=>_+y,0),f=Math.round(h*8/Math.max(C,.1)),T=(_,y)=>Ka($a(_,
128,128,128,y.length),y),x=ia("esds",sa(0),T(3,Ka(ft(1),$a(0),T(4,Ka($a(64,21,0,0,0),sa(Math.round(f*1.3),f),T(5,a))),T(6,$a(2))))),m=Math.ceil(D/Nt),Z=D%Nt,P=[];m-(Z?1:0)>0&&P.push(1,Nt,1),Z&&P.push(m,Z,1);let I=(_,y)=>y?
ia(_,ia("data",sa(1,0),vo(y))):$a(),se=ia("udta",ia("meta",sa(0),ia("hdlr",sa(0,0),Ga("mdirappl"),sa(0,0),$a(0)),ia("ilst",I("©nam",p.titulo),I("©ART",p.artista),I("©alb",p.album),I("©day",p.fecha)))),N=_=>{let y=new Array(
m),H=_;for(let W=0,Ae=0;W<m;W++){y[W]=H;for(let Re=0;Re<Nt&&Ae<D;Re++)H+=l[Ae++]}return ia("moov",ia("mvhd",sa(0,0,0,1e3,d,65536),ft(256,0),sa(0,0,...po,0,0,0,0,0,0,2)),ia("trak",ia("tkhd",sa(7,0,0,1,0,d,0,0),ft(0,0,256,
0),sa(...po,0,0)),ia("mdia",ia("mdhd",sa(0,0,0,e,D*1024),ft(21956,0)),ia("hdlr",sa(0,0),Ga("soun"),sa(0,0,0),Ga("Sonido\0")),ia("minf",ia("smhd",sa(0,0)),ia("dinf",ia("dref",sa(0,1),ia("url ",sa(1)))),ia("stbl",ia("stsd",
sa(0,1),ia("mp4a",$a(0,0,0,0,0,0),ft(1),sa(0,0),ft(2,16,0,0),sa(e*65536),x)),ia("stts",sa(0,1,D,1024)),ia("stsc",sa(0,P.length/3,...P)),ia("stsz",sa(0,0,D),ln(l)),ia("stco",sa(0,m),ln(y)))))),se)},B=ia("ftyp",Ga("M4A "),
sa(0),Ga("M4A mp42isom")),j=B.length+N(0).length+8;return new Blob([B,N(j),sa(h+8),Ga("mdat"),...L],{type:"audio/mp4"})}var ur=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let l=a<<24;for(let L=0;L<8;L++)l=l&2147483648?
l<<1^79764919:l<<1;e[a]=l>>>0}return e})();function bn({hz:e,desc:a,cuadros:l,d:L={}}){let p=(Date.now()&2147483647)>>>0,D=[],C=0,d=(I,se,N)=>{let B=[];for(let W of N){let Ae=W.length;for(;Ae>=255;)B.push(255),Ae-=255;B.
push(Ae)}let j=new Uint8Array(27+B.length+N.reduce((W,Ae)=>W+Ae.length,0)),_=new DataView(j.buffer);j.set(Ga("OggS")),j[5]=I,_.setUint32(6,se>>>0,!0),_.setUint32(10,Math.floor(se/4294967296),!0),_.setUint32(14,p,!0),_.setUint32(
18,C++,!0),j[26]=B.length,j.set(B,27);let y=27+B.length;for(let W of N)j.set(W,y),y+=W.length;let H=0;for(let W=0;W<j.length;W++)H=(H<<8^ur[(H>>>24^j[W])&255])>>>0;_.setUint32(22,H,!0),D.push(j)},h=I=>$a(I&255,I>>8&255,I>>
16&255,I>>24&255),f=a&&a.length>=19?a[10]|a[11]<<8:312,T=I=>{let se=vo(I);return Ka(h(se.length),se)},x=[["TITLE",L.titulo],["ARTIST",L.artista],["ALBUM",L.album],["DATE",L.fecha]].filter(I=>I[1]).map(I=>T(I[0]+"="+I[1]));
d(2,0,[Ka(Ga("OpusHead"),$a(1,2,f&255,f>>8),h(e),$a(0,0,0))]),d(0,0,[Ka(Ga("OpusTags"),T("Cabina"),h(x.length),...x)]);let m=[],Z=0,P=0;return l.forEach((I,se)=>{let N=Math.floor(I.length/255)+1;(Z+N>250||m.length>=50)&&
(d(0,P*960,m),m=[],Z=0),m.push(I),Z+=N,P++,se===l.length-1&&d(4,P*960,m)}),new Blob(D,{type:"audio/ogg"})}var dr=3,go=90,fr=3*3600,pr={jingle:-15,programa:-16},mr=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmess\
age=(e)=>{this.a=e.data?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,wo=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,Eo=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,To='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',So=e=>`
  <div class="cb-hoja cb-grande cb-ficha" id="cb-ficha" hidden role="dialog" aria-modal="true" aria-labelledby="cb-f-t"><div class="cb-papel">
    <div class="cb-bib-alto"><h2 id="cb-f-t">Tu grabación</h2><button type="button" class="cb-redondo" id="cb-f-x" aria-label="Cerrar">${e.quitar}</button></div>
    <div class="cb-f-cuerpo" id="cb-f-cuerpo">
      <div class="cb-onda" id="cb-f-onda"><canvas id="cb-f-pinta" aria-hidden="true"></canvas><i id="cb-f-aqui"></i>
        <button type="button" class="cb-tope" id="cb-f-de" role="slider" aria-label="Dónde empieza"></button><button type="button" class="cb-tope" id="cb-f-a" role="slider" aria-label="Dónde termina"></button></div>
      <div class="cb-f-toca"><button type="button" class="cb-redondo" id="cb-f-oye" aria-label="Oír la grabación">${e.play}</button><p><b id="cb-f-va">0:00</b><small id="cb-f-dura"></small></p><button type="button" cla\
ss="cb-suave" id="cb-f-desde">Que empiece aquí</button><button type="button" class="cb-suave" id="cb-f-hasta">Que termine aquí</button></div>
      <label class="cb-si"><input id="cb-f-silen" type="checkbox"><span>Quitar el silencio del principio y del final</span></label>
      <label class="cb-si"><input id="cb-f-pareja" type="checkbox"><span>Dejar el volumen parejo con lo demás de la radio</span></label>
      <div class="cb-dos" role="group" aria-label="Qué es"><button type="button" data-tipo="jingle">Jingle<small>Corto, entre canciones</small></button><button type="button" data-tipo="programa">Programa<small>Para poner\
 a una hora</small></button></div>
      <label>Nombre<input id="cb-f-nombre" type="text" maxlength="80" autocomplete="off"></label>
      <div id="cb-f-jingle"><label class="cb-si"><input id="cb-f-suena" type="checkbox"><span>Que suene en la radio, entre canciones</span></label><label class="cb-si"><input id="cb-f-mano" type="checkbox"><span>Tenerlo \
a mano en mis separadores</span></label></div>
      <div class="cb-f-otros"><button type="button" class="cb-enlace" id="cb-f-baja">Descargar</button><button type="button" class="cb-enlace" id="cb-f-otra">Grabar otra vez</button><button type="button" class="cb-enlace\
" id="cb-f-borra">Borrar</button></div>
    </div>
    <div class="cb-f-pie"><p id="cb-f-dice" role="status" hidden></p><i class="cb-progreso" id="cb-f-prog" hidden><b></b></i><div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-f-guarda">Guardar en la \
radio</button></div></div>
  </div></div>`;function br(){let e={piezas:new Map,trozos:new Map},a=null,l=!1,L=()=>a||(a=new Promise((C,d)=>{let h=indexedDB.open("af-grabaciones",1);h.onerror=()=>d(h.error),h.onblocked=()=>d(new Error("ocupada")),h.
onupgradeneeded=()=>{h.result.createObjectStore("piezas",{keyPath:"id"}),h.result.createObjectStore("trozos",{keyPath:["id","k"]})},h.onsuccess=()=>{let f=h.result;f.onclose=()=>{a=null},f.onversionchange=()=>{f.close(),
a=null},C(f)}}).catch(C=>{throw a=null,C})),p=async(C,d,h)=>{let f=await L();return new Promise((T,x)=>{let m=f.transaction(C,d),Z=h(m);m.oncomplete=()=>T(Z&&Z.result),m.onabort=m.onerror=()=>x(m.error||new Error("no se \
guardó"))})},D=C=>IDBKeyRange.bound([C,0],[C,1e9]);return{sinDisco:()=>l,pieza:C=>(l?Promise.resolve(e.piezas.set(C.id,C)):p(["piezas"],"readwrite",d=>d.objectStore("piezas").put(C))).catch(d=>{throw l=!0,e.piezas.set(C.
id,C),d}),trozo:(C,d)=>l?(e.trozos.set(C.id+":"+C.k,C),Promise.resolve()):p(["piezas","trozos"],"readwrite",h=>(h.objectStore("trozos").put(C),h.objectStore("piezas").put(d))),enMemoria(C){e.trozos.set(C.id+":"+C.k,C)},async piezas(){
let C=[];try{C=await p(["piezas"],"readonly",d=>d.objectStore("piezas").getAll())}catch{}return C.filter(d=>!e.piezas.has(d.id)).concat([...e.piezas.values()])},async trozos(C){let d=[];try{d=await p(["trozos"],"readonly",
f=>f.objectStore("trozos").getAll(D(C)))}catch{}let h=[...e.trozos.values()].filter(f=>f.id===C&&!d.some(T=>T.k===f.k));return d.concat(h).sort((f,T)=>f.k-T.k)},async borrar(C){e.piezas.delete(C),[...e.trozos.keys()].forEach(
d=>{d.indexOf(C+":")===0&&e.trozos.delete(d)});try{await p(["piezas","trozos"],"readwrite",d=>(d.objectStore("trozos").delete(D(C)),d.objectStore("piezas").delete(C)))}catch{}}}}var St=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),l=Math.floor(e/60)%60;return(a?a+":"+String(l).padStart(2,"0"):l)+":"+String(e%60).padStart(2,"0")},Mt=e=>e.reduce((a,[l,L])=>a+L-l,0);function hn(e,a,l){let L=[],p=0;for(let[D,C]of e){let d=Math.max(a-p,0),
h=Math.min(l-p,C-D);h>d&&L.push([D+d,D+h]),p+=C-D}return L}var yo=e=>e.reduce((a,[l,L])=>{let p=a[a.length-1];return L>l&&(p&&p[1]===l?p[1]=L:a.push([l,L])),a},[]);function Mo(e){let{$:a,I:l,O:L,recordar:p}=e,D=br(),C=(r,S)=>{
r.textContent!==S&&(r.textContent=S)},d=null,h="vivo",f=null,T=[],x=new WeakSet;async function m(){e.faltar("");let r=await Z();if(!r)return e.faltar(/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone\
 necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");let S=e.yo();if(!S.flujo&&!S.callado){if(!await e.abrirMic())return e.
faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?P(r):e.esperarVoz(()=>P(r))}async function Z(){let r=e.motor(),S=await cn(r.sampleRate);if(S)
return{ctx:r,f:S,hz:r.sampleRate};let V=await cn(48e3);if(!V)return null;try{return f=f||new AudioContext({sampleRate:48e3}),{ctx:f,f:V,hz:48e3,puente:!0}}catch{return null}}function P(r){let S=3,V=0;e.mesa().cerrar();let K=()=>{
clearTimeout(V),e.cerrarHoja()};e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cuenta">3</p><p>Esto <b>no sale al aire</b>. Se graba lo mismo que oyes: tu voz, la música y los sonidos.</p>',[["Todavía no",K]]);
let de=()=>{if(a("hoja").hidden)return;let X=a("cuenta");X&&(X.textContent=S),S-- >0?V=setTimeout(de,1e3):(K(),I(r))};de()}async function I({ctx:r,f:S,hz:V,puente:K}){let de=new Date;e.motor(),K&&r.resume().catch(()=>{});
try{if(!x.has(r)){let s=URL.createObjectURL(new Blob([mr],{type:"text/javascript"}));await r.audioWorklet.addModule(s),URL.revokeObjectURL(s),x.add(r)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la p\
ágina, vuelve a abrirla e intenta otra vez.")}let X=d={p:{id:"g"+de.getTime().toString(36),creada:de.getTime(),late:Date.now(),estado:"graba",f:S,hz:V,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,
k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};X.mide=dn(S,V),X.cada=Math.round(dr/Ia(S,V)),N(X),X.nodo=new AudioWorkletNode(r,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,
channelCountMode:"explicit",channelInterpretation:"speakers"}),X.nodo.port.onmessage=s=>{if(s.data==="fin"){X.fin&&X.fin();return}X.mide.poner(s.data);try{X.com.poner(s.data)}catch(M){B(X,M)}},X.nada=r.createGain(),X.nada.
gain.value=0,X.de=K?r.createMediaStreamSource(e.chorro()):e.nodo(),X.de.connect(X.nodo),X.nodo.connect(X.nada),X.nada.connect(r.destination),e.fase("graba"),X.nodo.port.postMessage(1),e.atras.abrir(se),navigator.storage&&
navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),D.pieza(X.p).catch(()=>j(X)),e.despierta(),e.pintar()}let se=()=>(Ne(),!1),N=r=>{r.com=un(r.p.f,r.p.hz,(S,V)=>{V&&!r.p.desc&&(r.p.desc=V),r.tam.push(S.
length),r.buf.push(S),r.buf.length>=r.cada&&_(r)},S=>B(r,S))};function B(r,S){r.mal||d!==r||(r.mal=String(S&&S.message||S),H().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» pa\
ra oírlo.")))}function j(r){r.avisado||(r.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigue, pero no cierres la página hasta guardarla en la radio."))}function _(r){let S=r.buf.length;if(!S)return r.
cola;for(;r.mide.pico.length<r.van+S;)r.mide.pico.push(0),r.mide.fuerza.push(0);let V=r.van,K={id:r.p.id,k:r.k++,d:V,b:new Blob(r.buf),tam:Uint16Array.from(r.tam.slice(V,V+S)),pico:Uint8Array.from(r.mide.pico.slice(V,V+S)),
fuerza:Float32Array.from(r.mide.fuerza.slice(V,V+S))};r.buf=[],r.van+=S,r.p.n=r.van,r.p.late=Date.now(),r.lista||(r.p.tramos[r.p.tramos.length-1][1]=r.van);let de=Object.assign({},r.p,{tramos:r.p.tramos.map(X=>X.slice())});
return r.cola=r.cola.then(()=>D.trozo(K,de)).catch(()=>{D.enMemoria(K),j(r)}),r.cola}let y=()=>{if(!d)return 0;let r=d.p.tramos,S=d.pausa?0:d.mide.pico.length-r[r.length-1][1];return(Mt(r)+Math.max(0,S))*Ia(d.p.f,d.p.hz)};
async function H(){let r=d;if(r){if(r.pausa){for(;d===r&&!r.lista;)await new Promise(S=>setTimeout(S,40));return}r.pausa=!0,r.cancion=!!e.mesa().cancion(),r.cancion&&e.mesa().alternar(),e.pintar(),Se(),await new Promise(
S=>{r.fin=S,r.nodo.port.postMessage(0),setTimeout(S,400)}),r.fin=null;try{await r.com.acabar()}catch{}r.mide.pico.length=r.mide.fuerza.length=Math.min(r.mide.pico.length,r.tam.length),_(r),r.p.tramos[r.p.tramos.length-1][1]=
r.van,r.p.tramos=yo(r.p.tramos),r.p.tramos.length||(r.p.tramos=[[0,0]]),r.quitado=[],await r.cola,r.lista=!0,Se()}}async function W(){let r=d;if(!r||!r.pausa||!r.lista)return;xe(),e.faltar("");let S=e.yo();if(!S.mudo&&(!S.
flujo||Date.now()-S.conSenal>1500)&&!await e.abrirMic(!0))return e.faltar("El micrófono no abre. Tócalo para intentar otra vez, o ciérralo y sigue solo con música.");if(d!==r)return;let V=r.tam.length,K=r.mide=dn(r.p.
f,r.p.hz);K.pico=new Array(V).fill(0),K.fuerza=new Array(V).fill(0),N(r),r.p.tramos.push([V,V]),r.pausa=r.lista=!1,r.mal="",r.quitado=[],e.motor(),r.nodo.port.postMessage(1),r.cancion&&!e.mesa().cancion()&&e.mesa().alternar(),
r.cancion=!1,e.despierta(),e.pintar(),Se()}function Ae(r){let S=d;if(!S||!S.lista)return;xe();let V=Math.round(r/Ia(S.p.f,S.p.hz)),K=S.p.tramos,de=Mt(K);S.quitado.push(K),S.p.tramos=hn(K,0,Math.max(0,de-V)),S.p.tramos.length||
(S.p.tramos=[[0,0]]),D.pieza(Object.assign({},S.p)).catch(()=>{}),Se(),e.pintar()}function Re(){let r=d;!r||!r.quitado.length||(xe(),r.p.tramos=r.quitado.pop(),D.pieza(Object.assign({},r.p)).catch(()=>{}),Se(),e.pintar())}
async function Ne(){let r=d;if(!r||(await H(),d!==r))return;let S=y();if(S>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${St(S)}</b>. Ya está guardada en este equipo.</p>`,[["Seguir grabando",()=>{e.cerrarHoja(),
W()}],["Sí, terminar",()=>{e.cerrarHoja(),oe(r)},"fuerte"]]);return}oe(r)}async function oe(r){xe(),d=null,e.atras.cerrar(se);try{r.de.disconnect(r.nodo),r.nodo.disconnect(),r.nada.disconnect()}catch{}r.com.cerrar();let S=Mt(
r.p.tramos)*Ia(r.p.f,r.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),Se(),S<.5){await D.borrar(r.p.id),e.contarle("No quedó nada grabado.");return}r.p.estado="lista",r.p.tipo=S<=go?
"jingle":"programa",await D.pieza(r.p).catch(()=>{}),await Q(),Be(r.p)}function G(){!d||d.pausa||!e.movil||(d.sola=!0,H())}function ze(){!d||!d.sola||(d.sola=!1,e.contarle("La grabación se puso en pausa al salir. No se p\
erdió nada: toca «Seguir grabando».",!0))}function we(){!d||d.pausa||(H(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo y toca «Seguir grabando»."))}let ke=null;
function xe(){let r=ke;if(r){ke=null,clearInterval(r.t),r.a.pause();try{r.g.disconnect(),r.l.disconnect()}catch{}URL.revokeObjectURL(r.u),Se()}}function be(r,S,V,K,de){xe();let X=e.motor(),s=new Audio(URL.createObjectURL(
r)),M=X.createGain(),o=X.createDynamicsCompressor();o.threshold.value=-2,o.knee.value=0,o.ratio.value=20,o.attack.value=.002,o.release.value=.1,M.gain.value=Math.pow(10,(K||0)/20),X.createMediaElementSource(s).connect(M),
M.connect(o),o.connect(e.casa());let c=ke={a:s,g:M,l:o,u:s.src,t:0},t=()=>{ke===c&&(xe(),de&&de(null))};return s.onended=s.onerror=t,s.onloadedmetadata=()=>{S>0&&(s.currentTime=S)},c.t=setInterval(()=>{ke===c&&(s.currentTime>=
V-.02&&s.currentTime>S?t():de&&de(s.currentTime))},40),s.play().catch(t),Se(),c}async function ae(r){let S=await D.trozos(r.id),V=[],K=[],de=[],X=[];for(let k of S){X.push(V.length);for(let b=0;b<k.tam.length;b++)V.push(
k.tam[b]),K.push(k.pico[b]),de.push(k.fuerza[b])}let s=yo(r.tramos.map(([k,b])=>[Math.min(k,V.length),Math.min(b,V.length)])),M=k=>[].concat(...s.map(([b,$])=>k.slice(b,$))),o=-1,c=null,t=null;async function*i(k,b){let $=Math.
max(0,X.findIndex((ee,re)=>k<(re+1<X.length?X[re+1]:V.length)));for(let ee=k;ee<b;ee++){for(;$+1<X.length&&ee>=X[$+1];)$++;if(o!==$){c=new Uint8Array(await S[$].b.arrayBuffer()),t=[0];for(let O of S[$].tam)t.push(t[t.length-
1]+O);o=$}let re=ee-X[$];yield c.subarray(t[re],t[re+1])}}function v(k){let b=[];for(let[$,ee]of k)S.forEach((re,O)=>{let F=Math.max($,X[O]),A=Math.min(ee,X[O]+re.tam.length);if(A<=F)return;let te=0,le=0;for(let ge=0;ge<
A-X[O];ge++)ge<F-X[O]&&(te+=re.tam[ge]),le+=re.tam[ge];b.push(re.b.slice(te,le))});return b}return{p:r,tam:V,tramos:s,pico:M(K),fuerza:M(de),cuadros:i,partes:v,seg:Ia(r.f,r.hz)}}let R=r=>({titulo:r.titulo||Ce(r),artista:r.
tipo==="programa"&&L.habla||"Avivando el Fuego Radio",album:r.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(r.creada-new Date(r.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function ue(r,S,V){
let{f:K,hz:de,desc:X}=r.p;if(K==="m4a")return mn({hz:de,desc:X,tam:[].concat(...S.map(([M,o])=>r.tam.slice(M,o))),partes:r.partes(S),d:V});let s=[];for(let[M,o]of S)for await(let c of r.cuadros(M,o))s.push(c.slice());return bn(
{hz:de,desc:X,cuadros:s,d:V})}async function _e(r,S,V,K,de){let X=hn(r.tramos,S,V),s=R(r.p),{f:M,hz:o,desc:c}=r.p;if(Math.abs(K)<1.2)return ue(r,X,s);let t=await ho({f:M,hz:o,desc:c,tramos:X,gana:Math.pow(10,K/20),cuadros:r.
cuadros,alir:de});return M==="m4a"?mn({hz:o,desc:t.desc||c,tam:t.tam,partes:t.datos,d:s}):bn({hz:o,desc:t.desc||c,cuadros:t.datos,d:s})}let Ce=r=>{let S=new Date(r.creada),V=S.toLocaleDateString("es-US",{day:"numeric",month:"\
long"});return r.tipo==="jingle"?"Jingle del "+V+", "+S.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):L.titulo&&L.titulo.trim()||"Programa del "+V},U=null,ce=0,Oe=0,Ie=0,Pe=new Map,
De=null;async function Be(r){if(r.tipo||(r.tipo=Mt(r.tramos)*Ia(r.f,r.hz)<=go?"jingle":"programa"),U=await ae(r),De=null,!U.pico.length){U=null,e.contarle("Esa grabación está vacía."),await D.borrar(r.id),Q();return}r.
silencio==null&&(r.silencio=!0),r.pareja==null&&(r.pareja=!0),r.mano==null&&(r.mano=!0),Ie=0,r.corte?[ce,Oe]=r.corte:Ee(),a("f-nombre").value=r.titulo||Ce(r),a("ficha").hidden=!1,e.tapar(!0),e.atras.abrir(Ze),a("f-cuerpo").
scrollTop=0,q(),requestAnimationFrame(ne),a("f-x").focus({preventScroll:!0})}let Ee=()=>{[ce,Oe]=U.p.silencio?bo(U.pico,U.seg):[0,U.pico.length]},We=()=>{if(!U.p.pareja)return 0;let r=pn(U.fuerza,U.seg,ce,Oe);return r<-60?
0:Math.max(-12,Math.min(18,pr[U.p.tipo]-r))};function Ze(){a("ficha").hidden||(xe(),U&&(U.p.titulo=a("f-nombre").value.trim(),Pe.has(U.p.id)||D.pieza(U.p).catch(()=>{})),U=null,De=null,a("ficha").hidden=!0,e.tapar(!1),e.
atras.cerrar(Ze))}function q(){if(!U)return;let r=U.p,S=Pe.get(r.id),V=(Oe-ce)*U.seg;C(a("f-dura")," de "+St(V)),C(a("f-va"),St(Math.max(0,Ie-ce)*U.seg)),a("f-silen").checked=r.silencio,a("f-pareja").checked=r.pareja,a("\
f-suena").checked=!!r.suena,a("f-mano").checked=!!r.mano,a("f-jingle").hidden=r.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),a("ficha").querySelectorAll("[data-tipo]").forEach(M=>M.setAttribute("ari\
a-pressed",String(M.dataset.tipo===r.tipo))),a("f-oye").innerHTML=ke?l.pausa:l.play;let K=U.pico.length;[["f-de",ce],["f-a",Oe]].forEach(([M,o])=>{let c=a(M);c.style.left=o/K*100+"%",c.setAttribute("aria-valuemin",0),c.setAttribute(
"aria-valuemax",Math.round(K*U.seg)),c.setAttribute("aria-valuenow",Math.round(o*U.seg)),c.setAttribute("aria-valuetext",St(o*U.seg))}),a("f-aqui").style.left=Math.max(ce,Ie)/K*100+"%";let de=!!S&&!S.mal;a("f-cuerpo").dataset.
ocupada=String(de);let X=a("f-guarda");X.disabled=de,C(X,de?"Guardando…":S?"Intentar otra vez":"Guardar en la radio");let s=a("f-dice");s.hidden=!S,S&&(C(s,S.t),s.dataset.tono=S.mal?"mal":""),a("f-prog").hidden=!de,de&&
(a("f-prog").firstChild.style.transform=`scaleX(${S.n||0})`)}function ne(){if(!U)return;let r=a("f-pinta"),S=r.clientWidth,V=r.clientHeight,K=Math.min(window.devicePixelRatio||1,2),de=r.getContext("2d");r.width=S*K,r.height=
V*K,de.setTransform(K,0,0,K,0,0);let X=U.pico.length,s=Math.max(1,Math.floor(S/4)),M=X/s;for(let o=0;o<s;o++){let c=0;for(let v=Math.floor(o*M);v<Math.max(Math.floor(o*M)+1,Math.floor((o+1)*M))&&v<X;v++)U.pico[v]>c&&(c=U.
pico[v]);let t=Math.max(2,Math.pow(Math.max(0,(fn(c)+48)/48),1.3)*(V-8)),i=(o+.5)*M;de.fillStyle=i>=ce&&i<=Oe?"#ffb347":"rgba(251,238,214,.2)",de.fillRect(o*4+.5,(V-t)/2,3,t)}}let J=()=>{U.p.corte=[ce,Oe],Ie=Math.max(ce,
Math.min(Oe,Ie)),q(),ne()};function Te(r,S){let V=Math.max(1,Math.round(.4/U.seg));S=Math.round(Math.max(0,Math.min(U.pico.length,S))),r==="f-de"?ce=Math.min(S,Oe-V):Oe=Math.max(S,ce+V),ce=Math.max(0,ce),xe(),J()}["f-de",
"f-a"].forEach(r=>{let S=a(r);S.addEventListener("pointerdown",V=>{if(!U||V.button)return;V.preventDefault(),S.focus({preventScroll:!0});try{S.setPointerCapture(V.pointerId)}catch{}let K=a("f-onda").getBoundingClientRect(),
de=s=>Te(r,(s.clientX-K.left)/K.width*U.pico.length),X=()=>{S.removeEventListener("pointermove",de)};S.addEventListener("pointermove",de),S.addEventListener("pointerup",X,{once:!0}),S.addEventListener("pointercancel",X,{
once:!0})}),S.addEventListener("keydown",V=>{let K={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[V.key];!U||!K||(V.preventDefault(),Te(r,(r==="f-de"?ce:Oe)+K/U.seg))})}),a("f-onda").addEventListener("click",r=>{if(!U||
r.target.closest(".cb-tope"))return;let S=a("f-onda").getBoundingClientRect();Ie=Math.max(ce,Math.min(Oe,(r.clientX-S.left)/S.width*U.pico.length));let V=!!ke;xe(),q(),V&&ve()});async function ve(){if(!U)return;if(ke){xe(),
q();return}let r=U;De||(De=await ue(r,r.tramos,{})),U===r&&((Ie<ce||Ie>=Oe-2)&&(Ie=ce),be(De,Ie*r.seg,Oe*r.seg,We(),S=>{U===r&&(Ie=S==null?ce:S/r.seg,q())}),q())}a("f-oye").onclick=ve,a("f-desde").onclick=()=>U&&Te("f-de",
Ie),a("f-hasta").onclick=()=>U&&Te("f-a",Ie),a("f-silen").onchange=r=>{U.p.silencio=r.target.checked,xe(),Ee(),J(),r.target.checked&&(U.p.corte=null)},a("f-pareja").onchange=r=>{U.p.pareja=r.target.checked,xe(),q()},a("f\
-suena").onchange=r=>{U.p.suena=r.target.checked},a("f-mano").onchange=r=>{U.p.mano=r.target.checked},a("ficha").querySelectorAll("[data-tipo]").forEach(r=>{r.onclick=()=>{let S=a("f-nombre"),V=Ce(U.p);U.p.tipo=r.dataset.
tipo,(!S.value.trim()||S.value===V)&&(S.value=Ce(U.p)),q()}}),a("f-nombre").oninput=r=>{U&&(U.p.titulo=r.target.value.trim())},a("f-x").onclick=()=>Ze(),window.addEventListener("resize",()=>{U&&ne()}),a("f-guarda").onclick=
()=>{U.p.titulo=a("f-nombre").value.trim()||Ce(U.p),ea(U,ce,Oe,We())},a("f-baja").onclick=async()=>{let r=U,S=We(),V=ce,K=Oe;U.p.titulo=a("f-nombre").value.trim()||Ce(U.p),C(a("f-baja"),"Preparando…");try{let de=await _e(
r,V,K,S),X=document.createElement("a");X.href=URL.createObjectURL(de),X.download=r.p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+(r.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(X),X.click(),X.remove(),setTimeout(
()=>URL.revokeObjectURL(X.href),6e4)}catch{e.contarle("No se pudo preparar el archivo. Intenta otra vez.")}C(a("f-baja"),"Descargar")};let He=(r,S)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la \
borras, no se puede recuperar.</p>",[["No borrar",e.cerrarHoja],["Sí, borrar",async()=>{if(e.cerrarHoja(),U&&U.p.id===r.id){let V=D;Ze(),await V.borrar(r.id)}else await D.borrar(r.id);await Q(),S&&S()},"fuerte"]]);a("f-\
borra").onclick=()=>He(U.p),a("f-otra").onclick=()=>He(U.p,()=>{ye("grabar"),m()});async function ea(r,S,V,K){let de=r.p;if(Pe.has(de.id)&&!Pe.get(de.id).mal)return;let X={t:"Preparando el sonido…",n:0,mal:!1};Pe.set(de.
id,X),xe();let s=(M,o)=>{X.t=M,X.n=o,U&&U.p.id===de.id&&q(),e.programas().pintar()};s(X.t,0);try{X.blob||(X.blob=await _e(r,S,V,K,i=>s("Preparando el sonido… "+Math.round(i*100)+" %",i*.3)));let M=e.programas(),o=(V-S)*
r.seg,c=await M.subir({blob:X.blob,tipo:de.tipo,titulo:de.titulo,artista:R(de).artista,creada:de.creada,ext:de.f,segundos:o,alir:(i,v)=>s(v||"Subiendo a la radio… "+Math.round(i*100)+" %",.3+i*.7)});de.tipo==="jingle"&&
(de.suena&&await M.entreCanciones(c,!0),de.mano&&e.mesa().ponerSep({id:c.id,t:de.titulo,a:"Tuyo",s:Math.round(o),k:""}));let t=U&&U.p.id===de.id;t&&Ze(),await D.borrar(de.id),Pe.delete(de.id),await Q(),M.guardado(c,de,t&&
!e.yo().aire)}catch(M){X.mal=!0,s(M&&M.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a salvo aquí.":navigator.onLine===!1?"Este equipo está sin i\
nternet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),M&&M.cerrada&&e.programas().entrar()}}let Ge=0;async function Q(){let r=await D.piezas(),S=Date.
now(),V=!1;for(let K of r)if(K.estado==="graba"&&!(d&&d.p.id===K.id)){if(S-K.late<2e4){clearTimeout(Ge),Ge=setTimeout(Q,21e3);continue}K.estado="lista",K.cortada=V=!0,await D.pieza(K).catch(()=>{})}return V&&e.contarle("\
La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),T=r.filter(K=>K.estado==="lista").sort((K,de)=>de.creada-K.creada),e.programas().pintar(),Se(),T}function ye(r){h=r,document.
getElementById("cb").dataset.para=r,a("para").querySelectorAll("[data-para]").forEach(S=>S.setAttribute("aria-pressed",String(S.dataset.para===r))),e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(
r=>{r.onclick=()=>ye(r.dataset.para)});function Se(){let r=d,S=a("g-pausa");if(S.hidden=!r,a("pausa").hidden=!r||!r.pausa||!r.lista,!r)return;let V=String(r.pausa);S.dataset.cerrado!==V&&(S.dataset.cerrado=V,S.firstChild.
innerHTML=r.pausa?l.punto:l.pausa),C(S.querySelector("b"),r.pausa?"Seguir":"Grabando"),C(S.querySelector("small"),r.pausa?"Llevas "+St(Math.floor(y())):"Toca para pausar"),S.disabled=r.pausa&&!r.lista,a("g-dev").hidden=!r.
quitado.length;let K=a("g-oir");K.dataset.va!==String(!!ke)&&(K.dataset.va=String(!!ke),K.innerHTML=(ke?l.pausa:l.play)+(ke?"Parar":"Oír el final"))}a("g-pausa").onclick=()=>je(),a("g-dev").onclick=Re,a("pausa").querySelectorAll(
"[data-quita]").forEach(r=>{r.onclick=()=>Ae(Number(r.dataset.quita))}),a("g-oir").onclick=async()=>{let r=d;if(!r||!r.lista)return;if(ke){xe();return}let S=await ae(r.p),V=S.pico.length,K=Math.max(0,V-Math.round(8/S.seg)),
de=await ue(S,hn(S.tramos,K,V),{});d===r&&r.pausa&&be(de,0,1e9,0)},setInterval(()=>{d&&!d.pausa&&y()>fr&&(Ne(),e.contarle("Llegaste a tres horas: la grabación se cerró sola.")),d&&d.lista&&Date.now()-d.latio>8e3&&(d.latio=
d.p.late=Date.now(),D.pieza(Object.assign({},d.p)).catch(()=>{}))},1e3),Q(),Se();let je=()=>d&&d.pausa?W():H();return{empezar:m,terminar:Ne,alternar:je,sale:G,vuelve:ze,corte:we,refrescar:Q,dura:y,abrir:r=>{let S=T.find(
V=>V.id===r);S&&Be(S)},borrar:He,para:()=>h,elegir:ye,graba:()=>!!d,enPausa:()=>!!d&&d.pausa,abierta:()=>!a("ficha").hidden,subiendo:()=>[...Pe.values()].some(r=>!r.mal),tecla:r=>r.key!=="Escape"||a("ficha").hidden?!1:(Ze(),
!0),piezas:()=>T.map(r=>({id:r.id,t:r.titulo||Ce(r),creada:r.creada,s:(r.corte?r.corte[1]-r.corte[0]:Mt(r.tramos))*Ia(r.f,r.hz),cortada:!!r.cortada,trabajo:Pe.get(r.id)||null})),pintar:Se,_:()=>({para:h,va:d&&{f:d.p.f,hz:d.
p.hz,n:d.tam.length,pausa:d.pausa,lista:d.lista,tramos:d.p.tramos,mal:d.mal},z:U&&{a:ce,b:Oe,n:U.pico.length,gana:We(),volumen:pn(U.fuerza,U.seg,ce,Oe)},piezas:T.length,sinDisco:D.sinDisco()})}}var pt="audio/webm;codecs=opus",Ao=[1e3,2e3,4e3,8e3,15e3],hr=600*1e3,ko=1600,vr=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,Je={mic:'<\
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
V12l3.200 2"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},Co=e=>{
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),l=Math.floor(e/60)%60,L=e%60;return(a?a+":":"")+String(l).padStart(2,"0")+":"+String(L).padStart(2,"0")},gr=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
round(e/1048576))+" MB",yr=(e,a)=>`
<div id="cb" data-fase="lista" data-vista="mic" data-para="vivo">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${a.shortcode}" aria-label="Volver a la radio">${Je.atras}</a>
    <div class="cb-marca">${e}<h1>Cabina</h1><span class="cb-vivito" aria-hidden="true"><i></i><b id="cb-vivito"></b></span></div>
    <span class="cb-hora" id="cb-hora"></span>
    <button class="cb-pastilla" type="button" data-hoja="ayuda" aria-label="Ayuda"><span>Ayuda</span><b>?</b></button>
  </header>
  <div class="cb-cuerpo">
    <div class="cb-izq">
    <section class="cb-frente" aria-label="Estado y micrófono">${wo(Je)}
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${no(Je)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${Je.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${Je.atras}</button>${Dn(
Je)}
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${an}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button></di\
v>${Eo(Je)}${Un(Je)}
        <div class="cb-mando">${tn}${To}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${Je.mic}Micrófono</button>
          <button type="button" data-ver="musica">${Je.nota}Música</button>
          <button type="button" data-ver="sonidos">${Je.efecto}Sonidos</button>
          <button type="button" data-ver="guion">${Je.hojita}Guion</button>
          <button type="button" data-ver="mensajes" id="cb-ver-mens">${Je.globo}Mensajes<em class="cb-cuantos" hidden></em></button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${Je.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
    <div class="cb-centro">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-centro="musica" aria-pressed="true">${Je.nota}Música</button><button type="button" data-centro="guion" aria-pressed="false">${Je.
hojita}Guion</button></div>
${Vn(Je)}
${so()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${Je.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${Je.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${Hn(Je)}
${eo(Je)}
${lo()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${Je.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${Je.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${Je.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${Je.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
  </div>
${Fn(Je)}${Pn(Je)}${So(Je)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,wr=e=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    <li>En el teléfono, si sales de la página la grabación se pone en pausa sola.</li></ul>
    <h3>Mis programas</h3><ul class="cb-lista">
    <li>Se abre arriba, en <b>Programas</b>. Ahí están los que salieron en vivo, los que grabaste y tus jingles. Tócalos para oírlos: solo los oyes tú.</li>
    <li>Con <b>Programar</b> les pones cuándo salen: una vez, cada semana o cada día. Entran solos a esa hora. Si en ese momento estás en vivo, salen cuando termines.</li>
    <li>Un jingle puede sonar <b>entre canciones</b>, con los demás de la radio, o quedar a mano en tus separadores.</li></ul>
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
    <h3>Si bloqueas el teléfono o abres otra aplicación</h3><ul class="cb-lista">
    <li><b>La radio no se corta.</b> El teléfono cierra tu micrófono, y en ese momento sigue tu música: la fila que preparaste o, si no hay canciones, un fondo suave.</li>
    <li>Al volver sigues al aire, sin tocar nada. Tu micrófono se conecta otra vez y la Cabina te cuenta qué sonó mientras tanto.</li>
    <li>Si tardas mucho y ya no quedan canciones, sigue la programación de la radio. Cuando regresas, vuelves a entrar con tu micrófono cerrado: lo abres tú.</li>
    <li>Con el teléfono bloqueado puedes pausar la música o pasar a la que sigue desde la pantalla.</li>
    <li>Tu micrófono nunca se abre solo mientras no estás mirando la página, salvo que te estés oyendo en los audífonos.</li></ul>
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
</dd></dl>`]});function Lo({CFG:e,letras:a,donde:l,limpiarTitulo:L,movil:p}){let D=document.getElementById("webdj-original");D&&(D.hidden=!0);let C=document.getElementById("footer");C&&(C.hidden=!0);let d=document.createElement(
"div");d.innerHTML=yr(a,e).trim(),l.insertAdjacentElement("afterbegin",d.firstChild);let h=document.getElementById("cb"),f=n=>document.getElementById("cb-"+n),T={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{T=Object.assign(T,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in T&&(p?T.microfono=T.mic:T.mic&&T.vol>130&&(T.vol=100),delete T.mic);let x=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(T))}catch{}},m="lista",Z=!1,P=!1,I=!1,se=0,N=0,B=null,j=null,_=null,y=!1,H=0,W=0,Ae=0,Re=0,Ne=0,oe=!1,G=null,ze=null,we=!1,ke=null,xe=null,be=null,ae=null,R,ue,_e,Ce,U,ce,Oe,Ie,Pe,De,Be,Ee=null,
We=null,Ze=!1,q=!1,ne,J=T.microfono||"",Te=0,ve=0,He=!1,ea=!1,Ge="",Q=0,ye=new Set,Se=new Float32Array(1024);function je(){if(!ae){ae=new(window.AudioContext||window.webkitAudioContext);let n=fe=>{let Ve=ae.createGain();
return Ve.gain.value=fe,Ve},g=()=>{let fe=ae.createDynamicsCompressor();return fe.threshold.value=-3,fe.knee.value=0,fe.ratio.value=20,fe.attack.value=.002,fe.release.value=.2,fe};R=n(1),ue=g(),_e=ae.createMediaStreamDestination();
try{_e.channelCount=2}catch{}R.connect(ue),ue.connect(_e),Ce=n(T.vol/100),Ie=n(1),U=ae.createBiquadFilter(),U.type="highpass",U.frequency.value=80,ce=ae.createDynamicsCompressor(),ce.threshold.value=-26,ce.knee.value=14,
ce.ratio.value=3,ce.attack.value=.005,ce.release.value=.25,Pe=ae.createAnalyser(),Pe.fftSize=1024,Be=ae.createAnalyser(),Be.fftSize=256,Be.smoothingTimeConstant=.72,Ce.connect(Pe),Ce.connect(Be);let E=na.conectar({ctx:ae,
G:n,maestro:R});Oe=E.entra,E.sale.connect(Ie),Ie.connect(R);let Y=j=pa.conectar({ctx:ae,voz:E.oreja,G:n,limitador:g});E.sonidos.connect(Y),r(),De=ae.createAnalyser(),De.fftSize=512,ue.connect(De),ta.conectar({ctx:ae,maestro:R,
casa:Y,G:n});let he=ae.createConstantSource();he.offset.value=0,he.connect(R),he.start(),setTimeout(na.son.preparar,p?600:1500)}return ae.state!=="running"&&ae.resume().catch(()=>{}),ae}function r(){if(ae){try{Ce.disconnect(
U)}catch{}try{Ce.disconnect(Oe)}catch{}U.disconnect(),ce.disconnect(),T.modo==="mesa"?Ce.connect(Oe):(Ce.connect(U),U.connect(ce),ce.connect(Oe))}}let S=(n,g,E=.02)=>{ae&&n.gain.setTargetAtTime(g,ae.currentTime,E)};async function V(n){
if(Ze)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return ma("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;Ze=!0,je(),ca(),!He&&!n&&ma("Abrie\
ndo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let g=setTimeout(()=>{Ze=!1,ca(),ma("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abri\
rlo y entra otra vez.","mal")},9e3),E=T.modo!=="mesa",Y={echoCancellation:E&&!pa.sinEco(),noiseSuppression:E,autoGainControl:E,channelCount:{ideal:E?1:2}};await o();let he=c();he?Y.deviceId={exact:he.id}:J&&(Y.deviceId={
exact:J});try{let fe;try{fe=await navigator.mediaDevices.getUserMedia({audio:Y})}catch(Sa){if(!Y.deviceId||!/NotFound|Overconstrained/.test(Sa.name))throw Sa;J="",delete Y.deviceId,fe=await navigator.mediaDevices.getUserMedia(
{audio:Y})}!p&&!Y.deviceId&&(await o(),he=c(),he&&X(fe.getAudioTracks()[0].label)!==he.n&&(fe.getTracks().forEach(Sa=>Sa.stop()),fe=await navigator.mediaDevices.getUserMedia({audio:Object.assign(Y,{deviceId:{exact:he.id}})})));
let Ve=i();return K(),Ee=fe,We=ae.createMediaStreamSource(fe),We.connect(Ce),ne=ae.createAnalyser(),ne.fftSize=1024,We.connect(ne),Te=Date.now(),ve=0,fe.getAudioTracks()[0].addEventListener("ended",()=>{Ee===fe&&(K(),pa.
cerrado(),ma("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),ca(),m==="graba"&&!y&&va.corte(),m!=="lista"&&de())}),re=Date.now(),ee=-99,Ve!==i()&&(q=!1),await t(),!0}catch(fe){let Ve=fe&&fe.name;return ma(
Ve==="NotAllowedError"||Ve==="SecurityError"?p?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono jun\
to a la dirección de la página, permite el micrófono y vuelve a intentar.":Ve==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":Ve==="NotReadableError"?"Otro programa está usando el mi\
crófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(g),Ze=!1,ca()}}function K(){if(We){try{We.disconnect()}catch{}We=null}if(Ee){
let n=Ee;Ee=null,n.getTracks().forEach(g=>g.stop())}}function de(){setTimeout(()=>{!Ee&&m!=="lista"&&V().then(n=>{n||de()})},2500)}let X=n=>n.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,
"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),s=[],M=0;async function o(){let n=[];try{n=await navigator.mediaDevices.enumerateDevices()}catch{}pa.leer(n),n=n.filter(E=>E.kind==="audioinput"&&E.label);let g=n.
find(E=>E.deviceId==="default");s=n.filter(E=>E.deviceId&&!/^(default|communications)$/.test(E.deviceId)).map(E=>({id:E.deviceId,n:X(E.label),raro:vr.test(E.label),equipo:!!g&&g.label.endsWith(E.label)})),s.sort((E,Y)=>E.
raro-Y.raro||Y.equipo-E.equipo)}let c=()=>s.find(n=>n.id===J)||(p?null:s[0])||null;async function t(){if(await o(),!s.length)return;let n=f("cual");n.textContent="";let g=(Y,he)=>{let fe=document.createElement("option");
fe.value=Y,fe.textContent=he,n.appendChild(fe)};p&&g("","El de este equipo"),s.forEach(Y=>g(Y.id,Y.n+(Y.equipo?" (el de este equipo)":Y.raro?" · programa, no micrófono":"")));let E=Ee&&!p&&s.find(Y=>Y.n===i());n.value=
(E||c()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{pa.antes(),clearTimeout(M),M=setTimeout(async()=>{await o(),await t(),pa.cambio()},
250)});let i=()=>Ee?X(Ee.getAudioTracks()[0].label):"",v=!1,k=(n,g)=>{Ge=n,v=!!g,Q=Date.now()+7e3,ma(n,"ojo")};async function b(){if(He||p||m!=="lista")return;He=!0;let n=i(),g=J;ye.add(n),ma(`«${n}» no da sonido. Prueb\
o otro micrófono…`,"ojo");let E=new Set([n]);for(let{id:Y,n:he}of s.slice())if(!(E.has(he)||!Ee||m!=="lista")&&(E.add(he),J=Y,!!await V())){for(let fe=0;fe<14&&!ve;fe++)await new Promise(Ve=>setTimeout(Ve,100));if(ve){
He=!1,k(`«${n}» no da sonido, así que puse «${he}». Habla para probarlo.`),pa.abierto();return}ye.add(he)}Ee&&m==="lista"&&(J=g,await V()),He=!1,ea=!0}let $=0,ee=-99,re=0,O=0,F=0,A=0,te=0,le=()=>{Pe.getFloatTimeDomainData(
Se);let n=0,g=0;for(let E of Se){n+=E*E;let Y=Math.abs(E);Y>g&&(g=Y)}return g>.985&&(O=Date.now()),10*Math.log10(n/Se.length+1e-10)};function ge(n){if(Ee){ne.getFloatTimeDomainData(Se);for(let g of Se)if(g>1e-5||g<-1e-5){
!ve&&T.microfono!==J&&(T.microfono=J,x()),ve=n;return}}}setInterval(()=>{if(!ae)return;let n=Date.now();m!=="lista"&&ae.state!=="running"&&n-$>1200&&($=n,pa.revisar(),ae.resume().catch(()=>{}),ma("El sonido se detuvo. Lo\
 estoy encendiendo otra vez…","mal"));let g=m==="graba",E=g&&va.enPausa();if(!Ee){ta.nivelar(!1),na.son.nivelar(!1),at.voz(!1),h.style.setProperty("--n",0),g&&!Ze&&ma(E?"En pausa: no se está grabando nada.":"Se graba \
sin tu voz. Toca el círculo para abrir tu micrófono.","ojo");return}let Y=le();ge(n);let he=n-Math.max(ve,Te);g&&p&&!y&&!E&&!Ze&&ve&&he>2e3&&va.corte(),!ve&&he>1500&&!ea&&!He&&!p&&m==="lista"&&b(),ee=Math.max(ee-1.1,Y),
Y>-52&&(re=n),Y>-38&&(F=n,q=!0);let fe=!y&&n-F<900;fe&&!_&&Za.habla(),ta.nivelar(fe),na.son.nivelar(fe),at.voz(!y&&Y>-38),pa.vigilar(n),h.style.setProperty("--n",Math.max(0,Math.min(1,(Y+58)/46)).toFixed(2));let Ve=String(
y&&m!=="lista"&&n-F<700);h.dataset.habla!==Ve&&(h.dataset.habla=Ve);let Xe=y&&m==="aire"&&ga<.01&&!ta.cancion()&&!ta.separador()&&!na.son.suenan();Xe||(te=n),!(za||Ze||He||n-A<700)&&(A=n,E?ma("En pausa: no se está graban\
do nada.","ojo"):y?ma(n<Q&&v?Ge:ta.cancion()?"Micrófono cerrado: solo se oye la música.":na.son.fondo()?"Micrófono cerrado: solo se oye el fondo.":Xe?"Micrófono cerrado y sin música: la radio está en silencio.":g?"\
Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyentes no te escuchan.",n-te>4e3?"mal":"ojo"):he>2500&&!(p&&ve)?ma(ve?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón \
de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):n<Q&&(v||!q)?ma(Ge,"ojo"):n-re>3500?ma(
m==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):n-O<1800?ma("Muy fuerte: aléjate un poco o baja\
 el volumen del micrófono.","ojo"):ee<-34?ma("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):m==="volviendo"?ma("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):ma(m==="aire"?
"Te están oyendo bien.":g?"Se está grabando bien.":va.para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let Ke=f("fuego"),Fe=Ke.getContext("2d"),
da=new Uint8Array(128),la=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,Ye=0,ka=0,ga=0,xa=f("nivel"),ya=new Float32Array(72);function ja(){let n=Ke.clientWidth||260,g=Math.min(window.devicePixelRatio||
1,2);Ye=n,Ke.width=Ke.height=Math.round(n*g),Fe.setTransform(g,0,0,g,0,0)}function Oa(n){if(requestAnimationFrame(Oa),document.hidden||n-ka<32)return;ka=n,(!Ye||Ke.clientWidth!==Ye)&&ja();let g=Ye/2,E=Ye*.315,Y=!!(ae&&Ee),
he=m==="aire";Y&&Be.getByteFrequencyData(da),Fe.clearRect(0,0,Ye,Ye),Fe.lineCap="round";for(let fe=0;fe<72;fe++){let Ve=Math.abs((fe+36)%72-36)/36,Xe=Y?Math.pow(da[2+Math.floor(Ve*58)]/255,1.5):0,Sa=la?.05:.05+.035*Math.
sin(n/700+fe*.7);ya[fe]+=(Math.max(Xe,Sa)-ya[fe])*.38;let La=fe/72*Math.PI*2+Math.PI/2,Da=3+ya[fe]*Ye*.15,ba=Math.cos(La),Fa=Math.sin(La);Fe.strokeStyle=y?"rgba(180,160,200,.35)":`hsla(${8+ya[fe]*42},100%,${46+ya[fe]*24}\
%,${Y?.95:.4})`,Fe.lineWidth=Ye*.0135,Fe.beginPath(),Fe.moveTo(g+ba*E,g+Fa*E),Fe.lineTo(g+ba*(E+Da),g+Fa*(E+Da)),Fe.stroke()}if(ae){De.getFloatTimeDomainData(Se);let fe=0;for(let Ve=0;Ve<512;Ve++){let Xe=Math.abs(Se[Ve]);
Xe>fe&&(fe=Xe)}ga=Math.max(fe,ga*.9),xa.style.transform=`scaleX(${Math.min(1,Math.pow(ga,.6)).toFixed(3)})`}if(he||m==="graba"&&!va.enPausa()){let fe=.5+.5*Math.sin(n/420);Fe.strokeStyle=`rgba(${he?"255,70,20":"251,238,2\
14"},${.25+fe*.35})`,Fe.lineWidth=2,Fe.beginPath(),Fe.arc(g,g,E-5,0,7),Fe.stroke()}}requestAnimationFrame(Oa);let za=null,ua=null,Ca=n=>h.querySelectorAll("[data-grabarme]").forEach(g=>Ta(g,n));function Ba(){if(za||m!=="\
lista")return;if(ua){ua.pause(),ua=null,ca();return}if(!Ee||!window.MediaRecorder)return;let n=MediaRecorder.isTypeSupported(pt)?pt:"",g=new MediaRecorder(_e.stream,n?{mimeType:n}:{}),E=[];za=g;let Y=6,he=()=>{Ca(Y?"Habl\
a ahora… "+Y:"Un momento…"),ma("Grabando tu prueba. Solo la oyes tú.","bien"),Y-- >0?setTimeout(he,1e3):g.stop()};g.ondataavailable=fe=>{fe.data.size&&E.push(fe.data)},g.onstop=()=>{za=null;let fe=URL.createObjectURL(
new Blob(E,{type:g.mimeType})),Ve=new Audio(fe);ua=Ve,pa.por(Ve),Ve.onended=Ve.onpause=()=>{URL.revokeObjectURL(fe),ua===Ve&&(ua=null),ca()},Ve.play().catch(()=>{ua=null,ca()}),ca()},g.start(),he()}let wa=()=>(location.protocol===
"https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",Ra=(n,g)=>JSON.stringify({type:"hello",data:{mime:pt,user:n.u,password:n.p,audio:{channels:2,bitrate:g}}});function aa(n,g){let E=String(n&&n.reason||"");
return/auth/i.test(E)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(E)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.
test(E)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:g?"La emisora cortó la conexión"+(E?" («"+E+"»)":"")+". Vuelve a intentar\
.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let ra=()=>{let n=f("usuario").value.trim(),g=f("clave").value;return n&&g?{u:n,p:g}:null};function Ue(){let n=ra();if(!n)return lt("Escribe t\
u usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let g=f("comprobar");return g.disabled=!0,g.textContent="Comprobando…",lt(""),new Promise(E=>{let Y=!1,he=!1,fe=0,Ve=(Sa,La,Da)=>{he||(he=!0,clearTimeout(fe),
g.disabled=!1,g.textContent="Comprobar la clave",we=Sa,lt(La,Da),Sa&&fa(n),ca(),E(Sa))},Xe;try{Xe=new WebSocket(wa(),"webcast")}catch{Ve(!1,"No se pudo llegar a la emisora.","mal");return}fe=setTimeout(()=>{try{Xe.close()}catch{}
Ve(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),Xe.onopen=()=>{Y=!0,Xe.send(Ra(n,128)),setTimeout(()=>{Xe.readyState===1&&(Ve(!0,"Clave correcta. No salió nada al aire.","bien"),Xe.close(1e3))},ko)},Xe.onclose=
Sa=>{let La=aa(Sa,Y);Ve(!1,La.t,"mal")}})}function fa(n){if(T.usuario=n.u,x(),we=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:n.u,password:n.p,name:"\
Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function Ua(){if(m==="graba")return va.terminar();if(m==="lista"&&va.para()==="grabar")return va.empezar();if(m!=="lista")return qe();if(_a(""),!window.MediaRecorder||
!MediaRecorder.isTypeSupported(pt))return _a(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre\
 la cabina en Chrome.");if(je(),!f("titulo").value.trim())return _a("Ponle nombre a tu programa.","titulo");if(!ra())return _a("Falta tu clave de locutor.",f("usuario").value.trim()?"clave":"usuario");Za.sostener();let n=g=>(Za.
soltar(),_a(g));if(!Ee){if(!await V())return n("Primero hay que abrir el micrófono.");pa.abierto()}if(ua&&ua.pause(),ke&&ke.live&&ke.live.is_live&&(await Wa(),ke&&ke.live&&ke.live.is_live))return n("Ahora mismo hay algu\
ien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");Ha(P),q||y?u():Pa()}function qa(){Ha(!1),P&&Ee&&(K(),pa.cerrado())}function Pa(n=u,g="Salir así"){let E=0,Y=he=>()=>{clearInterval(E),Na(),he()};tt("Di u\
nas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",Y(()=>_a("Elige otro micrófono y habla para prob\
arlo.","cual"))],[g,Y(n)]]),E=setInterval(()=>{f("hoja").hidden?clearInterval(E):q&&Y(n)()},150)}let Xa=0;function u(){let n=y?5:3;m="conectando",ta.cerrar(),Va("mic"),ca(),window.scrollTo(0,0);let g=()=>tt("Sales al air\
e en",`<p class="cb-cuenta" id="cb-cuenta">${n+1}</p><p>${y?"<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(y?[[
"Abrir mi micrófono",()=>{P=!1,Ha(!1),g()}]]:[]).concat([["Todavía no",()=>{clearTimeout(Xa),Za.soltar(),m="lista",qa(),Na(),ca()}]]));g();let E=()=>{let Y=f("cuenta");if(Y&&(Y.textContent=n),n-- >0){Xa=setTimeout(E,1e3);
return}ht=f("mic"),Na(),ze=ra(),H=0,W=0,Ae=0,Ne=0,oe=!1,w()};E()}function w(){clearTimeout(Re),Re=0;let n=Number(T.kbps)||128,g={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};G=g,ca();try{g.ws=new WebSocket(wa(),"webcast")}catch{
return ie(g,null)}let E=setTimeout(()=>{if(!g.abierto){try{g.ws.close()}catch{}ie(g,null)}},12e3);g.ws.onopen=()=>{if(clearTimeout(E),g.abierto=!0,G!==g){g.ws.close(1e3);return}g.ws.send(Ra(ze,n)),g.rec=new MediaRecorder(
_e.stream,{mimeType:pt,audioBitsPerSecond:n*1e3}),g.rec.ondataavailable=Y=>{Y.data.size&&g.ws.readyState===1&&g.ws.send(Y.data)},g.rec.start(1e3),setTimeout(()=>{G===g&&g.ws.readyState===1&&z(g)},ko)},g.ws.onclose=Y=>{clearTimeout(
E),ie(g,Y)}}function z(n){n.seguro=!0;let g=m==="volviendo";if(m="aire",Ae=0,H||(H=Date.now()),fa(ze),lt(""),me(),!g){Qa(),$e(),T.emisiones=[{en:Date.now(),t:T.titulo,h:T.habla}].concat(T.emisiones||[]).slice(0,80),x();try{
history.pushState({afCabina:1},"")}catch{}}It(),ta.alDia(),ca(),setTimeout(Wa,4e3),na.son.alistarFondo()}function ie(n,g){if(n.fin)return;if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}if(G!==n||(G=null,
Z))return;let E=aa(g,n.abierto);if(!H||E.clave){Qe(!!H?E.t:""),E.clave&&(we=!1,lt(E.t,"mal")),_a(E.t,E.clave?"clave":"");return}if(_&&(_.cayo=!0),m="volviendo",oe=!1,Ae||(Ae=Date.now(),W=0),Date.now()-Ae>hr&&!_){Qe("Se p\
erdió la conexión y no se pudo volver.");return}Re=setTimeout(w,Ao[Math.min(W++,Ao.length-1)]),ca()}window.addEventListener("online",()=>{m==="volviendo"&&!G&&!Z&&(clearTimeout(Re),w())});function Le(){clearTimeout(Re),
Re=0;let n=G;if(G=null,Z=!0,Ae=0,m="volviendo",oe=!1,n){if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}try{n.ws.close(1e3)}catch{}}ca()}function pe(){Z=!1,W=0,Ha(!0),w()}function qe(){if(m==="conecta\
ndo"){Qe("");return}tt("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Na],["Sí, terminar",()=>{Na(),S(R,0,.25),setTimeout(()=>{Qe("fin"),S(R,1)},900)},"fuerte"]])}function Qe(n){
clearTimeout(Re),clearTimeout(Xa),Re=0;let g=H?(Date.now()-H)/1e3:0,E=G;if(G=null,ze=null,g&&T.emisiones&&T.emisiones[0]&&(T.emisiones[0].fin=Date.now(),x()),E){if(E.fin=!0,E.rec&&E.rec.state!=="inactive")try{E.rec.stop()}catch{}
try{E.ws.close(1e3)}catch{}}Z=!1,Za.soltar(),m="lista",H=0,g&&(P=!1),qa(),g&&(ta.callar(),na.acabo()),xe&&(xe.release().catch(()=>{}),xe=null);let Y=At();try{history.state&&history.state.afCabina&&history.back()}catch{}ca(),
Wa(),g&&Y.then(he=>{be=he,tt(n==="fin"?"Programa terminado":"Se cortó el programa",`<p>${n==="fin"?"Gracias por servir. La radio ya sigue con su programación.":n}${g>15?" Lo que salió al aire queda guardado en «Mis pro\
gramas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Co(g)}</dd>${Ne?`<dt>Máximo de oyentes</dt><dd>${Ne}</dd>`:""}${he?`<dt>Tu copia</dt><dd>${gr(he.peso)}</dd>`:""}</dl>`,(he?[["Descargar la copia",()=>{let fe=document.
createElement("a");fe.href=he.url,fe.download=he.nombre,document.body.appendChild(fe),fe.click(),fe.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{Na(),st.abrir()}],["Listo",Na,"fuerte"]]))})}let oa=null,ha="",
Ma=0,Ea=n=>{ha=n.title+"|"+n.artist,Ma=0,G&&G.ws&&G.ws.readyState===1&&G.ws.send(JSON.stringify({type:"metadata",data:n}))};function me(){let n=f("titulo").value.trim(),g=f("habla").value.trim();T.titulo=n,T.habla=g,x(),
oa={title:n||"En vivo",artist:g||e.station},Ea(oa)}function Me(){if(m!=="aire"||!oa)return;let n=T.anuncia!==!1&&y&&ta.cancion(),g=n?{title:n.t,artist:n.f?e.station:n.a||e.station}:oa;g.title+"|"+g.artist===ha?Ma=0:Ma?Date.
now()-Ma>1400&&Ea(g):Ma=Date.now()}function $e(){let n=f("titulo").value.trim(),g=f("habla").value.trim();n&&(T.recientes=[{t:n,h:g}].concat((T.recientes||[]).filter(E=>E.t!==n)).slice(0,5),x(),Aa())}function Aa(){let n=f(
"recientes"),g=(T.recientes||[]).filter(E=>E.t!==f("titulo").value.trim());n.textContent="",n.hidden=!g.length||m!=="lista",g.forEach(E=>{let Y=document.createElement("button");Y.type="button",Y.textContent=E.t,Y.onclick=
()=>{f("titulo").value=E.t,f("habla").value=E.h||"",T.titulo=E.t,T.habla=E.h||"",x(),Aa()},n.appendChild(Y)})}let et=null;function Qa(){if(T.copia)try{let n=new MediaRecorder(_e.stream,{mimeType:pt,audioBitsPerSecond:128e3}),
g=[];n.ondataavailable=E=>{E.data.size&&g.push(E.data)},n.start(5e3),et={r:n,partes:g,t:f("titulo").value.trim(),d:new Date}}catch{et=null}}function At(){let n=et;return et=null,n?(be&&(URL.revokeObjectURL(be.url),be=null),
new Promise(g=>{let E=()=>{let Y=new Blob(n.partes,{type:"audio/webm"}),he=n.d,fe=Ve=>String(Ve).padStart(2,"0");g(Y.size?{url:URL.createObjectURL(Y),peso:Y.size,nombre:(n.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+
" "+he.getFullYear()+"-"+fe(he.getMonth()+1)+"-"+fe(he.getDate())+" "+fe(he.getHours())+"."+fe(he.getMinutes())+".webm"}:null)};if(n.r.state==="inactive")E();else{n.r.onstop=E;try{n.r.stop()}catch{E()}}})):Promise.resolve(
null)}let it=0,Ya=0;function Wa(){return clearTimeout(it),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(n=>n.ok?n.json():Promise.reject()).then(n=>{ke=n,Ya=Date.now();let g=n.listeners&&n.listeners.current||
0,E=!!(n.live&&n.live.is_live);m==="aire"&&(Ne=Math.max(Ne,g),E&&(oe=!0)),f("oyentes").innerHTML=Je.gente+" "+g+(g===1?" oyente":" oyentes"),f("oyentes").hidden=!1,kt()}).catch(()=>{ke=null,kt()}).then(()=>{it=setTimeout(
Wa,m==="aire"&&!oe?4e3:12e3)})}function kt(){let n=ke&&ke.now_playing&&ke.now_playing.song,g=f("suena");if(m==="graba")g.textContent="La radio sigue con lo suyo: esto no sale al aire.";else if(m==="aire")g.textContent=oe?
p?"Estás en toda la radio. Si sales de aquí, tu música sigue.":"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(m==="volviendo")g.textContent=Z?"Suena la pr\
ogramación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(m==="conectando")g.textContent="Entrando a la emisora…";else if(!ke)g.textContent=navigator.onLine===!1?"Este equipo\
 está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(ke.live&&ke.live.is_live)g.textContent="Ahora mismo hay alguien al aire: "+(L(n&&n.title)||"programa en vivo");else{let E=Math.round((ke.now_playing&&
ke.now_playing.remaining||0)-(Date.now()-Ya)/1e3);Ta(g,"En la radio suena "+(L(n&&n.title)||"la programación")+(E>0?" · le quedan "+Math.floor(E/60)+":"+String(E%60).padStart(2,"0"):""))}}async function It(){try{navigator.
wakeLock&&m!=="lista"&&!xe&&(xe=await navigator.wakeLock.request("screen"),xe.addEventListener("release",()=>{xe=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(m==="graba"&&va[document.hidden?"sale":
"vuelve"](),document.hidden){(m==="aire"||m==="volviendo")&&ae&&(_={en:Date.now(),reloj:ae.currentTime,cayo:!1},Za.sale());return}let n=_;_=null,It(),ae&&ae.state!=="running"&&ae.resume().catch(()=>{}),m==="lista"?Wa():n&&
Do(n)});let zo=n=>n<60?Math.round(n)+" segundos":Math.floor(n/60)+" min "+Math.round(n%60)+" s";function Do(n){let g=(Date.now()-n.en)/1e3,E=Za.vuelve()||{canciones:[],nada:0},Y=g-(ae.currentTime-n.reloj),he=E.canciones,
fe="la radio siguió con su programación.";if(Ee&&!y&&setTimeout(()=>{m!=="lista"&&Ee&&!document.hidden&&Date.now()-ve>1200&&V(!0)},1300),E.cedida){bt("Volviste al aire"+(na.son.fondo()?" con un fondo suave":"")+". Mien\
tras no estabas, "+fe+" Abre tu micrófono para hablar.",!0);return}if(n.cayo){bt((m==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+fe,!0);return}if(Y>7){bt("Sigues\
 al aire. Tu teléfono detuvo la Cabina "+zo(Y)+" y en ese rato "+fe,!0);return}g<3||!p&&!he.length&&!E.fondo&&!n.cerro||bt("Sigues al aire. "+(he.length?"Mientras no estabas siguió tu música: «"+he[he.length-1]+"».":
E.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":"Nada se cortó.")+(y?" Tu micrófono está cerrado.":""),!0)}window.addEventListener("beforeunload",n=>{(m==="aire"||m==="volviendo"||m==="graba"||
va.subiendo())&&(n.preventDefault(),n.returnValue="")}),window.addEventListener("popstate",()=>{if(!(ta.atras()||yn.atras())&&(m==="aire"||m==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}qe()}});let yn=uo(),
Bt=n=>document.documentElement.classList.toggle("cb-tapado",n||!f("hoja").hidden||ta.abierta()||va.abierta()||st.abierta()),ta=$n({$:f,I:Je,CFG:e,O:T,recordar:x,motor:je,limpiarTitulo:L,movil:p,tapar:Bt,ver:n=>Va(n),alAire:()=>m!==
"lista",hablaLuego:()=>I&&Ft(),sinFonos:()=>m!=="lista"&&!!Ee&&!y&&!pa.oye(),sinMusica:()=>Io(),empieza:()=>na.son.pararFondo()}),wn=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},pa=oo({$:f,O:T,recordar:x,motor:je,
suave:S,hoja:tt,cerrarHoja:Na,abrirMic:V,avisar:n=>k(n,!0),pintar:()=>ca(),yo:()=>({fase:m,mudo:y,flujo:Ee,crudo:ne,senal:ve,mics:s,ocupado:!!za||Ze||He})}),na=ao({$:f,O:T,recordar:x,motor:je,movil:p,mesa:()=>ta,pintar:()=>ca(),
yo:()=>({aire:m!=="lista",graba:m==="graba",abierto:!!Ee,oye:pa.oye()})}),Za=ro({movil:p,foto:e.logo,mirar:()=>ge(Date.now()),mesa:()=>ta,son:()=>na.son,sinPrueba:()=>na.dejarPrueba(),ceder:Le,retomar:pe,yo:()=>({aire:m===
"aire"||m==="volviendo",mudo:y,voz:!!Ee&&!y&&ae.state==="running"&&Date.now()-ve<(document.hidden?400:700),suena:!!ta.cancion()||!!ta.separador()||na.son.suenan()>0,cancion:ta.cancion()})}),Po=window.AF_WEB||e.webOrigin,
at=co({$:f,web:Po,ver:n=>Va(n),seVe:n=>(window.innerWidth<900?h.dataset.vista:n==="guion"?h.dataset.centro:h.dataset.derecha)===n,sinLeer:_o,pantalla:n=>{h.dataset.pantalla=String(n),Ct()},yo:()=>{let n=ta.cancion(),g=ta.
queda();return{alAire:m==="aire"||m==="volviendo",desde:H||null,microfono:Ee?y?"cerrado":"abierto":"apagado",cancion:n?n.t:null,quedan:n&&g?Math.round(g):null}}});function _o(n){Ut=n,h.querySelectorAll(".cb-cuantos").forEach(
g=>{g.hidden=!n,Ta(g,n>99?"99+":String(n))}),f("ver-mens").setAttribute("aria-label",n?"Mensajes, "+n+" sin leer":"Mensajes"),Mn()}let Ut=0,En={$:f,I:Je,CFG:e,O:T,recordar:x,motor:je,movil:p,limpiarTitulo:L,hoja:tt,cerrarHoja:Na,
tapar:Bt,atras:yn,faltar:n=>_a(n),contarle:(n,g)=>bt(n,!!g),pintar:()=>ca(),mesa:()=>ta,efectos:()=>na,audifonos:pa,casa:()=>j},st=Rn(Object.assign({grabadora:()=>va,zona:()=>ke&&ke.station&&ke.station.timezone||"America\
/Chicago",aire:()=>m!=="lista"&&m!=="graba",grabar:()=>{Va("mic"),va.elegir("grabar"),window.scrollTo(0,0)}},En)),va=Mo(Object.assign({programas:()=>st,abrirMic:n=>V(n),voz:n=>Ha(n),despierta:()=>It(),esperarVoz:n=>Pa(n,
"Grabar así"),nodo:()=>ue,chorro:()=>_e.stream,yo:()=>({aire:m==="aire"||m==="volviendo",mudo:y,callado:P,flujo:Ee,oida:q,conSenal:ve}),fase:n=>{m=n,A=0,n==="graba"&&Va("mic")},suelta:()=>{P=!1,qa(),xe&&(xe.release().catch(
()=>{}),xe=null)}},En)),Ta=(n,g)=>{n.textContent!==g&&(n.textContent=g)};function ma(n,g){let E=f("dice");Ta(E,n),E.dataset.tono=g||""}function lt(n,g){let E=f("entrada-dice");E.hidden=!n,Ta(E,n),E.dataset.tono=g||""}let Ro={
mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},Tn={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},Vt="efectos";function Va(n){n==="sonidos"?n=Vt:Tn[n]==="sonidos"&&(Vt=
n);let g=Tn[n]||n;n==="guion"||n==="musica"?mt("centro",n):(n==="mensajes"||g==="sonidos")&&mt("derecha",n==="mensajes"?n:"sonidos"),h.dataset.vista!==n&&(h.dataset.vista=n,h.querySelectorAll("[data-ver]").forEach(E=>{E.
dataset.ver===g?E.setAttribute("aria-current","page"):E.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),h.querySelectorAll(".cb-lados button").forEach(E=>E.setAttribute("aria-pressed",String(
E.dataset.lado===Vt))),n==="separadores"&&ta.precargar(),n==="efectos"&&(je(),na.son.preparar()),Ht()}function mt(n,g){h.dataset[n]=g,h.querySelectorAll("[data-"+n+"]").forEach(E=>{E!==h&&E.setAttribute("aria-pressed",String(
E.dataset[n]===g))}),Ht()}let Ht=()=>{at.mostrar(window.innerWidth<900?[h.dataset.vista]:[h.dataset.centro,h.dataset.derecha]),Ct()};function Ct(){let n=window.visualViewport,g=window.innerHeight,E=window.innerWidth<900&&
!!n&&n.scale<1.1&&g-n.height>130&&["guion","mensajes"].includes(h.dataset.vista);h.dataset.teclado=String(E);let Y=E?n.offsetTop:h.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,he=E?g-n.offsetTop-
n.height:g-h.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;h.style.setProperty("--arriba",Math.round(h.dataset.pantalla==="true"&&!E?0:Y)+"px"),h.style.setProperty("--abajo",Math.round(Math.max(0,he))+
"px")}function _a(n,g){let E=f("falta");if(E.hidden=!n,E.dataset.bien="false",Ta(E,n),g){Va(Ro[g]);let Y=f(g);Y.scrollIntoView({block:"center",behavior:la?"auto":"smooth"}),setTimeout(()=>Y.focus({preventScroll:!0}),la?0:
350)}}let Sn=0;function bt(n,g){_a(n),f("falta").dataset.bien=String(g),clearTimeout(Sn),Sn=setTimeout(()=>{f("falta").textContent===n&&_a("")},g?8e3:25e3)}let ht=null;function tt(n,g,E){f("hoja").hidden&&(ht=document.activeElement),
f("hoja-t").textContent=n,f("hoja-c").innerHTML=g;let Y=f("hoja-b");Y.textContent="",(E||[["Entendido",Na,"fuerte"]]).forEach(([he,fe,Ve])=>{let Xe=document.createElement("button");Xe.type="button",Xe.textContent=he,Xe.className=
Ve==="fuerte"?"cb-fuerte":"cb-suave",Xe.onclick=fe,Y.appendChild(Xe)}),f("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),Y.lastChild.focus({preventScroll:!0})}function Na(){f("hoja").hidden=!0,Bt(!1),
ht&&ht.focus&&ht.focus({preventScroll:!0})}function ca(){let n=m==="aire",g=n||m==="volviendo",E=m==="graba",Y=E&&va.enPausa(),he=va.para()==="grabar";h.dataset.fase=m,h.dataset.pausa=String(Y),f("para").hidden=m!=="list\
a",h.dataset.mic=Ee?y?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",g),Ta(f("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:Y?"En pau\
sa":"Grabando"}[m]),f("reloj").hidden=!g&&!E;let fe=f("mic");fe.querySelector(".cb-i").innerHTML=(Ee?y:P)?Je.micno:Je.mic;let Ve=Ze?"Abriendo…":Ee?g||E?y?"Hablar":"Silenciar":"Cerrar":P||E?"Abrir micrófono":"Probar mi\
crófono";Ta(fe.querySelector("b"),Ve),f("prueba").hidden=!Ee||m!=="lista"||he,f("listos").hidden=m!=="lista"||he,Ta(f("m-donde"),g?"Sale al aire":E?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),f("m-donde").
classList.toggle("cb-sale",g||E),za||Ca(ua?"Parar la prueba":"Grabar 6 segundos y oírme");let Xe=f("aire");Xe.classList.toggle("cb-fin",m!=="lista"),Ta(Xe.querySelector("b"),m==="lista"?he?"Empezar a grabar":"Salir al a\
ire":m==="conectando"?"Cancelar":"Terminar"),Ta(Xe.querySelector("small"),m==="lista"?he?"No sale al aire":"Te escucharán en toda la radio":m==="conectando"?"Todavía no te oyen":E?"Para oírla y guardarla":"La radio si\
gue con su programación"),f("cambiar").hidden=!n,f("p-entrada").hidden=g,f("entrada-bien").hidden=!we,["kbps","copia"].forEach(Da=>{f(Da).disabled=g}),h.querySelectorAll("[data-modo]").forEach(Da=>Da.setAttribute("aria-\
pressed",String(Da.dataset.modo===T.modo))),Aa(),kt(),pa.pintar(),na.pintar(),vt(),Mn();let Sa=f("titulo").value.trim(),La=f("habla").value.trim();Ta(f("a-prog"),Sa?[Sa,La].filter(Boolean).join(" · "):"Nombre, quién hab\
la y tu clave"),at.estado()}let Mn=()=>{let n=(Ut?"("+Ut+") ":"")+(m==="aire"||m==="volviendo"?"● AL AIRE · Cabina":m==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==n&&(document.
title=n)};function vt(){let n=Oo(),g=n!=null&&n<=10;if(g){if(N||(N=Date.now(),wn([60,80,60])),n<=3.6&&Bo(n),se&&Date.now()>=se){An();return}}else N&&(N=0,kn());h.querySelectorAll("[data-abre]").forEach(ba=>{ba.hidden=!g,
g&&Ta(ba.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(n)))});let E=m==="graba",Y=m==="aire"||m==="volviendo"||E,he=ta.queda(),fe=y&&(he>0||!!ta.cancion());h.querySelectorAll("[data-llave]").forEach(ba=>{ba.
hidden=!Y;let Fa=String(y);ba.dataset.cerrado!==Fa&&(ba.dataset.cerrado=Fa,ba.firstChild.innerHTML=y?Je.micno:Je.mic),Ta(ba.querySelector("b"),y?"Micrófono cerrado":E?"Tu voz se graba":"Te oyen"),Ta(ba.querySelector("sm\
all"),y?"Toca para hablar":"Toca para silenciar tu voz")});let Ve=f("alfin"),Xe=f("voz-on"),Sa=na.activa();if(Xe.hidden=Sa==="natural"||Sa==="locutor",Ve.hidden=!Y||!y||g||!(fe||I),Ve.setAttribute("aria-pressed",String(I)),
Ta(Ve,(I?"Hablas al terminar":"Hablar al terminar")+(Xe.hidden?" la canción":"")+(I&&he?" · "+Math.floor(he/60)+":"+String(Math.floor(he%60)).padStart(2,"0"):"")),!Xe.hidden){let ba=na.nombre(),Fa=/^voz/i.test(ba)?ba:"\
Voz: "+ba;Xe.dataset.t!==Fa&&(Xe.dataset.t=Fa,Xe.innerHTML=Fa+Je.quitar,Xe.setAttribute("aria-label",Fa+". Quitar el efecto"))}let La=f("son-on"),Da=na.son.fondo();if(La.hidden=!Da&&!na.son.largo(),!La.hidden){let ba=Da?
"Fondo: "+Da.n:"Parar sonidos";La.dataset.t!==ba&&(La.dataset.t=ba,La.innerHTML=ba+Je.quitar,La.setAttribute("aria-label",Da?ba+". Quitar":ba))}f("chips").hidden=Ve.hidden&&Xe.hidden&&La.hidden,h.dataset.extra=String(Math.
min(2,(g?2:+!f("chips").hidden)+ +!f("mini").hidden))}setInterval(()=>{vt(),at.estado();let n=new Date;if(Ta(f("hora"),(n.getHours()%12||12)+":"+String(n.getMinutes()).padStart(2,"0")+(n.getHours()<12?" a. m.":" p. m.")),
Me(),m==="lista"&&(kt(),No()),H||m==="graba"){let Y=Co(H?(Date.now()-H)/1e3:va.dura());Ta(f("reloj"),Y),Ta(f("vivito"),Y),H||va.pintar()}let g=f("senal"),E=G&&G.ws?G.ws.bufferedAmount:0;if(g.hidden=m!=="aire",m==="aire"){
let Y=E>T.kbps*125*4;Ta(g,Y?"Internet lento: puede cortarse":"Conexión buena"),g.dataset.tono=Y?"mal":"bien"}},500);function No(){let n=!!f("clave").value;try{n=n||f("clave").matches(":-webkit-autofill")}catch{}let g={mic:!!Ee&&
q||P,titulo:!!f("titulo").value.trim(),clave:we||n&&!!f("usuario").value.trim()};h.querySelectorAll("[data-ir]").forEach(E=>{let Y=String(g[E.dataset.ir]);E.dataset.si!==Y&&(E.dataset.si=Y,E.setAttribute("aria-label",E.textContent+
(g[E.dataset.ir]?": listo":": falta")))})}function Ha(n){I=!1,se=N=0,kn(),y=n,ae&&S(Ie,n?0:1,.012),A=0,ta.alDia(),ca()}let Ft=()=>!document.hidden||pa.oye(),Oo=()=>{if(!I||!y||!Ft())return null;if(se)return Math.max(0,(se-
Date.now())/1e3);let n=ta.queda();return n>0?n:null};function An(){Ha(!1),k("Tu micrófono está abierto: ya te oyen.",!0),wn([220])}function Io(){if(I){if(!Ft()){I=!1,_&&(_.cerro=!0),vt();return}N&&Date.now()-N>3500?An():
(se=Date.now()+5e3,N=N||Date.now(),vt())}}function kn(){if(B){try{B.disconnect()}catch{}B=null}}function Bo(n){B||!j||!pa.oye()||(B=ae.createGain(),B.gain.value=.14,B.connect(j),[3,2,1].forEach(g=>{let E=ae.currentTime+n-
g;if(E<ae.currentTime)return;let Y=ae.createOscillator(),he=ae.createGain();Y.frequency.value=g>1?880:1320,he.gain.setValueAtTime(0,E),he.gain.linearRampToValueAtTime(1,E+.01),he.gain.exponentialRampToValueAtTime(.001,E+
.16),Y.connect(he),he.connect(B),Y.start(E),Y.stop(E+.18)}))}h.querySelectorAll("[data-abre-ya]").forEach(n=>{n.onclick=()=>Ha(!1)}),h.querySelectorAll("[data-abre-no]").forEach(n=>{n.onclick=()=>{Ha(!0),k("Tu micrófono \
sigue cerrado. Ábrelo cuando quieras.",!0)}});let $t=()=>{Ee?Ha(!y):f("mic").click()};if(h.querySelectorAll("[data-llave]").forEach(n=>{n.onclick=$t}),f("alfin").onclick=()=>{I=!I,ta.alDia(),vt()},f("voz-on").onclick=()=>na.
quitar(),f("son-on").onclick=()=>{na.son.largo()&&!na.son.fondo()?na.son.pararTodo():na.son.pararFondo()},f("e-probar").onclick=()=>Ba(),f("mic").onclick=async()=>{if(!Ee){await V()&&(P=!1,m==="graba"&&Ha(!1),ca(),ma("Ha\
bla para probar: el fuego se mueve con tu voz.","bien"),pa.abierto());return}if(m==="lista"){K(),pa.cerrado(),P=!0,ma("Micrófono cerrado: si sales así, no te oyen."),ca();return}$t()},f("aire").onclick=Ua,f("grabarme").
onclick=Ba,f("entrada").addEventListener("submit",n=>{n.preventDefault(),Ue()}),f("ver").onclick=n=>{let g=f("clave"),E=g.type==="password";g.type=E?"text":"password",n.currentTarget.setAttribute("aria-pressed",String(E)),
n.currentTarget.setAttribute("aria-label",E?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(n=>f(n).addEventListener("input",()=>{we=!1,f("entrada-bien").hidden=!0,lt(n==="usuario"&&/@/.test(f("usuari\
o").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),_a("")})),f("titulo").addEventListener("input",()=>{T.titulo=f("titulo").value,x(),_a(""),Aa()}),f("habla").addEventListener("input",()=>{T.
habla=f("habla").value,x()}),f("cambiar").onclick=()=>{me(),$e(),T.emisiones&&T.emisiones[0]&&(Object.assign(T.emisiones[0],{t:T.titulo,h:T.habla}),x());let n=f("cambiar");n.textContent="Cambiado",setTimeout(()=>{n.textContent=
"Cambiar lo que ven los oyentes"},1800)},f("cual").onchange=n=>{J=n.target.value,Q=0,ea=ye.has(n.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),Ee&&V()},h.querySelectorAll(
"[data-modo]").forEach(n=>{n.onclick=()=>{T.modo=n.dataset.modo,x(),r(),ca(),Ee&&V()}}),f("vol").oninput=n=>{T.vol=Number(n.target.value),x(),ae&&S(Ce,T.vol/100)},f("kbps").onchange=n=>{T.kbps=Number(n.target.value),x()},
f("copia").onchange=n=>{T.copia=n.target.checked,x()},f("anuncia").onchange=n=>{T.anuncia=n.target.checked,x()},h.querySelectorAll("[data-ver]").forEach(n=>{n.onclick=()=>Va(n.dataset.ver)}),h.querySelectorAll(".cb-lados\
 button").forEach(n=>{n.onclick=()=>Va(n.dataset.lado)}),["centro","derecha"].forEach(n=>h.querySelectorAll(".cb-pest [data-"+n+"]").forEach(g=>{g.onclick=()=>mt(n,g.dataset[n])})),h.querySelector(".cb-alto a").addEventListener(
"click",n=>{window.innerWidth<900&&h.dataset.vista==="programa"&&(n.preventDefault(),Va("mic"))}),window.ResizeObserver){let n=new ResizeObserver(Ct);n.observe(h.querySelector(".cb-barra")),n.observe(h.querySelector(".cb\
-alto"))}window.addEventListener("resize",Ht),window.visualViewport&&["resize","scroll"].forEach(n=>window.visualViewport.addEventListener(n,Ct)),h.querySelectorAll("[data-ir]").forEach(n=>{n.onclick=()=>{n.dataset.ir===
"mic"?(Va("mic"),Ee||f("mic").click()):_a("",n.dataset.ir)}}),h.addEventListener("click",n=>{let g=n.target.closest("[data-hoja]");if(g){let[E,Y]=wr(e)[g.dataset.hoja];tt(E,Y)}else n.target.id==="cb-hoja"&&m!=="conectand\
o"&&Na()}),document.addEventListener("keydown",n=>{if(n.key==="Escape"&&!f("hoja").hidden&&m!=="conectando"){Na();return}if(f("hoja").hidden&&(va.tecla(n)||st.tecla(n))||va.abierta()||st.abierta())return;let g=/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&document.activeElement.type!=="range",E=!n.ctrlKey&&!n.metaKey&&!n.altKey&&!g&&f("hoja").hidden;if((n.key==="m"||n.key==="M")&&E&&!n.repeat&&Ee&&m!=="lista"){$t();return}if((n.key===
"p"||n.key==="P")&&E&&!n.repeat&&m==="graba"){va.alternar();return}if((n.key==="e"||n.key==="E")&&E&&Ee){na.tecla(!0);return}if(n.shiftKey&&E&&!n.repeat&&!ta.abierta()&&/^Digit[1-9]$/.test(n.code)){n.preventDefault(),na.
son.favorito(Number(n.code.slice(5))-1);return}!n.ctrlKey&&!n.metaKey&&!n.altKey&&f("hoja").hidden&&(ta.abierta()||!g)&&ta.tecla(n)||ta.abierta()||(n.key==="o"||n.key==="O")&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&f("hoja").hidden&&pa.alternar()}),document.addEventListener("keyup",n=>{(n.key==="e"||n.key==="E")&&na.tecla(!1)}),window.addEventListener("blur",()=>na.tecla(!1)),t(),f("titulo").value=
T.titulo||"",f("habla").value=T.habla||"",f("vol").value=T.vol,f("kbps").value=String(T.kbps),f("copia").checked=T.copia!==!1,f("anuncia").checked=T.anuncia!==!1,T.usuario&&(f("usuario").value=T.usuario,f("usuario").autocomplete=
"username",f("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&ma("Estás en la dirección antigua. Mejor abre la cabina\
 en "+e.officialHost+".","ojo"),mt("centro","musica"),mt("derecha","sonidos"),ca(),Wa(),setTimeout(()=>at.abrir("mensajes"),1200),window.__afCabina={fase:()=>m,mudo:()=>y,confirmada:()=>oe,nivel:()=>ee,sale:()=>ga,mesa:()=>ta.
_(),efectos:()=>na._(),parar:()=>na.son.pararTodo(.1),audifonos:()=>pa._(),ausencia:()=>Za._(),marcos:()=>at._(),grabadora:()=>va._(),programas:()=>st._(),opciones:()=>Object.assign({},T)}}var vn="af:escribenos",gn="af:escribenos:mas";var xo=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],Er="Escribe tu respuesta",Tr={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},jo='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',Sr='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',Mr='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',Ar='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',kr=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${Ar}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${xo.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${jo}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${Mr}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function qo(e){let a=document.documentElement,l={},L=q=>{try{return localStorage.getItem(q)||l[q]||""}catch{return l[q]||""}},p=(q,ne)=>{l[q]=ne;try{ne?localStorage.setItem(q,ne):localStorage.removeItem(q)}catch{}},
D=L(vn),C={};try{C=JSON.parse(L(gn)||"{}")||{}}catch{}let d=q=>{Object.assign(C,q),p(gn,JSON.stringify(C))},h=null,f=!1,T="saludo",x={},m=new Map,Z=0,P=new Set,I=0,se=!1,N=!1,B=600,j=!0,_={},y=!1,H=null,W=q=>h.querySelector(
q),Ae=()=>window.innerWidth<760;function Re(q,ne,J){let Te=new AbortController,ve=setTimeout(()=>Te.abort(),15e3),He={};return D&&(He["X-Conversacion"]=D),ne&&(He["Content-Type"]="application/json"),fetch(e.api+(J||""),{
method:q,mode:"cors",credentials:"omit",cache:"no-store",headers:He,body:ne?JSON.stringify(ne):void 0,signal:Te.signal}).then(ea=>(ea.status===204?Promise.resolve({}):ea.json().catch(()=>({}))).then(Ge=>{if(!ea.ok){let Q=new Error(
Ge.message||"No se pudo. Prueba otra vez en un momento.");throw Q.suyo=!0,Q}return Ge})).finally(()=>clearTimeout(ve))}let Ne=()=>{let q=0;return m.forEach(ne=>{q=Math.max(q,ne.id)}),q},oe=()=>{let q=0;return m.forEach(ne=>{
!ne.mio&&ne.id>(C.visto||0)&&q++}),q};function G(q,ne){ne&&(m=new Map);let J=oe();if((q.mensajes||[]).forEach(Te=>m.set(Te.id,Te)),Z=q.vistoHasta||0,P=new Set(q.atendidos||[]),q.maximo&&(B=q.maximo),j=q.abierto!==!1,h){W(
".af-c-saludo").textContent=q.saludo||"";let Te=W(".af-c-preg"),ve=Te.hidden?"":Te.querySelector("span").textContent;Te.hidden=!q.pregunta||!j,Te.querySelector("span").textContent=q.pregunta||"",!q.pregunta&&T==="opinion"&&
Ce("saludo"),q.pregunta&&q.pregunta!==ve&&f&&ae(),!C.nombre&&q.nombre&&d({nombre:q.nombre,lugar:q.lugar||""}),R()}oe()>J&&!f&&e.aviso("Te contestaron en la radio"),ue()}function ze(q){if(clearTimeout(I),se||document.hidden)
return we();se=!0;let ne=Ne();Re("GET",null,!q&&ne?"?desde="+ne:"").then(J=>{G(J,q),f&&xe("")},J=>{f&&q&&!m.size&&xe(navigator.onLine===!1?"Este equipo está sin internet.":J.suyo?J.message:"No se pudo abrir la conversac\
ión. Seguimos intentando.")}).then(()=>{se=!1,we()})}function we(){if(clearTimeout(I),document.hidden)return;let q=f?6e3:D&&Date.now()-(C.escribio||0)<108e5?3e4:0;q&&(I=setTimeout(ze,q))}let ke=q=>{let ne=new Date(q),J=ne.
toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return ne.toDateString()===new Date().toDateString()?J:ne.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+J},xe=q=>{let ne=W(".af-c-mal");ne.hidden=
!q,ne.textContent=q||""},be=()=>{let q=W(".af-c-lista");return q.scrollHeight-q.scrollTop-q.clientHeight<60},ae=()=>{let q=W(".af-c-lista");q.scrollTop=q.scrollHeight};function R(){let q=be(),ne=W(".af-c-mens"),J=[...m.values()].
sort((ve,He)=>ve.id-He.id),Te=JSON.stringify([J.map(ve=>ve.id),Z,[...P],_]);if(W(".af-c-fuera").hidden=!J.length,W(".af-c-pie").hidden=!j,ne.dataset.huella!==Te){ne.dataset.huella=Te,ne.textContent="";for(let ve of J){let He=document.
createElement("div"),ea=document.createElement("p"),Ge=document.createElement("small");if(He.className="af-c-m "+(ve.mio?"mio":"suyo"),ea.textContent=ve.texto,Ge.textContent=ve.mio?[Tr[ve.tipo]||"",ke(ve.cuando),P.has(ve.
id)?"Atendido":ve.id<=Z?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+ke(ve.cuando),He.append(ea,Ge),ne.append(He),_[ve.id]){let Q=document.createElement("p");Q.className="af-c-urge",/988/.test(_[ve.id])?
Q.innerHTML=jo:Q.textContent=_[ve.id],ne.append(Q)}}q&&ae()}}function ue(){let q=document.getElementById("af-escribe"),ne=f?0:oe();if(!q)return;q.classList.toggle("af-nuevo",!!ne);let J=q.querySelector("small"),Te=ne?"Te\
 contestaron. Toca para leer":"Saluda o pide oración";J.textContent!==Te&&(J.textContent=Te)}function _e(){let q=document.getElementById("af-envivo"),ne=a.classList.contains("af-envivo")&&q&&!q.hidden?[q.querySelector("\
b"),q.querySelector("span")].map(ve=>ve?ve.textContent.trim():"").filter(Boolean).join(" · "):"",J=ne?"En vivo: "+ne:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",Te=document.getElementById("af-c-sub");Te.
textContent!==J&&(Te.textContent=J),h.classList.toggle("af-c-suena",e.sonando())}function Ce(q){T=q,h.querySelectorAll("[data-tipo]").forEach(J=>J.setAttribute("aria-pressed",String(J.dataset.tipo===q)));let ne=xo.find(J=>J[0]===
q);W("textarea").placeholder=ne?ne[2]:Er,W(".af-c-pie > .af-c-urge").hidden=q!=="oracion",W("select").value=x[q]||(q==="oracion"?"no":"nombre"),W(".af-c-preg").classList.toggle("on",q==="opinion"),be()&&requestAnimationFrame(
ae)}function U(){let q=C.sabe&&!y;W(".af-c-quien").hidden=!!q,W(".af-c-soy").hidden=!q,W(".af-c-soy span").textContent=[C.nombre,C.lugar].filter(Boolean).join(" · ")||"Escribes sin nombre",W(".af-c-soy button").textContent=
C.nombre?"Cambiar":"Poner mi nombre",W("[name=nombre]").value=C.nombre||"",W("[name=lugar]").value=C.lugar||""}function ce(){let q=W("textarea");q.style.height="auto",q.style.height=Math.min(q.scrollHeight,132)+"px";let ne=q.
value.length,J=W(".af-c-van");J.hidden=ne<B-100,J.textContent=ne>B?"Te pasaste por "+(ne-B)+" letras.":"Te quedan "+(B-ne)+" letras.",J.classList.toggle("mucho",ne>B)}function Oe(){let q=window.visualViewport;if(!q||!f)return;
let ne=Ae()&&window.innerHeight-q.height>130&&q.scale<1.1;h.classList.toggle("af-c-teclado",ne),h.style.setProperty("--abajo",ne?Math.max(0,window.innerHeight-q.height-q.offsetTop)+"px":"0px"),h.style.setProperty("--alto",
ne?Math.round(q.height-6)+"px":""),ne&&ae()}function Ie(){let q=W("textarea"),ne=q.value.trim();if(N)return;if(!ne){xe("Escribe algo primero."),q.focus();return}if(ne.length>B)return;if(!D){let ve=crypto.getRandomValues(
new Uint8Array(32));D=btoa(String.fromCharCode(...ve)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),p(vn,D)}let J=W("[name=nombre]").value.trim(),Te=W("[name=lugar]").value.trim();N=!0,h.classList.add("af-c-ma\
nda"),xe(""),Re("POST",{texto:ne,tipo:T,nombre:J,lugar:Te,lectura:W("select").value,web:W(".af-c-web").value}).then(ve=>{ve.mensaje&&(m.set(ve.mensaje.id,Object.assign({mio:!0,tipo:T,texto:ne,cuando:new Date().toISOString()},
ve.mensaje)),ve.ayuda&&(_[ve.mensaje.id]=ve.ayuda)),q.value="",d({escribio:Date.now(),nombre:J,lugar:Te,sabe:!0}),y=!1,U(),ce(),T==="opinion"&&Ce("saludo"),R(),ae()},ve=>xe(ve.suyo?ve.message:navigator.onLine===!1?"Este \
equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{N=!1,h.classList.remove("af-c-manda"),we()})}function Pe(q){let ne=W(".af-c-fuera");if(q===
"pide"){ne.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',ae();return}let J=()=>{ne.innerHTML='<button type="butt\
on" data-borra="pide">Borrar mi conversación</button>'};if(q==="no")return J();Re("DELETE").then(()=>{D="",p(vn,""),C={},p(gn,""),m=new Map,_={},J(),U(),R(),ue(),e.aviso("Tu conversación se borró")},Te=>{J(),xe(Te.suyo?
Te.message:"No se pudo borrar. Prueba otra vez.")})}function De(){let q=document.createElement("div");q.innerHTML=kr,h=q.firstElementChild,document.body.append(h);let ne=document.createElement("div");ne.id="af-c-sombra",
ne.onclick=Ee,h.before(ne),h.addEventListener("click",J=>{let Te=J.target.closest("button");Te&&(Te.classList.contains("af-c-x")?Ee():Te.classList.contains("af-c-radio")?(e.tocar(),setTimeout(_e,300)):Te.dataset.tipo?(Ce(
Te.dataset.tipo),Ae()||W("textarea").focus()):Te.dataset.borra?Pe(Te.dataset.borra):Te.parentNode.classList.contains("af-c-preg")?(Ce("opinion"),W("textarea").focus()):Te.parentNode.classList.contains("af-c-soy")&&(y=!0,
U(),W("[name=nombre]").focus()))}),W("form").addEventListener("submit",J=>{J.preventDefault(),Ie()}),W("textarea").addEventListener("input",()=>{ce(),xe("")}),W("textarea").addEventListener("keydown",J=>{J.key==="Enter"&&
!J.shiftKey&&!J.isComposing&&!Ae()&&(J.preventDefault(),Ie())}),W("select").addEventListener("change",()=>{x[T]=W("select").value}),h.addEventListener("keydown",J=>{J.key==="Escape"&&(J.stopPropagation(),Ee())}),window.visualViewport&&
["resize","scroll"].forEach(J=>window.visualViewport.addEventListener(J,Oe)),Ce("saludo"),U()}function Be(){if(f)return;h||De(),H=document.activeElement,f=!0;let q=document.getElementById("af-toast");q&&q.classList.remove(
"show"),h.hidden=!1,a.classList.add("af-chat-abierto"),_e(),R(),ae(),ue(),Oe(),Ae()?h.querySelector(".af-c-x").focus({preventScroll:!0}):W("textarea").focus(),We(),ze(!0)}function Ee(){f&&(We(),f=!1,h.hidden=!0,a.classList.
remove("af-chat-abierto"),ue(),we(),H&&H.focus&&H.focus({preventScroll:!0}))}function We(){let q=Ne();q>(C.visto||0)&&d({visto:q})}function Ze(){if(document.getElementById("af-escribe"))return;let q=document.querySelector(
".public-page .radio-control-play-button");if(!q)return;let ne=document.createElement("button");ne.id="af-escribe",ne.type="button",ne.innerHTML=Sr+'<span><b>Escríbenos</b><small>Saluda o pide oración</small></span><i ar\
ia-hidden="true"></i>',ne.onclick=Be,q.after(ne),ue()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(I);return}(f||D&&Date.now()-(C.escribio||0)<108e5)&&ze()}),setInterval(()=>{
f&&(_e(),We())},1e3),D&&ze(!0),{poner:Ze,abrir:Be,cerrar:Ee,abierta:()=>f,ocupado:()=>f||!!(h&&W("textarea").value.trim())}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="35";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var t="";try{var i=location.ancestorOrigins;i&&i.length&&(t=i[0])}catch{}if(!t)try{t=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(t)?t:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(t){t.preventDefault(),window.__afInstallPrompt=
t;var i=document.getElementById("af-cta-install");i&&i.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),L=/[?&]afforce=1/.test(location.search),p=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);p&&document.documentElement.classList.add("af-account");var D="Vol\
vemos en un momento";p||(function(){var t=window.vueComponent;function i(v){return typeof v!="function"?v:function(k,b){try{b.locale="es_ES",b.localeShort="es",b.localeWithDashes="es-US";var $=b.componentProps&&b.componentProps.
player;$&&!$.offlineText&&($.offlineText=D)}catch{}return v.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return t},set:function(v){t=i(v)}}),t&&(window.vueComponent=
t)}catch{}})();var C=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),d=C&&/[?&]original=1/.test(location.search),h=C&&!d,f=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),T=!p&&/^(embed|history|embed-requests)$/.test(f),x=!p&&/^(podcasts?|ondemand)(\/|$)/.test(f);if(T?document.documentElement.classList.add("af-widget"):x?document.documentElement.classList.add("af-segunda"):!p&&!C&&
document.documentElement.classList.add("af-radio"),f==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(h){document.documentElement.classList.add("af-cabina");var m=function(){var t=document.
getElementById("webdj");return t&&(t.id="webdj-original",t.hidden=!0),!!t};if(!m()){var Z=new MutationObserver(function(){m()&&Z.disconnect()});Z.observe(document.documentElement,{childList:!0,subtree:!0})}}var P=(function(){
try{return window.self!==window.top}catch{return!0}})();P&&document.documentElement.classList.add("af-embedded");var I=!P&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);I&&document.documentElement.classList.add("af-standalone");var se=!1;if(P){window.addEventListener("message",function(t){if(!(t.source!==window.parent||t.origin!==e.webOrigin)){var i=t.data;i&&i.af==="web"&&i.tipo===
"hola"&&(se=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function N(t){if(!se)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:t},e.webOrigin),!0}catch{return!1}}
function B(t){try{window.open(t,"_blank","noopener")}catch{}}(function(){var t=document.querySelector('meta[name="theme-color"]');t||(t=document.createElement("meta"),t.name="theme-color",document.head.appendChild(t)),t.
content=e.themeColor,p||(document.title=C?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var j=(function(){var t,i,v,k,b=0,$=!1,ee=0,re=0,O,F,A,te,le,ge=[],Ke=0,Fe=.75,da=.75,la=12,Ye=new Float32Array(
la*3),ka=1e3/30,ga=!1,xa="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",ya=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uni\
form float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+la+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);",
" float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*\
=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+la+";i++){vec3 p=uTrail[i];vec2 d\
=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.\
44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lic\
k*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec\
3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep\
(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(\
col,alpha);","}"].join(`
`);function ja(aa,ra){var Ue=i.createShader(aa);return i.shaderSource(Ue,ra),i.compileShader(Ue),i.getShaderParameter(Ue,i.COMPILE_STATUS)?Ue:(console.warn("[af13]",i.getShaderInfoLog(Ue)),null)}function Oa(){var aa=ja(i.
VERTEX_SHADER,xa),ra=ja(i.FRAGMENT_SHADER,ya);if(!aa||!ra||(v=i.createProgram(),i.attachShader(v,aa),i.attachShader(v,ra),i.linkProgram(v),!i.getProgramParameter(v,i.LINK_STATUS)))return!1;i.useProgram(v);var Ue=i.createBuffer();
i.bindBuffer(i.ARRAY_BUFFER,Ue),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW);var fa=i.getAttribLocation(v,"p");return i.enableVertexAttribArray(fa),i.vertexAttribPointer(fa,2,i.FLOAT,
!1,0,0),O=i.getUniformLocation(v,"uTime"),F=i.getUniformLocation(v,"uTrail"),A=i.getUniformLocation(v,"uAspect"),te=i.getUniformLocation(v,"uBoost"),k=i.createTexture(),i.bindTexture(i.TEXTURE_2D,k),i.texImage2D(i.TEXTURE_2D,
0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,Ln()),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),
i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.uniform1i(i.getUniformLocation(v,"uMask"),0),i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),!0}function za(aa){if(le=aa,t=document.createElement(
"canvas"),t.id="af-firetext-canvas",i=t.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!i||!Oa())return i=null,!1;aa.appendChild(t),ua(),window.addEventListener("resize",ua,{passive:!0}),t.addEventListener(
"webglcontextlost",function(Ue){Ue.preventDefault(),ga=!0,wa(),le.classList.remove("af-arde")}),t.addEventListener("webglcontextrestored",function(){ga=!1,Oa()&&(ua(),a?Ra():document.hidden||Ba())});function ra(Ue,fa){var Ua=le.
getBoundingClientRect(),qa=(Ue-Ua.left)/Ua.width,Pa=1-(fa-Ua.top)/Ua.height;qa<-.1||qa>1.1||Pa<-.1||Pa>1.1||(ge.unshift({x:qa,y:Pa,s:1}),ge.length>la&&(ge.length=la),Ke=performance.now())}return window.addEventListener("\
pointermove",function(Ue){ra(Ue.clientX,Ue.clientY)},{passive:!0}),window.addEventListener("touchmove",function(Ue){var fa=Ue.touches[0];fa&&ra(fa.clientX,fa.clientY)},{passive:!0}),!0}function ua(){if(t){var aa=Math.min(
window.devicePixelRatio||1,l?3:2),ra=t.clientWidth||700,Ue=t.clientHeight||350;t.width=Math.round(ra*aa),t.height=Math.round(Ue*aa),i.viewport(0,0,t.width,t.height),A&&(i.useProgram(v),i.uniform1f(A,ra/Ue))}}function Ca(aa){
if($&&(L?b=setTimeout(function(){Ca(performance.now())},50):b=requestAnimationFrame(Ca),!(!L&&aa-re<ka))){re=aa,ee||(ee=aa);var ra=(aa-ee)/1e3;Fe+=(da-Fe)*.06,aa-Ke>2200&&(ge.unshift({x:.5+.38*Math.sin(ra*.5),y:.62+.18*Math.
sin(ra*.33+1.7),s:.6}),ge.length>la&&(ge.length=la));for(var Ue=0;Ue<la;Ue++){var fa=ge[Ue];fa?(fa.s*=.945,Ye[Ue*3]=fa.x,Ye[Ue*3+1]=fa.y,Ye[Ue*3+2]=fa.s):Ye[Ue*3+2]=0}i.uniform1f(O,ra),i.uniform1f(te,Fe),i.uniform3fv(F,Ye),
i.drawArrays(i.TRIANGLE_STRIP,0,4),le.classList.add("af-arde")}}function Ba(){$||!i||ga||($=!0,re=0,L?b=setTimeout(function(){Ca(performance.now())},30):b=requestAnimationFrame(Ca))}function wa(){L||($=!1,b&&(cancelAnimationFrame(
b),clearTimeout(b)),b=0)}function Ra(){!i||ga||(i.uniform1f(O,6),i.uniform1f(te,.9),Ye[0]=.5,Ye[1]=.6,Ye[2]=.9,i.uniform3fv(F,Ye),i.drawArrays(i.TRIANGLE_STRIP,0,4),le.classList.add("af-arde"))}return{mount:function(aa){
aa.setAttribute("role","img"),aa.setAttribute("aria-label","Avivando el Fuego"),aa.innerHTML=Gt("grande");var ra=!1;try{ra=za(aa)}catch{}ra&&(a?Ra():Ba())},play:function(){a||Ba()},pause:wa,setIntensity:function(aa){da=.55+
Math.max(0,Math.min(1,aa))*.75}}})(),_=(function(){var t=28,i=[],v,k=0,b=!1,$=0;function ee(O){v=document.createElement("div"),v.id="af-viz";for(var F=0;F<t;F++){var A=document.createElement("span");A.className="af-viz-b\
ar",v.appendChild(A),i.push(A)}O.appendChild(v)}function re(){if(b){var O=0;$+=.06;for(var F=0;F<t;F++){var A=.45+.4*Math.sin($+F*.5)*Math.sin($*.7+F);A=.15+Math.abs(A)*.85,i[F].style.transform="scaleY("+A.toFixed(3)+")",
O+=A}j.setIntensity(O/t||0),L?k=setTimeout(re,90):k=requestAnimationFrame(re)}}return{mount:function(O){ee(O)},play:function(){b||(b=!0,re())},pause:function(){L||(b=!1,k&&(cancelAnimationFrame(k),clearTimeout(k)),k=0)}}})();
function y(t){var i=document.createElement("div");return i.innerHTML=t.trim(),i.firstChild}var H='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\
 aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',W='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" st\
roke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Ae='<svg viewBox="0 0 24 24" fill="no\
ne" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',Re='<svg viewBox="0 0 24 24" fill="non\
e" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"\
/><circle cx="18" cy="13.5" r="1"/></svg>',Ne='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.\
2 3a7 7 0 0 0 9.8 9.8z"/></svg>',oe='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="\
af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+Re+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel=\
"noopener">'+H+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+W+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+Ae+"<span>Instalar app</span></button></div></header>",G='\
<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3\
><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',ze='<div id="af-inst" class="af\
-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en t\
u pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pa\
ne" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Aña\
dir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añad\
ir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</stro\
ng> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',we='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close=\
"af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="1\
5">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></di\
v><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',ke='<div id="af-toast" role="status" aria-live="polite"></div>',xe='<section id="af-games" role="dialog" aria-modal="true" \
aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></\
b></p><a id="af-games-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+H+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="\
af-games-frame"></div></section>',be=(function(){var t=[1e3,2e3,4e3,8e3,15e3,3e4],i=12e3,v=15e3,k=2e4,b="/listen/"+e.shortcode+"/",$="/hls/"+e.shortcode+"/",ee={normal:[["mp3",b+"radio.mp3"],["hls",$+"aac_hifi.m3u8"],["a\
ac",b+"ligero.aac"]],ligero:[["aac",b+"ligero.aac"],["hls",$+"aac_lofi.m3u8"],["mp3",b+"radio.mp3"]]},re=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,O={},F=0;(function(){try{
var me=JSON.parse(localStorage.getItem("af:senal")||"null");me&&me.ua===navigator.userAgent&&me.no.forEach(function(Me){O[Me]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(O.mp3=2)})();var A=null,te=!1,le="idle",
ge=0,Ke=0,Fe=0,da=0,la=0,Ye=0,ka=0,ga=-1,xa=0,ya=Oa(),ja=[];function Oa(){try{var me=localStorage.getItem("af:calidad");if(me==="normal"||me==="ligero")return me}catch{}var Me=navigator.connection;return Me&&(Me.saveData||
/(^|-)(2g|3g)$/.test(String(Me.effectiveType||"")))?"ligero":"normal"}function za(){for(var me=[],Me=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),$e=0;$e<Me.
length;$e++)Me[$e]&&me.indexOf(Me[$e])<0&&me.push(Me[$e]);return me}function ua(){for(var me=ee[ya],Me=0;Me<me.length;Me++)if(!O[me[Me][0]])return me[Me];return O={},me[0]}function Ca(me){if(te){O[ua()[0]]=me;for(var Me=0,
$e=ee[ya];Me<$e.length;Me++)if(!O[$e[Me][0]]){Ue();return}w()}}function Ba(){var me=za(),Me=ua(),$e=me[Ke%me.length]+Me[1];return Me[0]==="hls"?$e:$e+"?af="+Date.now()}function wa(me){le!==me&&(le=me,Ra())}function Ra(){
for(var me=0;me<ja.length;me++)try{ja[me](le)}catch{}}function aa(){return t[Math.min(Math.max(ge,1)-1,t.length-1)]}function ra(){return A||(A=new Audio,A.preload="none",A.setAttribute("playsinline",""),A.addEventListener(
"playing",fa),A.addEventListener("timeupdate",qa),A.addEventListener("waiting",Xa),A.addEventListener("stalled",Xa),A.addEventListener("progress",function(){!F&&A.readyState===0&&(F=setTimeout(function(){A.readyState===0&&
Ca(2)},re))}),A.addEventListener("error",function(){A.getAttribute("src")&&(te&&ua()[0]==="hls"?Ca(1):w())}),A.addEventListener("ended",function(){w()}),A.addEventListener("pause",z),Qe(),A)}function Ue(){if(clearTimeout(
Fe),clearTimeout(da),clearTimeout(F),Fe=F=0,!!te){if(ra(),navigator.onLine===!1){wa("offline");return}wa(ge?"reconnecting":"connecting"),xa=Date.now()+1500;try{A.pause()}catch{}A.src=Ba(),ka=Date.now(),ga=-1;var me=null;
try{me=A.play()}catch{}me&&me.catch&&me.catch(function(Me){if(te){var $e=Me&&Me.name;if($e!=="AbortError"){if($e==="NotAllowedError"){wa("tap");return}w()}}}),da=setTimeout(w,v),u()}}function fa(){clearTimeout(da),ka=Date.
now(),wa("playing"),Ua(),clearTimeout(la),ge&&(la=setTimeout(function(){ge=0,Ra()},k))}function Ua(){var me=[];for(var Me in O)O[Me]===2&&me.push(Me);try{me.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.
userAgent,no:me}))}catch{}}function qa(){var me=A.currentTime;me!==ga&&(ga=me,ka=Date.now(),te&&(le==="buffering"||le==="reconnecting"||le==="connecting")&&!A.paused&&wa("playing"))}var Pa=0;function Xa(){Pa||!te||le!=="\
playing"||A.readyState>2||(Pa=setTimeout(function(){Pa=0,te&&le==="playing"&&A.readyState<3&&wa("buffering")},450))}function u(){clearInterval(Ye),Ye=setInterval(function(){if(!te){clearInterval(Ye),Ye=0;return}(le==="pl\
aying"||le==="buffering")&&Date.now()-ka>i&&w()},2e3)}function w(){if(te&&!(le==="reconnecting"&&Fe)){clearTimeout(da),clearTimeout(la),clearTimeout(F);for(var me in O)O[me]===1&&delete O[me];if(ge++,Ke++,navigator.onLine===
!1){wa("offline");return}wa("reconnecting"),Fe=setTimeout(Ue,aa())}}function z(){!te||Date.now()<xa||le==="reconnecting"&&Fe||(clearTimeout(da),ge++,wa("reconnecting"),Fe=setTimeout(Ue,ge<=1?1500:aa()))}function ie(){te=
!0,ge=0,Ke=0,ra(),Ue(),R.manejar(),R.actualizar()}function Le(){if(te=!1,clearTimeout(Fe),clearTimeout(da),clearTimeout(la),clearTimeout(F),clearInterval(Ye),Fe=da=la=Ye=0,A){xa=Date.now()+1500;try{A.pause()}catch{}A.removeAttribute(
"src");try{A.load()}catch{}}wa(A?"paused":"idle")}function pe(){te&&le!=="tap"?Le():ie()}function qe(me){if(!(me!=="normal"&&me!=="ligero")){try{localStorage.setItem("af:calidad",me)}catch{}me!==ya&&(ya=me,Ke=0,te&&(ge=0,
Ue()),Ra())}}function Qe(){if(A){var me=document.querySelector('.radio-control-volume-slider input[type="range"]');if(me){var Me=Number(me.value)/(Number(me.max)||100);isFinite(Me)&&(A.volume=Math.max(0,Math.min(1,Me)))}
var $e=document.querySelector(".radio-control-volume button");if($e){var Aa=String($e.getAttribute("aria-label")||$e.getAttribute("title")||"").toLowerCase();A.muted=!!Aa&&!/^(silenciar|mute)/.test(Aa)}}}function oa(me){
var Me=me.closest&&me.closest(".dropdown");if(Me){var $e=Me.querySelector(".dropdown-toggle"),Aa=Me.querySelector(".dropdown-menu");$e&&($e.classList.remove("show"),$e.setAttribute("aria-expanded","false")),Aa&&Aa.classList.
remove("show")}}var ha={connecting:"Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Ma(){
var me=document.documentElement,Me=te&&le!=="tap";me.classList.toggle("af-sonando",Me),me.classList.toggle("af-ocupado",Me&&le!=="playing");var $e=document.querySelector(".radio-control-play-button");if($e){var Aa=Me?"Pa\
usar la radio":"Escuchar la radio",et=Me?le==="playing"?"Detener":le==="offline"?"Sin internet":le==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";$e.getAttribute("data-af")!==et&&$e.setAttribute("data-af",et),
$e.getAttribute("aria-label")!==Aa&&($e.setAttribute("aria-label",Aa),$e.setAttribute("title",Aa))}var Qa=document.getElementById("af-estado"),At=document.querySelector(".radio-controls");if(!Qa&&At&&(Qa=y('<p id="af-est\
ado" role="status" aria-live="polite" hidden></p>'),At.insertAdjacentElement("afterend",Qa)),Qa){var it=te?le==="reconnecting"?ge>2?"Se cortó la señal · reconectando sola (intento "+ge+")…":"Se cortó la señal · volv\
iendo a conectar…":ha[le]||"":"";Qa.textContent!==it&&(Qa.textContent=it),Qa.hidden=!it}var Ya=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(Ya&&Ya.firstChild&&Ya.firstChild.nodeType===3){var Wa=ya===
"ligero"?"Ahorra datos":"Calidad normal";Ya.firstChild.nodeValue!==Wa&&(Ya.firstChild.nodeValue=Wa)}}function Ea(){document.addEventListener("click",function(Me){var $e=Me.target;if(!(!$e||!$e.closest)){if($e.closest(".r\
adio-control-play-button")){Me.preventDefault(),Me.stopImmediatePropagation(),pe();return}var Aa=$e.closest(".radio-control-select-stream .dropdown-item");if(Aa){Me.preventDefault(),Me.stopImmediatePropagation(),qe(/ahorra|ligero|64\s?kbps|\.aac/i.
test(Aa.textContent||"")?"ligero":"normal"),oa(Aa),Ma();return}$e.closest(".radio-control-volume button")&&setTimeout(Qe,0)}},!0),document.addEventListener("input",function(Me){Me.target&&Me.target.closest&&Me.target.closest(
".radio-control-volume-slider")&&Qe()},!0),window.addEventListener("online",function(){te&&le!=="playing"&&(ge=Math.max(ge,1),Ue())}),window.addEventListener("offline",function(){te&&le!=="playing"&&(clearTimeout(Fe),Fe=
0,wa("offline"))});function me(){document.hidden||!te||(le==="reconnecting"||le==="offline"||A&&A.paused&&le!=="tap"||(le==="playing"||le==="buffering")&&Date.now()-ka>i)&&(ge=Math.max(ge,1),Ue())}document.addEventListener(
"visibilitychange",me),window.addEventListener("pageshow",me),window.addEventListener("focus",me),ja.push(function(){Ma(),R.actualizar()})}return{instalar:Ea,play:ie,pause:Le,toggle:pe,pintar:Ma,ponerCalidad:qe,estado:function(){
return le},sonando:function(){return te&&le!=="tap"},calidad:function(){return ya},_audio:function(){return A},_intento:function(){return ge},_forma:function(){return ua()[0]}}})();function ae(t){return String(t||"").replace(
/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi," ").replace(/\s{2,}/g," ").replace(
/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var R=(function(){var t="mediaSession"in navigator?navigator.mediaSession:null,i="",v=null,k=0;function b(){if(!t)return;function O(F,A){try{t.setActionHandler(F,A)}catch{}}
O("play",function(){be.play()}),O("pause",function(){be.pause()}),O("stop",function(){be.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(F){O(F,null)})}function $(){var O=Ie();
return v&&(!O.title||v.at>Date.now()-3e4)&&(O={title:v.title||O.title,artist:v.artist||O.artist,art:v.art||O.art}),O}function ee(){if(t){var O=$(),F=ae(O.title)||e.station,A=ae(O.artist)||(O.title?e.station:e.tagline),te=O.
art||e.logo,le=F+"|"+A+"|"+te,ge=t.metadata,Ke=!!ge&&ge.title===F&&ge.artist===A&&!!ge.artwork&&ge.artwork.length===6;if((le!==i||!Ke)&&typeof window.MediaMetadata=="function")try{t.metadata=new window.MediaMetadata({title:F,
artist:A,album:e.station,artwork:[96,128,192,256,384,512].map(function(Fe){return{src:te,sizes:Fe+"x"+Fe}})}),i=le}catch{}try{t.playbackState=be.sonando()?"playing":be.estado()==="idle"?"none":"paused"}catch{}clearTimeout(
k),be.sonando()&&(k=setTimeout(re,2e4))}}function re(){!window.fetch||!be.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(O){return O.json()}).then(function(O){var F=O&&O.now_playing&&O.
now_playing.song;F&&(v={title:F.title||F.text||"",artist:F.artist||"",art:F.art||"",at:Date.now()})}).catch(function(){}).then(ee)}return{manejar:b,actualizar:ee,consultar:re}})();!p&&!C&&be.instalar(),window.__afRadio=be;
function ue(){var t=navigator.userAgent;return/iPhone|iPad|iPod/i.test(t)?"ios":/Android/i.test(t)?"android":"desktop"}var _e='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="r\
ound" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Ce=(function(){var t=0;function i(O){var F=String(O.title||O.name||"").
trim();return O.type==="streamer"?/@/.test(F)||!F?"Programa en vivo":F:/^pr[eé]dicas programadas/i.test(F)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(F)?"Adoración y ministración":/^alabanza y coros/i.
test(F)?"Alabanza y coros":F}function v(O){return new Date(O).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function k(O){var F=new Date(O),A=new Date,te=new Date(
Date.now()+864e5);return F.toDateString()===A.toDateString()?"Hoy":F.toDateString()===te.toDateString()?"Mañana":F.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(le){return le.toUpperCase()})}function b(O){
var F=[];return O.slice().sort(function(A,te){return A.start_timestamp-te.start_timestamp}).forEach(function(A){var te=A.start_timestamp*1e3,le=Math.ceil(A.end_timestamp/300)*3e5,ge=i(A),Ke=F[F.length-1];if(Ke&&Ke.n===ge&&
te<=Ke.f+6e4){Ke.f=Math.max(Ke.f,le);return}F.push({n:ge,a:te,f:le,vivo:A.type==="streamer"})}),F}function $(O){var F=document.getElementById("af-prog-lista"),A=Date.now(),te="";F&&(F.textContent="",b(O).filter(function(le){
return le.f>A}).forEach(function(le){var ge=le.a<=A+6e4,Ke=ge?"Ahora":k(le.a);if(Ke!==te){var Fe=document.createElement("li");Fe.className="af-dia",Fe.textContent=Ke,F.appendChild(Fe),te=Ke}var da=document.createElement(
"li"),la=document.createElement("b"),Ye=document.createElement("span");if(da.className="af-bloque"+(ge?" on":"")+(le.vivo?" vivo":""),la.textContent=le.n,Ye.textContent=(ge?"Hasta las ":v(le.a)+" a ")+v(le.f),da.appendChild(
la),da.appendChild(Ye),ge){var ka=document.createElement("i");ka.style.width=Math.min(100,Math.max(3,(A-le.a)/(le.f-le.a)*100))+"%",da.appendChild(ka)}F.appendChild(da)}),F.children.length||ee("Música cristiana las 24 ho\
ras."))}function ee(O){var F=document.getElementById("af-prog-lista");if(F){F.textContent="";var A=document.createElement("li");A.className="af-dia",A.textContent=O,F.appendChild(A)}}function re(){Be("af-prog"),!(Date.now()-
t<6e4)&&(t||ee("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(O){return O.ok?O.json():Promise.reject()}).then(function(O){t=Date.now(),$(O)}).catch(
function(){t=0,ee("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:re}})(),U='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af\
-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',ce=null;function Oe(){if(!(p||d||document.getElementById("af\
-hero"))){var t=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(T){De(),setInterval(function(){be.pintar(),R.actualizar()},1500);return}if(h){Lo({CFG:e,letras:Gt("chico"),donde:t,
limpiarTitulo:ae,movil:l});return}t.insertAdjacentElement("afterbegin",y(oe)),document.body.appendChild(y(U)),x&&document.getElementById("af-hero").appendChild(y('<a id="af-volver" href="/public/'+e.shortcode+'">Volver a\
 la radio</a>')),document.body.appendChild(y(G)),document.body.appendChild(y(ze)),document.body.appendChild(y(we)),document.body.appendChild(y(ke)),P||document.body.appendChild(y(xe)),j.mount(document.getElementById("af-\
firetext")),_.mount(document.getElementById("af-viz-mount")),a||_.play();var i=ue(),v=document.querySelector('.af-tab[data-tab="'+i+'"]'),k=document.querySelector('.af-pane[data-pane="'+i+'"]');if(v&&v.classList.add("act\
ive"),k&&k.classList.add("active"),ce=qo({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:ve,sonando:function(){return be.sonando()},tocar:function(){be.toggle()}}),Ze(),De(),c(),!P&&location.hash==="#jueg\
os"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}q.open()}if(location.hash==="#escribenos"){try{history.replaceState(history.state,"",location.pathname+
location.search)}catch{}ce.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Ce.abrir()}if(!P&&location.hash==="#instalar"){try{history.replaceState(
history.state,"",location.pathname+location.search)}catch{}I||Be("af-inst")}}}function Ie(){function t(k){var b=document.querySelector(k);return b?(b.innerText||"").trim():""}var i=document.querySelector("img.album_art"),
v=t(".now-playing-title");return v===D&&(v=""),{title:v,artist:t(".now-playing-artist"),art:i?i.src:""}}function Pe(){var t=Ie();document.getElementById("af-np-art").src=t.art||"",document.getElementById("af-np-title").textContent=
t.title||"—",document.getElementById("af-np-artist").textContent=t.artist||""}function De(){R.manejar(),R.actualizar(),be.pintar()}function Be(t){var i=document.getElementById(t);i&&(t==="af-np"&&(Pe(),window.__afNPT&&
clearInterval(window.__afNPT),window.__afNPT=setInterval(Pe,1500)),i.classList.add("show"),document.body.style.overflow="hidden")}function Ee(t){var i=document.getElementById(t);i&&(i.classList.remove("show"),document.body.
style.overflow="",t==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function We(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){
window.__afInstallPrompt=null})),Be("af-inst")}function Ze(){document.addEventListener("click",function(t){var i=t.target.closest&&t.target.closest("a.album-art");if(i){t.preventDefault(),Be("af-np");return}if(t.target.closest&&
t.target.closest("#af-cta-install")){if(t.preventDefault(),P){B(e.radioUrl+"#instalar");return}We();return}if(t.target.closest&&t.target.closest("#af-cta-share")){t.preventDefault(),ea();return}if(t.target.closest&&t.target.
closest("#af-cta-games")){if(t.preventDefault(),N(e.webGames))return;if(P){B(e.radioUrl+"#juegos");return}q.open();return}if(t.target.closest&&t.target.closest("#af-cta-ministry")&&N(e.webMinistry)){t.preventDefault();return}
if(t.target.closest&&t.target.closest("#af-games-x")){t.preventDefault(),q.close(!0);return}if(t.target.closest&&t.target.closest("#af-games-play")){t.preventDefault();var v=document.querySelector(".radio-control-play-bu\
tton");v&&v.click(),setTimeout(q.sync,250);return}if(t.target.closest&&t.target.closest("#af-prog-chip")){t.preventDefault(),Ce.abrir();return}if(t.target.closest&&t.target.closest("#af-timer-chip")){t.preventDefault();var k=document.
getElementById("af-timer-cancel");k&&(k.hidden=!je.end),Be("af-timer");return}var b=t.target.closest&&t.target.closest(".af-opt");if(b){M(parseInt(b.getAttribute("data-min"),10));return}if(t.target.closest&&t.target.closest(
"#af-timer-cancel")){o(!1);return}var $=t.target.getAttribute&&t.target.getAttribute("data-close");if($){Ee($);return}if(t.target.classList&&t.target.classList.contains("af-overlay")){Ee(t.target.id);return}var ee=t.target.
getAttribute&&t.target.getAttribute("data-tab");if(ee){document.querySelectorAll(".af-tab").forEach(function(O){O.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(O){O.classList.remove(
"active")}),t.target.classList.add("active");var re=document.querySelector('.af-pane[data-pane="'+ee+'"]');re&&re.classList.add("active")}}),document.addEventListener("keydown",function(t){t.key==="Escape"&&(Ee("af-np"),
Ee("af-inst"),Ee("af-timer"))})}var q=(function(){var t=null,i=!1,v=0;function k(){if(t){var ee=r(),re=document.getElementById("af-games-play");re&&(re.classList.toggle("on",ee),re.setAttribute("aria-label",ee?"Pausar la\
 radio":"Seguir la radio"));var O=Ie(),F=document.getElementById("af-games-np");F&&(F.querySelector("span").textContent=ee?"La radio sigue sonando":"La radio está en pausa",F.querySelector("b").textContent=O.title?O.title+
(O.artist?" · "+O.artist:""):"")}}function b(){if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(t=t||document.getElementById("af-games"),!(!t||i)){var ee=document.getElementById("af-ga\
mes-frame");if(!ee.firstChild){var re=document.createElement("iframe");re.src=e.gamesUrl,re.title="Juegos del ministerio",re.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),re.setAttribute(
"allowfullscreen",""),ee.appendChild(re)}t.hidden=!1,i=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}k(),clearInterval(v),v=setInterval(k,2e3)}}function $(ee){if(!(!t||
!i)&&(t.hidden=!0,i=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(v),v=0,ee))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){
i&&$(!1)}),{open:b,close:$,sync:k}})(),ne=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function J(){for(var t=document.querySelectorAll(".radio-co\
ntrol-select-stream"),i=0;i<t.length;i++)for(var v=document.createTreeWalker(t[i],NodeFilter.SHOW_TEXT,null),k;k=v.nextNode();){var b=(k.nodeValue||"").trim();if(b){for(var $=0;$<ne.length;$++)if(ne[$][0].test(b)){b!==ne[$][1]&&
(k.nodeValue=ne[$][1]);break}}}}var Te=0;function ve(t){var i=document.getElementById("af-toast");i&&(i.textContent=t,i.classList.add("show"),clearTimeout(Te),Te=setTimeout(function(){i.classList.remove("show")},3400))}function He(){
var t=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){ve("Enlace copiado: "+t)},function(){ve("Comparte: "+t)}):ve("Compa\
rte: "+t)}function ea(){var t={title:e.station,text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(t).catch(function(i){(!i||i.name!=="AbortError")&&He()});return}He()}
function Ge(){ce&&ce.poner();var t=document.querySelector(".public-page .card .card-body.buttons");if(t){document.getElementById("af-next")||(t.insertAdjacentElement("afterbegin",y('<p id="af-next" hidden><span>A continu\
ación</span><b></b></p>')),Q="",ye()),document.getElementById("af-timer-chip")||(t.appendChild(y('<button id="af-timer-chip" type="button">'+Ne+"<span>Temporizador</span></button>")),X()),document.getElementById("af-pro\
g-chip")||t.appendChild(y('<button id="af-prog-chip" type="button">'+_e+"<span>Programación</span></button>"));var i=t.querySelector('a:not([href$=".pls"]) span');i&&i.textContent!=="Historial"&&(i.textContent="Historia\
l")}}var Q="";function ye(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(t){return t.json()}).then(function(t){Se.poner(t);var i=t&&!(t.live&&t.live.is_live)&&t.playing_next&&
t.playing_next.song,v=document.getElementById("af-next");if(v){var k=i?i.title?i.title+(i.artist?" · "+i.artist:""):i.text||"":"";k&&k!==Q&&(v.querySelector("b").textContent=k,Q=k),v.hidden=!k}}).catch(function(){})}var Se=(function(){
var t="";function i(v){var k=v&&v.live&&v.live.is_live,b=k&&v.now_playing&&v.now_playing.song||{},$=k&&!/@/.test(v.live.streamer_name||"")?ae(v.live.streamer_name):"",ee=k?ae(b.title):"",re=k?ae(b.artist):"";(/^en vivo\b/i.
test(ee)||ee===e.station)&&(ee="");var O=k?"v|"+$+"|"+ee+"|"+re:"";if(O!==t){t=O,document.documentElement.classList.toggle("af-envivo",!!k);var F=document.querySelector("#af-live b"),A=document.getElementById("af-envivo"),
te=document.querySelector(".af-np-live b");if(F&&(F.textContent=k?"EN VIVO AHORA":"AL AIRE · 24/7"),te&&(te.textContent=k?"EN VIVO AHORA":"AL AIRE"),A&&(A.textContent="",A.hidden=!k,k)){var le=document.createElement("b");
le.textContent=ee||"Estamos en vivo",A.appendChild(le);var ge=re||$;if(ge){var Ke=document.createElement("span");Ke.textContent="con "+ge,A.appendChild(Ke)}}document.title=k?"● En vivo: "+(ee||$||re||e.station):e.title}}
return{poner:i}})();(function(){if(p||C||!window.fetch)return;var t=Date.now(),i=!1;function v(){return!be.sonando()&&!(ce&&ce.ocupado())&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.
contains("af-games-open")}function k(){i&&v()&&!document.hidden&&(i=!1,location.reload())}function b($){if(!document.hidden){if(i){k();return}Date.now()-t<$||(t=Date.now(),fetch(location.pathname+location.search,{cache:"\
no-store"}).then(function(ee){return ee.ok?ee.text():""}).then(function(ee){var re=/__afVersion\s*=\s*["']([^"']+)["']/.exec(ee);re&&re[1]!==window.__afVersion&&(i=!0,k())}).catch(function(){}))}}document.addEventListener(
"visibilitychange",function(){b(20*6e4)}),window.addEventListener("pageshow",function($){b($.persisted?6e4:20*6e4)}),window.__afMirarVersion=b})();var je={end:0,iv:0};function r(){return be.sonando()}function S(){for(var t=document.
querySelectorAll("audio"),i=0;i<t.length;i++){var v=t[i];if(v.getAttribute("src")){var k=!v.paused;try{v.pause()}catch{}v.removeAttribute("src");try{v.load()}catch{}k&&!be.sonando()&&be.play()}}}function V(){be.sonando()&&
be.pause()}function K(t){return(t<10?"0":"")+t}function de(t){return t<60?t+" min":Math.floor(t/60)+" h"+(t%60?" "+t%60:"")}function X(){var t=document.getElementById("af-timer-chip");if(t){var i=t.querySelector("span"),
v=je.end-Date.now();if(!je.end||v<=0){i.textContent="Temporizador",t.classList.remove("on"),t.setAttribute("aria-label","Temporizador para apagar la radio");return}var k=Math.floor(v/6e4),b=Math.floor(v%6e4/1e3);i.textContent=
"Se apaga en "+k+":"+K(b),t.classList.add("on"),t.setAttribute("aria-label","La radio se apaga en "+(k+1)+" minutos. Toca para cambiarlo")}}function s(){if(je.end&&Date.now()>=je.end){o(!0),V(),ve("La radio se apagó. ¡Qu\
e descanses!");return}X()}function M(t){t&&(je.end=Date.now()+t*6e4,clearInterval(je.iv),je.iv=setInterval(s,1e3),X(),Ee("af-timer"),ve("La radio se apagará en "+de(t)+"."))}function o(t){je.end=0,clearInterval(je.iv),je.
iv=0,X(),t||(Ee("af-timer"),ve("Temporizador quitado."))}function c(){J(),Ge();var t=!1,i=new MutationObserver(function(){t||(t=!0,setTimeout(function(){t=!1,J(),Ge(),S(),be.pintar(),R.actualizar()},60))});i.observe(document.
querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(ye,3e4),window.addEventListener("pageshow",s),window.addEventListener("focus",s)}document.addEventListener("visibilityc\
hange",function(){p||C||(document.hidden?(j.pause(),_.pause()):(j.play(),a||_.play(),ye(),s()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Oe):Oe()})();})();