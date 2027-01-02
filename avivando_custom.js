/* AVIVANDO EL FUEGO · Radio · v40 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var gi=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function yi(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let o of gi)a.save(),a.translate(
o.x,o.y),a.scale(o.e,o.e),a.fill(new Path2D(o.d)),a.restore();return e}function so(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+gi.map(o=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+o.x+" "+o.y+") scale("+o.e+')" d="'+o.d+'"/>').join("")+"</svg>"}var Ot="Programado desde la Cabina",lo=Ot+" (sin terminar)",Ft="10_Programas",ks={programa:Ft+"/Grabados",jingle:Ft+"/Jingles"},Cn=1572864,gt=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],wi=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],qs=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],Ei=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,Ai=e=>`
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
  </div></div>`,Ct=e=>String(e).padStart(2,"0"),lt=e=>Array.isArray(e)?e:e&&e.rows||[],co=e=>new Promise(a=>setTimeout(a,e)),Wt=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",Jt=(e,a)=>(e%12||12)+":"+Ct(a)+(e<12?" a. m.":" p. m."),Yt=e=>Jt(Math.floor(e/100),e%100),kt=e=>Math.floor(e/100)*60+e%100,jn=e=>Math.floor(e/60)*100+e%60,Pt=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",Gt=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+Ct(e%60)),ft=e=>e.replace(/\.?$/,"."),ot=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var js=(e,a,o)=>e+"-"+Ct(a)+"-"+Ct(o),Qt=e=>{let[a,o,w]=e.split("-").map(Number);return new Date(Date.UTC(a,o-1,w))},At=(e,a)=>{let o=Qt(e);return o.setUTCDate(o.getUTCDate()+a),js(o.getUTCFullYear(),o.getUTCMonth()+1,o.
getUTCDate())},_t=e=>(Qt(e).getUTCDay()+6)%7+1,kn=(e,a)=>e===a?"hoy":e===At(a,1)?"mañana":"el "+gt[_t(e)-1]+" "+qn(e,a),qn=(e,a)=>{let[o,w,d]=e.split("-").map(Number);return d+" de "+wi[w-1]+(a&&Math.abs(Qt(a)-Qt(e))>26e9?
" de "+o:"")};function et(e,a=new Date){let o={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
w=>{o[w.type]=w.value})}catch{return et("",a)}return{d:o.year+"-"+o.month+"-"+o.day,m:Number(o.hour)%24*60+Number(o.minute)}}var un=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function fo(e){let a=un.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+wi[Number(a[2])-1]+", "+Jt(Number(a[4]),Number(a[5])):""}function Si(e,a){let o=kt(e.start_time),w=a.m<o?a.d:At(a.d,1);e.start_date&&e.start_date>w&&(w=e.start_date);for(let d=0;d<
8;d++,w=At(w,1)){if(e.end_date&&w>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(_t(w)))return{d:w,m:o}}return null}var mt=e=>!!e.start_date&&e.start_date===e.end_date;function Ht(e,a){let o=Yt(
e.start_time),w=(e.days||[]).map(Number).sort();if(mt(e)){let d=kn(e.start_date,a).replace(/^el /,"");return d.charAt(0).toUpperCase()+d.slice(1)+", "+o}return(!w.length||w.length===7?"Cada día":w.join("")==="12345"?"De\
 lunes a viernes":"Cada "+ot(w.map(d=>gt[d-1])))+", "+o}var jt=e=>Math.round(Qt(e)/864e5),Ti=e=>new Date(e*864e5).toISOString().slice(0,10),Ln=e=>(e+3)%7+1,dn=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],Lt=(e,a)=>(!e.
start_date||a>=jt(e.start_date))&&(!e.end_date||a<=jt(e.end_date))&&dn(e).includes(Ln(a));function $t(e,a,o,w,d){let M=kt(e.start_time),y=kt(o.start_time),u=Math.max(1,a/60-2),m=Math.max(1,w/60-2),f=jt(d.d),l=new Set;for(let h=f-
1;h<f+400;h++)if(Lt(e,h))for(let N=-1;N<2;N++){let G=N*1440+y-M;(G>=0?G<u:-G<m)&&Lt(o,h+N)&&((h-f)*1440+M>d.m||(h+N-f)*1440+y>d.m)&&l.add(h)}return[...l]}function uo(e,a,o,w){if(!a.length)return[e];if(mt(e))return[];if(!mt(
o)){let M=a.map(Ln),y=dn(e).filter(u=>!M.includes(u));return y.length?[{...e,days:y}]:[]}let d=[e];for(let M of a){let y=d.pop(),u=Ti(M);if(d.push({...y,end_date:At(u,-1)}),y.end_date&&y.end_date<=u)break;d.push({...y,id:void 0,
start_date:At(u,1)})}return d=d.filter(M=>Si(M,w)),d.length&&(d[0].id=e.id),d}function Mi(e){let{$:a,I:o,O:w,recordar:d}=e,M="/api/station/"+e.CFG.shortcode+"/",y=(r,C)=>{r.textContent!==C&&(r.textContent=C)},u=(r,C,I)=>{
let X=document.createElement(r);return C&&(X.className=C),I!=null&&(X.textContent=I),r==="button"&&(X.type="button"),X},m="nada",f=[],l=[],h="",N="",G="",E=null,q=null,S=0,fe=40;async function ne(){let r=await fetch("/pr\
ofile",{credentials:"same-origin"}),C=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await r.text());if(!C)throw Object.assign(new Error("sesión"),{cerrada:!0});return G=C[1]}async function U(r,C={},I){let X={Accept:"applicati\
on/json"},ve=!!C.method,Ue=C.cuerpo;C.json&&(X["Content-Type"]="application/json",Ue=JSON.stringify(C.json)),ve&&(X["X-API-CSRF"]=G||await ne());let se=await fetch(M+r,{method:C.method||"GET",headers:X,body:Ue,cache:"no-\
store"});if(se.status===401||se.status===403){if(ve&&!I)return G="",U(r,C,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!se.ok){let Ne=await se.json().catch(()=>null);throw Object.assign(new Error(Ne&&(Ne.
formatted_message||Ne.message)||String(se.status)),{estado:se.status})}return C.crudo?se:se.status===204?null:se.json().catch(()=>null)}async function W(r,C,I,X){let ve=Math.max(1,Math.ceil(r.size/Cn)),Ue="cabina-"+Date.
now().toString(36)+"-"+r.size,se=1,Ne=0,Ve=0;for(;se<=ve;){let ma=r.slice((se-1)*Cn,Math.min(r.size,se*Cn)),ta=new FormData,ra={currentDirectory:C,flowChunkNumber:se,flowChunkSize:Cn,flowCurrentChunkSize:ma.size,flowTotalSize:r.
size,flowTotalChunks:ve,flowIdentifier:Ue,flowFilename:I,flowRelativePath:I};Object.keys(ra).forEach(He=>ta.append(He,ra[He])),ta.append("file_data",ma,I);try{let He=await U("files/upload",{method:"POST",cuerpo:ta,crudo:!0});
if(se===ve){if(He.status===204){if(++Ve>2)throw Object.assign(new Error("faltan partes"),{fijo:!0});se=1;continue}let fa=await He.json().catch(()=>null);if(!fa||fa.success===!1)throw Object.assign(new Error(fa&&fa.message||
"la radio no lo aceptó"),{fijo:!0})}X(se++/ve),Ne=0}catch(He){if(He.cerrada||He.fijo||navigator.onLine!==!1&&++Ne>5)throw He;if(navigator.onLine===!1){X((se-1)/ve,"Sin internet: sigo en cuanto vuelva…");let fa=Date.now();
for(;navigator.onLine===!1;){if(Date.now()-fa>9e5)throw He;await co(1e3)}}else await co(1200*Ne)}}}let le=async(r,C)=>lt(await U("files/list?currentDirectory="+encodeURIComponent(r)+"&flushCache=true&sort=timestamp&sortO\
rder=desc&per_page=50")).find(I=>String(I.path).split("/").pop()===C&&I.media&&I.media.id);async function B({blob:r,tipo:C,titulo:I,artista:X,creada:ve,ext:Ue,segundos:se,alir:Ne}){let Ve=new Date(ve),ma=""+Ve.getFullYear()+
Ct(Ve.getMonth()+1)+Ct(Ve.getDate())+"-"+Ct(Ve.getHours())+Ct(Ve.getMinutes())+Ct(Ve.getSeconds())+"_"+Wt(I)+"."+Ue,ta=ks[C];await W(r,ta,ma,Ne),Ne(1,"Comprobando que llegó entera…");let ra=null;for(let He=0;He<7&&!ra;He++)
He&&await co(900*He),ra=await le(ta,ma).catch(fa=>{if(fa.cerrada)throw fa;return null});if(!ra)throw new Error("no aparece en la radio");if(ra.size&&Math.abs(ra.size-r.size)>4096&&Math.abs((ra.media.length||0)-se)>3)throw new Error(
"llegó incompleta");return ra.media.title!==I&&await U("file/"+ra.media.id,{method:"PUT",json:X?{title:I,artist:X}:{title:I}}).catch(()=>{}),m="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(C==="jing\
le"?"el jingle":"la grabación")+" «"+I+"»",{t:I,s:Math.round(se)}),{id:ra.media.id,t:I,s:se,tipo:C,listas:[]}}let v=r=>r.description===Ot,k=(r,C)=>!r.end_date||r.end_date>=C,P=()=>et(e.zona()).d,_=r=>(w.emisiones||[]).
find(C=>r>C.en-24e4&&r<Math.max(C.en+24e4,C.fin||0));function re(r,C){let I=[],X=new Map,ve=se=>!se||!se.title||un.test(se.title),Ue=(se,Ne)=>{let Ve=ve(se)&&Ne&&_(Ne);return ve(se)?Ve&&Ve.t?Ve.t+(Ne-Ve.en>24e4?" (sigue)":
""):"":se.title};return lt(C).forEach(se=>{let Ne=se.recording,Ve=Date.parse(se.timestampStart),ma=se.timestampEnd?Date.parse(se.timestampEnd):0,ta=ma?(ma-Ve)/1e3:0;if(!Ne){(!ma||Date.now()-ma<6e5)&&I.push({k:"b"+se.id,tipo:"\
vivo",t:ma?"Tu programa de hace un momento":"En vivo ahora",en:Ve,s:ta,espera:ma?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let ra=M+"streamer/"+se.streamer.id+"/\
broadcast/"+se.id;X.set(Ne.path.split("/").pop(),I.push({k:"b"+se.id,tipo:"vivo",en:Ve,s:ta,b:se.id,dj:se.streamer.id,peso:Ne.size,listas:[],t:Ue(null,Ve),toca:ra+"/download",ruta:Ne.path})-1)}),lt(r).forEach(se=>{let Ne=String(
se.path||""),Ve=Ne.split("/");if(Ve[0].toLowerCase()!==Ft.toLowerCase())return;let ma=Ve[Ve.length-1],ta=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(ma),ra=/^jingles$/i.test(Ve[1])?"jingle":/^en_vivo$/i.test(Ve[1])?"vivo":
"programa",He=X.get(ma),fa=He==null?null:I[He],Ma=fa||{k:"m"+se.id,tipo:ra,en:ta?new Date(+ta[1],ta[2]-1,+ta[3],+ta[4],+ta[5]).getTime():(se.uploaded_at||se.mtime||0)*1e3};fa||I.push(Ma),Object.assign(Ma,{id:se.id,s:se.length||
Ma.s||0,ruta:Ne,a:se.artist||"",crudo:Ma.tipo==="vivo"&&ve(se),t:Ue(se,Ma.en)||Ma.t,toca:M+"file/"+se.id+"/play",listas:(se.playlists||[]).filter(ka=>!ka.folder).map(ka=>ka.id),deCarpeta:(se.playlists||[]).filter(ka=>ka.
folder).map(ka=>ka.id)})}),I.forEach(se=>{let Ne=et(e.zona(),new Date(se.en));se.dia=Ne.d,se.min=Ne.m,se.t||(se.t=se.tipo==="vivo"?"En vivo del "+qn(Ne.d,P()):"Grabación del "+qn(Ne.d,P()),se.sinNombre=!0)}),I.sort((se,Ne)=>Ne.
en-se.en)}async function K(){for(let r of f.slice()){let C=r.id&&r.crudo&&_(r.en);if(!(!C||!C.t)){r.crudo=!1;try{await U("file/"+r.id,{method:"PUT",json:{title:r.t,artist:C.h||e.CFG.station}}),C.ok=1,d()}catch{}}}}let ge=r=>l.
filter(C=>C.is_enabled&&v(C)&&(r.listas||[]).includes(C.id)),Je=()=>l.find(r=>r.is_enabled&&r.is_jingle&&/separador|jingle/i.test(r.name))||l.find(r=>r.is_enabled&&r.is_jingle);async function na(r){if(m==="cargando")return q;
let C=m;return m="cargando",(!r||C!=="lista")&&Pe(),q=(async()=>{try{let[I,X,ve]=await Promise.all([U("files?searchPhrase="+Ft),U("streamers/broadcasts?per_page=200"),U("playlists")]);l=lt(ve),f=re(I,X),m="lista",we(),K()}catch(I){
m=r&&C==="lista"&&!I.cerrada?"lista":I.cerrada?"cerrada":"error"}Pe()})(),q}function Be(r){let C=et(e.zona()),I=[];return ge(r).forEach(X=>(X.schedule_items||[]).filter(ve=>k(ve,C.d)).forEach(ve=>{let Ue=Ht(ve,C.d),se=!mt(
ve)&&I.find(Ne=>Ne.l===X&&Ne.t===Ue);se?se.xs.push(ve):I.push({l:X,t:Ue,xs:[ve],no:""})})),I.forEach(X=>{let ve=X.xs[0],Ue=[],se=Math.max(...X.xs.map(Ne=>Ne.start_date?jt(Ne.start_date):0));if(!mt(ve))for(let Ne=jt(C.d)+
(C.m>=kt(ve.start_time)?1:0);Ne<se&&Ue.length<3;Ne++)dn(ve).includes(Ln(Ne))&&!X.xs.some(Ve=>Lt(Ve,Ne))&&Ue.push(kn(Ti(Ne),C.d));Ue.length&&(X.no=", menos "+ot(Ue))}),I}function we(){if(de)return;let r=At(P(),-1);l.filter(
C=>C.description===lo||v(C)&&(C.num_songs===0||Array.isArray(C.schedule_items)&&C.schedule_items.every(I=>I.end_date&&I.end_date<r))).forEach(C=>{l=l.filter(I=>I!==C),U("playlist/"+C.id,{method:"DELETE"}).catch(()=>{})})}
let de=0,Re=(r,C)=>({name:r,description:lo,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:["interru\
pt","single_track"],schedule_items:C}),Y=r=>r.map(({id:C,start_time:I,end_time:X,start_date:ve,end_date:Ue,days:se})=>({...C?{id:C}:{},start_time:I,end_time:X,start_date:ve||null,end_date:Ue||null,days:(se||[]).map(Number),
loop_once:!1}));async function be(r,C){de++;try{if(!r.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y vuelve a intentar.");if(r.sinNombre||r.crudo){let se=_(r.en);await U("file/"+r.id,{method:"\
PUT",json:{title:r.t,artist:r.a&&!un.test(r.a)?r.a:se&&se.h||e.CFG.station}}),r.sinNombre=r.crudo=!1}let I=ge(r)[0],X=et(e.zona());if(I){let se=await U("playlist/"+I.id),Ne=(se.schedule_items||[]).flatMap(Ve=>uo(Ve,$t(Ve,
r.s,C,r.s,X),C,X)).concat([C]);await U("playlist/"+I.id,{method:"PUT",json:{schedule_items:Y(Ne),backend_options:["interrupt","single_track"],is_enabled:!0}}),await Fe(I.id,Ne.length);return}let ve=await U("playlists",{method:"\
POST",json:Re(r.t,Y([C]))}),Ue=ve&&(ve.id||ve.data&&ve.data.id);if(!Ue){let se=lt(await U("playlists")).filter(Ne=>Ne.description===lo&&Ne.name===r.t&&!Number(Ne.num_songs)).pop();Ue=se&&se.id}if(!Ue)throw new Error("La \
radio no creó el horario.");try{await Fe(Ue,1),await U("file/"+r.id,{method:"PUT",json:{playlists:r.listas.concat([Ue])}}),await U("playlist/"+Ue,{method:"PUT",json:{is_enabled:!0,description:Ot}});let se=await Fe(Ue,1);
if(!se.is_enabled||!Number(se.num_songs))throw new Error("La radio no guardó el horario.")}catch(se){throw await U("playlist/"+Ue,{method:"DELETE"}).catch(()=>{}),se}}finally{de--}}async function Fe(r,C){let I=await U("\
playlist/"+r);if((I.schedule_items||[]).length<C)throw new Error("La radio no guardó la hora.");return I}async function ae(r,C){de++;try{let I=await U("playlist/"+r.id),X=C(I.schedule_items||[]);X.length?await U("playli\
st/"+r.id,{method:"PUT",json:{schedule_items:Y(X)}}):await U("playlist/"+r.id,{method:"DELETE"})}catch(I){if(I.estado!==404)throw I}finally{de--}}async function oe(r,C){let I=Je()||await U("playlists").then(ve=>(l=lt(ve),
Je()));if(!I)throw new Error("No encuentro la lista de separadores.");let X=(r.listas||[]).filter(ve=>ve!==I.id);C&&X.push(I.id),await U("file/"+r.id,{method:"PUT",json:{playlists:X}}),r.listas=X}let ye=null,Ge="semana",
Ie=[6],ce=!1,Le=null;function V(r){ye=r;let C=et(e.zona());Le=null,ce=!1,Ge="semana",Ie=[_t(C.d)],a("ponle-f").min=C.d,a("ponle-f").value=At(C.d,1),a("ponle-h").value||(a("ponle-h").value="19:00"),a("ponle-nl").hidden=!r.
sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=r.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(J),Q(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus({preventScroll:!0})}function J(){
a("ponle").hidden||(a("ponle").hidden=!0,ye=null,e.tapar(!1),e.atras.cerrar(J))}function Qe(){let[r,C]=(a("ponle-h").value||"").split(":").map(Number),I=a("ponle-f").value;if(isNaN(r)||isNaN(C))return{falta:"Elige la hor\
a."};if(Ge==="vez"&&!I)return{falta:"Elige el día."};if(Ge==="semana"&&!Ie.length)return{falta:"Elige al menos un día de la semana."};let X=et(e.zona()),ve=r*60+C,Ue=Math.min(1435,Math.max(5,Math.ceil((ye.s/60+1)/5)*5)),
se={start_time:jn(ve),end_time:jn((ve+Ue)%1440),start_date:null,end_date:null,days:Ge==="semana"?Ie.slice().sort():[]};if(Ge==="vez"){if(I<X.d||I===X.d&&ve<=X.m)return{falta:"Esa hora ya pasó. Elige otra."};se.start_date=
se.end_date=I}else(X.m-ve+1440)%1440<=Ue&&(se.start_date=X.m>=ve?At(X.d,1):X.d);return{x:se}}function Q(){if(!ye)return;let r=P(),C=a("ponle-ya"),I=Be(ye);y(a("ponle-n"),"«"+ye.t+"» · "+Pt(ye.s)),C.textContent="",C.hidden=
!I.length,I.forEach(ta=>{let ra=u("li"),He=u("button","cb-redondo"),fa=ta.xs.map(Ma=>Ma.id);He.innerHTML=o.quitar,He.setAttribute("aria-label","Quitar "+ta.t),He.disabled=ce,He.onclick=()=>Ze(async()=>(await ae(ta.l,Ma=>Ma.
filter(ka=>!fa.includes(ka.id))),e.hizo("quito","Quitó una hora de «"+ye.t+"»: "+ta.t,{t:ye.t}),"Listo: ya no sale a esa hora.")),ra.append(u("span","",ta.t+ta.no),He),C.appendChild(ra)}),a("ponle").querySelectorAll("\
[data-cada]").forEach(ta=>ta.setAttribute("aria-pressed",String(ta.dataset.cada===Ge))),a("ponle-fl").hidden=Ge!=="vez",a("ponle-d").hidden=Ge!=="semana",a("ponle-d").querySelectorAll("button").forEach(ta=>ta.setAttribute(
"aria-pressed",String(Ie.includes(Number(ta.dataset.d)))));let X=Qe(),ve=a("ponle-dice"),Ue=a("ponle-si");if(Ue.disabled=ce||!!X.falta,y(Ue,ce?"Guardando…":Le?X.x&&mt(X.x)&&!mt(Le[0].y[0])?"Cambiar ese día":"Cambiarlo\
 por este":I.length?"Agregar esta hora":"Programar"),ce)return;if(Le){y(ve,he(X.x)),ve.dataset.tono="ojo";return}if(ve.dataset.tono=X.falta?"ojo":"",X.falta){y(ve,X.falta);return}let se=et(e.zona()),Ne=Si(X.x,se),Ve=new Date().
getTimezoneOffset()!==$e()?", hora de la radio":"",ma=Ge==="vez"?kn(X.x.start_date,se.d):Ge==="dia"?"todos los días":X.x.days.join("")==="12345"?"de lunes a viernes":"cada "+ot(X.x.days.map(ta=>gt[ta-1]));y(ve,ft("Sale "+
ma+" a las "+Yt(X.x.start_time)+Ve)+(Ge!=="vez"&&Ne?" La próxima: "+kn(Ne.d,se.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function Ae(r,C){let I=et(e.zona()),X=[];for(let ve of l){if(!ve.is_enabled||
!v(ve)||(r.listas||[]).includes(ve.id))continue;let Ue=(f.find(Ne=>(Ne.listas||[]).includes(ve.id))||{}).s||Number(ve.total_length)||3600,se=(ve.schedule_items||[]).filter(Ne=>k(Ne,I.d)&&$t(Ne,Ue,C,r.s,I).length);se.length&&
X.push({l:ve,s:Ue,y:se})}return X}function he(r){let C=et(e.zona()),I=Ve=>Ve.replace(/^./,ma=>ma.toLowerCase()),X="«"+Le[0].l.name+"»",{s:ve,y:Ue}=Le[0];if(Le.length>1)return"A esa hora ya salen "+ot(Le.map(Ve=>"«"+Ve.
l.name+"»"))+". Si lo cambias, "+(mt(r)?"ese día sale este en su lugar.":"este ocupa su lugar.");if(mt(Ue[0]))return X+" ya está para "+ft(I(Ht(Ue[0],C.d)))+" Si lo cambias, no sale.";if(mt(r))return"A esa hora ya sal\
e "+X+". Si lo cambias, ese día sale este y después "+X+" sigue como siempre.";let se=[...new Set(Ue.flatMap(Ve=>$t(Ve,ve,r,ye.s,C).map(Ln)))].sort(),Ne=Le[0].l.schedule_items.some(Ve=>k(Ve,C.d)&&uo(Ve,$t(Ve,ve,r,ye.s,
C),r,C).length);return"A esa hora ya sale "+X+", "+ft(I(Ht(Ue[0],C.d)))+" Si lo cambias, "+(Ne?"ya no sale a esa hora"+(se.length>6?"":" los "+ot(se.map(Ve=>gt[Ve-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function $e(){
let r=new Date,C=et(e.zona(),r),I=Qt(C.d).getTime()+C.m*6e4;return Math.round((Math.floor(r/6e4)*6e4-I)/6e4)}async function Ze(r){ce=!0,Q();let C="",I=!1;try{C=await r()}catch(ve){I=!0,ve.cerrada?(Te(),C="Entra al panel \
de la radio y vuelve a intentar."):C=/^(La radio|No encuentro)/.test(ve.message)?ve.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let X=ye&&ye.k;return await na(!0),ce=!1,Le=null,X&&(ye=
f.find(ve=>ve.k===X)||ye),Q(),ye&&(y(a("ponle-dice"),C),a("ponle-dice").dataset.tono=I?"mal":"bien"),!I}function da(){let r=Qe();if(r.falta||!ye)return;let C=ye,I=r.x,X=et(e.zona()),ve=ge(C).flatMap(Ve=>Ve.schedule_items||
[]).filter(Ve=>k(Ve,X.d)&&$t(Ve,C.s,I,C.s,X).length),Ue=ve.length>0&&(mt(I)||dn(I).every(Ve=>ve.some(ma=>!mt(ma)&&dn(ma).includes(Ve))));if(!Le){let Ve=Ae(C,I);if(Ve.length){Le=Ve,Q();return}if(Ue){y(a("ponle-dice"),"Est\
e programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let se=Le||[],Ne=a("ponle-nn").value.trim();C.sinNombre&&Ne&&(C.t=Ne),Ze(async()=>{Ue||await be(C,I);for(let{l:Ve,s:ma}of se)await ae(Ve,ta=>ta.
flatMap(ra=>uo(ra,$t(ra,ma,I,C.s,X),I,X)));return e.hizo("programo","Programó «"+C.t+"»: "+Ht(I,P()),{t:C.t}),ft("Listo. "+Ht(I,P()))}).then(Ve=>{Ve&&(J(),xe(ft("«"+C.t+"» quedó programado: "+Ht(I,P()).replace(/^./,
ma=>ma.toLowerCase()))))})}gt.forEach((r,C)=>{let I=u("button","",r.slice(0,2).replace(/^./,X=>X.toUpperCase()));I.dataset.d=C+1,I.setAttribute("aria-label",r),I.onclick=()=>{Ie=Ie.includes(C+1)?Ie.filter(X=>X!==C+1):Ie.
concat([C+1]),Le=null,Q()},a("ponle-d").appendChild(I)}),a("ponle").querySelectorAll("[data-cada]").forEach(r=>{r.onclick=()=>{Ge=r.dataset.cada,Le=null,Q()}}),["ponle-f","ponle-h"].forEach(r=>{a(r).oninput=a(r).onchange=
()=>{Le=null,Q()}}),a("ponle-no").onclick=J,a("ponle-si").onclick=da,a("ponle").addEventListener("click",r=>{r.target.id==="cb-ponle"&&J()});let ca=()=>e.oir().parar(),la=r=>{let C=e.oir().va();return C&&C.k===r.k?C:null},
Se=r=>e.oir().tocar({k:r.k,t:r.t,a:r.a&&!un.test(r.a)?r.a:r.tipo==="vivo"?"En vivo":"",u:r.toca,s:r.s,sigue:!0,falla:()=>U("playlists").then(()=>xe("No se pudo oír «"+r.t+"». Intenta otra vez.",!0),C=>{C.cerrada?(m="c\
errada",Pe(),a("mis").hidden&&Te()):xe("No se pudo oír «"+r.t+"». Revisa el internet.",!0)})}),i="";function R(){let r=e.oir().va(),C=r?r.k+"|"+r.pausa:"";C!==i&&(i=C,a("mis").hidden||Pe())}let O=!1,Z=()=>{if(a("mis").
hidden)return;let r=e.oir().va(),C=r&&a("mis-l").querySelector(".cb-mi-oye");if(!C)return;let I=r.dura||1;O||(C.querySelector("input").value=Math.round(r.en/I*1e3)),y(C.querySelector("small"),Gt(r.en)+" de "+Gt(I))};setInterval(
Z,250);function xe(r,C){E={t:r,mal:C},clearTimeout(S),S=setTimeout(()=>{E=null,Pe()},9e3),Pe(),a("mis").hidden&&e.contarle(r,!C)}function Te(){e.hoja("Entra al panel de la radio","<p>Tu sesión del panel está cerrada en e\
ste navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noopener"),e.cerrarHoja()},"fuerte"]])}function oa(r){
r&&(N=r,h=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(ya),a("mis-x").focus({preventScroll:!0})),fe=40,e.grabadora().refrescar(),na(m==="lista"&&!r),r&&m!=="lista"&&(a("mis-l").scrollTop=0)}function ya(){
a("mis").hidden||(a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(ya))}let ua=(r,C,I)=>{let X=u("button",I||"cb-suave",r);return X.onclick=C,X},D=r=>[r.sinNombre?"":r.tipo==="vivo"?"En vivo":r.tipo==="jingle"?"Jingle":"Gra\
bado",(r.dia===P()?"hoy, ":r.sinNombre?gt[_t(r.dia)-1]+", ":gt[_t(r.dia)-1]+" "+qn(r.dia,P())+", ")+Jt(Math.floor(r.min/60),r.min%60),r.s?Pt(r.s):""].filter(Boolean).join(" · "),n=(()=>{try{return!!navigator.share&&!!navigator.
canShare&&navigator.canShare({files:[new File(["x"],"x.mp3",{type:"audio/mpeg"})]})}catch{return!1}})(),T={mp3:"audio/mpeg",m4a:"audio/mp4",mp4:"audio/mp4",aac:"audio/aac",ogg:"audio/ogg",opus:"audio/ogg",flac:"audio/fla\
c",wav:"audio/wav",webm:"audio/webm"},H=r=>(r.ruta.split(".").pop()||"mp3").toLowerCase(),te=r=>r.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+H(r),F=null,p=r=>!F||F.k!==r.k?"Compartir":F.f?"Enviar":"Trayéndolo… "+Math.
round(F.n*100)+" %";function A(r){let C=[...a("mis-l").children].find(X=>X.dataset.k===r.k),I=C&&C.querySelector("[data-manda]");I&&(y(I,p(r)),I.disabled=!!F&&F.k===r.k&&!F.f,I.classList.toggle("cb-fuerte",!!F&&F.k===r.k&&
!!F.f),I.classList.toggle("cb-suave",!(F&&F.k===r.k&&F.f)))}async function ue(r){if(F&&F.k===r.k){F.f&&pe(r);return}let C=F={k:r.k,n:0,f:null};A(r);try{let X=await fetch(r.toca,{credentials:"same-origin"});if(!X.ok)throw new Error(
X.status);let ve=Number(X.headers.get("content-length"))||0,Ue=[],se=0;if(X.body){let Ne=X.body.getReader();for(;;){let{done:Ve,value:ma}=await Ne.read();if(Ve)break;if(F!==C){Ne.cancel().catch(()=>{});return}Ue.push(ma),
se+=ma.length,C.n=ve?Math.min(.99,se/ve):0,A(r)}}else Ue.push(await X.blob());if(F!==C)return;C.f=new File(Ue,te(r),{type:T[H(r)]||"audio/mpeg"})}catch{F===C&&(F=null),A(r),xe("No se pudo traer «"+r.t+"». Revisa el inte\
rnet.",!0);return}let I=navigator.userActivation;I&&I.isActive?pe(r):(A(r),xe("Ya está listo. Toca «Enviar» y elige a quién."))}async function pe(r){let C=F.f;try{if(!navigator.canShare({files:[C]}))throw new Error("\
no");await navigator.share({files:[C],title:r.t}),e.hizo("comparte","Compartió «"+r.t+"»",{t:r.t})}catch(I){if(I&&I.name==="AbortError"){F=null,A(r);return}if(I&&I.name==="InvalidStateError")return;if(I&&I.name==="Not\
AllowedError"&&!F.otra){F.otra=!0,A(r),xe("Ya está listo. Toca «Enviar» y elige a quién.");return}let X=u("a");X.href=URL.createObjectURL(C),X.download=C.name,document.body.append(X),X.click(),X.remove(),setTimeout(()=>URL.
revokeObjectURL(X.href),6e4),xe("Este equipo no deja enviar un archivo tan grande desde aquí. Se descargó: envíalo desde tus archivos.")}F=null,A(r)}function Me(r){let C=u("li"),I=u("div","cb-mi"),X=la(r),ve=u("button",
"cb-mi-t");if(C.dataset.k=r.k,C.dataset.tipo=r.tipo,ve.append(u("b","",r.t),u("small","",D(r))),r.espera)return C.classList.add("cb-espera"),ve.append(u("small","",r.espera)),ve.disabled=!0,I.append(ve),C.append(I),C;let Ue=u(
"button","cb-redondo cb-oir"),se=u("button","cb-redondo cb-mi-m"),Ne=N===r.k,Ve=()=>{N=Ne?"":r.k,Pe()};if(Ue.innerHTML=X&&!X.pausa?o.pausa:o.play,Ue.setAttribute("aria-label",(X&&!X.pausa?"Pausar «":"Oír «")+r.t+"»"),
Ue.onclick=()=>Se(r),ve.setAttribute("aria-expanded",String(Ne)),ve.onclick=Ve,se.innerHTML=o.puntos,se.setAttribute("aria-label","Más opciones de «"+r.t+"»"),se.setAttribute("aria-expanded",String(Ne)),se.onclick=Ve,
I.append(Ue,ve,se),C.append(I),X){let ta=u("div","cb-mi-oye"),ra=u("input");ra.type="range",ra.min=0,ra.max=1e3,ra.value=0,ra.setAttribute("aria-label","Por dónde va"),ra.oninput=()=>{O=!0},ra.onchange=()=>{O=!1;let He=la(
r);He&&e.oir().ir(ra.value/1e3*He.dura)},ta.append(ra,u("small","","0:00")),C.append(ta)}let ma=u("div","cb-mi-f");if(r.tipo==="jingle"){let ta=Je(),ra=!!ta&&(r.listas.includes(ta.id)||(r.deCarpeta||[]).includes(ta.id)),
He=ua("Suena entre canciones",()=>Ye(He,async()=>(await oe(r,!ra),e.hizo("lista","«"+r.t+"» "+(ra?"ya no suena":"suena")+" entre canciones",{t:r.t}),ra?"«"+r.t+"» ya no suena entre canciones.":"«"+r.t+"» va a sonar \
entre canciones."))),fa=e.mesa().tieneSep(r.id),Ma=ua("En mis separadores",()=>{if(fa)e.mesa().quitarSep(r.id);else if(!e.mesa().ponerSep({id:r.id,t:r.t,a:"Tuyo",s:Math.round(r.s),k:""})){xe("Ya tienes 12 separadores a m\
ano. Quita uno para poner este.",!0);return}Pe()});He.setAttribute("aria-pressed",String(ra)),Ma.setAttribute("aria-pressed",String(fa)),ma.append(He,Ma)}else{let ta=Be(r),ra=ua("",()=>V(r));ra.innerHTML=o.hora,ra.append(
u("span","",ta.length?ot(ta.slice(0,2).map((He,fa)=>fa?He.t.toLowerCase():He.t))+(ta.length>2?" y más":""):"Programar")),ra.setAttribute("aria-label",ta.length?"Cambiar el horario de «"+r.t+"»":"Programar «"+r.t+"»"),
ra.setAttribute("aria-pressed",String(!!ta.length)),ma.append(ra)}if(C.append(ma),Ne){let ta=u("div","cb-mi-mas"),ra=r.id?{id:r.id,t:r.t,a:r.a&&!un.test(r.a)?r.a:r.tipo==="vivo"?"En vivo":"",s:r.s}:null;if(ra&&ta.append(
ua("Cambiar el nombre",()=>ea(r)),ua("Poner en mi fila",()=>{e.mesa().meter(ra),xe("«"+r.t+"» está en tu fila de música.")})),n){let fa=ua(p(r),()=>ue(r),F&&F.k===r.k&&F.f?"cb-fuerte":"cb-suave");fa.dataset.manda="",
fa.disabled=!!F&&F.k===r.k&&!F.f,ta.append(fa)}let He=u("a","cb-suave","Descargar");He.href=r.toca,He.download=te(r),ta.append(He,ua("Borrar",()=>qe(r))),C.append(ta)}return C}function ke(r){let C=u("li","cb-local"),I=u(
"div","cb-mi"),X=u("button","cb-mi-t"),ve=r.trabajo;if(X.append(u("b","",r.t),u("small","",ve?ve.t:"Solo en este equipo · "+Pt(r.s)+(r.cortada?" · se cerró la página mientras grababas":""))),X.onclick=()=>e.grabadora().
abrir(r.id),I.append(X,ua(ve&&!ve.mal?"Ver":"Abrir",X.onclick,"cb-fuerte")),C.append(I),ve&&!ve.mal){let Ue=u("i","cb-progreso"),se=u("b");se.style.transform=`scaleX(${ve.n||0})`,Ue.append(se),C.append(Ue)}return C}async function Ye(r,C){
r.disabled=!0;try{let I=await C();await na(!0),xe(I)}catch(I){r.disabled=!1,I.cerrada?Te():xe("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function ea(r){e.hoja("Cambiar el nombre",'<label>Nombre<input id="cb\
-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let I=a("nuevo").value.trim();I&&(e.cerrarHoja(),
Ye({},async()=>{await U("file/"+r.id,{method:"PUT",json:{title:I}});for(let X of ge(r))await U("playlist/"+X.id,{method:"PUT",json:{name:I}});return e.mesa().renombrar(r.id,I),"Ahora se llama «"+I+"»."}))},"fuerte"]]);
let C=a("nuevo");C.value=r.t,C.focus({preventScroll:!0}),C.select(),C.onkeydown=I=>{I.key==="Enter"&&a("hoja-b").lastChild.click()}}function qe(r){let C=Be(r),I=u("p","","Se borra de la radio y no se puede recuperar."+(C.
length?ft(" También deja de salir: "+ot(C.map(X=>X.t.toLowerCase()))):""));e.hoja("¿Borrar «"+r.t+"»?",I.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),la(r)&&ca(),Ye({},async()=>{for(let X of ge(r))await U("playlist/"+
X.id,{method:"DELETE"});return r.id&&await U("file/"+r.id,{method:"DELETE"}),r.b&&await U("streamer/"+r.dj+"/broadcast/"+r.b,{method:"DELETE"}),r.id&&e.mesa().olvidar(r.id),e.hizo("borro","Borró «"+r.t+"» de la radio",
{t:r.t}),N="","«"+r.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function Pe(){let r=e.grabadora()?e.grabadora().piezas():[],C=a("a-mis-t"),I=r.find(He=>He.trabajo&&!He.trabajo.mal);if(y(C,I?I.trabajo.t:r.
length?r.length===1?"Tienes una grabación sin guardar":"Tienes "+r.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=I?"sube":String(!!r.length),
a("mis").hidden)return;let X=a("mis-l"),ve=a("mis-f"),Ue=a("mis-dice"),se=X.scrollTop,Ne=m==="lista"||m==="cargando"&&f.length,Ve=document.activeElement&&X.contains(document.activeElement)?[document.activeElement.closest(
"li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),Ue.textContent="",E){let He=u("p","cb-aviso",E.t);He.dataset.tono=E.mal?"mal":"bien",Ue.append(He)}if(!Ne)if(Ue.
append(u("p","",m==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":m==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Traye\
ndo tus programas de la radio…")),m==="cerrada"){let He=u("a","cb-fuerte","Entrar al panel");He.href="/login",He.target="_blank",He.rel="noopener",Ue.append(He,ua("Ya entré",()=>na()))}else m==="error"&&Ue.append(ua("\
Intentar otra vez",()=>na()));let ma=He=>Be(He).length>0||He.tipo==="jingle"&&Je()&&(He.listas||[]).includes(Je().id),ta=(He,fa)=>!fa||(fa==="hora"?ma(He):He.tipo===fa),ra=Ne?f.filter(He=>ta(He,h)):[];if(ve.textContent="",
ve.hidden=!Ne||!f.length,qs.forEach(([He,fa])=>{let Ma=f.filter($a=>ta($a,He)).length+(He?0:r.length);if(He&&!Ma&&h!==He)return;let ka=ua(fa+" "+Ma,()=>{h=He,fe=40,X.scrollTop=0,Pe()},"");ka.setAttribute("aria-pressed",String(
h===He)),ve.append(ka)}),X.textContent="",h||r.forEach(He=>X.append(ke(He))),ra.slice(0,fe).forEach(He=>X.append(Me(He))),ra.length>fe){let He=u("li");He.append(ua("Ver más",()=>{fe+=40,Pe()})),X.append(He)}if(Ne&&!ra.length&&
!r.length&&X.append(u("li","cb-vacio",h?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.")),y(a("mis-cuenta"),Ne?r.length&&!h?(r.length===
1?"Una está solo en este equipo.":r.length+" están solo en este equipo.")+(f.length?" Lo demás, en la radio, en «"+Ft+"»":""):"Están en la radio, en la carpeta «"+Ft+"»":""),X.scrollTop=se,Z(),Ve){let He=[...X.children].
find(Ma=>Ma.dataset.k===Ve[0]),fa=He&&[...He.querySelectorAll("button")].find(Ma=>Ma.className===Ve[1]);fa&&fa.focus({preventScroll:!0})}}a("a-mis").onclick=a("para-mis").onclick=()=>oa(),a("mis-x").onclick=ya,a("mis").addEventListener(
"click",r=>{r.target.id==="cb-mis"&&ya()}),a("mis-graba").onclick=()=>{ya(),e.grabar()},document.addEventListener("visibilitychange",()=>{!document.hidden&&!a("mis").hidden&&m==="cerrada"&&na()}),setInterval(()=>{!a("mis").
hidden&&!document.hidden&&m==="lista"&&f.some(r=>r.espera)&&a("ponle").hidden&&!e.oir().va()&&na(!0)},2e4),setTimeout(()=>{(w.emisiones||[]).some(r=>r.t&&!r.ok&&Date.now()-r.en>9e5&&Date.now()-r.en<3*864e5)&&m==="nada"&&
na(!0)},8e3);function ze(r,C,I,X){let ve="«"+C.titulo+"» quedó guardado en la radio."+(X||"");I?(oa("m"+r.id),na().then(()=>xe(ve,!!X))):(e.contarle(ve,!X),a("mis").hidden||na(!0))}async function aa(r){oa(),m!=="lista"&&
(m==="cargando"?await q:await na());let C=f.find(X=>X.id===r);if(!C)throw Object.assign(new Error("no"),{motivo:"no"});N=C.k,!la(C)||la(C).pausa?Se(C):Pe();let I=[...a("mis-l").children].find(X=>X.dataset.k===C.k);return I&&
I.scrollIntoView({block:"center"}),!0}return{abrir:oa,cerrar:ya,pide:U,enviar:W,buscar:le,oirlo:aa,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:B,entreCanciones:oe,guardado:ze,entrar:Te,pintar:Pe,oido:R,tecla:r=>r.
key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(ya(),!0):(J(),!0),_:()=>({estado:m,items:f.map(r=>({k:r.k,tipo:r.tipo,t:r.t,id:r.id||null,s:Math.round(r.s),horas:ge(r).length})),filtro:h,oye:(e.oir().va()||{k:""}).
k})}}var Ci='<button type="button" class="cb-suave cb-otra" id="cb-m-otra" aria-pressed="false" hidden>Pasar el sonido de otra página</button>';function ki({$:e,O:a,movil:o,motor:w,piezas:d,avisar:M,pintar:y,anota:u}){let m=null,
f=null,l=null,h=null,N=null,G=0,E=1,q=!1,S=e("m-otra"),fe=!o&&/Chrome\//.test(navigator.userAgent)&&!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia),ne=()=>{S.hidden=!fe,S.setAttribute("aria-pressed",String(
!!m)),S.textContent=m?"Quitar el sonido de la otra página":"Pasar el sonido de otra página"};async function U(){if(q)return;q=!0,w();let v=null;try{v=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"\
browser",width:32,height:32,frameRate:1},audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"exclude",monitorTypeSurfaces:"exclude",selfBrowserSurface:"exclude",surfaceSwitching:"\
exclude"})}catch(K){/NotAllowed|Abort/.test(K.name)||M("El navegador no dejó pasar el sonido de otra página.")}finally{q=!1}if(!v)return;let k=v.getAudioTracks()[0];if(!k){v.getTracks().forEach(K=>K.stop()),M("Esa pági\
na se compartió sin su sonido. Elige una pestaña y deja encendido «Compartir también el audio de la pestaña».");return}W();let{ctx:P,maestro:_,G:re}=d();m=v,l=re(0),E=1,f=P.createMediaStreamSource(new MediaStream([
k])),f.connect(l),l.connect(_),h=P.createAnalyser(),h.fftSize=2048,N=new Float32Array(2048),f.connect(h),G=Date.now(),l.gain.setTargetAtTime(1,P.currentTime,.08),v.getTracks().forEach(K=>K.addEventListener("ended",()=>{m===
v&&(W(),M("Se quitó el sonido de la otra página."))})),u("otra",{}),ne(),y()}function W(){if(!m)return;u("otra-fin",{});let v=m,k=f,P=l;m=f=l=h=null;try{P.gain.setTargetAtTime(0,P.context.currentTime,.03)}catch{}setTimeout(
()=>{try{k.disconnect(),P.disconnect()}catch{}v.getTracks().forEach(_=>_.stop())},160),ne(),y()}function le(){h&&(h.getFloatTimeDomainData(N),N.some(v=>v>.0015||v<-.0015)&&(G=Date.now()))}function B(v){le();let k=v&&a.baja!==
!1?.18:1;!l||k===E||(E=k,l.gain.setTargetAtTime(k,l.context.currentTime,k<1?.09:.5))}return S.onclick=v=>{v.detail&&S.blur(),m?W():U()},ne(),{nivelar:B,quitar:W,puesta:()=>!!m,suena:()=>!!m&&Date.now()-G<8e3,cuando:()=>m?
G:0,_:()=>({f:m,nivel:E,g:l&&l.gain.value})}}var po=1.4,qi=3,fn=12,Rt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),ji=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
mo=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Ls=e=>e.charAt(0).toUpperCase()+e.slice(1),zs=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Li=e=>Ls(zs.reduce((a,[o,w])=>a.replace(o,w),e)),zi=e=>e+(e===1?" canción":" canciones"),bo=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],Ds=e=>{let a=bo.find(([o])=>o.test(e));
return a?a[1]:e},ho='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',vo='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',Di=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,xi=e=>`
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
      </div>${Ci}
      <div class="cb-m-guarda" id="cb-m-guarda" hidden><span></span><button type="button" class="cb-suave">Guardar en la radio</button></div>
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,Pi=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,_i=e=>`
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
    <div class="cb-bib-aire">${ho}${vo}</div>
  </div></div>`;function Oi(e){let{$:a,I:o,CFG:w,O:d,recordar:M,motor:y,limpiarTitulo:u,movil:m}=e,f="/api/station/"+w.shortcode+"/",l=s=>s.f?s.u||(s.u=URL.createObjectURL(s.f)):s.e&&Me.get(s.id)||f+"file/"+s.id+"/play",
h=(s,b,j)=>{let me=document.createElement(s);return b&&(me.className=b),j!=null&&(me.textContent=j),s==="button"&&(me.type="button"),me},N=(s,b)=>{s.textContent!==b&&(s.textContent=b)},G=null,E,q,S,fe,ne,U,W=null,le=!1,B=!1,
v=1,k=0,P=(d.fila||[]).slice(),_=P.length?0:-1,re=(s,b)=>(s==null?b:s)/100,K=(s,b,j)=>{let me=G.currentTime,_e=s.gain,z=_e.value;_e.cancelScheduledValues(me),_e.setValueAtTime(z,me),_e.linearRampToValueAtTime(b,me+j)};function ge(s){
G=s.ctx,E=s.G(re(d.volMus,60)),q=s.G(1),S=s.G(re(d.volSep,80)),E.connect(q),[q,S].forEach(j=>{j.connect(s.maestro),j.connect(s.casa)});let b=(j,me)=>{let _e=new Audio,z=s.G(me);_e.preload="auto",G.createMediaElementSource(
_e).connect(z),z.connect(j);try{_e.load()}catch{}return{a:_e,g:z,m:null,src:"",t:0,espera:!1}};fe=b(E,0),ne=b(E,0),U=b(S,1),[fe,ne].forEach(j=>{j.a.addEventListener("timeupdate",()=>{j===W&&!j.a.loop&&!j.a.paused&&!le&&Je()&&
j.a.duration>20&&j.a.duration-j.a.currentTime<po+.8&&de(_+1)}),j.a.addEventListener("ended",()=>{j===W&&oe()}),j.a.addEventListener("error",()=>{j===W&&j.src&&j.m&&ye(j)}),["playing","pause","waiting"].forEach(me=>j.a.addEventListener(
me,()=>{j===W&&(j.espera=me==="waiting",te())}))}),U.a.addEventListener("ended",()=>{k=0,Ye()}),U.a.addEventListener("error",()=>{!k||!U.src||(k=0,Ye(),He())})}let Je=()=>d.sola!==!1&&!!P[_+1]&&!e.hablaLuego()&&!na(),na=()=>{
let s=W&&W.m;return!!(s&&s.e)&&(s.e===2||e.hablando())},Be=()=>!!(W&&W.m&&!W.a.paused&&!W.a.ended),we=()=>{Be()&&!le&&Fe()};function de(s){let b=P[s];if(!b)return;y(),We(),e.empieza(b);let j=W===fe?ne:fe,me=W,_e=Be();clearTimeout(
j.t),le=B=!1,me&&(clearTimeout(me.t),K(me.g,0,_e?po:.04),me.t=setTimeout(()=>{me.a.pause(),me.m=null,be()},_e?po*1e3+80:60)),W=j,_=s,j.m=b,j.espera=!0,la();let z=l(b);j.src!==z||j.a.error?(j.src=z,j.a.src=z):j.a.currentTime>
.2&&(j.a.currentTime=0),j.a.loop=Re(),K(j.g,1,_e?.5:.05);let ee=j.a.play();ee&&ee.catch(()=>{j===W&&te()}),F(),me||setTimeout(be,1500)}let Re=()=>!!d.repite&&!e.hablaLuego()&&!(W&&W.m&&W.m.e);function Y(){W&&(W.a.loop=Re()),
te()}function be(){if(!G||!W)return;let s=W===fe?ne:fe,b=P[_+1];if(!b||!s.a.paused)return;let j=l(b);s.src!==j&&(s.src=j,s.a.src=j)}function Fe(){if(Be()&&!le){let s=W;clearTimeout(s.t),K(s.g,0,.12),s.t=setTimeout(()=>s.
a.pause(),140);return}if(W&&W.m&&W.m===P[_]&&!W.a.ended&&!W.a.error){y(),e.empieza(W.m),clearTimeout(W.t),le=!1,K(W.g,1,.15);let s=W.a.play();s&&s.catch(()=>{}),te();return}de(Math.max(_,0))}function ae(){if(!Be()||le)return;
let s=W;le=!0,clearTimeout(s.t),K(s.g,0,qi),s.t=setTimeout(()=>{s.a.pause(),s.m=null,le=!1,P[_+1]&&_++,la(),F(),e.sinMusica()},qi*1e3+60),te()}function oe(){if(Je()){de(_+1);return}W.m=null,P[_+1]?_++:B=!0,la(),F(),e.sinMusica()}
function ye(s){let b=s.m;if(s.m=null,s.src="",Ge="«"+b.t+"» no se pudo tocar.",Ie=Date.now()+6e3,b.id&&He(),b.e){e.noSono(b);let j=e.hablaLuego()||b.e===2||e.hablando();if(P[_+1]&&_++,la(),F(),j||d.sola===!1||!P[_]){e.
sinMusica();return}setTimeout(()=>{Be()||de(_)},900);return}if(F(),e.hablaLuego()){e.sinMusica();return}d.sola!==!1&&setTimeout(()=>{if(Be())return;let j=r.e==="cerrada"?P.findIndex((me,_e)=>_e>_&&!me.id):_+1;j>0&&P[j]&&
de(j)},900)}let Ge="",Ie=0;function ce(){if(We(),ca(),Be()){clearTimeout(W.t),le=!1,K(W.g,0,.2);let s=W;s.t=setTimeout(()=>s.a.pause(),230)}k&&(k=0,U.a.pause(),Ye())}let Le=!1,V=!1;function J(s){if(V=s,!G)return;let b=Math.
min(s&&d.baja!==!1?.18:1,k?.3:1,Le?.3:1);b!==v&&(q.gain.setTargetAtTime(b,G.currentTime,b<v?Le?.03:.09:.5),v=b);let j=re(d.volSep,80)*(s&&d.baja!==!1?.5:1);j!==Qe&&(S.gain.setTargetAtTime(j,G.currentTime,.1),Qe=j)}let Qe=-1,
Q=s=>{Le!==s&&(Le=s,J(V))};function Ae(){if(!Be()||le)return;let s=W;le=!0,clearTimeout(s.t),K(s.g,0,1.3),s.t=setTimeout(()=>{s.a.pause(),le=!1,te(),e.sinMusica()},1360),te()}function he(){if(!Be()||le)return!1;let s=W,b=s.
a,j=performance.now(),me=1500;le=!0,clearTimeout(s.t);let _e=ia=>{b.preservesPitch=b.webkitPreservesPitch=b.mozPreservesPitch=ia};_e(!1);let z=G.currentTime,ee=s.g.gain;ee.cancelScheduledValues(z),ee.setValueAtTime(ee.value,
z),ee.setValueAtTime(1,z+me/1e3-.35),ee.linearRampToValueAtTime(0,z+me/1e3);let Ce=setInterval(()=>{let ia=(performance.now()-j)/me;if(ia<1&&W===s&&le){try{b.playbackRate=Math.max(.07,Math.pow(1-ia,1.25))}catch{}return}clearInterval(
Ce);try{b.playbackRate=1}catch{}_e(!0),!(ia<1)&&(b.pause(),s.m=null,le=!1,P[_+1]&&_++,la(),F(),e.sinMusica())},16);return te(),!0}function $e(){let s=P[_];return Be()&&!le?s:!s||B||s.id&&r.e==="cerrada"?null:(Fe(),s)}let Ze=()=>{
P[_+1]&&de(_+1)};function da(s,b){y(),ca();let j=B||Be()&&!le?_+1:Math.max(_,0);P.splice(j,0,Object.assign({},s,{e:b})),de(j)}let ca=()=>{for(let s=P.length-1;s>=0;s--)P[s].e&&Te(s)};function la(){let s=P[_],b=P.filter(j=>j.
e&&!(W&&W.m===j));b.length&&(b.forEach(j=>P.splice(P.indexOf(j),1)),_=P.includes(s)?P.indexOf(s):Math.min(_,P.length-1),P.length||(B=!1))}let Se=s=>s.forEach(b=>{b&&b.id&&ze(b)}),i=()=>P.filter(s=>s.id&&!s.e).slice(0,80).
map(({id:s,t:b,a:j,s:me,art:_e})=>({id:s,t:b,a:j,s:me,art:_e})),R=()=>{d.fila=i(),M()};function O(s){for(let b=P.length-1;b>=0;b--)Te(b);s.forEach(b=>P.push(Object.assign({},b))),_=P.length?0:-1,B=!1,R(),be(),F()}function Z(s){
P.push(s),_<0?_=0:B&&!Be()&&(_=P.length-1,B=!1),R(),be(),F()}function xe(s){for(let b of s){if(b.type&&!/^(audio|video)\//.test(b.type))continue;let j={f:b,t:u(b.name.replace(/\.[^.]+$/,""))||b.name,a:"De este equipo",s:0},
me=new Audio;me.preload="metadata",me.onloadedmetadata=()=>{isFinite(me.duration)&&(j.s=me.duration,F()),me.removeAttribute("src")},me.src=l(j),Z(j)}}function Te(s){let b=P[s];if(b){if(W&&W.m===b){let j=W;clearTimeout(j.
t),le=!1,K(j.g,0,.3),j.m=null,j.t=setTimeout(()=>{j.a.pause(),Be()||e.sinMusica()},320)}P.splice(s,1),b.u&&setTimeout(()=>URL.revokeObjectURL(b.u),800),(s<_||_>=P.length)&&(_=P.length?Math.max(_-1,0):-1),R(),F()}}function oa(s,b){
if(b<0||b>=P.length||b===s)return;let j=P[_],[me]=P.splice(s,1);P.splice(b,0,me),_=P.indexOf(j),R(),be(),T()}let ya=s=>oa(s,s<_?_:_+1),ua=s=>s.e===1?"Tu entrada":s.e?"Tu despedida":s.a,D=!1;function n(s,b,j){if(s.button)
return;s.preventDefault();let me=s.currentTarget,_e=[...a("lista").children],z=_e.length>1?Math.abs(_e[1].offsetTop-_e[0].offsetTop):b.offsetHeight,ee=s.clientY,Ce=j;D=!0;try{me.setPointerCapture(s.pointerId)}catch{}b.classList.
add("cb-lleva");let ia=La=>{let xa=La.clientY-ee;b.style.transform=`translateY(${xa}px)`,Ce=Math.max(0,Math.min(_e.length-1,j+Math.round(xa/z))),_e.forEach((Va,Ka)=>{Va!==b&&(Va.style.transform=Ka>j&&Ka<=Ce?`translateY(${-z}\
px)`:Ka<j&&Ka>=Ce?`translateY(${z}px)`:"")})},Ta=()=>{me.removeEventListener("pointermove",ia),D=!1,Ce!==j?oa(j,Ce):T()};me.addEventListener("pointermove",ia),me.addEventListener("pointerup",Ta,{once:!0}),me.addEventListener(
"pointercancel",Ta,{once:!0})}function T(){if(D)return;let s=a("lista");s.textContent="",P.forEach((j,me)=>{let _e=h("li",me===_?"on":me<_?"ya":""),z=h("button","cb-mango"),ee=h("button","cb-cancion"),Ce=h("button","cb-x"),
ia=h("span"),Ta=me===_?"Ahora":me===_+1?"Sigue":"";z.innerHTML=o.mango,z.setAttribute("aria-label","Mover «"+j.t+"»: arrastra, o usa las flechas"),z.onpointerdown=xa=>n(xa,_e,me),z.onkeydown=xa=>{let Va=xa.key==="Arrow\
Up"?-1:xa.key==="ArrowDown"?1:0;if(!Va)return;xa.preventDefault(),oa(me,me+Va);let Ka=s.children[Math.max(0,Math.min(P.length-1,me+Va))];Ka&&Ka.firstChild.focus()};let La=h("small","",[ua(j),j.s?Rt(j.s):""].filter(Boolean).
join(" · "));if(Ta&&La.prepend(h("em","",Ta)),ia.append(h("b","",j.t),La),ee.append(ia),ee.setAttribute("aria-label","Tocar ya «"+j.t+"»"),ee.onclick=()=>de(me),Ce.innerHTML=o.quitar,Ce.setAttribute("aria-label","Quit\
ar «"+j.t+"» de la fila"),Ce.onclick=()=>{j.e===2&&e.sigue(),Te(me)},_e.append(z,ee),!Ta&&P.length>2){let xa=h("button","cb-luego-b","Que siga");xa.setAttribute("aria-label","Que «"+j.t+"» sea la que sigue"),xa.onclick=
()=>ya(me),_e.append(xa)}_e.append(Ce),s.appendChild(_e)});let b=P.reduce((j,me)=>j+(me.s||0),0);a("m-cabeza").hidden=!P.length,N(a("m-total"),zi(P.length)+(b?" · "+ji(b):""))}function H(){let s=P.filter(j=>j.f&&!j.id),
b=a("m-guarda");b.hidden=!s.length||e.alAire(),!b.hidden&&(N(b.firstChild,s.length===1?"«"+s[0].t+"» es solo de este equipo: se va al cerrar la Cabina.":s.length+" canciones son solo de este equipo: se van al cerrar la\
 Cabina."),b.lastChild.onclick=()=>e.almacen().guardar(s.map(j=>j.f),j=>{s.forEach(me=>{let _e=j.get(me.f);_e&&Object.assign(me,{id:_e.id,t:_e.t,a:_e.a})}),R(),F()}))}function te(){H();let s=P[_],b=Be(),j=P[_+1];if(a("mi\
ni").hidden=!s||!(b||e.alAire()),a("plato").hidden=!s,a("m-vacia").hidden=!!s,!s)return;N(a("m-que"),s.t),N(a("m-quien"),Date.now()<Ie?Ge:b&&W.espera?"Cargando…":le?"Bajando…":ua(s)||"De la radio");let me=a("m-foto"),
_e=s.art||"/static/img/generic_song.jpg";me.dataset.de!==_e&&(me.dataset.de=_e,me.src=_e);let z=a("m-play"),ee=b&&!le;z.dataset.va!==String(ee)&&(z.dataset.va=String(ee),z.firstChild.innerHTML=ee?o.pausa:o.play,N(z.lastChild,
ee?"Pausa":"Tocar")),a("m-sigue").disabled=!P[_+1],a("m-parar").disabled=!ee,a("m-repite").setAttribute("aria-pressed",String(!!d.repite));let Ce=e.despide()?"Al terminar se cierra tu programa":e.hablaLuego()?"Al termina\
r se abre tu micrófono":d.repite&&!s.e?"Se repite hasta que la pares":j?d.sola===!1||na()?"Al terminar se detiene. Después: "+j.t:"Sigue: "+j.t:"No hay otra después";N(a("m-luego"),Ce);let ia=a("mini-play");ia.dataset.
va!==String(ee)&&(ia.dataset.va=String(ee),ia.innerHTML=ee?o.pausa:o.play,ia.setAttribute("aria-label",ee?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=!j,N(a("mini-que"),s.t),A=Ce,pe()}let F=()=>{T(),
te()},p=!1,A="",ue=()=>Be()&&isFinite(W.a.duration)?Math.max(0,W.a.duration-W.a.currentTime):0;function pe(){let s=P[_];if(s){let b=W&&W.m===s?W.a:null,j=b&&isFinite(b.duration)&&b.duration?b.duration:s.s||0,me=b?b.currentTime:
0,_e=a("m-avance");p||(_e.value=j?Math.round(me/j*1e3):0,N(a("m-va"),Rt(me)),N(a("m-falta"),"-"+Rt(j-me))),_e.disabled=!b,N(a("mini-luego"),(Be()?"Quedan "+Rt(j-me):"En pausa")+" · "+A),a("m-falta").dataset.tono=Be()&&!d.
repite&&j-me<20?"ojo":""}if(k){let b=a("pads").querySelector("[aria-pressed=true]"),j=U.a;b&&j.duration&&(b.querySelector("i").style.transform=`scaleX(${j.currentTime/j.duration})`,N(b.querySelector("small"),"Quedan "+Math.
ceil(j.duration-j.currentTime)+" s"))}}setInterval(pe,250);let Me=new Map,ke=()=>(d.sep||[]).slice(0,fn);function Ye(){let s=a("pads"),b=ke();s.textContent="",b.forEach((j,me)=>{let _e=h("button","cb-pad");_e.dataset.k=j.
k||"",_e.setAttribute("aria-pressed",String(k===j.id)),_e.append(h("i"),h("b","",j.t),h("small","",[j.a,j.s?Math.round(j.s)+" s":""].filter(Boolean).join(" · "))),me<9&&!m&&_e.append(h("kbd","",String(me+1))),_e.onclick=
()=>ea(j),s.appendChild(_e)}),a("s-volumen").hidden=!b.length,N(a("s-nota"),b.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":r.e==="cerrada"?"Entra al panel en este navegador para traer lo\
s separadores de la radio.":r.e==="lista"?"Elige los que quieras tener a mano.":r.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separadores de la radio…")}function ea(s){if(y(),
clearTimeout(U.t),k===s.id){k=0,K(U.g,0,.25),U.t=setTimeout(()=>U.a.pause(),270),Ye();return}e.anota("separador",{t:s.t}),k=s.id,U.g.gain.cancelScheduledValues(0),U.g.gain.value=1,U.src=Me.get(s.id)||l(s),U.a.src=U.src;let b=U.
a.play();b&&b.catch(()=>{}),Ye(),setTimeout(aa,400)}let qe=!1,Pe=new Set;async function ze(s){if(!(Me.has(s.id)||Pe.has(s.id))){Pe.add(s.id);try{let b=await fetch(f+"file/"+s.id+"/play");b.ok&&Me.set(s.id,URL.createObjectURL(
await b.blob()))}catch{}Pe.delete(s.id)}}async function aa(){if(!(qe||r.e!=="lista")){qe=!0;for(let s of ke())await ze(s);qe=!1}}let r={e:"nada",todas:[],grupos:[],p:null},C=async s=>{let b=await fetch(f+s,{headers:{Accept:"\
application/json"}});if(b.status===401||b.status===403)throw Object.assign(new Error("sesión"),{cerrada:!0});if(!b.ok)throw new Error(String(b.status));return b.json()},I=s=>{let b=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(
s||"");if(!b)return{t:u(s)||"Separador",a:"",k:""};let j=mo(b[2]);return{t:Li(b[3]),a:Li(b[1]),k:/fuego/.test(j)?"fuego":/adorac/.test(j)?"adoracion":/alabanza/.test(j)?"alabanza":""}};function X(){return r.e==="cargando"||
r.e==="lista"?r.p:(r.e="cargando",ie(),r.p=Promise.all([C("files"),C("playlists").catch(()=>[])]).then(([s,b])=>{let j=new Set(b.filter(z=>z.is_enabled&&z.description!==Ot).map(z=>z.id)),me=new Intl.Collator("es",{numeric:!0,
sensitivity:"base"});r.todas=(Array.isArray(s)?s:s.rows||[]).map(z=>{let ee=[...new Set((z.playlists||[]).filter(Va=>!j.size||j.has(Va.id)).map(Va=>Ds(Va.name)).concat(/^10_programas\//i.test(z.path||"")?["Mis grabacione\
s"]:[]))],Ce=/^10_programas\//i.test(z.path||""),ia=Ce&&(fo(z.title)||z.title),Ta=ee.includes("Separadores")?I(z.title):null,La=ia||(Ta?Ta.t:u(z.title))||String(z.path||"").split("/").pop().replace(/\.[^.]+$/,""),xa=ia?fo(
z.title)?"En vivo":z.artist||"Tuyo":Ta?Ta.a:u(z.artist)||"";return{id:z.id,t:La,a:xa,s:z.length||0,art:z.art?String(z.art).replace(/^https?:\/\/[^/]+/,""):"",g:ee,k:Ta?Ta.k:"",n:Ta?z.artist||"":La,q:mo([La,xa,z.title,z.artist,
z.album].concat(ee).join(" "))}}).sort((z,ee)=>me.compare(z.n,ee.n));let _e=new Map;r.todas.forEach(z=>z.g.forEach(ee=>_e.set(ee,(_e.get(ee)||0)+1))),r.grupos=bo.map(z=>z[1]).filter(z=>_e.has(z)).concat([..._e.keys()].filter(
z=>!bo.some(ee=>ee[1]===z))).map(z=>[z,_e.get(z)]),r.e="lista",d.sep||(d.sep=r.todas.filter(z=>z.g.includes("Separadores")).slice(0,8).map(Ma),M())}).catch(s=>{r.e=s.cerrada?"cerrada":"error"}).then(()=>{ie(),Ye()}))}let ve=s=>Z(
{id:s.id,t:s.t,a:s.a,s:s.s}),Ue=s=>ke().some(b=>b.id===s),se=()=>ke().length<fn,Ne=s=>{d.sep=ke().filter(b=>b.id!==s),M(),Ye()};function Ve(s){return!d.sep&&r.e!=="error"&&r.e!=="cerrada"?(Promise.resolve(X()).then(()=>{
d.sep=d.sep||[],Ve(s)}),!0):Ue(s.id)?!0:se()?(d.sep=ke().concat([Ma(s)]),M(),Ye(),aa(),!0):!1}let ma=()=>{r.e==="lista"&&(r.e="nada",X())};function ta(s,b){[...P,...ke()].forEach(j=>{j.id===s&&(j.t=b)}),R(),F(),Ye(),ma(),
e.renombrada(s,b)}function ra(s){let b=[].concat(s);d.sep=ke().filter(j=>!b.includes(j.id)),M(),Ye();for(let j=P.length-1;j>=0;j--)b.includes(P[j].id)&&Te(j);ma(),e.olvidadas(b)}function He(){C("playlists").catch(s=>{if(!s.
cerrada)return;let b=r.e==="cerrada";r.e="cerrada",Ye(),e.alAire()?b||e.cerrada():Xa("fila")})}let fa=()=>{(r.e==="cerrada"||r.e==="error")&&(r.e="nada",X())};document.addEventListener("visibilitychange",()=>{!document.hidden&&
r.e==="cerrada"&&fa()});let Ma=({id:s,t:b,a:j,s:me,k:_e})=>({id:s,t:b,a:j,s:me,k:_e}),ka=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{return!1}},$a="fila",ja="",Wa="",wa=80,
za=null,ba=null;function Ua(s,b,j){ba={titulo:s,id:b,fn:j},Xa("una")}function Xa(s){$a=s,ja=s==="fila"?"":"Separadores",Wa="",wa=80,a("busca").value="",a("bib").hidden&&(za=ka()?document.activeElement:null,e.atras.abrir(
Ja)),a("bib-alm").hidden=s==="sep",N(a("bib-t"),s==="sep"?"Elige tus separadores":s==="una"?ba.titulo:"Canciones de la radio"),a("bib-borra").hidden=s==="una",N(a("bib-listo"),s==="una"?"Dejarla como está":"Listo"),a("b\
ib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0,fa(),X(),ie(),a(m?"bib-x":"busca").focus({preventScroll:!0})}function Ja(){a("bib").hidden||(We(),a("bib").hidden=!0,e.tapar(!1),e.atras.cerrar(Ja),za?za.focus({preventScroll:!0}):
document.activeElement&&document.activeElement.blur())}let at=s=>$a==="una"?s.id===ba.id:$a==="sep"?ke().some(b=>b.id===s.id):P.some(b=>b.id===s.id);function c(s,b){let j=at(b);s.classList.toggle("on",j);let me=s.querySelector(
".cb-signo");me.innerHTML=j?o.bien:o.mas,s.querySelector(".cb-cancion").setAttribute("aria-label",($a==="una"?j?"Dejar ":"Elegir ":$a==="sep"?j?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+b.t+"»")}function L(s){let b=h(
"li"),j=h("button","cb-redondo cb-oir"),me=h("button","cb-cancion"),_e=h("span");return b.dataset.id=s.id,j.innerHTML=De(s.id)?o.pausa:o.play,j.setAttribute("aria-label","Oír antes «"+s.t+"», solo tú"),j.onclick=()=>Ke(
s),_e.append(h("b","",s.t),h("small","",[s.a,Rt(s.s)].filter(Boolean).join(" · "))),me.append(_e,h("i","cb-signo")),me.onclick=()=>{if($a==="una"){let z=ba.fn;Ja(),z({id:s.id,t:s.t,a:s.a,s:s.s,art:s.art});return}if($a===
"fila")Z({id:s.id,t:s.t,a:s.a,s:s.s,art:s.art});else if(at(s))d.sep=ke().filter(z=>z.id!==s.id),M(),Ye();else if(ke().length>=fn){N(a("bib-cuenta"),`Caben ${fn}: quita uno para poner otro.`);return}else d.sep=ke().concat(
[Ma(s)]),M(),Ye(),aa();c(b,s),$()},b.append(j,me),c(b,s),b}function $(){let s=P.length,b=P.reduce((j,me)=>j+(me.s||0),0);N(a("bib-cuenta"),r.e!=="lista"?"":$a==="una"?"Toca la que quieras. Con ▶ la oyes antes, solo tú.":
$a==="sep"?ke().length+" de "+fn+" a mano":s?"En tu fila: "+zi(s)+" · "+ji(b):"Toca una canción para agregarla")}function ie(){if(a("bib").hidden)return;let s=a("canciones"),b=a("bib-dice"),j=a("grupos"),me=r.e==="list\
a";if(s.textContent="",b.textContent="",j.textContent="",a("busca").disabled=!me,$(),!me){let ee=h("p","",r.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navegador. La ca\
bina queda abierta: al volver, aparecen aquí.":r.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(b.appendChild(ee),r.e==="cerrada"){let Ce=h("\
a","cb-fuerte","Entrar al panel");Ce.href="/login",Ce.target="_blank",Ce.rel="noopener",b.appendChild(Ce)}if(r.e!=="cargando"){let Ce=h("button","cb-suave",r.e==="cerrada"?"Ya entré":"Intentar otra vez");Ce.onclick=()=>{
fa()},b.appendChild(Ce)}return}$a==="una"&&ja==="Separadores"&&!r.grupos.some(ee=>ee[0]===ja)&&(ja=""),[["",r.todas.length]].concat(r.grupos).forEach(([ee,Ce])=>{let ia=h("button","",(ee||"Todas")+" "+Ce);ia.setAttribute(
"aria-pressed",String(ee===ja)),ia.onclick=()=>{ja=ee,wa=80,ie(),s.scrollTop=0},j.appendChild(ia)});let _e=mo(Wa).split(/\s+/).filter(Boolean),z=r.todas.filter(ee=>(!ja||ee.g.includes(ja))&&_e.every(Ce=>ee.q.includes(Ce)));
z.length||b.appendChild(h("p","",Wa?`No encuentro «${Wa}»${ja?" en "+ja:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),z.slice(0,wa).forEach(ee=>s.appendChild(L(ee))),s.dataset.hay=String(z.length>wa)}a("ca\
nciones").addEventListener("scroll",s=>{let b=s.currentTarget;if(b.dataset.hay==="true"&&b.scrollTop+b.clientHeight>b.scrollHeight-500){let j=b.scrollTop;wa+=80,ie(),b.scrollTop=j}},{passive:!0});function je(){a("cancion\
es").querySelectorAll("li").forEach(s=>{let b=De(s.dataset.id);s.firstChild.innerHTML=b?o.pausa:o.play,s.firstChild.classList.toggle("on",b)})}let De=s=>e.oir().es("c"+s)&&e.oir().suena();function Ke(s){let b=e.oir();if(De(
s.id)){b.parar();return}b.tocar({k:"c"+s.id,t:s.t,a:s.a,foto:s.art,u:l(s),s:s.s}),N(a("bib-cuenta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+s.t+"». Esto no sale al aire.")}
function We(){let s=e.oir(),b=s.va();b&&b.k[0]==="c"&&s.parar()}function sa(){if(a("bib").hidden)return;let s=e.oir().va();je(),(!s||s.k[0]!=="c")&&$()}a("m-vol").value=d.volMus==null?60:d.volMus,a("s-vol").value=d.volSep==
null?80:d.volSep,a("m-baja").checked=d.baja!==!1,a("m-sola").checked=d.sola!==!1,a("m-play").onclick=Fe,a("m-sigue").onclick=()=>de(_+1),a("m-parar").onclick=ae,a("m-repite").onclick=()=>{d.repite=!d.repite,M(),Y()},a("m\
ini-play").onclick=Fe,a("mini-otra").onclick=()=>de(_+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=s=>{d.volMus=Number(s.target.value),M(),G&&E.gain.setTargetAtTime(d.volMus/100,G.currentTime,.03)},a("\
s-vol").oninput=s=>{d.volSep=Number(s.target.value),M()},a("m-baja").onchange=s=>{d.baja=s.target.checked,M()},a("m-sola").onchange=s=>{d.sola=s.target.checked,M(),te()},a("m-avance").oninput=s=>{let b=W&&W.a;if(!b||!isFinite(
b.duration))return;p=!0;let j=Number(s.target.value)/1e3*b.duration;N(a("m-va"),Rt(j)),N(a("m-falta"),"-"+Rt(b.duration-j))},a("m-avance").onchange=s=>{let b=W&&W.a;p=!1,b&&isFinite(b.duration)&&(b.currentTime=Math.min(Number(
s.target.value)/1e3*b.duration,b.duration-1))},a("m-vaciar").onclick=()=>{let s=Be()?W.m:null;for(let b=P.length-1;b>=0;b--)P[b]!==s&&Te(b);s||(_=-1,F())},a("m-radio").onclick=()=>Xa("fila"),a("s-elige").onclick=()=>Xa("\
sep"),a("archivos").onchange=s=>{xe(s.target.files),s.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=Ja,a("bib-sube").onclick=()=>{Ja(),e.almacen().subir()},a("bib-borra").onclick=()=>{Ja(),e.almacen().ver(!0)},
a("bib").addEventListener("click",s=>{s.target.id==="cb-bib"&&Ja()});let ha=0;a("busca").oninput=s=>{clearTimeout(ha);let b=s.target.value.trim();ha=setTimeout(()=>{Wa=b,wa=80,ie(),a("canciones").scrollTop=0},120)},a("bu\
sca").onkeydown=s=>{s.key==="Enter"&&s.target.blur()},a("m-foto").onerror=s=>{let b=s.target;b.src.indexOf("generic_song")<0&&(b.src="/static/img/generic_song.jpg")};function Ca(s){if(!a("bib").hidden)return s.key==="Esc\
ape"?(Ja(),!0):!1;if(s.repeat&&/^[ 1-9]$/.test(s.key))return s.key===" "&&ka()?!1:(s.preventDefault(),!0);if(s.key===" "&&P.length&&!ka())return s.preventDefault(),document.activeElement&&document.activeElement.blur(),Fe(),
!0;let b=/^[1-9]$/.test(s.key)?ke()[Number(s.key)-1]:null;return b?(ea(b),!0):!1}return F(),Ye(),setTimeout(X,700),{conectar:ge,nivelar:J,agachar:Q,hacerSitio:Ae,frenar:he,seguirla:$e,otra:Ze,alternar:Fe,pausar:we,oido:sa,
callar:ce,alDia:Y,queda:ue,precargar:aa,tecla:Ca,cerrar:Ja,abierta:()=>!a("bib").hidden,meter:ve,cortina:da,sinCortinas:ca,traer:Se,elegir:Ua,ponerFila:O,fila:i,solas:()=>P.filter(s=>!s.id).length,ponerSep:Ve,quitarSep:Ne,
tieneSep:Ue,hayHueco:se,refrescar:ma,renombrar:ta,olvidar:ra,cancion:()=>Be()&&!le?W.m:null,separador:()=>k,_:()=>({lista:P.map(s=>s.t),e:P.map(s=>s.e||0),i:_,suena:Be(),bib:r.e,todas:r.todas.length,va:W?W.a.currentTime:
0,nivel:v,guardados:Me.size,plato:W===fe?"A":W===ne?"B":""})}}var Ii="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",pn=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Ui=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Ri={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},xs=[["platillo","Platillo","",{}]],Ni=([e,a,o,w],d)=>Object.assign({id:e,
n:a,d:o,g:d},d==="fondos"?{fondo:!0}:{},w),zn=Object.keys(Ri).flatMap(e=>Ri[e].map(a=>Ni(a,e))).concat(xs.map(e=>Ni(e,"")));var yo='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',Ps='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',go=12,_s=30*1048576,Vi=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${yo}Favoritos</button>${pn.map(([a,o,w])=>`<button type="button" \
data-grupo="${a}" data-k="${w}" aria-pressed="false">${o}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${yo}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${Ps}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Bi(e){let{$:a,O:o,recordar:w,motor:d,movil:M}=e,
y=window.AF_SONIDOS||Ii,u=null,m,f,l,h,N,G=!1,E="",q=!1,S=[],fe=null,ne=0,U=new Map,W=new Map,le=new Set,B=new Map,v=new Set,k=()=>o.favs||Ui,P=new Map(zn.map(D=>[D.id,D])),_=D=>P.get(D)||S.find(n=>n.id===D),re=(D,n,T)=>{
let H=u.currentTime,te=D.gain,F=te.value;te.cancelScheduledValues(H),te.setValueAtTime(F,H),te.linearRampToValueAtTime(n,H+T)},K=D=>Math.pow(D/80,1.5),ge=()=>K(o.volSon==null?80:o.volSon),Je=()=>.55*K(o.volFon==null?80:o.
volFon);function na(D,n){u=D.ctx,m=D.G,N=n,f=m(ge()),l=m(Je()),h=m(1),f.connect(N),l.connect(h),h.connect(N);let T=m(1);return f.connect(T),h.connect(T),T}let Be=D=>new Promise((n,T)=>{let H=u.decodeAudioData(D,n,T);H&&H.
then&&H.then(n,T)});async function we(D){if(D.mio)return D.blob.arrayBuffer();let n=y+(D.archivo||D.id)+".mp3",T=null;try{T=await caches.open("af-sonidos");let te=await T.match(n);if(te)return te.arrayBuffer()}catch{}let H=await fetch(
n,{credentials:"omit"});if(!H.ok)throw new Error(String(H.status));return T&&T.put(n,H.clone()).catch(()=>{}),H.arrayBuffer()}function de(D){if(U.has(D)){let H=U.get(D);return U.delete(D),U.set(D,H),Promise.resolve(H)}if(W.
has(D))return W.get(D);let n=_(D),T=we(n).then(Be).then(H=>{W.delete(D),v.delete(D),U.set(D,H);let te=M?26:70;if(n.fondo)for(let F of U.keys())F!==D&&_(F)&&_(F).fondo&&!B.has(F)&&U.delete(F);for(let F of U.keys()){if(U.size<=
te)break;!B.has(F)&&!k().includes(F)&&U.delete(F)}return H},H=>{throw W.delete(D),H});return W.set(D,T),T}let Re=0;function Y(){if(!u||Re)return;let D=k().concat(Q().map(n=>n.id),M?[]:zn.map(n=>n.id)).find(n=>{let T=_(n);
return T&&!T.fondo&&!U.has(n)&&!v.has(n)});D&&(Re=1,de(D).catch(()=>{v.add(D)}).then(()=>{Re=0,setTimeout(Y,30)}))}async function be(D){let n=_(D);if(n){if(d(),B.has(D)){n.remate&&!B.get(D).cae?ye(D):oe(D);return}if(le.delete(
D)){Se(D);return}if(n.frena&&e.frenar&&!G&&e.frenar()){i(D,1.5);return}if(!U.has(D)){le.add(D),v.delete(D),Se(D);let T=Date.now();try{await de(D)}catch{let te=le.delete(D);v.add(D),Se(D),te&&la("«"+n.n+"» no se pudo baj\
ar. Revisa tu internet y tócalo otra vez.","mal");return}if(!le.delete(D))return;if(Date.now()-T>(n.fondo?9e3:2500)){Se(D),la("«"+n.n+"» ya está listo. Tócalo otra vez.");return}}Fe(n,U.get(D)),n.remate&&de(n.remate).
catch(()=>{})}}function Fe(D,n){!G&&!D.fondo&&e.anota("sonido",{t:D.n,g:D.mio?"Los míos":(pn.find(F=>F[0]===D.g)||[])[1]});let T=u.createBufferSource(),H=m(D.fondo?0:D.gana||1),te={n:T,g:H,s:D,t:0};if(T.buffer=n,T.connect(
H),H.connect(D.fondo?l:f),D.vuelta||D.fondo){let[F,p]=D.vuelta||[0,n.duration];T.loop=!0,T.loopStart=F,T.loopEnd=p}if(D.fondo){for(let[F,p]of B)p.s.fondo&&oe(F,1.4);G||(e.calla(),o.ultFon=D.id,w()),re(H,D.gana||1,.9),T.start(
0,D.vuelta?D.vuelta[0]:0)}else T.start(),T.loop||(te.t=setTimeout(()=>ae(D.id,te),n.duration*1e3),te.cola=setTimeout(()=>{te.cae=!0,Ie()},Math.max(150,(n.duration-Math.min(1.2,n.duration*.3))*1e3)));B.set(D.id,te),te.desde=
Date.now(),te.dura=T.loop?0:n.duration,Ie(),Se(D.id),e.pintar()}let ae=(D,n)=>{if(B.get(D)===n){B.delete(D);try{n.g.disconnect()}catch{}Ie(),Se(D),e.pintar()}};function oe(D,n){let T=B.get(D);if(!T)return;clearTimeout(T.
t),clearTimeout(T.cola);let H=n||(T.s.fondo?1.6:.16);re(T.g,0,H),B.delete(D),setTimeout(()=>{try{T.n.stop(),T.g.disconnect()}catch{}},H*1e3+60),Ie(),Se(D),e.pintar()}function ye(D){let n=_(D).remate;oe(D,.12),de(n).then(
T=>Fe(Object.assign({},_(n),{id:D}),T)).catch(()=>{})}let Ge=D=>{le.clear();for(let n of[...B.keys()])oe(n,D);$e()},Ie=()=>e.agachar(!G&&[...B.values()].some(D=>!D.s.fondo&&!D.cae));function ce(D){if(!u)return;let n=(D?.42:
1)*([...B.values()].some(T=>!T.s.fondo&&!T.cae)?.5:1);n!==fe&&(h.gain.setTargetAtTime(n,u.currentTime,fe==null||n<fe?.12:.6),fe=n)}let Le=()=>{for(let D of B.values())if(D.s.fondo)return D.s;return null},V=()=>_(o.ultFon)&&
_(o.ultFon).fondo?o.ultFon:"fondo-oracion";async function J(){if(!Le()){let D=V(),n=await de(D);Le()||Fe(_(D),n)}return Le()}let Qe=D=>{let n=Le();n&&oe(n.id,D||1.6)};function Q(){return E==="favoritos"?k().map(_).filter(
Boolean):E==="mios"?S:zn.filter(D=>D.g===E)}let Ae=D=>D.mio?"mio":(pn.find(n=>n[0]===D.g)||[])[2],he=D=>le.has(D.id)?"Cargando…":v.has(D.id)?"No se pudo bajar":B.has(D.id)&&D.remate&&!B.get(D.id).cae?"Toca: platillo":B.
has(D.id)&&D.fondo?"Sonando":D.d||"";function $e(){let D=a("sonidos"),n=Q(),T=k();D.textContent="",D.dataset.elige=String(q),n.forEach((te,F)=>{let p=document.createElement("button"),A=(pe,Me)=>{let ke=document.createElement(
pe);return Me&&(ke.textContent=Me),p.append(ke),ke};p.type="button",p.className="cb-pad",p.dataset.sonido=te.id,p.dataset.k=Ae(te),te.fondo&&(p.dataset.fondo=""),A("i"),A("b",te.n),A("small");let ue=A("em");if(ue.innerHTML=
yo,ue.hidden=!T.includes(te.id)||E==="favoritos",E==="favoritos"&&!M&&F<9&&!q&&A("kbd","⇧"+(F+1)),p.onclick=()=>q?O(te.id):be(te.id),D.append(p),q&&te.mio){let pe=document.createElement("div");pe.className="cb-mio",pe.
innerHTML='<input type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[Me,ke]=pe.
querySelectorAll("input");Me.value=te.n,ke.checked=!!te.fondo,Me.onchange=()=>{te.n=Me.value.trim()||te.n,xe(te)},ke.onchange=()=>{oe(te.id),te.fondo=ke.checked,xe(te)},pe.lastChild.onclick=()=>Te(te),D.append(pe)}Se(te.
id)});let H=E==="mios"&&!S.length?"Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":E==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una \
canción, el fondo se va.":q?"Toca los que quieras tener a mano. Hasta "+go+".":E==="favoritos"&&!n.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(da),ca(H),a("son-elige").setAttribute("ari\
a-pressed",String(q)),a("son-elige").lastChild.textContent=q?"Listo":E==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(te=>te.setAttribute("aria-pressed",String(te.dataset.
grupo===E)))}let Ze="",da=0,ca=D=>{Ze=D;let n=a("son-nota");n.dataset.tono="",n.textContent=D,n.hidden=!D},la=(D,n)=>{let T=a("son-nota");T.hidden=!1,T.dataset.tono=n||"",T.textContent=D,clearTimeout(da),da=setTimeout(()=>ca(
Ze),6e3)};function Se(D){let n=a("sonidos").querySelector('[data-sonido="'+D+'"]'),T=_(D);if(!n||!T)return;let H=B.get(D),te=n.firstChild;if(n.setAttribute("aria-pressed",String(!!H)),n.toggleAttribute("data-espera",le.has(
D)),n.toggleAttribute("data-sigue",!!H&&!H.dura),n.querySelector("small").textContent=he(T),te.style.transition="none",te.style.transform="",H&&H.dura){let F=(Date.now()-H.desde)/1e3;te.style.transform=`scaleX(${Math.min(
1,F/H.dura)})`,te.offsetWidth,te.style.transition="transform "+Math.max(0,H.dura-F)+"s linear",te.style.transform="scaleX(1)"}}let i=(D,n)=>{let T=a("sonidos").querySelector('[data-sonido="'+D+'"]');T&&(T.setAttribute("a\
ria-pressed","true"),setTimeout(()=>Se(D),n*1e3))},R=D=>{E=D,o.grupoSon=D,w(),$e(),Y()};function O(D){let n=k().slice(),T=n.indexOf(D);if(T>=0)n.splice(T,1);else if(n.length>=go){la("Ya tienes "+go+". Quita uno para pone\
r otro.","ojo");return}else n.push(D);o.favs=n,w();let H=a("sonidos").scrollTop;$e(),a("sonidos").scrollTop=H}let Z=(D,n)=>new Promise((T,H)=>{let te=indexedDB.open("af-cabina",1);te.onupgradeneeded=()=>te.result.createObjectStore(
"sonidos",{keyPath:"id"}),te.onerror=()=>H(te.error),te.onsuccess=()=>{let F=te.result,p=F.transaction("sonidos",D),A=n(p.objectStore("sonidos"));p.oncomplete=()=>{F.close(),T(A&&A.result)},p.onabort=p.onerror=()=>{F.close(),
H(p.error)}}}),xe=({id:D,n,d:T,fondo:H,gana:te,blob:F,cuando:p})=>Z("readwrite",A=>A.put({id:D,n,d:T,fondo:H,gana:te,blob:F,cuando:p,mio:!0})).catch(()=>la("No se pudo guardar en este equipo.","mal"));async function Te(D){
oe(D.id),S=S.filter(n=>n!==D),U.delete(D.id),o.favs&&(o.favs=o.favs.filter(n=>n!==D.id),w()),$e(),await Z("readwrite",n=>n.delete(D.id)).catch(()=>{})}function oa(D){let n=D.getChannelData(0),T=D.numberOfChannels>1?D.getChannelData(
1):n,H=Math.round(D.sampleRate*.4),te=0,F=0;for(let p=0;p<n.length;p+=H>>1){let A=0,ue=Math.min(n.length,p+H);for(let pe=p;pe<ue;pe++){let Me=n[pe],ke=T[pe];A+=Me*Me+ke*ke;let Ye=Math.max(Math.abs(Me),Math.abs(ke));Ye>F&&
(F=Ye)}te=Math.max(te,A/(2*H))}return Math.min(6,.26/(Math.sqrt(te)+1e-6),1.3/(F+1e-6))}async function ya(D){d();let n=0,T=null;for(let H of D){if(H.size>_s){la("«"+H.name+"» pesa demasiado: hasta 30 MB.","mal");continue}
la("Preparando «"+H.name+"»…");try{let te=await Be(await H.arrayBuffer()),F="mio-"+Date.now().toString(36)+n,p=(H.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);
T={id:F,n:p.charAt(0).toUpperCase()+p.slice(1),d:te.duration<60?Math.max(1,Math.round(te.duration))+" s":Math.round(te.duration/60)+" min",fondo:te.duration>45,gana:oa(te),blob:H,cuando:Date.now(),mio:!0},await xe(T),S.push(
T),U.set(F,te),n++}catch{la("«"+H.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}n&&(E="mios",o.grupoSon=E,w(),$e(),ua(),la(n===1?"«"+T.n+"» quedó en «Míos».":n+" sonidos quedaron en «M\
íos»."))}Z("readonly",D=>D.getAll()).then(D=>{S=(D||[]).sort((n,T)=>n.cuando-T.cuando),$e()}).catch(()=>{});function ua(){let D=a("son-g"),n=D.querySelector("[aria-pressed=true]");n&&D.scrollTo({left:n.offsetLeft-D.offsetLeft-
(D.clientWidth-n.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(D=>{D.onclick=()=>{R(D.dataset.grupo),ua()}}),a("son-elige").onclick=()=>{q=!q,$e()},a("son-mas").querySelector(
"input").onchange=D=>{let n=[...D.target.files];D.target.value="",n.length&&ya(n)},a("e-vol").value=o.volSon==null?80:o.volSon,a("e-vol").oninput=D=>{o.volSon=Number(D.target.value),w(),u&&f.gain.setTargetAtTime(ge(),u.currentTime,
.03)},a("e-fon").value=o.volFon==null?80:o.volFon,a("e-fon").oninput=D=>{o.volFon=Number(D.target.value),w(),u&&l.gain.setTargetAtTime(Je(),u.currentTime,.03)},E=["favoritos",...pn.map(D=>D[0])].includes(o.grupoSon)?o.grupoSon:
"favoritos",$e(),{conectar:na,preparar:Y,tocar:be,parar:oe,pararTodo:Ge,pararFondo:Qe,nivelar:ce,fondo:Le,acompana:J,alistarFondo:()=>de(V()).catch(()=>{}),suenan:()=>G?0:B.size,largo:()=>[...B.values()].some(D=>!D.dura||
D.dura>2.5),probar:D=>{G=D,Ge(.05)},favorito:D=>{let n=k()[D];n&&be(n)},_:()=>({vivos:[...B.keys()],hechos:U.size,pide:[...le],fallo:[...v],grupo:E,favs:k(),mios:S.map(D=>({id:D.id,n:D.n,gana:D.gana,fondo:D.fondo})),fondo:(Le()||
{}).id||"",volumen:f?f.gain.value:0,baja:h?h.gain.value:1})}}var $i=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],Os=["Suave","Normal","Fuerte"],Fi=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${Vi(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${$i.map(([a,o,w])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${o}</b><small>${w}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${Os.map((a,o)=>`<button type="button" data-fuerza="${o}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,Rs=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,wo=new WeakMap;async function Hi(e){if(!wo.has(e)){let a=URL.createObjectURL(new Blob([Rs],{type:"text/javas\
cript"}));wo.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await wo.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function Ns(e,a){let o=Math.
round(a*e.sampleRate),w=e.createBuffer(2,o,e.sampleRate);for(let d=0;d<2;d++){let M=w.getChannelData(d),y=0;for(let u=0;u<o;u++){let m=u/o,f=.5*Math.pow(1-m,1.5)+.05;y+=(Math.random()*2-1-y)*f,M[u]=y/Math.sqrt(f)*Math.pow(
10,-3*m)*Math.min(1,u/500)}}return w}function Is(e){let a=e.sampleRate*3,o=e.createBuffer(1,a,e.sampleRate),w=o.getChannelData(0);for(let d=0;d<a;d++)w[d]=(Math.random()*2-1)*.1;for(let d=0;d<46;d++){let M=Math.floor(Math.
random()*(a-300)),y=Math.pow(Math.random(),3)*1.6+.25;for(let u=0;u<120;u++)w[M+u]+=(Math.random()*2-1)*y*Math.exp(-u/16)}return o}var Us=e=>{let a=new Float32Array(1025);for(let o=0;o<1025;o++)a[o]=Math.tanh(e*(o/512-1))/
Math.tanh(e);return a};function Vs(e,a,o,w){let d=E=>{let q=e.createGain();return q.gain.value=E,q},M=d(1),y=d(1),u=[],m=(E,q,S,fe)=>{let ne=e.createBiquadFilter();return ne.type=E,ne.frequency.value=q,S!=null&&(ne.Q.value=
S),fe!=null&&(ne.gain.value=fe),ne},f=(...E)=>{E.reduce((q,S)=>(q.connect(S),S))},l=(E,q)=>{let S=e.createDynamicsCompressor();return S.threshold.value=E,S.knee.value=10,S.ratio.value=q,S.attack.value=.004,S.release.value=
.16,S},h=E=>{let q=e.createWaveShaper();return q.curve=Us(E),q.oversample="2x",q},N=!1,G=.06;if(a==="locutor")f(M,m("lowshelf",160,null,[3,5,7][o]),m("peaking",390,1,[-2,-3,-4][o]),m("peaking",3300,.9,[2.5,4,5.5][o]),m("\
highshelf",9500,null,[1,2,3][o]),l(-30,4),d([.8,.72,.64][o]),y);else if(a==="templo"){N=!0,G=3.2;let E=e.createDelay(.1),q=e.createConvolver();E.delayTime.value=.022,q.buffer=Ns(e,3),f(M,E,m("highpass",220),m("lowpass",5200),
q,d([.45,.85,1.5][o]),y)}else if(a==="eco"){N=!0,G=4;let E=e.createDelay(1),q=d([.3,.42,.55][o]),S=m("lowpass",3200),fe=m("highpass",240);E.delayTime.value=.33,f(M,S,fe,E,d([.34,.5,.68][o]),y),E.connect(q),q.connect(S)}else if(a===
"telefono")f(M,m("highpass",430),m("highpass",430),m("lowpass",3e3),m("lowpass",3e3),m("peaking",1700,1,5),l(-26,6),d([1.4,2.2,3.4][o]),h([1.2,2,3.2][o]),d([.66,.39,.26][o]),y);else if(a==="antigua"){let E=e.createDelay(
.05),q=e.createOscillator(),S=d(5e-4),fe=e.createBufferSource(),ne=d([.1,.17,.28][o]),U=m("highpass",520);E.delayTime.value=.008,q.frequency.value=.9,q.connect(S),S.connect(E.delayTime),q.start(),fe.buffer=Is(e),fe.loop=
!0,fe.start(),f(M,l(-28,5),d([1.8,2.8,4.4][o]),h([1.6,2.6,4][o]),E,U,m("highpass",520),m("lowpass",2500),m("lowpass",2500),m("peaking",1150,1.1,4),d([.56,.4,.31][o]),y),fe.connect(ne),ne.connect(U),u.push(q,fe)}else a===
"profunda"&&(w.parameters.get("r").value=[.87,.8,.73][o],f(M,w,m("lowshelf",170,null,3),m("peaking",2600,.8,3),d(.8),y),G=.08);return{e:M,s:y,seco:N,cola:G,quitar:()=>{u.forEach(E=>{try{E.stop()}catch{}});try{y.disconnect(),
a==="profunda"&&w.disconnect()}catch{}}}}function Gi({anota:e,$:a,O:o,recordar:w,motor:d,pintar:M,yo:y,movil:u,mesa:m}){let f=null,l,h,N,G,E,q=!1,S=0,fe=!1,ne={id:o.voz==="locutor"?"locutor":"natural",rama:null,grave:null},
U={id:"natural",rama:null,grave:null},W=()=>q?U:ne,le=Bi({$:a,O:o,recordar:w,motor:d,movil:u,pintar:M,agachar:Y=>m().agachar(Y),frenar:()=>m().frenar(),calla:()=>m().hacerSitio(),anota:e}),B=(Y,be)=>a("p-voz").querySelectorAll(
Y).forEach(be),v=Y=>{let be=(o.fuerza||{})[Y];return be==null?1:be},k=(Y,be,Fe)=>{let ae=f.currentTime,oe=Y.gain,ye=oe.value;oe.cancelScheduledValues(ae),oe.setValueAtTime(ye,ae),oe.linearRampToValueAtTime(be,ae+Fe)};function P(Y){
f=Y.ctx,l=Y.G,h=l(1),ne.seco=l(1),ne.sale=l(1),N=l(1),G=l(1),E=l(1),U.seco=l(1),U.sale=l(0),h.connect(ne.seco),ne.seco.connect(ne.sale),ne.sale.connect(G),G.connect(E),U.seco.connect(U.sale),U.sale.connect(E),N.connect(Y.
maestro);let be=le.conectar(Y,N);return f.audioWorklet?Hi(f).then(Fe=>{ne.grave=Fe,ne.id==="profunda"&&re(ne)}).catch(_):_(),ne.id!=="natural"&&re(ne),{entra:h,sale:ne.sale,oreja:E,sonidos:be}}let _=()=>{fe=!0,B("[data-v\
oz=profunda]",Y=>{Y.hidden=!0}),W().id==="profunda"&&K("natural")};function re(Y){if(!f)return;let be=Y.rama;if(Y.rama=null,be)try{k(be.e,0,.03),be.seco||k(be.s,0,.03),setTimeout(()=>{(!Y.rama||Y.rama.id!=="profunda"||be.
id!=="profunda")&&be.quitar();try{h.disconnect(be.e)}catch{}},be.cola*1e3+60)}catch{}if(Y.id!=="natural"&&(Y.id!=="profunda"||Y.grave)){if(be&&be.id==="profunda"&&Y.id==="profunda"){Y.rama=be,Y.grave.parameters.get("r").
value=[.87,.8,.73][v(Y.id)],k(be.e,1,.03),k(be.s,1,.03);return}Y.rama=Vs(f,Y.id,v(Y.id),Y.grave),Y.rama.id=Y.id,Y.rama.e.gain.value=0,h.connect(Y.rama.e),Y.rama.s.connect(Y.sale),k(Y.rama.e,1,.03)}k(Y.seco,!Y.rama||Y.rama.
seco?1:0,.03)}function K(Y){let be=W();Y===be.id||Y==="profunda"&&fe||(be.id=Y,q||(o.voz=Y,w()),re(be),de(),M())}function ge(Y){if(Y!==q){if(d(),clearTimeout(S),le.probar(Y),q=Y,Y)U.id=ne.id,h.connect(U.seco),!U.grave&&!fe&&
Hi(f).then(be=>{U.grave=be,q&&U.id==="profunda"&&re(U)}).catch(()=>{}),re(U),k(N,0,.01);else{U.id="natural",re(U);try{h.disconnect(U.seco)}catch{}S=setTimeout(()=>k(N,1,.03),260)}k(U.sale,Y?1:0,.04),k(G,Y?0:1,.04),de(),M()}}
let Je=()=>{let Y=U.id;ge(!1),K(Y)};function na(Y,be){let Fe=0,ae=0,oe="",ye=!1,Ge=0,Ie=0;Y.addEventListener("pointerdown",Le=>{Le.button||(d(),oe=W().id,ye=!1,ae=performance.now(),Ge=Le.clientX,Ie=Le.clientY,clearTimeout(
Fe),Fe=setTimeout(()=>{ye=!0,K(be)},Le.pointerType==="mouse"?0:80))});let ce=Le=>{if(!ae)return;clearTimeout(Fe);let V=performance.now()-ae>450;ae=0,Le.type==="pointercancel"?ye&&K(oe):K(V?oe:oe===be?"natural":be)};Y.addEventListener(
"pointermove",Le=>{ae&&performance.now()-ae<350&&Math.hypot(Le.clientX-Ge,Le.clientY-Ie)>14&&ce({type:"pointercancel"})}),Y.addEventListener("pointerup",ce),Y.addEventListener("pointercancel",ce),Y.addEventListener("cont\
extmenu",Le=>Le.preventDefault()),Y.addEventListener("click",Le=>{Le.detail===0&&(d(),K(W().id===be?"natural":be))})}let Be="";function we(Y){if(Y){if(Be)return;Be=W().id==="eco"?"natural":W().id,d(),K("eco")}else Be&&(K(
Be),Be="")}function de(){let Y=y(),be=W();B("[data-voz]",Le=>Le.setAttribute("aria-pressed",String(Le.dataset.voz===be.id))),a("fuerza").hidden=be.id==="natural",B("[data-fuerza]",Le=>Le.setAttribute("aria-pressed",String(
Number(Le.dataset.fuerza)===v(be.id))));let Fe=a("e-prueba"),ae=a("e-sacar"),oe=q?Y.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis audífonos»":Y.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes\
 tú; los oyentes, no",ye=Y.graba?"Ponerlo":"Sacar al aire",Ge=ye+": "+Re(U.id);Fe.hidden=!Y.aire,Fe.firstChild.checked=q,Fe.dataset.si=String(q),a("p-efectos").dataset.prueba=a("p-voz").dataset.prueba=String(q),Fe.querySelector(
"small").textContent!==oe&&(Fe.querySelector("small").textContent=oe),ae.hidden=!q||U.id===ne.id,ae.setAttribute("aria-label",Ge),ae.textContent!==ye&&(ae.textContent=ye);let Ie="Un toque lo deja puesto. Apretado, dura l\
o que aprietes."+(Y.aire||Y.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),ce=a("e-dice");ce.textContent!==Ie&&(ce.textContent=Ie),a("e-probar").hidden=Y.aire||!Y.abierto}B("[data-voz]",Y=>{
Y.dataset.voz==="natural"?Y.onclick=()=>K("natural"):na(Y,Y.dataset.voz)}),B("[data-fuerza]",Y=>{Y.onclick=()=>{o.fuerza=Object.assign({},o.fuerza,{[W().id]:Number(Y.dataset.fuerza)}),w(),re(W()),de()}}),a("e-prueba").firstChild.
onchange=Y=>ge(Y.target.checked),a("e-sacar").onclick=Je;function Re(Y){return($i.find(be=>be[0]===Y)||[])[1]}return de(),{conectar:P,son:le,dejarPrueba:()=>{q&&ge(!1)},tecla:we,pintar:de,voz:K,activa:()=>ne.id,nombre:()=>Re(
ne.id),quitar:()=>{ge(!1),K("natural")},acabo:()=>{ge(!1),le.pararTodo(.3),ne.id!=="locutor"&&K("natural")},_:()=>({activa:W().id,enAire:ne.id,prueba:q,nivel:v(W().id),son:le._(),grave:!!ne.grave,aire:N?N.gain.value:1})}}var Bs=[1875,2344,2812],Eo=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,Hs=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Qi=e=>new Promise(a=>setTimeout(a,e)),Wi=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function $s(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),o=a?a[1]:e,w=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+o:(Eo.test(o)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(o)?"Parlantes":o)+(w?" · "+w:"")}function Ji({$:e,O:a,recordar:o,motor:w,suave:d,hoja:M,cerrarHoja:y,avisar:u,pintar:m,abrirMic:f,yo:l}){let h=null,N=null,G=null,E=null,q=!1,S=!1,fe=!1,ne="",U="",W="",le=0,B=[],v=()=>a.
volOido==null?100:a.volOido,k=(Se,i)=>{Se.textContent!==i&&(Se.textContent=i)};function P(Se){h=Se.ctx,N=Se.G(1),G=Se.G(0),E=Se.G(v()/100);let i=Se.limitador();return Se.voz.connect(G),G.connect(N),N.connect(i),i.connect(
E),E.connect(h.destination),Je(),N}function _(Se){Se=Se.filter(R=>R.kind==="audiooutput"&&R.label);let i=Se.find(R=>R.deviceId==="default");B=Se.filter(R=>R.deviceId&&!/^(default|communications)$/.test(R.deviceId)).map(R=>({
id:R.deviceId,t:R.label,n:$s(R.label),base:!!i&&i.label.endsWith(R.label)})),Je()}let re=()=>B.find(Se=>Se.id===a.salida)||B.find(Se=>Se.base)||{id:"",t:"",n:""},K=()=>B.length>1&&!!(h&&h.setSinkId),ge=()=>[a.salida||""].
concat(l().mics.map(Se=>Se.id),B.map(Se=>Se.id)).join("|");async function Je(){if(!h||!h.setSinkId)return;let Se=B.some(i=>i.id===a.salida)?a.salida:"";if(h.sinkId!==Se){try{await h.setSinkId(Se)}catch{if(Se)try{await h.
setSinkId("")}catch{}}h.state!=="running"&&h.resume().catch(()=>{})}}let na=Se=>{Se.setSinkId&&B.some(i=>i.id===a.salida)&&Se.setSinkId(a.salida).catch(()=>{})};function Be(Se,i){let R=(Z,xe)=>{let Te=document.createElement(
"option");Te.value=Z,Te.textContent=xe,Se.appendChild(Te)},O=B.find(Z=>Z.base);R("",O?O.n+" (la de este equipo)":"La de este equipo"),B.forEach(Z=>{Z!==O&&R(Z.id,Z.n)}),Se.value=B.some(Z=>Z.id===a.salida&&Z!==O)?a.salida:
"",Se.onchange=async()=>{a.salida=Se.value,o(),ne="",q&&d(G,0,.005),await Je(),i()}}let we=()=>{let Se=l().flujo,i=Se&&Se.getAudioTracks()[0].getSettings().echoCancellation;return!!i&&i!=="false"},de=()=>S||q||!!a.oirme&&
!fe,Re=()=>{l().flujo&&a.modo!=="mesa"&&!we()&&!de()&&f(!0)};async function Y(Se){if(S||l().ocupado)return;if(q){a.oirme=!1,o(),Fe();return}a.oirme=!0,o(),S=!0,fe=!1,w(),m();let i="";try{if((!l().flujo||we())&&!await f(!!l().
flujo))return;i=l().fase==="lista"?await ae():ne===ge()||Eo.test(re().t)?"bien":"aire"}finally{S=!1,m()}i==="bien"?be():i==="bocina"?(fe=!0,Re(),Se?u("Eso suena por la bocina. Conecta tus audífonos para oírte."):oe("bo\
cina")):i==="aire"?oe("aire"):Se||u("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function be(){l().flujo&&(q=!0,fe=!1,ne=ge(),J=Le=he=Ae=0,ce.length=0,d(G,1,.04),m(),
setTimeout(m,1600))}function Fe(){q=!1,G&&d(G,0,.008),m(),l().fase==="lista"&&Re()}async function ae(){for(let ua=0;ua<12&&!l().senal;ua++)await Qi(100);if(!l().senal)return"sordo";let Se=l().crudo,i=new Float32Array(Se.
frequencyBinCount),R=h.sampleRate/Se.fftSize,O=Bs.map(ua=>Math.round(ua/R)),Z=h.currentTime+.14,xe=[];Se.smoothingTimeConstant=0,O.forEach((ua,D)=>{let n=h.createOscillator(),T=h.createGain(),H=Z+D*.17;n.frequency.value=
ua*R,T.gain.setValueAtTime(0,H),T.gain.linearRampToValueAtTime(.13,H+.012),T.gain.setValueAtTime(.13,H+.09),T.gain.exponentialRampToValueAtTime(4e-4,H+.27),n.connect(T),T.connect(h.destination),n.start(H),n.stop(H+.3)});
for(let ua=performance.now()+1250;performance.now()<ua;await Qi(15))Se.getFloatFrequencyData(i),xe.push({t:h.currentTime,nota:O.map(D=>Math.max(i[D-1],i[D],i[D+1])),lado:O.map(D=>Math.max(i[D-5],i[D+5]))});if(xe.length<20)
return"sordo";let Te=ua=>ua.sort((D,n)=>D-n)[ua.length>>1],oa=a.fuga&&a.fuga.con===ge()?Math.min(-40,a.fuga.db+8):-66,ya=0;le=-99;for(let ua=0;ua<.6;ua+=.015){let D=O.map((n,T)=>{let H=Z+T*.17+ua,te=xe.filter(A=>A.t>=H+.02&&
A.t<=H+.1),F=xe.filter(A=>A.t>=H-.075&&A.t<=H-.01);if(!te.length||!F.length)return 0;let p=Te(te.map(A=>A.nota[T]));return p>oa&&p-Te(te.map(A=>A.lado[T]))>8&&p-Te(F.map(A=>A.nota[T]))>8?p:0}).filter(Boolean);D.length>ya&&
(ya=D.length,le=Math.min(...D),W=ya+" de 3, "+Math.round(le)+" dB, "+Math.round(ua*1e3)+" ms")}return ya||(W="ninguno"),ya>1?"bocina":"bien"}function oe(Se){let i=()=>{y(),a.oirme=!1,o()},R=()=>{y(),q&&(q=!1,d(G,0,.008)),
Y()},O=()=>{y(),fe=!1,we()?f(!0).then(be):be()},[Z,xe,Te]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tu\
s audífonos</b> y prueba otra vez.</p>",[["Ahora no",i],["Sí, son audífonos",()=>{a.fuga={con:ge(),db:Math.round(le)},o(),O()}],["Probar otra vez",R,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",l().fase==="gra\
ba"?"<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{i(),Re()}],["Sí, oírme",
O,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(l().fase==="lis\
ta"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",l().fase==="lista"?[["Cerrar",y],["Probar",R,"fuerte"]]:[["Entendido",y,"fuerte"]]]}[Se];M(Z,xe+(K()?'<label>Por dónde escucho<select id="cb-salida">\
</select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),Te),e("salida")&&Be(e("salida"),()=>{(Se!=="aire"||Eo.test(re().t))&&R()})}function ye(){U||(U=ge()),q&&
d(G,0,.005)}function Ge(){let Se=U!==ge();if(U="",Je(),!Se){q&&d(G,1,.05);return}let i=q;q=!1,ne="",fe=!1,m(),l().fase==="lista"?a.oirme&&l().flujo&&setTimeout(()=>{!q&&a.oirme&&Y(!0)},700):i&&(u("Cambiaron tus audífonos\
. Cuando los tengas puestos, toca «Oírme»."),fe=!0,Re())}let Ie=new Float32Array(512),ce=[],Le=0,V=0,J=0,Qe=0,Q=0,Ae=0,he=0;function $e(Se){if(!q){ce.length=0;return}let i=l().crudo;i.smoothingTimeConstant=0,i.getFloatFrequencyData(
Ie);let R=8,O=1e-12,Z=0;for(let oa=8;oa<420;oa++)O+=Math.pow(10,Ie[oa]/10),Ie[oa]>Ie[R]&&(R=oa);let xe=10*Math.log10(O);if(J){if(Se-J>150&&(Q=Math.min(Q,xe)),Se-J<560)return;if(J=0,ce.length=0,Le=-30,Q>Qe-10){Ae=Se+Math.
min(9e4,4e3*Math.pow(3,he++)),d(G,1,.05);return}q=!1,fe=!0,ne="",m(),u("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Re();return}ce.push(xe),ce.length>12&&ce.shift(),Qe=ce.reduce((oa,ya)=>oa+
ya,0)/ce.length;for(let oa=R-2;oa<=R+2;oa++)Z+=Math.pow(10,Ie[oa]/10);Le=Ie[R]>-34&&Z>.8*O&&Math.abs(R-V)<2?Le+1:Math.min(Le,0),V=R;let Te=Se>Ae&&ce.length===12&&Qe>-42&&Math.max(...ce)-Math.min(...ce)<8;(Le>=4||Te)&&(Te||
(Qe=xe),J=Se,Q=0,d(G,0,.004))}let Ze=()=>Hs.test(re().t)||!!h&&(h.baseLatency||0)+(h.outputLatency||0)>.15;function da(){let Se=e("oirme"),i=l();Se.setAttribute("aria-checked",String(q)),Se.dataset.prueba=String(S),k(Se.
querySelector("b"),S?"Un momento…":q?"Te estás oyendo":"Oírme en mis audífonos"),k(Se.querySelector("small"),S?i.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":q?i.mudo?i.fase==="graba"?"Solo \
tú: tu voz no se graba":"Solo tú: los oyentes no te escuchan":Ze()?"Sin cable te llega un poco tarde":i.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),e("oidos-ma\
s").hidden=!q&&v()===100,e("oido-no").hidden=!q}e("oirme").onclick=()=>Y(),e("oido-no").onclick=()=>oe("nada"),e("voido").value=v(),e("voido").oninput=Se=>{a.volOido=Number(Se.target.value),o(),E&&d(E,a.volOido/100,.03)};
let ca=null,la=null;return{conectar:P,leer:_,por:na,oye:()=>q,sinEco:de,alternar:Y,antes:ye,cambio:Ge,vigilar:$e,pintar:da,revisar:Je,abierto:()=>{a.oirme&&!q&&l().fase==="lista"&&Y(!0)},cerrado:()=>{q=!1,G&&d(G,0,.008)},
_:()=>{N&&!ca&&(ca=h.createAnalyser(),ca.fftSize=2048,E.connect(ca),la=new Float32Array(2048));let Se=0;if(ca){ca.getFloatTimeDomainData(la);for(let i of la)Se=Math.max(Se,Math.abs(i))}return{si:q,probando:S,bocina:fe,eco:we(),
oye:Se,medida:W,sale:re().n,salidas:B.map(i=>i.n)}}}}function Fs(){let a=new DataView(new ArrayBuffer(160044)),o=(w,d)=>{for(let M=0;M<d.length;M++)a.setUint8(w+M,d.charCodeAt(M))};o(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,8e4*2,!0);for(let w=0;w<8e4;w++)a.setInt16(44+w*2,Math.round(66*Math.sin(2*
Math.PI*20*w/8e3)),!0);return new Blob([a.buffer],{type:"audio/wav"})}function Yi(e){let a=null,o=!1,w=null,d=0,M=0,y=0,u=null,m="",f=!1;function l(){if(!a){a=new Audio(URL.createObjectURL(Fs())),a.loop=!0,a.addEventListener(
"pause",()=>{o&&setTimeout(()=>{o&&a.paused&&a.play().catch(()=>{})},250)});try{a.load()}catch{}}}function h(){l(),E=null,q=!1,m="",o=!0,a.play().catch(()=>{}),ne()}let N=()=>{m="";let _=navigator.mediaSession;if(_)try{_.
metadata=null,_.playbackState="none",["play","pause","nexttrack"].forEach(re=>_.setActionHandler(re,null))}catch{}};function G(){o=!1,a&&a.pause(),W(),u=null,f=!1,N()}let E=null,q=!1,S=0;function fe(_,re){if(o)return;let K=navigator.
mediaSession;if(re){q&&a.pause(),E=null,q=!1,m="";return}if(!_){q?(q=!1,a.pause(),S=Date.now(),K&&(K.playbackState="paused")):E&&Date.now()-S>6e5&&(E=null,N());return}if(E=_,(!q||a.paused)&&(q=!0,l(),a.play().catch(()=>{})),
!K)return;K.playbackState="playing";let ge=_.t+"|"+_.a+"|"+!!_.otra;if(ge!==m){m=ge;try{K.metadata=new MediaMetadata({title:_.t,artist:_.a||"Avivando el Fuego Radio",album:"Cabina · Avivando el Fuego",artwork:[{src:_.foto||
e.foto}]});let Je=()=>{E&&E.alterna(),setTimeout(e.otraVez,200)};K.setActionHandler("play",Je),K.setActionHandler("pause",Je),K.setActionHandler("nexttrack",_.otra?()=>E&&E.otra&&E.otra():null)}catch{}}}function ne(){let _=navigator.
mediaSession;if(!_||!o)return;let re=e.yo(),K=re.pausa?"Grabación en pausa":re.graba?"Estás grabando":"Estás al aire",ge=re.pausa?"Toca para seguir":re.cancion?"Suena «"+re.cancion.t+"»":re.mudo?"Micrófono cerrado":
"Tu micrófono está abierto";if(K+ge!==m){m=K+ge;try{_.metadata=new MediaMetadata({title:K,artist:ge,album:"Avivando el Fuego Radio",artwork:[{src:re.cancion&&re.cancion.art||e.foto}]}),_.playbackState="playing";let Je=()=>{
e.yo().graba?e.pausar():e.mesa().alternar(),a.play().catch(()=>{})};_.setActionHandler("play",Je),_.setActionHandler("pause",Je),_.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function U(){try{let _=URL.createObjectURL(
new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),re=new Worker(_);re.onmessage=B,w=()=>{re.terminate(),URL.revokeObjectURL(_)}}catch{let re=setInterval(B,200);w=()=>clearInterval(re)}}let W=()=>{
w&&(w(),w=null)};function le(){let _=f&&e.son().fondo();u={en:Date.now(),nada:0,sinVoz:0,canciones:[],fondo:_?_.n:"",fondoEn:_?Date.now():0,cedida:!1},d=0,y=Date.now(),f=!1,w||U()}function B(){let _=Date.now(),re=e.yo();
if(!u||!re.aire){W();return}e.mirar(),ne();let K=Math.min(_-y,2e3);if(y=_,!re.mudo&&!re.voz&&(u.sinVoz+=K),!(u.cedida||re.parado)){if(u.fondoEn&&re.habla>u.fondoEn&&(u.fondoEn=0,u.fondo="",e.son().pararFondo(5)),re.suena||
re.voz){d=0,u.fondoEn&&!re.voz&&!re.abierto&&e.son().fondo()&&_-u.fondoEn>(window.AF_RATO||18e4)&&(u.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}u.nada+=K,d=d||_,_-d>(e.movil?100:1500)&&_>M&&v(_,re.abierto||re.otra)}}
function v(_,re){M=_+4e3,e.sinPrueba();let K=!re&&u.canciones.length<40&&e.mesa().seguirla();if(K){u.canciones[u.canciones.length-1]!==K.t&&u.canciones.push(K.t),M=_+1500;return}let ge=u;e.son().acompana().then(Je=>{u!==
ge||!Je||(u.fondo=Je.n,u.fondoEn=u.fondoEn||Date.now())},()=>{u===ge&&!u.cedida&&e.yo().aire&&!e.yo().abierto&&(u.cedida=!0,e.ceder())})}function k(){W();let _=u;if(u=null,!_)return null;if(_.cedida){let re=()=>{f=!!e.son().
fondo(),e.retomar()};e.son().acompana().then(re,re)}else f=!!_.fondo&&!!e.son().fondo();return _}function P(){f&&(f=!1,e.son().pararFondo(5))}return{preparar:l,sostener:h,soltar:G,sosteniendo:()=>o,deAqui:fe,sostiene:()=>q,
rotular:ne,sale:le,vuelve:k,habla:P,_:()=>({puesto:o,suena:!!a&&!a.paused,r:u,sueltaFondo:f,dicho:m,aqui:q})}}var it=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,mn=()=>navigator.standalone===!0||!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),Gs=location.
pathname.replace(/(\/dj).*$/,"$1"),Qs="Cabina · Avivando el Fuego",Zi=`
        <div class="cb-app" id="cb-app" hidden><button class="cb-suave" type="button" id="cb-app-poner">${it?"Dejar la Cabina en mi pantalla de inicio":"Poner la Cabina como aplicación"}</button>
        <p class="cb-nota">${it?"Un ícono para abrirla de un toque.":"Con su ícono y su propia ventana, como los demás programas."}</p></div>`,Dn=(e,a)=>{let o=document.createElement(e);return Object.assign(o,a),document.
head.appendChild(o),o},Ws=e=>new Promise(a=>{let o=new Image;o.onload=()=>a(!0),o.onerror=()=>a(!1),o.src=e,setTimeout(()=>a(!1),4e3)});function Xi({$:e,WEB:a,hoja:o,cerrarHoja:w,avisar:d,alAire:M}){let y=()=>{e("app").hidden=
mn()};async function u(){let E=le=>a+"/icons/cabina/"+le,q=await Ws(E("cabina-192.png")),S=(document.querySelector('link[rel="icon"][sizes="192x192"]')||{}).href;if(q&&(document.querySelectorAll('link[rel~="icon"], link[\
rel="apple-touch-icon"]').forEach(le=>le.remove()),Dn("link",{rel:"icon",type:"image/png",href:E("cabina-192.png")}),Dn("link",{rel:"apple-touch-icon",href:E("cabina-180.png")})),Dn("meta",{name:"apple-mobile-web-app-tit\
le",content:"Cabina"}),it||document.querySelector('link[rel="manifest"]'))return;let fe=(le,B,v)=>({src:le,sizes:B+"x"+B,type:"image/png",purpose:v||"any"}),ne=location.origin+Gs,U=(document.querySelector('meta[name="the\
me-color"]')||{}).content||"#12061f",W=q?[fe(E("cabina-192.png"),192),fe(E("cabina-512.png"),512),fe(E("cabina-holgada-512.png"),512,"maskable")]:S?[fe(S,192)]:[];W.length&&Dn("link",{rel:"manifest",href:"data:applicatio\
n/manifest+json,"+encodeURIComponent(JSON.stringify({id:ne,start_url:ne,scope:ne,name:Qs,short_name:"Cabina",description:"Para transmitir y grabar programas de la radio.",lang:"es",display:"standalone",background_color:U,
theme_color:U,categories:["music"],launch_handler:{client_mode:"focus-existing"},icons:W}))})}let m={iphone:["La Cabina en tu iPhone",`<ol class="cb-lista">${/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent)?"<li>Abre esta \
misma página en <b>Safari</b>.</li>":""}<li>Toca <b>Compartir</b> (si no lo ves, está en los tres puntos) y luego <b>Agregar a inicio</b>.</li><li>Si aparece «Abrir como app web», <b>apágalo</b>. Después toca <b>Agregar\
</b>.</li></ol><p>Así el ícono la abre en Safari, y ahí tu voz sigue saliendo cuando pasas a otra aplicación.</p>`],edge:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca los tres punt\
os.</li><li>Entra en <b>Más herramientas</b> y luego en <b>Aplicaciones</b>.</li><li>Toca la opción que empieza con <b>Instalar</b>.</li></ol>'],chrome:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a l\
a derecha, toca los tres puntos.</li><li>Entra en la opción que termina en <b>guardar y compartir</b>.</li><li>Toca la que empieza con <b>Instalar</b>.</li></ol>'],android:["La Cabina como aplicación",'<ol class="cb-li\
sta"><li>Arriba a la derecha, toca los tres puntos.</li><li>Toca <b>Agregar a la pantalla principal</b> y luego <b>Instalar</b>.</li></ol>'],otro:["La Cabina como aplicación","<p>Este navegador no la deja instalar. Ábre\
la en Edge o en Chrome y vuelve a tocar aquí.</p>"]};async function f(){let E=window.__afInstallPrompt;if(E&&!it){window.__afInstallPrompt=null;try{await E.prompt(),await E.userChoice}catch{}y();return}let q=navigator.userAgent,
S=it?"":"<p>Si ya la pusiste, ábrela con su ícono."+(/Android/.test(q)?"":" Si dice «Abrir en…» en vez de «Instalar», es por la aplicación de la radio: quítala, pon la Cabina y vuelve a ponerla.")+"</p>",[fe,ne]=m[it?
"iphone":/Android/.test(q)?"android":/Edg\//.test(q)?"edge":/Chrome\//.test(q)?"chrome":"otro"];o(fe,ne+(ne.includes("<ol")?S:""),[["Entendido",w,"fuerte"]])}window.addEventListener("appinstalled",()=>{y(),d("La Cabina y\
a está en tu equipo. Ábrela con su ícono.")});let l=0,h="Ya estás al aire",N=()=>Date.now()-l<15e3,G=()=>o(h,"<p>La Cabina está abierta y transmitiendo en otra ventana. Vuelve a esa para seguir.</p>",[["Entendido",w,
"fuerte"]]);if(window.BroadcastChannel){let E=new BroadcastChannel("af:cabina"),q=!1;E.onmessage=S=>{if(S.data==="quien")M()&&E.postMessage("yo");else if(S.data==="yo"){let fe=!N();l=Date.now(),fe&&!M()&&G()}else S.data===
"ya"&&(l=0,!e("hoja").hidden&&e("hoja-t").textContent===h&&w())},E.postMessage("quien"),setInterval(()=>{let S=M();(S||q)&&E.postMessage(S?"yo":"ya"),q=S},3e3)}return e("app-poner").onclick=f,y(),u(),{enOtra:N,avisarOtra:G}}var Ki={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},Ao=["guion","mensajes","reportes"],So=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${Ki[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,er=()=>So("guion","Abriendo tu guion…"),ar=()=>So("mensajes","Abr\
iendo los mensajes…"),tr=()=>So("reportes","Abriendo tus reportes…");function nr(e){let{$:a}=e,o={guion:null,mensajes:null,reportes:null},w=!1,d=!1,M=0,y=0,u=0,m="",f=0,l={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function h(B){let v=o[B];if(v&&!v.fallo)return;let k=a("p-"+B),P=k.querySelector(".cb-marco-dice");v&&v.f.remove();let _=document.createElement("iframe"),re=o[B]={f:_,hola:!1,fallo:!1,t:0};_.title=Ki[B],_.
allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",_.src=e.web+"/cabina/"+B+"?incrustado=cabina",P.hidden=!1,P.firstChild.textContent="Abriendo "+l[B]+"…",P.lastChild.hidden=!0;let K=()=>{re.hola||o[B]!==
re||(re.fallo=!0,P.hidden=!1,P.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+l[B]+".",P.lastChild.hidden=!1)};re.t=setTimeout(()=>{re.cargo||K()},15e3),_.onload=()=>{fetch(
_.src,{mode:"no-cors",credentials:"omit"}).then(()=>{re.cargo=!0,re.fallo=!1,P.hidden=!0,B==="mensajes"&&setTimeout(()=>{o[B]===re&&!re.hola&&(re.sinHola=!0,fe())},2500)},()=>{clearTimeout(re.t),K()})},k.append(_)}function N(B,v){
h(B);let k=o[B];k.hola=k.cargo=!1,k.f.src=e.web+"/cabina/"+B+v+"?incrustado=cabina"}let G=(B,v)=>{let k=o[B];if(k&&(k.hola||v.tipo==="guarda"))try{k.f.contentWindow.postMessage(Object.assign({af:"cabina"},v),e.web)}catch{}};
window.addEventListener("message",B=>{if(B.origin!==e.web||!B.data)return;let v=B.data.af,k=o[v];if(!k||B.source!==k.f.contentWindow)return;let P=B.data;if(P.tipo==="hola")k.hola=!0,k.fallo=!1,clearTimeout(k.t),a("p-"+v).
querySelector(".cb-marco-dice").hidden=!0,G(v,{tipo:"hola"}),G(v,ne()),G(v,{tipo:"visible",si:e.seVe(v)}),v==="mensajes"&&fe(),e.hola&&e.hola(v);else if(v==="mensajes"&&P.tipo==="guardado"){let _=E.get(P.id);if(!_)return;
E.delete(P.id),clearTimeout(_.t),P.ok?_.si(P.datos):_.no({motivo:P.motivo||"no"})}else v==="reportes"&&P.tipo==="pide"?e.trae(String(P.que||""),P.datos||{}).then(_=>G(v,{tipo:"trae",id:P.id,ok:!0,datos:_}),_=>G(v,{tipo:"\
trae",id:P.id,ok:!1,motivo:_&&_.cerrada?"cerrada":_&&_.motivo||(navigator.onLine===!1?"red":"no")})):v==="guion"&&P.tipo==="voz"?(w=!!P.quiero,w&&G(v,{tipo:"voz",hablando:d})):v==="guion"&&P.tipo==="pantalla"?e.pantalla(
!!P.completa):v==="mensajes"&&P.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(P.cuantos)||0))):v==="mensajes"&&P.tipo==="ir"&&P.parte==="guion"&&(h("guion"),e.ver("guion"))}),Ao.forEach(B=>{a("p-"+B).querySelector(
"[data-otra-vez]").onclick=()=>h(B)});let E=new Map,q=0;function S(B,v,k){return h("mensajes"),new Promise((P,_)=>{let re=++q,K={si:P,no:_,que:B,datos:v,ida:!1};E.set(re,K),fe(),K.t=setTimeout(()=>{E.delete(re);let ge=o.
mensajes;_({motivo:ge&&ge.cargo&&!ge.hola?"sesion":"red"})},k||25e3)})}function fe(){let B=o.mensajes;B&&(B.hola||B.sinHola)&&E.forEach((v,k)=>{v.ida||(v.ida=!0,G("mensajes",{tipo:"guarda",id:k,que:v.que,datos:v.datos}))})}
let ne=()=>Object.assign({tipo:"estado"},e.yo());function U(){if(!o.guion&&!o.mensajes&&!o.reportes)return;let B=e.yo(),v=[B.alAire,B.desde,B.microfono,B.cancion].join("|"),k=Date.now();if(v===m&&!(B.cancion&&k-f>5e3))return;
m=v,f=k;let P=ne();Ao.forEach(_=>G(_,P))}function W(B){if(!w)return;let v=Date.now();B?(M=M||v,y=v):d||(M=0);let k=d;!d&&M&&v-M>=150?d=!0:d&&v-y>=700&&(d=!1,M=0),(d!==k||d&&v-u>1e3)&&(u=v,G("guion",{tipo:"voz",hablando:d}))}
function le(B){for(let v of Ao){let k=B.includes(v),P=a("p-"+v);k&&h(v),P.dataset.si!==String(k)&&(P.dataset.si=String(k),P.setAttribute("aria-hidden",String(!k)),G(v,{tipo:"visible",si:k}))}}return{abrir:h,irA:N,mostrar:le,
estado:U,voz:W,correo:S,sesion:()=>{let B=o.mensajes;return!!(B&&B.hola)},_:()=>({guion:!!o.guion,mensajes:!!o.mensajes,reportes:!!(o.reportes&&o.reportes.hola),cartas:E.size,holaG:!!(o.guion&&o.guion.hola),holaM:!!(o.mensajes&&
o.mensajes.hola),habla:d,quiereVoz:w})}}function or(){let e=[],a=!1,o=0,w=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(d){e.push(d),w()},cerrar(d){let M=e.lastIndexOf(d);M<0||(e.splice(M,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let y=!1;try{y=history.state&&history.state.af}catch{}y&&(o++,setTimeout(()=>{o=0},700),history.back())},0))},atras(){if(o)return o--,!0;if(!e.length)return a=!1,!1;a=!1;let d=e.pop();return d()===!1&&e.push(d),e.length&&
w(),!0},hay:()=>e.length}}var Pn={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},yt=(e,a)=>e==="ogg"?.02:Pn[e].cuadro/a;async function Mo(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(sr(a,e))).supported)return a}catch{}return null}var sr=(e,a)=>({codec:Pn[e].codec,sampleRate:a,numberOfChannels:2,bitrate:Pn[e].
kbps*1e3});function Co(e,a,o,w){let d=0,M=new AudioEncoder({error:w,output:(y,u)=>{let m=u&&u.decoderConfig&&u.decoderConfig.description,f=new Uint8Array(y.byteLength);y.copyTo(f),o(f,m?new Uint8Array(m.buffer?m.buffer.slice(
m.byteOffset,m.byteOffset+m.byteLength):m.slice(0)):null)}});return M.configure(sr(e,a)),{poner(y){let u=y.length/2,m=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:u,timestamp:Math.round(
d/a*1e6),data:y});d+=u,M.encode(m),m.close()},cola:()=>M.encodeQueueSize,turno:()=>new Promise(y=>{M.addEventListener("dequeue",y,{once:!0}),setTimeout(y,400)}),acabar:()=>M.flush().then(()=>{try{M.close()}catch{}}),cerrar:()=>{
try{M.close()}catch{}}}}function ir(e){let a=Math.tan(Math.PI*1681.974450955533/e),o=.7071752369554196,w=Math.pow(10,3.999843853973347/20),d=Math.pow(w,.4996667741545416),M=1+a/o+a*a,y=[(w+d*a/o+a*a)/M,2*(a*a-w)/M,(w-d*a/
o+a*a)/M,2*(a*a-1)/M,(1-a/o+a*a)/M];a=Math.tan(Math.PI*38.13547087602444/e);let u=.5003270373238773,m=1+a/u+a*a,f=[1,-2,1,2*(a*a-1)/m,(1-a/u+a*a)/m],l=new Float64Array(4);return h=>{let N=y[0]*h+l[0];return l[0]=y[1]*h-y[3]*
N+l[1],l[1]=y[2]*h-y[4]*N,h=N,N=f[0]*h+l[2],l[2]=f[1]*h-f[3]*N+l[3],l[3]=f[2]*h-f[4]*N,N}}function ko(e,a){let o=ir(a),w=ir(a),d=yt(e,a)*a,M=0,y=0,u=0,m=d,f=0,l={pico:[],fuerza:[],ahora:0,poner(h){let N=h.length/2;for(let G=0;G<
N;G++){let E=h[G],q=h[N+G],S=Math.max(E<0?-E:E,q<0?-q:q);S>M&&(M=S);let fe=o(E),ne=w(q);y+=fe*fe+ne*ne,u++,f++,f>=m&&(l.pico.push(Js(M)),l.fuerza.push(y/u),l.ahora=M,M=y=u=0,m+=d)}}};return l}var Js=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),qo=e=>e?(e-255)/3:-90;function jo(e,a,o=0,w=e.length){let d=Math.max(1,Math.round(.4/a)),M=Math.max(1,Math.round(.1/a)),y=[],u=N=>-.691+10*Math.log10(N||1e-12);if(w-o<d){
let N=0;for(let G=o;G<w;G++)N+=e[G];return u(N/Math.max(1,w-o))}for(let N=o;N+d<=w;N+=M){let G=0;for(let E=0;E<d;E++)G+=e[N+E];y.push(G/d)}let m=N=>N.reduce((G,E)=>G+E,0)/N.length,f=y.filter(N=>u(N)>-70);if(!f.length)return-90;
let l=u(m(f))-10,h=f.filter(N=>u(N)>l);return u(m(h.length?h:f))}function lr(e,a){let o=0;for(let u of e)u>o&&(o=u);if(qo(o)<-50)return[0,e.length];let w=Math.max(117,o-114),d=u=>e[u]>w&&(e[u+1]>w||e[u-1]>w),M=0,y=e.length-
1;for(;M<y&&!d(M);)M++;for(;y>M&&!d(y);)y--;return[Math.max(0,M-Math.round(.12/a)),Math.min(e.length,y+1+Math.round(.35/a))]}function Ys(e,a){let o=Math.round(e*.005),w=1-Math.exp(-1/(e*.12)),d=new Float32Array(o),M=new Float32Array(
o),y=new Float32Array(o).fill(1),u=new Float32Array(o).fill(1),m=0,f=o,l=1,h=1,N=-1,G=0;return(E,q,S,fe,ne,U)=>{for(let W=0;W<S;W++){let le=Math.max(Math.abs(E[W]),Math.abs(q[W])),B=le>a?a/le:1;if(u[m]=B,B<=h)h=B,N=G+o;else if(G>=
N){h=1;for(let k=0;k<o;k++)u[k]<h&&(h=u[k]);N=h<1?G+1:G+o}l=h<l?h:l+(h-l)*w,f+=l-y[m],y[m]=l;let v=f/o;fe[U+W]=d[m]*v,ne[U+W]=M[m]*v,d[m]=E[W],M[m]=q[W],m=(m+1)%o,G++}}}async function cr({f:e,hz:a,desc:o,tramos:w,gana:d,
cuadros:M,alir:y,sigue:u}){e==="ogg"&&(a=48e3);let m=Math.round(yt(e,a)*a),f=yt(e,a)*1e6,l=Math.round(a*.005),h=Math.round(a*.008),N=Ys(a,.89),G={datos:[],tam:[],desc:o},E=[],q=0,S=0,fe=[],ne=null,U=0,W=l,le=0,B=0,v=0;for(let[
K,ge]of w){let Je=Math.min(K,2);E.push({d:(q+Je)*m,h:(q+Je+ge-K)*m}),q+=Je+ge-K,S+=(ge-K)*m}let k=K=>{ne=ne||K},P=Co(e,a,(K,ge)=>{G.tam.push(K.length),fe.push(K),ge&&(G.desc=ge),e==="m4a"&&fe.length>1500&&(G.datos.push(new Blob(
fe)),fe=[])},k),_=(K,ge,Je)=>{let na=new Float32Array(Je),Be=new Float32Array(Je);N(K,ge,Je,na,Be,0);let we=Math.min(W,Je),de=Math.min(Je-we,S-U);if(W-=we,de<=0)return;let Re=new Float32Array(de*2);Re.set(na.subarray(we,
we+de)),Re.set(Be.subarray(we,we+de),de),U+=de,P.poner(Re)},re=new AudioDecoder({error:k,output:K=>{try{let ge=K.numberOfFrames,Je=Math.round(K.timestamp*a/1e6),na=new Float32Array(ge),Be=new Float32Array(ge);for(K.copyTo(
na,{planeIndex:0,format:"f32-planar"}),K.copyTo(Be,{planeIndex:K.numberOfChannels>1?1:0,format:"f32-planar"});le<E.length&&E[le].h<=Je;)le++;for(let we=le;we<E.length&&E[we].d<Je+ge;we++){let de=E[we],Re=Math.max(0,de.d-
Je),Y=Math.min(ge,de.h-Je),be=de.h-de.d;if(!(Y<=Re)){for(let Fe=Re;Fe<Y;Fe++){let ae=Je+Fe-de.d,oe=ae<h||be-ae<=h?Math.min(1,(ae+1)/h,(be-ae)/h)*d:d;na[Fe]*=oe,Be[Fe]*=oe}_(na.subarray(Re,Y),Be.subarray(Re,Y),Y-Re)}}}catch(ge){
k(ge)}finally{K.close()}}});re.configure({codec:Pn[e].codec,sampleRate:a,numberOfChannels:2,...o?{description:o}:{}});for(let[K,ge]of w)for await(let Je of M(K-Math.min(K,2),ge)){if(ne||u&&!u())break;for(re.decode(new EncodedAudioChunk(
{type:"key",timestamp:Math.round(v*f),duration:Math.round(f),data:Je})),v++,re.decodeQueueSize>40&&await new Promise(na=>{re.addEventListener("dequeue",na,{once:!0}),setTimeout(na,400)});P.cola()>40&&!ne;)await P.turno();
y&&performance.now()-B>120&&(B=performance.now(),y(v/q),await new Promise(na=>setTimeout(na)))}if(!ne)try{await re.flush()}catch(K){k(K)}try{re.close()}catch{}if(ne||u&&!u())throw P.cerrar(),ne||new Error("parado");for(;U<
S;)_(new Float32Array(1024),new Float32Array(1024),1024);if(await P.acabar(),ne)throw ne;return G.datos=G.datos.concat(fe),G}var Tt=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),ur=e=>new TextEncoder().encode(e),St=(...e)=>Uint8Array.
from(e),Zt=(...e)=>{let a=new Uint8Array(e.length*2),o=new DataView(a.buffer);return e.forEach((w,d)=>o.setUint16(d*2,w)),a},Ia=(...e)=>To(e),To=e=>{let a=new Uint8Array(e.length*4),o=new DataView(a.buffer);for(let w=0;w<
e.length;w++)o.setUint32(w*4,e[w]);return a},zt=(...e)=>{let a=new Uint8Array(e.reduce((w,d)=>w+d.length,0)),o=0;for(let w of e)a.set(w,o),o+=w.length;return a},Na=(e,...a)=>{let o=zt(...a);return zt(Ia(o.length+8),Tt(e),
o)},rr=[65536,0,0,0,65536,0,0,0,1073741824],xn=48;function Lo({hz:e,desc:a,tam:o,partes:w,d={}}){let M=o.length,y=M*1024/e,u=Math.round(y*1e3),m=o.reduce((W,le)=>W+le,0),f=Math.round(m*8/Math.max(y,.1)),l=(W,le)=>zt(St(W,
128,128,128,le.length),le),h=Na("esds",Ia(0),l(3,zt(Zt(1),St(0),l(4,zt(St(64,21,0,0,0),Ia(Math.round(f*1.3),f),l(5,a))),l(6,St(2))))),N=Math.ceil(M/xn),G=M%xn,E=[];N-(G?1:0)>0&&E.push(1,xn,1),G&&E.push(N,G,1);let q=(W,le)=>le?
Na(W,Na("data",Ia(1,0),ur(le))):St(),S=Na("udta",Na("meta",Ia(0),Na("hdlr",Ia(0,0),Tt("mdirappl"),Ia(0,0),St(0)),Na("ilst",q("©nam",d.titulo),q("©ART",d.artista),q("©alb",d.album),q("©day",d.fecha)))),fe=W=>{let le=new Array(
N),B=W;for(let v=0,k=0;v<N;v++){le[v]=B;for(let P=0;P<xn&&k<M;P++)B+=o[k++]}return Na("moov",Na("mvhd",Ia(0,0,0,1e3,u,65536),Zt(256,0),Ia(0,0,...rr,0,0,0,0,0,0,2)),Na("trak",Na("tkhd",Ia(7,0,0,1,0,u,0,0),Zt(0,0,256,0),Ia(
...rr,0,0)),Na("mdia",Na("mdhd",Ia(0,0,0,e,M*1024),Zt(21956,0)),Na("hdlr",Ia(0,0),Tt("soun"),Ia(0,0,0),Tt("Sonido\0")),Na("minf",Na("smhd",Ia(0,0)),Na("dinf",Na("dref",Ia(0,1),Na("url ",Ia(1)))),Na("stbl",Na("stsd",Ia(0,
1),Na("mp4a",St(0,0,0,0,0,0),Zt(1),Ia(0,0),Zt(2,16,0,0),Ia(e*65536),h)),Na("stts",Ia(0,1,M,1024)),Na("stsc",Ia(0,E.length/3,...E)),Na("stsz",Ia(0,0,M),To(o)),Na("stco",Ia(0,N),To(le)))))),S)},ne=Na("ftyp",Tt("M4A "),Ia(0),
Tt("M4A mp42isom")),U=ne.length+fe(0).length+8;return new Blob([ne,fe(U),Ia(m+8),Tt("mdat"),...w],{type:"audio/mp4"})}var Zs=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let o=a<<24;for(let w=0;w<8;w++)o=o&2147483648?
o<<1^79764919:o<<1;e[a]=o>>>0}return e})();function zo({hz:e,desc:a,cuadros:o,d:w={}}){let d=(Date.now()&2147483647)>>>0,M=[],y=0,u=(q,S,fe)=>{let ne=[];for(let v of fe){let k=v.length;for(;k>=255;)ne.push(255),k-=255;ne.
push(k)}let U=new Uint8Array(27+ne.length+fe.reduce((v,k)=>v+k.length,0)),W=new DataView(U.buffer);U.set(Tt("OggS")),U[5]=q,W.setUint32(6,S>>>0,!0),W.setUint32(10,Math.floor(S/4294967296),!0),W.setUint32(14,d,!0),W.setUint32(
18,y++,!0),U[26]=ne.length,U.set(ne,27);let le=27+ne.length;for(let v of fe)U.set(v,le),le+=v.length;let B=0;for(let v=0;v<U.length;v++)B=(B<<8^Zs[(B>>>24^U[v])&255])>>>0;W.setUint32(22,B,!0),M.push(U)},m=q=>St(q&255,q>>
8&255,q>>16&255,q>>24&255),f=a&&a.length>=19?a[10]|a[11]<<8:312,l=q=>{let S=ur(q);return zt(m(S.length),S)},h=[["TITLE",w.titulo],["ARTIST",w.artista],["ALBUM",w.album],["DATE",w.fecha]].filter(q=>q[1]).map(q=>l(q[0]+"="+
q[1]));u(2,0,[zt(Tt("OpusHead"),St(1,2,f&255,f>>8),m(e),St(0,0,0))]),u(0,0,[zt(Tt("OpusTags"),l("Cabina"),m(h.length),...h)]);let N=[],G=0,E=0;return o.forEach((q,S)=>{let fe=Math.floor(q.length/255)+1;(G+fe>250||N.length>=
50)&&(u(0,E*960,N),N=[],G=0),N.push(q),G+=fe,E++,S===o.length-1&&u(4,E*960,N)}),new Blob(M,{type:"audio/ogg"})}var Xs=3,dr=90,Ks=3*3600,el=-14,al=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,pr=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,mr=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,br='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',hr=e=>`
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
  </div></div>`;function tl(){let e={piezas:new Map,trozos:new Map},a=null,o=!1,w=()=>a||(a=new Promise((y,u)=>{let m=indexedDB.open("af-grabaciones",1);m.onerror=()=>u(m.error),m.onblocked=()=>u(new Error("ocupada")),m.
onupgradeneeded=()=>{m.result.createObjectStore("piezas",{keyPath:"id"}),m.result.createObjectStore("trozos",{keyPath:["id","k"]})},m.onsuccess=()=>{let f=m.result;f.onclose=()=>{a=null},f.onversionchange=()=>{f.close(),
a=null},y(f)}}).catch(y=>{throw a=null,y})),d=async(y,u,m)=>{let f=await w();return new Promise((l,h)=>{let N=f.transaction(y,u),G=m(N);N.oncomplete=()=>l(G&&G.result),N.onabort=N.onerror=()=>h(N.error||new Error("no se \
guardó"))})},M=y=>IDBKeyRange.bound([y,0],[y,1e9]);return{sinDisco:()=>o,pieza:y=>(o?Promise.resolve(e.piezas.set(y.id,y)):d(["piezas"],"readwrite",u=>u.objectStore("piezas").put(y))).catch(u=>{throw o=!0,e.piezas.set(y.
id,y),u}),trozo:(y,u)=>o?(e.trozos.set(y.id+":"+y.k,y),Promise.resolve()):d(["piezas","trozos"],"readwrite",m=>(m.objectStore("trozos").put(y),m.objectStore("piezas").put(u))),enMemoria(y){e.trozos.set(y.id+":"+y.k,y)},async piezas(){
let y=[];try{y=await d(["piezas"],"readonly",u=>u.objectStore("piezas").getAll())}catch{}return y.filter(u=>!e.piezas.has(u.id)).concat([...e.piezas.values()])},async trozos(y){let u=[];try{u=await d(["trozos"],"readonly",
f=>f.objectStore("trozos").getAll(M(y)))}catch{}let m=[...e.trozos.values()].filter(f=>f.id===y&&!u.some(l=>l.k===f.k));return u.concat(m).sort((f,l)=>f.k-l.k)},async borrar(y){e.piezas.delete(y),[...e.trozos.keys()].forEach(
u=>{u.indexOf(y+":")===0&&e.trozos.delete(u)});try{await d(["piezas","trozos"],"readwrite",u=>(u.objectStore("trozos").delete(M(y)),u.objectStore("piezas").delete(y)))}catch{}}}}var bn=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),o=Math.floor(e/60)%60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},hn=e=>e.reduce((a,[o,w])=>a+w-o,0);function Do(e,a,o){let w=[],d=0;for(let[M,y]of e){let u=Math.max(a-d,0),
m=Math.min(o-d,y-M);m>u&&w.push([M+u,M+m]),d+=y-M}return w}var fr=e=>e.reduce((a,[o,w])=>{let d=a[a.length-1];return w>o&&(d&&d[1]===o?d[1]=w:a.push([o,w])),a},[]);function vr(e){let{$:a,I:o,O:w,recordar:d}=e,M=tl(),y=(n,T)=>{
n.textContent!==T&&(n.textContent=T)},u=null,m="vivo",f=null,l=[],h=new WeakSet,N=!1;async function G(){if(!(N||u)){N=!0;try{await E()}finally{N=!1}}}async function E(){e.faltar("");let n=await q();if(!n)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let T=e.yo();if(!T.flujo&&!T.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?S(n):e.esperarVoz(()=>S(
n))}async function q(){let n=e.motor(),T=await Mo(n.sampleRate);if(T)return{ctx:n,f:T,hz:n.sampleRate};let H=await Mo(48e3);if(!H)return null;try{return f=f||new AudioContext({sampleRate:48e3}),{ctx:f,f:H,hz:48e3,puente:!0}}catch{
return null}}function S(n){let T=3,H=0;e.mesa().cerrar(),e.traer();let te=e.entrada(),F=()=>{clearTimeout(H),e.pronto(!1),e.cerrarHoja()},p=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="\
cb-cuenta">3</p><p>Esto <b>no sale al aire</b>. '+(te?"Primero suena tu entrada"+(p?", con tu micrófono cerrado.":" y tu micrófono se abre solo cuando acabe."):p?"Tu micrófono está cerrado: se graban la música y los so\
nidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(p?[["Abrir mi micrófono",()=>{F(),e.habla(),G()}]]:[]).concat(e.hayEntrada()?[[te?"Sin la entrada":"Con mi entrada",
()=>{F(),e.cambiaEntrada(),G()}]]:[],[["Todavía no",F]]));let A=()=>{if(a("hoja").hidden){e.pronto(!1);return}let ue=a("cuenta");ue&&(ue.textContent=T),T-- >0?H=setTimeout(A,1e3):(F(),e.alistarEntrada(te),fe(n))};A()}async function fe({
ctx:n,f:T,hz:H,puente:te}){let F=new Date;e.faltar(""),e.motor(),te&&n.resume().catch(()=>{});try{if(!h.has(n)){let A=URL.createObjectURL(new Blob([al],{type:"text/javascript"}));await n.audioWorklet.addModule(A),URL.revokeObjectURL(
A),h.add(n)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let p=u={p:{id:"g"+F.getTime().toString(36),creada:F.getTime(),late:Date.now(),estado:"graba",
f:T,hz:H,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};p.mide=ko(T,H),p.cada=Math.round(Xs/yt(T,H)),U(p),p.nodo=new AudioWorkletNode(
n,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),p.nodo.port.onmessage=A=>{if(A.data==="fin"){p.fin&&p.fin();return}if(!p.cerrado){p.mide.poner(
A.data);try{p.com.poner(A.data)}catch(ue){W(p,ue)}}},p.nada=n.createGain(),p.nada.gain.value=0,p.de=te?n.createMediaStreamSource(e.chorro()):e.nodo(),p.de.connect(p.nodo),p.nodo.connect(p.nada),p.nada.connect(n.destination),
e.fase("graba"),p.nodo.port.postMessage(1),e.ponerEntrada(),e.atras.abrir(ne),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),M.pieza(p.p).catch(()=>le(p)),e.despierta(),e.pintar()}
let ne=()=>(Je(),!1),U=n=>{n.com=Co(n.p.f,n.p.hz,(T,H)=>{H&&!n.p.desc&&(n.p.desc=H),n.tam.push(T.length),n.buf.push(T),n.buf.length>=n.cada&&B(n)},T=>W(n,T))};function W(n,T){n.mal||u!==n||(n.mal=String(T&&T.message||T),
k().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function le(n){n.avisado||(n.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigue,\
 pero no cierres la página hasta guardarla en la radio."))}function B(n){let T=n.buf.length;if(!T)return n.cola;for(;n.mide.pico.length<n.van+T;)n.mide.pico.push(0),n.mide.fuerza.push(0);let H=n.van,te={id:n.p.id,k:n.k++,
d:H,b:new Blob(n.buf),tam:Uint16Array.from(n.tam.slice(H,H+T)),pico:Uint8Array.from(n.mide.pico.slice(H,H+T)),fuerza:Float32Array.from(n.mide.fuerza.slice(H,H+T))};n.buf=[],n.van+=T,n.p.n=n.van,n.p.late=Date.now(),n.lista||
(n.p.tramos[n.p.tramos.length-1][1]=n.van);let F=Object.assign({},n.p,{tramos:n.p.tramos.map(p=>p.slice())});return n.cola=n.cola.then(()=>M.trozo(te,F)).catch(()=>{M.enMemoria(te),le(n)}),n.cola}let v=()=>{if(!u)return 0;
let n=u.p.tramos,T=u.pausa?0:u.mide.pico.length-n[n.length-1][1];return(hn(n)+Math.max(0,T))*yt(u.p.f,u.p.hz)};async function k(){let n=u;if(n){if(n.pausa){for(;u===n&&!n.lista;)await new Promise(T=>setTimeout(T,40));return}
n.pausa=!0,n.cancion=!!e.mesa().cancion(),n.cancion&&e.mesa().alternar(),e.pintar(),ua(),await new Promise(T=>{n.fin=T,n.nodo.port.postMessage(0),setTimeout(T,400)}),n.fin=null,n.cerrado=!0;try{await n.com.acabar()}catch{}
n.mide.pico.length=n.mide.fuerza.length=Math.min(n.mide.pico.length,n.tam.length),B(n),n.p.tramos[n.p.tramos.length-1][1]=n.van,n.p.tramos=fr(n.p.tramos),n.p.tramos.length||(n.p.tramos=[[0,0]]),n.quitado=[],await n.cola,
n.lista=!0,ua(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}let P=!1;async function _(){if(!P){P=!0,ua();try{await re()}finally{P=!1,ua()}}}async function re(){let n=u;if(!n||!n.pausa||
!n.lista)return;be(),e.faltar("");let T=e.yo();if(!T.mudo&&(!T.flujo||Date.now()-T.conSenal>1500)&&!await e.abrirMic(!0))return u!==n?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra\
 vez, o toca «Seguir» y graba solo con música."));if(u!==n)return;let H=n.tam.length,te=n.mide=ko(n.p.f,n.p.hz);te.pico=new Array(H).fill(0),te.fuerza=new Array(H).fill(0),U(n),n.p.tramos.push([H,H]),n.pausa=n.lista=n.
cerrado=!1,n.mal="",n.quitado=[],e.motor(),n.nodo.port.postMessage(1),n.cancion&&!e.mesa().cancion()&&e.mesa().alternar(),n.cancion=!1,e.despierta(),e.pintar(),ua()}function K(n){let T=u;if(!T||!T.lista)return;be();let H=Math.
round(n/yt(T.p.f,T.p.hz)),te=T.p.tramos,F=hn(te);T.quitado.push(te),T.p.tramos=Do(te,0,Math.max(0,F-H)),T.p.tramos.length||(T.p.tramos=[[0,0]]),M.pieza(Object.assign({},T.p)).catch(()=>{}),ua(),e.pintar()}function ge(){let n=u;
!n||!n.quitado.length||(be(),n.p.tramos=n.quitado.pop(),M.pieza(Object.assign({},n.p)).catch(()=>{}),ua(),e.pintar())}async function Je(){let n=u;if(!n)return;if(e.despide()){e.despideYa();return}if(await k(),u!==n)return;
let T=v(),H=()=>{e.cerrarHoja(),Be(n)};if(T>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${bn(T)}</b>. Ya está guardada en este equipo.</p>${e.hayDespedida()?"<p>Con <b>Despedirme</b> se graba tu música de despe\
dida y termina sola.</p>":""}`,[["Seguir grabando",()=>{e.cerrarHoja(),_()}]].concat(e.hayDespedida()?[["Terminar ya",H],["Despedirme",()=>{e.cerrarHoja(),na(n)},"fuerte"]]:[["Sí, terminar",H,"fuerte"]]));return}Be(n)}async function na(n){
e.voz(!0),await _(),u===n&&!n.pausa&&e.despedirse(async()=>{u===n&&(await k(),u===n&&Be(n))})}async function Be(n){be(),u=null,e.atras.cerrar(ne);try{n.de.disconnect(n.nodo),n.nodo.disconnect(),n.nada.disconnect()}catch{}
n.com.cerrar();let T=hn(n.p.tramos)*yt(n.p.f,n.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),ua(),T<.5){await M.borrar(n.p.id),e.contarle("No quedó nada grabado.");return}n.p.estado=
"lista",n.p.tipo=T<=dr?"jingle":"programa",await M.pieza(n.p).catch(()=>{}),await oa(),he(n.p)}function we(){!u||u.pausa||e.sigueFuera()||(u.sola=!0,k())}function de(){!u||!u.sola||(u.sola=!1,e.contarle(u.corto?"Otra apl\
icación usó el sonido y la grabación quedó en pausa. Lo que dijiste después no se grabó: toca «Seguir grabando».":"La grabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».",!0),u.corto=
!1)}function Re(){!u||u.pausa||(u.sola=u.corto=document.hidden,k(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo y toca «Seguir grabando»."))}let Y=null;function be(){
let n=Y;if(n){Y=null,clearInterval(n.t),n.a.pause();try{n.g.disconnect(),n.l.disconnect()}catch{}URL.revokeObjectURL(n.u),ua()}}function Fe(n,T,H,te,F){be();let p=e.motor(),A=new Audio(URL.createObjectURL(n)),ue=p.createGain(),
pe=p.createDynamicsCompressor();pe.threshold.value=-2,pe.knee.value=0,pe.ratio.value=20,pe.attack.value=.002,pe.release.value=.1,ue.gain.value=Math.pow(10,(te||0)/20),p.createMediaElementSource(A).connect(ue),ue.connect(
pe),pe.connect(e.casa());let Me=Y={a:A,g:ue,l:pe,u:A.src,t:0},ke=()=>{Y===Me&&(be(),F&&F(null))};return A.onended=A.onerror=ke,A.onloadedmetadata=()=>{T>0&&(A.currentTime=T)},Me.t=setInterval(()=>{Y===Me&&(A.currentTime>=
H-.02&&A.currentTime>T?ke():F&&F(A.currentTime))},40),A.play().catch(ke),ua(),Me}async function ae(n){let T=await M.trozos(n.id);if(!T.length&&n.n>0&&(await new Promise(qe=>setTimeout(qe,400)),T=await M.trozos(n.id),!T.length))
throw new Error("no se pudo leer");let H=[],te=[],F=[],p=[];for(let qe of T){p.push(H.length);for(let Pe=0;Pe<qe.tam.length;Pe++)H.push(qe.tam[Pe]),te.push(qe.pico[Pe]),F.push(qe.fuerza[Pe])}let A=fr(n.tramos.map(([qe,Pe])=>[
Math.min(qe,H.length),Math.min(Pe,H.length)]));!A.length&&H.length&&(A=n.tramos=[[0,H.length]]);let ue=qe=>[].concat(...A.map(([Pe,ze])=>qe.slice(Pe,ze))),pe=-1,Me=null,ke=null;async function*Ye(qe,Pe){let ze=Math.max(0,
p.findIndex((aa,r)=>qe<(r+1<p.length?p[r+1]:H.length)));for(let aa=qe;aa<Pe;aa++){for(;ze+1<p.length&&aa>=p[ze+1];)ze++;if(pe!==ze){Me=new Uint8Array(await T[ze].b.arrayBuffer()),ke=[0];for(let C of T[ze].tam)ke.push(ke[ke.
length-1]+C);pe=ze}let r=aa-p[ze];yield Me.subarray(ke[r],ke[r+1])}}function ea(qe){let Pe=[];for(let[ze,aa]of qe)T.forEach((r,C)=>{let I=Math.max(ze,p[C]),X=Math.min(aa,p[C]+r.tam.length);if(X<=I)return;let ve=0,Ue=0;for(let se=0;se<
X-p[C];se++)se<I-p[C]&&(ve+=r.tam[se]),Ue+=r.tam[se];Pe.push(r.b.slice(ve,Ue))});return Pe}return{p:n,tam:H,tramos:A,pico:ue(te),fuerza:ue(F),cuadros:Ye,partes:ea,seg:yt(n.f,n.hz)}}let oe=n=>({titulo:n.titulo||Ie(n),artista:n.
tipo==="programa"&&w.habla||"Avivando el Fuego Radio",album:n.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(n.creada-new Date(n.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function ye(n,T,H){
let{f:te,hz:F,desc:p}=n.p;if(te==="m4a")return Lo({hz:F,desc:p,tam:[].concat(...T.map(([ue,pe])=>n.tam.slice(ue,pe))),partes:n.partes(T),d:H});let A=[];for(let[ue,pe]of T)for await(let Me of n.cuadros(ue,pe))A.push(Me.slice());
return zo({hz:F,desc:p,cuadros:A,d:H})}async function Ge(n,T,H,te,F){let p=Do(n.tramos,T,H),A=oe(n.p),{f:ue,hz:pe,desc:Me}=n.p;if(Math.abs(te)<1.2)return ye(n,p,A);let ke=await cr({f:ue,hz:pe,desc:Me,tramos:p,gana:Math.pow(
10,te/20),cuadros:n.cuadros,alir:F});return ue==="m4a"?Lo({hz:pe,desc:ke.desc||Me,tam:ke.tam,partes:ke.datos,d:A}):zo({hz:pe,desc:ke.desc||Me,cuadros:ke.datos,d:A})}let Ie=n=>{let T=new Date(n.creada),H=T.toLocaleDateString(
"es-US",{day:"numeric",month:"long"});return n.tipo==="jingle"?"Jingle del "+H+", "+T.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):w.titulo&&w.titulo.trim()||"Programa del "+H},ce=null,
Le=0,V=0,J=0,Qe=new Map,Q=null,Ae=0;a("ficha").addEventListener("click",n=>{Date.now()-Ae<450&&(Ae=Date.now(),n.stopPropagation(),n.preventDefault())},!0);async function he(n){n.tipo||(n.tipo=hn(n.tramos)*yt(n.f,n.hz)<=dr?
"jingle":"programa");let T;try{T=await ae(n)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(ce=T,Q=null,!ce.pico.length){ce=null,
e.contarle("Esa grabación está vacía."),await M.borrar(n.id),oa();return}n.silencio==null&&(n.silencio=!0),n.pareja==null&&(n.pareja=!0),n.mano==null&&(n.mano=!0),J=0,n.corte?[Le,V]=n.corte:$e(),a("f-nombre").value=n.
titulo||Ie(n),a("ficha").hidden=!1,Ae=Date.now(),e.tapar(!0),e.atras.abrir(ca),a("f-cuerpo").scrollTop=0,la(),requestAnimationFrame(Se),a("f-x").focus({preventScroll:!0})}let $e=()=>{[Le,V]=ce.p.silencio?lr(ce.pico,ce.seg):
[0,ce.pico.length]},Ze=()=>{if(!ce.p.pareja)return 0;let n=jo(ce.fuerza,ce.seg,Le,V);return n<-60?0:Math.max(-12,Math.min(18,el-n))};function da(){if(!a("ficha").hidden){if(be(),ce){ce.p.titulo=a("f-nombre").value.trim();
let n=Qe.get(ce.p.id);(!n||n.mal)&&M.pieza(ce.p).catch(()=>{})}ce=null,Q=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(ca)}}function ca(){let n=ce&&Qe.get(ce.p.id);da(),(!n||n.mal)&&e.contarle("Quedó solo en este \
equipo. Para que suene en la radio, ábrela en «Mis programas» y guárdala.",!0)}function la(){if(!ce)return;let n=ce.p,T=Qe.get(n.id),H=(V-Le)*ce.seg;y(a("f-dura")," de "+bn(H)),y(a("f-va"),bn(Math.max(0,J-Le)*ce.seg)),
a("f-silen").checked=n.silencio,a("f-pareja").checked=n.pareja,a("f-suena").checked=!!n.suena,a("f-mano").checked=!!n.mano,a("f-jingle").hidden=n.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),a("fich\
a").querySelectorAll("[data-tipo]").forEach(ue=>ue.setAttribute("aria-pressed",String(ue.dataset.tipo===n.tipo))),a("f-oye").innerHTML=Y?o.pausa:o.play;let te=ce.pico.length;[["f-de",Le],["f-a",V]].forEach(([ue,pe])=>{let Me=a(
ue);Me.style.left=pe/te*100+"%",Me.setAttribute("aria-valuemin",0),Me.setAttribute("aria-valuemax",Math.round(te*ce.seg)),Me.setAttribute("aria-valuenow",Math.round(pe*ce.seg)),Me.setAttribute("aria-valuetext",bn(pe*ce.seg))}),
a("f-aqui").style.left=Math.max(Le,J)/te*100+"%";let F=!!T&&!T.mal;a("f-cuerpo").dataset.ocupada=String(F);let p=a("f-guarda");p.disabled=F,y(p,F?"Guardando…":T?"Intentar otra vez":"Guardar en la radio");let A=a("f-dic\
e");A.hidden=!T,T&&(y(A,T.t),A.dataset.tono=T.mal?"mal":""),a("f-prog").hidden=!F,F&&(a("f-prog").firstChild.style.transform=`scaleX(${T.n||0})`)}function Se(){if(!ce)return;let n=a("f-pinta"),T=n.clientWidth,H=n.clientHeight,
te=Math.min(window.devicePixelRatio||1,2),F=n.getContext("2d");n.width=T*te,n.height=H*te,F.setTransform(te,0,0,te,0,0);let p=ce.pico.length,A=Math.max(1,Math.floor(T/4)),ue=p/A;for(let pe=0;pe<A;pe++){let Me=0;for(let ea=Math.
floor(pe*ue);ea<Math.max(Math.floor(pe*ue)+1,Math.floor((pe+1)*ue))&&ea<p;ea++)ce.pico[ea]>Me&&(Me=ce.pico[ea]);let ke=Math.max(2,Math.pow(Math.max(0,(qo(Me)+48)/48),1.3)*(H-8)),Ye=(pe+.5)*ue;F.fillStyle=Ye>=Le&&Ye<=V?"#\
ffb347":"rgba(251,238,214,.2)",F.fillRect(pe*4+.5,(H-ke)/2,3,ke)}}let i=()=>{ce.p.corte=[Le,V],J=Math.max(Le,Math.min(V,J)),la(),Se()};function R(n,T){let H=Math.max(1,Math.round(.4/ce.seg));T=Math.round(Math.max(0,Math.
min(ce.pico.length,T))),n==="f-de"?Le=Math.min(T,V-H):V=Math.max(T,Le+H),Le=Math.max(0,Le),be(),i()}["f-de","f-a"].forEach(n=>{let T=a(n);T.addEventListener("pointerdown",H=>{if(!ce||H.button)return;H.preventDefault(),T.
focus({preventScroll:!0});try{T.setPointerCapture(H.pointerId)}catch{}let te=a("f-onda").getBoundingClientRect(),F=A=>R(n,(A.clientX-te.left)/te.width*ce.pico.length),p=()=>{T.removeEventListener("pointermove",F)};T.addEventListener(
"pointermove",F),T.addEventListener("pointerup",p,{once:!0}),T.addEventListener("pointercancel",p,{once:!0})}),T.addEventListener("keydown",H=>{let te={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[H.key];!ce||!te||(H.
preventDefault(),R(n,(n==="f-de"?Le:V)+te/ce.seg))})}),a("f-onda").addEventListener("click",n=>{if(!ce||n.target.closest(".cb-tope"))return;let T=a("f-onda").getBoundingClientRect();J=Math.max(Le,Math.min(V,(n.clientX-T.
left)/T.width*ce.pico.length));let H=!!Y;be(),la(),H&&O()});async function O(){if(!ce)return;if(Y){be(),la();return}let n=ce;Q||(Q=await ye(n,n.tramos,{})),ce===n&&((J<Le||J>=V-2)&&(J=Le),Fe(Q,J*n.seg,V*n.seg,Ze(),T=>{ce===
n&&(J=T==null?Le:T/n.seg,la())}),la())}a("f-oye").onclick=O,a("f-desde").onclick=()=>ce&&R("f-de",J),a("f-hasta").onclick=()=>ce&&R("f-a",J),a("f-silen").onchange=n=>{ce.p.silencio=n.target.checked,be(),$e(),i(),n.target.
checked&&(ce.p.corte=null)},a("f-pareja").onchange=n=>{ce.p.pareja=n.target.checked,be(),la()},a("f-suena").onchange=n=>{ce.p.suena=n.target.checked},a("f-mano").onchange=n=>{ce.p.mano=n.target.checked},a("ficha").querySelectorAll(
"[data-tipo]").forEach(n=>{n.onclick=()=>{let T=a("f-nombre"),H=Ie(ce.p);ce.p.tipo=n.dataset.tipo,(!T.value.trim()||T.value===H)&&(T.value=Ie(ce.p)),la()}}),a("f-nombre").oninput=n=>{ce&&(ce.p.titulo=n.target.value.trim())},
a("f-x").onclick=()=>ca(),window.addEventListener("resize",()=>{ce&&Se()}),a("f-guarda").onclick=()=>{ce.p.titulo=a("f-nombre").value.trim()||Ie(ce.p),xe(ce,Le,V,Ze())},a("f-baja").onclick=async()=>{let n=ce,T=Ze(),H=Le,
te=V;ce.p.titulo=a("f-nombre").value.trim()||Ie(ce.p),y(a("f-baja"),"Preparando…");try{let F=await Ge(n,H,te,T),p=document.createElement("a");p.href=URL.createObjectURL(F),p.download=n.p.titulo.replace(/[\\/:*?"<>|]+/g,
" ").trim()+(n.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(p),p.click(),p.remove(),setTimeout(()=>URL.revokeObjectURL(p.href),6e4)}catch{e.contarle("No se pudo preparar el archivo. Intenta otra vez.")}y(a("f-baj\
a"),"Descargar")};let Z=(n,T)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),ce&&ce.p.id===n.id){let H=M;da(),await H.
borrar(n.id)}else await M.borrar(n.id);await oa(),T&&T()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>Z(ce.p),a("f-otra").onclick=()=>Z(ce.p,()=>{ya("grabar"),G()});async function xe(n,T,H,te){let F=n.
p;if(Qe.has(F.id)&&!Qe.get(F.id).mal)return;let p={t:"Preparando el sonido…",n:0,mal:!1};Qe.set(F.id,p),M.pieza(F).catch(()=>{}),be();let A="",ue=(pe,Me)=>{p.t=pe,p.n=Me,ce&&ce.p.id===F.id&&la(),e.programas().pintar()};
ue(p.t,0);try{p.blob||(p.blob=await Ge(n,T,H,te,ea=>ue("Preparando el sonido… "+Math.round(ea*100)+" %",ea*.3)));let pe=e.programas(),Me=(H-T)*n.seg,ke=await pe.subir({blob:p.blob,tipo:F.tipo,titulo:F.titulo,artista:oe(
F).artista,creada:F.creada,ext:F.f,segundos:Me,alir:(ea,qe)=>ue(qe||"Subiendo a la radio… "+Math.round(ea*100)+" %",.3+ea*.7)});e.guardada({creada:F.creada,id:ke.id,s:Me}),F.tipo==="jingle"&&(F.suena&&await pe.entreCanciones(
ke,!0).catch(()=>{A=" Falta ponerlo entre canciones: toca «Suena entre canciones»."}),F.mano&&e.mesa().ponerSep({id:ke.id,t:F.titulo,a:"Tuyo",s:Math.round(Me),k:""}));let Ye=ce&&ce.p.id===F.id;Ye&&da(),await M.borrar(F.
id),Qe.delete(F.id),await oa(),pe.guardado(ke,F,Ye&&!e.yo().aire,A)}catch(pe){p.mal=!0,ue(pe&&pe.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a salv\
o aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),pe&&pe.cerrada&&e.programas().entrar()}}
let Te=0;async function oa(){let n=await M.piezas(),T=Date.now(),H=!1;for(let te of n)if(te.estado==="graba"&&!(u&&u.p.id===te.id)){if(T-te.late<2e4){clearTimeout(Te),Te=setTimeout(oa,21e3);continue}te.estado="lista",te.
cortada=H=!0,await M.pieza(te).catch(()=>{})}return H&&e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),l=n.filter(te=>te.estado==="lista").sort((te,F)=>F.creada-
te.creada),e.programas().pintar(),ua(),l}function ya(n){m=n,document.getElementById("cb").dataset.para=n,a("para").querySelectorAll("[data-para]").forEach(T=>T.setAttribute("aria-pressed",String(T.dataset.para===n))),e.faltar(
""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(n=>{n.onclick=()=>ya(n.dataset.para)});function ua(){let n=u,T=a("g-pausa");if(T.hidden=!n,a("pausa").hidden=!n||!n.pausa||!n.lista,!n)return;let H=String(
n.pausa);T.dataset.cerrado!==H&&(T.dataset.cerrado=H,T.firstChild.innerHTML=n.pausa?o.punto:o.pausa),y(T.querySelector("b"),n.pausa?"Seguir":"Grabando"),y(T.querySelector("small"),n.pausa?"Llevas "+bn(Math.floor(v())):"T\
oca para pausar"),T.disabled=P||n.pausa&&!n.lista,a("g-dev").hidden=!n.quitado.length;let te=a("g-oir");te.dataset.va!==String(!!Y)&&(te.dataset.va=String(!!Y),te.innerHTML=(Y?o.pausa:o.play)+(Y?"Parar":"Oír el final"))}
a("g-pausa").onclick=()=>D(),a("g-dev").onclick=ge,a("pausa").querySelectorAll("[data-quita]").forEach(n=>{n.onclick=()=>K(Number(n.dataset.quita))}),a("g-oir").onclick=async()=>{let n=u;if(!n||!n.lista)return;if(Y){be();
return}let T=await ae(n.p),H=T.pico.length,te=Math.max(0,H-Math.round(8/T.seg)),F=await ye(T,Do(T.tramos,te,H),{});u===n&&n.pausa&&Fe(F,0,1e9,0)},setInterval(()=>{if(u&&!u.pausa&&v()>Ks){let n=u;e.contarle("Llegaste a tr\
es horas: la grabación se cerró sola. Está a salvo.",!0),k().then(()=>{u===n&&Be(n)})}u&&u.lista&&Date.now()-u.latio>8e3&&(u.latio=u.p.late=Date.now(),M.pieza(Object.assign({},u.p)).catch(()=>{}))},1e3),oa(),ua();let D=()=>u&&
u.pausa?_():k();return{empezar:G,terminar:Je,alternar:D,sale:we,vuelve:de,corte:Re,refrescar:oa,dura:v,abrir:n=>{let T=l.find(H=>H.id===n);T&&he(T)},borrar:Z,para:()=>m,elegir:ya,graba:()=>!!u,enPausa:()=>!!u&&u.pausa,abierta:()=>!a(
"ficha").hidden,oyendo:()=>Y&&ce?{t:a("f-nombre").value.trim()||"Tu grabación",alterna:O}:null,subiendo:()=>[...Qe.values()].some(n=>!n.mal),tecla:n=>n.key!=="Escape"||a("ficha").hidden?!1:(ca(),!0),piezas:()=>l.map(n=>({
id:n.id,t:n.titulo||Ie(n),creada:n.creada,s:(n.corte?n.corte[1]-n.corte[0]:hn(n.tramos))*yt(n.f,n.hz),cortada:!!n.cortada,trabajo:Qe.get(n.id)||null})),pintar:ua,_:()=>({para:m,va:u&&{f:u.p.f,hz:u.p.hz,n:u.tam.length,pausa:u.
pausa,lista:u.lista,tramos:u.p.tramos,mal:u.mal},z:ce&&{a:Le,b:V,n:ce.pico.length,gana:Ze(),volumen:jo(ce.fuerza,ce.seg,Le,V)},piezas:l.length,sinDisco:M.sinDisco()})}}var gr=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var On=40,Xt=48e3,xo=24e3,Ar={codec:"opus",sampleRate:Xt,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:On*1e3}},yr=null,Sr=()=>yr||(yr=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(Ar),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:Xt,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),Tr=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},Mr=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},_n=256;function Cr(e,a){let o=e/a;if(o===1)return m=>m;let w=Math.min(1,a/e)*.9,d=Math.ceil(10/w),M=new Float32Array(2*d*(_n+1));for(let m=0;m<=_n;m++)for(let f=0;f<2*d;f++){let l=f-
d+1-m/_n,h=Math.PI*w*l;M[m*2*d+f]=Math.abs(l)<d?w*(h?Math.sin(h)/h:1)*(.5+.5*Math.cos(Math.PI*l/d)):0}let y=new Float32Array(d-1),u=d-1;return m=>{let f=new Float32Array(y.length+m.length);f.set(y),f.set(m,y.length);let l=new Float32Array(
Math.max(0,Math.ceil((f.length-d-u)/o)));for(let G=0;G<l.length;G++){let E=u+G*o,q=Math.floor(E),S=Math.round((E-q)*_n)*2*d,fe=q-d+1,ne=0;for(let U=0;U<2*d;U++)ne+=f[fe+U]*M[S+U];l[G]=ne}let h=u+l.length*o,N=Math.floor(h)-
d+1;return y=f.slice(N),u=h-N,l}}var kr=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),ol=[-1,-1,-1,-1,2,4,6,8];function qr(e,a){let o=kr[e.i],w=(o>>3)+(a&4?o:0)+(a&2?o>>1:0)+(a&1?o>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-w:w))),e.i=Math.max(0,Math.min(88,e.i+ol[a&7]))}function il(e,a){let o=new Uint8Array(3+Math.ceil(e.length/2));new DataView(o.buffer).setInt16(0,a.v,!0),o[2]=a.i;for(let w=0;w<e.length;w++){
let d=kr[a.i],M=Math.max(-32768,Math.min(32767,Math.round(e[w]*32767)))-a.v,y=0;M<0&&(y=8,M=-M),M>=d&&(y|=4,M-=d),M>=d>>1&&(y|=2,M-=d>>1),M>=d>>2&&(y|=1),qr(a,y),o[3+(w>>1)]|=w&1?y<<4:y}return o}function rl(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},o=new Float32Array((e.length-3)*2);for(let w=0;w<o.length;w++){let d=e[3+(w>>1)];qr(a,w&1?d>>4:d&15),o[w]=a.v/32768}return o}var wr=null,Er=null,jr=e=>(Er!==
e&&(Er=e,wr=e.audioWorklet.addModule(URL.createObjectURL(new Blob([gr],{type:"text/javascript"})))),wr);async function Lr(e,a,o){await jr(e);let w=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),d={v:0,i:0},M=!1,y=!1,u=null,m=!1,f=0,l=null,h=new Float32Array(0),N=()=>{l=Cr(e.sampleRate,y&&!m?Xt:xo),h=new Float32Array(0)};return w.port.onmessage=({data:G})=>{if(!M||!l)return;let E=y&&!m,q=(E?Xt:xo)*On/1e3,
S=l(G),fe=new Float32Array(h.length+S.length);fe.set(h),fe.set(S,h.length);let ne=0;for(;ne+q<=fe.length;ne+=q){let U=fe.slice(ne,ne+q);if(!E){o({opus:!1,datos:il(U,d)});continue}(!u||u.state!=="configured")&&(u=new AudioEncoder(
{output:le=>{let B=new Uint8Array(le.byteLength);le.copyTo(B),M&&o({opus:!0,datos:B})},error:()=>{m=!0,N()}}),u.configure(Ar));let W=new AudioData({format:"f32-planar",sampleRate:Xt,numberOfFrames:q,numberOfChannels:1,timestamp:f+=
On*1e3,data:U});u.encode(W),W.close()}h=fe.slice(ne)},a.connect(w),w.connect(e.destination),{pon(G,E){G===M&&E===y||(y=E,M=G,G&&N(),w.port.postMessage(G))},quita(){M=!1,w.port.onmessage=null;try{a.disconnect(w)}catch{}w.
disconnect(),u&&u.state!=="closed"&&u.close()}}}async function zr(e,a){await jr(e);let o=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),w={},d=null,M=0;o.connect(a);let y=(u,m)=>{let f=(w[m]||
(w[m]=Cr(m,e.sampleRate)))(u);o.port.postMessage(f,[f.buffer])};return{llega(u){if(!u.opus)return y(rl(u.datos),xo);typeof AudioDecoder=="function"&&((!d||d.state!=="configured")&&(d=new AudioDecoder({output:m=>{let f=new Float32Array(
m.numberOfFrames),l=m.sampleRate;m.copyTo(f,{planeIndex:0,format:"f32-planar"}),m.close(),y(f,l)},error:()=>{}}),d.configure({codec:"opus",sampleRate:Xt,numberOfChannels:1})),d.decode(new EncodedAudioChunk({type:"key",timestamp:M+=
On*1e3,data:u.datos})))},quita(){o.disconnect(),d&&d.state!=="closed"&&d.close()}}}var sl={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},ll=1500,cl=12e3;function ul(e,a){let o=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!o)return e;let w=o[1],
d=new RegExp("a=fmtp:"+w+" ([^\\r\\n]*)"),M=d.exec(e),y={};(M&&M[1]||"").split(";").forEach(m=>{let[f,l]=m.trim().split("=");f&&(y[f]=l)}),Object.assign(y,a);let u="a=fmtp:"+w+" "+Object.keys(y).map(m=>m+"="+y[m]).join("\
;");return M?e.replace(d,u):e.replace(new RegExp("(a=rtpmap:"+w+" [^\\r\\n]*)"),`$1\r
`+u)}var dl={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Dr(e){let a=new Map,o=new Map,w=new Set,d=i=>o.set(i.id,{aire:i.aire,vol:i.vol}),M=null,y=null,u=!1,m=0,f=0,l=0,h=!0,N=0,G=!1,E=!1,q=null,S="",fe=0,ne=Array.
from(crypto.getRandomValues(new Uint8Array(8)),i=>i.toString(16).padStart(2,"0")).join(""),U=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",W=i=>{y&&y.readyState===1&&y.send(JSON.stringify(i))},le=(i,R)=>W({t:"r",a:i,
r:R}),B=()=>[...a.values()].filter(i=>i.dentro);function v(i){i&&M&&i.codigo===M.codigo&&y||(M=i,G=!1,k(),i&&P(),e.cambio())}function k(){clearTimeout(l);let i=y;if(y=null,u=!1,i){i.onclose=i.onmessage=null;try{i.close()}catch{}}}
async function P(i){if(clearTimeout(l),!M||(N=await Sr(),!M||y))return;let R;try{R=new WebSocket(U())}catch{return _()}y=R,R.binaryType="arraybuffer",f=Date.now(),R.onopen=()=>W({t:"hola",soy:"cabina",codigo:M.codigo,llave:M.
llave,equipo:ne,toma:!!i,dentro:B().map(O=>O.id)}),R.onmessage=({data:O})=>{if(f=Date.now(),y!==R||O===".")return;if(typeof O!="string"){$e(new Uint8Array(O));return}let Z;try{Z=JSON.parse(O)}catch{return}re(Z)},R.onclose=
O=>{y===R&&(y=null,u=!1,!G&&M&&_(O.code===1012?250:0),e.cambio())}}let _=i=>{clearTimeout(l),l=setTimeout(P,i||Math.min(15e3,500*Math.pow(1.8,m++)))};function re(i){if(i.t==="hola")u=!0,m=0,h=i.pagina,na(!0),ge="",B().forEach(
R=>{R.dicho=""}),e.cambio();else if(i.t==="gente")Be(i.gente);else if(i.t==="salio")Y(i.id,"se fue");else if(i.t==="pagina")h=i.si;else if(i.t==="r"){let R=a.get(i.de);R&&Q(R,i.r||{})}else i.t==="no"&&(i.porque==="hay-ot\
ra"||i.porque==="otra"?(G=!0,i.porque==="otra"&&[...a.keys()].forEach(R=>Y(R,""))):(M=null,e.vencida()),e.cambio())}let K=null,ge="",Je=()=>B().length>0||e.yo().fase!=="lista";function na(i){let R=Je();(i||R!==K)&&(K=R,W(
{t:"ocupada",si:R}))}function Be(i){let R=new Set(i.map(O=>O.id));i.forEach(O=>{let Z=a.get(O.id),xe=!Z,Te=o.get(O.id)||{aire:!0,vol:100};if(w.has(O.id)){if(O.dentro){W({t:"saca",id:O.id});return}w.delete(O.id)}Z||(Z={id:O.
id,desde:Date.now(),dentro:!1,aire:Te.aire,vol:Te.vol,mic:!0,mano:!1,pantalla:!0,camara:!1,n:O.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,ms:0},a.set(O.id,Z)),Object.assign(Z,{n:O.n,nombre:O.
nombre,aparato:O.aparato,r:O.r,ausente:0}),O.dentro&&!Z.dentro?de(Z):xe&&e.llego(Z)}),a.forEach(O=>{R.has(O.id)||(O.dentro?O.ausente||(O.ausente=Date.now()):a.delete(O.id))}),e.cambio()}function we(i){let R=a.get(i);if(!(!R||
R.dentro)){if(B().length>=4){e.lleno();return}w.delete(i),W({t:"deja",id:i}),de(R),e.cambio()}}function de(i){i.dentro=!0,i.sin=Date.now(),e.motor(),be(i),na(),e.anota("invitado",{id:i.id,n:i.nombre,si:!0}),i.aire||e.anota(
"invitado-mic",{id:i.id,n:i.nombre,si:!1}),!i.pc&&(ce(i),Ze())}function Re(i){u?W({t:"saca",id:i}):w.add(i),o.delete(i),Y(i,"")}function Y(i,R){let O=a.get(i);if(O){if(a.delete(i),Ge(O),O.dentro){e.anota("invitado",{id:O.
id,n:O.nombre,si:!1}),e.anota("invitado-habla",{id:O.id,n:O.nombre,s:Math.round(O.hablo/1e3)}),O.dentro=!1,R&&e.seFue(O);let Z=O.son;Z&&(Z.suave(Z.vol,0,.05),setTimeout(()=>{[Z.entra,Z.grave,Z.pareja,Z.vol,Z.puerta,Z.fuera,
Z.mezcla,Z.limite].forEach(xe=>{try{xe.disconnect()}catch{}}),a.forEach(xe=>{if(xe.son)try{Z.vol.disconnect(xe.son.mezcla)}catch{}}),he(O);try{e.nodos().maestro.disconnect(Z.fuera)}catch{}try{e.nodos().intimo.disconnect(
Z.mezcla)}catch{}Z.velo&&(Z.velo.srcObject=null)},300))}B().length||(q&&Se(!1),E&&e.solo(O)),na(),Ze(),e.cambio()}}function be(i){if(i.son)return;let R=e.nodos(),{ctx:O}=R,Z=i.son={entra:R.G(1),grave:O.createBiquadFilter(),
pareja:O.createDynamicsCompressor(),vol:R.G(i.vol/100),puerta:R.G(0),fuera:R.G(1),mezcla:R.G(1),limite:R.limitador(),mide:O.createAnalyser(),porPagina:R.G(1),porDirecto:R.G(1),suave:(xe,Te,oa=.03)=>xe.gain.setTargetAtTime(
Te,O.currentTime,oa)};Z.grave.type="highpass",Z.grave.frequency.value=80,Z.pareja.threshold.value=-26,Z.pareja.knee.value=14,Z.pareja.ratio.value=3,Z.pareja.attack.value=.005,Z.pareja.release.value=.25,Z.mide.fftSize=1024,
Z.porDirecto.connect(Z.entra),Z.porPagina.connect(Z.entra),Z.entra.connect(Z.grave),Z.grave.connect(Z.pareja),Z.pareja.connect(Z.vol),Z.vol.connect(Z.mide),Z.vol.connect(Z.puerta),Z.puerta.connect(R.bus),Z.vol.connect(R.
casa),R.maestro.connect(Z.fuera),Z.fuera.connect(Z.mezcla),R.intimo.connect(Z.mezcla),Z.mezcla.connect(Z.limite),a.forEach(xe=>{xe!==i&&xe.son&&xe.dentro&&(Z.vol.connect(xe.son.mezcla),xe.son.vol.connect(Z.mezcla))}),Z.sale=
O.createMediaStreamDestination(),Z.limite.connect(Z.sale),Fe()}function Fe(){let i=e.nodos(),R=e.yo();i&&(B().forEach(O=>{let Z=O.son;Z&&(Z.suave(Z.puerta,O.aire&&!E?1:0,.015),Z.suave(Z.fuera,E?.3:1,.2))}),i.intimo.gain.
setTargetAtTime(E||R.fase==="lista"&&R.mudo?1:0,i.ctx.currentTime,.015),i.musica.gain.setTargetAtTime(E?.3:1,i.ctx.currentTime,.2))}function ae(i){E!==i&&(E=i,Fe(),e.anota("privado",{si:i}),Ze(),e.cambio())}function oe(i,R){
let O=a.get(i);!O||O.aire===R||(O.aire=R,d(O),Fe(),e.anota("invitado-mic",{id:i,n:O.nombre,si:R}),Ze(),e.cambio())}function ye(i,R){let O=a.get(i);O&&(O.vol=R,d(O),O.son&&O.son.suave(O.son.vol,R/100))}function Ge(i){let R=i.
pc;if(i.pc=null,i.directo=!1,clearTimeout(i.reloj),i.reloj=0,R){R.onconnectionstatechange=R.ontrack=R.onicecandidate=null;try{R.close()}catch{}}if(i.src){try{i.src.disconnect()}catch{}i.src=null}i.cuadros=null,Ie(i)}function Ie(i){
let R=i.camara&&i.cuadros||null;i.imagen!==R&&(i.imagen=R,e.cambio())}function ce(i){if(Ge(i),!i.dentro||!u)return;let R=i.intentos=i.intentos%9e3+1,O=i.son,Z;try{Z=new RTCPeerConnection(sl)}catch{return}i.pc=Z,i.intento=
R,i.espera=[],i.lista=!1,i.naciste=Date.now(),Z.onicecandidate=oa=>{oa.candidate&&i.pc===Z&&le(i.id,{k:"camino",n:R,c:oa.candidate.toJSON()})},Z.ontrack=({track:oa})=>{let ya=new MediaStream([oa]);if(oa.kind==="audio"){if(O.
velo||(O.velo=new Audio,O.velo.muted=!0),O.velo.srcObject=ya,O.velo.play().catch(()=>{}),i.src)try{i.src.disconnect()}catch{}i.src=e.nodos().ctx.createMediaStreamSource(ya),i.src.connect(O.porDirecto)}else i.cuadros=ya,Ie(
i)},Z.onconnectionstatechange=()=>{if(i.pc!==Z)return;let oa=Z.connectionState;oa==="connected"?(clearTimeout(i.reloj),i.falla=0,J(i,!0)):oa==="disconnected"?(J(i,!1),clearTimeout(i.reloj),i.reloj=setTimeout(()=>{i.pc===
Z&&Z.connectionState!=="connected"&&ce(i)},2500)):oa==="failed"&&(J(i,!1),Le(i))};let xe=Z.addTransceiver(O.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[O.sale.stream]}),Te=Z.addTransceiver("video",{direction:"\
sendrecv"});i.video=Te.sender,q&&Te.sender.replaceTrack(q.getVideoTracks()[0]).catch(()=>{}),Z.createOffer().then(oa=>Z.setLocalDescription(oa)).then(()=>{i.pc===Z&&le(i.id,{k:"oferta",n:R,sdp:ul(Z.localDescription.sdp,dl)})}).
catch(()=>Le(i)),V(xe.sender,128e3,"high"),V(Te.sender,45e4,"low"),clearTimeout(i.reloj),i.reloj=setTimeout(()=>{i.pc===Z&&Z.connectionState!=="connected"&&Le(i)},cl)}function Le(i){clearTimeout(i.reloj),i.falla=(i.falla||
0)+1,i.reloj=setTimeout(()=>{a.get(i.id)===i&&i.dentro&&!i.directo&&ce(i)},Math.min(6e4,1e3*Math.pow(2,i.falla)))}async function V(i,R,O){try{let Z=i.getParameters();(!Z.encodings||!Z.encodings.length)&&(Z.encodings=[{}]),
Object.assign(Z.encodings[0],{maxBitrate:R,priority:O,networkPriority:O}),await i.setParameters(Z)}catch{}}function J(i,R){i.directo!==R&&(i.sin=Date.now()),i.directo=R;let O=i.son;O&&O.suave(O.porPagina,R?0:1,.04),Ae(i),
e.cambio()}function Qe(i,R){i.sordo!==!!R&&(i.sordo=!!R,i.dentro&&i.sordo&&e.sordo(i))}function Q(i,R){if(R.k==="respuesta"&&i.pc&&R.n===i.intento&&i.pc.signalingState==="have-local-offer"){let O=i.pc;O.setRemoteDescription(
{type:"answer",sdp:String(R.sdp)}).then(()=>{i.lista=!0,i.espera.splice(0).forEach(Z=>O.addIceCandidate(Z).catch(()=>{}))}).catch(()=>Le(i))}else if(R.k==="camino"&&i.pc&&R.n===i.intento)i.lista?i.pc.addIceCandidate(R.c).
catch(()=>{}):i.espera.length<60&&i.espera.push(R.c);else if(R.k==="otra")i.dentro&&Date.now()-(i.naciste||0)>2e3&&ce(i);else if(R.k==="soy")i.mic=R.mic!==!1,Qe(i,R.sordo),i.mano=!!R.mano,i.camara=!!R.camara,Ie(i),i.dicho=
"";else if(R.k==="mic")i.mic=!!R.si,Qe(i,R.sordo);else if(R.k==="mano")i.mano=!!R.si,i.mano&&e.mano(i);else if(R.k==="camara")i.camara=!!R.si,Ie(i);else if(R.k==="pantalla")i.pantalla=!!R.si;else return;e.cambio()}function Ae(i){
let R=i.dentro&&!i.directo&&Date.now()-i.sin>ll&&u&&h&&i.r>0&&N>0;i.porPagina=R,R&&!i.toma&&(i.toma=1,Lr(e.nodos().ctx,i.son.limite,({opus:O,datos:Z})=>{y&&y.readyState===1&&y.bufferedAmount<12e3&&y.send(Tr({opus:O,n:i.n,
cuenta:i.cuenta=(i.cuenta||0)+1,datos:Z}))}).then(O=>{i.toma=O,Ae(i)},()=>{i.toma=null})),i.toma&&i.toma.pon&&i.toma.pon(!!R,N===2&&i.r===2)}function he(i){i.toma&&i.toma.quita&&i.toma.quita(),i.suelta&&i.suelta.quita&&i.
suelta.quita(),i.toma=i.suelta=null}function $e(i){let R=Mr(i);if(!R)return;let O=null;a.forEach(Z=>{Z.n===R.n&&Z.dentro&&(O=Z)}),!(!O||!O.son)&&(O.trozos=(O.trozos||0)+1,O.trozoEn=Date.now(),O.suelta?O.suelta.llega&&O.suelta.
llega(R):(O.suelta=1,zr(e.nodos().ctx,O.son.porPagina).then(Z=>{O.suelta=Z},()=>{O.suelta=null})))}function Ze(){if(!u)return;let i=e.yo(),R=B(),O=i.fase==="aire"||i.fase==="volviendo"?"aire":i.fase==="graba"?"graba":"li\
sta";R.forEach(Z=>{let xe={k:"estado",r:N,fase:O,pausa:!!i.pausa,pronto:i.pronto||"",corte:i.fase==="volviendo",privado:E&&O!=="lista",titulo:i.titulo,tu:Z.aire&&!E,yo:{nombre:i.habla||"",micro:!!i.flujo&&(!i.mudo||E||O===
"lista"),camara:!!q},gente:R.filter(oa=>oa!==Z).map(oa=>({id:oa.id,nombre:oa.nombre,micro:oa.mic&&oa.aire}))},Te=JSON.stringify(xe)+i.plazo;Te!==Z.dicho&&(Z.dicho=Te,le(Z.id,Object.assign(xe,{hace:i.hace,queda:i.queda})))})}
let da=new Float32Array(1024);function ca(){let i=Date.now(),R=!1;if(a.forEach(O=>{if(!O.dentro||!O.son)return;O.son.mide.getFloatTimeDomainData(da);let Z=0;for(let Te of da)Z+=Te*Te;O.db=10*Math.log10(Z/da.length+1e-10),
O.db>-40&&(i-O.habla<500&&(O.hablo+=Math.min(200,i-O.habla)),O.habla=i),i-O.habla<900&&O.aire&&!E&&(R=!0)}),i-fe>220&&a.size){fe=i;let O=e.yo(),Z=B().filter(Te=>i-Te.habla<350).map(Te=>Te.id);O.nivel>-40&&(!O.mudo||E||O.
fase==="lista")&&Z.push("yo");let xe=Z.join();xe!==S&&(S=xe,B().forEach(Te=>le(Te.id,{k:"hablan",l:Z.filter(oa=>oa!==Te.id)})),e.hablan(Z))}return R}setInterval(()=>{if(y&&y.readyState===1)if(Date.now()-f>24e3)try{y.close()}catch{}else
Date.now()-f>9e3&&y.send(".");a.size&&(na(),Ze(),Fe(),a.forEach(i=>{i.dentro&&(Ae(i),i.ausente&&!i.directo&&Date.now()-i.ausente>45e3?Y(i.id,"se cortó"):!i.pc&&!i.reloj&&u&&ce(i),i.directo&&i.pc&&Date.now()-(i.midio||0)>
3e3&&(i.midio=Date.now(),la(i)))}))},500);function la(i){i.pc.getStats().then(R=>{let O=0,Z=0;R.forEach(xe=>{if(xe.type==="candidate-pair"&&xe.nominated&&xe.currentRoundTripTime&&(O=xe.currentRoundTripTime/2),xe.type==="\
inbound-rtp"&&xe.kind==="audio"&&xe.jitterBufferEmittedCount&&(Z=xe.jitterBufferDelay/xe.jitterBufferEmittedCount),xe.type==="inbound-rtp"&&xe.kind==="audio"){let Te=xe.packetsLost||0,oa=(xe.packetsReceived||0)+Te;i.cuentas&&
oa>i.cuentas.t&&(i.pierde=(Te-i.cuentas.p)/(oa-i.cuentas.t)),i.cuentas={p:Te,t:oa}}}),i.ms=Math.round((O+Z)*1e3)}).catch(()=>{})}async function Se(i){return i?(q=await navigator.mediaDevices.getUserMedia({video:{facingMode:"\
user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),q.getVideoTracks()[0].onended=()=>Se(!1)):(q&&q.getTracks().forEach(R=>R.stop()),q=null),B().forEach(R=>{R.video&&R.video.replaceTrack(q?q.getVideoTracks()[0]:
null).catch(()=>{})}),Ze(),e.cambio(),!0}return{pon:v,deja:we,saca:Re,aire:oe,volumen:ye,ponPrivado:ae,ponCamara:Se,medir:ca,traer:()=>{G=!1,k(),P(!0),e.cambio()},baja:i=>{let R=a.get(i);R&&(R.mano=!1,le(i,{k:"mano",si:!1}),
e.cambio())},recado:(i,R)=>(i?[i]:B().map(O=>O.id)).forEach(O=>le(O,{k:"recado",x:R})),cambio:()=>{Fe(),Ze(),na()},cuentas:()=>{B().forEach(i=>{e.anota("invitado-habla",{id:i.id,n:i.nombre,s:Math.round(i.hablo/1e3)}),i.hablo=
0})},empieza:()=>{B().forEach(i=>{i.hablo=0,e.anota("invitado",{id:i.id,n:i.nombre,si:!0}),i.aire||e.anota("invitado-mic",{id:i.id,n:i.nombre,si:!1})}),E&&e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:B,privado:()=>E,
camara:()=>q,invitacion:()=>M,estado:()=>({puesta:u,otra:G,pagina:h,misabe:N}),_:()=>({puesta:u,otra:G,pagina:h,misabe:N,privado:E,equipo:ne,gente:[...a.values()].map(i=>({id:i.id,n:i.n,nombre:i.nombre,r:i.r,dentro:i.dentro,
directo:i.directo,porPagina:!!i.porPagina,trozos:i.trozos||0,db:Math.round(i.db),ms:i.ms,aire:i.aire,mic:i.mic,mano:i.mano,imagen:!!i.imagen,estado:i.pc&&i.pc.connectionState}))})}}var fl=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],pl=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],ml=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],Rn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,bl=Rn('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),hl=Rn('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),vl=Rn('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),gl=Rn('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),xr=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${gl}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${hl}<span>Que te vean</\
span></button></div>
      </section>`,Pr=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${bl}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,_r=`
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" d\
ata-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`,Or=e=>`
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
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${ml.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,Po=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function Rr(e){let{$:a,I:o,hoja:w,cerrarHoja:d,tapar:M,atras:y,motor:u}=e,m=(V,J)=>{V.textContent!==J&&(V.textContent=J)},f="",l=!1,
h=null,N=!1,G=new Set,E=Dr({web:e.web,motor:u,nodos:e.nodos,yo:e.yo,anota:e.anota,cambio:()=>Y(),solo:V=>{h=null,E.ponPrivado(!1),e.yo().fase!=="lista"&&(e.silenciar(!0),e.contarle(V.nombre+" salió. Tu micrófono sigue ce\
rrado: tócalo para hablar."))},hablan:V=>ce(V),llego:V=>{e.timbre(),!e.yo().flujo&&!E.dentro().length&&u(),Y()},lleno:()=>e.contarle("Ya hay cuatro invitados. Saca a uno para que entre otro."),seFue:V=>e.contarle(V.nombre+
" salió del programa.",!0),mano:V=>{e.timbre(),e.contarle(V.nombre+" pide la palabra.",!0)},sordo:V=>e.contarle("El micrófono de "+V.nombre+" dejó de dar sonido. Su página le dice cómo conectarlo otra vez."),vencida:()=>e.
contarle("El enlace de tus invitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),q="",S=()=>a("habla").value.trim().slice(0,40),fe=V=>(q=S(),q?Object.assign(V,{quien:q}):V),ne=!1,U=()=>{ne||E.invitacion()||
(ne=!0,e.correo("invitacion",{ver:!0},6e4).then(V=>{V&&V.codigo&&!E.invitacion()&&E.pon(V)},()=>{}).then(()=>{ne=!1}))};async function W(V){if(!l){l=!0,le("Preparando tu enlace…");try{E.pon(await e.correo("invitacion",
fe(V?{cambiar:!0}:{}),9e3)),l=!1,le(),V&&e.hizo("invito","Cambió el enlace de los invitados")}catch(J){l=!1,le(J&&J.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del ministerio en «Mensajes».":J&&
J.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",J&&/sesion|no/.test(J.motivo)?"sesion":"red")}}}function le(V,J){
let Qe=E.invitacion(),Q=!!Qe&&!V,Ae=a("invita-e"),he=a("invita-c"),$e=a("invita-o"),Ze=a("invita-n"),da=a("invita-w");Ae.dataset.tono=J?"mal":Q?"bien":"";let ca=V||(Q?Qe.enlace.replace(/^https?:\/\//,""):"");if(Ae.textContent!==
ca&&(Ae.textContent=ca,Q)){let R=ca.indexOf("/")+1;Ae.textContent=ca.slice(0,R),Ae.append(document.createElement("wbr"),ca.slice(R))}if(he.disabled=!Q&&!J,da.hidden=!Q,a("invita-b").dataset.uno=String(!Q),m(he,J==="sesio\
n"?"Ir a «Mensajes»":J?"Intentar otra vez":"Copiar el enlace"),he.dataset.falla=J||"",$e.hidden=!Q||!navigator.share,Ze.hidden=!Q,!Q)return;let la="Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este en\
lace, escribe tu nombre y entra: "+Qe.enlace;da.href="https://wa.me/?text="+encodeURIComponent(la),da.onclick=()=>e.hizo("invito","Mandó el enlace para un invitado"),$e.onclick=()=>navigator.share({text:la}).catch(()=>{});
let Se=new Date(Qe.vence);Ze.textContent="Sirve hasta el "+fl[Se.getDay()]+" "+Se.getDate()+" de "+pl[Se.getMonth()]+". ";let i=document.createElement("button");i.type="button",i.className="cb-enlace",i.textContent="Camb\
iar el enlace",i.onclick=B,Ze.append(i)}function B(){let V=E.dentro().map(J=>J.nombre);if(V.length){w("Ahora hay alguien contigo","<p></p><p>Mientras tanto nadie más entra sin que tú lo digas.</p>",[["Entendido",d,"fue\
rte"]]),a("hoja-c").firstChild.textContent="Si cambias el enlace, se le corta la conversación a "+Po(V)+". Cámbialo cuando terminen.";return}w("¿Cambiar el enlace?","<p>El de ahora deja de servir: quien lo tenga ya no\
 podrá entrar.</p>",[["Dejarlo así",d,"",!0],["Sí, cambiarlo",()=>{d(),W(!0)},"fuerte"]])}function v(){a("invita").hidden&&(a("invita").hidden=!1,M(!0),y.abrir(k),le(),a("invita-x").focus({preventScroll:!0}),E.invitacion()?
E.invitacion().vence-Date.now()<864e5&&!E.dentro().length?W(!0):S()&&S()!==q&&e.correo("invitacion",fe({}),2e4).catch(()=>{q=""}):W())}function k(){a("invita").hidden||(a("invita").hidden=!0,y.cerrar(k),M(!1),a("a-inv").
focus({preventScroll:!0}))}a("a-inv").onclick=v,a("invita-x").onclick=k,a("invita-otra").lastElementChild.onclick=()=>{Ge=!1,E.traer()},a("invita-c").onclick=async()=>{let V=a("invita-c"),J=V.dataset.falla;if(J==="sesion"){
k(),e.aMensajes();return}if(J){W();return}let Qe=E.invitacion().enlace,Q=!0;try{await navigator.clipboard.writeText(Qe)}catch{let he=document.createElement("textarea");he.value=Qe,he.style.cssText="position:fixed;opacity\
:0",a("invita").append(he),he.select();try{Q=document.execCommand("copy")}catch{Q=!1}he.remove()}m(V,Q?"Copiado":"No se pudo copiar"),Q&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>m(V,"Copiar el \
enlace"),1800)};let P=()=>E.gente().filter(V=>!V.dentro&&!G.has(V.id));function _(V){u();let J=E.gente().find(Q=>Q.id===V);if(!J)return;E.deja(V);let Qe=e.yo();Qe.flujo?(e.ecoDe(),N?e.contarle(J.nombre+" ya está contigo.",
!0):(N=!0,e.contarle((Qe.fase==="aire"||Qe.fase==="graba"?J.nombre+" ya está en el programa.":J.nombre+" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):e.contarle(J.nombre+
" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let V=P()[0];V&&_(V.id)},a("llega-no").onclick=()=>{let V=P()[0];V&&(G.add(V.id),Y(),e.contarle(V.nombre+" sigue esperando. Lo deja\
s pasar desde la lista de invitados.",!0))};function re(V){if(V!==E.privado())if(V)h=e.yo().mudo,E.ponPrivado(!0),e.silenciar(!0);else{let J=h;h=null,E.ponPrivado(!1),e.silenciar(!!J)}}a("inv-priv").onclick=()=>re(!E.privado()),
a("secreto-no").onclick=()=>re(!1),a("inv-cam").onclick=async()=>{let V=a("inv-cam");V.disabled=!0;try{await E.ponCamara(!E.camara())}catch(J){e.contarle(J&&/NotAllowed|Security/.test(J.name)?"El navegador no dio permiso\
 para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}V.disabled=!1,Y()};function K(V){f=V,a("uno").hidden=!1,M(!0),y.abrir(ge),Be(),a("uno-x").focus({preventScroll:!0})}function ge(){
a("uno").hidden||(f="",a("uno").hidden=!0,y.cerrar(ge),M(!1))}let Je=V=>{let J=e.yo(),Qe=J.fase==="aire"||J.fase==="volviendo"||J.fase==="graba";return{va:Qe,graba:J.fase==="graba",sale:Qe&&V.aire&&!E.privado()}};function na(V){
let J=Je(V);return!V.directo&&!V.porPagina?"Conectando el sonido…":!V.pantalla&&V.aparato==="telefono"?"Salió de la página un momento":V.sordo?"Su micrófono dejó de dar sonido":V.mic?V.aire?E.privado()?"Solo lo oye\
s tú":J.sale?J.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":J.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono cerrado"}function Be(){if(!f)return;let V=E.gente().find($e=>$e.id===
f);if(!V||!V.dentro){ge();return}m(a("uno-i"),we(V.nombre)),m(a("uno-t"),V.nombre);let J=V.directo?V.pierde>.06?"Su internet está fallando: puede oírse cortado.":V.ms>350?"Su internet va lento: su voz llega un poco tar\
de.":"La conexión va bien.":V.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";m(a("uno-d"),na(V)+". "+J);let Qe=a("uno-v");document.activeElement!==Qe&&(Qe.value=V.vol);let Q=a("uno-m"),Ae=V.
aire?"Cerrar su micrófono":"Abrir su micrófono",he=V.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(Q.dataset.t!==Ae){Q.dataset.t=Ae,Q.textContent=Ae;let $e=document.createElement("small");$e.textContent=he,Q.append($e)}
Q.setAttribute("aria-pressed",String(!V.aire))}a("uno-x").onclick=ge,a("uno-v").oninput=V=>E.volumen(f,Number(V.target.value)),a("uno-m").onclick=()=>{let V=E.gente().find(J=>J.id===f);V&&E.aire(f,!V.aire),Be()},a("uno-a").
onclick=V=>{let J=V.target.closest("button");if(!J||J.dataset.si)return;let Qe=J.textContent;E.recado(f,Qe),J.dataset.si="true",J.textContent="Enviado",setTimeout(()=>{J.textContent=Qe,delete J.dataset.si},1600)},a("uno-\
s").onclick=()=>{let V=f,J=E.gente().find(Qe=>Qe.id===V);J&&(ge(),w("¿Sacar del programa?","<p></p>",[["Dejarlo",d,"",!0],["Sí, sacar",()=>{d(),E.saca(V)},"fuerte"]]),a("hoja-c").firstChild.textContent="Se le va a cerr\
ar la conversación a "+J.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let we=V=>(Array.from((V||"").trim())[0]||"·").toUpperCase(),de=new Map,Re=0,Y=()=>{if(Re)return;Re=1;let V=()=>{Re&&(Re=0,ye())};
document.hidden||requestAnimationFrame(V),setTimeout(V,document.hidden?30:250)};function be(V){let J=document.createElement("li");J.innerHTML=`<button type="button" class="cb-inv-c"><i class="cb-cara" aria-hidden="true">\
</i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${vl}</em><button type="button" class="cb-redondo cb-inv-m"></button><div hidden><b\
utton type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[Qe,Q,Ae,he]=J.children,[$e,Ze]=he.children;return Qe.onclick=()=>{V.dentro&&K(V.id)},Q.onclick=()=>E.
baja(V.id),Ae.onclick=()=>E.aire(V.id,!V.aire),$e.onclick=()=>_(V.id),Ze.onclick=()=>E.saca(V.id),{li:J,cuerpo:Qe,mano:Q,mic:Ae,espera:he,video:Qe.children[1],cara:Qe.children[0],b:Qe.querySelector("b"),s:Qe.querySelector(
"small")}}let Fe=window.matchMedia("(min-width: 900px)"),ae=document.createComment(" invitados ");a("inv").before(ae);function oe(){let V=a("inv"),J=e.cb.querySelector(".cb-cuerpo");Fe.matches?V.parentNode!==J&&J.insertBefore(
V,J.children[1]||null):V.previousSibling!==ae&&ae.after(V),V.querySelectorAll("video").forEach(Qe=>{Qe.srcObject&&Qe.play().catch(()=>{})})}oe(),Fe.addEventListener("change",()=>{oe(),Y()});function ye(){let V=E.gente(),
J=e.yo(),Qe=J.fase==="aire"||J.fase==="volviendo"||J.fase==="graba",Q=E.dentro(),Ae=E.estado(),he=E.privado();G.forEach(i=>{V.some(R=>R.id===i)||G.delete(i)}),a("inv").hidden=!V.length,e.cb.dataset.invitados=String(Q.length),
e.cb.dataset.banda=String(!!V.length&&Fe.matches),e.cb.dataset.imagen=String(Q.some(i=>i.imagen));let $e=a("inv-l");$e.dataset.n=String(V.length),de.forEach((i,R)=>{V.some(O=>O.id===R)||(i.li.remove(),de.delete(R))}),V.sort(
(i,R)=>R.dentro-i.dentro||i.n-R.n).forEach((i,R)=>{let O=de.get(i.id);O||(O=be(i),de.set(i.id,O)),$e.children[R]!==O.li&&$e.insertBefore(O.li,$e.children[R]||null),m(O.b,i.nombre),m(O.cara,we(i.nombre)),m(O.s,i.dentro?na(
i):"Quiere entrar"),O.li.dataset.dentro=String(i.dentro),O.li.dataset.sale=String(i.dentro&&Je(i).sale),O.li.dataset.mal=String(i.dentro&&(!i.directo&&!i.porPagina||i.directo&&i.pierde>.06)),O.espera.hidden=i.dentro,O.mic.
hidden=!i.dentro,O.mano.hidden=!i.mano;let Z=String(i.aire);O.mic.dataset.si!==Z&&(O.mic.dataset.si=Z,O.mic.innerHTML=i.aire?o.mic:o.micno),O.mic.setAttribute("aria-label",(i.aire?"Cerrar el micrófono de ":"Abrir el mic\
rófono de ")+i.nombre),O.cuerpo.setAttribute("aria-label",i.nombre+". "+O.s.textContent),O.cuerpo.disabled=!i.dentro;let xe=i.dentro&&i.imagen;O.li.dataset.video=String(!!xe),O.video.hidden=!xe,O.cara.hidden=!!xe,O.video.
srcObject!==(xe||null)&&(O.video.srcObject=xe||null,xe&&O.video.play().catch(()=>{}))});let Ze=a("inv-priv");Ze.hidden=!Qe||!Q.length||he,a("inv-cam").hidden=!Q.length,a("inv-cam").setAttribute("aria-pressed",String(!!E.
camara())),m(a("inv-cam").querySelector("span"),E.camara()?"Apagar tu cámara":"Que te vean");let da=P(),ca=a("llega");ca.hidden=!da.length||Ae.otra,da.length&&m(ca.firstChild,da.length>1?da[0].nombre+" y "+(da.length-1)+
" más quieren entrar":da[0].nombre+" quiere entrar"),a("secreto").hidden=!he,he&&m(a("secreto").firstChild,J.fase==="graba"?"Solo entre ustedes: no se graba lo que dicen":"Solo entre ustedes: los oyentes no los oyen"),a(
"invita-otra").hidden=!Ae.otra;let la=a("a-inv-t"),Se=E.invitacion();m(la,Ae.otra?"Te esperan en tu otra Cabina abierta":Q.length?"Está contigo "+Po(Q.map(i=>i.nombre)):Se?"Tu enlace está listo. Nadie ha llegado todavía":
"Hablan juntos, cada uno desde donde esté"),Be(),e.pintar(),Ae.otra&&!Ge&&a("invita").hidden&&Ie()}let Ge=!1;function Ie(){e.yo().fase!=="lista"||!document.hasFocus()||(Ge=!0,w("Tus invitados están en otra pantalla","<\
p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",d],["Traerlos aquí",()=>{d(),Ge=!1,E.traer()},"fuerte"]]))}let ce=V=>{de.forEach((Qe,Q)=>Qe.li.toggleAttribute(
"data-habla",V.includes(Q)));let J=E.dentro().filter(Qe=>V.includes(Qe.id)).map(Qe=>Qe.nombre);e.hablan(J)},Le=V=>V.key!=="Escape"?!1:a("uno").hidden?a("invita").hidden?!1:(k(),!0):(ge(),!0);return["uno","invita"].forEach(
V=>a(V).addEventListener("click",J=>{J.target===a(V)&&(V==="uno"?ge:k)()})),Y(),{mira:U,medir:E.medir,cambio:()=>{E.cambio(),Y()},empieza:()=>{G.clear(),E.empieza()},cuentas:E.cuentas,privado:E.privado,secreto:re,tecla:Le,
dentro:E.dentro,esperan:P,cuando:()=>E.privado()?0:Math.max(0,...E.dentro().filter(V=>V.aire).map(V=>V.habla||0)),acompanan:()=>!E.privado()&&E.dentro().some(V=>V.aire&&Date.now()-V.habla<6e3),nombres:()=>Po(E.dentro().filter(
V=>V.aire).map(V=>V.nombre)),abierta:()=>!a("invita").hidden||!a("uno").hidden,abrir:v,juntos:E,_:()=>Object.assign(E._(),{invitacion:!!E.invitacion(),esperan:P().length})}}var _o={hechos:4e3,oyentes:2e3,minutos:720},Nr=7*864e5;function yl(){let e={programas:new Map,hechos:new Map},a=null,o=()=>a||(a=new Promise((d,M)=>{let y=indexedDB.open("af-diario",1);y.onerror=()=>M(y.error),y.onupgradeneeded=
()=>{["programas","hechos"].forEach(u=>y.result.createObjectStore(u,{keyPath:"clave"}))},y.onsuccess=()=>{let u=y.result;u.onclose=()=>{a=null},u.onversionchange=()=>{u.close(),a=null},d(u)}}).catch(d=>{throw a=null,d})),
w=async(d,M,y)=>{let u=await o();return new Promise((m,f)=>{let l=u.transaction([d],M),h=y(l.objectStore(d));l.oncomplete=()=>m(h&&h.result),l.onabort=l.onerror=()=>f(l.error)})};return{pon:(d,M)=>w(d,"readwrite",y=>y.put(
M)).catch(()=>{e[d].set(M.clave,M)}),quita:(d,M)=>(e[d].delete(M),w(d,"readwrite",y=>y.delete(M)).catch(()=>{})),todos:async d=>{let M=[];try{M=await w(d,"readonly",y=>y.getAll())}catch{}return M.concat([...e[d].values()])}}}
var Ir=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),bt=e=>String(e||"").slice(0,160);function Ur(e){let a=yl(),o=null,w=null,d=0,M=0,y=0,u=0,m="",f=!1,l=null,h=()=>Date.
now()-o.empezo;function N(v,k){!o||o.hechos.length>=_o.hechos||o.hechos.push(k?[h(),v,k]:[h(),v])}let G=v=>({clave:v.clave,tipo:v.tipo,titulo:v.titulo,habla:v.habla,empezo:v.empezo,termino:v.termino,hechos:v.hechos,oyentes:v.
oyentes,minutos:Array.from(v.minutos,k=>(k||[0,0,0]).map(P=>Math.min(60,Math.round(P)))),aparato:v.aparato,grabacion:v.grabacion}),E=()=>{o&&(M=Date.now(),o.late=M,a.pon("programas",o))};async function q(v){y=Date.now();
try{return await e.correo("programa",G(v)),v.enviado=v.termino?v.termino:0,v.falla=0,!0}catch(k){return k&&k.motivo==="no"&&(v.falla=(v.falla||0)+1),!1}}function S(v,k){o={clave:Ir(),tipo:k,titulo:bt(v.titulo),habla:bt(v.
habla),empezo:v.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},w={mic:!0,cancion:"",fondo:"",efecto:"",titulo:o.titulo+"|"+
o.habla,caida:0,fuera:0,pausa:!1},m="",d=Date.now(),u=y=0,N("sale"),e.empieza(),E()}function fe(){let v=o;if(e.cuentas(),ne(Object.assign(e.mira(),{cancion:null,fondo:null,fase:v.tipo==="vivo"?"aire":"graba",pausa:!1})),
N("termina",m?{porque:bt(m)}:null),v.termino=Date.now(),o=null,v.late=v.termino,v.termino-v.empezo<3e3){a.quita("programas",v.clave);return}a.pon("programas",v),l={clave:v.clave,ida:q(v).then(k=>(a.pon("programas",v),k))}}
function ne(v){let k=w,P=Date.now(),_=v.flujo&&!v.mudo;_!==k.mic&&(k.mic=_,N("mic",{si:_}));let re=v.cancion,K=re?(re.id||"")+"|"+re.t:"";if(K!==k.cancion&&(k.cancion&&!K&&N("cancion-fin"),k.cancion=K,re)){let na={t:bt(re.
t)};re.a&&(na.a=bt(re.a)),re.id&&!re.f&&(na.id=String(re.id).slice(0,40)),re.s&&(na.s=Math.round(re.s)),N("cancion",na)}let ge=v.fondo?v.fondo.n:"";ge!==k.fondo&&(k.fondo=ge,ge?N("fondo",{t:bt(ge)}):N("fondo-fin")),v.efecto!==
k.efecto&&(k.efecto=v.efecto,N("voz",v.efecto?{t:bt(v.efecto)}:{}));let Je=bt(v.titulo)+"|"+bt(v.habla);if(Je!==k.titulo&&(k.titulo=Je,o.titulo=bt(v.titulo),o.habla=bt(v.habla),N("titulo",{t:o.titulo,h:o.habla})),v.fase===
"volviendo"&&!k.caida)k.caida=P,k.cedio=v.cedida,N(v.cedida?"cede":"corte");else if(v.fase==="aire"&&k.caida){let na=Math.round((P-k.caida)/1e3);k.caida=0,k.cedio?N("retoma"):N("vuelve",{s:na})}v.fuera&&!k.fuera?(k.fuera=
P,N("fuera")):!v.fuera&&k.fuera&&(N("dentro",{s:Math.round((P-k.fuera)/1e3)}),k.fuera=0),v.pausa!==k.pausa&&(k.pausa=v.pausa,N(v.pausa?"pausa":"sigue"))}function U(){let v=Date.now(),k=e.mira(),P=k.fase==="aire"||k.fase===
"volviendo";if(!o)if(k.fase==="aire"||k.fase==="graba")S(k,k.fase==="graba"?"grabado":"vivo");else return;if(o.tipo==="vivo"?!P:k.fase!=="graba"){fe();return}ne(k);let _=Math.min(3e3,v-d)/1e3,re=Math.floor(h()/6e4);if(d=
v,re>=0&&re<_o.minutos&&!k.pausa&&k.fase!=="volviendo"){let ge=o.minutos[re]||(o.minutos[re]=[0,0,0]);k.habla1&&(ge[0]+=_),k.suena&&(ge[1]+=_),k.ellos&&(ge[2]+=_)}let K=o.oyentes[o.oyentes.length-1];o.tipo==="vivo"&&k.oyentes!=
null&&v-u>(K&&K[1]!==k.oyentes?3e3:3e4)&&o.oyentes.length<_o.oyentes&&(u=v,o.oyentes.push([h(),k.oyentes])),v-M>5e3&&E(),v-y>(y?6e4:4e3)&&h()>4e3&&q(o)}let W=0;function le(v,k,P){a.pon("hechos",{clave:Ir(),cuando:Date.now(),
que:v,texto:bt(k),datos:P||{}}),clearTimeout(W),W=setTimeout(B,2500)}async function B(){if(!f){f=!0;try{let v=await a.todos("hechos");for(let k=0;k<v.length;k+=100){let P=v.slice(k,k+100);try{await e.correo("hechos",{hechos:P})}catch(_){
if(!_||_.motivo!=="no"||Date.now()-P[0].cuando<Nr)break}for(let _ of P)await a.quita("hechos",_.clave)}for(let k of await a.todos("programas")){if(o&&k.clave===o.clave)continue;if(!k.termino){if(Date.now()-k.late<12e4)continue;
if(k.termino=k.late,k.hechos.push([k.termino-k.empezo,"termina",{porque:"Se cerró la página"}]),k.termino-k.empezo<3e3){await a.quita("programas",k.clave);continue}await a.pon("programas",k)}if(k.enviado){Date.now()-k.
termino>Nr&&await a.quita("programas",k.clave);continue}if(k.falla>4)continue;let P=await q(k);if(await a.pon("programas",k),!P)break}}finally{f=!1}}}return setTimeout(B,15e3),setInterval(B,5*6e4),window.addEventListener(
"online",()=>setTimeout(B,4e3)),window.addEventListener("pagehide",E),{tic:U,anota:N,hizo:le,async reporte(){U();let v=l;return v&&await Promise.race([v.ida,new Promise(k=>setTimeout(k,7e3))])?v.clave:""},porque:v=>{m=v},
clave:()=>o?o.clave:"",async guardada({creada:v,id:k,s:P}){let _=(await a.todos("programas")).filter(re=>re.tipo==="grabado"&&Math.abs(re.empezo-v)<2e4).sort((re,K)=>Math.abs(re.empezo-v)-Math.abs(K.empezo-v))[0];_&&(_.grabacion=
{id:k,s:Math.round(P)},await q(_),await a.pon("programas",_))},_:()=>({programa:o&&G(o),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:B})}}var wl="11_Musica_subida",Vr="10_Programas/",El=15,Al=["lun","mar","mié","jue","vie","sáb","dom"],Sl=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,Oo=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=\
"2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,Nn={salta:Oo('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'),sube:Oo('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'),ve:Oo(
'<path d="M9 5l7 7-7 7"/>')},Br=e=>`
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
    </section>`,Hr=e=>`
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
  </div></div>`,Kt=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Ro=e=>new Promise(a=>setTimeout(a,e)),ct=e=>e===1?"1 canción":e+" canciones",Tl=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let o=Math.floor(Math.random()*(a+1));[e[a],e[o]]=[e[o],e[a]]}return e};function $r(e){let{$:a,I:o,hoja:w,cerrarHoja:d,tapar:M,atras:y,pide:u,limpiarTitulo:m}=e,f=(c,L)=>{c.textContent!==L&&(c.textContent=L)},l=(c,L,$)=>{
let ie=document.createElement(c);return L&&(ie.className=L),$!=null&&(ie.textContent=$),c==="button"&&(ie.type="button"),ie},h=(c,L,$)=>{let ie=l("button",$||"cb-suave",c);return ie.onclick=L,ie},N="nada",G=[],E=[],q=null,
S=!1,fe=0,ne=null,U=0,W=0,le=!1,B=c=>{let L=m(c&&(c.title||c.text)||""),$=m(c&&c.artist||"");return{t:L||$||"Sin nombre",a:L?$:""}},v=c=>Object.assign(B(c.song),{id:(/queue\/(\d+)/.exec(c.links&&c.links.self||"")||[])[1],
va:!!c.sent_to_autodj,s:Number(c.duration)||0,en:Number(c.played_at)||0,de:c.playlist||"",pedida:!!c.is_request}),k=c=>String(c.description||"").startsWith(Ot),P=()=>E.filter(c=>!k(c)&&c.source!=="remote_url");async function _(c){
if(N==="cargando")return;let L=N;N!=="lista"&&(N="cargando",wa());try{let[$,ie,je]=await Promise.all([u("queue"),c||!E.length?u("playlists"):null,u("status").catch(()=>null)]);G=lt($).map(v),ie&&(E=lt(ie)),S=!!je&&je.backendRunning===
!1,N="lista",W=Date.now()}catch($){N=$.cerrada?"cerrada":L==="lista"?"lista":"error"}wa()}async function re(c){return q&&!c||(q=lt(await u("files")).filter(L=>L.id&&L.path).map(L=>{let $=B(L);return{id:L.id,path:L.path,t:$.
t,a:$.a,s:Number(L.length)||0,en:Number(L.uploaded_at||L.mtime)||0,l:(L.playlists||[]).map(ie=>ie.id),deCarpeta:(L.playlists||[]).filter(ie=>ie.folder).map(ie=>ie.id),q:Kt([L.title,L.artist,L.album].join(" "))}}).sort((L,$)=>L.
t.localeCompare($.t,"es"))),q}let K=(c,L)=>(Ze()&&!n?la:n?pe:na)(c,L);async function ge(c){if(le)return!1;le=!0;let L=!1;wa();try{let $=await c();L=!0,$&&K($)}catch($){$.cerrada?(e.entrar(),K("Entra al panel de la radio \
y vuelve a intentar.",!0)):K($.mia?$.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return le=!1,await _(!0),setTimeout(()=>{fa()||_()},9e3),L}let Je=c=>Object.
assign(new Error(c),{mia:!0});function na(c,L){if(window.innerWidth<900||!e.seVe()){e.contarle(c,!L);return}ne={t:c,mal:L},clearTimeout(U),U=setTimeout(()=>{ne=null,wa()},12e3),wa()}let Be=async c=>{let L=await u("files/\
batch",{method:"PUT",json:c});if(L&&L.success===!1)throw new Error((L.errors||[]).join(" "));return L},we=()=>{let c=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":c&&c.live&&c.live.is_live?c.live.streamer_name||
"otra persona":""},de=()=>{let c=e.np();return c&&c.now_playing?Object.assign(B(c.now_playing.song),{de:c.now_playing.playlist||"",en:c.now_playing.played_at||0,s:c.now_playing.duration||0}):null},Re=()=>{let c=G.find($=>$.
va),L=de();return c?"«"+c.t+"»":L&&!we()?"«"+L.t+"»":""};function Y(c){return ge(async()=>{let L=we();return await Be({do:"queue",files:[c.path]}),e.hizo("cola","Puso «"+c.t+"» para que siguiera en la radio",{t:c.t}),
L==="yo"?"«"+c.t+"» suena cuando termines tu programa.":L?"«"+c.t+"» suena cuando termine el programa en vivo.":"«"+c.t+"» suena después de "+(Re()||"la que está sonando")+"."})}function be(c){let L=de();w("¿Pone\
rla ya?","<p></p>",[["No",d,"",!0],["Sí, ponerla ya",()=>{d(),ge(async()=>(await Be({do:"immediate",files:[c.path]}),e.hizo("puso","Puso «"+c.t+"» en la radio al momento",{t:c.t}),"«"+c.t+"» entra en unos segundos."))},
"fuerte"]]),a("hoja-c").firstChild.textContent=(L?"Se corta «"+L.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+c.t+"»."}function Fe(){let c=de();w("¿Saltar esta canción?",
"<p></p>",[["Dejarla",d,"",!0],["Sí, saltarla",()=>{d(),ge(async()=>(await u("backend/skip",{method:"POST"}),e.hizo("salto",c?"Saltó «"+c.t+"»":"Saltó la canción que sonaba",c?{t:c.t}:{}),"Listo: en unos segundos e\
mpieza la que sigue."))},"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(c?" «"+c.t+"»":"")+" para todos los oyentes y empieza "+(G[0]?"«"+G[0].t+"».":"la que sigue.")}let ae=c=>ge(async()=>(await u("queue\
/"+c.id,{method:"DELETE"}),e.hizo("quito","Quitó «"+c.t+"» de lo que venía en la radio",{t:c.t}),"«"+c.t+"» ya no viene.")),oe=(c,L)=>ge(async()=>{let $=(await re()).filter(We=>We.l.includes(c.id));if(!$.length)throw Je(
"Esa lista todavía no tiene canciones.");let ie=c.order==="sequential"?$.slice().sort((We,sa)=>We.path.localeCompare(sa.path)):Tl($),je=[],De=0;if(c.order==="sequential"){let We=lt(await u("playlist/"+c.id+"/queue").catch(
()=>[])).map(sa=>$.find(ha=>ha.id===(sa.id||sa.media&&sa.media.id))).filter(Boolean);We.length&&(ie=We)}for(let We of ie){if(je.length>=El||De>=L*60)break;je.length&&De+We.s>L*60+420||(je.push(We),De+=We.s)}await Be({do:"\
queue",files:je.map(We=>We.path).reverse()}),e.hizo("cola","Puso «"+c.name+"» por "+Pt(De)+" en la radio",{lista:c.name,n:je.length});let Ke=we();return"«"+c.name+"» suena "+Pt(De)+" ("+ct(je.length)+"), "+(Ke?"cuand\
o termine el programa en vivo.":"después de "+(Re()||"la que está sonando")+".")}),ye=c=>Yt(c%100===59?(c+41)%2400:c),Ge=c=>Jt(Math.floor(c/60)%24,c%60),Ie=c=>{let L=(c.days||[]).map(Number).sort(),$=L.join("");return(!L.
length||L.length===7?"todos los días":$==="12345"?"de lunes a viernes":$==="67"?"sábados y domingos":ot(L.map(ie=>(L.length>2?Al:gt)[ie-1])))+", "+Yt(c.start_time)+" a "+ye(c.end_time)},ce=c=>{let L=c.schedule_items||[],
$={once_per_x_songs:"cada "+ct(c.play_per_songs||0),once_per_x_minutes:"cada "+c.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[c.type];return[$,L.length?Ie(L[0])+(L.length>1?" y "+(L.length-1)+" más":""):
$?"":"todo el día"].filter(Boolean).join(" · ")};function Le(c,L){let $=c.filter(Ke=>Ke.is_enabled&&!Ke.is_jingle&&Number(Ke.num_songs)&&/^(default|once_per_hour)$/.test(Ke.type||"default")),ie=[];if($.some(Ke=>(Ke.type||
"default")==="default"&&!(Ke.schedule_items||[]).length))return[];$.forEach(Ke=>(Ke.schedule_items||[]).forEach(We=>{let sa=kt(We.start_time),ha=kt(We.end_time);Lt(We,L)&&ie.push(ha>sa?[sa,ha+1]:[sa,1440]),ha<=sa&&Lt(We,
L-1)&&ie.push([0,ha+1])}));let je=[],De=0;return ie.sort((Ke,We)=>Ke[0]-We[0]).forEach(([Ke,We])=>{Ke-De>3&&je.push([De,Ke]),De=Math.max(De,We)}),1440-De>3&&je.push([De,1440]),je}let V=c=>c.some(([L,$])=>$-L>1435)?"en to\
do el día":ot(c.slice(0,4).map(([L,$])=>"de "+Ge(L)+" a "+Ge($)));function J(c,L,$){let ie=jt(et(e.zona()).d),je=E.filter(Ke=>Ke!==c||L).map(Ke=>Ke===c?{...c,...L}:Ke),De=[];for(let Ke=0;Ke<8&&!De.length;Ke++){let We=Le(
E,ie+Ke);De=Le(je,ie+Ke).filter(([sa,ha])=>!We.some(([Ca,s])=>Ca<=sa&&s>=ha))}return De.length?new Promise(Ke=>{w("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{d(),Ke($())}],["Dejarla como está",()=>{
d(),Ke(!1)},"fuerte"]]),a("hoja-c").firstChild.textContent=ft("Con ese cambio no suena nada "+V(De))}):$()}let Qe=(c,L)=>{let $=()=>ge(async()=>(await u("playlist/"+c.id,{method:"PUT",json:{is_enabled:L}}),e.hizo("lista",
(L?"Encendió":"Apagó")+" la lista «"+c.name+"»",{lista:c.name,si:L}),L?"«"+c.name+"» ya entra en la radio.":"«"+c.name+"» ya no suena."));if(L&&!Number(c.num_songs)){K("Primero agrégale canciones.",!0);return}L?
$():J(c,{is_enabled:!1},$)},Q=c=>{let L=l("button","cb-emi-sw");return L.setAttribute("role","switch"),L.setAttribute("aria-checked",String(!!c.is_enabled)),L.setAttribute("aria-label","«"+c.name+"» encendida"),L.append(
l("i")),L.disabled=le,L.onclick=()=>Qe(c,!c.is_enabled),L},Ae=0,he=null,$e=60,Ze=()=>!a("el").hidden,da=()=>E.find(c=>c.id===Ae),ca=null;a("el-des").onclick=()=>{let c=ca;c&&ge(async()=>(await O(c.l,[c.x],!0),e.hizo("agr\
ego","Devolvió «"+c.x.t+"» a la lista «"+c.l.name+"»",{t:c.x.t,lista:c.l.name}),"«"+c.x.t+"» está otra vez en esta lista."))};function la(c,L){let $=a("el-dice");f($,c),$.dataset.tono=L?"mal":"bien",ca=null,a("el\
-des").hidden=!0}function Se(c){Ae=c,he=null,$e=60,la(""),a("el").hidden=!1,M(!0),y.abrir(i),a("el-c").scrollTop=0,Z(),a("el-x").focus({preventScroll:!0}),re().then(Z,()=>{})}function i(){a("el").hidden||(a("el").hidden=
!0,Ae=0,ca=null,a("el-des").hidden=!0,Pe(),M(!1),y.cerrar(i),wa())}let R=(c,L,$)=>J(c,{schedule_items:L},()=>ge(async()=>{let ie={schedule_items:L.map(De=>({...De,start_date:De.start_date||null,end_date:De.end_date||null,
days:(De.days||[]).map(Number)}))};if(L.length||(ie.backend_options=(c.backend_options||[]).filter(De=>De!=="interrupt")),await u("playlist/"+c.id,{method:"PUT",json:ie}),((await u("playlist/"+c.id)).schedule_items||[]).
length!==L.length)throw Je("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Cambió las horas de «"+c.name+"»: "+(L.length?ot(L.map(Ie)):"todo el día"),{lista:c.name}),$}));async function O(c,L,$){
let ie=new Map;L.filter(je=>!je.deCarpeta.includes(c.id)).forEach(je=>{let De=je.l.filter(We=>We!==c.id&&!je.deCarpeta.includes(We)).concat($?[c.id]:[]),Ke=De.sort().join();ie.has(Ke)||ie.set(Ke,{q:De,f:[]}),ie.get(Ke).f.
push(je)});for(let{q:je,f:De}of ie.values())await Be({do:"playlist",files:De.map(Ke=>Ke.path),playlists:je}),De.forEach(Ke=>{Ke.l=je.concat(Ke.deCarpeta.filter(We=>!je.includes(We)))})}function Z(){let c=da();if(!c||a("e\
l").hidden){!c&&Ze()&&i();return}let L=a("el-c"),$=L.scrollTop,ie=c.schedule_items||[];f(a("el-t"),c.name),L.textContent="";let je=l("p","cb-el-a");je.append(l("span","",c.is_enabled?"Encendida: entra en la radio":"Apaga\
da: no suena"),Q(c)),L.append(je);let De=l("div","cb-el-s");De.append(l("h3","","Ponerla ahora por un rato"));let Ke=l("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([ee,Ce])=>{let ia=h(Ce,()=>oe(c,ee));ia.
disabled=le||!Number(c.num_songs),Ke.append(ia)}),De.append(Ke),c.is_jingle||L.append(De);let We=l("div","cb-el-s");if(We.append(l("h3","","Cuándo suena")),c.type!=="default")We.append(l("p","cb-nota",ft("Suena "+ce(c))));else{
let ee=l("div","cb-tres cb-dos-t");if([["Todo el día",()=>{ie.length?w("¿Que suene todo el día?","<p>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",d],["Sí",()=>{d(),he=null,R(c,[],"Ahora suena t\
odo el día.")},"fuerte"]]):(he=null,Z())},!ie.length&&!he],["A ciertas horas",()=>{ie.length||(he=he||xe(),Z())},!!ie.length||!!he]].forEach(([Ce,ia,Ta])=>{let La=h(Ce,ia,"");La.setAttribute("aria-pressed",String(Ta)),ee.
append(La)}),We.append(ee),ie.length){let Ce=l("ul","cb-el-h");ie.forEach((ia,Ta)=>{let La=l("li"),xa=l("button","cb-redondo");xa.innerHTML=o.quitar,xa.setAttribute("aria-label","Quitar "+Ie(ia)),xa.disabled=le,xa.onclick=
()=>{ie.length===1?w("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes apagarla.</p>",[["Dejarla",d],["Que suene todo el día",()=>{d(),R(c,[],"Ahora suena todo el día.")}]]):R(c,ie.filter(
(Ka,Dt)=>Dt!==Ta),"Listo: ya no suena a esa hora.")};let Va=Ie(ia);La.append(l("span","",Va.charAt(0).toUpperCase()+Va.slice(1)),xa),Ce.append(La)}),We.append(Ce)}he?We.append(Te(c,ie)):ie.length&&We.append(h("Agregar ot\
ras horas",()=>{he=xe(),Z()}))}L.append(We);let sa=q?q.filter(ee=>ee.l.includes(c.id)):null,ha=l("div","cb-el-s");ha.append(l("h3","","Canciones"+(sa?" ("+sa.length+")":"")));let Ca=l("div","cb-dos"),s=h("",()=>Me(c)),b=h(
"",()=>C(c.id));s.innerHTML=o.mas+"Agregar",b.innerHTML=Nn.sube+"Subir de mi equipo",Ca.append(s,b),ha.append(Ca);let j=l("ul","cb-el-m");sa?sa.length?sa.slice(0,$e).forEach(ee=>{let Ce=l("button","cb-redondo");Ce.innerHTML=
o.quitar,Ce.setAttribute("aria-label","Quitar «"+ee.t+"» de la lista"),Ce.disabled=le||ee.deCarpeta.includes(c.id),Ce.onclick=()=>ge(async()=>(await O(c,[ee],!1),e.hizo("quito","Quitó «"+ee.t+"» de la lista «"+c.name+
"»",{t:ee.t,lista:c.name}),"«"+ee.t+"» ya no está en esta lista. Sigue guardada en la radio.")).then(ia=>{ia&&Ae===c.id&&(ca={l:c,x:ee},a("el-des").hidden=!1)}),j.append(Ye(ee,Ce))}):j.append(l("li","cb-vacio","Todav\
ía no tiene canciones.")):j.append(l("li","cb-vacio","Trayendo sus canciones…")),ha.append(j),sa&&sa.length>$e&&ha.append(h("Ver más",()=>{$e+=100,Z()})),L.append(ha);let me=l("p","cb-el-f"),_e=h("Cambiar el nombre",
()=>ya(c),"cb-enlace"),z=h("Borrar la lista",()=>D(c),"cb-enlace");me.append(_e,z),L.append(me),L.scrollTop=$}let xe=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});function Te(c,L){let $=l("div","cb-el-n"),ie=l("div","cb\
-dias");ie.setAttribute("role","group"),ie.setAttribute("aria-label","Qué días"),gt.forEach((b,j)=>{let me=h(b.slice(0,2).replace(/^./,_e=>_e.toUpperCase()),()=>{he.d=he.d.includes(j+1)?he.d.filter(_e=>_e!==j+1):he.d.concat(
[j+1]),me.setAttribute("aria-pressed",String(he.d.includes(j+1))),s()},"");me.setAttribute("aria-pressed",String(he.d.includes(j+1))),me.setAttribute("aria-label",b),ie.append(me)});let je=l("div","cb-dos"),De=(b,j)=>{let me=l(
"label","",b),_e=l("input");return _e.type="time",_e.value=he[j],_e.oninput=_e.onchange=()=>{he[j]=_e.value,s()},me.append(_e),me};je.append(De("Empieza","de"),De("Termina","a"));let Ke=b=>{let[j,me]=String(b||"").split(
":").map(Number);return isNaN(j)||isNaN(me)?null:j*100+me},We=()=>({start_time:Ke(he.de),end_time:Ke(he.a),start_date:null,end_date:null,days:he.d.length===7?[]:he.d.slice().sort()}),sa=l("p","cb-frase"),ha=l("div","cb-d\
os"),Ca=h("Guardar",()=>{let b=We();R(c,L.concat([b]),ft("Listo: suena "+Ie(b))).then(j=>{j&&(he=null,Z())})},"cb-fuerte"),s=()=>{let b=We(),j=he.d.length?b.start_time==null||b.end_time==null?"Elige las dos horas.":b.start_time===
b.end_time?"Empieza y termina a la misma hora.":"":"Elige al menos un día.";f(sa,j||ft("Suena "+Ie(b)+(b.end_time<b.start_time?" del día siguiente":""))+" Si a esa hora ya suena otra, se turnan."),sa.dataset.tono=j?"oj\
o":"",Ca.disabled=le||!!j};return ha.append(h("Cancelar",()=>{he=null,Z()}),Ca),$.append(ie,je,sa,ha),s(),$}function oa(c,L,$){w(c,'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',
[["Cancelar",d],["Guardar",()=>{let je=a("nuevo").value.trim();je&&(d(),$(je))},"fuerte"]]);let ie=a("nuevo");ie.value=L,ie.focus({preventScroll:!0})}let ya=c=>oa("Cambiar el nombre",c.name,L=>ge(async()=>(await u("playl\
ist/"+c.id,{method:"PUT",json:{name:L}}),e.hizo("lista","La lista «"+c.name+"» ahora se llama «"+L+"»",{lista:L}),"Ahora se llama «"+L+"»."))),ua=()=>oa("Crear una lista","",c=>ge(async()=>{let L=await u("playlists",
{method:"POST",json:{name:c,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!0,backend_options:[],schedule_items:[]}});
e.hizo("lista","Creó la lista «"+c+"»",{lista:c}),await _(!0);let $=E.find(ie=>L&&ie.id===L.id)||E.filter(ie=>ie.name===c).pop();return $&&Se($.id),"«"+c+"» está creada y apagada. Agrégale canciones y enciéndela."})),
D=c=>{w("¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, borrarla",()=>{d(),J(c,null,()=>ge(async()=>(await u("playlist/"+c.id,{method:"DELETE"}),
e.hizo("borro","Borró la lista «"+c.name+"»",{lista:c.name}),q=null,i(),"La lista «"+c.name+"» se borró.")))}],["No borrarla",d,"fuerte"]]),a("hoja-c").firstChild.textContent="Se borra «"+c.name+"»"+(Number(c.num_songs)?
", con "+ct(Number(c.num_songs)):"")+" y sus horas."},n=!1,T=0,H="",te=0,F=new Set,p=80,A=!1,ue=!1;function pe(c,L){let $=a("eb-dice");f($,c),$.dataset.tono=L?"mal":"bien"}function Me(c,L,$){n=!0,A=!!L,ue=!!$,T=c?c.id:0,
H="",te=0,F.clear(),p=80,a("eb-q").value="",f(a("eb-t"),c?"Agregar a «"+c.name+"»":A?"Almacén de música":"Poner otra"),pe(""),a("eb").hidden=!1,M(!0),y.abrir(ke),ea(),a("eb-l").scrollTop=0,(e.movil?a("eb-x"):a("eb-q")).
focus({preventScroll:!0}),re(!c).then(ea,ie=>{ie.cerrada?(ke(),e.entrar()):pe("No se pudieron traer las canciones. Revisa el internet.",!0)})}function ke(){a("eb").hidden||(a("eb").hidden=!0,n=!1,Pe(),M(!1),y.cerrar(ke))}
function Ye(c,...L){let $=l("li"),ie=l("button","cb-redondo cb-oir"),je=qe(c),De=l("span","cb-emi-c");return ie.innerHTML=je?o.pausa:o.play,je&&ie.classList.add("on"),ie.setAttribute("aria-label",(je?"Parar «":"Oír solo\
 tú «")+c.t+"»"),ie.onclick=()=>ze(c),De.append(l("b","",c.t),l("small","",[c.a,Gt(c.s)].filter(Boolean).join(" · "))),$.append(ie,De,...L),$}function ea(){if(!n)return;let c=a("eb-l"),L=a("eb-g"),$=c.scrollTop;if(L.
textContent=c.textContent="",!q){c.append(l("li","cb-vacio","Trayendo las canciones de la radio…"));return}let ie=E.find(b=>b.id===T),je=A?q.filter(b=>!b.path.startsWith(Vr)):q,De=b=>je.filter(j=>j.l.includes(b)).length;
[["","Todas",je.length]].concat(A?[["nuevas","Últimas",Math.min(40,je.length)],["sueltas","Sin lista",je.filter(b=>!b.l.length).length]].filter(b=>b[2]):[]).concat(P().filter(b=>b.id!==T).map(b=>[b.id,b.name,De(b.id)]).
filter(b=>b[2])).forEach(([b,j,me])=>{let _e=h(j+" "+me,()=>{H=b,p=80,c.scrollTop=0,ea()},"");_e.setAttribute("aria-pressed",String(H===b)),L.append(_e)});let Ke=Kt(a("eb-q").value).split(/\s+/).filter(Boolean),We=H==="n\
uevas"?je.slice().sort((b,j)=>j.en-b.en||j.id-b.id).slice(0,40):je,sa=We.filter(b=>(!H||H==="nuevas"||(H==="sueltas"?!b.l.length:b.l.includes(H)))&&Ke.every(j=>b.q.includes(j)));if(sa.slice(0,p).forEach(b=>{if(ue){let ee=F.
has(b.id),Ce=l("button","cb-redondo cb-emi-mar cb-emi-fuera");Ce.innerHTML=ee?o.bote:"",Ce.setAttribute("aria-pressed",String(ee)),Ce.setAttribute("aria-label",(ee?"No eliminar":"Elegir")+" «"+b.t+"»"),Ce.onclick=()=>{
ee?F.delete(b.id):F.add(b.id),ea()},c.append(Ye(b,Ce));return}if(ie){let ee=b.l.includes(ie.id),Ce=F.has(b.id),ia=l("button","cb-redondo cb-emi-mar");ia.innerHTML=ee||Ce?o.bien:o.mas,ia.disabled=ee,ia.setAttribute("aria-\
pressed",String(ee||Ce)),ia.setAttribute("aria-label",ee?"Ya está en la lista":(Ce?"Quitar":"Agregar")+" «"+b.t+"»"),ia.onclick=()=>{Ce?F.delete(b.id):F.add(b.id),ea()},c.append(Ye(b,ia));return}let j=te===b.id,me=Ye(
b),_e=me.children[1],z=h("",()=>{te=j?0:b.id,ea()},"cb-emi-c");if(z.append(..._e.childNodes),z.setAttribute("aria-expanded",String(j)),_e.replaceWith(z),c.append(me),j){let ee=l("div","cb-emi-o"),Ce=h("Que siga",()=>Y(b),
"cb-fuerte"),ia=h("Ponerla ya",()=>be(b));if(Ce.disabled=ia.disabled=le,ee.append(Ce),we()||ee.append(ia),me.append(ee),me.dataset.elegida="true",A){let Ta=l("div","cb-emi-mas"),La=h("Cambiar el nombre",()=>ta(b)),xa=ma(
b,"Descargar","cb-suave"),Va=h("",()=>ra([b]),"cb-suave cb-emi-borra");Va.innerHTML=o.bote+"Eliminar de la radio",La.disabled=Va.disabled=le,Ta.append(La,xa,Va),me.append(Ta)}}}),sa.length>p){let b=l("li");b.append(h("Ve\
r más",()=>{p+=100,ea()})),c.append(b)}sa.length||c.append(l("li","cb-vacio","No hay ninguna con ese nombre.")),c.scrollTop=$;let ha=F.size,Ca=a("eb-ok"),s=a("eb-var");f(Ca,ie&&ha?"Agregar "+ha:ue&&ha?"Eliminar "+ha:"Li\
sto"),Ca.classList.toggle("cb-peligro",ue&&ha>0),s.hidden=!A,s.setAttribute("aria-pressed",String(ue)),f(s,ue?"Dejar de elegir":"Elegir varias"),ue?pe(ha?"":"Marca las que quieras eliminar."):A?a("eb-dice").textContent||
pe("Toca una para ver qué puedes hacer."):ie?pe(ha?"":"Toca el + de las que quieras."):a("eb-dice").textContent||pe("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{p=80,a("eb-l").scrollTop=0,ea()},a("eb-x").
onclick=ke,a("eb-var").onclick=()=>{ue=!ue,F.clear(),te=0,pe(""),ea()},a("eb-ok").onclick=()=>{if(ue&&F.size){ra([...F].map($=>q.find(ie=>ie.id===$)).filter(Boolean));return}let c=E.find($=>$.id===T),L=[...F].map($=>q.find(
ie=>ie.id===$)).filter(Boolean);ke(),c&&L.length&&ge(async()=>(await O(c,L,!0),e.hizo("lista","Agregó "+ct(L.length)+" a la lista «"+c.name+"»",{lista:c.name,n:L.length}),L.length===1?"«"+L[0].t+"» ya está en la list\
a.":"Se agregaron "+ct(L.length)+"."))};let qe=c=>e.oir().es("c"+c.id)&&e.oir().suena();function Pe(){let c=e.oir(),L=c.va();L&&L.k[0]==="c"&&c.parar()}function ze(c){let L=e.oir();if(qe(c)){L.parar();return}L.tocar({k:"\
c"+c.id,t:c.t,a:c.a,u:"/api/station/"+e.CFG.shortcode+"/file/"+c.id+"/play",s:c.s})}let aa=0;function r(c,L){let $=new Map;return c&&L.filter(ie=>ie.l.includes(c.id)).forEach(ie=>{let je=ie.path.split("/").slice(0,-1).join(
"/");je&&$.set(je,($.get(je)||0)+1)}),[...$].sort((ie,je)=>je[1]-ie[1]).map(ie=>ie[0])[0]||wl}function C(c){aa=c||0,a("emi-file").value="",a("emi-file").click()}let I=c=>{Me(null,!0,c),E.length||_(!0)};async function X(c,L,$,ie){
if(!E.length){if(K("Mirando tus listas…"),await _(!0),e.faltar(""),N==="cerrada"){e.entrar();return}if(!E.length){K("No se pudo mirar la radio. Revisa el internet e intenta otra vez.",!0);return}}if(e.yo().fase!=="list\
a"&&!ve){w(e.yo().fase==="graba"?"Estás grabando":"Estás al aire","<p>Subir música usa tu internet, y tu voz se puede cortar. Es mejor hacerlo cuando termines.</p>",[["Cuando termine",d,"",!0],["Subirla ahora",()=>{ve=
!0,d(),X(c,L,$,ie)}]]);return}ve=!1;let je=P().filter(We=>!We.is_jingle).sort((We,sa)=>sa.is_enabled-We.is_enabled);w(c,'<p></p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",d],[$,()=>{let We=Number(a(
"aqui").value)||0;d(),ie(We)},"fuerte"]]),a("hoja-c").firstChild.textContent=L;let De=a("aqui");je.forEach(We=>{let sa=l("option","",We.name+(We.is_enabled?"":" (apagada)"));sa.value=We.id,De.append(sa)});let Ke=l("optio\
n","","Ninguna por ahora");Ke.value=0,De.append(Ke)}let ve=!1,Ue=()=>X("Añadir música a la radio","Queda guardada en la radio. Elige a qué lista va: así se sabe cuándo suena. Puedes añadir varias a la vez.","Elegir\
 las canciones",C),se=(c,L)=>X(c.length===1?"Guardarla en la radio":"Guardarlas en la radio","Queda"+(c.length===1?"":"n")+" en el almacén de la radio, para usarla"+(c.length===1?"":"s")+" cuando quieras y desde cualqui\
er equipo. Elige a qué lista va"+(c.length===1?"":"n")+".","Guardar",$=>Ve(c,$).then(L));a("emi-file").onchange=()=>{let c=[...a("emi-file").files];c.length&&Ve(c,aa)};let Ne=0;async function Ve(c,L){let $=new Map,ie=c.
filter(De=>(/^audio\//.test(De.type)||Sl.test(De.name))&&De.size<314572800),je=E.find(De=>De.id===L);return ie.length?(Ne++,await ge(async()=>{let De=r(je,await re()),Ke=Object.assign([],{nombres:new Set}),We=[];for(let[
ha,Ca]of ie.entries()){let s=ie.length>1?" ("+(ha+1)+" de "+ie.length+")":"",b=Ca.name.lastIndexOf("."),j=Ca.name.slice(0,b).normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",me=Ca.name.slice(b).
toLowerCase(),_e="Subiendo «"+j.slice(0,60)+"»"+s,z=Wt(j)+me;for(let ee=2;q.some(Ce=>Ce.path===De+"/"+z)||Ke.nombres.has(z);ee++)z=Wt(j)+"-"+ee+me;Ke.nombres.add(z),K(_e+"…");try{await e.enviar(Ca,De,z,(Ta,La)=>K(La||
_e+"… "+Math.round(Ta*100)+" %"));let ee=null;for(let Ta=0;Ta<6&&!ee;Ta++)Ta&&await Ro(700*Ta),ee=await e.buscar(De,z);if(!ee)throw new Error("no aparece");let Ce=String(ee.media.title||""),ia=j.split(/\s+[-–]\s+/);(!Ce||
Wt(Ce.replace(/\.\w{2,5}$/,""))===z.slice(0,-me.length))&&await u("file/"+ee.media.id,{method:"PUT",json:ia.length>1?{title:ia.slice(1).join(" - "),artist:ia[0]}:{title:j}}).catch(()=>{}),Ke.push(ee.media.id),$.set(Ca,ee.
media.id)}catch(ee){if(ee.cerrada)throw ee;We.push(Ca.name)}}if(!Ke.length)throw Je("No se pudo subir. Revisa el internet e intenta otra vez.");let sa=(await re(!0)).filter(ha=>Ke.includes(ha.id));return $.forEach((ha,Ca)=>$.
set(Ca,sa.find(s=>s.id===ha))),je&&await O(je,sa,!0),e.mesa().refrescar(),e.hizo("subio","Subió "+ct(Ke.length)+(je?" a la lista «"+je.name+"»":""),{n:Ke.length,lista:je?je.name:""}),(Ke.length===1?"«"+(sa[0]?sa[0].t:
"La canción")+"» ya está en la radio":"Ya están en la radio "+ct(Ke.length))+(je?", en «"+je.name+"»."+(je.is_enabled?"":" Esa lista está apagada: enciéndela para que suene."):".")+(We.length?" No se pudo con "+ct(
We.length)+".":"")}),Ne--,$):(K("Eso no es música que la radio pueda tocar. Prueba con un MP3.",!0),$)}let ma=(c,L,$)=>{let ie=l("a",$||"cb-enlace",L);return ie.href="/api/station/"+e.CFG.shortcode+"/file/"+c.id+"/play",
ie.download=(Wt(c.t)||"cancion")+(/\.\w{2,5}$/.exec(c.path)||[".mp3"])[0],ie};function ta(c){w("Cambiar el nombre",'<label>Canción<input id="cb-nuevo" type="text" maxlength="120" autocomplete="off"></label><label>Quién l\
a canta<input id="cb-nuevo2" type="text" maxlength="120" autocomplete="off"></label>',[["Cancelar",d],["Guardar",()=>{let L=a("nuevo").value.trim(),$=a("nuevo2").value.trim();L&&(d(),ge(async()=>(await u("file/"+c.id,{method:"\
PUT",json:{title:L,artist:$}}),await re(!0),e.mesa().renombrar(c.id,L),"Ahora se llama «"+L+"».")))},"fuerte"]]),a("nuevo").value=c.t,a("nuevo2").value=c.a,a("nuevo").focus({preventScroll:!0})}function ra(c){if(!c.length||
le)return;if(!E.length){K("Espera un momento: se está mirando la radio.",!0);return}let L=new Set(c.map(z=>z.id)),$=c.length===1?c[0]:null,ie=q.filter(z=>!L.has(z.id)),je=(z,ee)=>Kt(z.t)===Kt(ee.t)&&Kt(z.a)===Kt(ee.a),De=z=>ie.
some(ee=>je(ee,z)),Ke=new Set(E.filter(z=>z.is_enabled&&!z.is_jingle).map(z=>z.id));if(!ie.some(z=>z.l.some(ee=>Ke.has(ee)))){w("No se puede eliminar","<p>La radio se quedaría sin música y en silencio. Añade otra primero\
.</p>",[["Entendido",d,"fuerte"]]);return}let We=de(),sa=E.filter(z=>c.some(ee=>ee.l.includes(z.id))),ha=sa.filter(z=>!ie.some(ee=>ee.l.includes(z.id))),Ca=z=>ot(z.map(ee=>"«"+ee.name+"»")),s=e.mesa().cancion(),b=$?"No\
, dejarla":"No, dejarlas",j=[$?"Se borra del almacén de la radio, no solo de una lista.":"Se borran del almacén de la radio, no solo de una lista: "+ot(c.slice(0,5).map(z=>"«"+z.t+"»").concat(c.length>5?[c.length-5+"\
 más"]:[]))+".",sa.length?($?"Ya no sonará en ":"Ya no sonarán en ")+Ca(sa)+".":"",ha.length?(ha.length===1?"La lista ":"Las listas ")+Ca(ha)+(ha.length===1?" se queda vacía.":" se quedan vacías."):"",s&&L.has(s.id)?
"«"+s.t+"» está sonando en tu Cabina: se corta.":We&&!we()&&c.some(z=>je(We,z)&&!De(z))?"«"+We.t+"» está sonando ahora en la radio: termina, y no vuelve a sonar.":"",$&&De($)?"Hay otra con el mismo nombre en la rad\
io: esa se queda.":""].concat(c.filter(z=>e.usa(z.id)).map(z=>($?"Es ":"«"+z.t+"» es ")+e.usa(z.id)+" en «Tu programa»: tendrás que elegir otra.")).filter(Boolean),me=(z,ee)=>{let Ce=a("hoja-c");Ce.prepend(...z.map(
ia=>l("p","",ia))),ee&&Ce.append(ee)},_e=()=>{a("seguro").checked&&(d(),ge(async()=>{let z=0;for(let ee of c){if(c.length>1&&K("Eliminando "+(z+1)+" de "+c.length+"…"),!De(ee))for(let Ce of G.filter(ia=>ia.id&&!ia.va&&
je(ia,ee)))await u("queue/"+Ce.id,{method:"DELETE"}).catch(()=>{});try{await u("file/"+ee.id,{method:"DELETE"})}catch(Ce){if(Ce.estado!==404)throw z&&(q=null,e.mesa().olvidar(c.slice(0,z).map(ia=>ia.id)),F.clear(),re().then(
ea,()=>{})),Ce}z++}return e.mesa().olvidar([...L]),F.clear(),ue=!1,te=0,await re(!0),e.hizo("borro","Eliminó "+($?"«"+$.t+"»":ct(c.length))+" de la radio para siempre",{t:$?$.t:"",n:c.length}),$?"«"+$.t+"» ya no está\
 en la radio.":"Se eliminaron "+ct(c.length)+" de la radio."}))};w($?"¿Eliminar «"+$.t+"» de la radio?":"¿Eliminar "+ct(c.length)+" de la radio?","",[[b,d,"fuerte",!0],["Seguir",()=>{w("Se elimina"+($?"":"n")+" para \
siempre",'<label class="cb-si cb-seguro"><input type="checkbox" id="cb-seguro"><span>Sí, sé que no se puede'+($?"":"n")+" recuperar</span></label>",[[b,d,"fuerte",!0],["Eliminar para siempre",_e]]),me([$?"«"+$.t+"» de\
saparece de la radio y nadie la puede recuperar, ni tú. Si después la quieres, hay que subirla otra vez.":"Esas "+ct(c.length)+" desaparecen de la radio y nadie las puede recuperar, ni tú. Si después las quieres, hay q\
ue subirlas otra vez."]);let z=a("hoja-b").lastChild;z.classList.add("cb-peligro"),z.disabled=!0,a("seguro").onchange=ee=>{z.disabled=!ee.target.checked}}]]),me(j,$?ma($,"Guardar antes una copia en este equipo"):null)}function He(){
if(e.yo().fase!=="lista"){w("Estás al aire","<p>Para reiniciar la radio, termina primero tu programa.</p>",[["Entendido",d,"fuerte"]]);return}let c=we();w("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. \
Se corta para todos los oyentes unos 20 segundos y vuelve sola con su programación.</p>"+(c?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",d,"",!0],["Sí, reinici\
arla",()=>{d(),ge(async()=>{na("Reiniciando la radio…"),await u("restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await Ro(4e3);for(let L=0;L<12;L++){let $=await u("status").catch(()=>null);if($&&$.backendRunning&&
$.frontendRunning)return"La radio ya volvió. Dale unos segundos y debe sonar.";await Ro(2500)}throw Je("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let fa=()=>!a("el").hidden||!a("e\
b").hidden,Ma=c=>{let L=et(e.zona(),new Date(c*1e3));return Jt(Math.floor(L.m/60),L.m%60)};function ka(){let c=de(),L=we(),$=Date.now()/1e3;f(a("emi-t"),L==="yo"?"Tú, en vivo":c?c.t:"Mirando qué suena…"),f(a("emi-a"),
L==="yo"?"La programación espera a que termines":c?[c.a,L?"en vivo":c.de?"de «"+c.de+"»":""].filter(Boolean).join(" · "):"");let ie=c&&!L?c.s:0,je=ie?Math.max(0,Math.min(ie,$-c.en)):0,De=a("emi-pr");De.parentNode.hidden=
!ie,De.style.transform=`scaleX(${ie?je/ie:0})`,f(a("emi-r1"),ie?Gt(je):""),f(a("emi-r2"),ie?Gt(ie):""),a("emi-r1").parentNode.hidden=!ie;let Ke=a("emi-vivo");Ke.hidden=!L,L&&f(Ke,L==="yo"?"Lo que pongas aquí suena cuando\
 termines. Para poner música en tu programa, usa «Música».":"Está transmitiendo "+L+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!L;let We=e.oyentes();a("emi-n").hidden=!We,f(a("emi-n"),We),
a("emi-salta").disabled=a("emi-pon").disabled=le||N!=="lista",$a()}function $a(){let c=e.oir(),L=a("emi-oye"),$=c.radio()&&c.suena(),ie=we()==="yo",je=String($);L.hidden=!c.hayRadio()||e.yo().fase==="graba"||e.yo().fase===
"conectando",L.dataset.va!==je&&(L.dataset.va=je,L.setAttribute("aria-pressed",je),L.firstChild.innerHTML=$?o.pausa:o.play),f(L.querySelector("b"),$?"Dejar de escuchar":ie?"Oír cómo sale":"Escuchar la radio"),f(L.querySelector(
"small"),$?c.comoVa()||(ie?"Así te oyen, entre 20 segundos y un minuto detrás":"Lo que cambies aquí lo oyes unos segundos después"):ie?"Tu programa, como lo oyen todos":"Como la oyen todos ahora mismo"),a("emi-vol").
hidden=!$||e.sinVolumen}let ja="";function Wa(){$a();let c=e.oir().va(),L=c?c.k+c.pausa:"";L!==ja&&(ja=L,ea(),Z())}a("emi-oye").onclick=()=>e.escuchar();{let c=a("emi-vol").querySelector("input");c.value=e.O.volRadio==null?
100:e.O.volRadio,c.oninput=()=>e.oir().volumen(Number(c.value))}function wa(){let c=a("emi-dice"),L=a("p-radio");if(L.dataset.e=N==="cargando"&&E.length?"lista":N,c.textContent="",N==="cerrada"){c.append(l("p","cb-aviso",
"Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí."));let ie=l("a","cb-fuerte","Entrar al panel");ie.href="/login",ie.target="_blank",ie.rel="noopener",c.append(ie,h("Ya entré",()=>{N="\
nada",_(!0)}))}else if(N==="error")c.append(l("p","cb-aviso","No se pudo hablar con la radio. Revisa el internet."),h("Intentar otra vez",()=>{N="nada",_(!0)}));else if(N==="cargando"&&!E.length)c.append(l("p","cb-aviso",
"Mirando cómo está la radio…"));else if(ne){let ie=l("p","cb-aviso",ne.t);ie.dataset.tono=ne.mal?"mal":"bien",c.append(ie)}else if(S){let ie=l("p","cb-aviso","La radio está apagada: no suena.");ie.dataset.tono="mal",
c.append(ie,h("Encenderla",He,"cb-fuerte"))}let $=q&&q.filter(ie=>!ie.path.startsWith(Vr)).length;a("emi-cu").hidden=!$,f(a("emi-cu"),$?ct($):""),ka(),(N==="lista"||E.length)&&(za(),ba(),Ua()),Z(),ea()}function za(){let c=a(
"emi-cola");if(c.textContent="",!G.length){c.append(l("li","cb-vacio","La radio está eligiendo lo que sigue."));return}let L=we();G.forEach($=>{let ie=l("li"),je=l("span","cb-emi-c");if(je.append(l("b","",$.t),l("small",
"",[$.a,$.de?"«"+$.de+"»":$.pedida?"la pidió un oyente":"la pusiste tú"].filter(Boolean).join(" · "))),ie.append(l("time","",$.va?"Enseguida":$.en&&!L?Ma($.en):"Después"),je),!$.va&&$.id){let De=l("button","cb-redo\
ndo");De.innerHTML=o.quitar,De.disabled=le,De.setAttribute("aria-label","Quitar «"+$.t+"»"),De.onclick=()=>ae($),ie.append(De)}c.append(ie)})}function ba(){let c=et(e.zona()),L=a("emi-dias"),$=a("emi-prog");if(L.dataset.
de!==c.d+fe){L.dataset.de=c.d+fe,L.textContent="";for(let s=0;s<7;s++){let b=At(c.d,s),j=h(s===0?"Hoy":s===1?"Mañana":gt[_t(b)-1].replace(/^./,me=>me.toUpperCase()),()=>{fe=s,ba()},"");j.setAttribute("aria-pressed",String(
s===fe)),L.append(j)}}let ie=jt(c.d)+fe,je=[];E.filter(s=>s.is_enabled&&!s.is_jingle&&Number(s.num_songs)).forEach(s=>(s.schedule_items||[]).forEach(b=>{let j=kt(b.start_time),me=kt(b.end_time);Lt(b,ie)&&je.push({l:s,p:j,
q:me,x:b}),me<j&&me>0&&Lt(b,ie-1)&&je.push({l:s,p:0,q:me,x:b,sigue:!0})})),je.sort((s,b)=>s.p-b.p||s.q-b.q),$.textContent="";let De=je.length;if(fe===0)for(let s=je.length-1;s>=0;s--)je[s].q>je[s].p&&c.m>=je[s].q+1&&je.splice(
s,1);je.forEach(({l:s,p:b,q:j,x:me,sigue:_e})=>{let z=k(s),ee=fe===0&&c.m>=b&&(c.m<j||j<b),Ce=h("",()=>z?e.misProgramas():Se(s.id),"cb-emi-p"),ia=l("span","cb-emi-c");ia.append(l("b","",s.name),l("small","",(z?"Tu progra\
ma":_e?"Sigue desde anoche, hasta las "+ye(jn(j)):"Hasta las "+ye(me.end_time))+(ee?" · ahora":""))),Ce.append(l("time","",_e?"12:00 a. m.":Yt(me.start_time)),ia),Ce.insertAdjacentHTML("beforeend",Nn.ve);let Ta=l("li");
ee&&(Ta.dataset.ya="true"),Ta.append(Ce),$.append(Ta)}),je.length||$.append(l("li","cb-vacio",De?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let Ke=P().filter(s=>s.is_enabled&&Number(
s.num_songs)&&!(s.schedule_items||[]).length),We=Ke.filter(s=>s.type==="default"&&!s.is_jingle).map(s=>"«"+s.name+"»"),sa=Ke.filter(s=>s.type!=="default"||s.is_jingle).map(s=>"«"+s.name+"» "+ce(s)),ha=Le(E,ie),Ca=a("\
emi-resto");Ca.dataset.tono=ha.length?"ojo":"",f(Ca,[ha.length?ft("No hay ninguna lista "+V(ha))+" La radio se queda en silencio.":We.length?(De?"El resto del día ":"Todo el día ")+(We.length>1?"se mezclan ":"suena ")+
ot(We)+".":"",sa.length?ft((ha.length||We.length?"También ":"Entre canciones ")+(sa.length>1?"suenan ":"suena ")+ot(sa)):""].filter(Boolean).join(" "))}function Ua(){let c=a("emi-l");c.textContent="",P().sort((L,$)=>Number(
$.is_enabled)-Number(L.is_enabled)||L.name.localeCompare($.name,"es")).forEach(L=>{let $=l("li"),ie=h("",()=>Se(L.id),"cb-emi-n"),je=ce(L);ie.append(l("b","",L.name),l("small","",[ct(Number(L.num_songs)||0),L.total_length?
Pt(L.total_length):"",L.is_enabled?je:"apagada"].filter(Boolean).join(" · "))),$.dataset.si=String(!!L.is_enabled),$.append(ie,Q(L)),c.append($)})}a("emi-salta").onclick=Fe,a("emi-pon").onclick=()=>Me(),a("emi-nueva").onclick=
ua,a("emi-sube").onclick=Ue,a("emi-guar").onclick=()=>I(),a("emi-reinicia").onclick=He,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=i,["el","eb"].forEach(c=>a(c).addEventListener("click",L=>{
L.target===a(c)&&(c==="el"?i:ke)()})),setInterval(()=>{document.hidden||!e.seVe()||(ka(),Date.now()-W>12e3&&N==="lista"&&!le&&!fa()&&(W=Date.now(),_(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",
()=>{!document.hidden&&N==="cerrada"&&e.seVe()&&(N="nada",_(!0))});let Xa=c=>Math.floor(Date.parse(c)/1e3)||null,Ja=c=>new Date(c*1e3).toISOString();async function at(c,L){if(c==="historial")return lt(await u("history?st\
art="+encodeURIComponent(Ja(Number(L.desde)||0))+"&end="+encodeURIComponent(Ja(Number(L.hasta)||Date.now()/1e3)))).map($=>Object.assign(B($.song),{cuando:$.played_at,dura:$.duration||0,lista:$.playlist||"",locutor:$.streamer||
"",antes:$.listeners_start||0,despues:$.listeners_end||0}));if(c==="transmisiones"){let[$,ie]=await Promise.all([u("streamers/broadcasts?per_page=300"),u("files?searchPhrase=10_Programas").catch(()=>[])]),je=new Map(lt(ie).
map(De=>[String(De.path).split("/").pop(),De]));return lt($).map(De=>{let Ke=Xa(De.timestampStart),We=De.recording&&je.get(De.recording.path.split("/").pop()),sa=We&&!/^stream[\s_]+\d/i.test(We.title||"")?B(We):null;return{
id:De.id,desde:Ke,hasta:De.timestampEnd?Xa(De.timestampEnd):null,t:sa?sa.t:"",a:sa?sa.a:"",s:De.streamer&&De.streamer.display_name||"",archivo:We?We.id:null,programa:null}})}if(c==="oir"&&Number(L.archivo))return e.oirPrograma(
Number(L.archivo));throw Object.assign(new Error("no"),{motivo:"no"})}return{oido:Wa,sube:()=>Ne>0,almacen:{subir:Ue,guardar:se,ver:I},abrir:()=>{fe=0,N!=="lista"||Date.now()-W>4e3?_(!0):wa()},trae:at,abierta:fa,tecla:c=>c.
key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(i(),!0):(ke(),!0),_:()=>({e:N,cola:G,listas:E.map(c=>({id:c.id,n:c.name,si:c.is_enabled,h:(c.schedule_items||[]).length,c:c.num_songs,o:c.backend_options})),todas:q?q.length:
0,aviso:ne,ocupado:le,una:Ae})}}var Fr=e=>{e=Math.max(0,Math.floor(e||0));let a=Math.floor(e/3600),o=Math.floor(e/60)%60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},Gr=e=>`
        <div class="cb-oye" id="cb-oye" role="group" aria-label="Lo que estás escuchando" hidden>
          <button type="button" class="cb-redondo" id="cb-oye-va" aria-label="Pausar">${e.pausa}</button>
          <p><b id="cb-oye-t"></b><small id="cb-oye-s"></small></p>
          <button type="button" class="cb-redondo" id="cb-oye-x" aria-label="Dejar de escuchar">${e.quitar}</button>
        </div>`;function Qr(e){let{$:a,I:o,O:w,recordar:d,CFG:M,limpiarTitulo:y}=e,u=(we,de)=>{we.textContent!==de&&(we.textContent=de)},m=null,f=null,l="",h=!1,N=0,G=e.radio?e.radio(()=>{f&&f.radio&&Be()}):null;function E(){
if(m)return m;m=new Audio,m.preload="auto",m.setAttribute("playsinline","");let we=de=>()=>{f&&!f.radio&&m.getAttribute("src")&&de()};return["play","playing","pause","waiting","loadedmetadata","seeked"].forEach(de=>m.addEventListener(
de,we(Be))),m.addEventListener("pause",we(k)),m.addEventListener("timeupdate",we(()=>{Date.now()-N>5e3&&(N=Date.now(),k(),K())})),m.addEventListener("ended",we(()=>{let de=f;v(de.k),ne(),de.acaba&&de.acaba()})),m.addEventListener(
"error",we(()=>{let de=f;ne(),de.falla&&de.falla()})),m}let q=()=>!!f&&(f.radio?G.sonando():!!m&&!m.paused&&!m.ended);function S(we){if(f&&f.k===we.k){fe();return}ne(),f=Object.assign({},we),e.calla(),e.sesion();let de=E(),
Re=we.sigue&&w.oidos&&w.oidos[we.k];e.audifonos.por(de),de.volume=(w.volOido==null?100:w.volOido)/100,de.src=we.u,N=Date.now(),Re&&Re.s<(we.s||1e9)-20&&de.addEventListener("loadedmetadata",()=>{f&&f.k===we.k&&Re.s<de.duration-
10&&(de.currentTime=Re.s)},{once:!0});let Y=de.play();Y&&Y.catch(()=>Be()),Be()}function fe(){if(f){if(f.radio)G.sonando()?G.pause():le();else if(m.paused){e.calla(),e.sesion();let we=m.play();we&&we.catch(()=>Be())}else
m.pause();Be()}}function ne(){let we=f;if(we){if(we.radio||k(),f=null,we.radio)G.pause();else{m.pause(),m.removeAttribute("src");try{m.load()}catch{}}e.sesion(),Be()}}function U(we){if(!f||f.radio)return;let de=isFinite(
m.duration)&&m.duration?m.duration:f.s||0;m.currentTime=Math.max(0,de?Math.min(we,de-.5):we),Be()}function W(){if(G){if(f&&f.radio){fe();return}ne(),f={k:"radio",radio:!0},e.calla(),le(),Be()}}function le(){e.sesion();let we=G.
audio();e.audifonos.por(we),B(),G.play()}function B(we){we!=null&&(w.volRadio=we,d()),G&&(G.audio().volume=(w.volRadio==null?100:w.volRadio)/100)}let v=we=>{w.oidos&&w.oidos[we]&&(delete w.oidos[we],d())};function k(){if(!f||
!f.sigue||!(m.duration>0))return;let we=Math.floor(m.currentTime);if(we<90||we>m.duration-30){we>m.duration-30&&v(f.k);return}let de=w.oidos=w.oidos||{};de[f.k]={s:we,en:Date.now()},Object.keys(de).sort((Re,Y)=>de[Y].en-
de[Re].en).slice(20).forEach(Re=>delete de[Re]),d()}let P=()=>{let we=e.np(),de=we&&we.now_playing&&we.now_playing.song;return{t:y(de&&de.title)||M.station,a:y(de&&de.artist),foto:de&&de.art}},_=(we,de)=>["play","pause",
"stop","seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(Re=>{try{we.setActionHandler(Re,de[Re]||null)}catch{}});function re(){let we=navigator.mediaSession;if(!we)return;if(!f||e.yo().fase!=="li\
sta"){if(h&&(h=!1,l="",e.yo().fase==="lista")){_(we,{});try{we.metadata=null,we.playbackState="none",we.setPositionState&&we.setPositionState()}catch{}}return}let de=f.radio?P():f,Re=[f.k,de.t,de.a,de.foto].join("|");if(h=
!0,Re!==l){l=Re;try{let Fe=de.foto||M.logo;we.metadata=new MediaMetadata({title:de.t,artist:de.a||M.station,album:f.radio?"En vivo":"Cabina · Avivando el Fuego",artwork:[96,192,512].map(ae=>({src:Fe,sizes:ae+"x"+ae}))})}catch{}
let Y=()=>{q()||fe()},be=()=>{q()&&fe()};if(_(we,f.radio?{play:Y,pause:be,stop:be}:{play:Y,pause:be,stop:ne,seekbackward:Fe=>U(m.currentTime-(Fe&&Fe.seekOffset||15)),seekforward:Fe=>U(m.currentTime+(Fe&&Fe.seekOffset||15)),
seekto:Fe=>{Fe&&Fe.seekTime!=null&&U(Fe.seekTime)}}),f.radio&&we.setPositionState)try{we.setPositionState()}catch{}}try{we.playbackState=q()?"playing":"paused"}catch{}K()}function K(){let we=navigator.mediaSession;if(!(!h||
!f||f.radio||!we||!we.setPositionState||!(m.duration>0)||!isFinite(m.duration)))try{we.setPositionState({duration:m.duration,position:Math.min(m.currentTime,m.duration),playbackRate:m.playbackRate||1})}catch{}}let ge={connecting:"\
Conectando…",buffering:"Cargando…",reconnecting:"Se cortó. Vuelve sola…",offline:"Sin internet. Vuelve sola.",tap:"Toca para seguir",paused:"En pausa",idle:"En pausa"},Je=()=>G&&ge[G.estado()]||"";function na(){re();
let we=a("oye"),de=!f||f.radio&&e.conBoton();if(we.hidden!==de&&(we.hidden=de),de)return;let Re=q(),Y=a("oye-va"),be=/^(aire|volviendo)$/.test(e.yo().fase);if(Y.dataset.va!==String(Re)&&(Y.dataset.va=String(Re),Y.innerHTML=
Re?o.pausa:o.play,Y.setAttribute("aria-label",Re?"Pausar":"Seguir escuchando")),f.radio){let ae=P();u(a("oye-t"),be?"Así sale tu programa":"La radio"),u(a("oye-s"),Je()||(be?"Entre 20 segundos y un minuto detrás":"«"+
ae.t+"»"));return}let Fe=isFinite(m.duration)&&m.duration?m.duration:f.s||0;u(a("oye-t"),f.t),u(a("oye-s"),(Re&&m.readyState<2?"Cargando…":Fr(m.currentTime)+(Fe?" de "+Fr(Fe):""))+" · solo tú")}function Be(){na(),e.
cambia()}return a("oye-va").onclick=fe,a("oye-x").onclick=ne,setInterval(()=>{(f||h)&&na()},500),window.addEventListener("pagehide",()=>{f&&!f.radio&&k()}),{tocar:S,alternar:fe,parar:ne,ir:U,oirRadio:W,volumen:B,comoVa:Je,
suena:q,pintar:na,activo:()=>!!f,es:we=>!!f&&f.k===we,radio:()=>!!f&&!!f.radio,hayRadio:()=>!!G,va:()=>f&&!f.radio?{k:f.k,pausa:m.paused,en:m.currentTime,dura:isFinite(m.duration)&&m.duration?m.duration:f.s||0}:null,_:()=>({
k:f?f.k:"",suena:q(),estado:G?G.estado():"",en:f?(f.radio?G.audio():m).currentTime:0,dicho:l,mio:h,volumen:f&&!f.radio?m.volume:G&&f?G.audio().volume:null})}}var Ml=[[0,"Sin hora de terminar"],[15,"15 minutos"],[30,"30 minutos"],[45,"45 minutos"],[60,"1 hora"],[90,"1 hora y media"],[120,"2 horas"],[180,"3 horas"],["hora","Hasta una hora…"]],In=(e,a,o)=>{let w=document.createElement(
e);return a&&(w.className=a),o!=null&&(w.textContent=o),e==="button"&&(w.type="button"),w},pt=(e,a)=>{e.textContent!==a&&(e.textContent=a)},Un=e=>{e=Math.max(0,Math.round(e||0));let a=Math.floor(e/3600),o=Math.floor(e/60)%
60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},Wr=e=>{let a=new Date(e),o=a.getHours();return(o%12||12)+":"+String(a.getMinutes()).padStart(2,"0")+(o<12?" a. m.":" p. m.")},vn=e=>e+(e===
1?" persona":" personas"),Jr=e=>`
        <div class="cb-ajustes">
          <label class="cb-aj"><span>Cuánto dura</span><select id="cb-dura">${Ml.map(([a,o])=>`<option value="${a}">${o}</option>`).join("")}</select></label>
          <label class="cb-aj" id="cb-hasta-l" hidden><span>Termina a las</span><input id="cb-hasta" type="time"></label>
          ${[["entrada","Al empezar suena"],["despedida","Al terminar suena"]].map(([a,o])=>`<div class="cb-aj"><button type="button" data-cortina="${a}"><span>${o}</span><b>Nada</b></button><button type="button" class="\
cb-x" data-sin-cortina="${a}" hidden>${e.quitar}</button></div>`).join("")}
        </div>
        <p class="cb-nota" id="cb-cortinas" hidden></p>
        <p class="cb-armado" id="cb-armado" hidden><button type="button" class="cb-enlace" id="cb-arma"></button><span id="cb-arma-ya" hidden>Guardado en este equipo</span><button type="button" class="cb-enlace" id="cb-d\
esarma" hidden>Quitar</button></p>`,Yr='<button type="button" class="cb-queda" id="cb-queda" hidden><b></b><small></small></button>',Zr=e=>`
      <div class="cb-difunde" id="cb-difunde" role="group" aria-label="Avisa que estás en vivo" hidden><button type="button" class="cb-suave" id="cb-dif-avisa">Avisar a todos</button><button type="button" class="cb-suave\
" id="cb-dif-pasa">Compartir</button><button type="button" class="cb-x" id="cb-dif-x" aria-label="Quitar estos dos botones">${e.quitar}</button></div>`;function Xr(e){let{$:a,O:o,recordar:w,hoja:d,cerrarHoja:M}=e,y=e.yo,
u=0,m=0,f=!1,l=0,h="",N=()=>!!u&&/^(aire|volviendo|graba)$/.test(y().fase);function G(){let[ae,oe]=o.hasta.split(":").map(Number),ye=new Date(u);return ye.setHours(ae,oe,0,0),ye.getTime()<u-5*6e4&&ye.setDate(ye.getDate()+
1),ye.getTime()-u>12*36e5?0:ye.getTime()}function E(){if(f||!N())return null;if(o.dura==="hora"){let oe=/^\d\d:\d\d$/.test(o.hasta||"")?G():0;return oe?oe+m-Date.now():null}let ae=Number(o.dura)||0;return ae?ae*6e4+m-y().
lleva:null}function q(){let ae=E(),oe=a("queda");if(oe.hidden=ae==null,ae==null){l=0,h&&(h="",e.cb.dataset.tiempo="");return}let ye=ae/1e3,Ge=ye<=0?"pasa":ye<=60?"ya":ye<=300?"poco":"",Ie=ye<=0?3:ye<=60?2:ye<=300?1:0;Ge!==
h&&(h=Ge,e.cb.dataset.tiempo=h),pt(oe.firstChild,ye<=0?"Te pasaste "+Un(-ye):"Quedan "+Un(ye)),pt(oe.lastChild,y().fase==="graba"&&o.dura!=="hora"?"de "+Un((Number(o.dura)*6e4+m)/1e3):(ye<=0?"terminabas a las ":"terminas\
 a las ")+Wr(Date.now()+ae)),Ie>l&&e.contarle(Ie===3?"Se cumplió tu tiempo. Termina cuando quieras: nada se corta solo.":Ie===2?"Te queda 1 minuto.":"Te quedan "+Math.ceil(ye/60)+" minutos.",!0),l=Ie}let S=ae=>{let oe=E();
oe!=null&&(m+=ae*6e4+(oe<0?-oe:0),M(),q(),e.cambio())};a("queda").onclick=()=>{let ae=E();ae!=null&&d("¿Necesitas más tiempo?","<p>"+(y().fase==="graba"&&o.dura!=="hora"?"":(ae<0?"Terminabas":"Terminas")+" a las <b>"+Wr(
Date.now()+ae)+"</b> ")+"Es solo para guiarte: el programa no se corta solo."+(e.acompanado()?" A tus invitados también les cambia.":"")+"</p>",[["5 minutos más",()=>S(5)],["15 minutos más",()=>S(15)],["Sin hora de te\
rminar",()=>{f=!0,M(),q(),e.cambio()}],["Así está bien",M,"fuerte"]])};function fe(){m=0,f=!1,w(),be(),q(),e.cambio()}a("dura").onchange=()=>{let ae=a("dura").value;o.dura=ae==="hora"?ae:Number(ae)||0,ae==="hora"&&!o.hasta&&
(o.hasta=String((new Date().getHours()+1)%24).padStart(2,"0")+":00"),fe()},a("hasta").onchange=()=>{a("hasta").value&&(o.hasta=a("hasta").value,fe())};let ne=ae=>o[ae]&&o[ae].id?o[ae]:null,U={entrada:"Al empezar suena",despedida:"\
Al terminar suena"};e.cb.querySelectorAll("[data-cortina]").forEach(ae=>{let oe=ae.dataset.cortina;ae.onclick=()=>e.mesa().elegir(oe==="entrada"?"¿Qué suena al empezar?":"¿Qué suena al terminar?",ne(oe)?ne(oe).id:0,ye=>{
o[oe]=ye,w(),be()})}),e.cb.querySelectorAll("[data-sin-cortina]").forEach(ae=>{let oe=ae.dataset.sinCortina;ae.setAttribute("aria-label","Quitar: "+U[oe].toLowerCase()),ae.onclick=()=>{o[oe]=null,w(),be(),e.cb.querySelector(
`[data-cortina=${oe}]`).focus({preventScroll:!0})}});let W=e.web+"/radio",le=!1,B=0,v=()=>a("titulo").value.trim(),k=()=>a("habla").value.trim();function P(){let ae=y(),oe=ae.fase==="aire"&&ae.confirmada&&!le,ye=a("difun\
de");if(ye.hidden===oe&&(ye.hidden=!oe),!oe)return;let Ge=a("dif-avisa");Ge.disabled=B>0,pt(Ge,B?"Avisaste a "+vn(B):"Avisar a todos")}a("dif-x").onclick=()=>{le=!0,P()},a("dif-avisa").onclick=async()=>{d("Avisar que est\
ás en vivo",'<label>Aviso<input id="cb-av-t" type="text" maxlength="60" autocomplete="off"></label><label>Qué dice<input id="cb-av-x" type="text" maxlength="240" autocomplete="off"></label><p id="cb-av-dice" role="statu\
s">Mirando a cuántas personas les llega…</p>',[["Ahora no",M,"",!0],["Avisar",_,"fuerte"]]);let ae=v(),oe=k(),ye="Estamos en vivo: "+ae;a("av-t").value=ae&&ye.length<=60?ye:"Estamos en vivo",a("av-x").value=(ae&&ye.length>
60?ae+". ":"")+(oe?"Con "+oe+". ":"")+"Toca para escucharnos.";let Ge=a("hoja-b").lastChild,Ie=a("av-dice");Ge.disabled=!0;let ce;try{ce=await e.correo("alcance",{},12e3)}catch(J){if(!Ie.isConnected)return;pt(Ie,J&&J.motivo===
"sesion"?"Entra primero a tu cuenta de la página, en «Mensajes». Después vuelve a tocar «Avisar a todos».":J&&J.motivo==="no"?"Tu cuenta no puede mandar avisos: los manda la Administración.":"No se pudo preguntar.\
 Revisa tu internet e intenta otra vez.");return}if(!Ie.isConnected)return;let Le=ce&&ce.todos||{personas:0,conAvisos:0},V=o.avisoEn?Math.round((Date.now()-o.avisoEn)/6e4):1e9;Ie.textContent="",Ie.append("Le llega a ",In(
"b","",vn(Le.personas))," en la campana de la página"+(Le.conAvisos?", y a "+Le.conAvisos+" también en su teléfono":"")+"."),V<180&&Ie.append(In("span","cb-av-ya","Ya avisaste hace "+(V<2?"un momento":V<60?V+" minutos":
V<120?"una hora":"dos horas")+".")),pt(Ge,V<180?"Avisar otra vez":"Avisar a "+vn(Le.personas)),Ge.disabled=!Le.personas};async function _(){let ae=a("av-t").value.trim(),oe=a("av-x").value.trim(),ye=a("hoja-b").lastChild;
if(!ae||!oe){(a("av-t").value.trim()?a("av-x"):a("av-t")).focus();return}if(!ye.disabled){ye.disabled=!0,pt(ye,"Avisando…");try{let Ge=await e.correo("aviso",{titulo:ae,texto:oe});B=Number(Ge&&Ge.personas)||1,o.avisoEn=
Date.now(),w(),e.hizo("aviso","Avisó a "+vn(B)+" que estaba en vivo",{n:B}),a("av-t")&&M(),e.contarle("Listo: ya le avisaste a "+vn(B)+".",!0),P()}catch(Ge){let Ie=Ge&&Ge.motivo==="no"?"Ese mismo aviso salió hace un mom\
ento. Espera diez minutos o cámbiale el texto.":"No se pudo mandar. Revisa tu internet e intenta otra vez.";if(!a("av-dice")){e.contarle(Ie);return}pt(a("av-dice"),Ie),ye.disabled=!1,pt(ye,"Intentar otra vez")}}}a("dif-\
pasa").onclick=()=>{let ae="Estamos en vivo en la Radio Avivando el Fuego"+(v()?": «"+v()+"»":"")+(k()?", con "+k():"")+". Escúchanos aquí: "+W;d("Compartir la radio",'<p>Este mensaje ya va con el enlace para oírte:<\
/p><p class="cb-pasa" id="cb-av-p"></p>',[["Copiar",async()=>{let ye=[...a("hoja-b").children].find(Ge=>Ge.dataset.copia);try{await navigator.clipboard.writeText(ae),pt(ye,"Copiado")}catch{let Ie=document.createRange();Ie.
selectNodeContents(a("av-p"));let ce=getSelection();ce.removeAllRanges(),ce.addRange(Ie),pt(ye,"Cópialo de arriba")}}],["WhatsApp",()=>{M(),window.open("https://wa.me/?text="+encodeURIComponent(ae),"_blank","noopener")},
navigator.share?"":"fuerte"]].concat(navigator.share?[["Compartir…",()=>{M(),navigator.share({text:ae}).catch(()=>{})},"fuerte"]]:[])),a("av-p").textContent=ae,a("hoja-b").firstChild.dataset.copia="1"};let re=()=>Array.
isArray(o.armados)?o.armados:[],K=()=>re().find(ae=>ae.t===v()),ge=()=>({t:v(),h:k(),dura:o.dura||0,hasta:o.dura==="hora"&&o.hasta||"",entrada:ne("entrada"),despedida:ne("despedida"),fila:e.mesa().fila()}),Je=ae=>(ae||[]).
map(oe=>oe.id).join(),na=ae=>JSON.stringify([ae.h,ae.dura,ae.hasta,ae.entrada&&ae.entrada.id,ae.despedida&&ae.despedida.id,Je(ae.fila)]),Be=ae=>ae+(ae===1?" canción":" canciones");a("arma").onclick=()=>{let ae=ge(),oe=e.
mesa().solas();if(ae.t){if(!K()&&re().length>=12){e.contarle("Ya tienes 12 programas guardados. Abre uno que ya no uses y toca «Quitar».");return}o.armados=[ae].concat(re().filter(ye=>ye.t!==ae.t)),w(),be(),Y(),e.contarle(
"«"+ae.t+"» quedó guardado en este equipo"+(ae.fila.length?", con "+Be(ae.fila.length):"")+". La próxima vez tócalo debajo de «Quién habla»."+(oe?" Lo que pusiste «De este equipo» no se guarda: añádelo antes a la\
 radio.":""),!oe)}},a("desarma").onclick=()=>{let ae=v();o.armados=re().filter(oe=>oe.t!==ae),w(),be(),Y(),e.contarle("«"+ae+"» ya no está guardado.",!0)};function we(ae){a("titulo").value=ae.t,a("habla").value=ae.h||
"",Object.assign(o,{titulo:ae.t,habla:ae.h||"",dura:ae.dura||0,entrada:ae.entrada||null,despedida:ae.despedida||null}),ae.hasta&&(o.hasta=ae.hasta),w(),be(),Y();let oe=ae.fila||[],ye=e.mesa().fila(),Ge=()=>{e.mesa().ponerFila(
oe),be()};if(!(!oe.length||Je(oe)===Je(ye))){if(!ye.length&&!e.mesa().solas()){Ge();return}d("¿Poner también su música?","<p></p>",[["Dejar la que tengo",M,"",!0],["Poner la suya",()=>{M(),Ge()},"fuerte"]]),a("hoja-c").
firstChild.textContent="«"+ae.t+"» tiene guardadas "+Be(oe.length)+". Se cambian por lo que hay ahora en tu fila."}}let de=!1,Re=ae=>ae.t!==v()||na(ae)!==na(ge());function Y(){let ae=a("recientes"),oe=v(),ye=re().filter(
Re),Ge=(o.recientes||[]).filter(Ie=>Ie.t!==oe&&!ye.some(ce=>ce.t===Ie.t)).slice(0,5);ae.textContent="",ae.hidden=!(ye.length||Ge.length)||y().fase!=="lista",ye.forEach(Ie=>{let ce=In("button","cb-guardada",Ie.t);ce.insertAdjacentHTML(
"afterbegin",e.I.estrella),ce.setAttribute("aria-label","Abrir «"+Ie.t+"», guardado con su música"),ce.onclick=()=>we(Ie),ae.append(ce)}),Ge.forEach(Ie=>{let ce=In("button","",Ie.t);ce.onclick=()=>{a("titulo").value=Ie.
t,a("habla").value=Ie.h||"",o.titulo=Ie.t,o.habla=Ie.h||"",w(),Y(),be()},ae.append(ce)})}function be(){a("dura").value=String(o.dura||0),a("hasta-l").hidden=o.dura!=="hora",document.activeElement!==a("hasta")&&(a("hasta").
value=o.hasta||"");for(let ye of["entrada","despedida"]){let Ge=ne(ye),Ie=e.cb.querySelector(`[data-cortina=${ye}]`);pt(Ie.lastChild,Ge?Ge.t+(Ge.s?" · "+Un(Ge.s):""):"Nada"),Ie.dataset.hay=String(!!Ge),e.cb.querySelector(
`[data-sin-cortina=${ye}]`).hidden=!Ge}let ae=ne("entrada"),oe=ne("despedida");a("cortinas").hidden=!ae&&!oe,pt(a("cortinas"),[ae?"Tu micrófono se abre solo cuando acaba la entrada.":"",oe?"Al terminar, toca «Despedirme\
»: suena y el programa se cierra solo.":""].filter(Boolean).join(" ")),Fe(),P()}function Fe(){let ae=v(),oe=K(),ye=!!oe&&!Re(oe);ye!==de&&(de=ye,Y()),a("armado").hidden=!ae||y().fase!=="lista",a("arma").hidden=!!ye,pt(a(
"arma"),oe?"Guardar los cambios":"Guardar este programa para otra vez"),a("arma-ya").hidden=!ye,a("desarma").hidden=!oe}return{pintar:be,fichas:Y,tic:q,queda:E,pintarArmado:Fe,difunde:P,entrada:()=>ne("entrada"),despedida:()=>ne(
"despedida"),plazo:()=>E()==null?"":[o.dura,o.hasta,m].join(),empezo:()=>{u=Date.now(),m=0,f=!1,l=0,le=!1,B=0,q(),P()},acabo:()=>{u=0,q(),P()},olvidar:ae=>{["entrada","despedida"].forEach(oe=>{ne(oe)&&ae.includes(o[oe].id)&&
(o[oe]=null)}),o.armados=re().map(oe=>Object.assign({},oe,{entrada:oe.entrada&&ae.includes(oe.entrada.id)?null:oe.entrada,despedida:oe.despedida&&ae.includes(oe.despedida.id)?null:oe.despedida,fila:(oe.fila||[]).filter(ye=>!ae.
includes(ye.id))})),w(),be()},renombrar:(ae,oe)=>{["entrada","despedida"].forEach(ye=>{ne(ye)&&o[ye].id===ae&&(o[ye].t=oe)}),w(),be()},usa:ae=>["entrada","despedida"].filter(oe=>ne(oe)&&o[oe].id===ae).map(oe=>"tu música \
de "+oe).join(" y "),_:()=>({queda:E(),tono:h,mas:m,sin:f,avisados:B,fuera:le,guardados:re().map(ae=>ae.t)})}}var en="audio/webm;codecs=opus",Kr=[1e3,2e3,4e3,8e3,15e3],Cl=600*1e3,es=1600,kl=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,va={mic:'<\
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
6-.8z"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},as=e=>{e=Math.
max(0,Math.floor(e));let a=Math.floor(e/3600),o=Math.floor(e/60)%60,w=e%60;return(a?a+":":"")+String(o).padStart(2,"0")+":"+String(w).padStart(2,"0")},ql=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.round(
e/1048576))+" MB",jl=(e,a)=>`
<div id="cb" data-fase="lista" data-vista="mic" data-para="vivo">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${a.shortcode}" aria-label="Volver a la radio">${va.atras}</a>
    <nav class="cb-espacios" aria-label="Espacios"><button type="button" data-espacio="mic" aria-current="page">Cabina</button><button type="button" data-espacio="radio">La radio</button><button type="button" data-espaci\
o="reportes">Reportes</button></nav>
    <div class="cb-marca">${e}<h1>Cabina</h1><span class="cb-vivito" aria-hidden="true"><i></i><b id="cb-vivito"></b></span></div>
    <span class="cb-hora" id="cb-hora"></span>
    <button class="cb-pastilla" type="button" data-hoja="ayuda" aria-label="Ayuda"><span>Ayuda</span><b>?</b></button>
  </header>
  <div class="cb-cuerpo">
    <div class="cb-izq">
    <section class="cb-frente" aria-label="Estado y micrófono">${pr(va)}
      <div class="cb-estado">
        <p class="cb-luz" role="status"><i></i><b id="cb-luz">Fuera del aire</b></p>
        <p class="cb-reloj" id="cb-reloj" hidden>00:00</p>${Yr}
        <p class="cb-suena" id="cb-suena">Buscando la emisora…</p>
        <p class="cb-datos"><span id="cb-oyentes" hidden></span><span id="cb-senal" hidden></span></p>
        <button type="button" class="cb-escucha" id="cb-escucha" aria-pressed="false" hidden><i>${va.play}</i><span>Escuchar la radio</span></button>
      </div>
      <div class="cb-brasa">
        <canvas id="cb-fuego" aria-hidden="true"></canvas>
        <button id="cb-mic" type="button"><span class="cb-i"></span><b>Probar micrófono</b></button>
      </div>
      <p class="cb-dice" id="cb-dice" role="status">Toca el micrófono para probarlo. Esto todavía no sale al aire.</p>
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Zr(va)}${xr(va)}${Wi(va)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${va.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${va.atras}</button>
      <div class="cb-a-dos">${Pr(va)}${Ei(va)}</div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${ho}${_r}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-otra-on" aria-label="Otra página al aire. Quitar su sonido" hidden>Otra página${va.quitar}</button><button type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden\
="true"></i><span></span></button></div>${mr(va)}${Di(va)}${Gr(va)}
        <div class="cb-mando">${vo}${br}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${va.mic}Micrófono</button>
          <button type="button" data-ver="musica">${va.nota}Música</button>
          <button type="button" data-ver="sonidos">${va.efecto}Sonidos</button>
          <button type="button" data-ver="guion">${va.hojita}Guion</button>
          <button type="button" data-ver="mensajes" id="cb-ver-mens">${va.globo}Mensajes<em class="cb-cuantos" hidden></em></button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${va.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
    <div class="cb-centro">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-centro="musica" aria-pressed="true">${va.nota}Música</button><button type="button" data-centro="guion" aria-pressed="false">${va.
hojita}Guion</button></div>
${xi(va)}
${er()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${va.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${va.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${Pi(va)}
${Fi(va)}
${ar()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${va.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>${Jr(va)}
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${va.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${va.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${va.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>${Zi}
      </section>
    </div>
    <div class="cb-espacio">${Br(va)}
${tr()}
    </div>
  </div>
${_i(va)}${Ai(va)}${hr(va)}${Or(va)}${Hr(va)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Ll=e=>it?`<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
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
    ${it?"<li>En Safari puedes salir de la página mientras grabas: no se detiene. Si otra aplicación usa el sonido, se pone en pausa sola.</li>":a?"<li>Si sales de la página, la grabación se pone en pausa sola.</li>":
"<li>Puedes mirar otras páginas mientras grabas: no se detiene.</li>"}</ul>
    <h3>Mis programas</h3><ul class="cb-lista">
    <li>${window.innerWidth<900?"Se abre arriba, en <b>Programas</b>.":"Se abre en <b>Mis programas</b>, debajo del micrófono."} Ahí están los que salieron en vivo, los que grabaste y tus jingles. Tócalos para oírlos: s\
olo los oyes tú.</li>
    <li>En los tres puntos de cada uno está <b>Compartir</b>: lo manda completo por WhatsApp o por correo, y se oye sin entrar a nada.</li>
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
    <li>En <b>Cuánto dura</b> dices cuánto tienes, o hasta qué hora. Junto al reloj ves lo que te queda, y te avisa a los cinco minutos y al último. Nunca corta nada.</li>
    <li>En <b>Al empezar suena</b> eliges tu música de entrada: suena sola al salir al aire, y cuando acaba se abre tu micrófono. Si quieres hablar antes, encima de la música, abre tú el micrófono.</li>
    <li>En <b>Al terminar suena</b>, la de despedida. Cuando digas adiós, toca <b>Terminar</b> y después <b>Despedirme</b>: suena tu música y el programa se cierra solo. Si te arrepientes, abre tu micrófono y sigues al a\
ire.</li>
    <li>Con <b>Guardar este programa para otra vez</b> quedan el nombre, el tiempo, la entrada, la despedida y toda tu fila. La próxima vez tócalo debajo de <b>Quién habla</b>, con su estrella, y ya está armado.</li>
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
</dd></dl>`]});function ts({CFG:e,letras:a,donde:o,limpiarTitulo:w,movil:d,radio:M}){let y=document.getElementById("webdj-original");y&&(y.hidden=!0);let u=document.getElementById("footer");u&&(u.hidden=!0);let m=document.
createElement("div");m.innerHTML=jl(a,e).trim(),o.insertAdjacentElement("afterbegin",m.firstChild);let f=document.getElementById("cb"),l=t=>document.getElementById("cb-"+t),h={usuario:"",microfono:"",modo:"voz",kbps:128,
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{h=Object.assign(h,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in h&&(d?h.microfono=h.mic:h.mic&&h.vol>130&&(h.vol=100),delete h.mic);let N=()=>{let t={};
return Object.keys(h).forEach(g=>{t[g]=JSON.stringify(h[g])}),t},G=t=>{try{return JSON.parse(t||"{}")||{}}catch{return{}}},E=N();function q(){let t={};try{t=G(localStorage.getItem("af:cabina"))}catch{}let g=N();Object.keys(
g).forEach(x=>{g[x]!==E[x]&&(t[x]=h[x])}),E=g;try{localStorage.setItem("af:cabina",JSON.stringify(t))}catch{}}window.addEventListener("storage",t=>{if(t.key!=="af:cabina")return;let g=G(t.newValue);["emisiones","reciente\
s","oidos","armados"].forEach(x=>{x in g&&JSON.stringify(h[x])===E[x]&&(h[x]=g[x],E[x]=JSON.stringify(g[x]))})});let S="lista",fe=!1,ne=!1,U=!1,W=0,le=0,B=null,v=null,k=null,P=null,_=!1,re=null,K=!1,ge=0,Je=0,na=0,Be=0,we=0,
de=!1,Re=0,Y=!1,be=null,Fe=null,ae=!1,oe=null,ye=null,Ge=null,Ie=null,ce=!1,Le=-99,V="",J=null,Qe,Q,Ae,he,$e,Ze,da,ca,la,Se,i,R,O,Z,xe=d||it||/^Linux (arm|aarch)/i.test(navigator.platform)&&!/CrOS/.test(navigator.userAgent),
Te=null,oa=null,ya=null,ua=0,D=0,n=!1,T,H=h.microfono||"",te=0,F=0,p=!1,A=!1,ue="",pe=0,Me=new Set,ke=new Float32Array(1024);function Ye(){let t=navigator.audioSession;if(!t)return;let g=Te||ua?"play-and-record":S!=="lis\
ta"||Ra.activo()||di()?"playback":"auto";if(t.type!==g)try{t.type=g}catch{}}function ea(){if(Ye(),!J){J=new(window.AudioContext||window.webkitAudioContext);let t=pa=>{let Sa=J.createGain();return Sa.gain.value=pa,Sa},g=()=>{
let pa=J.createDynamicsCompressor();return pa.threshold.value=-3,pa.knee.value=0,pa.ratio.value=20,pa.attack.value=.002,pa.release.value=.2,pa};Qe=t(1),Q=t(1),Ae=t(0),$e=g(),Ze=J.createMediaStreamDestination();try{Ze.channelCount=
2}catch{}Qe.connect(Q),Q.connect($e),$e.connect(Ze),da=t(h.vol/100),i=t(1),ca=J.createBiquadFilter(),ca.type="highpass",ca.frequency.value=80,la=J.createDynamicsCompressor(),la.threshold.value=-26,la.knee.value=14,la.ratio.
value=3,la.attack.value=.005,la.release.value=.25,R=J.createAnalyser(),R.fftSize=1024,Z=J.createAnalyser(),Z.fftSize=256,Z.smoothingTimeConstant=.72,da.connect(R),da.connect(Z);let x=Ea.conectar({ctx:J,G:t,maestro:Qe});Se=
x.entra,x.sale.connect(i),i.connect(Qe);let Ee=v=Ba.conectar({ctx:J,voz:x.oreja,G:t,limitador:g});x.oreja.connect(Ae),he=t(1),he.connect(Ee),x.sonidos.connect(he);let Oe=t(1);Oe.connect(he),Ie={ctx:J,bus:Q,casa:Ee,maestro:Qe,
intimo:Ae,musica:Oe,G:t,limitador:g},Za.preparar(),qe(),O=J.createAnalyser(),O.fftSize=512,$e.connect(O),ga.conectar({ctx:J,maestro:Qe,casa:Oe,G:t});let Xe=J.createConstantSource();Xe.offset.value=0,Xe.connect(Qe),Xe.start(),
setTimeout(Ea.son.preparar,d?600:1500)}return J.state!=="running"&&J.resume().catch(()=>{}),J}function qe(){if(J){try{da.disconnect(ca)}catch{}try{da.disconnect(Se)}catch{}ca.disconnect(),la.disconnect(),h.modo==="mesa"?
da.connect(Se):(da.connect(ca),ca.connect(la),la.connect(Se))}}let Pe=()=>(h.modo!=="mesa"||qa.dentro().length>0)&&!Ba.sinEco(),ze=(t,g,x=.02)=>{J&&t.gain.setTargetAtTime(g,J.currentTime,x)};function aa(t){if(ya)return ya;
let g,x=ya=new Promise(Ee=>{g=Ee});return r(t,x).then(g,()=>g(!1)),x}async function r(t,g){let x=()=>{ya===g&&(ya=null)};if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return Fa("Este navegador no deja \
usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),x(),!1;ua++,Ye(),ea(),Pa(),!p&&!t&&Fa("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let Ee=setTimeout(()=>{x(),Pa(),
Fa("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),Oe=h.modo!=="mesa",Xe={echoCancellation:Pe()&&(d||"all"),noiseSuppression:Oe,
autoGainControl:Oe,channelCount:{ideal:Oe?1:2}},pa=async()=>{try{return await navigator.mediaDevices.getUserMedia({audio:Xe})}catch(Aa){if(Xe.echoCancellation!=="all"||/NotAllowed|Security|NotFound|Overconstrained/.test(
Aa.name))throw Aa;return Xe.echoCancellation=!0,navigator.mediaDevices.getUserMedia({audio:Xe})}};await ta();let Sa=ra();Sa?Xe.deviceId={exact:Sa.id}:H&&(Xe.deviceId={exact:H});try{let Aa;try{Aa=await pa()}catch(nt){if(!Xe.
deviceId||!/NotFound|Overconstrained/.test(nt.name))throw nt;H="",delete Xe.deviceId,Aa=await pa()}!d&&!Xe.deviceId&&(await ta(),Sa=ra(),Sa&&Ne(Aa.getAudioTracks()[0].label)!==Sa.n&&(Aa.getTracks().forEach(nt=>nt.stop()),
Xe.deviceId={exact:Sa.id},Aa=await pa()));let Da=fa();C(),Te=Aa,oa=J.createMediaStreamSource(Aa),oa.connect(da),T=J.createAnalyser(),T.fftSize=1024,oa.connect(T),te=Date.now(),F=0;let Ga=Aa.getAudioTracks()[0];return S===
"lista"&&(I=null),Ga.addEventListener("ended",()=>{Te===Aa&&(D=Date.now(),S!=="lista"&&!d&&!I&&(I={id:Sa&&Sa.id||H,n:fa()}),C(),Ba.cerrado(),Fa("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),Pa(),S===
"graba"&&!K&&Oa.corte(),S!=="lista"&&X())}),wa=Date.now(),Wa=-99,Da!==fa()&&(n=!1),await He(),!0}catch(Aa){let Da=Aa&&Aa.name;return Fa(Da==="NotAllowedError"||Da==="SecurityError"?d?"El micrófono está bloqueado. Toca el\
 candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":Da===
"NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":Da==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a to\
car para intentar otra vez.","mal"),!1}finally{clearTimeout(Ee),x(),ua--,Pa()}}function C(){if(oa){try{oa.disconnect()}catch{}oa=null}if(Te){let t=Te;Te=null,t.getTracks().forEach(g=>g.stop())}Ye()}let I=null;function X(){
setTimeout(async()=>{if(xe&&document.hidden)return X();if(!(Te||S==="lista")){if(I&&(await ta(),!Ve.some(t=>ve(t)||!t.raro)))return l("falta").hidden&&vt("Se soltó tu micrófono y nadie te oye. Conéctalo: vuelve solo."),
X();await aa()?Ue():X()}},2500)}let ve=t=>!!I&&(t.id===I.id||t.n===I.n);function Ue(){if(!I||!Te)return;let t=fa(),g=S==="graba";t===I.n?(I=null,vt("Volvió tu micrófono."+(g?" Toca «Seguir» cuando quieras.":K?"":" Ya\
 te oyen otra vez."),!0)):I.dicho||(I.dicho=!0,vt("Se soltó «"+I.n+"». Mientras vuelve, "+(g?"puedes seguir con":"te oyen por")+" «"+t+"»."))}function se(){if(!I||S==="lista"||ya)return;let t=Ve.find(ve);!t||Te&&fa()===
t.n||(H=t.id,aa(!0).then(g=>{g&&Ue()}))}let Ne=t=>t.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),Ve=[],ma=0;
async function ta(){let t=[];try{t=await navigator.mediaDevices.enumerateDevices()}catch{}Ba.leer(t),t=t.filter(x=>x.kind==="audioinput"&&x.label);let g=t.find(x=>x.deviceId==="default");Ve=t.filter(x=>x.deviceId&&!/^(default|communications)$/.
test(x.deviceId)).map(x=>({id:x.deviceId,n:Ne(x.label),raro:kl.test(x.label),equipo:!!g&&g.label.endsWith(x.label)})),Ve.sort((x,Ee)=>x.raro-Ee.raro||Ee.equipo-x.equipo)}let ra=()=>Ve.find(t=>t.id===H)||(d?null:Ve[0])||null;
async function He(){if(await ta(),!Ve.length)return;let t=l("cual");t.textContent="";let g=(Ee,Oe)=>{let Xe=document.createElement("option");Xe.value=Ee,Xe.textContent=Oe,t.appendChild(Xe)};d&&g("","El de este equipo"),Ve.
forEach(Ee=>g(Ee.id,Ee.n+(Ee.equipo?" (el de este equipo)":Ee.raro?" · programa, no micrófono":"")));let x=Te&&!d&&Ve.find(Ee=>Ee.n===fa());t.value=(x||ra()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&
navigator.mediaDevices.addEventListener("devicechange",()=>{Tn=!1,Ba.antes(),clearTimeout(ma),ma=setTimeout(async()=>{await ta(),await He(),Ba.cambio(),se()},250)});let fa=()=>Te?Ne(Te.getAudioTracks()[0].label):"",Ma=!1,
ka=(t,g)=>{ue=t,Ma=!!g,pe=Date.now()+7e3,Fa(t,"ojo")};async function $a(){if(p||d||S!=="lista")return;p=!0;let t=fa(),g=H;Me.add(t),Fa(`«${t}» no da sonido. Pruebo otro micrófono…`,"ojo");let x=new Set([t]);for(let{
id:Ee,n:Oe}of Ve.slice())if(!(x.has(Oe)||!Te||S!=="lista")&&(x.add(Oe),H=Ee,!!await aa())){for(let Xe=0;Xe<14&&!F;Xe++)await new Promise(pa=>setTimeout(pa,100));if(F){p=!1,ka(`«${t}» no da sonido, así que puse «${Oe}\
». Habla para probarlo.`),Ba.abierto();return}Me.add(Oe)}Te&&S==="lista"&&(H=g,await aa()),p=!1,A=!0}let ja=0,Wa=-99,wa=0,za=0,ba=0,Ua=0,Xa=0,Ja=()=>{R.getFloatTimeDomainData(ke);let t=0,g=0;for(let x of ke){t+=x*x;let Ee=Math.
abs(x);Ee>g&&(g=Ee)}return g>.985&&(za=Date.now()),10*Math.log10(t/ke.length+1e-10)};function at(t){if(!(!Te||J.state!=="running")){T.getFloatTimeDomainData(ke);for(let g of ke)if(g>1e-5||g<-1e-5){!F&&h.microfono!==H&&(h.
microfono=H,q()),F=t;return}}}let c=it?!mn():!xe;function L(){if(!Te||K||J.state!=="running")return!1;let t=Te.getAudioTracks()[0],g=Date.now()-Math.max(F,te);return g<(document.hidden?400:700)||c&&!t.muted&&t.readyState===
"live"&&g<(xe?8e3:2e4)}let $=0;setInterval(ie,100);function ie(){if(!J)return;let t=$=Date.now();S!=="lista"&&J.state!=="running"&&t-ja>1200&&(ja=t,Ba.revisar(),J.resume().catch(()=>{}),Fa("El sonido se detuvo. Lo estoy \
encendiendo otra vez…","mal"));let g=S==="graba",x=g&&Oa.enPausa(),Ee=ce=qa.medir(),Oe=qa.privado(),Xe=S==="lista"?"":qa.nombres(),pa=[S,K,!!Te,x].join();if(pa!==V&&(V=pa,qa.cambio()),Ee&&!re&&Za.habla(),!Te){Le=-99,ga.
nivelar(Ee),rt.nivelar(Ee),Ea.son.nivelar(Ee),ht.voz(!1),f.style.setProperty("--n",0),g&&!ya&&Fa(x?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abrir tu micrófono.","ojo");return}let Sa=Le=
Ja();at(t);let Aa=t-Math.max(F,te);g&&xe&&!K&&!x&&!ya&&F&&Aa>2e3&&Oa.corte(),!F&&Aa>1500&&!A&&!p&&!d&&S==="lista"&&$a(),Wa=Math.max(Wa-1.1,Sa),Sa>-52&&(wa=t),Sa>-38&&(ba=t,n=!0);let Da=!K&&t-ba<900;(Da||rt.suena())&&!re&&
Za.habla(),ga.nivelar(Da||Ee),rt.nivelar(Da||Ee),Ea.son.nivelar(Da||Ee),ht.voz(!K&&Sa>-38),Ba.vigilar(t),f.style.setProperty("--n",Math.max(0,Math.min(1,(Sa+58)/46)).toFixed(2));let Ga=String(K&&S!=="lista"&&t-ba<700);f.
dataset.habla!==Ga&&(f.dataset.habla=Ga);let nt=K&&S==="aire"&&Ca<.01&&!ga.cancion()&&!ga.separador()&&!Ea.son.suenan()&&!rt.suena();nt||(Xa=t),!(_e||ya||p||t-Ua<700)&&(Ua=t,x?Fa("En pausa: no se está grabando nada.","o\
jo"):K?Fa(t<pe&&Ma?ue:P?"Suena tu despedida. Al acabar se cierra solo. Si quieres seguir, abre tu micrófono.":k&&U&&ga.cancion()?"Suena tu entrada. Tu micrófono se abre solo cuando acabe.":Oe?g?"Hablan entre ustedes: n\
o se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":Xe?"Tu micrófono está cerrado. Se oye a "+Xe+(ga.cancion()?" y la música.":"."):rt.suena()?"Micrófono cerrado: se oye la otra página"+(ga.cancion()?
" y la música.":"."):ga.cancion()?"Micrófono cerrado: solo se oye la música.":Ea.son.fondo()&&Ea.son.suenan()?"Micrófono cerrado: solo se oye el fondo.":nt?"Micrófono cerrado y sin música: la radio está en silencio.":
g?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyentes no te escuchan.",t-Xa>4e3&&!Xe&&!Oe?"mal":"ojo"):Aa>2500&&!(d&&F)?Fa(F?"No entra nada por el micrófono. Si no estás en silencio, mira si tocast\
e su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):t<pe&&(Ma||!n)?Fa(ue,"ojo"):
t-wa>3500?Fa(S==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):t-za<1800?Fa("Muy fuerte: aléjate \
un poco o baja el volumen del micrófono.","ojo"):Wa<-34?Fa("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):S==="volviendo"?Fa("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):
Fa(S==="aire"?"Te están oyendo bien.":g?"Se está grabando bien.":Oa.para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))}let je=l("fuego"),De=je.getContext(
"2d"),Ke=new Uint8Array(128),We=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,sa=0,ha=0,Ca=0,s=l("nivel"),b=new Float32Array(72);function j(){let t=je.clientWidth||260,g=Math.min(window.devicePixelRatio||
1,2);sa=t,je.width=je.height=Math.round(t*g),De.setTransform(g,0,0,g,0,0)}function me(t){if(requestAnimationFrame(me),document.hidden||t-ha<32)return;ha=t,(!sa||je.clientWidth!==sa)&&j();let g=sa/2,x=sa*.315,Ee=!!(J&&Te),
Oe=S==="aire";Ee&&Z.getByteFrequencyData(Ke),De.clearRect(0,0,sa,sa),De.lineCap="round";for(let Xe=0;Xe<72;Xe++){let pa=Math.abs((Xe+36)%72-36)/36,Sa=Ee?Math.pow(Ke[2+Math.floor(pa*58)]/255,1.5):0,Aa=We?.05:.05+.035*Math.
sin(t/700+Xe*.7);b[Xe]+=(Math.max(Sa,Aa)-b[Xe])*.38;let Da=Xe/72*Math.PI*2+Math.PI/2,Ga=3+b[Xe]*sa*.15,nt=Math.cos(Da),qt=Math.sin(Da);De.strokeStyle=K?"rgba(180,160,200,.35)":`hsla(${8+b[Xe]*42},100%,${46+b[Xe]*24}%,${Ee?
.95:.4})`,De.lineWidth=sa*.0135,De.beginPath(),De.moveTo(g+nt*x,g+qt*x),De.lineTo(g+nt*(x+Ga),g+qt*(x+Ga)),De.stroke()}if(J){O.getFloatTimeDomainData(ke);let Xe=0;for(let pa=0;pa<512;pa++){let Sa=Math.abs(ke[pa]);Sa>Xe&&
(Xe=Sa)}Ca=Math.max(Xe,Ca*.9),s.style.transform=`scaleX(${Math.min(1,Math.pow(Ca,.6)).toFixed(3)})`}if(Oe||S==="graba"&&!Oa.enPausa()){let Xe=.5+.5*Math.sin(t/420);De.strokeStyle=`rgba(${Oe?"255,70,20":"251,238,214"},${.25+
Xe*.35})`,De.lineWidth=2,De.beginPath(),De.arc(g,g,x-5,0,7),De.stroke()}}requestAnimationFrame(me);let _e=null,z=null,ee=t=>f.querySelectorAll("[data-grabarme]").forEach(g=>Ha(g,t));function Ce(){if(_e||S!=="lista")return;
if(z){z.pause(),z=null,Pa();return}if(!Te||!window.MediaRecorder)return;let t=MediaRecorder.isTypeSupported(en)?en:"",g=new MediaRecorder(Ze.stream,t?{mimeType:t}:{}),x=[];_e=g;let Ee=6,Oe=()=>{_e!==g||g.state==="inactiv\
e"||(ee(Ee?"Habla ahora… "+Ee:"Un momento…"),Fa("Grabando tu prueba. Solo la oyes tú.","bien"),Ee-- >0?setTimeout(Oe,1e3):g.stop())};g.ondataavailable=Xe=>{Xe.data.size&&x.push(Xe.data)},g.onstop=()=>{if(_e=null,g.callada||
S!=="lista"){Pa();return}let Xe=URL.createObjectURL(new Blob(x,{type:g.mimeType})),pa=new Audio(Xe);z=pa,Ba.por(pa),pa.onended=pa.onpause=()=>{URL.revokeObjectURL(Xe),z===pa&&(z=null),Pa()},pa.play().catch(()=>{z=null,Pa()}),
Pa()},g.start(),Oe()}let ia=()=>{if(_e){_e.callada=!0;try{_e.stop()}catch{}}z&&z.pause()},Ta=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",La=(t,g)=>JSON.stringify({type:"hel\
lo",data:{mime:en,user:t.u,password:t.p,audio:{channels:2,bitrate:g}}});function xa(t,g){let x=String(t&&t.reason||"");return/auth/i.test(x)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la d\
el panel."}:/hello/i.test(x)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(x)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===
!1?{t:"Este equipo está sin internet."}:{t:g?"La emisora cortó la conexión"+(x?" («"+x+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let Va=()=>{let t=l("\
usuario").value.trim(),g=l("clave").value;return t&&g?{u:t,p:g}:null};function Ka(){let t=Va();if(!t)return Vt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let g=l("comprobar");return g.disabled=
!0,g.textContent="Comprobando…",Vt(""),new Promise(x=>{let Ee=!1,Oe=!1,Xe=0,pa=(Aa,Da,Ga)=>{Oe||(Oe=!0,clearTimeout(Xe),g.disabled=!1,g.textContent="Comprobar la clave",ae=Aa,Vt(Da,Ga),Aa&&Dt(t),Pa(),x(Aa))},Sa;try{Sa=
new WebSocket(Ta(),"webcast")}catch{pa(!1,"No se pudo llegar a la emisora.","mal");return}Xe=setTimeout(()=>{try{Sa.close()}catch{}pa(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),Sa.onopen=()=>{Ee=!0,Sa.send(
La(t,128)),setTimeout(()=>{Sa.readyState===1&&(pa(!0,"Clave correcta. No salió nada al aire.","bien"),Sa.close(1e3))},es)},Sa.onclose=Aa=>{let Da=xa(Aa,Ee);pa(!1,Da.t,"mal")}})}function Dt(t){if(h.usuario=t.u,q(),ae=!0,
window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:t.u,password:t.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}let Vn=!1,an=0;async function cs(){
let t=an;if(an=Date.now(),!(an-t<600||_)){if(S==="graba")return Oa.terminar();if(S==="lista"&&Oa.para()==="grabar")return ia(),Oa.empezar();if(S!=="lista")return Fo();if(!Vn){Vn=!0;try{await us()}finally{Vn=!1}}}}async function us(){
if(dt(""),vi.enOtra())return vi.avisarOtra();if(!window.MediaRecorder||!MediaRecorder.isTypeSupported(en))return dt(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actu\
alízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(ea(),!l("titulo").value.trim())return dt("Ponle nombre a tu programa.","titulo");if(!Va())return dt("Falta tu clave de locu\
tor.",l("usuario").value.trim()?"clave":"usuario");Ra.parar(),Za.sostener();let t=g=>(Za.soltar(),dt(g));if(!Te){if(!await aa())return t("Primero hay que abrir el micrófono.");Ba.abierto()}if(ia(),oe&&oe.live&&oe.live.is_live&&
(await It(),oe&&oe.live&&oe.live.is_live))return t("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");st(ne),n||K?$n():Vo()}function Bn(){st(!1),ne&&Te&&(C(),Ba.cerrado())}function Vo(t=$n,g="\
Salir así"){let x=0,Ee=Xe=>()=>{clearInterval(x),Qa(),Xe()},Oe=()=>{t===$n&&Za.soltar()};Et("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nad\
a? Elige otro micrófono.</p>",[["Elegir otro",Ee(()=>{Oe(),dt("Elige otro micrófono y habla para probarlo.","cual")}),"",!0],[g,Ee(t)]]),x=setInterval(()=>{l("hoja").hidden?(clearInterval(x),Oe()):n&&Ee(t)()},150)}let Hn=0;
function $n(){let t=_a.entrada();ga.traer([t,_a.despedida()]);let g=K?5:3;S="conectando",ga.cerrar(),tt("mic"),Pa(),window.scrollTo(0,0);let x=()=>Et("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${g+1}</p><p>${t?
"<b>Primero suena tu entrada.</b> "+(K?"Tu micrófono está cerrado: lo abres cuando quieras hablar.":"Tu micrófono se abre solo cuando acabe."):K?"<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abr\
es cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(K?[["Abrir mi micrófono",()=>{ne=!1,st(!1),x()}]]:[]).concat([["Todavía no",()=>{Date.now()-an<600||(clearTimeout(Hn),Za.soltar(),S="lis\
ta",Bn(),Qa(),Pa())}]]));x();let Ee=()=>{let Oe=l("cuenta");if(Oe&&(Oe.textContent=g),g-- >0){Hn=setTimeout(Ee,1e3);return}ln=l("mic"),Qa(),Fe=Va(),ge=0,Je=0,na=0,we=0,de=!1,on(),Bo(t),gn()};Ee()}function Bo(t){if(!t)return;
let g=!K;g&&st(!0),k={m:t,abre:g,ya:!1}}function Ho(){!k||k.ya||(k.ya=!0,ga.cortina(k.m,1),U=k.abre,ga.alDia(),Pa())}function gn(){clearTimeout(Be),Be=0;let t=Number(h.kbps)||128,g={ws:null,rec:null,abierto:!1,seguro:!1,
fin:!1,dado:0,ido:0,idoEn:0};be=g,Pa();try{g.ws=new WebSocket(Ta(),"webcast")}catch{return yn(g,null)}let x=setTimeout(()=>{if(!g.abierto){try{g.ws.close()}catch{}yn(g,null)}},12e3);g.ws.onopen=()=>{if(clearTimeout(x),g.
abierto=!0,be!==g){g.ws.close(1e3);return}g.ws.send(La(Fe,t)),g.rec=new MediaRecorder(Ze.stream,{mimeType:en,audioBitsPerSecond:t*1e3}),g.rec.ondataavailable=Ee=>{Ee.data.size&&g.ws.readyState===1&&(g.dado+=Ee.data.size,
g.ws.send(Ee.data))},g.rec.start(1e3),Ho(),setTimeout(()=>{be===g&&g.ws.readyState===1&&ds(g)},es)},g.ws.onclose=Ee=>{clearTimeout(x),yn(g,Ee)}}function ds(t){t.seguro=!0;let g=S==="volviendo";if(S="aire",na=0,on(),ge||(ge=
Date.now()),Za.sosteniendo()||Za.sostener(),Dt(Fe),Vt(""),Yo(),!g){_a.empezo(),vs(),Zo(),h.emisiones=[{en:Date.now(),t:h.titulo,h:h.habla}].concat(h.emisiones||[]).slice(0,80),q();try{history.pushState({afCabina:1},"")}catch{}}
Wn(),ga.alDia(),Pa(),setTimeout(It,4e3),Ea.son.alistarFondo(),document.hidden&&!re&&(re={en:Date.now(),reloj:J.currentTime,cayo:!1},Za.sale())}function yn(t,g){if(t.fin)return;if(t.fin=!0,t.rec&&t.rec.state!=="inactive")
try{t.rec.stop()}catch{}if(be!==t||(be=null,fe))return;let x=xa(g,t.abierto);if(!ge||x.clave){wn(!!ge?x.t:""),x.clave&&(ae=!1,Vt(x.t,"mal")),dt(x.t,x.clave?"clave":"");return}if(re&&(re.cayo=!0),S="volviendo",de=!1,on(),
na||(na=Date.now(),Je=0),Date.now()-na>Cl&&!re){wn("Se perdió la conexión y no se pudo volver.");return}Be=setTimeout(gn,Kr[Math.min(Je++,Kr.length-1)]),Pa()}window.addEventListener("online",()=>{S==="volviendo"&&!be&&
!fe&&(clearTimeout(Be),gn()),qa.mira()});let $o=0;function fs(){let t=Date.now(),g=t-$o>3e3,x=be;if($o=t,S!=="aire"||!x||!x.ws)return;let Ee=x.ws.bufferedAmount,Oe=x.dado-Ee;if(g||!x.idoEn||Oe>x.ido||!Ee)x.ido=Oe,x.idoEn=
t;else if(t-x.idoEn>(window.AF_ATASCO||2e4)){try{x.ws.close()}catch{}yn(x,null)}}function ps(){clearTimeout(Be),Be=0;let t=be;if(be=null,fe=!0,na=0,S="volviendo",de=!1,on(),t){if(t.fin=!0,t.rec&&t.rec.state!=="inactive")
try{t.rec.stop()}catch{}try{t.ws.close(1e3)}catch{}}Pa()}function ms(){fe=!1,Je=0,st(!0),gn()}function Fo(){if(S==="conectando"){l("hoja").hidden||Qa(),wn("");return}if(P){Fn();return}let t=_a.despedida(),g=()=>{Qa(),Go(
900)};Et("¿Terminar la transmisión?",t?"<p>Con <b>Despedirme</b> se cierra tu micrófono, suena tu música de despedida y el programa termina solo.</p>":"<p>La radio sigue sola con su programación.</p>",[["Seguir al a\
ire",Qa,"",!0]].concat(t?[["Terminar ya",g],["Despedirme",()=>{Qa(),Qo(()=>Go(1300))},"fuerte"]]:[["Sí, terminar",g,"fuerte"]]))}function Go(t){_||(_=!0,ze(Q,0,.25),setTimeout(()=>{_=!1,wn("fin"),ze(Q,1)},t))}function Qo(t){
let g=_a.despedida();if(!g){t();return}an=Date.now(),qa.dentro().length&&!qa.privado()&&qa.secreto(!0),st(!0),ga.cortina(g,2),P=t,ga.alDia(),Pa()}let Fn=()=>{let t=P;P=null,t()};function wn(t){wt.porque(t==="fin"?"":t),P=
k=null,qa.privado()&&qa.secreto(!1),clearTimeout(Be),clearTimeout(Hn),Be=0;let g=ge?(Date.now()-ge)/1e3:0,x=be;if(be=null,Fe=null,g&&h.emisiones&&h.emisiones[0]&&(h.emisiones[0].fin=Date.now(),q()),x){if(x.fin=!0,x.rec&&
x.rec.state!=="inactive")try{x.rec.stop()}catch{}try{x.ws.close(1e3)}catch{}}fe=!1,Za.soltar(),S="lista",ge=0,g&&(ne=!1),Bn(),g?(ga.callar(),Ea.acabo(),rt.quitar()):ga.sinCortinas(),_a.acabo(),ye&&(ye.release().catch(()=>{}),
ye=null);let Ee=gs();try{history.state&&history.state.afCabina&&history.back()}catch{}Pa(),It(),g&&Ee.then(Oe=>{Ge=Oe,Et(t==="fin"?"Programa terminado":"Se cortó el programa",`<p>${t==="fin"?"Gracias por servir. La radi\
o ya sigue con su programación.":t}${g>15?" Lo que salió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${as(g)}</dd>${we?`<dt>Máximo de oyentes</dt><dd>${we}</dd>`:""}${Oe?
`<dt>Tu copia</dt><dd>${ql(Oe.peso)}</dd>`:""}</dl>`,(Oe?[["Descargar la copia",()=>{let Xe=document.createElement("a");Xe.href=Oe.url,Xe.download=Oe.nombre,document.body.appendChild(Xe),Xe.click(),Xe.remove()},"queda"]]:
[]).concat([["Ver mis programas",()=>{Qa(),ut.abrir()}]],g>15?[["Ver el reporte",bs]]:[],[["Listo",Qa,"fuerte"]]))})}function bs(){Qa();let t=wt.reporte();tt("reportes"),t.then(g=>{g&&f.dataset.vista==="reportes"&&ht.irA(
"reportes","/"+g)})}let Nt=null,Wo="",tn=0,Jo=t=>{Wo=t.title+"|"+t.artist,tn=0,be&&be.ws&&be.ws.readyState===1&&be.ws.send(JSON.stringify({type:"metadata",data:t}))};function Yo(){let t=l("titulo").value.trim(),g=l("habl\
a").value.trim();h.titulo=t,h.habla=g,q(),Nt={title:t||"En vivo",artist:g||e.station},Jo(Nt)}function hs(){if(S!=="aire"||!Nt)return;let t=h.anuncia!==!1&&K&&ga.cancion(),g=t&&!t.e?{title:t.t,artist:t.f?e.station:t.a||e.
station}:Nt;g.title+"|"+g.artist===Wo?tn=0:tn?Date.now()-tn>1400&&Jo(g):tn=Date.now()}function Zo(){let t=l("titulo").value.trim(),g=l("habla").value.trim();t&&(h.recientes=[{t,h:g}].concat((h.recientes||[]).filter(x=>x.
t!==t)).slice(0,5),q(),Gn())}let Gn=()=>{_a.fichas(),_a.pintarArmado(),_a.difunde()},En=null;function vs(){if(h.copia)try{let t=new MediaRecorder(Ze.stream,{mimeType:en,audioBitsPerSecond:128e3}),g=[];t.ondataavailable=x=>{
x.data.size&&g.push(x.data)},t.start(5e3),En={r:t,partes:g,t:l("titulo").value.trim(),d:new Date}}catch{En=null}}function gs(){let t=En;return En=null,t?(Ge&&(URL.revokeObjectURL(Ge.url),Ge=null),new Promise(g=>{let x=()=>{
let Ee=new Blob(t.partes,{type:"audio/webm"}),Oe=t.d,Xe=pa=>String(pa).padStart(2,"0");g(Ee.size?{url:URL.createObjectURL(Ee),peso:Ee.size,nombre:(t.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+Oe.getFullYear()+
"-"+Xe(Oe.getMonth()+1)+"-"+Xe(Oe.getDate())+" "+Xe(Oe.getHours())+"."+Xe(Oe.getMinutes())+".webm"}:null)};if(t.r.state==="inactive")x();else{t.r.onstop=x;try{t.r.stop()}catch{x()}}})):Promise.resolve(null)}let Xo=0,Ko=0,
nn=0,on=()=>{Re=0,Y=!1},ei=()=>{S==="aire"&&++Re>=(de?3:9)&&(de=!1,Y=!0,rn())},ai=()=>!!nn&&Date.now()-nn>2e4,Qn=()=>oe&&oe.listeners&&oe.listeners.current||0,ti=()=>Math.max(0,Qn()-(ai()?1:0)),ni=()=>{let t=Qn(),g=ai()&&
t>0;return t===1?g?"1 oyente: tú":"1 oyente":t+" oyentes"+(g?", contigo":"")};function It(){return clearTimeout(Xo),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store",signal:window.AbortSignal&&AbortSignal.timeout?AbortSignal.
timeout(9e3):void 0}).then(t=>t.ok?t.json():Promise.reject()).then(t=>{oe=t,Ko=Date.now();let g=!!(t.live&&t.live.is_live);S==="aire"&&(we=Math.max(we,ti()),g?(de=!0,on()):ei()),l("oyentes").innerHTML=va.gente+" "+ni(),l(
"oyentes").hidden=!1,rn()}).catch(()=>{oe=null,ei(),rn()}).then(()=>{Xo=setTimeout(It,S==="aire"&&(!de||Re)?4e3:12e3)})}function rn(){let t=oe&&oe.now_playing&&oe.now_playing.song,g=l("suena");if(S==="graba")g.textContent=
"La radio sigue con lo suyo: esto no sale al aire.";else if(S==="aire")g.textContent=de?c?d||it?"Estás en toda la radio. Puedes leer en otra aplicación: sigues al aire.":"La emisora confirma: estás en toda la radio. Pu\
edes mirar otras páginas.":"Estás en toda la radio. Si sales de aquí, tu música sigue.":Y?"No puedo confirmar que te oigan. Revisa tu internet: si se corta, vuelvo a entrar sola.":"Entrando… los oyentes te oirán en u\
nos segundos.";else if(S==="volviendo")g.textContent=fe?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(S==="conectando")g.textContent="Entrando a la emis\
ora…";else if(!oe)g.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(oe.live&&oe.live.is_live)g.textContent="Ahora mismo hay alguien al aire\
: "+(w(t&&t.title)||"programa en vivo");else{let x=Math.round((oe.now_playing&&oe.now_playing.remaining||0)-(Date.now()-Ko)/1e3);Ha(g,"En la radio suena "+(w(t&&t.title)||"la programación")+(x>0?" · le quedan "+Math.floor(
x/60)+":"+String(x%60).padStart(2,"0"):""))}}async function Wn(){try{navigator.wakeLock&&S!=="lista"&&!ye&&(ye=await navigator.wakeLock.request("screen"),ye.addEventListener("release",()=>{ye=null}))}catch{}}document.addEventListener(
"visibilitychange",()=>{if(S==="graba"&&Oa[document.hidden?"sale":"vuelve"](),document.hidden){(S==="aire"||S==="volviendo")&&J&&(re={en:Date.now(),reloj:J.currentTime,cayo:!1},Za.sale());return}let t=re;re=null,Wn(),J&&
J.state!=="running"&&J.resume().catch(()=>{}),S==="lista"?It():t&&ys(t)});let oi=t=>t<60?Math.round(t)+" segundos":Math.floor(t/60)+" min "+Math.round(t%60)+" s";function ii(){Te&&!K&&setTimeout(()=>{S!=="lista"&&Te&&!K&&
!ya&&!document.hidden&&(xe?Date.now()-F>1200||Te.getAudioTracks()[0].muted:!L())&&aa(!0)},1300)}function ys(t){let g=(Date.now()-t.en)/1e3,x=Za.vuelve()||{canciones:[],nada:0},Ee=g-(J.currentTime-t.reloj),Oe=x.canciones,
Xe="la radio siguió con su programación.",pa=it&&!K&&x.sinVoz>3e3?mn()?" Tu voz se cortó al salir: para que siga, abre la Cabina en Safari, no desde su ícono.":" Tu voz se cortó "+oi(x.sinVoz/1e3)+": otra aplicación\
 usó el sonido, o no abriste la Cabina en Safari.":"";if(ii(),x.cedida){vt("Volviste al aire"+(Ea.son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+Xe+" Abre tu micrófono para hablar.",!0);return}if(t.cayo){
vt((S==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+Xe,!0);return}if(Ee>7){vt("Sigues al aire. Tu teléfono detuvo la Cabina "+oi(Ee)+" y en ese rato "+Xe+pa,!0);return}
g<3||!d&&!Oe.length&&!x.fondo&&!t.cerro||vt("Sigues al aire. "+(Oe.length?"Mientras no estabas siguió tu música: «"+Oe[Oe.length-1]+"».":x.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":pa?"":
"Nada se cortó.")+(K?" Tu micrófono está cerrado.":pa),!0)}window.addEventListener("beforeunload",t=>{(S==="aire"||S==="volviendo"||S==="graba"||Oa.subiendo()||Mt.sube()||qa.dentro().length)&&(t.preventDefault(),t.returnValue=
"")}),window.addEventListener("popstate",()=>{if(!Jn.atras()&&(S==="aire"||S==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}Fo()}});let Jn=or(),Yn=t=>document.documentElement.classList.toggle("cb-tapado",t||
!l("hoja").hidden||ga.abierta()||Oa.abierta()||ut.abierta()||qa.abierta()||Mt.abierta()),An=(t,g)=>wt.anota(t,g),ga=Oi({anota:An,$:l,I:va,CFG:e,O:h,recordar:q,motor:ea,limpiarTitulo:w,movil:d,tapar:Yn,atras:Jn,almacen:()=>Mt.
almacen,ver:t=>tt(t),alAire:()=>S!=="lista",hablaLuego:()=>U&&no(),sinFonos:()=>S!=="lista"&&!!Te&&!K&&!Ba.oye(),sinMusica:()=>Ts(),hablando:()=>!K,despide:()=>!!P,sigue:()=>oo(),noSono:t=>vt("«"+t.t+"», tu música de "+
(t.e===1?"entrada":"despedida")+", no se pudo tocar."),renombrada:(t,g)=>_a.renombrar(t,g),olvidadas:t=>_a.olvidar(t),empieza:t=>{(!t||t.e!==2)&&oo(),k&&k.ya&&(!t||t.e!==1)&&(k=null),Ea.son.pararFondo(),S==="lista"&&Ra.parar(),
setTimeout(Kn,60)},oir:()=>Ra,cerrada:()=>Et("Se cerró tu sesión del panel","<p>Por eso no suena la música de la radio. Ábrela, entra como siempre y vuelve aquí: "+(S==="graba"?"tu grabación":"tu programa")+" sigue\
.</p><p>Mientras tanto puedes poner música <b>de este equipo</b>.</p>",[["Ahora no",Qa,"",!0],["Abrir el panel",()=>{window.open("/login","_blank","noopener"),Qa()},"fuerte"]])}),Zn=t=>{try{navigator.vibrate&&navigator.
vibrate(t)}catch{}},Ba=Ji({$:l,O:h,recordar:q,motor:ea,suave:ze,hoja:Et,cerrarHoja:Qa,abrirMic:aa,avisar:t=>ka(t,!0),pintar:()=>Pa(),yo:()=>({fase:S,mudo:K,flujo:Te,crudo:T,senal:F,mics:Ve,ocupado:!!_e||!!ya||p})}),Ea=Gi(
{anota:An,$:l,O:h,recordar:q,motor:ea,movil:d,mesa:()=>ga,pintar:()=>Pa(),yo:()=>({aire:S!=="lista",graba:S==="graba",abierto:!!Te,oye:Ba.oye()})}),Za=Yi({movil:xe,foto:e.logo,otraVez:()=>Kn(),mirar:()=>{Date.now()-$>150?
ie():(at(Date.now()),ce=qa.medir())},mesa:()=>ga,pausar:()=>Oa.alternar(),son:()=>Ea.son,sinPrueba:()=>Ea.dejarPrueba(),ceder:ps,retomar:ms,yo:()=>({aire:S==="aire"||S==="volviendo",graba:S==="graba",pausa:S==="graba"&&Oa.
enPausa(),mudo:K,abierto:!xe&&!K&&(!!Te||Date.now()-D<1e4),parado:!!J&&J.state!=="running",voz:L()||qa.acompanan(),habla:Math.max(Te&&!K?ba:0,rt.cuando(),qa.cuando()),otra:rt.puesta(),suena:!!ga.cancion()||!!ga.separador()||
Ea.son.suenan()>0||rt.suena(),cancion:ga.cancion()})}),rt=ki({$:l,O:h,movil:d,motor:ea,piezas:()=>Ie,avisar:t=>ka(t,!0),pintar:()=>Pa(),anota:An}),Sn=window.AF_WEB||e.webOrigin,ht=nr({$:l,web:Sn,ver:t=>tt(t),seVe:t=>(window.
innerWidth<900||ao()?f.dataset.vista:t==="guion"?f.dataset.centro:f.dataset.derecha)===t,sinLeer:ws,hola:t=>{t==="mensajes"&&qa.mira()},pantalla:t=>{f.dataset.pantalla=String(t),Mn()},trae:(t,g)=>Mt.trae(t,g),yo:()=>{let t=ga.
cancion(),g=ga.queda();return{alAire:S==="aire"||S==="volviendo",desde:ge||null,microfono:Te?K?"cerrado":"abierto":"apagado",cancion:t?t.t:null,quedan:t&&g?Math.round(g):null}}});function ws(t){Xn=t,f.querySelectorAll(".\
cb-cuantos").forEach(g=>{g.hidden=!t,Ha(g,t>99?"99+":String(t))}),l("ver-mens").setAttribute("aria-label",t?"Mensajes, "+t+" sin leer":"Mensajes"),mi()}let Xn=0,Ut={$:l,I:va,CFG:e,O:h,recordar:q,motor:ea,movil:d,limpiarTitulo:w,
hoja:Et,cerrarHoja:Qa,tapar:Yn,atras:Jn,faltar:t=>dt(t),contarle:(t,g)=>vt(t,!!g),pintar:()=>Pa(),mesa:()=>ga,efectos:()=>Ea,audifonos:Ba,casa:()=>v,oir:()=>Ra,escuchar:()=>ci(),sinVolumen:it,usa:t=>_a.usa(t)},ut=Mi(Object.
assign({hizo:(...t)=>wt.hizo(...t),grabadora:()=>Oa,zona:()=>oe&&oe.station&&oe.station.timezone||"America/Chicago",aire:()=>S!=="lista"&&S!=="graba",grabar:()=>{tt("mic"),Oa.elegir("grabar"),window.scrollTo(0,0)}},Ut)),
ri=!1,Oa=vr(Object.assign({hayEntrada:()=>!!_a.entrada(),entrada:()=>h.entradaGraba===!1?null:_a.entrada(),cambiaEntrada:()=>{h.entradaGraba=h.entradaGraba===!1,q()},alistarEntrada:Bo,ponerEntrada:Ho,hayDespedida:()=>!!_a.
despedida(),despedirse:Qo,despide:()=>!!P,despideYa:()=>{ze(Q,0,.25),setTimeout(()=>{P&&Fn(),ze(Q,1)},350)},traer:()=>ga.traer([_a.entrada(),_a.despedida()]),pronto:t=>{ri=t,t&&Ra.parar(),qa.cambio()},guardada:t=>wt.guardada(
t),programas:()=>ut,abrirMic:t=>aa(t),voz:t=>st(t),habla:()=>{ne=!1},despierta:()=>Wn(),sigueFuera:()=>c,esperarVoz:t=>Vo(t,"Grabar así"),nodo:()=>$e,chorro:()=>Ze.stream,yo:()=>({aire:S==="aire"||S==="volviendo",mudo:K,
callado:ne,flujo:Te,oida:n,conSenal:F}),fase:t=>{t==="lista"&&qa.privado()&&qa.secreto(!1),S=t,Ua=0,t==="graba"?(_a.empezo(),c&&Za.sostener()):t==="lista"&&(P=k=null,_a.acabo(),Za.soltar(),rt.quitar()),t==="graba"&&tt("m\
ic"),qa.cambio()},suelta:()=>{ne=!1,Bn(),ye&&(ye.release().catch(()=>{}),ye=null)}},Ut)),qa=Rr(Object.assign({cb:f,web:Sn,correo:(...t)=>ht.correo(...t),nodos:()=>Ie,anota:An,hizo:(...t)=>wt.hizo(...t),silenciar:t=>st(t),
aMensajes:()=>tt("mensajes"),yo:()=>({fase:S,mudo:K,flujo:Te,pausa:S==="graba"&&Oa.enPausa(),pronto:S==="conectando"?"aire":ri?"graba":"",titulo:h.titulo||"",habla:(h.habla||"").trim(),nivel:Le,hace:si(),queda:_a.queda(),
plazo:_a.plazo()}),ecoDe:()=>{if(!Te||ya||!Pe())return;Te.getAudioTracks()[0].getSettings().echoCancellation===!1&&aa(!0)},timbre:()=>{Zn([90,60,90]),!(!J||J.state!=="running"||S!=="lista"&&!Ba.oye())&&[[784,0],[1047,.16]].
forEach(([t,g])=>{let x=J.createOscillator(),Ee=J.createGain(),Oe=J.currentTime+g;x.frequency.value=t,Ee.gain.setValueAtTime(0,Oe),Ee.gain.linearRampToValueAtTime(.16,Oe+.015),Ee.gain.exponentialRampToValueAtTime(.001,Oe+
.5),x.connect(Ee),Ee.connect(v),x.start(Oe),x.stop(Oe+.55)})},hablan:t=>l("inv-on").toggleAttribute("data-habla",t.length>0)},Ut)),wt=Ur({movil:d,correo:(...t)=>ht.correo(...t),empieza:()=>qa.empieza(),cuentas:()=>qa.cuentas(),
mira:()=>({fase:S,desde:ge,cedida:fe,flujo:!!Te,mudo:K,pausa:S==="graba"&&Oa.enPausa(),fuera:!c&&!!re,cancion:ga.cancion(),fondo:Ea.son.suenan()?Ea.son.fondo():null,efecto:Ea.activa()==="natural"?"":Ea.nombre(),titulo:Nt&&
S!=="graba"?Nt.title:h.titulo,habla:h.habla,habla1:!!Te&&!K&&Date.now()-ba<900,suena:!!ga.cancion()||!!Ea.son.fondo()&&Ea.son.suenan()>0||rt.suena(),ellos:ce,oyentes:oe&&oe.listeners?ti():null})}),si=()=>S==="graba"?Math.
round(Oa.dura()*1e3):ge?Date.now()-ge:null,_a=Xr(Object.assign({cb:f,web:Sn,correo:(...t)=>ht.correo(...t),hizo:(...t)=>wt.hizo(...t),cambio:()=>qa.cambio(),acompanado:()=>qa.dentro().length>0,yo:()=>({fase:S,confirmada:de,
lleva:si()||0})},Ut)),Mt=$r(Object.assign({pide:ut.pide,enviar:ut.enviar,buscar:ut.buscar,entrar:ut.entrar,misProgramas:t=>ut.abrir(t),oirPrograma:ut.oirlo,aReportes:()=>tt("reportes"),hizo:(...t)=>wt.hizo(...t),zona:()=>oe&&
oe.station&&oe.station.timezone||"America/Chicago",np:()=>oe,oyentes:()=>Qn()?ni():"",yo:()=>({fase:S}),seVe:()=>f.dataset.vista==="radio"},Ut)),Tn=!1,li=()=>S==="aire"||S==="volviendo",Ra=Qr(Object.assign({radio:M,sesion:()=>Ye(),
np:()=>oe,yo:()=>({fase:S}),conBoton:()=>f.dataset.pantalla!=="true"&&(window.innerWidth>=900||["mic","radio"].includes(f.dataset.vista)),calla:()=>{S==="lista"&&(ga.pausar(),Ea.son.pararFondo())},cambia:()=>{!Ra.radio()||
!Ra.suena()?nn=0:nn||(nn=Date.now()),ga.oido(),ut.oido(),Mt.oido(),ui()}},Ut));function ci(){if(Ra.radio()&&Ra.suena()){Ra.parar();return}if(S==="lista"||!Te||K||Ba.oye()||Tn){Ra.oirRadio();return}Et("¿Tienes puestos tus\
 audífonos?","<p>Tu micrófono está abierto. Si la radio suena por los parlantes, el micrófono la recoge y tu programa se oye repetido.</p>",[["Ahora no",Qa],["Silenciarme y escuchar",()=>{Qa(),st(!0),Ra.oirRadio()}],
["Sí, los tengo",()=>{Qa(),Tn=!0,Ra.oirRadio()},"fuerte"]])}function ui(){let t=l("escucha"),g=Ra.radio()&&Ra.suena(),x=li(),Ee=String(g);t.hidden=!Ra.hayRadio()||S==="graba"||S==="conectando"||!!Ra.va(),t.dataset.va!==
Ee&&(t.dataset.va=Ee,t.setAttribute("aria-pressed",Ee),t.firstChild.innerHTML=g?va.pausa:va.play),Ha(t.lastChild,g?Ra.comoVa()||"Dejar de escuchar":x?"Oír cómo sale":"Escuchar la radio");let Oe=x&&g&&!Ra.comoVa();he&&he.
calla!==Oe&&(he.calla=Oe,ze(he,Oe?0:1,.12))}function di(){if(S!=="lista")return null;let t=Oa.oyendo(),g=ga.cancion();if(t)return{t:t.t,a:"Tu grabación",alterna:t.alterna};if(g)return{t:g.t,a:g.a,foto:g.art,alterna:ga.alternar,
otra:ga.otra};let x=Ea.son.suenan()?Ea.son.fondo():null;return x?{t:x.n,a:"Fondo",alterna:()=>Ea.son.pararFondo()}:null}function Kn(){S==="lista"&&(Ye(),Za.deAqui(di(),Ra.activo()))}l("escucha").onclick=()=>ci();let Ha=(t,g)=>{
t.textContent!==g&&(t.textContent=g)};function Fa(t,g){let x=l("dice");Ha(x,t),x.dataset.tono=g||""}function Vt(t,g){let x=l("entrada-dice");x.hidden=!t,Ha(x,t),x.dataset.tono=g||""}let Es={mic:"mic",cual:"mic",titulo:"p\
rograma",clave:"programa",usuario:"programa"},fi={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},eo="efectos";function tt(t){t==="sonidos"?t=eo:fi[t]==="sonidos"&&(eo=t);let g=fi[t]||t;t==="guion"||
t==="musica"?sn("centro",t):(t==="mensajes"||g==="sonidos")&&sn("derecha",t==="mensajes"?t:"sonidos"),f.dataset.vista!==t&&(f.dataset.vista=t,f.querySelectorAll("[data-ver]").forEach(x=>{x.dataset.ver===g?x.setAttribute(
"aria-current","page"):x.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),f.querySelectorAll(".cb-lados button").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.lado===eo))),f.querySelectorAll(
"[data-espacio]").forEach(x=>{x.dataset.espacio===(ao()?t:"mic")?x.setAttribute("aria-current","page"):x.removeAttribute("aria-current")}),t==="separadores"&&ga.precargar(),t==="efectos"&&(ea(),Ea.son.preparar()),t==="ra\
dio"&&Mt.abrir(),to(),Ra.pintar()}function sn(t,g){f.dataset[t]=g,f.querySelectorAll("[data-"+t+"]").forEach(x=>{x!==f&&x.setAttribute("aria-pressed",String(x.dataset[t]===g))}),to()}function ao(){return f.dataset.vista===
"radio"||f.dataset.vista==="reportes"}let to=()=>{ht.mostrar(window.innerWidth<900||ao()?[f.dataset.vista]:[f.dataset.centro,f.dataset.derecha]),Mn()};function Mn(){let t=window.visualViewport,g=window.innerHeight,x=window.
innerWidth<900&&!!t&&t.scale<1.1&&g-t.height>130&&["guion","mensajes","reportes"].includes(f.dataset.vista);f.dataset.teclado=String(x);let Ee=x?t.offsetTop:f.querySelector(".cb-alto").getBoundingClientRect().bottom+window.
scrollY,Oe=x?g-t.offsetTop-t.height:g-f.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;f.style.setProperty("--arriba",Math.round(f.dataset.pantalla==="true"&&!x?0:Ee)+"px"),f.style.setProperty("--abajo",
Math.round(Math.max(0,Oe))+"px")}function dt(t,g){let x=l("falta");if(x.hidden=!t,x.dataset.bien="false",Ha(x,t),g){tt(window.innerWidth<900?Es[g]:"mic");let Ee=l(g);Ee.scrollIntoView({block:"center",behavior:We?"auto":"\
smooth"}),setTimeout(()=>Ee.focus({preventScroll:!0}),We?0:350)}}let pi=0;function vt(t,g){dt(t),l("falta").dataset.bien=String(g),clearTimeout(pi),pi=setTimeout(()=>{l("falta").textContent===t&&dt("")},g?8e3:25e3)}let ln=null;
function Et(t,g,x){let Ee=null;l("hoja").hidden&&(ln=document.activeElement),l("hoja-t").textContent=t,l("hoja-c").innerHTML=g;let Oe=l("hoja-b");Oe.textContent="",(x||[["Entendido",Qa,"fuerte"]]).forEach(([Xe,pa,Sa,Aa])=>{
let Da=document.createElement("button");Aa&&(Ee=Da),Da.type="button",Da.textContent=Xe,Da.className=Sa==="fuerte"?"cb-fuerte":"cb-suave",Da.onclick=pa,Oe.appendChild(Da)}),l("hoja").hidden=!1,document.documentElement.classList.
add("cb-tapado"),(Ee||Oe.lastChild).focus({preventScroll:!0})}function Qa(){l("hoja").hidden=!0,Yn(!1),ln&&ln.focus&&ln.focus({preventScroll:!0})}function Pa(){Ye();let t=S==="aire",g=t||S==="volviendo",x=S==="graba",Ee=x&&
Oa.enPausa(),Oe=Oa.para()==="grabar";f.dataset.fase!==S&&(f.dataset.fase=S,ga.alDia()),f.dataset.pausa=String(Ee),l("para").hidden=S!=="lista",f.dataset.mic=Te?K?"mudo":"abierto":"cerrado",document.documentElement.classList.
toggle("cb-vivo",g),Ha(l("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:Ee?"En pausa":"Grabando"}[S]),l("reloj").hidden=!g&&!x;let Xe=l("mic");Xe.querySelector(".cb-\
i").innerHTML=(Te?K:ne)?va.micno:va.mic;let pa=ya?"Abriendo…":Te?g||x?K?"Hablar":"Silenciar":"Cerrar":I&&S!=="lista"?"Buscando tu micrófono…":ne||S!=="lista"?"Abrir micrófono":"Probar micrófono";Ha(Xe.querySelector(
"b"),pa),l("prueba").hidden=!Te||S!=="lista"||Oe,l("listos").hidden=S!=="lista"||Oe,Ha(l("m-donde"),g?"Sale al aire":x?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),l("m-donde").classList.toggle("cb-sale",g||
x),_e||ee(z?"Parar la prueba":"Grabar 6 segundos y oírme");let Sa=l("aire");Sa.classList.toggle("cb-fin",S!=="lista"),Ha(Sa.querySelector("b"),S==="lista"?Oe?"Empezar a grabar":"Salir al aire":S==="conectando"?"Cancelar":
P?"Terminar ya":"Terminar"),Ha(Sa.querySelector("small"),S==="lista"?Oe?"No sale al aire":"Te escucharán en toda la radio":S==="conectando"?"Todavía no te oyen":P?"Suena tu despedida":x?"Para oírla y guardarla":"La ra\
dio sigue con su programación"),l("cambiar").hidden=!t,l("p-entrada").hidden=g,l("entrada-bien").hidden=!ae,["kbps","copia"].forEach(Ga=>{l(Ga).disabled=g}),f.querySelectorAll("[data-modo]").forEach(Ga=>Ga.setAttribute(
"aria-pressed",String(Ga.dataset.modo===h.modo))),Gn(),rn(),Ba.pintar(),Ea.pintar(),ui(),Ra.pintar(),cn(),mi();let Aa=l("titulo").value.trim(),Da=l("habla").value.trim();Ha(l("a-prog"),Aa?[Aa,Da].filter(Boolean).join(" ·\
 "):"Nombre, quién habla y tu clave"),ht.estado()}let mi=()=>{let t=qa.esperan(),g=(t.length?t[0].nombre+" quiere entrar · ":"")+(Xn?"("+Xn+") ":"")+(S==="aire"||S==="volviendo"?"● AL AIRE · Cabina":S==="graba"?"● G\
rabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==g&&(document.title=g)};function cn(){let t=Ss(),g=t!=null&&t<=10;if(g){if(le||(le=Date.now(),Zn([60,80,60])),t<=3.6&&Ms(t),W&&Date.now()>=W){bi();return}}else
le&&(le=0,hi());f.querySelectorAll("[data-abre]").forEach(Ya=>{Ya.hidden=!g,g&&Ha(Ya.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(t)))});let x=S==="graba",Ee=S==="aire"||S==="volviendo"||x,Oe=ga.queda(),Xe=K&&
(Oe>0||!!ga.cancion()),pa=K?"":Te?!F&&Date.now()-te>2500?"nada":"":ya?"":"sin";f.querySelectorAll("[data-llave]").forEach(Ya=>{Ya.hidden=!Ee;let xt=String(K);Ya.dataset.cerrado!==xt&&(Ya.dataset.cerrado=xt,Ya.firstChild.
innerHTML=K?va.micno:va.mic);let ro=qa.privado();Ya.toggleAttribute("data-nadie",!!pa&&!ro),Ha(Ya.querySelector("b"),ro?"Hablan en privado":K?"Micrófono cerrado":pa==="sin"?"Sin micrófono":pa?"No entra tu voz":x?"Tu vo\
z se graba":"Te oyen"),Ha(Ya.querySelector("small"),ro?"Toca para volver al programa":K?"Toca para hablar":pa==="sin"?"Conéctalo: vuelve solo":pa?"Revisa tu micrófono":"Toca para silenciar tu voz")});let Sa=l("alfin"),
Aa=l("voz-on"),Da=Ea.activa();if(Aa.hidden=Da==="natural"||Da==="locutor",Sa.hidden=!Ee||!K||g||!!P||!(Xe||U),Sa.setAttribute("aria-pressed",String(U)),Ha(Sa,(U?"Hablas al terminar":"Hablar al terminar")+(Aa.hidden?" la \
canción":"")+(U&&Oe?" · "+Math.floor(Oe/60)+":"+String(Math.floor(Oe%60)).padStart(2,"0"):"")),!Aa.hidden){let Ya=Ea.nombre(),xt=/^voz/i.test(Ya)?Ya:"Voz: "+Ya;Aa.dataset.t!==xt&&(Aa.dataset.t=xt,Aa.innerHTML=xt+va.quitar,
Aa.setAttribute("aria-label",xt+". Quitar el efecto"))}P&&Oe&&Ha(l("aire").querySelector("small"),"Tu despedida acaba en "+Math.floor(Oe/60)+":"+String(Math.floor(Oe%60)).padStart(2,"0"));let Ga=l("son-on"),nt=Ea.son.fondo();
if(Ga.hidden=!nt&&!Ea.son.largo(),!Ga.hidden){let Ya=nt?"Fondo: "+nt.n:"Parar sonidos";Ga.dataset.t!==Ya&&(Ga.dataset.t=Ya,Ga.innerHTML=Ya+va.quitar,Ga.setAttribute("aria-label",nt?Ya+". Quitar":Ya))}let qt=l("inv-on"),Bt=qa.
dentro();qt.hidden=!Bt.length||f.dataset.vista==="mic"||window.innerWidth>=900,qt.hidden||(Ha(qt.firstChild,Array.from(Bt[0].nombre)[0].toUpperCase()),Ha(qt.lastChild,Bt.length>1?Bt[0].nombre+" y "+(Bt.length-1)+" más":
Bt[0].nombre));let Cs=+!l("llega").hidden+ +!l("secreto").hidden;l("otra-on").hidden=!rt.puesta(),l("chips").hidden=Sa.hidden&&Aa.hidden&&Ga.hidden&&qt.hidden&&!rt.puesta(),f.dataset.extra=Cs?"3":String(Math.min(3,(g?2:+!l(
"chips").hidden)+ +!l("mini").hidden+ +!l("oye").hidden))}setInterval(()=>{wt.tic(),fs(),_a.tic(),_a.difunde(),cn(),Za.rotular(),Kn(),ht.estado();let t=new Date;if(Ha(l("hora"),(t.getHours()%12||12)+":"+String(t.getMinutes()).
padStart(2,"0")+(t.getHours()<12?" a. m.":" p. m.")),hs(),S==="lista"&&(rn(),As(),_a.pintarArmado()),ge||S==="graba"){let Ee=as(ge?(Date.now()-ge)/1e3:Oa.dura()),Oe=_a.queda();Ha(l("reloj"),Ee),Ha(l("vivito"),Oe==null||Oe>
3e5?Ee:l("queda").firstChild.textContent),ge||Oa.pintar()}let g=l("senal"),x=be&&be.ws?be.ws.bufferedAmount:0;if(g.hidden=S!=="aire",S==="aire"){let Ee=x>h.kbps*125*4;Ha(g,Y?"Sin confirmar":Ee?"Internet lento: puede cort\
arse":"Conexión buena"),g.dataset.tono=Ee||Y?"mal":"bien"}},500);function As(){let t=!!l("clave").value;try{t=t||l("clave").matches(":-webkit-autofill")}catch{}let g={mic:!!Te&&n||ne,titulo:!!l("titulo").value.trim(),clave:ae||
t&&!!l("usuario").value.trim()};f.querySelectorAll("[data-ir]").forEach(x=>{let Ee=String(g[x.dataset.ir]);x.dataset.si!==Ee&&(x.dataset.si=Ee,x.setAttribute("aria-label",x.textContent+(g[x.dataset.ir]?": listo":": falta")))})}
function st(t){if(!t&&qa.privado()&&(qa.secreto(!1),!K))return;U=!1,k=null,t||(P=null),W=le=0,hi(),K=t,t||(te=Date.now()),J&&ze(i,t?0:1,.012);let g=!t&&li()&&!!Te&&Ra.radio()&&Ra.suena()&&!Ba.oye()&&!Tn;g&&Ra.parar(),Ua=
0,ga.alDia(),Pa(),!t&&xe&&ii(),g&&ka("Quité la radio para que no se metiera por tu micrófono. Con audífonos puedes volver a ponerla.",!0)}let no=()=>!document.hidden||Ba.oye(),Ss=()=>{if(!U||!K||!no())return null;if(W)
return Math.max(0,(W-Date.now())/1e3);let t=ga.queda();return t>0?t:null};function bi(){st(!1),ka(S==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),Zn([220])}function oo(){
P&&(P=null,Pa())}function Ts(){if(P){Ea.son.fondo()?oo():Fn();return}if(U){if(!no()){U=!1,re&&(re.cerro=!0),cn();return}k||le&&Date.now()-le>3500?bi():(W=Date.now()+5e3,le=le||Date.now(),cn())}}function hi(){if(B){try{B.
disconnect()}catch{}B=null}}function Ms(t){B||!v||!Ba.oye()||(B=J.createGain(),B.gain.value=.14,B.connect(v),[3,2,1].forEach(g=>{let x=J.currentTime+t-g;if(x<J.currentTime)return;let Ee=J.createOscillator(),Oe=J.createGain();
Ee.frequency.value=g>1?880:1320,Oe.gain.setValueAtTime(0,x),Oe.gain.linearRampToValueAtTime(1,x+.01),Oe.gain.exponentialRampToValueAtTime(.001,x+.16),Ee.connect(Oe),Oe.connect(B),Ee.start(x),Ee.stop(x+.18)}))}f.querySelectorAll(
"[data-abre-ya]").forEach(t=>{t.onclick=()=>st(!1)}),f.querySelectorAll("[data-abre-no]").forEach(t=>{t.onclick=()=>{st(!0),ka("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let io=()=>{Te?st(!K):l("mic").
click()};if(f.querySelectorAll("[data-llave]").forEach(t=>{t.onclick=io}),l("inv-on").onclick=()=>tt("mic"),f.querySelectorAll("[data-espacio]").forEach(t=>{t.onclick=()=>tt(t.dataset.espacio)}),l("alfin").onclick=()=>{U=
!U,ga.alDia(),cn()},l("otra-on").onclick=()=>rt.quitar(),l("voz-on").onclick=()=>Ea.quitar(),l("son-on").onclick=()=>{Ea.son.largo()&&!Ea.son.fondo()?Ea.son.pararTodo():Ea.son.pararFondo()},l("e-probar").onclick=()=>Ce(),
l("mic").onclick=async()=>{if(!Te){await aa()&&(ne=!1,S==="graba"&&st(!1),Pa(),Fa("Habla para probar: el fuego se mueve con tu voz.","bien"),Ba.abierto());return}if(S==="lista"){C(),Ba.cerrado(),ne=!0,Fa("Micrófono cerra\
do: si sales así, no te oyen."),Pa();return}io()},l("aire").onclick=cs,l("grabarme").onclick=Ce,l("entrada").addEventListener("submit",t=>{t.preventDefault(),Ka()}),l("ver").onclick=t=>{let g=l("clave"),x=g.type==="pass\
word";g.type=x?"text":"password",t.currentTarget.setAttribute("aria-pressed",String(x)),t.currentTarget.setAttribute("aria-label",x?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(t=>l(t).addEventListener(
"input",()=>{ae=!1,l("entrada-bien").hidden=!0,Vt(t==="usuario"&&/@/.test(l("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),dt("")})),l("titulo").addEventListener("input",()=>{h.titulo=
l("titulo").value,q(),dt(""),Gn()}),l("habla").addEventListener("input",()=>{h.habla=l("habla").value,q(),_a.pintarArmado()}),l("cambiar").onclick=()=>{Yo(),Zo(),h.emisiones&&h.emisiones[0]&&(Object.assign(h.emisiones[0],
{t:h.titulo,h:h.habla}),q());let t=l("cambiar");t.textContent="Cambiado",setTimeout(()=>{t.textContent="Cambiar lo que ven los oyentes"},1800)},l("cual").onchange=t=>{H=t.target.value,I=null,pe=0,A=Me.has(t.target.selectedOptions[0].
textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),Te&&aa()},f.querySelectorAll("[data-modo]").forEach(t=>{t.onclick=()=>{h.modo=t.dataset.modo,q(),qe(),Pa(),Te&&aa()}}),l("vol").oninput=t=>{
h.vol=Number(t.target.value),q(),J&&ze(da,h.vol/100)},l("kbps").onchange=t=>{h.kbps=Number(t.target.value),q()},l("copia").onchange=t=>{h.copia=t.target.checked,q()},l("anuncia").onchange=t=>{h.anuncia=t.target.checked,q()},
f.querySelectorAll("[data-ver]").forEach(t=>{t.onclick=()=>tt(t.dataset.ver)}),f.querySelectorAll(".cb-lados button").forEach(t=>{t.onclick=()=>tt(t.dataset.lado)}),["centro","derecha"].forEach(t=>f.querySelectorAll(".cb\
-pest [data-"+t+"]").forEach(g=>{g.onclick=()=>sn(t,g.dataset[t])})),f.querySelector(".cb-alto a").addEventListener("click",t=>{window.innerWidth<900&&["programa","radio","reportes"].includes(f.dataset.vista)&&(t.preventDefault(),
tt("mic"))}),window.ResizeObserver){let t=new ResizeObserver(Mn),g=f.querySelector(".cb-izq");t.observe(f.querySelector(".cb-barra")),t.observe(f.querySelector(".cb-alto")),new ResizeObserver(()=>f.style.setProperty("--i\
zq",g.offsetHeight+"px")).observe(g)}window.addEventListener("resize",to),window.visualViewport&&["resize","scroll"].forEach(t=>window.visualViewport.addEventListener(t,Mn)),f.querySelectorAll("[data-ir]").forEach(t=>{t.
onclick=()=>{t.dataset.ir==="mic"?(tt("mic"),Te||l("mic").click()):dt("",t.dataset.ir)}}),f.addEventListener("click",t=>{let g=t.target.closest("[data-hoja]");if(g){let[x,Ee]=zl(e,d)[g.dataset.hoja];Et(x,Ee)}else t.target.
id==="cb-hoja"&&S!=="conectando"&&Qa()}),document.addEventListener("keydown",t=>{if(t.key==="Escape"&&!l("hoja").hidden&&S!=="conectando"){Qa();return}if(t.key==="Tab"&&!l("hoja").hidden){let Ee=[...l("hoja").querySelectorAll(
"button, a[href], input, select, textarea")].filter(Xe=>!Xe.disabled&&Xe.offsetParent),Oe=Ee.indexOf(document.activeElement);if(!Ee.length)return;(Oe<0||Oe===(t.shiftKey?0:Ee.length-1))&&(t.preventDefault(),Ee[t.shiftKey?
Ee.length-1:0].focus());return}if(l("hoja").hidden&&(Oa.tecla(t)||ut.tecla(t)||qa.tecla(t)||Mt.tecla(t))||Oa.abierta()||ut.abierta()||qa.abierta()||Mt.abierta())return;let g=/^(input|select|textarea)$/i.test(document.activeElement.
tagName)&&document.activeElement.type!=="range",x=!t.ctrlKey&&!t.metaKey&&!t.altKey&&!g&&l("hoja").hidden;if((t.key==="m"||t.key==="M")&&x&&!t.repeat&&Te&&S!=="lista"){io();return}if((t.key==="p"||t.key==="P")&&x&&!t.repeat&&
S==="graba"){Oa.alternar();return}if((t.key==="e"||t.key==="E")&&x&&Te){Ea.tecla(!0);return}if(t.shiftKey&&x&&!t.repeat&&!ga.abierta()&&/^Digit[1-9]$/.test(t.code)){t.preventDefault(),Ea.son.favorito(Number(t.code.slice(
5))-1);return}!t.ctrlKey&&!t.metaKey&&!t.altKey&&l("hoja").hidden&&(ga.abierta()||!g)&&ga.tecla(t)||ga.abierta()||(t.key==="o"||t.key==="O")&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!/^(input|select|textarea)$/i.test(document.
activeElement.tagName)&&l("hoja").hidden&&Ba.alternar()}),document.addEventListener("keyup",t=>{(t.key==="e"||t.key==="E")&&Ea.tecla(!1)}),window.addEventListener("blur",()=>Ea.tecla(!1)),He(),l("titulo").value=h.titulo||
"",l("habla").value=h.habla||"",l("vol").value=h.vol,l("kbps").value=String(h.kbps),l("copia").checked=h.copia!==!1,l("anuncia").checked=h.anuncia!==!1,h.usuario&&(l("usuario").value=h.usuario,l("usuario").autocomplete="\
username",l("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&Fa("Estás en la dirección antigua. Mejor abre la cabina \
en "+e.officialHost+".","ojo");let vi=Xi({$:l,WEB:Sn,hoja:Et,cerrarHoja:Qa,avisar:t=>vt(t,!0),alAire:()=>S==="aire"||S==="volviendo"});it&&mn()&&vt("La abriste desde su ícono. Para seguir hablando mientras usas otras apl\
icaciones, ábrela en Safari.",!0),sn("centro","musica"),sn("derecha","sonidos"),Pa(),_a.pintar(),It(),setTimeout(()=>{ht.abrir("mensajes"),qa.mira()},1200),window.__afCabina={fase:()=>S,mudo:()=>K,confirmada:()=>de,nivel:()=>Wa,
sale:()=>Ca,mesa:()=>ga._(),efectos:()=>Ea._(),parar:()=>Ea.son.pararTodo(.1),audifonos:()=>Ba._(),ausencia:()=>Za._(),marcos:()=>ht._(),grabadora:()=>Oa._(),programas:()=>ut._(),invitados:()=>qa._(),diario:()=>wt._(),radio:()=>Mt.
_(),oir:()=>Ra._(),programa:()=>Object.assign(_a._(),{entrando:k&&Object.assign({},k),despide:!!P,alFin:U}),directo:()=>he?he.gain.value:null,opciones:()=>Object.assign({},h)}}var No="af:escribenos",Io="af:escribenos:mas";var ns=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],Dl="Escribe tu respuesta",xl={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},os='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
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
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${ns.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${os}</p>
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
</section>`;function is(e){let a=document.documentElement,o={},w=Q=>{try{return localStorage.getItem(Q)||o[Q]||""}catch{return o[Q]||""}},d=(Q,Ae)=>{o[Q]=Ae;try{Ae?localStorage.setItem(Q,Ae):localStorage.removeItem(Q)}catch{}},
M=w(No),y={};try{y=JSON.parse(w(Io)||"{}")||{}}catch{}let u=Q=>{Object.assign(y,Q),d(Io,JSON.stringify(y))},m=null,f=!1,l="saludo",h={},N=new Map,G=0,E=new Set,q=0,S=!1,fe=!1,ne=600,U=!0,W={},le=!1,B=null,v=Q=>m.querySelector(
Q),k=()=>window.innerWidth<760;function P(Q,Ae,he){let $e=new AbortController,Ze=setTimeout(()=>$e.abort(),15e3),da={};return M&&(da["X-Conversacion"]=M),Ae&&(da["Content-Type"]="application/json"),fetch(e.api+(he||""),{
method:Q,mode:"cors",credentials:"omit",cache:"no-store",headers:da,body:Ae?JSON.stringify(Ae):void 0,signal:$e.signal}).then(ca=>(ca.status===204?Promise.resolve({}):ca.json().catch(()=>({}))).then(la=>{if(!ca.ok){let Se=new Error(
la.message||"No se pudo. Prueba otra vez en un momento.");throw Se.suyo=!0,Se}return la})).finally(()=>clearTimeout(Ze))}let _=()=>{let Q=0;return N.forEach(Ae=>{Q=Math.max(Q,Ae.id)}),Q},re=()=>{let Q=0;return N.forEach(
Ae=>{!Ae.mio&&Ae.id>(y.visto||0)&&Q++}),Q};function K(Q,Ae){Ae&&(N=new Map);let he=re();if((Q.mensajes||[]).forEach($e=>N.set($e.id,$e)),G=Q.vistoHasta||0,E=new Set(Q.atendidos||[]),Q.maximo&&(ne=Q.maximo),U=Q.abierto!==
!1,m){v(".af-c-saludo").textContent=Q.saludo||"";let $e=v(".af-c-preg"),Ze=$e.hidden?"":$e.querySelector("span").textContent;$e.hidden=!Q.pregunta||!U,$e.querySelector("span").textContent=Q.pregunta||"",!Q.pregunta&&l===
"opinion"&&Fe("saludo"),Q.pregunta&&Q.pregunta!==Ze&&f&&de(),!y.nombre&&Q.nombre&&u({nombre:Q.nombre,lugar:Q.lugar||""}),Re()}re()>he&&!f&&e.aviso("Te contestaron en la radio"),Y()}function ge(Q){if(clearTimeout(q),S||document.
hidden)return Je();S=!0;let Ae=_();P("GET",null,!Q&&Ae?"?desde="+Ae:"").then(he=>{K(he,Q),f&&Be("")},he=>{f&&Q&&!N.size&&Be(navigator.onLine===!1?"Este equipo está sin internet.":he.suyo?he.message:"No se pudo abrir la \
conversación. Seguimos intentando.")}).then(()=>{S=!1,Je()})}function Je(){if(clearTimeout(q),document.hidden)return;let Q=f?6e3:M&&Date.now()-(y.escribio||0)<108e5?3e4:0;Q&&(q=setTimeout(ge,Q))}let na=Q=>{let Ae=new Date(
Q),he=Ae.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return Ae.toDateString()===new Date().toDateString()?he:Ae.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+he},Be=Q=>{let Ae=v(".af-c-\
mal");Ae.hidden=!Q,Ae.textContent=Q||""},we=()=>{let Q=v(".af-c-lista");return Q.scrollHeight-Q.scrollTop-Q.clientHeight<60},de=()=>{let Q=v(".af-c-lista");Q.scrollTop=Q.scrollHeight};function Re(){let Q=we(),Ae=v(".af-c\
-mens"),he=[...N.values()].sort((Ze,da)=>Ze.id-da.id),$e=JSON.stringify([he.map(Ze=>Ze.id),G,[...E],W]);if(v(".af-c-fuera").hidden=!he.length,v(".af-c-pie").hidden=!U,Ae.dataset.huella!==$e){Ae.dataset.huella=$e,Ae.textContent=
"";for(let Ze of he){let da=document.createElement("div"),ca=document.createElement("p"),la=document.createElement("small");if(da.className="af-c-m "+(Ze.mio?"mio":"suyo"),ca.textContent=Ze.texto,la.textContent=Ze.mio?[xl[Ze.
tipo]||"",na(Ze.cuando),E.has(Ze.id)?"Atendido":Ze.id<=G?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+na(Ze.cuando),da.append(ca,la),Ae.append(da),W[Ze.id]){let Se=document.createElement("p");Se.className=
"af-c-urge",/988/.test(W[Ze.id])?Se.innerHTML=os:Se.textContent=W[Ze.id],Ae.append(Se)}}Q&&de()}}function Y(){let Q=document.getElementById("af-escribe"),Ae=f?0:re();if(!Q)return;Q.classList.toggle("af-nuevo",!!Ae);let he=Q.
querySelector("small"),$e=Ae?"Te contestaron. Toca para leer":"Saluda o pide oración";he.textContent!==$e&&(he.textContent=$e)}function be(){let Q=document.getElementById("af-envivo"),Ae=a.classList.contains("af-envivo")&&
Q&&!Q.hidden?[Q.querySelector("b"),Q.querySelector("span")].map(Ze=>Ze?Ze.textContent.trim():"").filter(Boolean).join(" · "):"",he=Ae?"En vivo: "+Ae:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",$e=document.
getElementById("af-c-sub");$e.textContent!==he&&($e.textContent=he),m.classList.toggle("af-c-suena",e.sonando())}function Fe(Q){l=Q,m.querySelectorAll("[data-tipo]").forEach(he=>he.setAttribute("aria-pressed",String(he.dataset.
tipo===Q)));let Ae=ns.find(he=>he[0]===Q);v("textarea").placeholder=Ae?Ae[2]:Dl,v(".af-c-pie > .af-c-urge").hidden=Q!=="oracion",v("select").value=h[Q]||(Q==="oracion"?"no":"nombre"),v(".af-c-preg").classList.toggle("on",
Q==="opinion"),we()&&requestAnimationFrame(de)}function ae(){let Q=y.sabe&&!le;v(".af-c-quien").hidden=!!Q,v(".af-c-soy").hidden=!Q,v(".af-c-soy span").textContent=[y.nombre,y.lugar].filter(Boolean).join(" · ")||"Escrib\
es sin nombre",v(".af-c-soy button").textContent=y.nombre?"Cambiar":"Poner mi nombre",v("[name=nombre]").value=y.nombre||"",v("[name=lugar]").value=y.lugar||""}function oe(){let Q=v("textarea");Q.style.height="auto",Q.style.
height=Math.min(Q.scrollHeight,132)+"px";let Ae=Q.value.length,he=v(".af-c-van");he.hidden=Ae<ne-100,he.textContent=Ae>ne?"Te pasaste por "+(Ae-ne)+" letras.":"Te quedan "+(ne-Ae)+" letras.",he.classList.toggle("mucho",Ae>
ne)}function ye(){let Q=window.visualViewport;if(!Q||!f)return;let Ae=k()&&window.innerHeight-Q.height>130&&Q.scale<1.1;m.classList.toggle("af-c-teclado",Ae),m.style.setProperty("--abajo",Ae?Math.max(0,window.innerHeight-
Q.height-Q.offsetTop)+"px":"0px"),m.style.setProperty("--alto",Ae?Math.round(Q.height-6)+"px":""),Ae&&de()}function Ge(){let Q=v("textarea"),Ae=Q.value.trim();if(fe)return;if(!Ae){Be("Escribe algo primero."),Q.focus();return}
if(Ae.length>ne)return;if(!M){let Ze=crypto.getRandomValues(new Uint8Array(32));M=btoa(String.fromCharCode(...Ze)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),d(No,M)}let he=v("[name=nombre]").value.trim(),$e=v(
"[name=lugar]").value.trim();fe=!0,m.classList.add("af-c-manda"),Be(""),P("POST",{texto:Ae,tipo:l,nombre:he,lugar:$e,lectura:v("select").value,web:v(".af-c-web").value}).then(Ze=>{Ze.mensaje&&(N.set(Ze.mensaje.id,Object.
assign({mio:!0,tipo:l,texto:Ae,cuando:new Date().toISOString()},Ze.mensaje)),Ze.ayuda&&(W[Ze.mensaje.id]=Ze.ayuda)),Q.value="",u({escribio:Date.now(),nombre:he,lugar:$e,sabe:!0}),le=!1,ae(),oe(),l==="opinion"&&Fe("saludo"),
Re(),de()},Ze=>Be(Ze.suyo?Ze.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{fe=!1,m.classList.remove(
"af-c-manda"),Je()})}function Ie(Q){let Ae=v(".af-c-fuera");if(Q==="pide"){Ae.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No<\
/button>',de();return}let he=()=>{Ae.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if(Q==="no")return he();P("DELETE").then(()=>{M="",d(No,""),y={},d(Io,""),N=new Map,W={},he(),ae(),
Re(),Y(),e.aviso("Tu conversación se borró")},$e=>{he(),Be($e.suyo?$e.message:"No se pudo borrar. Prueba otra vez.")})}function ce(){let Q=document.createElement("div");Q.innerHTML=Rl,m=Q.firstElementChild,document.body.
append(m);let Ae=document.createElement("div");Ae.id="af-c-sombra",Ae.onclick=V,m.before(Ae),m.addEventListener("click",he=>{let $e=he.target.closest("button");$e&&($e.classList.contains("af-c-x")?V():$e.classList.contains(
"af-c-radio")?(e.tocar(),setTimeout(be,300)):$e.dataset.tipo?(Fe($e.dataset.tipo),k()||v("textarea").focus()):$e.dataset.borra?Ie($e.dataset.borra):$e.parentNode.classList.contains("af-c-preg")?(Fe("opinion"),v("textarea").
focus()):$e.parentNode.classList.contains("af-c-soy")&&(le=!0,ae(),v("[name=nombre]").focus()))}),v("form").addEventListener("submit",he=>{he.preventDefault(),Ge()}),v("textarea").addEventListener("input",()=>{oe(),Be("")}),
v("textarea").addEventListener("keydown",he=>{he.key==="Enter"&&!he.shiftKey&&!he.isComposing&&!k()&&(he.preventDefault(),Ge())}),v("select").addEventListener("change",()=>{h[l]=v("select").value}),m.addEventListener("ke\
ydown",he=>{he.key==="Escape"&&(he.stopPropagation(),V())}),window.visualViewport&&["resize","scroll"].forEach(he=>window.visualViewport.addEventListener(he,ye)),Fe("saludo"),ae()}function Le(){if(f)return;m||ce(),B=document.
activeElement,f=!0;let Q=document.getElementById("af-toast");Q&&Q.classList.remove("show"),m.hidden=!1,a.classList.add("af-chat-abierto"),be(),Re(),de(),Y(),ye(),k()?m.querySelector(".af-c-x").focus({preventScroll:!0}):v(
"textarea").focus(),J(),ge(!0)}function V(){f&&(J(),f=!1,m.hidden=!0,a.classList.remove("af-chat-abierto"),Y(),Je(),B&&B.focus&&B.focus({preventScroll:!0}))}function J(){let Q=_();Q>(y.visto||0)&&u({visto:Q})}function Qe(){
if(document.getElementById("af-escribe"))return;let Q=document.querySelector(".public-page .radio-control-play-button");if(!Q)return;let Ae=document.createElement("button");Ae.id="af-escribe",Ae.type="button",Ae.innerHTML=
Pl+'<span><b>Escríbenos</b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>',Ae.onclick=Le,Q.after(Ae),Y()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(
q);return}(f||M&&Date.now()-(y.escribio||0)<108e5)&&ge()}),setInterval(()=>{f&&(be(),J())},1e3),M&&ge(!0),{poner:Qe,abrir:Le,cerrar:V,abierta:()=>f,ocupado:()=>f||!!(m&&v("textarea").value.trim())}}var Uo="af:oyente",Nl="af:escribenos";var rs="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",ss=e=>{let a=new Uint8Array(e);return(window.crypto||window.msCrypto).getRandomValues(a),Array.from(a,o=>rs[o%rs.length]).join("")};function Il(e,a){let o=/iPad/.
test(e)||/Macintosh/.test(e)&&a>1,w=/Android/.test(e);return{tipo:o||w&&!/Mobile/.test(e)?"tableta":w||/iPhone|iPod/.test(e)?"telefono":"computadora",sistema:o?"iPad":/iPhone|iPod/.test(e)?"iPhone":w?"Android":/CrOS/.test(
e)?"ChromeOS":/Windows/.test(e)?"Windows":/Macintosh/.test(e)?"Mac":/Linux/.test(e)?"Linux":""}}function ls(e){let a={},o=U=>{try{return localStorage.getItem(U)||a[U]||""}catch{return a[U]||""}},w=o(Uo),d="",M="",y=0,u=0,
m=0,f=0,l=!1,h=!navigator.webdriver&&!!window.fetch,N=0;/^[A-Za-z0-9_-]{32}$/.test(w)||(w="");let G=()=>{if(!w){w=ss(32),a[Uo]=w;try{localStorage.setItem(Uo,w)}catch{}}return w},E=Il(navigator.userAgent,navigator.maxTouchPoints||
0),q="";try{q=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}function S(U,W){m=Date.now();let le={aparato:G(),rato:M,s:Math.round(y),zona:q,tipo:E.tipo,sistema:E.sistema,en:e.en(),fin:!!U};d&&(le.pase=d);let B=!W&&
!l?o(Nl):"",v={"Content-Type":"text/plain"};B&&(v["X-Conversacion"]=B);let k=M;try{fetch(e.api,{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",keepalive:!B,headers:v,body:JSON.stringify(le)}).then(P=>{P.ok?
(N++,B&&k===M&&(l=!0)):(P.status===404||P.status===403)&&(h=!1)},()=>{})}catch{}}function fe(U){M&&m&&S(!0,U),M="",y=m=f=0,l=!1}function ne(){if(!h)return;let U=Date.now();e.suena()?(M?y+=Math.min(6e4*1.5,U-u)/1e3:(M=ss(
16),y=0),f=0,(m?U-m>=6e4:y>=4)&&S()):M&&(f||(f=U),(!e.quiere()||U-f>9e4)&&fe()),u=U}return setInterval(ne,1e3),window.addEventListener("pagehide",()=>{h&&(ne(),fe(!0))}),{pase:U=>{let W=typeof U=="string"&&U.length<=200?
U:"";W&&W!==d&&(d=W,M&&m&&S())},_:()=>({rato:M,s:y,mando:m,mandados:N,conto:l,sirve:h,pase:!!d,aparato:E,zona:q})}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="40";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var p="";try{var A=location.ancestorOrigins;A&&A.length&&(p=A[0])}catch{}if(!p)try{p=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(p)?p:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(p){p.preventDefault(),window.__afInstallPrompt=
p;var A=document.getElementById("af-cta-install");A&&A.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),w=/[?&]afforce=1/.test(location.search),d=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);d&&document.documentElement.classList.add("af-account");var M="Vol\
vemos en un momento";d||(function(){var p=window.vueComponent;function A(ue){return typeof ue!="function"?ue:function(pe,Me){try{Me.locale="es_ES",Me.localeShort="es",Me.localeWithDashes="es-US";var ke=Me.componentProps&&
Me.componentProps.player;ke&&!ke.offlineText&&(ke.offlineText=M)}catch{}return ue.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return p},set:function(ue){p=A(ue)}}),
p&&(window.vueComponent=p)}catch{}})();var y=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),u=y&&/[?&]original=1/.test(location.search),m=y&&!u,f=location.pathname.replace(/^\/public\/[^/]+\/?/,
"").replace(/\/$/,""),l=!d&&/^(embed|history|embed-requests)$/.test(f),h=!d&&/^(podcasts?|ondemand)(\/|$)/.test(f);if(l?document.documentElement.classList.add("af-widget"):h?document.documentElement.classList.add("af-seg\
unda"):!d&&!y&&document.documentElement.classList.add("af-radio"),f==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(m){document.documentElement.classList.add("af-cabina");var N=function(){
var p=document.getElementById("webdj");return p&&(p.id="webdj-original",p.hidden=!0),!!p};if(!N()){var G=new MutationObserver(function(){N()&&G.disconnect()});G.observe(document.documentElement,{childList:!0,subtree:!0})}}
var E=(function(){try{return window.self!==window.top}catch{return!0}})();E&&document.documentElement.classList.add("af-embedded");var q=!E&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.
navigator.standalone===!0);q&&document.documentElement.classList.add("af-standalone");var S=!1,fe=null,ne="";if(E){window.addEventListener("message",function(p){if(!(p.source!==window.parent||p.origin!==e.webOrigin)){var A=p.
data;A&&A.af==="web"&&A.tipo==="hola"?S=!0:A&&A.af==="web"&&A.tipo==="pase"&&(ne=A.pase,fe&&fe.pase(ne))}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function U(p){if(!S)return!1;try{return window.
parent.postMessage({af:"radio",tipo:"ir",ruta:p},e.webOrigin),!0}catch{return!1}}function W(p){try{window.open(p,"_blank","noopener")}catch{}}(function(){var p=document.querySelector('meta[name="theme-color"]');p||(p=document.
createElement("meta"),p.name="theme-color",document.head.appendChild(p)),p.content=e.themeColor,d||(document.title=y?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var le=(function(){
var p,A,ue,pe,Me=0,ke=!1,Ye=0,ea=0,qe,Pe,ze,aa,r,C=[],I=0,X=.75,ve=.75,Ue=12,se=new Float32Array(Ue*3),Ne=1e3/30,Ve=!1,ma="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",ta=["p\
recision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Ue+"];","float hash(vec2 p){return fract(sin(dot(p,vec2\
(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f\
.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," flo\
at t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Ue+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0,\
 uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float li\
ck=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3\
 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix\
(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);",
" col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function ra(wa,za){var ba=A.createShader(wa);return A.shaderSource(ba,za),A.compileShader(ba),A.getShaderParameter(ba,A.COMPILE_STATUS)?ba:(console.warn("[af13]",A.getShaderInfoLog(ba)),null)}function He(){var wa=ra(A.
VERTEX_SHADER,ma),za=ra(A.FRAGMENT_SHADER,ta);if(!wa||!za||(ue=A.createProgram(),A.attachShader(ue,wa),A.attachShader(ue,za),A.linkProgram(ue),!A.getProgramParameter(ue,A.LINK_STATUS)))return!1;A.useProgram(ue);var ba=A.
createBuffer();A.bindBuffer(A.ARRAY_BUFFER,ba),A.bufferData(A.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),A.STATIC_DRAW);var Ua=A.getAttribLocation(ue,"p");return A.enableVertexAttribArray(Ua),A.vertexAttribPointer(
Ua,2,A.FLOAT,!1,0,0),qe=A.getUniformLocation(ue,"uTime"),Pe=A.getUniformLocation(ue,"uTrail"),ze=A.getUniformLocation(ue,"uAspect"),aa=A.getUniformLocation(ue,"uBoost"),pe=A.createTexture(),A.bindTexture(A.TEXTURE_2D,pe),
A.texImage2D(A.TEXTURE_2D,0,A.RGBA,A.RGBA,A.UNSIGNED_BYTE,yi()),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_WRAP_S,A.CLAMP_TO_EDGE),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_WRAP_T,A.CLAMP_TO_EDGE),A.texParameteri(A.TEXTURE_2D,A.
TEXTURE_MIN_FILTER,A.LINEAR),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_MAG_FILTER,A.LINEAR),A.uniform1i(A.getUniformLocation(ue,"uMask"),0),A.enable(A.BLEND),A.blendFunc(A.SRC_ALPHA,A.ONE_MINUS_SRC_ALPHA),!0}function fa(wa){
if(r=wa,p=document.createElement("canvas"),p.id="af-firetext-canvas",A=p.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!A||!He())return A=null,!1;wa.appendChild(p),Ma(),window.addEventListener("resize",
Ma,{passive:!0}),p.addEventListener("webglcontextlost",function(ba){ba.preventDefault(),Ve=!0,ja(),r.classList.remove("af-arde")}),p.addEventListener("webglcontextrestored",function(){Ve=!1,He()&&(Ma(),a?Wa():document.hidden||
$a())});function za(ba,Ua){var Xa=r.getBoundingClientRect(),Ja=(ba-Xa.left)/Xa.width,at=1-(Ua-Xa.top)/Xa.height;Ja<-.1||Ja>1.1||at<-.1||at>1.1||(C.unshift({x:Ja,y:at,s:1}),C.length>Ue&&(C.length=Ue),I=performance.now())}
return window.addEventListener("pointermove",function(ba){za(ba.clientX,ba.clientY)},{passive:!0}),window.addEventListener("touchmove",function(ba){var Ua=ba.touches[0];Ua&&za(Ua.clientX,Ua.clientY)},{passive:!0}),!0}function Ma(){
if(p){var wa=Math.min(window.devicePixelRatio||1,o?3:2),za=p.clientWidth||700,ba=p.clientHeight||350;p.width=Math.round(za*wa),p.height=Math.round(ba*wa),A.viewport(0,0,p.width,p.height),ze&&(A.useProgram(ue),A.uniform1f(
ze,za/ba))}}function ka(wa){if(ke&&(w?Me=setTimeout(function(){ka(performance.now())},50):Me=requestAnimationFrame(ka),!(!w&&wa-ea<Ne))){ea=wa,Ye||(Ye=wa);var za=(wa-Ye)/1e3;X+=(ve-X)*.06,wa-I>2200&&(C.unshift({x:.5+.38*
Math.sin(za*.5),y:.62+.18*Math.sin(za*.33+1.7),s:.6}),C.length>Ue&&(C.length=Ue));for(var ba=0;ba<Ue;ba++){var Ua=C[ba];Ua?(Ua.s*=.945,se[ba*3]=Ua.x,se[ba*3+1]=Ua.y,se[ba*3+2]=Ua.s):se[ba*3+2]=0}A.uniform1f(qe,za),A.uniform1f(
aa,X),A.uniform3fv(Pe,se),A.drawArrays(A.TRIANGLE_STRIP,0,4),r.classList.add("af-arde")}}function $a(){ke||!A||Ve||(ke=!0,ea=0,w?Me=setTimeout(function(){ka(performance.now())},30):Me=requestAnimationFrame(ka))}function ja(){
w||(ke=!1,Me&&(cancelAnimationFrame(Me),clearTimeout(Me)),Me=0)}function Wa(){!A||Ve||(A.uniform1f(qe,6),A.uniform1f(aa,.9),se[0]=.5,se[1]=.6,se[2]=.9,A.uniform3fv(Pe,se),A.drawArrays(A.TRIANGLE_STRIP,0,4),r.classList.add(
"af-arde"))}return{mount:function(wa){wa.setAttribute("role","img"),wa.setAttribute("aria-label","Avivando el Fuego"),wa.innerHTML=so("grande");var za=!1;try{za=fa(wa)}catch{}za&&(a?Wa():$a())},play:function(){a||$a()},pause:ja,
setIntensity:function(wa){ve=.55+Math.max(0,Math.min(1,wa))*.75}}})(),B=(function(){var p=28,A=[],ue,pe=0,Me=!1,ke=0;function Ye(qe){ue=document.createElement("div"),ue.id="af-viz";for(var Pe=0;Pe<p;Pe++){var ze=document.
createElement("span");ze.className="af-viz-bar",ue.appendChild(ze),A.push(ze)}qe.appendChild(ue)}function ea(){if(Me){var qe=0;ke+=.06;for(var Pe=0;Pe<p;Pe++){var ze=.45+.4*Math.sin(ke+Pe*.5)*Math.sin(ke*.7+Pe);ze=.15+Math.
abs(ze)*.85,A[Pe].style.transform="scaleY("+ze.toFixed(3)+")",qe+=ze}le.setIntensity(qe/p||0),w?pe=setTimeout(ea,90):pe=requestAnimationFrame(ea)}}return{mount:function(qe){Ye(qe)},play:function(){Me||(Me=!0,ea())},pause:function(){
w||(Me=!1,pe&&(cancelAnimationFrame(pe),clearTimeout(pe)),pe=0)}}})();function v(p){var A=document.createElement("div");return A.innerHTML=p.trim(),A.firstChild}var k='<svg viewBox="0 0 24 24" fill="none" stroke="current\
Color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',P='<svg viewBox="0 0 24 24" fill="\
none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5\
l6.8 4M15.4 6.5l-6.8 4"/></svg>',_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4\
"/><path d="M5 20h14"/></svg>',re='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx\
="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',K='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke\
-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',ge='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></di\
v><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+re+'<span>Juegos</span></button><a\
 id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+k+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+P+'<span>Compartir</span></button><button id="af-cta-install" type="\
button">'+_+"<span>Instalar app</span></button></div></header>",Je='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL A\
IRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitie\
ndo 24/7</b></div></div></div></div>',na='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-\
muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button\
 class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <\
strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</stro\
ng> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <stron\
g>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',Be='<div id="af-timer" clas\
s="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><di\
v id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><\
button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',we='<div id="af-toast" role="status" aria-live="polite\
"></div>',de='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i>\
</button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+k+'<span>Ministerio</span></a><button id="af-games-x" type="b\
utton" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',Re=(function(){var p=[1e3,2e3,4e3,8e3,15e3,3e4],A=12e3,ue=15e3,pe=2e4,Me="/listen/"+e.shortcode+"/",ke="/hls/"+e.shortcode+
"/",Ye={normal:[["mp3",Me+"radio.mp3"],["hls",ke+"aac_hifi.m3u8"],["aac",Me+"ligero.aac"]],ligero:[["aac",Me+"ligero.aac"],["hls",ke+"aac_lofi.m3u8"],["mp3",Me+"radio.mp3"]]},ea=/Mobi|Android|iPhone|iPad/i.test(navigator.
userAgent)||navigator.maxTouchPoints>1?7e3:2500,qe={},Pe=0;(function(){try{var z=JSON.parse(localStorage.getItem("af:senal")||"null");z&&z.ua===navigator.userAgent&&z.no.forEach(function(ee){qe[ee]=2})}catch{}/\bEdg\/159\./.
test(navigator.userAgent)&&(qe.mp3=2)})();var ze=null,aa=!1,r="idle",C=0,I=0,X=0,ve=0,Ue=0,se=0,Ne=0,Ve=-1,ma=0,ta=He(),ra=[];function He(){try{var z=localStorage.getItem("af:calidad");if(z==="normal"||z==="ligero")return z}catch{}
var ee=navigator.connection;return ee&&(ee.saveData||/(^|-)(2g|3g)$/.test(String(ee.effectiveType||"")))?"ligero":"normal"}function fa(){for(var z=[],ee=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?
location.origin:null].concat(e.servers),Ce=0;Ce<ee.length;Ce++)ee[Ce]&&z.indexOf(ee[Ce])<0&&z.push(ee[Ce]);return z}function Ma(){for(var z=Ye[ta],ee=0;ee<z.length;ee++)if(!qe[z[ee][0]])return z[ee];return qe={},z[0]}function ka(z){
if(aa){qe[Ma()[0]]=z;for(var ee=0,Ce=Ye[ta];ee<Ce.length;ee++)if(!qe[Ce[ee][0]]){ba();return}$()}}function $a(){var z=fa(),ee=Ma(),Ce=z[I%z.length]+ee[1];return ee[0]==="hls"?Ce:Ce+"?af="+Date.now()}function ja(z){r!==z&&
(r=z,Wa())}function Wa(){for(var z=0;z<ra.length;z++)try{ra[z](r)}catch{}}function wa(){return p[Math.min(Math.max(C,1)-1,p.length-1)]}function za(){return ze||(ze=new Audio,ze.preload="none",ze.setAttribute("playsinline",
""),ze.addEventListener("playing",Ua),ze.addEventListener("timeupdate",Ja),ze.addEventListener("waiting",c),ze.addEventListener("stalled",c),ze.addEventListener("progress",function(){!Pe&&ze.readyState===0&&(Pe=setTimeout(
function(){ze.readyState===0&&ka(2)},ea))}),ze.addEventListener("error",function(){ze.getAttribute("src")&&(aa&&Ma()[0]==="hls"?ka(1):$())}),ze.addEventListener("ended",function(){$()}),ze.addEventListener("pause",ie),sa(),
ze)}function ba(){if(clearTimeout(X),clearTimeout(ve),clearTimeout(Pe),X=Pe=0,!!aa){if(za(),navigator.onLine===!1){ja("offline");return}ja(C?"reconnecting":"connecting"),ma=Date.now()+1500;try{ze.pause()}catch{}ze.src=$a(),
Ne=Date.now(),Ve=-1;var z=null;try{z=ze.play()}catch{}z&&z.catch&&z.catch(function(ee){if(aa){var Ce=ee&&ee.name;if(Ce!=="AbortError"){if(Ce==="NotAllowedError"){ja("tap");return}$()}}}),ve=setTimeout($,ue),L()}}function Ua(){
clearTimeout(ve),Ne=Date.now(),ja("playing"),Xa(),clearTimeout(Ue),C&&(Ue=setTimeout(function(){C=0,Wa()},pe))}function Xa(){var z=[];for(var ee in qe)qe[ee]===2&&z.push(ee);try{z.length&&localStorage.setItem("af:senal",
JSON.stringify({ua:navigator.userAgent,no:z}))}catch{}}function Ja(){var z=ze.currentTime;z!==Ve&&(Ve=z,Ne=Date.now(),aa&&(r==="buffering"||r==="reconnecting"||r==="connecting")&&!ze.paused&&ja("playing"))}var at=0;function c(){
at||!aa||r!=="playing"||ze.readyState>2||(at=setTimeout(function(){at=0,aa&&r==="playing"&&ze.readyState<3&&ja("buffering")},450))}function L(){clearInterval(se),se=setInterval(function(){if(!aa){clearInterval(se),se=0;return}
(r==="playing"||r==="buffering")&&Date.now()-Ne>A&&$()},2e3)}function $(){if(aa&&!(r==="reconnecting"&&X)){clearTimeout(ve),clearTimeout(Ue),clearTimeout(Pe);for(var z in qe)qe[z]===1&&delete qe[z];if(C++,I++,navigator.onLine===
!1){ja("offline");return}ja("reconnecting"),X=setTimeout(ba,wa())}}function ie(){!aa||Date.now()<ma||r==="reconnecting"&&X||(clearTimeout(ve),C++,ja("reconnecting"),X=setTimeout(ba,C<=1?1500:wa()))}function je(){aa=!0,C=
0,I=0,za(),ba(),me||(be.manejar(),be.actualizar())}function De(){if(aa=!1,clearTimeout(X),clearTimeout(ve),clearTimeout(Ue),clearTimeout(Pe),clearInterval(se),X=ve=Ue=se=0,ze){ma=Date.now()+1500;try{ze.pause()}catch{}ze.
removeAttribute("src");try{ze.load()}catch{}}ja(ze?"paused":"idle")}function Ke(){aa&&r!=="tap"?De():je()}function We(z){if(!(z!=="normal"&&z!=="ligero")){try{localStorage.setItem("af:calidad",z)}catch{}z!==ta&&(ta=z,I=0,
aa&&(C=0,ba()),Wa())}}function sa(){if(!(!ze||me)){var z=document.querySelector('.radio-control-volume-slider input[type="range"]');if(z){var ee=Number(z.value)/(Number(z.max)||100);isFinite(ee)&&(ze.volume=Math.max(0,Math.
min(1,ee)))}var Ce=document.querySelector(".radio-control-volume button");if(Ce){var ia=String(Ce.getAttribute("aria-label")||Ce.getAttribute("title")||"").toLowerCase();ze.muted=!!ia&&!/^(silenciar|mute)/.test(ia)}}}function ha(z){
var ee=z.closest&&z.closest(".dropdown");if(ee){var Ce=ee.querySelector(".dropdown-toggle"),ia=ee.querySelector(".dropdown-menu");Ce&&(Ce.classList.remove("show"),Ce.setAttribute("aria-expanded","false")),ia&&ia.classList.
remove("show")}}var Ca={connecting:"Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function s(){
var z=document.documentElement,ee=aa&&r!=="tap";z.classList.toggle("af-sonando",ee),z.classList.toggle("af-ocupado",ee&&r!=="playing");var Ce=document.querySelector(".radio-control-play-button");if(Ce){var ia=ee?"Pausar \
la radio":"Escuchar la radio",Ta=ee?r==="playing"?"Detener":r==="offline"?"Sin internet":r==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";Ce.getAttribute("data-af")!==Ta&&Ce.setAttribute("data-af",Ta),Ce.getAttribute(
"aria-label")!==ia&&(Ce.setAttribute("aria-label",ia),Ce.setAttribute("title",ia))}var La=document.getElementById("af-estado"),xa=document.querySelector(".radio-controls");if(!La&&xa&&(La=v('<p id="af-estado" role="statu\
s" aria-live="polite" hidden></p>'),xa.insertAdjacentElement("afterend",La)),La){var Va=aa?r==="reconnecting"?C>2?"Se cortó la señal · reconectando sola (intento "+C+")…":"Se cortó la señal · volviendo a conectar…":
Ca[r]||"":"";La.textContent!==Va&&(La.textContent=Va),La.hidden=!Va}var Ka=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(Ka&&Ka.firstChild&&Ka.firstChild.nodeType===3){var Dt=ta==="ligero"?"A\
horra datos":"Calidad normal";Ka.firstChild.nodeValue!==Dt&&(Ka.firstChild.nodeValue=Dt)}}function b(){document.addEventListener("click",function(z){var ee=z.target;if(!(!ee||!ee.closest)){if(ee.closest(".radio-control-p\
lay-button")){z.preventDefault(),z.stopImmediatePropagation(),Ke();return}var Ce=ee.closest(".radio-control-select-stream .dropdown-item");if(Ce){z.preventDefault(),z.stopImmediatePropagation(),We(/ahorra|ligero|64\s?kbps|\.aac/i.
test(Ce.textContent||"")?"ligero":"normal"),ha(Ce),s();return}ee.closest(".radio-control-volume button")&&setTimeout(sa,0)}},!0),document.addEventListener("input",function(z){z.target&&z.target.closest&&z.target.closest(
".radio-control-volume-slider")&&sa()},!0),j(),ra.push(function(){s(),be.actualizar()})}function j(){window.addEventListener("online",function(){aa&&r!=="playing"&&(C=Math.max(C,1),ba())}),window.addEventListener("offlin\
e",function(){aa&&r!=="playing"&&(clearTimeout(X),X=0,ja("offline"))});function z(){document.hidden||!aa||(r==="reconnecting"||r==="offline"||ze&&ze.paused&&r!=="tap"||(r==="playing"||r==="buffering")&&Date.now()-Ne>A)&&
(C=Math.max(C,1),ba())}document.addEventListener("visibilitychange",z),window.addEventListener("pageshow",z),window.addEventListener("focus",z)}var me=!1;function _e(z){return me=!0,j(),ra.push(z),{play:je,pause:De,audio:za,
sonando:function(){return aa&&r!=="tap"},estado:function(){return r}}}return{instalar:b,prestar:_e,play:je,pause:De,toggle:Ke,pintar:s,ponerCalidad:We,estado:function(){return r},sonando:function(){return aa&&r!=="tap"},
calidad:function(){return ta},_audio:function(){return ze},_intento:function(){return C},_forma:function(){return Ma()[0]}}})();function Y(p){return String(p||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var be=(function(){var p="mediaSession"in navigator?navigator.mediaSession:null,A="",ue=null,pe=0;function Me(){if(!p)return;function qe(Pe,ze){
try{p.setActionHandler(Pe,ze)}catch{}}qe("play",function(){Re.play()}),qe("pause",function(){Re.pause()}),qe("stop",function(){Re.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(Pe){
qe(Pe,null)})}function ke(){var qe=ce();return ue&&(!qe.title||ue.at>Date.now()-3e4)&&(qe={title:ue.title||qe.title,artist:ue.artist||qe.artist,art:ue.art||qe.art}),qe}function Ye(){if(p){var qe=ke(),Pe=Y(qe.title)||e.station,
ze=Y(qe.artist)||(qe.title?e.station:e.tagline),aa=qe.art||e.logo,r=Pe+"|"+ze+"|"+aa,C=p.metadata,I=!!C&&C.title===Pe&&C.artist===ze&&!!C.artwork&&C.artwork.length===6;if((r!==A||!I)&&typeof window.MediaMetadata=="functi\
on")try{p.metadata=new window.MediaMetadata({title:Pe,artist:ze,album:e.station,artwork:[96,128,192,256,384,512].map(function(X){return{src:aa,sizes:X+"x"+X}})}),A=r}catch{}try{p.playbackState=Re.sonando()?"playing":Re.estado()===
"idle"?"none":"paused"}catch{}clearTimeout(pe),Re.sonando()&&(pe=setTimeout(ea,2e4))}}function ea(){!window.fetch||!Re.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(qe){return qe.json()}).
then(function(qe){var Pe=qe&&qe.now_playing&&qe.now_playing.song;Pe&&(ue={title:Pe.title||Pe.text||"",artist:Pe.artist||"",art:Pe.art||"",at:Date.now()})}).catch(function(){}).then(Ye)}return{manejar:Me,actualizar:Ye,consultar:ea}})();
!d&&!y&&Re.instalar(),window.__afRadio=Re;function Fe(){var p=navigator.userAgent;return/iPhone|iPad|iPod/i.test(p)?"ios":/Android/i.test(p)?"android":"desktop"}var ae='<svg viewBox="0 0 24 24" fill="none" stroke="curren\
tColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',oe=(function(){var p=0;function A(qe){
var Pe=String(qe.title||qe.name||"").trim();return qe.type==="streamer"?/@/.test(Pe)||!Pe?"Programa en vivo":Pe:/^pr[eé]dicas programadas/i.test(Pe)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(Pe)?"\
Adoración y ministración":/^alabanza y coros/i.test(Pe)?"Alabanza y coros":Pe}function ue(qe){return new Date(qe).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function pe(qe){
var Pe=new Date(qe),ze=new Date,aa=new Date(Date.now()+864e5);return Pe.toDateString()===ze.toDateString()?"Hoy":Pe.toDateString()===aa.toDateString()?"Mañana":Pe.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,
function(r){return r.toUpperCase()})}function Me(qe){var Pe=[];return qe.slice().sort(function(ze,aa){return ze.start_timestamp-aa.start_timestamp}).forEach(function(ze){var aa=ze.start_timestamp*1e3,r=Math.ceil(ze.end_timestamp/
300)*3e5,C=A(ze),I=Pe[Pe.length-1];if(I&&I.n===C&&aa<=I.f+6e4){I.f=Math.max(I.f,r);return}Pe.push({n:C,a:aa,f:r,vivo:ze.type==="streamer"})}),Pe}function ke(qe){var Pe=document.getElementById("af-prog-lista"),ze=Date.now(),
aa="";Pe&&(Pe.textContent="",Me(qe).filter(function(r){return r.f>ze}).forEach(function(r){var C=r.a<=ze+6e4,I=C?"Ahora":pe(r.a);if(I!==aa){var X=document.createElement("li");X.className="af-dia",X.textContent=I,Pe.appendChild(
X),aa=I}var ve=document.createElement("li"),Ue=document.createElement("b"),se=document.createElement("span");if(ve.className="af-bloque"+(C?" on":"")+(r.vivo?" vivo":""),Ue.textContent=r.n,se.textContent=(C?"Hasta las ":
ue(r.a)+" a ")+ue(r.f),ve.appendChild(Ue),ve.appendChild(se),C){var Ne=document.createElement("i");Ne.style.width=Math.min(100,Math.max(3,(ze-r.a)/(r.f-r.a)*100))+"%",ve.appendChild(Ne)}Pe.appendChild(ve)}),Pe.children.length||
Ye("Música cristiana las 24 horas."))}function Ye(qe){var Pe=document.getElementById("af-prog-lista");if(Pe){Pe.textContent="";var ze=document.createElement("li");ze.className="af-dia",ze.textContent=qe,Pe.appendChild(ze)}}
function ea(){J("af-prog"),!(Date.now()-p<6e4)&&(p||Ye("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(qe){return qe.ok?qe.json():Promise.reject()}).
then(function(qe){p=Date.now(),ke(qe)}).catch(function(){p=0,Ye("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:ea}})(),ye='<div id="af-prog" class="af-overlay"><div class="af-sheet af-\
sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',Ge=null;function Ie(){
if(!(d||u||document.getElementById("af-hero"))){var p=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(l){V(),setInterval(function(){Re.pintar(),be.actualizar()},1500);return}if(m){
ts({CFG:e,letras:so("chico"),donde:p,limpiarTitulo:Y,movil:o,radio:Re.prestar});return}p.insertAdjacentElement("afterbegin",v(ge)),document.body.appendChild(v(ye)),h&&document.getElementById("af-hero").appendChild(v('<a \
id="af-volver" href="/public/'+e.shortcode+'">Volver a la radio</a>')),document.body.appendChild(v(Je)),document.body.appendChild(v(na)),document.body.appendChild(v(Be)),document.body.appendChild(v(we)),E||document.body.
appendChild(v(de)),le.mount(document.getElementById("af-firetext")),B.mount(document.getElementById("af-viz-mount")),a||B.play();var A=Fe(),ue=document.querySelector('.af-tab[data-tab="'+A+'"]'),pe=document.querySelector(
'.af-pane[data-pane="'+A+'"]');if(ue&&ue.classList.add("active"),pe&&pe.classList.add("active"),Ge=is({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:ca,sonando:function(){return Re.sonando()},tocar:function(){
Re.toggle()}}),fe=ls({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escucha",quiere:function(){return Re.sonando()},suena:function(){return Re.estado()==="playing"},en:function(){return/\bAvivandoApp\b/.test(navigator.userAgent)?
"app":S?"web":"radio"}}),ne&&fe.pase(ne),Ae(),V(),F(),!E&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}he.open()}if(location.
hash==="#escribenos"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Ge.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.
search)}catch{}oe.abrir()}if(!E&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}q||J("af-inst")}}}function ce(){function p(pe){var Me=document.querySelector(
pe);return Me?(Me.innerText||"").trim():""}var A=document.querySelector("img.album_art"),ue=p(".now-playing-title");return ue===M&&(ue=""),{title:ue,artist:p(".now-playing-artist"),art:A?A.src:""}}function Le(){var p=ce();
document.getElementById("af-np-art").src=p.art||"",document.getElementById("af-np-title").textContent=p.title||"—",document.getElementById("af-np-artist").textContent=p.artist||""}function V(){be.manejar(),be.actualizar(),
Re.pintar()}function J(p){var A=document.getElementById(p);A&&(p==="af-np"&&(Le(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(Le,1500)),A.classList.add("show"),document.body.style.overflow="h\
idden")}function Qe(p){var A=document.getElementById(p);A&&(A.classList.remove("show"),document.body.style.overflow="",p==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function Q(){window.
__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),J("af-inst")}function Ae(){document.addEventListener("click",function(p){var A=p.
target.closest&&p.target.closest("a.album-art");if(A){p.preventDefault(),J("af-np");return}if(p.target.closest&&p.target.closest("#af-cta-install")){if(p.preventDefault(),E){W(e.radioUrl+"#instalar");return}Q();return}if(p.
target.closest&&p.target.closest("#af-cta-share")){p.preventDefault(),Se();return}if(p.target.closest&&p.target.closest("#af-cta-games")){if(p.preventDefault(),U(e.webGames))return;if(E){W(e.radioUrl+"#juegos");return}he.
open();return}if(p.target.closest&&p.target.closest("#af-cta-ministry")&&U(e.webMinistry)){p.preventDefault();return}if(p.target.closest&&p.target.closest("#af-games-x")){p.preventDefault(),he.close(!0);return}if(p.target.
closest&&p.target.closest("#af-games-play")){p.preventDefault();var ue=document.querySelector(".radio-control-play-button");ue&&ue.click(),setTimeout(he.sync,250);return}if(p.target.closest&&p.target.closest("#af-prog-ch\
ip")){p.preventDefault(),oe.abrir();return}if(p.target.closest&&p.target.closest("#af-timer-chip")){p.preventDefault();var pe=document.getElementById("af-timer-cancel");pe&&(pe.hidden=!xe.end),J("af-timer");return}var Me=p.
target.closest&&p.target.closest(".af-opt");if(Me){H(parseInt(Me.getAttribute("data-min"),10));return}if(p.target.closest&&p.target.closest("#af-timer-cancel")){te(!1);return}var ke=p.target.getAttribute&&p.target.getAttribute(
"data-close");if(ke){Qe(ke);return}if(p.target.classList&&p.target.classList.contains("af-overlay")){Qe(p.target.id);return}var Ye=p.target.getAttribute&&p.target.getAttribute("data-tab");if(Ye){document.querySelectorAll(
".af-tab").forEach(function(qe){qe.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(qe){qe.classList.remove("active")}),p.target.classList.add("active");var ea=document.querySelector('.\
af-pane[data-pane="'+Ye+'"]');ea&&ea.classList.add("active")}}),document.addEventListener("keydown",function(p){p.key==="Escape"&&(Qe("af-np"),Qe("af-inst"),Qe("af-timer"))})}var he=(function(){var p=null,A=!1,ue=0;function pe(){
if(p){var Ye=Te(),ea=document.getElementById("af-games-play");ea&&(ea.classList.toggle("on",Ye),ea.setAttribute("aria-label",Ye?"Pausar la radio":"Seguir la radio"));var qe=ce(),Pe=document.getElementById("af-games-np");
Pe&&(Pe.querySelector("span").textContent=Ye?"La radio sigue sonando":"La radio está en pausa",Pe.querySelector("b").textContent=qe.title?qe.title+(qe.artist?" · "+qe.artist:""):"")}}function Me(){if(location.hostname!==
e.officialHost){location.href=e.radioUrl+"#juegos";return}if(p=p||document.getElementById("af-games"),!(!p||A)){var Ye=document.getElementById("af-games-frame");if(!Ye.firstChild){var ea=document.createElement("iframe");
ea.src=e.gamesUrl,ea.title="Juegos del ministerio",ea.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),ea.setAttribute("allowfullscreen",""),Ye.appendChild(ea)}p.hidden=!1,A=!0,document.
documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}pe(),clearInterval(ue),ue=setInterval(pe,2e3)}}function ke(Ye){if(!(!p||!A)&&(p.hidden=!0,A=!1,document.documentElement.classList.
remove("af-games-open"),clearInterval(ue),ue=0,Ye))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){A&&ke(!1)}),{open:Me,close:ke,sync:pe}})(),$e=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function Ze(){for(var p=document.querySelectorAll(".radio-control-select-stream"),A=0;A<p.length;A++)for(var ue=document.createTreeWalker(
p[A],NodeFilter.SHOW_TEXT,null),pe;pe=ue.nextNode();){var Me=(pe.nodeValue||"").trim();if(Me){for(var ke=0;ke<$e.length;ke++)if($e[ke][0].test(Me)){Me!==$e[ke][1]&&(pe.nodeValue=$e[ke][1]);break}}}}var da=0;function ca(p){
var A=document.getElementById("af-toast");A&&(A.textContent=p,A.classList.add("show"),clearTimeout(da),da=setTimeout(function(){A.classList.remove("show")},3400))}function la(){var p=e.shareUrl.replace(/^https?:\/\//,"");
navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){ca("Enlace copiado: "+p)},function(){ca("Comparte: "+p)}):ca("Comparte: "+p)}function Se(){var p={title:e.station,
text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(p).catch(function(A){(!A||A.name!=="AbortError")&&la()});return}la()}function i(){Ge&&Ge.poner();var p=document.querySelector(
".public-page .card .card-body.buttons");if(p){document.getElementById("af-next")||(p.insertAdjacentElement("afterbegin",v('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),R="",O()),document.getElementById(
"af-timer-chip")||(p.appendChild(v('<button id="af-timer-chip" type="button">'+K+"<span>Temporizador</span></button>")),n()),document.getElementById("af-prog-chip")||p.appendChild(v('<button id="af-prog-chip" type="butto\
n">'+ae+"<span>Programación</span></button>"));var A=p.querySelector('a:not([href$=".pls"]) span');A&&A.textContent!=="Historial"&&(A.textContent="Historial")}}var R="";function O(){document.hidden||!window.fetch||fetch(
"/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(p){return p.json()}).then(function(p){Z.poner(p);var A=p&&!(p.live&&p.live.is_live)&&p.playing_next&&p.playing_next.song,ue=document.getElementById("af-nex\
t");if(ue){var pe=A?A.title?A.title+(A.artist?" · "+A.artist:""):A.text||"":"";pe&&pe!==R&&(ue.querySelector("b").textContent=pe,R=pe),ue.hidden=!pe}}).catch(function(){})}var Z=(function(){var p="";function A(ue){var pe=ue&&
ue.live&&ue.live.is_live,Me=pe&&ue.now_playing&&ue.now_playing.song||{},ke=pe&&!/@/.test(ue.live.streamer_name||"")?Y(ue.live.streamer_name):"",Ye=pe?Y(Me.title):"",ea=pe?Y(Me.artist):"";(/^en vivo\b/i.test(Ye)||Ye===e.station)&&
(Ye="");var qe=pe?"v|"+ke+"|"+Ye+"|"+ea:"";if(qe!==p){p=qe,document.documentElement.classList.toggle("af-envivo",!!pe);var Pe=document.querySelector("#af-live b"),ze=document.getElementById("af-envivo"),aa=document.querySelector(
".af-np-live b");if(Pe&&(Pe.textContent=pe?"EN VIVO AHORA":"AL AIRE · 24/7"),aa&&(aa.textContent=pe?"EN VIVO AHORA":"AL AIRE"),ze&&(ze.textContent="",ze.hidden=!pe,pe)){var r=document.createElement("b");r.textContent=Ye||
"Estamos en vivo",ze.appendChild(r);var C=ea||ke;if(C){var I=document.createElement("span");I.textContent="con "+C,ze.appendChild(I)}}document.title=pe?"● En vivo: "+(Ye||ke||ea||e.station):e.title}}return{poner:A}})();
(function(){if(d||y||!window.fetch)return;var p=Date.now(),A=!1;function ue(){return!Re.sonando()&&!(Ge&&Ge.ocupado())&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-\
open")}function pe(){A&&ue()&&!document.hidden&&(A=!1,location.reload())}function Me(ke){if(!document.hidden){if(A){pe();return}Date.now()-p<ke||(p=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(
function(Ye){return Ye.ok?Ye.text():""}).then(function(Ye){var ea=/__afVersion\s*=\s*["']([^"']+)["']/.exec(Ye);ea&&ea[1]!==window.__afVersion&&(A=!0,pe())}).catch(function(){}))}}document.addEventListener("visibilitycha\
nge",function(){Me(20*6e4)}),window.addEventListener("pageshow",function(ke){Me(ke.persisted?6e4:20*6e4)}),window.__afMirarVersion=Me})();var xe={end:0,iv:0};function Te(){return Re.sonando()}function oa(){for(var p=document.
querySelectorAll("audio"),A=0;A<p.length;A++){var ue=p[A];if(ue.getAttribute("src")){var pe=!ue.paused;try{ue.pause()}catch{}ue.removeAttribute("src");try{ue.load()}catch{}pe&&!Re.sonando()&&Re.play()}}}function ya(){Re.
sonando()&&Re.pause()}function ua(p){return(p<10?"0":"")+p}function D(p){return p<60?p+" min":Math.floor(p/60)+" h"+(p%60?" "+p%60:"")}function n(){var p=document.getElementById("af-timer-chip");if(p){var A=p.querySelector(
"span"),ue=xe.end-Date.now();if(!xe.end||ue<=0){A.textContent="Temporizador",p.classList.remove("on"),p.setAttribute("aria-label","Temporizador para apagar la radio");return}var pe=Math.floor(ue/6e4),Me=Math.floor(ue%6e4/
1e3);A.textContent="Se apaga en "+pe+":"+ua(Me),p.classList.add("on"),p.setAttribute("aria-label","La radio se apaga en "+(pe+1)+" minutos. Toca para cambiarlo")}}function T(){if(xe.end&&Date.now()>=xe.end){te(!0),ya(),ca(
"La radio se apagó. ¡Que descanses!");return}n()}function H(p){p&&(xe.end=Date.now()+p*6e4,clearInterval(xe.iv),xe.iv=setInterval(T,1e3),n(),Qe("af-timer"),ca("La radio se apagará en "+D(p)+"."))}function te(p){xe.end=
0,clearInterval(xe.iv),xe.iv=0,n(),p||(Qe("af-timer"),ca("Temporizador quitado."))}function F(){Ze(),i();var p=!1,A=new MutationObserver(function(){p||(p=!0,setTimeout(function(){p=!1,Ze(),i(),oa(),Re.pintar(),be.actualizar()},
60))});A.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(O,3e4),window.addEventListener("pageshow",T),window.addEventListener("focus",T)}document.addEventListener(
"visibilitychange",function(){d||y||(document.hidden?(le.pause(),B.pause()):(le.play(),a||B.play(),O(),T()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ie):Ie()})();})();