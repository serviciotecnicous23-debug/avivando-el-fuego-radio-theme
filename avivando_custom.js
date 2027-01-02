/* AVIVANDO EL FUEGO · Radio · v40 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var yi=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function wi(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let o of yi)a.save(),a.translate(
o.x,o.y),a.scale(o.e,o.e),a.fill(new Path2D(o.d)),a.restore();return e}function lo(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+yi.map(o=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+o.x+" "+o.y+") scale("+o.e+')" d="'+o.d+'"/>').join("")+"</svg>"}var Ot="Programado desde la Cabina",co=Ot+" (sin terminar)",Ft="10_Programas",Cs={programa:Ft+"/Grabados",jingle:Ft+"/Jingles"},Cn=1572864,vt=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],Ei=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],qs=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],Ai=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,Si=e=>`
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
  </div></div>`,Ct=e=>String(e).padStart(2,"0"),lt=e=>Array.isArray(e)?e:e&&e.rows||[],uo=e=>new Promise(a=>setTimeout(a,e)),Wt=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",Jt=(e,a)=>(e%12||12)+":"+Ct(a)+(e<12?" a. m.":" p. m."),Yt=e=>Jt(Math.floor(e/100),e%100),qt=e=>Math.floor(e/100)*60+e%100,kn=e=>Math.floor(e/60)*100+e%60,Pt=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",Gt=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+Ct(e%60)),ft=e=>e.replace(/\.?$/,"."),nt=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var js=(e,a,o)=>e+"-"+Ct(a)+"-"+Ct(o),Qt=e=>{let[a,o,w]=e.split("-").map(Number);return new Date(Date.UTC(a,o-1,w))},At=(e,a)=>{let o=Qt(e);return o.setUTCDate(o.getUTCDate()+a),js(o.getUTCFullYear(),o.getUTCMonth()+1,o.
getUTCDate())},_t=e=>(Qt(e).getUTCDay()+6)%7+1,qn=(e,a)=>e===a?"hoy":e===At(a,1)?"mañana":"el "+vt[_t(e)-1]+" "+jn(e,a),jn=(e,a)=>{let[o,w,d]=e.split("-").map(Number);return d+" de "+Ei[w-1]+(a&&Math.abs(Qt(a)-Qt(e))>26e9?
" de "+o:"")};function Xa(e,a=new Date){let o={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
w=>{o[w.type]=w.value})}catch{return Xa("",a)}return{d:o.year+"-"+o.month+"-"+o.day,m:Number(o.hour)%24*60+Number(o.minute)}}var un=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function po(e){let a=un.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+Ei[Number(a[2])-1]+", "+Jt(Number(a[4]),Number(a[5])):""}function Ti(e,a){let o=qt(e.start_time),w=a.m<o?a.d:At(a.d,1);e.start_date&&e.start_date>w&&(w=e.start_date);for(let d=0;d<
8;d++,w=At(w,1)){if(e.end_date&&w>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(_t(w)))return{d:w,m:o}}return null}var mt=e=>!!e.start_date&&e.start_date===e.end_date;function Ht(e,a){let o=Yt(
e.start_time),w=(e.days||[]).map(Number).sort();if(mt(e)){let d=qn(e.start_date,a).replace(/^el /,"");return d.charAt(0).toUpperCase()+d.slice(1)+", "+o}return(!w.length||w.length===7?"Cada día":w.join("")==="12345"?"De\
 lunes a viernes":"Cada "+nt(w.map(d=>vt[d-1])))+", "+o}var kt=e=>Math.round(Qt(e)/864e5),Mi=e=>new Date(e*864e5).toISOString().slice(0,10),Ln=e=>(e+3)%7+1,dn=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],Lt=(e,a)=>(!e.
start_date||a>=kt(e.start_date))&&(!e.end_date||a<=kt(e.end_date))&&dn(e).includes(Ln(a));function $t(e,a,o,w,d){let C=qt(e.start_time),E=qt(o.start_time),u=Math.max(1,a/60-2),m=Math.max(1,w/60-2),p=kt(d.d),l=new Set;for(let h=p-
1;h<p+400;h++)if(Lt(e,h))for(let U=-1;U<2;U++){let Q=U*1440+E-C;(Q>=0?Q<u:-Q<m)&&Lt(o,h+U)&&((h-p)*1440+C>d.m||(h+U-p)*1440+E>d.m)&&l.add(h)}return[...l]}function fo(e,a,o,w){if(!a.length)return[e];if(mt(e))return[];if(!mt(
o)){let C=a.map(Ln),E=dn(e).filter(u=>!C.includes(u));return E.length?[{...e,days:E}]:[]}let d=[e];for(let C of a){let E=d.pop(),u=Mi(C);if(d.push({...E,end_date:At(u,-1)}),E.end_date&&E.end_date<=u)break;d.push({...E,id:void 0,
start_date:At(u,1)})}return d=d.filter(C=>Ti(C,w)),d.length&&(d[0].id=e.id),d}function Ci(e){let{$:a,I:o,O:w,recordar:d}=e,C="/api/station/"+e.CFG.shortcode+"/",E=(r,g)=>{r.textContent!==g&&(r.textContent=g)},u=(r,g,j)=>{
let B=document.createElement(r);return g&&(B.className=g),j!=null&&(B.textContent=j),r==="button"&&(B.type="button"),B},m="nada",p=[],l=[],h="",U="",Q="",A=null,q=null,T=0,be=40;async function ie(){let r=await fetch("/pr\
ofile",{credentials:"same-origin"}),g=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await r.text());if(!g)throw Object.assign(new Error("sesión"),{cerrada:!0});return Q=g[1]}async function H(r,g={},j){let B={Accept:"applicati\
on/json"},ne=!!g.method,re=g.cuerpo;g.json&&(B["Content-Type"]="application/json",re=JSON.stringify(g.json)),ne&&(B["X-API-CSRF"]=Q||await ie());let I=await fetch(C+r,{method:g.method||"GET",headers:B,body:re,cache:"no-s\
tore"});if(I.status===401||I.status===403){if(ne&&!j)return Q="",H(r,g,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!I.ok){let X=await I.json().catch(()=>null);throw Object.assign(new Error(X&&(X.formatted_message||
X.message)||String(I.status)),{estado:I.status})}return g.crudo?I:I.status===204?null:I.json().catch(()=>null)}async function Y(r,g,j,B){let ne=Math.max(1,Math.ceil(r.size/Cn)),re="cabina-"+Date.now().toString(36)+"-"+r.
size,I=1,X=0,he=0;for(;I<=ne;){let de=r.slice((I-1)*Cn,Math.min(r.size,I*Cn)),je=new FormData,Ie={currentDirectory:g,flowChunkNumber:I,flowChunkSize:Cn,flowCurrentChunkSize:de.size,flowTotalSize:r.size,flowTotalChunks:ne,
flowIdentifier:re,flowFilename:j,flowRelativePath:j};Object.keys(Ie).forEach(Me=>je.append(Me,Ie[Me])),je.append("file_data",de,j);try{let Me=await H("files/upload",{method:"POST",cuerpo:je,crudo:!0});if(I===ne){if(Me.status===
204){if(++he>2)throw Object.assign(new Error("faltan partes"),{fijo:!0});I=1;continue}let na=await Me.json().catch(()=>null);if(!na||na.success===!1)throw Object.assign(new Error(na&&na.message||"la radio no lo aceptó"),
{fijo:!0})}B(I++/ne),X=0}catch(Me){if(Me.cerrada||Me.fijo||navigator.onLine!==!1&&++X>5)throw Me;if(navigator.onLine===!1){B((I-1)/ne,"Sin internet: sigo en cuanto vuelva…");let na=Date.now();for(;navigator.onLine===!1;){
if(Date.now()-na>9e5)throw Me;await uo(1e3)}}else await uo(1200*X)}}}let fe=async(r,g)=>lt(await H("files/list?currentDirectory="+encodeURIComponent(r)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(
j=>String(j.path).split("/").pop()===g&&j.media&&j.media.id);async function F({blob:r,tipo:g,titulo:j,artista:B,creada:ne,ext:re,segundos:I,alir:X}){let he=new Date(ne),de=""+he.getFullYear()+Ct(he.getMonth()+1)+Ct(he.getDate())+
"-"+Ct(he.getHours())+Ct(he.getMinutes())+Ct(he.getSeconds())+"_"+Wt(j)+"."+re,je=Cs[g];await Y(r,je,de,X),X(1,"Comprobando que llegó entera…");let Ie=null;for(let Me=0;Me<7&&!Ie;Me++)Me&&await uo(900*Me),Ie=await fe(
je,de).catch(na=>{if(na.cerrada)throw na;return null});if(!Ie)throw new Error("no aparece en la radio");if(Ie.size&&Math.abs(Ie.size-r.size)>4096&&Math.abs((Ie.media.length||0)-I)>3)throw new Error("llegó incompleta");return Ie.
media.title!==j&&await H("file/"+Ie.media.id,{method:"PUT",json:B?{title:j,artist:B}:{title:j}}).catch(()=>{}),m="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(g==="jingle"?"el jingle":"la grabación")+
" «"+j+"»",{t:j,s:Math.round(I)}),{id:Ie.media.id,t:j,s:I,tipo:g,listas:[]}}let v=r=>r.description===Ot,k=(r,g)=>!r.end_date||r.end_date>=g,O=()=>Xa(e.zona()).d,R=r=>(w.emisiones||[]).find(g=>r>g.en-24e4&&r<Math.max(g.
en+24e4,g.fin||0));function ue(r,g){let j=[],B=new Map,ne=I=>!I||!I.title||un.test(I.title),re=(I,X)=>{let he=ne(I)&&X&&R(X);return ne(I)?he&&he.t?he.t+(X-he.en>24e4?" (sigue)":""):"":I.title};return lt(g).forEach(I=>{let X=I.
recording,he=Date.parse(I.timestampStart),de=I.timestampEnd?Date.parse(I.timestampEnd):0,je=de?(de-he)/1e3:0;if(!X){(!de||Date.now()-de<6e5)&&j.push({k:"b"+I.id,tipo:"vivo",t:de?"Tu programa de hace un momento":"En vivo \
ahora",en:he,s:je,espera:de?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let Ie=C+"streamer/"+I.streamer.id+"/broadcast/"+I.id;B.set(X.path.split("/").pop(),j.push(
{k:"b"+I.id,tipo:"vivo",en:he,s:je,b:I.id,dj:I.streamer.id,peso:X.size,listas:[],t:re(null,he),toca:Ie+"/download",ruta:X.path})-1)}),lt(r).forEach(I=>{let X=String(I.path||""),he=X.split("/");if(he[0].toLowerCase()!==Ft.
toLowerCase())return;let de=he[he.length-1],je=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(de),Ie=/^jingles$/i.test(he[1])?"jingle":/^en_vivo$/i.test(he[1])?"vivo":"programa",Me=B.get(de),na=Me==null?null:j[Me],ra=na||{k:"\
m"+I.id,tipo:Ie,en:je?new Date(+je[1],je[2]-1,+je[3],+je[4],+je[5]).getTime():(I.uploaded_at||I.mtime||0)*1e3};na||j.push(ra),Object.assign(ra,{id:I.id,s:I.length||ra.s||0,ruta:X,a:I.artist||"",crudo:ra.tipo==="vivo"&&ne(
I),t:re(I,ra.en)||ra.t,toca:C+"file/"+I.id+"/play",listas:(I.playlists||[]).filter(fa=>!fa.folder).map(fa=>fa.id),deCarpeta:(I.playlists||[]).filter(fa=>fa.folder).map(fa=>fa.id)})}),j.forEach(I=>{let X=Xa(e.zona(),new Date(
I.en));I.dia=X.d,I.min=X.m,I.t||(I.t=I.tipo==="vivo"?"En vivo del "+jn(X.d,O()):"Grabación del "+jn(X.d,O()),I.sinNombre=!0)}),j.sort((I,X)=>X.en-I.en)}async function ae(){for(let r of p.slice()){let g=r.id&&r.crudo&&R(
r.en);if(!(!g||!g.t)){r.crudo=!1;try{await H("file/"+r.id,{method:"PUT",json:{title:r.t,artist:g.h||e.CFG.station}}),g.ok=1,d()}catch{}}}}let we=r=>l.filter(g=>g.is_enabled&&v(g)&&(r.listas||[]).includes(g.id)),$e=()=>l.
find(r=>r.is_enabled&&r.is_jingle&&/separador|jingle/i.test(r.name))||l.find(r=>r.is_enabled&&r.is_jingle);async function We(r){if(m==="cargando")return q;let g=m;return m="cargando",(!r||g!=="lista")&&f(),q=(async()=>{try{
let[j,B,ne]=await Promise.all([H("files?searchPhrase="+Ft),H("streamers/broadcasts?per_page=200"),H("playlists")]);l=lt(ne),p=ue(j,B),m="lista",Ee(),ae()}catch(j){m=r&&g==="lista"&&!j.cerrada?"lista":j.cerrada?"cerrada":
"error"}f()})(),q}function Ve(r){let g=Xa(e.zona()),j=[];return we(r).forEach(B=>(B.schedule_items||[]).filter(ne=>k(ne,g.d)).forEach(ne=>{let re=Ht(ne,g.d),I=!mt(ne)&&j.find(X=>X.l===B&&X.t===re);I?I.xs.push(ne):j.push(
{l:B,t:re,xs:[ne],no:""})})),j.forEach(B=>{let ne=B.xs[0],re=[],I=Math.max(...B.xs.map(X=>X.start_date?kt(X.start_date):0));if(!mt(ne))for(let X=kt(g.d)+(g.m>=qt(ne.start_time)?1:0);X<I&&re.length<3;X++)dn(ne).includes(Ln(
X))&&!B.xs.some(he=>Lt(he,X))&&re.push(qn(Mi(X),g.d));re.length&&(B.no=", menos "+nt(re))}),j}function Ee(){if(pe)return;let r=At(O(),-1);l.filter(g=>g.description===co||v(g)&&(g.num_songs===0||Array.isArray(g.schedule_items)&&
g.schedule_items.every(j=>j.end_date&&j.end_date<r))).forEach(g=>{l=l.filter(j=>j!==g),H("playlist/"+g.id,{method:"DELETE"}).catch(()=>{})})}let pe=0,xe=(r,g)=>({name:r,description:co,type:"default",source:"songs",order:"\
sequential",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:["interrupt","single_track"],schedule_items:g}),K=r=>r.map(({id:g,start_time:j,end_time:B,
start_date:ne,end_date:re,days:I})=>({...g?{id:g}:{},start_time:j,end_time:B,start_date:ne||null,end_date:re||null,days:(I||[]).map(Number),loop_once:!1}));async function P(r,g){pe++;try{if(!r.id)throw new Error("La radi\
o todavía lo está guardando. Espera unos minutos y vuelve a intentar.");if(r.sinNombre||r.crudo){let I=R(r.en);await H("file/"+r.id,{method:"PUT",json:{title:r.t,artist:r.a&&!un.test(r.a)?r.a:I&&I.h||e.CFG.station}}),r.
sinNombre=r.crudo=!1}let j=we(r)[0],B=Xa(e.zona());if(j){let I=await H("playlist/"+j.id),X=(I.schedule_items||[]).flatMap(he=>fo(he,$t(he,r.s,g,r.s,B),g,B)).concat([g]);await H("playlist/"+j.id,{method:"PUT",json:{schedule_items:K(
X),backend_options:["interrupt","single_track"],is_enabled:!0}}),await se(j.id,X.length);return}let ne=await H("playlists",{method:"POST",json:xe(r.t,K([g]))}),re=ne&&(ne.id||ne.data&&ne.data.id);if(!re){let I=lt(await H(
"playlists")).filter(X=>X.description===co&&X.name===r.t&&!Number(X.num_songs)).pop();re=I&&I.id}if(!re)throw new Error("La radio no creó el horario.");try{await se(re,1),await H("file/"+r.id,{method:"PUT",json:{playlists:r.
listas.concat([re])}}),await H("playlist/"+re,{method:"PUT",json:{is_enabled:!0,description:Ot}});let I=await se(re,1);if(!I.is_enabled||!Number(I.num_songs))throw new Error("La radio no guardó el horario.")}catch(I){throw await H(
"playlist/"+re,{method:"DELETE"}).catch(()=>{}),I}}finally{pe--}}async function se(r,g){let j=await H("playlist/"+r);if((j.schedule_items||[]).length<g)throw new Error("La radio no guardó la hora.");return j}async function Se(r,g){
pe++;try{let j=await H("playlist/"+r.id),B=g(j.schedule_items||[]);B.length?await H("playlist/"+r.id,{method:"PUT",json:{schedule_items:K(B)}}):await H("playlist/"+r.id,{method:"DELETE"})}catch(j){if(j.estado!==404)throw j}finally{
pe--}}async function Le(r,g){let j=$e()||await H("playlists").then(ne=>(l=lt(ne),$e()));if(!j)throw new Error("No encuentro la lista de separadores.");let B=(r.listas||[]).filter(ne=>ne!==j.id);g&&B.push(j.id),await H("f\
ile/"+r.id,{method:"PUT",json:{playlists:B}}),r.listas=B}let Ne=null,Ye="semana",Ke=[6],ge=!1,Pe=null;function W(r){Ne=r;let g=Xa(e.zona());Pe=null,ge=!1,Ye="semana",Ke=[_t(g.d)],a("ponle-f").min=g.d,a("ponle-f").value=At(
g.d,1),a("ponle-h").value||(a("ponle-h").value="19:00"),a("ponle-nl").hidden=!r.sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=r.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(ee),J(),a("ponle").querySelector(
".cb-papel").scrollTop=0,a("ponle-no").focus({preventScroll:!0})}function ee(){a("ponle").hidden||(a("ponle").hidden=!0,Ne=null,e.tapar(!1),e.atras.cerrar(ee))}function Be(){let[r,g]=(a("ponle-h").value||"").split(":").map(
Number),j=a("ponle-f").value;if(isNaN(r)||isNaN(g))return{falta:"Elige la hora."};if(Ye==="vez"&&!j)return{falta:"Elige el día."};if(Ye==="semana"&&!Ke.length)return{falta:"Elige al menos un día de la semana."};let B=Xa(
e.zona()),ne=r*60+g,re=Math.min(1435,Math.max(5,Math.ceil((Ne.s/60+1)/5)*5)),I={start_time:kn(ne),end_time:kn((ne+re)%1440),start_date:null,end_date:null,days:Ye==="semana"?Ke.slice().sort():[]};if(Ye==="vez"){if(j<B.d||
j===B.d&&ne<=B.m)return{falta:"Esa hora ya pasó. Elige otra."};I.start_date=I.end_date=j}else(B.m-ne+1440)%1440<=re&&(I.start_date=B.m>=ne?At(B.d,1):B.d);return{x:I}}function J(){if(!Ne)return;let r=O(),g=a("ponle-ya"),
j=Ve(Ne);E(a("ponle-n"),"«"+Ne.t+"» · "+Pt(Ne.s)),g.textContent="",g.hidden=!j.length,j.forEach(je=>{let Ie=u("li"),Me=u("button","cb-redondo"),na=je.xs.map(ra=>ra.id);Me.innerHTML=o.quitar,Me.setAttribute("aria-label",
"Quitar "+je.t),Me.disabled=ge,Me.onclick=()=>Fe(async()=>(await Se(je.l,ra=>ra.filter(fa=>!na.includes(fa.id))),e.hizo("quito","Quitó una hora de «"+Ne.t+"»: "+je.t,{t:Ne.t}),"Listo: ya no sale a esa hora.")),Ie.append(
u("span","",je.t+je.no),Me),g.appendChild(Ie)}),a("ponle").querySelectorAll("[data-cada]").forEach(je=>je.setAttribute("aria-pressed",String(je.dataset.cada===Ye))),a("ponle-fl").hidden=Ye!=="vez",a("ponle-d").hidden=Ye!==
"semana",a("ponle-d").querySelectorAll("button").forEach(je=>je.setAttribute("aria-pressed",String(Ke.includes(Number(je.dataset.d)))));let B=Be(),ne=a("ponle-dice"),re=a("ponle-si");if(re.disabled=ge||!!B.falta,E(re,ge?
"Guardando…":Pe?B.x&&mt(B.x)&&!mt(Pe[0].y[0])?"Cambiar ese día":"Cambiarlo por este":j.length?"Agregar esta hora":"Programar"),ge)return;if(Pe){E(ne,ye(B.x)),ne.dataset.tono="ojo";return}if(ne.dataset.tono=B.falta?"oj\
o":"",B.falta){E(ne,B.falta);return}let I=Xa(e.zona()),X=Ti(B.x,I),he=new Date().getTimezoneOffset()!==Ue()?", hora de la radio":"",de=Ye==="vez"?qn(B.x.start_date,I.d):Ye==="dia"?"todos los días":B.x.days.join("")==="1\
2345"?"de lunes a viernes":"cada "+nt(B.x.days.map(je=>vt[je-1]));E(ne,ft("Sale "+de+" a las "+Yt(B.x.start_time)+he)+(Ye!=="vez"&&X?" La próxima: "+qn(X.d,I.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termine\
s.")}function Te(r,g){let j=Xa(e.zona()),B=[];for(let ne of l){if(!ne.is_enabled||!v(ne)||(r.listas||[]).includes(ne.id))continue;let re=(p.find(X=>(X.listas||[]).includes(ne.id))||{}).s||Number(ne.total_length)||3600,I=(ne.
schedule_items||[]).filter(X=>k(X,j.d)&&$t(X,re,g,r.s,j).length);I.length&&B.push({l:ne,s:re,y:I})}return B}function ye(r){let g=Xa(e.zona()),j=he=>he.replace(/^./,de=>de.toLowerCase()),B="«"+Pe[0].l.name+"»",{s:ne,y:re}=Pe[0];
if(Pe.length>1)return"A esa hora ya salen "+nt(Pe.map(he=>"«"+he.l.name+"»"))+". Si lo cambias, "+(mt(r)?"ese día sale este en su lugar.":"este ocupa su lugar.");if(mt(re[0]))return B+" ya está para "+ft(j(Ht(re[0],g.
d)))+" Si lo cambias, no sale.";if(mt(r))return"A esa hora ya sale "+B+". Si lo cambias, ese día sale este y después "+B+" sigue como siempre.";let I=[...new Set(re.flatMap(he=>$t(he,ne,r,Ne.s,g).map(Ln)))].sort(),X=Pe[0].
l.schedule_items.some(he=>k(he,g.d)&&fo(he,$t(he,ne,r,Ne.s,g),r,g).length);return"A esa hora ya sale "+B+", "+ft(j(Ht(re[0],g.d)))+" Si lo cambias, "+(X?"ya no sale a esa hora"+(I.length>6?"":" los "+nt(I.map(he=>vt[he-1].
replace(/o$/,"os")))):"se queda sin hora")+"."}function Ue(){let r=new Date,g=Xa(e.zona(),r),j=Qt(g.d).getTime()+g.m*6e4;return Math.round((Math.floor(r/6e4)*6e4-j)/6e4)}async function Fe(r){ge=!0,J();let g="",j=!1;try{g=
await r()}catch(ne){j=!0,ne.cerrada?(qe(),g="Entra al panel de la radio y vuelve a intentar."):g=/^(La radio|No encuentro)/.test(ne.message)?ne.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra v\
ez."}let B=Ne&&Ne.k;return await We(!0),ge=!1,Pe=null,B&&(Ne=p.find(ne=>ne.k===B)||Ne),J(),Ne&&(E(a("ponle-dice"),g),a("ponle-dice").dataset.tono=j?"mal":"bien"),!j}function oa(){let r=Be();if(r.falta||!Ne)return;let g=Ne,
j=r.x,B=Xa(e.zona()),ne=we(g).flatMap(he=>he.schedule_items||[]).filter(he=>k(he,B.d)&&$t(he,g.s,j,g.s,B).length),re=ne.length>0&&(mt(j)||dn(j).every(he=>ne.some(de=>!mt(de)&&dn(de).includes(he))));if(!Pe){let he=Te(g,j);
if(he.length){Pe=he,J();return}if(re){E(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let I=Pe||[],X=a("ponle-nn").value.trim();g.sinNombre&&X&&(g.t=X),Fe(async()=>{re||await P(
g,j);for(let{l:he,s:de}of I)await Se(he,je=>je.flatMap(Ie=>fo(Ie,$t(Ie,de,j,g.s,B),j,B)));return e.hizo("programo","Programó «"+g.t+"»: "+Ht(j,O()),{t:g.t}),ft("Listo. "+Ht(j,O()))}).then(he=>{he&&(ee(),Oe(ft("«"+g.t+
"» quedó programado: "+Ht(j,O()).replace(/^./,de=>de.toLowerCase()))))})}vt.forEach((r,g)=>{let j=u("button","",r.slice(0,2).replace(/^./,B=>B.toUpperCase()));j.dataset.d=g+1,j.setAttribute("aria-label",r),j.onclick=()=>{
Ke=Ke.includes(g+1)?Ke.filter(B=>B!==g+1):Ke.concat([g+1]),Pe=null,J()},a("ponle-d").appendChild(j)}),a("ponle").querySelectorAll("[data-cada]").forEach(r=>{r.onclick=()=>{Ye=r.dataset.cada,Pe=null,J()}}),["ponle-f","pon\
le-h"].forEach(r=>{a(r).oninput=a(r).onchange=()=>{Pe=null,J()}}),a("ponle-no").onclick=ee,a("ponle-si").onclick=oa,a("ponle").addEventListener("click",r=>{r.target.id==="cb-ponle"&&ee()});let aa=()=>e.oir().parar(),ea=r=>{
let g=e.oir().va();return g&&g.k===r.k?g:null},Ce=r=>e.oir().tocar({k:r.k,t:r.t,a:r.a&&!un.test(r.a)?r.a:r.tipo==="vivo"?"En vivo":"",u:r.toca,s:r.s,sigue:!0,falla:()=>H("playlists").then(()=>Oe("No se pudo oír «"+r.t+
"». Intenta otra vez.",!0),g=>{g.cerrada?(m="cerrada",f(),a("mis").hidden&&qe()):Oe("No se pudo oír «"+r.t+"». Revisa el internet.",!0)})}),i="";function V(){let r=e.oir().va(),g=r?r.k+"|"+r.pausa:"";g!==i&&(i=g,a("m\
is").hidden||f())}let N=!1,Z=()=>{if(a("mis").hidden)return;let r=e.oir().va(),g=r&&a("mis-l").querySelector(".cb-mi-oye");if(!g)return;let j=r.dura||1;N||(g.querySelector("input").value=Math.round(r.en/j*1e3)),E(g.querySelector(
"small"),Gt(r.en)+" de "+Gt(j))};setInterval(Z,250);function Oe(r,g){A={t:r,mal:g},clearTimeout(T),T=setTimeout(()=>{A=null,f()},9e3),f(),a("mis").hidden&&e.contarle(r,!g)}function qe(){e.hoja("Entra al panel de la radio",
"<p>Tu sesión del panel está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank",
"noopener"),e.cerrarHoja()},"fuerte"]])}function Je(r){r&&(U=r,h=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(da),a("mis-x").focus({preventScroll:!0})),be=40,e.grabadora().refrescar(),We(m==="lista"&&
!r),r&&m!=="lista"&&(a("mis-l").scrollTop=0)}function da(){a("mis").hidden||(a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(da))}let ta=(r,g,j)=>{let B=u("button",j||"cb-suave",r);return B.onclick=g,B},x=r=>[r.sinNombre?"":
r.tipo==="vivo"?"En vivo":r.tipo==="jingle"?"Jingle":"Grabado",(r.dia===O()?"hoy, ":r.sinNombre?vt[_t(r.dia)-1]+", ":vt[_t(r.dia)-1]+" "+jn(r.dia,O())+", ")+Jt(Math.floor(r.min/60),r.min%60),r.s?Pt(r.s):""].filter(Boolean).
join(" · ");function n(r){let g=u("li"),j=u("div","cb-mi"),B=ea(r),ne=u("button","cb-mi-t");if(g.dataset.k=r.k,g.dataset.tipo=r.tipo,ne.append(u("b","",r.t),u("small","",x(r))),r.espera)return g.classList.add("cb-espera"),
ne.append(u("small","",r.espera)),ne.disabled=!0,j.append(ne),g.append(j),g;let re=u("button","cb-redondo cb-oir"),I=u("button","cb-redondo cb-mi-m"),X=U===r.k,he=()=>{U=X?"":r.k,f()};if(re.innerHTML=B&&!B.pausa?o.pausa:
o.play,re.setAttribute("aria-label",(B&&!B.pausa?"Pausar «":"Oír «")+r.t+"»"),re.onclick=()=>Ce(r),ne.setAttribute("aria-expanded",String(X)),ne.onclick=he,I.innerHTML=o.puntos,I.setAttribute("aria-label","Más opcion\
es de «"+r.t+"»"),I.setAttribute("aria-expanded",String(X)),I.onclick=he,j.append(re,ne,I),g.append(j),B){let je=u("div","cb-mi-oye"),Ie=u("input");Ie.type="range",Ie.min=0,Ie.max=1e3,Ie.value=0,Ie.setAttribute("aria-l\
abel","Por dónde va"),Ie.oninput=()=>{N=!0},Ie.onchange=()=>{N=!1;let Me=ea(r);Me&&e.oir().ir(Ie.value/1e3*Me.dura)},je.append(Ie,u("small","","0:00")),g.append(je)}let de=u("div","cb-mi-f");if(r.tipo==="jingle"){let je=$e(),
Ie=!!je&&(r.listas.includes(je.id)||(r.deCarpeta||[]).includes(je.id)),Me=ta("Suena entre canciones",()=>$(Me,async()=>(await Le(r,!Ie),e.hizo("lista","«"+r.t+"» "+(Ie?"ya no suena":"suena")+" entre canciones",{t:r.t}),
Ie?"«"+r.t+"» ya no suena entre canciones.":"«"+r.t+"» va a sonar entre canciones."))),na=e.mesa().tieneSep(r.id),ra=ta("En mis separadores",()=>{if(na)e.mesa().quitarSep(r.id);else if(!e.mesa().ponerSep({id:r.id,t:r.
t,a:"Tuyo",s:Math.round(r.s),k:""})){Oe("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}f()});Me.setAttribute("aria-pressed",String(Ie)),ra.setAttribute("aria-pressed",String(na)),de.append(Me,ra)}else{
let je=Ve(r),Ie=ta("",()=>W(r));Ie.innerHTML=o.hora,Ie.append(u("span","",je.length?nt(je.slice(0,2).map((Me,na)=>na?Me.t.toLowerCase():Me.t))+(je.length>2?" y más":""):"Programar")),Ie.setAttribute("aria-label",je.length?
"Cambiar el horario de «"+r.t+"»":"Programar «"+r.t+"»"),Ie.setAttribute("aria-pressed",String(!!je.length)),de.append(Ie)}if(g.append(de),X){let je=u("div","cb-mi-mas"),Ie=r.id?{id:r.id,t:r.t,a:r.a&&!un.test(r.a)?r.
a:r.tipo==="vivo"?"En vivo":"",s:r.s}:null;Ie&&je.append(ta("Cambiar el nombre",()=>oe(r)),ta("Poner en mi fila",()=>{e.mesa().meter(Ie),Oe("«"+r.t+"» está en tu fila de música.")}));let Me=u("a","cb-suave","Descarga\
r");Me.href=r.toca,Me.download=r.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(r.ruta.split(".").pop()||"mp3"),je.append(Me,ta("Borrar",()=>le(r))),g.append(je)}return g}function M(r){let g=u("li","cb-local"),j=u("div","cb\
-mi"),B=u("button","cb-mi-t"),ne=r.trabajo;if(B.append(u("b","",r.t),u("small","",ne?ne.t:"Solo en este equipo · "+Pt(r.s)+(r.cortada?" · se cerró la página mientras grababas":""))),B.onclick=()=>e.grabadora().abrir(
r.id),j.append(B,ta(ne&&!ne.mal?"Ver":"Abrir",B.onclick,"cb-fuerte")),g.append(j),ne&&!ne.mal){let re=u("i","cb-progreso"),I=u("b");I.style.transform=`scaleX(${ne.n||0})`,re.append(I),g.append(re)}return g}async function $(r,g){
r.disabled=!0;try{let j=await g();await We(!0),Oe(j)}catch(j){r.disabled=!1,j.cerrada?qe():Oe("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function oe(r){e.hoja("Cambiar el nombre",'<label>Nombre<input id="cb\
-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let j=a("nuevo").value.trim();j&&(e.cerrarHoja(),
$({},async()=>{await H("file/"+r.id,{method:"PUT",json:{title:j}});for(let B of we(r))await H("playlist/"+B.id,{method:"PUT",json:{name:j}});return e.mesa().renombrar(r.id,j),"Ahora se llama «"+j+"»."}))},"fuerte"]]);let g=a(
"nuevo");g.value=r.t,g.focus({preventScroll:!0}),g.select(),g.onkeydown=j=>{j.key==="Enter"&&a("hoja-b").lastChild.click()}}function le(r){let g=Ve(r),j=u("p","","Se borra de la radio y no se puede recuperar."+(g.length?
ft(" También deja de salir: "+nt(g.map(B=>B.t.toLowerCase()))):""));e.hoja("¿Borrar «"+r.t+"»?",j.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),ea(r)&&aa(),$({},async()=>{for(let B of we(r))await H("playlist/"+B.id,{
method:"DELETE"});return r.id&&await H("file/"+r.id,{method:"DELETE"}),r.b&&await H("streamer/"+r.dj+"/broadcast/"+r.b,{method:"DELETE"}),r.id&&e.mesa().olvidar(r.id),e.hizo("borro","Borró «"+r.t+"» de la radio",{t:r.
t}),U="","«"+r.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function f(){let r=e.grabadora()?e.grabadora().piezas():[],g=a("a-mis-t"),j=r.find(Me=>Me.trabajo&&!Me.trabajo.mal);if(E(g,j?j.trabajo.t:r.length?
r.length===1?"Tienes una grabación sin guardar":"Tienes "+r.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=j?"sube":String(!!r.length),a("m\
is").hidden)return;let B=a("mis-l"),ne=a("mis-f"),re=a("mis-dice"),I=B.scrollTop,X=m==="lista"||m==="cargando"&&p.length,he=document.activeElement&&B.contains(document.activeElement)?[document.activeElement.closest("li").
dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),re.textContent="",A){let Me=u("p","cb-aviso",A.t);Me.dataset.tono=A.mal?"mal":"bien",re.append(Me)}if(!X)if(re.append(
u("p","",m==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":m==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo tus\
 programas de la radio…")),m==="cerrada"){let Me=u("a","cb-fuerte","Entrar al panel");Me.href="/login",Me.target="_blank",Me.rel="noopener",re.append(Me,ta("Ya entré",()=>We()))}else m==="error"&&re.append(ta("Intenta\
r otra vez",()=>We()));let de=Me=>Ve(Me).length>0||Me.tipo==="jingle"&&$e()&&(Me.listas||[]).includes($e().id),je=(Me,na)=>!na||(na==="hora"?de(Me):Me.tipo===na),Ie=X?p.filter(Me=>je(Me,h)):[];if(ne.textContent="",ne.hidden=
!X||!p.length,qs.forEach(([Me,na])=>{let ra=p.filter(Oa=>je(Oa,Me)).length+(Me?0:r.length);if(Me&&!ra&&h!==Me)return;let fa=ta(na+" "+ra,()=>{h=Me,be=40,B.scrollTop=0,f()},"");fa.setAttribute("aria-pressed",String(h===Me)),
ne.append(fa)}),B.textContent="",h||r.forEach(Me=>B.append(M(Me))),Ie.slice(0,be).forEach(Me=>B.append(n(Me))),Ie.length>be){let Me=u("li");Me.append(ta("Ver más",()=>{be+=40,f()})),B.append(Me)}if(X&&!Ie.length&&!r.length&&
B.append(u("li","cb-vacio",h?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.")),E(a("mis-cuenta"),X?r.length&&!h?(r.length===1?"Una e\
stá solo en este equipo.":r.length+" están solo en este equipo.")+(p.length?" Lo demás, en la radio, en «"+Ft+"»":""):"Están en la radio, en la carpeta «"+Ft+"»":""),B.scrollTop=I,Z(),he){let Me=[...B.children].find(
ra=>ra.dataset.k===he[0]),na=Me&&[...Me.querySelectorAll("button")].find(ra=>ra.className===he[1]);na&&na.focus({preventScroll:!0})}}a("a-mis").onclick=a("para-mis").onclick=()=>Je(),a("mis-x").onclick=da,a("mis").addEventListener(
"click",r=>{r.target.id==="cb-mis"&&da()}),a("mis-graba").onclick=()=>{da(),e.grabar()},document.addEventListener("visibilitychange",()=>{!document.hidden&&!a("mis").hidden&&m==="cerrada"&&We()}),setInterval(()=>{!a("mis").
hidden&&!document.hidden&&m==="lista"&&p.some(r=>r.espera)&&a("ponle").hidden&&!e.oir().va()&&We(!0)},2e4),setTimeout(()=>{(w.emisiones||[]).some(r=>r.t&&!r.ok&&Date.now()-r.en>9e5&&Date.now()-r.en<3*864e5)&&m==="nada"&&
We(!0)},8e3);function S(r,g,j,B){let ne="«"+g.titulo+"» quedó guardado en la radio."+(B||"");j?(Je("m"+r.id),We().then(()=>Oe(ne,!!B))):(e.contarle(ne,!B),a("mis").hidden||We(!0))}async function me(r){Je(),m!=="lista"&&
(m==="cargando"?await q:await We());let g=p.find(B=>B.id===r);if(!g)throw Object.assign(new Error("no"),{motivo:"no"});U=g.k,!ea(g)||ea(g).pausa?Ce(g):f();let j=[...a("mis-l").children].find(B=>B.dataset.k===g.k);return j&&
j.scrollIntoView({block:"center"}),!0}return{abrir:Je,cerrar:da,pide:H,enviar:Y,buscar:fe,oirlo:me,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:F,entreCanciones:Le,guardado:S,entrar:qe,pintar:f,oido:V,tecla:r=>r.
key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(da(),!0):(ee(),!0),_:()=>({estado:m,items:p.map(r=>({k:r.k,tipo:r.tipo,t:r.t,id:r.id||null,s:Math.round(r.s),horas:we(r).length})),filtro:h,oye:(e.oir().va()||{k:""}).
k})}}var qi='<button type="button" class="cb-suave cb-otra" id="cb-m-otra" aria-pressed="false" hidden>Pasar el sonido de otra página</button>';function ji({$:e,O:a,movil:o,motor:w,piezas:d,avisar:C,pintar:E,anota:u}){let m=null,
p=null,l=null,h=null,U=null,Q=0,A=1,q=!1,T=e("m-otra"),be=!o&&/Chrome\//.test(navigator.userAgent)&&!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia),ie=()=>{T.hidden=!be,T.setAttribute("aria-pressed",String(
!!m)),T.textContent=m?"Quitar el sonido de la otra página":"Pasar el sonido de otra página"};async function H(){if(q)return;q=!0,w();let v=null;try{v=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"\
browser",width:32,height:32,frameRate:1},audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"exclude",monitorTypeSurfaces:"exclude",selfBrowserSurface:"exclude",surfaceSwitching:"\
exclude"})}catch(ae){/NotAllowed|Abort/.test(ae.name)||C("El navegador no dejó pasar el sonido de otra página.")}finally{q=!1}if(!v)return;let k=v.getAudioTracks()[0];if(!k){v.getTracks().forEach(ae=>ae.stop()),C("Esa \
página se compartió sin su sonido. Elige una pestaña y deja encendido «Compartir también el audio de la pestaña».");return}Y();let{ctx:O,maestro:R,G:ue}=d();m=v,l=ue(0),A=1,p=O.createMediaStreamSource(new MediaStream(
[k])),p.connect(l),l.connect(R),h=O.createAnalyser(),h.fftSize=2048,U=new Float32Array(2048),p.connect(h),Q=Date.now(),l.gain.setTargetAtTime(1,O.currentTime,.08),v.getTracks().forEach(ae=>ae.addEventListener("ended",()=>{
m===v&&(Y(),C("Se quitó el sonido de la otra página."))})),u("otra",{}),ie(),E()}function Y(){if(!m)return;u("otra-fin",{});let v=m,k=p,O=l;m=p=l=h=null;try{O.gain.setTargetAtTime(0,O.context.currentTime,.03)}catch{}setTimeout(
()=>{try{k.disconnect(),O.disconnect()}catch{}v.getTracks().forEach(R=>R.stop())},160),ie(),E()}function fe(){h&&(h.getFloatTimeDomainData(U),U.some(v=>v>.0015||v<-.0015)&&(Q=Date.now()))}function F(v){fe();let k=v&&a.baja!==
!1?.18:1;!l||k===A||(A=k,l.gain.setTargetAtTime(k,l.context.currentTime,k<1?.09:.5))}return T.onclick=v=>{v.detail&&T.blur(),m?Y():H()},ie(),{nivelar:F,quitar:Y,puesta:()=>!!m,suena:()=>!!m&&Date.now()-Q<8e3,cuando:()=>m?
Q:0,_:()=>({f:m,nivel:A,g:l&&l.gain.value})}}var mo=1.4,ki=3,fn=12,Rt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),Li=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
bo=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),ks=e=>e.charAt(0).toUpperCase()+e.slice(1),Ls=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],zi=e=>ks(Ls.reduce((a,[o,w])=>a.replace(o,w),e)),Di=e=>e+(e===1?" canción":" canciones"),ho=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],zs=e=>{let a=ho.find(([o])=>o.test(e));
return a?a[1]:e},vo='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',go='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',xi=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,Pi=e=>`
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
      </div>${qi}
      <div class="cb-m-guarda" id="cb-m-guarda" hidden><span></span><button type="button" class="cb-suave">Guardar en la radio</button></div>
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,_i=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,Oi=e=>`
  <div class="cb-hoja cb-grande" id="cb-bib" hidden role="dialog" aria-modal="true" aria-labelledby="cb-bib-t"><div class="cb-papel">
    <div class="cb-bib-alto">
      <h2 id="cb-bib-t"></h2><button type="button" class="cb-redondo" id="cb-bib-x" aria-label="Cerrar">${e.quitar}</button>
      <div class="cb-busca">${e.lupa}<input id="cb-busca" type="search" placeholder="Busca una canción o un cantante" aria-label="Buscar una canción o un cantante" autocomplete="off" autocapitalize="none" spellcheck="fal\
se" enterkeyhint="search"></div>
      <div class="cb-bib-alm" id="cb-bib-alm"><button type="button" class="cb-suave" id="cb-bib-sube">${e.mas}Añadir música</button><button type="button" class="cb-suave" id="cb-bib-borra">${e.bote}Eliminar música</but\
ton></div>
      <div class="cb-fichas" id="cb-grupos"></div>
    </div>
    <div id="cb-bib-dice" role="status"></div>
    <ul id="cb-canciones"></ul>
    <div class="cb-bib-pie"><p id="cb-bib-cuenta" role="status"></p><button type="button" class="cb-fuerte" id="cb-bib-listo">Listo</button></div>
    <div class="cb-bib-aire">${vo}${go}</div>
  </div></div>`;function Ri(e){let{$:a,I:o,CFG:w,O:d,recordar:C,motor:E,limpiarTitulo:u,movil:m}=e,p="/api/station/"+w.shortcode+"/",l=s=>s.f?s.u||(s.u=URL.createObjectURL(s.f)):s.e&&g.get(s.id)||p+"file/"+s.id+"/play",h=(s,b,L)=>{
let ve=document.createElement(s);return b&&(ve.className=b),L!=null&&(ve.textContent=L),s==="button"&&(ve.type="button"),ve},U=(s,b)=>{s.textContent!==b&&(s.textContent=b)},Q=null,A,q,T,be,ie,H,Y=null,fe=!1,F=!1,v=1,k=0,
O=(d.fila||[]).slice(),R=O.length?0:-1,ue=(s,b)=>(s==null?b:s)/100,ae=(s,b,L)=>{let ve=Q.currentTime,_e=s.gain,D=_e.value;_e.cancelScheduledValues(ve),_e.setValueAtTime(D,ve),_e.linearRampToValueAtTime(b,ve+L)};function we(s){
Q=s.ctx,A=s.G(ue(d.volMus,60)),q=s.G(1),T=s.G(ue(d.volSep,80)),A.connect(q),[q,T].forEach(L=>{L.connect(s.maestro),L.connect(s.casa)});let b=(L,ve)=>{let _e=new Audio,D=s.G(ve);_e.preload="auto",Q.createMediaElementSource(
_e).connect(D),D.connect(L);try{_e.load()}catch{}return{a:_e,g:D,m:null,src:"",t:0,espera:!1}};be=b(A,0),ie=b(A,0),H=b(T,1),[be,ie].forEach(L=>{L.a.addEventListener("timeupdate",()=>{L===Y&&!L.a.loop&&!L.a.paused&&!fe&&$e()&&
L.a.duration>20&&L.a.duration-L.a.currentTime<mo+.8&&pe(R+1)}),L.a.addEventListener("ended",()=>{L===Y&&Le()}),L.a.addEventListener("error",()=>{L===Y&&L.src&&L.m&&Ne(L)}),["playing","pause","waiting"].forEach(ve=>L.a.addEventListener(
ve,()=>{L===Y&&(L.espera=ve==="waiting",oe())}))}),H.a.addEventListener("ended",()=>{k=0,B()}),H.a.addEventListener("error",()=>{!k||!H.src||(k=0,B(),it())})}let $e=()=>d.sola!==!1&&!!O[R+1]&&!e.hablaLuego()&&!We(),We=()=>{
let s=Y&&Y.m;return!!(s&&s.e)&&(s.e===2||e.hablando())},Ve=()=>!!(Y&&Y.m&&!Y.a.paused&&!Y.a.ended),Ee=()=>{Ve()&&!fe&&se()};function pe(s){let b=O[s];if(!b)return;E(),He(),e.empieza(b);let L=Y===be?ie:be,ve=Y,_e=Ve();clearTimeout(
L.t),fe=F=!1,ve&&(clearTimeout(ve.t),ae(ve.g,0,_e?mo:.04),ve.t=setTimeout(()=>{ve.a.pause(),ve.m=null,P()},_e?mo*1e3+80:60)),Y=L,R=s,L.m=b,L.espera=!0,ea();let D=l(b);L.src!==D||L.a.error?(L.src=D,L.a.src=D):L.a.currentTime>
.2&&(L.a.currentTime=0),L.a.loop=xe(),ae(L.g,1,_e?.5:.05);let te=L.a.play();te&&te.catch(()=>{L===Y&&oe()}),le(),ve||setTimeout(P,1500)}let xe=()=>!!d.repite&&!e.hablaLuego()&&!(Y&&Y.m&&Y.m.e);function K(){Y&&(Y.a.loop=xe()),
oe()}function P(){if(!Q||!Y)return;let s=Y===be?ie:be,b=O[R+1];if(!b||!s.a.paused)return;let L=l(b);s.src!==L&&(s.src=L,s.a.src=L)}function se(){if(Ve()&&!fe){let s=Y;clearTimeout(s.t),ae(s.g,0,.12),s.t=setTimeout(()=>s.
a.pause(),140);return}if(Y&&Y.m&&Y.m===O[R]&&!Y.a.ended&&!Y.a.error){E(),e.empieza(Y.m),clearTimeout(Y.t),fe=!1,ae(Y.g,1,.15);let s=Y.a.play();s&&s.catch(()=>{}),oe();return}pe(Math.max(R,0))}function Se(){if(!Ve()||fe)return;
let s=Y;fe=!0,clearTimeout(s.t),ae(s.g,0,ki),s.t=setTimeout(()=>{s.a.pause(),s.m=null,fe=!1,O[R+1]&&R++,ea(),le(),e.sinMusica()},ki*1e3+60),oe()}function Le(){if($e()){pe(R+1);return}Y.m=null,O[R+1]?R++:F=!0,ea(),le(),e.
sinMusica()}function Ne(s){let b=s.m;if(s.m=null,s.src="",Ye="«"+b.t+"» no se pudo tocar.",Ke=Date.now()+6e3,b.id&&it(),b.e){let L=e.hablaLuego()||b.e===2||e.hablando();if(O[R+1]&&R++,ea(),le(),L||d.sola===!1||!O[R]){e.
sinMusica();return}setTimeout(()=>{Ve()||pe(R)},900);return}if(le(),e.hablaLuego()){e.sinMusica();return}d.sola!==!1&&setTimeout(()=>{if(Ve())return;let L=de.e==="cerrada"?O.findIndex((ve,_e)=>_e>R&&!ve.id):R+1;L>0&&O[L]&&
pe(L)},900)}let Ye="",Ke=0;function ge(){if(He(),aa(),Ve()){clearTimeout(Y.t),fe=!1,ae(Y.g,0,.2);let s=Y;s.t=setTimeout(()=>s.a.pause(),230)}k&&(k=0,H.a.pause(),B())}let Pe=!1,W=!1;function ee(s){if(W=s,!Q)return;let b=Math.
min(s&&d.baja!==!1?.18:1,k?.3:1,Pe?.3:1);b!==v&&(q.gain.setTargetAtTime(b,Q.currentTime,b<v?Pe?.03:.09:.5),v=b);let L=ue(d.volSep,80)*(s&&d.baja!==!1?.5:1);L!==Be&&(T.gain.setTargetAtTime(L,Q.currentTime,.1),Be=L)}let Be=-1,
J=s=>{Pe!==s&&(Pe=s,ee(W))};function Te(){if(!Ve()||fe)return;let s=Y;fe=!0,clearTimeout(s.t),ae(s.g,0,1.3),s.t=setTimeout(()=>{s.a.pause(),fe=!1,oe(),e.sinMusica()},1360),oe()}function ye(){if(!Ve()||fe)return!1;let s=Y,
b=s.a,L=performance.now(),ve=1500;fe=!0,clearTimeout(s.t);let _e=Ze=>{b.preservesPitch=b.webkitPreservesPitch=b.mozPreservesPitch=Ze};_e(!1);let D=Q.currentTime,te=s.g.gain;te.cancelScheduledValues(D),te.setValueAtTime(te.
value,D),te.setValueAtTime(1,D+ve/1e3-.35),te.linearRampToValueAtTime(0,D+ve/1e3);let ke=setInterval(()=>{let Ze=(performance.now()-L)/ve;if(Ze<1&&Y===s&&fe){try{b.playbackRate=Math.max(.07,Math.pow(1-Ze,1.25))}catch{}return}
clearInterval(ke);try{b.playbackRate=1}catch{}_e(!0),!(Ze<1)&&(b.pause(),s.m=null,fe=!1,O[R+1]&&R++,ea(),le(),e.sinMusica())},16);return oe(),!0}function Ue(){let s=O[R];return Ve()&&!fe?s:!s||F||s.id&&de.e==="cerrada"?null:
(se(),s)}let Fe=()=>{O[R+1]&&pe(R+1)};function oa(s,b){E(),aa();let L=F||Ve()&&!fe?R+1:Math.max(R,0);O.splice(L,0,Object.assign({},s,{e:b})),pe(L)}let aa=()=>{for(let s=O.length-1;s>=0;s--)O[s].e&&qe(s)};function ea(){let s=O[R],
b=O.filter(L=>L.e&&!(Y&&Y.m===L));b.length&&(b.forEach(L=>O.splice(O.indexOf(L),1)),R=O.includes(s)?O.indexOf(s):Math.min(R,O.length-1),O.length||(F=!1))}let Ce=s=>s.forEach(b=>{b&&b.id&&X(b)}),i=()=>O.filter(s=>s.id&&!s.
e).slice(0,80).map(({id:s,t:b,a:L,s:ve,art:_e})=>({id:s,t:b,a:L,s:ve,art:_e})),V=()=>{d.fila=i(),C()};function N(s){for(let b=O.length-1;b>=0;b--)qe(b);s.forEach(b=>O.push(Object.assign({},b))),R=O.length?0:-1,F=!1,V(),P(),
le()}function Z(s){O.push(s),R<0?R=0:F&&!Ve()&&(R=O.length-1,F=!1),V(),P(),le()}function Oe(s){for(let b of s){if(b.type&&!/^(audio|video)\//.test(b.type))continue;let L={f:b,t:u(b.name.replace(/\.[^.]+$/,""))||b.name,a:"\
De este equipo",s:0},ve=new Audio;ve.preload="metadata",ve.onloadedmetadata=()=>{isFinite(ve.duration)&&(L.s=ve.duration,le()),ve.removeAttribute("src")},ve.src=l(L),Z(L)}}function qe(s){let b=O[s];if(b){if(Y&&Y.m===b){let L=Y;
clearTimeout(L.t),fe=!1,ae(L.g,0,.3),L.m=null,L.t=setTimeout(()=>{L.a.pause(),Ve()||e.sinMusica()},320)}O.splice(s,1),b.u&&setTimeout(()=>URL.revokeObjectURL(b.u),800),(s<R||R>=O.length)&&(R=O.length?Math.max(R-1,0):-1),
V(),le()}}function Je(s,b){if(b<0||b>=O.length||b===s)return;let L=O[R],[ve]=O.splice(s,1);O.splice(b,0,ve),R=O.indexOf(L),V(),P(),M()}let da=s=>Je(s,s<R?R:R+1),ta=s=>s.e===1?"Tu entrada":s.e?"Tu despedida":s.a,x=!1;function n(s,b,L){
if(s.button)return;s.preventDefault();let ve=s.currentTarget,_e=[...a("lista").children],D=_e.length>1?Math.abs(_e[1].offsetTop-_e[0].offsetTop):b.offsetHeight,te=s.clientY,ke=L;x=!0;try{ve.setPointerCapture(s.pointerId)}catch{}
b.classList.add("cb-lleva");let Ze=Ea=>{let Ta=Ea.clientY-te;b.style.transform=`translateY(${Ta}px)`,ke=Math.max(0,Math.min(_e.length-1,L+Math.round(Ta/D))),_e.forEach((xa,Za)=>{xa!==b&&(xa.style.transform=Za>L&&Za<=ke?`\
translateY(${-D}px)`:Za<L&&Za>=ke?`translateY(${D}px)`:"")})},va=()=>{ve.removeEventListener("pointermove",Ze),x=!1,ke!==L?Je(L,ke):M()};ve.addEventListener("pointermove",Ze),ve.addEventListener("pointerup",va,{once:!0}),
ve.addEventListener("pointercancel",va,{once:!0})}function M(){if(x)return;let s=a("lista");s.textContent="",O.forEach((L,ve)=>{let _e=h("li",ve===R?"on":ve<R?"ya":""),D=h("button","cb-mango"),te=h("button","cb-cancion"),
ke=h("button","cb-x"),Ze=h("span"),va=ve===R?"Ahora":ve===R+1?"Sigue":"";D.innerHTML=o.mango,D.setAttribute("aria-label","Mover «"+L.t+"»: arrastra, o usa las flechas"),D.onpointerdown=Ta=>n(Ta,_e,ve),D.onkeydown=Ta=>{
let xa=Ta.key==="ArrowUp"?-1:Ta.key==="ArrowDown"?1:0;if(!xa)return;Ta.preventDefault(),Je(ve,ve+xa);let Za=s.children[Math.max(0,Math.min(O.length-1,ve+xa))];Za&&Za.firstChild.focus()};let Ea=h("small","",[ta(L),L.s?Rt(
L.s):""].filter(Boolean).join(" · "));if(va&&Ea.prepend(h("em","",va)),Ze.append(h("b","",L.t),Ea),te.append(Ze),te.setAttribute("aria-label","Tocar ya «"+L.t+"»"),te.onclick=()=>pe(ve),ke.innerHTML=o.quitar,ke.setAttribute(
"aria-label","Quitar «"+L.t+"» de la fila"),ke.onclick=()=>{L.e===2&&e.sigue(),qe(ve)},_e.append(D,te),!va&&O.length>2){let Ta=h("button","cb-luego-b","Que siga");Ta.setAttribute("aria-label","Que «"+L.t+"» sea la que\
 sigue"),Ta.onclick=()=>da(ve),_e.append(Ta)}_e.append(ke),s.appendChild(_e)});let b=O.reduce((L,ve)=>L+(ve.s||0),0);a("m-cabeza").hidden=!O.length,U(a("m-total"),Di(O.length)+(b?" · "+Li(b):""))}function $(){let s=O.filter(
L=>L.f&&!L.id),b=a("m-guarda");b.hidden=!s.length||e.alAire(),!b.hidden&&(U(b.firstChild,s.length===1?"«"+s[0].t+"» es solo de este equipo: se va al cerrar la Cabina.":s.length+" canciones son solo de este equipo: se v\
an al cerrar la Cabina."),b.lastChild.onclick=()=>e.almacen().guardar(s.map(L=>L.f),L=>{s.forEach(ve=>{let _e=L.get(ve.f);_e&&Object.assign(ve,{id:_e.id,t:_e.t,a:_e.a})}),V(),le()}))}function oe(){$();let s=O[R],b=Ve(),L=O[R+
1];if(a("mini").hidden=!s||!(b||e.alAire()),a("plato").hidden=!s,a("m-vacia").hidden=!!s,!s)return;U(a("m-que"),s.t),U(a("m-quien"),Date.now()<Ke?Ye:b&&Y.espera?"Cargando…":fe?"Bajando…":ta(s)||"De la radio");let ve=a(
"m-foto"),_e=s.art||"/static/img/generic_song.jpg";ve.dataset.de!==_e&&(ve.dataset.de=_e,ve.src=_e);let D=a("m-play"),te=b&&!fe;D.dataset.va!==String(te)&&(D.dataset.va=String(te),D.firstChild.innerHTML=te?o.pausa:o.play,
U(D.lastChild,te?"Pausa":"Tocar")),a("m-sigue").disabled=!O[R+1],a("m-parar").disabled=!te,a("m-repite").setAttribute("aria-pressed",String(!!d.repite));let ke=e.despide()?"Al terminar se cierra tu programa":e.hablaLuego()?
"Al terminar se abre tu micrófono":d.repite&&!s.e?"Se repite hasta que la pares":L?d.sola===!1||We()?"Al terminar se detiene. Después: "+L.t:"Sigue: "+L.t:"No hay otra después";U(a("m-luego"),ke);let Ze=a("mini-play");
Ze.dataset.va!==String(te)&&(Ze.dataset.va=String(te),Ze.innerHTML=te?o.pausa:o.play,Ze.setAttribute("aria-label",te?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=!L,U(a("mini-que"),s.t),S=ke,r()}let le=()=>{
M(),oe()},f=!1,S="",me=()=>Ve()&&isFinite(Y.a.duration)?Math.max(0,Y.a.duration-Y.a.currentTime):0;function r(){let s=O[R];if(s){let b=Y&&Y.m===s?Y.a:null,L=b&&isFinite(b.duration)&&b.duration?b.duration:s.s||0,ve=b?b.currentTime:
0,_e=a("m-avance");f||(_e.value=L?Math.round(ve/L*1e3):0,U(a("m-va"),Rt(ve)),U(a("m-falta"),"-"+Rt(L-ve))),_e.disabled=!b,U(a("mini-luego"),(Ve()?"Quedan "+Rt(L-ve):"En pausa")+" · "+S),a("m-falta").dataset.tono=Ve()&&!d.
repite&&L-ve<20?"ojo":""}if(k){let b=a("pads").querySelector("[aria-pressed=true]"),L=H.a;b&&L.duration&&(b.querySelector("i").style.transform=`scaleX(${L.currentTime/L.duration})`,U(b.querySelector("small"),"Quedan "+Math.
ceil(L.duration-L.currentTime)+" s"))}}setInterval(r,250);let g=new Map,j=()=>(d.sep||[]).slice(0,fn);function B(){let s=a("pads"),b=j();s.textContent="",b.forEach((L,ve)=>{let _e=h("button","cb-pad");_e.dataset.k=L.k||"",
_e.setAttribute("aria-pressed",String(k===L.id)),_e.append(h("i"),h("b","",L.t),h("small","",[L.a,L.s?Math.round(L.s)+" s":""].filter(Boolean).join(" · "))),ve<9&&!m&&_e.append(h("kbd","",String(ve+1))),_e.onclick=()=>ne(
L),s.appendChild(_e)}),a("s-volumen").hidden=!b.length,U(a("s-nota"),b.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":de.e==="cerrada"?"Entra al panel en este navegador para traer los sepa\
radores de la radio.":de.e==="lista"?"Elige los que quieras tener a mano.":de.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separadores de la radio…")}function ne(s){if(E(),clearTimeout(
H.t),k===s.id){k=0,ae(H.g,0,.25),H.t=setTimeout(()=>H.a.pause(),270),B();return}e.anota("separador",{t:s.t}),k=s.id,H.g.gain.cancelScheduledValues(0),H.g.gain.value=1,H.src=g.get(s.id)||l(s),H.a.src=H.src;let b=H.a.play();
b&&b.catch(()=>{}),B(),setTimeout(he,400)}let re=!1,I=new Set;async function X(s){if(!(g.has(s.id)||I.has(s.id))){I.add(s.id);try{let b=await fetch(p+"file/"+s.id+"/play");b.ok&&g.set(s.id,URL.createObjectURL(await b.blob()))}catch{}
I.delete(s.id)}}async function he(){if(!(re||de.e!=="lista")){re=!0;for(let s of j())await X(s);re=!1}}let de={e:"nada",todas:[],grupos:[],p:null},je=async s=>{let b=await fetch(p+s,{headers:{Accept:"application/json"}});
if(b.status===401||b.status===403)throw Object.assign(new Error("sesión"),{cerrada:!0});if(!b.ok)throw new Error(String(b.status));return b.json()},Ie=s=>{let b=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(s||"");if(!b)return{
t:u(s)||"Separador",a:"",k:""};let L=bo(b[2]);return{t:zi(b[3]),a:zi(b[1]),k:/fuego/.test(L)?"fuego":/adorac/.test(L)?"adoracion":/alabanza/.test(L)?"alabanza":""}};function Me(){return de.e==="cargando"||de.e==="lista"?
de.p:(de.e="cargando",ce(),de.p=Promise.all([je("files"),je("playlists").catch(()=>[])]).then(([s,b])=>{let L=new Set(b.filter(D=>D.is_enabled&&D.description!==Ot).map(D=>D.id)),ve=new Intl.Collator("es",{numeric:!0,sensitivity:"\
base"});de.todas=(Array.isArray(s)?s:s.rows||[]).map(D=>{let te=[...new Set((D.playlists||[]).filter(xa=>!L.size||L.has(xa.id)).map(xa=>zs(xa.name)).concat(/^10_programas\//i.test(D.path||"")?["Mis grabaciones"]:[]))],ke=/^10_programas\//i.
test(D.path||""),Ze=ke&&(po(D.title)||D.title),va=te.includes("Separadores")?Ie(D.title):null,Ea=Ze||(va?va.t:u(D.title))||String(D.path||"").split("/").pop().replace(/\.[^.]+$/,""),Ta=Ze?po(D.title)?"En vivo":D.artist||
"Tuyo":va?va.a:u(D.artist)||"";return{id:D.id,t:Ea,a:Ta,s:D.length||0,art:D.art?String(D.art).replace(/^https?:\/\/[^/]+/,""):"",g:te,k:va?va.k:"",n:va?D.artist||"":Ea,q:bo([Ea,Ta,D.title,D.artist,D.album].concat(te).join(
" "))}}).sort((D,te)=>ve.compare(D.n,te.n));let _e=new Map;de.todas.forEach(D=>D.g.forEach(te=>_e.set(te,(_e.get(te)||0)+1))),de.grupos=ho.map(D=>D[1]).filter(D=>_e.has(D)).concat([..._e.keys()].filter(D=>!ho.some(te=>te[1]===
D))).map(D=>[D,_e.get(D)]),de.e="lista",d.sep||(d.sep=de.todas.filter(D=>D.g.includes("Separadores")).slice(0,8).map(Qa),C())}).catch(s=>{de.e=s.cerrada?"cerrada":"error"}).then(()=>{ce(),B()}))}let na=s=>Z({id:s.id,t:s.
t,a:s.a,s:s.s}),ra=s=>j().some(b=>b.id===s),fa=()=>j().length<fn,Oa=s=>{d.sep=j().filter(b=>b.id!==s),C(),B()};function La(s){return!d.sep&&de.e!=="error"&&de.e!=="cerrada"?(Promise.resolve(Me()).then(()=>{d.sep=d.sep||[],
La(s)}),!0):ra(s.id)?!0:fa()?(d.sep=j().concat([Qa(s)]),C(),B(),he(),!0):!1}let Ka=()=>{de.e==="lista"&&(de.e="nada",Me())};function Ga(s,b){[...O,...j()].forEach(L=>{L.id===s&&(L.t=b)}),V(),le(),B(),Ka(),e.renombrada(s,
b)}function Ya(s){let b=[].concat(s);d.sep=j().filter(L=>!b.includes(L.id)),C(),B();for(let L=O.length-1;L>=0;L--)b.includes(O[L].id)&&qe(L);Ka(),e.olvidadas(b)}function it(){je("playlists").catch(s=>{if(!s.cerrada)return;
let b=de.e==="cerrada";de.e="cerrada",B(),e.alAire()?b||e.cerrada():Ja("fila")})}let Fa=()=>{(de.e==="cerrada"||de.e==="error")&&(de.e="nada",Me())};document.addEventListener("visibilitychange",()=>{!document.hidden&&de.
e==="cerrada"&&Fa()});let Qa=({id:s,t:b,a:L,s:ve,k:_e})=>({id:s,t:b,a:L,s:ve,k:_e}),Ia=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{return!1}},Va="fila",wa="",Ba="",pa=80,
Aa=null,sa=null;function Da(s,b,L){sa={titulo:s,id:b,fn:L},Ja("una")}function Ja(s){Va=s,wa=s==="fila"?"":"Separadores",Ba="",pa=80,a("busca").value="",a("bib").hidden&&(Aa=Ia()?document.activeElement:null,e.atras.abrir(
Ha)),a("bib-alm").hidden=s==="sep",U(a("bib-t"),s==="sep"?"Elige tus separadores":s==="una"?sa.titulo:"Canciones de la radio"),a("bib-borra").hidden=s==="una",U(a("bib-listo"),s==="una"?"Dejarla como está":"Listo"),a("b\
ib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0,Fa(),Me(),ce(),a(m?"bib-x":"busca").focus({preventScroll:!0})}function Ha(){a("bib").hidden||(He(),a("bib").hidden=!0,e.tapar(!1),e.atras.cerrar(Ha),Aa?Aa.focus({preventScroll:!0}):
document.activeElement&&document.activeElement.blur())}let et=s=>Va==="una"?s.id===sa.id:Va==="sep"?j().some(b=>b.id===s.id):O.some(b=>b.id===s.id);function c(s,b){let L=et(b);s.classList.toggle("on",L);let ve=s.querySelector(
".cb-signo");ve.innerHTML=L?o.bien:o.mas,s.querySelector(".cb-cancion").setAttribute("aria-label",(Va==="una"?L?"Dejar ":"Elegir ":Va==="sep"?L?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+b.t+"»")}function z(s){let b=h(
"li"),L=h("button","cb-redondo cb-oir"),ve=h("button","cb-cancion"),_e=h("span");return b.dataset.id=s.id,L.innerHTML=De(s.id)?o.pausa:o.play,L.setAttribute("aria-label","Oír antes «"+s.t+"», solo tú"),L.onclick=()=>Qe(
s),_e.append(h("b","",s.t),h("small","",[s.a,Rt(s.s)].filter(Boolean).join(" · "))),ve.append(_e,h("i","cb-signo")),ve.onclick=()=>{if(Va==="una"){let D=sa.fn;Ha(),D({id:s.id,t:s.t,a:s.a,s:s.s,art:s.art});return}if(Va===
"fila")Z({id:s.id,t:s.t,a:s.a,s:s.s,art:s.art});else if(et(s))d.sep=j().filter(D=>D.id!==s.id),C(),B();else if(j().length>=fn){U(a("bib-cuenta"),`Caben ${fn}: quita uno para poner otro.`);return}else d.sep=j().concat([Qa(
s)]),C(),B(),he();c(b,s),G()},b.append(L,ve),c(b,s),b}function G(){let s=O.length,b=O.reduce((L,ve)=>L+(ve.s||0),0);U(a("bib-cuenta"),de.e!=="lista"?"":Va==="una"?"Toca la que quieras. Con ▶ la oyes antes, solo tú.":Va===
"sep"?j().length+" de "+fn+" a mano":s?"En tu fila: "+Di(s)+" · "+Li(b):"Toca una canción para agregarla")}function ce(){if(a("bib").hidden)return;let s=a("canciones"),b=a("bib-dice"),L=a("grupos"),ve=de.e==="lista";if(s.
textContent="",b.textContent="",L.textContent="",a("busca").disabled=!ve,G(),!ve){let te=h("p","",de.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navegador. La cabina qu\
eda abierta: al volver, aparecen aquí.":de.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(b.appendChild(te),de.e==="cerrada"){let ke=h("a","c\
b-fuerte","Entrar al panel");ke.href="/login",ke.target="_blank",ke.rel="noopener",b.appendChild(ke)}if(de.e!=="cargando"){let ke=h("button","cb-suave",de.e==="cerrada"?"Ya entré":"Intentar otra vez");ke.onclick=()=>{Fa()},
b.appendChild(ke)}return}Va==="una"&&wa==="Separadores"&&!de.grupos.some(te=>te[0]===wa)&&(wa=""),[["",de.todas.length]].concat(de.grupos).forEach(([te,ke])=>{let Ze=h("button","",(te||"Todas")+" "+ke);Ze.setAttribute("a\
ria-pressed",String(te===wa)),Ze.onclick=()=>{wa=te,pa=80,ce(),s.scrollTop=0},L.appendChild(Ze)});let _e=bo(Ba).split(/\s+/).filter(Boolean),D=de.todas.filter(te=>(!wa||te.g.includes(wa))&&_e.every(ke=>te.q.includes(ke)));
D.length||b.appendChild(h("p","",Ba?`No encuentro «${Ba}»${wa?" en "+wa:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),D.slice(0,pa).forEach(te=>s.appendChild(z(te))),s.dataset.hay=String(D.length>pa)}a("ca\
nciones").addEventListener("scroll",s=>{let b=s.currentTarget;if(b.dataset.hay==="true"&&b.scrollTop+b.clientHeight>b.scrollHeight-500){let L=b.scrollTop;pa+=80,ce(),b.scrollTop=L}},{passive:!0});function ze(){a("cancion\
es").querySelectorAll("li").forEach(s=>{let b=De(s.dataset.id);s.firstChild.innerHTML=b?o.pausa:o.play,s.firstChild.classList.toggle("on",b)})}let De=s=>e.oir().es("c"+s)&&e.oir().suena();function Qe(s){let b=e.oir();if(De(
s.id)){b.parar();return}b.tocar({k:"c"+s.id,t:s.t,a:s.a,foto:s.art,u:l(s),s:s.s}),U(a("bib-cuenta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+s.t+"». Esto no sale al aire.")}
function He(){let s=e.oir(),b=s.va();b&&b.k[0]==="c"&&s.parar()}function Xe(){if(a("bib").hidden)return;let s=e.oir().va();ze(),(!s||s.k[0]!=="c")&&G()}a("m-vol").value=d.volMus==null?60:d.volMus,a("s-vol").value=d.volSep==
null?80:d.volSep,a("m-baja").checked=d.baja!==!1,a("m-sola").checked=d.sola!==!1,a("m-play").onclick=se,a("m-sigue").onclick=()=>pe(R+1),a("m-parar").onclick=Se,a("m-repite").onclick=()=>{d.repite=!d.repite,C(),K()},a("m\
ini-play").onclick=se,a("mini-otra").onclick=()=>pe(R+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=s=>{d.volMus=Number(s.target.value),C(),Q&&A.gain.setTargetAtTime(d.volMus/100,Q.currentTime,.03)},a("\
s-vol").oninput=s=>{d.volSep=Number(s.target.value),C()},a("m-baja").onchange=s=>{d.baja=s.target.checked,C()},a("m-sola").onchange=s=>{d.sola=s.target.checked,C(),oe()},a("m-avance").oninput=s=>{let b=Y&&Y.a;if(!b||!isFinite(
b.duration))return;f=!0;let L=Number(s.target.value)/1e3*b.duration;U(a("m-va"),Rt(L)),U(a("m-falta"),"-"+Rt(b.duration-L))},a("m-avance").onchange=s=>{let b=Y&&Y.a;f=!1,b&&isFinite(b.duration)&&(b.currentTime=Math.min(Number(
s.target.value)/1e3*b.duration,b.duration-1))},a("m-vaciar").onclick=()=>{let s=Ve()?Y.m:null;for(let b=O.length-1;b>=0;b--)O[b]!==s&&qe(b);s||(R=-1,le())},a("m-radio").onclick=()=>Ja("fila"),a("s-elige").onclick=()=>Ja(
"sep"),a("archivos").onchange=s=>{Oe(s.target.files),s.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=Ha,a("bib-sube").onclick=()=>{Ha(),e.almacen().subir()},a("bib-borra").onclick=()=>{Ha(),e.almacen().ver(!0)},
a("bib").addEventListener("click",s=>{s.target.id==="cb-bib"&&Ha()});let la=0;a("busca").oninput=s=>{clearTimeout(la);let b=s.target.value.trim();la=setTimeout(()=>{Ba=b,pa=80,ce(),a("canciones").scrollTop=0},120)},a("bu\
sca").onkeydown=s=>{s.key==="Enter"&&s.target.blur()},a("m-foto").onerror=s=>{let b=s.target;b.src.indexOf("generic_song")<0&&(b.src="/static/img/generic_song.jpg")};function ga(s){if(!a("bib").hidden)return s.key==="Esc\
ape"?(Ha(),!0):!1;if(s.repeat&&/^[ 1-9]$/.test(s.key))return s.key===" "&&Ia()?!1:(s.preventDefault(),!0);if(s.key===" "&&O.length&&!Ia())return s.preventDefault(),document.activeElement&&document.activeElement.blur(),se(),
!0;let b=/^[1-9]$/.test(s.key)?j()[Number(s.key)-1]:null;return b?(ne(b),!0):!1}return le(),B(),setTimeout(Me,700),{conectar:we,nivelar:ee,agachar:J,hacerSitio:Te,frenar:ye,seguirla:Ue,otra:Fe,alternar:se,pausar:Ee,oido:Xe,
callar:ge,alDia:K,queda:me,precargar:he,tecla:ga,cerrar:Ha,abierta:()=>!a("bib").hidden,meter:na,cortina:oa,sinCortinas:aa,traer:Ce,elegir:Da,ponerFila:N,fila:i,solas:()=>O.filter(s=>!s.id).length,ponerSep:La,quitarSep:Oa,
tieneSep:ra,hayHueco:fa,refrescar:Ka,renombrar:Ga,olvidar:Ya,cancion:()=>Ve()&&!fe?Y.m:null,separador:()=>k,_:()=>({lista:O.map(s=>s.t),e:O.map(s=>s.e||0),i:R,suena:Ve(),bib:de.e,todas:de.todas.length,va:Y?Y.a.currentTime:
0,nivel:v,guardados:g.size,plato:Y===be?"A":Y===ie?"B":""})}}var Vi="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",pn=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Ui=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Ni={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},Ds=[["platillo","Platillo","",{}]],Ii=([e,a,o,w],d)=>Object.assign({id:e,
n:a,d:o,g:d},d==="fondos"?{fondo:!0}:{},w),zn=Object.keys(Ni).flatMap(e=>Ni[e].map(a=>Ii(a,e))).concat(Ds.map(e=>Ii(e,"")));var wo='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',xs='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',yo=12,Ps=30*1048576,Bi=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${wo}Favoritos</button>${pn.map(([a,o,w])=>`<button type="button" \
data-grupo="${a}" data-k="${w}" aria-pressed="false">${o}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${wo}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${xs}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Hi(e){let{$:a,O:o,recordar:w,motor:d,movil:C}=e,
E=window.AF_SONIDOS||Vi,u=null,m,p,l,h,U,Q=!1,A="",q=!1,T=[],be=null,ie=0,H=new Map,Y=new Map,fe=new Set,F=new Map,v=new Set,k=()=>o.favs||Ui,O=new Map(zn.map(x=>[x.id,x])),R=x=>O.get(x)||T.find(n=>n.id===x),ue=(x,n,M)=>{
let $=u.currentTime,oe=x.gain,le=oe.value;oe.cancelScheduledValues($),oe.setValueAtTime(le,$),oe.linearRampToValueAtTime(n,$+M)},ae=x=>Math.pow(x/80,1.5),we=()=>ae(o.volSon==null?80:o.volSon),$e=()=>.55*ae(o.volFon==null?
80:o.volFon);function We(x,n){u=x.ctx,m=x.G,U=n,p=m(we()),l=m($e()),h=m(1),p.connect(U),l.connect(h),h.connect(U);let M=m(1);return p.connect(M),h.connect(M),M}let Ve=x=>new Promise((n,M)=>{let $=u.decodeAudioData(x,n,M);
$&&$.then&&$.then(n,M)});async function Ee(x){if(x.mio)return x.blob.arrayBuffer();let n=E+(x.archivo||x.id)+".mp3",M=null;try{M=await caches.open("af-sonidos");let oe=await M.match(n);if(oe)return oe.arrayBuffer()}catch{}
let $=await fetch(n,{credentials:"omit"});if(!$.ok)throw new Error(String($.status));return M&&M.put(n,$.clone()).catch(()=>{}),$.arrayBuffer()}function pe(x){if(H.has(x)){let $=H.get(x);return H.delete(x),H.set(x,$),Promise.
resolve($)}if(Y.has(x))return Y.get(x);let n=R(x),M=Ee(n).then(Ve).then($=>{Y.delete(x),v.delete(x),H.set(x,$);let oe=C?26:70;if(n.fondo)for(let le of H.keys())le!==x&&R(le)&&R(le).fondo&&!F.has(le)&&H.delete(le);for(let le of H.
keys()){if(H.size<=oe)break;!F.has(le)&&!k().includes(le)&&H.delete(le)}return $},$=>{throw Y.delete(x),$});return Y.set(x,M),M}let xe=0;function K(){if(!u||xe)return;let x=k().concat(J().map(n=>n.id),C?[]:zn.map(n=>n.id)).
find(n=>{let M=R(n);return M&&!M.fondo&&!H.has(n)&&!v.has(n)});x&&(xe=1,pe(x).catch(()=>{v.add(x)}).then(()=>{xe=0,setTimeout(K,30)}))}async function P(x){let n=R(x);if(n){if(d(),F.has(x)){n.remate&&!F.get(x).cae?Ne(x):Le(
x);return}if(fe.delete(x)){Ce(x);return}if(n.frena&&e.frenar&&!Q&&e.frenar()){i(x,1.5);return}if(!H.has(x)){fe.add(x),v.delete(x),Ce(x);let M=Date.now();try{await pe(x)}catch{let oe=fe.delete(x);v.add(x),Ce(x),oe&&ea("«"+
n.n+"» no se pudo bajar. Revisa tu internet y tócalo otra vez.","mal");return}if(!fe.delete(x))return;if(Date.now()-M>(n.fondo?9e3:2500)){Ce(x),ea("«"+n.n+"» ya está listo. Tócalo otra vez.");return}}se(n,H.get(x)),
n.remate&&pe(n.remate).catch(()=>{})}}function se(x,n){!Q&&!x.fondo&&e.anota("sonido",{t:x.n,g:x.mio?"Los míos":(pn.find(le=>le[0]===x.g)||[])[1]});let M=u.createBufferSource(),$=m(x.fondo?0:x.gana||1),oe={n:M,g:$,s:x,t:0};
if(M.buffer=n,M.connect($),$.connect(x.fondo?l:p),x.vuelta||x.fondo){let[le,f]=x.vuelta||[0,n.duration];M.loop=!0,M.loopStart=le,M.loopEnd=f}if(x.fondo){for(let[le,f]of F)f.s.fondo&&Le(le,1.4);Q||(e.calla(),o.ultFon=x.id,
w()),ue($,x.gana||1,.9),M.start(0,x.vuelta?x.vuelta[0]:0)}else M.start(),M.loop||(oe.t=setTimeout(()=>Se(x.id,oe),n.duration*1e3),oe.cola=setTimeout(()=>{oe.cae=!0,Ke()},Math.max(150,(n.duration-Math.min(1.2,n.duration*.3))*
1e3)));F.set(x.id,oe),oe.desde=Date.now(),oe.dura=M.loop?0:n.duration,Ke(),Ce(x.id),e.pintar()}let Se=(x,n)=>{if(F.get(x)===n){F.delete(x);try{n.g.disconnect()}catch{}Ke(),Ce(x),e.pintar()}};function Le(x,n){let M=F.get(
x);if(!M)return;clearTimeout(M.t),clearTimeout(M.cola);let $=n||(M.s.fondo?1.6:.16);ue(M.g,0,$),F.delete(x),setTimeout(()=>{try{M.n.stop(),M.g.disconnect()}catch{}},$*1e3+60),Ke(),Ce(x),e.pintar()}function Ne(x){let n=R(
x).remate;Le(x,.12),pe(n).then(M=>se(Object.assign({},R(n),{id:x}),M)).catch(()=>{})}let Ye=x=>{fe.clear();for(let n of[...F.keys()])Le(n,x);Ue()},Ke=()=>e.agachar(!Q&&[...F.values()].some(x=>!x.s.fondo&&!x.cae));function ge(x){
if(!u)return;let n=(x?.42:1)*([...F.values()].some(M=>!M.s.fondo&&!M.cae)?.5:1);n!==be&&(h.gain.setTargetAtTime(n,u.currentTime,be==null||n<be?.12:.6),be=n)}let Pe=()=>{for(let x of F.values())if(x.s.fondo)return x.s;return null},
W=()=>R(o.ultFon)&&R(o.ultFon).fondo?o.ultFon:"fondo-oracion";async function ee(){if(!Pe()){let x=W(),n=await pe(x);Pe()||se(R(x),n)}return Pe()}let Be=x=>{let n=Pe();n&&Le(n.id,x||1.6)};function J(){return A==="favorito\
s"?k().map(R).filter(Boolean):A==="mios"?T:zn.filter(x=>x.g===A)}let Te=x=>x.mio?"mio":(pn.find(n=>n[0]===x.g)||[])[2],ye=x=>fe.has(x.id)?"Cargando…":v.has(x.id)?"No se pudo bajar":F.has(x.id)&&x.remate&&!F.get(x.id).cae?
"Toca: platillo":F.has(x.id)&&x.fondo?"Sonando":x.d||"";function Ue(){let x=a("sonidos"),n=J(),M=k();x.textContent="",x.dataset.elige=String(q),n.forEach((oe,le)=>{let f=document.createElement("button"),S=(r,g)=>{let j=document.
createElement(r);return g&&(j.textContent=g),f.append(j),j};f.type="button",f.className="cb-pad",f.dataset.sonido=oe.id,f.dataset.k=Te(oe),oe.fondo&&(f.dataset.fondo=""),S("i"),S("b",oe.n),S("small");let me=S("em");if(me.
innerHTML=wo,me.hidden=!M.includes(oe.id)||A==="favoritos",A==="favoritos"&&!C&&le<9&&!q&&S("kbd","⇧"+(le+1)),f.onclick=()=>q?N(oe.id):P(oe.id),x.append(f),q&&oe.mio){let r=document.createElement("div");r.className="cb\
-mio",r.innerHTML='<input type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[g,
j]=r.querySelectorAll("input");g.value=oe.n,j.checked=!!oe.fondo,g.onchange=()=>{oe.n=g.value.trim()||oe.n,Oe(oe)},j.onchange=()=>{Le(oe.id),oe.fondo=j.checked,Oe(oe)},r.lastChild.onclick=()=>qe(oe),x.append(r)}Ce(oe.id)});
let $=A==="mios"&&!T.length?"Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":A==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canció\
n, el fondo se va.":q?"Toca los que quieras tener a mano. Hasta "+yo+".":A==="favoritos"&&!n.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(oa),aa($),a("son-elige").setAttribute("aria-press\
ed",String(q)),a("son-elige").lastChild.textContent=q?"Listo":A==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(oe=>oe.setAttribute("aria-pressed",String(oe.dataset.grupo===
A)))}let Fe="",oa=0,aa=x=>{Fe=x;let n=a("son-nota");n.dataset.tono="",n.textContent=x,n.hidden=!x},ea=(x,n)=>{let M=a("son-nota");M.hidden=!1,M.dataset.tono=n||"",M.textContent=x,clearTimeout(oa),oa=setTimeout(()=>aa(Fe),
6e3)};function Ce(x){let n=a("sonidos").querySelector('[data-sonido="'+x+'"]'),M=R(x);if(!n||!M)return;let $=F.get(x),oe=n.firstChild;if(n.setAttribute("aria-pressed",String(!!$)),n.toggleAttribute("data-espera",fe.has(x)),
n.toggleAttribute("data-sigue",!!$&&!$.dura),n.querySelector("small").textContent=ye(M),oe.style.transition="none",oe.style.transform="",$&&$.dura){let le=(Date.now()-$.desde)/1e3;oe.style.transform=`scaleX(${Math.min(1,
le/$.dura)})`,oe.offsetWidth,oe.style.transition="transform "+Math.max(0,$.dura-le)+"s linear",oe.style.transform="scaleX(1)"}}let i=(x,n)=>{let M=a("sonidos").querySelector('[data-sonido="'+x+'"]');M&&(M.setAttribute("a\
ria-pressed","true"),setTimeout(()=>Ce(x),n*1e3))},V=x=>{A=x,o.grupoSon=x,w(),Ue(),K()};function N(x){let n=k().slice(),M=n.indexOf(x);if(M>=0)n.splice(M,1);else if(n.length>=yo){ea("Ya tienes "+yo+". Quita uno para pone\
r otro.","ojo");return}else n.push(x);o.favs=n,w();let $=a("sonidos").scrollTop;Ue(),a("sonidos").scrollTop=$}let Z=(x,n)=>new Promise((M,$)=>{let oe=indexedDB.open("af-cabina",1);oe.onupgradeneeded=()=>oe.result.createObjectStore(
"sonidos",{keyPath:"id"}),oe.onerror=()=>$(oe.error),oe.onsuccess=()=>{let le=oe.result,f=le.transaction("sonidos",x),S=n(f.objectStore("sonidos"));f.oncomplete=()=>{le.close(),M(S&&S.result)},f.onabort=f.onerror=()=>{le.
close(),$(f.error)}}}),Oe=({id:x,n,d:M,fondo:$,gana:oe,blob:le,cuando:f})=>Z("readwrite",S=>S.put({id:x,n,d:M,fondo:$,gana:oe,blob:le,cuando:f,mio:!0})).catch(()=>ea("No se pudo guardar en este equipo.","mal"));async function qe(x){
Le(x.id),T=T.filter(n=>n!==x),H.delete(x.id),o.favs&&(o.favs=o.favs.filter(n=>n!==x.id),w()),Ue(),await Z("readwrite",n=>n.delete(x.id)).catch(()=>{})}function Je(x){let n=x.getChannelData(0),M=x.numberOfChannels>1?x.getChannelData(
1):n,$=Math.round(x.sampleRate*.4),oe=0,le=0;for(let f=0;f<n.length;f+=$>>1){let S=0,me=Math.min(n.length,f+$);for(let r=f;r<me;r++){let g=n[r],j=M[r];S+=g*g+j*j;let B=Math.max(Math.abs(g),Math.abs(j));B>le&&(le=B)}oe=Math.
max(oe,S/(2*$))}return Math.min(6,.26/(Math.sqrt(oe)+1e-6),1.3/(le+1e-6))}async function da(x){d();let n=0,M=null;for(let $ of x){if($.size>Ps){ea("«"+$.name+"» pesa demasiado: hasta 30 MB.","mal");continue}ea("Prepara\
ndo «"+$.name+"»…");try{let oe=await Ve(await $.arrayBuffer()),le="mio-"+Date.now().toString(36)+n,f=($.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);M={id:le,
n:f.charAt(0).toUpperCase()+f.slice(1),d:oe.duration<60?Math.max(1,Math.round(oe.duration))+" s":Math.round(oe.duration/60)+" min",fondo:oe.duration>45,gana:Je(oe),blob:$,cuando:Date.now(),mio:!0},await Oe(M),T.push(M),H.
set(le,oe),n++}catch{ea("«"+$.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}n&&(A="mios",o.grupoSon=A,w(),Ue(),ta(),ea(n===1?"«"+M.n+"» quedó en «Míos».":n+" sonidos quedaron en «Míos»\
."))}Z("readonly",x=>x.getAll()).then(x=>{T=(x||[]).sort((n,M)=>n.cuando-M.cuando),Ue()}).catch(()=>{});function ta(){let x=a("son-g"),n=x.querySelector("[aria-pressed=true]");n&&x.scrollTo({left:n.offsetLeft-x.offsetLeft-
(x.clientWidth-n.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(x=>{x.onclick=()=>{V(x.dataset.grupo),ta()}}),a("son-elige").onclick=()=>{q=!q,Ue()},a("son-mas").querySelector(
"input").onchange=x=>{let n=[...x.target.files];x.target.value="",n.length&&da(n)},a("e-vol").value=o.volSon==null?80:o.volSon,a("e-vol").oninput=x=>{o.volSon=Number(x.target.value),w(),u&&p.gain.setTargetAtTime(we(),u.currentTime,
.03)},a("e-fon").value=o.volFon==null?80:o.volFon,a("e-fon").oninput=x=>{o.volFon=Number(x.target.value),w(),u&&l.gain.setTargetAtTime($e(),u.currentTime,.03)},A=["favoritos",...pn.map(x=>x[0])].includes(o.grupoSon)?o.grupoSon:
"favoritos",Ue(),{conectar:We,preparar:K,tocar:P,parar:Le,pararTodo:Ye,pararFondo:Be,nivelar:ge,fondo:Pe,acompana:ee,alistarFondo:()=>pe(W()).catch(()=>{}),suenan:()=>Q?0:F.size,largo:()=>[...F.values()].some(x=>!x.dura||
x.dura>2.5),probar:x=>{Q=x,Ye(.05)},favorito:x=>{let n=k()[x];n&&P(n)},_:()=>({vivos:[...F.keys()],hechos:H.size,pide:[...fe],fallo:[...v],grupo:A,favs:k(),mios:T.map(x=>({id:x.id,n:x.n,gana:x.gana,fondo:x.fondo})),fondo:(Pe()||
{}).id||"",volumen:p?p.gain.value:0,baja:h?h.gain.value:1})}}var Fi=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],_s=["Suave","Normal","Fuerte"],Gi=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${Bi(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Fi.map(([a,o,w])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${o}</b><small>${w}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${_s.map((a,o)=>`<button type="button" data-fuerza="${o}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,Os=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,Eo=new WeakMap;async function $i(e){if(!Eo.has(e)){let a=URL.createObjectURL(new Blob([Os],{type:"text/javas\
cript"}));Eo.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await Eo.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function Rs(e,a){let o=Math.
round(a*e.sampleRate),w=e.createBuffer(2,o,e.sampleRate);for(let d=0;d<2;d++){let C=w.getChannelData(d),E=0;for(let u=0;u<o;u++){let m=u/o,p=.5*Math.pow(1-m,1.5)+.05;E+=(Math.random()*2-1-E)*p,C[u]=E/Math.sqrt(p)*Math.pow(
10,-3*m)*Math.min(1,u/500)}}return w}function Ns(e){let a=e.sampleRate*3,o=e.createBuffer(1,a,e.sampleRate),w=o.getChannelData(0);for(let d=0;d<a;d++)w[d]=(Math.random()*2-1)*.1;for(let d=0;d<46;d++){let C=Math.floor(Math.
random()*(a-300)),E=Math.pow(Math.random(),3)*1.6+.25;for(let u=0;u<120;u++)w[C+u]+=(Math.random()*2-1)*E*Math.exp(-u/16)}return o}var Is=e=>{let a=new Float32Array(1025);for(let o=0;o<1025;o++)a[o]=Math.tanh(e*(o/512-1))/
Math.tanh(e);return a};function Vs(e,a,o,w){let d=A=>{let q=e.createGain();return q.gain.value=A,q},C=d(1),E=d(1),u=[],m=(A,q,T,be)=>{let ie=e.createBiquadFilter();return ie.type=A,ie.frequency.value=q,T!=null&&(ie.Q.value=
T),be!=null&&(ie.gain.value=be),ie},p=(...A)=>{A.reduce((q,T)=>(q.connect(T),T))},l=(A,q)=>{let T=e.createDynamicsCompressor();return T.threshold.value=A,T.knee.value=10,T.ratio.value=q,T.attack.value=.004,T.release.value=
.16,T},h=A=>{let q=e.createWaveShaper();return q.curve=Is(A),q.oversample="2x",q},U=!1,Q=.06;if(a==="locutor")p(C,m("lowshelf",160,null,[3,5,7][o]),m("peaking",390,1,[-2,-3,-4][o]),m("peaking",3300,.9,[2.5,4,5.5][o]),m("\
highshelf",9500,null,[1,2,3][o]),l(-30,4),d([.8,.72,.64][o]),E);else if(a==="templo"){U=!0,Q=3.2;let A=e.createDelay(.1),q=e.createConvolver();A.delayTime.value=.022,q.buffer=Rs(e,3),p(C,A,m("highpass",220),m("lowpass",5200),
q,d([.45,.85,1.5][o]),E)}else if(a==="eco"){U=!0,Q=4;let A=e.createDelay(1),q=d([.3,.42,.55][o]),T=m("lowpass",3200),be=m("highpass",240);A.delayTime.value=.33,p(C,T,be,A,d([.34,.5,.68][o]),E),A.connect(q),q.connect(T)}else if(a===
"telefono")p(C,m("highpass",430),m("highpass",430),m("lowpass",3e3),m("lowpass",3e3),m("peaking",1700,1,5),l(-26,6),d([1.4,2.2,3.4][o]),h([1.2,2,3.2][o]),d([.66,.39,.26][o]),E);else if(a==="antigua"){let A=e.createDelay(
.05),q=e.createOscillator(),T=d(5e-4),be=e.createBufferSource(),ie=d([.1,.17,.28][o]),H=m("highpass",520);A.delayTime.value=.008,q.frequency.value=.9,q.connect(T),T.connect(A.delayTime),q.start(),be.buffer=Ns(e),be.loop=
!0,be.start(),p(C,l(-28,5),d([1.8,2.8,4.4][o]),h([1.6,2.6,4][o]),A,H,m("highpass",520),m("lowpass",2500),m("lowpass",2500),m("peaking",1150,1.1,4),d([.56,.4,.31][o]),E),be.connect(ie),ie.connect(H),u.push(q,be)}else a===
"profunda"&&(w.parameters.get("r").value=[.87,.8,.73][o],p(C,w,m("lowshelf",170,null,3),m("peaking",2600,.8,3),d(.8),E),Q=.08);return{e:C,s:E,seco:U,cola:Q,quitar:()=>{u.forEach(A=>{try{A.stop()}catch{}});try{E.disconnect(),
a==="profunda"&&w.disconnect()}catch{}}}}function Qi({anota:e,$:a,O:o,recordar:w,motor:d,pintar:C,yo:E,movil:u,mesa:m}){let p=null,l,h,U,Q,A,q=!1,T=0,be=!1,ie={id:o.voz==="locutor"?"locutor":"natural",rama:null,grave:null},
H={id:"natural",rama:null,grave:null},Y=()=>q?H:ie,fe=Hi({$:a,O:o,recordar:w,motor:d,movil:u,pintar:C,agachar:K=>m().agachar(K),frenar:()=>m().frenar(),calla:()=>m().hacerSitio(),anota:e}),F=(K,P)=>a("p-voz").querySelectorAll(
K).forEach(P),v=K=>{let P=(o.fuerza||{})[K];return P==null?1:P},k=(K,P,se)=>{let Se=p.currentTime,Le=K.gain,Ne=Le.value;Le.cancelScheduledValues(Se),Le.setValueAtTime(Ne,Se),Le.linearRampToValueAtTime(P,Se+se)};function O(K){
p=K.ctx,l=K.G,h=l(1),ie.seco=l(1),ie.sale=l(1),U=l(1),Q=l(1),A=l(1),H.seco=l(1),H.sale=l(0),h.connect(ie.seco),ie.seco.connect(ie.sale),ie.sale.connect(Q),Q.connect(A),H.seco.connect(H.sale),H.sale.connect(A),U.connect(K.
maestro);let P=fe.conectar(K,U);return p.audioWorklet?$i(p).then(se=>{ie.grave=se,ie.id==="profunda"&&ue(ie)}).catch(R):R(),ie.id!=="natural"&&ue(ie),{entra:h,sale:ie.sale,oreja:A,sonidos:P}}let R=()=>{be=!0,F("[data-voz\
=profunda]",K=>{K.hidden=!0}),Y().id==="profunda"&&ae("natural")};function ue(K){if(!p)return;let P=K.rama;if(K.rama=null,P)try{k(P.e,0,.03),P.seco||k(P.s,0,.03),setTimeout(()=>{(!K.rama||K.rama.id!=="profunda"||P.id!=="\
profunda")&&P.quitar();try{h.disconnect(P.e)}catch{}},P.cola*1e3+60)}catch{}if(K.id!=="natural"&&(K.id!=="profunda"||K.grave)){if(P&&P.id==="profunda"&&K.id==="profunda"){K.rama=P,K.grave.parameters.get("r").value=[.87,.8,
.73][v(K.id)],k(P.e,1,.03),k(P.s,1,.03);return}K.rama=Vs(p,K.id,v(K.id),K.grave),K.rama.id=K.id,K.rama.e.gain.value=0,h.connect(K.rama.e),K.rama.s.connect(K.sale),k(K.rama.e,1,.03)}k(K.seco,!K.rama||K.rama.seco?1:0,.03)}
function ae(K){let P=Y();K===P.id||K==="profunda"&&be||(P.id=K,q||(o.voz=K,w()),ue(P),pe(),C())}function we(K){if(K!==q){if(d(),clearTimeout(T),fe.probar(K),q=K,K)H.id=ie.id,h.connect(H.seco),!H.grave&&!be&&$i(p).then(P=>{
H.grave=P,q&&H.id==="profunda"&&ue(H)}).catch(()=>{}),ue(H),k(U,0,.01);else{H.id="natural",ue(H);try{h.disconnect(H.seco)}catch{}T=setTimeout(()=>k(U,1,.03),260)}k(H.sale,K?1:0,.04),k(Q,K?0:1,.04),pe(),C()}}let $e=()=>{let K=H.
id;we(!1),ae(K)};function We(K,P){let se=0,Se=0,Le="",Ne=!1,Ye=0,Ke=0;K.addEventListener("pointerdown",Pe=>{Pe.button||(d(),Le=Y().id,Ne=!1,Se=performance.now(),Ye=Pe.clientX,Ke=Pe.clientY,clearTimeout(se),se=setTimeout(
()=>{Ne=!0,ae(P)},Pe.pointerType==="mouse"?0:80))});let ge=Pe=>{if(!Se)return;clearTimeout(se);let W=performance.now()-Se>450;Se=0,Pe.type==="pointercancel"?Ne&&ae(Le):ae(W?Le:Le===P?"natural":P)};K.addEventListener("poi\
ntermove",Pe=>{Se&&performance.now()-Se<350&&Math.hypot(Pe.clientX-Ye,Pe.clientY-Ke)>14&&ge({type:"pointercancel"})}),K.addEventListener("pointerup",ge),K.addEventListener("pointercancel",ge),K.addEventListener("contextm\
enu",Pe=>Pe.preventDefault()),K.addEventListener("click",Pe=>{Pe.detail===0&&(d(),ae(Y().id===P?"natural":P))})}let Ve="";function Ee(K){if(K){if(Ve)return;Ve=Y().id==="eco"?"natural":Y().id,d(),ae("eco")}else Ve&&(ae(Ve),
Ve="")}function pe(){let K=E(),P=Y();F("[data-voz]",Pe=>Pe.setAttribute("aria-pressed",String(Pe.dataset.voz===P.id))),a("fuerza").hidden=P.id==="natural",F("[data-fuerza]",Pe=>Pe.setAttribute("aria-pressed",String(Number(
Pe.dataset.fuerza)===v(P.id))));let se=a("e-prueba"),Se=a("e-sacar"),Le=q?K.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis audífonos»":K.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los\
 oyentes, no",Ne=K.graba?"Ponerlo":"Sacar al aire",Ye=Ne+": "+xe(H.id);se.hidden=!K.aire,se.firstChild.checked=q,se.dataset.si=String(q),a("p-efectos").dataset.prueba=a("p-voz").dataset.prueba=String(q),se.querySelector(
"small").textContent!==Le&&(se.querySelector("small").textContent=Le),Se.hidden=!q||H.id===ie.id,Se.setAttribute("aria-label",Ye),Se.textContent!==Ne&&(Se.textContent=Ne);let Ke="Un toque lo deja puesto. Apretado, dura l\
o que aprietes."+(K.aire||K.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),ge=a("e-dice");ge.textContent!==Ke&&(ge.textContent=Ke),a("e-probar").hidden=K.aire||!K.abierto}F("[data-voz]",K=>{
K.dataset.voz==="natural"?K.onclick=()=>ae("natural"):We(K,K.dataset.voz)}),F("[data-fuerza]",K=>{K.onclick=()=>{o.fuerza=Object.assign({},o.fuerza,{[Y().id]:Number(K.dataset.fuerza)}),w(),ue(Y()),pe()}}),a("e-prueba").firstChild.
onchange=K=>we(K.target.checked),a("e-sacar").onclick=$e;function xe(K){return(Fi.find(P=>P[0]===K)||[])[1]}return pe(),{conectar:O,son:fe,dejarPrueba:()=>{q&&we(!1)},tecla:Ee,pintar:pe,voz:ae,activa:()=>ie.id,nombre:()=>xe(
ie.id),quitar:()=>{we(!1),ae("natural")},acabo:()=>{we(!1),fe.pararTodo(.3),ie.id!=="locutor"&&ae("natural")},_:()=>({activa:Y().id,enAire:ie.id,prueba:q,nivel:v(Y().id),son:fe._(),grave:!!ie.grave,aire:U?U.gain.value:1})}}var Us=[1875,2344,2812],Ao=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,Bs=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Wi=e=>new Promise(a=>setTimeout(a,e)),Ji=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Hs(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),o=a?a[1]:e,w=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+o:(Ao.test(o)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(o)?"Parlantes":o)+(w?" · "+w:"")}function Yi({$:e,O:a,recordar:o,motor:w,suave:d,hoja:C,cerrarHoja:E,avisar:u,pintar:m,abrirMic:p,yo:l}){let h=null,U=null,Q=null,A=null,q=!1,T=!1,be=!1,ie="",H="",Y="",fe=0,F=[],v=()=>a.
volOido==null?100:a.volOido,k=(Ce,i)=>{Ce.textContent!==i&&(Ce.textContent=i)};function O(Ce){h=Ce.ctx,U=Ce.G(1),Q=Ce.G(0),A=Ce.G(v()/100);let i=Ce.limitador();return Ce.voz.connect(Q),Q.connect(U),U.connect(i),i.connect(
A),A.connect(h.destination),$e(),U}function R(Ce){Ce=Ce.filter(V=>V.kind==="audiooutput"&&V.label);let i=Ce.find(V=>V.deviceId==="default");F=Ce.filter(V=>V.deviceId&&!/^(default|communications)$/.test(V.deviceId)).map(V=>({
id:V.deviceId,t:V.label,n:Hs(V.label),base:!!i&&i.label.endsWith(V.label)})),$e()}let ue=()=>F.find(Ce=>Ce.id===a.salida)||F.find(Ce=>Ce.base)||{id:"",t:"",n:""},ae=()=>F.length>1&&!!(h&&h.setSinkId),we=()=>[a.salida||""].
concat(l().mics.map(Ce=>Ce.id),F.map(Ce=>Ce.id)).join("|");async function $e(){if(!h||!h.setSinkId)return;let Ce=F.some(i=>i.id===a.salida)?a.salida:"";if(h.sinkId!==Ce){try{await h.setSinkId(Ce)}catch{if(Ce)try{await h.
setSinkId("")}catch{}}h.state!=="running"&&h.resume().catch(()=>{})}}let We=Ce=>{Ce.setSinkId&&F.some(i=>i.id===a.salida)&&Ce.setSinkId(a.salida).catch(()=>{})};function Ve(Ce,i){let V=(Z,Oe)=>{let qe=document.createElement(
"option");qe.value=Z,qe.textContent=Oe,Ce.appendChild(qe)},N=F.find(Z=>Z.base);V("",N?N.n+" (la de este equipo)":"La de este equipo"),F.forEach(Z=>{Z!==N&&V(Z.id,Z.n)}),Ce.value=F.some(Z=>Z.id===a.salida&&Z!==N)?a.salida:
"",Ce.onchange=async()=>{a.salida=Ce.value,o(),ie="",q&&d(Q,0,.005),await $e(),i()}}let Ee=()=>{let Ce=l().flujo,i=Ce&&Ce.getAudioTracks()[0].getSettings().echoCancellation;return!!i&&i!=="false"},pe=()=>T||q||!!a.oirme&&
!be,xe=()=>{l().flujo&&a.modo!=="mesa"&&!Ee()&&!pe()&&p(!0)};async function K(Ce){if(T||l().ocupado)return;if(q){a.oirme=!1,o(),se();return}a.oirme=!0,o(),T=!0,be=!1,w(),m();let i="";try{if((!l().flujo||Ee())&&!await p(!!l().
flujo))return;i=l().fase==="lista"?await Se():ie===we()||Ao.test(ue().t)?"bien":"aire"}finally{T=!1,m()}i==="bien"?P():i==="bocina"?(be=!0,xe(),Ce?u("Eso suena por la bocina. Conecta tus audífonos para oírte."):Le("boc\
ina")):i==="aire"?Le("aire"):Ce||u("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function P(){l().flujo&&(q=!0,be=!1,ie=we(),ee=Pe=ye=Te=0,ge.length=0,d(Q,1,.04),m(),
setTimeout(m,1600))}function se(){q=!1,Q&&d(Q,0,.008),m(),l().fase==="lista"&&xe()}async function Se(){for(let ta=0;ta<12&&!l().senal;ta++)await Wi(100);if(!l().senal)return"sordo";let Ce=l().crudo,i=new Float32Array(Ce.
frequencyBinCount),V=h.sampleRate/Ce.fftSize,N=Us.map(ta=>Math.round(ta/V)),Z=h.currentTime+.14,Oe=[];Ce.smoothingTimeConstant=0,N.forEach((ta,x)=>{let n=h.createOscillator(),M=h.createGain(),$=Z+x*.17;n.frequency.value=
ta*V,M.gain.setValueAtTime(0,$),M.gain.linearRampToValueAtTime(.13,$+.012),M.gain.setValueAtTime(.13,$+.09),M.gain.exponentialRampToValueAtTime(4e-4,$+.27),n.connect(M),M.connect(h.destination),n.start($),n.stop($+.3)});
for(let ta=performance.now()+1250;performance.now()<ta;await Wi(15))Ce.getFloatFrequencyData(i),Oe.push({t:h.currentTime,nota:N.map(x=>Math.max(i[x-1],i[x],i[x+1])),lado:N.map(x=>Math.max(i[x-5],i[x+5]))});if(Oe.length<20)
return"sordo";let qe=ta=>ta.sort((x,n)=>x-n)[ta.length>>1],Je=a.fuga&&a.fuga.con===we()?Math.min(-40,a.fuga.db+8):-66,da=0;fe=-99;for(let ta=0;ta<.6;ta+=.015){let x=N.map((n,M)=>{let $=Z+M*.17+ta,oe=Oe.filter(S=>S.t>=$+.02&&
S.t<=$+.1),le=Oe.filter(S=>S.t>=$-.075&&S.t<=$-.01);if(!oe.length||!le.length)return 0;let f=qe(oe.map(S=>S.nota[M]));return f>Je&&f-qe(oe.map(S=>S.lado[M]))>8&&f-qe(le.map(S=>S.nota[M]))>8?f:0}).filter(Boolean);x.length>
da&&(da=x.length,fe=Math.min(...x),Y=da+" de 3, "+Math.round(fe)+" dB, "+Math.round(ta*1e3)+" ms")}return da||(Y="ninguno"),da>1?"bocina":"bien"}function Le(Ce){let i=()=>{E(),a.oirme=!1,o()},V=()=>{E(),q&&(q=!1,d(Q,0,.008)),
K()},N=()=>{E(),be=!1,Ee()?p(!0).then(P):P()},[Z,Oe,qe]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus \
audífonos</b> y prueba otra vez.</p>",[["Ahora no",i],["Sí, son audífonos",()=>{a.fuga={con:we(),db:Math.round(fe)},o(),N()}],["Probar otra vez",V,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",l().fase==="graba"?
"<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{i(),xe()}],["Sí, oírme",N,"f\
uerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(l().fase==="lista"?
"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",l().fase==="lista"?[["Cerrar",E],["Probar",V,"fuerte"]]:[["Entendido",E,"fuerte"]]]}[Ce];C(Z,Oe+(ae()?'<label>Por dónde escucho<select id="cb-salida"></s\
elect></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),qe),e("salida")&&Ve(e("salida"),()=>{(Ce!=="aire"||Ao.test(ue().t))&&V()})}function Ne(){H||(H=we()),q&&d(
Q,0,.005)}function Ye(){let Ce=H!==we();if(H="",$e(),!Ce){q&&d(Q,1,.05);return}let i=q;q=!1,ie="",be=!1,m(),l().fase==="lista"?a.oirme&&l().flujo&&setTimeout(()=>{!q&&a.oirme&&K(!0)},700):i&&(u("Cambiaron tus audífonos. \
Cuando los tengas puestos, toca «Oírme»."),be=!0,xe())}let Ke=new Float32Array(512),ge=[],Pe=0,W=0,ee=0,Be=0,J=0,Te=0,ye=0;function Ue(Ce){if(!q){ge.length=0;return}let i=l().crudo;i.smoothingTimeConstant=0,i.getFloatFrequencyData(
Ke);let V=8,N=1e-12,Z=0;for(let Je=8;Je<420;Je++)N+=Math.pow(10,Ke[Je]/10),Ke[Je]>Ke[V]&&(V=Je);let Oe=10*Math.log10(N);if(ee){if(Ce-ee>150&&(J=Math.min(J,Oe)),Ce-ee<560)return;if(ee=0,ge.length=0,Pe=-30,J>Be-10){Te=Ce+Math.
min(9e4,4e3*Math.pow(3,ye++)),d(Q,1,.05);return}q=!1,be=!0,ie="",m(),u("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),xe();return}ge.push(Oe),ge.length>12&&ge.shift(),Be=ge.reduce((Je,da)=>Je+
da,0)/ge.length;for(let Je=V-2;Je<=V+2;Je++)Z+=Math.pow(10,Ke[Je]/10);Pe=Ke[V]>-34&&Z>.8*N&&Math.abs(V-W)<2?Pe+1:Math.min(Pe,0),W=V;let qe=Ce>Te&&ge.length===12&&Be>-42&&Math.max(...ge)-Math.min(...ge)<8;(Pe>=4||qe)&&(qe||
(Be=Oe),ee=Ce,J=0,d(Q,0,.004))}let Fe=()=>Bs.test(ue().t)||!!h&&(h.baseLatency||0)+(h.outputLatency||0)>.15;function oa(){let Ce=e("oirme"),i=l();Ce.setAttribute("aria-checked",String(q)),Ce.dataset.prueba=String(T),k(Ce.
querySelector("b"),T?"Un momento…":q?"Te estás oyendo":"Oírme en mis audífonos"),k(Ce.querySelector("small"),T?i.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":q?i.mudo?i.fase==="graba"?"Solo \
tú: tu voz no se graba":"Solo tú: los oyentes no te escuchan":Fe()?"Sin cable te llega un poco tarde":i.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),e("oidos-ma\
s").hidden=!q&&v()===100,e("oido-no").hidden=!q}e("oirme").onclick=()=>K(),e("oido-no").onclick=()=>Le("nada"),e("voido").value=v(),e("voido").oninput=Ce=>{a.volOido=Number(Ce.target.value),o(),A&&d(A,a.volOido/100,.03)};
let aa=null,ea=null;return{conectar:O,leer:R,por:We,oye:()=>q,sinEco:pe,alternar:K,antes:Ne,cambio:Ye,vigilar:Ue,pintar:oa,revisar:$e,abierto:()=>{a.oirme&&!q&&l().fase==="lista"&&K(!0)},cerrado:()=>{q=!1,Q&&d(Q,0,.008)},
_:()=>{U&&!aa&&(aa=h.createAnalyser(),aa.fftSize=2048,A.connect(aa),ea=new Float32Array(2048));let Ce=0;if(aa){aa.getFloatTimeDomainData(ea);for(let i of ea)Ce=Math.max(Ce,Math.abs(i))}return{si:q,probando:T,bocina:be,eco:Ee(),
oye:Ce,medida:Y,sale:ue().n,salidas:F.map(i=>i.n)}}}}function $s(){let a=new DataView(new ArrayBuffer(160044)),o=(w,d)=>{for(let C=0;C<d.length;C++)a.setUint8(w+C,d.charCodeAt(C))};o(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,8e4*2,!0);for(let w=0;w<8e4;w++)a.setInt16(44+w*2,Math.round(66*Math.sin(2*
Math.PI*20*w/8e3)),!0);return new Blob([a.buffer],{type:"audio/wav"})}function Zi(e){let a=null,o=!1,w=null,d=0,C=0,E=0,u=null,m="",p=!1;function l(){if(!a){a=new Audio(URL.createObjectURL($s())),a.loop=!0,a.addEventListener(
"pause",()=>{o&&setTimeout(()=>{o&&a.paused&&a.play().catch(()=>{})},250)});try{a.load()}catch{}}}function h(){l(),A=null,q=!1,m="",o=!0,a.play().catch(()=>{}),ie()}let U=()=>{m="";let R=navigator.mediaSession;if(R)try{R.
metadata=null,R.playbackState="none",["play","pause","nexttrack"].forEach(ue=>R.setActionHandler(ue,null))}catch{}};function Q(){o=!1,a&&a.pause(),Y(),u=null,p=!1,U()}let A=null,q=!1,T=0;function be(R,ue){if(o)return;let ae=navigator.
mediaSession;if(ue){q&&a.pause(),A=null,q=!1,m="";return}if(!R){q?(q=!1,a.pause(),T=Date.now(),ae&&(ae.playbackState="paused")):A&&Date.now()-T>6e5&&(A=null,U());return}if(A=R,(!q||a.paused)&&(q=!0,l(),a.play().catch(()=>{})),
!ae)return;ae.playbackState="playing";let we=R.t+"|"+R.a+"|"+!!R.otra;if(we!==m){m=we;try{ae.metadata=new MediaMetadata({title:R.t,artist:R.a||"Avivando el Fuego Radio",album:"Cabina · Avivando el Fuego",artwork:[{src:R.
foto||e.foto}]});let $e=()=>{A&&A.alterna(),setTimeout(e.otraVez,200)};ae.setActionHandler("play",$e),ae.setActionHandler("pause",$e),ae.setActionHandler("nexttrack",R.otra?()=>A&&A.otra&&A.otra():null)}catch{}}}function ie(){
let R=navigator.mediaSession;if(!R||!o)return;let ue=e.yo(),ae=ue.pausa?"Grabación en pausa":ue.graba?"Estás grabando":"Estás al aire",we=ue.pausa?"Toca para seguir":ue.cancion?"Suena «"+ue.cancion.t+"»":ue.mudo?"Mi\
crófono cerrado":"Tu micrófono está abierto";if(ae+we!==m){m=ae+we;try{R.metadata=new MediaMetadata({title:ae,artist:we,album:"Avivando el Fuego Radio",artwork:[{src:ue.cancion&&ue.cancion.art||e.foto}]}),R.playbackState=
"playing";let $e=()=>{e.yo().graba?e.pausar():e.mesa().alternar(),a.play().catch(()=>{})};R.setActionHandler("play",$e),R.setActionHandler("pause",$e),R.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function H(){
try{let R=URL.createObjectURL(new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),ue=new Worker(R);ue.onmessage=F,w=()=>{ue.terminate(),URL.revokeObjectURL(R)}}catch{let ue=setInterval(F,200);
w=()=>clearInterval(ue)}}let Y=()=>{w&&(w(),w=null)};function fe(){let R=p&&e.son().fondo();u={en:Date.now(),nada:0,sinVoz:0,canciones:[],fondo:R?R.n:"",fondoEn:R?Date.now():0,cedida:!1},d=0,E=Date.now(),p=!1,w||H()}function F(){
let R=Date.now(),ue=e.yo();if(!u||!ue.aire){Y();return}e.mirar(),ie();let ae=Math.min(R-E,2e3);if(E=R,!ue.mudo&&!ue.voz&&(u.sinVoz+=ae),!(u.cedida||ue.parado)){if(u.fondoEn&&ue.habla>u.fondoEn&&(u.fondoEn=0,u.fondo="",e.
son().pararFondo(5)),ue.suena||ue.voz){d=0,u.fondoEn&&!ue.voz&&!ue.abierto&&e.son().fondo()&&R-u.fondoEn>(window.AF_RATO||18e4)&&(u.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}u.nada+=ae,d=d||R,R-d>(e.movil?100:1500)&&
R>C&&v(R,ue.abierto||ue.otra)}}function v(R,ue){C=R+4e3,e.sinPrueba();let ae=!ue&&u.canciones.length<40&&e.mesa().seguirla();if(ae){u.canciones[u.canciones.length-1]!==ae.t&&u.canciones.push(ae.t),C=R+1500;return}let we=u;
e.son().acompana().then($e=>{u!==we||!$e||(u.fondo=$e.n,u.fondoEn=u.fondoEn||Date.now())},()=>{u===we&&!u.cedida&&e.yo().aire&&!e.yo().abierto&&(u.cedida=!0,e.ceder())})}function k(){Y();let R=u;if(u=null,!R)return null;
if(R.cedida){let ue=()=>{p=!!e.son().fondo(),e.retomar()};e.son().acompana().then(ue,ue)}else p=!!R.fondo&&!!e.son().fondo();return R}function O(){p&&(p=!1,e.son().pararFondo(5))}return{preparar:l,sostener:h,soltar:Q,sosteniendo:()=>o,
deAqui:be,sostiene:()=>q,rotular:ie,sale:fe,vuelve:k,habla:O,_:()=>({puesto:o,suena:!!a&&!a.paused,r:u,sueltaFondo:p,dicho:m,aqui:q})}}var ot=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,mn=()=>navigator.standalone===!0||!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),Fs=location.
pathname.replace(/(\/dj).*$/,"$1"),Gs="Cabina · Avivando el Fuego",Xi=`
        <div class="cb-app" id="cb-app" hidden><button class="cb-suave" type="button" id="cb-app-poner">${ot?"Dejar la Cabina en mi pantalla de inicio":"Poner la Cabina como aplicación"}</button>
        <p class="cb-nota">${ot?"Un ícono para abrirla de un toque.":"Con su ícono y su propia ventana, como los demás programas."}</p></div>`,Dn=(e,a)=>{let o=document.createElement(e);return Object.assign(o,a),document.
head.appendChild(o),o},Qs=e=>new Promise(a=>{let o=new Image;o.onload=()=>a(!0),o.onerror=()=>a(!1),o.src=e,setTimeout(()=>a(!1),4e3)});function Ki({$:e,WEB:a,hoja:o,cerrarHoja:w,avisar:d,alAire:C}){let E=()=>{e("app").hidden=
mn()};async function u(){let A=fe=>a+"/icons/cabina/"+fe,q=await Qs(A("cabina-192.png")),T=(document.querySelector('link[rel="icon"][sizes="192x192"]')||{}).href;if(q&&(document.querySelectorAll('link[rel~="icon"], link[\
rel="apple-touch-icon"]').forEach(fe=>fe.remove()),Dn("link",{rel:"icon",type:"image/png",href:A("cabina-192.png")}),Dn("link",{rel:"apple-touch-icon",href:A("cabina-180.png")})),Dn("meta",{name:"apple-mobile-web-app-tit\
le",content:"Cabina"}),ot||document.querySelector('link[rel="manifest"]'))return;let be=(fe,F,v)=>({src:fe,sizes:F+"x"+F,type:"image/png",purpose:v||"any"}),ie=location.origin+Fs,H=(document.querySelector('meta[name="the\
me-color"]')||{}).content||"#12061f",Y=q?[be(A("cabina-192.png"),192),be(A("cabina-512.png"),512),be(A("cabina-holgada-512.png"),512,"maskable")]:T?[be(T,192)]:[];Y.length&&Dn("link",{rel:"manifest",href:"data:applicatio\
n/manifest+json,"+encodeURIComponent(JSON.stringify({id:ie,start_url:ie,scope:ie,name:Gs,short_name:"Cabina",description:"Para transmitir y grabar programas de la radio.",lang:"es",display:"standalone",background_color:H,
theme_color:H,categories:["music"],launch_handler:{client_mode:"focus-existing"},icons:Y}))})}let m={iphone:["La Cabina en tu iPhone",`<ol class="cb-lista">${/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent)?"<li>Abre esta \
misma página en <b>Safari</b>.</li>":""}<li>Toca <b>Compartir</b> (si no lo ves, está en los tres puntos) y luego <b>Agregar a inicio</b>.</li><li>Si aparece «Abrir como app web», <b>apágalo</b>. Después toca <b>Agregar\
</b>.</li></ol><p>Así el ícono la abre en Safari, y ahí tu voz sigue saliendo cuando pasas a otra aplicación.</p>`],edge:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca los tres punt\
os.</li><li>Entra en <b>Más herramientas</b> y luego en <b>Aplicaciones</b>.</li><li>Toca la opción que empieza con <b>Instalar</b>.</li></ol>'],chrome:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a l\
a derecha, toca los tres puntos.</li><li>Entra en la opción que termina en <b>guardar y compartir</b>.</li><li>Toca la que empieza con <b>Instalar</b>.</li></ol>'],android:["La Cabina como aplicación",'<ol class="cb-li\
sta"><li>Arriba a la derecha, toca los tres puntos.</li><li>Toca <b>Agregar a la pantalla principal</b> y luego <b>Instalar</b>.</li></ol>'],otro:["La Cabina como aplicación","<p>Este navegador no la deja instalar. Ábre\
la en Edge o en Chrome y vuelve a tocar aquí.</p>"]};async function p(){let A=window.__afInstallPrompt;if(A&&!ot){window.__afInstallPrompt=null;try{await A.prompt(),await A.userChoice}catch{}E();return}let q=navigator.userAgent,
T=ot?"":"<p>Si ya la pusiste, ábrela con su ícono."+(/Android/.test(q)?"":" Si dice «Abrir en…» en vez de «Instalar», es por la aplicación de la radio: quítala, pon la Cabina y vuelve a ponerla.")+"</p>",[be,ie]=m[ot?
"iphone":/Android/.test(q)?"android":/Edg\//.test(q)?"edge":/Chrome\//.test(q)?"chrome":"otro"];o(be,ie+(ie.includes("<ol")?T:""),[["Entendido",w,"fuerte"]])}window.addEventListener("appinstalled",()=>{E(),d("La Cabina y\
a está en tu equipo. Ábrela con su ícono.")});let l=0,h="Ya estás al aire",U=()=>Date.now()-l<15e3,Q=()=>o(h,"<p>La Cabina está abierta y transmitiendo en otra ventana. Vuelve a esa para seguir.</p>",[["Entendido",w,
"fuerte"]]);if(window.BroadcastChannel){let A=new BroadcastChannel("af:cabina"),q=!1;A.onmessage=T=>{if(T.data==="quien")C()&&A.postMessage("yo");else if(T.data==="yo"){let be=!U();l=Date.now(),be&&!C()&&Q()}else T.data===
"ya"&&(l=0,!e("hoja").hidden&&e("hoja-t").textContent===h&&w())},A.postMessage("quien"),setInterval(()=>{let T=C();(T||q)&&A.postMessage(T?"yo":"ya"),q=T},3e3)}return e("app-poner").onclick=p,E(),u(),{enOtra:U,avisarOtra:Q}}var er={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},So=["guion","mensajes","reportes"],To=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${er[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,ar=()=>To("guion","Abriendo tu guion…"),tr=()=>To("mensajes","Abr\
iendo los mensajes…"),nr=()=>To("reportes","Abriendo tus reportes…");function or(e){let{$:a}=e,o={guion:null,mensajes:null,reportes:null},w=!1,d=!1,C=0,E=0,u=0,m="",p=0,l={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function h(F){let v=o[F];if(v&&!v.fallo)return;let k=a("p-"+F),O=k.querySelector(".cb-marco-dice");v&&v.f.remove();let R=document.createElement("iframe"),ue=o[F]={f:R,hola:!1,fallo:!1,t:0};R.title=er[F],R.
allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",R.src=e.web+"/cabina/"+F+"?incrustado=cabina",O.hidden=!1,O.firstChild.textContent="Abriendo "+l[F]+"…",O.lastChild.hidden=!0;let ae=()=>{ue.hola||o[F]!==
ue||(ue.fallo=!0,O.hidden=!1,O.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+l[F]+".",O.lastChild.hidden=!1)};ue.t=setTimeout(()=>{ue.cargo||ae()},15e3),R.onload=()=>{
fetch(R.src,{mode:"no-cors",credentials:"omit"}).then(()=>{ue.cargo=!0,ue.fallo=!1,O.hidden=!0,F==="mensajes"&&setTimeout(()=>{o[F]===ue&&!ue.hola&&(ue.sinHola=!0,be())},2500)},()=>{clearTimeout(ue.t),ae()})},k.append(R)}
function U(F,v){h(F);let k=o[F];k.hola=k.cargo=!1,k.f.src=e.web+"/cabina/"+F+v+"?incrustado=cabina"}let Q=(F,v)=>{let k=o[F];if(k&&(k.hola||v.tipo==="guarda"))try{k.f.contentWindow.postMessage(Object.assign({af:"cabina"},
v),e.web)}catch{}};window.addEventListener("message",F=>{if(F.origin!==e.web||!F.data)return;let v=F.data.af,k=o[v];if(!k||F.source!==k.f.contentWindow)return;let O=F.data;if(O.tipo==="hola")k.hola=!0,k.fallo=!1,clearTimeout(
k.t),a("p-"+v).querySelector(".cb-marco-dice").hidden=!0,Q(v,{tipo:"hola"}),Q(v,ie()),Q(v,{tipo:"visible",si:e.seVe(v)}),v==="mensajes"&&be(),e.hola&&e.hola(v);else if(v==="mensajes"&&O.tipo==="guardado"){let R=A.get(O.id);
if(!R)return;A.delete(O.id),clearTimeout(R.t),O.ok?R.si(O.datos):R.no({motivo:O.motivo||"no"})}else v==="reportes"&&O.tipo==="pide"?e.trae(String(O.que||""),O.datos||{}).then(R=>Q(v,{tipo:"trae",id:O.id,ok:!0,datos:R}),R=>Q(
v,{tipo:"trae",id:O.id,ok:!1,motivo:R&&R.cerrada?"cerrada":R&&R.motivo||(navigator.onLine===!1?"red":"no")})):v==="guion"&&O.tipo==="voz"?(w=!!O.quiero,w&&Q(v,{tipo:"voz",hablando:d})):v==="guion"&&O.tipo==="pantalla"?e.
pantalla(!!O.completa):v==="mensajes"&&O.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(O.cuantos)||0))):v==="mensajes"&&O.tipo==="ir"&&O.parte==="guion"&&(h("guion"),e.ver("guion"))}),So.forEach(F=>{a("p-"+F).
querySelector("[data-otra-vez]").onclick=()=>h(F)});let A=new Map,q=0;function T(F,v,k){return h("mensajes"),new Promise((O,R)=>{let ue=++q,ae={si:O,no:R,que:F,datos:v,ida:!1};A.set(ue,ae),be(),ae.t=setTimeout(()=>{A.delete(
ue);let we=o.mensajes;R({motivo:we&&we.cargo&&!we.hola?"sesion":"red"})},k||25e3)})}function be(){let F=o.mensajes;F&&(F.hola||F.sinHola)&&A.forEach((v,k)=>{v.ida||(v.ida=!0,Q("mensajes",{tipo:"guarda",id:k,que:v.que,datos:v.
datos}))})}let ie=()=>Object.assign({tipo:"estado"},e.yo());function H(){if(!o.guion&&!o.mensajes&&!o.reportes)return;let F=e.yo(),v=[F.alAire,F.desde,F.microfono,F.cancion].join("|"),k=Date.now();if(v===m&&!(F.cancion&&
k-p>5e3))return;m=v,p=k;let O=ie();So.forEach(R=>Q(R,O))}function Y(F){if(!w)return;let v=Date.now();F?(C=C||v,E=v):d||(C=0);let k=d;!d&&C&&v-C>=150?d=!0:d&&v-E>=700&&(d=!1,C=0),(d!==k||d&&v-u>1e3)&&(u=v,Q("guion",{tipo:"\
voz",hablando:d}))}function fe(F){for(let v of So){let k=F.includes(v),O=a("p-"+v);k&&h(v),O.dataset.si!==String(k)&&(O.dataset.si=String(k),O.setAttribute("aria-hidden",String(!k)),Q(v,{tipo:"visible",si:k}))}}return{abrir:h,
irA:U,mostrar:fe,estado:H,voz:Y,correo:T,sesion:()=>{let F=o.mensajes;return!!(F&&F.hola)},_:()=>({guion:!!o.guion,mensajes:!!o.mensajes,reportes:!!(o.reportes&&o.reportes.hola),cartas:A.size,holaG:!!(o.guion&&o.guion.hola),
holaM:!!(o.mensajes&&o.mensajes.hola),habla:d,quiereVoz:w})}}function ir(){let e=[],a=!1,o=0,w=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(d){e.push(d),w()},cerrar(d){let C=e.lastIndexOf(d);C<0||(e.splice(C,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let E=!1;try{E=history.state&&history.state.af}catch{}E&&(o++,setTimeout(()=>{o=0},700),history.back())},0))},atras(){if(o)return o--,!0;if(!e.length)return a=!1,!1;a=!1;let d=e.pop();return d()===!1&&e.push(d),e.length&&
w(),!0},hay:()=>e.length}}var Pn={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},gt=(e,a)=>e==="ogg"?.02:Pn[e].cuadro/a;async function Co(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(lr(a,e))).supported)return a}catch{}return null}var lr=(e,a)=>({codec:Pn[e].codec,sampleRate:a,numberOfChannels:2,bitrate:Pn[e].
kbps*1e3});function qo(e,a,o,w){let d=0,C=new AudioEncoder({error:w,output:(E,u)=>{let m=u&&u.decoderConfig&&u.decoderConfig.description,p=new Uint8Array(E.byteLength);E.copyTo(p),o(p,m?new Uint8Array(m.buffer?m.buffer.slice(
m.byteOffset,m.byteOffset+m.byteLength):m.slice(0)):null)}});return C.configure(lr(e,a)),{poner(E){let u=E.length/2,m=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:u,timestamp:Math.round(
d/a*1e6),data:E});d+=u,C.encode(m),m.close()},cola:()=>C.encodeQueueSize,turno:()=>new Promise(E=>{C.addEventListener("dequeue",E,{once:!0}),setTimeout(E,400)}),acabar:()=>C.flush().then(()=>{try{C.close()}catch{}}),cerrar:()=>{
try{C.close()}catch{}}}}function rr(e){let a=Math.tan(Math.PI*1681.974450955533/e),o=.7071752369554196,w=Math.pow(10,3.999843853973347/20),d=Math.pow(w,.4996667741545416),C=1+a/o+a*a,E=[(w+d*a/o+a*a)/C,2*(a*a-w)/C,(w-d*a/
o+a*a)/C,2*(a*a-1)/C,(1-a/o+a*a)/C];a=Math.tan(Math.PI*38.13547087602444/e);let u=.5003270373238773,m=1+a/u+a*a,p=[1,-2,1,2*(a*a-1)/m,(1-a/u+a*a)/m],l=new Float64Array(4);return h=>{let U=E[0]*h+l[0];return l[0]=E[1]*h-E[3]*
U+l[1],l[1]=E[2]*h-E[4]*U,h=U,U=p[0]*h+l[2],l[2]=p[1]*h-p[3]*U+l[3],l[3]=p[2]*h-p[4]*U,U}}function jo(e,a){let o=rr(a),w=rr(a),d=gt(e,a)*a,C=0,E=0,u=0,m=d,p=0,l={pico:[],fuerza:[],ahora:0,poner(h){let U=h.length/2;for(let Q=0;Q<
U;Q++){let A=h[Q],q=h[U+Q],T=Math.max(A<0?-A:A,q<0?-q:q);T>C&&(C=T);let be=o(A),ie=w(q);E+=be*be+ie*ie,u++,p++,p>=m&&(l.pico.push(Ws(C)),l.fuerza.push(E/u),l.ahora=C,C=E=u=0,m+=d)}}};return l}var Ws=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),ko=e=>e?(e-255)/3:-90;function Lo(e,a,o=0,w=e.length){let d=Math.max(1,Math.round(.4/a)),C=Math.max(1,Math.round(.1/a)),E=[],u=U=>-.691+10*Math.log10(U||1e-12);if(w-o<d){
let U=0;for(let Q=o;Q<w;Q++)U+=e[Q];return u(U/Math.max(1,w-o))}for(let U=o;U+d<=w;U+=C){let Q=0;for(let A=0;A<d;A++)Q+=e[U+A];E.push(Q/d)}let m=U=>U.reduce((Q,A)=>Q+A,0)/U.length,p=E.filter(U=>u(U)>-70);if(!p.length)return-90;
let l=u(m(p))-10,h=p.filter(U=>u(U)>l);return u(m(h.length?h:p))}function cr(e,a){let o=0;for(let u of e)u>o&&(o=u);if(ko(o)<-50)return[0,e.length];let w=Math.max(117,o-114),d=u=>e[u]>w&&(e[u+1]>w||e[u-1]>w),C=0,E=e.length-
1;for(;C<E&&!d(C);)C++;for(;E>C&&!d(E);)E--;return[Math.max(0,C-Math.round(.12/a)),Math.min(e.length,E+1+Math.round(.35/a))]}function Js(e,a){let o=Math.round(e*.005),w=1-Math.exp(-1/(e*.12)),d=new Float32Array(o),C=new Float32Array(
o),E=new Float32Array(o).fill(1),u=new Float32Array(o).fill(1),m=0,p=o,l=1,h=1,U=-1,Q=0;return(A,q,T,be,ie,H)=>{for(let Y=0;Y<T;Y++){let fe=Math.max(Math.abs(A[Y]),Math.abs(q[Y])),F=fe>a?a/fe:1;if(u[m]=F,F<=h)h=F,U=Q+o;else if(Q>=
U){h=1;for(let k=0;k<o;k++)u[k]<h&&(h=u[k]);U=h<1?Q+1:Q+o}l=h<l?h:l+(h-l)*w,p+=l-E[m],E[m]=l;let v=p/o;be[H+Y]=d[m]*v,ie[H+Y]=C[m]*v,d[m]=A[Y],C[m]=q[Y],m=(m+1)%o,Q++}}}async function ur({f:e,hz:a,desc:o,tramos:w,gana:d,
cuadros:C,alir:E,sigue:u}){e==="ogg"&&(a=48e3);let m=Math.round(gt(e,a)*a),p=gt(e,a)*1e6,l=Math.round(a*.005),h=Math.round(a*.008),U=Js(a,.89),Q={datos:[],tam:[],desc:o},A=[],q=0,T=0,be=[],ie=null,H=0,Y=l,fe=0,F=0,v=0;for(let[
ae,we]of w){let $e=Math.min(ae,2);A.push({d:(q+$e)*m,h:(q+$e+we-ae)*m}),q+=$e+we-ae,T+=(we-ae)*m}let k=ae=>{ie=ie||ae},O=qo(e,a,(ae,we)=>{Q.tam.push(ae.length),be.push(ae),we&&(Q.desc=we),e==="m4a"&&be.length>1500&&(Q.datos.
push(new Blob(be)),be=[])},k),R=(ae,we,$e)=>{let We=new Float32Array($e),Ve=new Float32Array($e);U(ae,we,$e,We,Ve,0);let Ee=Math.min(Y,$e),pe=Math.min($e-Ee,T-H);if(Y-=Ee,pe<=0)return;let xe=new Float32Array(pe*2);xe.set(
We.subarray(Ee,Ee+pe)),xe.set(Ve.subarray(Ee,Ee+pe),pe),H+=pe,O.poner(xe)},ue=new AudioDecoder({error:k,output:ae=>{try{let we=ae.numberOfFrames,$e=Math.round(ae.timestamp*a/1e6),We=new Float32Array(we),Ve=new Float32Array(
we);for(ae.copyTo(We,{planeIndex:0,format:"f32-planar"}),ae.copyTo(Ve,{planeIndex:ae.numberOfChannels>1?1:0,format:"f32-planar"});fe<A.length&&A[fe].h<=$e;)fe++;for(let Ee=fe;Ee<A.length&&A[Ee].d<$e+we;Ee++){let pe=A[Ee],
xe=Math.max(0,pe.d-$e),K=Math.min(we,pe.h-$e),P=pe.h-pe.d;if(!(K<=xe)){for(let se=xe;se<K;se++){let Se=$e+se-pe.d,Le=Se<h||P-Se<=h?Math.min(1,(Se+1)/h,(P-Se)/h)*d:d;We[se]*=Le,Ve[se]*=Le}R(We.subarray(xe,K),Ve.subarray(xe,
K),K-xe)}}}catch(we){k(we)}finally{ae.close()}}});ue.configure({codec:Pn[e].codec,sampleRate:a,numberOfChannels:2,...o?{description:o}:{}});for(let[ae,we]of w)for await(let $e of C(ae-Math.min(ae,2),we)){if(ie||u&&!u())break;
for(ue.decode(new EncodedAudioChunk({type:"key",timestamp:Math.round(v*p),duration:Math.round(p),data:$e})),v++,ue.decodeQueueSize>40&&await new Promise(We=>{ue.addEventListener("dequeue",We,{once:!0}),setTimeout(We,400)});O.
cola()>40&&!ie;)await O.turno();E&&performance.now()-F>120&&(F=performance.now(),E(v/q),await new Promise(We=>setTimeout(We)))}if(!ie)try{await ue.flush()}catch(ae){k(ae)}try{ue.close()}catch{}if(ie||u&&!u())throw O.cerrar(),
ie||new Error("parado");for(;H<T;)R(new Float32Array(1024),new Float32Array(1024),1024);if(await O.acabar(),ie)throw ie;return Q.datos=Q.datos.concat(be),Q}var Tt=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),dr=e=>new TextEncoder().
encode(e),St=(...e)=>Uint8Array.from(e),Zt=(...e)=>{let a=new Uint8Array(e.length*2),o=new DataView(a.buffer);return e.forEach((w,d)=>o.setUint16(d*2,w)),a},za=(...e)=>Mo(e),Mo=e=>{let a=new Uint8Array(e.length*4),o=new DataView(
a.buffer);for(let w=0;w<e.length;w++)o.setUint32(w*4,e[w]);return a},zt=(...e)=>{let a=new Uint8Array(e.reduce((w,d)=>w+d.length,0)),o=0;for(let w of e)a.set(w,o),o+=w.length;return a},ka=(e,...a)=>{let o=zt(...a);return zt(
za(o.length+8),Tt(e),o)},sr=[65536,0,0,0,65536,0,0,0,1073741824],xn=48;function zo({hz:e,desc:a,tam:o,partes:w,d={}}){let C=o.length,E=C*1024/e,u=Math.round(E*1e3),m=o.reduce((Y,fe)=>Y+fe,0),p=Math.round(m*8/Math.max(E,.1)),
l=(Y,fe)=>zt(St(Y,128,128,128,fe.length),fe),h=ka("esds",za(0),l(3,zt(Zt(1),St(0),l(4,zt(St(64,21,0,0,0),za(Math.round(p*1.3),p),l(5,a))),l(6,St(2))))),U=Math.ceil(C/xn),Q=C%xn,A=[];U-(Q?1:0)>0&&A.push(1,xn,1),Q&&A.push(
U,Q,1);let q=(Y,fe)=>fe?ka(Y,ka("data",za(1,0),dr(fe))):St(),T=ka("udta",ka("meta",za(0),ka("hdlr",za(0,0),Tt("mdirappl"),za(0,0),St(0)),ka("ilst",q("©nam",d.titulo),q("©ART",d.artista),q("©alb",d.album),q("©day",d.fecha)))),
be=Y=>{let fe=new Array(U),F=Y;for(let v=0,k=0;v<U;v++){fe[v]=F;for(let O=0;O<xn&&k<C;O++)F+=o[k++]}return ka("moov",ka("mvhd",za(0,0,0,1e3,u,65536),Zt(256,0),za(0,0,...sr,0,0,0,0,0,0,2)),ka("trak",ka("tkhd",za(7,0,0,1,0,
u,0,0),Zt(0,0,256,0),za(...sr,0,0)),ka("mdia",ka("mdhd",za(0,0,0,e,C*1024),Zt(21956,0)),ka("hdlr",za(0,0),Tt("soun"),za(0,0,0),Tt("Sonido\0")),ka("minf",ka("smhd",za(0,0)),ka("dinf",ka("dref",za(0,1),ka("url ",za(1)))),ka(
"stbl",ka("stsd",za(0,1),ka("mp4a",St(0,0,0,0,0,0),Zt(1),za(0,0),Zt(2,16,0,0),za(e*65536),h)),ka("stts",za(0,1,C,1024)),ka("stsc",za(0,A.length/3,...A)),ka("stsz",za(0,0,C),Mo(o)),ka("stco",za(0,U),Mo(fe)))))),T)},ie=ka(
"ftyp",Tt("M4A "),za(0),Tt("M4A mp42isom")),H=ie.length+be(0).length+8;return new Blob([ie,be(H),za(m+8),Tt("mdat"),...w],{type:"audio/mp4"})}var Ys=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let o=a<<24;for(let w=0;w<
8;w++)o=o&2147483648?o<<1^79764919:o<<1;e[a]=o>>>0}return e})();function Do({hz:e,desc:a,cuadros:o,d:w={}}){let d=(Date.now()&2147483647)>>>0,C=[],E=0,u=(q,T,be)=>{let ie=[];for(let v of be){let k=v.length;for(;k>=255;)ie.
push(255),k-=255;ie.push(k)}let H=new Uint8Array(27+ie.length+be.reduce((v,k)=>v+k.length,0)),Y=new DataView(H.buffer);H.set(Tt("OggS")),H[5]=q,Y.setUint32(6,T>>>0,!0),Y.setUint32(10,Math.floor(T/4294967296),!0),Y.setUint32(
14,d,!0),Y.setUint32(18,E++,!0),H[26]=ie.length,H.set(ie,27);let fe=27+ie.length;for(let v of be)H.set(v,fe),fe+=v.length;let F=0;for(let v=0;v<H.length;v++)F=(F<<8^Ys[(F>>>24^H[v])&255])>>>0;Y.setUint32(22,F,!0),C.push(
H)},m=q=>St(q&255,q>>8&255,q>>16&255,q>>24&255),p=a&&a.length>=19?a[10]|a[11]<<8:312,l=q=>{let T=dr(q);return zt(m(T.length),T)},h=[["TITLE",w.titulo],["ARTIST",w.artista],["ALBUM",w.album],["DATE",w.fecha]].filter(q=>q[1]).
map(q=>l(q[0]+"="+q[1]));u(2,0,[zt(Tt("OpusHead"),St(1,2,p&255,p>>8),m(e),St(0,0,0))]),u(0,0,[zt(Tt("OpusTags"),l("Cabina"),m(h.length),...h)]);let U=[],Q=0,A=0;return o.forEach((q,T)=>{let be=Math.floor(q.length/255)+1;
(Q+be>250||U.length>=50)&&(u(0,A*960,U),U=[],Q=0),U.push(q),Q+=be,A++,T===o.length-1&&u(4,A*960,U)}),new Blob(C,{type:"audio/ogg"})}var Zs=3,fr=90,Xs=3*3600,Ks=-14,el=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,mr=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,br=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,hr='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',vr=e=>`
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
  </div></div>`;function al(){let e={piezas:new Map,trozos:new Map},a=null,o=!1,w=()=>a||(a=new Promise((E,u)=>{let m=indexedDB.open("af-grabaciones",1);m.onerror=()=>u(m.error),m.onblocked=()=>u(new Error("ocupada")),m.
onupgradeneeded=()=>{m.result.createObjectStore("piezas",{keyPath:"id"}),m.result.createObjectStore("trozos",{keyPath:["id","k"]})},m.onsuccess=()=>{let p=m.result;p.onclose=()=>{a=null},p.onversionchange=()=>{p.close(),
a=null},E(p)}}).catch(E=>{throw a=null,E})),d=async(E,u,m)=>{let p=await w();return new Promise((l,h)=>{let U=p.transaction(E,u),Q=m(U);U.oncomplete=()=>l(Q&&Q.result),U.onabort=U.onerror=()=>h(U.error||new Error("no se \
guardó"))})},C=E=>IDBKeyRange.bound([E,0],[E,1e9]);return{sinDisco:()=>o,pieza:E=>(o?Promise.resolve(e.piezas.set(E.id,E)):d(["piezas"],"readwrite",u=>u.objectStore("piezas").put(E))).catch(u=>{throw o=!0,e.piezas.set(E.
id,E),u}),trozo:(E,u)=>o?(e.trozos.set(E.id+":"+E.k,E),Promise.resolve()):d(["piezas","trozos"],"readwrite",m=>(m.objectStore("trozos").put(E),m.objectStore("piezas").put(u))),enMemoria(E){e.trozos.set(E.id+":"+E.k,E)},async piezas(){
let E=[];try{E=await d(["piezas"],"readonly",u=>u.objectStore("piezas").getAll())}catch{}return E.filter(u=>!e.piezas.has(u.id)).concat([...e.piezas.values()])},async trozos(E){let u=[];try{u=await d(["trozos"],"readonly",
p=>p.objectStore("trozos").getAll(C(E)))}catch{}let m=[...e.trozos.values()].filter(p=>p.id===E&&!u.some(l=>l.k===p.k));return u.concat(m).sort((p,l)=>p.k-l.k)},async borrar(E){e.piezas.delete(E),[...e.trozos.keys()].forEach(
u=>{u.indexOf(E+":")===0&&e.trozos.delete(u)});try{await d(["piezas","trozos"],"readwrite",u=>(u.objectStore("trozos").delete(C(E)),u.objectStore("piezas").delete(E)))}catch{}}}}var bn=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),o=Math.floor(e/60)%60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},hn=e=>e.reduce((a,[o,w])=>a+w-o,0);function xo(e,a,o){let w=[],d=0;for(let[C,E]of e){let u=Math.max(a-d,0),
m=Math.min(o-d,E-C);m>u&&w.push([C+u,C+m]),d+=E-C}return w}var pr=e=>e.reduce((a,[o,w])=>{let d=a[a.length-1];return w>o&&(d&&d[1]===o?d[1]=w:a.push([o,w])),a},[]);function gr(e){let{$:a,I:o,O:w,recordar:d}=e,C=al(),E=(n,M)=>{
n.textContent!==M&&(n.textContent=M)},u=null,m="vivo",p=null,l=[],h=new WeakSet,U=!1;async function Q(){if(!(U||u)){U=!0;try{await A()}finally{U=!1}}}async function A(){e.faltar("");let n=await q();if(!n)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let M=e.yo();if(!M.flujo&&!M.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?T(n):e.esperarVoz(()=>T(
n))}async function q(){let n=e.motor(),M=await Co(n.sampleRate);if(M)return{ctx:n,f:M,hz:n.sampleRate};let $=await Co(48e3);if(!$)return null;try{return p=p||new AudioContext({sampleRate:48e3}),{ctx:p,f:$,hz:48e3,puente:!0}}catch{
return null}}function T(n){let M=3,$=0;e.mesa().cerrar(),e.traer();let oe=e.entrada(),le=()=>{clearTimeout($),e.pronto(!1),e.cerrarHoja()},f=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id=\
"cb-cuenta">3</p><p>Esto <b>no sale al aire</b>. '+(oe?"Primero suena tu entrada"+(f?", con tu micrófono cerrado.":" y tu micrófono se abre solo cuando acabe."):f?"Tu micrófono está cerrado: se graban la música y los s\
onidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(f?[["Abrir mi micrófono",()=>{le(),e.habla(),Q()}]]:[]).concat(e.hayEntrada()?[[oe?"Sin la entrada":"Con mi entrad\
a",()=>{le(),e.cambiaEntrada(),Q()}]]:[],[["Todavía no",le]]));let S=()=>{if(a("hoja").hidden){e.pronto(!1);return}let me=a("cuenta");me&&(me.textContent=M),M-- >0?$=setTimeout(S,1e3):(le(),e.alistarEntrada(oe),be(n))};
S()}async function be({ctx:n,f:M,hz:$,puente:oe}){let le=new Date;e.faltar(""),e.motor(),oe&&n.resume().catch(()=>{});try{if(!h.has(n)){let S=URL.createObjectURL(new Blob([el],{type:"text/javascript"}));await n.audioWorklet.
addModule(S),URL.revokeObjectURL(S),h.add(n)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let f=u={p:{id:"g"+le.getTime().toString(36),creada:le.getTime(),
late:Date.now(),estado:"graba",f:M,hz:$,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};f.mide=jo(M,$),f.cada=Math.round(
Zs/gt(M,$)),H(f),f.nodo=new AudioWorkletNode(n,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),f.nodo.port.onmessage=S=>{if(S.data==="fin"){f.fin&&
f.fin();return}if(!f.cerrado){f.mide.poner(S.data);try{f.com.poner(S.data)}catch(me){Y(f,me)}}},f.nada=n.createGain(),f.nada.gain.value=0,f.de=oe?n.createMediaStreamSource(e.chorro()):e.nodo(),f.de.connect(f.nodo),f.nodo.
connect(f.nada),f.nada.connect(n.destination),e.fase("graba"),f.nodo.port.postMessage(1),e.ponerEntrada(),e.atras.abrir(ie),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),C.pieza(
f.p).catch(()=>fe(f)),e.despierta(),e.pintar()}let ie=()=>($e(),!1),H=n=>{n.com=qo(n.p.f,n.p.hz,(M,$)=>{$&&!n.p.desc&&(n.p.desc=$),n.tam.push(M.length),n.buf.push(M),n.buf.length>=n.cada&&F(n)},M=>Y(n,M))};function Y(n,M){
n.mal||u!==n||(n.mal=String(M&&M.message||M),k().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function fe(n){n.avisado||(n.avisado=!0,e.contarle("Este eq\
uipo no tiene sitio para ir guardando. Sigue, pero no cierres la página hasta guardarla en la radio."))}function F(n){let M=n.buf.length;if(!M)return n.cola;for(;n.mide.pico.length<n.van+M;)n.mide.pico.push(0),n.mide.fuerza.
push(0);let $=n.van,oe={id:n.p.id,k:n.k++,d:$,b:new Blob(n.buf),tam:Uint16Array.from(n.tam.slice($,$+M)),pico:Uint8Array.from(n.mide.pico.slice($,$+M)),fuerza:Float32Array.from(n.mide.fuerza.slice($,$+M))};n.buf=[],n.van+=
M,n.p.n=n.van,n.p.late=Date.now(),n.lista||(n.p.tramos[n.p.tramos.length-1][1]=n.van);let le=Object.assign({},n.p,{tramos:n.p.tramos.map(f=>f.slice())});return n.cola=n.cola.then(()=>C.trozo(oe,le)).catch(()=>{C.enMemoria(
oe),fe(n)}),n.cola}let v=()=>{if(!u)return 0;let n=u.p.tramos,M=u.pausa?0:u.mide.pico.length-n[n.length-1][1];return(hn(n)+Math.max(0,M))*gt(u.p.f,u.p.hz)};async function k(){let n=u;if(n){if(n.pausa){for(;u===n&&!n.lista;)
await new Promise(M=>setTimeout(M,40));return}n.pausa=!0,n.cancion=!!e.mesa().cancion(),n.cancion&&e.mesa().alternar(),e.pintar(),ta(),await new Promise(M=>{n.fin=M,n.nodo.port.postMessage(0),setTimeout(M,400)}),n.fin=null,
n.cerrado=!0;try{await n.com.acabar()}catch{}n.mide.pico.length=n.mide.fuerza.length=Math.min(n.mide.pico.length,n.tam.length),F(n),n.p.tramos[n.p.tramos.length-1][1]=n.van,n.p.tramos=pr(n.p.tramos),n.p.tramos.length||(n.
p.tramos=[[0,0]]),n.quitado=[],await n.cola,n.lista=!0,ta(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}let O=!1;async function R(){if(!O){O=!0,ta();try{await ue()}finally{O=!1,ta()}}}
async function ue(){let n=u;if(!n||!n.pausa||!n.lista)return;P(),e.faltar("");let M=e.yo();if(!M.mudo&&(!M.flujo||Date.now()-M.conSenal>1500)&&!await e.abrirMic(!0))return u!==n?void 0:(e.voz(!0),e.pintar(),e.faltar("El \
micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(u!==n)return;let $=n.tam.length,oe=n.mide=jo(n.p.f,n.p.hz);oe.pico=new Array($).fill(0),oe.fuerza=new Array($).fill(0),
H(n),n.p.tramos.push([$,$]),n.pausa=n.lista=n.cerrado=!1,n.mal="",n.quitado=[],e.motor(),n.nodo.port.postMessage(1),n.cancion&&!e.mesa().cancion()&&e.mesa().alternar(),n.cancion=!1,e.despierta(),e.pintar(),ta()}function ae(n){
let M=u;if(!M||!M.lista)return;P();let $=Math.round(n/gt(M.p.f,M.p.hz)),oe=M.p.tramos,le=hn(oe);M.quitado.push(oe),M.p.tramos=xo(oe,0,Math.max(0,le-$)),M.p.tramos.length||(M.p.tramos=[[0,0]]),C.pieza(Object.assign({},M.p)).
catch(()=>{}),ta(),e.pintar()}function we(){let n=u;!n||!n.quitado.length||(P(),n.p.tramos=n.quitado.pop(),C.pieza(Object.assign({},n.p)).catch(()=>{}),ta(),e.pintar())}async function $e(){let n=u;if(!n)return;if(e.despide()){
e.despideYa();return}if(await k(),u!==n)return;let M=v(),$=()=>{e.cerrarHoja(),Ve(n)};if(M>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${bn(M)}</b>. Ya está guardada en este equipo.</p>${e.hayDespedida()?"<p>Co\
n <b>Despedirme</b> se graba tu música de despedida y termina sola.</p>":""}`,[["Seguir grabando",()=>{e.cerrarHoja(),R()}]].concat(e.hayDespedida()?[["Terminar ya",$],["Despedirme",()=>{e.cerrarHoja(),We(n)},"fuerte"]]:
[["Sí, terminar",$,"fuerte"]]));return}Ve(n)}async function We(n){e.voz(!0),await R(),u===n&&!n.pausa&&e.despedirse(async()=>{u===n&&(await k(),u===n&&Ve(n))})}async function Ve(n){P(),u=null,e.atras.cerrar(ie);try{n.de.
disconnect(n.nodo),n.nodo.disconnect(),n.nada.disconnect()}catch{}n.com.cerrar();let M=hn(n.p.tramos)*gt(n.p.f,n.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),ta(),M<.5){await C.borrar(
n.p.id),e.contarle("No quedó nada grabado.");return}n.p.estado="lista",n.p.tipo=M<=fr?"jingle":"programa",await C.pieza(n.p).catch(()=>{}),await Je(),ye(n.p)}function Ee(){!u||u.pausa||e.sigueFuera()||(u.sola=!0,k())}function pe(){
!u||!u.sola||(u.sola=!1,e.contarle(u.corto?"Otra aplicación usó el sonido y la grabación quedó en pausa. Lo que dijiste después no se grabó: toca «Seguir grabando».":"La grabación se puso en pausa al salir. No se\
 perdió nada: toca «Seguir grabando».",!0),u.corto=!1)}function xe(){!u||u.pausa||(u.sola=u.corto=document.hidden,k(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo \
y toca «Seguir grabando»."))}let K=null;function P(){let n=K;if(n){K=null,clearInterval(n.t),n.a.pause();try{n.g.disconnect(),n.l.disconnect()}catch{}URL.revokeObjectURL(n.u),ta()}}function se(n,M,$,oe,le){P();let f=e.
motor(),S=new Audio(URL.createObjectURL(n)),me=f.createGain(),r=f.createDynamicsCompressor();r.threshold.value=-2,r.knee.value=0,r.ratio.value=20,r.attack.value=.002,r.release.value=.1,me.gain.value=Math.pow(10,(oe||0)/20),
f.createMediaElementSource(S).connect(me),me.connect(r),r.connect(e.casa());let g=K={a:S,g:me,l:r,u:S.src,t:0},j=()=>{K===g&&(P(),le&&le(null))};return S.onended=S.onerror=j,S.onloadedmetadata=()=>{M>0&&(S.currentTime=M)},
g.t=setInterval(()=>{K===g&&(S.currentTime>=$-.02&&S.currentTime>M?j():le&&le(S.currentTime))},40),S.play().catch(j),ta(),g}async function Se(n){let M=await C.trozos(n.id);if(!M.length&&n.n>0&&(await new Promise(re=>setTimeout(
re,400)),M=await C.trozos(n.id),!M.length))throw new Error("no se pudo leer");let $=[],oe=[],le=[],f=[];for(let re of M){f.push($.length);for(let I=0;I<re.tam.length;I++)$.push(re.tam[I]),oe.push(re.pico[I]),le.push(re.fuerza[I])}
let S=pr(n.tramos.map(([re,I])=>[Math.min(re,$.length),Math.min(I,$.length)]));!S.length&&$.length&&(S=n.tramos=[[0,$.length]]);let me=re=>[].concat(...S.map(([I,X])=>re.slice(I,X))),r=-1,g=null,j=null;async function*B(re,I){
let X=Math.max(0,f.findIndex((he,de)=>re<(de+1<f.length?f[de+1]:$.length)));for(let he=re;he<I;he++){for(;X+1<f.length&&he>=f[X+1];)X++;if(r!==X){g=new Uint8Array(await M[X].b.arrayBuffer()),j=[0];for(let je of M[X].tam)
j.push(j[j.length-1]+je);r=X}let de=he-f[X];yield g.subarray(j[de],j[de+1])}}function ne(re){let I=[];for(let[X,he]of re)M.forEach((de,je)=>{let Ie=Math.max(X,f[je]),Me=Math.min(he,f[je]+de.tam.length);if(Me<=Ie)return;let na=0,
ra=0;for(let fa=0;fa<Me-f[je];fa++)fa<Ie-f[je]&&(na+=de.tam[fa]),ra+=de.tam[fa];I.push(de.b.slice(na,ra))});return I}return{p:n,tam:$,tramos:S,pico:me(oe),fuerza:me(le),cuadros:B,partes:ne,seg:gt(n.f,n.hz)}}let Le=n=>({titulo:n.
titulo||Ke(n),artista:n.tipo==="programa"&&w.habla||"Avivando el Fuego Radio",album:n.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(n.creada-new Date(n.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});
async function Ne(n,M,$){let{f:oe,hz:le,desc:f}=n.p;if(oe==="m4a")return zo({hz:le,desc:f,tam:[].concat(...M.map(([me,r])=>n.tam.slice(me,r))),partes:n.partes(M),d:$});let S=[];for(let[me,r]of M)for await(let g of n.cuadros(
me,r))S.push(g.slice());return Do({hz:le,desc:f,cuadros:S,d:$})}async function Ye(n,M,$,oe,le){let f=xo(n.tramos,M,$),S=Le(n.p),{f:me,hz:r,desc:g}=n.p;if(Math.abs(oe)<1.2)return Ne(n,f,S);let j=await ur({f:me,hz:r,desc:g,
tramos:f,gana:Math.pow(10,oe/20),cuadros:n.cuadros,alir:le});return me==="m4a"?zo({hz:r,desc:j.desc||g,tam:j.tam,partes:j.datos,d:S}):Do({hz:r,desc:j.desc||g,cuadros:j.datos,d:S})}let Ke=n=>{let M=new Date(n.creada),$=M.
toLocaleDateString("es-US",{day:"numeric",month:"long"});return n.tipo==="jingle"?"Jingle del "+$+", "+M.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):w.titulo&&w.titulo.trim()||"Pr\
ograma del "+$},ge=null,Pe=0,W=0,ee=0,Be=new Map,J=null,Te=0;a("ficha").addEventListener("click",n=>{Date.now()-Te<450&&(Te=Date.now(),n.stopPropagation(),n.preventDefault())},!0);async function ye(n){n.tipo||(n.tipo=hn(
n.tramos)*gt(n.f,n.hz)<=fr?"jingle":"programa");let M;try{M=await Se(n)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(ge=M,J=null,
!ge.pico.length){ge=null,e.contarle("Esa grabación está vacía."),await C.borrar(n.id),Je();return}n.silencio==null&&(n.silencio=!0),n.pareja==null&&(n.pareja=!0),n.mano==null&&(n.mano=!0),ee=0,n.corte?[Pe,W]=n.corte:Ue(),
a("f-nombre").value=n.titulo||Ke(n),a("ficha").hidden=!1,Te=Date.now(),e.tapar(!0),e.atras.abrir(aa),a("f-cuerpo").scrollTop=0,ea(),requestAnimationFrame(Ce),a("f-x").focus({preventScroll:!0})}let Ue=()=>{[Pe,W]=ge.p.silencio?
cr(ge.pico,ge.seg):[0,ge.pico.length]},Fe=()=>{if(!ge.p.pareja)return 0;let n=Lo(ge.fuerza,ge.seg,Pe,W);return n<-60?0:Math.max(-12,Math.min(18,Ks-n))};function oa(){if(!a("ficha").hidden){if(P(),ge){ge.p.titulo=a("f-nom\
bre").value.trim();let n=Be.get(ge.p.id);(!n||n.mal)&&C.pieza(ge.p).catch(()=>{})}ge=null,J=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(aa)}}function aa(){let n=ge&&Be.get(ge.p.id);oa(),(!n||n.mal)&&e.contarle("\
Quedó solo en este equipo. Para que suene en la radio, ábrela en «Mis programas» y guárdala.",!0)}function ea(){if(!ge)return;let n=ge.p,M=Be.get(n.id),$=(W-Pe)*ge.seg;E(a("f-dura")," de "+bn($)),E(a("f-va"),bn(Math.
max(0,ee-Pe)*ge.seg)),a("f-silen").checked=n.silencio,a("f-pareja").checked=n.pareja,a("f-suena").checked=!!n.suena,a("f-mano").checked=!!n.mano,a("f-jingle").hidden=n.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().
hayHueco(),a("ficha").querySelectorAll("[data-tipo]").forEach(me=>me.setAttribute("aria-pressed",String(me.dataset.tipo===n.tipo))),a("f-oye").innerHTML=K?o.pausa:o.play;let oe=ge.pico.length;[["f-de",Pe],["f-a",W]].forEach(
([me,r])=>{let g=a(me);g.style.left=r/oe*100+"%",g.setAttribute("aria-valuemin",0),g.setAttribute("aria-valuemax",Math.round(oe*ge.seg)),g.setAttribute("aria-valuenow",Math.round(r*ge.seg)),g.setAttribute("aria-valuetext",
bn(r*ge.seg))}),a("f-aqui").style.left=Math.max(Pe,ee)/oe*100+"%";let le=!!M&&!M.mal;a("f-cuerpo").dataset.ocupada=String(le);let f=a("f-guarda");f.disabled=le,E(f,le?"Guardando…":M?"Intentar otra vez":"Guardar en la r\
adio");let S=a("f-dice");S.hidden=!M,M&&(E(S,M.t),S.dataset.tono=M.mal?"mal":""),a("f-prog").hidden=!le,le&&(a("f-prog").firstChild.style.transform=`scaleX(${M.n||0})`)}function Ce(){if(!ge)return;let n=a("f-pinta"),M=n.
clientWidth,$=n.clientHeight,oe=Math.min(window.devicePixelRatio||1,2),le=n.getContext("2d");n.width=M*oe,n.height=$*oe,le.setTransform(oe,0,0,oe,0,0);let f=ge.pico.length,S=Math.max(1,Math.floor(M/4)),me=f/S;for(let r=0;r<
S;r++){let g=0;for(let ne=Math.floor(r*me);ne<Math.max(Math.floor(r*me)+1,Math.floor((r+1)*me))&&ne<f;ne++)ge.pico[ne]>g&&(g=ge.pico[ne]);let j=Math.max(2,Math.pow(Math.max(0,(ko(g)+48)/48),1.3)*($-8)),B=(r+.5)*me;le.fillStyle=
B>=Pe&&B<=W?"#ffb347":"rgba(251,238,214,.2)",le.fillRect(r*4+.5,($-j)/2,3,j)}}let i=()=>{ge.p.corte=[Pe,W],ee=Math.max(Pe,Math.min(W,ee)),ea(),Ce()};function V(n,M){let $=Math.max(1,Math.round(.4/ge.seg));M=Math.round(Math.
max(0,Math.min(ge.pico.length,M))),n==="f-de"?Pe=Math.min(M,W-$):W=Math.max(M,Pe+$),Pe=Math.max(0,Pe),P(),i()}["f-de","f-a"].forEach(n=>{let M=a(n);M.addEventListener("pointerdown",$=>{if(!ge||$.button)return;$.preventDefault(),
M.focus({preventScroll:!0});try{M.setPointerCapture($.pointerId)}catch{}let oe=a("f-onda").getBoundingClientRect(),le=S=>V(n,(S.clientX-oe.left)/oe.width*ge.pico.length),f=()=>{M.removeEventListener("pointermove",le)};M.
addEventListener("pointermove",le),M.addEventListener("pointerup",f,{once:!0}),M.addEventListener("pointercancel",f,{once:!0})}),M.addEventListener("keydown",$=>{let oe={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[$.
key];!ge||!oe||($.preventDefault(),V(n,(n==="f-de"?Pe:W)+oe/ge.seg))})}),a("f-onda").addEventListener("click",n=>{if(!ge||n.target.closest(".cb-tope"))return;let M=a("f-onda").getBoundingClientRect();ee=Math.max(Pe,Math.
min(W,(n.clientX-M.left)/M.width*ge.pico.length));let $=!!K;P(),ea(),$&&N()});async function N(){if(!ge)return;if(K){P(),ea();return}let n=ge;J||(J=await Ne(n,n.tramos,{})),ge===n&&((ee<Pe||ee>=W-2)&&(ee=Pe),se(J,ee*n.seg,
W*n.seg,Fe(),M=>{ge===n&&(ee=M==null?Pe:M/n.seg,ea())}),ea())}a("f-oye").onclick=N,a("f-desde").onclick=()=>ge&&V("f-de",ee),a("f-hasta").onclick=()=>ge&&V("f-a",ee),a("f-silen").onchange=n=>{ge.p.silencio=n.target.checked,
P(),Ue(),i(),n.target.checked&&(ge.p.corte=null)},a("f-pareja").onchange=n=>{ge.p.pareja=n.target.checked,P(),ea()},a("f-suena").onchange=n=>{ge.p.suena=n.target.checked},a("f-mano").onchange=n=>{ge.p.mano=n.target.checked},
a("ficha").querySelectorAll("[data-tipo]").forEach(n=>{n.onclick=()=>{let M=a("f-nombre"),$=Ke(ge.p);ge.p.tipo=n.dataset.tipo,(!M.value.trim()||M.value===$)&&(M.value=Ke(ge.p)),ea()}}),a("f-nombre").oninput=n=>{ge&&(ge.p.
titulo=n.target.value.trim())},a("f-x").onclick=()=>aa(),window.addEventListener("resize",()=>{ge&&Ce()}),a("f-guarda").onclick=()=>{ge.p.titulo=a("f-nombre").value.trim()||Ke(ge.p),Oe(ge,Pe,W,Fe())},a("f-baja").onclick=
async()=>{let n=ge,M=Fe(),$=Pe,oe=W;ge.p.titulo=a("f-nombre").value.trim()||Ke(ge.p),E(a("f-baja"),"Preparando…");try{let le=await Ye(n,$,oe,M),f=document.createElement("a");f.href=URL.createObjectURL(le),f.download=n.
p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+(n.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(f.href),6e4)}catch{e.contarle("No se pudo preparar el archi\
vo. Intenta otra vez.")}E(a("f-baja"),"Descargar")};let Z=(n,M)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),ge&&
ge.p.id===n.id){let $=C;oa(),await $.borrar(n.id)}else await C.borrar(n.id);await Je(),M&&M()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>Z(ge.p),a("f-otra").onclick=()=>Z(ge.p,()=>{da("grabar"),Q()});
async function Oe(n,M,$,oe){let le=n.p;if(Be.has(le.id)&&!Be.get(le.id).mal)return;let f={t:"Preparando el sonido…",n:0,mal:!1};Be.set(le.id,f),C.pieza(le).catch(()=>{}),P();let S="",me=(r,g)=>{f.t=r,f.n=g,ge&&ge.p.id===
le.id&&ea(),e.programas().pintar()};me(f.t,0);try{f.blob||(f.blob=await Ye(n,M,$,oe,ne=>me("Preparando el sonido… "+Math.round(ne*100)+" %",ne*.3)));let r=e.programas(),g=($-M)*n.seg,j=await r.subir({blob:f.blob,tipo:le.
tipo,titulo:le.titulo,artista:Le(le).artista,creada:le.creada,ext:le.f,segundos:g,alir:(ne,re)=>me(re||"Subiendo a la radio… "+Math.round(ne*100)+" %",.3+ne*.7)});e.guardada({creada:le.creada,id:j.id,s:g}),le.tipo==="j\
ingle"&&(le.suena&&await r.entreCanciones(j,!0).catch(()=>{S=" Falta ponerlo entre canciones: toca «Suena entre canciones»."}),le.mano&&e.mesa().ponerSep({id:j.id,t:le.titulo,a:"Tuyo",s:Math.round(g),k:""}));let B=ge&&
ge.p.id===le.id;B&&oa(),await C.borrar(le.id),Be.delete(le.id),await Je(),r.guardado(j,le,B&&!e.yo().aire,S)}catch(r){f.mal=!0,me(r&&r.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intenta\
r otra vez». La grabación sigue a salvo aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez\
.",0),r&&r.cerrada&&e.programas().entrar()}}let qe=0;async function Je(){let n=await C.piezas(),M=Date.now(),$=!1;for(let oe of n)if(oe.estado==="graba"&&!(u&&u.p.id===oe.id)){if(M-oe.late<2e4){clearTimeout(qe),qe=setTimeout(
Je,21e3);continue}oe.estado="lista",oe.cortada=$=!0,await C.pieza(oe).catch(()=>{})}return $&&e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),l=n.filter(oe=>oe.
estado==="lista").sort((oe,le)=>le.creada-oe.creada),e.programas().pintar(),ta(),l}function da(n){m=n,document.getElementById("cb").dataset.para=n,a("para").querySelectorAll("[data-para]").forEach(M=>M.setAttribute("aria\
-pressed",String(M.dataset.para===n))),e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(n=>{n.onclick=()=>da(n.dataset.para)});function ta(){let n=u,M=a("g-pausa");if(M.hidden=!n,a("pausa").hidden=
!n||!n.pausa||!n.lista,!n)return;let $=String(n.pausa);M.dataset.cerrado!==$&&(M.dataset.cerrado=$,M.firstChild.innerHTML=n.pausa?o.punto:o.pausa),E(M.querySelector("b"),n.pausa?"Seguir":"Grabando"),E(M.querySelector("sm\
all"),n.pausa?"Llevas "+bn(Math.floor(v())):"Toca para pausar"),M.disabled=O||n.pausa&&!n.lista,a("g-dev").hidden=!n.quitado.length;let oe=a("g-oir");oe.dataset.va!==String(!!K)&&(oe.dataset.va=String(!!K),oe.innerHTML=(K?
o.pausa:o.play)+(K?"Parar":"Oír el final"))}a("g-pausa").onclick=()=>x(),a("g-dev").onclick=we,a("pausa").querySelectorAll("[data-quita]").forEach(n=>{n.onclick=()=>ae(Number(n.dataset.quita))}),a("g-oir").onclick=async()=>{
let n=u;if(!n||!n.lista)return;if(K){P();return}let M=await Se(n.p),$=M.pico.length,oe=Math.max(0,$-Math.round(8/M.seg)),le=await Ne(M,xo(M.tramos,oe,$),{});u===n&&n.pausa&&se(le,0,1e9,0)},setInterval(()=>{if(u&&!u.pausa&&
v()>Xs){let n=u;e.contarle("Llegaste a tres horas: la grabación se cerró sola. Está a salvo.",!0),k().then(()=>{u===n&&Ve(n)})}u&&u.lista&&Date.now()-u.latio>8e3&&(u.latio=u.p.late=Date.now(),C.pieza(Object.assign({},
u.p)).catch(()=>{}))},1e3),Je(),ta();let x=()=>u&&u.pausa?R():k();return{empezar:Q,terminar:$e,alternar:x,sale:Ee,vuelve:pe,corte:xe,refrescar:Je,dura:v,abrir:n=>{let M=l.find($=>$.id===n);M&&ye(M)},borrar:Z,para:()=>m,elegir:da,
graba:()=>!!u,enPausa:()=>!!u&&u.pausa,abierta:()=>!a("ficha").hidden,oyendo:()=>K&&ge?{t:a("f-nombre").value.trim()||"Tu grabación",alterna:N}:null,subiendo:()=>[...Be.values()].some(n=>!n.mal),tecla:n=>n.key!=="Escape"||
a("ficha").hidden?!1:(aa(),!0),piezas:()=>l.map(n=>({id:n.id,t:n.titulo||Ke(n),creada:n.creada,s:(n.corte?n.corte[1]-n.corte[0]:hn(n.tramos))*gt(n.f,n.hz),cortada:!!n.cortada,trabajo:Be.get(n.id)||null})),pintar:ta,_:()=>({
para:m,va:u&&{f:u.p.f,hz:u.p.hz,n:u.tam.length,pausa:u.pausa,lista:u.lista,tramos:u.p.tramos,mal:u.mal},z:ge&&{a:Pe,b:W,n:ge.pico.length,gana:Fe(),volumen:Lo(ge.fuerza,ge.seg,Pe,W)},piezas:l.length,sinDisco:C.sinDisco()})}}var yr=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var On=40,Xt=48e3,Po=24e3,Sr={codec:"opus",sampleRate:Xt,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:On*1e3}},wr=null,Tr=()=>wr||(wr=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(Sr),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:Xt,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),Mr=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},Cr=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},_n=256;function qr(e,a){let o=e/a;if(o===1)return m=>m;let w=Math.min(1,a/e)*.9,d=Math.ceil(10/w),C=new Float32Array(2*d*(_n+1));for(let m=0;m<=_n;m++)for(let p=0;p<2*d;p++){let l=p-
d+1-m/_n,h=Math.PI*w*l;C[m*2*d+p]=Math.abs(l)<d?w*(h?Math.sin(h)/h:1)*(.5+.5*Math.cos(Math.PI*l/d)):0}let E=new Float32Array(d-1),u=d-1;return m=>{let p=new Float32Array(E.length+m.length);p.set(E),p.set(m,E.length);let l=new Float32Array(
Math.max(0,Math.ceil((p.length-d-u)/o)));for(let Q=0;Q<l.length;Q++){let A=u+Q*o,q=Math.floor(A),T=Math.round((A-q)*_n)*2*d,be=q-d+1,ie=0;for(let H=0;H<2*d;H++)ie+=p[be+H]*C[T+H];l[Q]=ie}let h=u+l.length*o,U=Math.floor(h)-
d+1;return E=p.slice(U),u=h-U,l}}var jr=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),nl=[-1,-1,-1,-1,2,4,6,8];function kr(e,a){let o=jr[e.i],w=(o>>3)+(a&4?o:0)+(a&2?o>>1:0)+(a&1?o>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-w:w))),e.i=Math.max(0,Math.min(88,e.i+nl[a&7]))}function ol(e,a){let o=new Uint8Array(3+Math.ceil(e.length/2));new DataView(o.buffer).setInt16(0,a.v,!0),o[2]=a.i;for(let w=0;w<e.length;w++){
let d=jr[a.i],C=Math.max(-32768,Math.min(32767,Math.round(e[w]*32767)))-a.v,E=0;C<0&&(E=8,C=-C),C>=d&&(E|=4,C-=d),C>=d>>1&&(E|=2,C-=d>>1),C>=d>>2&&(E|=1),kr(a,E),o[3+(w>>1)]|=w&1?E<<4:E}return o}function il(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},o=new Float32Array((e.length-3)*2);for(let w=0;w<o.length;w++){let d=e[3+(w>>1)];kr(a,w&1?d>>4:d&15),o[w]=a.v/32768}return o}var Er=null,Ar=null,Lr=e=>(Ar!==
e&&(Ar=e,Er=e.audioWorklet.addModule(URL.createObjectURL(new Blob([yr],{type:"text/javascript"})))),Er);async function zr(e,a,o){await Lr(e);let w=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),d={v:0,i:0},C=!1,E=!1,u=null,m=!1,p=0,l=null,h=new Float32Array(0),U=()=>{l=qr(e.sampleRate,E&&!m?Xt:Po),h=new Float32Array(0)};return w.port.onmessage=({data:Q})=>{if(!C||!l)return;let A=E&&!m,q=(A?Xt:Po)*On/1e3,
T=l(Q),be=new Float32Array(h.length+T.length);be.set(h),be.set(T,h.length);let ie=0;for(;ie+q<=be.length;ie+=q){let H=be.slice(ie,ie+q);if(!A){o({opus:!1,datos:ol(H,d)});continue}(!u||u.state!=="configured")&&(u=new AudioEncoder(
{output:fe=>{let F=new Uint8Array(fe.byteLength);fe.copyTo(F),C&&o({opus:!0,datos:F})},error:()=>{m=!0,U()}}),u.configure(Sr));let Y=new AudioData({format:"f32-planar",sampleRate:Xt,numberOfFrames:q,numberOfChannels:1,timestamp:p+=
On*1e3,data:H});u.encode(Y),Y.close()}h=be.slice(ie)},a.connect(w),w.connect(e.destination),{pon(Q,A){Q===C&&A===E||(E=A,C=Q,Q&&U(),w.port.postMessage(Q))},quita(){C=!1,w.port.onmessage=null;try{a.disconnect(w)}catch{}w.
disconnect(),u&&u.state!=="closed"&&u.close()}}}async function Dr(e,a){await Lr(e);let o=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),w={},d=null,C=0;o.connect(a);let E=(u,m)=>{let p=(w[m]||
(w[m]=qr(m,e.sampleRate)))(u);o.port.postMessage(p,[p.buffer])};return{llega(u){if(!u.opus)return E(il(u.datos),Po);typeof AudioDecoder=="function"&&((!d||d.state!=="configured")&&(d=new AudioDecoder({output:m=>{let p=new Float32Array(
m.numberOfFrames),l=m.sampleRate;m.copyTo(p,{planeIndex:0,format:"f32-planar"}),m.close(),E(p,l)},error:()=>{}}),d.configure({codec:"opus",sampleRate:Xt,numberOfChannels:1})),d.decode(new EncodedAudioChunk({type:"key",timestamp:C+=
On*1e3,data:u.datos})))},quita(){o.disconnect(),d&&d.state!=="closed"&&d.close()}}}var rl={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},sl=1500,ll=12e3;function cl(e,a){let o=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!o)return e;let w=o[1],
d=new RegExp("a=fmtp:"+w+" ([^\\r\\n]*)"),C=d.exec(e),E={};(C&&C[1]||"").split(";").forEach(m=>{let[p,l]=m.trim().split("=");p&&(E[p]=l)}),Object.assign(E,a);let u="a=fmtp:"+w+" "+Object.keys(E).map(m=>m+"="+E[m]).join("\
;");return C?e.replace(d,u):e.replace(new RegExp("(a=rtpmap:"+w+" [^\\r\\n]*)"),`$1\r
`+u)}var ul={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function xr(e){let a=new Map,o=new Map,w=new Set,d=i=>o.set(i.id,{aire:i.aire,vol:i.vol}),C=null,E=null,u=!1,m=0,p=0,l=0,h=!0,U=0,Q=!1,A=!1,q=null,T="",be=0,ie=Array.
from(crypto.getRandomValues(new Uint8Array(8)),i=>i.toString(16).padStart(2,"0")).join(""),H=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",Y=i=>{E&&E.readyState===1&&E.send(JSON.stringify(i))},fe=(i,V)=>Y({t:"r",a:i,
r:V}),F=()=>[...a.values()].filter(i=>i.dentro);function v(i){i&&C&&i.codigo===C.codigo&&E||(C=i,Q=!1,k(),i&&O(),e.cambio())}function k(){clearTimeout(l);let i=E;if(E=null,u=!1,i){i.onclose=i.onmessage=null;try{i.close()}catch{}}}
async function O(i){if(clearTimeout(l),!C||(U=await Tr(),!C||E))return;let V;try{V=new WebSocket(H())}catch{return R()}E=V,V.binaryType="arraybuffer",p=Date.now(),V.onopen=()=>Y({t:"hola",soy:"cabina",codigo:C.codigo,llave:C.
llave,equipo:ie,toma:!!i,dentro:F().map(N=>N.id)}),V.onmessage=({data:N})=>{if(p=Date.now(),E!==V||N===".")return;if(typeof N!="string"){Ue(new Uint8Array(N));return}let Z;try{Z=JSON.parse(N)}catch{return}ue(Z)},V.onclose=
N=>{E===V&&(E=null,u=!1,!Q&&C&&R(N.code===1012?250:0),e.cambio())}}let R=i=>{clearTimeout(l),l=setTimeout(O,i||Math.min(15e3,500*Math.pow(1.8,m++)))};function ue(i){if(i.t==="hola")u=!0,m=0,h=i.pagina,We(!0),we="",F().forEach(
V=>{V.dicho=""}),e.cambio();else if(i.t==="gente")Ve(i.gente);else if(i.t==="salio")K(i.id,"se fue");else if(i.t==="pagina")h=i.si;else if(i.t==="r"){let V=a.get(i.de);V&&J(V,i.r||{})}else i.t==="no"&&(i.porque==="hay-ot\
ra"||i.porque==="otra"?(Q=!0,i.porque==="otra"&&[...a.keys()].forEach(V=>K(V,""))):(C=null,e.vencida()),e.cambio())}let ae=null,we="",$e=()=>F().length>0||e.yo().fase!=="lista";function We(i){let V=$e();(i||V!==ae)&&(ae=
V,Y({t:"ocupada",si:V}))}function Ve(i){let V=new Set(i.map(N=>N.id));i.forEach(N=>{let Z=a.get(N.id),Oe=!Z,qe=o.get(N.id)||{aire:!0,vol:100};if(w.has(N.id)){if(N.dentro){Y({t:"saca",id:N.id});return}w.delete(N.id)}Z||(Z=
{id:N.id,desde:Date.now(),dentro:!1,aire:qe.aire,vol:qe.vol,mic:!0,mano:!1,pantalla:!0,camara:!1,n:N.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,ms:0},a.set(N.id,Z)),Object.assign(Z,{n:N.n,nombre:N.
nombre,aparato:N.aparato,r:N.r,ausente:0}),N.dentro&&!Z.dentro?pe(Z):Oe&&e.llego(Z)}),a.forEach(N=>{V.has(N.id)||(N.dentro?N.ausente||(N.ausente=Date.now()):a.delete(N.id))}),e.cambio()}function Ee(i){let V=a.get(i);if(!(!V||
V.dentro)){if(F().length>=4){e.lleno();return}w.delete(i),Y({t:"deja",id:i}),pe(V),e.cambio()}}function pe(i){i.dentro=!0,i.sin=Date.now(),e.motor(),P(i),We(),e.anota("invitado",{id:i.id,n:i.nombre,si:!0}),i.aire||e.anota(
"invitado-mic",{id:i.id,n:i.nombre,si:!1}),!i.pc&&(ge(i),Fe())}function xe(i){u?Y({t:"saca",id:i}):w.add(i),o.delete(i),K(i,"")}function K(i,V){let N=a.get(i);if(N){if(a.delete(i),Ye(N),N.dentro){e.anota("invitado",{id:N.
id,n:N.nombre,si:!1}),e.anota("invitado-habla",{id:N.id,n:N.nombre,s:Math.round(N.hablo/1e3)}),N.dentro=!1,V&&e.seFue(N);let Z=N.son;Z&&(Z.suave(Z.vol,0,.05),setTimeout(()=>{[Z.entra,Z.grave,Z.pareja,Z.vol,Z.puerta,Z.fuera,
Z.mezcla,Z.limite].forEach(Oe=>{try{Oe.disconnect()}catch{}}),a.forEach(Oe=>{if(Oe.son)try{Z.vol.disconnect(Oe.son.mezcla)}catch{}}),ye(N);try{e.nodos().maestro.disconnect(Z.fuera)}catch{}try{e.nodos().intimo.disconnect(
Z.mezcla)}catch{}Z.velo&&(Z.velo.srcObject=null)},300))}F().length||(q&&Ce(!1),A&&e.solo(N)),We(),Fe(),e.cambio()}}function P(i){if(i.son)return;let V=e.nodos(),{ctx:N}=V,Z=i.son={entra:V.G(1),grave:N.createBiquadFilter(),
pareja:N.createDynamicsCompressor(),vol:V.G(i.vol/100),puerta:V.G(0),fuera:V.G(1),mezcla:V.G(1),limite:V.limitador(),mide:N.createAnalyser(),porPagina:V.G(1),porDirecto:V.G(1),suave:(Oe,qe,Je=.03)=>Oe.gain.setTargetAtTime(
qe,N.currentTime,Je)};Z.grave.type="highpass",Z.grave.frequency.value=80,Z.pareja.threshold.value=-26,Z.pareja.knee.value=14,Z.pareja.ratio.value=3,Z.pareja.attack.value=.005,Z.pareja.release.value=.25,Z.mide.fftSize=1024,
Z.porDirecto.connect(Z.entra),Z.porPagina.connect(Z.entra),Z.entra.connect(Z.grave),Z.grave.connect(Z.pareja),Z.pareja.connect(Z.vol),Z.vol.connect(Z.mide),Z.vol.connect(Z.puerta),Z.puerta.connect(V.bus),Z.vol.connect(V.
casa),V.maestro.connect(Z.fuera),Z.fuera.connect(Z.mezcla),V.intimo.connect(Z.mezcla),Z.mezcla.connect(Z.limite),a.forEach(Oe=>{Oe!==i&&Oe.son&&Oe.dentro&&(Z.vol.connect(Oe.son.mezcla),Oe.son.vol.connect(Z.mezcla))}),Z.sale=
N.createMediaStreamDestination(),Z.limite.connect(Z.sale),se()}function se(){let i=e.nodos(),V=e.yo();i&&(F().forEach(N=>{let Z=N.son;Z&&(Z.suave(Z.puerta,N.aire&&!A?1:0,.015),Z.suave(Z.fuera,A?.3:1,.2))}),i.intimo.gain.
setTargetAtTime(A||V.fase==="lista"&&V.mudo?1:0,i.ctx.currentTime,.015),i.musica.gain.setTargetAtTime(A?.3:1,i.ctx.currentTime,.2))}function Se(i){A!==i&&(A=i,se(),e.anota("privado",{si:i}),Fe(),e.cambio())}function Le(i,V){
let N=a.get(i);!N||N.aire===V||(N.aire=V,d(N),se(),e.anota("invitado-mic",{id:i,n:N.nombre,si:V}),Fe(),e.cambio())}function Ne(i,V){let N=a.get(i);N&&(N.vol=V,d(N),N.son&&N.son.suave(N.son.vol,V/100))}function Ye(i){let V=i.
pc;if(i.pc=null,i.directo=!1,clearTimeout(i.reloj),i.reloj=0,V){V.onconnectionstatechange=V.ontrack=V.onicecandidate=null;try{V.close()}catch{}}if(i.src){try{i.src.disconnect()}catch{}i.src=null}i.cuadros=null,Ke(i)}function Ke(i){
let V=i.camara&&i.cuadros||null;i.imagen!==V&&(i.imagen=V,e.cambio())}function ge(i){if(Ye(i),!i.dentro||!u)return;let V=i.intentos=i.intentos%9e3+1,N=i.son,Z;try{Z=new RTCPeerConnection(rl)}catch{return}i.pc=Z,i.intento=
V,i.espera=[],i.lista=!1,i.naciste=Date.now(),Z.onicecandidate=Je=>{Je.candidate&&i.pc===Z&&fe(i.id,{k:"camino",n:V,c:Je.candidate.toJSON()})},Z.ontrack=({track:Je})=>{let da=new MediaStream([Je]);if(Je.kind==="audio"){if(N.
velo||(N.velo=new Audio,N.velo.muted=!0),N.velo.srcObject=da,N.velo.play().catch(()=>{}),i.src)try{i.src.disconnect()}catch{}i.src=e.nodos().ctx.createMediaStreamSource(da),i.src.connect(N.porDirecto)}else i.cuadros=da,Ke(
i)},Z.onconnectionstatechange=()=>{if(i.pc!==Z)return;let Je=Z.connectionState;Je==="connected"?(clearTimeout(i.reloj),i.falla=0,ee(i,!0)):Je==="disconnected"?(ee(i,!1),clearTimeout(i.reloj),i.reloj=setTimeout(()=>{i.pc===
Z&&Z.connectionState!=="connected"&&ge(i)},2500)):Je==="failed"&&(ee(i,!1),Pe(i))};let Oe=Z.addTransceiver(N.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[N.sale.stream]}),qe=Z.addTransceiver("video",{direction:"\
sendrecv"});i.video=qe.sender,q&&qe.sender.replaceTrack(q.getVideoTracks()[0]).catch(()=>{}),Z.createOffer().then(Je=>Z.setLocalDescription(Je)).then(()=>{i.pc===Z&&fe(i.id,{k:"oferta",n:V,sdp:cl(Z.localDescription.sdp,ul)})}).
catch(()=>Pe(i)),W(Oe.sender,128e3,"high"),W(qe.sender,45e4,"low"),clearTimeout(i.reloj),i.reloj=setTimeout(()=>{i.pc===Z&&Z.connectionState!=="connected"&&Pe(i)},ll)}function Pe(i){clearTimeout(i.reloj),i.falla=(i.falla||
0)+1,i.reloj=setTimeout(()=>{a.get(i.id)===i&&i.dentro&&!i.directo&&ge(i)},Math.min(6e4,1e3*Math.pow(2,i.falla)))}async function W(i,V,N){try{let Z=i.getParameters();(!Z.encodings||!Z.encodings.length)&&(Z.encodings=[{}]),
Object.assign(Z.encodings[0],{maxBitrate:V,priority:N,networkPriority:N}),await i.setParameters(Z)}catch{}}function ee(i,V){i.directo!==V&&(i.sin=Date.now()),i.directo=V;let N=i.son;N&&N.suave(N.porPagina,V?0:1,.04),Te(i),
e.cambio()}function Be(i,V){i.sordo!==!!V&&(i.sordo=!!V,i.dentro&&i.sordo&&e.sordo(i))}function J(i,V){if(V.k==="respuesta"&&i.pc&&V.n===i.intento&&i.pc.signalingState==="have-local-offer"){let N=i.pc;N.setRemoteDescription(
{type:"answer",sdp:String(V.sdp)}).then(()=>{i.lista=!0,i.espera.splice(0).forEach(Z=>N.addIceCandidate(Z).catch(()=>{}))}).catch(()=>Pe(i))}else if(V.k==="camino"&&i.pc&&V.n===i.intento)i.lista?i.pc.addIceCandidate(V.c).
catch(()=>{}):i.espera.length<60&&i.espera.push(V.c);else if(V.k==="otra")i.dentro&&Date.now()-(i.naciste||0)>2e3&&ge(i);else if(V.k==="soy")i.mic=V.mic!==!1,Be(i,V.sordo),i.mano=!!V.mano,i.camara=!!V.camara,Ke(i),i.dicho=
"";else if(V.k==="mic")i.mic=!!V.si,Be(i,V.sordo);else if(V.k==="mano")i.mano=!!V.si,i.mano&&e.mano(i);else if(V.k==="camara")i.camara=!!V.si,Ke(i);else if(V.k==="pantalla")i.pantalla=!!V.si;else return;e.cambio()}function Te(i){
let V=i.dentro&&!i.directo&&Date.now()-i.sin>sl&&u&&h&&i.r>0&&U>0;i.porPagina=V,V&&!i.toma&&(i.toma=1,zr(e.nodos().ctx,i.son.limite,({opus:N,datos:Z})=>{E&&E.readyState===1&&E.bufferedAmount<12e3&&E.send(Mr({opus:N,n:i.n,
cuenta:i.cuenta=(i.cuenta||0)+1,datos:Z}))}).then(N=>{i.toma=N,Te(i)},()=>{i.toma=null})),i.toma&&i.toma.pon&&i.toma.pon(!!V,U===2&&i.r===2)}function ye(i){i.toma&&i.toma.quita&&i.toma.quita(),i.suelta&&i.suelta.quita&&i.
suelta.quita(),i.toma=i.suelta=null}function Ue(i){let V=Cr(i);if(!V)return;let N=null;a.forEach(Z=>{Z.n===V.n&&Z.dentro&&(N=Z)}),!(!N||!N.son)&&(N.trozos=(N.trozos||0)+1,N.trozoEn=Date.now(),N.suelta?N.suelta.llega&&N.suelta.
llega(V):(N.suelta=1,Dr(e.nodos().ctx,N.son.porPagina).then(Z=>{N.suelta=Z},()=>{N.suelta=null})))}function Fe(){if(!u)return;let i=e.yo(),V=F(),N=i.fase==="aire"||i.fase==="volviendo"?"aire":i.fase==="graba"?"graba":"li\
sta";V.forEach(Z=>{let Oe={k:"estado",r:U,fase:N,pausa:!!i.pausa,pronto:i.pronto||"",corte:i.fase==="volviendo",privado:A&&N!=="lista",titulo:i.titulo,tu:Z.aire&&!A,yo:{nombre:i.habla||"",micro:!!i.flujo&&(!i.mudo||A||N===
"lista"),camara:!!q},gente:V.filter(Je=>Je!==Z).map(Je=>({id:Je.id,nombre:Je.nombre,micro:Je.mic&&Je.aire}))},qe=JSON.stringify(Oe)+i.plazo;qe!==Z.dicho&&(Z.dicho=qe,fe(Z.id,Object.assign(Oe,{hace:i.hace,queda:i.queda})))})}
let oa=new Float32Array(1024);function aa(){let i=Date.now(),V=!1;if(a.forEach(N=>{if(!N.dentro||!N.son)return;N.son.mide.getFloatTimeDomainData(oa);let Z=0;for(let qe of oa)Z+=qe*qe;N.db=10*Math.log10(Z/oa.length+1e-10),
N.db>-40&&(i-N.habla<500&&(N.hablo+=Math.min(200,i-N.habla)),N.habla=i),i-N.habla<900&&N.aire&&!A&&(V=!0)}),i-be>220&&a.size){be=i;let N=e.yo(),Z=F().filter(qe=>i-qe.habla<350).map(qe=>qe.id);N.nivel>-40&&(!N.mudo||A||N.
fase==="lista")&&Z.push("yo");let Oe=Z.join();Oe!==T&&(T=Oe,F().forEach(qe=>fe(qe.id,{k:"hablan",l:Z.filter(Je=>Je!==qe.id)})),e.hablan(Z))}return V}setInterval(()=>{if(E&&E.readyState===1)if(Date.now()-p>24e3)try{E.close()}catch{}else
Date.now()-p>9e3&&E.send(".");a.size&&(We(),Fe(),se(),a.forEach(i=>{i.dentro&&(Te(i),i.ausente&&!i.directo&&Date.now()-i.ausente>45e3?K(i.id,"se cortó"):!i.pc&&!i.reloj&&u&&ge(i),i.directo&&i.pc&&Date.now()-(i.midio||0)>
3e3&&(i.midio=Date.now(),ea(i)))}))},500);function ea(i){i.pc.getStats().then(V=>{let N=0,Z=0;V.forEach(Oe=>{if(Oe.type==="candidate-pair"&&Oe.nominated&&Oe.currentRoundTripTime&&(N=Oe.currentRoundTripTime/2),Oe.type==="\
inbound-rtp"&&Oe.kind==="audio"&&Oe.jitterBufferEmittedCount&&(Z=Oe.jitterBufferDelay/Oe.jitterBufferEmittedCount),Oe.type==="inbound-rtp"&&Oe.kind==="audio"){let qe=Oe.packetsLost||0,Je=(Oe.packetsReceived||0)+qe;i.cuentas&&
Je>i.cuentas.t&&(i.pierde=(qe-i.cuentas.p)/(Je-i.cuentas.t)),i.cuentas={p:qe,t:Je}}}),i.ms=Math.round((N+Z)*1e3)}).catch(()=>{})}async function Ce(i){return i?(q=await navigator.mediaDevices.getUserMedia({video:{facingMode:"\
user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),q.getVideoTracks()[0].onended=()=>Ce(!1)):(q&&q.getTracks().forEach(V=>V.stop()),q=null),F().forEach(V=>{V.video&&V.video.replaceTrack(q?q.getVideoTracks()[0]:
null).catch(()=>{})}),Fe(),e.cambio(),!0}return{pon:v,deja:Ee,saca:xe,aire:Le,volumen:Ne,ponPrivado:Se,ponCamara:Ce,medir:aa,traer:()=>{Q=!1,k(),O(!0),e.cambio()},baja:i=>{let V=a.get(i);V&&(V.mano=!1,fe(i,{k:"mano",si:!1}),
e.cambio())},recado:(i,V)=>(i?[i]:F().map(N=>N.id)).forEach(N=>fe(N,{k:"recado",x:V})),cambio:()=>{se(),Fe(),We()},cuentas:()=>{F().forEach(i=>{e.anota("invitado-habla",{id:i.id,n:i.nombre,s:Math.round(i.hablo/1e3)}),i.hablo=
0})},empieza:()=>{F().forEach(i=>{i.hablo=0,e.anota("invitado",{id:i.id,n:i.nombre,si:!0}),i.aire||e.anota("invitado-mic",{id:i.id,n:i.nombre,si:!1})}),A&&e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:F,privado:()=>A,
camara:()=>q,invitacion:()=>C,estado:()=>({puesta:u,otra:Q,pagina:h,misabe:U}),_:()=>({puesta:u,otra:Q,pagina:h,misabe:U,privado:A,equipo:ie,gente:[...a.values()].map(i=>({id:i.id,n:i.n,nombre:i.nombre,r:i.r,dentro:i.dentro,
directo:i.directo,porPagina:!!i.porPagina,trozos:i.trozos||0,db:Math.round(i.db),ms:i.ms,aire:i.aire,mic:i.mic,mano:i.mano,imagen:!!i.imagen,estado:i.pc&&i.pc.connectionState}))})}}var dl=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],fl=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],pl=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],Rn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,ml=Rn('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),bl=Rn('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),hl=Rn('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),vl=Rn('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),Pr=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${vl}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${bl}<span>Que te vean</\
span></button></div>
      </section>`,_r=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${ml}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,Or=`
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" d\
ata-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`,Rr=e=>`
  <div class="cb-hoja" id="cb-invita" hidden role="dialog" aria-modal="true" aria-labelledby="cb-invita-t"><div class="cb-papel">
    <h2 id="cb-invita-t">Invitar a alguien</h2>
    <p>Mándale este enlace. Lo abre en su teléfono o su computadora, escribe su nombre y espera a que tú lo dejes entrar. No necesita cuenta.</p>
    <p class="cb-invita-e" id="cb-invita-e" role="status"></p>
    <div class="cb-dos" id="cb-invita-b"><a id="cb-invita-w" target="_blank" rel="noopener">WhatsApp</a><button type="button" id="cb-invita-c">Copiar el enlace</button></div>
    <button type="button" class="cb-suave cb-ancho" id="cb-invita-o">Mandarlo por otro lado</button>
    <p class="cb-nota" id="cb-invita-n"></p>
    <p class="cb-aviso" id="cb-invita-otra" data-tono="ojo" hidden>Tus invitados están llegando a tu otra Cabina abierta. <button type="button" class="cb-enlace">Recibirlos aquí</button></p>
    <ul class="cb-lista"><li>Sirve <b>en vivo</b> y también para <b>grabar</b>. Fuera del aire conversan sin que nadie los oiga.</li><li>Caben hasta cuatro personas a la vez.</li><li>Con <b>audífonos</b>, los dos se oyen\
 mejor y sin eco.</li></ul>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-invita-x">Listo</button></div>
  </div></div>
  <div class="cb-hoja" id="cb-uno" hidden role="dialog" aria-modal="true" aria-labelledby="cb-uno-t"><div class="cb-papel">
    <h2><i class="cb-cara" id="cb-uno-i" aria-hidden="true"></i><span id="cb-uno-t"></span></h2><p id="cb-uno-d" role="status"></p>
    <label>Su volumen<input id="cb-uno-v" type="range" min="0" max="200" step="5"></label>
    <div class="cb-dos"><button type="button" id="cb-uno-m"></button><button type="button" id="cb-uno-s">Sacar del programa<small>Puede volver a tocar el enlace</small></button></div>
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${pl.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,_o=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function Nr(e){let{$:a,I:o,hoja:w,cerrarHoja:d,tapar:C,atras:E,motor:u}=e,m=(W,ee)=>{W.textContent!==ee&&(W.textContent=ee)},p="",l=!1,
h=null,U=!1,Q=new Set,A=xr({web:e.web,motor:u,nodos:e.nodos,yo:e.yo,anota:e.anota,cambio:()=>K(),solo:W=>{h=null,A.ponPrivado(!1),e.yo().fase!=="lista"&&(e.silenciar(!0),e.contarle(W.nombre+" salió. Tu micrófono sigue ce\
rrado: tócalo para hablar."))},hablan:W=>ge(W),llego:W=>{e.timbre(),!e.yo().flujo&&!A.dentro().length&&u(),K()},lleno:()=>e.contarle("Ya hay cuatro invitados. Saca a uno para que entre otro."),seFue:W=>e.contarle(W.nombre+
" salió del programa.",!0),mano:W=>{e.timbre(),e.contarle(W.nombre+" pide la palabra.",!0)},sordo:W=>e.contarle("El micrófono de "+W.nombre+" dejó de dar sonido. Su página le dice cómo conectarlo otra vez."),vencida:()=>e.
contarle("El enlace de tus invitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),q="",T=()=>a("habla").value.trim().slice(0,40),be=W=>(q=T(),q?Object.assign(W,{quien:q}):W),ie=!1,H=()=>{ie||A.invitacion()||
(ie=!0,e.correo("invitacion",{ver:!0},6e4).then(W=>{W&&W.codigo&&!A.invitacion()&&A.pon(W)},()=>{}).then(()=>{ie=!1}))};async function Y(W){if(!l){l=!0,fe("Preparando tu enlace…");try{A.pon(await e.correo("invitacion",
be(W?{cambiar:!0}:{}),9e3)),l=!1,fe(),W&&e.hizo("invito","Cambió el enlace de los invitados")}catch(ee){l=!1,fe(ee&&ee.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del ministerio en «Mensajes».":
ee&&ee.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",ee&&/sesion|no/.test(ee.motivo)?"sesion":"re\
d")}}}function fe(W,ee){let Be=A.invitacion(),J=!!Be&&!W,Te=a("invita-e"),ye=a("invita-c"),Ue=a("invita-o"),Fe=a("invita-n"),oa=a("invita-w");Te.dataset.tono=ee?"mal":J?"bien":"";let aa=W||(J?Be.enlace.replace(/^https?:\/\//,
""):"");if(Te.textContent!==aa&&(Te.textContent=aa,J)){let V=aa.indexOf("/")+1;Te.textContent=aa.slice(0,V),Te.append(document.createElement("wbr"),aa.slice(V))}if(ye.disabled=!J&&!ee,oa.hidden=!J,a("invita-b").dataset.uno=
String(!J),m(ye,ee==="sesion"?"Ir a «Mensajes»":ee?"Intentar otra vez":"Copiar el enlace"),ye.dataset.falla=ee||"",Ue.hidden=!J||!navigator.share,Fe.hidden=!J,!J)return;let ea="Te invito a hablar conmigo en la Radio Av\
ivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+Be.enlace;oa.href="https://wa.me/?text="+encodeURIComponent(ea),oa.onclick=()=>e.hizo("invito","Mandó el enlace para un invitado"),Ue.onclick=()=>navigator.
share({text:ea}).catch(()=>{});let Ce=new Date(Be.vence);Fe.textContent="Sirve hasta el "+dl[Ce.getDay()]+" "+Ce.getDate()+" de "+fl[Ce.getMonth()]+". ";let i=document.createElement("button");i.type="button",i.className=
"cb-enlace",i.textContent="Cambiar el enlace",i.onclick=F,Fe.append(i)}function F(){let W=A.dentro().map(ee=>ee.nombre);if(W.length){w("Ahora hay alguien contigo","<p></p><p>Mientras tanto nadie más entra sin que tú lo d\
igas.</p>",[["Entendido",d,"fuerte"]]),a("hoja-c").firstChild.textContent="Si cambias el enlace, se le corta la conversación a "+_o(W)+". Cámbialo cuando terminen.";return}w("¿Cambiar el enlace?","<p>El de ahora deja \
de servir: quien lo tenga ya no podrá entrar.</p>",[["Dejarlo así",d,"",!0],["Sí, cambiarlo",()=>{d(),Y(!0)},"fuerte"]])}function v(){a("invita").hidden&&(a("invita").hidden=!1,C(!0),E.abrir(k),fe(),a("invita-x").focus(
{preventScroll:!0}),A.invitacion()?A.invitacion().vence-Date.now()<864e5&&!A.dentro().length?Y(!0):T()&&T()!==q&&e.correo("invitacion",be({}),2e4).catch(()=>{q=""}):Y())}function k(){a("invita").hidden||(a("invita").hidden=
!0,E.cerrar(k),C(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=v,a("invita-x").onclick=k,a("invita-otra").lastElementChild.onclick=()=>{Ye=!1,A.traer()},a("invita-c").onclick=async()=>{let W=a("invita-c"),
ee=W.dataset.falla;if(ee==="sesion"){k(),e.aMensajes();return}if(ee){Y();return}let Be=A.invitacion().enlace,J=!0;try{await navigator.clipboard.writeText(Be)}catch{let ye=document.createElement("textarea");ye.value=Be,ye.
style.cssText="position:fixed;opacity:0",a("invita").append(ye),ye.select();try{J=document.execCommand("copy")}catch{J=!1}ye.remove()}m(W,J?"Copiado":"No se pudo copiar"),J&&e.hizo("invito","Copió el enlace para un invit\
ado"),setTimeout(()=>m(W,"Copiar el enlace"),1800)};let O=()=>A.gente().filter(W=>!W.dentro&&!Q.has(W.id));function R(W){u();let ee=A.gente().find(J=>J.id===W);if(!ee)return;A.deja(W);let Be=e.yo();Be.flujo?(e.ecoDe(),U?
e.contarle(ee.nombre+" ya está contigo.",!0):(U=!0,e.contarle((Be.fase==="aire"||Be.fase==="graba"?ee.nombre+" ya está en el programa.":ee.nombre+" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos\
 se oyen mejor.",!0))):e.contarle(ee.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let W=O()[0];W&&R(W.id)},a("llega-no").onclick=()=>{let W=O()[0];W&&(Q.add(W.id),K(),e.
contarle(W.nombre+" sigue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function ue(W){if(W!==A.privado())if(W)h=e.yo().mudo,A.ponPrivado(!0),e.silenciar(!0);else{let ee=h;h=null,A.ponPrivado(!1),e.silenciar(
!!ee)}}a("inv-priv").onclick=()=>ue(!A.privado()),a("secreto-no").onclick=()=>ue(!1),a("inv-cam").onclick=async()=>{let W=a("inv-cam");W.disabled=!0;try{await A.ponCamara(!A.camara())}catch(ee){e.contarle(ee&&/NotAllowed|Security/.
test(ee.name)?"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}W.disabled=!1,K()};function ae(W){p=W,a("uno").hidden=!1,C(!0),E.abrir(we),Ve(),a("uno-\
x").focus({preventScroll:!0})}function we(){a("uno").hidden||(p="",a("uno").hidden=!0,E.cerrar(we),C(!1))}let $e=W=>{let ee=e.yo(),Be=ee.fase==="aire"||ee.fase==="volviendo"||ee.fase==="graba";return{va:Be,graba:ee.fase===
"graba",sale:Be&&W.aire&&!A.privado()}};function We(W){let ee=$e(W);return!W.directo&&!W.porPagina?"Conectando el sonido…":!W.pantalla&&W.aparato==="telefono"?"Salió de la página un momento":W.sordo?"Su micrófono dej\
ó de dar sonido":W.mic?W.aire?A.privado()?"Solo lo oyes tú":ee.sale?ee.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":ee.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono cerrado"}
function Ve(){if(!p)return;let W=A.gente().find(Ue=>Ue.id===p);if(!W||!W.dentro){we();return}m(a("uno-i"),Ee(W.nombre)),m(a("uno-t"),W.nombre);let ee=W.directo?W.pierde>.06?"Su internet está fallando: puede oírse cortado\
.":W.ms>350?"Su internet va lento: su voz llega un poco tarde.":"La conexión va bien.":W.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";m(a("uno-d"),We(W)+". "+ee);let Be=a("uno-v");document.
activeElement!==Be&&(Be.value=W.vol);let J=a("uno-m"),Te=W.aire?"Cerrar su micrófono":"Abrir su micrófono",ye=W.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(J.dataset.t!==Te){J.dataset.t=Te,J.textContent=Te;let Ue=document.
createElement("small");Ue.textContent=ye,J.append(Ue)}J.setAttribute("aria-pressed",String(!W.aire))}a("uno-x").onclick=we,a("uno-v").oninput=W=>A.volumen(p,Number(W.target.value)),a("uno-m").onclick=()=>{let W=A.gente().
find(ee=>ee.id===p);W&&A.aire(p,!W.aire),Ve()},a("uno-a").onclick=W=>{let ee=W.target.closest("button");if(!ee||ee.dataset.si)return;let Be=ee.textContent;A.recado(p,Be),ee.dataset.si="true",ee.textContent="Enviado",setTimeout(
()=>{ee.textContent=Be,delete ee.dataset.si},1600)},a("uno-s").onclick=()=>{let W=p,ee=A.gente().find(Be=>Be.id===W);ee&&(we(),w("¿Sacar del programa?","<p></p>",[["Dejarlo",d,"",!0],["Sí, sacar",()=>{d(),A.saca(W)},"f\
uerte"]]),a("hoja-c").firstChild.textContent="Se le va a cerrar la conversación a "+ee.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let Ee=W=>(Array.from((W||"").trim())[0]||"·").toUpperCase(),pe=new Map,
xe=0,K=()=>{if(xe)return;xe=1;let W=()=>{xe&&(xe=0,Ne())};document.hidden||requestAnimationFrame(W),setTimeout(W,document.hidden?30:250)};function P(W){let ee=document.createElement("li");ee.innerHTML=`<button type="butt\
on" class="cb-inv-c"><i class="cb-cara" aria-hidden="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${hl}</em><button type="\
button" class="cb-redondo cb-inv-m"></button><div hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[Be,J,Te,ye]=ee.children,[Ue,Fe]=ye.children;
return Be.onclick=()=>{W.dentro&&ae(W.id)},J.onclick=()=>A.baja(W.id),Te.onclick=()=>A.aire(W.id,!W.aire),Ue.onclick=()=>R(W.id),Fe.onclick=()=>A.saca(W.id),{li:ee,cuerpo:Be,mano:J,mic:Te,espera:ye,video:Be.children[1],cara:Be.
children[0],b:Be.querySelector("b"),s:Be.querySelector("small")}}let se=window.matchMedia("(min-width: 900px)"),Se=document.createComment(" invitados ");a("inv").before(Se);function Le(){let W=a("inv"),ee=e.cb.querySelector(
".cb-cuerpo");se.matches?W.parentNode!==ee&&ee.insertBefore(W,ee.children[1]||null):W.previousSibling!==Se&&Se.after(W),W.querySelectorAll("video").forEach(Be=>{Be.srcObject&&Be.play().catch(()=>{})})}Le(),se.addEventListener(
"change",()=>{Le(),K()});function Ne(){let W=A.gente(),ee=e.yo(),Be=ee.fase==="aire"||ee.fase==="volviendo"||ee.fase==="graba",J=A.dentro(),Te=A.estado(),ye=A.privado();Q.forEach(i=>{W.some(V=>V.id===i)||Q.delete(i)}),a(
"inv").hidden=!W.length,e.cb.dataset.invitados=String(J.length),e.cb.dataset.banda=String(!!W.length&&se.matches),e.cb.dataset.imagen=String(J.some(i=>i.imagen));let Ue=a("inv-l");Ue.dataset.n=String(W.length),pe.forEach(
(i,V)=>{W.some(N=>N.id===V)||(i.li.remove(),pe.delete(V))}),W.sort((i,V)=>V.dentro-i.dentro||i.n-V.n).forEach((i,V)=>{let N=pe.get(i.id);N||(N=P(i),pe.set(i.id,N)),Ue.children[V]!==N.li&&Ue.insertBefore(N.li,Ue.children[V]||
null),m(N.b,i.nombre),m(N.cara,Ee(i.nombre)),m(N.s,i.dentro?We(i):"Quiere entrar"),N.li.dataset.dentro=String(i.dentro),N.li.dataset.sale=String(i.dentro&&$e(i).sale),N.li.dataset.mal=String(i.dentro&&(!i.directo&&!i.porPagina||
i.directo&&i.pierde>.06)),N.espera.hidden=i.dentro,N.mic.hidden=!i.dentro,N.mano.hidden=!i.mano;let Z=String(i.aire);N.mic.dataset.si!==Z&&(N.mic.dataset.si=Z,N.mic.innerHTML=i.aire?o.mic:o.micno),N.mic.setAttribute("ari\
a-label",(i.aire?"Cerrar el micrófono de ":"Abrir el micrófono de ")+i.nombre),N.cuerpo.setAttribute("aria-label",i.nombre+". "+N.s.textContent),N.cuerpo.disabled=!i.dentro;let Oe=i.dentro&&i.imagen;N.li.dataset.video=
String(!!Oe),N.video.hidden=!Oe,N.cara.hidden=!!Oe,N.video.srcObject!==(Oe||null)&&(N.video.srcObject=Oe||null,Oe&&N.video.play().catch(()=>{}))});let Fe=a("inv-priv");Fe.hidden=!Be||!J.length||ye,a("inv-cam").hidden=!J.
length,a("inv-cam").setAttribute("aria-pressed",String(!!A.camara())),m(a("inv-cam").querySelector("span"),A.camara()?"Apagar tu cámara":"Que te vean");let oa=O(),aa=a("llega");aa.hidden=!oa.length||Te.otra,oa.length&&m(
aa.firstChild,oa.length>1?oa[0].nombre+" y "+(oa.length-1)+" más quieren entrar":oa[0].nombre+" quiere entrar"),a("secreto").hidden=!ye,ye&&m(a("secreto").firstChild,ee.fase==="graba"?"Solo entre ustedes: no se graba lo\
 que dicen":"Solo entre ustedes: los oyentes no los oyen"),a("invita-otra").hidden=!Te.otra;let ea=a("a-inv-t"),Ce=A.invitacion();m(ea,Te.otra?"Te esperan en tu otra Cabina abierta":J.length?"Está contigo "+_o(J.map(i=>i.
nombre)):Ce?"Tu enlace está listo. Nadie ha llegado todavía":"Hablan juntos, cada uno desde donde esté"),Ve(),e.pintar(),Te.otra&&!Ye&&a("invita").hidden&&Ke()}let Ye=!1;function Ke(){e.yo().fase!=="lista"||!document.
hasFocus()||(Ye=!0,w("Tus invitados están en otra pantalla","<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",d],["Traerlos aquí",()=>{d(),Ye=!1,A.traer()},
"fuerte"]]))}let ge=W=>{pe.forEach((Be,J)=>Be.li.toggleAttribute("data-habla",W.includes(J)));let ee=A.dentro().filter(Be=>W.includes(Be.id)).map(Be=>Be.nombre);e.hablan(ee)},Pe=W=>W.key!=="Escape"?!1:a("uno").hidden?a("\
invita").hidden?!1:(k(),!0):(we(),!0);return["uno","invita"].forEach(W=>a(W).addEventListener("click",ee=>{ee.target===a(W)&&(W==="uno"?we:k)()})),K(),{mira:H,medir:A.medir,cambio:()=>{A.cambio(),K()},empieza:()=>{Q.clear(),
A.empieza()},cuentas:A.cuentas,privado:A.privado,secreto:ue,tecla:Pe,dentro:A.dentro,esperan:O,cuando:()=>A.privado()?0:Math.max(0,...A.dentro().filter(W=>W.aire).map(W=>W.habla||0)),acompanan:()=>!A.privado()&&A.dentro().
some(W=>W.aire&&Date.now()-W.habla<6e3),nombres:()=>_o(A.dentro().filter(W=>W.aire).map(W=>W.nombre)),abierta:()=>!a("invita").hidden||!a("uno").hidden,abrir:v,juntos:A,_:()=>Object.assign(A._(),{invitacion:!!A.invitacion(),
esperan:O().length})}}var Oo={hechos:4e3,oyentes:2e3,minutos:720},Ir=7*864e5;function gl(){let e={programas:new Map,hechos:new Map},a=null,o=()=>a||(a=new Promise((d,C)=>{let E=indexedDB.open("af-diario",1);E.onerror=()=>C(E.error),E.onupgradeneeded=
()=>{["programas","hechos"].forEach(u=>E.result.createObjectStore(u,{keyPath:"clave"}))},E.onsuccess=()=>{let u=E.result;u.onclose=()=>{a=null},u.onversionchange=()=>{u.close(),a=null},d(u)}}).catch(d=>{throw a=null,d})),
w=async(d,C,E)=>{let u=await o();return new Promise((m,p)=>{let l=u.transaction([d],C),h=E(l.objectStore(d));l.oncomplete=()=>m(h&&h.result),l.onabort=l.onerror=()=>p(l.error)})};return{pon:(d,C)=>w(d,"readwrite",E=>E.put(
C)).catch(()=>{e[d].set(C.clave,C)}),quita:(d,C)=>(e[d].delete(C),w(d,"readwrite",E=>E.delete(C)).catch(()=>{})),todos:async d=>{let C=[];try{C=await w(d,"readonly",E=>E.getAll())}catch{}return C.concat([...e[d].values()])}}}
var Vr=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),bt=e=>String(e||"").slice(0,160);function Ur(e){let a=gl(),o=null,w=null,d=0,C=0,E=0,u=0,m="",p=!1,l=null,h=()=>Date.
now()-o.empezo;function U(v,k){!o||o.hechos.length>=Oo.hechos||o.hechos.push(k?[h(),v,k]:[h(),v])}let Q=v=>({clave:v.clave,tipo:v.tipo,titulo:v.titulo,habla:v.habla,empezo:v.empezo,termino:v.termino,hechos:v.hechos,oyentes:v.
oyentes,minutos:Array.from(v.minutos,k=>(k||[0,0,0]).map(O=>Math.min(60,Math.round(O)))),aparato:v.aparato,grabacion:v.grabacion}),A=()=>{o&&(C=Date.now(),o.late=C,a.pon("programas",o))};async function q(v){E=Date.now();
try{return await e.correo("programa",Q(v)),v.enviado=v.termino?v.termino:0,v.falla=0,!0}catch(k){return k&&k.motivo==="no"&&(v.falla=(v.falla||0)+1),!1}}function T(v,k){o={clave:Vr(),tipo:k,titulo:bt(v.titulo),habla:bt(v.
habla),empezo:v.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},w={mic:!0,cancion:"",fondo:"",efecto:"",titulo:o.titulo+"|"+
o.habla,caida:0,fuera:0,pausa:!1},m="",d=Date.now(),u=E=0,U("sale"),e.empieza(),A()}function be(){let v=o;if(e.cuentas(),ie(Object.assign(e.mira(),{cancion:null,fondo:null,fase:v.tipo==="vivo"?"aire":"graba",pausa:!1})),
U("termina",m?{porque:bt(m)}:null),v.termino=Date.now(),o=null,v.late=v.termino,v.termino-v.empezo<3e3){a.quita("programas",v.clave);return}a.pon("programas",v),l={clave:v.clave,ida:q(v).then(k=>(a.pon("programas",v),k))}}
function ie(v){let k=w,O=Date.now(),R=v.flujo&&!v.mudo;R!==k.mic&&(k.mic=R,U("mic",{si:R}));let ue=v.cancion,ae=ue?(ue.id||"")+"|"+ue.t:"";if(ae!==k.cancion&&(k.cancion&&!ae&&U("cancion-fin"),k.cancion=ae,ue)){let We={t:bt(
ue.t)};ue.a&&(We.a=bt(ue.a)),ue.id&&!ue.f&&(We.id=String(ue.id).slice(0,40)),ue.s&&(We.s=Math.round(ue.s)),U("cancion",We)}let we=v.fondo?v.fondo.n:"";we!==k.fondo&&(k.fondo=we,we?U("fondo",{t:bt(we)}):U("fondo-fin")),v.
efecto!==k.efecto&&(k.efecto=v.efecto,U("voz",v.efecto?{t:bt(v.efecto)}:{}));let $e=bt(v.titulo)+"|"+bt(v.habla);if($e!==k.titulo&&(k.titulo=$e,o.titulo=bt(v.titulo),o.habla=bt(v.habla),U("titulo",{t:o.titulo,h:o.habla})),
v.fase==="volviendo"&&!k.caida)k.caida=O,k.cedio=v.cedida,U(v.cedida?"cede":"corte");else if(v.fase==="aire"&&k.caida){let We=Math.round((O-k.caida)/1e3);k.caida=0,k.cedio?U("retoma"):U("vuelve",{s:We})}v.fuera&&!k.fuera?
(k.fuera=O,U("fuera")):!v.fuera&&k.fuera&&(U("dentro",{s:Math.round((O-k.fuera)/1e3)}),k.fuera=0),v.pausa!==k.pausa&&(k.pausa=v.pausa,U(v.pausa?"pausa":"sigue"))}function H(){let v=Date.now(),k=e.mira(),O=k.fase==="aire"||
k.fase==="volviendo";if(!o)if(k.fase==="aire"||k.fase==="graba")T(k,k.fase==="graba"?"grabado":"vivo");else return;if(o.tipo==="vivo"?!O:k.fase!=="graba"){be();return}ie(k);let R=Math.min(3e3,v-d)/1e3,ue=Math.floor(h()/6e4);
if(d=v,ue>=0&&ue<Oo.minutos&&!k.pausa&&k.fase!=="volviendo"){let we=o.minutos[ue]||(o.minutos[ue]=[0,0,0]);k.habla1&&(we[0]+=R),k.suena&&(we[1]+=R),k.ellos&&(we[2]+=R)}let ae=o.oyentes[o.oyentes.length-1];o.tipo==="vivo"&&
k.oyentes!=null&&v-u>(ae&&ae[1]!==k.oyentes?3e3:3e4)&&o.oyentes.length<Oo.oyentes&&(u=v,o.oyentes.push([h(),k.oyentes])),v-C>5e3&&A(),v-E>(E?6e4:4e3)&&h()>4e3&&q(o)}let Y=0;function fe(v,k,O){a.pon("hechos",{clave:Vr(),cuando:Date.
now(),que:v,texto:bt(k),datos:O||{}}),clearTimeout(Y),Y=setTimeout(F,2500)}async function F(){if(!p){p=!0;try{let v=await a.todos("hechos");for(let k=0;k<v.length;k+=100){let O=v.slice(k,k+100);try{await e.correo("hechos",
{hechos:O})}catch(R){if(!R||R.motivo!=="no"||Date.now()-O[0].cuando<Ir)break}for(let R of O)await a.quita("hechos",R.clave)}for(let k of await a.todos("programas")){if(o&&k.clave===o.clave)continue;if(!k.termino){if(Date.
now()-k.late<12e4)continue;if(k.termino=k.late,k.hechos.push([k.termino-k.empezo,"termina",{porque:"Se cerró la página"}]),k.termino-k.empezo<3e3){await a.quita("programas",k.clave);continue}await a.pon("programas",k)}
if(k.enviado){Date.now()-k.termino>Ir&&await a.quita("programas",k.clave);continue}if(k.falla>4)continue;let O=await q(k);if(await a.pon("programas",k),!O)break}}finally{p=!1}}}return setTimeout(F,15e3),setInterval(F,5*6e4),
window.addEventListener("online",()=>setTimeout(F,4e3)),window.addEventListener("pagehide",A),{tic:H,anota:U,hizo:fe,async reporte(){H();let v=l;return v&&await Promise.race([v.ida,new Promise(k=>setTimeout(k,7e3))])?v.clave:
""},porque:v=>{m=v},clave:()=>o?o.clave:"",async guardada({creada:v,id:k,s:O}){let R=(await a.todos("programas")).filter(ue=>ue.tipo==="grabado"&&Math.abs(ue.empezo-v)<2e4).sort((ue,ae)=>Math.abs(ue.empezo-v)-Math.abs(ae.
empezo-v))[0];R&&(R.grabacion={id:k,s:Math.round(O)},await q(R),await a.pon("programas",R))},_:()=>({programa:o&&Q(o),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:F})}}var yl="11_Musica_subida",Br="10_Programas/",wl=15,El=["lun","mar","mié","jue","vie","sáb","dom"],Al=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,Ro=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=\
"2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,Nn={salta:Ro('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'),sube:Ro('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'),ve:Ro(
'<path d="M9 5l7 7-7 7"/>')},Hr=e=>`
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
        <div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-salta">${Nn.salta}Saltar esta</button><button type="button" class="cb-fuerte" id="cb-emi-pon">${e.lupa}Poner otra</button></div>
      </div>
      <div class="cb-tarjeta cb-emi-viene"><h2>Lo que viene</h2><ul id="cb-emi-cola"></ul><button type="button" class="cb-enlace" id="cb-emi-ya">Ver lo que ya sonó</button></div>
      </div><div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-pro"><h2>Programación</h2><div class="cb-fichas" id="cb-emi-dias" role="group" aria-label="Qué día"></div><ul id="cb-emi-prog"></ul><p class="cb-nota" id="cb-emi-resto"></p></div>
      <div class="cb-emi-sub"><div class="cb-tarjeta cb-emi-alm"><h2>Almacén de música<span id="cb-emi-cu" hidden></span></h2><p class="cb-nota">Lo que la radio tiene guardado para sonar. Lo que añadas se queda en ella.<\
/p>
        <div class="cb-dos"><button type="button" class="cb-fuerte" id="cb-emi-sube">${Nn.sube}Añadir música</button><button type="button" class="cb-suave" id="cb-emi-guar">Ver o eliminar</button></div></div>
      <div class="cb-tarjeta cb-emi-lis"><h2>Tus listas de música</h2><ul id="cb-emi-l"></ul><div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-nueva">${e.mas}Crear una lista</button></div>
        <button type="button" class="cb-enlace" id="cb-emi-reinicia">¿La radio no suena?</button></div></div>
      </div>
      <input type="file" id="cb-emi-file" accept="audio/*,.mp3,.m4a,.ogg,.opus,.flac,.wav" multiple hidden>
    </section>`,$r=e=>`
  <div class="cb-hoja cb-grande cb-eh" id="cb-el" hidden role="dialog" aria-modal="true" aria-labelledby="cb-el-t"><div class="cb-papel">
    <div class="cb-bib-alto"><h2 id="cb-el-t"></h2><button type="button" class="cb-redondo" id="cb-el-x" aria-label="Cerrar">${e.quitar}</button></div>
    <div class="cb-el-c" id="cb-el-c"></div>
    <div class="cb-bib-pie"><p id="cb-el-dice" role="status"></p><button type="button" class="cb-suave" id="cb-el-des" hidden>Deshacer</button><button type="button" class="cb-fuerte" id="cb-el-ok">Listo</button></div>
  </div></div>
  <div class="cb-hoja cb-grande cb-eh" id="cb-eb" hidden role="dialog" aria-modal="true" aria-labelledby="cb-eb-t"><div class="cb-papel">
    <div class="cb-bib-alto"><h2 id="cb-eb-t"></h2><button type="button" class="cb-redondo" id="cb-eb-x" aria-label="Cerrar">${e.quitar}</button>
      <div class="cb-busca">${e.lupa}<input id="cb-eb-q" type="search" placeholder="Busca una canción o un cantante" aria-label="Buscar una canción o un cantante" autocomplete="off" autocapitalize="none" spellcheck="fals\
e" enterkeyhint="search"></div>
      <div class="cb-fichas" id="cb-eb-g" role="group" aria-label="De qué lista"></div></div>
    <ul id="cb-eb-l"></ul>
    <div class="cb-bib-pie"><p id="cb-eb-dice" role="status"></p><button type="button" class="cb-suave" id="cb-eb-var" aria-pressed="false" hidden>Elegir varias</button><button type="button" class="cb-fuerte" id="cb-eb-o\
k">Listo</button></div>
  </div></div>`,Kt=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),No=e=>new Promise(a=>setTimeout(a,e)),ct=e=>e===1?"1 canción":e+" canciones",Sl=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let o=Math.floor(Math.random()*(a+1));[e[a],e[o]]=[e[o],e[a]]}return e};function Fr(e){let{$:a,I:o,hoja:w,cerrarHoja:d,tapar:C,atras:E,pide:u,limpiarTitulo:m}=e,p=(c,z)=>{c.textContent!==z&&(c.textContent=z)},l=(c,z,G)=>{
let ce=document.createElement(c);return z&&(ce.className=z),G!=null&&(ce.textContent=G),c==="button"&&(ce.type="button"),ce},h=(c,z,G)=>{let ce=l("button",G||"cb-suave",c);return ce.onclick=z,ce},U="nada",Q=[],A=[],q=null,
T=!1,be=0,ie=null,H=0,Y=0,fe=!1,F=c=>{let z=m(c&&(c.title||c.text)||""),G=m(c&&c.artist||"");return{t:z||G||"Sin nombre",a:z?G:""}},v=c=>Object.assign(F(c.song),{id:(/queue\/(\d+)/.exec(c.links&&c.links.self||"")||[])[1],
va:!!c.sent_to_autodj,s:Number(c.duration)||0,en:Number(c.played_at)||0,de:c.playlist||"",pedida:!!c.is_request}),k=c=>String(c.description||"").startsWith(Ot),O=()=>A.filter(c=>!k(c)&&c.source!=="remote_url");async function R(c){
if(U==="cargando")return;let z=U;U!=="lista"&&(U="cargando",pa());try{let[G,ce,ze]=await Promise.all([u("queue"),c||!A.length?u("playlists"):null,u("status").catch(()=>null)]);Q=lt(G).map(v),ce&&(A=lt(ce)),T=!!ze&&ze.backendRunning===
!1,U="lista",Y=Date.now()}catch(G){U=G.cerrada?"cerrada":z==="lista"?"lista":"error"}pa()}async function ue(c){return q&&!c||(q=lt(await u("files")).filter(z=>z.id&&z.path).map(z=>{let G=F(z);return{id:z.id,path:z.path,t:G.
t,a:G.a,s:Number(z.length)||0,en:Number(z.uploaded_at||z.mtime)||0,l:(z.playlists||[]).map(ce=>ce.id),deCarpeta:(z.playlists||[]).filter(ce=>ce.folder).map(ce=>ce.id),q:Kt([z.title,z.artist,z.album].join(" "))}}).sort((z,G)=>z.
t.localeCompare(G.t,"es"))),q}let ae=(c,z)=>(Fe()&&!n?ea:n?r:We)(c,z);async function we(c){if(fe)return!1;fe=!0;let z=!1;pa();try{let G=await c();z=!0,G&&ae(G)}catch(G){G.cerrada?(e.entrar(),ae("Entra al panel de la radi\
o y vuelve a intentar.",!0)):ae(G.mia?G.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return fe=!1,await R(!0),setTimeout(()=>{Fa()||R()},9e3),z}let $e=c=>Object.
assign(new Error(c),{mia:!0});function We(c,z){if(window.innerWidth<900||!e.seVe()){e.contarle(c,!z);return}ie={t:c,mal:z},clearTimeout(H),H=setTimeout(()=>{ie=null,pa()},12e3),pa()}let Ve=async c=>{let z=await u("files/\
batch",{method:"PUT",json:c});if(z&&z.success===!1)throw new Error((z.errors||[]).join(" "));return z},Ee=()=>{let c=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":c&&c.live&&c.live.is_live?c.live.streamer_name||
"otra persona":""},pe=()=>{let c=e.np();return c&&c.now_playing?Object.assign(F(c.now_playing.song),{de:c.now_playing.playlist||"",en:c.now_playing.played_at||0,s:c.now_playing.duration||0}):null},xe=()=>{let c=Q.find(G=>G.
va),z=pe();return c?"«"+c.t+"»":z&&!Ee()?"«"+z.t+"»":""};function K(c){return we(async()=>{let z=Ee();return await Ve({do:"queue",files:[c.path]}),e.hizo("cola","Puso «"+c.t+"» para que siguiera en la radio",{t:c.t}),
z==="yo"?"«"+c.t+"» suena cuando termines tu programa.":z?"«"+c.t+"» suena cuando termine el programa en vivo.":"«"+c.t+"» suena después de "+(xe()||"la que está sonando")+"."})}function P(c){let z=pe();w("¿Poner\
la ya?","<p></p>",[["No",d,"",!0],["Sí, ponerla ya",()=>{d(),we(async()=>(await Ve({do:"immediate",files:[c.path]}),e.hizo("puso","Puso «"+c.t+"» en la radio al momento",{t:c.t}),"«"+c.t+"» entra en unos segundos."))},
"fuerte"]]),a("hoja-c").firstChild.textContent=(z?"Se corta «"+z.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+c.t+"»."}function se(){let c=pe();w("¿Saltar esta canción?",
"<p></p>",[["Dejarla",d,"",!0],["Sí, saltarla",()=>{d(),we(async()=>(await u("backend/skip",{method:"POST"}),e.hizo("salto",c?"Saltó «"+c.t+"»":"Saltó la canción que sonaba",c?{t:c.t}:{}),"Listo: en unos segundos e\
mpieza la que sigue."))},"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(c?" «"+c.t+"»":"")+" para todos los oyentes y empieza "+(Q[0]?"«"+Q[0].t+"».":"la que sigue.")}let Se=c=>we(async()=>(await u("queue\
/"+c.id,{method:"DELETE"}),e.hizo("quito","Quitó «"+c.t+"» de lo que venía en la radio",{t:c.t}),"«"+c.t+"» ya no viene.")),Le=(c,z)=>we(async()=>{let G=(await ue()).filter(He=>He.l.includes(c.id));if(!G.length)throw $e(
"Esa lista todavía no tiene canciones.");let ce=c.order==="sequential"?G.slice().sort((He,Xe)=>He.path.localeCompare(Xe.path)):Sl(G),ze=[],De=0;if(c.order==="sequential"){let He=lt(await u("playlist/"+c.id+"/queue").catch(
()=>[])).map(Xe=>G.find(la=>la.id===(Xe.id||Xe.media&&Xe.media.id))).filter(Boolean);He.length&&(ce=He)}for(let He of ce){if(ze.length>=wl||De>=z*60)break;ze.length&&De+He.s>z*60+420||(ze.push(He),De+=He.s)}await Ve({do:"\
queue",files:ze.map(He=>He.path).reverse()}),e.hizo("cola","Puso «"+c.name+"» por "+Pt(De)+" en la radio",{lista:c.name,n:ze.length});let Qe=Ee();return"«"+c.name+"» suena "+Pt(De)+" ("+ct(ze.length)+"), "+(Qe?"cuand\
o termine el programa en vivo.":"después de "+(xe()||"la que está sonando")+".")}),Ne=c=>Yt(c%100===59?(c+41)%2400:c),Ye=c=>Jt(Math.floor(c/60)%24,c%60),Ke=c=>{let z=(c.days||[]).map(Number).sort(),G=z.join("");return(!z.
length||z.length===7?"todos los días":G==="12345"?"de lunes a viernes":G==="67"?"sábados y domingos":nt(z.map(ce=>(z.length>2?El:vt)[ce-1])))+", "+Yt(c.start_time)+" a "+Ne(c.end_time)},ge=c=>{let z=c.schedule_items||[],
G={once_per_x_songs:"cada "+ct(c.play_per_songs||0),once_per_x_minutes:"cada "+c.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[c.type];return[G,z.length?Ke(z[0])+(z.length>1?" y "+(z.length-1)+" más":""):
G?"":"todo el día"].filter(Boolean).join(" · ")};function Pe(c,z){let G=c.filter(Qe=>Qe.is_enabled&&!Qe.is_jingle&&Number(Qe.num_songs)&&/^(default|once_per_hour)$/.test(Qe.type||"default")),ce=[];if(G.some(Qe=>(Qe.type||
"default")==="default"&&!(Qe.schedule_items||[]).length))return[];G.forEach(Qe=>(Qe.schedule_items||[]).forEach(He=>{let Xe=qt(He.start_time),la=qt(He.end_time);Lt(He,z)&&ce.push(la>Xe?[Xe,la+1]:[Xe,1440]),la<=Xe&&Lt(He,
z-1)&&ce.push([0,la+1])}));let ze=[],De=0;return ce.sort((Qe,He)=>Qe[0]-He[0]).forEach(([Qe,He])=>{Qe-De>3&&ze.push([De,Qe]),De=Math.max(De,He)}),1440-De>3&&ze.push([De,1440]),ze}let W=c=>c.some(([z,G])=>G-z>1435)?"en to\
do el día":nt(c.slice(0,4).map(([z,G])=>"de "+Ye(z)+" a "+Ye(G)));function ee(c,z,G){let ce=kt(Xa(e.zona()).d),ze=A.filter(Qe=>Qe!==c||z).map(Qe=>Qe===c?{...c,...z}:Qe),De=[];for(let Qe=0;Qe<8&&!De.length;Qe++){let He=Pe(
A,ce+Qe);De=Pe(ze,ce+Qe).filter(([Xe,la])=>!He.some(([ga,s])=>ga<=Xe&&s>=la))}return De.length?new Promise(Qe=>{w("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{d(),Qe(G())}],["Dejarla como está",()=>{
d(),Qe(!1)},"fuerte"]]),a("hoja-c").firstChild.textContent=ft("Con ese cambio no suena nada "+W(De))}):G()}let Be=(c,z)=>{let G=()=>we(async()=>(await u("playlist/"+c.id,{method:"PUT",json:{is_enabled:z}}),e.hizo("lista",
(z?"Encendió":"Apagó")+" la lista «"+c.name+"»",{lista:c.name,si:z}),z?"«"+c.name+"» ya entra en la radio.":"«"+c.name+"» ya no suena."));if(z&&!Number(c.num_songs)){ae("Primero agrégale canciones.",!0);return}z?
G():ee(c,{is_enabled:!1},G)},J=c=>{let z=l("button","cb-emi-sw");return z.setAttribute("role","switch"),z.setAttribute("aria-checked",String(!!c.is_enabled)),z.setAttribute("aria-label","«"+c.name+"» encendida"),z.append(
l("i")),z.disabled=fe,z.onclick=()=>Be(c,!c.is_enabled),z},Te=0,ye=null,Ue=60,Fe=()=>!a("el").hidden,oa=()=>A.find(c=>c.id===Te),aa=null;a("el-des").onclick=()=>{let c=aa;c&&we(async()=>(await N(c.l,[c.x],!0),e.hizo("agr\
ego","Devolvió «"+c.x.t+"» a la lista «"+c.l.name+"»",{t:c.x.t,lista:c.l.name}),"«"+c.x.t+"» está otra vez en esta lista."))};function ea(c,z){let G=a("el-dice");p(G,c),G.dataset.tono=z?"mal":"bien",aa=null,a("el\
-des").hidden=!0}function Ce(c){Te=c,ye=null,Ue=60,ea(""),a("el").hidden=!1,C(!0),E.abrir(i),a("el-c").scrollTop=0,Z(),a("el-x").focus({preventScroll:!0}),ue().then(Z,()=>{})}function i(){a("el").hidden||(a("el").hidden=
!0,Te=0,aa=null,a("el-des").hidden=!0,I(),C(!1),E.cerrar(i),pa())}let V=(c,z,G)=>ee(c,{schedule_items:z},()=>we(async()=>{let ce={schedule_items:z.map(De=>({...De,start_date:De.start_date||null,end_date:De.end_date||null,
days:(De.days||[]).map(Number)}))};if(z.length||(ce.backend_options=(c.backend_options||[]).filter(De=>De!=="interrupt")),await u("playlist/"+c.id,{method:"PUT",json:ce}),((await u("playlist/"+c.id)).schedule_items||[]).
length!==z.length)throw $e("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Cambió las horas de «"+c.name+"»: "+(z.length?nt(z.map(Ke)):"todo el día"),{lista:c.name}),G}));async function N(c,z,G){
let ce=new Map;z.filter(ze=>!ze.deCarpeta.includes(c.id)).forEach(ze=>{let De=ze.l.filter(He=>He!==c.id&&!ze.deCarpeta.includes(He)).concat(G?[c.id]:[]),Qe=De.sort().join();ce.has(Qe)||ce.set(Qe,{q:De,f:[]}),ce.get(Qe).f.
push(ze)});for(let{q:ze,f:De}of ce.values())await Ve({do:"playlist",files:De.map(Qe=>Qe.path),playlists:ze}),De.forEach(Qe=>{Qe.l=ze.concat(Qe.deCarpeta.filter(He=>!ze.includes(He)))})}function Z(){let c=oa();if(!c||a("e\
l").hidden){!c&&Fe()&&i();return}let z=a("el-c"),G=z.scrollTop,ce=c.schedule_items||[];p(a("el-t"),c.name),z.textContent="";let ze=l("p","cb-el-a");ze.append(l("span","",c.is_enabled?"Encendida: entra en la radio":"Apaga\
da: no suena"),J(c)),z.append(ze);let De=l("div","cb-el-s");De.append(l("h3","","Ponerla ahora por un rato"));let Qe=l("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([te,ke])=>{let Ze=h(ke,()=>Le(c,te));Ze.
disabled=fe||!Number(c.num_songs),Qe.append(Ze)}),De.append(Qe),c.is_jingle||z.append(De);let He=l("div","cb-el-s");if(He.append(l("h3","","Cuándo suena")),c.type!=="default")He.append(l("p","cb-nota",ft("Suena "+ge(c))));else{
let te=l("div","cb-tres cb-dos-t");if([["Todo el día",()=>{ce.length?w("¿Que suene todo el día?","<p>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",d],["Sí",()=>{d(),ye=null,V(c,[],"Ahora suena t\
odo el día.")},"fuerte"]]):(ye=null,Z())},!ce.length&&!ye],["A ciertas horas",()=>{ce.length||(ye=ye||Oe(),Z())},!!ce.length||!!ye]].forEach(([ke,Ze,va])=>{let Ea=h(ke,Ze,"");Ea.setAttribute("aria-pressed",String(va)),te.
append(Ea)}),He.append(te),ce.length){let ke=l("ul","cb-el-h");ce.forEach((Ze,va)=>{let Ea=l("li"),Ta=l("button","cb-redondo");Ta.innerHTML=o.quitar,Ta.setAttribute("aria-label","Quitar "+Ke(Ze)),Ta.disabled=fe,Ta.onclick=
()=>{ce.length===1?w("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes apagarla.</p>",[["Dejarla",d],["Que suene todo el día",()=>{d(),V(c,[],"Ahora suena todo el día.")}]]):V(c,ce.filter(
(Za,Dt)=>Dt!==va),"Listo: ya no suena a esa hora.")};let xa=Ke(Ze);Ea.append(l("span","",xa.charAt(0).toUpperCase()+xa.slice(1)),Ta),ke.append(Ea)}),He.append(ke)}ye?He.append(qe(c,ce)):ce.length&&He.append(h("Agregar ot\
ras horas",()=>{ye=Oe(),Z()}))}z.append(He);let Xe=q?q.filter(te=>te.l.includes(c.id)):null,la=l("div","cb-el-s");la.append(l("h3","","Canciones"+(Xe?" ("+Xe.length+")":"")));let ga=l("div","cb-dos"),s=h("",()=>g(c)),b=h(
"",()=>je(c.id));s.innerHTML=o.mas+"Agregar",b.innerHTML=Nn.sube+"Subir de mi equipo",ga.append(s,b),la.append(ga);let L=l("ul","cb-el-m");Xe?Xe.length?Xe.slice(0,Ue).forEach(te=>{let ke=l("button","cb-redondo");ke.innerHTML=
o.quitar,ke.setAttribute("aria-label","Quitar «"+te.t+"» de la lista"),ke.disabled=fe||te.deCarpeta.includes(c.id),ke.onclick=()=>we(async()=>(await N(c,[te],!1),e.hizo("quito","Quitó «"+te.t+"» de la lista «"+c.name+
"»",{t:te.t,lista:c.name}),"«"+te.t+"» ya no está en esta lista. Sigue guardada en la radio.")).then(Ze=>{Ze&&Te===c.id&&(aa={l:c,x:te},a("el-des").hidden=!1)}),L.append(B(te,ke))}):L.append(l("li","cb-vacio","Todaví\
a no tiene canciones.")):L.append(l("li","cb-vacio","Trayendo sus canciones…")),la.append(L),Xe&&Xe.length>Ue&&la.append(h("Ver más",()=>{Ue+=100,Z()})),z.append(la);let ve=l("p","cb-el-f"),_e=h("Cambiar el nombre",()=>da(
c),"cb-enlace"),D=h("Borrar la lista",()=>x(c),"cb-enlace");ve.append(_e,D),z.append(ve),z.scrollTop=G}let Oe=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});function qe(c,z){let G=l("div","cb-el-n"),ce=l("div","cb-dias");
ce.setAttribute("role","group"),ce.setAttribute("aria-label","Qué días"),vt.forEach((b,L)=>{let ve=h(b.slice(0,2).replace(/^./,_e=>_e.toUpperCase()),()=>{ye.d=ye.d.includes(L+1)?ye.d.filter(_e=>_e!==L+1):ye.d.concat([L+
1]),ve.setAttribute("aria-pressed",String(ye.d.includes(L+1))),s()},"");ve.setAttribute("aria-pressed",String(ye.d.includes(L+1))),ve.setAttribute("aria-label",b),ce.append(ve)});let ze=l("div","cb-dos"),De=(b,L)=>{let ve=l(
"label","",b),_e=l("input");return _e.type="time",_e.value=ye[L],_e.oninput=_e.onchange=()=>{ye[L]=_e.value,s()},ve.append(_e),ve};ze.append(De("Empieza","de"),De("Termina","a"));let Qe=b=>{let[L,ve]=String(b||"").split(
":").map(Number);return isNaN(L)||isNaN(ve)?null:L*100+ve},He=()=>({start_time:Qe(ye.de),end_time:Qe(ye.a),start_date:null,end_date:null,days:ye.d.length===7?[]:ye.d.slice().sort()}),Xe=l("p","cb-frase"),la=l("div","cb-d\
os"),ga=h("Guardar",()=>{let b=He();V(c,z.concat([b]),ft("Listo: suena "+Ke(b))).then(L=>{L&&(ye=null,Z())})},"cb-fuerte"),s=()=>{let b=He(),L=ye.d.length?b.start_time==null||b.end_time==null?"Elige las dos horas.":b.start_time===
b.end_time?"Empieza y termina a la misma hora.":"":"Elige al menos un día.";p(Xe,L||ft("Suena "+Ke(b)+(b.end_time<b.start_time?" del día siguiente":""))+" Si a esa hora ya suena otra, se turnan."),Xe.dataset.tono=L?"oj\
o":"",ga.disabled=fe||!!L};return la.append(h("Cancelar",()=>{ye=null,Z()}),ga),G.append(ce,ze,Xe,la),s(),G}function Je(c,z,G){w(c,'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',
[["Cancelar",d],["Guardar",()=>{let ze=a("nuevo").value.trim();ze&&(d(),G(ze))},"fuerte"]]);let ce=a("nuevo");ce.value=z,ce.focus({preventScroll:!0})}let da=c=>Je("Cambiar el nombre",c.name,z=>we(async()=>(await u("playl\
ist/"+c.id,{method:"PUT",json:{name:z}}),e.hizo("lista","La lista «"+c.name+"» ahora se llama «"+z+"»",{lista:z}),"Ahora se llama «"+z+"»."))),ta=()=>Je("Crear una lista","",c=>we(async()=>{let z=await u("playlists",
{method:"POST",json:{name:c,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!0,backend_options:[],schedule_items:[]}});
e.hizo("lista","Creó la lista «"+c+"»",{lista:c}),await R(!0);let G=A.find(ce=>z&&ce.id===z.id)||A.filter(ce=>ce.name===c).pop();return G&&Ce(G.id),"«"+c+"» está creada y apagada. Agrégale canciones y enciéndela."})),
x=c=>{w("¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, borrarla",()=>{d(),ee(c,null,()=>we(async()=>(await u("playlist/"+c.id,{method:"DELET\
E"}),e.hizo("borro","Borró la lista «"+c.name+"»",{lista:c.name}),q=null,i(),"La lista «"+c.name+"» se borró.")))}],["No borrarla",d,"fuerte"]]),a("hoja-c").firstChild.textContent="Se borra «"+c.name+"»"+(Number(
c.num_songs)?", con "+ct(Number(c.num_songs)):"")+" y sus horas."},n=!1,M=0,$="",oe=0,le=new Set,f=80,S=!1,me=!1;function r(c,z){let G=a("eb-dice");p(G,c),G.dataset.tono=z?"mal":"bien"}function g(c,z,G){n=!0,S=!!z,me=!!G,
M=c?c.id:0,$="",oe=0,le.clear(),f=80,a("eb-q").value="",p(a("eb-t"),c?"Agregar a «"+c.name+"»":S?"Almacén de música":"Poner otra"),r(""),a("eb").hidden=!1,C(!0),E.abrir(j),ne(),a("eb-l").scrollTop=0,(e.movil?a("eb-x"):
a("eb-q")).focus({preventScroll:!0}),ue(!c).then(ne,ce=>{ce.cerrada?(j(),e.entrar()):r("No se pudieron traer las canciones. Revisa el internet.",!0)})}function j(){a("eb").hidden||(a("eb").hidden=!0,n=!1,I(),C(!1),E.cerrar(
j))}function B(c,...z){let G=l("li"),ce=l("button","cb-redondo cb-oir"),ze=re(c),De=l("span","cb-emi-c");return ce.innerHTML=ze?o.pausa:o.play,ze&&ce.classList.add("on"),ce.setAttribute("aria-label",(ze?"Parar «":"Oír s\
olo tú «")+c.t+"»"),ce.onclick=()=>X(c),De.append(l("b","",c.t),l("small","",[c.a,Gt(c.s)].filter(Boolean).join(" · "))),G.append(ce,De,...z),G}function ne(){if(!n)return;let c=a("eb-l"),z=a("eb-g"),G=c.scrollTop;if(z.
textContent=c.textContent="",!q){c.append(l("li","cb-vacio","Trayendo las canciones de la radio…"));return}let ce=A.find(b=>b.id===M),ze=S?q.filter(b=>!b.path.startsWith(Br)):q,De=b=>ze.filter(L=>L.l.includes(b)).length;
[["","Todas",ze.length]].concat(S?[["nuevas","Últimas",Math.min(40,ze.length)],["sueltas","Sin lista",ze.filter(b=>!b.l.length).length]].filter(b=>b[2]):[]).concat(O().filter(b=>b.id!==M).map(b=>[b.id,b.name,De(b.id)]).
filter(b=>b[2])).forEach(([b,L,ve])=>{let _e=h(L+" "+ve,()=>{$=b,f=80,c.scrollTop=0,ne()},"");_e.setAttribute("aria-pressed",String($===b)),z.append(_e)});let Qe=Kt(a("eb-q").value).split(/\s+/).filter(Boolean),He=$==="n\
uevas"?ze.slice().sort((b,L)=>L.en-b.en||L.id-b.id).slice(0,40):ze,Xe=He.filter(b=>(!$||$==="nuevas"||($==="sueltas"?!b.l.length:b.l.includes($)))&&Qe.every(L=>b.q.includes(L)));if(Xe.slice(0,f).forEach(b=>{if(me){let te=le.
has(b.id),ke=l("button","cb-redondo cb-emi-mar cb-emi-fuera");ke.innerHTML=te?o.bote:"",ke.setAttribute("aria-pressed",String(te)),ke.setAttribute("aria-label",(te?"No eliminar":"Elegir")+" «"+b.t+"»"),ke.onclick=()=>{
te?le.delete(b.id):le.add(b.id),ne()},c.append(B(b,ke));return}if(ce){let te=b.l.includes(ce.id),ke=le.has(b.id),Ze=l("button","cb-redondo cb-emi-mar");Ze.innerHTML=te||ke?o.bien:o.mas,Ze.disabled=te,Ze.setAttribute("ari\
a-pressed",String(te||ke)),Ze.setAttribute("aria-label",te?"Ya está en la lista":(ke?"Quitar":"Agregar")+" «"+b.t+"»"),Ze.onclick=()=>{ke?le.delete(b.id):le.add(b.id),ne()},c.append(B(b,Ze));return}let L=oe===b.id,ve=B(
b),_e=ve.children[1],D=h("",()=>{oe=L?0:b.id,ne()},"cb-emi-c");if(D.append(..._e.childNodes),D.setAttribute("aria-expanded",String(L)),_e.replaceWith(D),c.append(ve),L){let te=l("div","cb-emi-o"),ke=h("Que siga",()=>K(b),
"cb-fuerte"),Ze=h("Ponerla ya",()=>P(b));if(ke.disabled=Ze.disabled=fe,te.append(ke),Ee()||te.append(Ze),ve.append(te),ve.dataset.elegida="true",S){let va=l("div","cb-emi-mas"),Ea=h("Cambiar el nombre",()=>Ga(b)),Ta=Ka(b,
"Descargar","cb-suave"),xa=h("",()=>Ya([b]),"cb-suave cb-emi-borra");xa.innerHTML=o.bote+"Eliminar de la radio",Ea.disabled=xa.disabled=fe,va.append(Ea,Ta,xa),ve.append(va)}}}),Xe.length>f){let b=l("li");b.append(h("Ver \
más",()=>{f+=100,ne()})),c.append(b)}Xe.length||c.append(l("li","cb-vacio","No hay ninguna con ese nombre.")),c.scrollTop=G;let la=le.size,ga=a("eb-ok"),s=a("eb-var");p(ga,ce&&la?"Agregar "+la:me&&la?"Eliminar "+la:"Lis\
to"),ga.classList.toggle("cb-peligro",me&&la>0),s.hidden=!S,s.setAttribute("aria-pressed",String(me)),p(s,me?"Dejar de elegir":"Elegir varias"),me?r(la?"":"Marca las que quieras eliminar."):S?a("eb-dice").textContent||r(
"Toca una para ver qué puedes hacer."):ce?r(la?"":"Toca el + de las que quieras."):a("eb-dice").textContent||r("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{f=80,a("eb-l").scrollTop=0,ne()},a("eb-x").onclick=
j,a("eb-var").onclick=()=>{me=!me,le.clear(),oe=0,r(""),ne()},a("eb-ok").onclick=()=>{if(me&&le.size){Ya([...le].map(G=>q.find(ce=>ce.id===G)).filter(Boolean));return}let c=A.find(G=>G.id===M),z=[...le].map(G=>q.find(ce=>ce.
id===G)).filter(Boolean);j(),c&&z.length&&we(async()=>(await N(c,z,!0),e.hizo("lista","Agregó "+ct(z.length)+" a la lista «"+c.name+"»",{lista:c.name,n:z.length}),z.length===1?"«"+z[0].t+"» ya está en la lista.":"S\
e agregaron "+ct(z.length)+"."))};let re=c=>e.oir().es("c"+c.id)&&e.oir().suena();function I(){let c=e.oir(),z=c.va();z&&z.k[0]==="c"&&c.parar()}function X(c){let z=e.oir();if(re(c)){z.parar();return}z.tocar({k:"c"+c.id,
t:c.t,a:c.a,u:"/api/station/"+e.CFG.shortcode+"/file/"+c.id+"/play",s:c.s})}let he=0;function de(c,z){let G=new Map;return c&&z.filter(ce=>ce.l.includes(c.id)).forEach(ce=>{let ze=ce.path.split("/").slice(0,-1).join("/");
ze&&G.set(ze,(G.get(ze)||0)+1)}),[...G].sort((ce,ze)=>ze[1]-ce[1]).map(ce=>ce[0])[0]||yl}function je(c){he=c||0,a("emi-file").value="",a("emi-file").click()}let Ie=c=>{g(null,!0,c),A.length||R(!0)};async function Me(c,z,G,ce){
if(!A.length){if(ae("Mirando tus listas…"),await R(!0),e.faltar(""),U==="cerrada"){e.entrar();return}if(!A.length){ae("No se pudo mirar la radio. Revisa el internet e intenta otra vez.",!0);return}}if(e.yo().fase!=="li\
sta"&&!na){w(e.yo().fase==="graba"?"Estás grabando":"Estás al aire","<p>Subir música usa tu internet, y tu voz se puede cortar. Es mejor hacerlo cuando termines.</p>",[["Cuando termine",d,"",!0],["Subirla ahora",()=>{
na=!0,d(),Me(c,z,G,ce)}]]);return}na=!1;let ze=O().filter(He=>!He.is_jingle).sort((He,Xe)=>Xe.is_enabled-He.is_enabled);w(c,'<p></p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",d],[G,()=>{let He=Number(
a("aqui").value)||0;d(),ce(He)},"fuerte"]]),a("hoja-c").firstChild.textContent=z;let De=a("aqui");ze.forEach(He=>{let Xe=l("option","",He.name+(He.is_enabled?"":" (apagada)"));Xe.value=He.id,De.append(Xe)});let Qe=l("opt\
ion","","Ninguna por ahora");Qe.value=0,De.append(Qe)}let na=!1,ra=()=>Me("Añadir música a la radio","Queda guardada en la radio. Elige a qué lista va: así se sabe cuándo suena. Puedes añadir varias a la vez.","Ele\
gir las canciones",je),fa=(c,z)=>Me(c.length===1?"Guardarla en la radio":"Guardarlas en la radio","Queda"+(c.length===1?"":"n")+" en el almacén de la radio, para usarla"+(c.length===1?"":"s")+" cuando quieras y desde cu\
alquier equipo. Elige a qué lista va"+(c.length===1?"":"n")+".","Guardar",G=>La(c,G).then(z));a("emi-file").onchange=()=>{let c=[...a("emi-file").files];c.length&&La(c,he)};let Oa=0;async function La(c,z){let G=new Map,
ce=c.filter(De=>(/^audio\//.test(De.type)||Al.test(De.name))&&De.size<314572800),ze=A.find(De=>De.id===z);return ce.length?(Oa++,await we(async()=>{let De=de(ze,await ue()),Qe=Object.assign([],{nombres:new Set}),He=[];for(let[
la,ga]of ce.entries()){let s=ce.length>1?" ("+(la+1)+" de "+ce.length+")":"",b=ga.name.lastIndexOf("."),L=ga.name.slice(0,b).normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",ve=ga.name.slice(b).
toLowerCase(),_e="Subiendo «"+L.slice(0,60)+"»"+s,D=Wt(L)+ve;for(let te=2;q.some(ke=>ke.path===De+"/"+D)||Qe.nombres.has(D);te++)D=Wt(L)+"-"+te+ve;Qe.nombres.add(D),ae(_e+"…");try{await e.enviar(ga,De,D,(va,Ea)=>ae(Ea||
_e+"… "+Math.round(va*100)+" %"));let te=null;for(let va=0;va<6&&!te;va++)va&&await No(700*va),te=await e.buscar(De,D);if(!te)throw new Error("no aparece");let ke=String(te.media.title||""),Ze=L.split(/\s+[-–]\s+/);(!ke||
Wt(ke.replace(/\.\w{2,5}$/,""))===D.slice(0,-ve.length))&&await u("file/"+te.media.id,{method:"PUT",json:Ze.length>1?{title:Ze.slice(1).join(" - "),artist:Ze[0]}:{title:L}}).catch(()=>{}),Qe.push(te.media.id),G.set(ga,te.
media.id)}catch(te){if(te.cerrada)throw te;He.push(ga.name)}}if(!Qe.length)throw $e("No se pudo subir. Revisa el internet e intenta otra vez.");let Xe=(await ue(!0)).filter(la=>Qe.includes(la.id));return G.forEach((la,ga)=>G.
set(ga,Xe.find(s=>s.id===la))),ze&&await N(ze,Xe,!0),e.mesa().refrescar(),e.hizo("subio","Subió "+ct(Qe.length)+(ze?" a la lista «"+ze.name+"»":""),{n:Qe.length,lista:ze?ze.name:""}),(Qe.length===1?"«"+(Xe[0]?Xe[0].t:
"La canción")+"» ya está en la radio":"Ya están en la radio "+ct(Qe.length))+(ze?", en «"+ze.name+"»."+(ze.is_enabled?"":" Esa lista está apagada: enciéndela para que suene."):".")+(He.length?" No se pudo con "+ct(
He.length)+".":"")}),Oa--,G):(ae("Eso no es música que la radio pueda tocar. Prueba con un MP3.",!0),G)}let Ka=(c,z,G)=>{let ce=l("a",G||"cb-enlace",z);return ce.href="/api/station/"+e.CFG.shortcode+"/file/"+c.id+"/play",
ce.download=(Wt(c.t)||"cancion")+(/\.\w{2,5}$/.exec(c.path)||[".mp3"])[0],ce};function Ga(c){w("Cambiar el nombre",'<label>Canción<input id="cb-nuevo" type="text" maxlength="120" autocomplete="off"></label><label>Quién l\
a canta<input id="cb-nuevo2" type="text" maxlength="120" autocomplete="off"></label>',[["Cancelar",d],["Guardar",()=>{let z=a("nuevo").value.trim(),G=a("nuevo2").value.trim();z&&(d(),we(async()=>(await u("file/"+c.id,{method:"\
PUT",json:{title:z,artist:G}}),await ue(!0),e.mesa().renombrar(c.id,z),"Ahora se llama «"+z+"».")))},"fuerte"]]),a("nuevo").value=c.t,a("nuevo2").value=c.a,a("nuevo").focus({preventScroll:!0})}function Ya(c){if(!c.length||
fe)return;if(!A.length){ae("Espera un momento: se está mirando la radio.",!0);return}let z=new Set(c.map(D=>D.id)),G=c.length===1?c[0]:null,ce=q.filter(D=>!z.has(D.id)),ze=(D,te)=>Kt(D.t)===Kt(te.t)&&Kt(D.a)===Kt(te.a),
De=D=>ce.some(te=>ze(te,D)),Qe=new Set(A.filter(D=>D.is_enabled&&!D.is_jingle).map(D=>D.id));if(!ce.some(D=>D.l.some(te=>Qe.has(te)))){w("No se puede eliminar","<p>La radio se quedaría sin música y en silencio. Añade otr\
a primero.</p>",[["Entendido",d,"fuerte"]]);return}let He=pe(),Xe=A.filter(D=>c.some(te=>te.l.includes(D.id))),la=Xe.filter(D=>!ce.some(te=>te.l.includes(D.id))),ga=D=>nt(D.map(te=>"«"+te.name+"»")),s=e.mesa().cancion(),
b=G?"No, dejarla":"No, dejarlas",L=[G?"Se borra del almacén de la radio, no solo de una lista.":"Se borran del almacén de la radio, no solo de una lista: "+nt(c.slice(0,5).map(D=>"«"+D.t+"»").concat(c.length>5?[c.length-
5+" más"]:[]))+".",Xe.length?(G?"Ya no sonará en ":"Ya no sonarán en ")+ga(Xe)+".":"",la.length?(la.length===1?"La lista ":"Las listas ")+ga(la)+(la.length===1?" se queda vacía.":" se quedan vacías."):"",s&&z.has(s.
id)?"«"+s.t+"» está sonando en tu Cabina: se corta.":He&&!Ee()&&c.some(D=>ze(He,D)&&!De(D))?"«"+He.t+"» está sonando ahora en la radio: termina, y no vuelve a sonar.":"",G&&De(G)?"Hay otra con el mismo nombre en la\
 radio: esa se queda.":""].concat(c.filter(D=>e.usa(D.id)).map(D=>(G?"Es ":"«"+D.t+"» es ")+e.usa(D.id)+" en «Tu programa»: tendrás que elegir otra.")).filter(Boolean),ve=(D,te)=>{let ke=a("hoja-c");ke.prepend(...D.
map(Ze=>l("p","",Ze))),te&&ke.append(te)},_e=()=>{a("seguro").checked&&(d(),we(async()=>{let D=0;for(let te of c){if(c.length>1&&ae("Eliminando "+(D+1)+" de "+c.length+"…"),!De(te))for(let ke of Q.filter(Ze=>Ze.id&&!Ze.
va&&ze(Ze,te)))await u("queue/"+ke.id,{method:"DELETE"}).catch(()=>{});try{await u("file/"+te.id,{method:"DELETE"})}catch(ke){if(ke.estado!==404)throw D&&(q=null,e.mesa().olvidar(c.slice(0,D).map(Ze=>Ze.id)),le.clear(),ue().
then(ne,()=>{})),ke}D++}return e.mesa().olvidar([...z]),le.clear(),me=!1,oe=0,await ue(!0),e.hizo("borro","Eliminó "+(G?"«"+G.t+"»":ct(c.length))+" de la radio para siempre",{t:G?G.t:"",n:c.length}),G?"«"+G.t+"» ya n\
o está en la radio.":"Se eliminaron "+ct(c.length)+" de la radio."}))};w(G?"¿Eliminar «"+G.t+"» de la radio?":"¿Eliminar "+ct(c.length)+" de la radio?","",[[b,d,"fuerte",!0],["Seguir",()=>{w("Se elimina"+(G?"":"n")+
" para siempre",'<label class="cb-si cb-seguro"><input type="checkbox" id="cb-seguro"><span>Sí, sé que no se puede'+(G?"":"n")+" recuperar</span></label>",[[b,d,"fuerte",!0],["Eliminar para siempre",_e]]),ve([G?"«"+G.
t+"» desaparece de la radio y nadie la puede recuperar, ni tú. Si después la quieres, hay que subirla otra vez.":"Esas "+ct(c.length)+" desaparecen de la radio y nadie las puede recuperar, ni tú. Si después las quiere\
s, hay que subirlas otra vez."]);let D=a("hoja-b").lastChild;D.classList.add("cb-peligro"),D.disabled=!0,a("seguro").onchange=te=>{D.disabled=!te.target.checked}}]]),ve(L,G?Ka(G,"Guardar antes una copia en este equipo"):
null)}function it(){if(e.yo().fase!=="lista"){w("Estás al aire","<p>Para reiniciar la radio, termina primero tu programa.</p>",[["Entendido",d,"fuerte"]]);return}let c=Ee();w("¿Reiniciar la radio?","<p>Hazlo solo si se\
 quedó en silencio. Se corta para todos los oyentes unos 20 segundos y vuelve sola con su programación.</p>"+(c?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",d,
"",!0],["Sí, reiniciarla",()=>{d(),we(async()=>{We("Reiniciando la radio…"),await u("restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await No(4e3);for(let z=0;z<12;z++){let G=await u("status").catch(
()=>null);if(G&&G.backendRunning&&G.frontendRunning)return"La radio ya volvió. Dale unos segundos y debe sonar.";await No(2500)}throw $e("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}
let Fa=()=>!a("el").hidden||!a("eb").hidden,Qa=c=>{let z=Xa(e.zona(),new Date(c*1e3));return Jt(Math.floor(z.m/60),z.m%60)};function Ia(){let c=pe(),z=Ee(),G=Date.now()/1e3;p(a("emi-t"),z==="yo"?"Tú, en vivo":c?c.t:"Mir\
ando qué suena…"),p(a("emi-a"),z==="yo"?"La programación espera a que termines":c?[c.a,z?"en vivo":c.de?"de «"+c.de+"»":""].filter(Boolean).join(" · "):"");let ce=c&&!z?c.s:0,ze=ce?Math.max(0,Math.min(ce,G-c.en)):
0,De=a("emi-pr");De.parentNode.hidden=!ce,De.style.transform=`scaleX(${ce?ze/ce:0})`,p(a("emi-r1"),ce?Gt(ze):""),p(a("emi-r2"),ce?Gt(ce):""),a("emi-r1").parentNode.hidden=!ce;let Qe=a("emi-vivo");Qe.hidden=!z,z&&p(Qe,z===
"yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu programa, usa «Música».":"Está transmitiendo "+z+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!z;let He=e.oyentes();a(
"emi-n").hidden=!He,p(a("emi-n"),He),a("emi-salta").disabled=a("emi-pon").disabled=fe||U!=="lista",Va()}function Va(){let c=e.oir(),z=a("emi-oye"),G=c.radio()&&c.suena(),ce=Ee()==="yo",ze=String(G);z.hidden=!c.hayRadio()||
e.yo().fase==="graba"||e.yo().fase==="conectando",z.dataset.va!==ze&&(z.dataset.va=ze,z.setAttribute("aria-pressed",ze),z.firstChild.innerHTML=G?o.pausa:o.play),p(z.querySelector("b"),G?"Dejar de escuchar":ce?"Oír cómo s\
ale":"Escuchar la radio"),p(z.querySelector("small"),G?c.comoVa()||(ce?"Así te oyen, entre 20 segundos y un minuto detrás":"Lo que cambies aquí lo oyes unos segundos después"):ce?"Tu programa, como lo oyen todos":"Co\
mo la oyen todos ahora mismo"),a("emi-vol").hidden=!G||e.sinVolumen}let wa="";function Ba(){Va();let c=e.oir().va(),z=c?c.k+c.pausa:"";z!==wa&&(wa=z,ne(),Z())}a("emi-oye").onclick=()=>e.escuchar();{let c=a("emi-vol").querySelector(
"input");c.value=e.O.volRadio==null?100:e.O.volRadio,c.oninput=()=>e.oir().volumen(Number(c.value))}function pa(){let c=a("emi-dice"),z=a("p-radio");if(z.dataset.e=U==="cargando"&&A.length?"lista":U,c.textContent="",U===
"cerrada"){c.append(l("p","cb-aviso","Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí."));let ce=l("a","cb-fuerte","Entrar al panel");ce.href="/login",ce.target="_blank",ce.rel="noopene\
r",c.append(ce,h("Ya entré",()=>{U="nada",R(!0)}))}else if(U==="error")c.append(l("p","cb-aviso","No se pudo hablar con la radio. Revisa el internet."),h("Intentar otra vez",()=>{U="nada",R(!0)}));else if(U==="cargando"&&
!A.length)c.append(l("p","cb-aviso","Mirando cómo está la radio…"));else if(ie){let ce=l("p","cb-aviso",ie.t);ce.dataset.tono=ie.mal?"mal":"bien",c.append(ce)}else if(T){let ce=l("p","cb-aviso","La radio está apagada\
: no suena.");ce.dataset.tono="mal",c.append(ce,h("Encenderla",it,"cb-fuerte"))}let G=q&&q.filter(ce=>!ce.path.startsWith(Br)).length;a("emi-cu").hidden=!G,p(a("emi-cu"),G?ct(G):""),Ia(),(U==="lista"||A.length)&&(Aa(),sa(),
Da()),Z(),ne()}function Aa(){let c=a("emi-cola");if(c.textContent="",!Q.length){c.append(l("li","cb-vacio","La radio está eligiendo lo que sigue."));return}let z=Ee();Q.forEach(G=>{let ce=l("li"),ze=l("span","cb-emi-c");
if(ze.append(l("b","",G.t),l("small","",[G.a,G.de?"«"+G.de+"»":G.pedida?"la pidió un oyente":"la pusiste tú"].filter(Boolean).join(" · "))),ce.append(l("time","",G.va?"Enseguida":G.en&&!z?Qa(G.en):"Después"),ze),!G.
va&&G.id){let De=l("button","cb-redondo");De.innerHTML=o.quitar,De.disabled=fe,De.setAttribute("aria-label","Quitar «"+G.t+"»"),De.onclick=()=>Se(G),ce.append(De)}c.append(ce)})}function sa(){let c=Xa(e.zona()),z=a("em\
i-dias"),G=a("emi-prog");if(z.dataset.de!==c.d+be){z.dataset.de=c.d+be,z.textContent="";for(let s=0;s<7;s++){let b=At(c.d,s),L=h(s===0?"Hoy":s===1?"Mañana":vt[_t(b)-1].replace(/^./,ve=>ve.toUpperCase()),()=>{be=s,sa()},
"");L.setAttribute("aria-pressed",String(s===be)),z.append(L)}}let ce=kt(c.d)+be,ze=[];A.filter(s=>s.is_enabled&&!s.is_jingle&&Number(s.num_songs)).forEach(s=>(s.schedule_items||[]).forEach(b=>{let L=qt(b.start_time),ve=qt(
b.end_time);Lt(b,ce)&&ze.push({l:s,p:L,q:ve,x:b}),ve<L&&ve>0&&Lt(b,ce-1)&&ze.push({l:s,p:0,q:ve,x:b,sigue:!0})})),ze.sort((s,b)=>s.p-b.p||s.q-b.q),G.textContent="";let De=ze.length;if(be===0)for(let s=ze.length-1;s>=0;s--)
ze[s].q>ze[s].p&&c.m>=ze[s].q+1&&ze.splice(s,1);ze.forEach(({l:s,p:b,q:L,x:ve,sigue:_e})=>{let D=k(s),te=be===0&&c.m>=b&&(c.m<L||L<b),ke=h("",()=>D?e.misProgramas():Ce(s.id),"cb-emi-p"),Ze=l("span","cb-emi-c");Ze.append(
l("b","",s.name),l("small","",(D?"Tu programa":_e?"Sigue desde anoche, hasta las "+Ne(kn(L)):"Hasta las "+Ne(ve.end_time))+(te?" · ahora":""))),ke.append(l("time","",_e?"12:00 a. m.":Yt(ve.start_time)),Ze),ke.insertAdjacentHTML(
"beforeend",Nn.ve);let va=l("li");te&&(va.dataset.ya="true"),va.append(ke),G.append(va)}),ze.length||G.append(l("li","cb-vacio",De?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let Qe=O().
filter(s=>s.is_enabled&&Number(s.num_songs)&&!(s.schedule_items||[]).length),He=Qe.filter(s=>s.type==="default"&&!s.is_jingle).map(s=>"«"+s.name+"»"),Xe=Qe.filter(s=>s.type!=="default"||s.is_jingle).map(s=>"«"+s.name+
"» "+ge(s)),la=Pe(A,ce),ga=a("emi-resto");ga.dataset.tono=la.length?"ojo":"",p(ga,[la.length?ft("No hay ninguna lista "+W(la))+" La radio se queda en silencio.":He.length?(De?"El resto del día ":"Todo el día ")+(He.length>
1?"se mezclan ":"suena ")+nt(He)+".":"",Xe.length?ft((la.length||He.length?"También ":"Entre canciones ")+(Xe.length>1?"suenan ":"suena ")+nt(Xe)):""].filter(Boolean).join(" "))}function Da(){let c=a("emi-l");c.textContent=
"",O().sort((z,G)=>Number(G.is_enabled)-Number(z.is_enabled)||z.name.localeCompare(G.name,"es")).forEach(z=>{let G=l("li"),ce=h("",()=>Ce(z.id),"cb-emi-n"),ze=ge(z);ce.append(l("b","",z.name),l("small","",[ct(Number(z.num_songs)||
0),z.total_length?Pt(z.total_length):"",z.is_enabled?ze:"apagada"].filter(Boolean).join(" · "))),G.dataset.si=String(!!z.is_enabled),G.append(ce,J(z)),c.append(G)})}a("emi-salta").onclick=se,a("emi-pon").onclick=()=>g(),
a("emi-nueva").onclick=ta,a("emi-sube").onclick=ra,a("emi-guar").onclick=()=>Ie(),a("emi-reinicia").onclick=it,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=i,["el","eb"].forEach(c=>a(c).addEventListener(
"click",z=>{z.target===a(c)&&(c==="el"?i:j)()})),setInterval(()=>{document.hidden||!e.seVe()||(Ia(),Date.now()-Y>12e3&&U==="lista"&&!fe&&!Fa()&&(Y=Date.now(),R(Math.random()<.2)))},1e3),document.addEventListener("visibil\
itychange",()=>{!document.hidden&&U==="cerrada"&&e.seVe()&&(U="nada",R(!0))});let Ja=c=>Math.floor(Date.parse(c)/1e3)||null,Ha=c=>new Date(c*1e3).toISOString();async function et(c,z){if(c==="historial")return lt(await u(
"history?start="+encodeURIComponent(Ha(Number(z.desde)||0))+"&end="+encodeURIComponent(Ha(Number(z.hasta)||Date.now()/1e3)))).map(G=>Object.assign(F(G.song),{cuando:G.played_at,dura:G.duration||0,lista:G.playlist||"",locutor:G.
streamer||"",antes:G.listeners_start||0,despues:G.listeners_end||0}));if(c==="transmisiones"){let[G,ce]=await Promise.all([u("streamers/broadcasts?per_page=300"),u("files?searchPhrase=10_Programas").catch(()=>[])]),ze=new Map(
lt(ce).map(De=>[String(De.path).split("/").pop(),De]));return lt(G).map(De=>{let Qe=Ja(De.timestampStart),He=De.recording&&ze.get(De.recording.path.split("/").pop()),Xe=He&&!/^stream[\s_]+\d/i.test(He.title||"")?F(He):null;
return{id:De.id,desde:Qe,hasta:De.timestampEnd?Ja(De.timestampEnd):null,t:Xe?Xe.t:"",a:Xe?Xe.a:"",s:De.streamer&&De.streamer.display_name||"",archivo:He?He.id:null,programa:null}})}if(c==="oir"&&Number(z.archivo))return e.
oirPrograma(Number(z.archivo));throw Object.assign(new Error("no"),{motivo:"no"})}return{oido:Ba,sube:()=>Oa>0,almacen:{subir:ra,guardar:fa,ver:Ie},abrir:()=>{be=0,U!=="lista"||Date.now()-Y>4e3?R(!0):pa()},trae:et,abierta:Fa,
tecla:c=>c.key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(i(),!0):(j(),!0),_:()=>({e:U,cola:Q,listas:A.map(c=>({id:c.id,n:c.name,si:c.is_enabled,h:(c.schedule_items||[]).length,c:c.num_songs,o:c.backend_options})),todas:q?
q.length:0,aviso:ie,ocupado:fe,una:Te})}}var Gr=e=>{e=Math.max(0,Math.floor(e||0));let a=Math.floor(e/3600),o=Math.floor(e/60)%60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},Qr=e=>`
        <div class="cb-oye" id="cb-oye" role="group" aria-label="Lo que estás escuchando" hidden>
          <button type="button" class="cb-redondo" id="cb-oye-va" aria-label="Pausar">${e.pausa}</button>
          <p><b id="cb-oye-t"></b><small id="cb-oye-s"></small></p>
          <button type="button" class="cb-redondo" id="cb-oye-x" aria-label="Dejar de escuchar">${e.quitar}</button>
        </div>`;function Wr(e){let{$:a,I:o,O:w,recordar:d,CFG:C,limpiarTitulo:E}=e,u=(Ee,pe)=>{Ee.textContent!==pe&&(Ee.textContent=pe)},m=null,p=null,l="",h=!1,U=0,Q=e.radio?e.radio(()=>{p&&p.radio&&Ve()}):null;function A(){
if(m)return m;m=new Audio,m.preload="auto",m.setAttribute("playsinline","");let Ee=pe=>()=>{p&&!p.radio&&m.getAttribute("src")&&pe()};return["play","playing","pause","waiting","loadedmetadata","seeked"].forEach(pe=>m.addEventListener(
pe,Ee(Ve))),m.addEventListener("pause",Ee(k)),m.addEventListener("timeupdate",Ee(()=>{Date.now()-U>5e3&&(U=Date.now(),k(),ae())})),m.addEventListener("ended",Ee(()=>{let pe=p;v(pe.k),ie(),pe.acaba&&pe.acaba()})),m.addEventListener(
"error",Ee(()=>{let pe=p;ie(),pe.falla&&pe.falla()})),m}let q=()=>!!p&&(p.radio?Q.sonando():!!m&&!m.paused&&!m.ended);function T(Ee){if(p&&p.k===Ee.k){be();return}ie(),p=Object.assign({},Ee),e.calla(),e.sesion();let pe=A(),
xe=Ee.sigue&&w.oidos&&w.oidos[Ee.k];e.audifonos.por(pe),pe.volume=(w.volOido==null?100:w.volOido)/100,pe.src=Ee.u,U=Date.now(),xe&&xe.s<(Ee.s||1e9)-20&&pe.addEventListener("loadedmetadata",()=>{p&&p.k===Ee.k&&xe.s<pe.duration-
10&&(pe.currentTime=xe.s)},{once:!0});let K=pe.play();K&&K.catch(()=>Ve()),Ve()}function be(){if(p){if(p.radio)Q.sonando()?Q.pause():fe();else if(m.paused){e.calla(),e.sesion();let Ee=m.play();Ee&&Ee.catch(()=>Ve())}else
m.pause();Ve()}}function ie(){let Ee=p;if(Ee){if(Ee.radio||k(),p=null,Ee.radio)Q.pause();else{m.pause(),m.removeAttribute("src");try{m.load()}catch{}}e.sesion(),Ve()}}function H(Ee){if(!p||p.radio)return;let pe=isFinite(
m.duration)&&m.duration?m.duration:p.s||0;m.currentTime=Math.max(0,pe?Math.min(Ee,pe-.5):Ee),Ve()}function Y(){if(Q){if(p&&p.radio){be();return}ie(),p={k:"radio",radio:!0},e.calla(),fe(),Ve()}}function fe(){e.sesion();let Ee=Q.
audio();e.audifonos.por(Ee),F(),Q.play()}function F(Ee){Ee!=null&&(w.volRadio=Ee,d()),Q&&(Q.audio().volume=(w.volRadio==null?100:w.volRadio)/100)}let v=Ee=>{w.oidos&&w.oidos[Ee]&&(delete w.oidos[Ee],d())};function k(){if(!p||
!p.sigue||!(m.duration>0))return;let Ee=Math.floor(m.currentTime);if(Ee<90||Ee>m.duration-30){Ee>m.duration-30&&v(p.k);return}let pe=w.oidos=w.oidos||{};pe[p.k]={s:Ee,en:Date.now()},Object.keys(pe).sort((xe,K)=>pe[K].en-
pe[xe].en).slice(20).forEach(xe=>delete pe[xe]),d()}let O=()=>{let Ee=e.np(),pe=Ee&&Ee.now_playing&&Ee.now_playing.song;return{t:E(pe&&pe.title)||C.station,a:E(pe&&pe.artist),foto:pe&&pe.art}},R=(Ee,pe)=>["play","pause",
"stop","seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(xe=>{try{Ee.setActionHandler(xe,pe[xe]||null)}catch{}});function ue(){let Ee=navigator.mediaSession;if(!Ee)return;if(!p||e.yo().fase!=="li\
sta"){if(h&&(h=!1,l="",e.yo().fase==="lista")){R(Ee,{});try{Ee.metadata=null,Ee.playbackState="none",Ee.setPositionState&&Ee.setPositionState()}catch{}}return}let pe=p.radio?O():p,xe=[p.k,pe.t,pe.a,pe.foto].join("|");if(h=
!0,xe!==l){l=xe;try{let se=pe.foto||C.logo;Ee.metadata=new MediaMetadata({title:pe.t,artist:pe.a||C.station,album:p.radio?"En vivo":"Cabina · Avivando el Fuego",artwork:[96,192,512].map(Se=>({src:se,sizes:Se+"x"+Se}))})}catch{}
let K=()=>{q()||be()},P=()=>{q()&&be()};if(R(Ee,p.radio?{play:K,pause:P,stop:P}:{play:K,pause:P,stop:ie,seekbackward:se=>H(m.currentTime-(se&&se.seekOffset||15)),seekforward:se=>H(m.currentTime+(se&&se.seekOffset||15)),seekto:se=>{
se&&se.seekTime!=null&&H(se.seekTime)}}),p.radio&&Ee.setPositionState)try{Ee.setPositionState()}catch{}}try{Ee.playbackState=q()?"playing":"paused"}catch{}ae()}function ae(){let Ee=navigator.mediaSession;if(!(!h||!p||p.radio||
!Ee||!Ee.setPositionState||!(m.duration>0)||!isFinite(m.duration)))try{Ee.setPositionState({duration:m.duration,position:Math.min(m.currentTime,m.duration),playbackRate:m.playbackRate||1})}catch{}}let we={connecting:"Con\
ectando…",buffering:"Cargando…",reconnecting:"Se cortó. Vuelve sola…",offline:"Sin internet. Vuelve sola.",tap:"Toca para seguir",paused:"En pausa",idle:"En pausa"},$e=()=>Q&&we[Q.estado()]||"";function We(){ue();
let Ee=a("oye"),pe=!p||p.radio&&e.conBoton();if(Ee.hidden!==pe&&(Ee.hidden=pe),pe)return;let xe=q(),K=a("oye-va"),P=/^(aire|volviendo)$/.test(e.yo().fase);if(K.dataset.va!==String(xe)&&(K.dataset.va=String(xe),K.innerHTML=
xe?o.pausa:o.play,K.setAttribute("aria-label",xe?"Pausar":"Seguir escuchando")),p.radio){let Se=O();u(a("oye-t"),P?"Así sale tu programa":"La radio"),u(a("oye-s"),$e()||(P?"Entre 20 segundos y un minuto detrás":"«"+Se.
t+"»"));return}let se=isFinite(m.duration)&&m.duration?m.duration:p.s||0;u(a("oye-t"),p.t),u(a("oye-s"),(xe&&m.readyState<2?"Cargando…":Gr(m.currentTime)+(se?" de "+Gr(se):""))+" · solo tú")}function Ve(){We(),e.cambia()}
return a("oye-va").onclick=be,a("oye-x").onclick=ie,setInterval(()=>{(p||h)&&We()},500),window.addEventListener("pagehide",()=>{p&&!p.radio&&k()}),{tocar:T,alternar:be,parar:ie,ir:H,oirRadio:Y,volumen:F,comoVa:$e,suena:q,
pintar:We,activo:()=>!!p,es:Ee=>!!p&&p.k===Ee,radio:()=>!!p&&!!p.radio,hayRadio:()=>!!Q,va:()=>p&&!p.radio?{k:p.k,pausa:m.paused,en:m.currentTime,dura:isFinite(m.duration)&&m.duration?m.duration:p.s||0}:null,_:()=>({k:p?
p.k:"",suena:q(),estado:Q?Q.estado():"",en:p?(p.radio?Q.audio():m).currentTime:0,dicho:l,mio:h,volumen:p&&!p.radio?m.volume:Q&&p?Q.audio().volume:null})}}var Tl=[[0,"Sin hora de terminar"],[15,"15 minutos"],[30,"30 minutos"],[45,"45 minutos"],[60,"1 hora"],[90,"1 hora y media"],[120,"2 horas"],[180,"3 horas"],["hora","Hasta una hora…"]],In=(e,a,o)=>{let w=document.createElement(
e);return a&&(w.className=a),o!=null&&(w.textContent=o),e==="button"&&(w.type="button"),w},pt=(e,a)=>{e.textContent!==a&&(e.textContent=a)},Vn=e=>{e=Math.max(0,Math.round(e||0));let a=Math.floor(e/3600),o=Math.floor(e/60)%
60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},Ml=e=>{let a=new Date(e),o=a.getHours();return(o%12||12)+":"+String(a.getMinutes()).padStart(2,"0")+(o<12?" a. m.":" p. m.")},vn=e=>e+(e===
1?" persona":" personas"),Jr=e=>`
        <div class="cb-ajustes">
          <label class="cb-aj"><span>Cuánto dura</span><select id="cb-dura">${Tl.map(([a,o])=>`<option value="${a}">${o}</option>`).join("")}</select></label>
          <label class="cb-aj" id="cb-hasta-l" hidden><span>Termina a las</span><input id="cb-hasta" type="time"></label>
          ${[["entrada","Al empezar suena"],["despedida","Al terminar suena"]].map(([a,o])=>`<div class="cb-aj"><button type="button" data-cortina="${a}"><span>${o}</span><b>Nada</b></button><button type="button" class="\
cb-x" data-sin-cortina="${a}" hidden>${e.quitar}</button></div>`).join("")}
        </div>
        <p class="cb-nota" id="cb-cortinas" hidden></p>
        <p class="cb-armado" id="cb-armado" hidden><button type="button" class="cb-enlace" id="cb-arma"></button><span id="cb-arma-ya" hidden>Guardado en este equipo</span><button type="button" class="cb-enlace" id="cb-d\
esarma" hidden>Quitar</button></p>`,Yr='<button type="button" class="cb-queda" id="cb-queda" hidden><b></b><small></small></button>',Zr=e=>`
      <div class="cb-difunde" id="cb-difunde" hidden><p><b>Avisa que estás en vivo</b></p><button type="button" class="cb-x" id="cb-dif-x" aria-label="Quitar este aviso">${e.quitar}</button>
        <button type="button" class="cb-suave" id="cb-dif-avisa">Avisar a todos</button><button type="button" class="cb-suave" id="cb-dif-pasa">Compartir</button></div>`;function Xr(e){let{$:a,O:o,recordar:w,hoja:d,cerrarHoja:C}=e,
E=e.yo,u=0,m=0,p=!1,l=0,h="",U=()=>!!u&&/^(aire|volviendo|graba)$/.test(E().fase);function Q(){let[P,se]=o.hasta.split(":").map(Number),Se=new Date(u);return Se.setHours(P,se,0,0),Se.getTime()<u-5*6e4&&Se.setDate(Se.getDate()+
1),Se.getTime()-u>12*36e5?0:Se.getTime()}function A(){if(p||!U())return null;if(o.dura==="hora"){let se=/^\d\d:\d\d$/.test(o.hasta||"")?Q():0;return se?se+m-Date.now():null}let P=Number(o.dura)||0;return P?P*6e4+m-E().lleva:
null}function q(){let P=A(),se=a("queda");if(se.hidden=P==null,P==null){l=0,h&&(h="",e.cb.dataset.tiempo="");return}let Se=P/1e3,Le=Se<=0?"pasa":Se<=60?"ya":Se<=300?"poco":"",Ne=Se<=0?3:Se<=60?2:Se<=300?1:0;Le!==h&&(h=Le,
e.cb.dataset.tiempo=h),pt(se.firstChild,Se<=0?"Te pasaste "+Vn(-Se):"Quedan "+Vn(Se)),pt(se.lastChild,E().fase==="graba"&&o.dura!=="hora"?"de "+Vn((Number(o.dura)*6e4+m)/1e3):(Se<=0?"terminabas a las ":"terminas a las ")+
Ml(Date.now()+P)),Ne>l&&e.contarle(Ne===3?"Se cumplió tu tiempo. Termina cuando quieras: nada se corta solo.":Ne===2?"Te queda 1 minuto.":"Te quedan "+Math.ceil(Se/60)+" minutos.",!0),l=Ne}let T=P=>{let se=A();se!=null&&
(m+=P*6e4+(se<0?-se:0),C(),q(),e.cambio())};a("queda").onclick=()=>{A()!=null&&d("¿Necesitas más tiempo?","<p>Es solo para guiarte: el programa no se corta solo."+(e.acompanado()?" A tus invitados también les cambia.":
"")+"</p>",[["5 minutos más",()=>T(5)],["15 minutos más",()=>T(15)],["Sin hora de terminar",()=>{p=!0,C(),q(),e.cambio()}],["Así está bien",C,"fuerte"]])};function be(){m=0,p=!1,w(),xe(),q(),e.cambio()}a("dura").onchange=
()=>{let P=a("dura").value;o.dura=P==="hora"?P:Number(P)||0,P==="hora"&&!o.hasta&&(o.hasta=String((new Date().getHours()+1)%24).padStart(2,"0")+":00"),be()},a("hasta").onchange=()=>{a("hasta").value&&(o.hasta=a("hasta").
value,be())};let ie=P=>o[P]&&o[P].id?o[P]:null,H={entrada:"Al empezar suena",despedida:"Al terminar suena"};e.cb.querySelectorAll("[data-cortina]").forEach(P=>{let se=P.dataset.cortina;P.onclick=()=>e.mesa().elegir(se===
"entrada"?"¿Qué suena al empezar?":"¿Qué suena al terminar?",ie(se)?ie(se).id:0,Se=>{o[se]=Se,w(),xe()})}),e.cb.querySelectorAll("[data-sin-cortina]").forEach(P=>{let se=P.dataset.sinCortina;P.setAttribute("aria-labe\
l","Quitar: "+H[se].toLowerCase()),P.onclick=()=>{o[se]=null,w(),xe(),e.cb.querySelector(`[data-cortina=${se}]`).focus({preventScroll:!0})}});let Y=e.web+"/radio",fe=!1,F=0,v=()=>a("titulo").value.trim(),k=()=>a("habla").
value.trim();function O(){let P=E(),se=P.fase==="aire"&&P.confirmada&&!fe,Se=a("difunde");if(Se.hidden===se&&(Se.hidden=!se),!se)return;let Le=a("dif-avisa");Le.disabled=F>0,pt(Le,F?"Avisaste a "+vn(F):"Avisar a todos")}
a("dif-x").onclick=()=>{fe=!0,O()},a("dif-avisa").onclick=async()=>{d("Avisar que estás en vivo",'<label>Aviso<input id="cb-av-t" type="text" maxlength="60" autocomplete="off"></label><label>Qué dice<input id="cb-av-x" \
type="text" maxlength="240" autocomplete="off"></label><p id="cb-av-dice" role="status">Mirando a cuántas personas les llega…</p>',[["Ahora no",C,"",!0],["Avisar",R,"fuerte"]]);let P=v(),se=k(),Se="Estamos en vivo: "+
P;a("av-t").value=P&&Se.length<=60?Se:"Estamos en vivo",a("av-x").value=(P&&Se.length>60?P+". ":"")+(se?"Con "+se+". ":"")+"Toca para escucharnos.";let Le=a("hoja-b").lastChild,Ne=a("av-dice");Le.disabled=!0;let Ye;try{Ye=
await e.correo("alcance",{},12e3)}catch(Pe){if(!Ne.isConnected)return;pt(Ne,Pe&&Pe.motivo==="sesion"?"Entra primero a tu cuenta de la página, en «Mensajes». Después vuelve a tocar «Avisar a todos».":Pe&&Pe.motivo===
"no"?"Tu cuenta no puede mandar avisos: los manda la Administración.":"No se pudo preguntar. Revisa tu internet e intenta otra vez.");return}if(!Ne.isConnected)return;let Ke=Ye&&Ye.todos||{personas:0,conAvisos:0},ge=o.avisoEn?
Math.round((Date.now()-o.avisoEn)/6e4):1e9;Ne.textContent="",Ne.append("Le llega a ",In("b","",vn(Ke.personas))," en la campana de la página"+(Ke.conAvisos?", y a "+Ke.conAvisos+" también en su teléfono":"")+"."),ge<180&&
Ne.append(In("span","cb-av-ya","Ya avisaste hace "+(ge<2?"un momento":ge<60?ge+" minutos":ge<120?"una hora":"dos horas")+".")),pt(Le,ge<180?"Avisar otra vez":"Avisar a "+vn(Ke.personas)),Le.disabled=!Ke.personas};async function R(){
let P=a("av-t").value.trim(),se=a("av-x").value.trim(),Se=a("hoja-b").lastChild;if(!P||!se){(a("av-t").value.trim()?a("av-x"):a("av-t")).focus();return}if(!Se.disabled){Se.disabled=!0,pt(Se,"Avisando…");try{let Le=await e.
correo("aviso",{titulo:P,texto:se});F=Number(Le&&Le.personas)||1,o.avisoEn=Date.now(),w(),e.hizo("aviso","Avisó a "+vn(F)+" que estaba en vivo",{n:F}),a("av-t")&&C(),e.contarle("Listo: ya le avisaste a "+vn(F)+".",!0),O()}catch(Le){
let Ne=Le&&Le.motivo==="no"?"Ese mismo aviso salió hace un momento. Espera diez minutos o cámbiale el texto.":"No se pudo mandar. Revisa tu internet e intenta otra vez.";if(!a("av-dice")){e.contarle(Ne);return}pt(a("av\
-dice"),Ne),Se.disabled=!1,pt(Se,"Intentar otra vez")}}}a("dif-pasa").onclick=()=>{let P="Estamos en vivo en la Radio Avivando el Fuego"+(v()?": «"+v()+"»":"")+(k()?", con "+k():"")+". Escúchanos aquí: "+Y;d("Compart\
ir la radio",'<p>Este mensaje ya va con el enlace para oírte:</p><p class="cb-pasa" id="cb-av-p"></p>',[["Copiar",async()=>{let Se=[...a("hoja-b").children].find(Le=>Le.dataset.copia);try{await navigator.clipboard.writeText(
P),pt(Se,"Copiado")}catch{let Ne=document.createRange();Ne.selectNodeContents(a("av-p"));let Ye=getSelection();Ye.removeAllRanges(),Ye.addRange(Ne),pt(Se,"Cópialo de arriba")}}],["WhatsApp",()=>{C(),window.open("https:/\
/wa.me/?text="+encodeURIComponent(P),"_blank","noopener")},navigator.share?"":"fuerte"]].concat(navigator.share?[["Compartir…",()=>{C(),navigator.share({text:P}).catch(()=>{})},"fuerte"]]:[])),a("av-p").textContent=P,a(
"hoja-b").firstChild.dataset.copia="1"};let ue=()=>Array.isArray(o.armados)?o.armados:[],ae=()=>ue().find(P=>P.t===v()),we=()=>({t:v(),h:k(),dura:o.dura||0,hasta:o.dura==="hora"&&o.hasta||"",entrada:ie("entrada"),despedida:ie(
"despedida"),fila:e.mesa().fila()}),$e=P=>(P||[]).map(se=>se.id).join(),We=P=>JSON.stringify([P.h,P.dura,P.hasta,P.entrada&&P.entrada.id,P.despedida&&P.despedida.id,$e(P.fila)]),Ve=P=>P+(P===1?" canción":" canciones");a(
"arma").onclick=()=>{let P=we(),se=e.mesa().solas();P.t&&(o.armados=[P].concat(ue().filter(Se=>Se.t!==P.t)).slice(0,12),w(),xe(),pe(),e.contarle("«"+P.t+"» quedó guardado en este equipo"+(P.fila.length?", con "+Ve(P.fila.
length):"")+". La próxima vez tócalo debajo de «Quién habla»."+(se?" Lo que pusiste «De este equipo» no se guarda: añádelo antes a la radio.":""),!se))},a("desarma").onclick=()=>{let P=v();o.armados=ue().filter(
se=>se.t!==P),w(),xe(),pe(),e.contarle("«"+P+"» ya no está guardado.",!0)};function Ee(P){a("titulo").value=P.t,a("habla").value=P.h||"",Object.assign(o,{titulo:P.t,habla:P.h||"",dura:P.dura||0,entrada:P.entrada||null,
despedida:P.despedida||null}),P.hasta&&(o.hasta=P.hasta),w(),xe(),pe();let se=P.fila||[],Se=e.mesa().fila(),Le=()=>{e.mesa().ponerFila(se),xe()};if(!(!se.length||$e(se)===$e(Se))){if(!Se.length&&!e.mesa().solas()){Le();return}
d("¿Poner también su música?","<p></p>",[["Dejar la que tengo",C,"",!0],["Poner la suya",()=>{C(),Le()},"fuerte"]]),a("hoja-c").firstChild.textContent="«"+P.t+"» tiene guardadas "+Ve(se.length)+". Se cambian por lo \
que hay ahora en tu fila."}}function pe(){let P=a("recientes"),se=v(),Se=ue().filter(Ne=>Ne.t!==se),Le=(o.recientes||[]).filter(Ne=>Ne.t!==se&&!Se.some(Ye=>Ye.t===Ne.t)).slice(0,5);P.textContent="",P.hidden=!(Se.length||
Le.length)||E().fase!=="lista",Se.forEach(Ne=>{let Ye=In("button","cb-guardada",Ne.t);Ye.insertAdjacentHTML("afterbegin",e.I.estrella),Ye.setAttribute("aria-label","Abrir «"+Ne.t+"», guardado con su música"),Ye.onclick=
()=>Ee(Ne),P.append(Ye)}),Le.forEach(Ne=>{let Ye=In("button","",Ne.t);Ye.onclick=()=>{a("titulo").value=Ne.t,a("habla").value=Ne.h||"",o.titulo=Ne.t,o.habla=Ne.h||"",w(),pe(),xe()},P.append(Ye)})}function xe(){a("dura").
value=String(o.dura||0),a("hasta-l").hidden=o.dura!=="hora",document.activeElement!==a("hasta")&&(a("hasta").value=o.hasta||"");for(let Se of["entrada","despedida"]){let Le=ie(Se),Ne=e.cb.querySelector(`[data-cortina=${Se}\
]`);pt(Ne.lastChild,Le?Le.t+(Le.s?" · "+Vn(Le.s):""):"Nada"),Ne.dataset.hay=String(!!Le),e.cb.querySelector(`[data-sin-cortina=${Se}]`).hidden=!Le}let P=ie("entrada"),se=ie("despedida");a("cortinas").hidden=!P&&!se,pt(a(
"cortinas"),[P?"Tu micrófono se abre solo cuando acaba la entrada.":"",se?"Al terminar, toca «Despedirme»: suena y el programa se cierra solo.":""].filter(Boolean).join(" ")),K(),O()}function K(){let P=v(),se=ae(),Se=se&&
We(se)===We(we());a("armado").hidden=!P||E().fase!=="lista",a("arma").hidden=!!Se,pt(a("arma"),se?"Guardar los cambios":"Guardar este programa para otra vez"),a("arma-ya").hidden=!Se,a("desarma").hidden=!se}return{pintar:xe,
fichas:pe,tic:q,queda:A,pintarArmado:K,difunde:O,entrada:()=>ie("entrada"),despedida:()=>ie("despedida"),plazo:()=>A()==null?"":[o.dura,o.hasta,m].join(),empezo:()=>{u=Date.now(),m=0,p=!1,l=0,fe=!1,F=0,q(),O()},acabo:()=>{
u=0,q(),O()},olvidar:P=>{["entrada","despedida"].forEach(se=>{ie(se)&&P.includes(o[se].id)&&(o[se]=null)}),o.armados=ue().map(se=>Object.assign({},se,{entrada:se.entrada&&P.includes(se.entrada.id)?null:se.entrada,despedida:se.
despedida&&P.includes(se.despedida.id)?null:se.despedida,fila:(se.fila||[]).filter(Se=>!P.includes(Se.id))})),w(),xe()},renombrar:(P,se)=>{["entrada","despedida"].forEach(Se=>{ie(Se)&&o[Se].id===P&&(o[Se].t=se)}),w(),xe()},
usa:P=>["entrada","despedida"].filter(se=>ie(se)&&o[se].id===P).map(se=>"tu música de "+se).join(" y "),_:()=>({queda:A(),tono:h,mas:m,sin:p,avisados:F,fuera:fe,guardados:ue().map(P=>P.t)})}}var en="audio/webm;codecs=opus",Kr=[1e3,2e3,4e3,8e3,15e3],Cl=600*1e3,es=1600,ql=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,ca={mic:'<\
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
olor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',bote:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-lineca\
p="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.500 7h15M9.500 7V4.500h5V7M6.500 7l1 12.500h9l1-12.500M10.500 11v5M13.500 11v5"/></svg>',bien:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" s\
troke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',mango:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" strok\
e-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14M5 12h14M5 16h14"/></svg>',repite:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-li\
nejoin="round" aria-hidden="true"><path d="M4 11V9.500A3.500 3.500 0 0 1 7.500 6H18M15 3l3 3-3 3M20 13v1.500a3.500 3.500 0 0 1-3.500 3.500H6M9 21l-3-3 3-3"/></svg>',bocina:'<svg viewBox="0 0 24 24" fill="none" stroke="cu\
rrentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>',
baja:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6v12M9.700 9v9M14.300 12.500V18M19 15.500V18"/></svg>',antena:'\
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="10" r="1.800"/><path d="M12 12v9M8.500 21h7M7.900 14a6 6 0\
 0 1 0-8M16.100 6a6 6 0 0 1 0 8M5 17a10 10 0 0 1 0-14M19 3a10 10 0 0 1 0 14"/></svg>',punto:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria\
-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.600" fill="currentColor" stroke="none"/></svg>',disco:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap\
="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.500" width="18" height="13" rx="2.500"/><circle cx="8.500" cy="11" r="1.900"/><circle cx="15.500" cy="11" r="1.900"/><path d="M8.500 12.900h7M7.500 18.\
500l1.300-2.700h6.400l1.300 2.700"/></svg>',hora:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8\
.500"/><path d="M12 7.300V12l3.200 2"/></svg>',estrella:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.300l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 16.900l-5.300 2.900 1.100-6L3.400 9.600l\
6-.8z"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},Un=e=>{e=Math.
max(0,Math.floor(e));let a=Math.floor(e/3600),o=Math.floor(e/60)%60,w=e%60;return(a?a+":":"")+String(o).padStart(2,"0")+":"+String(w).padStart(2,"0")},jl=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.round(
e/1048576))+" MB",kl=(e,a)=>`
<div id="cb" data-fase="lista" data-vista="mic" data-para="vivo">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${a.shortcode}" aria-label="Volver a la radio">${ca.atras}</a>
    <nav class="cb-espacios" aria-label="Espacios"><button type="button" data-espacio="mic" aria-current="page">Cabina</button><button type="button" data-espacio="radio">La radio</button><button type="button" data-espaci\
o="reportes">Reportes</button></nav>
    <div class="cb-marca">${e}<h1>Cabina</h1><span class="cb-vivito" aria-hidden="true"><i></i><b id="cb-vivito"></b></span></div>
    <span class="cb-hora" id="cb-hora"></span>
    <button class="cb-pastilla" type="button" data-hoja="ayuda" aria-label="Ayuda"><span>Ayuda</span><b>?</b></button>
  </header>
  <div class="cb-cuerpo">
    <div class="cb-izq">
    <section class="cb-frente" aria-label="Estado y micrófono">${mr(ca)}
      <div class="cb-estado">
        <p class="cb-luz" role="status"><i></i><b id="cb-luz">Fuera del aire</b></p>
        <p class="cb-reloj" id="cb-reloj" hidden>00:00</p>${Yr}
        <p class="cb-suena" id="cb-suena">Buscando la emisora…</p>
        <p class="cb-datos"><span id="cb-oyentes" hidden></span><span id="cb-senal" hidden></span></p>
        <button type="button" class="cb-escucha" id="cb-escucha" aria-pressed="false" hidden><i>${ca.play}</i><span>Escuchar la radio</span></button>
      </div>
      <div class="cb-brasa">
        <canvas id="cb-fuego" aria-hidden="true"></canvas>
        <button id="cb-mic" type="button"><span class="cb-i"></span><b>Probar micrófono</b></button>
      </div>
      <p class="cb-dice" id="cb-dice" role="status">Toca el micrófono para probarlo. Esto todavía no sale al aire.</p>
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Zr(ca)}${Pr(ca)}${Ji(ca)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${ca.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${ca.atras}</button>
      <div class="cb-a-dos">${_r(ca)}${Ai(ca)}</div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${vo}${Or}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-otra-on" aria-label="Otra página al aire. Quitar su sonido" hidden>Otra página${ca.quitar}</button><button type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden\
="true"></i><span></span></button></div>${br(ca)}${xi(ca)}${Qr(ca)}
        <div class="cb-mando">${go}${hr}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${ca.mic}Micrófono</button>
          <button type="button" data-ver="musica">${ca.nota}Música</button>
          <button type="button" data-ver="sonidos">${ca.efecto}Sonidos</button>
          <button type="button" data-ver="guion">${ca.hojita}Guion</button>
          <button type="button" data-ver="mensajes" id="cb-ver-mens">${ca.globo}Mensajes<em class="cb-cuantos" hidden></em></button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${ca.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
    <div class="cb-centro">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-centro="musica" aria-pressed="true">${ca.nota}Música</button><button type="button" data-centro="guion" aria-pressed="false">${ca.
hojita}Guion</button></div>
${Pi(ca)}
${ar()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${ca.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${ca.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${_i(ca)}
${Gi(ca)}
${tr()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${ca.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>${Jr(ca)}
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${ca.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${ca.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${ca.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>${Xi}
      </section>
    </div>
    <div class="cb-espacio">${Hr(ca)}
${nr()}
    </div>
  </div>
${Oi(ca)}${Si(ca)}${vr(ca)}${Rr(ca)}${$r(ca)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Ll=e=>ot?`<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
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
    <li>No cierres la ventana de la Cabina: eso sí termina la transmisión.</li></ul>`,zl=(e,a)=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    ${ot?"<li>En Safari puedes salir de la página mientras grabas: no se detiene. Si otra aplicación usa el sonido, se pone en pausa sola.</li>":a?"<li>Si sales de la página, la grabación se pone en pausa sola.</li>":
"<li>Puedes mirar otras páginas mientras grabas: no se detiene.</li>"}</ul>
    <h3>Mis programas</h3><ul class="cb-lista">
    <li>${window.innerWidth<900?"Se abre arriba, en <b>Programas</b>.":"Se abre en <b>Mis programas</b>, debajo del micrófono."} Ahí están los que salieron en vivo, los que grabaste y tus jingles. Tócalos para oírlos: s\
olo los oyes tú.</li>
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
    <h3>Tu programa</h3><ul class="cb-lista">
    <li>En <b>Cuánto dura</b> dices cuánto tienes, o hasta qué hora. Debajo del reloj ves lo que te queda, y te avisa a los cinco minutos y al último. Nunca corta nada.</li>
    <li>En <b>Al empezar suena</b> eliges tu música de entrada: suena sola al salir al aire, y cuando acaba se abre tu micrófono. Si quieres hablar antes, encima de la música, abre tú el micrófono.</li>
    <li>En <b>Al terminar suena</b>, la de despedida. Cuando digas adiós, toca <b>Terminar</b> y después <b>Despedirme</b>: suena tu música y el programa se cierra solo. Si te arrepientes, abre tu micrófono y sigues al a\
ire.</li>
    <li>Con <b>Guardar este programa para otra vez</b> quedan el nombre, el tiempo, la entrada, la despedida y toda tu fila. La próxima vez lo tocas y ya está armado.</li>
    <li>Ya en vivo, <b>Avisar a todos</b> manda un aviso a los hermanos, y <b>Compartir</b> lleva el enlace de la radio a WhatsApp.</li></ul>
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
    ${Ll(a)}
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
</dd></dl>`]});function as({CFG:e,letras:a,donde:o,limpiarTitulo:w,movil:d,radio:C}){let E=document.getElementById("webdj-original");E&&(E.hidden=!0);let u=document.getElementById("footer");u&&(u.hidden=!0);let m=document.
createElement("div");m.innerHTML=kl(a,e).trim(),o.insertAdjacentElement("afterbegin",m.firstChild);let p=document.getElementById("cb"),l=t=>document.getElementById("cb-"+t),h={usuario:"",microfono:"",modo:"voz",kbps:128,
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{h=Object.assign(h,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in h&&(d?h.microfono=h.mic:h.mic&&h.vol>130&&(h.vol=100),delete h.mic);let U=()=>{let t={};
return Object.keys(h).forEach(y=>{t[y]=JSON.stringify(h[y])}),t},Q=t=>{try{return JSON.parse(t||"{}")||{}}catch{return{}}},A=U();function q(){let t={};try{t=Q(localStorage.getItem("af:cabina"))}catch{}let y=U();Object.keys(
y).forEach(_=>{y[_]!==A[_]&&(t[_]=h[_])}),A=y;try{localStorage.setItem("af:cabina",JSON.stringify(t))}catch{}}window.addEventListener("storage",t=>{if(t.key!=="af:cabina")return;let y=Q(t.newValue);["emisiones","reciente\
s","oidos","armados"].forEach(_=>{_ in y&&JSON.stringify(h[_])===A[_]&&(h[_]=y[_],A[_]=JSON.stringify(y[_]))})});let T="lista",be=!1,ie=!1,H=!1,Y=0,fe=0,F=null,v=null,k=null,O=null,R=!1,ue=null,ae=!1,we=0,$e=0,We=0,Ve=0,
Ee=0,pe=!1,xe=0,K=!1,P=null,se=null,Se=!1,Le=null,Ne=null,Ye=null,Ke=null,ge=!1,Pe=-99,W="",ee=null,Be,J,Te,ye,Ue,Fe,oa,aa,ea,Ce,i,V,N,Z,Oe=d||ot||/^Linux (arm|aarch)/i.test(navigator.platform)&&!/CrOS/.test(navigator.userAgent),
qe=null,Je=null,da=null,ta=0,x=0,n=!1,M,$=h.microfono||"",oe=0,le=0,f=!1,S=!1,me="",r=0,g=new Set,j=new Float32Array(1024);function B(){let t=navigator.audioSession;if(!t)return;let y=qe||ta?"play-and-record":T!=="lista"||
ja.activo()||fi()?"playback":"auto";if(t.type!==y)try{t.type=y}catch{}}function ne(){if(B(),!ee){ee=new(window.AudioContext||window.webkitAudioContext);let t=ia=>{let ha=ee.createGain();return ha.gain.value=ia,ha},y=()=>{
let ia=ee.createDynamicsCompressor();return ia.threshold.value=-3,ia.knee.value=0,ia.ratio.value=20,ia.attack.value=.002,ia.release.value=.2,ia};Be=t(1),J=t(1),Te=t(0),Ue=y(),Fe=ee.createMediaStreamDestination();try{Fe.channelCount=
2}catch{}Be.connect(J),J.connect(Ue),Ue.connect(Fe),oa=t(h.vol/100),i=t(1),aa=ee.createBiquadFilter(),aa.type="highpass",aa.frequency.value=80,ea=ee.createDynamicsCompressor(),ea.threshold.value=-26,ea.knee.value=14,ea.ratio.
value=3,ea.attack.value=.005,ea.release.value=.25,V=ee.createAnalyser(),V.fftSize=1024,Z=ee.createAnalyser(),Z.fftSize=256,Z.smoothingTimeConstant=.72,oa.connect(V),oa.connect(Z);let _=ma.conectar({ctx:ee,G:t,maestro:Be});
Ce=_.entra,_.sale.connect(i),i.connect(Be);let Ae=v=Pa.conectar({ctx:ee,voz:_.oreja,G:t,limitador:y});_.oreja.connect(Te),ye=t(1),ye.connect(Ae),_.sonidos.connect(ye);let Re=t(1);Re.connect(ye),Ke={ctx:ee,bus:J,casa:Ae,maestro:Be,
intimo:Te,musica:Re,G:t,limitador:y},Wa.preparar(),re(),N=ee.createAnalyser(),N.fftSize=512,Ue.connect(N),ua.conectar({ctx:ee,maestro:Be,casa:Re,G:t});let Ge=ee.createConstantSource();Ge.offset.value=0,Ge.connect(Be),Ge.
start(),setTimeout(ma.son.preparar,d?600:1500)}return ee.state!=="running"&&ee.resume().catch(()=>{}),ee}function re(){if(ee){try{oa.disconnect(aa)}catch{}try{oa.disconnect(Ce)}catch{}aa.disconnect(),ea.disconnect(),h.modo===
"mesa"?oa.connect(Ce):(oa.connect(aa),aa.connect(ea),ea.connect(Ce))}}let I=()=>(h.modo!=="mesa"||ya.dentro().length>0)&&!Pa.sinEco(),X=(t,y,_=.02)=>{ee&&t.gain.setTargetAtTime(y,ee.currentTime,_)};function he(t){if(da)return da;
let y,_=da=new Promise(Ae=>{y=Ae});return de(t,_).then(y,()=>y(!1)),_}async function de(t,y){let _=()=>{da===y&&(da=null)};if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return Ra("Este navegador no dej\
a usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),_(),!1;ta++,B(),ne(),Ma(),!f&&!t&&Ra("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let Ae=setTimeout(()=>{_(),Ma(),
Ra("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),Re=h.modo!=="mesa",Ge={echoCancellation:I()&&(d||"all"),noiseSuppression:Re,
autoGainControl:Re,channelCount:{ideal:Re?1:2}},ia=async()=>{try{return await navigator.mediaDevices.getUserMedia({audio:Ge})}catch(ba){if(Ge.echoCancellation!=="all"||/NotAllowed|Security|NotFound|Overconstrained/.test(
ba.name))throw ba;return Ge.echoCancellation=!0,navigator.mediaDevices.getUserMedia({audio:Ge})}};await Ga();let ha=Ya();ha?Ge.deviceId={exact:ha.id}:$&&(Ge.deviceId={exact:$});try{let ba;try{ba=await ia()}catch(tt){if(!Ge.
deviceId||!/NotFound|Overconstrained/.test(tt.name))throw tt;$="",delete Ge.deviceId,ba=await ia()}!d&&!Ge.deviceId&&(await Ga(),ha=Ya(),ha&&Oa(ba.getAudioTracks()[0].label)!==ha.n&&(ba.getTracks().forEach(tt=>tt.stop()),
Ge.deviceId={exact:ha.id},ba=await ia()));let Sa=Fa();je(),qe=ba,Je=ee.createMediaStreamSource(ba),Je.connect(oa),M=ee.createAnalyser(),M.fftSize=1024,Je.connect(M),oe=Date.now(),le=0;let Na=ba.getAudioTracks()[0];return T===
"lista"&&(Ie=null),Na.addEventListener("ended",()=>{qe===ba&&(x=Date.now(),T!=="lista"&&!d&&!Ie&&(Ie={id:ha&&ha.id||$,n:Fa()}),je(),Pa.cerrado(),Ra("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),Ma(),
T==="graba"&&!ae&&qa.corte(),T!=="lista"&&Me())}),pa=Date.now(),Ba=-99,Sa!==Fa()&&(n=!1),await it(),!0}catch(ba){let Sa=ba&&ba.name;return Ra(Sa==="NotAllowedError"||Sa==="SecurityError"?d?"El micrófono está bloqueado. T\
oca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":
Sa==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":Sa==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve\
 a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(Ae),_(),ta--,Ma()}}function je(){if(Je){try{Je.disconnect()}catch{}Je=null}if(qe){let t=qe;qe=null,t.getTracks().forEach(y=>y.stop())}B()}let Ie=null;function Me(){
setTimeout(async()=>{if(Oe&&document.hidden)return Me();if(!(qe||T==="lista")){if(Ie&&(await Ga(),!La.some(t=>na(t)||!t.raro)))return l("falta").hidden&&wt("Se soltó tu micrófono y nadie te oye. Conéctalo: vuelve solo."),
Me();await he()?ra():Me()}},2500)}let na=t=>!!Ie&&(t.id===Ie.id||t.n===Ie.n);function ra(){if(!Ie||!qe)return;let t=Fa(),y=T==="graba";t===Ie.n?(Ie=null,wt("Volvió tu micrófono."+(y?" Toca «Seguir» cuando quieras.":ae?
"":" Ya te oyen otra vez."),!0)):Ie.dicho||(Ie.dicho=!0,wt("Se soltó «"+Ie.n+"». Mientras vuelve, "+(y?"puedes seguir con":"te oyen por")+" «"+t+"»."))}function fa(){if(!Ie||T==="lista"||da)return;let t=La.find(na);
!t||qe&&Fa()===t.n||($=t.id,he(!0).then(y=>{y&&ra()}))}let Oa=t=>t.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"\
$1"),La=[],Ka=0;async function Ga(){let t=[];try{t=await navigator.mediaDevices.enumerateDevices()}catch{}Pa.leer(t),t=t.filter(_=>_.kind==="audioinput"&&_.label);let y=t.find(_=>_.deviceId==="default");La=t.filter(_=>_.
deviceId&&!/^(default|communications)$/.test(_.deviceId)).map(_=>({id:_.deviceId,n:Oa(_.label),raro:ql.test(_.label),equipo:!!y&&y.label.endsWith(_.label)})),La.sort((_,Ae)=>_.raro-Ae.raro||Ae.equipo-_.equipo)}let Ya=()=>La.
find(t=>t.id===$)||(d?null:La[0])||null;async function it(){if(await Ga(),!La.length)return;let t=l("cual");t.textContent="";let y=(Ae,Re)=>{let Ge=document.createElement("option");Ge.value=Ae,Ge.textContent=Re,t.appendChild(
Ge)};d&&y("","El de este equipo"),La.forEach(Ae=>y(Ae.id,Ae.n+(Ae.equipo?" (el de este equipo)":Ae.raro?" · programa, no micrófono":"")));let _=qe&&!d&&La.find(Ae=>Ae.n===Fa());t.value=(_||Ya()||{id:""}).id}navigator.mediaDevices&&
navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{Tn=!1,Pa.antes(),clearTimeout(Ka),Ka=setTimeout(async()=>{await Ga(),await it(),Pa.cambio(),fa()},250)});let Fa=()=>qe?
Oa(qe.getAudioTracks()[0].label):"",Qa=!1,Ia=(t,y)=>{me=t,Qa=!!y,r=Date.now()+7e3,Ra(t,"ojo")};async function Va(){if(f||d||T!=="lista")return;f=!0;let t=Fa(),y=$;g.add(t),Ra(`«${t}» no da sonido. Pruebo otro micrófono…`,
"ojo");let _=new Set([t]);for(let{id:Ae,n:Re}of La.slice())if(!(_.has(Re)||!qe||T!=="lista")&&(_.add(Re),$=Ae,!!await he())){for(let Ge=0;Ge<14&&!le;Ge++)await new Promise(ia=>setTimeout(ia,100));if(le){f=!1,Ia(`«${t}» \
no da sonido, así que puse «${Re}». Habla para probarlo.`),Pa.abierto();return}g.add(Re)}qe&&T==="lista"&&($=y,await he()),f=!1,S=!0}let wa=0,Ba=-99,pa=0,Aa=0,sa=0,Da=0,Ja=0,Ha=()=>{V.getFloatTimeDomainData(j);let t=0,
y=0;for(let _ of j){t+=_*_;let Ae=Math.abs(_);Ae>y&&(y=Ae)}return y>.985&&(Aa=Date.now()),10*Math.log10(t/j.length+1e-10)};function et(t){if(!(!qe||ee.state!=="running")){M.getFloatTimeDomainData(j);for(let y of j)if(y>1e-5||
y<-1e-5){!le&&h.microfono!==$&&(h.microfono=$,q()),le=t;return}}}let c=ot?!mn():!Oe;function z(){if(!qe||ae||ee.state!=="running")return!1;let t=qe.getAudioTracks()[0],y=Date.now()-Math.max(le,oe);return y<(document.hidden?
400:700)||c&&!t.muted&&t.readyState==="live"&&y<(Oe?8e3:2e4)}let G=0;setInterval(ce,100);function ce(){if(!ee)return;let t=G=Date.now();T!=="lista"&&ee.state!=="running"&&t-wa>1200&&(wa=t,Pa.revisar(),ee.resume().catch(()=>{}),
Ra("El sonido se detuvo. Lo estoy encendiendo otra vez…","mal"));let y=T==="graba",_=y&&qa.enPausa(),Ae=ge=ya.medir(),Re=ya.privado(),Ge=T==="lista"?"":ya.nombres(),ia=[T,ae,!!qe,_].join();if(ia!==W&&(W=ia,ya.cambio()),
Ae&&!ue&&Wa.habla(),!qe){Pe=-99,ua.nivelar(Ae),rt.nivelar(Ae),ma.son.nivelar(Ae),ht.voz(!1),p.style.setProperty("--n",0),y&&!da&&Ra(_?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abri\
r tu micrófono.","ojo");return}let ha=Pe=Ha();et(t);let ba=t-Math.max(le,oe);y&&Oe&&!ae&&!_&&!da&&le&&ba>2e3&&qa.corte(),!le&&ba>1500&&!S&&!f&&!d&&T==="lista"&&Va(),Ba=Math.max(Ba-1.1,ha),ha>-52&&(pa=t),ha>-38&&(sa=t,n=
!0);let Sa=!ae&&t-sa<900;(Sa||rt.suena())&&!ue&&Wa.habla(),ua.nivelar(Sa||Ae),rt.nivelar(Sa||Ae),ma.son.nivelar(Sa||Ae),ht.voz(!ae&&ha>-38),Pa.vigilar(t),p.style.setProperty("--n",Math.max(0,Math.min(1,(ha+58)/46)).toFixed(
2));let Na=String(ae&&T!=="lista"&&t-sa<700);p.dataset.habla!==Na&&(p.dataset.habla=Na);let tt=ae&&T==="aire"&&ga<.01&&!ua.cancion()&&!ua.separador()&&!ma.son.suenan()&&!rt.suena();tt||(Ja=t),!(_e||da||f||t-Da<700)&&(Da=
t,_?Ra("En pausa: no se está grabando nada.","ojo"):ae?Ra(t<r&&Qa?me:O?"Suena tu despedida. Al acabar se cierra solo. Si quieres seguir, abre tu micrófono.":k&&H&&ua.cancion()?"Suena tu entrada. Tu micrófono se abre so\
lo cuando acabe.":Re?y?"Hablan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":Ge?"Tu micrófono está cerrado. Se oye a "+Ge+(ua.cancion()?" y la música.":"."):rt.suena()?"Mic\
rófono cerrado: se oye la otra página"+(ua.cancion()?" y la música.":"."):ua.cancion()?"Micrófono cerrado: solo se oye la música.":ma.son.fondo()&&ma.son.suenan()?"Micrófono cerrado: solo se oye el fondo.":tt?"Micr\
ófono cerrado y sin música: la radio está en silencio.":y?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyentes no te escuchan.",t-Ja>4e3&&!Ge&&!Re?"mal":"ojo"):ba>2500&&!(d&&le)?Ra(le?"No entra n\
ada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del \
todo y vuelve a abrirlo.","mal"):t<r&&(Qa||!n)?Ra(me,"ojo"):t-pa>3500?Ra(T==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silenci\
o, todo va bien.","ojo"):t-Aa<1800?Ra("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):Ba<-34?Ra("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):T==="volviendo"?Ra("Tu micrófono\
 está listo: en cuanto vuelva la conexión te oyen.","ojo"):Ra(T==="aire"?"Te están oyendo bien.":y?"Se está grabando bien.":qa.para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando q\
uieras, sal al aire.","bien"))}let ze=l("fuego"),De=ze.getContext("2d"),Qe=new Uint8Array(128),He=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,Xe=0,la=0,ga=0,s=l("nivel"),b=new Float32Array(72);
function L(){let t=ze.clientWidth||260,y=Math.min(window.devicePixelRatio||1,2);Xe=t,ze.width=ze.height=Math.round(t*y),De.setTransform(y,0,0,y,0,0)}function ve(t){if(requestAnimationFrame(ve),document.hidden||t-la<32)return;
la=t,(!Xe||ze.clientWidth!==Xe)&&L();let y=Xe/2,_=Xe*.315,Ae=!!(ee&&qe),Re=T==="aire";Ae&&Z.getByteFrequencyData(Qe),De.clearRect(0,0,Xe,Xe),De.lineCap="round";for(let Ge=0;Ge<72;Ge++){let ia=Math.abs((Ge+36)%72-36)/36,ha=Ae?
Math.pow(Qe[2+Math.floor(ia*58)]/255,1.5):0,ba=He?.05:.05+.035*Math.sin(t/700+Ge*.7);b[Ge]+=(Math.max(ha,ba)-b[Ge])*.38;let Sa=Ge/72*Math.PI*2+Math.PI/2,Na=3+b[Ge]*Xe*.15,tt=Math.cos(Sa),jt=Math.sin(Sa);De.strokeStyle=ae?
"rgba(180,160,200,.35)":`hsla(${8+b[Ge]*42},100%,${46+b[Ge]*24}%,${Ae?.95:.4})`,De.lineWidth=Xe*.0135,De.beginPath(),De.moveTo(y+tt*_,y+jt*_),De.lineTo(y+tt*(_+Na),y+jt*(_+Na)),De.stroke()}if(ee){N.getFloatTimeDomainData(
j);let Ge=0;for(let ia=0;ia<512;ia++){let ha=Math.abs(j[ia]);ha>Ge&&(Ge=ha)}ga=Math.max(Ge,ga*.9),s.style.transform=`scaleX(${Math.min(1,Math.pow(ga,.6)).toFixed(3)})`}if(Re||T==="graba"&&!qa.enPausa()){let Ge=.5+.5*Math.
sin(t/420);De.strokeStyle=`rgba(${Re?"255,70,20":"251,238,214"},${.25+Ge*.35})`,De.lineWidth=2,De.beginPath(),De.arc(y,y,_-5,0,7),De.stroke()}}requestAnimationFrame(ve);let _e=null,D=null,te=t=>p.querySelectorAll("[data-\
grabarme]").forEach(y=>_a(y,t));function ke(){if(_e||T!=="lista")return;if(D){D.pause(),D=null,Ma();return}if(!qe||!window.MediaRecorder)return;let t=MediaRecorder.isTypeSupported(en)?en:"",y=new MediaRecorder(Fe.stream,
t?{mimeType:t}:{}),_=[];_e=y;let Ae=6,Re=()=>{_e!==y||y.state==="inactive"||(te(Ae?"Habla ahora… "+Ae:"Un momento…"),Ra("Grabando tu prueba. Solo la oyes tú.","bien"),Ae-- >0?setTimeout(Re,1e3):y.stop())};y.ondataavailable=
Ge=>{Ge.data.size&&_.push(Ge.data)},y.onstop=()=>{if(_e=null,y.callada||T!=="lista"){Ma();return}let Ge=URL.createObjectURL(new Blob(_,{type:y.mimeType})),ia=new Audio(Ge);D=ia,Pa.por(ia),ia.onended=ia.onpause=()=>{URL.revokeObjectURL(
Ge),D===ia&&(D=null),Ma()},ia.play().catch(()=>{D=null,Ma()}),Ma()},y.start(),Re()}let Ze=()=>{if(_e){_e.callada=!0;try{_e.stop()}catch{}}D&&D.pause()},va=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+
"/webdj/"+e.shortcode+"/",Ea=(t,y)=>JSON.stringify({type:"hello",data:{mime:en,user:t.u,password:t.p,audio:{channels:2,bitrate:y}}});function Ta(t,y){let _=String(t&&t.reason||"");return/auth/i.test(_)?{clave:!0,t:"La em\
isora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(_)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(_)?{t:"Ya hay alguien al aire. \
Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:y?"La emisora cortó la conexión"+(_?" («"+_+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. \
Revisa el internet y vuelve a intentar."}}let xa=()=>{let t=l("usuario").value.trim(),y=l("clave").value;return t&&y?{u:t,p:y}:null};function Za(){let t=xa();if(!t)return Ut("Escribe tu usuario y tu clave de locutor.","m\
al"),Promise.resolve(!1);let y=l("comprobar");return y.disabled=!0,y.textContent="Comprobando…",Ut(""),new Promise(_=>{let Ae=!1,Re=!1,Ge=0,ia=(ba,Sa,Na)=>{Re||(Re=!0,clearTimeout(Ge),y.disabled=!1,y.textContent="Compr\
obar la clave",Se=ba,Ut(Sa,Na),ba&&Dt(t),Ma(),_(ba))},ha;try{ha=new WebSocket(va(),"webcast")}catch{ia(!1,"No se pudo llegar a la emisora.","mal");return}Ge=setTimeout(()=>{try{ha.close()}catch{}ia(!1,"La emisora no cont\
esta. Vuelve a intentar.","mal")},9e3),ha.onopen=()=>{Ae=!0,ha.send(Ea(t,128)),setTimeout(()=>{ha.readyState===1&&(ia(!0,"Clave correcta. No salió nada al aire.","bien"),ha.close(1e3))},es)},ha.onclose=ba=>{let Sa=Ta(ba,
Ae);ia(!1,Sa.t,"mal")}})}function Dt(t){if(h.usuario=t.u,q(),Se=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:t.u,password:t.p,name:"Locutor · Aviva\
ndo el Fuego"})).catch(()=>{})}catch{}}let Bn=!1,an=0;async function ls(){let t=an;if(an=Date.now(),!(an-t<600||R)){if(T==="graba")return qa.terminar();if(T==="lista"&&qa.para()==="grabar")return Ze(),qa.empezar();if(T!==
"lista")return Go();if(!Bn){Bn=!0;try{await cs()}finally{Bn=!1}}}}async function cs(){if(dt(""),gi.enOtra())return gi.avisarOtra();if(!window.MediaRecorder||!MediaRecorder.isTypeSupported(en))return dt(/iPhone|iPad/.test(
navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(ne(),!l("titulo").value.trim())return dt(
"Ponle nombre a tu programa.","titulo");if(!xa())return dt("Falta tu clave de locutor.",l("usuario").value.trim()?"clave":"usuario");ja.parar(),Wa.sostener();let t=y=>(Wa.soltar(),dt(y));if(!qe){if(!await he())return t("\
Primero hay que abrir el micrófono.");Pa.abierto()}if(Ze(),Le&&Le.live&&Le.live.is_live&&(await It(),Le&&Le.live&&Le.live.is_live))return t("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a to\
car.");st(ie),n||ae?Fn():Bo()}function Hn(){st(!1),ie&&qe&&(je(),Pa.cerrado())}function Bo(t=Fn,y="Salir así"){let _=0,Ae=Ge=>()=>{clearInterval(_),Ua(),Ge()},Re=()=>{t===Fn&&Wa.soltar()};Et("Di unas palabras","<p>Todav\
ía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",Ae(()=>{Re(),dt("Elige otro micrófono y habla para probarlo.","cual")}),
"",!0],[y,Ae(t)]]),_=setInterval(()=>{l("hoja").hidden?(clearInterval(_),Re()):n&&Ae(t)()},150)}let $n=0;function Fn(){let t=Ca.entrada();ua.traer([t,Ca.despedida()]);let y=ae?5:3;T="conectando",ua.cerrar(),at("mic"),Ma(),
window.scrollTo(0,0);let _=()=>Et("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${y+1}</p><p>${t?"<b>Primero suena tu entrada.</b> "+(ae?"Tu micrófono está cerrado: lo abres cuando quieras hablar.":"Tu micróf\
ono se abre solo cuando acabe."):ae?"<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(ae?[["Abrir mi micrófono",()=>{
ie=!1,st(!1),_()}]]:[]).concat([["Todavía no",()=>{Date.now()-an<600||(clearTimeout($n),Wa.soltar(),T="lista",Hn(),Ua(),Ma())}]]));_();let Ae=()=>{let Re=l("cuenta");if(Re&&(Re.textContent=y),y-- >0){$n=setTimeout(Ae,1e3);
return}ln=l("mic"),Ua(),se=xa(),we=0,$e=0,We=0,Ee=0,pe=!1,on(),Ho(t),gn()};Ae()}function Ho(t){if(!t)return;let y=!ae;y&&st(!0),k={m:t,abre:y,ya:!1}}function $o(){!k||k.ya||(k.ya=!0,ua.cortina(k.m,1),H=k.abre,ua.alDia(),
Ma())}function gn(){clearTimeout(Ve),Ve=0;let t=Number(h.kbps)||128,y={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1,dado:0,ido:0,idoEn:0};P=y,Ma();try{y.ws=new WebSocket(va(),"webcast")}catch{return yn(y,null)}let _=setTimeout(
()=>{if(!y.abierto){try{y.ws.close()}catch{}yn(y,null)}},12e3);y.ws.onopen=()=>{if(clearTimeout(_),y.abierto=!0,P!==y){y.ws.close(1e3);return}y.ws.send(Ea(se,t)),y.rec=new MediaRecorder(Fe.stream,{mimeType:en,audioBitsPerSecond:t*
1e3}),y.rec.ondataavailable=Ae=>{Ae.data.size&&y.ws.readyState===1&&(y.dado+=Ae.data.size,y.ws.send(Ae.data))},y.rec.start(1e3),$o(),setTimeout(()=>{P===y&&y.ws.readyState===1&&us(y)},es)},y.ws.onclose=Ae=>{clearTimeout(
_),yn(y,Ae)}}function us(t){t.seguro=!0;let y=T==="volviendo";if(T="aire",We=0,on(),we||(we=Date.now()),Wa.sosteniendo()||Wa.sostener(),Dt(se),Ut(""),Zo(),!y){Ca.empezo(),hs(),Xo(),h.emisiones=[{en:Date.now(),t:h.titulo,
h:h.habla}].concat(h.emisiones||[]).slice(0,80),q();try{history.pushState({afCabina:1},"")}catch{}}Jn(),ua.alDia(),Ma(),setTimeout(It,4e3),ma.son.alistarFondo(),document.hidden&&!ue&&(ue={en:Date.now(),reloj:ee.currentTime,
cayo:!1},Wa.sale())}function yn(t,y){if(t.fin)return;if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}if(P!==t||(P=null,be))return;let _=Ta(y,t.abierto);if(!we||_.clave){wn(!!we?_.t:""),_.clave&&(Se=!1,
Ut(_.t,"mal")),dt(_.t,_.clave?"clave":"");return}if(ue&&(ue.cayo=!0),T="volviendo",pe=!1,on(),We||(We=Date.now(),$e=0),Date.now()-We>Cl&&!ue){wn("Se perdió la conexión y no se pudo volver.");return}Ve=setTimeout(gn,Kr[Math.
min($e++,Kr.length-1)]),Ma()}window.addEventListener("online",()=>{T==="volviendo"&&!P&&!be&&(clearTimeout(Ve),gn()),ya.mira()});let Fo=0;function ds(){let t=Date.now(),y=t-Fo>3e3,_=P;if(Fo=t,T!=="aire"||!_||!_.ws)return;
let Ae=_.ws.bufferedAmount,Re=_.dado-Ae;if(y||!_.idoEn||Re>_.ido||!Ae)_.ido=Re,_.idoEn=t;else if(t-_.idoEn>(window.AF_ATASCO||2e4)){try{_.ws.close()}catch{}yn(_,null)}}function fs(){clearTimeout(Ve),Ve=0;let t=P;if(P=null,
be=!0,We=0,T="volviendo",pe=!1,on(),t){if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}try{t.ws.close(1e3)}catch{}}Ma()}function ps(){be=!1,$e=0,st(!0),gn()}function Go(){if(T==="conectando"){l("hoja").
hidden||Ua(),wn("");return}if(O){Gn();return}let t=Ca.despedida(),y=()=>{Ua(),Qo(900)};Et("¿Terminar la transmisión?",t?"<p>Con <b>Despedirme</b> se cierra tu micrófono, suena tu música de despedida y el programa termi\
na solo.</p>":"<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Ua,"",!0]].concat(t?[["Terminar ya",y],["Despedirme",()=>{Ua(),Wo(()=>Qo(1300))},"fuerte"]]:[["Sí, terminar",y,"fuerte"]]))}function Qo(t){
R||(R=!0,X(J,0,.25),setTimeout(()=>{R=!1,wn("fin"),X(J,1)},t))}function Wo(t){let y=Ca.despedida();if(!y){t();return}an=Date.now(),ya.dentro().length&&!ya.privado()&&ya.secreto(!0),st(!0),O=t,ua.cortina(y,2),Ma()}let Gn=()=>{
let t=O;O=null,t()};function wn(t){yt.porque(t==="fin"?"":t),O=k=null,ya.privado()&&ya.secreto(!1),clearTimeout(Ve),clearTimeout($n),Ve=0;let y=we?(Date.now()-we)/1e3:0,_=P;if(P=null,se=null,y&&h.emisiones&&h.emisiones[0]&&
(h.emisiones[0].fin=Date.now(),q()),_){if(_.fin=!0,_.rec&&_.rec.state!=="inactive")try{_.rec.stop()}catch{}try{_.ws.close(1e3)}catch{}}be=!1,Wa.soltar(),T="lista",we=0,y&&(ie=!1),Hn(),y?(ua.callar(),ma.acabo(),rt.quitar()):
ua.sinCortinas(),Ca.acabo(),Ne&&(Ne.release().catch(()=>{}),Ne=null);let Ae=vs();try{history.state&&history.state.afCabina&&history.back()}catch{}Ma(),It(),y&&Ae.then(Re=>{Ye=Re,Et(t==="fin"?"Programa terminado":"Se cort\
ó el programa",`<p>${t==="fin"?"Gracias por servir. La radio ya sigue con su programación.":t}${y>15?" Lo que salió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Un(y)}</\
dd>${Ee?`<dt>Máximo de oyentes</dt><dd>${Ee}</dd>`:""}${Re?`<dt>Tu copia</dt><dd>${jl(Re.peso)}</dd>`:""}</dl>`,(Re?[["Descargar la copia",()=>{let Ge=document.createElement("a");Ge.href=Re.url,Ge.download=Re.nombre,document.
body.appendChild(Ge),Ge.click(),Ge.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{Ua(),ut.abrir()}]],y>15?[["Ver el reporte",ms]]:[],[["Listo",Ua,"fuerte"]]))})}function ms(){Ua();let t=yt.reporte();at("report\
es"),t.then(y=>{y&&p.dataset.vista==="reportes"&&ht.irA("reportes","/"+y)})}let Nt=null,Jo="",tn=0,Yo=t=>{Jo=t.title+"|"+t.artist,tn=0,P&&P.ws&&P.ws.readyState===1&&P.ws.send(JSON.stringify({type:"metadata",data:t}))};function Zo(){
let t=l("titulo").value.trim(),y=l("habla").value.trim();h.titulo=t,h.habla=y,q(),Nt={title:t||"En vivo",artist:y||e.station},Yo(Nt)}function bs(){if(T!=="aire"||!Nt)return;let t=h.anuncia!==!1&&ae&&ua.cancion(),y=t&&!t.
e?{title:t.t,artist:t.f?e.station:t.a||e.station}:Nt;y.title+"|"+y.artist===Jo?tn=0:tn?Date.now()-tn>1400&&Yo(y):tn=Date.now()}function Xo(){let t=l("titulo").value.trim(),y=l("habla").value.trim();t&&(h.recientes=[{t,h:y}].
concat((h.recientes||[]).filter(_=>_.t!==t)).slice(0,5),q(),Qn())}let Qn=()=>{Ca.fichas(),Ca.pintarArmado(),Ca.difunde()},En=null;function hs(){if(h.copia)try{let t=new MediaRecorder(Fe.stream,{mimeType:en,audioBitsPerSecond:128e3}),
y=[];t.ondataavailable=_=>{_.data.size&&y.push(_.data)},t.start(5e3),En={r:t,partes:y,t:l("titulo").value.trim(),d:new Date}}catch{En=null}}function vs(){let t=En;return En=null,t?(Ye&&(URL.revokeObjectURL(Ye.url),Ye=null),
new Promise(y=>{let _=()=>{let Ae=new Blob(t.partes,{type:"audio/webm"}),Re=t.d,Ge=ia=>String(ia).padStart(2,"0");y(Ae.size?{url:URL.createObjectURL(Ae),peso:Ae.size,nombre:(t.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").
trim()+" "+Re.getFullYear()+"-"+Ge(Re.getMonth()+1)+"-"+Ge(Re.getDate())+" "+Ge(Re.getHours())+"."+Ge(Re.getMinutes())+".webm"}:null)};if(t.r.state==="inactive")_();else{t.r.onstop=_;try{t.r.stop()}catch{_()}}})):Promise.
resolve(null)}let Ko=0,ei=0,nn=0,on=()=>{xe=0,K=!1},ai=()=>{T==="aire"&&++xe>=(pe?3:9)&&(pe=!1,K=!0,rn())},ti=()=>!!nn&&Date.now()-nn>2e4,Wn=()=>Le&&Le.listeners&&Le.listeners.current||0,ni=()=>Math.max(0,Wn()-(ti()?1:0)),
oi=()=>{let t=Wn(),y=ti()&&t>0;return t===1?y?"1 oyente: tú":"1 oyente":t+" oyentes"+(y?", contigo":"")};function It(){return clearTimeout(Ko),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store",signal:window.AbortSignal&&
AbortSignal.timeout?AbortSignal.timeout(9e3):void 0}).then(t=>t.ok?t.json():Promise.reject()).then(t=>{Le=t,ei=Date.now();let y=!!(t.live&&t.live.is_live);T==="aire"&&(Ee=Math.max(Ee,ni()),y?(pe=!0,on()):ai()),l("oyentes").
innerHTML=ca.gente+" "+oi(),l("oyentes").hidden=!1,rn()}).catch(()=>{Le=null,ai(),rn()}).then(()=>{Ko=setTimeout(It,T==="aire"&&(!pe||xe)?4e3:12e3)})}function rn(){let t=Le&&Le.now_playing&&Le.now_playing.song,y=l("suena");
if(T==="graba")y.textContent="La radio sigue con lo suyo: esto no sale al aire.";else if(T==="aire")y.textContent=pe?c?d||ot?"Estás en toda la radio. Puedes leer en otra aplicación: sigues al aire.":"La emisora confirm\
a: estás en toda la radio. Puedes mirar otras páginas.":"Estás en toda la radio. Si sales de aquí, tu música sigue.":K?"No puedo confirmar que te oigan. Revisa tu internet: si se corta, vuelvo a entrar sola.":"Entra\
ndo… los oyentes te oirán en unos segundos.";else if(T==="volviendo")y.textContent=be?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(T==="conectando")
y.textContent="Entrando a la emisora…";else if(!Le)y.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(Le.live&&Le.live.is_live)y.textContent=
"Ahora mismo hay alguien al aire: "+(w(t&&t.title)||"programa en vivo");else{let _=Math.round((Le.now_playing&&Le.now_playing.remaining||0)-(Date.now()-ei)/1e3);_a(y,"En la radio suena "+(w(t&&t.title)||"la programación")+
(_>0?" · le quedan "+Math.floor(_/60)+":"+String(_%60).padStart(2,"0"):""))}}async function Jn(){try{navigator.wakeLock&&T!=="lista"&&!Ne&&(Ne=await navigator.wakeLock.request("screen"),Ne.addEventListener("release",()=>{
Ne=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(T==="graba"&&qa[document.hidden?"sale":"vuelve"](),document.hidden){(T==="aire"||T==="volviendo")&&ee&&(ue={en:Date.now(),reloj:ee.currentTime,cayo:!1},
Wa.sale());return}let t=ue;ue=null,Jn(),ee&&ee.state!=="running"&&ee.resume().catch(()=>{}),T==="lista"?It():t&&gs(t)});let ii=t=>t<60?Math.round(t)+" segundos":Math.floor(t/60)+" min "+Math.round(t%60)+" s";function ri(){
qe&&!ae&&setTimeout(()=>{T!=="lista"&&qe&&!ae&&!da&&!document.hidden&&(Oe?Date.now()-le>1200||qe.getAudioTracks()[0].muted:!z())&&he(!0)},1300)}function gs(t){let y=(Date.now()-t.en)/1e3,_=Wa.vuelve()||{canciones:[],nada:0},
Ae=y-(ee.currentTime-t.reloj),Re=_.canciones,Ge="la radio siguió con su programación.",ia=ot&&!ae&&_.sinVoz>3e3?mn()?" Tu voz se cortó al salir: para que siga, abre la Cabina en Safari, no desde su ícono.":" Tu voz s\
e cortó "+ii(_.sinVoz/1e3)+": otra aplicación usó el sonido, o no abriste la Cabina en Safari.":"";if(ri(),_.cedida){wt("Volviste al aire"+(ma.son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+Ge+" Abre \
tu micrófono para hablar.",!0);return}if(t.cayo){wt((T==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+Ge,!0);return}if(Ae>7){wt("Sigues al aire. Tu teléfono detuvo\
 la Cabina "+ii(Ae)+" y en ese rato "+Ge+ia,!0);return}y<3||!d&&!Re.length&&!_.fondo&&!t.cerro||wt("Sigues al aire. "+(Re.length?"Mientras no estabas siguió tu música: «"+Re[Re.length-1]+"».":_.fondo?"Mientras no est\
abas sonó un fondo suave. Se va cuando hables.":ia?"":"Nada se cortó.")+(ae?" Tu micrófono está cerrado.":ia),!0)}window.addEventListener("beforeunload",t=>{(T==="aire"||T==="volviendo"||T==="graba"||qa.subiendo()||Mt.
sube()||ya.dentro().length)&&(t.preventDefault(),t.returnValue="")}),window.addEventListener("popstate",()=>{if(!Yn.atras()&&(T==="aire"||T==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}Go()}});let Yn=ir(),
Zn=t=>document.documentElement.classList.toggle("cb-tapado",t||!l("hoja").hidden||ua.abierta()||qa.abierta()||ut.abierta()||ya.abierta()||Mt.abierta()),An=(t,y)=>yt.anota(t,y),ua=Ri({anota:An,$:l,I:ca,CFG:e,O:h,recordar:q,
motor:ne,limpiarTitulo:w,movil:d,tapar:Zn,atras:Yn,almacen:()=>Mt.almacen,ver:t=>at(t),alAire:()=>T!=="lista",hablaLuego:()=>H&&oo(),sinFonos:()=>T!=="lista"&&!!qe&&!ae&&!Pa.oye(),sinMusica:()=>Ss(),hablando:()=>!ae,despide:()=>!!O,
sigue:()=>io(),renombrada:(t,y)=>Ca.renombrar(t,y),olvidadas:t=>Ca.olvidar(t),empieza:t=>{(!t||t.e!==2)&&io(),ma.son.pararFondo(),T==="lista"&&ja.parar(),setTimeout(eo,60)},oir:()=>ja,cerrada:()=>Et("Se cerró tu sesión d\
el panel","<p>Por eso no suena la música de la radio. Ábrela, entra como siempre y vuelve aquí: "+(T==="graba"?"tu grabación":"tu programa")+" sigue.</p><p>Mientras tanto puedes poner música <b>de este equipo</b>.</p\
>",[["Ahora no",Ua,"",!0],["Abrir el panel",()=>{window.open("/login","_blank","noopener"),Ua()},"fuerte"]])}),Xn=t=>{try{navigator.vibrate&&navigator.vibrate(t)}catch{}},Pa=Yi({$:l,O:h,recordar:q,motor:ne,suave:X,hoja:Et,
cerrarHoja:Ua,abrirMic:he,avisar:t=>Ia(t,!0),pintar:()=>Ma(),yo:()=>({fase:T,mudo:ae,flujo:qe,crudo:M,senal:le,mics:La,ocupado:!!_e||!!da||f})}),ma=Qi({anota:An,$:l,O:h,recordar:q,motor:ne,movil:d,mesa:()=>ua,pintar:()=>Ma(),
yo:()=>({aire:T!=="lista",graba:T==="graba",abierto:!!qe,oye:Pa.oye()})}),Wa=Zi({movil:Oe,foto:e.logo,otraVez:()=>eo(),mirar:()=>{Date.now()-G>150?ce():(et(Date.now()),ge=ya.medir())},mesa:()=>ua,pausar:()=>qa.alternar(),
son:()=>ma.son,sinPrueba:()=>ma.dejarPrueba(),ceder:fs,retomar:ps,yo:()=>({aire:T==="aire"||T==="volviendo",graba:T==="graba",pausa:T==="graba"&&qa.enPausa(),mudo:ae,abierto:!Oe&&!ae&&(!!qe||Date.now()-x<1e4),parado:!!ee&&
ee.state!=="running",voz:z()||ya.acompanan(),habla:Math.max(qe&&!ae?sa:0,rt.cuando(),ya.cuando()),otra:rt.puesta(),suena:!!ua.cancion()||!!ua.separador()||ma.son.suenan()>0||rt.suena(),cancion:ua.cancion()})}),rt=ji({$:l,
O:h,movil:d,motor:ne,piezas:()=>Ke,avisar:t=>Ia(t,!0),pintar:()=>Ma(),anota:An}),Sn=window.AF_WEB||e.webOrigin,ht=or({$:l,web:Sn,ver:t=>at(t),seVe:t=>(window.innerWidth<900||to()?p.dataset.vista:t==="guion"?p.dataset.centro:
p.dataset.derecha)===t,sinLeer:ys,hola:t=>{t==="mensajes"&&ya.mira()},pantalla:t=>{p.dataset.pantalla=String(t),Mn()},trae:(t,y)=>Mt.trae(t,y),yo:()=>{let t=ua.cancion(),y=ua.queda();return{alAire:T==="aire"||T==="volvie\
ndo",desde:we||null,microfono:qe?ae?"cerrado":"abierto":"apagado",cancion:t?t.t:null,quedan:t&&y?Math.round(y):null}}});function ys(t){Kn=t,p.querySelectorAll(".cb-cuantos").forEach(y=>{y.hidden=!t,_a(y,t>99?"99+":String(
t))}),l("ver-mens").setAttribute("aria-label",t?"Mensajes, "+t+" sin leer":"Mensajes"),bi()}let Kn=0,Vt={$:l,I:ca,CFG:e,O:h,recordar:q,motor:ne,movil:d,limpiarTitulo:w,hoja:Et,cerrarHoja:Ua,tapar:Zn,atras:Yn,faltar:t=>dt(
t),contarle:(t,y)=>wt(t,!!y),pintar:()=>Ma(),mesa:()=>ua,efectos:()=>ma,audifonos:Pa,casa:()=>v,oir:()=>ja,escuchar:()=>ui(),sinVolumen:ot,usa:t=>Ca.usa(t)},ut=Ci(Object.assign({hizo:(...t)=>yt.hizo(...t),grabadora:()=>qa,
zona:()=>Le&&Le.station&&Le.station.timezone||"America/Chicago",aire:()=>T!=="lista"&&T!=="graba",grabar:()=>{at("mic"),qa.elegir("grabar"),window.scrollTo(0,0)}},Vt)),si=!1,qa=gr(Object.assign({hayEntrada:()=>!!Ca.entrada(),
entrada:()=>h.entradaGraba===!1?null:Ca.entrada(),cambiaEntrada:()=>{h.entradaGraba=h.entradaGraba===!1,q()},alistarEntrada:Ho,ponerEntrada:$o,hayDespedida:()=>!!Ca.despedida(),despedirse:Wo,despide:()=>!!O,despideYa:()=>{
X(J,0,.25),setTimeout(()=>{O&&Gn(),X(J,1)},350)},traer:()=>ua.traer([Ca.entrada(),Ca.despedida()]),pronto:t=>{si=t,t&&ja.parar(),ya.cambio()},guardada:t=>yt.guardada(t),programas:()=>ut,abrirMic:t=>he(t),voz:t=>st(t),habla:()=>{
ie=!1},despierta:()=>Jn(),sigueFuera:()=>c,esperarVoz:t=>Bo(t,"Grabar así"),nodo:()=>Ue,chorro:()=>Fe.stream,yo:()=>({aire:T==="aire"||T==="volviendo",mudo:ae,callado:ie,flujo:qe,oida:n,conSenal:le}),fase:t=>{t==="lista"&&
ya.privado()&&ya.secreto(!1),T=t,Da=0,t==="graba"?(Ca.empezo(),c&&Wa.sostener()):t==="lista"&&(O=k=null,Ca.acabo(),Wa.soltar(),rt.quitar()),t==="graba"&&at("mic"),ya.cambio()},suelta:()=>{ie=!1,Hn(),Ne&&(Ne.release().catch(
()=>{}),Ne=null)}},Vt)),ya=Nr(Object.assign({cb:p,web:Sn,correo:(...t)=>ht.correo(...t),nodos:()=>Ke,anota:An,hizo:(...t)=>yt.hizo(...t),silenciar:t=>st(t),aMensajes:()=>at("mensajes"),yo:()=>({fase:T,mudo:ae,flujo:qe,pausa:T===
"graba"&&qa.enPausa(),pronto:T==="conectando"?"aire":si?"graba":"",titulo:h.titulo||"",habla:(h.habla||"").trim(),nivel:Pe,hace:li(),queda:Ca.queda(),plazo:Ca.plazo()}),ecoDe:()=>{if(!qe||da||!I())return;qe.getAudioTracks()[0].
getSettings().echoCancellation===!1&&he(!0)},timbre:()=>{Xn([90,60,90]),!(!ee||ee.state!=="running"||T!=="lista"&&!Pa.oye())&&[[784,0],[1047,.16]].forEach(([t,y])=>{let _=ee.createOscillator(),Ae=ee.createGain(),Re=ee.currentTime+
y;_.frequency.value=t,Ae.gain.setValueAtTime(0,Re),Ae.gain.linearRampToValueAtTime(.16,Re+.015),Ae.gain.exponentialRampToValueAtTime(.001,Re+.5),_.connect(Ae),Ae.connect(v),_.start(Re),_.stop(Re+.55)})},hablan:t=>l("inv-\
on").toggleAttribute("data-habla",t.length>0)},Vt)),yt=Ur({movil:d,correo:(...t)=>ht.correo(...t),empieza:()=>ya.empieza(),cuentas:()=>ya.cuentas(),mira:()=>({fase:T,desde:we,cedida:be,flujo:!!qe,mudo:ae,pausa:T==="graba"&&
qa.enPausa(),fuera:!c&&!!ue,cancion:ua.cancion(),fondo:ma.son.suenan()?ma.son.fondo():null,efecto:ma.activa()==="natural"?"":ma.nombre(),titulo:Nt&&T!=="graba"?Nt.title:h.titulo,habla:h.habla,habla1:!!qe&&!ae&&Date.now()-
sa<900,suena:!!ua.cancion()||!!ma.son.fondo()&&ma.son.suenan()>0||rt.suena(),ellos:ge,oyentes:Le&&Le.listeners?ni():null})}),li=()=>T==="graba"?Math.round(qa.dura()*1e3):we?Date.now()-we:null,Ca=Xr(Object.assign({cb:p,web:Sn,
correo:(...t)=>ht.correo(...t),hizo:(...t)=>yt.hizo(...t),cambio:()=>ya.cambio(),acompanado:()=>ya.dentro().length>0,yo:()=>({fase:T,confirmada:pe,lleva:li()||0})},Vt)),Mt=Fr(Object.assign({pide:ut.pide,enviar:ut.enviar,
buscar:ut.buscar,entrar:ut.entrar,misProgramas:t=>ut.abrir(t),oirPrograma:ut.oirlo,aReportes:()=>at("reportes"),hizo:(...t)=>yt.hizo(...t),zona:()=>Le&&Le.station&&Le.station.timezone||"America/Chicago",np:()=>Le,oyentes:()=>Wn()?
oi():"",yo:()=>({fase:T}),seVe:()=>p.dataset.vista==="radio"},Vt)),Tn=!1,ci=()=>T==="aire"||T==="volviendo",ja=Wr(Object.assign({radio:C,sesion:()=>B(),np:()=>Le,yo:()=>({fase:T}),conBoton:()=>p.dataset.pantalla!=="true"&&
(window.innerWidth>=900||["mic","radio"].includes(p.dataset.vista)),calla:()=>{T==="lista"&&(ua.pausar(),ma.son.pararFondo())},cambia:()=>{!ja.radio()||!ja.suena()?nn=0:nn||(nn=Date.now()),ua.oido(),ut.oido(),Mt.oido(),di()}},
Vt));function ui(){if(ja.radio()&&ja.suena()){ja.parar();return}if(T==="lista"||!qe||ae||Pa.oye()||Tn){ja.oirRadio();return}Et("¿Tienes puestos tus audífonos?","<p>Tu micrófono está abierto. Si la radio suena por los p\
arlantes, el micrófono la recoge y tu programa se oye repetido.</p>",[["Ahora no",Ua],["Silenciarme y escuchar",()=>{Ua(),st(!0),ja.oirRadio()}],["Sí, los tengo",()=>{Ua(),Tn=!0,ja.oirRadio()},"fuerte"]])}function di(){
let t=l("escucha"),y=ja.radio()&&ja.suena(),_=ci(),Ae=String(y);t.hidden=!ja.hayRadio()||T==="graba"||T==="conectando"||!!ja.va(),t.dataset.va!==Ae&&(t.dataset.va=Ae,t.setAttribute("aria-pressed",Ae),t.firstChild.innerHTML=
y?ca.pausa:ca.play),_a(t.lastChild,y?ja.comoVa()||"Dejar de escuchar":_?"Oír cómo sale":"Escuchar la radio");let Re=_&&y&&!ja.comoVa();ye&&ye.calla!==Re&&(ye.calla=Re,X(ye,Re?0:1,.12))}function fi(){if(T!=="lista")return null;
let t=qa.oyendo(),y=ua.cancion();if(t)return{t:t.t,a:"Tu grabación",alterna:t.alterna};if(y)return{t:y.t,a:y.a,foto:y.art,alterna:ua.alternar,otra:ua.otra};let _=ma.son.suenan()?ma.son.fondo():null;return _?{t:_.n,a:"Fo\
ndo",alterna:()=>ma.son.pararFondo()}:null}function eo(){T==="lista"&&(B(),Wa.deAqui(fi(),ja.activo()))}l("escucha").onclick=()=>ui();let _a=(t,y)=>{t.textContent!==y&&(t.textContent=y)};function Ra(t,y){let _=l("dice");
_a(_,t),_.dataset.tono=y||""}function Ut(t,y){let _=l("entrada-dice");_.hidden=!t,_a(_,t),_.dataset.tono=y||""}let ws={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},pi={efectos:"sonidos",voz:"\
sonidos",separadores:"sonidos",programa:"mic"},ao="efectos";function at(t){t==="sonidos"?t=ao:pi[t]==="sonidos"&&(ao=t);let y=pi[t]||t;t==="guion"||t==="musica"?sn("centro",t):(t==="mensajes"||y==="sonidos")&&sn("derecha",
t==="mensajes"?t:"sonidos"),p.dataset.vista!==t&&(p.dataset.vista=t,p.querySelectorAll("[data-ver]").forEach(_=>{_.dataset.ver===y?_.setAttribute("aria-current","page"):_.removeAttribute("aria-current")}),window.innerWidth<
900&&window.scrollTo(0,0)),p.querySelectorAll(".cb-lados button").forEach(_=>_.setAttribute("aria-pressed",String(_.dataset.lado===ao))),p.querySelectorAll("[data-espacio]").forEach(_=>{_.dataset.espacio===(to()?t:"mic")?
_.setAttribute("aria-current","page"):_.removeAttribute("aria-current")}),t==="separadores"&&ua.precargar(),t==="efectos"&&(ne(),ma.son.preparar()),t==="radio"&&Mt.abrir(),no(),ja.pintar()}function sn(t,y){p.dataset[t]=y,
p.querySelectorAll("[data-"+t+"]").forEach(_=>{_!==p&&_.setAttribute("aria-pressed",String(_.dataset[t]===y))}),no()}function to(){return p.dataset.vista==="radio"||p.dataset.vista==="reportes"}let no=()=>{ht.mostrar(window.
innerWidth<900||to()?[p.dataset.vista]:[p.dataset.centro,p.dataset.derecha]),Mn()};function Mn(){let t=window.visualViewport,y=window.innerHeight,_=window.innerWidth<900&&!!t&&t.scale<1.1&&y-t.height>130&&["guion","mensa\
jes","reportes"].includes(p.dataset.vista);p.dataset.teclado=String(_);let Ae=_?t.offsetTop:p.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,Re=_?y-t.offsetTop-t.height:y-p.querySelector(".cb-man\
do").parentNode.getBoundingClientRect().top;p.style.setProperty("--arriba",Math.round(p.dataset.pantalla==="true"&&!_?0:Ae)+"px"),p.style.setProperty("--abajo",Math.round(Math.max(0,Re))+"px")}function dt(t,y){let _=l("f\
alta");if(_.hidden=!t,_.dataset.bien="false",_a(_,t),y){at(window.innerWidth<900?ws[y]:"mic");let Ae=l(y);Ae.scrollIntoView({block:"center",behavior:He?"auto":"smooth"}),setTimeout(()=>Ae.focus({preventScroll:!0}),He?0:350)}}
let mi=0;function wt(t,y){dt(t),l("falta").dataset.bien=String(y),clearTimeout(mi),mi=setTimeout(()=>{l("falta").textContent===t&&dt("")},y?8e3:25e3)}let ln=null;function Et(t,y,_){let Ae=null;l("hoja").hidden&&(ln=document.
activeElement),l("hoja-t").textContent=t,l("hoja-c").innerHTML=y;let Re=l("hoja-b");Re.textContent="",(_||[["Entendido",Ua,"fuerte"]]).forEach(([Ge,ia,ha,ba])=>{let Sa=document.createElement("button");ba&&(Ae=Sa),Sa.type=
"button",Sa.textContent=Ge,Sa.className=ha==="fuerte"?"cb-fuerte":"cb-suave",Sa.onclick=ia,Re.appendChild(Sa)}),l("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),(Ae||Re.lastChild).focus({preventScroll:!0})}
function Ua(){l("hoja").hidden=!0,Zn(!1),ln&&ln.focus&&ln.focus({preventScroll:!0})}function Ma(){B();let t=T==="aire",y=t||T==="volviendo",_=T==="graba",Ae=_&&qa.enPausa(),Re=qa.para()==="grabar";p.dataset.fase!==T&&(p.
dataset.fase=T,ua.alDia()),p.dataset.pausa=String(Ae),l("para").hidden=T!=="lista",p.dataset.mic=qe?ae?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",y),_a(l("luz"),{lista:"Fuera del aire",
conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:Ae?"En pausa":"Grabando"}[T]),l("reloj").hidden=!y&&!_;let Ge=l("mic");Ge.querySelector(".cb-i").innerHTML=(qe?ae:ie)?ca.micno:ca.mic;let ia=da?"Abri\
endo…":qe?y||_?ae?"Hablar":"Silenciar":"Cerrar":Ie&&T!=="lista"?"Buscando tu micrófono…":ie||T!=="lista"?"Abrir micrófono":"Probar micrófono";_a(Ge.querySelector("b"),ia),l("prueba").hidden=!qe||T!=="lista"||Re,l(
"listos").hidden=T!=="lista"||Re,_a(l("m-donde"),y?"Sale al aire":_?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),l("m-donde").classList.toggle("cb-sale",y||_),_e||te(D?"Parar la prueba":"Grabar 6 segundos \
y oírme");let ha=l("aire");ha.classList.toggle("cb-fin",T!=="lista"),_a(ha.querySelector("b"),T==="lista"?Re?"Empezar a grabar":"Salir al aire":T==="conectando"?"Cancelar":O?"Terminar ya":"Terminar"),_a(ha.querySelector(
"small"),T==="lista"?Re?"No sale al aire":"Te escucharán en toda la radio":T==="conectando"?"Todavía no te oyen":O?"Suena tu despedida":_?"Para oírla y guardarla":"La radio sigue con su programación"),l("cambiar").hidden=
!t,l("p-entrada").hidden=y,l("entrada-bien").hidden=!Se,["kbps","copia"].forEach(Na=>{l(Na).disabled=y}),p.querySelectorAll("[data-modo]").forEach(Na=>Na.setAttribute("aria-pressed",String(Na.dataset.modo===h.modo))),Qn(),
rn(),Pa.pintar(),ma.pintar(),di(),ja.pintar(),cn(),bi();let ba=l("titulo").value.trim(),Sa=l("habla").value.trim();_a(l("a-prog"),ba?[ba,Sa].filter(Boolean).join(" · "):"Nombre, quién habla y tu clave"),ht.estado()}let bi=()=>{
let t=ya.esperan(),y=(t.length?t[0].nombre+" quiere entrar · ":"")+(Kn?"("+Kn+") ":"")+(T==="aire"||T==="volviendo"?"● AL AIRE · Cabina":T==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.
title!==y&&(document.title=y)};function cn(){let t=As(),y=t!=null&&t<=10;if(y){if(fe||(fe=Date.now(),Xn([60,80,60])),t<=3.6&&Ts(t),Y&&Date.now()>=Y){hi();return}}else fe&&(fe=0,vi());p.querySelectorAll("[data-abre]").forEach(
$a=>{$a.hidden=!y,y&&_a($a.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(t)))});let _=T==="graba",Ae=T==="aire"||T==="volviendo"||_,Re=ua.queda(),Ge=ae&&(Re>0||!!ua.cancion()),ia=ae?"":qe?!le&&Date.now()-oe>
2500?"nada":"":da?"":"sin";p.querySelectorAll("[data-llave]").forEach($a=>{$a.hidden=!Ae;let xt=String(ae);$a.dataset.cerrado!==xt&&($a.dataset.cerrado=xt,$a.firstChild.innerHTML=ae?ca.micno:ca.mic);let so=ya.privado();$a.
toggleAttribute("data-nadie",!!ia&&!so),_a($a.querySelector("b"),so?"Hablan en privado":ae?"Micrófono cerrado":ia==="sin"?"Sin micrófono":ia?"No entra tu voz":_?"Tu voz se graba":"Te oyen"),_a($a.querySelector("small"),
so?"Toca para volver al programa":ae?"Toca para hablar":ia==="sin"?"Conéctalo: vuelve solo":ia?"Revisa tu micrófono":"Toca para silenciar tu voz")});let ha=l("alfin"),ba=l("voz-on"),Sa=ma.activa();if(ba.hidden=Sa==="na\
tural"||Sa==="locutor",ha.hidden=!Ae||!ae||y||!!O||!(Ge||H),ha.setAttribute("aria-pressed",String(H)),_a(ha,(H?"Hablas al terminar":"Hablar al terminar")+(ba.hidden?" la canción":"")+(H&&Re?" · "+Math.floor(Re/60)+":"+
String(Math.floor(Re%60)).padStart(2,"0"):"")),!ba.hidden){let $a=ma.nombre(),xt=/^voz/i.test($a)?$a:"Voz: "+$a;ba.dataset.t!==xt&&(ba.dataset.t=xt,ba.innerHTML=xt+ca.quitar,ba.setAttribute("aria-label",xt+". Quitar el e\
fecto"))}O&&Re&&_a(l("aire").querySelector("small"),"Tu despedida acaba en "+Math.floor(Re/60)+":"+String(Math.floor(Re%60)).padStart(2,"0"));let Na=l("son-on"),tt=ma.son.fondo();if(Na.hidden=!tt&&!ma.son.largo(),!Na.hidden){
let $a=tt?"Fondo: "+tt.n:"Parar sonidos";Na.dataset.t!==$a&&(Na.dataset.t=$a,Na.innerHTML=$a+ca.quitar,Na.setAttribute("aria-label",tt?$a+". Quitar":$a))}let jt=l("inv-on"),Bt=ya.dentro();jt.hidden=!Bt.length||p.dataset.
vista==="mic"||window.innerWidth>=900,jt.hidden||(_a(jt.firstChild,Array.from(Bt[0].nombre)[0].toUpperCase()),_a(jt.lastChild,Bt.length>1?Bt[0].nombre+" y "+(Bt.length-1)+" más":Bt[0].nombre));let Ms=+!l("llega").hidden+
+!l("secreto").hidden;l("otra-on").hidden=!rt.puesta(),l("chips").hidden=ha.hidden&&ba.hidden&&Na.hidden&&jt.hidden&&!rt.puesta(),p.dataset.extra=Ms?"3":String(Math.min(3,(y?2:+!l("chips").hidden)+ +!l("mini").hidden+ +!l(
"oye").hidden))}setInterval(()=>{yt.tic(),ds(),Ca.tic(),Ca.difunde(),cn(),Wa.rotular(),eo(),ht.estado();let t=new Date;if(_a(l("hora"),(t.getHours()%12||12)+":"+String(t.getMinutes()).padStart(2,"0")+(t.getHours()<12?" a\
. m.":" p. m.")),bs(),T==="lista"&&(rn(),Es(),Ca.pintarArmado()),we||T==="graba"){let Ae=Un(we?(Date.now()-we)/1e3:qa.dura()),Re=Ca.queda();_a(l("reloj"),Ae),_a(l("vivito"),Re==null||Re>3e5?Ae:Re>0?"Quedan "+Un(Re/1e3):"\
Te pasaste "+Un(-Re/1e3)),we||qa.pintar()}let y=l("senal"),_=P&&P.ws?P.ws.bufferedAmount:0;if(y.hidden=T!=="aire",T==="aire"){let Ae=_>h.kbps*125*4;_a(y,K?"Sin confirmar":Ae?"Internet lento: puede cortarse":"Conexión bue\
na"),y.dataset.tono=Ae||K?"mal":"bien"}},500);function Es(){let t=!!l("clave").value;try{t=t||l("clave").matches(":-webkit-autofill")}catch{}let y={mic:!!qe&&n||ie,titulo:!!l("titulo").value.trim(),clave:Se||t&&!!l("usua\
rio").value.trim()};p.querySelectorAll("[data-ir]").forEach(_=>{let Ae=String(y[_.dataset.ir]);_.dataset.si!==Ae&&(_.dataset.si=Ae,_.setAttribute("aria-label",_.textContent+(y[_.dataset.ir]?": listo":": falta")))})}function st(t){
if(!t&&ya.privado()&&(ya.secreto(!1),!ae))return;H=!1,k=null,t||(O=null),Y=fe=0,vi(),ae=t,t||(oe=Date.now()),ee&&X(i,t?0:1,.012);let y=!t&&ci()&&!!qe&&ja.radio()&&ja.suena()&&!Pa.oye()&&!Tn;y&&ja.parar(),Da=0,ua.alDia(),
Ma(),!t&&Oe&&ri(),y&&Ia("Quité la radio para que no se metiera por tu micrófono. Con audífonos puedes volver a ponerla.",!0)}let oo=()=>!document.hidden||Pa.oye(),As=()=>{if(!H||!ae||!oo())return null;if(Y)return Math.
max(0,(Y-Date.now())/1e3);let t=ua.queda();return t>0?t:null};function hi(){st(!1),Ia(T==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),Xn([220])}function io(){
O&&(O=null,Ma())}function Ss(){if(O){ma.son.fondo()?io():Gn();return}if(H){if(!oo()){H=!1,ue&&(ue.cerro=!0),cn();return}k||fe&&Date.now()-fe>3500?hi():(Y=Date.now()+5e3,fe=fe||Date.now(),cn())}}function vi(){if(F){try{F.
disconnect()}catch{}F=null}}function Ts(t){F||!v||!Pa.oye()||(F=ee.createGain(),F.gain.value=.14,F.connect(v),[3,2,1].forEach(y=>{let _=ee.currentTime+t-y;if(_<ee.currentTime)return;let Ae=ee.createOscillator(),Re=ee.createGain();
Ae.frequency.value=y>1?880:1320,Re.gain.setValueAtTime(0,_),Re.gain.linearRampToValueAtTime(1,_+.01),Re.gain.exponentialRampToValueAtTime(.001,_+.16),Ae.connect(Re),Re.connect(F),Ae.start(_),Ae.stop(_+.18)}))}p.querySelectorAll(
"[data-abre-ya]").forEach(t=>{t.onclick=()=>st(!1)}),p.querySelectorAll("[data-abre-no]").forEach(t=>{t.onclick=()=>{st(!0),Ia("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let ro=()=>{qe?st(!ae):l("mic").
click()};if(p.querySelectorAll("[data-llave]").forEach(t=>{t.onclick=ro}),l("inv-on").onclick=()=>at("mic"),p.querySelectorAll("[data-espacio]").forEach(t=>{t.onclick=()=>at(t.dataset.espacio)}),l("alfin").onclick=()=>{H=
!H,ua.alDia(),cn()},l("otra-on").onclick=()=>rt.quitar(),l("voz-on").onclick=()=>ma.quitar(),l("son-on").onclick=()=>{ma.son.largo()&&!ma.son.fondo()?ma.son.pararTodo():ma.son.pararFondo()},l("e-probar").onclick=()=>ke(),
l("mic").onclick=async()=>{if(!qe){await he()&&(ie=!1,T==="graba"&&st(!1),Ma(),Ra("Habla para probar: el fuego se mueve con tu voz.","bien"),Pa.abierto());return}if(T==="lista"){je(),Pa.cerrado(),ie=!0,Ra("Micrófono cerr\
ado: si sales así, no te oyen."),Ma();return}ro()},l("aire").onclick=ls,l("grabarme").onclick=ke,l("entrada").addEventListener("submit",t=>{t.preventDefault(),Za()}),l("ver").onclick=t=>{let y=l("clave"),_=y.type==="pas\
sword";y.type=_?"text":"password",t.currentTarget.setAttribute("aria-pressed",String(_)),t.currentTarget.setAttribute("aria-label",_?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(t=>l(t).addEventListener(
"input",()=>{Se=!1,l("entrada-bien").hidden=!0,Ut(t==="usuario"&&/@/.test(l("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),dt("")})),l("titulo").addEventListener("input",()=>{h.titulo=
l("titulo").value,q(),dt(""),Qn()}),l("habla").addEventListener("input",()=>{h.habla=l("habla").value,q(),Ca.pintarArmado()}),l("cambiar").onclick=()=>{Zo(),Xo(),h.emisiones&&h.emisiones[0]&&(Object.assign(h.emisiones[0],
{t:h.titulo,h:h.habla}),q());let t=l("cambiar");t.textContent="Cambiado",setTimeout(()=>{t.textContent="Cambiar lo que ven los oyentes"},1800)},l("cual").onchange=t=>{$=t.target.value,Ie=null,r=0,S=g.has(t.target.selectedOptions[0].
textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),qe&&he()},p.querySelectorAll("[data-modo]").forEach(t=>{t.onclick=()=>{h.modo=t.dataset.modo,q(),re(),Ma(),qe&&he()}}),l("vol").oninput=t=>{
h.vol=Number(t.target.value),q(),ee&&X(oa,h.vol/100)},l("kbps").onchange=t=>{h.kbps=Number(t.target.value),q()},l("copia").onchange=t=>{h.copia=t.target.checked,q()},l("anuncia").onchange=t=>{h.anuncia=t.target.checked,q()},
p.querySelectorAll("[data-ver]").forEach(t=>{t.onclick=()=>at(t.dataset.ver)}),p.querySelectorAll(".cb-lados button").forEach(t=>{t.onclick=()=>at(t.dataset.lado)}),["centro","derecha"].forEach(t=>p.querySelectorAll(".cb\
-pest [data-"+t+"]").forEach(y=>{y.onclick=()=>sn(t,y.dataset[t])})),p.querySelector(".cb-alto a").addEventListener("click",t=>{window.innerWidth<900&&["programa","radio","reportes"].includes(p.dataset.vista)&&(t.preventDefault(),
at("mic"))}),window.ResizeObserver){let t=new ResizeObserver(Mn),y=p.querySelector(".cb-izq");t.observe(p.querySelector(".cb-barra")),t.observe(p.querySelector(".cb-alto")),new ResizeObserver(()=>p.style.setProperty("--i\
zq",y.offsetHeight+"px")).observe(y)}window.addEventListener("resize",no),window.visualViewport&&["resize","scroll"].forEach(t=>window.visualViewport.addEventListener(t,Mn)),p.querySelectorAll("[data-ir]").forEach(t=>{t.
onclick=()=>{t.dataset.ir==="mic"?(at("mic"),qe||l("mic").click()):dt("",t.dataset.ir)}}),p.addEventListener("click",t=>{let y=t.target.closest("[data-hoja]");if(y){let[_,Ae]=zl(e,d)[y.dataset.hoja];Et(_,Ae)}else t.target.
id==="cb-hoja"&&T!=="conectando"&&Ua()}),document.addEventListener("keydown",t=>{if(t.key==="Escape"&&!l("hoja").hidden&&T!=="conectando"){Ua();return}if(t.key==="Tab"&&!l("hoja").hidden){let Ae=[...l("hoja").querySelectorAll(
"button, a[href], input, select, textarea")].filter(Ge=>!Ge.disabled&&Ge.offsetParent),Re=Ae.indexOf(document.activeElement);if(!Ae.length)return;(Re<0||Re===(t.shiftKey?0:Ae.length-1))&&(t.preventDefault(),Ae[t.shiftKey?
Ae.length-1:0].focus());return}if(l("hoja").hidden&&(qa.tecla(t)||ut.tecla(t)||ya.tecla(t)||Mt.tecla(t))||qa.abierta()||ut.abierta()||ya.abierta()||Mt.abierta())return;let y=/^(input|select|textarea)$/i.test(document.activeElement.
tagName)&&document.activeElement.type!=="range",_=!t.ctrlKey&&!t.metaKey&&!t.altKey&&!y&&l("hoja").hidden;if((t.key==="m"||t.key==="M")&&_&&!t.repeat&&qe&&T!=="lista"){ro();return}if((t.key==="p"||t.key==="P")&&_&&!t.repeat&&
T==="graba"){qa.alternar();return}if((t.key==="e"||t.key==="E")&&_&&qe){ma.tecla(!0);return}if(t.shiftKey&&_&&!t.repeat&&!ua.abierta()&&/^Digit[1-9]$/.test(t.code)){t.preventDefault(),ma.son.favorito(Number(t.code.slice(
5))-1);return}!t.ctrlKey&&!t.metaKey&&!t.altKey&&l("hoja").hidden&&(ua.abierta()||!y)&&ua.tecla(t)||ua.abierta()||(t.key==="o"||t.key==="O")&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!/^(input|select|textarea)$/i.test(document.
activeElement.tagName)&&l("hoja").hidden&&Pa.alternar()}),document.addEventListener("keyup",t=>{(t.key==="e"||t.key==="E")&&ma.tecla(!1)}),window.addEventListener("blur",()=>ma.tecla(!1)),it(),l("titulo").value=h.titulo||
"",l("habla").value=h.habla||"",l("vol").value=h.vol,l("kbps").value=String(h.kbps),l("copia").checked=h.copia!==!1,l("anuncia").checked=h.anuncia!==!1,h.usuario&&(l("usuario").value=h.usuario,l("usuario").autocomplete="\
username",l("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&Ra("Estás en la dirección antigua. Mejor abre la cabina \
en "+e.officialHost+".","ojo");let gi=Ki({$:l,WEB:Sn,hoja:Et,cerrarHoja:Ua,avisar:t=>wt(t,!0),alAire:()=>T==="aire"||T==="volviendo"});ot&&mn()&&wt("La abriste desde su ícono. Para seguir hablando mientras usas otras apl\
icaciones, ábrela en Safari.",!0),sn("centro","musica"),sn("derecha","sonidos"),Ma(),Ca.pintar(),It(),setTimeout(()=>{ht.abrir("mensajes"),ya.mira()},1200),window.__afCabina={fase:()=>T,mudo:()=>ae,confirmada:()=>pe,nivel:()=>Ba,
sale:()=>ga,mesa:()=>ua._(),efectos:()=>ma._(),parar:()=>ma.son.pararTodo(.1),audifonos:()=>Pa._(),ausencia:()=>Wa._(),marcos:()=>ht._(),grabadora:()=>qa._(),programas:()=>ut._(),invitados:()=>ya._(),diario:()=>yt._(),radio:()=>Mt.
_(),oir:()=>ja._(),programa:()=>Object.assign(Ca._(),{entrando:k&&Object.assign({},k),despide:!!O,alFin:H}),directo:()=>ye?ye.gain.value:null,opciones:()=>Object.assign({},h)}}var Io="af:escribenos",Vo="af:escribenos:mas";var ts=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],Dl="Escribe tu respuesta",xl={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},ns='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',Pl='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',_l='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',Ol='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',Rl=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${Ol}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${ts.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${ns}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${_l}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function os(e){let a=document.documentElement,o={},w=J=>{try{return localStorage.getItem(J)||o[J]||""}catch{return o[J]||""}},d=(J,Te)=>{o[J]=Te;try{Te?localStorage.setItem(J,Te):localStorage.removeItem(J)}catch{}},
C=w(Io),E={};try{E=JSON.parse(w(Vo)||"{}")||{}}catch{}let u=J=>{Object.assign(E,J),d(Vo,JSON.stringify(E))},m=null,p=!1,l="saludo",h={},U=new Map,Q=0,A=new Set,q=0,T=!1,be=!1,ie=600,H=!0,Y={},fe=!1,F=null,v=J=>m.querySelector(
J),k=()=>window.innerWidth<760;function O(J,Te,ye){let Ue=new AbortController,Fe=setTimeout(()=>Ue.abort(),15e3),oa={};return C&&(oa["X-Conversacion"]=C),Te&&(oa["Content-Type"]="application/json"),fetch(e.api+(ye||""),{
method:J,mode:"cors",credentials:"omit",cache:"no-store",headers:oa,body:Te?JSON.stringify(Te):void 0,signal:Ue.signal}).then(aa=>(aa.status===204?Promise.resolve({}):aa.json().catch(()=>({}))).then(ea=>{if(!aa.ok){let Ce=new Error(
ea.message||"No se pudo. Prueba otra vez en un momento.");throw Ce.suyo=!0,Ce}return ea})).finally(()=>clearTimeout(Fe))}let R=()=>{let J=0;return U.forEach(Te=>{J=Math.max(J,Te.id)}),J},ue=()=>{let J=0;return U.forEach(
Te=>{!Te.mio&&Te.id>(E.visto||0)&&J++}),J};function ae(J,Te){Te&&(U=new Map);let ye=ue();if((J.mensajes||[]).forEach(Ue=>U.set(Ue.id,Ue)),Q=J.vistoHasta||0,A=new Set(J.atendidos||[]),J.maximo&&(ie=J.maximo),H=J.abierto!==
!1,m){v(".af-c-saludo").textContent=J.saludo||"";let Ue=v(".af-c-preg"),Fe=Ue.hidden?"":Ue.querySelector("span").textContent;Ue.hidden=!J.pregunta||!H,Ue.querySelector("span").textContent=J.pregunta||"",!J.pregunta&&l===
"opinion"&&se("saludo"),J.pregunta&&J.pregunta!==Fe&&p&&pe(),!E.nombre&&J.nombre&&u({nombre:J.nombre,lugar:J.lugar||""}),xe()}ue()>ye&&!p&&e.aviso("Te contestaron en la radio"),K()}function we(J){if(clearTimeout(q),T||document.
hidden)return $e();T=!0;let Te=R();O("GET",null,!J&&Te?"?desde="+Te:"").then(ye=>{ae(ye,J),p&&Ve("")},ye=>{p&&J&&!U.size&&Ve(navigator.onLine===!1?"Este equipo está sin internet.":ye.suyo?ye.message:"No se pudo abrir la\
 conversación. Seguimos intentando.")}).then(()=>{T=!1,$e()})}function $e(){if(clearTimeout(q),document.hidden)return;let J=p?6e3:C&&Date.now()-(E.escribio||0)<108e5?3e4:0;J&&(q=setTimeout(we,J))}let We=J=>{let Te=new Date(
J),ye=Te.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return Te.toDateString()===new Date().toDateString()?ye:Te.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+ye},Ve=J=>{let Te=v(".af-c-\
mal");Te.hidden=!J,Te.textContent=J||""},Ee=()=>{let J=v(".af-c-lista");return J.scrollHeight-J.scrollTop-J.clientHeight<60},pe=()=>{let J=v(".af-c-lista");J.scrollTop=J.scrollHeight};function xe(){let J=Ee(),Te=v(".af-c\
-mens"),ye=[...U.values()].sort((Fe,oa)=>Fe.id-oa.id),Ue=JSON.stringify([ye.map(Fe=>Fe.id),Q,[...A],Y]);if(v(".af-c-fuera").hidden=!ye.length,v(".af-c-pie").hidden=!H,Te.dataset.huella!==Ue){Te.dataset.huella=Ue,Te.textContent=
"";for(let Fe of ye){let oa=document.createElement("div"),aa=document.createElement("p"),ea=document.createElement("small");if(oa.className="af-c-m "+(Fe.mio?"mio":"suyo"),aa.textContent=Fe.texto,ea.textContent=Fe.mio?[xl[Fe.
tipo]||"",We(Fe.cuando),A.has(Fe.id)?"Atendido":Fe.id<=Q?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+We(Fe.cuando),oa.append(aa,ea),Te.append(oa),Y[Fe.id]){let Ce=document.createElement("p");Ce.className=
"af-c-urge",/988/.test(Y[Fe.id])?Ce.innerHTML=ns:Ce.textContent=Y[Fe.id],Te.append(Ce)}}J&&pe()}}function K(){let J=document.getElementById("af-escribe"),Te=p?0:ue();if(!J)return;J.classList.toggle("af-nuevo",!!Te);let ye=J.
querySelector("small"),Ue=Te?"Te contestaron. Toca para leer":"Saluda o pide oración";ye.textContent!==Ue&&(ye.textContent=Ue)}function P(){let J=document.getElementById("af-envivo"),Te=a.classList.contains("af-envivo")&&
J&&!J.hidden?[J.querySelector("b"),J.querySelector("span")].map(Fe=>Fe?Fe.textContent.trim():"").filter(Boolean).join(" · "):"",ye=Te?"En vivo: "+Te:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",Ue=document.
getElementById("af-c-sub");Ue.textContent!==ye&&(Ue.textContent=ye),m.classList.toggle("af-c-suena",e.sonando())}function se(J){l=J,m.querySelectorAll("[data-tipo]").forEach(ye=>ye.setAttribute("aria-pressed",String(ye.dataset.
tipo===J)));let Te=ts.find(ye=>ye[0]===J);v("textarea").placeholder=Te?Te[2]:Dl,v(".af-c-pie > .af-c-urge").hidden=J!=="oracion",v("select").value=h[J]||(J==="oracion"?"no":"nombre"),v(".af-c-preg").classList.toggle("on",
J==="opinion"),Ee()&&requestAnimationFrame(pe)}function Se(){let J=E.sabe&&!fe;v(".af-c-quien").hidden=!!J,v(".af-c-soy").hidden=!J,v(".af-c-soy span").textContent=[E.nombre,E.lugar].filter(Boolean).join(" · ")||"Escrib\
es sin nombre",v(".af-c-soy button").textContent=E.nombre?"Cambiar":"Poner mi nombre",v("[name=nombre]").value=E.nombre||"",v("[name=lugar]").value=E.lugar||""}function Le(){let J=v("textarea");J.style.height="auto",J.style.
height=Math.min(J.scrollHeight,132)+"px";let Te=J.value.length,ye=v(".af-c-van");ye.hidden=Te<ie-100,ye.textContent=Te>ie?"Te pasaste por "+(Te-ie)+" letras.":"Te quedan "+(ie-Te)+" letras.",ye.classList.toggle("mucho",Te>
ie)}function Ne(){let J=window.visualViewport;if(!J||!p)return;let Te=k()&&window.innerHeight-J.height>130&&J.scale<1.1;m.classList.toggle("af-c-teclado",Te),m.style.setProperty("--abajo",Te?Math.max(0,window.innerHeight-
J.height-J.offsetTop)+"px":"0px"),m.style.setProperty("--alto",Te?Math.round(J.height-6)+"px":""),Te&&pe()}function Ye(){let J=v("textarea"),Te=J.value.trim();if(be)return;if(!Te){Ve("Escribe algo primero."),J.focus();return}
if(Te.length>ie)return;if(!C){let Fe=crypto.getRandomValues(new Uint8Array(32));C=btoa(String.fromCharCode(...Fe)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),d(Io,C)}let ye=v("[name=nombre]").value.trim(),Ue=v(
"[name=lugar]").value.trim();be=!0,m.classList.add("af-c-manda"),Ve(""),O("POST",{texto:Te,tipo:l,nombre:ye,lugar:Ue,lectura:v("select").value,web:v(".af-c-web").value}).then(Fe=>{Fe.mensaje&&(U.set(Fe.mensaje.id,Object.
assign({mio:!0,tipo:l,texto:Te,cuando:new Date().toISOString()},Fe.mensaje)),Fe.ayuda&&(Y[Fe.mensaje.id]=Fe.ayuda)),J.value="",u({escribio:Date.now(),nombre:ye,lugar:Ue,sabe:!0}),fe=!1,Se(),Le(),l==="opinion"&&se("saludo"),
xe(),pe()},Fe=>Ve(Fe.suyo?Fe.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{be=!1,m.classList.remove(
"af-c-manda"),$e()})}function Ke(J){let Te=v(".af-c-fuera");if(J==="pide"){Te.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No<\
/button>',pe();return}let ye=()=>{Te.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if(J==="no")return ye();O("DELETE").then(()=>{C="",d(Io,""),E={},d(Vo,""),U=new Map,Y={},ye(),Se(),
xe(),K(),e.aviso("Tu conversación se borró")},Ue=>{ye(),Ve(Ue.suyo?Ue.message:"No se pudo borrar. Prueba otra vez.")})}function ge(){let J=document.createElement("div");J.innerHTML=Rl,m=J.firstElementChild,document.body.
append(m);let Te=document.createElement("div");Te.id="af-c-sombra",Te.onclick=W,m.before(Te),m.addEventListener("click",ye=>{let Ue=ye.target.closest("button");Ue&&(Ue.classList.contains("af-c-x")?W():Ue.classList.contains(
"af-c-radio")?(e.tocar(),setTimeout(P,300)):Ue.dataset.tipo?(se(Ue.dataset.tipo),k()||v("textarea").focus()):Ue.dataset.borra?Ke(Ue.dataset.borra):Ue.parentNode.classList.contains("af-c-preg")?(se("opinion"),v("textarea").
focus()):Ue.parentNode.classList.contains("af-c-soy")&&(fe=!0,Se(),v("[name=nombre]").focus()))}),v("form").addEventListener("submit",ye=>{ye.preventDefault(),Ye()}),v("textarea").addEventListener("input",()=>{Le(),Ve("")}),
v("textarea").addEventListener("keydown",ye=>{ye.key==="Enter"&&!ye.shiftKey&&!ye.isComposing&&!k()&&(ye.preventDefault(),Ye())}),v("select").addEventListener("change",()=>{h[l]=v("select").value}),m.addEventListener("ke\
ydown",ye=>{ye.key==="Escape"&&(ye.stopPropagation(),W())}),window.visualViewport&&["resize","scroll"].forEach(ye=>window.visualViewport.addEventListener(ye,Ne)),se("saludo"),Se()}function Pe(){if(p)return;m||ge(),F=document.
activeElement,p=!0;let J=document.getElementById("af-toast");J&&J.classList.remove("show"),m.hidden=!1,a.classList.add("af-chat-abierto"),P(),xe(),pe(),K(),Ne(),k()?m.querySelector(".af-c-x").focus({preventScroll:!0}):v(
"textarea").focus(),ee(),we(!0)}function W(){p&&(ee(),p=!1,m.hidden=!0,a.classList.remove("af-chat-abierto"),K(),$e(),F&&F.focus&&F.focus({preventScroll:!0}))}function ee(){let J=R();J>(E.visto||0)&&u({visto:J})}function Be(){
if(document.getElementById("af-escribe"))return;let J=document.querySelector(".public-page .radio-control-play-button");if(!J)return;let Te=document.createElement("button");Te.id="af-escribe",Te.type="button",Te.innerHTML=
Pl+'<span><b>Escríbenos</b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>',Te.onclick=Pe,J.after(Te),K()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(
q);return}(p||C&&Date.now()-(E.escribio||0)<108e5)&&we()}),setInterval(()=>{p&&(P(),ee())},1e3),C&&we(!0),{poner:Be,abrir:Pe,cerrar:W,abierta:()=>p,ocupado:()=>p||!!(m&&v("textarea").value.trim())}}var Uo="af:oyente",Nl="af:escribenos";var is="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",rs=e=>{let a=new Uint8Array(e);return(window.crypto||window.msCrypto).getRandomValues(a),Array.from(a,o=>is[o%is.length]).join("")};function Il(e,a){let o=/iPad/.
test(e)||/Macintosh/.test(e)&&a>1,w=/Android/.test(e);return{tipo:o||w&&!/Mobile/.test(e)?"tableta":w||/iPhone|iPod/.test(e)?"telefono":"computadora",sistema:o?"iPad":/iPhone|iPod/.test(e)?"iPhone":w?"Android":/CrOS/.test(
e)?"ChromeOS":/Windows/.test(e)?"Windows":/Macintosh/.test(e)?"Mac":/Linux/.test(e)?"Linux":""}}function ss(e){let a={},o=H=>{try{return localStorage.getItem(H)||a[H]||""}catch{return a[H]||""}},w=o(Uo),d="",C="",E=0,u=0,
m=0,p=0,l=!1,h=!navigator.webdriver&&!!window.fetch,U=0;/^[A-Za-z0-9_-]{32}$/.test(w)||(w="");let Q=()=>{if(!w){w=rs(32),a[Uo]=w;try{localStorage.setItem(Uo,w)}catch{}}return w},A=Il(navigator.userAgent,navigator.maxTouchPoints||
0),q="";try{q=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}function T(H,Y){m=Date.now();let fe={aparato:Q(),rato:C,s:Math.round(E),zona:q,tipo:A.tipo,sistema:A.sistema,en:e.en(),fin:!!H};d&&(fe.pase=d);let F=!Y&&
!l?o(Nl):"",v={"Content-Type":"text/plain"};F&&(v["X-Conversacion"]=F);let k=C;try{fetch(e.api,{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",keepalive:!F,headers:v,body:JSON.stringify(fe)}).then(O=>{O.ok?
(U++,F&&k===C&&(l=!0)):(O.status===404||O.status===403)&&(h=!1)},()=>{})}catch{}}function be(H){C&&m&&T(!0,H),C="",E=m=p=0,l=!1}function ie(){if(!h)return;let H=Date.now();e.suena()?(C?E+=Math.min(6e4*1.5,H-u)/1e3:(C=rs(
16),E=0),p=0,(m?H-m>=6e4:E>=4)&&T()):C&&(p||(p=H),(!e.quiere()||H-p>9e4)&&be()),u=H}return setInterval(ie,1e3),window.addEventListener("pagehide",()=>{h&&(ie(),be(!0))}),{pase:H=>{let Y=typeof H=="string"&&H.length<=200?
H:"";Y&&Y!==d&&(d=Y,C&&m&&T())},_:()=>({rato:C,s:E,mando:m,mandados:U,conto:l,sirve:h,pase:!!d,aparato:A,zona:q})}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="40";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var f="";try{var S=location.ancestorOrigins;S&&S.length&&(f=S[0])}catch{}if(!f)try{f=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(f)?f:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(f){f.preventDefault(),window.__afInstallPrompt=
f;var S=document.getElementById("af-cta-install");S&&S.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),w=/[?&]afforce=1/.test(location.search),d=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);d&&document.documentElement.classList.add("af-account");var C="Vol\
vemos en un momento";d||(function(){var f=window.vueComponent;function S(me){return typeof me!="function"?me:function(r,g){try{g.locale="es_ES",g.localeShort="es",g.localeWithDashes="es-US";var j=g.componentProps&&g.componentProps.
player;j&&!j.offlineText&&(j.offlineText=C)}catch{}return me.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return f},set:function(me){f=S(me)}}),f&&(window.vueComponent=
f)}catch{}})();var E=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),u=E&&/[?&]original=1/.test(location.search),m=E&&!u,p=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),l=!d&&/^(embed|history|embed-requests)$/.test(p),h=!d&&/^(podcasts?|ondemand)(\/|$)/.test(p);if(l?document.documentElement.classList.add("af-widget"):h?document.documentElement.classList.add("af-segunda"):!d&&!E&&
document.documentElement.classList.add("af-radio"),p==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(m){document.documentElement.classList.add("af-cabina");var U=function(){var f=document.
getElementById("webdj");return f&&(f.id="webdj-original",f.hidden=!0),!!f};if(!U()){var Q=new MutationObserver(function(){U()&&Q.disconnect()});Q.observe(document.documentElement,{childList:!0,subtree:!0})}}var A=(function(){
try{return window.self!==window.top}catch{return!0}})();A&&document.documentElement.classList.add("af-embedded");var q=!A&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);q&&document.documentElement.classList.add("af-standalone");var T=!1,be=null,ie="";if(A){window.addEventListener("message",function(f){if(!(f.source!==window.parent||f.origin!==e.webOrigin)){var S=f.data;S&&S.af==="we\
b"&&S.tipo==="hola"?T=!0:S&&S.af==="web"&&S.tipo==="pase"&&(ie=S.pase,be&&be.pase(ie))}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function H(f){if(!T)return!1;try{return window.parent.
postMessage({af:"radio",tipo:"ir",ruta:f},e.webOrigin),!0}catch{return!1}}function Y(f){try{window.open(f,"_blank","noopener")}catch{}}(function(){var f=document.querySelector('meta[name="theme-color"]');f||(f=document.createElement(
"meta"),f.name="theme-color",document.head.appendChild(f)),f.content=e.themeColor,d||(document.title=E?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var fe=(function(){var f,S,me,r,g=0,
j=!1,B=0,ne=0,re,I,X,he,de,je=[],Ie=0,Me=.75,na=.75,ra=12,fa=new Float32Array(ra*3),Oa=1e3/30,La=!1,Ka="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Ga=["precision highp floa\
t;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+ra+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*437\
58.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float \
fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," floa\
t m=M(uv);"," float th=0.0;"," for(int i=0;i<"+ra+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1))\
;"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5\
)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," \
col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,\
0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0\
,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function Ya(pa,Aa){var sa=S.createShader(pa);return S.shaderSource(sa,Aa),S.compileShader(sa),S.getShaderParameter(sa,S.COMPILE_STATUS)?sa:(console.warn("[af13]",S.getShaderInfoLog(sa)),null)}function it(){var pa=Ya(S.
VERTEX_SHADER,Ka),Aa=Ya(S.FRAGMENT_SHADER,Ga);if(!pa||!Aa||(me=S.createProgram(),S.attachShader(me,pa),S.attachShader(me,Aa),S.linkProgram(me),!S.getProgramParameter(me,S.LINK_STATUS)))return!1;S.useProgram(me);var sa=S.
createBuffer();S.bindBuffer(S.ARRAY_BUFFER,sa),S.bufferData(S.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),S.STATIC_DRAW);var Da=S.getAttribLocation(me,"p");return S.enableVertexAttribArray(Da),S.vertexAttribPointer(
Da,2,S.FLOAT,!1,0,0),re=S.getUniformLocation(me,"uTime"),I=S.getUniformLocation(me,"uTrail"),X=S.getUniformLocation(me,"uAspect"),he=S.getUniformLocation(me,"uBoost"),r=S.createTexture(),S.bindTexture(S.TEXTURE_2D,r),S.texImage2D(
S.TEXTURE_2D,0,S.RGBA,S.RGBA,S.UNSIGNED_BYTE,wi()),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_S,S.CLAMP_TO_EDGE),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_T,S.CLAMP_TO_EDGE),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MIN_FILTER,
S.LINEAR),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MAG_FILTER,S.LINEAR),S.uniform1i(S.getUniformLocation(me,"uMask"),0),S.enable(S.BLEND),S.blendFunc(S.SRC_ALPHA,S.ONE_MINUS_SRC_ALPHA),!0}function Fa(pa){if(de=pa,f=document.
createElement("canvas"),f.id="af-firetext-canvas",S=f.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!S||!it())return S=null,!1;pa.appendChild(f),Qa(),window.addEventListener("resize",Qa,{passive:!0}),
f.addEventListener("webglcontextlost",function(sa){sa.preventDefault(),La=!0,wa(),de.classList.remove("af-arde")}),f.addEventListener("webglcontextrestored",function(){La=!1,it()&&(Qa(),a?Ba():document.hidden||Va())});function Aa(sa,Da){
var Ja=de.getBoundingClientRect(),Ha=(sa-Ja.left)/Ja.width,et=1-(Da-Ja.top)/Ja.height;Ha<-.1||Ha>1.1||et<-.1||et>1.1||(je.unshift({x:Ha,y:et,s:1}),je.length>ra&&(je.length=ra),Ie=performance.now())}return window.addEventListener(
"pointermove",function(sa){Aa(sa.clientX,sa.clientY)},{passive:!0}),window.addEventListener("touchmove",function(sa){var Da=sa.touches[0];Da&&Aa(Da.clientX,Da.clientY)},{passive:!0}),!0}function Qa(){if(f){var pa=Math.min(
window.devicePixelRatio||1,o?3:2),Aa=f.clientWidth||700,sa=f.clientHeight||350;f.width=Math.round(Aa*pa),f.height=Math.round(sa*pa),S.viewport(0,0,f.width,f.height),X&&(S.useProgram(me),S.uniform1f(X,Aa/sa))}}function Ia(pa){
if(j&&(w?g=setTimeout(function(){Ia(performance.now())},50):g=requestAnimationFrame(Ia),!(!w&&pa-ne<Oa))){ne=pa,B||(B=pa);var Aa=(pa-B)/1e3;Me+=(na-Me)*.06,pa-Ie>2200&&(je.unshift({x:.5+.38*Math.sin(Aa*.5),y:.62+.18*Math.
sin(Aa*.33+1.7),s:.6}),je.length>ra&&(je.length=ra));for(var sa=0;sa<ra;sa++){var Da=je[sa];Da?(Da.s*=.945,fa[sa*3]=Da.x,fa[sa*3+1]=Da.y,fa[sa*3+2]=Da.s):fa[sa*3+2]=0}S.uniform1f(re,Aa),S.uniform1f(he,Me),S.uniform3fv(I,
fa),S.drawArrays(S.TRIANGLE_STRIP,0,4),de.classList.add("af-arde")}}function Va(){j||!S||La||(j=!0,ne=0,w?g=setTimeout(function(){Ia(performance.now())},30):g=requestAnimationFrame(Ia))}function wa(){w||(j=!1,g&&(cancelAnimationFrame(
g),clearTimeout(g)),g=0)}function Ba(){!S||La||(S.uniform1f(re,6),S.uniform1f(he,.9),fa[0]=.5,fa[1]=.6,fa[2]=.9,S.uniform3fv(I,fa),S.drawArrays(S.TRIANGLE_STRIP,0,4),de.classList.add("af-arde"))}return{mount:function(pa){
pa.setAttribute("role","img"),pa.setAttribute("aria-label","Avivando el Fuego"),pa.innerHTML=lo("grande");var Aa=!1;try{Aa=Fa(pa)}catch{}Aa&&(a?Ba():Va())},play:function(){a||Va()},pause:wa,setIntensity:function(pa){na=.55+
Math.max(0,Math.min(1,pa))*.75}}})(),F=(function(){var f=28,S=[],me,r=0,g=!1,j=0;function B(re){me=document.createElement("div"),me.id="af-viz";for(var I=0;I<f;I++){var X=document.createElement("span");X.className="af-vi\
z-bar",me.appendChild(X),S.push(X)}re.appendChild(me)}function ne(){if(g){var re=0;j+=.06;for(var I=0;I<f;I++){var X=.45+.4*Math.sin(j+I*.5)*Math.sin(j*.7+I);X=.15+Math.abs(X)*.85,S[I].style.transform="scaleY("+X.toFixed(
3)+")",re+=X}fe.setIntensity(re/f||0),w?r=setTimeout(ne,90):r=requestAnimationFrame(ne)}}return{mount:function(re){B(re)},play:function(){g||(g=!0,ne())},pause:function(){w||(g=!1,r&&(cancelAnimationFrame(r),clearTimeout(
r)),r=0)}}})();function v(f){var S=document.createElement("div");return S.innerHTML=f.trim(),S.firstChild}var k='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-l\
inejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',O='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-lin\
ecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',R='<svg viewBox="0 0 2\
4 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',ue='<svg viewBox="0 0 24\
 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" c\
y="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',ae='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8\
A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',we='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+
'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+ue+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="\
_blank" rel="noopener">'+k+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+O+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+R+"<span>Instalar app</span></button></div></\
header>",$e='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np\
-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',We='<div id="af-\
inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como u\
na app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><d\
iv class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>T\
oca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app<\
/strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong\
>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',Ve='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af\
-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="butt\
on" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h \
30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',Ee='<div id="af-toast" role="status" aria-live="polite"></div>',pe='<section id="af-games" role="dialog" ari\
a-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sona\
ndo</span><b></b></p><a id="af-games-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+k+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button>\
</div><div id="af-games-frame"></div></section>',xe=(function(){var f=[1e3,2e3,4e3,8e3,15e3,3e4],S=12e3,me=15e3,r=2e4,g="/listen/"+e.shortcode+"/",j="/hls/"+e.shortcode+"/",B={normal:[["mp3",g+"radio.mp3"],["hls",j+"aac_\
hifi.m3u8"],["aac",g+"ligero.aac"]],ligero:[["aac",g+"ligero.aac"],["hls",j+"aac_lofi.m3u8"],["mp3",g+"radio.mp3"]]},ne=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,re={},I=0;
(function(){try{var D=JSON.parse(localStorage.getItem("af:senal")||"null");D&&D.ua===navigator.userAgent&&D.no.forEach(function(te){re[te]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(re.mp3=2)})();var X=null,he=!1,
de="idle",je=0,Ie=0,Me=0,na=0,ra=0,fa=0,Oa=0,La=-1,Ka=0,Ga=it(),Ya=[];function it(){try{var D=localStorage.getItem("af:calidad");if(D==="normal"||D==="ligero")return D}catch{}var te=navigator.connection;return te&&(te.saveData||
/(^|-)(2g|3g)$/.test(String(te.effectiveType||"")))?"ligero":"normal"}function Fa(){for(var D=[],te=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),ke=0;ke<te.length;ke++)
te[ke]&&D.indexOf(te[ke])<0&&D.push(te[ke]);return D}function Qa(){for(var D=B[Ga],te=0;te<D.length;te++)if(!re[D[te][0]])return D[te];return re={},D[0]}function Ia(D){if(he){re[Qa()[0]]=D;for(var te=0,ke=B[Ga];te<ke.length;te++)
if(!re[ke[te][0]]){sa();return}G()}}function Va(){var D=Fa(),te=Qa(),ke=D[Ie%D.length]+te[1];return te[0]==="hls"?ke:ke+"?af="+Date.now()}function wa(D){de!==D&&(de=D,Ba())}function Ba(){for(var D=0;D<Ya.length;D++)try{Ya[D](
de)}catch{}}function pa(){return f[Math.min(Math.max(je,1)-1,f.length-1)]}function Aa(){return X||(X=new Audio,X.preload="none",X.setAttribute("playsinline",""),X.addEventListener("playing",Da),X.addEventListener("timeup\
date",Ha),X.addEventListener("waiting",c),X.addEventListener("stalled",c),X.addEventListener("progress",function(){!I&&X.readyState===0&&(I=setTimeout(function(){X.readyState===0&&Ia(2)},ne))}),X.addEventListener("error",
function(){X.getAttribute("src")&&(he&&Qa()[0]==="hls"?Ia(1):G())}),X.addEventListener("ended",function(){G()}),X.addEventListener("pause",ce),Xe(),X)}function sa(){if(clearTimeout(Me),clearTimeout(na),clearTimeout(I),Me=
I=0,!!he){if(Aa(),navigator.onLine===!1){wa("offline");return}wa(je?"reconnecting":"connecting"),Ka=Date.now()+1500;try{X.pause()}catch{}X.src=Va(),Oa=Date.now(),La=-1;var D=null;try{D=X.play()}catch{}D&&D.catch&&D.catch(
function(te){if(he){var ke=te&&te.name;if(ke!=="AbortError"){if(ke==="NotAllowedError"){wa("tap");return}G()}}}),na=setTimeout(G,me),z()}}function Da(){clearTimeout(na),Oa=Date.now(),wa("playing"),Ja(),clearTimeout(ra),je&&
(ra=setTimeout(function(){je=0,Ba()},r))}function Ja(){var D=[];for(var te in re)re[te]===2&&D.push(te);try{D.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:D}))}catch{}}function Ha(){var D=X.
currentTime;D!==La&&(La=D,Oa=Date.now(),he&&(de==="buffering"||de==="reconnecting"||de==="connecting")&&!X.paused&&wa("playing"))}var et=0;function c(){et||!he||de!=="playing"||X.readyState>2||(et=setTimeout(function(){et=
0,he&&de==="playing"&&X.readyState<3&&wa("buffering")},450))}function z(){clearInterval(fa),fa=setInterval(function(){if(!he){clearInterval(fa),fa=0;return}(de==="playing"||de==="buffering")&&Date.now()-Oa>S&&G()},2e3)}function G(){
if(he&&!(de==="reconnecting"&&Me)){clearTimeout(na),clearTimeout(ra),clearTimeout(I);for(var D in re)re[D]===1&&delete re[D];if(je++,Ie++,navigator.onLine===!1){wa("offline");return}wa("reconnecting"),Me=setTimeout(sa,pa())}}
function ce(){!he||Date.now()<Ka||de==="reconnecting"&&Me||(clearTimeout(na),je++,wa("reconnecting"),Me=setTimeout(sa,je<=1?1500:pa()))}function ze(){he=!0,je=0,Ie=0,Aa(),sa(),ve||(P.manejar(),P.actualizar())}function De(){
if(he=!1,clearTimeout(Me),clearTimeout(na),clearTimeout(ra),clearTimeout(I),clearInterval(fa),Me=na=ra=fa=0,X){Ka=Date.now()+1500;try{X.pause()}catch{}X.removeAttribute("src");try{X.load()}catch{}}wa(X?"paused":"idle")}function Qe(){
he&&de!=="tap"?De():ze()}function He(D){if(!(D!=="normal"&&D!=="ligero")){try{localStorage.setItem("af:calidad",D)}catch{}D!==Ga&&(Ga=D,Ie=0,he&&(je=0,sa()),Ba())}}function Xe(){if(!(!X||ve)){var D=document.querySelector(
'.radio-control-volume-slider input[type="range"]');if(D){var te=Number(D.value)/(Number(D.max)||100);isFinite(te)&&(X.volume=Math.max(0,Math.min(1,te)))}var ke=document.querySelector(".radio-control-volume button");if(ke){
var Ze=String(ke.getAttribute("aria-label")||ke.getAttribute("title")||"").toLowerCase();X.muted=!!Ze&&!/^(silenciar|mute)/.test(Ze)}}}function la(D){var te=D.closest&&D.closest(".dropdown");if(te){var ke=te.querySelector(
".dropdown-toggle"),Ze=te.querySelector(".dropdown-menu");ke&&(ke.classList.remove("show"),ke.setAttribute("aria-expanded","false")),Ze&&Ze.classList.remove("show")}}var ga={connecting:"Conectando con la radio…",buffering:"\
Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function s(){var D=document.documentElement,te=he&&de!=="tap";D.classList.toggle("af-so\
nando",te),D.classList.toggle("af-ocupado",te&&de!=="playing");var ke=document.querySelector(".radio-control-play-button");if(ke){var Ze=te?"Pausar la radio":"Escuchar la radio",va=te?de==="playing"?"Detener":de==="offli\
ne"?"Sin internet":de==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";ke.getAttribute("data-af")!==va&&ke.setAttribute("data-af",va),ke.getAttribute("aria-label")!==Ze&&(ke.setAttribute("aria-label",Ze),ke.setAttribute(
"title",Ze))}var Ea=document.getElementById("af-estado"),Ta=document.querySelector(".radio-controls");if(!Ea&&Ta&&(Ea=v('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),Ta.insertAdjacentElement("afterend",
Ea)),Ea){var xa=he?de==="reconnecting"?je>2?"Se cortó la señal · reconectando sola (intento "+je+")…":"Se cortó la señal · volviendo a conectar…":ga[de]||"":"";Ea.textContent!==xa&&(Ea.textContent=xa),Ea.hidden=
!xa}var Za=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(Za&&Za.firstChild&&Za.firstChild.nodeType===3){var Dt=Ga==="ligero"?"Ahorra datos":"Calidad normal";Za.firstChild.nodeValue!==Dt&&(Za.
firstChild.nodeValue=Dt)}}function b(){document.addEventListener("click",function(D){var te=D.target;if(!(!te||!te.closest)){if(te.closest(".radio-control-play-button")){D.preventDefault(),D.stopImmediatePropagation(),Qe();
return}var ke=te.closest(".radio-control-select-stream .dropdown-item");if(ke){D.preventDefault(),D.stopImmediatePropagation(),He(/ahorra|ligero|64\s?kbps|\.aac/i.test(ke.textContent||"")?"ligero":"normal"),la(ke),s();return}
te.closest(".radio-control-volume button")&&setTimeout(Xe,0)}},!0),document.addEventListener("input",function(D){D.target&&D.target.closest&&D.target.closest(".radio-control-volume-slider")&&Xe()},!0),L(),Ya.push(function(){
s(),P.actualizar()})}function L(){window.addEventListener("online",function(){he&&de!=="playing"&&(je=Math.max(je,1),sa())}),window.addEventListener("offline",function(){he&&de!=="playing"&&(clearTimeout(Me),Me=0,wa("off\
line"))});function D(){document.hidden||!he||(de==="reconnecting"||de==="offline"||X&&X.paused&&de!=="tap"||(de==="playing"||de==="buffering")&&Date.now()-Oa>S)&&(je=Math.max(je,1),sa())}document.addEventListener("visibi\
litychange",D),window.addEventListener("pageshow",D),window.addEventListener("focus",D)}var ve=!1;function _e(D){return ve=!0,L(),Ya.push(D),{play:ze,pause:De,audio:Aa,sonando:function(){return he&&de!=="tap"},estado:function(){
return de}}}return{instalar:b,prestar:_e,play:ze,pause:De,toggle:Qe,pintar:s,ponerCalidad:He,estado:function(){return de},sonando:function(){return he&&de!=="tap"},calidad:function(){return Ga},_audio:function(){return X},
_intento:function(){return je},_forma:function(){return Qa()[0]}}})();function K(f){return String(f||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var P=(function(){var f="mediaSession"in navigator?navigator.mediaSession:null,S="",me=null,r=0;function g(){if(!f)return;function re(I,X){
try{f.setActionHandler(I,X)}catch{}}re("play",function(){xe.play()}),re("pause",function(){xe.pause()}),re("stop",function(){xe.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(I){
re(I,null)})}function j(){var re=ge();return me&&(!re.title||me.at>Date.now()-3e4)&&(re={title:me.title||re.title,artist:me.artist||re.artist,art:me.art||re.art}),re}function B(){if(f){var re=j(),I=K(re.title)||e.station,
X=K(re.artist)||(re.title?e.station:e.tagline),he=re.art||e.logo,de=I+"|"+X+"|"+he,je=f.metadata,Ie=!!je&&je.title===I&&je.artist===X&&!!je.artwork&&je.artwork.length===6;if((de!==S||!Ie)&&typeof window.MediaMetadata=="f\
unction")try{f.metadata=new window.MediaMetadata({title:I,artist:X,album:e.station,artwork:[96,128,192,256,384,512].map(function(Me){return{src:he,sizes:Me+"x"+Me}})}),S=de}catch{}try{f.playbackState=xe.sonando()?"playin\
g":xe.estado()==="idle"?"none":"paused"}catch{}clearTimeout(r),xe.sonando()&&(r=setTimeout(ne,2e4))}}function ne(){!window.fetch||!xe.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(re){
return re.json()}).then(function(re){var I=re&&re.now_playing&&re.now_playing.song;I&&(me={title:I.title||I.text||"",artist:I.artist||"",art:I.art||"",at:Date.now()})}).catch(function(){}).then(B)}return{manejar:g,actualizar:B,
consultar:ne}})();!d&&!E&&xe.instalar(),window.__afRadio=xe;function se(){var f=navigator.userAgent;return/iPhone|iPad|iPod/i.test(f)?"ios":/Android/i.test(f)?"android":"desktop"}var Se='<svg viewBox="0 0 24 24" fill="no\
ne" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Le=(function(){
var f=0;function S(re){var I=String(re.title||re.name||"").trim();return re.type==="streamer"?/@/.test(I)||!I?"Programa en vivo":I:/^pr[eé]dicas programadas/i.test(I)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.
test(I)?"Adoración y ministración":/^alabanza y coros/i.test(I)?"Alabanza y coros":I}function me(re){return new Date(re).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g,
" ")}function r(re){var I=new Date(re),X=new Date,he=new Date(Date.now()+864e5);return I.toDateString()===X.toDateString()?"Hoy":I.toDateString()===he.toDateString()?"Mañana":I.toLocaleDateString("es-US",{weekday:"long"}).
replace(/^./,function(de){return de.toUpperCase()})}function g(re){var I=[];return re.slice().sort(function(X,he){return X.start_timestamp-he.start_timestamp}).forEach(function(X){var he=X.start_timestamp*1e3,de=Math.ceil(
X.end_timestamp/300)*3e5,je=S(X),Ie=I[I.length-1];if(Ie&&Ie.n===je&&he<=Ie.f+6e4){Ie.f=Math.max(Ie.f,de);return}I.push({n:je,a:he,f:de,vivo:X.type==="streamer"})}),I}function j(re){var I=document.getElementById("af-prog-\
lista"),X=Date.now(),he="";I&&(I.textContent="",g(re).filter(function(de){return de.f>X}).forEach(function(de){var je=de.a<=X+6e4,Ie=je?"Ahora":r(de.a);if(Ie!==he){var Me=document.createElement("li");Me.className="af-dia",
Me.textContent=Ie,I.appendChild(Me),he=Ie}var na=document.createElement("li"),ra=document.createElement("b"),fa=document.createElement("span");if(na.className="af-bloque"+(je?" on":"")+(de.vivo?" vivo":""),ra.textContent=
de.n,fa.textContent=(je?"Hasta las ":me(de.a)+" a ")+me(de.f),na.appendChild(ra),na.appendChild(fa),je){var Oa=document.createElement("i");Oa.style.width=Math.min(100,Math.max(3,(X-de.a)/(de.f-de.a)*100))+"%",na.appendChild(
Oa)}I.appendChild(na)}),I.children.length||B("Música cristiana las 24 horas."))}function B(re){var I=document.getElementById("af-prog-lista");if(I){I.textContent="";var X=document.createElement("li");X.className="af-dia",
X.textContent=re,I.appendChild(X)}}function ne(){ee("af-prog"),!(Date.now()-f<6e4)&&(f||B("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(re){return re.
ok?re.json():Promise.reject()}).then(function(re){f=Date.now(),j(re)}).catch(function(){f=0,B("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:ne}})(),Ne='<div id="af-prog" class="af-ove\
rlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol\
></div></div>',Ye=null;function Ke(){if(!(d||u||document.getElementById("af-hero"))){var f=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(l){W(),setInterval(function(){xe.pintar(),
P.actualizar()},1500);return}if(m){as({CFG:e,letras:lo("chico"),donde:f,limpiarTitulo:K,movil:o,radio:xe.prestar});return}f.insertAdjacentElement("afterbegin",v(we)),document.body.appendChild(v(Ne)),h&&document.getElementById(
"af-hero").appendChild(v('<a id="af-volver" href="/public/'+e.shortcode+'">Volver a la radio</a>')),document.body.appendChild(v($e)),document.body.appendChild(v(We)),document.body.appendChild(v(Ve)),document.body.appendChild(
v(Ee)),A||document.body.appendChild(v(pe)),fe.mount(document.getElementById("af-firetext")),F.mount(document.getElementById("af-viz-mount")),a||F.play();var S=se(),me=document.querySelector('.af-tab[data-tab="'+S+'"]'),r=document.
querySelector('.af-pane[data-pane="'+S+'"]');if(me&&me.classList.add("active"),r&&r.classList.add("active"),Ye=os({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:aa,sonando:function(){return xe.sonando()},
tocar:function(){xe.toggle()}}),be=ss({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escucha",quiere:function(){return xe.sonando()},suena:function(){return xe.estado()==="playing"},en:function(){return/\bAvivandoApp\b/.test(
navigator.userAgent)?"app":T?"web":"radio"}}),ie&&be.pase(ie),Te(),W(),le(),!A&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}
ye.open()}if(location.hash==="#escribenos"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Ye.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.
pathname+location.search)}catch{}Le.abrir()}if(!A&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}q||ee("af-inst")}}}function ge(){function f(r){var g=document.
querySelector(r);return g?(g.innerText||"").trim():""}var S=document.querySelector("img.album_art"),me=f(".now-playing-title");return me===C&&(me=""),{title:me,artist:f(".now-playing-artist"),art:S?S.src:""}}function Pe(){
var f=ge();document.getElementById("af-np-art").src=f.art||"",document.getElementById("af-np-title").textContent=f.title||"—",document.getElementById("af-np-artist").textContent=f.artist||""}function W(){P.manejar(),P.
actualizar(),xe.pintar()}function ee(f){var S=document.getElementById(f);S&&(f==="af-np"&&(Pe(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(Pe,1500)),S.classList.add("show"),document.body.style.
overflow="hidden")}function Be(f){var S=document.getElementById(f);S&&(S.classList.remove("show"),document.body.style.overflow="",f==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function J(){
window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),ee("af-inst")}function Te(){document.addEventListener("click",function(f){
var S=f.target.closest&&f.target.closest("a.album-art");if(S){f.preventDefault(),ee("af-np");return}if(f.target.closest&&f.target.closest("#af-cta-install")){if(f.preventDefault(),A){Y(e.radioUrl+"#instalar");return}J();
return}if(f.target.closest&&f.target.closest("#af-cta-share")){f.preventDefault(),Ce();return}if(f.target.closest&&f.target.closest("#af-cta-games")){if(f.preventDefault(),H(e.webGames))return;if(A){Y(e.radioUrl+"#juegos");
return}ye.open();return}if(f.target.closest&&f.target.closest("#af-cta-ministry")&&H(e.webMinistry)){f.preventDefault();return}if(f.target.closest&&f.target.closest("#af-games-x")){f.preventDefault(),ye.close(!0);return}
if(f.target.closest&&f.target.closest("#af-games-play")){f.preventDefault();var me=document.querySelector(".radio-control-play-button");me&&me.click(),setTimeout(ye.sync,250);return}if(f.target.closest&&f.target.closest(
"#af-prog-chip")){f.preventDefault(),Le.abrir();return}if(f.target.closest&&f.target.closest("#af-timer-chip")){f.preventDefault();var r=document.getElementById("af-timer-cancel");r&&(r.hidden=!Oe.end),ee("af-timer");return}
var g=f.target.closest&&f.target.closest(".af-opt");if(g){$(parseInt(g.getAttribute("data-min"),10));return}if(f.target.closest&&f.target.closest("#af-timer-cancel")){oe(!1);return}var j=f.target.getAttribute&&f.target.getAttribute(
"data-close");if(j){Be(j);return}if(f.target.classList&&f.target.classList.contains("af-overlay")){Be(f.target.id);return}var B=f.target.getAttribute&&f.target.getAttribute("data-tab");if(B){document.querySelectorAll(".a\
f-tab").forEach(function(re){re.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(re){re.classList.remove("active")}),f.target.classList.add("active");var ne=document.querySelector('.af-\
pane[data-pane="'+B+'"]');ne&&ne.classList.add("active")}}),document.addEventListener("keydown",function(f){f.key==="Escape"&&(Be("af-np"),Be("af-inst"),Be("af-timer"))})}var ye=(function(){var f=null,S=!1,me=0;function r(){
if(f){var B=qe(),ne=document.getElementById("af-games-play");ne&&(ne.classList.toggle("on",B),ne.setAttribute("aria-label",B?"Pausar la radio":"Seguir la radio"));var re=ge(),I=document.getElementById("af-games-np");I&&(I.
querySelector("span").textContent=B?"La radio sigue sonando":"La radio está en pausa",I.querySelector("b").textContent=re.title?re.title+(re.artist?" · "+re.artist:""):"")}}function g(){if(location.hostname!==e.officialHost){
location.href=e.radioUrl+"#juegos";return}if(f=f||document.getElementById("af-games"),!(!f||S)){var B=document.getElementById("af-games-frame");if(!B.firstChild){var ne=document.createElement("iframe");ne.src=e.gamesUrl,
ne.title="Juegos del ministerio",ne.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),ne.setAttribute("allowfullscreen",""),B.appendChild(ne)}f.hidden=!1,S=!0,document.documentElement.
classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}r(),clearInterval(me),me=setInterval(r,2e3)}}function j(B){if(!(!f||!S)&&(f.hidden=!0,S=!1,document.documentElement.classList.remove("af-games-o\
pen"),clearInterval(me),me=0,B))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){S&&j(!1)}),{open:g,close:j,sync:r}})(),Ue=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function Fe(){for(var f=document.querySelectorAll(".radio-control-select-stream"),S=0;S<f.length;S++)for(var me=document.createTreeWalker(
f[S],NodeFilter.SHOW_TEXT,null),r;r=me.nextNode();){var g=(r.nodeValue||"").trim();if(g){for(var j=0;j<Ue.length;j++)if(Ue[j][0].test(g)){g!==Ue[j][1]&&(r.nodeValue=Ue[j][1]);break}}}}var oa=0;function aa(f){var S=document.
getElementById("af-toast");S&&(S.textContent=f,S.classList.add("show"),clearTimeout(oa),oa=setTimeout(function(){S.classList.remove("show")},3400))}function ea(){var f=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&
navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){aa("Enlace copiado: "+f)},function(){aa("Comparte: "+f)}):aa("Comparte: "+f)}function Ce(){var f={title:e.station,text:"Escucha "+e.
station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(f).catch(function(S){(!S||S.name!=="AbortError")&&ea()});return}ea()}function i(){Ye&&Ye.poner();var f=document.querySelector(".public\
-page .card .card-body.buttons");if(f){document.getElementById("af-next")||(f.insertAdjacentElement("afterbegin",v('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),V="",N()),document.getElementById("af-\
timer-chip")||(f.appendChild(v('<button id="af-timer-chip" type="button">'+ae+"<span>Temporizador</span></button>")),n()),document.getElementById("af-prog-chip")||f.appendChild(v('<button id="af-prog-chip" type="button">'+
Se+"<span>Programación</span></button>"));var S=f.querySelector('a:not([href$=".pls"]) span');S&&S.textContent!=="Historial"&&(S.textContent="Historial")}}var V="";function N(){document.hidden||!window.fetch||fetch("/ap\
i/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(f){return f.json()}).then(function(f){Z.poner(f);var S=f&&!(f.live&&f.live.is_live)&&f.playing_next&&f.playing_next.song,me=document.getElementById("af-next");
if(me){var r=S?S.title?S.title+(S.artist?" · "+S.artist:""):S.text||"":"";r&&r!==V&&(me.querySelector("b").textContent=r,V=r),me.hidden=!r}}).catch(function(){})}var Z=(function(){var f="";function S(me){var r=me&&me.live&&
me.live.is_live,g=r&&me.now_playing&&me.now_playing.song||{},j=r&&!/@/.test(me.live.streamer_name||"")?K(me.live.streamer_name):"",B=r?K(g.title):"",ne=r?K(g.artist):"";(/^en vivo\b/i.test(B)||B===e.station)&&(B="");var re=r?
"v|"+j+"|"+B+"|"+ne:"";if(re!==f){f=re,document.documentElement.classList.toggle("af-envivo",!!r);var I=document.querySelector("#af-live b"),X=document.getElementById("af-envivo"),he=document.querySelector(".af-np-live b");
if(I&&(I.textContent=r?"EN VIVO AHORA":"AL AIRE · 24/7"),he&&(he.textContent=r?"EN VIVO AHORA":"AL AIRE"),X&&(X.textContent="",X.hidden=!r,r)){var de=document.createElement("b");de.textContent=B||"Estamos en vivo",X.appendChild(
de);var je=ne||j;if(je){var Ie=document.createElement("span");Ie.textContent="con "+je,X.appendChild(Ie)}}document.title=r?"● En vivo: "+(B||j||ne||e.station):e.title}}return{poner:S}})();(function(){if(d||E||!window.fetch)
return;var f=Date.now(),S=!1;function me(){return!xe.sonando()&&!(Ye&&Ye.ocupado())&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function r(){S&&me()&&!document.
hidden&&(S=!1,location.reload())}function g(j){if(!document.hidden){if(S){r();return}Date.now()-f<j||(f=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(B){return B.ok?B.text():""}).then(
function(B){var ne=/__afVersion\s*=\s*["']([^"']+)["']/.exec(B);ne&&ne[1]!==window.__afVersion&&(S=!0,r())}).catch(function(){}))}}document.addEventListener("visibilitychange",function(){g(20*6e4)}),window.addEventListener(
"pageshow",function(j){g(j.persisted?6e4:20*6e4)}),window.__afMirarVersion=g})();var Oe={end:0,iv:0};function qe(){return xe.sonando()}function Je(){for(var f=document.querySelectorAll("audio"),S=0;S<f.length;S++){var me=f[S];
if(me.getAttribute("src")){var r=!me.paused;try{me.pause()}catch{}me.removeAttribute("src");try{me.load()}catch{}r&&!xe.sonando()&&xe.play()}}}function da(){xe.sonando()&&xe.pause()}function ta(f){return(f<10?"0":"")+f}function x(f){
return f<60?f+" min":Math.floor(f/60)+" h"+(f%60?" "+f%60:"")}function n(){var f=document.getElementById("af-timer-chip");if(f){var S=f.querySelector("span"),me=Oe.end-Date.now();if(!Oe.end||me<=0){S.textContent="Tempori\
zador",f.classList.remove("on"),f.setAttribute("aria-label","Temporizador para apagar la radio");return}var r=Math.floor(me/6e4),g=Math.floor(me%6e4/1e3);S.textContent="Se apaga en "+r+":"+ta(g),f.classList.add("on"),f.setAttribute(
"aria-label","La radio se apaga en "+(r+1)+" minutos. Toca para cambiarlo")}}function M(){if(Oe.end&&Date.now()>=Oe.end){oe(!0),da(),aa("La radio se apagó. ¡Que descanses!");return}n()}function $(f){f&&(Oe.end=Date.now()+
f*6e4,clearInterval(Oe.iv),Oe.iv=setInterval(M,1e3),n(),Be("af-timer"),aa("La radio se apagará en "+x(f)+"."))}function oe(f){Oe.end=0,clearInterval(Oe.iv),Oe.iv=0,n(),f||(Be("af-timer"),aa("Temporizador quitado."))}function le(){
Fe(),i();var f=!1,S=new MutationObserver(function(){f||(f=!0,setTimeout(function(){f=!1,Fe(),i(),Je(),xe.pintar(),P.actualizar()},60))});S.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,
characterData:!0}),setInterval(N,3e4),window.addEventListener("pageshow",M),window.addEventListener("focus",M)}document.addEventListener("visibilitychange",function(){d||E||(document.hidden?(fe.pause(),F.pause()):(fe.play(),
a||F.play(),N(),M()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ke):Ke()})();})();