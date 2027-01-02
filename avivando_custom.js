/* AVIVANDO EL FUEGO · Radio · v37 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var Mo=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function Co(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let o of Mo)a.save(),a.translate(
o.x,o.y),a.scale(o.e,o.e),a.fill(new Path2D(o.d)),a.restore();return e}function zn(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+Mo.map(o=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+o.x+" "+o.y+") scale("+o.e+')" d="'+o.d+'"/>').join("")+"</svg>"}var kt="Programado desde la Cabina",xn=kt+" (sin terminar)",$t="10_Programas",wr={programa:$t+"/Grabados",jingle:$t+"/Jingles"},sn=1572864,it=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],ko=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Er=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],jo=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,qo=e=>`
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
  </div></div>`,mt=e=>String(e).padStart(2,"0"),Ga=e=>Array.isArray(e)?e:e&&e.rows||[],Dn=e=>new Promise(a=>setTimeout(a,e)),Qt=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",Ot=(e,a)=>(e%12||12)+":"+mt(a)+(e<12?" a. m.":" p. m."),Rt=e=>Ot(Math.floor(e/100),e%100),bt=e=>Math.floor(e/100)*60+e%100,dn=e=>Math.floor(e/60)*100+e%60,Mt=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",Pt=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+mt(e%60)),Ja=e=>e.replace(/\.?$/,"."),Za=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var Sr=(e,a,o)=>e+"-"+mt(a)+"-"+mt(o),_t=e=>{let[a,o,w]=e.split("-").map(Number);return new Date(Date.UTC(a,o-1,w))},ct=(e,a)=>{let o=_t(e);return o.setUTCDate(o.getUTCDate()+a),Sr(o.getUTCFullYear(),o.getUTCMonth()+1,o.
getUTCDate())},Ct=e=>(_t(e).getUTCDay()+6)%7+1,ln=(e,a)=>e===a?"hoy":e===ct(a,1)?"mañana":"el "+it[Ct(e)-1]+" "+cn(e,a),cn=(e,a)=>{let[o,w,s]=e.split("-").map(Number);return s+" de "+ko[w-1]+(a&&Math.abs(_t(a)-_t(e))>26e9?
" de "+o:"")};function Ba(e,a=new Date){let o={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
w=>{o[w.type]=w.value})}catch{return Ba("",a)}return{d:o.year+"-"+o.month+"-"+o.day,m:Number(o.hour)%24*60+Number(o.minute)}}var un=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function _n(e){let a=un.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+ko[Number(a[2])-1]+", "+Ot(Number(a[4]),Number(a[5])):""}function Lo(e,a){let o=bt(e.start_time),w=a.m<o?a.d:ct(a.d,1);e.start_date&&e.start_date>w&&(w=e.start_date);for(let s=0;s<
8;s++,w=ct(w,1)){if(e.end_date&&w>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(Ct(w)))return{d:w,m:o}}return null}var et=e=>!!e.start_date&&e.start_date===e.end_date;function xt(e,a){let o=Rt(
e.start_time),w=(e.days||[]).map(Number).sort();if(et(e)){let s=ln(e.start_date,a).replace(/^el /,"");return s.charAt(0).toUpperCase()+s.slice(1)+", "+o}return(!w.length||w.length===7?"Cada día":w.join("")==="12345"?"De\
 lunes a viernes":"Cada "+Za(w.map(s=>it[s-1])))+", "+o}var wt=e=>Math.round(_t(e)/864e5),zo=e=>new Date(e*864e5).toISOString().slice(0,10),fn=e=>(e+3)%7+1,Gt=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],Et=(e,a)=>(!e.
start_date||a>=wt(e.start_date))&&(!e.end_date||a<=wt(e.end_date))&&Gt(e).includes(fn(a));function Dt(e,a,o,w,s){let C=bt(e.start_time),E=bt(o.start_time),l=Math.max(1,a/60-2),m=Math.max(1,w/60-2),c=wt(s.d),f=new Set;for(let A=c-
1;A<c+400;A++)if(Et(e,A))for(let p=-1;p<2;p++){let Q=p*1440+E-C;(Q>=0?Q<l:-Q<m)&&Et(o,A+p)&&((A-c)*1440+C>s.m||(A+p-c)*1440+E>s.m)&&f.add(A)}return[...f]}function Pn(e,a,o,w){if(!a.length)return[e];if(et(e))return[];if(!et(
o)){let C=a.map(fn),E=Gt(e).filter(l=>!C.includes(l));return E.length?[{...e,days:E}]:[]}let s=[e];for(let C of a){let E=s.pop(),l=zo(C);if(s.push({...E,end_date:ct(l,-1)}),E.end_date&&E.end_date<=l)break;s.push({...E,id:void 0,
start_date:ct(l,1)})}return s=s.filter(C=>Lo(C,w)),s.length&&(s[0].id=e.id),s}function xo(e){let{$:a,I:o,O:w,recordar:s}=e,C="/api/station/"+e.CFG.shortcode+"/",E=(t,u)=>{t.textContent!==u&&(t.textContent=u)},l=(t,u,T)=>{
let k=document.createElement(t);return u&&(k.className=u),T!=null&&(k.textContent=T),t==="button"&&(k.type="button"),k},m="nada",c=[],f=[],A="",p="",Q="",S=null,_=null,le=0,oe=40;async function ae(){let t=await fetch("/p\
rofile",{credentials:"same-origin"}),u=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await t.text());if(!u)throw Object.assign(new Error("sesión"),{cerrada:!0});return Q=u[1]}async function R(t,u={},T){let k={Accept:"applicat\
ion/json"},I=!!u.method,se=u.cuerpo;u.json&&(k["Content-Type"]="application/json",se=JSON.stringify(u.json)),I&&(k["X-API-CSRF"]=Q||await ae());let G=await fetch(C+t,{method:u.method||"GET",headers:k,body:se,cache:"no-st\
ore"});if(G.status===401||G.status===403){if(I&&!T)return Q="",R(t,u,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!G.ok){let F=await G.json().catch(()=>null);throw Object.assign(new Error(F&&(F.formatted_message||
F.message)||String(G.status)),{estado:G.status})}return u.crudo?G:G.status===204?null:G.json().catch(()=>null)}async function Y(t,u,T,k){let I=Math.max(1,Math.ceil(t.size/sn)),se="cabina-"+Date.now().toString(36)+"-"+t.size,
G=1,F=0,X=0;for(;G<=I;){let me=t.slice((G-1)*sn,Math.min(t.size,G*sn)),Te=new FormData,fe={currentDirectory:u,flowChunkNumber:G,flowChunkSize:sn,flowCurrentChunkSize:me.size,flowTotalSize:t.size,flowTotalChunks:I,flowIdentifier:se,
flowFilename:T,flowRelativePath:T};Object.keys(fe).forEach(ue=>Te.append(ue,fe[ue])),Te.append("file_data",me,T);try{let ue=await R("files/upload",{method:"POST",cuerpo:Te,crudo:!0});if(G===I){if(ue.status===204){if(++X>
2)throw Object.assign(new Error("faltan partes"),{fijo:!0});G=1;continue}let Ze=await ue.json().catch(()=>null);if(!Ze||Ze.success===!1)throw Object.assign(new Error(Ze&&Ze.message||"la radio no lo aceptó"),{fijo:!0})}k(
G++/I),F=0}catch(ue){if(ue.cerrada||ue.fijo||navigator.onLine!==!1&&++F>5)throw ue;if(navigator.onLine===!1){k((G-1)/I,"Sin internet: sigo en cuanto vuelva…");let Ze=Date.now();for(;navigator.onLine===!1;){if(Date.now()-
Ze>9e5)throw ue;await Dn(1e3)}}else await Dn(1200*F)}}}let j=async(t,u)=>Ga(await R("files/list?currentDirectory="+encodeURIComponent(t)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(T=>String(T.path).
split("/").pop()===u&&T.media&&T.media.id);async function O({blob:t,tipo:u,titulo:T,artista:k,creada:I,ext:se,segundos:G,alir:F}){let X=new Date(I),me=""+X.getFullYear()+mt(X.getMonth()+1)+mt(X.getDate())+"-"+mt(X.getHours())+
mt(X.getMinutes())+mt(X.getSeconds())+"_"+Qt(T)+"."+se,Te=wr[u];await Y(t,Te,me,F),F(1,"Comprobando que llegó entera…");let fe=null;for(let ue=0;ue<7&&!fe;ue++)ue&&await Dn(900*ue),fe=await j(Te,me).catch(Ze=>{if(Ze.cerrada)
throw Ze;return null});if(!fe)throw new Error("no aparece en la radio");if(fe.size&&Math.abs(fe.size-t.size)>4096&&Math.abs((fe.media.length||0)-G)>3)throw new Error("llegó incompleta");return fe.media.title!==T&&await R(
"file/"+fe.media.id,{method:"PUT",json:k?{title:T,artist:k}:{title:T}}).catch(()=>{}),m="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(u==="jingle"?"el jingle":"la grabación")+" «"+T+"»",{t:T,s:Math.
round(G)}),{id:fe.media.id,t:T,s:G,tipo:u,listas:[]}}let y=t=>t.description===kt,L=(t,u)=>!t.end_date||t.end_date>=u,te=()=>Ba(e.zona()).d,Ee=t=>(w.emisiones||[]).find(u=>t>u.en-24e4&&t<Math.max(u.en+24e4,u.fin||0));function ne(t,u){
let T=[],k=new Map,I=G=>!G||!G.title||un.test(G.title),se=(G,F)=>{let X=I(G)&&F&&Ee(F);return I(G)?X&&X.t?X.t+(F-X.en>24e4?" (sigue)":""):"":G.title};return Ga(u).forEach(G=>{let F=G.recording,X=Date.parse(G.timestampStart),
me=G.timestampEnd?Date.parse(G.timestampEnd):0,Te=me?(me-X)/1e3:0;if(!F){(!me||Date.now()-me<6e5)&&T.push({k:"b"+G.id,tipo:"vivo",t:me?"Tu programa de hace un momento":"En vivo ahora",en:X,s:Te,espera:me?"La radio lo est\
á guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let fe=C+"streamer/"+G.streamer.id+"/broadcast/"+G.id;k.set(F.path.split("/").pop(),T.push({k:"b"+G.id,tipo:"vivo",en:X,s:Te,b:G.id,dj:G.
streamer.id,peso:F.size,listas:[],t:se(null,X),toca:fe+"/download",ruta:F.path})-1)}),Ga(t).forEach(G=>{let F=String(G.path||""),X=F.split("/");if(X[0].toLowerCase()!==$t.toLowerCase())return;let me=X[X.length-1],Te=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.
exec(me),fe=/^jingles$/i.test(X[1])?"jingle":/^en_vivo$/i.test(X[1])?"vivo":"programa",ue=k.get(me),Ze=ue==null?null:T[ue],ra=Ze||{k:"m"+G.id,tipo:fe,en:Te?new Date(+Te[1],Te[2]-1,+Te[3],+Te[4],+Te[5]).getTime():(G.uploaded_at||
G.mtime||0)*1e3};Ze||T.push(ra),Object.assign(ra,{id:G.id,s:G.length||ra.s||0,ruta:F,a:G.artist||"",crudo:ra.tipo==="vivo"&&I(G),t:se(G,ra.en)||ra.t,toca:C+"file/"+G.id+"/play",listas:(G.playlists||[]).filter(fa=>!fa.folder).
map(fa=>fa.id),deCarpeta:(G.playlists||[]).filter(fa=>fa.folder).map(fa=>fa.id)})}),T.forEach(G=>{let F=Ba(e.zona(),new Date(G.en));G.dia=F.d,G.min=F.m,G.t||(G.t=G.tipo==="vivo"?"En vivo del "+cn(F.d,te()):"Grabación del\
 "+cn(F.d,te()),G.sinNombre=!0)}),T.sort((G,F)=>F.en-G.en)}async function J(){for(let t of c.slice()){let u=t.id&&t.crudo&&Ee(t.en);if(!(!u||!u.t)){t.crudo=!1;try{await R("file/"+t.id,{method:"PUT",json:{title:t.t,artist:u.
h||e.CFG.station}}),u.ok=1,s()}catch{}}}}let qe=t=>f.filter(u=>u.is_enabled&&y(u)&&(t.listas||[]).includes(u.id)),Fe=()=>f.find(t=>t.is_enabled&&t.is_jingle&&/separador|jingle/i.test(t.name))||f.find(t=>t.is_enabled&&t.is_jingle);
async function Re(t){if(m==="cargando")return _;let u=m;return m="cargando",(!t||u!=="lista")&&W(),_=(async()=>{try{let[T,k,I]=await Promise.all([R("files?searchPhrase="+$t),R("streamers/broadcasts?per_page=200"),R("play\
lists")]);f=Ga(I),c=ne(T,k),m="lista",Oe(),J()}catch(T){m=t&&u==="lista"&&!T.cerrada?"lista":T.cerrada?"cerrada":"error"}W()})(),_}function ia(t){let u=Ba(e.zona()),T=[];return qe(t).forEach(k=>(k.schedule_items||[]).filter(
I=>L(I,u.d)).forEach(I=>{let se=xt(I,u.d),G=!et(I)&&T.find(F=>F.l===k&&F.t===se);G?G.xs.push(I):T.push({l:k,t:se,xs:[I],no:""})})),T.forEach(k=>{let I=k.xs[0],se=[],G=Math.max(...k.xs.map(F=>F.start_date?wt(F.start_date):
0));if(!et(I))for(let F=wt(u.d)+(u.m>=bt(I.start_time)?1:0);F<G&&se.length<3;F++)Gt(I).includes(fn(F))&&!k.xs.some(X=>Et(X,F))&&se.push(ln(zo(F),u.d));se.length&&(k.no=", menos "+Za(se))}),T}function Oe(){if(Pe)return;let t=ct(
te(),-1);f.filter(u=>u.description===xn||y(u)&&(u.num_songs===0||Array.isArray(u.schedule_items)&&u.schedule_items.every(T=>T.end_date&&T.end_date<t))).forEach(u=>{f=f.filter(T=>T!==u),R("playlist/"+u.id,{method:"DELETE"}).
catch(()=>{})})}let Pe=0,Ie=(t,u)=>({name:t,description:xn,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:[
"interrupt","single_track"],schedule_items:u}),ie=t=>t.map(({id:u,start_time:T,end_time:k,start_date:I,end_date:se,days:G})=>({...u?{id:u}:{},start_time:T,end_time:k,start_date:I||null,end_date:se||null,days:(G||[]).map(
Number),loop_once:!1}));async function De(t,u){Pe++;try{if(!t.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y vuelve a intentar.");if(t.sinNombre||t.crudo){let G=Ee(t.en);await R("file/"+t.
id,{method:"PUT",json:{title:t.t,artist:t.a&&!un.test(t.a)?t.a:G&&G.h||e.CFG.station}}),t.sinNombre=t.crudo=!1}let T=qe(t)[0],k=Ba(e.zona());if(T){let G=await R("playlist/"+T.id),F=(G.schedule_items||[]).flatMap(X=>Pn(X,
Dt(X,t.s,u,t.s,k),u,k)).concat([u]);await R("playlist/"+T.id,{method:"PUT",json:{schedule_items:ie(F),backend_options:["interrupt","single_track"],is_enabled:!0}}),await Ae(T.id,F.length);return}let I=await R("playlists",
{method:"POST",json:Ie(t.t,ie([u]))}),se=I&&(I.id||I.data&&I.data.id);if(!se){let G=Ga(await R("playlists")).filter(F=>F.description===xn&&F.name===t.t&&!Number(F.num_songs)).pop();se=G&&G.id}if(!se)throw new Error("La r\
adio no creó el horario.");try{await Ae(se,1),await R("file/"+t.id,{method:"PUT",json:{playlists:t.listas.concat([se])}}),await R("playlist/"+se,{method:"PUT",json:{is_enabled:!0,description:kt}});let G=await Ae(se,1);if(!G.
is_enabled||!Number(G.num_songs))throw new Error("La radio no guardó el horario.")}catch(G){throw await R("playlist/"+se,{method:"DELETE"}).catch(()=>{}),G}}finally{Pe--}}async function Ae(t,u){let T=await R("playlist/"+
t);if((T.schedule_items||[]).length<u)throw new Error("La radio no guardó la hora.");return T}async function la(t,u){Pe++;try{let T=await R("playlist/"+t.id),k=u(T.schedule_items||[]);k.length?await R("playlist/"+t.id,{
method:"PUT",json:{schedule_items:ie(k)}}):await R("playlist/"+t.id,{method:"DELETE"})}catch(T){if(T.estado!==404)throw T}finally{Pe--}}async function Xe(t,u){let T=Fe()||await R("playlists").then(I=>(f=Ga(I),Fe()));if(!T)
throw new Error("No encuentro la lista de separadores.");let k=(t.listas||[]).filter(I=>I!==T.id);u&&k.push(T.id),await R("file/"+t.id,{method:"PUT",json:{playlists:k}}),t.listas=k}let re=null,Ve="semana",$e=[6],Ge=!1,D=null;
function we(t){re=t;let u=Ba(e.zona());D=null,Ge=!1,Ve="semana",$e=[Ct(u.d)],a("ponle-f").min=u.d,a("ponle-f").value=ct(u.d,1),a("ponle-h").value||(a("ponle-h").value="19:00"),a("ponle-nl").hidden=!t.sinNombre,a("ponle-n\
n").value="",a("ponle-nn").placeholder=t.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(_e),$(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus({preventScroll:!0})}function _e(){a("ponle").hidden||
(a("ponle").hidden=!0,re=null,e.tapar(!1),e.atras.cerrar(_e))}function Qe(){let[t,u]=(a("ponle-h").value||"").split(":").map(Number),T=a("ponle-f").value;if(isNaN(t)||isNaN(u))return{falta:"Elige la hora."};if(Ve==="vez"&&
!T)return{falta:"Elige el día."};if(Ve==="semana"&&!$e.length)return{falta:"Elige al menos un día de la semana."};let k=Ba(e.zona()),I=t*60+u,se=Math.min(1435,Math.max(5,Math.ceil((re.s/60+1)/5)*5)),G={start_time:dn(I),
end_time:dn((I+se)%1440),start_date:null,end_date:null,days:Ve==="semana"?$e.slice().sort():[]};if(Ve==="vez"){if(T<k.d||T===k.d&&I<=k.m)return{falta:"Esa hora ya pasó. Elige otra."};G.start_date=G.end_date=T}else(k.m-I+
1440)%1440<=se&&(G.start_date=k.m>=I?ct(k.d,1):k.d);return{x:G}}function $(){if(!re)return;let t=te(),u=a("ponle-ya"),T=ia(re);E(a("ponle-n"),"«"+re.t+"» · "+Mt(re.s)),u.textContent="",u.hidden=!T.length,T.forEach(Te=>{
let fe=l("li"),ue=l("button","cb-redondo"),Ze=Te.xs.map(ra=>ra.id);ue.innerHTML=o.quitar,ue.setAttribute("aria-label","Quitar "+Te.t),ue.disabled=Ge,ue.onclick=()=>Ue(async()=>(await la(Te.l,ra=>ra.filter(fa=>!Ze.includes(
fa.id))),e.hizo("quito","Quitó una hora de «"+re.t+"»: "+Te.t,{t:re.t}),"Listo: ya no sale a esa hora.")),fe.append(l("span","",Te.t+Te.no),ue),u.appendChild(fe)}),a("ponle").querySelectorAll("[data-cada]").forEach(Te=>Te.
setAttribute("aria-pressed",String(Te.dataset.cada===Ve))),a("ponle-fl").hidden=Ve!=="vez",a("ponle-d").hidden=Ve!=="semana",a("ponle-d").querySelectorAll("button").forEach(Te=>Te.setAttribute("aria-pressed",String($e.includes(
Number(Te.dataset.d)))));let k=Qe(),I=a("ponle-dice"),se=a("ponle-si");if(se.disabled=Ge||!!k.falta,E(se,Ge?"Guardando…":D?k.x&&et(k.x)&&!et(D[0].y[0])?"Cambiar ese día":"Cambiarlo por este":T.length?"Agregar esta hor\
a":"Programar"),Ge)return;if(D){E(I,pe(k.x)),I.dataset.tono="ojo";return}if(I.dataset.tono=k.falta?"ojo":"",k.falta){E(I,k.falta);return}let G=Ba(e.zona()),F=Lo(k.x,G),X=new Date().getTimezoneOffset()!==ce()?", hora de l\
a radio":"",me=Ve==="vez"?ln(k.x.start_date,G.d):Ve==="dia"?"todos los días":k.x.days.join("")==="12345"?"de lunes a viernes":"cada "+Za(k.x.days.map(Te=>it[Te-1]));E(I,Ja("Sale "+me+" a las "+Rt(k.x.start_time)+X)+(Ve!==
"vez"&&F?" La próxima: "+ln(F.d,G.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function he(t,u){let T=Ba(e.zona()),k=[];for(let I of f){if(!I.is_enabled||!y(I)||(t.listas||[]).includes(I.id))continue;
let se=(c.find(F=>(F.listas||[]).includes(I.id))||{}).s||Number(I.total_length)||3600,G=(I.schedule_items||[]).filter(F=>L(F,T.d)&&Dt(F,se,u,t.s,T).length);G.length&&k.push({l:I,s:se,y:G})}return k}function pe(t){let u=Ba(
e.zona()),T=X=>X.replace(/^./,me=>me.toLowerCase()),k="«"+D[0].l.name+"»",{s:I,y:se}=D[0];if(D.length>1)return"A esa hora ya salen "+Za(D.map(X=>"«"+X.l.name+"»"))+". Si lo cambias, "+(et(t)?"ese día sale este en su \
lugar.":"este ocupa su lugar.");if(et(se[0]))return k+" ya está para "+Ja(T(xt(se[0],u.d)))+" Si lo cambias, no sale.";if(et(t))return"A esa hora ya sale "+k+". Si lo cambias, ese día sale este y después "+k+" sigue c\
omo siempre.";let G=[...new Set(se.flatMap(X=>Dt(X,I,t,re.s,u).map(fn)))].sort(),F=D[0].l.schedule_items.some(X=>L(X,u.d)&&Pn(X,Dt(X,I,t,re.s,u),t,u).length);return"A esa hora ya sale "+k+", "+Ja(T(xt(se[0],u.d)))+" Si l\
o cambias, "+(F?"ya no sale a esa hora"+(G.length>6?"":" los "+Za(G.map(X=>it[X-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function ce(){let t=new Date,u=Ba(e.zona(),t),T=_t(u.d).getTime()+u.m*6e4;return Math.round(
(Math.floor(t/6e4)*6e4-T)/6e4)}async function Ue(t){Ge=!0,$();let u="",T=!1;try{u=await t()}catch(I){T=!0,I.cerrada?(ca(),u="Entra al panel de la radio y vuelve a intentar."):u=/^(La radio|No encuentro)/.test(I.message)?
I.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let k=re&&re.k;return await Re(!0),Ge=!1,D=null,k&&(re=c.find(I=>I.k===k)||re),$(),re&&(E(a("ponle-dice"),u),a("ponle-dice").dataset.tono=
T?"mal":"bien"),!T}function r(){let t=Qe();if(t.falta||!re)return;let u=re,T=t.x,k=Ba(e.zona()),I=qe(u).flatMap(X=>X.schedule_items||[]).filter(X=>L(X,k.d)&&Dt(X,u.s,T,u.s,k).length),se=I.length>0&&(et(T)||Gt(T).every(X=>I.
some(me=>!et(me)&&Gt(me).includes(X))));if(!D){let X=he(u,T);if(X.length){D=X,$();return}if(se){E(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let G=D||[],F=a("ponle-nn").
value.trim();u.sinNombre&&F&&(u.t=F),Ue(async()=>{se||await De(u,T);for(let{l:X,s:me}of G)await la(X,Te=>Te.flatMap(fe=>Pn(fe,Dt(fe,me,T,u.s,k),T,k)));return e.hizo("programo","Programó «"+u.t+"»: "+xt(T,te()),{t:u.t}),
Ja("Listo. "+xt(T,te()))}).then(X=>{X&&(_e(),je(Ja("«"+u.t+"» quedó programado: "+xt(T,te()).replace(/^./,me=>me.toLowerCase()))))})}it.forEach((t,u)=>{let T=l("button","",t.slice(0,2).replace(/^./,k=>k.toUpperCase()));
T.dataset.d=u+1,T.setAttribute("aria-label",t),T.onclick=()=>{$e=$e.includes(u+1)?$e.filter(k=>k!==u+1):$e.concat([u+1]),D=null,$()},a("ponle-d").appendChild(T)}),a("ponle").querySelectorAll("[data-cada]").forEach(t=>{t.
onclick=()=>{Ve=t.dataset.cada,D=null,$()}}),["ponle-f","ponle-h"].forEach(t=>{a(t).oninput=a(t).onchange=()=>{D=null,$()}}),a("ponle-no").onclick=_e,a("ponle-si").onclick=r,a("ponle").addEventListener("click",t=>{t.target.
id==="cb-ponle"&&_e()});let P=null;function U(){let t=P;if(t){P=null,clearInterval(t.t),t.a.pause();try{t.g.disconnect()}catch{}t.a.removeAttribute("src"),W()}}function v(t){if(P&&P.k===t.k){P.a.paused?P.a.play().catch(()=>{}):
P.a.pause(),W();return}U();let u=e.motor(),T=new Audio,k=u.createGain();u.createMediaElementSource(T).connect(k),k.connect(e.casa()),T.src=t.toca;let I=P={k:t.k,a:T,g:k,t:0,s:t.s};T.onended=U,T.onplay=T.onpause=()=>{P===
I&&W()},T.onerror=()=>{P===I&&(U(),R("playlists").then(()=>je("No se pudo oír «"+t.t+"». Intenta otra vez.",!0),se=>{se.cerrada&&(m="cerrada",W())}))},I.t=setInterval(ve,250),T.play().catch(()=>{}),W()}let de=!1,ve=()=>{
if(!P)return;let t=a("mis-l").querySelector(".cb-mi-oye");if(!t)return;let u=isFinite(P.a.duration)&&P.a.duration?P.a.duration:P.s||1;de||(t.querySelector("input").value=Math.round(P.a.currentTime/u*1e3)),E(t.querySelector(
"small"),Pt(P.a.currentTime)+" de "+Pt(u))};function je(t,u){S={t,mal:u},clearTimeout(le),le=setTimeout(()=>{S=null,W()},9e3),W(),a("mis").hidden&&e.contarle(t,!u)}function ca(){e.hoja("Entra al panel de la radio","<p>Tu\
 sesión del panel está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noo\
pener"),e.cerrarHoja()},"fuerte"]])}function sa(t){t&&(p=t,A=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(da),a("mis-x").focus({preventScroll:!0})),oe=40,e.grabadora().refrescar(),Re(m==="lista"&&!t),
t&&m!=="lista"&&(a("mis-l").scrollTop=0)}function da(){a("mis").hidden||(U(),a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(da))}let i=(t,u,T)=>{let k=l("button",T||"cb-suave",t);return k.onclick=u,k},V=t=>[t.sinNombre?"":
t.tipo==="vivo"?"En vivo":t.tipo==="jingle"?"Jingle":"Grabado",(t.dia===te()?"hoy, ":t.sinNombre?it[Ct(t.dia)-1]+", ":it[Ct(t.dia)-1]+" "+cn(t.dia,te())+", ")+Ot(Math.floor(t.min/60),t.min%60),t.s?Mt(t.s):""].filter(Boolean).
join(" · ");function be(t){let u=l("li"),T=l("div","cb-mi"),k=P&&P.k===t.k,I=l("button","cb-mi-t");if(u.dataset.k=t.k,u.dataset.tipo=t.tipo,I.append(l("b","",t.t),l("small","",V(t))),t.espera)return u.classList.add("cb-\
espera"),I.append(l("small","",t.espera)),I.disabled=!0,T.append(I),u.append(T),u;let se=l("button","cb-redondo cb-oir"),G=l("button","cb-redondo cb-mi-m"),F=p===t.k,X=()=>{p=F?"":t.k,W()};if(se.innerHTML=k&&!P.a.paused?
o.pausa:o.play,se.setAttribute("aria-label",(k&&!P.a.paused?"Pausar «":"Oír «")+t.t+"»"),se.onclick=()=>v(t),I.setAttribute("aria-expanded",String(F)),I.onclick=X,G.innerHTML=o.puntos,G.setAttribute("aria-label","Más\
 opciones de «"+t.t+"»"),G.setAttribute("aria-expanded",String(F)),G.onclick=X,T.append(se,I,G),u.append(T),k){let Te=l("div","cb-mi-oye"),fe=l("input");fe.type="range",fe.min=0,fe.max=1e3,fe.value=0,fe.setAttribute("a\
ria-label","Por dónde va"),fe.oninput=()=>{de=!0},fe.onchange=()=>{de=!1;let ue=P&&isFinite(P.a.duration)?P.a.duration:t.s;P&&(P.a.currentTime=fe.value/1e3*ue)},Te.append(fe,l("small","","0:00")),u.append(Te)}let me=l("\
div","cb-mi-f");if(t.tipo==="jingle"){let Te=Fe(),fe=!!Te&&(t.listas.includes(Te.id)||(t.deCarpeta||[]).includes(Te.id)),ue=i("Suena entre canciones",()=>z(ue,async()=>(await Xe(t,!fe),e.hizo("lista","«"+t.t+"» "+(fe?"\
ya no suena":"suena")+" entre canciones",{t:t.t}),fe?"«"+t.t+"» ya no suena entre canciones.":"«"+t.t+"» va a sonar entre canciones."))),Ze=e.mesa().tieneSep(t.id),ra=i("En mis separadores",()=>{if(Ze)e.mesa().quitarSep(
t.id);else if(!e.mesa().ponerSep({id:t.id,t:t.t,a:"Tuyo",s:Math.round(t.s),k:""})){je("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}W()});ue.setAttribute("aria-pressed",String(fe)),ra.setAttribute(
"aria-pressed",String(Ze)),me.append(ue,ra)}else{let Te=ia(t),fe=i("",()=>we(t));fe.innerHTML=o.hora,fe.append(l("span","",Te.length?Za(Te.slice(0,2).map((ue,Ze)=>Ze?ue.t.toLowerCase():ue.t))+(Te.length>2?" y más":""):"\
Programar")),fe.setAttribute("aria-label",Te.length?"Cambiar el horario de «"+t.t+"»":"Programar «"+t.t+"»"),fe.setAttribute("aria-pressed",String(!!Te.length)),me.append(fe)}if(u.append(me),F){let Te=l("div","cb-mi-\
mas"),fe=t.id?{id:t.id,t:t.t,a:t.a&&!un.test(t.a)?t.a:t.tipo==="vivo"?"En vivo":"",s:t.s}:null;fe&&Te.append(i("Cambiar el nombre",()=>B(t)),i("Poner en mi fila",()=>{e.mesa().meter(fe),je("«"+t.t+"» está en tu fila de \
música.")}));let ue=l("a","cb-suave","Descargar");ue.href=t.toca,ue.download=t.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(t.ruta.split(".").pop()||"mp3"),Te.append(ue,i("Borrar",()=>K(t))),u.append(Te)}return u}function h(t){
let u=l("li","cb-local"),T=l("div","cb-mi"),k=l("button","cb-mi-t"),I=t.trabajo;if(k.append(l("b","",t.t),l("small","",I?I.t:"Solo en este equipo · "+Mt(t.s)+(t.cortada?" · se cerró la página mientras grababas":""))),
k.onclick=()=>e.grabadora().abrir(t.id),T.append(k,i(I&&!I.mal?"Ver":"Abrir",k.onclick,"cb-fuerte")),u.append(T),I&&!I.mal){let se=l("i","cb-progreso"),G=l("b");G.style.transform=`scaleX(${I.n||0})`,se.append(G),u.append(
se)}return u}async function z(t,u){t.disabled=!0;try{let T=await u();await Re(!0),je(T)}catch(T){t.disabled=!1,T.cerrada?ca():je("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function B(t){e.hoja("Cambiar el n\
ombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let T=a("nuevo").
value.trim();T&&(e.cerrarHoja(),z({},async()=>{await R("file/"+t.id,{method:"PUT",json:{title:T}});for(let k of qe(t))await R("playlist/"+k.id,{method:"PUT",json:{name:T}});return e.mesa().renombrar(t.id,T),"Ahora se lla\
ma «"+T+"»."}))},"fuerte"]]);let u=a("nuevo");u.value=t.t,u.focus({preventScroll:!0}),u.select(),u.onkeydown=T=>{T.key==="Enter"&&a("hoja-b").lastChild.click()}}function K(t){let u=ia(t),T=l("p","","Se borra de la radi\
o y no se puede recuperar."+(u.length?Ja(" También deja de salir: "+Za(u.map(k=>k.t.toLowerCase()))):""));e.hoja("¿Borrar «"+t.t+"»?",T.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),P&&P.k===t.k&&U(),z({},async()=>{for(let k of qe(
t))await R("playlist/"+k.id,{method:"DELETE"});return t.id&&await R("file/"+t.id,{method:"DELETE"}),t.b&&await R("streamer/"+t.dj+"/broadcast/"+t.b,{method:"DELETE"}),t.id&&e.mesa().olvidar(t.id),e.hizo("borro","Borró «"+
t.t+"» de la radio",{t:t.t}),p="","«"+t.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function W(){let t=e.grabadora()?e.grabadora().piezas():[],u=a("a-mis-t"),T=t.find(ue=>ue.trabajo&&!ue.trabajo.mal);if(E(
u,T?T.trabajo.t:t.length?t.length===1?"Tienes una grabación sin guardar":"Tienes "+t.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=T?"sube":
String(!!t.length),a("mis").hidden)return;let k=a("mis-l"),I=a("mis-f"),se=a("mis-dice"),G=k.scrollTop,F=m==="lista"||m==="cargando"&&c.length,X=document.activeElement&&k.contains(document.activeElement)?[document.activeElement.
closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),se.textContent="",S){let ue=l("p","cb-aviso",S.t);ue.dataset.tono=S.mal?"mal":"bien",se.append(ue)}if(!F)
if(se.append(l("p","",m==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":m==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":
"Trayendo tus programas de la radio…")),m==="cerrada"){let ue=l("a","cb-fuerte","Entrar al panel");ue.href="/login",ue.target="_blank",ue.rel="noopener",se.append(ue,i("Ya entré",()=>Re()))}else m==="error"&&se.append(
i("Intentar otra vez",()=>Re()));let me=ue=>ia(ue).length>0||ue.tipo==="jingle"&&Fe()&&(ue.listas||[]).includes(Fe().id),Te=(ue,Ze)=>!Ze||(Ze==="hora"?me(ue):ue.tipo===Ze),fe=F?c.filter(ue=>Te(ue,A)):[];if(I.textContent=
"",I.hidden=!F||!c.length,Er.forEach(([ue,Ze])=>{let ra=c.filter(wa=>Te(wa,ue)).length;if(ue&&!ra&&A!==ue)return;let fa=i(Ze+" "+ra,()=>{A=ue,oe=40,k.scrollTop=0,W()},"");fa.setAttribute("aria-pressed",String(A===ue)),I.
append(fa)}),k.textContent="",A||t.forEach(ue=>k.append(h(ue))),fe.slice(0,oe).forEach(ue=>k.append(be(ue))),fe.length>oe){let ue=l("li");ue.append(i("Ver más",()=>{oe+=40,W()})),k.append(ue)}if(F&&!fe.length&&!t.length&&
k.append(l("li","cb-vacio",A?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.")),E(a("mis-cuenta"),F?"Están en la radio, en la carpeta\
 «"+$t+"»":""),k.scrollTop=G,ve(),X){let ue=[...k.children].find(ra=>ra.dataset.k===X[0]),Ze=ue&&[...ue.querySelectorAll("button")].find(ra=>ra.className===X[1]);Ze&&Ze.focus({preventScroll:!0})}}a("a-mis").onclick=a("\
para-mis").onclick=()=>sa(),a("mis-x").onclick=da,a("mis").addEventListener("click",t=>{t.target.id==="cb-mis"&&da()}),a("mis-graba").onclick=()=>{da(),e.grabar()},document.addEventListener("visibilitychange",()=>{!document.
hidden&&!a("mis").hidden&&m==="cerrada"&&Re()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&m==="lista"&&c.some(t=>t.espera)&&a("ponle").hidden&&!P&&Re(!0)},2e4),setTimeout(()=>{(w.emisiones||[]).some(t=>t.t&&!t.
ok&&Date.now()-t.en>9e5&&Date.now()-t.en<3*864e5)&&m==="nada"&&Re(!0)},8e3);function Me(t,u,T,k){let I="«"+u.titulo+"» quedó guardado en la radio."+(k||"");T?(sa("m"+t.id),Re().then(()=>je(I,!!k))):(e.contarle(I,!k),a(
"mis").hidden||Re(!0))}async function g(t){sa(),m!=="lista"&&(m==="cargando"?await _:await Re());let u=c.find(k=>k.id===t);if(!u)throw Object.assign(new Error("no"),{motivo:"no"});p=u.k,v(u);let T=[...a("mis-l").children].
find(k=>k.dataset.k===u.k);return T&&T.scrollIntoView({block:"center"}),!0}return{abrir:sa,cerrar:da,pide:R,enviar:Y,buscar:j,oirlo:g,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:O,entreCanciones:Xe,guardado:Me,
entrar:ca,pintar:W,tecla:t=>t.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(da(),!0):(_e(),!0),_:()=>({estado:m,items:c.map(t=>({k:t.k,tipo:t.tipo,t:t.t,id:t.id||null,s:Math.round(t.s),horas:qe(t).length})),filtro:A,
oye:P?P.k:""})}}var Do='<button type="button" class="cb-suave cb-otra" id="cb-m-otra" aria-pressed="false" hidden>Pasar el sonido de otra página</button>';function Po({$:e,O:a,movil:o,motor:w,piezas:s,avisar:C,pintar:E,anota:l}){let m=null,
c=null,f=null,A=null,p=null,Q=0,S=1,_=!1,le=e("m-otra"),oe=!o&&/Chrome\//.test(navigator.userAgent)&&!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia),ae=()=>{le.hidden=!oe,le.setAttribute("aria-pressed",
String(!!m)),le.textContent=m?"Quitar el sonido de la otra página":"Pasar el sonido de otra página"};async function R(){if(_)return;_=!0,w();let y=null;try{y=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"\
browser",width:32,height:32,frameRate:1},audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"exclude",monitorTypeSurfaces:"exclude",selfBrowserSurface:"exclude",surfaceSwitching:"\
exclude"})}catch(J){/NotAllowed|Abort/.test(J.name)||C("El navegador no dejó pasar el sonido de otra página.")}finally{_=!1}if(!y)return;let L=y.getAudioTracks()[0];if(!L){y.getTracks().forEach(J=>J.stop()),C("Esa pági\
na se compartió sin su sonido. Elige una pestaña y deja encendido «Compartir también el audio de la pestaña».");return}Y();let{ctx:te,maestro:Ee,G:ne}=s();m=y,f=ne(0),S=1,c=te.createMediaStreamSource(new MediaStream(
[L])),c.connect(f),f.connect(Ee),A=te.createAnalyser(),A.fftSize=2048,p=new Float32Array(2048),c.connect(A),Q=Date.now(),f.gain.setTargetAtTime(1,te.currentTime,.08),y.getTracks().forEach(J=>J.addEventListener("ended",()=>{
m===y&&(Y(),C("Se quitó el sonido de la otra página."))})),l("otra",{}),ae(),E()}function Y(){if(!m)return;let y=m,L=c,te=f;m=c=f=A=null;try{te.gain.setTargetAtTime(0,te.context.currentTime,.03)}catch{}setTimeout(()=>{
try{L.disconnect(),te.disconnect()}catch{}y.getTracks().forEach(Ee=>Ee.stop())},160),ae(),E()}function j(){A&&(A.getFloatTimeDomainData(p),p.some(y=>y>.0015||y<-.0015)&&(Q=Date.now()))}function O(y){j();let L=y&&a.baja!==
!1?.18:1;!f||L===S||(S=L,f.gain.setTargetAtTime(L,f.context.currentTime,L<1?.09:.5))}return le.onclick=y=>{y.detail&&le.blur(),m?Y():R()},ae(),{nivelar:O,quitar:Y,puesta:()=>!!m,suena:()=>!!m&&Date.now()-Q<8e3,cuando:()=>m?
Q:0,_:()=>({f:m,nivel:S,g:f&&f.gain.value})}}var On=1.4,_o=3,Wt=12,jt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),Oo=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
Rn=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Ar=e=>e.charAt(0).toUpperCase()+e.slice(1),Tr=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Ro=e=>Ar(Tr.reduce((a,[o,w])=>a.replace(o,w),e)),No=e=>e+(e===1?" canción":" canciones"),Nn=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],Mr=e=>{let a=Nn.find(([o])=>o.test(e));
return a?a[1]:e},In='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',Bn='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',Io=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,Bo=e=>`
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
      </div>${Do}
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,Vo=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,Uo=e=>`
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
    <div class="cb-bib-aire">${In}${Bn}</div>
  </div></div>`;function Ho(e){let{$:a,I:o,CFG:w,O:s,recordar:C,motor:E,limpiarTitulo:l,movil:m}=e,c="/api/station/"+w.shortcode+"/",f=b=>b.f?b.u||(b.u=URL.createObjectURL(b.f)):c+"file/"+b.id+"/play",A=(b,q,Z)=>{let ye=document.
createElement(b);return q&&(ye.className=q),Z!=null&&(ye.textContent=Z),b==="button"&&(ye.type="button"),ye},p=(b,q)=>{b.textContent!==q&&(b.textContent=q)},Q=null,S,_,le,oe,ae,R,Y,j=null,O=!1,y=!1,L=1,te=0,Ee=0,ne=(s.fila||
[]).slice(),J=ne.length?0:-1,qe=(b,q)=>(b==null?q:b)/100,Fe=(b,q,Z)=>{let ye=Q.currentTime,xe=b.gain,ke=xe.value;xe.cancelScheduledValues(ye),xe.setValueAtTime(ke,ye),xe.linearRampToValueAtTime(q,ye+Z)};function Re(b){Q=
b.ctx,S=b.G(qe(s.volMus,60)),_=b.G(1),le=b.G(qe(s.volSep,80)),S.connect(_),[_,le].forEach(Z=>{Z.connect(b.maestro),Z.connect(b.casa)});let q=(Z,ye)=>{let xe=new Audio,ke=b.G(ye);xe.preload="auto",Q.createMediaElementSource(
xe).connect(ke),ke.connect(Z);try{xe.load()}catch{}return{a:xe,g:ke,m:null,src:"",t:0,espera:!1}};oe=q(S,0),ae=q(S,0),R=q(le,1),Y=q(b.casa,1),[oe,ae].forEach(Z=>{Z.a.addEventListener("timeupdate",()=>{Z===j&&!Z.a.loop&&!Z.
a.paused&&!O&&ia()&&Z.a.duration>20&&Z.a.duration-Z.a.currentTime<On+.8&&Pe(J+1)}),Z.a.addEventListener("ended",()=>{Z===j&&Xe()}),Z.a.addEventListener("error",()=>{Z===j&&Z.src&&Z.m&&re(Z)}),["playing","pause","waiting"].
forEach(ye=>Z.a.addEventListener(ye,()=>{Z===j&&(Z.espera=ye==="waiting",da())}))}),R.a.addEventListener("ended",()=>{te=0,W()}),R.a.addEventListener("error",()=>{!te||!R.src||(te=0,W(),Ze())}),Y.a.addEventListener("ende\
d",()=>Le())}let ia=()=>s.sola!==!1&&!!ne[J+1]&&!e.hablaLuego(),Oe=()=>!!(j&&j.m&&!j.a.paused&&!j.a.ended);function Pe(b){let q=ne[b];if(!q)return;E(),Le(),e.empieza();let Z=j===oe?ae:oe,ye=j,xe=Oe();clearTimeout(Z.t),O=
y=!1,ye&&(clearTimeout(ye.t),Fe(ye.g,0,xe?On:.04),ye.t=setTimeout(()=>{ye.a.pause(),ye.m=null,De()},xe?On*1e3+80:60)),j=Z,J=b,Z.m=q,Z.espera=!0;let ke=f(q);Z.src!==ke||Z.a.error?(Z.src=ke,Z.a.src=ke):Z.a.currentTime>.2&&
(Z.a.currentTime=0),Z.a.loop=Ie(),Fe(Z.g,1,xe?.5:.05);let ta=Z.a.play();ta&&ta.catch(()=>{Z===j&&da()}),i(),ye||setTimeout(De,1500)}let Ie=()=>!!s.repite&&!e.hablaLuego();function ie(){j&&(j.a.loop=Ie()),da()}function De(){
if(!Q||!j)return;let b=j===oe?ae:oe,q=ne[J+1];if(!q||!b.a.paused)return;let Z=f(q);b.src!==Z&&(b.src=Z,b.a.src=Z)}function Ae(){if(Oe()&&!O){let b=j;clearTimeout(b.t),Fe(b.g,0,.12),b.t=setTimeout(()=>b.a.pause(),140);return}
if(j&&j.m&&j.m===ne[J]&&!j.a.ended&&!j.a.error){E(),e.empieza(),clearTimeout(j.t),O=!1,Fe(j.g,1,.15);let b=j.a.play();b&&b.catch(()=>{}),da();return}Pe(Math.max(J,0))}function la(){if(!Oe()||O)return;let b=j;O=!0,clearTimeout(
b.t),Fe(b.g,0,_o),b.t=setTimeout(()=>{b.a.pause(),b.m=null,O=!1,ne[J+1]&&J++,i(),e.sinMusica()},_o*1e3+60),da()}function Xe(){if(ia()){Pe(J+1);return}j.m=null,ne[J+1]?J++:y=!0,i(),e.sinMusica()}function re(b){let q=b.m;if(b.
m=null,b.src="",Ve="«"+q.t+"» no se pudo tocar.",$e=Date.now()+6e3,q.id&&Ze(),i(),e.hablaLuego()){e.sinMusica();return}s.sola!==!1&&ne[J+1]&&u.e!=="cerrada"&&setTimeout(()=>{!Oe()&&ne[J+1]&&Pe(J+1)},900)}let Ve="",$e=0;
function Ge(){if(Le(),Oe()){clearTimeout(j.t),O=!1,Fe(j.g,0,.2);let b=j;b.t=setTimeout(()=>b.a.pause(),230)}te&&(te=0,R.a.pause(),W())}let D=!1,we=!1;function _e(b){if(we=b,!Q)return;let q=Math.min(b&&s.baja!==!1?.18:1,te?
.3:1,D?.3:1);q!==L&&(_.gain.setTargetAtTime(q,Q.currentTime,q<L?D?.03:.09:.5),L=q);let Z=qe(s.volSep,80)*(b&&s.baja!==!1?.5:1);Z!==Qe&&(le.gain.setTargetAtTime(Z,Q.currentTime,.1),Qe=Z)}let Qe=-1,$=b=>{D!==b&&(D=b,_e(we))};
function he(){if(!Oe()||O)return;let b=j;O=!0,clearTimeout(b.t),Fe(b.g,0,1.3),b.t=setTimeout(()=>{b.a.pause(),O=!1,da(),e.sinMusica()},1360),da()}function pe(){if(!Oe()||O)return!1;let b=j,q=b.a,Z=performance.now(),ye=1500;
O=!0,clearTimeout(b.t);let xe=ga=>{q.preservesPitch=q.webkitPreservesPitch=q.mozPreservesPitch=ga};xe(!1);let ke=Q.currentTime,ta=b.g.gain;ta.cancelScheduledValues(ke),ta.setValueAtTime(ta.value,ke),ta.setValueAtTime(1,ke+
ye/1e3-.35),ta.linearRampToValueAtTime(0,ke+ye/1e3);let ma=setInterval(()=>{let ga=(performance.now()-Z)/ye;if(ga<1&&j===b&&O){try{q.playbackRate=Math.max(.07,Math.pow(1-ga,1.25))}catch{}return}clearInterval(ma);try{q.playbackRate=
1}catch{}xe(!0),!(ga<1)&&(q.pause(),b.m=null,O=!1,ne[J+1]&&J++,i(),e.sinMusica())},16);return da(),!0}function ce(){let b=ne[J];return Oe()&&!O?b:!b||y||b.id&&u.e==="cerrada"?null:(Ae(),b)}let Ue=()=>{ne[J+1]&&Pe(J+1)},r=()=>{
s.fila=ne.filter(b=>b.id).slice(0,80).map(({id:b,t:q,a:Z,s:ye,art:xe})=>({id:b,t:q,a:Z,s:ye,art:xe})),C()};function P(b){ne.push(b),J<0?J=0:y&&!Oe()&&(J=ne.length-1,y=!1),r(),De(),i()}function U(b){for(let q of b){if(q.type&&
!/^(audio|video)\//.test(q.type))continue;let Z={f:q,t:l(q.name.replace(/\.[^.]+$/,""))||q.name,a:"De este equipo",s:0},ye=new Audio;ye.preload="metadata",ye.onloadedmetadata=()=>{isFinite(ye.duration)&&(Z.s=ye.duration,
i()),ye.removeAttribute("src")},ye.src=f(Z),P(Z)}}function v(b){let q=ne[b];if(q){if(j&&j.m===q){let Z=j;clearTimeout(Z.t),O=!1,Fe(Z.g,0,.3),Z.m=null,Z.t=setTimeout(()=>{Z.a.pause(),Oe()||e.sinMusica()},320)}ne.splice(b,
1),q.u&&setTimeout(()=>URL.revokeObjectURL(q.u),800),(b<J||J>=ne.length)&&(J=ne.length?Math.max(J-1,0):-1),r(),i()}}function de(b,q){if(q<0||q>=ne.length||q===b)return;let Z=ne[J],[ye]=ne.splice(b,1);ne.splice(q,0,ye),J=
ne.indexOf(Z),r(),De(),sa()}let ve=b=>de(b,b<J?J:J+1),je=!1;function ca(b,q,Z){if(b.button)return;b.preventDefault();let ye=b.currentTarget,xe=[...a("lista").children],ke=xe.length>1?Math.abs(xe[1].offsetTop-xe[0].offsetTop):
q.offsetHeight,ta=b.clientY,ma=Z;je=!0;try{ye.setPointerCapture(b.pointerId)}catch{}q.classList.add("cb-lleva");let ga=Va=>{let qa=Va.clientY-ta;q.style.transform=`translateY(${qa}px)`,ma=Math.max(0,Math.min(xe.length-1,
Z+Math.round(qa/ke))),xe.forEach((Na,Fa)=>{Na!==q&&(Na.style.transform=Fa>Z&&Fa<=ma?`translateY(${-ke}px)`:Fa<Z&&Fa>=ma?`translateY(${ke}px)`:"")})},Ea=()=>{ye.removeEventListener("pointermove",ga),je=!1,ma!==Z?de(Z,ma):
sa()};ye.addEventListener("pointermove",ga),ye.addEventListener("pointerup",Ea,{once:!0}),ye.addEventListener("pointercancel",Ea,{once:!0})}function sa(){if(je)return;let b=a("lista");b.textContent="",ne.forEach((Z,ye)=>{
let xe=A("li",ye===J?"on":ye<J?"ya":""),ke=A("button","cb-mango"),ta=A("button","cb-cancion"),ma=A("button","cb-x"),ga=A("span"),Ea=ye===J?"Ahora":ye===J+1?"Sigue":"";ke.innerHTML=o.mango,ke.setAttribute("aria-label","Mo\
ver «"+Z.t+"»: arrastra, o usa las flechas"),ke.onpointerdown=qa=>ca(qa,xe,ye),ke.onkeydown=qa=>{let Na=qa.key==="ArrowUp"?-1:qa.key==="ArrowDown"?1:0;if(!Na)return;qa.preventDefault(),de(ye,ye+Na);let Fa=b.children[Math.
max(0,Math.min(ne.length-1,ye+Na))];Fa&&Fa.firstChild.focus()};let Va=A("small","",[Z.a,Z.s?jt(Z.s):""].filter(Boolean).join(" · "));if(Ea&&Va.prepend(A("em","",Ea)),ga.append(A("b","",Z.t),Va),ta.append(ga),ta.setAttribute(
"aria-label","Tocar ya «"+Z.t+"»"),ta.onclick=()=>Pe(ye),ma.innerHTML=o.quitar,ma.setAttribute("aria-label","Quitar «"+Z.t+"» de la fila"),ma.onclick=()=>v(ye),xe.append(ke,ta),!Ea&&ne.length>2){let qa=A("button","cb\
-luego-b","Que siga");qa.setAttribute("aria-label","Que «"+Z.t+"» sea la que sigue"),qa.onclick=()=>ve(ye),xe.append(qa)}xe.append(ma),b.appendChild(xe)});let q=ne.reduce((Z,ye)=>Z+(ye.s||0),0);a("m-cabeza").hidden=!ne.
length,p(a("m-total"),No(ne.length)+(q?" · "+Oo(q):""))}function da(){let b=ne[J],q=Oe(),Z=ne[J+1];if(a("mini").hidden=!b||!(q||e.alAire()),a("plato").hidden=!b,a("m-vacia").hidden=!!b,!b)return;p(a("m-que"),b.t),p(a("m\
-quien"),Date.now()<$e?Ve:q&&j.espera?"Cargando…":O?"Bajando…":b.a||"De la radio");let ye=a("m-foto"),xe=b.art||"/static/img/generic_song.jpg";ye.dataset.de!==xe&&(ye.dataset.de=xe,ye.src=xe);let ke=a("m-play"),ta=q&&
!O;ke.dataset.va!==String(ta)&&(ke.dataset.va=String(ta),ke.firstChild.innerHTML=ta?o.pausa:o.play,p(ke.lastChild,ta?"Pausa":"Tocar")),a("m-sigue").disabled=!ne[J+1],a("m-parar").disabled=!ta,a("m-repite").setAttribute("\
aria-pressed",String(!!s.repite));let ma=e.hablaLuego()?"Al terminar se abre tu micrófono":s.repite?"Se repite hasta que la pares":Z?s.sola===!1?"Al terminar se detiene. Después: "+Z.t:"Sigue: "+Z.t:"No hay otra despué\
s";p(a("m-luego"),ma);let ga=a("mini-play");ga.dataset.va!==String(ta)&&(ga.dataset.va=String(ta),ga.innerHTML=ta?o.pausa:o.play,ga.setAttribute("aria-label",ta?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=
!Z,p(a("mini-que"),b.t),be=ma,z()}let i=()=>{sa(),da()},V=!1,be="",h=()=>Oe()&&isFinite(j.a.duration)?Math.max(0,j.a.duration-j.a.currentTime):0;function z(){let b=ne[J];if(b){let q=j&&j.m===b?j.a:null,Z=q&&isFinite(q.duration)&&
q.duration?q.duration:b.s||0,ye=q?q.currentTime:0,xe=a("m-avance");V||(xe.value=Z?Math.round(ye/Z*1e3):0,p(a("m-va"),jt(ye)),p(a("m-falta"),"-"+jt(Z-ye))),xe.disabled=!q,p(a("mini-luego"),(Oe()?"Quedan "+jt(Z-ye):"En pau\
sa")+" · "+be),a("m-falta").dataset.tono=Oe()&&!s.repite&&Z-ye<20?"ojo":""}if(te){let q=a("pads").querySelector("[aria-pressed=true]"),Z=R.a;q&&Z.duration&&(q.querySelector("i").style.transform=`scaleX(${Z.currentTime/Z.
duration})`,p(q.querySelector("small"),"Quedan "+Math.ceil(Z.duration-Z.currentTime)+" s"))}}setInterval(z,250);let B=new Map,K=()=>(s.sep||[]).slice(0,Wt);function W(){let b=a("pads"),q=K();b.textContent="",q.forEach((Z,ye)=>{
let xe=A("button","cb-pad");xe.dataset.k=Z.k||"",xe.setAttribute("aria-pressed",String(te===Z.id)),xe.append(A("i"),A("b","",Z.t),A("small","",[Z.a,Z.s?Math.round(Z.s)+" s":""].filter(Boolean).join(" · "))),ye<9&&!m&&xe.
append(A("kbd","",String(ye+1))),xe.onclick=()=>Me(Z),b.appendChild(xe)}),a("s-volumen").hidden=!q.length,p(a("s-nota"),q.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":u.e==="cerrada"?"En\
tra al panel en este navegador para traer los separadores de la radio.":u.e==="lista"?"Elige los que quieras tener a mano.":u.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los sepa\
radores de la radio…")}function Me(b){if(E(),clearTimeout(R.t),te===b.id){te=0,Fe(R.g,0,.25),R.t=setTimeout(()=>R.a.pause(),270),W();return}e.anota("separador",{t:b.t}),te=b.id,R.g.gain.cancelScheduledValues(0),R.g.gain.
value=1,R.src=B.get(b.id)||f(b),R.a.src=R.src;let q=R.a.play();q&&q.catch(()=>{}),W(),setTimeout(t,400)}let g=!1;async function t(){if(!(g||u.e!=="lista")){g=!0;for(let b of K())if(!B.has(b.id))try{let q=await fetch(f(b));
q.ok&&B.set(b.id,URL.createObjectURL(await q.blob()))}catch{}g=!1}}let u={e:"nada",todas:[],grupos:[],p:null},T=async b=>{let q=await fetch(c+b,{headers:{Accept:"application/json"}});if(q.status===401||q.status===403)throw Object.
assign(new Error("sesión"),{cerrada:!0});if(!q.ok)throw new Error(String(q.status));return q.json()},k=b=>{let q=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(b||"");if(!q)return{t:l(b)||"Separador",a:"",k:""};let Z=Rn(q[2]);return{
t:Ro(q[3]),a:Ro(q[1]),k:/fuego/.test(Z)?"fuego":/adorac/.test(Z)?"adoracion":/alabanza/.test(Z)?"alabanza":""}};function I(){return u.e==="cargando"||u.e==="lista"?u.p:(u.e="cargando",Se(),u.p=Promise.all([T("files"),T("\
playlists").catch(()=>[])]).then(([b,q])=>{let Z=new Set(q.filter(ke=>ke.is_enabled&&ke.description!==kt).map(ke=>ke.id)),ye=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});u.todas=(Array.isArray(b)?b:b.rows||[]).
map(ke=>{let ta=[...new Set((ke.playlists||[]).filter(Na=>!Z.size||Z.has(Na.id)).map(Na=>Mr(Na.name)).concat(/^10_programas\//i.test(ke.path||"")?["Mis grabaciones"]:[]))],ma=/^10_programas\//i.test(ke.path||""),ga=ma&&(_n(
ke.title)||ke.title),Ea=ta.includes("Separadores")?k(ke.title):null,Va=ga||(Ea?Ea.t:l(ke.title))||String(ke.path||"").split("/").pop().replace(/\.[^.]+$/,""),qa=ga?_n(ke.title)?"En vivo":ke.artist||"Tuyo":Ea?Ea.a:l(ke.artist)||
"";return{id:ke.id,t:Va,a:qa,s:ke.length||0,art:ke.art?String(ke.art).replace(/^https?:\/\/[^/]+/,""):"",g:ta,k:Ea?Ea.k:"",n:Ea?ke.artist||"":Va,q:Rn([Va,qa,ke.title,ke.artist,ke.album].concat(ta).join(" "))}}).sort((ke,ta)=>ye.
compare(ke.n,ta.n));let xe=new Map;u.todas.forEach(ke=>ke.g.forEach(ta=>xe.set(ta,(xe.get(ta)||0)+1))),u.grupos=Nn.map(ke=>ke[1]).filter(ke=>xe.has(ke)).concat([...xe.keys()].filter(ke=>!Nn.some(ta=>ta[1]===ke))).map(ke=>[
ke,xe.get(ke)]),u.e="lista",s.sep||(s.sep=u.todas.filter(ke=>ke.g.includes("Separadores")).slice(0,8).map(fa),C())}).catch(b=>{u.e=b.cerrada?"cerrada":"error"}).then(()=>{Se(),W()}))}let se=b=>P({id:b.id,t:b.t,a:b.a,s:b.
s}),G=b=>K().some(q=>q.id===b),F=()=>K().length<Wt,X=b=>{s.sep=K().filter(q=>q.id!==b),C(),W()};function me(b){return!s.sep&&u.e!=="error"&&u.e!=="cerrada"?(Promise.resolve(I()).then(()=>{s.sep=s.sep||[],me(b)}),!0):G(b.
id)?!0:F()?(s.sep=K().concat([fa(b)]),C(),W(),t(),!0):!1}let Te=()=>{u.e==="lista"&&(u.e="nada",I())};function fe(b,q){[...ne,...K()].forEach(Z=>{Z.id===b&&(Z.t=q)}),r(),i(),W(),Te()}function ue(b){X(b);for(let q=ne.length-
1;q>=0;q--)ne[q].id===b&&v(q);Te()}function Ze(){T("playlists").catch(b=>{b.cerrada&&(u.e="cerrada",W(),e.alAire()||d("fila"))})}let ra=()=>{(u.e==="cerrada"||u.e==="error")&&(u.e="nada",I())};document.addEventListener("\
visibilitychange",()=>{!document.hidden&&u.e==="cerrada"&&ra()});let fa=({id:b,t:q,a:Z,s:ye,k:xe})=>({id:b,t:q,a:Z,s:ye,k:xe}),wa=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{
return!1}},ya="fila",ja="",Da="",Oa=80,Ra=null;function d(b){ya=b,ja=b==="sep"?"Separadores":"",Da="",Oa=80,a("busca").value="",a("bib").hidden&&(Ra=wa()?document.activeElement:null),p(a("bib-t"),b==="sep"?"Elige tus sep\
aradores":"Canciones de la radio"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}ra(),I(),Se(),a(m?"bib-x":"busca").focus({preventScroll:!0})}let x=0;function H(b){if(!a(
"bib").hidden&&(Le(),a("bib").hidden=!0,e.tapar(!1),Ra?Ra.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!b))try{history.state&&history.state.afBib&&(x++,history.back())}catch{}}let ee=()=>x?
(x--,!0):a("bib").hidden?!1:(H(!0),!0),Ce=b=>ya==="sep"?K().some(q=>q.id===b.id):ne.some(q=>q.id===b.id);function ze(b,q){let Z=Ce(q);b.classList.toggle("on",Z);let ye=b.querySelector(".cb-signo");ye.innerHTML=Z?o.bien:o.
mas,b.querySelector(".cb-cancion").setAttribute("aria-label",(ya==="sep"?Z?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+q.t+"»")}function Ne(b){let q=A("li"),Z=A("button","cb-redondo cb-oir"),ye=A("button","cb-cancion"),
xe=A("span");return q.dataset.id=b.id,Z.innerHTML=Ee===b.id?o.pausa:o.play,Z.setAttribute("aria-label","Oír antes «"+b.t+"», solo tú"),Z.onclick=()=>aa(b),xe.append(A("b","",b.t),A("small","",[b.a,jt(b.s)].filter(Boolean).
join(" · "))),ye.append(xe,A("i","cb-signo")),ye.onclick=()=>{if(ya==="fila")P({id:b.id,t:b.t,a:b.a,s:b.s,art:b.art});else if(Ce(b))s.sep=K().filter(ke=>ke.id!==b.id),C(),W();else if(K().length>=Wt){p(a("bib-cuenta"),`C\
aben ${Wt}: quita uno para poner otro.`);return}else s.sep=K().concat([fa(b)]),C(),W(),t();ze(q,b),Be()},q.append(Z,ye),ze(q,b),q}function Be(){let b=ne.length,q=ne.reduce((Z,ye)=>Z+(ye.s||0),0);p(a("bib-cuenta"),u.e!=="\
lista"?"":ya==="sep"?K().length+" de "+Wt+" a mano":b?"En tu fila: "+No(b)+" · "+Oo(q):"Toca una canción para agregarla")}function Se(){if(a("bib").hidden)return;let b=a("canciones"),q=a("bib-dice"),Z=a("grupos"),ye=u.
e==="lista";if(b.textContent="",q.textContent="",Z.textContent="",a("busca").disabled=!ye,Be(),!ye){let ta=A("p","",u.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navega\
dor. La cabina queda abierta: al volver, aparecen aquí.":u.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(q.appendChild(ta),u.e==="cerrada"){
let ma=A("a","cb-fuerte","Entrar al panel");ma.href="/login",ma.target="_blank",ma.rel="noopener",q.appendChild(ma)}if(u.e!=="cargando"){let ma=A("button","cb-suave",u.e==="cerrada"?"Ya entré":"Intentar otra vez");ma.onclick=
()=>{ra()},q.appendChild(ma)}return}[["",u.todas.length]].concat(u.grupos).forEach(([ta,ma])=>{let ga=A("button","",(ta||"Todas")+" "+ma);ga.setAttribute("aria-pressed",String(ta===ja)),ga.onclick=()=>{ja=ta,Oa=80,Se(),b.
scrollTop=0},Z.appendChild(ga)});let xe=Rn(Da).split(/\s+/).filter(Boolean),ke=u.todas.filter(ta=>(!ja||ta.g.includes(ja))&&xe.every(ma=>ta.q.includes(ma)));ke.length||q.appendChild(A("p","",Da?`No encuentro «${Da}»${ja?
" en "+ja:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),ke.slice(0,Oa).forEach(ta=>b.appendChild(Ne(ta))),b.dataset.hay=String(ke.length>Oa)}a("canciones").addEventListener("scroll",b=>{let q=b.currentTarget;
if(q.dataset.hay==="true"&&q.scrollTop+q.clientHeight>q.scrollHeight-500){let Z=q.scrollTop;Oa+=80,Se(),q.scrollTop=Z}},{passive:!0});function Ye(){a("canciones").querySelectorAll("li").forEach(b=>{let q=Number(b.dataset.
id)===Ee;b.firstChild.innerHTML=q?o.pausa:o.play,b.firstChild.classList.toggle("on",q)})}function aa(b){if(E(),Ee===b.id){Le();return}Ee=b.id,Y.src=f(b),Y.a.src=Y.src;let q=Y.a.play();q&&q.catch(()=>{}),Ye(),p(a("bib-cue\
nta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+b.t+"». Esto no sale al aire.")}function Le(){Ee&&(Ee=0,Y.a.pause(),Ye(),Be())}a("m-vol").value=s.volMus==null?60:s.volMus,
a("s-vol").value=s.volSep==null?80:s.volSep,a("m-baja").checked=s.baja!==!1,a("m-sola").checked=s.sola!==!1,a("m-play").onclick=Ae,a("m-sigue").onclick=()=>Pe(J+1),a("m-parar").onclick=la,a("m-repite").onclick=()=>{s.repite=
!s.repite,C(),ie()},a("mini-play").onclick=Ae,a("mini-otra").onclick=()=>Pe(J+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=b=>{s.volMus=Number(b.target.value),C(),Q&&S.gain.setTargetAtTime(s.volMus/100,
Q.currentTime,.03)},a("s-vol").oninput=b=>{s.volSep=Number(b.target.value),C()},a("m-baja").onchange=b=>{s.baja=b.target.checked,C()},a("m-sola").onchange=b=>{s.sola=b.target.checked,C(),da()},a("m-avance").oninput=b=>{let q=j&&
j.a;if(!q||!isFinite(q.duration))return;V=!0;let Z=Number(b.target.value)/1e3*q.duration;p(a("m-va"),jt(Z)),p(a("m-falta"),"-"+jt(q.duration-Z))},a("m-avance").onchange=b=>{let q=j&&j.a;V=!1,q&&isFinite(q.duration)&&(q.currentTime=
Math.min(Number(b.target.value)/1e3*q.duration,q.duration-1))},a("m-vaciar").onclick=()=>{let b=Oe()?j.m:null;for(let q=ne.length-1;q>=0;q--)ne[q]!==b&&v(q);b||(J=-1,i())},a("m-radio").onclick=()=>d("fila"),a("s-elige").
onclick=()=>d("sep"),a("archivos").onchange=b=>{U(b.target.files),b.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>H(),a("bib").addEventListener("click",b=>{b.target.id==="cb-bib"&&H()});let na=0;a("busca").
oninput=b=>{clearTimeout(na);let q=b.target.value.trim();na=setTimeout(()=>{Da=q,Oa=80,Se(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=b=>{b.key==="Enter"&&b.target.blur()},a("m-foto").onerror=b=>{let q=b.target;
q.src.indexOf("generic_song")<0&&(q.src="/static/img/generic_song.jpg")};function Ke(b){if(!a("bib").hidden)return b.key==="Escape"?(H(),!0):!1;if(b.key===" "&&ne.length&&!wa())return b.preventDefault(),document.activeElement&&
document.activeElement.blur(),Ae(),!0;let q=/^[1-9]$/.test(b.key)?K()[Number(b.key)-1]:null;return q?(Me(q),!0):!1}return i(),W(),setTimeout(I,700),{conectar:Re,nivelar:_e,agachar:$,hacerSitio:he,frenar:pe,seguirla:ce,otra:Ue,
alternar:Ae,callar:Ge,alDia:ie,queda:h,precargar:t,tecla:Ke,atras:ee,cerrar:H,abierta:()=>!a("bib").hidden,meter:se,ponerSep:me,quitarSep:X,tieneSep:G,hayHueco:F,refrescar:Te,renombrar:fe,olvidar:ue,cancion:()=>Oe()&&!O?
j.m:null,separador:()=>te,_:()=>({lista:ne.map(b=>b.t),i:J,suena:Oe(),bib:u.e,todas:u.todas.length,va:j?j.a.currentTime:0,nivel:L,guardados:B.size,plato:j===oe?"A":j===ae?"B":""})}}var Go="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",Jt=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Qo=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Fo={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},Cr=[["platillo","Platillo","",{}]],$o=([e,a,o,w],s)=>Object.assign({id:e,
n:a,d:o,g:s},s==="fondos"?{fondo:!0}:{},w),pn=Object.keys(Fo).flatMap(e=>Fo[e].map(a=>$o(a,e))).concat(Cr.map(e=>$o(e,"")));var Un='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',kr='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',Vn=12,jr=30*1048576,Wo=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${Un}Favoritos</button>${Jt.map(([a,o,w])=>`<button type="button" \
data-grupo="${a}" data-k="${w}" aria-pressed="false">${o}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${Un}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${kr}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Jo(e){let{$:a,O:o,recordar:w,motor:s,movil:C}=e,
E=window.AF_SONIDOS||Go,l=null,m,c,f,A,p,Q=!1,S="",_=!1,le=[],oe=null,ae=0,R=new Map,Y=new Map,j=new Set,O=new Map,y=new Set,L=()=>o.favs||Qo,te=new Map(pn.map(h=>[h.id,h])),Ee=h=>te.get(h)||le.find(z=>z.id===h),ne=(h,z,B)=>{
let K=l.currentTime,W=h.gain,Me=W.value;W.cancelScheduledValues(K),W.setValueAtTime(Me,K),W.linearRampToValueAtTime(z,K+B)},J=h=>Math.pow(h/80,1.5),qe=()=>J(o.volSon==null?80:o.volSon),Fe=()=>.55*J(o.volFon==null?80:o.volFon);
function Re(h,z){l=h.ctx,m=h.G,p=z,c=m(qe()),f=m(Fe()),A=m(1),c.connect(p),f.connect(A),A.connect(p);let B=m(1);return c.connect(B),A.connect(B),B}let ia=h=>new Promise((z,B)=>{let K=l.decodeAudioData(h,z,B);K&&K.then&&K.
then(z,B)});async function Oe(h){if(h.mio)return h.blob.arrayBuffer();let z=E+(h.archivo||h.id)+".mp3",B=null;try{B=await caches.open("af-sonidos");let W=await B.match(z);if(W)return W.arrayBuffer()}catch{}let K=await fetch(
z,{credentials:"omit"});if(!K.ok)throw new Error(String(K.status));return B&&B.put(z,K.clone()).catch(()=>{}),K.arrayBuffer()}function Pe(h){if(R.has(h)){let K=R.get(h);return R.delete(h),R.set(h,K),Promise.resolve(K)}if(Y.
has(h))return Y.get(h);let z=Ee(h),B=Oe(z).then(ia).then(K=>{Y.delete(h),y.delete(h),R.set(h,K);let W=C?26:70;if(z.fondo)for(let Me of R.keys())Me!==h&&Ee(Me)&&Ee(Me).fondo&&!O.has(Me)&&R.delete(Me);for(let Me of R.keys()){
if(R.size<=W)break;!O.has(Me)&&!L().includes(Me)&&R.delete(Me)}return K},K=>{throw Y.delete(h),K});return Y.set(h,B),B}let Ie=0;function ie(){if(!l||Ie)return;let h=L().concat($().map(z=>z.id),C?[]:pn.map(z=>z.id)).find(
z=>{let B=Ee(z);return B&&!B.fondo&&!R.has(z)&&!y.has(z)});h&&(Ie=1,Pe(h).catch(()=>{y.add(h)}).then(()=>{Ie=0,setTimeout(ie,30)}))}async function De(h){let z=Ee(h);if(z){if(s(),O.has(h)){z.remate&&!O.get(h).cae?re(h):Xe(
h);return}if(j.delete(h)){v(h);return}if(z.frena&&e.frenar&&!Q&&e.frenar()){de(h,1.5);return}if(!R.has(h)){j.add(h),y.delete(h),v(h);let B=Date.now();try{await Pe(h)}catch{let W=j.delete(h);y.add(h),v(h),W&&U("«"+z.n+"»\
 no se pudo bajar. Revisa tu internet y tócalo otra vez.","mal");return}if(!j.delete(h))return;if(Date.now()-B>(z.fondo?9e3:2500)){v(h),U("«"+z.n+"» ya está listo. Tócalo otra vez.");return}}Ae(z,R.get(h)),z.remate&&
Pe(z.remate).catch(()=>{})}}function Ae(h,z){!Q&&!h.fondo&&e.anota("sonido",{t:h.n,g:h.mio?"Los míos":(Jt.find(Me=>Me[0]===h.g)||[])[1]});let B=l.createBufferSource(),K=m(h.fondo?0:h.gana||1),W={n:B,g:K,s:h,t:0};if(B.buffer=
z,B.connect(K),K.connect(h.fondo?f:c),h.vuelta||h.fondo){let[Me,g]=h.vuelta||[0,z.duration];B.loop=!0,B.loopStart=Me,B.loopEnd=g}if(h.fondo){for(let[Me,g]of O)g.s.fondo&&Xe(Me,1.4);Q||(e.calla(),o.ultFon=h.id,w()),ne(K,h.
gana||1,.9),B.start(0,h.vuelta?h.vuelta[0]:0)}else B.start(),B.loop||(W.t=setTimeout(()=>la(h.id,W),z.duration*1e3),W.cola=setTimeout(()=>{W.cae=!0,$e()},Math.max(150,(z.duration-Math.min(1.2,z.duration*.3))*1e3)));O.set(
h.id,W),W.desde=Date.now(),W.dura=B.loop?0:z.duration,$e(),v(h.id),e.pintar()}let la=(h,z)=>{if(O.get(h)===z){O.delete(h);try{z.g.disconnect()}catch{}$e(),v(h),e.pintar()}};function Xe(h,z){let B=O.get(h);if(!B)return;clearTimeout(
B.t),clearTimeout(B.cola);let K=z||(B.s.fondo?1.6:.16);ne(B.g,0,K),O.delete(h),setTimeout(()=>{try{B.n.stop(),B.g.disconnect()}catch{}},K*1e3+60),$e(),v(h),e.pintar()}function re(h){let z=Ee(h).remate;Xe(h,.12),Pe(z).then(
B=>Ae(Object.assign({},Ee(z),{id:h}),B)).catch(()=>{})}let Ve=h=>{j.clear();for(let z of[...O.keys()])Xe(z,h);ce()},$e=()=>e.agachar(!Q&&[...O.values()].some(h=>!h.s.fondo&&!h.cae));function Ge(h){if(!l)return;let z=(h?.42:
1)*([...O.values()].some(B=>!B.s.fondo&&!B.cae)?.5:1);z!==oe&&(A.gain.setTargetAtTime(z,l.currentTime,oe==null||z<oe?.12:.6),oe=z)}let D=()=>{for(let h of O.values())if(h.s.fondo)return h.s;return null},we=()=>Ee(o.ultFon)&&
Ee(o.ultFon).fondo?o.ultFon:"fondo-oracion";async function _e(){if(!D()){let h=we(),z=await Pe(h);D()||Ae(Ee(h),z)}return D()}let Qe=h=>{let z=D();z&&Xe(z.id,h||1.6)};function $(){return S==="favoritos"?L().map(Ee).filter(
Boolean):S==="mios"?le:pn.filter(h=>h.g===S)}let he=h=>h.mio?"mio":(Jt.find(z=>z[0]===h.g)||[])[2],pe=h=>j.has(h.id)?"Cargando…":y.has(h.id)?"No se pudo bajar":O.has(h.id)&&h.remate&&!O.get(h.id).cae?"Toca: platillo":O.
has(h.id)&&h.fondo?"Sonando":h.d||"";function ce(){let h=a("sonidos"),z=$(),B=L();h.textContent="",h.dataset.elige=String(_),z.forEach((W,Me)=>{let g=document.createElement("button"),t=(T,k)=>{let I=document.createElement(
T);return k&&(I.textContent=k),g.append(I),I};g.type="button",g.className="cb-pad",g.dataset.sonido=W.id,g.dataset.k=he(W),W.fondo&&(g.dataset.fondo=""),t("i"),t("b",W.n),t("small");let u=t("em");if(u.innerHTML=Un,u.hidden=
!B.includes(W.id)||S==="favoritos",S==="favoritos"&&!C&&Me<9&&!_&&t("kbd","⇧"+(Me+1)),g.onclick=()=>_?je(W.id):De(W.id),h.append(g),_&&W.mio){let T=document.createElement("div");T.className="cb-mio",T.innerHTML='<input\
 type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[k,I]=T.querySelectorAll("i\
nput");k.value=W.n,I.checked=!!W.fondo,k.onchange=()=>{W.n=k.value.trim()||W.n,sa(W)},I.onchange=()=>{Xe(W.id),W.fondo=I.checked,sa(W)},T.lastChild.onclick=()=>da(W),h.append(T)}v(W.id)});let K=S==="mios"&&!le.length?"Aq\
uí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":S==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":_?"Toca lo\
s que quieras tener a mano. Hasta "+Vn+".":S==="favoritos"&&!z.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(r),P(K),a("son-elige").setAttribute("aria-pressed",String(_)),a("son-elige").lastChild.
textContent=_?"Listo":S==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(W=>W.setAttribute("aria-pressed",String(W.dataset.grupo===S)))}let Ue="",r=0,P=h=>{Ue=h;let z=a(
"son-nota");z.dataset.tono="",z.textContent=h,z.hidden=!h},U=(h,z)=>{let B=a("son-nota");B.hidden=!1,B.dataset.tono=z||"",B.textContent=h,clearTimeout(r),r=setTimeout(()=>P(Ue),6e3)};function v(h){let z=a("sonidos").querySelector(
'[data-sonido="'+h+'"]'),B=Ee(h);if(!z||!B)return;let K=O.get(h),W=z.firstChild;if(z.setAttribute("aria-pressed",String(!!K)),z.toggleAttribute("data-espera",j.has(h)),z.toggleAttribute("data-sigue",!!K&&!K.dura),z.querySelector(
"small").textContent=pe(B),W.style.transition="none",W.style.transform="",K&&K.dura){let Me=(Date.now()-K.desde)/1e3;W.style.transform=`scaleX(${Math.min(1,Me/K.dura)})`,W.offsetWidth,W.style.transition="transform "+Math.
max(0,K.dura-Me)+"s linear",W.style.transform="scaleX(1)"}}let de=(h,z)=>{let B=a("sonidos").querySelector('[data-sonido="'+h+'"]');B&&(B.setAttribute("aria-pressed","true"),setTimeout(()=>v(h),z*1e3))},ve=h=>{S=h,o.grupoSon=
h,w(),ce(),ie()};function je(h){let z=L().slice(),B=z.indexOf(h);if(B>=0)z.splice(B,1);else if(z.length>=Vn){U("Ya tienes "+Vn+". Quita uno para poner otro.","ojo");return}else z.push(h);o.favs=z,w();let K=a("sonidos").scrollTop;
ce(),a("sonidos").scrollTop=K}let ca=(h,z)=>new Promise((B,K)=>{let W=indexedDB.open("af-cabina",1);W.onupgradeneeded=()=>W.result.createObjectStore("sonidos",{keyPath:"id"}),W.onerror=()=>K(W.error),W.onsuccess=()=>{let Me=W.
result,g=Me.transaction("sonidos",h),t=z(g.objectStore("sonidos"));g.oncomplete=()=>{Me.close(),B(t&&t.result)},g.onabort=g.onerror=()=>{Me.close(),K(g.error)}}}),sa=({id:h,n:z,d:B,fondo:K,gana:W,blob:Me,cuando:g})=>ca("\
readwrite",t=>t.put({id:h,n:z,d:B,fondo:K,gana:W,blob:Me,cuando:g,mio:!0})).catch(()=>U("No se pudo guardar en este equipo.","mal"));async function da(h){Xe(h.id),le=le.filter(z=>z!==h),R.delete(h.id),o.favs&&(o.favs=o.favs.
filter(z=>z!==h.id),w()),ce(),await ca("readwrite",z=>z.delete(h.id)).catch(()=>{})}function i(h){let z=h.getChannelData(0),B=h.numberOfChannels>1?h.getChannelData(1):z,K=Math.round(h.sampleRate*.4),W=0,Me=0;for(let g=0;g<
z.length;g+=K>>1){let t=0,u=Math.min(z.length,g+K);for(let T=g;T<u;T++){let k=z[T],I=B[T];t+=k*k+I*I;let se=Math.max(Math.abs(k),Math.abs(I));se>Me&&(Me=se)}W=Math.max(W,t/(2*K))}return Math.min(6,.26/(Math.sqrt(W)+1e-6),
1.3/(Me+1e-6))}async function V(h){s();let z=0,B=null;for(let K of h){if(K.size>jr){U("«"+K.name+"» pesa demasiado: hasta 30 MB.","mal");continue}U("Preparando «"+K.name+"»…");try{let W=await ia(await K.arrayBuffer()),
Me="mio-"+Date.now().toString(36)+z,g=(K.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);B={id:Me,n:g.charAt(0).toUpperCase()+g.slice(1),d:W.duration<60?Math.max(1,Math.
round(W.duration))+" s":Math.round(W.duration/60)+" min",fondo:W.duration>45,gana:i(W),blob:K,cuando:Date.now(),mio:!0},await sa(B),le.push(B),R.set(Me,W),z++}catch{U("«"+K.name+"» no se pudo abrir: no parece un archivo\
 de sonido.","mal");return}}z&&(S="mios",o.grupoSon=S,w(),ce(),be(),U(z===1?"«"+B.n+"» quedó en «Míos».":z+" sonidos quedaron en «Míos»."))}ca("readonly",h=>h.getAll()).then(h=>{le=(h||[]).sort((z,B)=>z.cuando-B.
cuando),ce()}).catch(()=>{});function be(){let h=a("son-g"),z=h.querySelector("[aria-pressed=true]");z&&h.scrollTo({left:z.offsetLeft-h.offsetLeft-(h.clientWidth-z.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll(
"#cb-son-g button").forEach(h=>{h.onclick=()=>{ve(h.dataset.grupo),be()}}),a("son-elige").onclick=()=>{_=!_,ce()},a("son-mas").querySelector("input").onchange=h=>{let z=[...h.target.files];h.target.value="",z.length&&V(z)},
a("e-vol").value=o.volSon==null?80:o.volSon,a("e-vol").oninput=h=>{o.volSon=Number(h.target.value),w(),l&&c.gain.setTargetAtTime(qe(),l.currentTime,.03)},a("e-fon").value=o.volFon==null?80:o.volFon,a("e-fon").oninput=h=>{
o.volFon=Number(h.target.value),w(),l&&f.gain.setTargetAtTime(Fe(),l.currentTime,.03)},S=["favoritos",...Jt.map(h=>h[0])].includes(o.grupoSon)?o.grupoSon:"favoritos",ce(),{conectar:Re,preparar:ie,tocar:De,parar:Xe,pararTodo:Ve,
pararFondo:Qe,nivelar:Ge,fondo:D,acompana:_e,alistarFondo:()=>Pe(we()).catch(()=>{}),suenan:()=>O.size,largo:()=>[...O.values()].some(h=>!h.dura||h.dura>2.5),probar:h=>{Q=h,Ve(.05)},favorito:h=>{let z=L()[h];z&&De(z)},_:()=>({
vivos:[...O.keys()],hechos:R.size,pide:[...j],fallo:[...y],grupo:S,favs:L(),mios:le.map(h=>({id:h.id,n:h.n,gana:h.gana,fondo:h.fondo})),fondo:(D()||{}).id||"",volumen:c?c.gain.value:0,baja:A?A.gain.value:1})}}var Yo=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],qr=["Suave","Normal","Fuerte"],Xo=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${Wo(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Yo.map(([a,o,w])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${o}</b><small>${w}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${qr.map((a,o)=>`<button type="button" data-fuerza="${o}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,Lr=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,Hn=new WeakMap;async function Zo(e){if(!Hn.has(e)){let a=URL.createObjectURL(new Blob([Lr],{type:"text/javas\
cript"}));Hn.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await Hn.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function zr(e,a){let o=Math.
round(a*e.sampleRate),w=e.createBuffer(2,o,e.sampleRate);for(let s=0;s<2;s++){let C=w.getChannelData(s),E=0;for(let l=0;l<o;l++){let m=l/o,c=.5*Math.pow(1-m,1.5)+.05;E+=(Math.random()*2-1-E)*c,C[l]=E/Math.sqrt(c)*Math.pow(
10,-3*m)*Math.min(1,l/500)}}return w}function xr(e){let a=e.sampleRate*3,o=e.createBuffer(1,a,e.sampleRate),w=o.getChannelData(0);for(let s=0;s<a;s++)w[s]=(Math.random()*2-1)*.1;for(let s=0;s<46;s++){let C=Math.floor(Math.
random()*(a-300)),E=Math.pow(Math.random(),3)*1.6+.25;for(let l=0;l<120;l++)w[C+l]+=(Math.random()*2-1)*E*Math.exp(-l/16)}return o}var Dr=e=>{let a=new Float32Array(1025);for(let o=0;o<1025;o++)a[o]=Math.tanh(e*(o/512-1))/
Math.tanh(e);return a};function Pr(e,a,o,w){let s=S=>{let _=e.createGain();return _.gain.value=S,_},C=s(1),E=s(1),l=[],m=(S,_,le,oe)=>{let ae=e.createBiquadFilter();return ae.type=S,ae.frequency.value=_,le!=null&&(ae.Q.value=
le),oe!=null&&(ae.gain.value=oe),ae},c=(...S)=>{S.reduce((_,le)=>(_.connect(le),le))},f=(S,_)=>{let le=e.createDynamicsCompressor();return le.threshold.value=S,le.knee.value=10,le.ratio.value=_,le.attack.value=.004,le.release.
value=.16,le},A=S=>{let _=e.createWaveShaper();return _.curve=Dr(S),_.oversample="2x",_},p=!1,Q=.06;if(a==="locutor")c(C,m("lowshelf",160,null,[3,5,7][o]),m("peaking",390,1,[-2,-3,-4][o]),m("peaking",3300,.9,[2.5,4,5.5][o]),
m("highshelf",9500,null,[1,2,3][o]),f(-30,4),s([.8,.72,.64][o]),E);else if(a==="templo"){p=!0,Q=3.2;let S=e.createDelay(.1),_=e.createConvolver();S.delayTime.value=.022,_.buffer=zr(e,3),c(C,S,m("highpass",220),m("lowpass",
5200),_,s([.45,.85,1.5][o]),E)}else if(a==="eco"){p=!0,Q=4;let S=e.createDelay(1),_=s([.3,.42,.55][o]),le=m("lowpass",3200),oe=m("highpass",240);S.delayTime.value=.33,c(C,le,oe,S,s([.34,.5,.68][o]),E),S.connect(_),_.connect(
le)}else if(a==="telefono")c(C,m("highpass",430),m("highpass",430),m("lowpass",3e3),m("lowpass",3e3),m("peaking",1700,1,5),f(-26,6),s([1.4,2.2,3.4][o]),A([1.2,2,3.2][o]),s([.66,.39,.26][o]),E);else if(a==="antigua"){let S=e.
createDelay(.05),_=e.createOscillator(),le=s(5e-4),oe=e.createBufferSource(),ae=s([.1,.17,.28][o]),R=m("highpass",520);S.delayTime.value=.008,_.frequency.value=.9,_.connect(le),le.connect(S.delayTime),_.start(),oe.buffer=
xr(e),oe.loop=!0,oe.start(),c(C,f(-28,5),s([1.8,2.8,4.4][o]),A([1.6,2.6,4][o]),S,R,m("highpass",520),m("lowpass",2500),m("lowpass",2500),m("peaking",1150,1.1,4),s([.56,.4,.31][o]),E),oe.connect(ae),ae.connect(R),l.push(_,
oe)}else a==="profunda"&&(w.parameters.get("r").value=[.87,.8,.73][o],c(C,w,m("lowshelf",170,null,3),m("peaking",2600,.8,3),s(.8),E),Q=.08);return{e:C,s:E,seco:p,cola:Q,quitar:()=>{l.forEach(S=>{try{S.stop()}catch{}});try{
E.disconnect(),a==="profunda"&&w.disconnect()}catch{}}}}function Ko({anota:e,$:a,O:o,recordar:w,motor:s,pintar:C,yo:E,movil:l,mesa:m}){let c=null,f,A,p,Q,S,_=!1,le=0,oe=!1,ae={id:o.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},R={id:"natural",rama:null,grave:null},Y=()=>_?R:ae,j=Jo({$:a,O:o,recordar:w,motor:s,movil:l,pintar:C,agachar:ie=>m().agachar(ie),frenar:()=>m().frenar(),calla:()=>m().hacerSitio(),anota:e}),O=(ie,De)=>a("p-vo\
z").querySelectorAll(ie).forEach(De),y=ie=>{let De=(o.fuerza||{})[ie];return De==null?1:De},L=(ie,De,Ae)=>{let la=c.currentTime,Xe=ie.gain,re=Xe.value;Xe.cancelScheduledValues(la),Xe.setValueAtTime(re,la),Xe.linearRampToValueAtTime(
De,la+Ae)};function te(ie){c=ie.ctx,f=ie.G,A=f(1),ae.seco=f(1),ae.sale=f(1),p=f(1),Q=f(1),S=f(1),R.seco=f(1),R.sale=f(0),A.connect(ae.seco),ae.seco.connect(ae.sale),ae.sale.connect(Q),Q.connect(S),R.seco.connect(R.sale),
R.sale.connect(S),p.connect(ie.maestro);let De=j.conectar(ie,p);return c.audioWorklet?Zo(c).then(Ae=>{ae.grave=Ae,ae.id==="profunda"&&ne(ae)}).catch(Ee):Ee(),ae.id!=="natural"&&ne(ae),{entra:A,sale:ae.sale,oreja:S,sonidos:De}}
let Ee=()=>{oe=!0,O("[data-voz=profunda]",ie=>{ie.hidden=!0}),Y().id==="profunda"&&J("natural")};function ne(ie){if(!c)return;let De=ie.rama;if(ie.rama=null,De)try{L(De.e,0,.03),De.seco||L(De.s,0,.03),setTimeout(()=>{(!ie.
rama||ie.rama.id!=="profunda"||De.id!=="profunda")&&De.quitar();try{A.disconnect(De.e)}catch{}},De.cola*1e3+60)}catch{}if(ie.id!=="natural"&&(ie.id!=="profunda"||ie.grave)){if(De&&De.id==="profunda"&&ie.id==="profunda"){
ie.rama=De,ie.grave.parameters.get("r").value=[.87,.8,.73][y(ie.id)],L(De.e,1,.03),L(De.s,1,.03);return}ie.rama=Pr(c,ie.id,y(ie.id),ie.grave),ie.rama.id=ie.id,ie.rama.e.gain.value=0,A.connect(ie.rama.e),ie.rama.s.connect(
ie.sale),L(ie.rama.e,1,.03)}L(ie.seco,!ie.rama||ie.rama.seco?1:0,.03)}function J(ie){let De=Y();ie===De.id||ie==="profunda"&&oe||(De.id=ie,_||(o.voz=ie,w()),ne(De),Pe(),C())}function qe(ie){if(ie!==_){if(s(),clearTimeout(
le),j.probar(ie),_=ie,ie)R.id=ae.id,A.connect(R.seco),!R.grave&&!oe&&Zo(c).then(De=>{R.grave=De,_&&R.id==="profunda"&&ne(R)}).catch(()=>{}),ne(R),L(p,0,.01);else{R.id="natural",ne(R);try{A.disconnect(R.seco)}catch{}le=setTimeout(
()=>L(p,1,.03),260)}L(R.sale,ie?1:0,.04),L(Q,ie?0:1,.04),Pe(),C()}}let Fe=()=>{let ie=R.id;qe(!1),J(ie)};function Re(ie,De){let Ae=0,la=0,Xe="",re=!1,Ve=0,$e=0;ie.addEventListener("pointerdown",D=>{D.button||(s(),Xe=Y().
id,re=!1,la=performance.now(),Ve=D.clientX,$e=D.clientY,clearTimeout(Ae),Ae=setTimeout(()=>{re=!0,J(De)},D.pointerType==="mouse"?0:80))});let Ge=D=>{if(!la)return;clearTimeout(Ae);let we=performance.now()-la>450;la=0,D.type===
"pointercancel"?re&&J(Xe):J(we?Xe:Xe===De?"natural":De)};ie.addEventListener("pointermove",D=>{la&&performance.now()-la<350&&Math.hypot(D.clientX-Ve,D.clientY-$e)>14&&Ge({type:"pointercancel"})}),ie.addEventListener("poi\
nterup",Ge),ie.addEventListener("pointercancel",Ge),ie.addEventListener("contextmenu",D=>D.preventDefault()),ie.addEventListener("click",D=>{D.detail===0&&(s(),J(Y().id===De?"natural":De))})}let ia="";function Oe(ie){if(ie){
if(ia)return;ia=Y().id==="eco"?"natural":Y().id,s(),J("eco")}else ia&&(J(ia),ia="")}function Pe(){let ie=E(),De=Y();O("[data-voz]",D=>D.setAttribute("aria-pressed",String(D.dataset.voz===De.id))),a("fuerza").hidden=De.id===
"natural",O("[data-fuerza]",D=>D.setAttribute("aria-pressed",String(Number(D.dataset.fuerza)===y(De.id))));let Ae=a("e-prueba"),la=a("e-sacar"),Xe=_?ie.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis a\
udífonos»":ie.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los oyentes, no",re=ie.graba?"Ponerlo":"Sacar al aire",Ve=re+": "+Ie(R.id);Ae.hidden=!ie.aire,Ae.firstChild.checked=_,Ae.dataset.si=String(_),a("p-\
efectos").dataset.prueba=a("p-voz").dataset.prueba=String(_),Ae.querySelector("small").textContent!==Xe&&(Ae.querySelector("small").textContent=Xe),la.hidden=!_||R.id===ae.id,la.setAttribute("aria-label",Ve),la.textContent!==
re&&(la.textContent=re);let $e="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(ie.aire||ie.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),Ge=a("e-dice");Ge.textContent!==$e&&(Ge.
textContent=$e),a("e-probar").hidden=ie.aire||!ie.abierto}O("[data-voz]",ie=>{ie.dataset.voz==="natural"?ie.onclick=()=>J("natural"):Re(ie,ie.dataset.voz)}),O("[data-fuerza]",ie=>{ie.onclick=()=>{o.fuerza=Object.assign({},
o.fuerza,{[Y().id]:Number(ie.dataset.fuerza)}),w(),ne(Y()),Pe()}}),a("e-prueba").firstChild.onchange=ie=>qe(ie.target.checked),a("e-sacar").onclick=Fe;function Ie(ie){return(Yo.find(De=>De[0]===ie)||[])[1]}return Pe(),{conectar:te,
son:j,dejarPrueba:()=>{_&&qe(!1)},tecla:Oe,pintar:Pe,voz:J,activa:()=>ae.id,nombre:()=>Ie(ae.id),quitar:()=>{qe(!1),J("natural")},acabo:()=>{qe(!1),j.pararTodo(.3),ae.id!=="locutor"&&J("natural")},_:()=>({activa:Y().id,enAire:ae.
id,prueba:_,nivel:y(Y().id),son:j._(),grave:!!ae.grave,aire:p?p.gain.value:1})}}var _r=[1875,2344,2812],Fn=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,Or=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,ei=e=>new Promise(a=>setTimeout(a,e)),ai=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Rr(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),o=a?a[1]:e,w=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+o:(Fn.test(o)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(o)?"Parlantes":o)+(w?" · "+w:"")}function ti({$:e,O:a,recordar:o,motor:w,suave:s,hoja:C,cerrarHoja:E,avisar:l,pintar:m,abrirMic:c,yo:f}){let A=null,p=null,Q=null,S=null,_=!1,le=!1,oe=!1,ae="",R="",Y="",j=0,O=[],y=()=>a.
volOido==null?100:a.volOido,L=(v,de)=>{v.textContent!==de&&(v.textContent=de)};function te(v){A=v.ctx,p=v.G(1),Q=v.G(0),S=v.G(y()/100);let de=v.limitador();return v.voz.connect(Q),Q.connect(p),p.connect(de),de.connect(S),
S.connect(A.destination),Fe(),p}function Ee(v){v=v.filter(ve=>ve.kind==="audiooutput"&&ve.label);let de=v.find(ve=>ve.deviceId==="default");O=v.filter(ve=>ve.deviceId&&!/^(default|communications)$/.test(ve.deviceId)).map(
ve=>({id:ve.deviceId,t:ve.label,n:Rr(ve.label),base:!!de&&de.label.endsWith(ve.label)})),Fe()}let ne=()=>O.find(v=>v.id===a.salida)||O.find(v=>v.base)||{id:"",t:"",n:""},J=()=>O.length>1&&!!(A&&A.setSinkId),qe=()=>[a.salida||
""].concat(f().mics.map(v=>v.id),O.map(v=>v.id)).join("|");async function Fe(){if(!A||!A.setSinkId)return;let v=O.some(de=>de.id===a.salida)?a.salida:"";if(A.sinkId!==v){try{await A.setSinkId(v)}catch{if(v)try{await A.setSinkId(
"")}catch{}}A.state!=="running"&&A.resume().catch(()=>{})}}let Re=v=>{v.setSinkId&&O.some(de=>de.id===a.salida)&&v.setSinkId(a.salida).catch(()=>{})};function ia(v,de){let ve=(ca,sa)=>{let da=document.createElement("opti\
on");da.value=ca,da.textContent=sa,v.appendChild(da)},je=O.find(ca=>ca.base);ve("",je?je.n+" (la de este equipo)":"La de este equipo"),O.forEach(ca=>{ca!==je&&ve(ca.id,ca.n)}),v.value=O.some(ca=>ca.id===a.salida&&ca!==je)?
a.salida:"",v.onchange=async()=>{a.salida=v.value,o(),ae="",_&&s(Q,0,.005),await Fe(),de()}}let Oe=()=>{let v=f().flujo,de=v&&v.getAudioTracks()[0].getSettings().echoCancellation;return!!de&&de!=="false"},Pe=()=>le||_||!!a.
oirme&&!oe,Ie=()=>{f().flujo&&a.modo!=="mesa"&&!Oe()&&!Pe()&&c(!0)};async function ie(v){if(le||f().ocupado)return;if(_){a.oirme=!1,o(),Ae();return}a.oirme=!0,o(),le=!0,oe=!1,w(),m();let de="";try{if((!f().flujo||Oe())&&
!await c(!!f().flujo))return;de=f().fase==="lista"?await la():ae===qe()||Fn.test(ne().t)?"bien":"aire"}finally{le=!1,m()}de==="bien"?De():de==="bocina"?(oe=!0,Ie(),v?l("Eso suena por la bocina. Conecta tus audífonos para\
 oírte."):Xe("bocina")):de==="aire"?Xe("aire"):v||l("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function De(){f().flujo&&(_=!0,oe=!1,ae=qe(),_e=D=pe=he=0,Ge.length=
0,s(Q,1,.04),m(),setTimeout(m,1600))}function Ae(){_=!1,Q&&s(Q,0,.008),m(),f().fase==="lista"&&Ie()}async function la(){for(let be=0;be<12&&!f().senal;be++)await ei(100);if(!f().senal)return"sordo";let v=f().crudo,de=new Float32Array(
v.frequencyBinCount),ve=A.sampleRate/v.fftSize,je=_r.map(be=>Math.round(be/ve)),ca=A.currentTime+.14,sa=[];v.smoothingTimeConstant=0,je.forEach((be,h)=>{let z=A.createOscillator(),B=A.createGain(),K=ca+h*.17;z.frequency.
value=be*ve,B.gain.setValueAtTime(0,K),B.gain.linearRampToValueAtTime(.13,K+.012),B.gain.setValueAtTime(.13,K+.09),B.gain.exponentialRampToValueAtTime(4e-4,K+.27),z.connect(B),B.connect(A.destination),z.start(K),z.stop(K+
.3)});for(let be=performance.now()+1250;performance.now()<be;await ei(15))v.getFloatFrequencyData(de),sa.push({t:A.currentTime,nota:je.map(h=>Math.max(de[h-1],de[h],de[h+1])),lado:je.map(h=>Math.max(de[h-5],de[h+5]))});if(sa.
length<20)return"sordo";let da=be=>be.sort((h,z)=>h-z)[be.length>>1],i=a.fuga&&a.fuga.con===qe()?Math.min(-40,a.fuga.db+8):-66,V=0;j=-99;for(let be=0;be<.6;be+=.015){let h=je.map((z,B)=>{let K=ca+B*.17+be,W=sa.filter(t=>t.
t>=K+.02&&t.t<=K+.1),Me=sa.filter(t=>t.t>=K-.075&&t.t<=K-.01);if(!W.length||!Me.length)return 0;let g=da(W.map(t=>t.nota[B]));return g>i&&g-da(W.map(t=>t.lado[B]))>8&&g-da(Me.map(t=>t.nota[B]))>8?g:0}).filter(Boolean);h.
length>V&&(V=h.length,j=Math.min(...h),Y=V+" de 3, "+Math.round(j)+" dB, "+Math.round(be*1e3)+" ms")}return V||(Y="ninguno"),V>1?"bocina":"bien"}function Xe(v){let de=()=>{E(),a.oirme=!1,o()},ve=()=>{E(),_&&(_=!1,s(Q,0,.008)),
ie()},je=()=>{E(),oe=!1,Oe()?c(!0).then(De):De()},[ca,sa,da]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta\
 tus audífonos</b> y prueba otra vez.</p>",[["Ahora no",de],["Sí, son audífonos",()=>{a.fuga={con:qe(),db:Math.round(j)},o(),je()}],["Probar otra vez",ve,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",f().fase===
"graba"?"<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{de(),Ie()}],["Sí, oírm\
e",je,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(f().fase===
"lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",f().fase==="lista"?[["Cerrar",E],["Probar",ve,"fuerte"]]:[["Entendido",E,"fuerte"]]]}[v];C(ca,sa+(J()?'<label>Por dónde escucho<select id="cb-sal\
ida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),da),e("salida")&&ia(e("salida"),()=>{(v!=="aire"||Fn.test(ne().t))&&ve()})}function re(){R||(R=qe()),
_&&s(Q,0,.005)}function Ve(){let v=R!==qe();if(R="",Fe(),!v){_&&s(Q,1,.05);return}let de=_;_=!1,ae="",oe=!1,m(),f().fase==="lista"?a.oirme&&f().flujo&&setTimeout(()=>{!_&&a.oirme&&ie(!0)},700):de&&(l("Cambiaron tus audíf\
onos. Cuando los tengas puestos, toca «Oírme»."),oe=!0,Ie())}let $e=new Float32Array(512),Ge=[],D=0,we=0,_e=0,Qe=0,$=0,he=0,pe=0;function ce(v){if(!_){Ge.length=0;return}let de=f().crudo;de.smoothingTimeConstant=0,de.
getFloatFrequencyData($e);let ve=8,je=1e-12,ca=0;for(let i=8;i<420;i++)je+=Math.pow(10,$e[i]/10),$e[i]>$e[ve]&&(ve=i);let sa=10*Math.log10(je);if(_e){if(v-_e>150&&($=Math.min($,sa)),v-_e<560)return;if(_e=0,Ge.length=0,D=
-30,$>Qe-10){he=v+Math.min(9e4,4e3*Math.pow(3,pe++)),s(Q,1,.05);return}_=!1,oe=!0,ae="",m(),l("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Ie();return}Ge.push(sa),Ge.length>12&&Ge.shift(),
Qe=Ge.reduce((i,V)=>i+V,0)/Ge.length;for(let i=ve-2;i<=ve+2;i++)ca+=Math.pow(10,$e[i]/10);D=$e[ve]>-34&&ca>.8*je&&Math.abs(ve-we)<2?D+1:Math.min(D,0),we=ve;let da=v>he&&Ge.length===12&&Qe>-42&&Math.max(...Ge)-Math.min(...Ge)<
8;(D>=4||da)&&(da||(Qe=sa),_e=v,$=0,s(Q,0,.004))}let Ue=()=>Or.test(ne().t)||!!A&&(A.baseLatency||0)+(A.outputLatency||0)>.15;function r(){let v=e("oirme"),de=f();v.setAttribute("aria-checked",String(_)),v.dataset.prueba=
String(le),L(v.querySelector("b"),le?"Un momento…":_?"Te estás oyendo":"Oírme en mis audífonos"),L(v.querySelector("small"),le?de.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":_?de.mudo?de.fase===
"graba"?"Solo tú: tu voz no se graba":"Solo tú: los oyentes no te escuchan":Ue()?"Sin cable te llega un poco tarde":de.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),
e("oidos-mas").hidden=!_&&y()===100,e("oido-no").hidden=!_}e("oirme").onclick=()=>ie(),e("oido-no").onclick=()=>Xe("nada"),e("voido").value=y(),e("voido").oninput=v=>{a.volOido=Number(v.target.value),o(),S&&s(S,a.volOido/
100,.03)};let P=null,U=null;return{conectar:te,leer:Ee,por:Re,oye:()=>_,sinEco:Pe,alternar:ie,antes:re,cambio:Ve,vigilar:ce,pintar:r,revisar:Fe,abierto:()=>{a.oirme&&!_&&f().fase==="lista"&&ie(!0)},cerrado:()=>{_=!1,Q&&s(
Q,0,.008)},_:()=>{p&&!P&&(P=A.createAnalyser(),P.fftSize=2048,S.connect(P),U=new Float32Array(2048));let v=0;if(P){P.getFloatTimeDomainData(U);for(let de of U)v=Math.max(v,Math.abs(de))}return{si:_,probando:le,bocina:oe,
eco:Oe(),oye:v,medida:Y,sale:ne().n,salidas:O.map(de=>de.n)}}}}function Nr(){let a=new DataView(new ArrayBuffer(160044)),o=(w,s)=>{for(let C=0;C<s.length;C++)a.setUint8(w+C,s.charCodeAt(C))};o(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,8e4*2,!0);for(let w=0;w<8e4;w++)a.setInt16(44+w*2,Math.round(66*Math.sin(2*
Math.PI*20*w/8e3)),!0);return new Blob([a.buffer],{type:"audio/wav"})}function ni(e){let a=null,o=!1,w=null,s=0,C=0,E=0,l=null,m="",c=!1;function f(){a||(a=new Audio(URL.createObjectURL(Nr())),a.loop=!0,a.addEventListener(
"pause",()=>{o&&setTimeout(()=>{o&&a.paused&&a.play().catch(()=>{})},250)})),o=!0,a.play().catch(()=>{}),p()}function A(){o=!1,a&&a.pause(),S(),l=null,c=!1,m="";let Y=navigator.mediaSession;if(Y)try{Y.metadata=null,Y.playbackState=
"none",["play","pause","nexttrack"].forEach(j=>Y.setActionHandler(j,null))}catch{}}function p(){let Y=navigator.mediaSession;if(!Y||!o)return;let j=e.yo(),O=j.cancion?"Suena «"+j.cancion.t+"»":j.mudo?"Micrófono cerrado":
"Tu micrófono está abierto";if(O!==m){m=O;try{Y.metadata=new MediaMetadata({title:j.graba?"Estás grabando":"Estás al aire",artist:O,album:"Avivando el Fuego Radio",artwork:[{src:j.cancion&&j.cancion.art||e.foto}]}),Y.
playbackState="playing",Y.setActionHandler("play",()=>e.mesa().alternar()),Y.setActionHandler("pause",()=>{e.mesa().alternar(),a.play().catch(()=>{})}),Y.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function Q(){
try{let Y=URL.createObjectURL(new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),j=new Worker(Y);j.onmessage=le,w=()=>{j.terminate(),URL.revokeObjectURL(Y)}}catch{let j=setInterval(le,200);
w=()=>clearInterval(j)}}let S=()=>{w&&(w(),w=null)};function _(){l={en:Date.now(),nada:0,sinVoz:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},s=0,E=Date.now(),c=!1,w||Q()}function le(){let Y=Date.now(),j=e.yo();if(!l||!j.
aire){S();return}e.mirar(),p();let O=Math.min(Y-E,2e3);if(E=Y,!j.mudo&&!j.voz&&(l.sinVoz+=O),!(l.cedida||j.parado)){if(l.fondoEn&&j.habla>l.fondoEn&&(l.fondoEn=0,l.fondo="",e.son().pararFondo(5)),j.suena||j.voz){s=0,l.fondoEn&&
!j.voz&&!j.abierto&&e.son().fondo()&&Y-l.fondoEn>(window.AF_RATO||18e4)&&(l.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}l.nada+=O,s=s||Y,Y-s>(e.movil?100:1500)&&Y>C&&oe(Y,j.abierto||j.otra)}}function oe(Y,j){C=Y+4e3,
e.sinPrueba();let O=!j&&l.canciones.length<40&&e.mesa().seguirla();if(O){l.canciones[l.canciones.length-1]!==O.t&&l.canciones.push(O.t),C=Y+1500;return}let y=l;e.son().acompana().then(L=>{l!==y||!L||(l.fondo=L.n,l.fondoEn=
l.fondoEn||Date.now())},()=>{l===y&&!l.cedida&&e.yo().aire&&(l.cedida=!0,e.ceder())})}function ae(){S();let Y=l;if(l=null,!Y)return null;if(Y.cedida){let j=()=>{c=!!e.son().fondo(),e.retomar()};e.son().acompana().then(j,
j)}else c=!!Y.fondo&&!!e.son().fondo();return Y}function R(){c&&(c=!1,e.son().pararFondo(5))}return{sostener:f,soltar:A,rotular:p,sale:_,vuelve:ae,habla:R,_:()=>({puesto:o,suena:!!a&&!a.paused,r:l,sueltaFondo:c,dicho:m})}}var Ya=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Zt=()=>navigator.standalone===!0||!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),Ir=location.
pathname.replace(/(\/dj).*$/,"$1"),Br="Cabina · Avivando el Fuego",oi=`
        <div class="cb-app" id="cb-app" hidden><button class="cb-suave" type="button" id="cb-app-poner">${Ya?"Dejar la Cabina en mi pantalla de inicio":"Poner la Cabina como aplicación"}</button>
        <p class="cb-nota">${Ya?"Un ícono para abrirla de un toque.":"Con su ícono y su propia ventana, como los demás programas."}</p></div>`,mn=(e,a)=>{let o=document.createElement(e);return Object.assign(o,a),document.
head.appendChild(o),o},Vr=e=>new Promise(a=>{let o=new Image;o.onload=()=>a(!0),o.onerror=()=>a(!1),o.src=e,setTimeout(()=>a(!1),4e3)});function ii({$:e,WEB:a,hoja:o,cerrarHoja:w,avisar:s,alAire:C}){let E=()=>{e("app").hidden=
Zt()};async function l(){let S=j=>a+"/icons/cabina/"+j,_=await Vr(S("cabina-192.png")),le=(document.querySelector('link[rel="icon"][sizes="192x192"]')||{}).href;if(_&&(document.querySelectorAll('link[rel~="icon"], link[r\
el="apple-touch-icon"]').forEach(j=>j.remove()),mn("link",{rel:"icon",type:"image/png",href:S("cabina-192.png")}),mn("link",{rel:"apple-touch-icon",href:S("cabina-180.png")})),mn("meta",{name:"apple-mobile-web-app-title",
content:"Cabina"}),Ya||document.querySelector('link[rel="manifest"]'))return;let oe=(j,O,y)=>({src:j,sizes:O+"x"+O,type:"image/png",purpose:y||"any"}),ae=location.origin+Ir,R=(document.querySelector('meta[name="theme-col\
or"]')||{}).content||"#12061f",Y=_?[oe(S("cabina-192.png"),192),oe(S("cabina-512.png"),512),oe(S("cabina-holgada-512.png"),512,"maskable")]:le?[oe(le,192)]:[];Y.length&&mn("link",{rel:"manifest",href:"data:application/ma\
nifest+json,"+encodeURIComponent(JSON.stringify({id:ae,start_url:ae,scope:ae,name:Br,short_name:"Cabina",description:"Para transmitir y grabar programas de la radio.",lang:"es",display:"standalone",background_color:R,theme_color:R,
categories:["music"],launch_handler:{client_mode:"focus-existing"},icons:Y}))})}let m={iphone:["La Cabina en tu iPhone",`<ol class="cb-lista">${/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent)?"<li>Abre esta misma página e\
n <b>Safari</b>.</li>":""}<li>Toca <b>Compartir</b> (si no lo ves, está en los tres puntos) y luego <b>Agregar a inicio</b>.</li><li>Si aparece «Abrir como app web», <b>apágalo</b>. Después toca <b>Agregar</b>.</li></ol>\
<p>Así el ícono la abre en Safari, y ahí tu voz sigue saliendo cuando pasas a otra aplicación.</p>`],edge:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca los tres puntos.</li><li>Ent\
ra en <b>Más herramientas</b> y luego en <b>Aplicaciones</b>.</li><li>Toca la opción que empieza con <b>Instalar</b>.</li></ol>'],chrome:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca\
 los tres puntos.</li><li>Entra en la opción que termina en <b>guardar y compartir</b>.</li><li>Toca la que empieza con <b>Instalar</b>.</li></ol>'],android:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba\
 a la derecha, toca los tres puntos.</li><li>Toca <b>Agregar a la pantalla principal</b> y luego <b>Instalar</b>.</li></ol>'],otro:["La Cabina como aplicación","<p>Este navegador no la deja instalar. Ábrela en Edge o en\
 Chrome y vuelve a tocar aquí.</p>"]};async function c(){let S=window.__afInstallPrompt;if(S&&!Ya){window.__afInstallPrompt=null;try{await S.prompt(),await S.userChoice}catch{}E();return}let _=navigator.userAgent,le=Ya?
"":"<p>Si ya la pusiste, ábrela con su ícono."+(/Android/.test(_)?"":" Si dice «Abrir en…» en vez de «Instalar», es por la aplicación de la radio: quítala, pon la Cabina y vuelve a ponerla.")+"</p>",[oe,ae]=m[Ya?
"iphone":/Android/.test(_)?"android":/Edg\//.test(_)?"edge":/Chrome\//.test(_)?"chrome":"otro"];o(oe,ae+(ae.includes("<ol")?le:""),[["Entendido",w,"fuerte"]])}window.addEventListener("appinstalled",()=>{E(),s("La Cabina \
ya está en tu equipo. Ábrela con su ícono.")});let f=0,A="Ya estás al aire",p=()=>Date.now()-f<15e3,Q=()=>o(A,"<p>La Cabina está abierta y transmitiendo en otra ventana. Vuelve a esa para seguir.</p>",[["Entendido",
w,"fuerte"]]);if(window.BroadcastChannel){let S=new BroadcastChannel("af:cabina"),_=!1;S.onmessage=le=>{if(le.data==="quien")C()&&S.postMessage("yo");else if(le.data==="yo"){let oe=!p();f=Date.now(),oe&&!C()&&Q()}else le.
data==="ya"&&(f=0,!e("hoja").hidden&&e("hoja-t").textContent===A&&w())},S.postMessage("quien"),setInterval(()=>{let le=C();(le||_)&&S.postMessage(le?"yo":"ya"),_=le},3e3)}return e("app-poner").onclick=c,E(),l(),{enOtra:p,
avisarOtra:Q}}var ri={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},$n=["guion","mensajes","reportes"],Gn=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${ri[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,si=()=>Gn("guion","Abriendo tu guion…"),li=()=>Gn("mensajes","Abr\
iendo los mensajes…"),ci=()=>Gn("reportes","Abriendo tus reportes…");function ui(e){let{$:a}=e,o={guion:null,mensajes:null,reportes:null},w=!1,s=!1,C=0,E=0,l=0,m="",c=0,f={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function A(O){let y=o[O];if(y&&!y.fallo)return;let L=a("p-"+O),te=L.querySelector(".cb-marco-dice");y&&y.f.remove();let Ee=document.createElement("iframe"),ne=o[O]={f:Ee,hola:!1,fallo:!1,t:0};Ee.title=ri[O],
Ee.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",Ee.src=e.web+"/cabina/"+O+"?incrustado=cabina",te.hidden=!1,te.firstChild.textContent="Abriendo "+f[O]+"…",te.lastChild.hidden=!0;let J=()=>{ne.hola||
o[O]!==ne||(ne.fallo=!0,te.hidden=!1,te.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+f[O]+".",te.lastChild.hidden=!1)};ne.t=setTimeout(()=>{ne.cargo||J()},15e3),Ee.onload=
()=>{fetch(Ee.src,{mode:"no-cors",credentials:"omit"}).then(()=>{ne.cargo=!0,ne.fallo=!1,te.hidden=!0,O==="mensajes"&&setTimeout(()=>{o[O]===ne&&!ne.hola&&(ne.sinHola=!0,oe())},2500)},()=>{clearTimeout(ne.t),J()})},L.append(
Ee)}function p(O,y){A(O);let L=o[O];L.hola=L.cargo=!1,L.f.src=e.web+"/cabina/"+O+y+"?incrustado=cabina"}let Q=(O,y)=>{let L=o[O];if(L&&(L.hola||y.tipo==="guarda"))try{L.f.contentWindow.postMessage(Object.assign({af:"cabi\
na"},y),e.web)}catch{}};window.addEventListener("message",O=>{if(O.origin!==e.web||!O.data)return;let y=O.data.af,L=o[y];if(!L||O.source!==L.f.contentWindow)return;let te=O.data;if(te.tipo==="hola")L.hola=!0,L.fallo=!1,clearTimeout(
L.t),a("p-"+y).querySelector(".cb-marco-dice").hidden=!0,Q(y,{tipo:"hola"}),Q(y,ae()),Q(y,{tipo:"visible",si:e.seVe(y)}),y==="mensajes"&&oe();else if(y==="mensajes"&&te.tipo==="guardado"){let Ee=S.get(te.id);if(!Ee)return;
S.delete(te.id),clearTimeout(Ee.t),te.ok?Ee.si(te.datos):Ee.no({motivo:te.motivo||"no"})}else y==="reportes"&&te.tipo==="pide"?e.trae(String(te.que||""),te.datos||{}).then(Ee=>Q(y,{tipo:"trae",id:te.id,ok:!0,datos:Ee}),Ee=>Q(
y,{tipo:"trae",id:te.id,ok:!1,motivo:Ee&&Ee.cerrada?"cerrada":Ee&&Ee.motivo||(navigator.onLine===!1?"red":"no")})):y==="guion"&&te.tipo==="voz"?(w=!!te.quiero,w&&Q(y,{tipo:"voz",hablando:s})):y==="guion"&&te.tipo==="pant\
alla"?e.pantalla(!!te.completa):y==="mensajes"&&te.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(te.cuantos)||0))):y==="mensajes"&&te.tipo==="ir"&&te.parte==="guion"&&(A("guion"),e.ver("guion"))}),$n.forEach(
O=>{a("p-"+O).querySelector("[data-otra-vez]").onclick=()=>A(O)});let S=new Map,_=0;function le(O,y,L){return A("mensajes"),new Promise((te,Ee)=>{let ne=++_,J={si:te,no:Ee,que:O,datos:y,ida:!1};S.set(ne,J),oe(),J.t=setTimeout(
()=>{S.delete(ne);let qe=o.mensajes;Ee({motivo:qe&&qe.cargo&&!qe.hola?"sesion":"red"})},L||25e3)})}function oe(){let O=o.mensajes;O&&(O.hola||O.sinHola)&&S.forEach((y,L)=>{y.ida||(y.ida=!0,Q("mensajes",{tipo:"guarda",id:L,
que:y.que,datos:y.datos}))})}let ae=()=>Object.assign({tipo:"estado"},e.yo());function R(){if(!o.guion&&!o.mensajes&&!o.reportes)return;let O=e.yo(),y=[O.alAire,O.desde,O.microfono,O.cancion].join("|"),L=Date.now();if(y===
m&&!(O.cancion&&L-c>5e3))return;m=y,c=L;let te=ae();$n.forEach(Ee=>Q(Ee,te))}function Y(O){if(!w)return;let y=Date.now();O?(C=C||y,E=y):s||(C=0);let L=s;!s&&C&&y-C>=150?s=!0:s&&y-E>=700&&(s=!1,C=0),(s!==L||s&&y-l>1e3)&&(l=
y,Q("guion",{tipo:"voz",hablando:s}))}function j(O){for(let y of $n){let L=O.includes(y),te=a("p-"+y);L&&A(y),te.dataset.si!==String(L)&&(te.dataset.si=String(L),te.setAttribute("aria-hidden",String(!L)),Q(y,{tipo:"visib\
le",si:L}))}}return{abrir:A,irA:p,mostrar:j,estado:R,voz:Y,correo:le,sesion:()=>{let O=o.mensajes;return!!(O&&O.hola)},_:()=>({guion:!!o.guion,mensajes:!!o.mensajes,reportes:!!(o.reportes&&o.reportes.hola),cartas:S.size,
holaG:!!(o.guion&&o.guion.hola),holaM:!!(o.mensajes&&o.mensajes.hola),habla:s,quiereVoz:w})}}function di(){let e=[],a=!1,o=0,w=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(s){e.push(s),w()},cerrar(s){let C=e.lastIndexOf(s);C<0||(e.splice(C,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let E=!1;try{E=history.state&&history.state.af}catch{}E&&(o++,setTimeout(()=>{o=0},700),history.back())},0))},atras(){if(o)return o--,!0;if(!e.length)return a=!1,!1;a=!1;let s=e.pop();return s()===!1&&e.push(s),e.length&&
w(),!0},hay:()=>e.length}}var hn={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},rt=(e,a)=>e==="ogg"?.02:hn[e].cuadro/a;async function Wn(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(mi(a,e))).supported)return a}catch{}return null}var mi=(e,a)=>({codec:hn[e].codec,sampleRate:a,numberOfChannels:2,bitrate:hn[e].
kbps*1e3});function Jn(e,a,o,w){let s=0,C=new AudioEncoder({error:w,output:(E,l)=>{let m=l&&l.decoderConfig&&l.decoderConfig.description,c=new Uint8Array(E.byteLength);E.copyTo(c),o(c,m?new Uint8Array(m.buffer?m.buffer.slice(
m.byteOffset,m.byteOffset+m.byteLength):m.slice(0)):null)}});return C.configure(mi(e,a)),{poner(E){let l=E.length/2,m=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:l,timestamp:Math.round(
s/a*1e6),data:E});s+=l,C.encode(m),m.close()},cola:()=>C.encodeQueueSize,turno:()=>new Promise(E=>{C.addEventListener("dequeue",E,{once:!0}),setTimeout(E,400)}),acabar:()=>C.flush().then(()=>{try{C.close()}catch{}}),cerrar:()=>{
try{C.close()}catch{}}}}function fi(e){let a=Math.tan(Math.PI*1681.974450955533/e),o=.7071752369554196,w=Math.pow(10,3.999843853973347/20),s=Math.pow(w,.4996667741545416),C=1+a/o+a*a,E=[(w+s*a/o+a*a)/C,2*(a*a-w)/C,(w-s*a/
o+a*a)/C,2*(a*a-1)/C,(1-a/o+a*a)/C];a=Math.tan(Math.PI*38.13547087602444/e);let l=.5003270373238773,m=1+a/l+a*a,c=[1,-2,1,2*(a*a-1)/m,(1-a/l+a*a)/m],f=new Float64Array(4);return A=>{let p=E[0]*A+f[0];return f[0]=E[1]*A-E[3]*
p+f[1],f[1]=E[2]*A-E[4]*p,A=p,p=c[0]*A+f[2],f[2]=c[1]*A-c[3]*p+f[3],f[3]=c[2]*A-c[4]*p,p}}function Zn(e,a){let o=fi(a),w=fi(a),s=rt(e,a)*a,C=0,E=0,l=0,m=s,c=0,f={pico:[],fuerza:[],ahora:0,poner(A){let p=A.length/2;for(let Q=0;Q<
p;Q++){let S=A[Q],_=A[p+Q],le=Math.max(S<0?-S:S,_<0?-_:_);le>C&&(C=le);let oe=o(S),ae=w(_);E+=oe*oe+ae*ae,l++,c++,c>=m&&(f.pico.push(Ur(C)),f.fuerza.push(E/l),f.ahora=C,C=E=l=0,m+=s)}}};return f}var Ur=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),Yn=e=>e?(e-255)/3:-90;function Xn(e,a,o=0,w=e.length){let s=Math.max(1,Math.round(.4/a)),C=Math.max(1,Math.round(.1/a)),E=[],l=p=>-.691+10*Math.log10(p||1e-12);if(w-o<s){
let p=0;for(let Q=o;Q<w;Q++)p+=e[Q];return l(p/Math.max(1,w-o))}for(let p=o;p+s<=w;p+=C){let Q=0;for(let S=0;S<s;S++)Q+=e[p+S];E.push(Q/s)}let m=p=>p.reduce((Q,S)=>Q+S,0)/p.length,c=E.filter(p=>l(p)>-70);if(!c.length)return-90;
let f=l(m(c))-10,A=c.filter(p=>l(p)>f);return l(m(A.length?A:c))}function bi(e,a){let o=0;for(let l of e)l>o&&(o=l);if(Yn(o)<-50)return[0,e.length];let w=Math.max(117,o-114),s=l=>e[l]>w&&(e[l+1]>w||e[l-1]>w),C=0,E=e.length-
1;for(;C<E&&!s(C);)C++;for(;E>C&&!s(E);)E--;return[Math.max(0,C-Math.round(.12/a)),Math.min(e.length,E+1+Math.round(.35/a))]}function Hr(e,a){let o=Math.round(e*.005),w=1-Math.exp(-1/(e*.12)),s=new Float32Array(o),C=new Float32Array(
o),E=new Float32Array(o).fill(1),l=new Float32Array(o).fill(1),m=0,c=o,f=1,A=1,p=-1,Q=0;return(S,_,le,oe,ae,R)=>{for(let Y=0;Y<le;Y++){let j=Math.max(Math.abs(S[Y]),Math.abs(_[Y])),O=j>a?a/j:1;if(l[m]=O,O<=A)A=O,p=Q+o;else if(Q>=
p){A=1;for(let L=0;L<o;L++)l[L]<A&&(A=l[L]);p=A<1?Q+1:Q+o}f=A<f?A:f+(A-f)*w,c+=f-E[m],E[m]=f;let y=c/o;oe[R+Y]=s[m]*y,ae[R+Y]=C[m]*y,s[m]=S[Y],C[m]=_[Y],m=(m+1)%o,Q++}}}async function hi({f:e,hz:a,desc:o,tramos:w,gana:s,
cuadros:C,alir:E,sigue:l}){e==="ogg"&&(a=48e3);let m=Math.round(rt(e,a)*a),c=rt(e,a)*1e6,f=Math.round(a*.005),A=Math.round(a*.008),p=Hr(a,.89),Q={datos:[],tam:[],desc:o},S=[],_=0,le=0,oe=[],ae=null,R=0,Y=f,j=0,O=0,y=0;for(let[
J,qe]of w){let Fe=Math.min(J,2);S.push({d:(_+Fe)*m,h:(_+Fe+qe-J)*m}),_+=Fe+qe-J,le+=(qe-J)*m}let L=J=>{ae=ae||J},te=Jn(e,a,(J,qe)=>{Q.tam.push(J.length),oe.push(J),qe&&(Q.desc=qe),e==="m4a"&&oe.length>1500&&(Q.datos.push(
new Blob(oe)),oe=[])},L),Ee=(J,qe,Fe)=>{let Re=new Float32Array(Fe),ia=new Float32Array(Fe);p(J,qe,Fe,Re,ia,0);let Oe=Math.min(Y,Fe),Pe=Math.min(Fe-Oe,le-R);if(Y-=Oe,Pe<=0)return;let Ie=new Float32Array(Pe*2);Ie.set(Re.subarray(
Oe,Oe+Pe)),Ie.set(ia.subarray(Oe,Oe+Pe),Pe),R+=Pe,te.poner(Ie)},ne=new AudioDecoder({error:L,output:J=>{try{let qe=J.numberOfFrames,Fe=Math.round(J.timestamp*a/1e6),Re=new Float32Array(qe),ia=new Float32Array(qe);for(J.copyTo(
Re,{planeIndex:0,format:"f32-planar"}),J.copyTo(ia,{planeIndex:J.numberOfChannels>1?1:0,format:"f32-planar"});j<S.length&&S[j].h<=Fe;)j++;for(let Oe=j;Oe<S.length&&S[Oe].d<Fe+qe;Oe++){let Pe=S[Oe],Ie=Math.max(0,Pe.d-Fe),
ie=Math.min(qe,Pe.h-Fe),De=Pe.h-Pe.d;if(!(ie<=Ie)){for(let Ae=Ie;Ae<ie;Ae++){let la=Fe+Ae-Pe.d,Xe=la<A||De-la<=A?Math.min(1,(la+1)/A,(De-la)/A)*s:s;Re[Ae]*=Xe,ia[Ae]*=Xe}Ee(Re.subarray(Ie,ie),ia.subarray(Ie,ie),ie-Ie)}}}catch(qe){
L(qe)}finally{J.close()}}});ne.configure({codec:hn[e].codec,sampleRate:a,numberOfChannels:2,...o?{description:o}:{}});for(let[J,qe]of w)for await(let Fe of C(J-Math.min(J,2),qe)){if(ae||l&&!l())break;for(ne.decode(new EncodedAudioChunk(
{type:"key",timestamp:Math.round(y*c),duration:Math.round(c),data:Fe})),y++,ne.decodeQueueSize>40&&await new Promise(Re=>{ne.addEventListener("dequeue",Re,{once:!0}),setTimeout(Re,400)});te.cola()>40&&!ae;)await te.turno();
E&&performance.now()-O>120&&(O=performance.now(),E(y/_),await new Promise(Re=>setTimeout(Re)))}if(!ae)try{await ne.flush()}catch(J){L(J)}try{ne.close()}catch{}if(ae||l&&!l())throw te.cerrar(),ae||new Error("parado");for(;R<
le;)Ee(new Float32Array(1024),new Float32Array(1024),1024);if(await te.acabar(),ae)throw ae;return Q.datos=Q.datos.concat(oe),Q}var dt=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),vi=e=>new TextEncoder().encode(e),ut=(...e)=>Uint8Array.
from(e),Nt=(...e)=>{let a=new Uint8Array(e.length*2),o=new DataView(a.buffer);return e.forEach((w,s)=>o.setUint16(s*2,w)),a},Ma=(...e)=>Qn(e),Qn=e=>{let a=new Uint8Array(e.length*4),o=new DataView(a.buffer);for(let w=0;w<
e.length;w++)o.setUint32(w*4,e[w]);return a},St=(...e)=>{let a=new Uint8Array(e.reduce((w,s)=>w+s.length,0)),o=0;for(let w of e)a.set(w,o),o+=w.length;return a},Sa=(e,...a)=>{let o=St(...a);return St(Ma(o.length+8),dt(e),
o)},pi=[65536,0,0,0,65536,0,0,0,1073741824],bn=48;function Kn({hz:e,desc:a,tam:o,partes:w,d:s={}}){let C=o.length,E=C*1024/e,l=Math.round(E*1e3),m=o.reduce((Y,j)=>Y+j,0),c=Math.round(m*8/Math.max(E,.1)),f=(Y,j)=>St(ut(Y,
128,128,128,j.length),j),A=Sa("esds",Ma(0),f(3,St(Nt(1),ut(0),f(4,St(ut(64,21,0,0,0),Ma(Math.round(c*1.3),c),f(5,a))),f(6,ut(2))))),p=Math.ceil(C/bn),Q=C%bn,S=[];p-(Q?1:0)>0&&S.push(1,bn,1),Q&&S.push(p,Q,1);let _=(Y,j)=>j?
Sa(Y,Sa("data",Ma(1,0),vi(j))):ut(),le=Sa("udta",Sa("meta",Ma(0),Sa("hdlr",Ma(0,0),dt("mdirappl"),Ma(0,0),ut(0)),Sa("ilst",_("©nam",s.titulo),_("©ART",s.artista),_("©alb",s.album),_("©day",s.fecha)))),oe=Y=>{let j=new Array(
p),O=Y;for(let y=0,L=0;y<p;y++){j[y]=O;for(let te=0;te<bn&&L<C;te++)O+=o[L++]}return Sa("moov",Sa("mvhd",Ma(0,0,0,1e3,l,65536),Nt(256,0),Ma(0,0,...pi,0,0,0,0,0,0,2)),Sa("trak",Sa("tkhd",Ma(7,0,0,1,0,l,0,0),Nt(0,0,256,0),
Ma(...pi,0,0)),Sa("mdia",Sa("mdhd",Ma(0,0,0,e,C*1024),Nt(21956,0)),Sa("hdlr",Ma(0,0),dt("soun"),Ma(0,0,0),dt("Sonido\0")),Sa("minf",Sa("smhd",Ma(0,0)),Sa("dinf",Sa("dref",Ma(0,1),Sa("url ",Ma(1)))),Sa("stbl",Sa("stsd",Ma(
0,1),Sa("mp4a",ut(0,0,0,0,0,0),Nt(1),Ma(0,0),Nt(2,16,0,0),Ma(e*65536),A)),Sa("stts",Ma(0,1,C,1024)),Sa("stsc",Ma(0,S.length/3,...S)),Sa("stsz",Ma(0,0,C),Qn(o)),Sa("stco",Ma(0,p),Qn(j)))))),le)},ae=Sa("ftyp",dt("M4A "),Ma(
0),dt("M4A mp42isom")),R=ae.length+oe(0).length+8;return new Blob([ae,oe(R),Ma(m+8),dt("mdat"),...w],{type:"audio/mp4"})}var Fr=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let o=a<<24;for(let w=0;w<8;w++)o=o&
2147483648?o<<1^79764919:o<<1;e[a]=o>>>0}return e})();function eo({hz:e,desc:a,cuadros:o,d:w={}}){let s=(Date.now()&2147483647)>>>0,C=[],E=0,l=(_,le,oe)=>{let ae=[];for(let y of oe){let L=y.length;for(;L>=255;)ae.push(255),
L-=255;ae.push(L)}let R=new Uint8Array(27+ae.length+oe.reduce((y,L)=>y+L.length,0)),Y=new DataView(R.buffer);R.set(dt("OggS")),R[5]=_,Y.setUint32(6,le>>>0,!0),Y.setUint32(10,Math.floor(le/4294967296),!0),Y.setUint32(14,s,
!0),Y.setUint32(18,E++,!0),R[26]=ae.length,R.set(ae,27);let j=27+ae.length;for(let y of oe)R.set(y,j),j+=y.length;let O=0;for(let y=0;y<R.length;y++)O=(O<<8^Fr[(O>>>24^R[y])&255])>>>0;Y.setUint32(22,O,!0),C.push(R)},m=_=>ut(
_&255,_>>8&255,_>>16&255,_>>24&255),c=a&&a.length>=19?a[10]|a[11]<<8:312,f=_=>{let le=vi(_);return St(m(le.length),le)},A=[["TITLE",w.titulo],["ARTIST",w.artista],["ALBUM",w.album],["DATE",w.fecha]].filter(_=>_[1]).map(_=>f(
_[0]+"="+_[1]));l(2,0,[St(dt("OpusHead"),ut(1,2,c&255,c>>8),m(e),ut(0,0,0))]),l(0,0,[St(dt("OpusTags"),f("Cabina"),m(A.length),...A)]);let p=[],Q=0,S=0;return o.forEach((_,le)=>{let oe=Math.floor(_.length/255)+1;(Q+oe>250||
p.length>=50)&&(l(0,S*960,p),p=[],Q=0),p.push(_),Q+=oe,S++,le===o.length-1&&l(4,S*960,p)}),new Blob(C,{type:"audio/ogg"})}var $r=3,gi=90,Gr=3*3600,Qr=-14,Wr=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,wi=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,Ei=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,Si='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',Ai=e=>`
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
  </div></div>`;function Jr(){let e={piezas:new Map,trozos:new Map},a=null,o=!1,w=()=>a||(a=new Promise((E,l)=>{let m=indexedDB.open("af-grabaciones",1);m.onerror=()=>l(m.error),m.onblocked=()=>l(new Error("ocupada")),m.
onupgradeneeded=()=>{m.result.createObjectStore("piezas",{keyPath:"id"}),m.result.createObjectStore("trozos",{keyPath:["id","k"]})},m.onsuccess=()=>{let c=m.result;c.onclose=()=>{a=null},c.onversionchange=()=>{c.close(),
a=null},E(c)}}).catch(E=>{throw a=null,E})),s=async(E,l,m)=>{let c=await w();return new Promise((f,A)=>{let p=c.transaction(E,l),Q=m(p);p.oncomplete=()=>f(Q&&Q.result),p.onabort=p.onerror=()=>A(p.error||new Error("no se \
guardó"))})},C=E=>IDBKeyRange.bound([E,0],[E,1e9]);return{sinDisco:()=>o,pieza:E=>(o?Promise.resolve(e.piezas.set(E.id,E)):s(["piezas"],"readwrite",l=>l.objectStore("piezas").put(E))).catch(l=>{throw o=!0,e.piezas.set(E.
id,E),l}),trozo:(E,l)=>o?(e.trozos.set(E.id+":"+E.k,E),Promise.resolve()):s(["piezas","trozos"],"readwrite",m=>(m.objectStore("trozos").put(E),m.objectStore("piezas").put(l))),enMemoria(E){e.trozos.set(E.id+":"+E.k,E)},async piezas(){
let E=[];try{E=await s(["piezas"],"readonly",l=>l.objectStore("piezas").getAll())}catch{}return E.filter(l=>!e.piezas.has(l.id)).concat([...e.piezas.values()])},async trozos(E){let l=[];try{l=await s(["trozos"],"readonly",
c=>c.objectStore("trozos").getAll(C(E)))}catch{}let m=[...e.trozos.values()].filter(c=>c.id===E&&!l.some(f=>f.k===c.k));return l.concat(m).sort((c,f)=>c.k-f.k)},async borrar(E){e.piezas.delete(E),[...e.trozos.keys()].forEach(
l=>{l.indexOf(E+":")===0&&e.trozos.delete(l)});try{await s(["piezas","trozos"],"readwrite",l=>(l.objectStore("trozos").delete(C(E)),l.objectStore("piezas").delete(E)))}catch{}}}}var Yt=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),o=Math.floor(e/60)%60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},Xt=e=>e.reduce((a,[o,w])=>a+w-o,0);function ao(e,a,o){let w=[],s=0;for(let[C,E]of e){let l=Math.max(a-s,0),
m=Math.min(o-s,E-C);m>l&&w.push([C+l,C+m]),s+=E-C}return w}var yi=e=>e.reduce((a,[o,w])=>{let s=a[a.length-1];return w>o&&(s&&s[1]===o?s[1]=w:a.push([o,w])),a},[]);function Ti(e){let{$:a,I:o,O:w,recordar:s}=e,C=Jr(),E=(i,V)=>{
i.textContent!==V&&(i.textContent=V)},l=null,m="vivo",c=null,f=[],A=new WeakSet,p=!1;async function Q(){if(!(p||l)){p=!0;try{await S()}finally{p=!1}}}async function S(){e.faltar("");let i=await _();if(!i)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let V=e.yo();if(!V.flujo&&!V.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?le(i):e.esperarVoz(
()=>le(i))}async function _(){let i=e.motor(),V=await Wn(i.sampleRate);if(V)return{ctx:i,f:V,hz:i.sampleRate};let be=await Wn(48e3);if(!be)return null;try{return c=c||new AudioContext({sampleRate:48e3}),{ctx:c,f:be,hz:48e3,
puente:!0}}catch{return null}}function le(i){let V=3,be=0;e.mesa().cerrar();let h=()=>{clearTimeout(be),e.pronto(!1),e.cerrarHoja()},z=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cu\
enta">3</p><p>Esto <b>no sale al aire</b>. '+(z?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(z?[["Abri\
r mi micrófono",()=>{h(),e.habla(),Q()}]]:[]).concat([["Todavía no",h]]));let B=()=>{if(a("hoja").hidden){e.pronto(!1);return}let K=a("cuenta");K&&(K.textContent=V),V-- >0?be=setTimeout(B,1e3):(h(),oe(i))};B()}async function oe({
ctx:i,f:V,hz:be,puente:h}){let z=new Date;e.faltar(""),e.motor(),h&&i.resume().catch(()=>{});try{if(!A.has(i)){let K=URL.createObjectURL(new Blob([Wr],{type:"text/javascript"}));await i.audioWorklet.addModule(K),URL.revokeObjectURL(
K),A.add(i)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let B=l={p:{id:"g"+z.getTime().toString(36),creada:z.getTime(),late:Date.now(),estado:"graba",
f:V,hz:be,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};B.mide=Zn(V,be),B.cada=Math.round($r/rt(V,be)),R(B),B.nodo=
new AudioWorkletNode(i,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),B.nodo.port.onmessage=K=>{if(K.data==="fin"){B.fin&&B.fin();return}if(!B.
cerrado){B.mide.poner(K.data);try{B.com.poner(K.data)}catch(W){Y(B,W)}}},B.nada=i.createGain(),B.nada.gain.value=0,B.de=h?i.createMediaStreamSource(e.chorro()):e.nodo(),B.de.connect(B.nodo),B.nodo.connect(B.nada),B.nada.
connect(i.destination),e.fase("graba"),B.nodo.port.postMessage(1),e.atras.abrir(ae),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),C.pieza(B.p).catch(()=>j(B)),e.despierta(),e.pintar()}
let ae=()=>(J(),!1),R=i=>{i.com=Jn(i.p.f,i.p.hz,(V,be)=>{be&&!i.p.desc&&(i.p.desc=be),i.tam.push(V.length),i.buf.push(V),i.buf.length>=i.cada&&O(i)},V=>Y(i,V))};function Y(i,V){i.mal||l!==i||(i.mal=String(V&&V.message||V),
L().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function j(i){i.avisado||(i.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigue, \
pero no cierres la página hasta guardarla en la radio."))}function O(i){let V=i.buf.length;if(!V)return i.cola;for(;i.mide.pico.length<i.van+V;)i.mide.pico.push(0),i.mide.fuerza.push(0);let be=i.van,h={id:i.p.id,k:i.k++,
d:be,b:new Blob(i.buf),tam:Uint16Array.from(i.tam.slice(be,be+V)),pico:Uint8Array.from(i.mide.pico.slice(be,be+V)),fuerza:Float32Array.from(i.mide.fuerza.slice(be,be+V))};i.buf=[],i.van+=V,i.p.n=i.van,i.p.late=Date.now(),
i.lista||(i.p.tramos[i.p.tramos.length-1][1]=i.van);let z=Object.assign({},i.p,{tramos:i.p.tramos.map(B=>B.slice())});return i.cola=i.cola.then(()=>C.trozo(h,z)).catch(()=>{C.enMemoria(h),j(i)}),i.cola}let y=()=>{if(!l)return 0;
let i=l.p.tramos,V=l.pausa?0:l.mide.pico.length-i[i.length-1][1];return(Xt(i)+Math.max(0,V))*rt(l.p.f,l.p.hz)};async function L(){let i=l;if(i){if(i.pausa){for(;l===i&&!i.lista;)await new Promise(V=>setTimeout(V,40));return}
i.pausa=!0,i.cancion=!!e.mesa().cancion(),i.cancion&&e.mesa().alternar(),e.pintar(),sa(),await new Promise(V=>{i.fin=V,i.nodo.port.postMessage(0),setTimeout(V,400)}),i.fin=null,i.cerrado=!0;try{await i.com.acabar()}catch{}
i.mide.pico.length=i.mide.fuerza.length=Math.min(i.mide.pico.length,i.tam.length),O(i),i.p.tramos[i.p.tramos.length-1][1]=i.van,i.p.tramos=yi(i.p.tramos),i.p.tramos.length||(i.p.tramos=[[0,0]]),i.quitado=[],await i.cola,
i.lista=!0,sa(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}async function te(){let i=l;if(!i||!i.pausa||!i.lista)return;Pe(),e.faltar("");let V=e.yo();if(!V.mudo&&(!V.flujo||Date.now()-
V.conSenal>1500)&&!await e.abrirMic(!0))return l!==i?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(l!==i)return;let be=i.tam.
length,h=i.mide=Zn(i.p.f,i.p.hz);h.pico=new Array(be).fill(0),h.fuerza=new Array(be).fill(0),R(i),i.p.tramos.push([be,be]),i.pausa=i.lista=i.cerrado=!1,i.mal="",i.quitado=[],e.motor(),i.nodo.port.postMessage(1),i.cancion&&
!e.mesa().cancion()&&e.mesa().alternar(),i.cancion=!1,e.despierta(),e.pintar(),sa()}function Ee(i){let V=l;if(!V||!V.lista)return;Pe();let be=Math.round(i/rt(V.p.f,V.p.hz)),h=V.p.tramos,z=Xt(h);V.quitado.push(h),V.p.tramos=
ao(h,0,Math.max(0,z-be)),V.p.tramos.length||(V.p.tramos=[[0,0]]),C.pieza(Object.assign({},V.p)).catch(()=>{}),sa(),e.pintar()}function ne(){let i=l;!i||!i.quitado.length||(Pe(),i.p.tramos=i.quitado.pop(),C.pieza(Object.assign(
{},i.p)).catch(()=>{}),sa(),e.pintar())}async function J(){let i=l;if(!i||(await L(),l!==i))return;let V=y();if(V>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${Yt(V)}</b>. Ya está guardada en este equipo.</p>`,
[["Seguir grabando",()=>{e.cerrarHoja(),te()}],["Sí, terminar",()=>{e.cerrarHoja(),qe(i)},"fuerte"]]);return}qe(i)}async function qe(i){Pe(),l=null,e.atras.cerrar(ae);try{i.de.disconnect(i.nodo),i.nodo.disconnect(),i.nada.
disconnect()}catch{}i.com.cerrar();let V=Xt(i.p.tramos)*rt(i.p.f,i.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),sa(),V<.5){await C.borrar(i.p.id),e.contarle("No quedó nada grabado.");
return}i.p.estado="lista",i.p.tipo=V<=gi?"jingle":"programa",await C.pieza(i.p).catch(()=>{}),await je(),Qe(i.p)}function Fe(){!l||l.pausa||!e.movil||e.sigueFuera()||(l.sola=!0,L())}function Re(){!l||!l.sola||(l.sola=!1,
e.contarle(l.corto?"Otra aplicación usó el sonido y la grabación quedó en pausa. Lo que dijiste después no se grabó: toca «Seguir grabando».":"La grabación se puso en pausa al salir. No se perdió nada: toca «Segu\
ir grabando».",!0),l.corto=!1)}function ia(){!l||l.pausa||(l.sola=l.corto=document.hidden,L(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo y toca «Seguir grabando»."))}
let Oe=null;function Pe(){let i=Oe;if(i){Oe=null,clearInterval(i.t),i.a.pause();try{i.g.disconnect(),i.l.disconnect()}catch{}URL.revokeObjectURL(i.u),sa()}}function Ie(i,V,be,h,z){Pe();let B=e.motor(),K=new Audio(URL.createObjectURL(
i)),W=B.createGain(),Me=B.createDynamicsCompressor();Me.threshold.value=-2,Me.knee.value=0,Me.ratio.value=20,Me.attack.value=.002,Me.release.value=.1,W.gain.value=Math.pow(10,(h||0)/20),B.createMediaElementSource(K).connect(
W),W.connect(Me),Me.connect(e.casa());let g=Oe={a:K,g:W,l:Me,u:K.src,t:0},t=()=>{Oe===g&&(Pe(),z&&z(null))};return K.onended=K.onerror=t,K.onloadedmetadata=()=>{V>0&&(K.currentTime=V)},g.t=setInterval(()=>{Oe===g&&(K.currentTime>=
be-.02&&K.currentTime>V?t():z&&z(K.currentTime))},40),K.play().catch(t),sa(),g}async function ie(i){let V=await C.trozos(i.id);if(!V.length&&i.n>0&&(await new Promise(k=>setTimeout(k,400)),V=await C.trozos(i.id),!V.length))
throw new Error("no se pudo leer");let be=[],h=[],z=[],B=[];for(let k of V){B.push(be.length);for(let I=0;I<k.tam.length;I++)be.push(k.tam[I]),h.push(k.pico[I]),z.push(k.fuerza[I])}let K=yi(i.tramos.map(([k,I])=>[Math.min(
k,be.length),Math.min(I,be.length)]));!K.length&&be.length&&(K=i.tramos=[[0,be.length]]);let W=k=>[].concat(...K.map(([I,se])=>k.slice(I,se))),Me=-1,g=null,t=null;async function*u(k,I){let se=Math.max(0,B.findIndex((G,F)=>k<
(F+1<B.length?B[F+1]:be.length)));for(let G=k;G<I;G++){for(;se+1<B.length&&G>=B[se+1];)se++;if(Me!==se){g=new Uint8Array(await V[se].b.arrayBuffer()),t=[0];for(let X of V[se].tam)t.push(t[t.length-1]+X);Me=se}let F=G-B[se];
yield g.subarray(t[F],t[F+1])}}function T(k){let I=[];for(let[se,G]of k)V.forEach((F,X)=>{let me=Math.max(se,B[X]),Te=Math.min(G,B[X]+F.tam.length);if(Te<=me)return;let fe=0,ue=0;for(let Ze=0;Ze<Te-B[X];Ze++)Ze<me-B[X]&&
(fe+=F.tam[Ze]),ue+=F.tam[Ze];I.push(F.b.slice(fe,ue))});return I}return{p:i,tam:be,tramos:K,pico:W(h),fuerza:W(z),cuadros:u,partes:T,seg:rt(i.f,i.hz)}}let De=i=>({titulo:i.titulo||Xe(i),artista:i.tipo==="programa"&&w.habla||
"Avivando el Fuego Radio",album:i.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(i.creada-new Date(i.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function Ae(i,V,be){let{f:h,hz:z,desc:B}=i.p;if(h===
"m4a")return Kn({hz:z,desc:B,tam:[].concat(...V.map(([W,Me])=>i.tam.slice(W,Me))),partes:i.partes(V),d:be});let K=[];for(let[W,Me]of V)for await(let g of i.cuadros(W,Me))K.push(g.slice());return eo({hz:z,desc:B,cuadros:K,
d:be})}async function la(i,V,be,h,z){let B=ao(i.tramos,V,be),K=De(i.p),{f:W,hz:Me,desc:g}=i.p;if(Math.abs(h)<1.2)return Ae(i,B,K);let t=await hi({f:W,hz:Me,desc:g,tramos:B,gana:Math.pow(10,h/20),cuadros:i.cuadros,alir:z});
return W==="m4a"?Kn({hz:Me,desc:t.desc||g,tam:t.tam,partes:t.datos,d:K}):eo({hz:Me,desc:t.desc||g,cuadros:t.datos,d:K})}let Xe=i=>{let V=new Date(i.creada),be=V.toLocaleDateString("es-US",{day:"numeric",month:"long"});return i.
tipo==="jingle"?"Jingle del "+be+", "+V.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):w.titulo&&w.titulo.trim()||"Programa del "+be},re=null,Ve=0,$e=0,Ge=0,D=new Map,we=null,_e=0;a(
"ficha").addEventListener("click",i=>{Date.now()-_e<450&&(_e=Date.now(),i.stopPropagation(),i.preventDefault())},!0);async function Qe(i){i.tipo||(i.tipo=Xt(i.tramos)*rt(i.f,i.hz)<=gi?"jingle":"programa");let V;try{V=await ie(
i)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(re=V,we=null,!re.pico.length){re=null,e.contarle("Esa grabación está vacía."),
await C.borrar(i.id),je();return}i.silencio==null&&(i.silencio=!0),i.pareja==null&&(i.pareja=!0),i.mano==null&&(i.mano=!0),Ge=0,i.corte?[Ve,$e]=i.corte:$(),a("f-nombre").value=i.titulo||Xe(i),a("ficha").hidden=!1,_e=Date.
now(),e.tapar(!0),e.atras.abrir(pe),a("f-cuerpo").scrollTop=0,ce(),requestAnimationFrame(Ue),a("f-x").focus({preventScroll:!0})}let $=()=>{[Ve,$e]=re.p.silencio?bi(re.pico,re.seg):[0,re.pico.length]},he=()=>{if(!re.p.pareja)
return 0;let i=Xn(re.fuerza,re.seg,Ve,$e);return i<-60?0:Math.max(-12,Math.min(18,Qr-i))};function pe(){if(!a("ficha").hidden){if(Pe(),re){re.p.titulo=a("f-nombre").value.trim();let i=D.get(re.p.id);(!i||i.mal)&&C.pieza(
re.p).catch(()=>{})}re=null,we=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(pe)}}function ce(){if(!re)return;let i=re.p,V=D.get(i.id),be=($e-Ve)*re.seg;E(a("f-dura")," de "+Yt(be)),E(a("f-va"),Yt(Math.max(0,Ge-Ve)*
re.seg)),a("f-silen").checked=i.silencio,a("f-pareja").checked=i.pareja,a("f-suena").checked=!!i.suena,a("f-mano").checked=!!i.mano,a("f-jingle").hidden=i.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),
a("ficha").querySelectorAll("[data-tipo]").forEach(W=>W.setAttribute("aria-pressed",String(W.dataset.tipo===i.tipo))),a("f-oye").innerHTML=Oe?o.pausa:o.play;let h=re.pico.length;[["f-de",Ve],["f-a",$e]].forEach(([W,Me])=>{
let g=a(W);g.style.left=Me/h*100+"%",g.setAttribute("aria-valuemin",0),g.setAttribute("aria-valuemax",Math.round(h*re.seg)),g.setAttribute("aria-valuenow",Math.round(Me*re.seg)),g.setAttribute("aria-valuetext",Yt(Me*re.seg))}),
a("f-aqui").style.left=Math.max(Ve,Ge)/h*100+"%";let z=!!V&&!V.mal;a("f-cuerpo").dataset.ocupada=String(z);let B=a("f-guarda");B.disabled=z,E(B,z?"Guardando…":V?"Intentar otra vez":"Guardar en la radio");let K=a("f-dic\
e");K.hidden=!V,V&&(E(K,V.t),K.dataset.tono=V.mal?"mal":""),a("f-prog").hidden=!z,z&&(a("f-prog").firstChild.style.transform=`scaleX(${V.n||0})`)}function Ue(){if(!re)return;let i=a("f-pinta"),V=i.clientWidth,be=i.clientHeight,
h=Math.min(window.devicePixelRatio||1,2),z=i.getContext("2d");i.width=V*h,i.height=be*h,z.setTransform(h,0,0,h,0,0);let B=re.pico.length,K=Math.max(1,Math.floor(V/4)),W=B/K;for(let Me=0;Me<K;Me++){let g=0;for(let T=Math.
floor(Me*W);T<Math.max(Math.floor(Me*W)+1,Math.floor((Me+1)*W))&&T<B;T++)re.pico[T]>g&&(g=re.pico[T]);let t=Math.max(2,Math.pow(Math.max(0,(Yn(g)+48)/48),1.3)*(be-8)),u=(Me+.5)*W;z.fillStyle=u>=Ve&&u<=$e?"#ffb347":"rgba(\
251,238,214,.2)",z.fillRect(Me*4+.5,(be-t)/2,3,t)}}let r=()=>{re.p.corte=[Ve,$e],Ge=Math.max(Ve,Math.min($e,Ge)),ce(),Ue()};function P(i,V){let be=Math.max(1,Math.round(.4/re.seg));V=Math.round(Math.max(0,Math.min(re.pico.
length,V))),i==="f-de"?Ve=Math.min(V,$e-be):$e=Math.max(V,Ve+be),Ve=Math.max(0,Ve),Pe(),r()}["f-de","f-a"].forEach(i=>{let V=a(i);V.addEventListener("pointerdown",be=>{if(!re||be.button)return;be.preventDefault(),V.focus(
{preventScroll:!0});try{V.setPointerCapture(be.pointerId)}catch{}let h=a("f-onda").getBoundingClientRect(),z=K=>P(i,(K.clientX-h.left)/h.width*re.pico.length),B=()=>{V.removeEventListener("pointermove",z)};V.addEventListener(
"pointermove",z),V.addEventListener("pointerup",B,{once:!0}),V.addEventListener("pointercancel",B,{once:!0})}),V.addEventListener("keydown",be=>{let h={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[be.key];!re||!h||(be.
preventDefault(),P(i,(i==="f-de"?Ve:$e)+h/re.seg))})}),a("f-onda").addEventListener("click",i=>{if(!re||i.target.closest(".cb-tope"))return;let V=a("f-onda").getBoundingClientRect();Ge=Math.max(Ve,Math.min($e,(i.clientX-
V.left)/V.width*re.pico.length));let be=!!Oe;Pe(),ce(),be&&U()});async function U(){if(!re)return;if(Oe){Pe(),ce();return}let i=re;we||(we=await Ae(i,i.tramos,{})),re===i&&((Ge<Ve||Ge>=$e-2)&&(Ge=Ve),Ie(we,Ge*i.seg,$e*i.
seg,he(),V=>{re===i&&(Ge=V==null?Ve:V/i.seg,ce())}),ce())}a("f-oye").onclick=U,a("f-desde").onclick=()=>re&&P("f-de",Ge),a("f-hasta").onclick=()=>re&&P("f-a",Ge),a("f-silen").onchange=i=>{re.p.silencio=i.target.checked,Pe(),
$(),r(),i.target.checked&&(re.p.corte=null)},a("f-pareja").onchange=i=>{re.p.pareja=i.target.checked,Pe(),ce()},a("f-suena").onchange=i=>{re.p.suena=i.target.checked},a("f-mano").onchange=i=>{re.p.mano=i.target.checked},
a("ficha").querySelectorAll("[data-tipo]").forEach(i=>{i.onclick=()=>{let V=a("f-nombre"),be=Xe(re.p);re.p.tipo=i.dataset.tipo,(!V.value.trim()||V.value===be)&&(V.value=Xe(re.p)),ce()}}),a("f-nombre").oninput=i=>{re&&(re.
p.titulo=i.target.value.trim())},a("f-x").onclick=()=>pe(),window.addEventListener("resize",()=>{re&&Ue()}),a("f-guarda").onclick=()=>{re.p.titulo=a("f-nombre").value.trim()||Xe(re.p),de(re,Ve,$e,he())},a("f-baja").onclick=
async()=>{let i=re,V=he(),be=Ve,h=$e;re.p.titulo=a("f-nombre").value.trim()||Xe(re.p),E(a("f-baja"),"Preparando…");try{let z=await la(i,be,h,V),B=document.createElement("a");B.href=URL.createObjectURL(z),B.download=i.p.
titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+(i.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(B),B.click(),B.remove(),setTimeout(()=>URL.revokeObjectURL(B.href),6e4)}catch{e.contarle("No se pudo preparar el archivo\
. Intenta otra vez.")}E(a("f-baja"),"Descargar")};let v=(i,V)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),re&&re.
p.id===i.id){let be=C;pe(),await be.borrar(i.id)}else await C.borrar(i.id);await je(),V&&V()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>v(re.p),a("f-otra").onclick=()=>v(re.p,()=>{ca("grabar"),Q()});
async function de(i,V,be,h){let z=i.p;if(D.has(z.id)&&!D.get(z.id).mal)return;let B={t:"Preparando el sonido…",n:0,mal:!1};D.set(z.id,B),C.pieza(z).catch(()=>{}),Pe();let K="",W=(Me,g)=>{B.t=Me,B.n=g,re&&re.p.id===z.id&&
ce(),e.programas().pintar()};W(B.t,0);try{B.blob||(B.blob=await la(i,V,be,h,T=>W("Preparando el sonido… "+Math.round(T*100)+" %",T*.3)));let Me=e.programas(),g=(be-V)*i.seg,t=await Me.subir({blob:B.blob,tipo:z.tipo,titulo:z.
titulo,artista:De(z).artista,creada:z.creada,ext:z.f,segundos:g,alir:(T,k)=>W(k||"Subiendo a la radio… "+Math.round(T*100)+" %",.3+T*.7)});e.guardada({creada:z.creada,id:t.id,s:g}),z.tipo==="jingle"&&(z.suena&&await Me.
entreCanciones(t,!0).catch(()=>{K=" Falta ponerlo entre canciones: toca «Suena entre canciones»."}),z.mano&&e.mesa().ponerSep({id:t.id,t:z.titulo,a:"Tuyo",s:Math.round(g),k:""}));let u=re&&re.p.id===z.id;u&&pe(),await C.
borrar(z.id),D.delete(z.id),await je(),Me.guardado(t,z,u&&!e.yo().aire,K)}catch(Me){B.mal=!0,W(Me&&Me.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a\
 salvo aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),Me&&Me.cerrada&&e.programas().
entrar()}}let ve=0;async function je(){let i=await C.piezas(),V=Date.now(),be=!1;for(let h of i)if(h.estado==="graba"&&!(l&&l.p.id===h.id)){if(V-h.late<2e4){clearTimeout(ve),ve=setTimeout(je,21e3);continue}h.estado="list\
a",h.cortada=be=!0,await C.pieza(h).catch(()=>{})}return be&&e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),f=i.filter(h=>h.estado==="lista").sort((h,z)=>z.
creada-h.creada),e.programas().pintar(),sa(),f}function ca(i){m=i,document.getElementById("cb").dataset.para=i,a("para").querySelectorAll("[data-para]").forEach(V=>V.setAttribute("aria-pressed",String(V.dataset.para===i))),
e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(i=>{i.onclick=()=>ca(i.dataset.para)});function sa(){let i=l,V=a("g-pausa");if(V.hidden=!i,a("pausa").hidden=!i||!i.pausa||!i.lista,!i)return;let be=String(
i.pausa);V.dataset.cerrado!==be&&(V.dataset.cerrado=be,V.firstChild.innerHTML=i.pausa?o.punto:o.pausa),E(V.querySelector("b"),i.pausa?"Seguir":"Grabando"),E(V.querySelector("small"),i.pausa?"Llevas "+Yt(Math.floor(y())):
"Toca para pausar"),V.disabled=i.pausa&&!i.lista,a("g-dev").hidden=!i.quitado.length;let h=a("g-oir");h.dataset.va!==String(!!Oe)&&(h.dataset.va=String(!!Oe),h.innerHTML=(Oe?o.pausa:o.play)+(Oe?"Parar":"Oír el final"))}
a("g-pausa").onclick=()=>da(),a("g-dev").onclick=ne,a("pausa").querySelectorAll("[data-quita]").forEach(i=>{i.onclick=()=>Ee(Number(i.dataset.quita))}),a("g-oir").onclick=async()=>{let i=l;if(!i||!i.lista)return;if(Oe){Pe();
return}let V=await ie(i.p),be=V.pico.length,h=Math.max(0,be-Math.round(8/V.seg)),z=await Ae(V,ao(V.tramos,h,be),{});l===i&&i.pausa&&Ie(z,0,1e9,0)},setInterval(()=>{if(l&&!l.pausa&&y()>Gr){let i=l;e.contarle("Llegaste a t\
res horas: la grabación se cerró sola. Está a salvo.",!0),L().then(()=>{l===i&&qe(i)})}l&&l.lista&&Date.now()-l.latio>8e3&&(l.latio=l.p.late=Date.now(),C.pieza(Object.assign({},l.p)).catch(()=>{}))},1e3),je(),sa();let da=()=>l&&
l.pausa?te():L();return{empezar:Q,terminar:J,alternar:da,sale:Fe,vuelve:Re,corte:ia,refrescar:je,dura:y,abrir:i=>{let V=f.find(be=>be.id===i);V&&Qe(V)},borrar:v,para:()=>m,elegir:ca,graba:()=>!!l,enPausa:()=>!!l&&l.pausa,
abierta:()=>!a("ficha").hidden,subiendo:()=>[...D.values()].some(i=>!i.mal),tecla:i=>i.key!=="Escape"||a("ficha").hidden?!1:(pe(),!0),piezas:()=>f.map(i=>({id:i.id,t:i.titulo||Xe(i),creada:i.creada,s:(i.corte?i.corte[1]-
i.corte[0]:Xt(i.tramos))*rt(i.f,i.hz),cortada:!!i.cortada,trabajo:D.get(i.id)||null})),pintar:sa,_:()=>({para:m,va:l&&{f:l.p.f,hz:l.p.hz,n:l.tam.length,pausa:l.pausa,lista:l.lista,tramos:l.p.tramos,mal:l.mal},z:re&&{a:Ve,
b:$e,n:re.pico.length,gana:he(),volumen:Xn(re.fuerza,re.seg,Ve,$e)},piezas:f.length,sinDisco:C.sinDisco()})}}var Mi=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var gn=40,It=48e3,to=24e3,qi={codec:"opus",sampleRate:It,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:gn*1e3}},Ci=null,Li=()=>Ci||(Ci=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(qi),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:It,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),zi=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},xi=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},vn=256;function Di(e,a){let o=e/a;if(o===1)return m=>m;let w=Math.min(1,a/e)*.9,s=Math.ceil(10/w),C=new Float32Array(2*s*(vn+1));for(let m=0;m<=vn;m++)for(let c=0;c<2*s;c++){let f=c-
s+1-m/vn,A=Math.PI*w*f;C[m*2*s+c]=Math.abs(f)<s?w*(A?Math.sin(A)/A:1)*(.5+.5*Math.cos(Math.PI*f/s)):0}let E=new Float32Array(s-1),l=s-1;return m=>{let c=new Float32Array(E.length+m.length);c.set(E),c.set(m,E.length);let f=new Float32Array(
Math.max(0,Math.ceil((c.length-s-l)/o)));for(let Q=0;Q<f.length;Q++){let S=l+Q*o,_=Math.floor(S),le=Math.round((S-_)*vn)*2*s,oe=_-s+1,ae=0;for(let R=0;R<2*s;R++)ae+=c[oe+R]*C[le+R];f[Q]=ae}let A=l+f.length*o,p=Math.floor(
A)-s+1;return E=c.slice(p),l=A-p,f}}var Pi=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),Yr=[-1,-1,-1,-1,2,4,6,8];function _i(e,a){let o=Pi[e.i],w=(o>>3)+(a&4?o:0)+(a&2?o>>1:0)+(a&1?o>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-w:w))),e.i=Math.max(0,Math.min(88,e.i+Yr[a&7]))}function Xr(e,a){let o=new Uint8Array(3+Math.ceil(e.length/2));new DataView(o.buffer).setInt16(0,a.v,!0),o[2]=a.i;for(let w=0;w<e.length;w++){
let s=Pi[a.i],C=Math.max(-32768,Math.min(32767,Math.round(e[w]*32767)))-a.v,E=0;C<0&&(E=8,C=-C),C>=s&&(E|=4,C-=s),C>=s>>1&&(E|=2,C-=s>>1),C>=s>>2&&(E|=1),_i(a,E),o[3+(w>>1)]|=w&1?E<<4:E}return o}function Kr(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},o=new Float32Array((e.length-3)*2);for(let w=0;w<o.length;w++){let s=e[3+(w>>1)];_i(a,w&1?s>>4:s&15),o[w]=a.v/32768}return o}var ki=null,ji=null,Oi=e=>(ji!==
e&&(ji=e,ki=e.audioWorklet.addModule(URL.createObjectURL(new Blob([Mi],{type:"text/javascript"})))),ki);async function Ri(e,a,o){await Oi(e);let w=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),s={v:0,i:0},C=!1,E=!1,l=null,m=!1,c=0,f=null,A=new Float32Array(0),p=()=>{f=Di(e.sampleRate,E&&!m?It:to),A=new Float32Array(0)};return w.port.onmessage=({data:Q})=>{if(!C||!f)return;let S=E&&!m,_=(S?It:to)*gn/1e3,
le=f(Q),oe=new Float32Array(A.length+le.length);oe.set(A),oe.set(le,A.length);let ae=0;for(;ae+_<=oe.length;ae+=_){let R=oe.slice(ae,ae+_);if(!S){o({opus:!1,datos:Xr(R,s)});continue}(!l||l.state!=="configured")&&(l=new AudioEncoder(
{output:j=>{let O=new Uint8Array(j.byteLength);j.copyTo(O),C&&o({opus:!0,datos:O})},error:()=>{m=!0,p()}}),l.configure(qi));let Y=new AudioData({format:"f32-planar",sampleRate:It,numberOfFrames:_,numberOfChannels:1,timestamp:c+=
gn*1e3,data:R});l.encode(Y),Y.close()}A=oe.slice(ae)},a.connect(w),w.connect(e.destination),{pon(Q,S){Q===C&&S===E||(E=S,C=Q,Q&&p(),w.port.postMessage(Q))},quita(){C=!1,w.port.onmessage=null;try{a.disconnect(w)}catch{}w.
disconnect(),l&&l.state!=="closed"&&l.close()}}}async function Ni(e,a){await Oi(e);let o=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),w={},s=null,C=0;o.connect(a);let E=(l,m)=>{let c=(w[m]||
(w[m]=Di(m,e.sampleRate)))(l);o.port.postMessage(c,[c.buffer])};return{llega(l){if(!l.opus)return E(Kr(l.datos),to);typeof AudioDecoder=="function"&&((!s||s.state!=="configured")&&(s=new AudioDecoder({output:m=>{let c=new Float32Array(
m.numberOfFrames),f=m.sampleRate;m.copyTo(c,{planeIndex:0,format:"f32-planar"}),m.close(),E(c,f)},error:()=>{}}),s.configure({codec:"opus",sampleRate:It,numberOfChannels:1})),s.decode(new EncodedAudioChunk({type:"key",timestamp:C+=
gn*1e3,data:l.datos})))},quita(){o.disconnect(),s&&s.state!=="closed"&&s.close()}}}var es={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},as=1500,ts=12e3;function ns(e,a){let o=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!o)return e;let w=o[1],
s=new RegExp("a=fmtp:"+w+" ([^\\r\\n]*)"),C=s.exec(e),E={};(C&&C[1]||"").split(";").forEach(m=>{let[c,f]=m.trim().split("=");c&&(E[c]=f)}),Object.assign(E,a);let l="a=fmtp:"+w+" "+Object.keys(E).map(m=>m+"="+E[m]).join("\
;");return C?e.replace(s,l):e.replace(new RegExp("(a=rtpmap:"+w+" [^\\r\\n]*)"),`$1\r
`+l)}var os={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Ii(e){let a=new Map,o=null,w=null,s=!1,C=0,E=0,l=0,m=!0,c=0,f=!1,A=!1,p=null,Q="",S=0,_=Array.from(crypto.getRandomValues(new Uint8Array(8)),r=>r.toString(
16).padStart(2,"0")).join(""),le=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",oe=r=>{w&&w.readyState===1&&w.send(JSON.stringify(r))},ae=(r,P)=>oe({t:"r",a:r,r:P}),R=()=>[...a.values()].filter(r=>r.dentro);function Y(r){
r&&o&&r.codigo===o.codigo&&w||(o=r,f=!1,j(),r&&O(),e.cambio())}function j(){clearTimeout(l);let r=w;if(w=null,s=!1,r){r.onclose=r.onmessage=null;try{r.close()}catch{}}}async function O(r){if(clearTimeout(l),!o||(c=await Li(),
!o||w))return;let P;try{P=new WebSocket(le())}catch{return y()}w=P,P.binaryType="arraybuffer",E=Date.now(),P.onopen=()=>oe({t:"hola",soy:"cabina",codigo:o.codigo,llave:o.llave,equipo:_,toma:!!r,dentro:R().map(U=>U.id)}),
P.onmessage=({data:U})=>{if(E=Date.now(),w!==P||U===".")return;if(typeof U!="string"){Qe(new Uint8Array(U));return}let v;try{v=JSON.parse(U)}catch{return}L(v)},P.onclose=U=>{w===P&&(w=null,s=!1,!f&&o&&y(U.code===1012?250:
0),e.cambio())}}let y=r=>{clearTimeout(l),l=setTimeout(O,r||Math.min(15e3,500*Math.pow(1.8,C++)))};function L(r){if(r.t==="hola")s=!0,C=0,m=r.pagina,J(!0),Ee="",R().forEach(P=>{P.dicho=""}),e.cambio();else if(r.t==="gent\
e")qe(r.gente);else if(r.t==="salio")Oe(r.id,"se fue");else if(r.t==="pagina")m=r.si;else if(r.t==="r"){let P=a.get(r.de);P&&D(P,r.r||{})}else r.t==="no"&&(r.porque==="hay-otra"||r.porque==="otra"?(f=!0,r.porque==="otra"&&
[...a.keys()].forEach(P=>Oe(P,""))):(o=null,e.vencida()),e.cambio())}let te=null,Ee="",ne=()=>R().length>0||e.yo().fase!=="lista";function J(r){let P=ne();(r||P!==te)&&(te=P,oe({t:"ocupada",si:P}))}function qe(r){let P=new Set(
r.map(U=>U.id));r.forEach(U=>{let v=a.get(U.id),de=!v;v||(v={id:U.id,desde:Date.now(),dentro:!1,aire:!0,vol:100,mic:!0,mano:!1,pantalla:!0,camara:!1,n:U.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,
ms:0},a.set(U.id,v)),Object.assign(v,{n:U.n,nombre:U.nombre,aparato:U.aparato,r:U.r,ausente:0}),U.dentro&&!v.dentro?Re(v):de&&e.llego(v)}),a.forEach(U=>{P.has(U.id)||(U.dentro?U.ausente||(U.ausente=Date.now()):a.delete(U.
id))}),e.cambio()}function Fe(r){let P=a.get(r);if(!(!P||P.dentro)){if(R().length>=4){e.lleno();return}oe({t:"deja",id:r}),Re(P),e.cambio()}}function Re(r){r.dentro=!0,r.sin=Date.now(),e.motor(),Pe(r),J(),e.anota("invita\
do",{id:r.id,n:r.nombre,si:!0}),!r.pc&&(re(r),$())}function ia(r){oe({t:"saca",id:r}),Oe(r,"")}function Oe(r,P){let U=a.get(r);if(U){if(a.delete(r),la(U),U.dentro){e.anota("invitado",{id:U.id,n:U.nombre,si:!1}),e.anota("\
invitado-habla",{id:U.id,n:U.nombre,s:Math.round(U.hablo/1e3)}),U.dentro=!1,P&&e.seFue(U);let v=U.son;v&&(v.suave(v.vol,0,.05),setTimeout(()=>{[v.entra,v.grave,v.pareja,v.vol,v.puerta,v.fuera,v.mezcla,v.limite].forEach(de=>{
try{de.disconnect()}catch{}}),a.forEach(de=>{if(de.son)try{v.vol.disconnect(de.son.mezcla)}catch{}}),_e(U);try{e.nodos().maestro.disconnect(v.fuera)}catch{}try{e.nodos().intimo.disconnect(v.mezcla)}catch{}v.velo&&(v.velo.
srcObject=null)},300))}!R().length&&A&&e.solo(),J(),$(),e.cambio()}}function Pe(r){if(r.son)return;let P=e.nodos(),{ctx:U}=P,v=r.son={entra:P.G(1),grave:U.createBiquadFilter(),pareja:U.createDynamicsCompressor(),vol:P.G(
r.vol/100),puerta:P.G(0),fuera:P.G(1),mezcla:P.G(1),limite:P.limitador(),mide:U.createAnalyser(),porPagina:P.G(1),porDirecto:P.G(1),suave:(de,ve,je=.03)=>de.gain.setTargetAtTime(ve,U.currentTime,je)};v.grave.type="highpa\
ss",v.grave.frequency.value=80,v.pareja.threshold.value=-26,v.pareja.knee.value=14,v.pareja.ratio.value=3,v.pareja.attack.value=.005,v.pareja.release.value=.25,v.mide.fftSize=1024,v.porDirecto.connect(v.entra),v.porPagina.
connect(v.entra),v.entra.connect(v.grave),v.grave.connect(v.pareja),v.pareja.connect(v.vol),v.vol.connect(v.mide),v.vol.connect(v.puerta),v.puerta.connect(P.bus),v.vol.connect(P.casa),P.maestro.connect(v.fuera),v.fuera.connect(
v.mezcla),P.intimo.connect(v.mezcla),v.mezcla.connect(v.limite),a.forEach(de=>{de!==r&&de.son&&de.dentro&&(v.vol.connect(de.son.mezcla),de.son.vol.connect(v.mezcla))}),v.sale=U.createMediaStreamDestination(),v.limite.connect(
v.sale),Ie()}function Ie(){let r=e.nodos(),P=e.yo();r&&(R().forEach(U=>{let v=U.son;v&&(v.suave(v.puerta,U.aire&&!A?1:0,.015),v.suave(v.fuera,A?.3:1,.2))}),r.intimo.gain.setTargetAtTime(A||P.fase==="lista"&&P.mudo?1:0,r.
ctx.currentTime,.015),r.musica.gain.setTargetAtTime(A?.3:1,r.ctx.currentTime,.2))}function ie(r){A!==r&&(A=r,Ie(),e.anota("privado",{si:r}),$(),e.cambio())}function De(r,P){let U=a.get(r);!U||U.aire===P||(U.aire=P,Ie(),e.
anota("invitado-mic",{id:r,n:U.nombre,si:P}),$(),e.cambio())}function Ae(r,P){let U=a.get(r);U&&(U.vol=P,U.son&&U.son.suave(U.son.vol,P/100))}function la(r){let P=r.pc;if(r.pc=null,r.directo=!1,clearTimeout(r.reloj),P){P.
onconnectionstatechange=P.ontrack=P.onicecandidate=null;try{P.close()}catch{}}if(r.src){try{r.src.disconnect()}catch{}r.src=null}r.cuadros=null,Xe(r)}function Xe(r){let P=r.camara&&r.cuadros||null;r.imagen!==P&&(r.imagen=
P,e.cambio())}function re(r){if(la(r),!r.dentro||!s)return;let P=r.intentos=r.intentos%9e3+1,U=r.son,v;try{v=new RTCPeerConnection(es)}catch{return}r.pc=v,r.intento=P,r.espera=[],r.lista=!1,r.naciste=Date.now(),v.onicecandidate=
je=>{je.candidate&&r.pc===v&&ae(r.id,{k:"camino",n:P,c:je.candidate.toJSON()})},v.ontrack=({track:je})=>{let ca=new MediaStream([je]);if(je.kind==="audio"){if(U.velo||(U.velo=new Audio,U.velo.muted=!0),U.velo.srcObject=ca,
U.velo.play().catch(()=>{}),r.src)try{r.src.disconnect()}catch{}r.src=e.nodos().ctx.createMediaStreamSource(ca),r.src.connect(U.porDirecto)}else r.cuadros=ca,Xe(r)},v.onconnectionstatechange=()=>{if(r.pc!==v)return;let je=v.
connectionState;je==="connected"?(clearTimeout(r.reloj),r.falla=0,Ge(r,!0)):je==="disconnected"?(Ge(r,!1),clearTimeout(r.reloj),r.reloj=setTimeout(()=>{r.pc===v&&v.connectionState!=="connected"&&re(r)},2500)):je==="faile\
d"&&(Ge(r,!1),Ve(r))};let de=v.addTransceiver(U.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[U.sale.stream]}),ve=v.addTransceiver("video",{direction:"sendrecv"});r.video=ve.sender,p&&ve.sender.replaceTrack(
p.getVideoTracks()[0]).catch(()=>{}),v.createOffer().then(je=>v.setLocalDescription(je)).then(()=>{r.pc===v&&ae(r.id,{k:"oferta",n:P,sdp:ns(v.localDescription.sdp,os)})}).catch(()=>Ve(r)),$e(de.sender,128e3,"high"),$e(ve.
sender,45e4,"low"),clearTimeout(r.reloj),r.reloj=setTimeout(()=>{r.pc===v&&v.connectionState!=="connected"&&Ve(r)},ts)}function Ve(r){clearTimeout(r.reloj),r.falla=(r.falla||0)+1,r.reloj=setTimeout(()=>{a.get(r.id)===r&&
r.dentro&&!r.directo&&re(r)},Math.min(6e4,1e3*Math.pow(2,r.falla)))}async function $e(r,P,U){try{let v=r.getParameters();(!v.encodings||!v.encodings.length)&&(v.encodings=[{}]),Object.assign(v.encodings[0],{maxBitrate:P,
priority:U,networkPriority:U}),await r.setParameters(v)}catch{}}function Ge(r,P){r.directo!==P&&(r.sin=Date.now()),r.directo=P;let U=r.son;U&&U.suave(U.porPagina,P?0:1,.04),we(r),e.cambio()}function D(r,P){if(P.k==="resp\
uesta"&&r.pc&&P.n===r.intento&&r.pc.signalingState==="have-local-offer"){let U=r.pc;U.setRemoteDescription({type:"answer",sdp:String(P.sdp)}).then(()=>{r.lista=!0,r.espera.splice(0).forEach(v=>U.addIceCandidate(v).catch(
()=>{}))}).catch(()=>Ve(r))}else if(P.k==="camino"&&r.pc&&P.n===r.intento)r.lista?r.pc.addIceCandidate(P.c).catch(()=>{}):r.espera.length<60&&r.espera.push(P.c);else if(P.k==="otra")r.dentro&&Date.now()-(r.naciste||0)>2e3&&
re(r);else if(P.k==="soy")r.mic=P.mic!==!1,r.mano=!!P.mano,r.camara=!!P.camara,Xe(r),r.dicho="";else if(P.k==="mic")r.mic=!!P.si;else if(P.k==="mano")r.mano=!!P.si,r.mano&&e.mano(r);else if(P.k==="camara")r.camara=!!P.si,
Xe(r);else if(P.k==="pantalla")r.pantalla=!!P.si;else return;e.cambio()}function we(r){let P=r.dentro&&!r.directo&&Date.now()-r.sin>as&&s&&m&&r.r>0&&c>0;r.porPagina=P,P&&!r.toma&&(r.toma=1,Ri(e.nodos().ctx,r.son.limite,({
opus:U,datos:v})=>{w&&w.readyState===1&&w.bufferedAmount<12e3&&w.send(zi({opus:U,n:r.n,cuenta:r.cuenta=(r.cuenta||0)+1,datos:v}))}).then(U=>{r.toma=U,we(r)},()=>{r.toma=null})),r.toma&&r.toma.pon&&r.toma.pon(!!P,c===2&&r.
r===2)}function _e(r){r.toma&&r.toma.quita&&r.toma.quita(),r.suelta&&r.suelta.quita&&r.suelta.quita(),r.toma=r.suelta=null}function Qe(r){let P=xi(r);if(!P)return;let U=null;a.forEach(v=>{v.n===P.n&&v.dentro&&(U=v)}),!(!U||
!U.son)&&(U.trozos=(U.trozos||0)+1,U.trozoEn=Date.now(),U.suelta?U.suelta.llega&&U.suelta.llega(P):(U.suelta=1,Ni(e.nodos().ctx,U.son.porPagina).then(v=>{U.suelta=v},()=>{U.suelta=null})))}function $(){if(!s)return;let r=e.
yo(),P=R(),U=r.fase==="aire"||r.fase==="volviendo"?"aire":r.fase==="graba"?"graba":"lista";P.forEach(v=>{let de={k:"estado",r:c,fase:U,pausa:!!r.pausa,pronto:r.pronto||"",corte:r.fase==="volviendo",privado:A&&U!=="lista",
titulo:r.titulo,tu:v.aire&&!A,yo:{nombre:r.habla||"",micro:!!r.flujo&&(!r.mudo||A||U==="lista"),camara:!!p},gente:P.filter(je=>je!==v).map(je=>({id:je.id,nombre:je.nombre,micro:je.mic&&je.aire}))},ve=JSON.stringify(de);ve!==
v.dicho&&(v.dicho=ve,ae(v.id,Object.assign(de,{hace:r.hace})))})}let he=new Float32Array(1024);function pe(){let r=Date.now(),P=!1;if(a.forEach(U=>{if(!U.dentro||!U.son)return;U.son.mide.getFloatTimeDomainData(he);let v=0;
for(let ve of he)v+=ve*ve;U.db=10*Math.log10(v/he.length+1e-10),U.db>-40&&(r-U.habla<500&&(U.hablo+=Math.min(200,r-U.habla)),U.habla=r),r-U.habla<900&&U.aire&&!A&&(P=!0)}),r-S>220&&a.size){S=r;let U=e.yo(),v=R().filter(ve=>r-
ve.habla<350).map(ve=>ve.id);U.nivel>-40&&(!U.mudo||A||U.fase==="lista")&&v.push("yo");let de=v.join();de!==Q&&(Q=de,R().forEach(ve=>ae(ve.id,{k:"hablan",l:v.filter(je=>je!==ve.id)})),e.hablan(v))}return P}setInterval(()=>{
if(w&&w.readyState===1)if(Date.now()-E>24e3)try{w.close()}catch{}else Date.now()-E>9e3&&w.send(".");a.size&&(J(),$(),Ie(),a.forEach(r=>{r.dentro&&(we(r),r.ausente&&!r.directo&&Date.now()-r.ausente>45e3?Oe(r.id,"se cortó"):
!r.pc&&!r.reloj&&s&&re(r),r.directo&&r.pc&&Date.now()-(r.midio||0)>3e3&&(r.midio=Date.now(),ce(r)))}))},500);function ce(r){r.pc.getStats().then(P=>{let U=0,v=0;P.forEach(de=>{if(de.type==="candidate-pair"&&de.nominated&&
de.currentRoundTripTime&&(U=de.currentRoundTripTime/2),de.type==="inbound-rtp"&&de.kind==="audio"&&de.jitterBufferEmittedCount&&(v=de.jitterBufferDelay/de.jitterBufferEmittedCount),de.type==="inbound-rtp"&&de.kind==="aud\
io"){let ve=de.packetsLost||0,je=(de.packetsReceived||0)+ve;r.cuentas&&je>r.cuentas.t&&(r.pierde=(ve-r.cuentas.p)/(je-r.cuentas.t)),r.cuentas={p:ve,t:je}}}),r.ms=Math.round((U+v)*1e3)}).catch(()=>{})}async function Ue(r){
return r?(p=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),p.getVideoTracks()[0].onended=()=>Ue(!1)):(p&&p.getTracks().forEach(P=>P.
stop()),p=null),R().forEach(P=>{P.video&&P.video.replaceTrack(p?p.getVideoTracks()[0]:null).catch(()=>{})}),$(),e.cambio(),!0}return{pon:Y,deja:Fe,saca:ia,aire:De,volumen:Ae,ponPrivado:ie,ponCamara:Ue,medir:pe,traer:()=>{
f=!1,j(),O(!0),e.cambio()},baja:r=>{let P=a.get(r);P&&(P.mano=!1,ae(r,{k:"mano",si:!1}),e.cambio())},recado:(r,P)=>(r?[r]:R().map(U=>U.id)).forEach(U=>ae(U,{k:"recado",x:P})),cambio:()=>{Ie(),$(),J()},cuentas:()=>{R().forEach(
r=>{e.anota("invitado-habla",{id:r.id,n:r.nombre,s:Math.round(r.hablo/1e3)}),r.hablo=0})},empieza:()=>{R().forEach(r=>{r.hablo=0,e.anota("invitado",{id:r.id,n:r.nombre,si:!0}),r.aire||e.anota("invitado-mic",{id:r.id,n:r.
nombre,si:!1})}),A&&e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:R,privado:()=>A,camara:()=>p,invitacion:()=>o,estado:()=>({puesta:s,otra:f,pagina:m,misabe:c}),_:()=>({puesta:s,otra:f,pagina:m,misabe:c,privado:A,
equipo:_,gente:[...a.values()].map(r=>({id:r.id,n:r.n,nombre:r.nombre,r:r.r,dentro:r.dentro,directo:r.directo,porPagina:!!r.porPagina,trozos:r.trozos||0,db:Math.round(r.db),ms:r.ms,aire:r.aire,mic:r.mic,mano:r.mano,imagen:!!r.
imagen,estado:r.pc&&r.pc.connectionState}))})}}var is=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],rs=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],ss=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],yn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,ls=yn('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),cs=yn('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),us=yn('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),ds=yn('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),Vi=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${ds}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${cs}<span>Que te vean</\
span></button></div>
      </section>`,Ui=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${ls}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,Hi=`
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" d\
ata-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`,Fi=e=>`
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
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${ss.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,Bi=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function $i(e){let{$:a,I:o,hoja:w,cerrarHoja:s,tapar:C,atras:E,motor:l}=e,m=(D,we)=>{D.textContent!==we&&(D.textContent=we)},c="",f=!1,
A=null,p=!1,Q=new Set,S=Ii({web:e.web,motor:l,nodos:e.nodos,yo:e.yo,anota:e.anota,solo:()=>Ee(!1),cambio:()=>Ie(),hablan:D=>$e(D),llego:D=>{e.timbre(),!e.yo().flujo&&!S.dentro().length&&l(),Ie()},lleno:()=>e.contarle("Ya\
 hay cuatro invitados. Saca a uno para que entre otro."),seFue:D=>e.contarle(D.nombre+" salió del programa.",!0),mano:D=>{e.timbre(),e.contarle(D.nombre+" pide la palabra.",!0)},vencida:()=>e.contarle("El enlace de tus \
invitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),_="",le=()=>a("habla").value.trim().slice(0,40),oe=D=>(_=le(),_?Object.assign(D,{quien:_}):D),ae=()=>e.correo("invitacion",{ver:!0},6e4).then(D=>{D&&
D.codigo&&S.pon(D)},()=>{});async function R(D){if(!f){f=!0,Y("Preparando tu enlace…");try{S.pon(await e.correo("invitacion",oe(D?{cambiar:!0}:{}),9e3)),f=!1,Y(),D&&e.hizo("invito","Cambió el enlace de los invitados")}catch(we){
f=!1,Y(we&&we.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del ministerio en «Mensajes».":we&&we.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"\
No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",we&&/sesion|no/.test(we.motivo)?"sesion":"red")}}}function Y(D,we){let _e=S.invitacion(),Qe=!!_e&&!D,$=a("invita-e"),he=a("invita-c"),pe=a("invita-o"),
ce=a("invita-n"),Ue=a("invita-w");$.dataset.tono=we?"mal":Qe?"bien":"";let r=D||(Qe?_e.enlace.replace(/^https?:\/\//,""):"");if($.textContent!==r&&($.textContent=r,Qe)){let de=r.indexOf("/")+1;$.textContent=r.slice(0,de),
$.append(document.createElement("wbr"),r.slice(de))}if(he.disabled=!Qe&&!we,Ue.hidden=!Qe,a("invita-b").dataset.uno=String(!Qe),m(he,we==="sesion"?"Ir a «Mensajes»":we?"Intentar otra vez":"Copiar el enlace"),he.dataset.
falla=we||"",pe.hidden=!Qe||!navigator.share,ce.hidden=!Qe,!Qe)return;let P="Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+_e.enlace;Ue.href="https://wa.me/?text\
="+encodeURIComponent(P),Ue.onclick=()=>e.hizo("invito","Mandó el enlace para un invitado"),pe.onclick=()=>navigator.share({text:P}).catch(()=>{});let U=new Date(_e.vence);ce.textContent="Sirve hasta el "+is[U.getDay()]+
" "+U.getDate()+" de "+rs[U.getMonth()]+". ";let v=document.createElement("button");v.type="button",v.className="cb-enlace",v.textContent="Cambiar el enlace",v.onclick=j,ce.append(v)}let j=()=>w("¿Cambiar el enlace?","<\
p>El de ahora deja de servir: quien lo tenga ya no podrá entrar. Los que están contigo se quedan.</p>",[["Dejarlo así",s],["Sí, cambiarlo",()=>{s(),R(!0)},"fuerte"]]);function O(){a("invita").hidden&&(a("invita").hidden=
!1,C(!0),E.abrir(y),Y(),a("invita-x").focus({preventScroll:!0}),S.invitacion()?S.invitacion().vence-Date.now()<864e5&&!S.dentro().length?R(!0):le()&&le()!==_&&e.correo("invitacion",oe({}),2e4).catch(()=>{_=""}):R())}function y(){
a("invita").hidden||(a("invita").hidden=!0,E.cerrar(y),C(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=O,a("invita-x").onclick=y,a("invita-c").onclick=async()=>{let D=a("invita-c"),we=D.dataset.falla;if(we===
"sesion"){y(),e.aMensajes();return}if(we){R();return}let _e=S.invitacion().enlace,Qe=!0;try{await navigator.clipboard.writeText(_e)}catch{let he=document.createElement("textarea");he.value=_e,he.style.cssText="position:f\
ixed;opacity:0",a("invita").append(he),he.select();try{Qe=document.execCommand("copy")}catch{Qe=!1}he.remove()}m(D,Qe?"Copiado":"No se pudo copiar"),Qe&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>m(
D,"Copiar el enlace"),1800)};let L=()=>S.gente().filter(D=>!D.dentro&&!Q.has(D.id));function te(D){l();let we=S.gente().find(Qe=>Qe.id===D);if(!we)return;S.deja(D);let _e=e.yo();_e.flujo?(e.ecoDe(),p?e.contarle(we.nombre+
" ya está contigo.",!0):(p=!0,e.contarle((_e.fase==="aire"||_e.fase==="graba"?we.nombre+" ya está en el programa.":we.nombre+" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):
e.contarle(we.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let D=L()[0];D&&te(D.id)},a("llega-no").onclick=()=>{let D=L()[0];D&&(Q.add(D.id),Ie(),e.contarle(D.nombre+" s\
igue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function Ee(D){if(D!==S.privado())if(D)A=e.yo().mudo,S.ponPrivado(!0),e.silenciar(!0);else{let we=A;A=null,S.ponPrivado(!1),e.silenciar(!!we)}}a("inv-pri\
v").onclick=()=>Ee(!S.privado()),a("secreto-no").onclick=()=>Ee(!1),a("inv-cam").onclick=async()=>{let D=a("inv-cam");D.disabled=!0;try{await S.ponCamara(!S.camara())}catch(we){e.contarle(we&&/NotAllowed|Security/.test(we.
name)?"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}D.disabled=!1,Ie()};function ne(D){c=D,a("uno").hidden=!1,C(!0),E.abrir(J),Re(),a("uno-x").focus(
{preventScroll:!0})}function J(){a("uno").hidden||(c="",a("uno").hidden=!0,E.cerrar(J),C(!1))}let qe=D=>{let we=e.yo(),_e=we.fase==="aire"||we.fase==="volviendo"||we.fase==="graba";return{va:_e,graba:we.fase==="graba",sale:_e&&
D.aire&&!S.privado()}};function Fe(D){let we=qe(D);return!D.directo&&!D.porPagina?"Conectando el sonido…":!D.pantalla&&D.aparato==="telefono"?"Salió de la página un momento":D.mic?D.aire?S.privado()?"Solo lo oyes tú":
we.sale?we.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":we.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono cerrado"}function Re(){if(!c)return;let D=S.gente().find(pe=>pe.id===
c);if(!D||!D.dentro){J();return}m(a("uno-i"),ia(D.nombre)),m(a("uno-t"),D.nombre);let we=D.directo?D.pierde>.06?"Su internet está fallando: puede oírse cortado.":D.ms>350?"Su internet va lento: su voz llega un poco tar\
de.":"La conexión va bien.":D.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";m(a("uno-d"),Fe(D)+". "+we);let _e=a("uno-v");document.activeElement!==_e&&(_e.value=D.vol);let Qe=a("uno-m"),$=D.
aire?"Cerrar su micrófono":"Abrir su micrófono",he=D.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(Qe.dataset.t!==$){Qe.dataset.t=$,Qe.textContent=$;let pe=document.createElement("small");pe.textContent=he,Qe.append(
pe)}Qe.setAttribute("aria-pressed",String(!D.aire))}a("uno-x").onclick=J,a("uno-v").oninput=D=>S.volumen(c,Number(D.target.value)),a("uno-m").onclick=()=>{let D=S.gente().find(we=>we.id===c);D&&S.aire(c,!D.aire),Re()},a(
"uno-a").onclick=D=>{let we=D.target.closest("button");if(!we||we.dataset.si)return;let _e=we.textContent;S.recado(c,_e),we.dataset.si="true",we.textContent="Enviado",setTimeout(()=>{we.textContent=_e,delete we.dataset.si},
1600)},a("uno-s").onclick=()=>{let D=c,we=S.gente().find(_e=>_e.id===D);we&&(J(),w("¿Sacar del programa?","<p></p>",[["Dejarlo",s],["Sí, sacar",()=>{s(),S.saca(D)},"fuerte"]]),a("hoja-c").firstChild.textContent="Se le \
va a cerrar la conversación a "+we.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let ia=D=>(Array.from((D||"").trim())[0]||"·").toUpperCase(),Oe=new Map,Pe=0,Ie=()=>{if(Pe)return;Pe=1;let D=()=>{Pe&&(Pe=
0,Xe())};document.hidden||requestAnimationFrame(D),setTimeout(D,document.hidden?30:250)};function ie(D){let we=document.createElement("li");we.innerHTML=`<button type="button" class="cb-inv-c"><i class="cb-cara" aria-hid\
den="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${us}</em><button type="button" class="cb-redondo cb-inv-m"></button><di\
v hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[_e,Qe,$,he]=we.children,[pe,ce]=he.children;return _e.onclick=()=>{D.dentro&&ne(D.id)},Qe.
onclick=()=>S.baja(D.id),$.onclick=()=>S.aire(D.id,!D.aire),pe.onclick=()=>te(D.id),ce.onclick=()=>S.saca(D.id),{li:we,cuerpo:_e,mano:Qe,mic:$,espera:he,video:_e.children[1],cara:_e.children[0],b:_e.querySelector("b"),s:_e.
querySelector("small")}}let De=window.matchMedia("(min-width: 900px)"),Ae=document.createComment(" invitados ");a("inv").before(Ae);function la(){let D=a("inv"),we=e.cb.querySelector(".cb-cuerpo");De.matches?D.parentNode!==
we&&we.insertBefore(D,we.children[1]||null):D.previousSibling!==Ae&&Ae.after(D),D.querySelectorAll("video").forEach(_e=>{_e.srcObject&&_e.play().catch(()=>{})})}la(),De.addEventListener("change",()=>{la(),Ie()});function Xe(){
let D=S.gente(),we=e.yo(),_e=we.fase==="aire"||we.fase==="volviendo"||we.fase==="graba",Qe=S.dentro(),$=S.estado(),he=S.privado();Q.forEach(v=>{D.some(de=>de.id===v)||Q.delete(v)}),a("inv").hidden=!D.length,e.cb.dataset.
invitados=String(Qe.length),e.cb.dataset.banda=String(!!D.length&&De.matches),e.cb.dataset.imagen=String(Qe.some(v=>v.imagen));let pe=a("inv-l");pe.dataset.n=String(D.length),Oe.forEach((v,de)=>{D.some(ve=>ve.id===de)||(v.
li.remove(),Oe.delete(de))}),D.sort((v,de)=>de.dentro-v.dentro||v.n-de.n).forEach((v,de)=>{let ve=Oe.get(v.id);ve||(ve=ie(v),Oe.set(v.id,ve)),pe.children[de]!==ve.li&&pe.insertBefore(ve.li,pe.children[de]||null),m(ve.b,v.
nombre),m(ve.cara,ia(v.nombre)),m(ve.s,v.dentro?Fe(v):"Quiere entrar"),ve.li.dataset.dentro=String(v.dentro),ve.li.dataset.sale=String(v.dentro&&qe(v).sale),ve.li.dataset.mal=String(v.dentro&&(!v.directo&&!v.porPagina||v.
directo&&v.pierde>.06)),ve.espera.hidden=v.dentro,ve.mic.hidden=!v.dentro,ve.mano.hidden=!v.mano;let je=String(v.aire);ve.mic.dataset.si!==je&&(ve.mic.dataset.si=je,ve.mic.innerHTML=v.aire?o.mic:o.micno),ve.mic.setAttribute(
"aria-label",(v.aire?"Cerrar el micrófono de ":"Abrir el micrófono de ")+v.nombre),ve.cuerpo.setAttribute("aria-label",v.nombre+". "+ve.s.textContent),ve.cuerpo.disabled=!v.dentro;let ca=v.dentro&&v.imagen;ve.li.dataset.
video=String(!!ca),ve.video.hidden=!ca,ve.cara.hidden=!!ca,ve.video.srcObject!==(ca||null)&&(ve.video.srcObject=ca||null,ca&&ve.video.play().catch(()=>{}))});let ce=a("inv-priv");ce.hidden=!_e||!Qe.length||he,a("inv-cam").
hidden=!Qe.length,a("inv-cam").setAttribute("aria-pressed",String(!!S.camara())),m(a("inv-cam").querySelector("span"),S.camara()?"Apagar tu cámara":"Que te vean");let Ue=L(),r=a("llega");r.hidden=!Ue.length||$.otra,Ue.length&&
m(r.firstChild,Ue.length>1?Ue[0].nombre+" y "+(Ue.length-1)+" más quieren entrar":Ue[0].nombre+" quiere entrar"),a("secreto").hidden=!he,he&&m(a("secreto").firstChild,we.fase==="graba"?"Solo entre ustedes: no se graba l\
o que dicen":"Solo entre ustedes: los oyentes no los oyen");let P=a("a-inv-t"),U=S.invitacion();m(P,$.otra?"Te esperan en tu otra Cabina abierta":Qe.length?"Está contigo "+Bi(Qe.map(v=>v.nombre)):U?"Tu enlace está listo\
. Nadie ha llegado todavía":"Hablan juntos, cada uno desde donde esté"),Re(),e.pintar(),$.otra&&!re&&a("invita").hidden&&Ve()}let re=!1;function Ve(){re=!0,!(e.yo().fase!=="lista"||!document.hasFocus())&&w("Tus invitad\
os están en otra pantalla","<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",s],["Traerlos aquí",()=>{s(),re=!1,S.traer()},"fuerte"]])}let $e=D=>{Oe.forEach(
(_e,Qe)=>_e.li.toggleAttribute("data-habla",D.includes(Qe)));let we=S.dentro().filter(_e=>D.includes(_e.id)).map(_e=>_e.nombre);e.hablan(we)},Ge=D=>D.key!=="Escape"?!1:a("uno").hidden?a("invita").hidden?!1:(y(),!0):(J(),
!0);return["uno","invita"].forEach(D=>a(D).addEventListener("click",we=>{we.target===a(D)&&(D==="uno"?J:y)()})),Ie(),{mira:ae,medir:S.medir,cambio:()=>{S.cambio(),Ie()},empieza:()=>{Q.clear(),S.empieza()},cuentas:S.cuentas,
privado:S.privado,secreto:Ee,tecla:Ge,dentro:S.dentro,esperan:L,acompanan:()=>!S.privado()&&S.dentro().some(D=>D.aire&&Date.now()-D.habla<6e3),nombres:()=>Bi(S.dentro().filter(D=>D.aire).map(D=>D.nombre)),abierta:()=>!a(
"invita").hidden||!a("uno").hidden,abrir:O,juntos:S,_:()=>Object.assign(S._(),{invitacion:!!S.invitacion(),esperan:L().length})}}var no={hechos:4e3,oyentes:2e3,minutos:720},Gi=7*864e5;function fs(){let e={programas:new Map,hechos:new Map},a=null,o=()=>a||(a=new Promise((s,C)=>{let E=indexedDB.open("af-diario",1);E.onerror=()=>C(E.error),E.onupgradeneeded=
()=>{["programas","hechos"].forEach(l=>E.result.createObjectStore(l,{keyPath:"clave"}))},E.onsuccess=()=>{let l=E.result;l.onclose=()=>{a=null},l.onversionchange=()=>{l.close(),a=null},s(l)}}).catch(s=>{throw a=null,s})),
w=async(s,C,E)=>{let l=await o();return new Promise((m,c)=>{let f=l.transaction([s],C),A=E(f.objectStore(s));f.oncomplete=()=>m(A&&A.result),f.onabort=f.onerror=()=>c(f.error)})};return{pon:(s,C)=>w(s,"readwrite",E=>E.put(
C)).catch(()=>{e[s].set(C.clave,C)}),quita:(s,C)=>(e[s].delete(C),w(s,"readwrite",E=>E.delete(C)).catch(()=>{})),todos:async s=>{let C=[];try{C=await w(s,"readonly",E=>E.getAll())}catch{}return C.concat([...e[s].values()])}}}
var Qi=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),at=e=>String(e||"").slice(0,160);function Wi(e){let a=fs(),o=null,w=null,s=0,C=0,E=0,l=0,m="",c=!1,f=null,A=()=>Date.
now()-o.empezo;function p(y,L){!o||o.hechos.length>=no.hechos||o.hechos.push(L?[A(),y,L]:[A(),y])}let Q=y=>({clave:y.clave,tipo:y.tipo,titulo:y.titulo,habla:y.habla,empezo:y.empezo,termino:y.termino,hechos:y.hechos,oyentes:y.
oyentes,minutos:Array.from(y.minutos,L=>(L||[0,0,0]).map(te=>Math.min(60,Math.round(te)))),aparato:y.aparato,grabacion:y.grabacion}),S=()=>{o&&(C=Date.now(),o.late=C,a.pon("programas",o))};async function _(y){E=Date.now();
try{return await e.correo("programa",Q(y)),y.enviado=y.termino?y.termino:0,y.falla=0,!0}catch(L){return L&&L.motivo==="no"&&(y.falla=(y.falla||0)+1),!1}}function le(y,L){o={clave:Qi(),tipo:L,titulo:at(y.titulo),habla:at(
y.habla),empezo:y.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},w={mic:!0,cancion:"",fondo:"",efecto:"",titulo:o.titulo+
"|"+o.habla,caida:0,fuera:0,pausa:!1},m="",s=Date.now(),l=E=0,p("sale"),e.empieza(),S()}function oe(){let y=o;if(e.cuentas(),ae(Object.assign(e.mira(),{cancion:null,fondo:null,fase:y.tipo==="vivo"?"aire":"graba",pausa:!1})),
p("termina",m?{porque:at(m)}:null),y.termino=Date.now(),o=null,y.late=y.termino,y.termino-y.empezo<3e3){a.quita("programas",y.clave);return}a.pon("programas",y),f={clave:y.clave,ida:_(y).then(L=>(a.pon("programas",y),L))}}
function ae(y){let L=w,te=Date.now(),Ee=y.flujo&&!y.mudo;Ee!==L.mic&&(L.mic=Ee,p("mic",{si:Ee}));let ne=y.cancion,J=ne?(ne.id||"")+"|"+ne.t:"";if(J!==L.cancion&&(L.cancion&&!J&&p("cancion-fin"),L.cancion=J,ne)){let Re={t:at(
ne.t)};ne.a&&(Re.a=at(ne.a)),ne.id&&!ne.f&&(Re.id=String(ne.id).slice(0,40)),ne.s&&(Re.s=Math.round(ne.s)),p("cancion",Re)}let qe=y.fondo?y.fondo.n:"";qe!==L.fondo&&(L.fondo=qe,qe?p("fondo",{t:at(qe)}):p("fondo-fin")),y.
efecto!==L.efecto&&(L.efecto=y.efecto,p("voz",y.efecto?{t:at(y.efecto)}:{}));let Fe=at(y.titulo)+"|"+at(y.habla);if(Fe!==L.titulo&&(L.titulo=Fe,o.titulo=at(y.titulo),o.habla=at(y.habla),p("titulo",{t:o.titulo,h:o.habla})),
y.fase==="volviendo"&&!L.caida)L.caida=te,L.cedio=y.cedida,p(y.cedida?"cede":"corte");else if(y.fase==="aire"&&L.caida){let Re=Math.round((te-L.caida)/1e3);L.caida=0,L.cedio?p("retoma"):p("vuelve",{s:Re})}y.fuera&&!L.fuera?
(L.fuera=te,p("fuera")):!y.fuera&&L.fuera&&(p("dentro",{s:Math.round((te-L.fuera)/1e3)}),L.fuera=0),y.pausa!==L.pausa&&(L.pausa=y.pausa,p(y.pausa?"pausa":"sigue"))}function R(){let y=Date.now(),L=e.mira(),te=L.fase==="ai\
re"||L.fase==="volviendo";if(!o)if(L.fase==="aire"||L.fase==="graba")le(L,L.fase==="graba"?"grabado":"vivo");else return;if(o.tipo==="vivo"?!te:L.fase!=="graba"){oe();return}ae(L);let Ee=Math.min(3e3,y-s)/1e3,ne=Math.floor(
A()/6e4);if(s=y,ne>=0&&ne<no.minutos&&!L.pausa&&L.fase!=="volviendo"){let qe=o.minutos[ne]||(o.minutos[ne]=[0,0,0]);L.habla1&&(qe[0]+=Ee),L.suena&&(qe[1]+=Ee),L.ellos&&(qe[2]+=Ee)}let J=o.oyentes[o.oyentes.length-1];o.tipo===
"vivo"&&L.oyentes!=null&&y-l>(J&&J[1]!==L.oyentes?3e3:3e4)&&o.oyentes.length<no.oyentes&&(l=y,o.oyentes.push([A(),L.oyentes])),y-C>5e3&&S(),y-E>(E?6e4:4e3)&&A()>4e3&&_(o)}let Y=0;function j(y,L,te){a.pon("hechos",{clave:Qi(),
cuando:Date.now(),que:y,texto:at(L),datos:te||{}}),clearTimeout(Y),Y=setTimeout(O,2500)}async function O(){if(!c){c=!0;try{let y=await a.todos("hechos");for(let L=0;L<y.length;L+=100){let te=y.slice(L,L+100);try{await e.
correo("hechos",{hechos:te})}catch(Ee){if(!Ee||Ee.motivo!=="no"||Date.now()-te[0].cuando<Gi)break}for(let Ee of te)await a.quita("hechos",Ee.clave)}for(let L of await a.todos("programas")){if(o&&L.clave===o.clave)continue;
if(!L.termino){if(Date.now()-L.late<12e4)continue;if(L.termino=L.late,L.hechos.push([L.termino-L.empezo,"termina",{porque:"Se cerró la página"}]),L.termino-L.empezo<3e3){await a.quita("programas",L.clave);continue}await a.
pon("programas",L)}if(L.enviado){Date.now()-L.termino>Gi&&await a.quita("programas",L.clave);continue}if(L.falla>4)continue;let te=await _(L);if(await a.pon("programas",L),!te)break}}finally{c=!1}}}return setTimeout(O,15e3),
setInterval(O,5*6e4),window.addEventListener("online",()=>setTimeout(O,4e3)),window.addEventListener("pagehide",S),{tic:R,anota:p,hizo:j,async reporte(){R();let y=f;return y&&await Promise.race([y.ida,new Promise(L=>setTimeout(
L,7e3))])?y.clave:""},porque:y=>{m=y},clave:()=>o?o.clave:"",async guardada({creada:y,id:L,s:te}){let Ee=(await a.todos("programas")).filter(ne=>ne.tipo==="grabado"&&Math.abs(ne.empezo-y)<2e4).sort((ne,J)=>Math.abs(ne.empezo-
y)-Math.abs(J.empezo-y))[0];Ee&&(Ee.grabacion={id:L,s:Math.round(te)},await _(Ee),await a.pon("programas",Ee))},_:()=>({programa:o&&Q(o),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:O})}}var ps="11_Musica_subida",ms=15,bs=["lun","mar","mié","jue","vie","sáb","dom"],hs=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,oo=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap=\
"round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,wn={salta:oo('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'),sube:oo('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'),ve:oo('<path d="M9 5l7 7\
-7 7"/>')},Zi=e=>`
    <section class="cb-emi" id="cb-p-radio" aria-label="La radio">
      <div id="cb-emi-dice" role="status"></div>
      <div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-va">
        <h2>Suena en la radio<span id="cb-emi-n" hidden></span></h2>
        <p class="cb-emi-s"><b id="cb-emi-t"></b><small id="cb-emi-a"></small></p>
        <i class="cb-progreso" aria-hidden="true"><b id="cb-emi-pr"></b></i><p class="cb-emi-r"><small id="cb-emi-r1"></small><small id="cb-emi-r2"></small></p>
        <p class="cb-nota" id="cb-emi-vivo" hidden></p>
        <div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-salta">${wn.salta}Saltar esta</button><button type="button" class="cb-fuerte" id="cb-emi-pon">${e.lupa}Poner otra</button></div>
      </div>
      <div class="cb-tarjeta cb-emi-viene"><h2>Lo que viene</h2><ul id="cb-emi-cola"></ul><button type="button" class="cb-enlace" id="cb-emi-ya">Ver lo que ya sonó</button></div>
      </div><div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-pro"><h2>Programación</h2><div class="cb-fichas" id="cb-emi-dias" role="group" aria-label="Qué día"></div><ul id="cb-emi-prog"></ul><p class="cb-nota" id="cb-emi-resto"></p></div>
      <div class="cb-tarjeta cb-emi-lis"><h2>Tus listas de música</h2><ul id="cb-emi-l"></ul><div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-nueva">${e.mas}Crear una lista</button><button type="but\
ton" class="cb-suave" id="cb-emi-sube">${wn.sube}Subir música</button></div>
        <button type="button" class="cb-enlace" id="cb-emi-reinicia">¿La radio no suena?</button></div>
      </div>
      <input type="file" id="cb-emi-file" accept="audio/*,.mp3,.m4a,.ogg,.opus,.flac,.wav" multiple hidden>
    </section>`,Yi=e=>`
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
  </div></div>`,Ji=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),io=e=>new Promise(a=>setTimeout(a,e)),ht=e=>e===1?"1 canción":e+" canciones",vs=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let o=Math.floor(Math.random()*(a+1));[e[a],e[o]]=[e[o],e[a]]}return e};function Xi(e){let{$:a,I:o,hoja:w,cerrarHoja:s,tapar:C,atras:E,pide:l,limpiarTitulo:m}=e,c=(d,x)=>{d.textContent!==x&&(d.textContent=x)},f=(d,x,H)=>{
let ee=document.createElement(d);return x&&(ee.className=x),H!=null&&(ee.textContent=H),d==="button"&&(ee.type="button"),ee},A=(d,x,H)=>{let ee=f("button",H||"cb-suave",d);return ee.onclick=x,ee},p="nada",Q=[],S=[],_=null,
le=!1,oe=0,ae=null,R=0,Y=0,j=!1,O=d=>{let x=m(d&&(d.title||d.text)||""),H=m(d&&d.artist||"");return{t:x||H||"Sin nombre",a:x?H:""}},y=d=>Object.assign(O(d.song),{id:(/queue\/(\d+)/.exec(d.links&&d.links.self||"")||[])[1],
va:!!d.sent_to_autodj,s:Number(d.duration)||0,en:Number(d.played_at)||0,de:d.playlist||"",pedida:!!d.is_request}),L=d=>String(d.description||"").startsWith(kt),te=()=>S.filter(d=>!L(d)&&d.source!=="remote_url");async function Ee(d){
if(p==="cargando")return;let x=p;p!=="lista"&&(p="cargando",fa());try{let[H,ee,Ce]=await Promise.all([l("queue"),d||!S.length?l("playlists"):null,l("status").catch(()=>null)]);Q=Ga(H).map(y),ee&&(S=Ga(ee)),le=!!Ce&&Ce.backendRunning===
!1,p="lista",Y=Date.now()}catch(H){p=H.cerrada?"cerrada":x==="lista"?"lista":"error"}fa()}async function ne(d){return _&&!d||(_=Ga(await l("files")).filter(x=>x.id&&x.path).map(x=>{let H=O(x);return{id:x.id,path:x.path,t:H.
t,a:H.a,s:Number(x.length)||0,l:(x.playlists||[]).map(ee=>ee.id),deCarpeta:(x.playlists||[]).filter(ee=>ee.folder).map(ee=>ee.id),q:Ji([x.title,x.artist,x.album].join(" "))}}).sort((x,H)=>x.t.localeCompare(H.t,"es"))),_}
let J=(d,x)=>(Ue()&&!h?P:h?g:Re)(d,x);async function qe(d){if(j)return!1;j=!0;let x=!1;fa();try{let H=await d();x=!0,H&&J(H)}catch(H){H.cerrada?(e.entrar(),J("Entra al panel de la radio y vuelve a intentar.",!0)):J(H.mia?
H.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return j=!1,await Ee(!0),setTimeout(()=>{ue()||Ee()},9e3),x}let Fe=d=>Object.assign(new Error(d),{mia:!0});
function Re(d,x){if(window.innerWidth<900||!e.seVe()){e.contarle(d,!x);return}ae={t:d,mal:x},clearTimeout(R),R=setTimeout(()=>{ae=null,fa()},12e3),fa()}let ia=async d=>{let x=await l("files/batch",{method:"PUT",json:d});
if(x&&x.success===!1)throw new Error((x.errors||[]).join(" "));return x},Oe=()=>{let d=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":d&&d.live&&d.live.is_live?d.live.streamer_name||"otra persona":""},
Pe=()=>{let d=e.np();return d&&d.now_playing?Object.assign(O(d.now_playing.song),{de:d.now_playing.playlist||"",en:d.now_playing.played_at||0,s:d.now_playing.duration||0}):null},Ie=()=>{let d=Q.find(H=>H.va),x=Pe();return d?
"«"+d.t+"»":x&&!Oe()?"«"+x.t+"»":""};function ie(d){return qe(async()=>{let x=Oe();return await ia({do:"queue",files:[d.path]}),e.hizo("cola","Puso «"+d.t+"» para que siguiera en la radio",{t:d.t}),x==="yo"?"«"+d.
t+"» suena cuando termines tu programa.":x?"«"+d.t+"» suena cuando termine el programa en vivo.":"«"+d.t+"» suena después de "+(Ie()||"la que está sonando")+"."})}function De(d){let x=Pe();w("¿Ponerla ya?","<p></\
p>",[["No",s],["Sí, ponerla ya",()=>{s(),qe(async()=>(await ia({do:"immediate",files:[d.path]}),e.hizo("puso","Puso «"+d.t+"» en la radio al momento",{t:d.t}),"«"+d.t+"» entra en unos segundos."))},"fuerte"]]),a("ho\
ja-c").firstChild.textContent=(x?"Se corta «"+x.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+d.t+"»."}function Ae(){let d=Pe();w("¿Saltar esta canción?","<p></p>",[["D\
ejarla",s],["Sí, saltarla",()=>{s(),qe(async()=>(await l("backend/skip",{method:"POST"}),e.hizo("salto",d?"Saltó «"+d.t+"»":"Saltó la canción que sonaba",d?{t:d.t}:{}),"Listo: en unos segundos empieza la que sigue."))},
"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(d?" «"+d.t+"»":"")+" para todos los oyentes y empieza "+(Q[0]?"«"+Q[0].t+"».":"la que sigue.")}let la=d=>qe(async()=>(await l("queue/"+d.id,{method:"DELETE"}),
e.hizo("quito","Quitó «"+d.t+"» de lo que venía en la radio",{t:d.t}),"«"+d.t+"» ya no viene.")),Xe=(d,x)=>qe(async()=>{let H=(await ne()).filter(Be=>Be.l.includes(d.id));if(!H.length)throw Fe("Esa lista todavía no\
 tiene canciones.");let ee=d.order==="sequential"?H.slice().sort((Be,Se)=>Be.path.localeCompare(Se.path)):vs(H),Ce=[],ze=0;if(d.order==="sequential"){let Be=Ga(await l("playlist/"+d.id+"/queue").catch(()=>[])).map(Se=>H.
find(Ye=>Ye.id===(Se.id||Se.media&&Se.media.id))).filter(Boolean);Be.length&&(ee=Be)}for(let Be of ee){if(Ce.length>=ms||ze>=x*60)break;Ce.length&&ze+Be.s>x*60+420||(Ce.push(Be),ze+=Be.s)}await ia({do:"queue",files:Ce.map(
Be=>Be.path).reverse()}),e.hizo("cola","Puso «"+d.name+"» por "+Mt(ze)+" en la radio",{lista:d.name,n:Ce.length});let Ne=Oe();return"«"+d.name+"» suena "+Mt(ze)+" ("+ht(Ce.length)+"), "+(Ne?"cuando termine el program\
a en vivo.":"después de "+(Ie()||"la que está sonando")+".")}),re=d=>Rt(d%100===59?(d+41)%2400:d),Ve=d=>Ot(Math.floor(d/60)%24,d%60),$e=d=>{let x=(d.days||[]).map(Number).sort(),H=x.join("");return(!x.length||x.length===
7?"todos los días":H==="12345"?"de lunes a viernes":H==="67"?"sábados y domingos":Za(x.map(ee=>(x.length>2?bs:it)[ee-1])))+", "+Rt(d.start_time)+" a "+re(d.end_time)},Ge=d=>{let x=d.schedule_items||[],H={once_per_x_songs:"\
cada "+ht(d.play_per_songs||0),once_per_x_minutes:"cada "+d.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[d.type];return[H,x.length?$e(x[0])+(x.length>1?" y "+(x.length-1)+" más":""):H?"":"todo el día"].
filter(Boolean).join(" · ")};function D(d,x){let H=d.filter(Ne=>Ne.is_enabled&&!Ne.is_jingle&&Number(Ne.num_songs)&&/^(default|once_per_hour)$/.test(Ne.type||"default")),ee=[];if(H.some(Ne=>(Ne.type||"default")==="defau\
lt"&&!(Ne.schedule_items||[]).length))return[];H.forEach(Ne=>(Ne.schedule_items||[]).forEach(Be=>{let Se=bt(Be.start_time),Ye=bt(Be.end_time);Et(Be,x)&&ee.push(Ye>Se?[Se,Ye+1]:[Se,1440]),Ye<=Se&&Et(Be,x-1)&&ee.push([0,Ye+
1])}));let Ce=[],ze=0;return ee.sort((Ne,Be)=>Ne[0]-Be[0]).forEach(([Ne,Be])=>{Ne-ze>3&&Ce.push([ze,Ne]),ze=Math.max(ze,Be)}),1440-ze>3&&Ce.push([ze,1440]),Ce}let we=d=>d.some(([x,H])=>H-x>1435)?"en todo el día":Za(d.slice(
0,4).map(([x,H])=>"de "+Ve(x)+" a "+Ve(H)));function _e(d,x,H){let ee=wt(Ba(e.zona()).d),Ce=S.filter(Ne=>Ne!==d||x).map(Ne=>Ne===d?{...d,...x}:Ne),ze=[];for(let Ne=0;Ne<8&&!ze.length;Ne++){let Be=D(S,ee+Ne);ze=D(Ce,ee+Ne).
filter(([Se,Ye])=>!Be.some(([aa,Le])=>aa<=Se&&Le>=Ye))}return ze.length?new Promise(Ne=>{w("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{s(),Ne(H())}],["Dejarla como está",()=>{s(),Ne(!1)},"fuerte"]]),
a("hoja-c").firstChild.textContent=Ja("Con ese cambio no suena nada "+we(ze))}):H()}let Qe=(d,x)=>{let H=()=>qe(async()=>(await l("playlist/"+d.id,{method:"PUT",json:{is_enabled:x}}),e.hizo("lista",(x?"Encendió":"Apagó")+
" la lista «"+d.name+"»",{lista:d.name,si:x}),x?"«"+d.name+"» ya entra en la radio.":"«"+d.name+"» ya no suena."));if(x&&!Number(d.num_songs)){J("Primero agrégale canciones.",!0);return}x?H():_e(d,{is_enabled:!1},
H)},$=d=>{let x=f("button","cb-emi-sw");return x.setAttribute("role","switch"),x.setAttribute("aria-checked",String(!!d.is_enabled)),x.setAttribute("aria-label","«"+d.name+"» encendida"),x.append(f("i")),x.disabled=j,x.
onclick=()=>Qe(d,!d.is_enabled),x},he=0,pe=null,ce=60,Ue=()=>!a("el").hidden,r=()=>S.find(d=>d.id===he);function P(d,x){let H=a("el-dice");c(H,d),H.dataset.tono=x?"mal":"bien"}function U(d){he=d,pe=null,ce=60,P(""),a("el").
hidden=!1,C(!0),E.abrir(v),a("el-c").scrollTop=0,je(),a("el-x").focus({preventScroll:!0}),ne().then(je,()=>{})}function v(){a("el").hidden||(a("el").hidden=!0,he=0,se(),C(!1),E.cerrar(v),fa())}let de=(d,x,H)=>_e(d,{schedule_items:x},
()=>qe(async()=>{let ee={schedule_items:x.map(ze=>({...ze,start_date:ze.start_date||null,end_date:ze.end_date||null,days:(ze.days||[]).map(Number)}))};if(x.length||(ee.backend_options=(d.backend_options||[]).filter(ze=>ze!==
"interrupt")),await l("playlist/"+d.id,{method:"PUT",json:ee}),((await l("playlist/"+d.id)).schedule_items||[]).length!==x.length)throw Fe("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Camb\
ió las horas de «"+d.name+"»: "+(x.length?Za(x.map($e)):"todo el día"),{lista:d.name}),H}));async function ve(d,x,H){let ee=new Map;x.filter(Ce=>!Ce.deCarpeta.includes(d.id)).forEach(Ce=>{let ze=Ce.l.filter(Be=>Be!==
d.id&&!Ce.deCarpeta.includes(Be)).concat(H?[d.id]:[]),Ne=ze.sort().join();ee.has(Ne)||ee.set(Ne,{q:ze,f:[]}),ee.get(Ne).f.push(Ce)});for(let{q:Ce,f:ze}of ee.values())await ia({do:"playlist",files:ze.map(Ne=>Ne.path),playlists:Ce}),
ze.forEach(Ne=>{Ne.l=Ce.concat(Ne.deCarpeta.filter(Be=>!Ce.includes(Be)))})}function je(){let d=r();if(!d||a("el").hidden){!d&&Ue()&&v();return}let x=a("el-c"),H=x.scrollTop,ee=d.schedule_items||[];c(a("el-t"),d.name),x.
textContent="";let Ce=f("p","cb-el-a");Ce.append(f("span","",d.is_enabled?"Encendida: entra en la radio":"Apagada: no suena"),$(d)),x.append(Ce);let ze=f("div","cb-el-s");ze.append(f("h3","","Ponerla ahora por un rato"));
let Ne=f("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([ye,xe])=>{let ke=A(xe,()=>Xe(d,ye));ke.disabled=j||!Number(d.num_songs),Ne.append(ke)}),ze.append(Ne),d.is_jingle||x.append(ze);let Be=f("div","cb-el\
-s");if(Be.append(f("h3","","Cuándo suena")),d.type!=="default")Be.append(f("p","cb-nota",Ja("Suena "+Ge(d))));else{let ye=f("div","cb-tres cb-dos-t");if([["Todo el día",()=>{ee.length?w("¿Que suene todo el día?","<p\
>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",s],["Sí",()=>{s(),pe=null,de(d,[],"Ahora suena todo el día.")},"fuerte"]]):(pe=null,je())},!ee.length&&!pe],["A ciertas horas",()=>{ee.length||(pe=pe||
ca(),je())},!!ee.length||!!pe]].forEach(([xe,ke,ta])=>{let ma=A(xe,ke,"");ma.setAttribute("aria-pressed",String(ta)),ye.append(ma)}),Be.append(ye),ee.length){let xe=f("ul","cb-el-h");ee.forEach((ke,ta)=>{let ma=f("li"),ga=f(
"button","cb-redondo");ga.innerHTML=o.quitar,ga.setAttribute("aria-label","Quitar "+$e(ke)),ga.disabled=j,ga.onclick=()=>{ee.length===1?w("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes a\
pagarla.</p>",[["Dejarla",s],["Que suene todo el día",()=>{s(),de(d,[],"Ahora suena todo el día.")}]]):de(d,ee.filter((Va,qa)=>qa!==ta),"Listo: ya no suena a esa hora.")};let Ea=$e(ke);ma.append(f("span","",Ea.charAt(0).
toUpperCase()+Ea.slice(1)),ga),xe.append(ma)}),Be.append(xe)}pe?Be.append(sa(d,ee)):ee.length&&Be.append(A("Agregar otras horas",()=>{pe=ca(),je()}))}x.append(Be);let Se=_?_.filter(ye=>ye.l.includes(d.id)):null,Ye=f("div",
"cb-el-s");Ye.append(f("h3","","Canciones"+(Se?" ("+Se.length+")":"")));let aa=f("div","cb-dos"),Le=A("",()=>t(d)),na=A("",()=>me(d.id));Le.innerHTML=o.mas+"Agregar",na.innerHTML=wn.sube+"Subir de mi equipo",aa.append(Le,
na),Ye.append(aa);let Ke=f("ul","cb-el-m");Se?Se.length?Se.slice(0,ce).forEach(ye=>{let xe=f("button","cb-redondo");xe.innerHTML=o.quitar,xe.setAttribute("aria-label","Quitar «"+ye.t+"» de la lista"),xe.disabled=j||ye.
deCarpeta.includes(d.id),xe.onclick=()=>qe(async()=>(await ve(d,[ye],!1),e.hizo("quito","Quitó «"+ye.t+"» de la lista «"+d.name+"»",{t:ye.t,lista:d.name}),"«"+ye.t+"» ya no está en esta lista. Sigue guardada en la \
radio.")),Ke.append(T(ye,xe))}):Ke.append(f("li","cb-vacio","Todavía no tiene canciones.")):Ke.append(f("li","cb-vacio","Trayendo sus canciones…")),Ye.append(Ke),Se&&Se.length>ce&&Ye.append(A("Ver más",()=>{ce+=100,je()})),
x.append(Ye);let b=f("p","cb-el-f"),q=A("Cambiar el nombre",()=>i(d),"cb-enlace"),Z=A("Borrar la lista",()=>be(d),"cb-enlace");b.append(q,Z),x.append(b),x.scrollTop=H}let ca=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});
function sa(d,x){let H=f("div","cb-el-n"),ee=f("div","cb-dias");ee.setAttribute("role","group"),ee.setAttribute("aria-label","Qué días"),it.forEach((na,Ke)=>{let b=A(na.slice(0,2).replace(/^./,q=>q.toUpperCase()),()=>{
pe.d=pe.d.includes(Ke+1)?pe.d.filter(q=>q!==Ke+1):pe.d.concat([Ke+1]),b.setAttribute("aria-pressed",String(pe.d.includes(Ke+1))),Le()},"");b.setAttribute("aria-pressed",String(pe.d.includes(Ke+1))),b.setAttribute("aria-l\
abel",na),ee.append(b)});let Ce=f("div","cb-dos"),ze=(na,Ke)=>{let b=f("label","",na),q=f("input");return q.type="time",q.value=pe[Ke],q.oninput=q.onchange=()=>{pe[Ke]=q.value,Le()},b.append(q),b};Ce.append(ze("Empieza",
"de"),ze("Termina","a"));let Ne=na=>{let[Ke,b]=String(na||"").split(":").map(Number);return isNaN(Ke)||isNaN(b)?null:Ke*100+b},Be=()=>({start_time:Ne(pe.de),end_time:Ne(pe.a),start_date:null,end_date:null,days:pe.d.length===
7?[]:pe.d.slice().sort()}),Se=f("p","cb-frase"),Ye=f("div","cb-dos"),aa=A("Guardar",()=>{let na=Be();de(d,x.concat([na]),Ja("Listo: suena "+$e(na))).then(Ke=>{Ke&&(pe=null,je())})},"cb-fuerte"),Le=()=>{let na=Be(),Ke=pe.
d.length?na.start_time==null||na.end_time==null?"Elige las dos horas.":na.start_time===na.end_time?"Empieza y termina a la misma hora.":"":"Elige al menos un día.";c(Se,Ke||Ja("Suena "+$e(na)+(na.end_time<na.start_time?
" del día siguiente":""))+" Si a esa hora ya suena otra, se turnan."),Se.dataset.tono=Ke?"ojo":"",aa.disabled=j||!!Ke};return Ye.append(A("Cancelar",()=>{pe=null,je()}),aa),H.append(ee,Ce,Se,Ye),Le(),H}function da(d,x,H){
w(d,'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',[["Cancelar",s],["Guardar",()=>{let Ce=a("nuevo").value.trim();Ce&&(s(),H(Ce))},"fuerte"]]);let ee=a("nuevo");ee.value=x,ee.focus(
{preventScroll:!0})}let i=d=>da("Cambiar el nombre",d.name,x=>qe(async()=>(await l("playlist/"+d.id,{method:"PUT",json:{name:x}}),e.hizo("lista","La lista «"+d.name+"» ahora se llama «"+x+"»",{lista:x}),"Ahora se lla\
ma «"+x+"»."))),V=()=>da("Crear una lista","",d=>qe(async()=>{let x=await l("playlists",{method:"POST",json:{name:d,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,
include_in_on_demand:!1,avoid_duplicates:!0,backend_options:[],schedule_items:[]}});e.hizo("lista","Creó la lista «"+d+"»",{lista:d}),await Ee(!0);let H=S.find(ee=>x&&ee.id===x.id)||S.filter(ee=>ee.name===d).pop();return H&&
U(H.id),"«"+d+"» está creada y apagada. Agrégale canciones y enciéndela."})),be=d=>{w("¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, bor\
rarla",()=>{s(),_e(d,null,()=>qe(async()=>(await l("playlist/"+d.id,{method:"DELETE"}),e.hizo("borro","Borró la lista «"+d.name+"»",{lista:d.name}),_=null,v(),"La lista «"+d.name+"» se borró.")))}],["No borrarla",s,
"fuerte"]]),a("hoja-c").firstChild.textContent="Se borra «"+d.name+"»"+(Number(d.num_songs)?", con "+ht(Number(d.num_songs)):"")+" y sus horas."},h=!1,z=0,B="",K=0,W=new Set,Me=80;function g(d,x){let H=a("eb-dice");c(H,
d),H.dataset.tono=x?"mal":"bien"}function t(d){h=!0,z=d?d.id:0,B="",K=0,W.clear(),Me=80,a("eb-q").value="",c(a("eb-t"),d?"Agregar a «"+d.name+"»":"Poner otra"),g(""),a("eb").hidden=!1,C(!0),E.abrir(u),k(),a("eb-l").scrollTop=
0,(e.movil?a("eb-x"):a("eb-q")).focus({preventScroll:!0}),ne(!d).then(k,x=>{x.cerrada?(u(),e.entrar()):g("No se pudieron traer las canciones. Revisa el internet.",!0)})}function u(){a("eb").hidden||(a("eb").hidden=!0,h=!1,
se(),C(!1),E.cerrar(u))}function T(d,...x){let H=f("li"),ee=f("button","cb-redondo cb-oir"),Ce=I&&I.id===d.id,ze=f("span","cb-emi-c");return ee.innerHTML=Ce?o.pausa:o.play,Ce&&ee.classList.add("on"),ee.setAttribute("aria\
-label",(Ce?"Parar «":"Oír solo tú «")+d.t+"»"),ee.onclick=()=>G(d),ze.append(f("b","",d.t),f("small","",[d.a,Pt(d.s)].filter(Boolean).join(" · "))),H.append(ee,ze,...x),H}function k(){if(!h)return;let d=a("eb-l"),
x=a("eb-g"),H=d.scrollTop;if(x.textContent=d.textContent="",!_){d.append(f("li","cb-vacio","Trayendo las canciones de la radio…"));return}let ee=S.find(Se=>Se.id===z),Ce=Se=>_.filter(Ye=>Ye.l.includes(Se)).length;[["",
"Todas",_.length]].concat(te().filter(Se=>Se.id!==z).map(Se=>[Se.id,Se.name,Ce(Se.id)]).filter(Se=>Se[2])).forEach(([Se,Ye,aa])=>{let Le=A(Ye+" "+aa,()=>{B=Se,Me=80,d.scrollTop=0,k()},"");Le.setAttribute("aria-pressed",String(
B===Se)),x.append(Le)});let ze=Ji(a("eb-q").value).split(/\s+/).filter(Boolean),Ne=_.filter(Se=>(!B||Se.l.includes(B))&&ze.every(Ye=>Se.q.includes(Ye)));if(Ne.slice(0,Me).forEach(Se=>{if(ee){let Ke=Se.l.includes(ee.id),b=W.
has(Se.id),q=f("button","cb-redondo cb-emi-mar");q.innerHTML=Ke||b?o.bien:o.mas,q.disabled=Ke,q.setAttribute("aria-pressed",String(Ke||b)),q.setAttribute("aria-label",Ke?"Ya está en la lista":(b?"Quitar":"Agregar")+" «"+
Se.t+"»"),q.onclick=()=>{b?W.delete(Se.id):W.add(Se.id),k()},d.append(T(Se,q));return}let Ye=K===Se.id,aa=T(Se),Le=aa.children[1],na=A("",()=>{K=Ye?0:Se.id,k()},"cb-emi-c");if(na.append(...Le.childNodes),na.setAttribute(
"aria-expanded",String(Ye)),Le.replaceWith(na),d.append(aa),Ye){let Ke=f("div","cb-emi-o"),b=A("Que siga",()=>ie(Se),"cb-fuerte"),q=A("Ponerla ya",()=>De(Se));b.disabled=q.disabled=j,Ke.append(b),Oe()||Ke.append(q),aa.append(
Ke),aa.dataset.elegida="true"}}),Ne.length>Me){let Se=f("li");Se.append(A("Ver más",()=>{Me+=100,k()})),d.append(Se)}Ne.length||d.append(f("li","cb-vacio","No hay ninguna con ese nombre.")),d.scrollTop=H;let Be=W.size;c(
a("eb-ok"),ee&&Be?"Agregar "+Be:"Listo"),ee?g(Be?"":"Toca el + de las que quieras."):a("eb-dice").textContent||g("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{Me=80,a("eb-l").scrollTop=0,k()},a("eb-x").onclick=
u,a("eb-ok").onclick=()=>{let d=S.find(H=>H.id===z),x=[...W].map(H=>_.find(ee=>ee.id===H)).filter(Boolean);u(),d&&x.length&&qe(async()=>(await ve(d,x,!0),e.hizo("lista","Agregó "+ht(x.length)+" a la lista «"+d.name+"»",
{lista:d.name,n:x.length}),x.length===1?"«"+x[0].t+"» ya está en la lista.":"Se agregaron "+ht(x.length)+"."))};let I=null;function se(){let d=I;if(d){I=null,d.a.pause();try{d.g.disconnect()}catch{}d.a.removeAttribute(
"src"),k(),je()}}function G(d){let x=I&&I.id===d.id;if(se(),x)return;let H=e.motor(),ee=new Audio,Ce=H.createGain();H.createMediaElementSource(ee).connect(Ce),Ce.connect(e.casa()),ee.src="/api/station/"+e.CFG.shortcode+"\
/file/"+d.id+"/play",ee.onended=ee.onerror=()=>{I&&I.a===ee&&se()},I={id:d.id,a:ee,g:Ce},ee.play().catch(()=>{}),k(),je()}let F=0;function X(d,x){let H=new Map;return d&&x.filter(ee=>ee.l.includes(d.id)).forEach(ee=>{let Ce=ee.
path.split("/").slice(0,-1).join("/");Ce&&H.set(Ce,(H.get(Ce)||0)+1)}),[...H].sort((ee,Ce)=>Ce[1]-ee[1]).map(ee=>ee[0])[0]||ps}function me(d){F=d||0,a("emi-file").value="",a("emi-file").click()}let Te=()=>{let d=te().filter(
ee=>!ee.is_jingle);w("Subir música",'<p>Elige a qué lista va. Puedes subir varias a la vez.</p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",s],["Elegir las canciones",()=>{let ee=Number(a("aqui").value)||
0;s(),me(ee)},"fuerte"]]);let x=a("aqui");d.forEach(ee=>{let Ce=f("option","",ee.name);Ce.value=ee.id,x.append(Ce)});let H=f("option","","Ninguna por ahora");H.value=0,x.append(H)};a("emi-file").onchange=()=>{let d=[...a(
"emi-file").files],x=d.filter(ee=>(/^audio\//.test(ee.type)||hs.test(ee.name))&&ee.size<314572800),H=S.find(ee=>ee.id===F);if(d.length){if(!x.length){J("Eso no es música que la radio pueda tocar. Prueba con un MP3.",!0);
return}qe(async()=>{let ee=X(H,await ne()),Ce=Object.assign([],{nombres:new Set}),ze=[];for(let[Be,Se]of x.entries()){let Ye=x.length>1?" ("+(Be+1)+" de "+x.length+")":"",aa=Se.name.lastIndexOf("."),Le=Se.name.slice(0,aa).
normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",na=Se.name.slice(aa).toLowerCase(),Ke="Subiendo «"+Le.slice(0,60)+"»"+Ye,b=Qt(Le)+na;for(let q=2;_.some(Z=>Z.path===ee+"/"+b)||Ce.nombres.has(b);q++)
b=Qt(Le)+"-"+q+na;Ce.nombres.add(b),J(Ke+"…");try{await e.enviar(Se,ee,b,(xe,ke)=>J(ke||Ke+"… "+Math.round(xe*100)+" %"));let q=null;for(let xe=0;xe<6&&!q;xe++)xe&&await io(700*xe),q=await e.buscar(ee,b);if(!q)throw new Error(
"no aparece");let Z=String(q.media.title||""),ye=Le.split(/\s+[-–]\s+/);(!Z||Qt(Z.replace(/\.\w{2,5}$/,""))===b.slice(0,-na.length))&&await l("file/"+q.media.id,{method:"PUT",json:ye.length>1?{title:ye.slice(1).join(" \
- "),artist:ye[0]}:{title:Le}}).catch(()=>{}),Ce.push(q.media.id)}catch(q){if(q.cerrada)throw q;ze.push(Se.name)}}if(!Ce.length)throw Fe("No se pudo subir. Revisa el internet e intenta otra vez.");let Ne=(await ne(!0)).filter(
Be=>Ce.includes(Be.id));return H&&await ve(H,Ne,!0),e.mesa().refrescar(),e.hizo("subio","Subió "+ht(Ce.length)+(H?" a la lista «"+H.name+"»":""),{n:Ce.length,lista:H?H.name:""}),(Ce.length===1?"«"+(Ne[0]?Ne[0].t:"La \
canción")+"» ya está en la radio":"Ya están en la radio "+ht(Ce.length))+(H?", en «"+H.name+"».":".")+(ze.length?" No se pudo con "+ht(ze.length)+".":"")})}};function fe(){if(e.yo().fase!=="lista"){w("Estás al aire",
"<p>Para reiniciar la radio, termina primero tu programa.</p>",[["Entendido",s,"fuerte"]]);return}let d=Oe();w("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 20 segun\
dos y vuelve sola con su programación.</p>"+(d?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",s],["Sí, reiniciarla",()=>{s(),qe(async()=>{Re("Reiniciando la rad\
io…"),await l("restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await io(4e3);for(let x=0;x<12;x++){let H=await l("status").catch(()=>null);if(H&&H.backendRunning&&H.frontendRunning)return"La radio ya \
volvió. Dale unos segundos y debe sonar.";await io(2500)}throw Fe("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let ue=()=>!a("el").hidden||!a("eb").hidden,Ze=d=>{let x=Ba(e.zona(),new Date(
d*1e3));return Ot(Math.floor(x.m/60),x.m%60)};function ra(){let d=Pe(),x=Oe(),H=Date.now()/1e3;c(a("emi-t"),x==="yo"?"Tú, en vivo":d?d.t:"Mirando qué suena…"),c(a("emi-a"),x==="yo"?"La programación espera a que termi\
nes":d?[d.a,x?"en vivo":d.de?"de «"+d.de+"»":""].filter(Boolean).join(" · "):"");let ee=d&&!x?d.s:0,Ce=ee?Math.max(0,Math.min(ee,H-d.en)):0,ze=a("emi-pr");ze.parentNode.hidden=!ee,ze.style.transform=`scaleX(${ee?Ce/ee:
0})`,c(a("emi-r1"),ee?Pt(Ce):""),c(a("emi-r2"),ee?Pt(ee):""),a("emi-r1").parentNode.hidden=!ee;let Ne=a("emi-vivo");Ne.hidden=!x,x&&c(Ne,x==="yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu program\
a, usa «Música».":"Está transmitiendo "+x+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!x;let Be=e.np()&&e.np().listeners&&e.np().listeners.current||0;a("emi-n").hidden=!Be,c(a("emi-n"),Be===
1?"1 oyente":Be+" oyentes"),a("emi-salta").disabled=a("emi-pon").disabled=j||p!=="lista"}function fa(){let d=a("emi-dice"),x=a("p-radio");if(x.dataset.e=p==="cargando"&&S.length?"lista":p,d.textContent="",p==="cerrada"){
d.append(f("p","cb-aviso","Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí."));let H=f("a","cb-fuerte","Entrar al panel");H.href="/login",H.target="_blank",H.rel="noopener",d.append(H,A(
"Ya entré",()=>{p="nada",Ee(!0)}))}else if(p==="error")d.append(f("p","cb-aviso","No se pudo hablar con la radio. Revisa el internet."),A("Intentar otra vez",()=>{p="nada",Ee(!0)}));else if(p==="cargando"&&!S.length)d.append(
f("p","cb-aviso","Mirando cómo está la radio…"));else if(ae){let H=f("p","cb-aviso",ae.t);H.dataset.tono=ae.mal?"mal":"bien",d.append(H)}else if(le){let H=f("p","cb-aviso","La radio está apagada: no suena.");H.dataset.
tono="mal",d.append(H,A("Encenderla",fe,"cb-fuerte"))}ra(),(p==="lista"||S.length)&&(wa(),ya(),ja()),je(),k()}function wa(){let d=a("emi-cola");if(d.textContent="",!Q.length){d.append(f("li","cb-vacio","La radio está eli\
giendo lo que sigue."));return}let x=Oe();Q.forEach(H=>{let ee=f("li"),Ce=f("span","cb-emi-c");if(Ce.append(f("b","",H.t),f("small","",[H.a,H.de?"«"+H.de+"»":H.pedida?"la pidió un oyente":"la pusiste tú"].filter(Boolean).
join(" · "))),ee.append(f("time","",H.va?"Enseguida":H.en&&!x?Ze(H.en):"Después"),Ce),!H.va&&H.id){let ze=f("button","cb-redondo");ze.innerHTML=o.quitar,ze.disabled=j,ze.setAttribute("aria-label","Quitar «"+H.t+"»"),
ze.onclick=()=>la(H),ee.append(ze)}d.append(ee)})}function ya(){let d=Ba(e.zona()),x=a("emi-dias"),H=a("emi-prog");if(x.dataset.de!==d.d+oe){x.dataset.de=d.d+oe,x.textContent="";for(let Le=0;Le<7;Le++){let na=ct(d.d,Le),
Ke=A(Le===0?"Hoy":Le===1?"Mañana":it[Ct(na)-1].replace(/^./,b=>b.toUpperCase()),()=>{oe=Le,ya()},"");Ke.setAttribute("aria-pressed",String(Le===oe)),x.append(Ke)}}let ee=wt(d.d)+oe,Ce=[];S.filter(Le=>Le.is_enabled&&!Le.
is_jingle&&Number(Le.num_songs)).forEach(Le=>(Le.schedule_items||[]).forEach(na=>{let Ke=bt(na.start_time),b=bt(na.end_time);Et(na,ee)&&Ce.push({l:Le,p:Ke,q:b,x:na}),b<Ke&&b>0&&Et(na,ee-1)&&Ce.push({l:Le,p:0,q:b,x:na,sigue:!0})})),
Ce.sort((Le,na)=>Le.p-na.p||Le.q-na.q),H.textContent="";let ze=Ce.length;if(oe===0)for(let Le=Ce.length-1;Le>=0;Le--)Ce[Le].q>Ce[Le].p&&d.m>=Ce[Le].q+1&&Ce.splice(Le,1);Ce.forEach(({l:Le,p:na,q:Ke,x:b,sigue:q})=>{let Z=L(
Le),ye=oe===0&&d.m>=na&&(d.m<Ke||Ke<na),xe=A("",()=>Z?e.misProgramas():U(Le.id),"cb-emi-p"),ke=f("span","cb-emi-c");ke.append(f("b","",Le.name),f("small","",(Z?"Tu programa":q?"Sigue desde anoche, hasta las "+re(dn(Ke)):
"Hasta las "+re(b.end_time))+(ye?" · ahora":""))),xe.append(f("time","",q?"12:00 a. m.":Rt(b.start_time)),ke),xe.insertAdjacentHTML("beforeend",wn.ve);let ta=f("li");ye&&(ta.dataset.ya="true"),ta.append(xe),H.append(ta)}),
Ce.length||H.append(f("li","cb-vacio",ze?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let Ne=te().filter(Le=>Le.is_enabled&&Number(Le.num_songs)&&!(Le.schedule_items||[]).length),Be=Ne.
filter(Le=>Le.type==="default"&&!Le.is_jingle).map(Le=>"«"+Le.name+"»"),Se=Ne.filter(Le=>Le.type!=="default"||Le.is_jingle).map(Le=>"«"+Le.name+"» "+Ge(Le)),Ye=D(S,ee),aa=a("emi-resto");aa.dataset.tono=Ye.length?"ojo":
"",c(aa,[Ye.length?Ja("No hay ninguna lista "+we(Ye))+" La radio se queda en silencio.":Be.length?(ze?"El resto del día ":"Todo el día ")+(Be.length>1?"se mezclan ":"suena ")+Za(Be)+".":"",Se.length?Ja((Ye.length||Be.length?
"También ":"Entre canciones ")+(Se.length>1?"suenan ":"suena ")+Za(Se)):""].filter(Boolean).join(" "))}function ja(){let d=a("emi-l");d.textContent="",te().sort((x,H)=>Number(H.is_enabled)-Number(x.is_enabled)||x.name.localeCompare(
H.name,"es")).forEach(x=>{let H=f("li"),ee=A("",()=>U(x.id),"cb-emi-n"),Ce=Ge(x);ee.append(f("b","",x.name),f("small","",[ht(Number(x.num_songs)||0),x.total_length?Mt(x.total_length):"",x.is_enabled?Ce:"apagada"].filter(
Boolean).join(" · "))),H.dataset.si=String(!!x.is_enabled),H.append(ee,$(x)),d.append(H)})}a("emi-salta").onclick=Ae,a("emi-pon").onclick=()=>t(),a("emi-nueva").onclick=V,a("emi-sube").onclick=Te,a("emi-reinicia").onclick=
fe,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=v,["el","eb"].forEach(d=>a(d).addEventListener("click",x=>{x.target===a(d)&&(d==="el"?v:u)()})),setInterval(()=>{document.hidden||!e.seVe()||(ra(),
Date.now()-Y>12e3&&p==="lista"&&!j&&!ue()&&(Y=Date.now(),Ee(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&p==="cerrada"&&e.seVe()&&(p="nada",Ee(!0))});let Da=d=>Math.floor(
Date.parse(d)/1e3)||null,Oa=d=>new Date(d*1e3).toISOString();async function Ra(d,x){if(d==="historial")return Ga(await l("history?start="+encodeURIComponent(Oa(Number(x.desde)||0))+"&end="+encodeURIComponent(Oa(Number(x.
hasta)||Date.now()/1e3)))).map(H=>Object.assign(O(H.song),{cuando:H.played_at,dura:H.duration||0,lista:H.playlist||"",locutor:H.streamer||"",antes:H.listeners_start||0,despues:H.listeners_end||0}));if(d==="transmisiones"){
let[H,ee]=await Promise.all([l("streamers/broadcasts?per_page=300"),l("files?searchPhrase=10_Programas").catch(()=>[])]),Ce=new Map(Ga(ee).map(ze=>[String(ze.path).split("/").pop(),ze]));return Ga(H).map(ze=>{let Ne=Da(ze.
timestampStart),Be=ze.recording&&Ce.get(ze.recording.path.split("/").pop()),Se=Be&&!/^stream[\s_]+\d/i.test(Be.title||"")?O(Be):null;return{id:ze.id,desde:Ne,hasta:ze.timestampEnd?Da(ze.timestampEnd):null,t:Se?Se.t:"",a:Se?
Se.a:"",s:ze.streamer&&ze.streamer.display_name||"",archivo:Be?Be.id:null,programa:null}})}if(d==="oir"&&Number(x.archivo))return e.oirPrograma(Number(x.archivo));throw Object.assign(new Error("no"),{motivo:"no"})}return{
abrir:()=>{oe=0,p!=="lista"||Date.now()-Y>4e3?Ee(!0):fa()},trae:Ra,abierta:ue,tecla:d=>d.key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(v(),!0):(u(),!0),_:()=>({e:p,cola:Q,listas:S.map(d=>({id:d.id,n:d.name,si:d.is_enabled,
h:(d.schedule_items||[]).length,c:d.num_songs,o:d.backend_options})),todas:_?_.length:0,aviso:ae,ocupado:j,una:he})}}var Bt="audio/webm;codecs=opus",Ki=[1e3,2e3,4e3,8e3,15e3],gs=600*1e3,er=1600,ys=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,pa={mic:'<\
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
V12l3.200 2"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},ar=e=>{
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),o=Math.floor(e/60)%60,w=e%60;return(a?a+":":"")+String(o).padStart(2,"0")+":"+String(w).padStart(2,"0")},ws=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
round(e/1048576))+" MB",Es=(e,a)=>`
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
    <section class="cb-frente" aria-label="Estado y micrófono">${wi(pa)}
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Vi(pa)}${ai(pa)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${pa.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${pa.atras}</button>
      <div class="cb-a-dos">${Ui(pa)}${jo(pa)}</div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${In}${Hi}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-otra-on" aria-label="Otra página al aire. Quitar su sonido" hidden>Otra página${pa.quitar}</button><button type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden\
="true"></i><span></span></button></div>${Ei(pa)}${Io(pa)}
        <div class="cb-mando">${Bn}${Si}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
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
${Bo(pa)}
${si()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${pa.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${pa.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${Vo(pa)}
${Xo(pa)}
${li()}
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
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>${oi}
      </section>
    </div>
    <div class="cb-espacio">${Zi(pa)}
${ci()}
    </div>
  </div>
${Uo(pa)}${qo(pa)}${Ai(pa)}${Fi(pa)}${Yi(pa)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Ss=e=>Ya?`<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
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
    <li>No cierres la ventana de la Cabina: eso sí termina la transmisión.</li></ul>`,As=(e,a)=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    ${Ya?"<li>En Safari puedes salir de la página mientras grabas: no se detiene. Si otra aplicación usa el sonido, se pone en pausa sola.</li>":a?"<li>Si sales de la página, la grabación se pone en pausa sola.</li>":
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
    ${Ss(a)}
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
</dd></dl>`]});function tr({CFG:e,letras:a,donde:o,limpiarTitulo:w,movil:s}){let C=document.getElementById("webdj-original");C&&(C.hidden=!0);let E=document.getElementById("footer");E&&(E.hidden=!0);let l=document.createElement(
"div");l.innerHTML=Es(a,e).trim(),o.insertAdjacentElement("afterbegin",l.firstChild);let m=document.getElementById("cb"),c=n=>document.getElementById("cb-"+n),f={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{f=Object.assign(f,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in f&&(s?f.microfono=f.mic:f.mic&&f.vol>130&&(f.vol=100),delete f.mic);let A=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(f))}catch{}},p="lista",Q=!1,S=!1,_=!1,le=0,oe=0,ae=null,R=null,Y=null,j=!1,O=0,y=0,L=0,te=0,Ee=0,ne=!1,J=null,qe=null,Fe=!1,Re=null,ia=null,Oe=null,Pe=null,Ie=!1,ie=-99,De="",Ae=null,la,Xe,re,Ve,
$e,Ge,D,we,_e,Qe,$,he,pe,ce=null,Ue=null,r=!1,P=!1,U,v=f.microfono||"",de=0,ve=0,je=!1,ca=!1,sa="",da=0,i=new Set,V=new Float32Array(1024);function be(){let n=navigator.audioSession;if(!n)return;let M=ce||r?"play-and-rec\
ord":p==="lista"?"auto":"playback";if(n.type!==M)try{n.type=M}catch{}}function h(){if(be(),!Ae){Ae=new(window.AudioContext||window.webkitAudioContext);let n=ea=>{let ua=Ae.createGain();return ua.gain.value=ea,ua},M=()=>{
let ea=Ae.createDynamicsCompressor();return ea.threshold.value=-3,ea.knee.value=0,ea.ratio.value=20,ea.attack.value=.002,ea.release.value=.2,ea};la=n(1),Xe=n(1),re=n(0),Ve=M(),$e=Ae.createMediaStreamDestination();try{$e.
channelCount=2}catch{}la.connect(Xe),Xe.connect(Ve),Ve.connect($e),Ge=n(f.vol/100),Qe=n(1),D=Ae.createBiquadFilter(),D.type="highpass",D.frequency.value=80,we=Ae.createDynamicsCompressor(),we.threshold.value=-26,we.knee.
value=14,we.ratio.value=3,we.attack.value=.005,we.release.value=.25,$=Ae.createAnalyser(),$.fftSize=1024,pe=Ae.createAnalyser(),pe.fftSize=256,pe.smoothingTimeConstant=.72,Ge.connect($),Ge.connect(pe);let N=va.conectar({
ctx:Ae,G:n,maestro:la});_e=N.entra,N.sale.connect(Qe),Qe.connect(la);let ge=R=La.conectar({ctx:Ae,voz:N.oreja,G:n,limitador:M});N.sonidos.connect(ge),N.oreja.connect(re);let He=n(1);He.connect(ge),Pe={ctx:Ae,bus:Xe,casa:ge,
maestro:la,intimo:re,musica:He,G:n,limitador:M},z(),he=Ae.createAnalyser(),he.fftSize=512,Ve.connect(he),ha.conectar({ctx:Ae,maestro:la,casa:He,G:n});let We=Ae.createConstantSource();We.offset.value=0,We.connect(la),We.start(),
setTimeout(va.son.preparar,s?600:1500)}return Ae.state!=="running"&&Ae.resume().catch(()=>{}),Ae}function z(){if(Ae){try{Ge.disconnect(D)}catch{}try{Ge.disconnect(_e)}catch{}D.disconnect(),we.disconnect(),f.modo==="mesa"?
Ge.connect(_e):(Ge.connect(D),D.connect(we),we.connect(_e))}}let B=()=>(f.modo!=="mesa"||Aa.dentro().length>0)&&!La.sinEco(),K=(n,M,N=.02)=>{Ae&&n.gain.setTargetAtTime(M,Ae.currentTime,N)};async function W(n){if(r)return!1;
if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return xa("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;r=!0,be(),h(),Ca(),!je&&!n&&xa("Abriendo el micró\
fono… Si el navegador te pregunta, toca «Permitir».","ojo");let M=setTimeout(()=>{r=!1,Ca(),xa("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y entra ot\
ra vez.","mal")},9e3),N=f.modo!=="mesa",ge={echoCancellation:B()&&(s||"all"),noiseSuppression:N,autoGainControl:N,channelCount:{ideal:N?1:2}},He=async()=>{try{return await navigator.mediaDevices.getUserMedia({audio:ge})}catch(ea){
if(ge.echoCancellation!=="all"||/NotAllowed|Security|NotFound|Overconstrained/.test(ea.name))throw ea;return ge.echoCancellation=!0,navigator.mediaDevices.getUserMedia({audio:ge})}};await k();let We=I();We?ge.deviceId={exact:We.
id}:v&&(ge.deviceId={exact:v});try{let ea;try{ea=await He()}catch(Ta){if(!ge.deviceId||!/NotFound|Overconstrained/.test(Ta.name))throw Ta;v="",delete ge.deviceId,ea=await He()}!s&&!ge.deviceId&&(await k(),We=I(),We&&t(ea.
getAudioTracks()[0].label)!==We.n&&(ea.getTracks().forEach(Ta=>Ta.stop()),ge.deviceId={exact:We.id},ea=await He()));let ua=G();return Me(),ce=ea,Ue=Ae.createMediaStreamSource(ea),Ue.connect(Ge),U=Ae.createAnalyser(),U.fftSize=
1024,Ue.connect(U),de=Date.now(),ve=0,ea.getAudioTracks()[0].addEventListener("ended",()=>{ce===ea&&(Me(),La.cerrado(),xa("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),Ca(),p==="graba"&&!j&&ka.corte(),
p!=="lista"&&g())}),ue=Date.now(),fe=-99,ua!==G()&&(P=!1),await se(),!0}catch(ea){let ua=ea&&ea.name;return xa(ua==="NotAllowedError"||ua==="SecurityError"?s?"El micrófono está bloqueado. Toca el candado (o «aA») junto a\
 la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":ua==="NotFoundError"?"No encuent\
ro ningún micrófono. Conecta uno y vuelve a tocar.":ua==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.",
"mal"),!1}finally{clearTimeout(M),r=!1,Ca()}}function Me(){if(Ue){try{Ue.disconnect()}catch{}Ue=null}if(ce){let n=ce;ce=null,n.getTracks().forEach(M=>M.stop())}be()}function g(){setTimeout(()=>{if(s&&document.hidden)return g();
!ce&&p!=="lista"&&W().then(n=>{n||g()})},2500)}let t=n=>n.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),u=[],
T=0;async function k(){let n=[];try{n=await navigator.mediaDevices.enumerateDevices()}catch{}La.leer(n),n=n.filter(N=>N.kind==="audioinput"&&N.label);let M=n.find(N=>N.deviceId==="default");u=n.filter(N=>N.deviceId&&!/^(default|communications)$/.
test(N.deviceId)).map(N=>({id:N.deviceId,n:t(N.label),raro:ys.test(N.label),equipo:!!M&&M.label.endsWith(N.label)})),u.sort((N,ge)=>N.raro-ge.raro||ge.equipo-N.equipo)}let I=()=>u.find(n=>n.id===v)||(s?null:u[0])||null;async function se(){
if(await k(),!u.length)return;let n=c("cual");n.textContent="";let M=(ge,He)=>{let We=document.createElement("option");We.value=ge,We.textContent=He,n.appendChild(We)};s&&M("","El de este equipo"),u.forEach(ge=>M(ge.id,ge.
n+(ge.equipo?" (el de este equipo)":ge.raro?" · programa, no micrófono":"")));let N=ce&&!s&&u.find(ge=>ge.n===G());n.value=(N||I()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.
mediaDevices.addEventListener("devicechange",()=>{La.antes(),clearTimeout(T),T=setTimeout(async()=>{await k(),await se(),La.cambio()},250)});let G=()=>ce?t(ce.getAudioTracks()[0].label):"",F=!1,X=(n,M)=>{sa=n,F=!!M,da=Date.
now()+7e3,xa(n,"ojo")};async function me(){if(je||s||p!=="lista")return;je=!0;let n=G(),M=v;i.add(n),xa(`«${n}» no da sonido. Pruebo otro micrófono…`,"ojo");let N=new Set([n]);for(let{id:ge,n:He}of u.slice())if(!(N.
has(He)||!ce||p!=="lista")&&(N.add(He),v=ge,!!await W())){for(let We=0;We<14&&!ve;We++)await new Promise(ea=>setTimeout(ea,100));if(ve){je=!1,X(`«${n}» no da sonido, así que puse «${He}». Habla para probarlo.`),La.abierto();
return}i.add(He)}ce&&p==="lista"&&(v=M,await W()),je=!1,ca=!0}let Te=0,fe=-99,ue=0,Ze=0,ra=0,fa=0,wa=0,ya=()=>{$.getFloatTimeDomainData(V);let n=0,M=0;for(let N of V){n+=N*N;let ge=Math.abs(N);ge>M&&(M=ge)}return M>.985&&
(Ze=Date.now()),10*Math.log10(n/V.length+1e-10)};function ja(n){if(ce){U.getFloatTimeDomainData(V);for(let M of V)if(M>1e-5||M<-1e-5){!ve&&f.microfono!==v&&(f.microfono=v,A()),ve=n;return}}}let Da=Ya?!Zt():!s;function Oa(){
if(!ce||j||Ae.state!=="running")return!1;let n=ce.getAudioTracks()[0],M=Date.now()-ve;return M<(document.hidden?400:700)||Da&&!n.muted&&n.readyState==="live"&&M<(s?8e3:2e4)}let Ra=0;setInterval(d,100);function d(){if(!Ae)
return;let n=Ra=Date.now();p!=="lista"&&Ae.state!=="running"&&n-Te>1200&&(Te=n,La.revisar(),Ae.resume().catch(()=>{}),xa("El sonido se detuvo. Lo estoy encendiendo otra vez…","mal"));let M=p==="graba",N=M&&ka.enPausa(),
ge=Ie=Aa.medir(),He=Aa.privado(),We=p==="lista"?"":Aa.nombres(),ea=[p,j,!!ce,N].join();if(ea!==De&&(De=ea,Aa.cambio()),ge&&!Y&&tt.habla(),!ce){ie=-99,ha.nivelar(ge),Qa.nivelar(ge),va.son.nivelar(ge),lt.voz(!1),m.style.setProperty(
"--n",0),M&&!r&&xa(N?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abrir tu micrófono.","ojo");return}let ua=ie=ya();ja(n);let Pa=n-Math.max(ve,de);M&&s&&!j&&!N&&!r&&ve&&Pa>2e3&&ka.corte(),
!ve&&Pa>1500&&!ca&&!je&&!s&&p==="lista"&&me(),fe=Math.max(fe-1.1,ua),ua>-52&&(ue=n),ua>-38&&(ra=n,P=!0);let Ta=!j&&n-ra<900;Ta&&!Y&&tt.habla(),ha.nivelar(Ta||ge),Qa.nivelar(Ta||ge),va.son.nivelar(Ta||ge),lt.voz(!j&&ua>-38),
La.vigilar(n),m.style.setProperty("--n",Math.max(0,Math.min(1,(ua+58)/46)).toFixed(2));let Ia=String(j&&p!=="lista"&&n-ra<700);m.dataset.habla!==Ia&&(m.dataset.habla=Ia);let ot=j&&p==="aire"&&Be<.01&&!ha.cancion()&&!ha.separador()&&
!va.son.suenan()&&!Qa.suena();ot||(wa=n),!(na||r||je||n-fa<700)&&(fa=n,N?xa("En pausa: no se está grabando nada.","ojo"):j?xa(n<da&&F?sa:He?M?"Hablan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los \
oyentes no los oyen.":We?"Tu micrófono está cerrado. Se oye a "+We+(ha.cancion()?" y la música.":"."):Qa.suena()?"Micrófono cerrado: se oye la otra página"+(ha.cancion()?" y la música.":"."):ha.cancion()?"Micrófono\
 cerrado: solo se oye la música.":va.son.fondo()?"Micrófono cerrado: solo se oye el fondo.":ot?"Micrófono cerrado y sin música: la radio está en silencio.":M?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerr\
ado: los oyentes no te escuchan.",n-wa>4e3&&!We&&!He?"mal":"ojo"):Pa>2500&&!(s&&ve)?xa(ve?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si\
 el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):n<da&&(F||!P)?xa(sa,"ojo"):n-ue>3500?xa(p==="lista"?"Habla para probarlo: todavía no\
 te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):n-Ze<1800?xa("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):fe<-34?
xa("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):p==="volviendo"?xa("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):xa(p==="aire"?"Te están oyendo bien.":M?"Se está graba\
ndo bien.":ka.para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))}let x=c("fuego"),H=x.getContext("2d"),ee=new Uint8Array(128),Ce=window.matchMedia&&matchMedia(
"(prefers-reduced-motion: reduce)").matches,ze=0,Ne=0,Be=0,Se=c("nivel"),Ye=new Float32Array(72);function aa(){let n=x.clientWidth||260,M=Math.min(window.devicePixelRatio||1,2);ze=n,x.width=x.height=Math.round(n*M),H.setTransform(
M,0,0,M,0,0)}function Le(n){if(requestAnimationFrame(Le),document.hidden||n-Ne<32)return;Ne=n,(!ze||x.clientWidth!==ze)&&aa();let M=ze/2,N=ze*.315,ge=!!(Ae&&ce),He=p==="aire";ge&&pe.getByteFrequencyData(ee),H.clearRect(0,
0,ze,ze),H.lineCap="round";for(let We=0;We<72;We++){let ea=Math.abs((We+36)%72-36)/36,ua=ge?Math.pow(ee[2+Math.floor(ea*58)]/255,1.5):0,Pa=Ce?.05:.05+.035*Math.sin(n/700+We*.7);Ye[We]+=(Math.max(ua,Pa)-Ye[We])*.38;let Ta=We/
72*Math.PI*2+Math.PI/2,Ia=3+Ye[We]*ze*.15,ot=Math.cos(Ta),pt=Math.sin(Ta);H.strokeStyle=j?"rgba(180,160,200,.35)":`hsla(${8+Ye[We]*42},100%,${46+Ye[We]*24}%,${ge?.95:.4})`,H.lineWidth=ze*.0135,H.beginPath(),H.moveTo(M+ot*
N,M+pt*N),H.lineTo(M+ot*(N+Ia),M+pt*(N+Ia)),H.stroke()}if(Ae){he.getFloatTimeDomainData(V);let We=0;for(let ea=0;ea<512;ea++){let ua=Math.abs(V[ea]);ua>We&&(We=ua)}Be=Math.max(We,Be*.9),Se.style.transform=`scaleX(${Math.
min(1,Math.pow(Be,.6)).toFixed(3)})`}if(He||p==="graba"&&!ka.enPausa()){let We=.5+.5*Math.sin(n/420);H.strokeStyle=`rgba(${He?"255,70,20":"251,238,214"},${.25+We*.35})`,H.lineWidth=2,H.beginPath(),H.arc(M,M,N-5,0,7),H.stroke()}}
requestAnimationFrame(Le);let na=null,Ke=null,b=n=>m.querySelectorAll("[data-grabarme]").forEach(M=>za(M,n));function q(){if(na||p!=="lista")return;if(Ke){Ke.pause(),Ke=null,Ca();return}if(!ce||!window.MediaRecorder)return;
let n=MediaRecorder.isTypeSupported(Bt)?Bt:"",M=new MediaRecorder($e.stream,n?{mimeType:n}:{}),N=[];na=M;let ge=6,He=()=>{b(ge?"Habla ahora… "+ge:"Un momento…"),xa("Grabando tu prueba. Solo la oyes tú.","bien"),ge-- >
0?setTimeout(He,1e3):M.stop()};M.ondataavailable=We=>{We.data.size&&N.push(We.data)},M.onstop=()=>{na=null;let We=URL.createObjectURL(new Blob(N,{type:M.mimeType})),ea=new Audio(We);Ke=ea,La.por(ea),ea.onended=ea.onpause=
()=>{URL.revokeObjectURL(We),Ke===ea&&(Ke=null),Ca()},ea.play().catch(()=>{Ke=null,Ca()}),Ca()},M.start(),He()}let Z=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",ye=(n,M)=>JSON.
stringify({type:"hello",data:{mime:Bt,user:n.u,password:n.p,audio:{channels:2,bitrate:M}}});function xe(n,M){let N=String(n&&n.reason||"");return/auth/i.test(N)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la d\
e locutor no es la del panel."}:/hello/i.test(N)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(N)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:
navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:M?"La emisora cortó la conexión"+(N?" («"+N+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let ke=()=>{
let n=c("usuario").value.trim(),M=c("clave").value;return n&&M?{u:n,p:M}:null};function ta(){let n=ke();if(!n)return zt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let M=c("comprobar");return M.
disabled=!0,M.textContent="Comprobando…",zt(""),new Promise(N=>{let ge=!1,He=!1,We=0,ea=(Pa,Ta,Ia)=>{He||(He=!0,clearTimeout(We),M.disabled=!1,M.textContent="Comprobar la clave",Fe=Pa,zt(Ta,Ia),Pa&&ma(n),Ca(),N(Pa))},ua;
try{ua=new WebSocket(Z(),"webcast")}catch{ea(!1,"No se pudo llegar a la emisora.","mal");return}We=setTimeout(()=>{try{ua.close()}catch{}ea(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),ua.onopen=()=>{ge=!0,
ua.send(ye(n,128)),setTimeout(()=>{ua.readyState===1&&(ea(!0,"Clave correcta. No salió nada al aire.","bien"),ua.close(1e3))},er)},ua.onclose=Pa=>{let Ta=xe(Pa,ge);ea(!1,Ta.t,"mal")}})}function ma(n){if(f.usuario=n.u,A(),
Fe=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:n.u,password:n.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function ga(){if(p===
"graba")return ka.terminar();if(p==="lista"&&ka.para()==="grabar")return ka.empezar();if(p!=="lista")return Vt();if(Wa(""),Ao.enOtra())return Ao.avisarOtra();if(!window.MediaRecorder||!MediaRecorder.isTypeSupported(Bt))return Wa(
/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(h(),!c("titulo").value.
trim())return Wa("Ponle nombre a tu programa.","titulo");if(!ke())return Wa("Falta tu clave de locutor.",c("usuario").value.trim()?"clave":"usuario");tt.sostener();let n=M=>(tt.soltar(),Wa(M));if(!ce){if(!await W())return n(
"Primero hay que abrir el micrófono.");La.abierto()}if(Ke&&Ke.pause(),Re&&Re.live&&Re.live.is_live&&(await qt(),Re&&Re.live&&Re.live.is_live))return n("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y \
vuelve a tocar.");nt(S),P||j?Na():Va()}function Ea(){nt(!1),S&&ce&&(Me(),La.cerrado())}function Va(n=Na,M="Salir así"){let N=0,ge=He=>()=>{clearInterval(N),$a(),He()};yt("Di unas palabras","<p>Todavía no entra tu voz po\
r el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",ge(()=>Wa("Elige otro micrófono y habla para probarlo.","cual"))],[M,ge(n)]]),N=setInterval(
()=>{c("hoja").hidden?clearInterval(N):P&&ge(n)()},150)}let qa=0;function Na(){let n=j?5:3;p="conectando",ha.cerrar(),Ha("mic"),Ca(),window.scrollTo(0,0);let M=()=>yt("Sales al aire en",`<p class="cb-cuenta" id="cb-cuent\
a">${n+1}</p><p>${j?"<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(j?[["Abrir mi micrófono",()=>{S=!1,nt(!1),M()}]]:
[]).concat([["Todavía no",()=>{clearTimeout(qa),tt.soltar(),p="lista",Ea(),$a(),Ca()}]]));M();let N=()=>{let ge=c("cuenta");if(ge&&(ge.textContent=n),n-- >0){qa=setTimeout(N,1e3);return}Ht=c("mic"),$a(),qe=ke(),O=0,y=0,
L=0,Ee=0,ne=!1,Fa()};N()}function Fa(){clearTimeout(te),te=0;let n=Number(f.kbps)||128,M={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};J=M,Ca();try{M.ws=new WebSocket(Z(),"webcast")}catch{return oa(M,null)}let N=setTimeout(
()=>{if(!M.abierto){try{M.ws.close()}catch{}oa(M,null)}},12e3);M.ws.onopen=()=>{if(clearTimeout(N),M.abierto=!0,J!==M){M.ws.close(1e3);return}M.ws.send(ye(qe,n)),M.rec=new MediaRecorder($e.stream,{mimeType:Bt,audioBitsPerSecond:n*
1e3}),M.rec.ondataavailable=ge=>{ge.data.size&&M.ws.readyState===1&&M.ws.send(ge.data)},M.rec.start(1e3),setTimeout(()=>{J===M&&M.ws.readyState===1&&Je(M)},er)},M.ws.onclose=ge=>{clearTimeout(N),oa(M,ge)}}function Je(n){
n.seguro=!0;let M=p==="volviendo";if(p="aire",L=0,O||(O=Date.now()),ma(qe),zt(""),uo(),!M){ur(),fo(),f.emisiones=[{en:Date.now(),t:f.titulo,h:f.habla}].concat(f.emisiones||[]).slice(0,80),A();try{history.pushState({afCabina:1},
"")}catch{}}En(),ha.alDia(),Ca(),setTimeout(qt,4e3),va.son.alistarFondo()}function oa(n,M){if(n.fin)return;if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}if(J!==n||(J=null,Q))return;let N=xe(M,n.abierto);
if(!O||N.clave){Xa(!!O?N.t:""),N.clave&&(Fe=!1,zt(N.t,"mal")),Wa(N.t,N.clave?"clave":"");return}if(Y&&(Y.cayo=!0),p="volviendo",ne=!1,L||(L=Date.now(),y=0),Date.now()-L>gs&&!Y){Xa("Se perdió la conexión y no se pudo volv\
er.");return}te=setTimeout(Fa,Ki[Math.min(y++,Ki.length-1)]),Ca()}window.addEventListener("online",()=>{p==="volviendo"&&!J&&!Q&&(clearTimeout(te),Fa())});function ba(){clearTimeout(te),te=0;let n=J;if(J=null,Q=!0,L=0,p=
"volviendo",ne=!1,n){if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}try{n.ws.close(1e3)}catch{}}Ca()}function Ua(){Q=!1,y=0,nt(!0),Fa()}function Vt(){if(p==="conectando"){Xa("");return}yt("¿Terminar \
la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",$a],["Sí, terminar",()=>{$a(),K(Xe,0,.25),setTimeout(()=>{Xa("fin"),K(Xe,1)},900)},"fuerte"]])}function Xa(n){ft.porque(n==="fin"?"":
n),Aa.privado()&&Aa.secreto(!1),clearTimeout(te),clearTimeout(qa),te=0;let M=O?(Date.now()-O)/1e3:0,N=J;if(J=null,qe=null,M&&f.emisiones&&f.emisiones[0]&&(f.emisiones[0].fin=Date.now(),A()),N){if(N.fin=!0,N.rec&&N.rec.state!==
"inactive")try{N.rec.stop()}catch{}try{N.ws.close(1e3)}catch{}}Q=!1,tt.soltar(),p="lista",O=0,M&&(S=!1),Ea(),M&&(ha.callar(),va.acabo(),Qa.quitar()),ia&&(ia.release().catch(()=>{}),ia=null);let ge=dr();try{history.state&&
history.state.afCabina&&history.back()}catch{}Ca(),qt(),M&&ge.then(He=>{Oe=He,yt(n==="fin"?"Programa terminado":"Se cortó el programa",`<p>${n==="fin"?"Gracias por servir. La radio ya sigue con su programación.":n}${M>
15?" Lo que salió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${ar(M)}</dd>${Ee?`<dt>Máximo de oyentes</dt><dd>${Ee}</dd>`:""}${He?`<dt>Tu copia</dt><dd>${ws(He.peso)}</dd\
>`:""}</dl>`,(He?[["Descargar la copia",()=>{let We=document.createElement("a");We.href=He.url,We.download=He.nombre,document.body.appendChild(We),We.click(),We.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{$a(),
Ka.abrir()}]],M>15?[["Ver el reporte",Kt]]:[],[["Listo",$a,"fuerte"]]))})}function Kt(){$a();let n=ft.reporte();Ha("reportes"),n.then(M=>{M&&m.dataset.vista==="reportes"&&lt.irA("reportes","/"+M)})}let st=null,vt="",gt=0,
co=n=>{vt=n.title+"|"+n.artist,gt=0,J&&J.ws&&J.ws.readyState===1&&J.ws.send(JSON.stringify({type:"metadata",data:n}))};function uo(){let n=c("titulo").value.trim(),M=c("habla").value.trim();f.titulo=n,f.habla=M,A(),st={title:n||
"En vivo",artist:M||e.station},co(st)}function cr(){if(p!=="aire"||!st)return;let n=f.anuncia!==!1&&j&&ha.cancion(),M=n?{title:n.t,artist:n.f?e.station:n.a||e.station}:st;M.title+"|"+M.artist===vt?gt=0:gt?Date.now()-gt>1400&&
co(M):gt=Date.now()}function fo(){let n=c("titulo").value.trim(),M=c("habla").value.trim();n&&(f.recientes=[{t:n,h:M}].concat((f.recientes||[]).filter(N=>N.t!==n)).slice(0,5),A(),en())}function en(){let n=c("recientes"),
M=(f.recientes||[]).filter(N=>N.t!==c("titulo").value.trim());n.textContent="",n.hidden=!M.length||p!=="lista",M.forEach(N=>{let ge=document.createElement("button");ge.type="button",ge.textContent=N.t,ge.onclick=()=>{c("\
titulo").value=N.t,c("habla").value=N.h||"",f.titulo=N.t,f.habla=N.h||"",A(),en()},n.appendChild(ge)})}let an=null;function ur(){if(f.copia)try{let n=new MediaRecorder($e.stream,{mimeType:Bt,audioBitsPerSecond:128e3}),M=[];
n.ondataavailable=N=>{N.data.size&&M.push(N.data)},n.start(5e3),an={r:n,partes:M,t:c("titulo").value.trim(),d:new Date}}catch{an=null}}function dr(){let n=an;return an=null,n?(Oe&&(URL.revokeObjectURL(Oe.url),Oe=null),new Promise(
M=>{let N=()=>{let ge=new Blob(n.partes,{type:"audio/webm"}),He=n.d,We=ea=>String(ea).padStart(2,"0");M(ge.size?{url:URL.createObjectURL(ge),peso:ge.size,nombre:(n.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+
He.getFullYear()+"-"+We(He.getMonth()+1)+"-"+We(He.getDate())+" "+We(He.getHours())+"."+We(He.getMinutes())+".webm"}:null)};if(n.r.state==="inactive")N();else{n.r.onstop=N;try{n.r.stop()}catch{N()}}})):Promise.resolve(null)}
let po=0,mo=0;function qt(){return clearTimeout(po),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(n=>n.ok?n.json():Promise.reject()).then(n=>{Re=n,mo=Date.now();let M=n.listeners&&n.listeners.current||0,N=!!(n.
live&&n.live.is_live);p==="aire"&&(Ee=Math.max(Ee,M),N&&(ne=!0)),c("oyentes").innerHTML=pa.gente+" "+M+(M===1?" oyente":" oyentes"),c("oyentes").hidden=!1,tn()}).catch(()=>{Re=null,tn()}).then(()=>{po=setTimeout(qt,p==="\
aire"&&!ne?4e3:12e3)})}function tn(){let n=Re&&Re.now_playing&&Re.now_playing.song,M=c("suena");if(p==="graba")M.textContent="La radio sigue con lo suyo: esto no sale al aire.";else if(p==="aire")M.textContent=ne?Da?s||Ya?
"Estás en toda la radio. Puedes leer en otra aplicación: sigues al aire.":"La emisora confirma: estás en toda la radio. Puedes mirar otras páginas.":"Estás en toda la radio. Si sales de aquí, tu música sigue.":"En\
trando… los oyentes te oirán en unos segundos.";else if(p==="volviendo")M.textContent=Q?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(p==="conectando")
M.textContent="Entrando a la emisora…";else if(!Re)M.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(Re.live&&Re.live.is_live)M.textContent=
"Ahora mismo hay alguien al aire: "+(w(n&&n.title)||"programa en vivo");else{let N=Math.round((Re.now_playing&&Re.now_playing.remaining||0)-(Date.now()-mo)/1e3);za(M,"En la radio suena "+(w(n&&n.title)||"la programación")+
(N>0?" · le quedan "+Math.floor(N/60)+":"+String(N%60).padStart(2,"0"):""))}}async function En(){try{navigator.wakeLock&&p!=="lista"&&!ia&&(ia=await navigator.wakeLock.request("screen"),ia.addEventListener("release",()=>{
ia=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(p==="graba"&&ka[document.hidden?"sale":"vuelve"](),document.hidden){(p==="aire"||p==="volviendo")&&Ae&&(Y={en:Date.now(),reloj:Ae.currentTime,cayo:!1},
tt.sale());return}let n=Y;Y=null,En(),Ae&&Ae.state!=="running"&&Ae.resume().catch(()=>{}),p==="lista"?qt():n&&fr(n)});let bo=n=>n<60?Math.round(n)+" segundos":Math.floor(n/60)+" min "+Math.round(n%60)+" s";function fr(n){
let M=(Date.now()-n.en)/1e3,N=tt.vuelve()||{canciones:[],nada:0},ge=M-(Ae.currentTime-n.reloj),He=N.canciones,We="la radio siguió con su programación.",ea=Ya&&!j&&N.sinVoz>3e3?Zt()?" Tu voz se cortó al salir: para que \
siga, abre la Cabina en Safari, no desde su ícono.":" Tu voz se cortó "+bo(N.sinVoz/1e3)+": otra aplicación usó el sonido, o no abriste la Cabina en Safari.":"";if(ce&&!j&&setTimeout(()=>{p!=="lista"&&ce&&!document.hidden&&
Date.now()-ve>1200&&W(!0)},1300),N.cedida){At("Volviste al aire"+(va.son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+We+" Abre tu micrófono para hablar.",!0);return}if(n.cayo){At((p==="aire"?"Estás otra \
vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+We,!0);return}if(ge>7){At("Sigues al aire. Tu teléfono detuvo la Cabina "+bo(ge)+" y en ese rato "+We+ea,!0);return}M<3||!s&&!He.length&&!N.
fondo&&!n.cerro||At("Sigues al aire. "+(He.length?"Mientras no estabas siguió tu música: «"+He[He.length-1]+"».":N.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":ea?"":"Nada se cortó.")+(j?" \
Tu micrófono está cerrado.":ea),!0)}window.addEventListener("beforeunload",n=>{(p==="aire"||p==="volviendo"||p==="graba"||ka.subiendo()||Aa.dentro().length)&&(n.preventDefault(),n.returnValue="")}),window.addEventListener(
"popstate",()=>{if(!(ha.atras()||ho.atras())&&(p==="aire"||p==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}Vt()}});let ho=di(),Sn=n=>document.documentElement.classList.toggle("cb-tapado",n||!c("hoja").hidden||
ha.abierta()||ka.abierta()||Ka.abierta()||Aa.abierta()||Lt.abierta()),nn=(n,M)=>ft.anota(n,M),ha=Ho({anota:nn,$:c,I:pa,CFG:e,O:f,recordar:A,motor:h,limpiarTitulo:w,movil:s,tapar:Sn,ver:n=>Ha(n),alAire:()=>p!=="lista",hablaLuego:()=>_&&
qn(),sinFonos:()=>p!=="lista"&&!!ce&&!j&&!La.oye(),sinMusica:()=>vr(),empieza:()=>va.son.pararFondo()}),An=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},La=ti({$:c,O:f,recordar:A,motor:h,suave:K,hoja:yt,cerrarHoja:$a,
abrirMic:W,avisar:n=>X(n,!0),pintar:()=>Ca(),yo:()=>({fase:p,mudo:j,flujo:ce,crudo:U,senal:ve,mics:u,ocupado:!!na||r||je})}),va=Ko({anota:nn,$:c,O:f,recordar:A,motor:h,movil:s,mesa:()=>ha,pintar:()=>Ca(),yo:()=>({aire:p!==
"lista",graba:p==="graba",abierto:!!ce,oye:La.oye()})}),tt=ni({movil:s,foto:e.logo,mirar:()=>{Date.now()-Ra>150?d():(ja(Date.now()),Ie=Aa.medir())},mesa:()=>ha,son:()=>va.son,sinPrueba:()=>va.dejarPrueba(),ceder:ba,retomar:Ua,
yo:()=>({aire:p==="aire"||p==="volviendo",graba:p==="graba",mudo:j,abierto:!s&&!!ce&&!j,parado:!!Ae&&Ae.state!=="running",voz:Oa()||Aa.acompanan(),habla:Math.max(ce&&!j?ra:0,Qa.cuando()),otra:Qa.puesta(),suena:!!ha.cancion()||
!!ha.separador()||va.son.suenan()>0||Qa.suena(),cancion:ha.cancion()})}),Qa=Po({$:c,O:f,movil:s,motor:h,piezas:()=>Pe,avisar:n=>X(n,!0),pintar:()=>Ca(),anota:nn}),Tn=window.AF_WEB||e.webOrigin,lt=ui({$:c,web:Tn,ver:n=>Ha(
n),seVe:n=>(window.innerWidth<900||kn()?m.dataset.vista:n==="guion"?m.dataset.centro:m.dataset.derecha)===n,sinLeer:pr,pantalla:n=>{m.dataset.pantalla=String(n),rn()},trae:(n,M)=>Lt.trae(n,M),yo:()=>{let n=ha.cancion(),M=ha.
queda();return{alAire:p==="aire"||p==="volviendo",desde:O||null,microfono:ce?j?"cerrado":"abierto":"apagado",cancion:n?n.t:null,quedan:n&&M?Math.round(M):null}}});function pr(n){Mn=n,m.querySelectorAll(".cb-cuantos").forEach(
M=>{M.hidden=!n,za(M,n>99?"99+":String(n))}),c("ver-mens").setAttribute("aria-label",n?"Mensajes, "+n+" sin leer":"Mensajes"),wo()}let Mn=0,on={$:c,I:pa,CFG:e,O:f,recordar:A,motor:h,movil:s,limpiarTitulo:w,hoja:yt,cerrarHoja:$a,
tapar:Sn,atras:ho,faltar:n=>Wa(n),contarle:(n,M)=>At(n,!!M),pintar:()=>Ca(),mesa:()=>ha,efectos:()=>va,audifonos:La,casa:()=>R},Ka=xo(Object.assign({hizo:(...n)=>ft.hizo(...n),grabadora:()=>ka,zona:()=>Re&&Re.station&&Re.
station.timezone||"America/Chicago",aire:()=>p!=="lista"&&p!=="graba",grabar:()=>{Ha("mic"),ka.elegir("grabar"),window.scrollTo(0,0)}},on)),vo=!1,ka=Ti(Object.assign({pronto:n=>{vo=n,Aa.cambio()},guardada:n=>ft.guardada(
n),programas:()=>Ka,abrirMic:n=>W(n),voz:n=>nt(n),habla:()=>{S=!1},despierta:()=>En(),sigueFuera:()=>Da,esperarVoz:n=>Va(n,"Grabar así"),nodo:()=>Ve,chorro:()=>$e.stream,yo:()=>({aire:p==="aire"||p==="volviendo",mudo:j,
callado:S,flujo:ce,oida:P,conSenal:ve}),fase:n=>{n==="lista"&&Aa.privado()&&Aa.secreto(!1),p=n,fa=0,n==="graba"?tt.sostener():n==="lista"&&(tt.soltar(),Qa.quitar()),n==="graba"&&Ha("mic"),Aa.cambio()},suelta:()=>{S=!1,Ea(),
ia&&(ia.release().catch(()=>{}),ia=null)}},on)),Aa=$i(Object.assign({cb:m,web:Tn,correo:(...n)=>lt.correo(...n),nodos:()=>Pe,anota:nn,hizo:(...n)=>ft.hizo(...n),silenciar:n=>nt(n),aMensajes:()=>Ha("mensajes"),yo:()=>({fase:p,
mudo:j,flujo:ce,pausa:p==="graba"&&ka.enPausa(),pronto:p==="conectando"?"aire":vo?"graba":"",titulo:f.titulo||"",habla:(f.habla||"").trim(),nivel:ie,hace:p==="graba"?Math.round(ka.dura()*1e3):O?Date.now()-O:null}),ecoDe:()=>{
if(!ce||r||!B())return;ce.getAudioTracks()[0].getSettings().echoCancellation===!1&&W(!0)},timbre:()=>{An([90,60,90]),!(!Ae||Ae.state!=="running"||p!=="lista"&&!La.oye())&&[[784,0],[1047,.16]].forEach(([n,M])=>{let N=Ae.createOscillator(),
ge=Ae.createGain(),He=Ae.currentTime+M;N.frequency.value=n,ge.gain.setValueAtTime(0,He),ge.gain.linearRampToValueAtTime(.16,He+.015),ge.gain.exponentialRampToValueAtTime(.001,He+.5),N.connect(ge),ge.connect(R),N.start(He),
N.stop(He+.55)})},hablan:n=>c("inv-on").toggleAttribute("data-habla",n.length>0)},on)),ft=Wi({movil:s,correo:(...n)=>lt.correo(...n),empieza:()=>Aa.empieza(),cuentas:()=>Aa.cuentas(),mira:()=>({fase:p,desde:O,cedida:Q,flujo:!!ce,
mudo:j,pausa:p==="graba"&&ka.enPausa(),fuera:s&&!!Y,cancion:ha.cancion(),fondo:va.son.fondo(),efecto:va.activa()==="natural"?"":va.nombre(),titulo:st&&p!=="graba"?st.title:f.titulo,habla:f.habla,habla1:!!ce&&!j&&Date.now()-
ra<900,suena:!!ha.cancion()||!!va.son.fondo()||Qa.suena(),ellos:Ie,oyentes:Re&&Re.listeners?Re.listeners.current||0:null})}),Lt=Xi(Object.assign({pide:Ka.pide,enviar:Ka.enviar,buscar:Ka.buscar,entrar:Ka.entrar,misProgramas:n=>Ka.
abrir(n),oirPrograma:Ka.oirlo,aReportes:()=>Ha("reportes"),hizo:(...n)=>ft.hizo(...n),zona:()=>Re&&Re.station&&Re.station.timezone||"America/Chicago",np:()=>Re,yo:()=>({fase:p}),seVe:()=>m.dataset.vista==="radio"},on)),za=(n,M)=>{
n.textContent!==M&&(n.textContent=M)};function xa(n,M){let N=c("dice");za(N,n),N.dataset.tono=M||""}function zt(n,M){let N=c("entrada-dice");N.hidden=!n,za(N,n),N.dataset.tono=M||""}let mr={mic:"mic",cual:"mic",titulo:"p\
rograma",clave:"programa",usuario:"programa"},go={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},Cn="efectos";function Ha(n){n==="sonidos"?n=Cn:go[n]==="sonidos"&&(Cn=n);let M=go[n]||n;n==="guion"||
n==="musica"?Ut("centro",n):(n==="mensajes"||M==="sonidos")&&Ut("derecha",n==="mensajes"?n:"sonidos"),m.dataset.vista!==n&&(m.dataset.vista=n,m.querySelectorAll("[data-ver]").forEach(N=>{N.dataset.ver===M?N.setAttribute(
"aria-current","page"):N.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),m.querySelectorAll(".cb-lados button").forEach(N=>N.setAttribute("aria-pressed",String(N.dataset.lado===Cn))),m.querySelectorAll(
"[data-espacio]").forEach(N=>{N.dataset.espacio===(kn()?n:"mic")?N.setAttribute("aria-current","page"):N.removeAttribute("aria-current")}),n==="separadores"&&ha.precargar(),n==="efectos"&&(h(),va.son.preparar()),n==="rad\
io"&&Lt.abrir(),jn()}function Ut(n,M){m.dataset[n]=M,m.querySelectorAll("[data-"+n+"]").forEach(N=>{N!==m&&N.setAttribute("aria-pressed",String(N.dataset[n]===M))}),jn()}function kn(){return m.dataset.vista==="radio"||m.
dataset.vista==="reportes"}let jn=()=>{lt.mostrar(window.innerWidth<900||kn()?[m.dataset.vista]:[m.dataset.centro,m.dataset.derecha]),rn()};function rn(){let n=window.visualViewport,M=window.innerHeight,N=window.innerWidth<
900&&!!n&&n.scale<1.1&&M-n.height>130&&["guion","mensajes","reportes"].includes(m.dataset.vista);m.dataset.teclado=String(N);let ge=N?n.offsetTop:m.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,
He=N?M-n.offsetTop-n.height:M-m.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;m.style.setProperty("--arriba",Math.round(m.dataset.pantalla==="true"&&!N?0:ge)+"px"),m.style.setProperty("--abajo",Math.round(
Math.max(0,He))+"px")}function Wa(n,M){let N=c("falta");if(N.hidden=!n,N.dataset.bien="false",za(N,n),M){Ha(mr[M]);let ge=c(M);ge.scrollIntoView({block:"center",behavior:Ce?"auto":"smooth"}),setTimeout(()=>ge.focus({preventScroll:!0}),
Ce?0:350)}}let yo=0;function At(n,M){Wa(n),c("falta").dataset.bien=String(M),clearTimeout(yo),yo=setTimeout(()=>{c("falta").textContent===n&&Wa("")},M?8e3:25e3)}let Ht=null;function yt(n,M,N){c("hoja").hidden&&(Ht=document.
activeElement),c("hoja-t").textContent=n,c("hoja-c").innerHTML=M;let ge=c("hoja-b");ge.textContent="",(N||[["Entendido",$a,"fuerte"]]).forEach(([He,We,ea])=>{let ua=document.createElement("button");ua.type="button",ua.textContent=
He,ua.className=ea==="fuerte"?"cb-fuerte":"cb-suave",ua.onclick=We,ge.appendChild(ua)}),c("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),ge.lastChild.focus({preventScroll:!0})}function $a(){c("hoja").
hidden=!0,Sn(!1),Ht&&Ht.focus&&Ht.focus({preventScroll:!0})}function Ca(){be();let n=p==="aire",M=n||p==="volviendo",N=p==="graba",ge=N&&ka.enPausa(),He=ka.para()==="grabar";m.dataset.fase=p,m.dataset.pausa=String(ge),c(
"para").hidden=p!=="lista",m.dataset.mic=ce?j?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",M),za(c("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volvi\
endo…",graba:ge?"En pausa":"Grabando"}[p]),c("reloj").hidden=!M&&!N;let We=c("mic");We.querySelector(".cb-i").innerHTML=(ce?j:S)?pa.micno:pa.mic;let ea=r?"Abriendo…":ce?M||N?j?"Hablar":"Silenciar":"Cerrar":S||N?"Abri\
r micrófono":"Probar micrófono";za(We.querySelector("b"),ea),c("prueba").hidden=!ce||p!=="lista"||He,c("listos").hidden=p!=="lista"||He,za(c("m-donde"),M?"Sale al aire":N?"Queda en tu grabación":"Fuera del aire solo l\
a oyes tú"),c("m-donde").classList.toggle("cb-sale",M||N),na||b(Ke?"Parar la prueba":"Grabar 6 segundos y oírme");let ua=c("aire");ua.classList.toggle("cb-fin",p!=="lista"),za(ua.querySelector("b"),p==="lista"?He?"Empe\
zar a grabar":"Salir al aire":p==="conectando"?"Cancelar":"Terminar"),za(ua.querySelector("small"),p==="lista"?He?"No sale al aire":"Te escucharán en toda la radio":p==="conectando"?"Todavía no te oyen":N?"Para oírla y\
 guardarla":"La radio sigue con su programación"),c("cambiar").hidden=!n,c("p-entrada").hidden=M,c("entrada-bien").hidden=!Fe,["kbps","copia"].forEach(Ia=>{c(Ia).disabled=M}),m.querySelectorAll("[data-modo]").forEach(Ia=>Ia.
setAttribute("aria-pressed",String(Ia.dataset.modo===f.modo))),en(),tn(),La.pintar(),va.pintar(),Ft(),wo();let Pa=c("titulo").value.trim(),Ta=c("habla").value.trim();za(c("a-prog"),Pa?[Pa,Ta].filter(Boolean).join(" · "):
"Nombre, quién habla y tu clave"),lt.estado()}let wo=()=>{let n=Aa.esperan(),M=(n.length?n[0].nombre+" quiere entrar · ":"")+(Mn?"("+Mn+") ":"")+(p==="aire"||p==="volviendo"?"● AL AIRE · Cabina":p==="graba"?"● Graba\
ndo · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==M&&(document.title=M)};function Ft(){let n=hr(),M=n!=null&&n<=10;if(M){if(oe||(oe=Date.now(),An([60,80,60])),n<=3.6&&gr(n),le&&Date.now()>=le){Eo();return}}else
oe&&(oe=0,So());m.querySelectorAll("[data-abre]").forEach(_a=>{_a.hidden=!M,M&&za(_a.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(n)))});let N=p==="graba",ge=p==="aire"||p==="volviendo"||N,He=ha.queda(),We=j&&
(He>0||!!ha.cancion());m.querySelectorAll("[data-llave]").forEach(_a=>{_a.hidden=!ge;let Tt=String(j);_a.dataset.cerrado!==Tt&&(_a.dataset.cerrado=Tt,_a.firstChild.innerHTML=j?pa.micno:pa.mic);let To=Aa.privado();za(_a.querySelector(
"b"),To?"Hablan en privado":j?"Micrófono cerrado":N?"Tu voz se graba":"Te oyen"),za(_a.querySelector("small"),To?"Toca para volver al programa":j?"Toca para hablar":"Toca para silenciar tu voz")});let ea=c("alfin"),ua=c(
"voz-on"),Pa=va.activa();if(ua.hidden=Pa==="natural"||Pa==="locutor",ea.hidden=!ge||!j||M||!(We||_),ea.setAttribute("aria-pressed",String(_)),za(ea,(_?"Hablas al terminar":"Hablar al terminar")+(ua.hidden?" la canción":
"")+(_&&He?" · "+Math.floor(He/60)+":"+String(Math.floor(He%60)).padStart(2,"0"):"")),!ua.hidden){let _a=va.nombre(),Tt=/^voz/i.test(_a)?_a:"Voz: "+_a;ua.dataset.t!==Tt&&(ua.dataset.t=Tt,ua.innerHTML=Tt+pa.quitar,ua.setAttribute(
"aria-label",Tt+". Quitar el efecto"))}let Ta=c("son-on"),Ia=va.son.fondo();if(Ta.hidden=!Ia&&!va.son.largo(),!Ta.hidden){let _a=Ia?"Fondo: "+Ia.n:"Parar sonidos";Ta.dataset.t!==_a&&(Ta.dataset.t=_a,Ta.innerHTML=_a+pa.quitar,
Ta.setAttribute("aria-label",Ia?_a+". Quitar":_a))}let ot=c("inv-on"),pt=Aa.dentro();ot.hidden=!pt.length||m.dataset.vista==="mic"||window.innerWidth>=900,ot.hidden||(za(ot.firstChild,Array.from(pt[0].nombre)[0].toUpperCase()),
za(ot.lastChild,pt.length>1?pt[0].nombre+" y "+(pt.length-1)+" más":pt[0].nombre));let yr=+!c("llega").hidden+ +!c("secreto").hidden;c("otra-on").hidden=!Qa.puesta(),c("chips").hidden=ea.hidden&&ua.hidden&&Ta.hidden&&ot.
hidden&&!Qa.puesta(),m.dataset.extra=yr?"3":String(Math.min(2,(M?2:+!c("chips").hidden)+ +!c("mini").hidden))}setInterval(()=>{ft.tic(),Ft(),lt.estado();let n=new Date;if(za(c("hora"),(n.getHours()%12||12)+":"+String(n.getMinutes()).
padStart(2,"0")+(n.getHours()<12?" a. m.":" p. m.")),cr(),p==="lista"&&(tn(),br()),O||p==="graba"){let ge=ar(O?(Date.now()-O)/1e3:ka.dura());za(c("reloj"),ge),za(c("vivito"),ge),O||ka.pintar()}let M=c("senal"),N=J&&J.ws?
J.ws.bufferedAmount:0;if(M.hidden=p!=="aire",p==="aire"){let ge=N>f.kbps*125*4;za(M,ge?"Internet lento: puede cortarse":"Conexión buena"),M.dataset.tono=ge?"mal":"bien"}},500);function br(){let n=!!c("clave").value;try{
n=n||c("clave").matches(":-webkit-autofill")}catch{}let M={mic:!!ce&&P||S,titulo:!!c("titulo").value.trim(),clave:Fe||n&&!!c("usuario").value.trim()};m.querySelectorAll("[data-ir]").forEach(N=>{let ge=String(M[N.dataset.
ir]);N.dataset.si!==ge&&(N.dataset.si=ge,N.setAttribute("aria-label",N.textContent+(M[N.dataset.ir]?": listo":": falta")))})}function nt(n){!n&&Aa.privado()&&(Aa.secreto(!1),!j)||(_=!1,le=oe=0,So(),j=n,Ae&&K(Qe,n?0:1,.012),
fa=0,ha.alDia(),Ca())}let qn=()=>!document.hidden||La.oye(),hr=()=>{if(!_||!j||!qn())return null;if(le)return Math.max(0,(le-Date.now())/1e3);let n=ha.queda();return n>0?n:null};function Eo(){nt(!1),X(p==="graba"?"Tu mic\
rófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),An([220])}function vr(){if(_){if(!qn()){_=!1,Y&&(Y.cerro=!0),Ft();return}oe&&Date.now()-oe>3500?Eo():(le=Date.now()+5e3,oe=oe||Date.
now(),Ft())}}function So(){if(ae){try{ae.disconnect()}catch{}ae=null}}function gr(n){ae||!R||!La.oye()||(ae=Ae.createGain(),ae.gain.value=.14,ae.connect(R),[3,2,1].forEach(M=>{let N=Ae.currentTime+n-M;if(N<Ae.currentTime)
return;let ge=Ae.createOscillator(),He=Ae.createGain();ge.frequency.value=M>1?880:1320,He.gain.setValueAtTime(0,N),He.gain.linearRampToValueAtTime(1,N+.01),He.gain.exponentialRampToValueAtTime(.001,N+.16),ge.connect(He),
He.connect(ae),ge.start(N),ge.stop(N+.18)}))}m.querySelectorAll("[data-abre-ya]").forEach(n=>{n.onclick=()=>nt(!1)}),m.querySelectorAll("[data-abre-no]").forEach(n=>{n.onclick=()=>{nt(!0),X("Tu micrófono sigue cerrado. Á\
brelo cuando quieras.",!0)}});let Ln=()=>{ce?nt(!j):c("mic").click()};if(m.querySelectorAll("[data-llave]").forEach(n=>{n.onclick=Ln}),c("inv-on").onclick=()=>Ha("mic"),m.querySelectorAll("[data-espacio]").forEach(n=>{n.
onclick=()=>Ha(n.dataset.espacio)}),c("alfin").onclick=()=>{_=!_,ha.alDia(),Ft()},c("otra-on").onclick=()=>Qa.quitar(),c("voz-on").onclick=()=>va.quitar(),c("son-on").onclick=()=>{va.son.largo()&&!va.son.fondo()?va.son.pararTodo():
va.son.pararFondo()},c("e-probar").onclick=()=>q(),c("mic").onclick=async()=>{if(!ce){await W()&&(S=!1,p==="graba"&&nt(!1),Ca(),xa("Habla para probar: el fuego se mueve con tu voz.","bien"),La.abierto());return}if(p==="l\
ista"){Me(),La.cerrado(),S=!0,xa("Micrófono cerrado: si sales así, no te oyen."),Ca();return}Ln()},c("aire").onclick=ga,c("grabarme").onclick=q,c("entrada").addEventListener("submit",n=>{n.preventDefault(),ta()}),c("ve\
r").onclick=n=>{let M=c("clave"),N=M.type==="password";M.type=N?"text":"password",n.currentTarget.setAttribute("aria-pressed",String(N)),n.currentTarget.setAttribute("aria-label",N?"Ocultar la clave":"Mostrar la clave")},
["usuario","clave"].forEach(n=>c(n).addEventListener("input",()=>{Fe=!1,c("entrada-bien").hidden=!0,zt(n==="usuario"&&/@/.test(c("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),Wa("")})),
c("titulo").addEventListener("input",()=>{f.titulo=c("titulo").value,A(),Wa(""),en()}),c("habla").addEventListener("input",()=>{f.habla=c("habla").value,A()}),c("cambiar").onclick=()=>{uo(),fo(),f.emisiones&&f.emisiones[0]&&
(Object.assign(f.emisiones[0],{t:f.titulo,h:f.habla}),A());let n=c("cambiar");n.textContent="Cambiado",setTimeout(()=>{n.textContent="Cambiar lo que ven los oyentes"},1800)},c("cual").onchange=n=>{v=n.target.value,da=0,ca=
i.has(n.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),ce&&W()},m.querySelectorAll("[data-modo]").forEach(n=>{n.onclick=()=>{f.modo=n.dataset.modo,A(),z(),Ca(),ce&&
W()}}),c("vol").oninput=n=>{f.vol=Number(n.target.value),A(),Ae&&K(Ge,f.vol/100)},c("kbps").onchange=n=>{f.kbps=Number(n.target.value),A()},c("copia").onchange=n=>{f.copia=n.target.checked,A()},c("anuncia").onchange=n=>{
f.anuncia=n.target.checked,A()},m.querySelectorAll("[data-ver]").forEach(n=>{n.onclick=()=>Ha(n.dataset.ver)}),m.querySelectorAll(".cb-lados button").forEach(n=>{n.onclick=()=>Ha(n.dataset.lado)}),["centro","derecha"].forEach(
n=>m.querySelectorAll(".cb-pest [data-"+n+"]").forEach(M=>{M.onclick=()=>Ut(n,M.dataset[n])})),m.querySelector(".cb-alto a").addEventListener("click",n=>{window.innerWidth<900&&["programa","radio","reportes"].includes(m.
dataset.vista)&&(n.preventDefault(),Ha("mic"))}),window.ResizeObserver){let n=new ResizeObserver(rn);n.observe(m.querySelector(".cb-barra")),n.observe(m.querySelector(".cb-alto"))}window.addEventListener("resize",jn),window.
visualViewport&&["resize","scroll"].forEach(n=>window.visualViewport.addEventListener(n,rn)),m.querySelectorAll("[data-ir]").forEach(n=>{n.onclick=()=>{n.dataset.ir==="mic"?(Ha("mic"),ce||c("mic").click()):Wa("",n.dataset.
ir)}}),m.addEventListener("click",n=>{let M=n.target.closest("[data-hoja]");if(M){let[N,ge]=As(e,s)[M.dataset.hoja];yt(N,ge)}else n.target.id==="cb-hoja"&&p!=="conectando"&&$a()}),document.addEventListener("keydown",n=>{
if(n.key==="Escape"&&!c("hoja").hidden&&p!=="conectando"){$a();return}if(c("hoja").hidden&&(ka.tecla(n)||Ka.tecla(n)||Aa.tecla(n)||Lt.tecla(n))||ka.abierta()||Ka.abierta()||Aa.abierta()||Lt.abierta())return;let M=/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&document.activeElement.type!=="range",N=!n.ctrlKey&&!n.metaKey&&!n.altKey&&!M&&c("hoja").hidden;if((n.key==="m"||n.key==="M")&&N&&!n.repeat&&ce&&p!=="lista"){Ln();return}if((n.key===
"p"||n.key==="P")&&N&&!n.repeat&&p==="graba"){ka.alternar();return}if((n.key==="e"||n.key==="E")&&N&&ce){va.tecla(!0);return}if(n.shiftKey&&N&&!n.repeat&&!ha.abierta()&&/^Digit[1-9]$/.test(n.code)){n.preventDefault(),va.
son.favorito(Number(n.code.slice(5))-1);return}!n.ctrlKey&&!n.metaKey&&!n.altKey&&c("hoja").hidden&&(ha.abierta()||!M)&&ha.tecla(n)||ha.abierta()||(n.key==="o"||n.key==="O")&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&c("hoja").hidden&&La.alternar()}),document.addEventListener("keyup",n=>{(n.key==="e"||n.key==="E")&&va.tecla(!1)}),window.addEventListener("blur",()=>va.tecla(!1)),se(),c("titulo").value=
f.titulo||"",c("habla").value=f.habla||"",c("vol").value=f.vol,c("kbps").value=String(f.kbps),c("copia").checked=f.copia!==!1,c("anuncia").checked=f.anuncia!==!1,f.usuario&&(c("usuario").value=f.usuario,c("usuario").autocomplete=
"username",c("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&xa("Estás en la dirección antigua. Mejor abre la cabina\
 en "+e.officialHost+".","ojo");let Ao=ii({$:c,WEB:Tn,hoja:yt,cerrarHoja:$a,avisar:n=>At(n,!0),alAire:()=>p==="aire"||p==="volviendo"});Ya&&Zt()&&At("La abriste desde su ícono. Para seguir hablando mientras usas otras ap\
licaciones, ábrela en Safari.",!0),Ut("centro","musica"),Ut("derecha","sonidos"),Ca(),qt(),setTimeout(()=>{lt.abrir("mensajes"),Aa.mira()},1200),window.__afCabina={fase:()=>p,mudo:()=>j,confirmada:()=>ne,nivel:()=>fe,sale:()=>Be,
mesa:()=>ha._(),efectos:()=>va._(),parar:()=>va.son.pararTodo(.1),audifonos:()=>La._(),ausencia:()=>tt._(),marcos:()=>lt._(),grabadora:()=>ka._(),programas:()=>Ka._(),invitados:()=>Aa._(),diario:()=>ft._(),radio:()=>Lt._(),
opciones:()=>Object.assign({},f)}}var ro="af:escribenos",so="af:escribenos:mas";var nr=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],Ts="Escribe tu respuesta",Ms={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},or='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',Cs='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',ks='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',js='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',qs=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${js}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${nr.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${or}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${ks}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function ir(e){let a=document.documentElement,o={},w=$=>{try{return localStorage.getItem($)||o[$]||""}catch{return o[$]||""}},s=($,he)=>{o[$]=he;try{he?localStorage.setItem($,he):localStorage.removeItem($)}catch{}},
C=w(ro),E={};try{E=JSON.parse(w(so)||"{}")||{}}catch{}let l=$=>{Object.assign(E,$),s(so,JSON.stringify(E))},m=null,c=!1,f="saludo",A={},p=new Map,Q=0,S=new Set,_=0,le=!1,oe=!1,ae=600,R=!0,Y={},j=!1,O=null,y=$=>m.querySelector(
$),L=()=>window.innerWidth<760;function te($,he,pe){let ce=new AbortController,Ue=setTimeout(()=>ce.abort(),15e3),r={};return C&&(r["X-Conversacion"]=C),he&&(r["Content-Type"]="application/json"),fetch(e.api+(pe||""),{method:$,
mode:"cors",credentials:"omit",cache:"no-store",headers:r,body:he?JSON.stringify(he):void 0,signal:ce.signal}).then(P=>(P.status===204?Promise.resolve({}):P.json().catch(()=>({}))).then(U=>{if(!P.ok){let v=new Error(U.message||
"No se pudo. Prueba otra vez en un momento.");throw v.suyo=!0,v}return U})).finally(()=>clearTimeout(Ue))}let Ee=()=>{let $=0;return p.forEach(he=>{$=Math.max($,he.id)}),$},ne=()=>{let $=0;return p.forEach(he=>{!he.mio&&
he.id>(E.visto||0)&&$++}),$};function J($,he){he&&(p=new Map);let pe=ne();if(($.mensajes||[]).forEach(ce=>p.set(ce.id,ce)),Q=$.vistoHasta||0,S=new Set($.atendidos||[]),$.maximo&&(ae=$.maximo),R=$.abierto!==!1,m){y(".af-c\
-saludo").textContent=$.saludo||"";let ce=y(".af-c-preg"),Ue=ce.hidden?"":ce.querySelector("span").textContent;ce.hidden=!$.pregunta||!R,ce.querySelector("span").textContent=$.pregunta||"",!$.pregunta&&f==="opinion"&&Ae(
"saludo"),$.pregunta&&$.pregunta!==Ue&&c&&Pe(),!E.nombre&&$.nombre&&l({nombre:$.nombre,lugar:$.lugar||""}),Ie()}ne()>pe&&!c&&e.aviso("Te contestaron en la radio"),ie()}function qe($){if(clearTimeout(_),le||document.hidden)
return Fe();le=!0;let he=Ee();te("GET",null,!$&&he?"?desde="+he:"").then(pe=>{J(pe,$),c&&ia("")},pe=>{c&&$&&!p.size&&ia(navigator.onLine===!1?"Este equipo está sin internet.":pe.suyo?pe.message:"No se pudo abrir la conv\
ersación. Seguimos intentando.")}).then(()=>{le=!1,Fe()})}function Fe(){if(clearTimeout(_),document.hidden)return;let $=c?6e3:C&&Date.now()-(E.escribio||0)<108e5?3e4:0;$&&(_=setTimeout(qe,$))}let Re=$=>{let he=new Date(
$),pe=he.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return he.toDateString()===new Date().toDateString()?pe:he.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+pe},ia=$=>{let he=y(".af-c-\
mal");he.hidden=!$,he.textContent=$||""},Oe=()=>{let $=y(".af-c-lista");return $.scrollHeight-$.scrollTop-$.clientHeight<60},Pe=()=>{let $=y(".af-c-lista");$.scrollTop=$.scrollHeight};function Ie(){let $=Oe(),he=y(".af-c\
-mens"),pe=[...p.values()].sort((Ue,r)=>Ue.id-r.id),ce=JSON.stringify([pe.map(Ue=>Ue.id),Q,[...S],Y]);if(y(".af-c-fuera").hidden=!pe.length,y(".af-c-pie").hidden=!R,he.dataset.huella!==ce){he.dataset.huella=ce,he.textContent=
"";for(let Ue of pe){let r=document.createElement("div"),P=document.createElement("p"),U=document.createElement("small");if(r.className="af-c-m "+(Ue.mio?"mio":"suyo"),P.textContent=Ue.texto,U.textContent=Ue.mio?[Ms[Ue.tipo]||
"",Re(Ue.cuando),S.has(Ue.id)?"Atendido":Ue.id<=Q?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+Re(Ue.cuando),r.append(P,U),he.append(r),Y[Ue.id]){let v=document.createElement("p");v.className="af-c-urge",
/988/.test(Y[Ue.id])?v.innerHTML=or:v.textContent=Y[Ue.id],he.append(v)}}$&&Pe()}}function ie(){let $=document.getElementById("af-escribe"),he=c?0:ne();if(!$)return;$.classList.toggle("af-nuevo",!!he);let pe=$.querySelector(
"small"),ce=he?"Te contestaron. Toca para leer":"Saluda o pide oración";pe.textContent!==ce&&(pe.textContent=ce)}function De(){let $=document.getElementById("af-envivo"),he=a.classList.contains("af-envivo")&&$&&!$.hidden?
[$.querySelector("b"),$.querySelector("span")].map(Ue=>Ue?Ue.textContent.trim():"").filter(Boolean).join(" · "):"",pe=he?"En vivo: "+he:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",ce=document.getElementById(
"af-c-sub");ce.textContent!==pe&&(ce.textContent=pe),m.classList.toggle("af-c-suena",e.sonando())}function Ae($){f=$,m.querySelectorAll("[data-tipo]").forEach(pe=>pe.setAttribute("aria-pressed",String(pe.dataset.tipo===$)));
let he=nr.find(pe=>pe[0]===$);y("textarea").placeholder=he?he[2]:Ts,y(".af-c-pie > .af-c-urge").hidden=$!=="oracion",y("select").value=A[$]||($==="oracion"?"no":"nombre"),y(".af-c-preg").classList.toggle("on",$==="opinio\
n"),Oe()&&requestAnimationFrame(Pe)}function la(){let $=E.sabe&&!j;y(".af-c-quien").hidden=!!$,y(".af-c-soy").hidden=!$,y(".af-c-soy span").textContent=[E.nombre,E.lugar].filter(Boolean).join(" · ")||"Escribes sin nombr\
e",y(".af-c-soy button").textContent=E.nombre?"Cambiar":"Poner mi nombre",y("[name=nombre]").value=E.nombre||"",y("[name=lugar]").value=E.lugar||""}function Xe(){let $=y("textarea");$.style.height="auto",$.style.height=Math.
min($.scrollHeight,132)+"px";let he=$.value.length,pe=y(".af-c-van");pe.hidden=he<ae-100,pe.textContent=he>ae?"Te pasaste por "+(he-ae)+" letras.":"Te quedan "+(ae-he)+" letras.",pe.classList.toggle("mucho",he>ae)}function re(){
let $=window.visualViewport;if(!$||!c)return;let he=L()&&window.innerHeight-$.height>130&&$.scale<1.1;m.classList.toggle("af-c-teclado",he),m.style.setProperty("--abajo",he?Math.max(0,window.innerHeight-$.height-$.offsetTop)+
"px":"0px"),m.style.setProperty("--alto",he?Math.round($.height-6)+"px":""),he&&Pe()}function Ve(){let $=y("textarea"),he=$.value.trim();if(oe)return;if(!he){ia("Escribe algo primero."),$.focus();return}if(he.length>ae)return;
if(!C){let Ue=crypto.getRandomValues(new Uint8Array(32));C=btoa(String.fromCharCode(...Ue)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),s(ro,C)}let pe=y("[name=nombre]").value.trim(),ce=y("[name=lugar]").value.
trim();oe=!0,m.classList.add("af-c-manda"),ia(""),te("POST",{texto:he,tipo:f,nombre:pe,lugar:ce,lectura:y("select").value,web:y(".af-c-web").value}).then(Ue=>{Ue.mensaje&&(p.set(Ue.mensaje.id,Object.assign({mio:!0,tipo:f,
texto:he,cuando:new Date().toISOString()},Ue.mensaje)),Ue.ayuda&&(Y[Ue.mensaje.id]=Ue.ayuda)),$.value="",l({escribio:Date.now(),nombre:pe,lugar:ce,sabe:!0}),j=!1,la(),Xe(),f==="opinion"&&Ae("saludo"),Ie(),Pe()},Ue=>ia(Ue.
suyo?Ue.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{oe=!1,m.classList.remove("af-c-manda"),Fe()})}
function $e($){let he=y(".af-c-fuera");if($==="pide"){he.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',Pe();return}
let pe=()=>{he.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if($==="no")return pe();te("DELETE").then(()=>{C="",s(ro,""),E={},s(so,""),p=new Map,Y={},pe(),la(),Ie(),ie(),e.aviso("\
Tu conversación se borró")},ce=>{pe(),ia(ce.suyo?ce.message:"No se pudo borrar. Prueba otra vez.")})}function Ge(){let $=document.createElement("div");$.innerHTML=qs,m=$.firstElementChild,document.body.append(m);let he=document.
createElement("div");he.id="af-c-sombra",he.onclick=we,m.before(he),m.addEventListener("click",pe=>{let ce=pe.target.closest("button");ce&&(ce.classList.contains("af-c-x")?we():ce.classList.contains("af-c-radio")?(e.tocar(),
setTimeout(De,300)):ce.dataset.tipo?(Ae(ce.dataset.tipo),L()||y("textarea").focus()):ce.dataset.borra?$e(ce.dataset.borra):ce.parentNode.classList.contains("af-c-preg")?(Ae("opinion"),y("textarea").focus()):ce.parentNode.
classList.contains("af-c-soy")&&(j=!0,la(),y("[name=nombre]").focus()))}),y("form").addEventListener("submit",pe=>{pe.preventDefault(),Ve()}),y("textarea").addEventListener("input",()=>{Xe(),ia("")}),y("textarea").addEventListener(
"keydown",pe=>{pe.key==="Enter"&&!pe.shiftKey&&!pe.isComposing&&!L()&&(pe.preventDefault(),Ve())}),y("select").addEventListener("change",()=>{A[f]=y("select").value}),m.addEventListener("keydown",pe=>{pe.key==="Escape"&&
(pe.stopPropagation(),we())}),window.visualViewport&&["resize","scroll"].forEach(pe=>window.visualViewport.addEventListener(pe,re)),Ae("saludo"),la()}function D(){if(c)return;m||Ge(),O=document.activeElement,c=!0;let $=document.
getElementById("af-toast");$&&$.classList.remove("show"),m.hidden=!1,a.classList.add("af-chat-abierto"),De(),Ie(),Pe(),ie(),re(),L()?m.querySelector(".af-c-x").focus({preventScroll:!0}):y("textarea").focus(),_e(),qe(!0)}
function we(){c&&(_e(),c=!1,m.hidden=!0,a.classList.remove("af-chat-abierto"),ie(),Fe(),O&&O.focus&&O.focus({preventScroll:!0}))}function _e(){let $=Ee();$>(E.visto||0)&&l({visto:$})}function Qe(){if(document.getElementById(
"af-escribe"))return;let $=document.querySelector(".public-page .radio-control-play-button");if(!$)return;let he=document.createElement("button");he.id="af-escribe",he.type="button",he.innerHTML=Cs+'<span><b>Escríbenos</\
b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>',he.onclick=D,$.after(he),ie()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(_);return}(c||C&&Date.now()-
(E.escribio||0)<108e5)&&qe()}),setInterval(()=>{c&&(De(),_e())},1e3),C&&qe(!0),{poner:Qe,abrir:D,cerrar:we,abierta:()=>c,ocupado:()=>c||!!(m&&y("textarea").value.trim())}}var lo="af:oyente",Ls="af:escribenos";var rr="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",sr=e=>{let a=new Uint8Array(e);return(window.crypto||window.msCrypto).getRandomValues(a),Array.from(a,o=>rr[o%rr.length]).join("")};function zs(e,a){let o=/iPad/.
test(e)||/Macintosh/.test(e)&&a>1,w=/Android/.test(e);return{tipo:o||w&&!/Mobile/.test(e)?"tableta":w||/iPhone|iPod/.test(e)?"telefono":"computadora",sistema:o?"iPad":/iPhone|iPod/.test(e)?"iPhone":w?"Android":/CrOS/.test(
e)?"ChromeOS":/Windows/.test(e)?"Windows":/Macintosh/.test(e)?"Mac":/Linux/.test(e)?"Linux":""}}function lr(e){let a={},o=R=>{try{return localStorage.getItem(R)||a[R]||""}catch{return a[R]||""}},w=o(lo),s="",C="",E=0,l=0,
m=0,c=0,f=!1,A=!navigator.webdriver&&!!window.fetch,p=0;/^[A-Za-z0-9_-]{32}$/.test(w)||(w="");let Q=()=>{if(!w){w=sr(32),a[lo]=w;try{localStorage.setItem(lo,w)}catch{}}return w},S=zs(navigator.userAgent,navigator.maxTouchPoints||
0),_="";try{_=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}function le(R,Y){m=Date.now();let j={aparato:Q(),rato:C,s:Math.round(E),zona:_,tipo:S.tipo,sistema:S.sistema,en:e.en(),fin:!!R};s&&(j.pase=s);let O=!Y&&
!f?o(Ls):"",y={"Content-Type":"text/plain"};O&&(y["X-Conversacion"]=O);let L=C;try{fetch(e.api,{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",keepalive:!O,headers:y,body:JSON.stringify(j)}).then(te=>{te.ok?
(p++,O&&L===C&&(f=!0)):(te.status===404||te.status===403)&&(A=!1)},()=>{})}catch{}}function oe(R){C&&m&&le(!0,R),C="",E=m=c=0,f=!1}function ae(){if(!A)return;let R=Date.now();e.suena()?(C?E+=Math.min(6e4*1.5,R-l)/1e3:(C=
sr(16),E=0),c=0,(m?R-m>=6e4:E>=4)&&le()):C&&(c||(c=R),(!e.quiere()||R-c>9e4)&&oe()),l=R}return setInterval(ae,1e3),window.addEventListener("pagehide",()=>{A&&(ae(),oe(!0))}),{pase:R=>{let Y=typeof R=="string"&&R.length<=
200?R:"";Y&&Y!==s&&(s=Y,C&&m&&le())},_:()=>({rato:C,s:E,mando:m,mandados:p,conto:f,sirve:A,pase:!!s,aparato:S,zona:_})}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="37";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var g="";try{var t=location.ancestorOrigins;t&&t.length&&(g=t[0])}catch{}if(!g)try{g=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(g)?g:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(g){g.preventDefault(),window.__afInstallPrompt=
g;var t=document.getElementById("af-cta-install");t&&t.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),w=/[?&]afforce=1/.test(location.search),s=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);s&&document.documentElement.classList.add("af-account");var C="Vol\
vemos en un momento";s||(function(){var g=window.vueComponent;function t(u){return typeof u!="function"?u:function(T,k){try{k.locale="es_ES",k.localeShort="es",k.localeWithDashes="es-US";var I=k.componentProps&&k.componentProps.
player;I&&!I.offlineText&&(I.offlineText=C)}catch{}return u.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return g},set:function(u){g=t(u)}}),g&&(window.vueComponent=
g)}catch{}})();var E=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),l=E&&/[?&]original=1/.test(location.search),m=E&&!l,c=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),f=!s&&/^(embed|history|embed-requests)$/.test(c),A=!s&&/^(podcasts?|ondemand)(\/|$)/.test(c);if(f?document.documentElement.classList.add("af-widget"):A?document.documentElement.classList.add("af-segunda"):!s&&!E&&
document.documentElement.classList.add("af-radio"),c==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(m){document.documentElement.classList.add("af-cabina");var p=function(){var g=document.
getElementById("webdj");return g&&(g.id="webdj-original",g.hidden=!0),!!g};if(!p()){var Q=new MutationObserver(function(){p()&&Q.disconnect()});Q.observe(document.documentElement,{childList:!0,subtree:!0})}}var S=(function(){
try{return window.self!==window.top}catch{return!0}})();S&&document.documentElement.classList.add("af-embedded");var _=!S&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);_&&document.documentElement.classList.add("af-standalone");var le=!1,oe=null,ae="";if(S){window.addEventListener("message",function(g){if(!(g.source!==window.parent||g.origin!==e.webOrigin)){var t=g.data;t&&t.af==="w\
eb"&&t.tipo==="hola"?le=!0:t&&t.af==="web"&&t.tipo==="pase"&&(ae=t.pase,oe&&oe.pase(ae))}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function R(g){if(!le)return!1;try{return window.parent.
postMessage({af:"radio",tipo:"ir",ruta:g},e.webOrigin),!0}catch{return!1}}function Y(g){try{window.open(g,"_blank","noopener")}catch{}}(function(){var g=document.querySelector('meta[name="theme-color"]');g||(g=document.createElement(
"meta"),g.name="theme-color",document.head.appendChild(g)),g.content=e.themeColor,s||(document.title=E?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var j=(function(){var g,t,u,T,k=0,
I=!1,se=0,G=0,F,X,me,Te,fe,ue=[],Ze=0,ra=.75,fa=.75,wa=12,ya=new Float32Array(wa*3),ja=1e3/30,Da=!1,Oa="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Ra=["precision highp floa\
t;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+wa+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*437\
58.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float \
fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," floa\
t m=M(uv);"," float th=0.0;"," for(int i=0;i<"+wa+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1))\
;"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5\
)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," \
col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,\
0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0\
,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function d(Se,Ye){var aa=t.createShader(Se);return t.shaderSource(aa,Ye),t.compileShader(aa),t.getShaderParameter(aa,t.COMPILE_STATUS)?aa:(console.warn("[af13]",t.getShaderInfoLog(aa)),null)}function x(){var Se=d(t.VERTEX_SHADER,
Oa),Ye=d(t.FRAGMENT_SHADER,Ra);if(!Se||!Ye||(u=t.createProgram(),t.attachShader(u,Se),t.attachShader(u,Ye),t.linkProgram(u),!t.getProgramParameter(u,t.LINK_STATUS)))return!1;t.useProgram(u);var aa=t.createBuffer();t.bindBuffer(
t.ARRAY_BUFFER,aa),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);var Le=t.getAttribLocation(u,"p");return t.enableVertexAttribArray(Le),t.vertexAttribPointer(Le,2,t.FLOAT,!1,0,0),F=t.
getUniformLocation(u,"uTime"),X=t.getUniformLocation(u,"uTrail"),me=t.getUniformLocation(u,"uAspect"),Te=t.getUniformLocation(u,"uBoost"),T=t.createTexture(),t.bindTexture(t.TEXTURE_2D,T),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,
t.RGBA,t.UNSIGNED_BYTE,Co()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(
t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.uniform1i(t.getUniformLocation(u,"uMask"),0),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),!0}function H(Se){if(fe=Se,g=document.createElement("canvas"),g.
id="af-firetext-canvas",t=g.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!t||!x())return t=null,!1;Se.appendChild(g),ee(),window.addEventListener("resize",ee,{passive:!0}),g.addEventListener("webglco\
ntextlost",function(aa){aa.preventDefault(),Da=!0,Ne(),fe.classList.remove("af-arde")}),g.addEventListener("webglcontextrestored",function(){Da=!1,x()&&(ee(),a?Be():document.hidden||ze())});function Ye(aa,Le){var na=fe.getBoundingClientRect(),
Ke=(aa-na.left)/na.width,b=1-(Le-na.top)/na.height;Ke<-.1||Ke>1.1||b<-.1||b>1.1||(ue.unshift({x:Ke,y:b,s:1}),ue.length>wa&&(ue.length=wa),Ze=performance.now())}return window.addEventListener("pointermove",function(aa){Ye(
aa.clientX,aa.clientY)},{passive:!0}),window.addEventListener("touchmove",function(aa){var Le=aa.touches[0];Le&&Ye(Le.clientX,Le.clientY)},{passive:!0}),!0}function ee(){if(g){var Se=Math.min(window.devicePixelRatio||1,o?
3:2),Ye=g.clientWidth||700,aa=g.clientHeight||350;g.width=Math.round(Ye*Se),g.height=Math.round(aa*Se),t.viewport(0,0,g.width,g.height),me&&(t.useProgram(u),t.uniform1f(me,Ye/aa))}}function Ce(Se){if(I&&(w?k=setTimeout(function(){
Ce(performance.now())},50):k=requestAnimationFrame(Ce),!(!w&&Se-G<ja))){G=Se,se||(se=Se);var Ye=(Se-se)/1e3;ra+=(fa-ra)*.06,Se-Ze>2200&&(ue.unshift({x:.5+.38*Math.sin(Ye*.5),y:.62+.18*Math.sin(Ye*.33+1.7),s:.6}),ue.length>
wa&&(ue.length=wa));for(var aa=0;aa<wa;aa++){var Le=ue[aa];Le?(Le.s*=.945,ya[aa*3]=Le.x,ya[aa*3+1]=Le.y,ya[aa*3+2]=Le.s):ya[aa*3+2]=0}t.uniform1f(F,Ye),t.uniform1f(Te,ra),t.uniform3fv(X,ya),t.drawArrays(t.TRIANGLE_STRIP,
0,4),fe.classList.add("af-arde")}}function ze(){I||!t||Da||(I=!0,G=0,w?k=setTimeout(function(){Ce(performance.now())},30):k=requestAnimationFrame(Ce))}function Ne(){w||(I=!1,k&&(cancelAnimationFrame(k),clearTimeout(k)),k=
0)}function Be(){!t||Da||(t.uniform1f(F,6),t.uniform1f(Te,.9),ya[0]=.5,ya[1]=.6,ya[2]=.9,t.uniform3fv(X,ya),t.drawArrays(t.TRIANGLE_STRIP,0,4),fe.classList.add("af-arde"))}return{mount:function(Se){Se.setAttribute("role",
"img"),Se.setAttribute("aria-label","Avivando el Fuego"),Se.innerHTML=zn("grande");var Ye=!1;try{Ye=H(Se)}catch{}Ye&&(a?Be():ze())},play:function(){a||ze()},pause:Ne,setIntensity:function(Se){fa=.55+Math.max(0,Math.min(1,
Se))*.75}}})(),O=(function(){var g=28,t=[],u,T=0,k=!1,I=0;function se(F){u=document.createElement("div"),u.id="af-viz";for(var X=0;X<g;X++){var me=document.createElement("span");me.className="af-viz-bar",u.appendChild(me),
t.push(me)}F.appendChild(u)}function G(){if(k){var F=0;I+=.06;for(var X=0;X<g;X++){var me=.45+.4*Math.sin(I+X*.5)*Math.sin(I*.7+X);me=.15+Math.abs(me)*.85,t[X].style.transform="scaleY("+me.toFixed(3)+")",F+=me}j.setIntensity(
F/g||0),w?T=setTimeout(G,90):T=requestAnimationFrame(G)}}return{mount:function(F){se(F)},play:function(){k||(k=!0,G())},pause:function(){w||(k=!1,T&&(cancelAnimationFrame(T),clearTimeout(T)),T=0)}}})();function y(g){var t=document.
createElement("div");return t.innerHTML=g.trim(),t.firstChild}var L='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="\
M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',te='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-h\
idden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Ee='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" st\
roke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',ne='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" str\
oke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" \
r="1"/></svg>',J='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></sv\
g>',qe='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id\
="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+ne+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+L+'<span>Ministe\
rio</span></a><button id="af-cta-share" type="button">'+te+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+Ee+"<span>Instalar app</span></button></div></header>",Fe='<div id="af-np" class="af-\
overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p>\
<div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',Re='<div id="af-inst" class="af-overlay"><div class="af-s\
heet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af\
-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><l\
i>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></d\
iv><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</\
li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).<\
/li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',ia='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cer\
rar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button \
class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-can\
cel" type="button" hidden>Quitar el temporizador</button></div></div>',Oe='<div id="af-toast" role="status" aria-live="polite"></div>',Pe='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del min\
isterio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-mini\
stry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+L+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></se\
ction>',Ie=(function(){var g=[1e3,2e3,4e3,8e3,15e3,3e4],t=12e3,u=15e3,T=2e4,k="/listen/"+e.shortcode+"/",I="/hls/"+e.shortcode+"/",se={normal:[["mp3",k+"radio.mp3"],["hls",I+"aac_hifi.m3u8"],["aac",k+"ligero.aac"]],ligero:[
["aac",k+"ligero.aac"],["hls",I+"aac_lofi.m3u8"],["mp3",k+"radio.mp3"]]},G=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,F={},X=0;(function(){try{var Je=JSON.parse(localStorage.
getItem("af:senal")||"null");Je&&Je.ua===navigator.userAgent&&Je.no.forEach(function(oa){F[oa]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(F.mp3=2)})();var me=null,Te=!1,fe="idle",ue=0,Ze=0,ra=0,fa=0,wa=0,ya=0,
ja=0,Da=-1,Oa=0,Ra=x(),d=[];function x(){try{var Je=localStorage.getItem("af:calidad");if(Je==="normal"||Je==="ligero")return Je}catch{}var oa=navigator.connection;return oa&&(oa.saveData||/(^|-)(2g|3g)$/.test(String(oa.
effectiveType||"")))?"ligero":"normal"}function H(){for(var Je=[],oa=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),ba=0;ba<oa.length;ba++)oa[ba]&&Je.indexOf(oa[ba])<
0&&Je.push(oa[ba]);return Je}function ee(){for(var Je=se[Ra],oa=0;oa<Je.length;oa++)if(!F[Je[oa][0]])return Je[oa];return F={},Je[0]}function Ce(Je){if(Te){F[ee()[0]]=Je;for(var oa=0,ba=se[Ra];oa<ba.length;oa++)if(!F[ba[oa][0]]){
aa();return}ye()}}function ze(){var Je=H(),oa=ee(),ba=Je[Ze%Je.length]+oa[1];return oa[0]==="hls"?ba:ba+"?af="+Date.now()}function Ne(Je){fe!==Je&&(fe=Je,Be())}function Be(){for(var Je=0;Je<d.length;Je++)try{d[Je](fe)}catch{}}
function Se(){return g[Math.min(Math.max(ue,1)-1,g.length-1)]}function Ye(){return me||(me=new Audio,me.preload="none",me.setAttribute("playsinline",""),me.addEventListener("playing",Le),me.addEventListener("timeupdate",
Ke),me.addEventListener("waiting",q),me.addEventListener("stalled",q),me.addEventListener("progress",function(){!X&&me.readyState===0&&(X=setTimeout(function(){me.readyState===0&&Ce(2)},G))}),me.addEventListener("error",
function(){me.getAttribute("src")&&(Te&&ee()[0]==="hls"?Ce(1):ye())}),me.addEventListener("ended",function(){ye()}),me.addEventListener("pause",xe),Ea(),me)}function aa(){if(clearTimeout(ra),clearTimeout(fa),clearTimeout(
X),ra=X=0,!!Te){if(Ye(),navigator.onLine===!1){Ne("offline");return}Ne(ue?"reconnecting":"connecting"),Oa=Date.now()+1500;try{me.pause()}catch{}me.src=ze(),ja=Date.now(),Da=-1;var Je=null;try{Je=me.play()}catch{}Je&&Je.catch&&
Je.catch(function(oa){if(Te){var ba=oa&&oa.name;if(ba!=="AbortError"){if(ba==="NotAllowedError"){Ne("tap");return}ye()}}}),fa=setTimeout(ye,u),Z()}}function Le(){clearTimeout(fa),ja=Date.now(),Ne("playing"),na(),clearTimeout(
wa),ue&&(wa=setTimeout(function(){ue=0,Be()},T))}function na(){var Je=[];for(var oa in F)F[oa]===2&&Je.push(oa);try{Je.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:Je}))}catch{}}function Ke(){
var Je=me.currentTime;Je!==Da&&(Da=Je,ja=Date.now(),Te&&(fe==="buffering"||fe==="reconnecting"||fe==="connecting")&&!me.paused&&Ne("playing"))}var b=0;function q(){b||!Te||fe!=="playing"||me.readyState>2||(b=setTimeout(function(){
b=0,Te&&fe==="playing"&&me.readyState<3&&Ne("buffering")},450))}function Z(){clearInterval(ya),ya=setInterval(function(){if(!Te){clearInterval(ya),ya=0;return}(fe==="playing"||fe==="buffering")&&Date.now()-ja>t&&ye()},2e3)}
function ye(){if(Te&&!(fe==="reconnecting"&&ra)){clearTimeout(fa),clearTimeout(wa),clearTimeout(X);for(var Je in F)F[Je]===1&&delete F[Je];if(ue++,Ze++,navigator.onLine===!1){Ne("offline");return}Ne("reconnecting"),ra=setTimeout(
aa,Se())}}function xe(){!Te||Date.now()<Oa||fe==="reconnecting"&&ra||(clearTimeout(fa),ue++,Ne("reconnecting"),ra=setTimeout(aa,ue<=1?1500:Se()))}function ke(){Te=!0,ue=0,Ze=0,Ye(),aa(),De.manejar(),De.actualizar()}function ta(){
if(Te=!1,clearTimeout(ra),clearTimeout(fa),clearTimeout(wa),clearTimeout(X),clearInterval(ya),ra=fa=wa=ya=0,me){Oa=Date.now()+1500;try{me.pause()}catch{}me.removeAttribute("src");try{me.load()}catch{}}Ne(me?"paused":"idl\
e")}function ma(){Te&&fe!=="tap"?ta():ke()}function ga(Je){if(!(Je!=="normal"&&Je!=="ligero")){try{localStorage.setItem("af:calidad",Je)}catch{}Je!==Ra&&(Ra=Je,Ze=0,Te&&(ue=0,aa()),Be())}}function Ea(){if(me){var Je=document.
querySelector('.radio-control-volume-slider input[type="range"]');if(Je){var oa=Number(Je.value)/(Number(Je.max)||100);isFinite(oa)&&(me.volume=Math.max(0,Math.min(1,oa)))}var ba=document.querySelector(".radio-control-vo\
lume button");if(ba){var Ua=String(ba.getAttribute("aria-label")||ba.getAttribute("title")||"").toLowerCase();me.muted=!!Ua&&!/^(silenciar|mute)/.test(Ua)}}}function Va(Je){var oa=Je.closest&&Je.closest(".dropdown");if(oa){
var ba=oa.querySelector(".dropdown-toggle"),Ua=oa.querySelector(".dropdown-menu");ba&&(ba.classList.remove("show"),ba.setAttribute("aria-expanded","false")),Ua&&Ua.classList.remove("show")}}var qa={connecting:"Conectando\
 con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Na(){var Je=document.documentElement,oa=Te&&fe!==
"tap";Je.classList.toggle("af-sonando",oa),Je.classList.toggle("af-ocupado",oa&&fe!=="playing");var ba=document.querySelector(".radio-control-play-button");if(ba){var Ua=oa?"Pausar la radio":"Escuchar la radio",Vt=oa?fe===
"playing"?"Detener":fe==="offline"?"Sin internet":fe==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";ba.getAttribute("data-af")!==Vt&&ba.setAttribute("data-af",Vt),ba.getAttribute("aria-label")!==Ua&&(ba.setAttribute(
"aria-label",Ua),ba.setAttribute("title",Ua))}var Xa=document.getElementById("af-estado"),Kt=document.querySelector(".radio-controls");if(!Xa&&Kt&&(Xa=y('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),Kt.
insertAdjacentElement("afterend",Xa)),Xa){var st=Te?fe==="reconnecting"?ue>2?"Se cortó la señal · reconectando sola (intento "+ue+")…":"Se cortó la señal · volviendo a conectar…":qa[fe]||"":"";Xa.textContent!==
st&&(Xa.textContent=st),Xa.hidden=!st}var vt=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(vt&&vt.firstChild&&vt.firstChild.nodeType===3){var gt=Ra==="ligero"?"Ahorra datos":"Calidad normal";
vt.firstChild.nodeValue!==gt&&(vt.firstChild.nodeValue=gt)}}function Fa(){document.addEventListener("click",function(oa){var ba=oa.target;if(!(!ba||!ba.closest)){if(ba.closest(".radio-control-play-button")){oa.preventDefault(),
oa.stopImmediatePropagation(),ma();return}var Ua=ba.closest(".radio-control-select-stream .dropdown-item");if(Ua){oa.preventDefault(),oa.stopImmediatePropagation(),ga(/ahorra|ligero|64\s?kbps|\.aac/i.test(Ua.textContent||
"")?"ligero":"normal"),Va(Ua),Na();return}ba.closest(".radio-control-volume button")&&setTimeout(Ea,0)}},!0),document.addEventListener("input",function(oa){oa.target&&oa.target.closest&&oa.target.closest(".radio-control-\
volume-slider")&&Ea()},!0),window.addEventListener("online",function(){Te&&fe!=="playing"&&(ue=Math.max(ue,1),aa())}),window.addEventListener("offline",function(){Te&&fe!=="playing"&&(clearTimeout(ra),ra=0,Ne("offline"))});
function Je(){document.hidden||!Te||(fe==="reconnecting"||fe==="offline"||me&&me.paused&&fe!=="tap"||(fe==="playing"||fe==="buffering")&&Date.now()-ja>t)&&(ue=Math.max(ue,1),aa())}document.addEventListener("visibilitycha\
nge",Je),window.addEventListener("pageshow",Je),window.addEventListener("focus",Je),d.push(function(){Na(),De.actualizar()})}return{instalar:Fa,play:ke,pause:ta,toggle:ma,pintar:Na,ponerCalidad:ga,estado:function(){return fe},
sonando:function(){return Te&&fe!=="tap"},calidad:function(){return Ra},_audio:function(){return me},_intento:function(){return ue},_forma:function(){return ee()[0]}}})();function ie(g){return String(g||"").replace(/\|/g,
" ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi," ").replace(/\s{2,}/g," ").replace(
/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var De=(function(){var g="mediaSession"in navigator?navigator.mediaSession:null,t="",u=null,T=0;function k(){if(!g)return;function F(X,me){try{g.setActionHandler(X,me)}catch{}}
F("play",function(){Ie.play()}),F("pause",function(){Ie.pause()}),F("stop",function(){Ie.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(X){F(X,null)})}function I(){var F=Ge();
return u&&(!F.title||u.at>Date.now()-3e4)&&(F={title:u.title||F.title,artist:u.artist||F.artist,art:u.art||F.art}),F}function se(){if(g){var F=I(),X=ie(F.title)||e.station,me=ie(F.artist)||(F.title?e.station:e.tagline),Te=F.
art||e.logo,fe=X+"|"+me+"|"+Te,ue=g.metadata,Ze=!!ue&&ue.title===X&&ue.artist===me&&!!ue.artwork&&ue.artwork.length===6;if((fe!==t||!Ze)&&typeof window.MediaMetadata=="function")try{g.metadata=new window.MediaMetadata({title:X,
artist:me,album:e.station,artwork:[96,128,192,256,384,512].map(function(ra){return{src:Te,sizes:ra+"x"+ra}})}),t=fe}catch{}try{g.playbackState=Ie.sonando()?"playing":Ie.estado()==="idle"?"none":"paused"}catch{}clearTimeout(
T),Ie.sonando()&&(T=setTimeout(G,2e4))}}function G(){!window.fetch||!Ie.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(F){return F.json()}).then(function(F){var X=F&&F.now_playing&&F.now_playing.
song;X&&(u={title:X.title||X.text||"",artist:X.artist||"",art:X.art||"",at:Date.now()})}).catch(function(){}).then(se)}return{manejar:k,actualizar:se,consultar:G}})();!s&&!E&&Ie.instalar(),window.__afRadio=Ie;function Ae(){
var g=navigator.userAgent;return/iPhone|iPad|iPod/i.test(g)?"ios":/Android/i.test(g)?"android":"desktop"}var la='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-l\
inejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Xe=(function(){var g=0;function t(F){var X=String(F.title||F.name||"").trim();return F.
type==="streamer"?/@/.test(X)||!X?"Programa en vivo":X:/^pr[eé]dicas programadas/i.test(X)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(X)?"Adoración y ministración":/^alabanza y coros/i.test(X)?"A\
labanza y coros":X}function u(F){return new Date(F).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function T(F){var X=new Date(F),me=new Date,Te=new Date(Date.now()+
864e5);return X.toDateString()===me.toDateString()?"Hoy":X.toDateString()===Te.toDateString()?"Mañana":X.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(fe){return fe.toUpperCase()})}function k(F){var X=[];
return F.slice().sort(function(me,Te){return me.start_timestamp-Te.start_timestamp}).forEach(function(me){var Te=me.start_timestamp*1e3,fe=Math.ceil(me.end_timestamp/300)*3e5,ue=t(me),Ze=X[X.length-1];if(Ze&&Ze.n===ue&&Te<=
Ze.f+6e4){Ze.f=Math.max(Ze.f,fe);return}X.push({n:ue,a:Te,f:fe,vivo:me.type==="streamer"})}),X}function I(F){var X=document.getElementById("af-prog-lista"),me=Date.now(),Te="";X&&(X.textContent="",k(F).filter(function(fe){
return fe.f>me}).forEach(function(fe){var ue=fe.a<=me+6e4,Ze=ue?"Ahora":T(fe.a);if(Ze!==Te){var ra=document.createElement("li");ra.className="af-dia",ra.textContent=Ze,X.appendChild(ra),Te=Ze}var fa=document.createElement(
"li"),wa=document.createElement("b"),ya=document.createElement("span");if(fa.className="af-bloque"+(ue?" on":"")+(fe.vivo?" vivo":""),wa.textContent=fe.n,ya.textContent=(ue?"Hasta las ":u(fe.a)+" a ")+u(fe.f),fa.appendChild(
wa),fa.appendChild(ya),ue){var ja=document.createElement("i");ja.style.width=Math.min(100,Math.max(3,(me-fe.a)/(fe.f-fe.a)*100))+"%",fa.appendChild(ja)}X.appendChild(fa)}),X.children.length||se("Música cristiana las 24 h\
oras."))}function se(F){var X=document.getElementById("af-prog-lista");if(X){X.textContent="";var me=document.createElement("li");me.className="af-dia",me.textContent=F,X.appendChild(me)}}function G(){_e("af-prog"),!(Date.
now()-g<6e4)&&(g||se("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(F){return F.ok?F.json():Promise.reject()}).then(function(F){g=Date.now(),I(F)}).
catch(function(){g=0,se("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:G}})(),re='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-clo\
se="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',Ve=null;function $e(){if(!(s||l||document.getElementById(
"af-hero"))){var g=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(f){we(),setInterval(function(){Ie.pintar(),De.actualizar()},1500);return}if(m){tr({CFG:e,letras:zn("chico"),donde:g,
limpiarTitulo:ie,movil:o});return}g.insertAdjacentElement("afterbegin",y(qe)),document.body.appendChild(y(re)),A&&document.getElementById("af-hero").appendChild(y('<a id="af-volver" href="/public/'+e.shortcode+'">Volver \
a la radio</a>')),document.body.appendChild(y(Fe)),document.body.appendChild(y(Re)),document.body.appendChild(y(ia)),document.body.appendChild(y(Oe)),S||document.body.appendChild(y(Pe)),j.mount(document.getElementById("a\
f-firetext")),O.mount(document.getElementById("af-viz-mount")),a||O.play();var t=Ae(),u=document.querySelector('.af-tab[data-tab="'+t+'"]'),T=document.querySelector('.af-pane[data-pane="'+t+'"]');if(u&&u.classList.add("a\
ctive"),T&&T.classList.add("active"),Ve=ir({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:P,sonando:function(){return Ie.sonando()},tocar:function(){Ie.toggle()}}),oe=lr({api:(window.AF_WEB||e.webOrigin)+
"/api/radio/escucha",quiere:function(){return Ie.sonando()},suena:function(){return Ie.estado()==="playing"},en:function(){return/\bAvivandoApp\b/.test(navigator.userAgent)?"app":le?"web":"radio"}}),ae&&oe.pase(ae),he(),
we(),Me(),!S&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}pe.open()}if(location.hash==="#escribenos"){try{history.replaceState(
history.state,"",location.pathname+location.search)}catch{}Ve.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Xe.abrir()}if(!S&&location.hash===
"#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}_||_e("af-inst")}}}function Ge(){function g(T){var k=document.querySelector(T);return k?(k.innerText||"").trim():""}var t=document.
querySelector("img.album_art"),u=g(".now-playing-title");return u===C&&(u=""),{title:u,artist:g(".now-playing-artist"),art:t?t.src:""}}function D(){var g=Ge();document.getElementById("af-np-art").src=g.art||"",document.getElementById(
"af-np-title").textContent=g.title||"—",document.getElementById("af-np-artist").textContent=g.artist||""}function we(){De.manejar(),De.actualizar(),Ie.pintar()}function _e(g){var t=document.getElementById(g);t&&(g==="a\
f-np"&&(D(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(D,1500)),t.classList.add("show"),document.body.style.overflow="hidden")}function Qe(g){var t=document.getElementById(g);t&&(t.classList.
remove("show"),document.body.style.overflow="",g==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function $(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.
userChoice.then(function(){window.__afInstallPrompt=null})),_e("af-inst")}function he(){document.addEventListener("click",function(g){var t=g.target.closest&&g.target.closest("a.album-art");if(t){g.preventDefault(),_e("a\
f-np");return}if(g.target.closest&&g.target.closest("#af-cta-install")){if(g.preventDefault(),S){Y(e.radioUrl+"#instalar");return}$();return}if(g.target.closest&&g.target.closest("#af-cta-share")){g.preventDefault(),v();
return}if(g.target.closest&&g.target.closest("#af-cta-games")){if(g.preventDefault(),R(e.webGames))return;if(S){Y(e.radioUrl+"#juegos");return}pe.open();return}if(g.target.closest&&g.target.closest("#af-cta-ministry")&&R(
e.webMinistry)){g.preventDefault();return}if(g.target.closest&&g.target.closest("#af-games-x")){g.preventDefault(),pe.close(!0);return}if(g.target.closest&&g.target.closest("#af-games-play")){g.preventDefault();var u=document.
querySelector(".radio-control-play-button");u&&u.click(),setTimeout(pe.sync,250);return}if(g.target.closest&&g.target.closest("#af-prog-chip")){g.preventDefault(),Xe.abrir();return}if(g.target.closest&&g.target.closest("\
#af-timer-chip")){g.preventDefault();var T=document.getElementById("af-timer-cancel");T&&(T.hidden=!sa.end),_e("af-timer");return}var k=g.target.closest&&g.target.closest(".af-opt");if(k){K(parseInt(k.getAttribute("data-\
min"),10));return}if(g.target.closest&&g.target.closest("#af-timer-cancel")){W(!1);return}var I=g.target.getAttribute&&g.target.getAttribute("data-close");if(I){Qe(I);return}if(g.target.classList&&g.target.classList.contains(
"af-overlay")){Qe(g.target.id);return}var se=g.target.getAttribute&&g.target.getAttribute("data-tab");if(se){document.querySelectorAll(".af-tab").forEach(function(F){F.classList.remove("active")}),document.querySelectorAll(
".af-pane").forEach(function(F){F.classList.remove("active")}),g.target.classList.add("active");var G=document.querySelector('.af-pane[data-pane="'+se+'"]');G&&G.classList.add("active")}}),document.addEventListener("keyd\
own",function(g){g.key==="Escape"&&(Qe("af-np"),Qe("af-inst"),Qe("af-timer"))})}var pe=(function(){var g=null,t=!1,u=0;function T(){if(g){var se=da(),G=document.getElementById("af-games-play");G&&(G.classList.toggle("on",
se),G.setAttribute("aria-label",se?"Pausar la radio":"Seguir la radio"));var F=Ge(),X=document.getElementById("af-games-np");X&&(X.querySelector("span").textContent=se?"La radio sigue sonando":"La radio está en pausa",X.
querySelector("b").textContent=F.title?F.title+(F.artist?" · "+F.artist:""):"")}}function k(){if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(g=g||document.getElementById("af-games"),
!(!g||t)){var se=document.getElementById("af-games-frame");if(!se.firstChild){var G=document.createElement("iframe");G.src=e.gamesUrl,G.title="Juegos del ministerio",G.setAttribute("allow","fullscreen; autoplay; gamepad;\
 screen-wake-lock; clipboard-write"),G.setAttribute("allowfullscreen",""),se.appendChild(G)}g.hidden=!1,t=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}T(),clearInterval(
u),u=setInterval(T,2e3)}}function I(se){if(!(!g||!t)&&(g.hidden=!0,t=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(u),u=0,se))try{history.state&&history.state.afGames&&history.back()}catch{}}
return window.addEventListener("popstate",function(){t&&I(!1)}),{open:k,close:I,sync:T}})(),ce=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function Ue(){
for(var g=document.querySelectorAll(".radio-control-select-stream"),t=0;t<g.length;t++)for(var u=document.createTreeWalker(g[t],NodeFilter.SHOW_TEXT,null),T;T=u.nextNode();){var k=(T.nodeValue||"").trim();if(k){for(var I=0;I<
ce.length;I++)if(ce[I][0].test(k)){k!==ce[I][1]&&(T.nodeValue=ce[I][1]);break}}}}var r=0;function P(g){var t=document.getElementById("af-toast");t&&(t.textContent=g,t.classList.add("show"),clearTimeout(r),r=setTimeout(function(){
t.classList.remove("show")},3400))}function U(){var g=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){P("Enlace copiado: "+
g)},function(){P("Comparte: "+g)}):P("Comparte: "+g)}function v(){var g={title:e.station,text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(g).catch(function(t){(!t||t.
name!=="AbortError")&&U()});return}U()}function de(){Ve&&Ve.poner();var g=document.querySelector(".public-page .card .card-body.buttons");if(g){document.getElementById("af-next")||(g.insertAdjacentElement("afterbegin",y(
'<p id="af-next" hidden><span>A continuación</span><b></b></p>')),ve="",je()),document.getElementById("af-timer-chip")||(g.appendChild(y('<button id="af-timer-chip" type="button">'+J+"<span>Temporizador</span></button>")),
z()),document.getElementById("af-prog-chip")||g.appendChild(y('<button id="af-prog-chip" type="button">'+la+"<span>Programación</span></button>"));var t=g.querySelector('a:not([href$=".pls"]) span');t&&t.textContent!=="\
Historial"&&(t.textContent="Historial")}}var ve="";function je(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(g){return g.json()}).then(function(g){ca.poner(g);var t=g&&
!(g.live&&g.live.is_live)&&g.playing_next&&g.playing_next.song,u=document.getElementById("af-next");if(u){var T=t?t.title?t.title+(t.artist?" · "+t.artist:""):t.text||"":"";T&&T!==ve&&(u.querySelector("b").textContent=T,
ve=T),u.hidden=!T}}).catch(function(){})}var ca=(function(){var g="";function t(u){var T=u&&u.live&&u.live.is_live,k=T&&u.now_playing&&u.now_playing.song||{},I=T&&!/@/.test(u.live.streamer_name||"")?ie(u.live.streamer_name):
"",se=T?ie(k.title):"",G=T?ie(k.artist):"";(/^en vivo\b/i.test(se)||se===e.station)&&(se="");var F=T?"v|"+I+"|"+se+"|"+G:"";if(F!==g){g=F,document.documentElement.classList.toggle("af-envivo",!!T);var X=document.querySelector(
"#af-live b"),me=document.getElementById("af-envivo"),Te=document.querySelector(".af-np-live b");if(X&&(X.textContent=T?"EN VIVO AHORA":"AL AIRE · 24/7"),Te&&(Te.textContent=T?"EN VIVO AHORA":"AL AIRE"),me&&(me.textContent=
"",me.hidden=!T,T)){var fe=document.createElement("b");fe.textContent=se||"Estamos en vivo",me.appendChild(fe);var ue=G||I;if(ue){var Ze=document.createElement("span");Ze.textContent="con "+ue,me.appendChild(Ze)}}document.
title=T?"● En vivo: "+(se||I||G||e.station):e.title}}return{poner:t}})();(function(){if(s||E||!window.fetch)return;var g=Date.now(),t=!1;function u(){return!Ie.sonando()&&!(Ve&&Ve.ocupado())&&!document.querySelector(".\
af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function T(){t&&u()&&!document.hidden&&(t=!1,location.reload())}function k(I){if(!document.hidden){if(t){T();return}Date.now()-g<I||(g=Date.
now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(se){return se.ok?se.text():""}).then(function(se){var G=/__afVersion\s*=\s*["']([^"']+)["']/.exec(se);G&&G[1]!==window.__afVersion&&(t=!0,T())}).
catch(function(){}))}}document.addEventListener("visibilitychange",function(){k(20*6e4)}),window.addEventListener("pageshow",function(I){k(I.persisted?6e4:20*6e4)}),window.__afMirarVersion=k})();var sa={end:0,iv:0};function da(){
return Ie.sonando()}function i(){for(var g=document.querySelectorAll("audio"),t=0;t<g.length;t++){var u=g[t];if(u.getAttribute("src")){var T=!u.paused;try{u.pause()}catch{}u.removeAttribute("src");try{u.load()}catch{}T&&
!Ie.sonando()&&Ie.play()}}}function V(){Ie.sonando()&&Ie.pause()}function be(g){return(g<10?"0":"")+g}function h(g){return g<60?g+" min":Math.floor(g/60)+" h"+(g%60?" "+g%60:"")}function z(){var g=document.getElementById(
"af-timer-chip");if(g){var t=g.querySelector("span"),u=sa.end-Date.now();if(!sa.end||u<=0){t.textContent="Temporizador",g.classList.remove("on"),g.setAttribute("aria-label","Temporizador para apagar la radio");return}var T=Math.
floor(u/6e4),k=Math.floor(u%6e4/1e3);t.textContent="Se apaga en "+T+":"+be(k),g.classList.add("on"),g.setAttribute("aria-label","La radio se apaga en "+(T+1)+" minutos. Toca para cambiarlo")}}function B(){if(sa.end&&Date.
now()>=sa.end){W(!0),V(),P("La radio se apagó. ¡Que descanses!");return}z()}function K(g){g&&(sa.end=Date.now()+g*6e4,clearInterval(sa.iv),sa.iv=setInterval(B,1e3),z(),Qe("af-timer"),P("La radio se apagará en "+h(g)+"\
."))}function W(g){sa.end=0,clearInterval(sa.iv),sa.iv=0,z(),g||(Qe("af-timer"),P("Temporizador quitado."))}function Me(){Ue(),de();var g=!1,t=new MutationObserver(function(){g||(g=!0,setTimeout(function(){g=!1,Ue(),de(),
i(),Ie.pintar(),De.actualizar()},60))});t.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(je,3e4),window.addEventListener("pageshow",B),window.addEventListener(
"focus",B)}document.addEventListener("visibilitychange",function(){s||E||(document.hidden?(j.pause(),O.pause()):(j.play(),a||O.play(),je(),B()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoad\
ed",$e):$e()})();})();