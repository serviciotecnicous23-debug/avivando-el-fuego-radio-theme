/* AVIVANDO EL FUEGO · Radio · v39 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var oi=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function ii(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let s of oi)a.save(),a.translate(
s.x,s.y),a.scale(s.e,s.e),a.fill(new Path2D(s.d)),a.restore();return e}function Xn(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+oi.map(s=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+s.x+" "+s.y+") scale("+s.e+')" d="'+s.d+'"/>').join("")+"</svg>"}var Dt="Programado desde la Cabina",Kn=Dt+" (sin terminar)",Ut="10_Programas",ss={programa:Ut+"/Grabados",jingle:Ut+"/Jingles"},Sn=1572864,mt=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],ri=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],ls=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],si=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,li=e=>`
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
  </div></div>`,Tt=e=>String(e).padStart(2,"0"),tt=e=>Array.isArray(e)?e:e&&e.rows||[],eo=e=>new Promise(a=>setTimeout(a,e)),$t=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",Gt=(e,a)=>(e%12||12)+":"+Tt(a)+(e<12?" a. m.":" p. m."),Qt=e=>Gt(Math.floor(e/100),e%100),Mt=e=>Math.floor(e/100)*60+e%100,Mn=e=>Math.floor(e/60)*100+e%60,zt=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",Ht=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+Tt(e%60)),lt=e=>e.replace(/\.?$/,"."),Xa=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var cs=(e,a,s)=>e+"-"+Tt(a)+"-"+Tt(s),Ft=e=>{let[a,s,T]=e.split("-").map(Number);return new Date(Date.UTC(a,s-1,T))},yt=(e,a)=>{let s=Ft(e);return s.setUTCDate(s.getUTCDate()+a),cs(s.getUTCFullYear(),s.getUTCMonth()+1,s.
getUTCDate())},xt=e=>(Ft(e).getUTCDay()+6)%7+1,An=(e,a)=>e===a?"hoy":e===yt(a,1)?"mañana":"el "+mt[xt(e)-1]+" "+Tn(e,a),Tn=(e,a)=>{let[s,T,d]=e.split("-").map(Number);return d+" de "+ri[T-1]+(a&&Math.abs(Ft(a)-Ft(e))>26e9?
" de "+s:"")};function Ja(e,a=new Date){let s={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
T=>{s[T.type]=T.value})}catch{return Ja("",a)}return{d:s.year+"-"+s.month+"-"+s.day,m:Number(s.hour)%24*60+Number(s.minute)}}var sn=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function to(e){let a=sn.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+ri[Number(a[2])-1]+", "+Gt(Number(a[4]),Number(a[5])):""}function ci(e,a){let s=Mt(e.start_time),T=a.m<s?a.d:yt(a.d,1);e.start_date&&e.start_date>T&&(T=e.start_date);for(let d=0;d<
8;d++,T=yt(T,1)){if(e.end_date&&T>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(xt(T)))return{d:T,m:s}}return null}var dt=e=>!!e.start_date&&e.start_date===e.end_date;function Vt(e,a){let s=Qt(
e.start_time),T=(e.days||[]).map(Number).sort();if(dt(e)){let d=An(e.start_date,a).replace(/^el /,"");return d.charAt(0).toUpperCase()+d.slice(1)+", "+s}return(!T.length||T.length===7?"Cada día":T.join("")==="12345"?"De\
 lunes a viernes":"Cada "+Xa(T.map(d=>mt[d-1])))+", "+s}var kt=e=>Math.round(Ft(e)/864e5),ui=e=>new Date(e*864e5).toISOString().slice(0,10),Cn=e=>(e+3)%7+1,ln=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],jt=(e,a)=>(!e.
start_date||a>=kt(e.start_date))&&(!e.end_date||a<=kt(e.end_date))&&ln(e).includes(Cn(a));function Bt(e,a,s,T,d){let j=Mt(e.start_time),S=Mt(s.start_time),u=Math.max(1,a/60-2),b=Math.max(1,T/60-2),f=kt(d.d),c=new Set;for(let h=f-
1;h<f+400;h++)if(jt(e,h))for(let I=-1;I<2;I++){let F=I*1440+S-j;(F>=0?F<u:-F<b)&&jt(s,h+I)&&((h-f)*1440+j>d.m||(h+I-f)*1440+S>d.m)&&c.add(h)}return[...c]}function ao(e,a,s,T){if(!a.length)return[e];if(dt(e))return[];if(!dt(
s)){let j=a.map(Cn),S=ln(e).filter(u=>!j.includes(u));return S.length?[{...e,days:S}]:[]}let d=[e];for(let j of a){let S=d.pop(),u=ui(j);if(d.push({...S,end_date:yt(u,-1)}),S.end_date&&S.end_date<=u)break;d.push({...S,id:void 0,
start_date:yt(u,1)})}return d=d.filter(j=>ci(j,T)),d.length&&(d[0].id=e.id),d}function di(e){let{$:a,I:s,O:T,recordar:d}=e,j="/api/station/"+e.CFG.shortcode+"/",S=(r,y)=>{r.textContent!==y&&(r.textContent=y)},u=(r,y,D)=>{
let B=document.createElement(r);return y&&(B.className=y),D!=null&&(B.textContent=D),r==="button"&&(B.type="button"),B},b="nada",f=[],c=[],h="",I="",F="",A=null,q=null,M=0,le=40;async function te(){let r=await fetch("/pr\
ofile",{credentials:"same-origin"}),y=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await r.text());if(!y)throw Object.assign(new Error("sesión"),{cerrada:!0});return F=y[1]}async function U(r,y={},D){let B={Accept:"applicati\
on/json"},K=!!y.method,Z=y.cuerpo;y.json&&(B["Content-Type"]="application/json",Z=JSON.stringify(y.json)),K&&(B["X-API-CSRF"]=F||await te());let N=await fetch(j+r,{method:y.method||"GET",headers:B,body:Z,cache:"no-store"});
if(N.status===401||N.status===403){if(K&&!D)return F="",U(r,y,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!N.ok){let ae=await N.json().catch(()=>null);throw Object.assign(new Error(ae&&(ae.formatted_message||
ae.message)||String(N.status)),{estado:N.status})}return y.crudo?N:N.status===204?null:N.json().catch(()=>null)}async function X(r,y,D,B){let K=Math.max(1,Math.ceil(r.size/Sn)),Z="cabina-"+Date.now().toString(36)+"-"+r.size,
N=1,ae=0,oe=0;for(;N<=K;){let Me=r.slice((N-1)*Sn,Math.min(r.size,N*Sn)),je=new FormData,_e={currentDirectory:y,flowChunkNumber:N,flowChunkSize:Sn,flowCurrentChunkSize:Me.size,flowTotalSize:r.size,flowTotalChunks:K,flowIdentifier:Z,
flowFilename:D,flowRelativePath:D};Object.keys(_e).forEach(Te=>je.append(Te,_e[Te])),je.append("file_data",Me,D);try{let Te=await U("files/upload",{method:"POST",cuerpo:je,crudo:!0});if(N===K){if(Te.status===204){if(++oe>
2)throw Object.assign(new Error("faltan partes"),{fijo:!0});N=1;continue}let Je=await Te.json().catch(()=>null);if(!Je||Je.success===!1)throw Object.assign(new Error(Je&&Je.message||"la radio no lo aceptó"),{fijo:!0})}B(
N++/K),ae=0}catch(Te){if(Te.cerrada||Te.fijo||navigator.onLine!==!1&&++ae>5)throw Te;if(navigator.onLine===!1){B((N-1)/K,"Sin internet: sigo en cuanto vuelva…");let Je=Date.now();for(;navigator.onLine===!1;){if(Date.now()-
Je>9e5)throw Te;await eo(1e3)}}else await eo(1200*ae)}}}let re=async(r,y)=>tt(await U("files/list?currentDirectory="+encodeURIComponent(r)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(D=>String(D.path).
split("/").pop()===y&&D.media&&D.media.id);async function W({blob:r,tipo:y,titulo:D,artista:B,creada:K,ext:Z,segundos:N,alir:ae}){let oe=new Date(K),Me=""+oe.getFullYear()+Tt(oe.getMonth()+1)+Tt(oe.getDate())+"-"+Tt(oe.getHours())+
Tt(oe.getMinutes())+Tt(oe.getSeconds())+"_"+$t(D)+"."+Z,je=ss[y];await X(r,je,Me,ae),ae(1,"Comprobando que llegó entera…");let _e=null;for(let Te=0;Te<7&&!_e;Te++)Te&&await eo(900*Te),_e=await re(je,Me).catch(Je=>{if(Je.
cerrada)throw Je;return null});if(!_e)throw new Error("no aparece en la radio");if(_e.size&&Math.abs(_e.size-r.size)>4096&&Math.abs((_e.media.length||0)-N)>3)throw new Error("llegó incompleta");return _e.media.title!==D&&
await U("file/"+_e.media.id,{method:"PUT",json:B?{title:D,artist:B}:{title:D}}).catch(()=>{}),b="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(y==="jingle"?"el jingle":"la grabación")+" «"+D+"»",{t:D,
s:Math.round(N)}),{id:_e.media.id,t:D,s:N,tipo:y,listas:[]}}let w=r=>r.description===Dt,L=(r,y)=>!r.end_date||r.end_date>=y,x=()=>Ja(e.zona()).d,_=r=>(T.emisiones||[]).find(y=>r>y.en-24e4&&r<Math.max(y.en+24e4,y.fin||0));
function ue(r,y){let D=[],B=new Map,K=N=>!N||!N.title||sn.test(N.title),Z=(N,ae)=>{let oe=K(N)&&ae&&_(ae);return K(N)?oe&&oe.t?oe.t+(ae-oe.en>24e4?" (sigue)":""):"":N.title};return tt(y).forEach(N=>{let ae=N.recording,oe=Date.
parse(N.timestampStart),Me=N.timestampEnd?Date.parse(N.timestampEnd):0,je=Me?(Me-oe)/1e3:0;if(!ae){(!Me||Date.now()-Me<6e5)&&D.push({k:"b"+N.id,tipo:"vivo",t:Me?"Tu programa de hace un momento":"En vivo ahora",en:oe,s:je,
espera:Me?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let _e=j+"streamer/"+N.streamer.id+"/broadcast/"+N.id;B.set(ae.path.split("/").pop(),D.push({k:"b"+N.id,tipo:"\
vivo",en:oe,s:je,b:N.id,dj:N.streamer.id,peso:ae.size,listas:[],t:Z(null,oe),toca:_e+"/download",ruta:ae.path})-1)}),tt(r).forEach(N=>{let ae=String(N.path||""),oe=ae.split("/");if(oe[0].toLowerCase()!==Ut.toLowerCase())
return;let Me=oe[oe.length-1],je=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(Me),_e=/^jingles$/i.test(oe[1])?"jingle":/^en_vivo$/i.test(oe[1])?"vivo":"programa",Te=B.get(Me),Je=Te==null?null:D[Te],Qe=Je||{k:"m"+N.id,tipo:_e,
en:je?new Date(+je[1],je[2]-1,+je[3],+je[4],+je[5]).getTime():(N.uploaded_at||N.mtime||0)*1e3};Je||D.push(Qe),Object.assign(Qe,{id:N.id,s:N.length||Qe.s||0,ruta:ae,a:N.artist||"",crudo:Qe.tipo==="vivo"&&K(N),t:Z(N,Qe.en)||
Qe.t,toca:j+"file/"+N.id+"/play",listas:(N.playlists||[]).filter(fa=>!fa.folder).map(fa=>fa.id),deCarpeta:(N.playlists||[]).filter(fa=>fa.folder).map(fa=>fa.id)})}),D.forEach(N=>{let ae=Ja(e.zona(),new Date(N.en));N.dia=
ae.d,N.min=ae.m,N.t||(N.t=N.tipo==="vivo"?"En vivo del "+Tn(ae.d,x()):"Grabación del "+Tn(ae.d,x()),N.sinNombre=!0)}),D.sort((N,ae)=>ae.en-N.en)}async function de(){for(let r of f.slice()){let y=r.id&&r.crudo&&_(r.en);if(!(!y||
!y.t)){r.crudo=!1;try{await U("file/"+r.id,{method:"PUT",json:{title:r.t,artist:y.h||e.CFG.station}}),y.ok=1,d()}catch{}}}}let Se=r=>c.filter(y=>y.is_enabled&&w(y)&&(r.listas||[]).includes(y.id)),Be=()=>c.find(r=>r.is_enabled&&
r.is_jingle&&/separador|jingle/i.test(r.name))||c.find(r=>r.is_enabled&&r.is_jingle);async function De(r){if(b==="cargando")return q;let y=b;return b="cargando",(!r||y!=="lista")&&p(),q=(async()=>{try{let[D,B,K]=await Promise.
all([U("files?searchPhrase="+Ut),U("streamers/broadcasts?per_page=200"),U("playlists")]);c=tt(K),f=ue(D,B),b="lista",pe(),de()}catch(D){b=r&&y==="lista"&&!D.cerrada?"lista":D.cerrada?"cerrada":"error"}p()})(),q}function We(r){
let y=Ja(e.zona()),D=[];return Se(r).forEach(B=>(B.schedule_items||[]).filter(K=>L(K,y.d)).forEach(K=>{let Z=Vt(K,y.d),N=!dt(K)&&D.find(ae=>ae.l===B&&ae.t===Z);N?N.xs.push(K):D.push({l:B,t:Z,xs:[K],no:""})})),D.forEach(B=>{
let K=B.xs[0],Z=[],N=Math.max(...B.xs.map(ae=>ae.start_date?kt(ae.start_date):0));if(!dt(K))for(let ae=kt(y.d)+(y.m>=Mt(K.start_time)?1:0);ae<N&&Z.length<3;ae++)ln(K).includes(Cn(ae))&&!B.xs.some(oe=>jt(oe,ae))&&Z.push(An(
ui(ae),y.d));Z.length&&(B.no=", menos "+Xa(Z))}),D}function pe(){if(se)return;let r=yt(x(),-1);c.filter(y=>y.description===Kn||w(y)&&(y.num_songs===0||Array.isArray(y.schedule_items)&&y.schedule_items.every(D=>D.end_date&&
D.end_date<r))).forEach(y=>{c=c.filter(D=>D!==y),U("playlist/"+y.id,{method:"DELETE"}).catch(()=>{})})}let se=0,ke=(r,y)=>({name:r,description:Kn,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,
weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:["interrupt","single_track"],schedule_items:y}),J=r=>r.map(({id:y,start_time:D,end_time:B,start_date:K,end_date:Z,days:N})=>({...y?
{id:y}:{},start_time:D,end_time:B,start_date:K||null,end_date:Z||null,days:(N||[]).map(Number),loop_once:!1}));async function we(r,y){se++;try{if(!r.id)throw new Error("La radio todavía lo está guardando. Espera unos min\
utos y vuelve a intentar.");if(r.sinNombre||r.crudo){let N=_(r.en);await U("file/"+r.id,{method:"PUT",json:{title:r.t,artist:r.a&&!sn.test(r.a)?r.a:N&&N.h||e.CFG.station}}),r.sinNombre=r.crudo=!1}let D=Se(r)[0],B=Ja(e.zona());
if(D){let N=await U("playlist/"+D.id),ae=(N.schedule_items||[]).flatMap(oe=>ao(oe,Bt(oe,r.s,y,r.s,B),y,B)).concat([y]);await U("playlist/"+D.id,{method:"PUT",json:{schedule_items:J(ae),backend_options:["interrupt","singl\
e_track"],is_enabled:!0}}),await Oe(D.id,ae.length);return}let K=await U("playlists",{method:"POST",json:ke(r.t,J([y]))}),Z=K&&(K.id||K.data&&K.data.id);if(!Z){let N=tt(await U("playlists")).filter(ae=>ae.description===Kn&&
ae.name===r.t&&!Number(ae.num_songs)).pop();Z=N&&N.id}if(!Z)throw new Error("La radio no creó el horario.");try{await Oe(Z,1),await U("file/"+r.id,{method:"PUT",json:{playlists:r.listas.concat([Z])}}),await U("playlist/"+
Z,{method:"PUT",json:{is_enabled:!0,description:Dt}});let N=await Oe(Z,1);if(!N.is_enabled||!Number(N.num_songs))throw new Error("La radio no guardó el horario.")}catch(N){throw await U("playlist/"+Z,{method:"DELETE"}).
catch(()=>{}),N}}finally{se--}}async function Oe(r,y){let D=await U("playlist/"+r);if((D.schedule_items||[]).length<y)throw new Error("La radio no guardó la hora.");return D}async function Ke(r,y){se++;try{let D=await U(
"playlist/"+r.id),B=y(D.schedule_items||[]);B.length?await U("playlist/"+r.id,{method:"PUT",json:{schedule_items:J(B)}}):await U("playlist/"+r.id,{method:"DELETE"})}catch(D){if(D.estado!==404)throw D}finally{se--}}async function aa(r,y){
let D=Be()||await U("playlists").then(K=>(c=tt(K),Be()));if(!D)throw new Error("No encuentro la lista de separadores.");let B=(r.listas||[]).filter(K=>K!==D.id);y&&B.push(D.id),await U("file/"+r.id,{method:"PUT",json:{playlists:B}}),
r.listas=B}let ea=null,Xe="semana",me=[6],fe=!1,ze=null;function H(r){ea=r;let y=Ja(e.zona());ze=null,fe=!1,Xe="semana",me=[xt(y.d)],a("ponle-f").min=y.d,a("ponle-f").value=yt(y.d,1),a("ponle-h").value||(a("ponle-h").value=
"19:00"),a("ponle-nl").hidden=!r.sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=r.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(ve),$(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus(
{preventScroll:!0})}function ve(){a("ponle").hidden||(a("ponle").hidden=!0,ea=null,e.tapar(!1),e.atras.cerrar(ve))}function Re(){let[r,y]=(a("ponle-h").value||"").split(":").map(Number),D=a("ponle-f").value;if(isNaN(r)||
isNaN(y))return{falta:"Elige la hora."};if(Xe==="vez"&&!D)return{falta:"Elige el día."};if(Xe==="semana"&&!me.length)return{falta:"Elige al menos un día de la semana."};let B=Ja(e.zona()),K=r*60+y,Z=Math.min(1435,Math.
max(5,Math.ceil((ea.s/60+1)/5)*5)),N={start_time:Mn(K),end_time:Mn((K+Z)%1440),start_date:null,end_date:null,days:Xe==="semana"?me.slice().sort():[]};if(Xe==="vez"){if(D<B.d||D===B.d&&K<=B.m)return{falta:"Esa hora ya pas\
ó. Elige otra."};N.start_date=N.end_date=D}else(B.m-K+1440)%1440<=Z&&(N.start_date=B.m>=K?yt(B.d,1):B.d);return{x:N}}function $(){if(!ea)return;let r=x(),y=a("ponle-ya"),D=We(ea);S(a("ponle-n"),"«"+ea.t+"» · "+zt(ea.
s)),y.textContent="",y.hidden=!D.length,D.forEach(je=>{let _e=u("li"),Te=u("button","cb-redondo"),Je=je.xs.map(Qe=>Qe.id);Te.innerHTML=s.quitar,Te.setAttribute("aria-label","Quitar "+je.t),Te.disabled=fe,Te.onclick=()=>Ne(
async()=>(await Ke(je.l,Qe=>Qe.filter(fa=>!Je.includes(fa.id))),e.hizo("quito","Quitó una hora de «"+ea.t+"»: "+je.t,{t:ea.t}),"Listo: ya no sale a esa hora.")),_e.append(u("span","",je.t+je.no),Te),y.appendChild(_e)}),
a("ponle").querySelectorAll("[data-cada]").forEach(je=>je.setAttribute("aria-pressed",String(je.dataset.cada===Xe))),a("ponle-fl").hidden=Xe!=="vez",a("ponle-d").hidden=Xe!=="semana",a("ponle-d").querySelectorAll("button").
forEach(je=>je.setAttribute("aria-pressed",String(me.includes(Number(je.dataset.d)))));let B=Re(),K=a("ponle-dice"),Z=a("ponle-si");if(Z.disabled=fe||!!B.falta,S(Z,fe?"Guardando…":ze?B.x&&dt(B.x)&&!dt(ze[0].y[0])?"Camb\
iar ese día":"Cambiarlo por este":D.length?"Agregar esta hora":"Programar"),fe)return;if(ze){S(K,be(B.x)),K.dataset.tono="ojo";return}if(K.dataset.tono=B.falta?"ojo":"",B.falta){S(K,B.falta);return}let N=Ja(e.zona()),ae=ci(
B.x,N),oe=new Date().getTimezoneOffset()!==xe()?", hora de la radio":"",Me=Xe==="vez"?An(B.x.start_date,N.d):Xe==="dia"?"todos los días":B.x.days.join("")==="12345"?"de lunes a viernes":"cada "+Xa(B.x.days.map(je=>mt[je-
1]));S(K,lt("Sale "+Me+" a las "+Qt(B.x.start_time)+oe)+(Xe!=="vez"&&ae?" La próxima: "+An(ae.d,N.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function ye(r,y){let D=Ja(e.zona()),B=[];for(let K of c){
if(!K.is_enabled||!w(K)||(r.listas||[]).includes(K.id))continue;let Z=(f.find(ae=>(ae.listas||[]).includes(K.id))||{}).s||Number(K.total_length)||3600,N=(K.schedule_items||[]).filter(ae=>L(ae,D.d)&&Bt(ae,Z,y,r.s,D).length);
N.length&&B.push({l:K,s:Z,y:N})}return B}function be(r){let y=Ja(e.zona()),D=oe=>oe.replace(/^./,Me=>Me.toLowerCase()),B="«"+ze[0].l.name+"»",{s:K,y:Z}=ze[0];if(ze.length>1)return"A esa hora ya salen "+Xa(ze.map(oe=>"«"+
oe.l.name+"»"))+". Si lo cambias, "+(dt(r)?"ese día sale este en su lugar.":"este ocupa su lugar.");if(dt(Z[0]))return B+" ya está para "+lt(D(Vt(Z[0],y.d)))+" Si lo cambias, no sale.";if(dt(r))return"A esa hora ya sa\
le "+B+". Si lo cambias, ese día sale este y después "+B+" sigue como siempre.";let N=[...new Set(Z.flatMap(oe=>Bt(oe,K,r,ea.s,y).map(Cn)))].sort(),ae=ze[0].l.schedule_items.some(oe=>L(oe,y.d)&&ao(oe,Bt(oe,K,r,ea.s,y),
r,y).length);return"A esa hora ya sale "+B+", "+lt(D(Vt(Z[0],y.d)))+" Si lo cambias, "+(ae?"ya no sale a esa hora"+(N.length>6?"":" los "+Xa(N.map(oe=>mt[oe-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function xe(){
let r=new Date,y=Ja(e.zona(),r),D=Ft(y.d).getTime()+y.m*6e4;return Math.round((Math.floor(r/6e4)*6e4-D)/6e4)}async function Ne(r){fe=!0,$();let y="",D=!1;try{y=await r()}catch(K){D=!0,K.cerrada?(He(),y="Entra al panel de\
 la radio y vuelve a intentar."):y=/^(La radio|No encuentro)/.test(K.message)?K.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let B=ea&&ea.k;return await De(!0),fe=!1,ze=null,B&&(ea=f.find(
K=>K.k===B)||ea),$(),ea&&(S(a("ponle-dice"),y),a("ponle-dice").dataset.tono=D?"mal":"bien"),!D}function na(){let r=Re();if(r.falta||!ea)return;let y=ea,D=r.x,B=Ja(e.zona()),K=Se(y).flatMap(oe=>oe.schedule_items||[]).filter(
oe=>L(oe,B.d)&&Bt(oe,y.s,D,y.s,B).length),Z=K.length>0&&(dt(D)||ln(D).every(oe=>K.some(Me=>!dt(Me)&&ln(Me).includes(oe))));if(!ze){let oe=ye(y,D);if(oe.length){ze=oe,$();return}if(Z){S(a("ponle-dice"),"Este programa ya s\
ale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let N=ze||[],ae=a("ponle-nn").value.trim();y.sinNombre&&ae&&(y.t=ae),Ne(async()=>{Z||await we(y,D);for(let{l:oe,s:Me}of N)await Ke(oe,je=>je.flatMap(_e=>ao(_e,
Bt(_e,Me,D,y.s,B),D,B)));return e.hizo("programo","Programó «"+y.t+"»: "+Vt(D,x()),{t:y.t}),lt("Listo. "+Vt(D,x()))}).then(oe=>{oe&&(ve(),Ce(lt("«"+y.t+"» quedó programado: "+Vt(D,x()).replace(/^./,Me=>Me.toLowerCase()))))})}
mt.forEach((r,y)=>{let D=u("button","",r.slice(0,2).replace(/^./,B=>B.toUpperCase()));D.dataset.d=y+1,D.setAttribute("aria-label",r),D.onclick=()=>{me=me.includes(y+1)?me.filter(B=>B!==y+1):me.concat([y+1]),ze=null,$()},
a("ponle-d").appendChild(D)}),a("ponle").querySelectorAll("[data-cada]").forEach(r=>{r.onclick=()=>{Xe=r.dataset.cada,ze=null,$()}}),["ponle-f","ponle-h"].forEach(r=>{a(r).oninput=a(r).onchange=()=>{ze=null,$()}}),a("pon\
le-no").onclick=ve,a("ponle-si").onclick=na,a("ponle").addEventListener("click",r=>{r.target.id==="cb-ponle"&&ve()});let Ye=()=>e.oir().parar(),ia=r=>{let y=e.oir().va();return y&&y.k===r.k?y:null},Ee=r=>e.oir().tocar({k:r.
k,t:r.t,a:r.a&&!sn.test(r.a)?r.a:r.tipo==="vivo"?"En vivo":"",u:r.toca,s:r.s,sigue:!0,falla:()=>U("playlists").then(()=>Ce("No se pudo oír «"+r.t+"». Intenta otra vez.",!0),y=>{y.cerrada?(b="cerrada",p(),a("mis").hidden&&
He()):Ce("No se pudo oír «"+r.t+"». Revisa el internet.",!0)})}),i="";function R(){let r=e.oir().va(),y=r?r.k+"|"+r.pausa:"";y!==i&&(i=y,a("mis").hidden||p())}let C=!1,Q=()=>{if(a("mis").hidden)return;let r=e.oir().va(),
y=r&&a("mis-l").querySelector(".cb-mi-oye");if(!y)return;let D=r.dura||1;C||(y.querySelector("input").value=Math.round(r.en/D*1e3)),S(y.querySelector("small"),Ht(r.en)+" de "+Ht(D))};setInterval(Q,250);function Ce(r,y){A=
{t:r,mal:y},clearTimeout(M),M=setTimeout(()=>{A=null,p()},9e3),p(),a("mis").hidden&&e.contarle(r,!y)}function He(){e.hoja("Entra al panel de la radio","<p>Tu sesión del panel está cerrada en este navegador. Ábrela, entra\
 como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noopener"),e.cerrarHoja()},"fuerte"]])}function $e(r){r&&(I=r,h=""),a(
"mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(oa),a("mis-x").focus({preventScroll:!0})),le=40,e.grabadora().refrescar(),De(b==="lista"&&!r),r&&b!=="lista"&&(a("mis-l").scrollTop=0)}function oa(){a("mis").hidden||
(a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(oa))}let ra=(r,y,D)=>{let B=u("button",D||"cb-suave",r);return B.onclick=y,B},t=r=>[r.sinNombre?"":r.tipo==="vivo"?"En vivo":r.tipo==="jingle"?"Jingle":"Grabado",(r.dia===x()?
"hoy, ":r.sinNombre?mt[xt(r.dia)-1]+", ":mt[xt(r.dia)-1]+" "+Tn(r.dia,x())+", ")+Gt(Math.floor(r.min/60),r.min%60),r.s?zt(r.s):""].filter(Boolean).join(" · ");function m(r){let y=u("li"),D=u("div","cb-mi"),B=ia(r),K=u("\
button","cb-mi-t");if(y.dataset.k=r.k,y.dataset.tipo=r.tipo,K.append(u("b","",r.t),u("small","",t(r))),r.espera)return y.classList.add("cb-espera"),K.append(u("small","",r.espera)),K.disabled=!0,D.append(K),y.append(D),y;
let Z=u("button","cb-redondo cb-oir"),N=u("button","cb-redondo cb-mi-m"),ae=I===r.k,oe=()=>{I=ae?"":r.k,p()};if(Z.innerHTML=B&&!B.pausa?s.pausa:s.play,Z.setAttribute("aria-label",(B&&!B.pausa?"Pausar «":"Oír «")+r.t+"\
»"),Z.onclick=()=>Ee(r),K.setAttribute("aria-expanded",String(ae)),K.onclick=oe,N.innerHTML=s.puntos,N.setAttribute("aria-label","Más opciones de «"+r.t+"»"),N.setAttribute("aria-expanded",String(ae)),N.onclick=oe,D.
append(Z,K,N),y.append(D),B){let je=u("div","cb-mi-oye"),_e=u("input");_e.type="range",_e.min=0,_e.max=1e3,_e.value=0,_e.setAttribute("aria-label","Por dónde va"),_e.oninput=()=>{C=!0},_e.onchange=()=>{C=!1;let Te=ia(r);
Te&&e.oir().ir(_e.value/1e3*Te.dura)},je.append(_e,u("small","","0:00")),y.append(je)}let Me=u("div","cb-mi-f");if(r.tipo==="jingle"){let je=Be(),_e=!!je&&(r.listas.includes(je.id)||(r.deCarpeta||[]).includes(je.id)),Te=ra(
"Suena entre canciones",()=>Y(Te,async()=>(await aa(r,!_e),e.hizo("lista","«"+r.t+"» "+(_e?"ya no suena":"suena")+" entre canciones",{t:r.t}),_e?"«"+r.t+"» ya no suena entre canciones.":"«"+r.t+"» va a sonar entre c\
anciones."))),Je=e.mesa().tieneSep(r.id),Qe=ra("En mis separadores",()=>{if(Je)e.mesa().quitarSep(r.id);else if(!e.mesa().ponerSep({id:r.id,t:r.t,a:"Tuyo",s:Math.round(r.s),k:""})){Ce("Ya tienes 12 separadores a mano. Qu\
ita uno para poner este.",!0);return}p()});Te.setAttribute("aria-pressed",String(_e)),Qe.setAttribute("aria-pressed",String(Je)),Me.append(Te,Qe)}else{let je=We(r),_e=ra("",()=>H(r));_e.innerHTML=s.hora,_e.append(u("span",
"",je.length?Xa(je.slice(0,2).map((Te,Je)=>Je?Te.t.toLowerCase():Te.t))+(je.length>2?" y más":""):"Programar")),_e.setAttribute("aria-label",je.length?"Cambiar el horario de «"+r.t+"»":"Programar «"+r.t+"»"),_e.setAttribute(
"aria-pressed",String(!!je.length)),Me.append(_e)}if(y.append(Me),ae){let je=u("div","cb-mi-mas"),_e=r.id?{id:r.id,t:r.t,a:r.a&&!sn.test(r.a)?r.a:r.tipo==="vivo"?"En vivo":"",s:r.s}:null;_e&&je.append(ra("Cambiar el nomb\
re",()=>ee(r)),ra("Poner en mi fila",()=>{e.mesa().meter(_e),Ce("«"+r.t+"» está en tu fila de música.")}));let Te=u("a","cb-suave","Descargar");Te.href=r.toca,Te.download=r.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+
(r.ruta.split(".").pop()||"mp3"),je.append(Te,ra("Borrar",()=>ie(r))),y.append(je)}return y}function O(r){let y=u("li","cb-local"),D=u("div","cb-mi"),B=u("button","cb-mi-t"),K=r.trabajo;if(B.append(u("b","",r.t),u("small",
"",K?K.t:"Solo en este equipo · "+zt(r.s)+(r.cortada?" · se cerró la página mientras grababas":""))),B.onclick=()=>e.grabadora().abrir(r.id),D.append(B,ra(K&&!K.mal?"Ver":"Abrir",B.onclick,"cb-fuerte")),y.append(D),K&&
!K.mal){let Z=u("i","cb-progreso"),N=u("b");N.style.transform=`scaleX(${K.n||0})`,Z.append(N),y.append(Z)}return y}async function Y(r,y){r.disabled=!0;try{let D=await y();await De(!0),Ce(D)}catch(D){r.disabled=!1,D.cerrada?
He():Ce("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function ee(r){e.hoja("Cambiar el nombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo\
 que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let D=a("nuevo").value.trim();D&&(e.cerrarHoja(),Y({},async()=>{await U("file/"+r.id,{method:"PUT",json:{title:D}});for(let B of Se(r))
await U("playlist/"+B.id,{method:"PUT",json:{name:D}});return e.mesa().renombrar(r.id,D),"Ahora se llama «"+D+"»."}))},"fuerte"]]);let y=a("nuevo");y.value=r.t,y.focus({preventScroll:!0}),y.select(),y.onkeydown=D=>{D.key===
"Enter"&&a("hoja-b").lastChild.click()}}function ie(r){let y=We(r),D=u("p","","Se borra de la radio y no se puede recuperar."+(y.length?lt(" También deja de salir: "+Xa(y.map(B=>B.t.toLowerCase()))):""));e.hoja("¿Borrar\
 «"+r.t+"»?",D.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),ia(r)&&Ye(),Y({},async()=>{for(let B of Se(r))await U("playlist/"+B.id,{method:"DELETE"});return r.id&&await U("file/"+r.id,{method:"DELETE"}),r.b&&await U("\
streamer/"+r.dj+"/broadcast/"+r.b,{method:"DELETE"}),r.id&&e.mesa().olvidar(r.id),e.hizo("borro","Borró «"+r.t+"» de la radio",{t:r.t}),I="","«"+r.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function p(){
let r=e.grabadora()?e.grabadora().piezas():[],y=a("a-mis-t"),D=r.find(Te=>Te.trabajo&&!Te.trabajo.mal);if(S(y,D?D.trabajo.t:r.length?r.length===1?"Tienes una grabación sin guardar":"Tienes "+r.length+" grabaciones sin g\
uardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=D?"sube":String(!!r.length),a("mis").hidden)return;let B=a("mis-l"),K=a("mis-f"),Z=a("mis-dice"),N=B.scrollTop,ae=b==="\
lista"||b==="cargando"&&f.length,oe=document.activeElement&&B.contains(document.activeElement)?[document.activeElement.closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().
graba(),Z.textContent="",A){let Te=u("p","cb-aviso",A.t);Te.dataset.tono=A.mal?"mal":"bien",Z.append(Te)}if(!ae)if(Z.append(u("p","",b==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en est\
e navegador y vuelve aquí.":b==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo tus programas de la radio…")),b==="cerrada"){let Te=u("a","cb-fuerte","Entrar al panel");Te.href="\
/login",Te.target="_blank",Te.rel="noopener",Z.append(Te,ra("Ya entré",()=>De()))}else b==="error"&&Z.append(ra("Intentar otra vez",()=>De()));let Me=Te=>We(Te).length>0||Te.tipo==="jingle"&&Be()&&(Te.listas||[]).includes(
Be().id),je=(Te,Je)=>!Je||(Je==="hora"?Me(Te):Te.tipo===Je),_e=ae?f.filter(Te=>je(Te,h)):[];if(K.textContent="",K.hidden=!ae||!f.length,ls.forEach(([Te,Je])=>{let Qe=f.filter(ya=>je(ya,Te)).length+(Te?0:r.length);if(Te&&
!Qe&&h!==Te)return;let fa=ra(Je+" "+Qe,()=>{h=Te,le=40,B.scrollTop=0,p()},"");fa.setAttribute("aria-pressed",String(h===Te)),K.append(fa)}),B.textContent="",h||r.forEach(Te=>B.append(O(Te))),_e.slice(0,le).forEach(Te=>B.
append(m(Te))),_e.length>le){let Te=u("li");Te.append(ra("Ver más",()=>{le+=40,p()})),B.append(Te)}if(ae&&!_e.length&&!r.length&&B.append(u("li","cb-vacio",h?"Aquí no hay ninguno todavía.":"Todavía no hay programas. L\
os que salgan en vivo se guardan aquí solos, y los que grabes también.")),S(a("mis-cuenta"),ae?r.length&&!h?(r.length===1?"Una está solo en este equipo.":r.length+" están solo en este equipo.")+(f.length?" Lo demás, \
en la radio, en «"+Ut+"»":""):"Están en la radio, en la carpeta «"+Ut+"»":""),B.scrollTop=N,Q(),oe){let Te=[...B.children].find(Qe=>Qe.dataset.k===oe[0]),Je=Te&&[...Te.querySelectorAll("button")].find(Qe=>Qe.className===
oe[1]);Je&&Je.focus({preventScroll:!0})}}a("a-mis").onclick=a("para-mis").onclick=()=>$e(),a("mis-x").onclick=oa,a("mis").addEventListener("click",r=>{r.target.id==="cb-mis"&&oa()}),a("mis-graba").onclick=()=>{oa(),e.grabar()},
document.addEventListener("visibilitychange",()=>{!document.hidden&&!a("mis").hidden&&b==="cerrada"&&De()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&b==="lista"&&f.some(r=>r.espera)&&a("ponle").hidden&&!e.oir().
va()&&De(!0)},2e4),setTimeout(()=>{(T.emisiones||[]).some(r=>r.t&&!r.ok&&Date.now()-r.en>9e5&&Date.now()-r.en<3*864e5)&&b==="nada"&&De(!0)},8e3);function k(r,y,D,B){let K="«"+y.titulo+"» quedó guardado en la radio."+(B||
"");D?($e("m"+r.id),De().then(()=>Ce(K,!!B))):(e.contarle(K,!B),a("mis").hidden||De(!0))}async function V(r){$e(),b!=="lista"&&(b==="cargando"?await q:await De());let y=f.find(B=>B.id===r);if(!y)throw Object.assign(new Error(
"no"),{motivo:"no"});I=y.k,!ia(y)||ia(y).pausa?Ee(y):p();let D=[...a("mis-l").children].find(B=>B.dataset.k===y.k);return D&&D.scrollIntoView({block:"center"}),!0}return{abrir:$e,cerrar:oa,pide:U,enviar:X,buscar:re,oirlo:V,
abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:W,entreCanciones:aa,guardado:k,entrar:He,pintar:p,oido:R,tecla:r=>r.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(oa(),!0):(ve(),!0),_:()=>({estado:b,items:f.
map(r=>({k:r.k,tipo:r.tipo,t:r.t,id:r.id||null,s:Math.round(r.s),horas:Se(r).length})),filtro:h,oye:(e.oir().va()||{k:""}).k})}}var fi='<button type="button" class="cb-suave cb-otra" id="cb-m-otra" aria-pressed="false" hidden>Pasar el sonido de otra página</button>';function pi({$:e,O:a,movil:s,motor:T,piezas:d,avisar:j,pintar:S,anota:u}){let b=null,
f=null,c=null,h=null,I=null,F=0,A=1,q=!1,M=e("m-otra"),le=!s&&/Chrome\//.test(navigator.userAgent)&&!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia),te=()=>{M.hidden=!le,M.setAttribute("aria-pressed",String(
!!b)),M.textContent=b?"Quitar el sonido de la otra página":"Pasar el sonido de otra página"};async function U(){if(q)return;q=!0,T();let w=null;try{w=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"\
browser",width:32,height:32,frameRate:1},audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"exclude",monitorTypeSurfaces:"exclude",selfBrowserSurface:"exclude",surfaceSwitching:"\
exclude"})}catch(de){/NotAllowed|Abort/.test(de.name)||j("El navegador no dejó pasar el sonido de otra página.")}finally{q=!1}if(!w)return;let L=w.getAudioTracks()[0];if(!L){w.getTracks().forEach(de=>de.stop()),j("Esa \
página se compartió sin su sonido. Elige una pestaña y deja encendido «Compartir también el audio de la pestaña».");return}X();let{ctx:x,maestro:_,G:ue}=d();b=w,c=ue(0),A=1,f=x.createMediaStreamSource(new MediaStream(
[L])),f.connect(c),c.connect(_),h=x.createAnalyser(),h.fftSize=2048,I=new Float32Array(2048),f.connect(h),F=Date.now(),c.gain.setTargetAtTime(1,x.currentTime,.08),w.getTracks().forEach(de=>de.addEventListener("ended",()=>{
b===w&&(X(),j("Se quitó el sonido de la otra página."))})),u("otra",{}),te(),S()}function X(){if(!b)return;u("otra-fin",{});let w=b,L=f,x=c;b=f=c=h=null;try{x.gain.setTargetAtTime(0,x.context.currentTime,.03)}catch{}setTimeout(
()=>{try{L.disconnect(),x.disconnect()}catch{}w.getTracks().forEach(_=>_.stop())},160),te(),S()}function re(){h&&(h.getFloatTimeDomainData(I),I.some(w=>w>.0015||w<-.0015)&&(F=Date.now()))}function W(w){re();let L=w&&a.baja!==
!1?.18:1;!c||L===A||(A=L,c.gain.setTargetAtTime(L,c.context.currentTime,L<1?.09:.5))}return M.onclick=w=>{w.detail&&M.blur(),b?X():U()},te(),{nivelar:W,quitar:X,puesta:()=>!!b,suena:()=>!!b&&Date.now()-F<8e3,cuando:()=>b?
F:0,_:()=>({f:b,nivel:A,g:c&&c.gain.value})}}var no=1.4,mi=3,cn=12,Pt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),bi=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
oo=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),us=e=>e.charAt(0).toUpperCase()+e.slice(1),ds=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],hi=e=>us(ds.reduce((a,[s,T])=>a.replace(s,T),e)),vi=e=>e+(e===1?" canción":" canciones"),io=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],fs=e=>{let a=io.find(([s])=>s.test(e));
return a?a[1]:e},ro='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',so='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',gi=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,yi=e=>`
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
      </div>${fi}
      <div class="cb-m-guarda" id="cb-m-guarda" hidden><span></span><button type="button" class="cb-suave">Guardar en la radio</button></div>
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,wi=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,Ei=e=>`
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
    <div class="cb-bib-aire">${ro}${so}</div>
  </div></div>`;function Si(e){let{$:a,I:s,CFG:T,O:d,recordar:j,motor:S,limpiarTitulo:u,movil:b}=e,f="/api/station/"+T.shortcode+"/",c=v=>v.f?v.u||(v.u=URL.createObjectURL(v.f)):f+"file/"+v.id+"/play",h=(v,n,l)=>{let g=document.
createElement(v);return n&&(g.className=n),l!=null&&(g.textContent=l),v==="button"&&(g.type="button"),g},I=(v,n)=>{v.textContent!==n&&(v.textContent=n)},F=null,A,q,M,le,te,U,X=null,re=!1,W=!1,w=1,L=0,x=(d.fila||[]).slice(),
_=x.length?0:-1,ue=(v,n)=>(v==null?n:v)/100,de=(v,n,l)=>{let g=F.currentTime,P=v.gain,G=P.value;P.cancelScheduledValues(g),P.setValueAtTime(G,g),P.linearRampToValueAtTime(n,g+l)};function Se(v){F=v.ctx,A=v.G(ue(d.volMus,
60)),q=v.G(1),M=v.G(ue(d.volSep,80)),A.connect(q),[q,M].forEach(l=>{l.connect(v.maestro),l.connect(v.casa)});let n=(l,g)=>{let P=new Audio,G=v.G(g);P.preload="auto",F.createMediaElementSource(P).connect(G),G.connect(l);try{
P.load()}catch{}return{a:P,g:G,m:null,src:"",t:0,espera:!1}};le=n(A,0),te=n(A,0),U=n(M,1),[le,te].forEach(l=>{l.a.addEventListener("timeupdate",()=>{l===X&&!l.a.loop&&!l.a.paused&&!re&&Be()&&l.a.duration>20&&l.a.duration-
l.a.currentTime<no+.8&&pe(_+1)}),l.a.addEventListener("ended",()=>{l===X&&Ke()}),l.a.addEventListener("error",()=>{l===X&&l.src&&l.m&&aa(l)}),["playing","pause","waiting"].forEach(g=>l.a.addEventListener(g,()=>{l===X&&(l.
espera=g==="waiting",He())}))}),U.a.addEventListener("ended",()=>{L=0,ee()}),U.a.addEventListener("error",()=>{!L||!U.src||(L=0,ee(),_e())})}let Be=()=>d.sola!==!1&&!!x[_+1]&&!e.hablaLuego(),De=()=>!!(X&&X.m&&!X.a.paused&&
!X.a.ended),We=()=>{De()&&!re&&we()};function pe(v){let n=x[v];if(!n)return;S(),ca(),e.empieza();let l=X===le?te:le,g=X,P=De();clearTimeout(l.t),re=W=!1,g&&(clearTimeout(g.t),de(g.g,0,P?no:.04),g.t=setTimeout(()=>{g.a.pause(),
g.m=null,J()},P?no*1e3+80:60)),X=l,_=v,l.m=n,l.espera=!0;let G=c(n);l.src!==G||l.a.error?(l.src=G,l.a.src=G):l.a.currentTime>.2&&(l.a.currentTime=0),l.a.loop=se(),de(l.g,1,P?.5:.05);let ne=l.a.play();ne&&ne.catch(()=>{l===
X&&He()}),$e(),g||setTimeout(J,1500)}let se=()=>!!d.repite&&!e.hablaLuego();function ke(){X&&(X.a.loop=se()),He()}function J(){if(!F||!X)return;let v=X===le?te:le,n=x[_+1];if(!n||!v.a.paused)return;let l=c(n);v.src!==l&&
(v.src=l,v.a.src=l)}function we(){if(De()&&!re){let v=X;clearTimeout(v.t),de(v.g,0,.12),v.t=setTimeout(()=>v.a.pause(),140);return}if(X&&X.m&&X.m===x[_]&&!X.a.ended&&!X.a.error){S(),e.empieza(),clearTimeout(X.t),re=!1,de(
X.g,1,.15);let v=X.a.play();v&&v.catch(()=>{}),He();return}pe(Math.max(_,0))}function Oe(){if(!De()||re)return;let v=X;re=!0,clearTimeout(v.t),de(v.g,0,mi),v.t=setTimeout(()=>{v.a.pause(),v.m=null,re=!1,x[_+1]&&_++,$e(),
e.sinMusica()},mi*1e3+60),He()}function Ke(){if(Be()){pe(_+1);return}X.m=null,x[_+1]?_++:W=!0,$e(),e.sinMusica()}function aa(v){let n=v.m;if(v.m=null,v.src="",ea="«"+n.t+"» no se pudo tocar.",Xe=Date.now()+6e3,n.id&&_e(),
$e(),e.hablaLuego()){e.sinMusica();return}d.sola!==!1&&setTimeout(()=>{if(De())return;let l=V.e==="cerrada"?x.findIndex((g,P)=>P>_&&!g.id):_+1;l>0&&x[l]&&pe(l)},900)}let ea="",Xe=0;function me(){if(ca(),De()){clearTimeout(
X.t),re=!1,de(X.g,0,.2);let v=X;v.t=setTimeout(()=>v.a.pause(),230)}L&&(L=0,U.a.pause(),ee())}let fe=!1,ze=!1;function H(v){if(ze=v,!F)return;let n=Math.min(v&&d.baja!==!1?.18:1,L?.3:1,fe?.3:1);n!==w&&(q.gain.setTargetAtTime(
n,F.currentTime,n<w?fe?.03:.09:.5),w=n);let l=ue(d.volSep,80)*(v&&d.baja!==!1?.5:1);l!==ve&&(M.gain.setTargetAtTime(l,F.currentTime,.1),ve=l)}let ve=-1,Re=v=>{fe!==v&&(fe=v,H(ze))};function $(){if(!De()||re)return;let v=X;
re=!0,clearTimeout(v.t),de(v.g,0,1.3),v.t=setTimeout(()=>{v.a.pause(),re=!1,He(),e.sinMusica()},1360),He()}function ye(){if(!De()||re)return!1;let v=X,n=v.a,l=performance.now(),g=1500;re=!0,clearTimeout(v.t);let P=qe=>{n.
preservesPitch=n.webkitPreservesPitch=n.mozPreservesPitch=qe};P(!1);let G=F.currentTime,ne=v.g.gain;ne.cancelScheduledValues(G),ne.setValueAtTime(ne.value,G),ne.setValueAtTime(1,G+g/1e3-.35),ne.linearRampToValueAtTime(0,
G+g/1e3);let Le=setInterval(()=>{let qe=(performance.now()-l)/g;if(qe<1&&X===v&&re){try{n.playbackRate=Math.max(.07,Math.pow(1-qe,1.25))}catch{}return}clearInterval(Le);try{n.playbackRate=1}catch{}P(!0),!(qe<1)&&(n.pause(),
v.m=null,re=!1,x[_+1]&&_++,$e(),e.sinMusica())},16);return He(),!0}function be(){let v=x[_];return De()&&!re?v:!v||W||v.id&&V.e==="cerrada"?null:(we(),v)}let xe=()=>{x[_+1]&&pe(_+1)},Ne=()=>{d.fila=x.filter(v=>v.id).slice(
0,80).map(({id:v,t:n,a:l,s:g,art:P})=>({id:v,t:n,a:l,s:g,art:P})),j()};function na(v){x.push(v),_<0?_=0:W&&!De()&&(_=x.length-1,W=!1),Ne(),J(),$e()}function Ye(v){for(let n of v){if(n.type&&!/^(audio|video)\//.test(n.type))
continue;let l={f:n,t:u(n.name.replace(/\.[^.]+$/,""))||n.name,a:"De este equipo",s:0},g=new Audio;g.preload="metadata",g.onloadedmetadata=()=>{isFinite(g.duration)&&(l.s=g.duration,$e()),g.removeAttribute("src")},g.src=
c(l),na(l)}}function ia(v){let n=x[v];if(n){if(X&&X.m===n){let l=X;clearTimeout(l.t),re=!1,de(l.g,0,.3),l.m=null,l.t=setTimeout(()=>{l.a.pause(),De()||e.sinMusica()},320)}x.splice(v,1),n.u&&setTimeout(()=>URL.revokeObjectURL(
n.u),800),(v<_||_>=x.length)&&(_=x.length?Math.max(_-1,0):-1),Ne(),$e()}}function Ee(v,n){if(n<0||n>=x.length||n===v)return;let l=x[_],[g]=x.splice(v,1);x.splice(n,0,g),_=x.indexOf(l),Ne(),J(),Q()}let i=v=>Ee(v,v<_?_:_+1),
R=!1;function C(v,n,l){if(v.button)return;v.preventDefault();let g=v.currentTarget,P=[...a("lista").children],G=P.length>1?Math.abs(P[1].offsetTop-P[0].offsetTop):n.offsetHeight,ne=v.clientY,Le=l;R=!0;try{g.setPointerCapture(
v.pointerId)}catch{}n.classList.add("cb-lleva");let qe=Ze=>{let ua=Ze.clientY-ne;n.style.transform=`translateY(${ua}px)`,Le=Math.max(0,Math.min(P.length-1,l+Math.round(ua/G))),P.forEach((Ie,Ae)=>{Ie!==n&&(Ie.style.transform=
Ae>l&&Ae<=Le?`translateY(${-G}px)`:Ae<l&&Ae>=Le?`translateY(${G}px)`:"")})},Fe=()=>{g.removeEventListener("pointermove",qe),R=!1,Le!==l?Ee(l,Le):Q()};g.addEventListener("pointermove",qe),g.addEventListener("pointerup",Fe,
{once:!0}),g.addEventListener("pointercancel",Fe,{once:!0})}function Q(){if(R)return;let v=a("lista");v.textContent="",x.forEach((l,g)=>{let P=h("li",g===_?"on":g<_?"ya":""),G=h("button","cb-mango"),ne=h("button","cb-can\
cion"),Le=h("button","cb-x"),qe=h("span"),Fe=g===_?"Ahora":g===_+1?"Sigue":"";G.innerHTML=s.mango,G.setAttribute("aria-label","Mover «"+l.t+"»: arrastra, o usa las flechas"),G.onpointerdown=ua=>C(ua,P,g),G.onkeydown=ua=>{
let Ie=ua.key==="ArrowUp"?-1:ua.key==="ArrowDown"?1:0;if(!Ie)return;ua.preventDefault(),Ee(g,g+Ie);let Ae=v.children[Math.max(0,Math.min(x.length-1,g+Ie))];Ae&&Ae.firstChild.focus()};let Ze=h("small","",[l.a,l.s?Pt(l.s):
""].filter(Boolean).join(" · "));if(Fe&&Ze.prepend(h("em","",Fe)),qe.append(h("b","",l.t),Ze),ne.append(qe),ne.setAttribute("aria-label","Tocar ya «"+l.t+"»"),ne.onclick=()=>pe(g),Le.innerHTML=s.quitar,Le.setAttribute(
"aria-label","Quitar «"+l.t+"» de la fila"),Le.onclick=()=>ia(g),P.append(G,ne),!Fe&&x.length>2){let ua=h("button","cb-luego-b","Que siga");ua.setAttribute("aria-label","Que «"+l.t+"» sea la que sigue"),ua.onclick=()=>i(
g),P.append(ua)}P.append(Le),v.appendChild(P)});let n=x.reduce((l,g)=>l+(g.s||0),0);a("m-cabeza").hidden=!x.length,I(a("m-total"),vi(x.length)+(n?" · "+bi(n):""))}function Ce(){let v=x.filter(l=>l.f&&!l.id),n=a("m-guard\
a");n.hidden=!v.length||e.alAire(),!n.hidden&&(I(n.firstChild,v.length===1?"«"+v[0].t+"» es solo de este equipo: se va al cerrar la Cabina.":v.length+" canciones son solo de este equipo: se van al cerrar la Cabina."),n.
lastChild.onclick=()=>e.almacen().guardar(v.map(l=>l.f),l=>{v.forEach(g=>{let P=l.get(g.f);P&&Object.assign(g,{id:P.id,t:P.t,a:P.a})}),Ne(),$e()}))}function He(){Ce();let v=x[_],n=De(),l=x[_+1];if(a("mini").hidden=!v||!(n||
e.alAire()),a("plato").hidden=!v,a("m-vacia").hidden=!!v,!v)return;I(a("m-que"),v.t),I(a("m-quien"),Date.now()<Xe?ea:n&&X.espera?"Cargando…":re?"Bajando…":v.a||"De la radio");let g=a("m-foto"),P=v.art||"/static/img/g\
eneric_song.jpg";g.dataset.de!==P&&(g.dataset.de=P,g.src=P);let G=a("m-play"),ne=n&&!re;G.dataset.va!==String(ne)&&(G.dataset.va=String(ne),G.firstChild.innerHTML=ne?s.pausa:s.play,I(G.lastChild,ne?"Pausa":"Tocar")),a("m\
-sigue").disabled=!x[_+1],a("m-parar").disabled=!ne,a("m-repite").setAttribute("aria-pressed",String(!!d.repite));let Le=e.hablaLuego()?"Al terminar se abre tu micrófono":d.repite?"Se repite hasta que la pares":l?d.sola===
!1?"Al terminar se detiene. Después: "+l.t:"Sigue: "+l.t:"No hay otra después";I(a("m-luego"),Le);let qe=a("mini-play");qe.dataset.va!==String(ne)&&(qe.dataset.va=String(ne),qe.innerHTML=ne?s.pausa:s.play,qe.setAttribute(
"aria-label",ne?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=!l,I(a("mini-que"),v.t),ra=Le,m()}let $e=()=>{Q(),He()},oa=!1,ra="",t=()=>De()&&isFinite(X.a.duration)?Math.max(0,X.a.duration-X.a.currentTime):
0;function m(){let v=x[_];if(v){let n=X&&X.m===v?X.a:null,l=n&&isFinite(n.duration)&&n.duration?n.duration:v.s||0,g=n?n.currentTime:0,P=a("m-avance");oa||(P.value=l?Math.round(g/l*1e3):0,I(a("m-va"),Pt(g)),I(a("m-falta"),
"-"+Pt(l-g))),P.disabled=!n,I(a("mini-luego"),(De()?"Quedan "+Pt(l-g):"En pausa")+" · "+ra),a("m-falta").dataset.tono=De()&&!d.repite&&l-g<20?"ojo":""}if(L){let n=a("pads").querySelector("[aria-pressed=true]"),l=U.a;n&&
l.duration&&(n.querySelector("i").style.transform=`scaleX(${l.currentTime/l.duration})`,I(n.querySelector("small"),"Quedan "+Math.ceil(l.duration-l.currentTime)+" s"))}}setInterval(m,250);let O=new Map,Y=()=>(d.sep||[]).
slice(0,cn);function ee(){let v=a("pads"),n=Y();v.textContent="",n.forEach((l,g)=>{let P=h("button","cb-pad");P.dataset.k=l.k||"",P.setAttribute("aria-pressed",String(L===l.id)),P.append(h("i"),h("b","",l.t),h("small","",
[l.a,l.s?Math.round(l.s)+" s":""].filter(Boolean).join(" · "))),g<9&&!b&&P.append(h("kbd","",String(g+1))),P.onclick=()=>ie(l),v.appendChild(P)}),a("s-volumen").hidden=!n.length,I(a("s-nota"),n.length?"Toca uno y suena \
encima de la música. Tócalo otra vez para pararlo.":V.e==="cerrada"?"Entra al panel en este navegador para traer los separadores de la radio.":V.e==="lista"?"Elige los que quieras tener a mano.":V.e==="error"?"No se pu\
dieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separadores de la radio…")}function ie(v){if(S(),clearTimeout(U.t),L===v.id){L=0,de(U.g,0,.25),U.t=setTimeout(()=>U.a.pause(),270),ee();return}e.anota(
"separador",{t:v.t}),L=v.id,U.g.gain.cancelScheduledValues(0),U.g.gain.value=1,U.src=O.get(v.id)||c(v),U.a.src=U.src;let n=U.a.play();n&&n.catch(()=>{}),ee(),setTimeout(k,400)}let p=!1;async function k(){if(!(p||V.e!=="l\
ista")){p=!0;for(let v of Y())if(!O.has(v.id))try{let n=await fetch(c(v));n.ok&&O.set(v.id,URL.createObjectURL(await n.blob()))}catch{}p=!1}}let V={e:"nada",todas:[],grupos:[],p:null},r=async v=>{let n=await fetch(f+v,{headers:{
Accept:"application/json"}});if(n.status===401||n.status===403)throw Object.assign(new Error("sesión"),{cerrada:!0});if(!n.ok)throw new Error(String(n.status));return n.json()},y=v=>{let n=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.
exec(v||"");if(!n)return{t:u(v)||"Separador",a:"",k:""};let l=oo(n[2]);return{t:hi(n[3]),a:hi(n[1]),k:/fuego/.test(l)?"fuego":/adorac/.test(l)?"adoracion":/alabanza/.test(l)?"alabanza":""}};function D(){return V.e==="car\
gando"||V.e==="lista"?V.p:(V.e="cargando",Aa(),V.p=Promise.all([r("files"),r("playlists").catch(()=>[])]).then(([v,n])=>{let l=new Set(n.filter(G=>G.is_enabled&&G.description!==Dt).map(G=>G.id)),g=new Intl.Collator("es",
{numeric:!0,sensitivity:"base"});V.todas=(Array.isArray(v)?v:v.rows||[]).map(G=>{let ne=[...new Set((G.playlists||[]).filter(Ie=>!l.size||l.has(Ie.id)).map(Ie=>fs(Ie.name)).concat(/^10_programas\//i.test(G.path||"")?["Mi\
s grabaciones"]:[]))],Le=/^10_programas\//i.test(G.path||""),qe=Le&&(to(G.title)||G.title),Fe=ne.includes("Separadores")?y(G.title):null,Ze=qe||(Fe?Fe.t:u(G.title))||String(G.path||"").split("/").pop().replace(/\.[^.]+$/,
""),ua=qe?to(G.title)?"En vivo":G.artist||"Tuyo":Fe?Fe.a:u(G.artist)||"";return{id:G.id,t:Ze,a:ua,s:G.length||0,art:G.art?String(G.art).replace(/^https?:\/\/[^/]+/,""):"",g:ne,k:Fe?Fe.k:"",n:Fe?G.artist||"":Ze,q:oo([Ze,ua,
G.title,G.artist,G.album].concat(ne).join(" "))}}).sort((G,ne)=>g.compare(G.n,ne.n));let P=new Map;V.todas.forEach(G=>G.g.forEach(ne=>P.set(ne,(P.get(ne)||0)+1))),V.grupos=io.map(G=>G[1]).filter(G=>P.has(G)).concat([...P.
keys()].filter(G=>!io.some(ne=>ne[1]===G))).map(G=>[G,P.get(G)]),V.e="lista",d.sep||(d.sep=V.todas.filter(G=>G.g.includes("Separadores")).slice(0,8).map(Je),j())}).catch(v=>{V.e=v.cerrada?"cerrada":"error"}).then(()=>{Aa(),
ee()}))}let B=v=>na({id:v.id,t:v.t,a:v.a,s:v.s}),K=v=>Y().some(n=>n.id===v),Z=()=>Y().length<cn,N=v=>{d.sep=Y().filter(n=>n.id!==v),j(),ee()};function ae(v){return!d.sep&&V.e!=="error"&&V.e!=="cerrada"?(Promise.resolve(D()).
then(()=>{d.sep=d.sep||[],ae(v)}),!0):K(v.id)?!0:Z()?(d.sep=Y().concat([Je(v)]),j(),ee(),k(),!0):!1}let oe=()=>{V.e==="lista"&&(V.e="nada",D())};function Me(v,n){[...x,...Y()].forEach(l=>{l.id===v&&(l.t=n)}),Ne(),$e(),ee(),
oe()}function je(v){let n=[].concat(v);d.sep=Y().filter(l=>!n.includes(l.id)),j(),ee();for(let l=x.length-1;l>=0;l--)n.includes(x[l].id)&&ia(l);oe()}function _e(){r("playlists").catch(v=>{if(!v.cerrada)return;let n=V.e===
"cerrada";V.e="cerrada",ee(),e.alAire()?n||e.cerrada():Ua("fila")})}let Te=()=>{(V.e==="cerrada"||V.e==="error")&&(V.e="nada",D())};document.addEventListener("visibilitychange",()=>{!document.hidden&&V.e==="cerrada"&&Te()});
let Je=({id:v,t:n,a:l,s:g,k:P})=>({id:v,t:n,a:l,s:g,k:P}),Qe=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{return!1}},fa="fila",ya="",Ra="",Ba=80,Pa=null;function Ua(v){fa=
v,ya=v==="sep"?"Separadores":"",Ra="",Ba=80,a("busca").value="",a("bib").hidden&&(Pa=Qe()?document.activeElement:null,e.atras.abrir(za)),a("bib-alm").hidden=v==="sep",I(a("bib-t"),v==="sep"?"Elige tus separadores":"Canci\
ones de la radio"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0,Te(),D(),Aa(),a(b?"bib-x":"busca").focus({preventScroll:!0})}function za(){a("bib").hidden||(ca(),a("bib").hidden=!0,e.tapar(!1),e.atras.cerrar(
za),Pa?Pa.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur())}let ct=v=>fa==="sep"?Y().some(n=>n.id===v.id):x.some(n=>n.id===v.id);function Ga(v,n){let l=ct(n);v.classList.toggle("on",l);let g=v.
querySelector(".cb-signo");g.innerHTML=l?s.bien:s.mas,v.querySelector(".cb-cancion").setAttribute("aria-label",(fa==="sep"?l?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+n.t+"»")}function Ha(v){let n=h("li"),l=h("butto\
n","cb-redondo cb-oir"),g=h("button","cb-cancion"),P=h("span");return n.dataset.id=v.id,l.innerHTML=pa(v.id)?s.pausa:s.play,l.setAttribute("aria-label","Oír antes «"+v.t+"», solo tú"),l.onclick=()=>Sa(v),P.append(h("\
b","",v.t),h("small","",[v.a,Pt(v.s)].filter(Boolean).join(" · "))),g.append(P,h("i","cb-signo")),g.onclick=()=>{if(fa==="fila")na({id:v.id,t:v.t,a:v.a,s:v.s,art:v.art});else if(ct(v))d.sep=Y().filter(G=>G.id!==v.id),j(),
ee();else if(Y().length>=cn){I(a("bib-cuenta"),`Caben ${cn}: quita uno para poner otro.`);return}else d.sep=Y().concat([Je(v)]),j(),ee(),k();Ga(n,v),Qa()},n.append(l,g),Ga(n,v),n}function Qa(){let v=x.length,n=x.reduce((l,g)=>l+
(g.s||0),0);I(a("bib-cuenta"),V.e!=="lista"?"":fa==="sep"?Y().length+" de "+cn+" a mano":v?"En tu fila: "+vi(v)+" · "+bi(n):"Toca una canción para agregarla")}function Aa(){if(a("bib").hidden)return;let v=a("canciones"),
n=a("bib-dice"),l=a("grupos"),g=V.e==="lista";if(v.textContent="",n.textContent="",l.textContent="",a("busca").disabled=!g,Qa(),!g){let ne=h("p","",V.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra\
 una vez al panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":V.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(n.appendChild(
ne),V.e==="cerrada"){let Le=h("a","cb-fuerte","Entrar al panel");Le.href="/login",Le.target="_blank",Le.rel="noopener",n.appendChild(Le)}if(V.e!=="cargando"){let Le=h("button","cb-suave",V.e==="cerrada"?"Ya entré":"Inte\
ntar otra vez");Le.onclick=()=>{Te()},n.appendChild(Le)}return}[["",V.todas.length]].concat(V.grupos).forEach(([ne,Le])=>{let qe=h("button","",(ne||"Todas")+" "+Le);qe.setAttribute("aria-pressed",String(ne===ya)),qe.onclick=
()=>{ya=ne,Ba=80,Aa(),v.scrollTop=0},l.appendChild(qe)});let P=oo(Ra).split(/\s+/).filter(Boolean),G=V.todas.filter(ne=>(!ya||ne.g.includes(ya))&&P.every(Le=>ne.q.includes(Le)));G.length||n.appendChild(h("p","",Ra?`No en\
cuentro «${Ra}»${ya?" en "+ya:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),G.slice(0,Ba).forEach(ne=>v.appendChild(Ha(ne))),v.dataset.hay=String(G.length>Ba)}a("canciones").addEventListener("scroll",v=>{let n=v.
currentTarget;if(n.dataset.hay==="true"&&n.scrollTop+n.clientHeight>n.scrollHeight-500){let l=n.scrollTop;Ba+=80,Aa(),n.scrollTop=l}},{passive:!0});function Wa(){a("canciones").querySelectorAll("li").forEach(v=>{let n=pa(
v.dataset.id);v.firstChild.innerHTML=n?s.pausa:s.play,v.firstChild.classList.toggle("on",n)})}let pa=v=>e.oir().es("c"+v)&&e.oir().suena();function Sa(v){let n=e.oir();if(pa(v.id)){n.parar();return}n.tocar({k:"c"+v.id,t:v.
t,a:v.a,foto:v.art,u:c(v),s:v.s}),I(a("bib-cuenta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+v.t+"». Esto no sale al aire.")}function ca(){let v=e.oir(),n=v.va();n&&n.k[0]===
"c"&&v.parar()}function xa(){if(a("bib").hidden)return;let v=e.oir().va();Wa(),(!v||v.k[0]!=="c")&&Qa()}a("m-vol").value=d.volMus==null?60:d.volMus,a("s-vol").value=d.volSep==null?80:d.volSep,a("m-baja").checked=d.baja!==
!1,a("m-sola").checked=d.sola!==!1,a("m-play").onclick=we,a("m-sigue").onclick=()=>pe(_+1),a("m-parar").onclick=Oe,a("m-repite").onclick=()=>{d.repite=!d.repite,j(),ke()},a("mini-play").onclick=we,a("mini-otra").onclick=
()=>pe(_+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=v=>{d.volMus=Number(v.target.value),j(),F&&A.gain.setTargetAtTime(d.volMus/100,F.currentTime,.03)},a("s-vol").oninput=v=>{d.volSep=Number(v.target.
value),j()},a("m-baja").onchange=v=>{d.baja=v.target.checked,j()},a("m-sola").onchange=v=>{d.sola=v.target.checked,j(),He()},a("m-avance").oninput=v=>{let n=X&&X.a;if(!n||!isFinite(n.duration))return;oa=!0;let l=Number(v.
target.value)/1e3*n.duration;I(a("m-va"),Pt(l)),I(a("m-falta"),"-"+Pt(n.duration-l))},a("m-avance").onchange=v=>{let n=X&&X.a;oa=!1,n&&isFinite(n.duration)&&(n.currentTime=Math.min(Number(v.target.value)/1e3*n.duration,n.
duration-1))},a("m-vaciar").onclick=()=>{let v=De()?X.m:null;for(let n=x.length-1;n>=0;n--)x[n]!==v&&ia(n);v||(_=-1,$e())},a("m-radio").onclick=()=>Ua("fila"),a("s-elige").onclick=()=>Ua("sep"),a("archivos").onchange=v=>{
Ye(v.target.files),v.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=za,a("bib-sube").onclick=()=>{za(),e.almacen().subir()},a("bib-borra").onclick=()=>{za(),e.almacen().ver(!0)},a("bib").addEventListener("cli\
ck",v=>{v.target.id==="cb-bib"&&za()});let Fa=0;a("busca").oninput=v=>{clearTimeout(Fa);let n=v.target.value.trim();Fa=setTimeout(()=>{Ra=n,Ba=80,Aa(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=v=>{v.key==="E\
nter"&&v.target.blur()},a("m-foto").onerror=v=>{let n=v.target;n.src.indexOf("generic_song")<0&&(n.src="/static/img/generic_song.jpg")};function ot(v){if(!a("bib").hidden)return v.key==="Escape"?(za(),!0):!1;if(v.repeat&&
/^[ 1-9]$/.test(v.key))return v.key===" "&&Qe()?!1:(v.preventDefault(),!0);if(v.key===" "&&x.length&&!Qe())return v.preventDefault(),document.activeElement&&document.activeElement.blur(),we(),!0;let n=/^[1-9]$/.test(v.key)?
Y()[Number(v.key)-1]:null;return n?(ie(n),!0):!1}return $e(),ee(),setTimeout(D,700),{conectar:Se,nivelar:H,agachar:Re,hacerSitio:$,frenar:ye,seguirla:be,otra:xe,alternar:we,pausar:We,oido:xa,callar:me,alDia:ke,queda:t,precargar:k,
tecla:ot,cerrar:za,abierta:()=>!a("bib").hidden,meter:B,ponerSep:ae,quitarSep:N,tieneSep:K,hayHueco:Z,refrescar:oe,renombrar:Me,olvidar:je,cancion:()=>De()&&!re?X.m:null,separador:()=>L,_:()=>({lista:x.map(v=>v.t),i:_,suena:De(),
bib:V.e,todas:V.todas.length,va:X?X.a.currentTime:0,nivel:w,guardados:O.size,plato:X===le?"A":X===te?"B":""})}}var Mi="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",un=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Ci=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Ai={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},ps=[["platillo","Platillo","",{}]],Ti=([e,a,s,T],d)=>Object.assign({id:e,
n:a,d:s,g:d},d==="fondos"?{fondo:!0}:{},T),kn=Object.keys(Ai).flatMap(e=>Ai[e].map(a=>Ti(a,e))).concat(ps.map(e=>Ti(e,"")));var co='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',ms='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',lo=12,bs=30*1048576,ki=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${co}Favoritos</button>${un.map(([a,s,T])=>`<button type="button" \
data-grupo="${a}" data-k="${T}" aria-pressed="false">${s}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${co}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${ms}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function ji(e){let{$:a,O:s,recordar:T,motor:d,movil:j}=e,
S=window.AF_SONIDOS||Mi,u=null,b,f,c,h,I,F=!1,A="",q=!1,M=[],le=null,te=0,U=new Map,X=new Map,re=new Set,W=new Map,w=new Set,L=()=>s.favs||Ci,x=new Map(kn.map(t=>[t.id,t])),_=t=>x.get(t)||M.find(m=>m.id===t),ue=(t,m,O)=>{
let Y=u.currentTime,ee=t.gain,ie=ee.value;ee.cancelScheduledValues(Y),ee.setValueAtTime(ie,Y),ee.linearRampToValueAtTime(m,Y+O)},de=t=>Math.pow(t/80,1.5),Se=()=>de(s.volSon==null?80:s.volSon),Be=()=>.55*de(s.volFon==null?
80:s.volFon);function De(t,m){u=t.ctx,b=t.G,I=m,f=b(Se()),c=b(Be()),h=b(1),f.connect(I),c.connect(h),h.connect(I);let O=b(1);return f.connect(O),h.connect(O),O}let We=t=>new Promise((m,O)=>{let Y=u.decodeAudioData(t,m,O);
Y&&Y.then&&Y.then(m,O)});async function pe(t){if(t.mio)return t.blob.arrayBuffer();let m=S+(t.archivo||t.id)+".mp3",O=null;try{O=await caches.open("af-sonidos");let ee=await O.match(m);if(ee)return ee.arrayBuffer()}catch{}
let Y=await fetch(m,{credentials:"omit"});if(!Y.ok)throw new Error(String(Y.status));return O&&O.put(m,Y.clone()).catch(()=>{}),Y.arrayBuffer()}function se(t){if(U.has(t)){let Y=U.get(t);return U.delete(t),U.set(t,Y),Promise.
resolve(Y)}if(X.has(t))return X.get(t);let m=_(t),O=pe(m).then(We).then(Y=>{X.delete(t),w.delete(t),U.set(t,Y);let ee=j?26:70;if(m.fondo)for(let ie of U.keys())ie!==t&&_(ie)&&_(ie).fondo&&!W.has(ie)&&U.delete(ie);for(let ie of U.
keys()){if(U.size<=ee)break;!W.has(ie)&&!L().includes(ie)&&U.delete(ie)}return Y},Y=>{throw X.delete(t),Y});return X.set(t,O),O}let ke=0;function J(){if(!u||ke)return;let t=L().concat($().map(m=>m.id),j?[]:kn.map(m=>m.id)).
find(m=>{let O=_(m);return O&&!O.fondo&&!U.has(m)&&!w.has(m)});t&&(ke=1,se(t).catch(()=>{w.add(t)}).then(()=>{ke=0,setTimeout(J,30)}))}async function we(t){let m=_(t);if(m){if(d(),W.has(t)){m.remate&&!W.get(t).cae?ea(t):
aa(t);return}if(re.delete(t)){Ee(t);return}if(m.frena&&e.frenar&&!F&&e.frenar()){i(t,1.5);return}if(!U.has(t)){re.add(t),w.delete(t),Ee(t);let O=Date.now();try{await se(t)}catch{let ee=re.delete(t);w.add(t),Ee(t),ee&&ia(
"«"+m.n+"» no se pudo bajar. Revisa tu internet y tócalo otra vez.","mal");return}if(!re.delete(t))return;if(Date.now()-O>(m.fondo?9e3:2500)){Ee(t),ia("«"+m.n+"» ya está listo. Tócalo otra vez.");return}}Oe(m,U.get(
t)),m.remate&&se(m.remate).catch(()=>{})}}function Oe(t,m){!F&&!t.fondo&&e.anota("sonido",{t:t.n,g:t.mio?"Los míos":(un.find(ie=>ie[0]===t.g)||[])[1]});let O=u.createBufferSource(),Y=b(t.fondo?0:t.gana||1),ee={n:O,g:Y,s:t,
t:0};if(O.buffer=m,O.connect(Y),Y.connect(t.fondo?c:f),t.vuelta||t.fondo){let[ie,p]=t.vuelta||[0,m.duration];O.loop=!0,O.loopStart=ie,O.loopEnd=p}if(t.fondo){for(let[ie,p]of W)p.s.fondo&&aa(ie,1.4);F||(e.calla(),s.ultFon=
t.id,T()),ue(Y,t.gana||1,.9),O.start(0,t.vuelta?t.vuelta[0]:0)}else O.start(),O.loop||(ee.t=setTimeout(()=>Ke(t.id,ee),m.duration*1e3),ee.cola=setTimeout(()=>{ee.cae=!0,me()},Math.max(150,(m.duration-Math.min(1.2,m.duration*
.3))*1e3)));W.set(t.id,ee),ee.desde=Date.now(),ee.dura=O.loop?0:m.duration,me(),Ee(t.id),e.pintar()}let Ke=(t,m)=>{if(W.get(t)===m){W.delete(t);try{m.g.disconnect()}catch{}me(),Ee(t),e.pintar()}};function aa(t,m){let O=W.
get(t);if(!O)return;clearTimeout(O.t),clearTimeout(O.cola);let Y=m||(O.s.fondo?1.6:.16);ue(O.g,0,Y),W.delete(t),setTimeout(()=>{try{O.n.stop(),O.g.disconnect()}catch{}},Y*1e3+60),me(),Ee(t),e.pintar()}function ea(t){let m=_(
t).remate;aa(t,.12),se(m).then(O=>Oe(Object.assign({},_(m),{id:t}),O)).catch(()=>{})}let Xe=t=>{re.clear();for(let m of[...W.keys()])aa(m,t);xe()},me=()=>e.agachar(!F&&[...W.values()].some(t=>!t.s.fondo&&!t.cae));function fe(t){
if(!u)return;let m=(t?.42:1)*([...W.values()].some(O=>!O.s.fondo&&!O.cae)?.5:1);m!==le&&(h.gain.setTargetAtTime(m,u.currentTime,le==null||m<le?.12:.6),le=m)}let ze=()=>{for(let t of W.values())if(t.s.fondo)return t.s;return null},
H=()=>_(s.ultFon)&&_(s.ultFon).fondo?s.ultFon:"fondo-oracion";async function ve(){if(!ze()){let t=H(),m=await se(t);ze()||Oe(_(t),m)}return ze()}let Re=t=>{let m=ze();m&&aa(m.id,t||1.6)};function $(){return A==="favorito\
s"?L().map(_).filter(Boolean):A==="mios"?M:kn.filter(t=>t.g===A)}let ye=t=>t.mio?"mio":(un.find(m=>m[0]===t.g)||[])[2],be=t=>re.has(t.id)?"Cargando…":w.has(t.id)?"No se pudo bajar":W.has(t.id)&&t.remate&&!W.get(t.id).cae?
"Toca: platillo":W.has(t.id)&&t.fondo?"Sonando":t.d||"";function xe(){let t=a("sonidos"),m=$(),O=L();t.textContent="",t.dataset.elige=String(q),m.forEach((ee,ie)=>{let p=document.createElement("button"),k=(r,y)=>{let D=document.
createElement(r);return y&&(D.textContent=y),p.append(D),D};p.type="button",p.className="cb-pad",p.dataset.sonido=ee.id,p.dataset.k=ye(ee),ee.fondo&&(p.dataset.fondo=""),k("i"),k("b",ee.n),k("small");let V=k("em");if(V.innerHTML=
co,V.hidden=!O.includes(ee.id)||A==="favoritos",A==="favoritos"&&!j&&ie<9&&!q&&k("kbd","⇧"+(ie+1)),p.onclick=()=>q?C(ee.id):we(ee.id),t.append(p),q&&ee.mio){let r=document.createElement("div");r.className="cb-mio",r.innerHTML=
'<input type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[y,D]=r.querySelectorAll(
"input");y.value=ee.n,D.checked=!!ee.fondo,y.onchange=()=>{ee.n=y.value.trim()||ee.n,Ce(ee)},D.onchange=()=>{aa(ee.id),ee.fondo=D.checked,Ce(ee)},r.lastChild.onclick=()=>He(ee),t.append(r)}Ee(ee.id)});let Y=A==="mios"&&!M.
length?"Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":A==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":
q?"Toca los que quieras tener a mano. Hasta "+lo+".":A==="favoritos"&&!m.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(na),Ye(Y),a("son-elige").setAttribute("aria-pressed",String(q)),a("so\
n-elige").lastChild.textContent=q?"Listo":A==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(ee=>ee.setAttribute("aria-pressed",String(ee.dataset.grupo===A)))}let Ne="",
na=0,Ye=t=>{Ne=t;let m=a("son-nota");m.dataset.tono="",m.textContent=t,m.hidden=!t},ia=(t,m)=>{let O=a("son-nota");O.hidden=!1,O.dataset.tono=m||"",O.textContent=t,clearTimeout(na),na=setTimeout(()=>Ye(Ne),6e3)};function Ee(t){
let m=a("sonidos").querySelector('[data-sonido="'+t+'"]'),O=_(t);if(!m||!O)return;let Y=W.get(t),ee=m.firstChild;if(m.setAttribute("aria-pressed",String(!!Y)),m.toggleAttribute("data-espera",re.has(t)),m.toggleAttribute(
"data-sigue",!!Y&&!Y.dura),m.querySelector("small").textContent=be(O),ee.style.transition="none",ee.style.transform="",Y&&Y.dura){let ie=(Date.now()-Y.desde)/1e3;ee.style.transform=`scaleX(${Math.min(1,ie/Y.dura)})`,ee.offsetWidth,
ee.style.transition="transform "+Math.max(0,Y.dura-ie)+"s linear",ee.style.transform="scaleX(1)"}}let i=(t,m)=>{let O=a("sonidos").querySelector('[data-sonido="'+t+'"]');O&&(O.setAttribute("aria-pressed","true"),setTimeout(
()=>Ee(t),m*1e3))},R=t=>{A=t,s.grupoSon=t,T(),xe(),J()};function C(t){let m=L().slice(),O=m.indexOf(t);if(O>=0)m.splice(O,1);else if(m.length>=lo){ia("Ya tienes "+lo+". Quita uno para poner otro.","ojo");return}else m.push(
t);s.favs=m,T();let Y=a("sonidos").scrollTop;xe(),a("sonidos").scrollTop=Y}let Q=(t,m)=>new Promise((O,Y)=>{let ee=indexedDB.open("af-cabina",1);ee.onupgradeneeded=()=>ee.result.createObjectStore("sonidos",{keyPath:"id"}),
ee.onerror=()=>Y(ee.error),ee.onsuccess=()=>{let ie=ee.result,p=ie.transaction("sonidos",t),k=m(p.objectStore("sonidos"));p.oncomplete=()=>{ie.close(),O(k&&k.result)},p.onabort=p.onerror=()=>{ie.close(),Y(p.error)}}}),Ce=({
id:t,n:m,d:O,fondo:Y,gana:ee,blob:ie,cuando:p})=>Q("readwrite",k=>k.put({id:t,n:m,d:O,fondo:Y,gana:ee,blob:ie,cuando:p,mio:!0})).catch(()=>ia("No se pudo guardar en este equipo.","mal"));async function He(t){aa(t.id),M=M.
filter(m=>m!==t),U.delete(t.id),s.favs&&(s.favs=s.favs.filter(m=>m!==t.id),T()),xe(),await Q("readwrite",m=>m.delete(t.id)).catch(()=>{})}function $e(t){let m=t.getChannelData(0),O=t.numberOfChannels>1?t.getChannelData(1):
m,Y=Math.round(t.sampleRate*.4),ee=0,ie=0;for(let p=0;p<m.length;p+=Y>>1){let k=0,V=Math.min(m.length,p+Y);for(let r=p;r<V;r++){let y=m[r],D=O[r];k+=y*y+D*D;let B=Math.max(Math.abs(y),Math.abs(D));B>ie&&(ie=B)}ee=Math.max(
ee,k/(2*Y))}return Math.min(6,.26/(Math.sqrt(ee)+1e-6),1.3/(ie+1e-6))}async function oa(t){d();let m=0,O=null;for(let Y of t){if(Y.size>bs){ia("«"+Y.name+"» pesa demasiado: hasta 30 MB.","mal");continue}ia("Preparando \
«"+Y.name+"»…");try{let ee=await We(await Y.arrayBuffer()),ie="mio-"+Date.now().toString(36)+m,p=(Y.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);O={id:ie,n:p.
charAt(0).toUpperCase()+p.slice(1),d:ee.duration<60?Math.max(1,Math.round(ee.duration))+" s":Math.round(ee.duration/60)+" min",fondo:ee.duration>45,gana:$e(ee),blob:Y,cuando:Date.now(),mio:!0},await Ce(O),M.push(O),U.set(
ie,ee),m++}catch{ia("«"+Y.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}m&&(A="mios",s.grupoSon=A,T(),xe(),ra(),ia(m===1?"«"+O.n+"» quedó en «Míos».":m+" sonidos quedaron en «Míos»."))}
Q("readonly",t=>t.getAll()).then(t=>{M=(t||[]).sort((m,O)=>m.cuando-O.cuando),xe()}).catch(()=>{});function ra(){let t=a("son-g"),m=t.querySelector("[aria-pressed=true]");m&&t.scrollTo({left:m.offsetLeft-t.offsetLeft-(t.
clientWidth-m.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(t=>{t.onclick=()=>{R(t.dataset.grupo),ra()}}),a("son-elige").onclick=()=>{q=!q,xe()},a("son-mas").querySelector(
"input").onchange=t=>{let m=[...t.target.files];t.target.value="",m.length&&oa(m)},a("e-vol").value=s.volSon==null?80:s.volSon,a("e-vol").oninput=t=>{s.volSon=Number(t.target.value),T(),u&&f.gain.setTargetAtTime(Se(),u.currentTime,
.03)},a("e-fon").value=s.volFon==null?80:s.volFon,a("e-fon").oninput=t=>{s.volFon=Number(t.target.value),T(),u&&c.gain.setTargetAtTime(Be(),u.currentTime,.03)},A=["favoritos",...un.map(t=>t[0])].includes(s.grupoSon)?s.grupoSon:
"favoritos",xe(),{conectar:De,preparar:J,tocar:we,parar:aa,pararTodo:Xe,pararFondo:Re,nivelar:fe,fondo:ze,acompana:ve,alistarFondo:()=>se(H()).catch(()=>{}),suenan:()=>F?0:W.size,largo:()=>[...W.values()].some(t=>!t.dura||
t.dura>2.5),probar:t=>{F=t,Xe(.05)},favorito:t=>{let m=L()[t];m&&we(m)},_:()=>({vivos:[...W.keys()],hechos:U.size,pide:[...re],fallo:[...w],grupo:A,favs:L(),mios:M.map(t=>({id:t.id,n:t.n,gana:t.gana,fondo:t.fondo})),fondo:(ze()||
{}).id||"",volumen:f?f.gain.value:0,baja:h?h.gain.value:1})}}var Li=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],hs=["Suave","Normal","Fuerte"],zi=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${ki(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Li.map(([a,s,T])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${s}</b><small>${T}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${hs.map((a,s)=>`<button type="button" data-fuerza="${s}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,vs=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,uo=new WeakMap;async function qi(e){if(!uo.has(e)){let a=URL.createObjectURL(new Blob([vs],{type:"text/javas\
cript"}));uo.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await uo.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function gs(e,a){let s=Math.
round(a*e.sampleRate),T=e.createBuffer(2,s,e.sampleRate);for(let d=0;d<2;d++){let j=T.getChannelData(d),S=0;for(let u=0;u<s;u++){let b=u/s,f=.5*Math.pow(1-b,1.5)+.05;S+=(Math.random()*2-1-S)*f,j[u]=S/Math.sqrt(f)*Math.pow(
10,-3*b)*Math.min(1,u/500)}}return T}function ys(e){let a=e.sampleRate*3,s=e.createBuffer(1,a,e.sampleRate),T=s.getChannelData(0);for(let d=0;d<a;d++)T[d]=(Math.random()*2-1)*.1;for(let d=0;d<46;d++){let j=Math.floor(Math.
random()*(a-300)),S=Math.pow(Math.random(),3)*1.6+.25;for(let u=0;u<120;u++)T[j+u]+=(Math.random()*2-1)*S*Math.exp(-u/16)}return s}var ws=e=>{let a=new Float32Array(1025);for(let s=0;s<1025;s++)a[s]=Math.tanh(e*(s/512-1))/
Math.tanh(e);return a};function Es(e,a,s,T){let d=A=>{let q=e.createGain();return q.gain.value=A,q},j=d(1),S=d(1),u=[],b=(A,q,M,le)=>{let te=e.createBiquadFilter();return te.type=A,te.frequency.value=q,M!=null&&(te.Q.value=
M),le!=null&&(te.gain.value=le),te},f=(...A)=>{A.reduce((q,M)=>(q.connect(M),M))},c=(A,q)=>{let M=e.createDynamicsCompressor();return M.threshold.value=A,M.knee.value=10,M.ratio.value=q,M.attack.value=.004,M.release.value=
.16,M},h=A=>{let q=e.createWaveShaper();return q.curve=ws(A),q.oversample="2x",q},I=!1,F=.06;if(a==="locutor")f(j,b("lowshelf",160,null,[3,5,7][s]),b("peaking",390,1,[-2,-3,-4][s]),b("peaking",3300,.9,[2.5,4,5.5][s]),b("\
highshelf",9500,null,[1,2,3][s]),c(-30,4),d([.8,.72,.64][s]),S);else if(a==="templo"){I=!0,F=3.2;let A=e.createDelay(.1),q=e.createConvolver();A.delayTime.value=.022,q.buffer=gs(e,3),f(j,A,b("highpass",220),b("lowpass",5200),
q,d([.45,.85,1.5][s]),S)}else if(a==="eco"){I=!0,F=4;let A=e.createDelay(1),q=d([.3,.42,.55][s]),M=b("lowpass",3200),le=b("highpass",240);A.delayTime.value=.33,f(j,M,le,A,d([.34,.5,.68][s]),S),A.connect(q),q.connect(M)}else if(a===
"telefono")f(j,b("highpass",430),b("highpass",430),b("lowpass",3e3),b("lowpass",3e3),b("peaking",1700,1,5),c(-26,6),d([1.4,2.2,3.4][s]),h([1.2,2,3.2][s]),d([.66,.39,.26][s]),S);else if(a==="antigua"){let A=e.createDelay(
.05),q=e.createOscillator(),M=d(5e-4),le=e.createBufferSource(),te=d([.1,.17,.28][s]),U=b("highpass",520);A.delayTime.value=.008,q.frequency.value=.9,q.connect(M),M.connect(A.delayTime),q.start(),le.buffer=ys(e),le.loop=
!0,le.start(),f(j,c(-28,5),d([1.8,2.8,4.4][s]),h([1.6,2.6,4][s]),A,U,b("highpass",520),b("lowpass",2500),b("lowpass",2500),b("peaking",1150,1.1,4),d([.56,.4,.31][s]),S),le.connect(te),te.connect(U),u.push(q,le)}else a===
"profunda"&&(T.parameters.get("r").value=[.87,.8,.73][s],f(j,T,b("lowshelf",170,null,3),b("peaking",2600,.8,3),d(.8),S),F=.08);return{e:j,s:S,seco:I,cola:F,quitar:()=>{u.forEach(A=>{try{A.stop()}catch{}});try{S.disconnect(),
a==="profunda"&&T.disconnect()}catch{}}}}function xi({anota:e,$:a,O:s,recordar:T,motor:d,pintar:j,yo:S,movil:u,mesa:b}){let f=null,c,h,I,F,A,q=!1,M=0,le=!1,te={id:s.voz==="locutor"?"locutor":"natural",rama:null,grave:null},
U={id:"natural",rama:null,grave:null},X=()=>q?U:te,re=ji({$:a,O:s,recordar:T,motor:d,movil:u,pintar:j,agachar:J=>b().agachar(J),frenar:()=>b().frenar(),calla:()=>b().hacerSitio(),anota:e}),W=(J,we)=>a("p-voz").querySelectorAll(
J).forEach(we),w=J=>{let we=(s.fuerza||{})[J];return we==null?1:we},L=(J,we,Oe)=>{let Ke=f.currentTime,aa=J.gain,ea=aa.value;aa.cancelScheduledValues(Ke),aa.setValueAtTime(ea,Ke),aa.linearRampToValueAtTime(we,Ke+Oe)};function x(J){
f=J.ctx,c=J.G,h=c(1),te.seco=c(1),te.sale=c(1),I=c(1),F=c(1),A=c(1),U.seco=c(1),U.sale=c(0),h.connect(te.seco),te.seco.connect(te.sale),te.sale.connect(F),F.connect(A),U.seco.connect(U.sale),U.sale.connect(A),I.connect(J.
maestro);let we=re.conectar(J,I);return f.audioWorklet?qi(f).then(Oe=>{te.grave=Oe,te.id==="profunda"&&ue(te)}).catch(_):_(),te.id!=="natural"&&ue(te),{entra:h,sale:te.sale,oreja:A,sonidos:we}}let _=()=>{le=!0,W("[data-v\
oz=profunda]",J=>{J.hidden=!0}),X().id==="profunda"&&de("natural")};function ue(J){if(!f)return;let we=J.rama;if(J.rama=null,we)try{L(we.e,0,.03),we.seco||L(we.s,0,.03),setTimeout(()=>{(!J.rama||J.rama.id!=="profunda"||we.
id!=="profunda")&&we.quitar();try{h.disconnect(we.e)}catch{}},we.cola*1e3+60)}catch{}if(J.id!=="natural"&&(J.id!=="profunda"||J.grave)){if(we&&we.id==="profunda"&&J.id==="profunda"){J.rama=we,J.grave.parameters.get("r").
value=[.87,.8,.73][w(J.id)],L(we.e,1,.03),L(we.s,1,.03);return}J.rama=Es(f,J.id,w(J.id),J.grave),J.rama.id=J.id,J.rama.e.gain.value=0,h.connect(J.rama.e),J.rama.s.connect(J.sale),L(J.rama.e,1,.03)}L(J.seco,!J.rama||J.rama.
seco?1:0,.03)}function de(J){let we=X();J===we.id||J==="profunda"&&le||(we.id=J,q||(s.voz=J,T()),ue(we),se(),j())}function Se(J){if(J!==q){if(d(),clearTimeout(M),re.probar(J),q=J,J)U.id=te.id,h.connect(U.seco),!U.grave&&
!le&&qi(f).then(we=>{U.grave=we,q&&U.id==="profunda"&&ue(U)}).catch(()=>{}),ue(U),L(I,0,.01);else{U.id="natural",ue(U);try{h.disconnect(U.seco)}catch{}M=setTimeout(()=>L(I,1,.03),260)}L(U.sale,J?1:0,.04),L(F,J?0:1,.04),se(),
j()}}let Be=()=>{let J=U.id;Se(!1),de(J)};function De(J,we){let Oe=0,Ke=0,aa="",ea=!1,Xe=0,me=0;J.addEventListener("pointerdown",ze=>{ze.button||(d(),aa=X().id,ea=!1,Ke=performance.now(),Xe=ze.clientX,me=ze.clientY,clearTimeout(
Oe),Oe=setTimeout(()=>{ea=!0,de(we)},ze.pointerType==="mouse"?0:80))});let fe=ze=>{if(!Ke)return;clearTimeout(Oe);let H=performance.now()-Ke>450;Ke=0,ze.type==="pointercancel"?ea&&de(aa):de(H?aa:aa===we?"natural":we)};J.
addEventListener("pointermove",ze=>{Ke&&performance.now()-Ke<350&&Math.hypot(ze.clientX-Xe,ze.clientY-me)>14&&fe({type:"pointercancel"})}),J.addEventListener("pointerup",fe),J.addEventListener("pointercancel",fe),J.addEventListener(
"contextmenu",ze=>ze.preventDefault()),J.addEventListener("click",ze=>{ze.detail===0&&(d(),de(X().id===we?"natural":we))})}let We="";function pe(J){if(J){if(We)return;We=X().id==="eco"?"natural":X().id,d(),de("eco")}else
We&&(de(We),We="")}function se(){let J=S(),we=X();W("[data-voz]",ze=>ze.setAttribute("aria-pressed",String(ze.dataset.voz===we.id))),a("fuerza").hidden=we.id==="natural",W("[data-fuerza]",ze=>ze.setAttribute("aria-presse\
d",String(Number(ze.dataset.fuerza)===w(we.id))));let Oe=a("e-prueba"),Ke=a("e-sacar"),aa=q?J.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis audífonos»":J.graba?"Solo lo oyes tú; no se graba":"So\
lo lo oyes tú; los oyentes, no",ea=J.graba?"Ponerlo":"Sacar al aire",Xe=ea+": "+ke(U.id);Oe.hidden=!J.aire,Oe.firstChild.checked=q,Oe.dataset.si=String(q),a("p-efectos").dataset.prueba=a("p-voz").dataset.prueba=String(q),
Oe.querySelector("small").textContent!==aa&&(Oe.querySelector("small").textContent=aa),Ke.hidden=!q||U.id===te.id,Ke.setAttribute("aria-label",Xe),Ke.textContent!==ea&&(Ke.textContent=ea);let me="Un toque lo deja puesto.\
 Apretado, dura lo que aprietes."+(J.aire||J.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),fe=a("e-dice");fe.textContent!==me&&(fe.textContent=me),a("e-probar").hidden=J.aire||!J.abierto}W(
"[data-voz]",J=>{J.dataset.voz==="natural"?J.onclick=()=>de("natural"):De(J,J.dataset.voz)}),W("[data-fuerza]",J=>{J.onclick=()=>{s.fuerza=Object.assign({},s.fuerza,{[X().id]:Number(J.dataset.fuerza)}),T(),ue(X()),se()}}),
a("e-prueba").firstChild.onchange=J=>Se(J.target.checked),a("e-sacar").onclick=Be;function ke(J){return(Li.find(we=>we[0]===J)||[])[1]}return se(),{conectar:x,son:re,dejarPrueba:()=>{q&&Se(!1)},tecla:pe,pintar:se,voz:de,
activa:()=>te.id,nombre:()=>ke(te.id),quitar:()=>{Se(!1),de("natural")},acabo:()=>{Se(!1),re.pararTodo(.3),te.id!=="locutor"&&de("natural")},_:()=>({activa:X().id,enAire:te.id,prueba:q,nivel:w(X().id),son:re._(),grave:!!te.
grave,aire:I?I.gain.value:1})}}var Ss=[1875,2344,2812],fo=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,As=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Di=e=>new Promise(a=>setTimeout(a,e)),Pi=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Ts(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),s=a?a[1]:e,T=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+s:(fo.test(s)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(s)?"Parlantes":s)+(T?" · "+T:"")}function _i({$:e,O:a,recordar:s,motor:T,suave:d,hoja:j,cerrarHoja:S,avisar:u,pintar:b,abrirMic:f,yo:c}){let h=null,I=null,F=null,A=null,q=!1,M=!1,le=!1,te="",U="",X="",re=0,W=[],w=()=>a.
volOido==null?100:a.volOido,L=(Ee,i)=>{Ee.textContent!==i&&(Ee.textContent=i)};function x(Ee){h=Ee.ctx,I=Ee.G(1),F=Ee.G(0),A=Ee.G(w()/100);let i=Ee.limitador();return Ee.voz.connect(F),F.connect(I),I.connect(i),i.connect(
A),A.connect(h.destination),Be(),I}function _(Ee){Ee=Ee.filter(R=>R.kind==="audiooutput"&&R.label);let i=Ee.find(R=>R.deviceId==="default");W=Ee.filter(R=>R.deviceId&&!/^(default|communications)$/.test(R.deviceId)).map(R=>({
id:R.deviceId,t:R.label,n:Ts(R.label),base:!!i&&i.label.endsWith(R.label)})),Be()}let ue=()=>W.find(Ee=>Ee.id===a.salida)||W.find(Ee=>Ee.base)||{id:"",t:"",n:""},de=()=>W.length>1&&!!(h&&h.setSinkId),Se=()=>[a.salida||""].
concat(c().mics.map(Ee=>Ee.id),W.map(Ee=>Ee.id)).join("|");async function Be(){if(!h||!h.setSinkId)return;let Ee=W.some(i=>i.id===a.salida)?a.salida:"";if(h.sinkId!==Ee){try{await h.setSinkId(Ee)}catch{if(Ee)try{await h.
setSinkId("")}catch{}}h.state!=="running"&&h.resume().catch(()=>{})}}let De=Ee=>{Ee.setSinkId&&W.some(i=>i.id===a.salida)&&Ee.setSinkId(a.salida).catch(()=>{})};function We(Ee,i){let R=(Q,Ce)=>{let He=document.createElement(
"option");He.value=Q,He.textContent=Ce,Ee.appendChild(He)},C=W.find(Q=>Q.base);R("",C?C.n+" (la de este equipo)":"La de este equipo"),W.forEach(Q=>{Q!==C&&R(Q.id,Q.n)}),Ee.value=W.some(Q=>Q.id===a.salida&&Q!==C)?a.salida:
"",Ee.onchange=async()=>{a.salida=Ee.value,s(),te="",q&&d(F,0,.005),await Be(),i()}}let pe=()=>{let Ee=c().flujo,i=Ee&&Ee.getAudioTracks()[0].getSettings().echoCancellation;return!!i&&i!=="false"},se=()=>M||q||!!a.oirme&&
!le,ke=()=>{c().flujo&&a.modo!=="mesa"&&!pe()&&!se()&&f(!0)};async function J(Ee){if(M||c().ocupado)return;if(q){a.oirme=!1,s(),Oe();return}a.oirme=!0,s(),M=!0,le=!1,T(),b();let i="";try{if((!c().flujo||pe())&&!await f(!!c().
flujo))return;i=c().fase==="lista"?await Ke():te===Se()||fo.test(ue().t)?"bien":"aire"}finally{M=!1,b()}i==="bien"?we():i==="bocina"?(le=!0,ke(),Ee?u("Eso suena por la bocina. Conecta tus audífonos para oírte."):aa("bo\
cina")):i==="aire"?aa("aire"):Ee||u("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function we(){c().flujo&&(q=!0,le=!1,te=Se(),ve=ze=be=ye=0,fe.length=0,d(F,1,.04),b(),
setTimeout(b,1600))}function Oe(){q=!1,F&&d(F,0,.008),b(),c().fase==="lista"&&ke()}async function Ke(){for(let ra=0;ra<12&&!c().senal;ra++)await Di(100);if(!c().senal)return"sordo";let Ee=c().crudo,i=new Float32Array(Ee.
frequencyBinCount),R=h.sampleRate/Ee.fftSize,C=Ss.map(ra=>Math.round(ra/R)),Q=h.currentTime+.14,Ce=[];Ee.smoothingTimeConstant=0,C.forEach((ra,t)=>{let m=h.createOscillator(),O=h.createGain(),Y=Q+t*.17;m.frequency.value=
ra*R,O.gain.setValueAtTime(0,Y),O.gain.linearRampToValueAtTime(.13,Y+.012),O.gain.setValueAtTime(.13,Y+.09),O.gain.exponentialRampToValueAtTime(4e-4,Y+.27),m.connect(O),O.connect(h.destination),m.start(Y),m.stop(Y+.3)});
for(let ra=performance.now()+1250;performance.now()<ra;await Di(15))Ee.getFloatFrequencyData(i),Ce.push({t:h.currentTime,nota:C.map(t=>Math.max(i[t-1],i[t],i[t+1])),lado:C.map(t=>Math.max(i[t-5],i[t+5]))});if(Ce.length<20)
return"sordo";let He=ra=>ra.sort((t,m)=>t-m)[ra.length>>1],$e=a.fuga&&a.fuga.con===Se()?Math.min(-40,a.fuga.db+8):-66,oa=0;re=-99;for(let ra=0;ra<.6;ra+=.015){let t=C.map((m,O)=>{let Y=Q+O*.17+ra,ee=Ce.filter(k=>k.t>=Y+.02&&
k.t<=Y+.1),ie=Ce.filter(k=>k.t>=Y-.075&&k.t<=Y-.01);if(!ee.length||!ie.length)return 0;let p=He(ee.map(k=>k.nota[O]));return p>$e&&p-He(ee.map(k=>k.lado[O]))>8&&p-He(ie.map(k=>k.nota[O]))>8?p:0}).filter(Boolean);t.length>
oa&&(oa=t.length,re=Math.min(...t),X=oa+" de 3, "+Math.round(re)+" dB, "+Math.round(ra*1e3)+" ms")}return oa||(X="ninguno"),oa>1?"bocina":"bien"}function aa(Ee){let i=()=>{S(),a.oirme=!1,s()},R=()=>{S(),q&&(q=!1,d(F,0,.008)),
J()},C=()=>{S(),le=!1,pe()?f(!0).then(we):we()},[Q,Ce,He]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tu\
s audífonos</b> y prueba otra vez.</p>",[["Ahora no",i],["Sí, son audífonos",()=>{a.fuga={con:Se(),db:Math.round(re)},s(),C()}],["Probar otra vez",R,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",c().fase==="gra\
ba"?"<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{i(),ke()}],["Sí, oírme",
C,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(c().fase==="lis\
ta"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",c().fase==="lista"?[["Cerrar",S],["Probar",R,"fuerte"]]:[["Entendido",S,"fuerte"]]]}[Ee];j(Q,Ce+(de()?'<label>Por dónde escucho<select id="cb-salida"\
></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),He),e("salida")&&We(e("salida"),()=>{(Ee!=="aire"||fo.test(ue().t))&&R()})}function ea(){U||(U=Se()),q&&
d(F,0,.005)}function Xe(){let Ee=U!==Se();if(U="",Be(),!Ee){q&&d(F,1,.05);return}let i=q;q=!1,te="",le=!1,b(),c().fase==="lista"?a.oirme&&c().flujo&&setTimeout(()=>{!q&&a.oirme&&J(!0)},700):i&&(u("Cambiaron tus audífonos\
. Cuando los tengas puestos, toca «Oírme»."),le=!0,ke())}let me=new Float32Array(512),fe=[],ze=0,H=0,ve=0,Re=0,$=0,ye=0,be=0;function xe(Ee){if(!q){fe.length=0;return}let i=c().crudo;i.smoothingTimeConstant=0,i.getFloatFrequencyData(
me);let R=8,C=1e-12,Q=0;for(let $e=8;$e<420;$e++)C+=Math.pow(10,me[$e]/10),me[$e]>me[R]&&(R=$e);let Ce=10*Math.log10(C);if(ve){if(Ee-ve>150&&($=Math.min($,Ce)),Ee-ve<560)return;if(ve=0,fe.length=0,ze=-30,$>Re-10){ye=Ee+Math.
min(9e4,4e3*Math.pow(3,be++)),d(F,1,.05);return}q=!1,le=!0,te="",b(),u("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),ke();return}fe.push(Ce),fe.length>12&&fe.shift(),Re=fe.reduce(($e,oa)=>$e+
oa,0)/fe.length;for(let $e=R-2;$e<=R+2;$e++)Q+=Math.pow(10,me[$e]/10);ze=me[R]>-34&&Q>.8*C&&Math.abs(R-H)<2?ze+1:Math.min(ze,0),H=R;let He=Ee>ye&&fe.length===12&&Re>-42&&Math.max(...fe)-Math.min(...fe)<8;(ze>=4||He)&&(He||
(Re=Ce),ve=Ee,$=0,d(F,0,.004))}let Ne=()=>As.test(ue().t)||!!h&&(h.baseLatency||0)+(h.outputLatency||0)>.15;function na(){let Ee=e("oirme"),i=c();Ee.setAttribute("aria-checked",String(q)),Ee.dataset.prueba=String(M),L(Ee.
querySelector("b"),M?"Un momento…":q?"Te estás oyendo":"Oírme en mis audífonos"),L(Ee.querySelector("small"),M?i.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":q?i.mudo?i.fase==="graba"?"Solo \
tú: tu voz no se graba":"Solo tú: los oyentes no te escuchan":Ne()?"Sin cable te llega un poco tarde":i.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),e("oidos-ma\
s").hidden=!q&&w()===100,e("oido-no").hidden=!q}e("oirme").onclick=()=>J(),e("oido-no").onclick=()=>aa("nada"),e("voido").value=w(),e("voido").oninput=Ee=>{a.volOido=Number(Ee.target.value),s(),A&&d(A,a.volOido/100,.03)};
let Ye=null,ia=null;return{conectar:x,leer:_,por:De,oye:()=>q,sinEco:se,alternar:J,antes:ea,cambio:Xe,vigilar:xe,pintar:na,revisar:Be,abierto:()=>{a.oirme&&!q&&c().fase==="lista"&&J(!0)},cerrado:()=>{q=!1,F&&d(F,0,.008)},
_:()=>{I&&!Ye&&(Ye=h.createAnalyser(),Ye.fftSize=2048,A.connect(Ye),ia=new Float32Array(2048));let Ee=0;if(Ye){Ye.getFloatTimeDomainData(ia);for(let i of ia)Ee=Math.max(Ee,Math.abs(i))}return{si:q,probando:M,bocina:le,eco:pe(),
oye:Ee,medida:X,sale:ue().n,salidas:W.map(i=>i.n)}}}}function Ms(){let a=new DataView(new ArrayBuffer(160044)),s=(T,d)=>{for(let j=0;j<d.length;j++)a.setUint8(T+j,d.charCodeAt(j))};s(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),s(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),s(36,"data"),a.setUint32(40,8e4*2,!0);for(let T=0;T<8e4;T++)a.setInt16(44+T*2,Math.round(66*Math.sin(2*
Math.PI*20*T/8e3)),!0);return new Blob([a.buffer],{type:"audio/wav"})}function Oi(e){let a=null,s=!1,T=null,d=0,j=0,S=0,u=null,b="",f=!1;function c(){if(!a){a=new Audio(URL.createObjectURL(Ms())),a.loop=!0,a.addEventListener(
"pause",()=>{s&&setTimeout(()=>{s&&a.paused&&a.play().catch(()=>{})},250)});try{a.load()}catch{}}}function h(){c(),A=null,q=!1,b="",s=!0,a.play().catch(()=>{}),te()}let I=()=>{b="";let _=navigator.mediaSession;if(_)try{_.
metadata=null,_.playbackState="none",["play","pause","nexttrack"].forEach(ue=>_.setActionHandler(ue,null))}catch{}};function F(){s=!1,a&&a.pause(),X(),u=null,f=!1,I()}let A=null,q=!1,M=0;function le(_,ue){if(s)return;let de=navigator.
mediaSession;if(ue){q&&a.pause(),A=null,q=!1,b="";return}if(!_){q?(q=!1,a.pause(),M=Date.now(),de&&(de.playbackState="paused")):A&&Date.now()-M>6e5&&(A=null,I());return}if(A=_,(!q||a.paused)&&(q=!0,c(),a.play().catch(()=>{})),
!de)return;de.playbackState="playing";let Se=_.t+"|"+_.a+"|"+!!_.otra;if(Se!==b){b=Se;try{de.metadata=new MediaMetadata({title:_.t,artist:_.a||"Avivando el Fuego Radio",album:"Cabina · Avivando el Fuego",artwork:[{src:_.
foto||e.foto}]});let Be=()=>{A&&A.alterna(),setTimeout(e.otraVez,200)};de.setActionHandler("play",Be),de.setActionHandler("pause",Be),de.setActionHandler("nexttrack",_.otra?()=>A&&A.otra&&A.otra():null)}catch{}}}function te(){
let _=navigator.mediaSession;if(!_||!s)return;let ue=e.yo(),de=ue.pausa?"Grabación en pausa":ue.graba?"Estás grabando":"Estás al aire",Se=ue.pausa?"Toca para seguir":ue.cancion?"Suena «"+ue.cancion.t+"»":ue.mudo?"Mi\
crófono cerrado":"Tu micrófono está abierto";if(de+Se!==b){b=de+Se;try{_.metadata=new MediaMetadata({title:de,artist:Se,album:"Avivando el Fuego Radio",artwork:[{src:ue.cancion&&ue.cancion.art||e.foto}]}),_.playbackState=
"playing";let Be=()=>{e.yo().graba?e.pausar():e.mesa().alternar(),a.play().catch(()=>{})};_.setActionHandler("play",Be),_.setActionHandler("pause",Be),_.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function U(){
try{let _=URL.createObjectURL(new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),ue=new Worker(_);ue.onmessage=W,T=()=>{ue.terminate(),URL.revokeObjectURL(_)}}catch{let ue=setInterval(W,200);
T=()=>clearInterval(ue)}}let X=()=>{T&&(T(),T=null)};function re(){let _=f&&e.son().fondo();u={en:Date.now(),nada:0,sinVoz:0,canciones:[],fondo:_?_.n:"",fondoEn:_?Date.now():0,cedida:!1},d=0,S=Date.now(),f=!1,T||U()}function W(){
let _=Date.now(),ue=e.yo();if(!u||!ue.aire){X();return}e.mirar(),te();let de=Math.min(_-S,2e3);if(S=_,!ue.mudo&&!ue.voz&&(u.sinVoz+=de),!(u.cedida||ue.parado)){if(u.fondoEn&&ue.habla>u.fondoEn&&(u.fondoEn=0,u.fondo="",e.
son().pararFondo(5)),ue.suena||ue.voz){d=0,u.fondoEn&&!ue.voz&&!ue.abierto&&e.son().fondo()&&_-u.fondoEn>(window.AF_RATO||18e4)&&(u.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}u.nada+=de,d=d||_,_-d>(e.movil?100:1500)&&
_>j&&w(_,ue.abierto||ue.otra)}}function w(_,ue){j=_+4e3,e.sinPrueba();let de=!ue&&u.canciones.length<40&&e.mesa().seguirla();if(de){u.canciones[u.canciones.length-1]!==de.t&&u.canciones.push(de.t),j=_+1500;return}let Se=u;
e.son().acompana().then(Be=>{u!==Se||!Be||(u.fondo=Be.n,u.fondoEn=u.fondoEn||Date.now())},()=>{u===Se&&!u.cedida&&e.yo().aire&&!e.yo().abierto&&(u.cedida=!0,e.ceder())})}function L(){X();let _=u;if(u=null,!_)return null;
if(_.cedida){let ue=()=>{f=!!e.son().fondo(),e.retomar()};e.son().acompana().then(ue,ue)}else f=!!_.fondo&&!!e.son().fondo();return _}function x(){f&&(f=!1,e.son().pararFondo(5))}return{preparar:c,sostener:h,soltar:F,sosteniendo:()=>s,
deAqui:le,sostiene:()=>q,rotular:te,sale:re,vuelve:L,habla:x,_:()=>({puesto:s,suena:!!a&&!a.paused,r:u,sueltaFondo:f,dicho:b,aqui:q})}}var Ka=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,dn=()=>navigator.standalone===!0||!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),Cs=location.
pathname.replace(/(\/dj).*$/,"$1"),ks="Cabina · Avivando el Fuego",Ri=`
        <div class="cb-app" id="cb-app" hidden><button class="cb-suave" type="button" id="cb-app-poner">${Ka?"Dejar la Cabina en mi pantalla de inicio":"Poner la Cabina como aplicación"}</button>
        <p class="cb-nota">${Ka?"Un ícono para abrirla de un toque.":"Con su ícono y su propia ventana, como los demás programas."}</p></div>`,jn=(e,a)=>{let s=document.createElement(e);return Object.assign(s,a),document.
head.appendChild(s),s},js=e=>new Promise(a=>{let s=new Image;s.onload=()=>a(!0),s.onerror=()=>a(!1),s.src=e,setTimeout(()=>a(!1),4e3)});function Ni({$:e,WEB:a,hoja:s,cerrarHoja:T,avisar:d,alAire:j}){let S=()=>{e("app").hidden=
dn()};async function u(){let A=re=>a+"/icons/cabina/"+re,q=await js(A("cabina-192.png")),M=(document.querySelector('link[rel="icon"][sizes="192x192"]')||{}).href;if(q&&(document.querySelectorAll('link[rel~="icon"], link[\
rel="apple-touch-icon"]').forEach(re=>re.remove()),jn("link",{rel:"icon",type:"image/png",href:A("cabina-192.png")}),jn("link",{rel:"apple-touch-icon",href:A("cabina-180.png")})),jn("meta",{name:"apple-mobile-web-app-tit\
le",content:"Cabina"}),Ka||document.querySelector('link[rel="manifest"]'))return;let le=(re,W,w)=>({src:re,sizes:W+"x"+W,type:"image/png",purpose:w||"any"}),te=location.origin+Cs,U=(document.querySelector('meta[name="the\
me-color"]')||{}).content||"#12061f",X=q?[le(A("cabina-192.png"),192),le(A("cabina-512.png"),512),le(A("cabina-holgada-512.png"),512,"maskable")]:M?[le(M,192)]:[];X.length&&jn("link",{rel:"manifest",href:"data:applicatio\
n/manifest+json,"+encodeURIComponent(JSON.stringify({id:te,start_url:te,scope:te,name:ks,short_name:"Cabina",description:"Para transmitir y grabar programas de la radio.",lang:"es",display:"standalone",background_color:U,
theme_color:U,categories:["music"],launch_handler:{client_mode:"focus-existing"},icons:X}))})}let b={iphone:["La Cabina en tu iPhone",`<ol class="cb-lista">${/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent)?"<li>Abre esta \
misma página en <b>Safari</b>.</li>":""}<li>Toca <b>Compartir</b> (si no lo ves, está en los tres puntos) y luego <b>Agregar a inicio</b>.</li><li>Si aparece «Abrir como app web», <b>apágalo</b>. Después toca <b>Agregar\
</b>.</li></ol><p>Así el ícono la abre en Safari, y ahí tu voz sigue saliendo cuando pasas a otra aplicación.</p>`],edge:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca los tres punt\
os.</li><li>Entra en <b>Más herramientas</b> y luego en <b>Aplicaciones</b>.</li><li>Toca la opción que empieza con <b>Instalar</b>.</li></ol>'],chrome:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a l\
a derecha, toca los tres puntos.</li><li>Entra en la opción que termina en <b>guardar y compartir</b>.</li><li>Toca la que empieza con <b>Instalar</b>.</li></ol>'],android:["La Cabina como aplicación",'<ol class="cb-li\
sta"><li>Arriba a la derecha, toca los tres puntos.</li><li>Toca <b>Agregar a la pantalla principal</b> y luego <b>Instalar</b>.</li></ol>'],otro:["La Cabina como aplicación","<p>Este navegador no la deja instalar. Ábre\
la en Edge o en Chrome y vuelve a tocar aquí.</p>"]};async function f(){let A=window.__afInstallPrompt;if(A&&!Ka){window.__afInstallPrompt=null;try{await A.prompt(),await A.userChoice}catch{}S();return}let q=navigator.userAgent,
M=Ka?"":"<p>Si ya la pusiste, ábrela con su ícono."+(/Android/.test(q)?"":" Si dice «Abrir en…» en vez de «Instalar», es por la aplicación de la radio: quítala, pon la Cabina y vuelve a ponerla.")+"</p>",[le,te]=b[Ka?
"iphone":/Android/.test(q)?"android":/Edg\//.test(q)?"edge":/Chrome\//.test(q)?"chrome":"otro"];s(le,te+(te.includes("<ol")?M:""),[["Entendido",T,"fuerte"]])}window.addEventListener("appinstalled",()=>{S(),d("La Cabina y\
a está en tu equipo. Ábrela con su ícono.")});let c=0,h="Ya estás al aire",I=()=>Date.now()-c<15e3,F=()=>s(h,"<p>La Cabina está abierta y transmitiendo en otra ventana. Vuelve a esa para seguir.</p>",[["Entendido",T,
"fuerte"]]);if(window.BroadcastChannel){let A=new BroadcastChannel("af:cabina"),q=!1;A.onmessage=M=>{if(M.data==="quien")j()&&A.postMessage("yo");else if(M.data==="yo"){let le=!I();c=Date.now(),le&&!j()&&F()}else M.data===
"ya"&&(c=0,!e("hoja").hidden&&e("hoja-t").textContent===h&&T())},A.postMessage("quien"),setInterval(()=>{let M=j();(M||q)&&A.postMessage(M?"yo":"ya"),q=M},3e3)}return e("app-poner").onclick=f,S(),u(),{enOtra:I,avisarOtra:F}}var Ii={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},po=["guion","mensajes","reportes"],mo=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${Ii[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,Vi=()=>mo("guion","Abriendo tu guion…"),Bi=()=>mo("mensajes","Abr\
iendo los mensajes…"),Ui=()=>mo("reportes","Abriendo tus reportes…");function Hi(e){let{$:a}=e,s={guion:null,mensajes:null,reportes:null},T=!1,d=!1,j=0,S=0,u=0,b="",f=0,c={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function h(W){let w=s[W];if(w&&!w.fallo)return;let L=a("p-"+W),x=L.querySelector(".cb-marco-dice");w&&w.f.remove();let _=document.createElement("iframe"),ue=s[W]={f:_,hola:!1,fallo:!1,t:0};_.title=Ii[W],_.
allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",_.src=e.web+"/cabina/"+W+"?incrustado=cabina",x.hidden=!1,x.firstChild.textContent="Abriendo "+c[W]+"…",x.lastChild.hidden=!0;let de=()=>{ue.hola||s[W]!==
ue||(ue.fallo=!0,x.hidden=!1,x.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+c[W]+".",x.lastChild.hidden=!1)};ue.t=setTimeout(()=>{ue.cargo||de()},15e3),_.onload=()=>{
fetch(_.src,{mode:"no-cors",credentials:"omit"}).then(()=>{ue.cargo=!0,ue.fallo=!1,x.hidden=!0,W==="mensajes"&&setTimeout(()=>{s[W]===ue&&!ue.hola&&(ue.sinHola=!0,le())},2500)},()=>{clearTimeout(ue.t),de()})},L.append(_)}
function I(W,w){h(W);let L=s[W];L.hola=L.cargo=!1,L.f.src=e.web+"/cabina/"+W+w+"?incrustado=cabina"}let F=(W,w)=>{let L=s[W];if(L&&(L.hola||w.tipo==="guarda"))try{L.f.contentWindow.postMessage(Object.assign({af:"cabina"},
w),e.web)}catch{}};window.addEventListener("message",W=>{if(W.origin!==e.web||!W.data)return;let w=W.data.af,L=s[w];if(!L||W.source!==L.f.contentWindow)return;let x=W.data;if(x.tipo==="hola")L.hola=!0,L.fallo=!1,clearTimeout(
L.t),a("p-"+w).querySelector(".cb-marco-dice").hidden=!0,F(w,{tipo:"hola"}),F(w,te()),F(w,{tipo:"visible",si:e.seVe(w)}),w==="mensajes"&&le(),e.hola&&e.hola(w);else if(w==="mensajes"&&x.tipo==="guardado"){let _=A.get(x.id);
if(!_)return;A.delete(x.id),clearTimeout(_.t),x.ok?_.si(x.datos):_.no({motivo:x.motivo||"no"})}else w==="reportes"&&x.tipo==="pide"?e.trae(String(x.que||""),x.datos||{}).then(_=>F(w,{tipo:"trae",id:x.id,ok:!0,datos:_}),_=>F(
w,{tipo:"trae",id:x.id,ok:!1,motivo:_&&_.cerrada?"cerrada":_&&_.motivo||(navigator.onLine===!1?"red":"no")})):w==="guion"&&x.tipo==="voz"?(T=!!x.quiero,T&&F(w,{tipo:"voz",hablando:d})):w==="guion"&&x.tipo==="pantalla"?e.
pantalla(!!x.completa):w==="mensajes"&&x.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(x.cuantos)||0))):w==="mensajes"&&x.tipo==="ir"&&x.parte==="guion"&&(h("guion"),e.ver("guion"))}),po.forEach(W=>{a("p-"+W).
querySelector("[data-otra-vez]").onclick=()=>h(W)});let A=new Map,q=0;function M(W,w,L){return h("mensajes"),new Promise((x,_)=>{let ue=++q,de={si:x,no:_,que:W,datos:w,ida:!1};A.set(ue,de),le(),de.t=setTimeout(()=>{A.delete(
ue);let Se=s.mensajes;_({motivo:Se&&Se.cargo&&!Se.hola?"sesion":"red"})},L||25e3)})}function le(){let W=s.mensajes;W&&(W.hola||W.sinHola)&&A.forEach((w,L)=>{w.ida||(w.ida=!0,F("mensajes",{tipo:"guarda",id:L,que:w.que,datos:w.
datos}))})}let te=()=>Object.assign({tipo:"estado"},e.yo());function U(){if(!s.guion&&!s.mensajes&&!s.reportes)return;let W=e.yo(),w=[W.alAire,W.desde,W.microfono,W.cancion].join("|"),L=Date.now();if(w===b&&!(W.cancion&&
L-f>5e3))return;b=w,f=L;let x=te();po.forEach(_=>F(_,x))}function X(W){if(!T)return;let w=Date.now();W?(j=j||w,S=w):d||(j=0);let L=d;!d&&j&&w-j>=150?d=!0:d&&w-S>=700&&(d=!1,j=0),(d!==L||d&&w-u>1e3)&&(u=w,F("guion",{tipo:"\
voz",hablando:d}))}function re(W){for(let w of po){let L=W.includes(w),x=a("p-"+w);L&&h(w),x.dataset.si!==String(L)&&(x.dataset.si=String(L),x.setAttribute("aria-hidden",String(!L)),F(w,{tipo:"visible",si:L}))}}return{abrir:h,
irA:I,mostrar:re,estado:U,voz:X,correo:M,sesion:()=>{let W=s.mensajes;return!!(W&&W.hola)},_:()=>({guion:!!s.guion,mensajes:!!s.mensajes,reportes:!!(s.reportes&&s.reportes.hola),cartas:A.size,holaG:!!(s.guion&&s.guion.hola),
holaM:!!(s.mensajes&&s.mensajes.hola),habla:d,quiereVoz:T})}}function Fi(){let e=[],a=!1,s=0,T=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(d){e.push(d),T()},cerrar(d){let j=e.lastIndexOf(d);j<0||(e.splice(j,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let S=!1;try{S=history.state&&history.state.af}catch{}S&&(s++,setTimeout(()=>{s=0},700),history.back())},0))},atras(){if(s)return s--,!0;if(!e.length)return a=!1,!1;a=!1;let d=e.pop();return d()===!1&&e.push(d),e.length&&
T(),!0},hay:()=>e.length}}var Ln={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},bt=(e,a)=>e==="ogg"?.02:Ln[e].cuadro/a;async function ho(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(Qi(a,e))).supported)return a}catch{}return null}var Qi=(e,a)=>({codec:Ln[e].codec,sampleRate:a,numberOfChannels:2,bitrate:Ln[e].
kbps*1e3});function vo(e,a,s,T){let d=0,j=new AudioEncoder({error:T,output:(S,u)=>{let b=u&&u.decoderConfig&&u.decoderConfig.description,f=new Uint8Array(S.byteLength);S.copyTo(f),s(f,b?new Uint8Array(b.buffer?b.buffer.slice(
b.byteOffset,b.byteOffset+b.byteLength):b.slice(0)):null)}});return j.configure(Qi(e,a)),{poner(S){let u=S.length/2,b=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:u,timestamp:Math.round(
d/a*1e6),data:S});d+=u,j.encode(b),b.close()},cola:()=>j.encodeQueueSize,turno:()=>new Promise(S=>{j.addEventListener("dequeue",S,{once:!0}),setTimeout(S,400)}),acabar:()=>j.flush().then(()=>{try{j.close()}catch{}}),cerrar:()=>{
try{j.close()}catch{}}}}function $i(e){let a=Math.tan(Math.PI*1681.974450955533/e),s=.7071752369554196,T=Math.pow(10,3.999843853973347/20),d=Math.pow(T,.4996667741545416),j=1+a/s+a*a,S=[(T+d*a/s+a*a)/j,2*(a*a-T)/j,(T-d*a/
s+a*a)/j,2*(a*a-1)/j,(1-a/s+a*a)/j];a=Math.tan(Math.PI*38.13547087602444/e);let u=.5003270373238773,b=1+a/u+a*a,f=[1,-2,1,2*(a*a-1)/b,(1-a/u+a*a)/b],c=new Float64Array(4);return h=>{let I=S[0]*h+c[0];return c[0]=S[1]*h-S[3]*
I+c[1],c[1]=S[2]*h-S[4]*I,h=I,I=f[0]*h+c[2],c[2]=f[1]*h-f[3]*I+c[3],c[3]=f[2]*h-f[4]*I,I}}function go(e,a){let s=$i(a),T=$i(a),d=bt(e,a)*a,j=0,S=0,u=0,b=d,f=0,c={pico:[],fuerza:[],ahora:0,poner(h){let I=h.length/2;for(let F=0;F<
I;F++){let A=h[F],q=h[I+F],M=Math.max(A<0?-A:A,q<0?-q:q);M>j&&(j=M);let le=s(A),te=T(q);S+=le*le+te*te,u++,f++,f>=b&&(c.pico.push(qs(j)),c.fuerza.push(S/u),c.ahora=j,j=S=u=0,b+=d)}}};return c}var qs=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),yo=e=>e?(e-255)/3:-90;function wo(e,a,s=0,T=e.length){let d=Math.max(1,Math.round(.4/a)),j=Math.max(1,Math.round(.1/a)),S=[],u=I=>-.691+10*Math.log10(I||1e-12);if(T-s<d){
let I=0;for(let F=s;F<T;F++)I+=e[F];return u(I/Math.max(1,T-s))}for(let I=s;I+d<=T;I+=j){let F=0;for(let A=0;A<d;A++)F+=e[I+A];S.push(F/d)}let b=I=>I.reduce((F,A)=>F+A,0)/I.length,f=S.filter(I=>u(I)>-70);if(!f.length)return-90;
let c=u(b(f))-10,h=f.filter(I=>u(I)>c);return u(b(h.length?h:f))}function Wi(e,a){let s=0;for(let u of e)u>s&&(s=u);if(yo(s)<-50)return[0,e.length];let T=Math.max(117,s-114),d=u=>e[u]>T&&(e[u+1]>T||e[u-1]>T),j=0,S=e.length-
1;for(;j<S&&!d(j);)j++;for(;S>j&&!d(S);)S--;return[Math.max(0,j-Math.round(.12/a)),Math.min(e.length,S+1+Math.round(.35/a))]}function Ls(e,a){let s=Math.round(e*.005),T=1-Math.exp(-1/(e*.12)),d=new Float32Array(s),j=new Float32Array(
s),S=new Float32Array(s).fill(1),u=new Float32Array(s).fill(1),b=0,f=s,c=1,h=1,I=-1,F=0;return(A,q,M,le,te,U)=>{for(let X=0;X<M;X++){let re=Math.max(Math.abs(A[X]),Math.abs(q[X])),W=re>a?a/re:1;if(u[b]=W,W<=h)h=W,I=F+s;else if(F>=
I){h=1;for(let L=0;L<s;L++)u[L]<h&&(h=u[L]);I=h<1?F+1:F+s}c=h<c?h:c+(h-c)*T,f+=c-S[b],S[b]=c;let w=f/s;le[U+X]=d[b]*w,te[U+X]=j[b]*w,d[b]=A[X],j[b]=q[X],b=(b+1)%s,F++}}}async function Ji({f:e,hz:a,desc:s,tramos:T,gana:d,
cuadros:j,alir:S,sigue:u}){e==="ogg"&&(a=48e3);let b=Math.round(bt(e,a)*a),f=bt(e,a)*1e6,c=Math.round(a*.005),h=Math.round(a*.008),I=Ls(a,.89),F={datos:[],tam:[],desc:s},A=[],q=0,M=0,le=[],te=null,U=0,X=c,re=0,W=0,w=0;for(let[
de,Se]of T){let Be=Math.min(de,2);A.push({d:(q+Be)*b,h:(q+Be+Se-de)*b}),q+=Be+Se-de,M+=(Se-de)*b}let L=de=>{te=te||de},x=vo(e,a,(de,Se)=>{F.tam.push(de.length),le.push(de),Se&&(F.desc=Se),e==="m4a"&&le.length>1500&&(F.datos.
push(new Blob(le)),le=[])},L),_=(de,Se,Be)=>{let De=new Float32Array(Be),We=new Float32Array(Be);I(de,Se,Be,De,We,0);let pe=Math.min(X,Be),se=Math.min(Be-pe,M-U);if(X-=pe,se<=0)return;let ke=new Float32Array(se*2);ke.set(
De.subarray(pe,pe+se)),ke.set(We.subarray(pe,pe+se),se),U+=se,x.poner(ke)},ue=new AudioDecoder({error:L,output:de=>{try{let Se=de.numberOfFrames,Be=Math.round(de.timestamp*a/1e6),De=new Float32Array(Se),We=new Float32Array(
Se);for(de.copyTo(De,{planeIndex:0,format:"f32-planar"}),de.copyTo(We,{planeIndex:de.numberOfChannels>1?1:0,format:"f32-planar"});re<A.length&&A[re].h<=Be;)re++;for(let pe=re;pe<A.length&&A[pe].d<Be+Se;pe++){let se=A[pe],
ke=Math.max(0,se.d-Be),J=Math.min(Se,se.h-Be),we=se.h-se.d;if(!(J<=ke)){for(let Oe=ke;Oe<J;Oe++){let Ke=Be+Oe-se.d,aa=Ke<h||we-Ke<=h?Math.min(1,(Ke+1)/h,(we-Ke)/h)*d:d;De[Oe]*=aa,We[Oe]*=aa}_(De.subarray(ke,J),We.subarray(
ke,J),J-ke)}}}catch(Se){L(Se)}finally{de.close()}}});ue.configure({codec:Ln[e].codec,sampleRate:a,numberOfChannels:2,...s?{description:s}:{}});for(let[de,Se]of T)for await(let Be of j(de-Math.min(de,2),Se)){if(te||u&&!u())
break;for(ue.decode(new EncodedAudioChunk({type:"key",timestamp:Math.round(w*f),duration:Math.round(f),data:Be})),w++,ue.decodeQueueSize>40&&await new Promise(De=>{ue.addEventListener("dequeue",De,{once:!0}),setTimeout(De,
400)});x.cola()>40&&!te;)await x.turno();S&&performance.now()-W>120&&(W=performance.now(),S(w/q),await new Promise(De=>setTimeout(De)))}if(!te)try{await ue.flush()}catch(de){L(de)}try{ue.close()}catch{}if(te||u&&!u())throw x.
cerrar(),te||new Error("parado");for(;U<M;)_(new Float32Array(1024),new Float32Array(1024),1024);if(await x.acabar(),te)throw te;return F.datos=F.datos.concat(le),F}var Et=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),Yi=e=>new TextEncoder().
encode(e),wt=(...e)=>Uint8Array.from(e),Wt=(...e)=>{let a=new Uint8Array(e.length*2),s=new DataView(a.buffer);return e.forEach((T,d)=>s.setUint16(d*2,T)),a},ja=(...e)=>bo(e),bo=e=>{let a=new Uint8Array(e.length*4),s=new DataView(
a.buffer);for(let T=0;T<e.length;T++)s.setUint32(T*4,e[T]);return a},qt=(...e)=>{let a=new Uint8Array(e.reduce((T,d)=>T+d.length,0)),s=0;for(let T of e)a.set(T,s),s+=T.length;return a},Ca=(e,...a)=>{let s=qt(...a);return qt(
ja(s.length+8),Et(e),s)},Gi=[65536,0,0,0,65536,0,0,0,1073741824],qn=48;function Eo({hz:e,desc:a,tam:s,partes:T,d={}}){let j=s.length,S=j*1024/e,u=Math.round(S*1e3),b=s.reduce((X,re)=>X+re,0),f=Math.round(b*8/Math.max(S,.1)),
c=(X,re)=>qt(wt(X,128,128,128,re.length),re),h=Ca("esds",ja(0),c(3,qt(Wt(1),wt(0),c(4,qt(wt(64,21,0,0,0),ja(Math.round(f*1.3),f),c(5,a))),c(6,wt(2))))),I=Math.ceil(j/qn),F=j%qn,A=[];I-(F?1:0)>0&&A.push(1,qn,1),F&&A.push(
I,F,1);let q=(X,re)=>re?Ca(X,Ca("data",ja(1,0),Yi(re))):wt(),M=Ca("udta",Ca("meta",ja(0),Ca("hdlr",ja(0,0),Et("mdirappl"),ja(0,0),wt(0)),Ca("ilst",q("©nam",d.titulo),q("©ART",d.artista),q("©alb",d.album),q("©day",d.fecha)))),
le=X=>{let re=new Array(I),W=X;for(let w=0,L=0;w<I;w++){re[w]=W;for(let x=0;x<qn&&L<j;x++)W+=s[L++]}return Ca("moov",Ca("mvhd",ja(0,0,0,1e3,u,65536),Wt(256,0),ja(0,0,...Gi,0,0,0,0,0,0,2)),Ca("trak",Ca("tkhd",ja(7,0,0,1,0,
u,0,0),Wt(0,0,256,0),ja(...Gi,0,0)),Ca("mdia",Ca("mdhd",ja(0,0,0,e,j*1024),Wt(21956,0)),Ca("hdlr",ja(0,0),Et("soun"),ja(0,0,0),Et("Sonido\0")),Ca("minf",Ca("smhd",ja(0,0)),Ca("dinf",Ca("dref",ja(0,1),Ca("url ",ja(1)))),Ca(
"stbl",Ca("stsd",ja(0,1),Ca("mp4a",wt(0,0,0,0,0,0),Wt(1),ja(0,0),Wt(2,16,0,0),ja(e*65536),h)),Ca("stts",ja(0,1,j,1024)),Ca("stsc",ja(0,A.length/3,...A)),Ca("stsz",ja(0,0,j),bo(s)),Ca("stco",ja(0,I),bo(re)))))),M)},te=Ca(
"ftyp",Et("M4A "),ja(0),Et("M4A mp42isom")),U=te.length+le(0).length+8;return new Blob([te,le(U),ja(b+8),Et("mdat"),...T],{type:"audio/mp4"})}var zs=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let s=a<<24;for(let T=0;T<
8;T++)s=s&2147483648?s<<1^79764919:s<<1;e[a]=s>>>0}return e})();function So({hz:e,desc:a,cuadros:s,d:T={}}){let d=(Date.now()&2147483647)>>>0,j=[],S=0,u=(q,M,le)=>{let te=[];for(let w of le){let L=w.length;for(;L>=255;)te.
push(255),L-=255;te.push(L)}let U=new Uint8Array(27+te.length+le.reduce((w,L)=>w+L.length,0)),X=new DataView(U.buffer);U.set(Et("OggS")),U[5]=q,X.setUint32(6,M>>>0,!0),X.setUint32(10,Math.floor(M/4294967296),!0),X.setUint32(
14,d,!0),X.setUint32(18,S++,!0),U[26]=te.length,U.set(te,27);let re=27+te.length;for(let w of le)U.set(w,re),re+=w.length;let W=0;for(let w=0;w<U.length;w++)W=(W<<8^zs[(W>>>24^U[w])&255])>>>0;X.setUint32(22,W,!0),j.push(
U)},b=q=>wt(q&255,q>>8&255,q>>16&255,q>>24&255),f=a&&a.length>=19?a[10]|a[11]<<8:312,c=q=>{let M=Yi(q);return qt(b(M.length),M)},h=[["TITLE",T.titulo],["ARTIST",T.artista],["ALBUM",T.album],["DATE",T.fecha]].filter(q=>q[1]).
map(q=>c(q[0]+"="+q[1]));u(2,0,[qt(Et("OpusHead"),wt(1,2,f&255,f>>8),b(e),wt(0,0,0))]),u(0,0,[qt(Et("OpusTags"),c("Cabina"),b(h.length),...h)]);let I=[],F=0,A=0;return s.forEach((q,M)=>{let le=Math.floor(q.length/255)+1;
(F+le>250||I.length>=50)&&(u(0,A*960,I),I=[],F=0),I.push(q),F+=le,A++,M===s.length-1&&u(4,A*960,I)}),new Blob(j,{type:"audio/ogg"})}var xs=3,Zi=90,Ds=3*3600,Ps=-14,_s=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,Ki=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,er=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,ar='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',tr=e=>`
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
  </div></div>`;function Os(){let e={piezas:new Map,trozos:new Map},a=null,s=!1,T=()=>a||(a=new Promise((S,u)=>{let b=indexedDB.open("af-grabaciones",1);b.onerror=()=>u(b.error),b.onblocked=()=>u(new Error("ocupada")),b.
onupgradeneeded=()=>{b.result.createObjectStore("piezas",{keyPath:"id"}),b.result.createObjectStore("trozos",{keyPath:["id","k"]})},b.onsuccess=()=>{let f=b.result;f.onclose=()=>{a=null},f.onversionchange=()=>{f.close(),
a=null},S(f)}}).catch(S=>{throw a=null,S})),d=async(S,u,b)=>{let f=await T();return new Promise((c,h)=>{let I=f.transaction(S,u),F=b(I);I.oncomplete=()=>c(F&&F.result),I.onabort=I.onerror=()=>h(I.error||new Error("no se \
guardó"))})},j=S=>IDBKeyRange.bound([S,0],[S,1e9]);return{sinDisco:()=>s,pieza:S=>(s?Promise.resolve(e.piezas.set(S.id,S)):d(["piezas"],"readwrite",u=>u.objectStore("piezas").put(S))).catch(u=>{throw s=!0,e.piezas.set(S.
id,S),u}),trozo:(S,u)=>s?(e.trozos.set(S.id+":"+S.k,S),Promise.resolve()):d(["piezas","trozos"],"readwrite",b=>(b.objectStore("trozos").put(S),b.objectStore("piezas").put(u))),enMemoria(S){e.trozos.set(S.id+":"+S.k,S)},async piezas(){
let S=[];try{S=await d(["piezas"],"readonly",u=>u.objectStore("piezas").getAll())}catch{}return S.filter(u=>!e.piezas.has(u.id)).concat([...e.piezas.values()])},async trozos(S){let u=[];try{u=await d(["trozos"],"readonly",
f=>f.objectStore("trozos").getAll(j(S)))}catch{}let b=[...e.trozos.values()].filter(f=>f.id===S&&!u.some(c=>c.k===f.k));return u.concat(b).sort((f,c)=>f.k-c.k)},async borrar(S){e.piezas.delete(S),[...e.trozos.keys()].forEach(
u=>{u.indexOf(S+":")===0&&e.trozos.delete(u)});try{await d(["piezas","trozos"],"readwrite",u=>(u.objectStore("trozos").delete(j(S)),u.objectStore("piezas").delete(S)))}catch{}}}}var fn=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),s=Math.floor(e/60)%60;return(a?a+":"+String(s).padStart(2,"0"):s)+":"+String(e%60).padStart(2,"0")},pn=e=>e.reduce((a,[s,T])=>a+T-s,0);function Ao(e,a,s){let T=[],d=0;for(let[j,S]of e){let u=Math.max(a-d,0),
b=Math.min(s-d,S-j);b>u&&T.push([j+u,j+b]),d+=S-j}return T}var Xi=e=>e.reduce((a,[s,T])=>{let d=a[a.length-1];return T>s&&(d&&d[1]===s?d[1]=T:a.push([s,T])),a},[]);function nr(e){let{$:a,I:s,O:T,recordar:d}=e,j=Os(),S=(t,m)=>{
t.textContent!==m&&(t.textContent=m)},u=null,b="vivo",f=null,c=[],h=new WeakSet,I=!1;async function F(){if(!(I||u)){I=!0;try{await A()}finally{I=!1}}}async function A(){e.faltar("");let t=await q();if(!t)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let m=e.yo();if(!m.flujo&&!m.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?M(t):e.esperarVoz(()=>M(
t))}async function q(){let t=e.motor(),m=await ho(t.sampleRate);if(m)return{ctx:t,f:m,hz:t.sampleRate};let O=await ho(48e3);if(!O)return null;try{return f=f||new AudioContext({sampleRate:48e3}),{ctx:f,f:O,hz:48e3,puente:!0}}catch{
return null}}function M(t){let m=3,O=0;e.mesa().cerrar();let Y=()=>{clearTimeout(O),e.pronto(!1),e.cerrarHoja()},ee=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cuenta">3</p><p>Esto \
<b>no sale al aire</b>. '+(ee?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(ee?[["Abrir mi micrófono",
()=>{Y(),e.habla(),F()}]]:[]).concat([["Todavía no",Y]]));let ie=()=>{if(a("hoja").hidden){e.pronto(!1);return}let p=a("cuenta");p&&(p.textContent=m),m-- >0?O=setTimeout(ie,1e3):(Y(),le(t))};ie()}async function le({ctx:t,
f:m,hz:O,puente:Y}){let ee=new Date;e.faltar(""),e.motor(),Y&&t.resume().catch(()=>{});try{if(!h.has(t)){let p=URL.createObjectURL(new Blob([_s],{type:"text/javascript"}));await t.audioWorklet.addModule(p),URL.revokeObjectURL(
p),h.add(t)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let ie=u={p:{id:"g"+ee.getTime().toString(36),creada:ee.getTime(),late:Date.now(),estado:"gr\
aba",f:m,hz:O,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};ie.mide=go(m,O),ie.cada=Math.round(xs/bt(m,O)),U(ie),ie.
nodo=new AudioWorkletNode(t,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),ie.nodo.port.onmessage=p=>{if(p.data==="fin"){ie.fin&&ie.fin();return}
if(!ie.cerrado){ie.mide.poner(p.data);try{ie.com.poner(p.data)}catch(k){X(ie,k)}}},ie.nada=t.createGain(),ie.nada.gain.value=0,ie.de=Y?t.createMediaStreamSource(e.chorro()):e.nodo(),ie.de.connect(ie.nodo),ie.nodo.connect(
ie.nada),ie.nada.connect(t.destination),e.fase("graba"),ie.nodo.port.postMessage(1),e.atras.abrir(te),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),j.pieza(ie.p).catch(()=>re(ie)),
e.despierta(),e.pintar()}let te=()=>(Be(),!1),U=t=>{t.com=vo(t.p.f,t.p.hz,(m,O)=>{O&&!t.p.desc&&(t.p.desc=O),t.tam.push(m.length),t.buf.push(m),t.buf.length>=t.cada&&W(t)},m=>X(t,m))};function X(t,m){t.mal||u!==t||(t.mal=
String(m&&m.message||m),L().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function re(t){t.avisado||(t.avisado=!0,e.contarle("Este equipo no tiene sitio p\
ara ir guardando. Sigue, pero no cierres la página hasta guardarla en la radio."))}function W(t){let m=t.buf.length;if(!m)return t.cola;for(;t.mide.pico.length<t.van+m;)t.mide.pico.push(0),t.mide.fuerza.push(0);let O=t.
van,Y={id:t.p.id,k:t.k++,d:O,b:new Blob(t.buf),tam:Uint16Array.from(t.tam.slice(O,O+m)),pico:Uint8Array.from(t.mide.pico.slice(O,O+m)),fuerza:Float32Array.from(t.mide.fuerza.slice(O,O+m))};t.buf=[],t.van+=m,t.p.n=t.van,t.
p.late=Date.now(),t.lista||(t.p.tramos[t.p.tramos.length-1][1]=t.van);let ee=Object.assign({},t.p,{tramos:t.p.tramos.map(ie=>ie.slice())});return t.cola=t.cola.then(()=>j.trozo(Y,ee)).catch(()=>{j.enMemoria(Y),re(t)}),t.
cola}let w=()=>{if(!u)return 0;let t=u.p.tramos,m=u.pausa?0:u.mide.pico.length-t[t.length-1][1];return(pn(t)+Math.max(0,m))*bt(u.p.f,u.p.hz)};async function L(){let t=u;if(t){if(t.pausa){for(;u===t&&!t.lista;)await new Promise(
m=>setTimeout(m,40));return}t.pausa=!0,t.cancion=!!e.mesa().cancion(),t.cancion&&e.mesa().alternar(),e.pintar(),oa(),await new Promise(m=>{t.fin=m,t.nodo.port.postMessage(0),setTimeout(m,400)}),t.fin=null,t.cerrado=!0;try{
await t.com.acabar()}catch{}t.mide.pico.length=t.mide.fuerza.length=Math.min(t.mide.pico.length,t.tam.length),W(t),t.p.tramos[t.p.tramos.length-1][1]=t.van,t.p.tramos=Xi(t.p.tramos),t.p.tramos.length||(t.p.tramos=[[0,0]]),
t.quitado=[],await t.cola,t.lista=!0,oa(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}let x=!1;async function _(){if(!x){x=!0,oa();try{await ue()}finally{x=!1,oa()}}}async function ue(){
let t=u;if(!t||!t.pausa||!t.lista)return;J(),e.faltar("");let m=e.yo();if(!m.mudo&&(!m.flujo||Date.now()-m.conSenal>1500)&&!await e.abrirMic(!0))return u!==t?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. T\
ócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(u!==t)return;let O=t.tam.length,Y=t.mide=go(t.p.f,t.p.hz);Y.pico=new Array(O).fill(0),Y.fuerza=new Array(O).fill(0),U(t),t.p.tramos.push([O,
O]),t.pausa=t.lista=t.cerrado=!1,t.mal="",t.quitado=[],e.motor(),t.nodo.port.postMessage(1),t.cancion&&!e.mesa().cancion()&&e.mesa().alternar(),t.cancion=!1,e.despierta(),e.pintar(),oa()}function de(t){let m=u;if(!m||!m.
lista)return;J();let O=Math.round(t/bt(m.p.f,m.p.hz)),Y=m.p.tramos,ee=pn(Y);m.quitado.push(Y),m.p.tramos=Ao(Y,0,Math.max(0,ee-O)),m.p.tramos.length||(m.p.tramos=[[0,0]]),j.pieza(Object.assign({},m.p)).catch(()=>{}),oa(),
e.pintar()}function Se(){let t=u;!t||!t.quitado.length||(J(),t.p.tramos=t.quitado.pop(),j.pieza(Object.assign({},t.p)).catch(()=>{}),oa(),e.pintar())}async function Be(){let t=u;if(!t||(await L(),u!==t))return;let m=w();
if(m>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${fn(m)}</b>. Ya está guardada en este equipo.</p>`,[["Seguir grabando",()=>{e.cerrarHoja(),_()}],["Sí, terminar",()=>{e.cerrarHoja(),De(t)},"fuerte"]]);return}
De(t)}async function De(t){J(),u=null,e.atras.cerrar(te);try{t.de.disconnect(t.nodo),t.nodo.disconnect(),t.nada.disconnect()}catch{}t.com.cerrar();let m=pn(t.p.tramos)*bt(t.p.f,t.p.hz);if(e.mesa().callar(),e.efectos().acabo(),
e.suelta(),e.fase("lista"),e.pintar(),oa(),m<.5){await j.borrar(t.p.id),e.contarle("No quedó nada grabado.");return}t.p.estado="lista",t.p.tipo=m<=Zi?"jingle":"programa",await j.pieza(t.p).catch(()=>{}),await He(),ye(t.
p)}function We(){!u||u.pausa||e.sigueFuera()||(u.sola=!0,L())}function pe(){!u||!u.sola||(u.sola=!1,e.contarle(u.corto?"Otra aplicación usó el sonido y la grabación quedó en pausa. Lo que dijiste después no se grabó: toc\
a «Seguir grabando».":"La grabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».",!0),u.corto=!1)}function se(){!u||u.pausa||(u.sola=u.corto=document.hidden,L(),e.contarle("El micrófono se \
cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo y toca «Seguir grabando»."))}let ke=null;function J(){let t=ke;if(t){ke=null,clearInterval(t.t),t.a.pause();try{t.g.disconnect(),t.l.disconnect()}catch{}
URL.revokeObjectURL(t.u),oa()}}function we(t,m,O,Y,ee){J();let ie=e.motor(),p=new Audio(URL.createObjectURL(t)),k=ie.createGain(),V=ie.createDynamicsCompressor();V.threshold.value=-2,V.knee.value=0,V.ratio.value=20,V.attack.
value=.002,V.release.value=.1,k.gain.value=Math.pow(10,(Y||0)/20),ie.createMediaElementSource(p).connect(k),k.connect(V),V.connect(e.casa());let r=ke={a:p,g:k,l:V,u:p.src,t:0},y=()=>{ke===r&&(J(),ee&&ee(null))};return p.
onended=p.onerror=y,p.onloadedmetadata=()=>{m>0&&(p.currentTime=m)},r.t=setInterval(()=>{ke===r&&(p.currentTime>=O-.02&&p.currentTime>m?y():ee&&ee(p.currentTime))},40),p.play().catch(y),oa(),r}async function Oe(t){let m=await j.
trozos(t.id);if(!m.length&&t.n>0&&(await new Promise(K=>setTimeout(K,400)),m=await j.trozos(t.id),!m.length))throw new Error("no se pudo leer");let O=[],Y=[],ee=[],ie=[];for(let K of m){ie.push(O.length);for(let Z=0;Z<K.
tam.length;Z++)O.push(K.tam[Z]),Y.push(K.pico[Z]),ee.push(K.fuerza[Z])}let p=Xi(t.tramos.map(([K,Z])=>[Math.min(K,O.length),Math.min(Z,O.length)]));!p.length&&O.length&&(p=t.tramos=[[0,O.length]]);let k=K=>[].concat(...p.
map(([Z,N])=>K.slice(Z,N))),V=-1,r=null,y=null;async function*D(K,Z){let N=Math.max(0,ie.findIndex((ae,oe)=>K<(oe+1<ie.length?ie[oe+1]:O.length)));for(let ae=K;ae<Z;ae++){for(;N+1<ie.length&&ae>=ie[N+1];)N++;if(V!==N){r=
new Uint8Array(await m[N].b.arrayBuffer()),y=[0];for(let Me of m[N].tam)y.push(y[y.length-1]+Me);V=N}let oe=ae-ie[N];yield r.subarray(y[oe],y[oe+1])}}function B(K){let Z=[];for(let[N,ae]of K)m.forEach((oe,Me)=>{let je=Math.
max(N,ie[Me]),_e=Math.min(ae,ie[Me]+oe.tam.length);if(_e<=je)return;let Te=0,Je=0;for(let Qe=0;Qe<_e-ie[Me];Qe++)Qe<je-ie[Me]&&(Te+=oe.tam[Qe]),Je+=oe.tam[Qe];Z.push(oe.b.slice(Te,Je))});return Z}return{p:t,tam:O,tramos:p,
pico:k(Y),fuerza:k(ee),cuadros:D,partes:B,seg:bt(t.f,t.hz)}}let Ke=t=>({titulo:t.titulo||Xe(t),artista:t.tipo==="programa"&&T.habla||"Avivando el Fuego Radio",album:t.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(
t.creada-new Date(t.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function aa(t,m,O){let{f:Y,hz:ee,desc:ie}=t.p;if(Y==="m4a")return Eo({hz:ee,desc:ie,tam:[].concat(...m.map(([k,V])=>t.tam.slice(k,V))),
partes:t.partes(m),d:O});let p=[];for(let[k,V]of m)for await(let r of t.cuadros(k,V))p.push(r.slice());return So({hz:ee,desc:ie,cuadros:p,d:O})}async function ea(t,m,O,Y,ee){let ie=Ao(t.tramos,m,O),p=Ke(t.p),{f:k,hz:V,desc:r}=t.
p;if(Math.abs(Y)<1.2)return aa(t,ie,p);let y=await Ji({f:k,hz:V,desc:r,tramos:ie,gana:Math.pow(10,Y/20),cuadros:t.cuadros,alir:ee});return k==="m4a"?Eo({hz:V,desc:y.desc||r,tam:y.tam,partes:y.datos,d:p}):So({hz:V,desc:y.
desc||r,cuadros:y.datos,d:p})}let Xe=t=>{let m=new Date(t.creada),O=m.toLocaleDateString("es-US",{day:"numeric",month:"long"});return t.tipo==="jingle"?"Jingle del "+O+", "+m.toLocaleTimeString("es-US",{hour:"numeric",minute:"\
2-digit"}).replace(/\u202f/g," "):T.titulo&&T.titulo.trim()||"Programa del "+O},me=null,fe=0,ze=0,H=0,ve=new Map,Re=null,$=0;a("ficha").addEventListener("click",t=>{Date.now()-$<450&&($=Date.now(),t.stopPropagation(),t.preventDefault())},
!0);async function ye(t){t.tipo||(t.tipo=pn(t.tramos)*bt(t.f,t.hz)<=Zi?"jingle":"programa");let m;try{m=await Oe(t)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a\
 abrirla e intenta otra vez.")}if(me=m,Re=null,!me.pico.length){me=null,e.contarle("Esa grabación está vacía."),await j.borrar(t.id),He();return}t.silencio==null&&(t.silencio=!0),t.pareja==null&&(t.pareja=!0),t.mano==
null&&(t.mano=!0),H=0,t.corte?[fe,ze]=t.corte:be(),a("f-nombre").value=t.titulo||Xe(t),a("ficha").hidden=!1,$=Date.now(),e.tapar(!0),e.atras.abrir(na),a("f-cuerpo").scrollTop=0,Ye(),requestAnimationFrame(ia),a("f-x").focus(
{preventScroll:!0})}let be=()=>{[fe,ze]=me.p.silencio?Wi(me.pico,me.seg):[0,me.pico.length]},xe=()=>{if(!me.p.pareja)return 0;let t=wo(me.fuerza,me.seg,fe,ze);return t<-60?0:Math.max(-12,Math.min(18,Ps-t))};function Ne(){
if(!a("ficha").hidden){if(J(),me){me.p.titulo=a("f-nombre").value.trim();let t=ve.get(me.p.id);(!t||t.mal)&&j.pieza(me.p).catch(()=>{})}me=null,Re=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(na)}}function na(){let t=me&&
ve.get(me.p.id);Ne(),(!t||t.mal)&&e.contarle("Quedó solo en este equipo. Para que suene en la radio, ábrela en «Mis programas» y guárdala.",!0)}function Ye(){if(!me)return;let t=me.p,m=ve.get(t.id),O=(ze-fe)*me.seg;
S(a("f-dura")," de "+fn(O)),S(a("f-va"),fn(Math.max(0,H-fe)*me.seg)),a("f-silen").checked=t.silencio,a("f-pareja").checked=t.pareja,a("f-suena").checked=!!t.suena,a("f-mano").checked=!!t.mano,a("f-jingle").hidden=t.tipo!==
"jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),a("ficha").querySelectorAll("[data-tipo]").forEach(k=>k.setAttribute("aria-pressed",String(k.dataset.tipo===t.tipo))),a("f-oye").innerHTML=ke?s.pausa:s.play;let Y=me.
pico.length;[["f-de",fe],["f-a",ze]].forEach(([k,V])=>{let r=a(k);r.style.left=V/Y*100+"%",r.setAttribute("aria-valuemin",0),r.setAttribute("aria-valuemax",Math.round(Y*me.seg)),r.setAttribute("aria-valuenow",Math.round(
V*me.seg)),r.setAttribute("aria-valuetext",fn(V*me.seg))}),a("f-aqui").style.left=Math.max(fe,H)/Y*100+"%";let ee=!!m&&!m.mal;a("f-cuerpo").dataset.ocupada=String(ee);let ie=a("f-guarda");ie.disabled=ee,S(ie,ee?"Guardand\
o…":m?"Intentar otra vez":"Guardar en la radio");let p=a("f-dice");p.hidden=!m,m&&(S(p,m.t),p.dataset.tono=m.mal?"mal":""),a("f-prog").hidden=!ee,ee&&(a("f-prog").firstChild.style.transform=`scaleX(${m.n||0})`)}function ia(){
if(!me)return;let t=a("f-pinta"),m=t.clientWidth,O=t.clientHeight,Y=Math.min(window.devicePixelRatio||1,2),ee=t.getContext("2d");t.width=m*Y,t.height=O*Y,ee.setTransform(Y,0,0,Y,0,0);let ie=me.pico.length,p=Math.max(1,Math.
floor(m/4)),k=ie/p;for(let V=0;V<p;V++){let r=0;for(let B=Math.floor(V*k);B<Math.max(Math.floor(V*k)+1,Math.floor((V+1)*k))&&B<ie;B++)me.pico[B]>r&&(r=me.pico[B]);let y=Math.max(2,Math.pow(Math.max(0,(yo(r)+48)/48),1.3)*
(O-8)),D=(V+.5)*k;ee.fillStyle=D>=fe&&D<=ze?"#ffb347":"rgba(251,238,214,.2)",ee.fillRect(V*4+.5,(O-y)/2,3,y)}}let Ee=()=>{me.p.corte=[fe,ze],H=Math.max(fe,Math.min(ze,H)),Ye(),ia()};function i(t,m){let O=Math.max(1,Math.
round(.4/me.seg));m=Math.round(Math.max(0,Math.min(me.pico.length,m))),t==="f-de"?fe=Math.min(m,ze-O):ze=Math.max(m,fe+O),fe=Math.max(0,fe),J(),Ee()}["f-de","f-a"].forEach(t=>{let m=a(t);m.addEventListener("pointerdown",
O=>{if(!me||O.button)return;O.preventDefault(),m.focus({preventScroll:!0});try{m.setPointerCapture(O.pointerId)}catch{}let Y=a("f-onda").getBoundingClientRect(),ee=p=>i(t,(p.clientX-Y.left)/Y.width*me.pico.length),ie=()=>{
m.removeEventListener("pointermove",ee)};m.addEventListener("pointermove",ee),m.addEventListener("pointerup",ie,{once:!0}),m.addEventListener("pointercancel",ie,{once:!0})}),m.addEventListener("keydown",O=>{let Y={ArrowLeft:-.1,
ArrowRight:.1,PageDown:-2,PageUp:2}[O.key];!me||!Y||(O.preventDefault(),i(t,(t==="f-de"?fe:ze)+Y/me.seg))})}),a("f-onda").addEventListener("click",t=>{if(!me||t.target.closest(".cb-tope"))return;let m=a("f-onda").getBoundingClientRect();
H=Math.max(fe,Math.min(ze,(t.clientX-m.left)/m.width*me.pico.length));let O=!!ke;J(),Ye(),O&&R()});async function R(){if(!me)return;if(ke){J(),Ye();return}let t=me;Re||(Re=await aa(t,t.tramos,{})),me===t&&((H<fe||H>=ze-2)&&
(H=fe),we(Re,H*t.seg,ze*t.seg,xe(),m=>{me===t&&(H=m==null?fe:m/t.seg,Ye())}),Ye())}a("f-oye").onclick=R,a("f-desde").onclick=()=>me&&i("f-de",H),a("f-hasta").onclick=()=>me&&i("f-a",H),a("f-silen").onchange=t=>{me.p.silencio=
t.target.checked,J(),be(),Ee(),t.target.checked&&(me.p.corte=null)},a("f-pareja").onchange=t=>{me.p.pareja=t.target.checked,J(),Ye()},a("f-suena").onchange=t=>{me.p.suena=t.target.checked},a("f-mano").onchange=t=>{me.p.mano=
t.target.checked},a("ficha").querySelectorAll("[data-tipo]").forEach(t=>{t.onclick=()=>{let m=a("f-nombre"),O=Xe(me.p);me.p.tipo=t.dataset.tipo,(!m.value.trim()||m.value===O)&&(m.value=Xe(me.p)),Ye()}}),a("f-nombre").oninput=
t=>{me&&(me.p.titulo=t.target.value.trim())},a("f-x").onclick=()=>na(),window.addEventListener("resize",()=>{me&&ia()}),a("f-guarda").onclick=()=>{me.p.titulo=a("f-nombre").value.trim()||Xe(me.p),Q(me,fe,ze,xe())},a("f-b\
aja").onclick=async()=>{let t=me,m=xe(),O=fe,Y=ze;me.p.titulo=a("f-nombre").value.trim()||Xe(me.p),S(a("f-baja"),"Preparando…");try{let ee=await ea(t,O,Y,m),ie=document.createElement("a");ie.href=URL.createObjectURL(ee),
ie.download=t.p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+(t.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(ie),ie.click(),ie.remove(),setTimeout(()=>URL.revokeObjectURL(ie.href),6e4)}catch{e.contarle("No se pudo\
 preparar el archivo. Intenta otra vez.")}S(a("f-baja"),"Descargar")};let C=(t,m)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.
cerrarHoja(),me&&me.p.id===t.id){let O=j;Ne(),await O.borrar(t.id)}else await j.borrar(t.id);await He(),m&&m()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>C(me.p),a("f-otra").onclick=()=>C(me.p,()=>{
$e("grabar"),F()});async function Q(t,m,O,Y){let ee=t.p;if(ve.has(ee.id)&&!ve.get(ee.id).mal)return;let ie={t:"Preparando el sonido…",n:0,mal:!1};ve.set(ee.id,ie),j.pieza(ee).catch(()=>{}),J();let p="",k=(V,r)=>{ie.t=V,
ie.n=r,me&&me.p.id===ee.id&&Ye(),e.programas().pintar()};k(ie.t,0);try{ie.blob||(ie.blob=await ea(t,m,O,Y,B=>k("Preparando el sonido… "+Math.round(B*100)+" %",B*.3)));let V=e.programas(),r=(O-m)*t.seg,y=await V.subir({
blob:ie.blob,tipo:ee.tipo,titulo:ee.titulo,artista:Ke(ee).artista,creada:ee.creada,ext:ee.f,segundos:r,alir:(B,K)=>k(K||"Subiendo a la radio… "+Math.round(B*100)+" %",.3+B*.7)});e.guardada({creada:ee.creada,id:y.id,s:r}),
ee.tipo==="jingle"&&(ee.suena&&await V.entreCanciones(y,!0).catch(()=>{p=" Falta ponerlo entre canciones: toca «Suena entre canciones»."}),ee.mano&&e.mesa().ponerSep({id:y.id,t:ee.titulo,a:"Tuyo",s:Math.round(r),k:""}));
let D=me&&me.p.id===ee.id;D&&Ne(),await j.borrar(ee.id),ve.delete(ee.id),await He(),V.guardado(y,ee,D&&!e.yo().aire,p)}catch(V){ie.mal=!0,k(V&&V.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toc\
a «Intentar otra vez». La grabación sigue a salvo aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: inten\
ta otra vez.",0),V&&V.cerrada&&e.programas().entrar()}}let Ce=0;async function He(){let t=await j.piezas(),m=Date.now(),O=!1;for(let Y of t)if(Y.estado==="graba"&&!(u&&u.p.id===Y.id)){if(m-Y.late<2e4){clearTimeout(Ce),Ce=
setTimeout(He,21e3);continue}Y.estado="lista",Y.cortada=O=!0,await j.pieza(Y).catch(()=>{})}return O&&e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),c=t.filter(
Y=>Y.estado==="lista").sort((Y,ee)=>ee.creada-Y.creada),e.programas().pintar(),oa(),c}function $e(t){b=t,document.getElementById("cb").dataset.para=t,a("para").querySelectorAll("[data-para]").forEach(m=>m.setAttribute("a\
ria-pressed",String(m.dataset.para===t))),e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(t=>{t.onclick=()=>$e(t.dataset.para)});function oa(){let t=u,m=a("g-pausa");if(m.hidden=!t,a("pausa").hidden=
!t||!t.pausa||!t.lista,!t)return;let O=String(t.pausa);m.dataset.cerrado!==O&&(m.dataset.cerrado=O,m.firstChild.innerHTML=t.pausa?s.punto:s.pausa),S(m.querySelector("b"),t.pausa?"Seguir":"Grabando"),S(m.querySelector("sm\
all"),t.pausa?"Llevas "+fn(Math.floor(w())):"Toca para pausar"),m.disabled=x||t.pausa&&!t.lista,a("g-dev").hidden=!t.quitado.length;let Y=a("g-oir");Y.dataset.va!==String(!!ke)&&(Y.dataset.va=String(!!ke),Y.innerHTML=(ke?
s.pausa:s.play)+(ke?"Parar":"Oír el final"))}a("g-pausa").onclick=()=>ra(),a("g-dev").onclick=Se,a("pausa").querySelectorAll("[data-quita]").forEach(t=>{t.onclick=()=>de(Number(t.dataset.quita))}),a("g-oir").onclick=async()=>{
let t=u;if(!t||!t.lista)return;if(ke){J();return}let m=await Oe(t.p),O=m.pico.length,Y=Math.max(0,O-Math.round(8/m.seg)),ee=await aa(m,Ao(m.tramos,Y,O),{});u===t&&t.pausa&&we(ee,0,1e9,0)},setInterval(()=>{if(u&&!u.pausa&&
w()>Ds){let t=u;e.contarle("Llegaste a tres horas: la grabación se cerró sola. Está a salvo.",!0),L().then(()=>{u===t&&De(t)})}u&&u.lista&&Date.now()-u.latio>8e3&&(u.latio=u.p.late=Date.now(),j.pieza(Object.assign({},
u.p)).catch(()=>{}))},1e3),He(),oa();let ra=()=>u&&u.pausa?_():L();return{empezar:F,terminar:Be,alternar:ra,sale:We,vuelve:pe,corte:se,refrescar:He,dura:w,abrir:t=>{let m=c.find(O=>O.id===t);m&&ye(m)},borrar:C,para:()=>b,
elegir:$e,graba:()=>!!u,enPausa:()=>!!u&&u.pausa,abierta:()=>!a("ficha").hidden,oyendo:()=>ke&&me?{t:a("f-nombre").value.trim()||"Tu grabación",alterna:R}:null,subiendo:()=>[...ve.values()].some(t=>!t.mal),tecla:t=>t.key!==
"Escape"||a("ficha").hidden?!1:(na(),!0),piezas:()=>c.map(t=>({id:t.id,t:t.titulo||Xe(t),creada:t.creada,s:(t.corte?t.corte[1]-t.corte[0]:pn(t.tramos))*bt(t.f,t.hz),cortada:!!t.cortada,trabajo:ve.get(t.id)||null})),pintar:oa,
_:()=>({para:b,va:u&&{f:u.p.f,hz:u.p.hz,n:u.tam.length,pausa:u.pausa,lista:u.lista,tramos:u.p.tramos,mal:u.mal},z:me&&{a:fe,b:ze,n:me.pico.length,gana:xe(),volumen:wo(me.fuerza,me.seg,fe,ze)},piezas:c.length,sinDisco:j.sinDisco()})}}var or=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var xn=40,Jt=48e3,To=24e3,lr={codec:"opus",sampleRate:Jt,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:xn*1e3}},ir=null,cr=()=>ir||(ir=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(lr),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:Jt,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),ur=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},dr=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},zn=256;function fr(e,a){let s=e/a;if(s===1)return b=>b;let T=Math.min(1,a/e)*.9,d=Math.ceil(10/T),j=new Float32Array(2*d*(zn+1));for(let b=0;b<=zn;b++)for(let f=0;f<2*d;f++){let c=f-
d+1-b/zn,h=Math.PI*T*c;j[b*2*d+f]=Math.abs(c)<d?T*(h?Math.sin(h)/h:1)*(.5+.5*Math.cos(Math.PI*c/d)):0}let S=new Float32Array(d-1),u=d-1;return b=>{let f=new Float32Array(S.length+b.length);f.set(S),f.set(b,S.length);let c=new Float32Array(
Math.max(0,Math.ceil((f.length-d-u)/s)));for(let F=0;F<c.length;F++){let A=u+F*s,q=Math.floor(A),M=Math.round((A-q)*zn)*2*d,le=q-d+1,te=0;for(let U=0;U<2*d;U++)te+=f[le+U]*j[M+U];c[F]=te}let h=u+c.length*s,I=Math.floor(h)-
d+1;return S=f.slice(I),u=h-I,c}}var pr=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),Ns=[-1,-1,-1,-1,2,4,6,8];function mr(e,a){let s=pr[e.i],T=(s>>3)+(a&4?s:0)+(a&2?s>>1:0)+(a&1?s>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-T:T))),e.i=Math.max(0,Math.min(88,e.i+Ns[a&7]))}function Is(e,a){let s=new Uint8Array(3+Math.ceil(e.length/2));new DataView(s.buffer).setInt16(0,a.v,!0),s[2]=a.i;for(let T=0;T<e.length;T++){
let d=pr[a.i],j=Math.max(-32768,Math.min(32767,Math.round(e[T]*32767)))-a.v,S=0;j<0&&(S=8,j=-j),j>=d&&(S|=4,j-=d),j>=d>>1&&(S|=2,j-=d>>1),j>=d>>2&&(S|=1),mr(a,S),s[3+(T>>1)]|=T&1?S<<4:S}return s}function Vs(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},s=new Float32Array((e.length-3)*2);for(let T=0;T<s.length;T++){let d=e[3+(T>>1)];mr(a,T&1?d>>4:d&15),s[T]=a.v/32768}return s}var rr=null,sr=null,br=e=>(sr!==
e&&(sr=e,rr=e.audioWorklet.addModule(URL.createObjectURL(new Blob([or],{type:"text/javascript"})))),rr);async function hr(e,a,s){await br(e);let T=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),d={v:0,i:0},j=!1,S=!1,u=null,b=!1,f=0,c=null,h=new Float32Array(0),I=()=>{c=fr(e.sampleRate,S&&!b?Jt:To),h=new Float32Array(0)};return T.port.onmessage=({data:F})=>{if(!j||!c)return;let A=S&&!b,q=(A?Jt:To)*xn/1e3,
M=c(F),le=new Float32Array(h.length+M.length);le.set(h),le.set(M,h.length);let te=0;for(;te+q<=le.length;te+=q){let U=le.slice(te,te+q);if(!A){s({opus:!1,datos:Is(U,d)});continue}(!u||u.state!=="configured")&&(u=new AudioEncoder(
{output:re=>{let W=new Uint8Array(re.byteLength);re.copyTo(W),j&&s({opus:!0,datos:W})},error:()=>{b=!0,I()}}),u.configure(lr));let X=new AudioData({format:"f32-planar",sampleRate:Jt,numberOfFrames:q,numberOfChannels:1,timestamp:f+=
xn*1e3,data:U});u.encode(X),X.close()}h=le.slice(te)},a.connect(T),T.connect(e.destination),{pon(F,A){F===j&&A===S||(S=A,j=F,F&&I(),T.port.postMessage(F))},quita(){j=!1,T.port.onmessage=null;try{a.disconnect(T)}catch{}T.
disconnect(),u&&u.state!=="closed"&&u.close()}}}async function vr(e,a){await br(e);let s=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),T={},d=null,j=0;s.connect(a);let S=(u,b)=>{let f=(T[b]||
(T[b]=fr(b,e.sampleRate)))(u);s.port.postMessage(f,[f.buffer])};return{llega(u){if(!u.opus)return S(Vs(u.datos),To);typeof AudioDecoder=="function"&&((!d||d.state!=="configured")&&(d=new AudioDecoder({output:b=>{let f=new Float32Array(
b.numberOfFrames),c=b.sampleRate;b.copyTo(f,{planeIndex:0,format:"f32-planar"}),b.close(),S(f,c)},error:()=>{}}),d.configure({codec:"opus",sampleRate:Jt,numberOfChannels:1})),d.decode(new EncodedAudioChunk({type:"key",timestamp:j+=
xn*1e3,data:u.datos})))},quita(){s.disconnect(),d&&d.state!=="closed"&&d.close()}}}var Bs={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},Us=1500,Hs=12e3;function Fs(e,a){let s=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!s)return e;let T=s[1],
d=new RegExp("a=fmtp:"+T+" ([^\\r\\n]*)"),j=d.exec(e),S={};(j&&j[1]||"").split(";").forEach(b=>{let[f,c]=b.trim().split("=");f&&(S[f]=c)}),Object.assign(S,a);let u="a=fmtp:"+T+" "+Object.keys(S).map(b=>b+"="+S[b]).join("\
;");return j?e.replace(d,u):e.replace(new RegExp("(a=rtpmap:"+T+" [^\\r\\n]*)"),`$1\r
`+u)}var $s={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function gr(e){let a=new Map,s=new Map,T=new Set,d=i=>s.set(i.id,{aire:i.aire,vol:i.vol}),j=null,S=null,u=!1,b=0,f=0,c=0,h=!0,I=0,F=!1,A=!1,q=null,M="",le=0,te=Array.
from(crypto.getRandomValues(new Uint8Array(8)),i=>i.toString(16).padStart(2,"0")).join(""),U=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",X=i=>{S&&S.readyState===1&&S.send(JSON.stringify(i))},re=(i,R)=>X({t:"r",a:i,
r:R}),W=()=>[...a.values()].filter(i=>i.dentro);function w(i){i&&j&&i.codigo===j.codigo&&S||(j=i,F=!1,L(),i&&x(),e.cambio())}function L(){clearTimeout(c);let i=S;if(S=null,u=!1,i){i.onclose=i.onmessage=null;try{i.close()}catch{}}}
async function x(i){if(clearTimeout(c),!j||(I=await cr(),!j||S))return;let R;try{R=new WebSocket(U())}catch{return _()}S=R,R.binaryType="arraybuffer",f=Date.now(),R.onopen=()=>X({t:"hola",soy:"cabina",codigo:j.codigo,llave:j.
llave,equipo:te,toma:!!i,dentro:W().map(C=>C.id)}),R.onmessage=({data:C})=>{if(f=Date.now(),S!==R||C===".")return;if(typeof C!="string"){xe(new Uint8Array(C));return}let Q;try{Q=JSON.parse(C)}catch{return}ue(Q)},R.onclose=
C=>{S===R&&(S=null,u=!1,!F&&j&&_(C.code===1012?250:0),e.cambio())}}let _=i=>{clearTimeout(c),c=setTimeout(x,i||Math.min(15e3,500*Math.pow(1.8,b++)))};function ue(i){if(i.t==="hola")u=!0,b=0,h=i.pagina,De(!0),Se="",W().forEach(
R=>{R.dicho=""}),e.cambio();else if(i.t==="gente")We(i.gente);else if(i.t==="salio")J(i.id,"se fue");else if(i.t==="pagina")h=i.si;else if(i.t==="r"){let R=a.get(i.de);R&&$(R,i.r||{})}else i.t==="no"&&(i.porque==="hay-ot\
ra"||i.porque==="otra"?(F=!0,i.porque==="otra"&&[...a.keys()].forEach(R=>J(R,""))):(j=null,e.vencida()),e.cambio())}let de=null,Se="",Be=()=>W().length>0||e.yo().fase!=="lista";function De(i){let R=Be();(i||R!==de)&&(de=
R,X({t:"ocupada",si:R}))}function We(i){let R=new Set(i.map(C=>C.id));i.forEach(C=>{let Q=a.get(C.id),Ce=!Q,He=s.get(C.id)||{aire:!0,vol:100};if(T.has(C.id)){if(C.dentro){X({t:"saca",id:C.id});return}T.delete(C.id)}Q||(Q=
{id:C.id,desde:Date.now(),dentro:!1,aire:He.aire,vol:He.vol,mic:!0,mano:!1,pantalla:!0,camara:!1,n:C.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,ms:0},a.set(C.id,Q)),Object.assign(Q,{n:C.n,nombre:C.
nombre,aparato:C.aparato,r:C.r,ausente:0}),C.dentro&&!Q.dentro?se(Q):Ce&&e.llego(Q)}),a.forEach(C=>{R.has(C.id)||(C.dentro?C.ausente||(C.ausente=Date.now()):a.delete(C.id))}),e.cambio()}function pe(i){let R=a.get(i);if(!(!R||
R.dentro)){if(W().length>=4){e.lleno();return}T.delete(i),X({t:"deja",id:i}),se(R),e.cambio()}}function se(i){i.dentro=!0,i.sin=Date.now(),e.motor(),we(i),De(),e.anota("invitado",{id:i.id,n:i.nombre,si:!0}),i.aire||e.anota(
"invitado-mic",{id:i.id,n:i.nombre,si:!1}),!i.pc&&(fe(i),Ne())}function ke(i){u?X({t:"saca",id:i}):T.add(i),s.delete(i),J(i,"")}function J(i,R){let C=a.get(i);if(C){if(a.delete(i),Xe(C),C.dentro){e.anota("invitado",{id:C.
id,n:C.nombre,si:!1}),e.anota("invitado-habla",{id:C.id,n:C.nombre,s:Math.round(C.hablo/1e3)}),C.dentro=!1,R&&e.seFue(C);let Q=C.son;Q&&(Q.suave(Q.vol,0,.05),setTimeout(()=>{[Q.entra,Q.grave,Q.pareja,Q.vol,Q.puerta,Q.fuera,
Q.mezcla,Q.limite].forEach(Ce=>{try{Ce.disconnect()}catch{}}),a.forEach(Ce=>{if(Ce.son)try{Q.vol.disconnect(Ce.son.mezcla)}catch{}}),be(C);try{e.nodos().maestro.disconnect(Q.fuera)}catch{}try{e.nodos().intimo.disconnect(
Q.mezcla)}catch{}Q.velo&&(Q.velo.srcObject=null)},300))}W().length||(q&&Ee(!1),A&&e.solo(C)),De(),Ne(),e.cambio()}}function we(i){if(i.son)return;let R=e.nodos(),{ctx:C}=R,Q=i.son={entra:R.G(1),grave:C.createBiquadFilter(),
pareja:C.createDynamicsCompressor(),vol:R.G(i.vol/100),puerta:R.G(0),fuera:R.G(1),mezcla:R.G(1),limite:R.limitador(),mide:C.createAnalyser(),porPagina:R.G(1),porDirecto:R.G(1),suave:(Ce,He,$e=.03)=>Ce.gain.setTargetAtTime(
He,C.currentTime,$e)};Q.grave.type="highpass",Q.grave.frequency.value=80,Q.pareja.threshold.value=-26,Q.pareja.knee.value=14,Q.pareja.ratio.value=3,Q.pareja.attack.value=.005,Q.pareja.release.value=.25,Q.mide.fftSize=1024,
Q.porDirecto.connect(Q.entra),Q.porPagina.connect(Q.entra),Q.entra.connect(Q.grave),Q.grave.connect(Q.pareja),Q.pareja.connect(Q.vol),Q.vol.connect(Q.mide),Q.vol.connect(Q.puerta),Q.puerta.connect(R.bus),Q.vol.connect(R.
casa),R.maestro.connect(Q.fuera),Q.fuera.connect(Q.mezcla),R.intimo.connect(Q.mezcla),Q.mezcla.connect(Q.limite),a.forEach(Ce=>{Ce!==i&&Ce.son&&Ce.dentro&&(Q.vol.connect(Ce.son.mezcla),Ce.son.vol.connect(Q.mezcla))}),Q.sale=
C.createMediaStreamDestination(),Q.limite.connect(Q.sale),Oe()}function Oe(){let i=e.nodos(),R=e.yo();i&&(W().forEach(C=>{let Q=C.son;Q&&(Q.suave(Q.puerta,C.aire&&!A?1:0,.015),Q.suave(Q.fuera,A?.3:1,.2))}),i.intimo.gain.
setTargetAtTime(A||R.fase==="lista"&&R.mudo?1:0,i.ctx.currentTime,.015),i.musica.gain.setTargetAtTime(A?.3:1,i.ctx.currentTime,.2))}function Ke(i){A!==i&&(A=i,Oe(),e.anota("privado",{si:i}),Ne(),e.cambio())}function aa(i,R){
let C=a.get(i);!C||C.aire===R||(C.aire=R,d(C),Oe(),e.anota("invitado-mic",{id:i,n:C.nombre,si:R}),Ne(),e.cambio())}function ea(i,R){let C=a.get(i);C&&(C.vol=R,d(C),C.son&&C.son.suave(C.son.vol,R/100))}function Xe(i){let R=i.
pc;if(i.pc=null,i.directo=!1,clearTimeout(i.reloj),i.reloj=0,R){R.onconnectionstatechange=R.ontrack=R.onicecandidate=null;try{R.close()}catch{}}if(i.src){try{i.src.disconnect()}catch{}i.src=null}i.cuadros=null,me(i)}function me(i){
let R=i.camara&&i.cuadros||null;i.imagen!==R&&(i.imagen=R,e.cambio())}function fe(i){if(Xe(i),!i.dentro||!u)return;let R=i.intentos=i.intentos%9e3+1,C=i.son,Q;try{Q=new RTCPeerConnection(Bs)}catch{return}i.pc=Q,i.intento=
R,i.espera=[],i.lista=!1,i.naciste=Date.now(),Q.onicecandidate=$e=>{$e.candidate&&i.pc===Q&&re(i.id,{k:"camino",n:R,c:$e.candidate.toJSON()})},Q.ontrack=({track:$e})=>{let oa=new MediaStream([$e]);if($e.kind==="audio"){if(C.
velo||(C.velo=new Audio,C.velo.muted=!0),C.velo.srcObject=oa,C.velo.play().catch(()=>{}),i.src)try{i.src.disconnect()}catch{}i.src=e.nodos().ctx.createMediaStreamSource(oa),i.src.connect(C.porDirecto)}else i.cuadros=oa,me(
i)},Q.onconnectionstatechange=()=>{if(i.pc!==Q)return;let $e=Q.connectionState;$e==="connected"?(clearTimeout(i.reloj),i.falla=0,ve(i,!0)):$e==="disconnected"?(ve(i,!1),clearTimeout(i.reloj),i.reloj=setTimeout(()=>{i.pc===
Q&&Q.connectionState!=="connected"&&fe(i)},2500)):$e==="failed"&&(ve(i,!1),ze(i))};let Ce=Q.addTransceiver(C.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[C.sale.stream]}),He=Q.addTransceiver("video",{direction:"\
sendrecv"});i.video=He.sender,q&&He.sender.replaceTrack(q.getVideoTracks()[0]).catch(()=>{}),Q.createOffer().then($e=>Q.setLocalDescription($e)).then(()=>{i.pc===Q&&re(i.id,{k:"oferta",n:R,sdp:Fs(Q.localDescription.sdp,$s)})}).
catch(()=>ze(i)),H(Ce.sender,128e3,"high"),H(He.sender,45e4,"low"),clearTimeout(i.reloj),i.reloj=setTimeout(()=>{i.pc===Q&&Q.connectionState!=="connected"&&ze(i)},Hs)}function ze(i){clearTimeout(i.reloj),i.falla=(i.falla||
0)+1,i.reloj=setTimeout(()=>{a.get(i.id)===i&&i.dentro&&!i.directo&&fe(i)},Math.min(6e4,1e3*Math.pow(2,i.falla)))}async function H(i,R,C){try{let Q=i.getParameters();(!Q.encodings||!Q.encodings.length)&&(Q.encodings=[{}]),
Object.assign(Q.encodings[0],{maxBitrate:R,priority:C,networkPriority:C}),await i.setParameters(Q)}catch{}}function ve(i,R){i.directo!==R&&(i.sin=Date.now()),i.directo=R;let C=i.son;C&&C.suave(C.porPagina,R?0:1,.04),ye(i),
e.cambio()}function Re(i,R){i.sordo!==!!R&&(i.sordo=!!R,i.dentro&&i.sordo&&e.sordo(i))}function $(i,R){if(R.k==="respuesta"&&i.pc&&R.n===i.intento&&i.pc.signalingState==="have-local-offer"){let C=i.pc;C.setRemoteDescription(
{type:"answer",sdp:String(R.sdp)}).then(()=>{i.lista=!0,i.espera.splice(0).forEach(Q=>C.addIceCandidate(Q).catch(()=>{}))}).catch(()=>ze(i))}else if(R.k==="camino"&&i.pc&&R.n===i.intento)i.lista?i.pc.addIceCandidate(R.c).
catch(()=>{}):i.espera.length<60&&i.espera.push(R.c);else if(R.k==="otra")i.dentro&&Date.now()-(i.naciste||0)>2e3&&fe(i);else if(R.k==="soy")i.mic=R.mic!==!1,Re(i,R.sordo),i.mano=!!R.mano,i.camara=!!R.camara,me(i),i.dicho=
"";else if(R.k==="mic")i.mic=!!R.si,Re(i,R.sordo);else if(R.k==="mano")i.mano=!!R.si,i.mano&&e.mano(i);else if(R.k==="camara")i.camara=!!R.si,me(i);else if(R.k==="pantalla")i.pantalla=!!R.si;else return;e.cambio()}function ye(i){
let R=i.dentro&&!i.directo&&Date.now()-i.sin>Us&&u&&h&&i.r>0&&I>0;i.porPagina=R,R&&!i.toma&&(i.toma=1,hr(e.nodos().ctx,i.son.limite,({opus:C,datos:Q})=>{S&&S.readyState===1&&S.bufferedAmount<12e3&&S.send(ur({opus:C,n:i.n,
cuenta:i.cuenta=(i.cuenta||0)+1,datos:Q}))}).then(C=>{i.toma=C,ye(i)},()=>{i.toma=null})),i.toma&&i.toma.pon&&i.toma.pon(!!R,I===2&&i.r===2)}function be(i){i.toma&&i.toma.quita&&i.toma.quita(),i.suelta&&i.suelta.quita&&i.
suelta.quita(),i.toma=i.suelta=null}function xe(i){let R=dr(i);if(!R)return;let C=null;a.forEach(Q=>{Q.n===R.n&&Q.dentro&&(C=Q)}),!(!C||!C.son)&&(C.trozos=(C.trozos||0)+1,C.trozoEn=Date.now(),C.suelta?C.suelta.llega&&C.suelta.
llega(R):(C.suelta=1,vr(e.nodos().ctx,C.son.porPagina).then(Q=>{C.suelta=Q},()=>{C.suelta=null})))}function Ne(){if(!u)return;let i=e.yo(),R=W(),C=i.fase==="aire"||i.fase==="volviendo"?"aire":i.fase==="graba"?"graba":"li\
sta";R.forEach(Q=>{let Ce={k:"estado",r:I,fase:C,pausa:!!i.pausa,pronto:i.pronto||"",corte:i.fase==="volviendo",privado:A&&C!=="lista",titulo:i.titulo,tu:Q.aire&&!A,yo:{nombre:i.habla||"",micro:!!i.flujo&&(!i.mudo||A||C===
"lista"),camara:!!q},gente:R.filter($e=>$e!==Q).map($e=>({id:$e.id,nombre:$e.nombre,micro:$e.mic&&$e.aire}))},He=JSON.stringify(Ce);He!==Q.dicho&&(Q.dicho=He,re(Q.id,Object.assign(Ce,{hace:i.hace})))})}let na=new Float32Array(
1024);function Ye(){let i=Date.now(),R=!1;if(a.forEach(C=>{if(!C.dentro||!C.son)return;C.son.mide.getFloatTimeDomainData(na);let Q=0;for(let He of na)Q+=He*He;C.db=10*Math.log10(Q/na.length+1e-10),C.db>-40&&(i-C.habla<500&&
(C.hablo+=Math.min(200,i-C.habla)),C.habla=i),i-C.habla<900&&C.aire&&!A&&(R=!0)}),i-le>220&&a.size){le=i;let C=e.yo(),Q=W().filter(He=>i-He.habla<350).map(He=>He.id);C.nivel>-40&&(!C.mudo||A||C.fase==="lista")&&Q.push("y\
o");let Ce=Q.join();Ce!==M&&(M=Ce,W().forEach(He=>re(He.id,{k:"hablan",l:Q.filter($e=>$e!==He.id)})),e.hablan(Q))}return R}setInterval(()=>{if(S&&S.readyState===1)if(Date.now()-f>24e3)try{S.close()}catch{}else Date.now()-
f>9e3&&S.send(".");a.size&&(De(),Ne(),Oe(),a.forEach(i=>{i.dentro&&(ye(i),i.ausente&&!i.directo&&Date.now()-i.ausente>45e3?J(i.id,"se cortó"):!i.pc&&!i.reloj&&u&&fe(i),i.directo&&i.pc&&Date.now()-(i.midio||0)>3e3&&(i.midio=
Date.now(),ia(i)))}))},500);function ia(i){i.pc.getStats().then(R=>{let C=0,Q=0;R.forEach(Ce=>{if(Ce.type==="candidate-pair"&&Ce.nominated&&Ce.currentRoundTripTime&&(C=Ce.currentRoundTripTime/2),Ce.type==="inbound-rtp"&&
Ce.kind==="audio"&&Ce.jitterBufferEmittedCount&&(Q=Ce.jitterBufferDelay/Ce.jitterBufferEmittedCount),Ce.type==="inbound-rtp"&&Ce.kind==="audio"){let He=Ce.packetsLost||0,$e=(Ce.packetsReceived||0)+He;i.cuentas&&$e>i.cuentas.
t&&(i.pierde=(He-i.cuentas.p)/($e-i.cuentas.t)),i.cuentas={p:He,t:$e}}}),i.ms=Math.round((C+Q)*1e3)}).catch(()=>{})}async function Ee(i){return i?(q=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{
ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),q.getVideoTracks()[0].onended=()=>Ee(!1)):(q&&q.getTracks().forEach(R=>R.stop()),q=null),W().forEach(R=>{R.video&&R.video.replaceTrack(q?q.getVideoTracks()[0]:
null).catch(()=>{})}),Ne(),e.cambio(),!0}return{pon:w,deja:pe,saca:ke,aire:aa,volumen:ea,ponPrivado:Ke,ponCamara:Ee,medir:Ye,traer:()=>{F=!1,L(),x(!0),e.cambio()},baja:i=>{let R=a.get(i);R&&(R.mano=!1,re(i,{k:"mano",si:!1}),
e.cambio())},recado:(i,R)=>(i?[i]:W().map(C=>C.id)).forEach(C=>re(C,{k:"recado",x:R})),cambio:()=>{Oe(),Ne(),De()},cuentas:()=>{W().forEach(i=>{e.anota("invitado-habla",{id:i.id,n:i.nombre,s:Math.round(i.hablo/1e3)}),i.hablo=
0})},empieza:()=>{W().forEach(i=>{i.hablo=0,e.anota("invitado",{id:i.id,n:i.nombre,si:!0}),i.aire||e.anota("invitado-mic",{id:i.id,n:i.nombre,si:!1})}),A&&e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:W,privado:()=>A,
camara:()=>q,invitacion:()=>j,estado:()=>({puesta:u,otra:F,pagina:h,misabe:I}),_:()=>({puesta:u,otra:F,pagina:h,misabe:I,privado:A,equipo:te,gente:[...a.values()].map(i=>({id:i.id,n:i.n,nombre:i.nombre,r:i.r,dentro:i.dentro,
directo:i.directo,porPagina:!!i.porPagina,trozos:i.trozos||0,db:Math.round(i.db),ms:i.ms,aire:i.aire,mic:i.mic,mano:i.mano,imagen:!!i.imagen,estado:i.pc&&i.pc.connectionState}))})}}var Gs=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],Qs=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Ws=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],Dn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,Js=Dn('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),Ys=Dn('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),Zs=Dn('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),Xs=Dn('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),yr=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${Xs}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${Ys}<span>Que te vean</\
span></button></div>
      </section>`,wr=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${Js}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,Er=`
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" d\
ata-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`,Sr=e=>`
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
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${Ws.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,Mo=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function Ar(e){let{$:a,I:s,hoja:T,cerrarHoja:d,tapar:j,atras:S,motor:u}=e,b=(H,ve)=>{H.textContent!==ve&&(H.textContent=ve)},f="",c=!1,
h=null,I=!1,F=new Set,A=gr({web:e.web,motor:u,nodos:e.nodos,yo:e.yo,anota:e.anota,cambio:()=>J(),solo:H=>{h=null,A.ponPrivado(!1),e.yo().fase!=="lista"&&(e.silenciar(!0),e.contarle(H.nombre+" salió. Tu micrófono sigue ce\
rrado: tócalo para hablar."))},hablan:H=>fe(H),llego:H=>{e.timbre(),!e.yo().flujo&&!A.dentro().length&&u(),J()},lleno:()=>e.contarle("Ya hay cuatro invitados. Saca a uno para que entre otro."),seFue:H=>e.contarle(H.nombre+
" salió del programa.",!0),mano:H=>{e.timbre(),e.contarle(H.nombre+" pide la palabra.",!0)},sordo:H=>e.contarle("El micrófono de "+H.nombre+" dejó de dar sonido. Su página le dice cómo conectarlo otra vez."),vencida:()=>e.
contarle("El enlace de tus invitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),q="",M=()=>a("habla").value.trim().slice(0,40),le=H=>(q=M(),q?Object.assign(H,{quien:q}):H),te=!1,U=()=>{te||A.invitacion()||
(te=!0,e.correo("invitacion",{ver:!0},6e4).then(H=>{H&&H.codigo&&!A.invitacion()&&A.pon(H)},()=>{}).then(()=>{te=!1}))};async function X(H){if(!c){c=!0,re("Preparando tu enlace…");try{A.pon(await e.correo("invitacion",
le(H?{cambiar:!0}:{}),9e3)),c=!1,re(),H&&e.hizo("invito","Cambió el enlace de los invitados")}catch(ve){c=!1,re(ve&&ve.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del ministerio en «Mensajes».":
ve&&ve.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",ve&&/sesion|no/.test(ve.motivo)?"sesion":"re\
d")}}}function re(H,ve){let Re=A.invitacion(),$=!!Re&&!H,ye=a("invita-e"),be=a("invita-c"),xe=a("invita-o"),Ne=a("invita-n"),na=a("invita-w");ye.dataset.tono=ve?"mal":$?"bien":"";let Ye=H||($?Re.enlace.replace(/^https?:\/\//,
""):"");if(ye.textContent!==Ye&&(ye.textContent=Ye,$)){let R=Ye.indexOf("/")+1;ye.textContent=Ye.slice(0,R),ye.append(document.createElement("wbr"),Ye.slice(R))}if(be.disabled=!$&&!ve,na.hidden=!$,a("invita-b").dataset.uno=
String(!$),b(be,ve==="sesion"?"Ir a «Mensajes»":ve?"Intentar otra vez":"Copiar el enlace"),be.dataset.falla=ve||"",xe.hidden=!$||!navigator.share,Ne.hidden=!$,!$)return;let ia="Te invito a hablar conmigo en la Radio Av\
ivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+Re.enlace;na.href="https://wa.me/?text="+encodeURIComponent(ia),na.onclick=()=>e.hizo("invito","Mandó el enlace para un invitado"),xe.onclick=()=>navigator.
share({text:ia}).catch(()=>{});let Ee=new Date(Re.vence);Ne.textContent="Sirve hasta el "+Gs[Ee.getDay()]+" "+Ee.getDate()+" de "+Qs[Ee.getMonth()]+". ";let i=document.createElement("button");i.type="button",i.className=
"cb-enlace",i.textContent="Cambiar el enlace",i.onclick=W,Ne.append(i)}function W(){let H=A.dentro().map(ve=>ve.nombre);if(H.length){T("Ahora hay alguien contigo","<p></p><p>Mientras tanto nadie más entra sin que tú lo d\
igas.</p>",[["Entendido",d,"fuerte"]]),a("hoja-c").firstChild.textContent="Si cambias el enlace, se le corta la conversación a "+Mo(H)+". Cámbialo cuando terminen.";return}T("¿Cambiar el enlace?","<p>El de ahora deja \
de servir: quien lo tenga ya no podrá entrar.</p>",[["Dejarlo así",d,"",!0],["Sí, cambiarlo",()=>{d(),X(!0)},"fuerte"]])}function w(){a("invita").hidden&&(a("invita").hidden=!1,j(!0),S.abrir(L),re(),a("invita-x").focus(
{preventScroll:!0}),A.invitacion()?A.invitacion().vence-Date.now()<864e5&&!A.dentro().length?X(!0):M()&&M()!==q&&e.correo("invitacion",le({}),2e4).catch(()=>{q=""}):X())}function L(){a("invita").hidden||(a("invita").hidden=
!0,S.cerrar(L),j(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=w,a("invita-x").onclick=L,a("invita-otra").lastElementChild.onclick=()=>{Xe=!1,A.traer()},a("invita-c").onclick=async()=>{let H=a("invita-c"),
ve=H.dataset.falla;if(ve==="sesion"){L(),e.aMensajes();return}if(ve){X();return}let Re=A.invitacion().enlace,$=!0;try{await navigator.clipboard.writeText(Re)}catch{let be=document.createElement("textarea");be.value=Re,be.
style.cssText="position:fixed;opacity:0",a("invita").append(be),be.select();try{$=document.execCommand("copy")}catch{$=!1}be.remove()}b(H,$?"Copiado":"No se pudo copiar"),$&&e.hizo("invito","Copió el enlace para un invit\
ado"),setTimeout(()=>b(H,"Copiar el enlace"),1800)};let x=()=>A.gente().filter(H=>!H.dentro&&!F.has(H.id));function _(H){u();let ve=A.gente().find($=>$.id===H);if(!ve)return;A.deja(H);let Re=e.yo();Re.flujo?(e.ecoDe(),I?
e.contarle(ve.nombre+" ya está contigo.",!0):(I=!0,e.contarle((Re.fase==="aire"||Re.fase==="graba"?ve.nombre+" ya está en el programa.":ve.nombre+" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos\
 se oyen mejor.",!0))):e.contarle(ve.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let H=x()[0];H&&_(H.id)},a("llega-no").onclick=()=>{let H=x()[0];H&&(F.add(H.id),J(),e.
contarle(H.nombre+" sigue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function ue(H){if(H!==A.privado())if(H)h=e.yo().mudo,A.ponPrivado(!0),e.silenciar(!0);else{let ve=h;h=null,A.ponPrivado(!1),e.silenciar(
!!ve)}}a("inv-priv").onclick=()=>ue(!A.privado()),a("secreto-no").onclick=()=>ue(!1),a("inv-cam").onclick=async()=>{let H=a("inv-cam");H.disabled=!0;try{await A.ponCamara(!A.camara())}catch(ve){e.contarle(ve&&/NotAllowed|Security/.
test(ve.name)?"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}H.disabled=!1,J()};function de(H){f=H,a("uno").hidden=!1,j(!0),S.abrir(Se),We(),a("uno-\
x").focus({preventScroll:!0})}function Se(){a("uno").hidden||(f="",a("uno").hidden=!0,S.cerrar(Se),j(!1))}let Be=H=>{let ve=e.yo(),Re=ve.fase==="aire"||ve.fase==="volviendo"||ve.fase==="graba";return{va:Re,graba:ve.fase===
"graba",sale:Re&&H.aire&&!A.privado()}};function De(H){let ve=Be(H);return!H.directo&&!H.porPagina?"Conectando el sonido…":!H.pantalla&&H.aparato==="telefono"?"Salió de la página un momento":H.sordo?"Su micrófono dej\
ó de dar sonido":H.mic?H.aire?A.privado()?"Solo lo oyes tú":ve.sale?ve.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":ve.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono cerrado"}
function We(){if(!f)return;let H=A.gente().find(xe=>xe.id===f);if(!H||!H.dentro){Se();return}b(a("uno-i"),pe(H.nombre)),b(a("uno-t"),H.nombre);let ve=H.directo?H.pierde>.06?"Su internet está fallando: puede oírse cortado\
.":H.ms>350?"Su internet va lento: su voz llega un poco tarde.":"La conexión va bien.":H.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";b(a("uno-d"),De(H)+". "+ve);let Re=a("uno-v");document.
activeElement!==Re&&(Re.value=H.vol);let $=a("uno-m"),ye=H.aire?"Cerrar su micrófono":"Abrir su micrófono",be=H.aire?"Tú lo sigues oyendo":"Vuelve a salir";if($.dataset.t!==ye){$.dataset.t=ye,$.textContent=ye;let xe=document.
createElement("small");xe.textContent=be,$.append(xe)}$.setAttribute("aria-pressed",String(!H.aire))}a("uno-x").onclick=Se,a("uno-v").oninput=H=>A.volumen(f,Number(H.target.value)),a("uno-m").onclick=()=>{let H=A.gente().
find(ve=>ve.id===f);H&&A.aire(f,!H.aire),We()},a("uno-a").onclick=H=>{let ve=H.target.closest("button");if(!ve||ve.dataset.si)return;let Re=ve.textContent;A.recado(f,Re),ve.dataset.si="true",ve.textContent="Enviado",setTimeout(
()=>{ve.textContent=Re,delete ve.dataset.si},1600)},a("uno-s").onclick=()=>{let H=f,ve=A.gente().find(Re=>Re.id===H);ve&&(Se(),T("¿Sacar del programa?","<p></p>",[["Dejarlo",d,"",!0],["Sí, sacar",()=>{d(),A.saca(H)},"f\
uerte"]]),a("hoja-c").firstChild.textContent="Se le va a cerrar la conversación a "+ve.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let pe=H=>(Array.from((H||"").trim())[0]||"·").toUpperCase(),se=new Map,
ke=0,J=()=>{if(ke)return;ke=1;let H=()=>{ke&&(ke=0,ea())};document.hidden||requestAnimationFrame(H),setTimeout(H,document.hidden?30:250)};function we(H){let ve=document.createElement("li");ve.innerHTML=`<button type="but\
ton" class="cb-inv-c"><i class="cb-cara" aria-hidden="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${Zs}</em><button type=\
"button" class="cb-redondo cb-inv-m"></button><div hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[Re,$,ye,be]=ve.children,[xe,Ne]=be.children;
return Re.onclick=()=>{H.dentro&&de(H.id)},$.onclick=()=>A.baja(H.id),ye.onclick=()=>A.aire(H.id,!H.aire),xe.onclick=()=>_(H.id),Ne.onclick=()=>A.saca(H.id),{li:ve,cuerpo:Re,mano:$,mic:ye,espera:be,video:Re.children[1],cara:Re.
children[0],b:Re.querySelector("b"),s:Re.querySelector("small")}}let Oe=window.matchMedia("(min-width: 900px)"),Ke=document.createComment(" invitados ");a("inv").before(Ke);function aa(){let H=a("inv"),ve=e.cb.querySelector(
".cb-cuerpo");Oe.matches?H.parentNode!==ve&&ve.insertBefore(H,ve.children[1]||null):H.previousSibling!==Ke&&Ke.after(H),H.querySelectorAll("video").forEach(Re=>{Re.srcObject&&Re.play().catch(()=>{})})}aa(),Oe.addEventListener(
"change",()=>{aa(),J()});function ea(){let H=A.gente(),ve=e.yo(),Re=ve.fase==="aire"||ve.fase==="volviendo"||ve.fase==="graba",$=A.dentro(),ye=A.estado(),be=A.privado();F.forEach(i=>{H.some(R=>R.id===i)||F.delete(i)}),a(
"inv").hidden=!H.length,e.cb.dataset.invitados=String($.length),e.cb.dataset.banda=String(!!H.length&&Oe.matches),e.cb.dataset.imagen=String($.some(i=>i.imagen));let xe=a("inv-l");xe.dataset.n=String(H.length),se.forEach(
(i,R)=>{H.some(C=>C.id===R)||(i.li.remove(),se.delete(R))}),H.sort((i,R)=>R.dentro-i.dentro||i.n-R.n).forEach((i,R)=>{let C=se.get(i.id);C||(C=we(i),se.set(i.id,C)),xe.children[R]!==C.li&&xe.insertBefore(C.li,xe.children[R]||
null),b(C.b,i.nombre),b(C.cara,pe(i.nombre)),b(C.s,i.dentro?De(i):"Quiere entrar"),C.li.dataset.dentro=String(i.dentro),C.li.dataset.sale=String(i.dentro&&Be(i).sale),C.li.dataset.mal=String(i.dentro&&(!i.directo&&!i.porPagina||
i.directo&&i.pierde>.06)),C.espera.hidden=i.dentro,C.mic.hidden=!i.dentro,C.mano.hidden=!i.mano;let Q=String(i.aire);C.mic.dataset.si!==Q&&(C.mic.dataset.si=Q,C.mic.innerHTML=i.aire?s.mic:s.micno),C.mic.setAttribute("ari\
a-label",(i.aire?"Cerrar el micrófono de ":"Abrir el micrófono de ")+i.nombre),C.cuerpo.setAttribute("aria-label",i.nombre+". "+C.s.textContent),C.cuerpo.disabled=!i.dentro;let Ce=i.dentro&&i.imagen;C.li.dataset.video=
String(!!Ce),C.video.hidden=!Ce,C.cara.hidden=!!Ce,C.video.srcObject!==(Ce||null)&&(C.video.srcObject=Ce||null,Ce&&C.video.play().catch(()=>{}))});let Ne=a("inv-priv");Ne.hidden=!Re||!$.length||be,a("inv-cam").hidden=!$.
length,a("inv-cam").setAttribute("aria-pressed",String(!!A.camara())),b(a("inv-cam").querySelector("span"),A.camara()?"Apagar tu cámara":"Que te vean");let na=x(),Ye=a("llega");Ye.hidden=!na.length||ye.otra,na.length&&b(
Ye.firstChild,na.length>1?na[0].nombre+" y "+(na.length-1)+" más quieren entrar":na[0].nombre+" quiere entrar"),a("secreto").hidden=!be,be&&b(a("secreto").firstChild,ve.fase==="graba"?"Solo entre ustedes: no se graba lo\
 que dicen":"Solo entre ustedes: los oyentes no los oyen"),a("invita-otra").hidden=!ye.otra;let ia=a("a-inv-t"),Ee=A.invitacion();b(ia,ye.otra?"Te esperan en tu otra Cabina abierta":$.length?"Está contigo "+Mo($.map(i=>i.
nombre)):Ee?"Tu enlace está listo. Nadie ha llegado todavía":"Hablan juntos, cada uno desde donde esté"),We(),e.pintar(),ye.otra&&!Xe&&a("invita").hidden&&me()}let Xe=!1;function me(){e.yo().fase!=="lista"||!document.
hasFocus()||(Xe=!0,T("Tus invitados están en otra pantalla","<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",d],["Traerlos aquí",()=>{d(),Xe=!1,A.traer()},
"fuerte"]]))}let fe=H=>{se.forEach((Re,$)=>Re.li.toggleAttribute("data-habla",H.includes($)));let ve=A.dentro().filter(Re=>H.includes(Re.id)).map(Re=>Re.nombre);e.hablan(ve)},ze=H=>H.key!=="Escape"?!1:a("uno").hidden?a("\
invita").hidden?!1:(L(),!0):(Se(),!0);return["uno","invita"].forEach(H=>a(H).addEventListener("click",ve=>{ve.target===a(H)&&(H==="uno"?Se:L)()})),J(),{mira:U,medir:A.medir,cambio:()=>{A.cambio(),J()},empieza:()=>{F.clear(),
A.empieza()},cuentas:A.cuentas,privado:A.privado,secreto:ue,tecla:ze,dentro:A.dentro,esperan:x,cuando:()=>A.privado()?0:Math.max(0,...A.dentro().filter(H=>H.aire).map(H=>H.habla||0)),acompanan:()=>!A.privado()&&A.dentro().
some(H=>H.aire&&Date.now()-H.habla<6e3),nombres:()=>Mo(A.dentro().filter(H=>H.aire).map(H=>H.nombre)),abierta:()=>!a("invita").hidden||!a("uno").hidden,abrir:w,juntos:A,_:()=>Object.assign(A._(),{invitacion:!!A.invitacion(),
esperan:x().length})}}var Co={hechos:4e3,oyentes:2e3,minutos:720},Tr=7*864e5;function Ks(){let e={programas:new Map,hechos:new Map},a=null,s=()=>a||(a=new Promise((d,j)=>{let S=indexedDB.open("af-diario",1);S.onerror=()=>j(S.error),S.onupgradeneeded=
()=>{["programas","hechos"].forEach(u=>S.result.createObjectStore(u,{keyPath:"clave"}))},S.onsuccess=()=>{let u=S.result;u.onclose=()=>{a=null},u.onversionchange=()=>{u.close(),a=null},d(u)}}).catch(d=>{throw a=null,d})),
T=async(d,j,S)=>{let u=await s();return new Promise((b,f)=>{let c=u.transaction([d],j),h=S(c.objectStore(d));c.oncomplete=()=>b(h&&h.result),c.onabort=c.onerror=()=>f(c.error)})};return{pon:(d,j)=>T(d,"readwrite",S=>S.put(
j)).catch(()=>{e[d].set(j.clave,j)}),quita:(d,j)=>(e[d].delete(j),T(d,"readwrite",S=>S.delete(j)).catch(()=>{})),todos:async d=>{let j=[];try{j=await T(d,"readonly",S=>S.getAll())}catch{}return j.concat([...e[d].values()])}}}
var Mr=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),ft=e=>String(e||"").slice(0,160);function Cr(e){let a=Ks(),s=null,T=null,d=0,j=0,S=0,u=0,b="",f=!1,c=null,h=()=>Date.
now()-s.empezo;function I(w,L){!s||s.hechos.length>=Co.hechos||s.hechos.push(L?[h(),w,L]:[h(),w])}let F=w=>({clave:w.clave,tipo:w.tipo,titulo:w.titulo,habla:w.habla,empezo:w.empezo,termino:w.termino,hechos:w.hechos,oyentes:w.
oyentes,minutos:Array.from(w.minutos,L=>(L||[0,0,0]).map(x=>Math.min(60,Math.round(x)))),aparato:w.aparato,grabacion:w.grabacion}),A=()=>{s&&(j=Date.now(),s.late=j,a.pon("programas",s))};async function q(w){S=Date.now();
try{return await e.correo("programa",F(w)),w.enviado=w.termino?w.termino:0,w.falla=0,!0}catch(L){return L&&L.motivo==="no"&&(w.falla=(w.falla||0)+1),!1}}function M(w,L){s={clave:Mr(),tipo:L,titulo:ft(w.titulo),habla:ft(w.
habla),empezo:w.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},T={mic:!0,cancion:"",fondo:"",efecto:"",titulo:s.titulo+"|"+
s.habla,caida:0,fuera:0,pausa:!1},b="",d=Date.now(),u=S=0,I("sale"),e.empieza(),A()}function le(){let w=s;if(e.cuentas(),te(Object.assign(e.mira(),{cancion:null,fondo:null,fase:w.tipo==="vivo"?"aire":"graba",pausa:!1})),
I("termina",b?{porque:ft(b)}:null),w.termino=Date.now(),s=null,w.late=w.termino,w.termino-w.empezo<3e3){a.quita("programas",w.clave);return}a.pon("programas",w),c={clave:w.clave,ida:q(w).then(L=>(a.pon("programas",w),L))}}
function te(w){let L=T,x=Date.now(),_=w.flujo&&!w.mudo;_!==L.mic&&(L.mic=_,I("mic",{si:_}));let ue=w.cancion,de=ue?(ue.id||"")+"|"+ue.t:"";if(de!==L.cancion&&(L.cancion&&!de&&I("cancion-fin"),L.cancion=de,ue)){let De={t:ft(
ue.t)};ue.a&&(De.a=ft(ue.a)),ue.id&&!ue.f&&(De.id=String(ue.id).slice(0,40)),ue.s&&(De.s=Math.round(ue.s)),I("cancion",De)}let Se=w.fondo?w.fondo.n:"";Se!==L.fondo&&(L.fondo=Se,Se?I("fondo",{t:ft(Se)}):I("fondo-fin")),w.
efecto!==L.efecto&&(L.efecto=w.efecto,I("voz",w.efecto?{t:ft(w.efecto)}:{}));let Be=ft(w.titulo)+"|"+ft(w.habla);if(Be!==L.titulo&&(L.titulo=Be,s.titulo=ft(w.titulo),s.habla=ft(w.habla),I("titulo",{t:s.titulo,h:s.habla})),
w.fase==="volviendo"&&!L.caida)L.caida=x,L.cedio=w.cedida,I(w.cedida?"cede":"corte");else if(w.fase==="aire"&&L.caida){let De=Math.round((x-L.caida)/1e3);L.caida=0,L.cedio?I("retoma"):I("vuelve",{s:De})}w.fuera&&!L.fuera?
(L.fuera=x,I("fuera")):!w.fuera&&L.fuera&&(I("dentro",{s:Math.round((x-L.fuera)/1e3)}),L.fuera=0),w.pausa!==L.pausa&&(L.pausa=w.pausa,I(w.pausa?"pausa":"sigue"))}function U(){let w=Date.now(),L=e.mira(),x=L.fase==="aire"||
L.fase==="volviendo";if(!s)if(L.fase==="aire"||L.fase==="graba")M(L,L.fase==="graba"?"grabado":"vivo");else return;if(s.tipo==="vivo"?!x:L.fase!=="graba"){le();return}te(L);let _=Math.min(3e3,w-d)/1e3,ue=Math.floor(h()/6e4);
if(d=w,ue>=0&&ue<Co.minutos&&!L.pausa&&L.fase!=="volviendo"){let Se=s.minutos[ue]||(s.minutos[ue]=[0,0,0]);L.habla1&&(Se[0]+=_),L.suena&&(Se[1]+=_),L.ellos&&(Se[2]+=_)}let de=s.oyentes[s.oyentes.length-1];s.tipo==="vivo"&&
L.oyentes!=null&&w-u>(de&&de[1]!==L.oyentes?3e3:3e4)&&s.oyentes.length<Co.oyentes&&(u=w,s.oyentes.push([h(),L.oyentes])),w-j>5e3&&A(),w-S>(S?6e4:4e3)&&h()>4e3&&q(s)}let X=0;function re(w,L,x){a.pon("hechos",{clave:Mr(),cuando:Date.
now(),que:w,texto:ft(L),datos:x||{}}),clearTimeout(X),X=setTimeout(W,2500)}async function W(){if(!f){f=!0;try{let w=await a.todos("hechos");for(let L=0;L<w.length;L+=100){let x=w.slice(L,L+100);try{await e.correo("hechos",
{hechos:x})}catch(_){if(!_||_.motivo!=="no"||Date.now()-x[0].cuando<Tr)break}for(let _ of x)await a.quita("hechos",_.clave)}for(let L of await a.todos("programas")){if(s&&L.clave===s.clave)continue;if(!L.termino){if(Date.
now()-L.late<12e4)continue;if(L.termino=L.late,L.hechos.push([L.termino-L.empezo,"termina",{porque:"Se cerró la página"}]),L.termino-L.empezo<3e3){await a.quita("programas",L.clave);continue}await a.pon("programas",L)}
if(L.enviado){Date.now()-L.termino>Tr&&await a.quita("programas",L.clave);continue}if(L.falla>4)continue;let x=await q(L);if(await a.pon("programas",L),!x)break}}finally{f=!1}}}return setTimeout(W,15e3),setInterval(W,5*6e4),
window.addEventListener("online",()=>setTimeout(W,4e3)),window.addEventListener("pagehide",A),{tic:U,anota:I,hizo:re,async reporte(){U();let w=c;return w&&await Promise.race([w.ida,new Promise(L=>setTimeout(L,7e3))])?w.clave:
""},porque:w=>{b=w},clave:()=>s?s.clave:"",async guardada({creada:w,id:L,s:x}){let _=(await a.todos("programas")).filter(ue=>ue.tipo==="grabado"&&Math.abs(ue.empezo-w)<2e4).sort((ue,de)=>Math.abs(ue.empezo-w)-Math.abs(de.
empezo-w))[0];_&&(_.grabacion={id:L,s:Math.round(x)},await q(_),await a.pon("programas",_))},_:()=>({programa:s&&F(s),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:W})}}var el="11_Musica_subida",kr="10_Programas/",al=15,tl=["lun","mar","mié","jue","vie","sáb","dom"],nl=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,ko=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=\
"2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,Pn={salta:ko('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'),sube:ko('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'),ve:ko(
'<path d="M9 5l7 7-7 7"/>')},jr=e=>`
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
        <div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-salta">${Pn.salta}Saltar esta</button><button type="button" class="cb-fuerte" id="cb-emi-pon">${e.lupa}Poner otra</button></div>
      </div>
      <div class="cb-tarjeta cb-emi-viene"><h2>Lo que viene</h2><ul id="cb-emi-cola"></ul><button type="button" class="cb-enlace" id="cb-emi-ya">Ver lo que ya sonó</button></div>
      </div><div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-pro"><h2>Programación</h2><div class="cb-fichas" id="cb-emi-dias" role="group" aria-label="Qué día"></div><ul id="cb-emi-prog"></ul><p class="cb-nota" id="cb-emi-resto"></p></div>
      <div class="cb-emi-sub"><div class="cb-tarjeta cb-emi-alm"><h2>Almacén de música<span id="cb-emi-cu" hidden></span></h2><p class="cb-nota">Lo que la radio tiene guardado para sonar. Lo que añadas se queda en ella.<\
/p>
        <div class="cb-dos"><button type="button" class="cb-fuerte" id="cb-emi-sube">${Pn.sube}Añadir música</button><button type="button" class="cb-suave" id="cb-emi-guar">Ver o eliminar</button></div></div>
      <div class="cb-tarjeta cb-emi-lis"><h2>Tus listas de música</h2><ul id="cb-emi-l"></ul><div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-nueva">${e.mas}Crear una lista</button></div>
        <button type="button" class="cb-enlace" id="cb-emi-reinicia">¿La radio no suena?</button></div></div>
      </div>
      <input type="file" id="cb-emi-file" accept="audio/*,.mp3,.m4a,.ogg,.opus,.flac,.wav" multiple hidden>
    </section>`,qr=e=>`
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
  </div></div>`,Yt=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),jo=e=>new Promise(a=>setTimeout(a,e)),nt=e=>e===1?"1 canción":e+" canciones",ol=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let s=Math.floor(Math.random()*(a+1));[e[a],e[s]]=[e[s],e[a]]}return e};function Lr(e){let{$:a,I:s,hoja:T,cerrarHoja:d,tapar:j,atras:S,pide:u,limpiarTitulo:b}=e,f=(n,l)=>{n.textContent!==l&&(n.textContent=l)},c=(n,l,g)=>{
let P=document.createElement(n);return l&&(P.className=l),g!=null&&(P.textContent=g),n==="button"&&(P.type="button"),P},h=(n,l,g)=>{let P=c("button",g||"cb-suave",n);return P.onclick=l,P},I="nada",F=[],A=[],q=null,M=!1,le=0,
te=null,U=0,X=0,re=!1,W=n=>{let l=b(n&&(n.title||n.text)||""),g=b(n&&n.artist||"");return{t:l||g||"Sin nombre",a:l?g:""}},w=n=>Object.assign(W(n.song),{id:(/queue\/(\d+)/.exec(n.links&&n.links.self||"")||[])[1],va:!!n.sent_to_autodj,
s:Number(n.duration)||0,en:Number(n.played_at)||0,de:n.playlist||"",pedida:!!n.is_request}),L=n=>String(n.description||"").startsWith(Dt),x=()=>A.filter(n=>!L(n)&&n.source!=="remote_url");async function _(n){if(I==="carg\
ando")return;let l=I;I!=="lista"&&(I="cargando",pa());try{let[g,P,G]=await Promise.all([u("queue"),n||!A.length?u("playlists"):null,u("status").catch(()=>null)]);F=tt(g).map(w),P&&(A=tt(P)),M=!!G&&G.backendRunning===!1,I=
"lista",X=Date.now()}catch(g){I=g.cerrada?"cerrada":l==="lista"?"lista":"error"}pa()}async function ue(n){return q&&!n||(q=tt(await u("files")).filter(l=>l.id&&l.path).map(l=>{let g=W(l);return{id:l.id,path:l.path,t:g.t,
a:g.a,s:Number(l.length)||0,en:Number(l.uploaded_at||l.mtime)||0,l:(l.playlists||[]).map(P=>P.id),deCarpeta:(l.playlists||[]).filter(P=>P.folder).map(P=>P.id),q:Yt([l.title,l.artist,l.album].join(" "))}}).sort((l,g)=>l.t.
localeCompare(g.t,"es"))),q}let de=(n,l)=>(Ne()&&!m?ia:m?r:De)(n,l);async function Se(n){if(re)return!1;re=!0;let l=!1;pa();try{let g=await n();l=!0,g&&de(g)}catch(g){g.cerrada?(e.entrar(),de("Entra al panel de la radio \
y vuelve a intentar.",!0)):de(g.mia?g.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return re=!1,await _(!0),setTimeout(()=>{ct()||_()},9e3),l}let Be=n=>Object.
assign(new Error(n),{mia:!0});function De(n,l){if(window.innerWidth<900||!e.seVe()){e.contarle(n,!l);return}te={t:n,mal:l},clearTimeout(U),U=setTimeout(()=>{te=null,pa()},12e3),pa()}let We=async n=>{let l=await u("files/\
batch",{method:"PUT",json:n});if(l&&l.success===!1)throw new Error((l.errors||[]).join(" "));return l},pe=()=>{let n=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":n&&n.live&&n.live.is_live?n.live.streamer_name||
"otra persona":""},se=()=>{let n=e.np();return n&&n.now_playing?Object.assign(W(n.now_playing.song),{de:n.now_playing.playlist||"",en:n.now_playing.played_at||0,s:n.now_playing.duration||0}):null},ke=()=>{let n=F.find(g=>g.
va),l=se();return n?"«"+n.t+"»":l&&!pe()?"«"+l.t+"»":""};function J(n){return Se(async()=>{let l=pe();return await We({do:"queue",files:[n.path]}),e.hizo("cola","Puso «"+n.t+"» para que siguiera en la radio",{t:n.t}),
l==="yo"?"«"+n.t+"» suena cuando termines tu programa.":l?"«"+n.t+"» suena cuando termine el programa en vivo.":"«"+n.t+"» suena después de "+(ke()||"la que está sonando")+"."})}function we(n){let l=se();T("¿Pone\
rla ya?","<p></p>",[["No",d,"",!0],["Sí, ponerla ya",()=>{d(),Se(async()=>(await We({do:"immediate",files:[n.path]}),e.hizo("puso","Puso «"+n.t+"» en la radio al momento",{t:n.t}),"«"+n.t+"» entra en unos segundos."))},
"fuerte"]]),a("hoja-c").firstChild.textContent=(l?"Se corta «"+l.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+n.t+"»."}function Oe(){let n=se();T("¿Saltar esta canción?",
"<p></p>",[["Dejarla",d,"",!0],["Sí, saltarla",()=>{d(),Se(async()=>(await u("backend/skip",{method:"POST"}),e.hizo("salto",n?"Saltó «"+n.t+"»":"Saltó la canción que sonaba",n?{t:n.t}:{}),"Listo: en unos segundos e\
mpieza la que sigue."))},"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(n?" «"+n.t+"»":"")+" para todos los oyentes y empieza "+(F[0]?"«"+F[0].t+"».":"la que sigue.")}let Ke=n=>Se(async()=>(await u("queue\
/"+n.id,{method:"DELETE"}),e.hizo("quito","Quitó «"+n.t+"» de lo que venía en la radio",{t:n.t}),"«"+n.t+"» ya no viene.")),aa=(n,l)=>Se(async()=>{let g=(await ue()).filter(qe=>qe.l.includes(n.id));if(!g.length)throw Be(
"Esa lista todavía no tiene canciones.");let P=n.order==="sequential"?g.slice().sort((qe,Fe)=>qe.path.localeCompare(Fe.path)):ol(g),G=[],ne=0;if(n.order==="sequential"){let qe=tt(await u("playlist/"+n.id+"/queue").catch(
()=>[])).map(Fe=>g.find(Ze=>Ze.id===(Fe.id||Fe.media&&Fe.media.id))).filter(Boolean);qe.length&&(P=qe)}for(let qe of P){if(G.length>=al||ne>=l*60)break;G.length&&ne+qe.s>l*60+420||(G.push(qe),ne+=qe.s)}await We({do:"queu\
e",files:G.map(qe=>qe.path).reverse()}),e.hizo("cola","Puso «"+n.name+"» por "+zt(ne)+" en la radio",{lista:n.name,n:G.length});let Le=pe();return"«"+n.name+"» suena "+zt(ne)+" ("+nt(G.length)+"), "+(Le?"cuando termi\
ne el programa en vivo.":"después de "+(ke()||"la que está sonando")+".")}),ea=n=>Qt(n%100===59?(n+41)%2400:n),Xe=n=>Gt(Math.floor(n/60)%24,n%60),me=n=>{let l=(n.days||[]).map(Number).sort(),g=l.join("");return(!l.length||
l.length===7?"todos los días":g==="12345"?"de lunes a viernes":g==="67"?"sábados y domingos":Xa(l.map(P=>(l.length>2?tl:mt)[P-1])))+", "+Qt(n.start_time)+" a "+ea(n.end_time)},fe=n=>{let l=n.schedule_items||[],g={once_per_x_songs:"\
cada "+nt(n.play_per_songs||0),once_per_x_minutes:"cada "+n.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[n.type];return[g,l.length?me(l[0])+(l.length>1?" y "+(l.length-1)+" más":""):g?"":"todo el día"].
filter(Boolean).join(" · ")};function ze(n,l){let g=n.filter(Le=>Le.is_enabled&&!Le.is_jingle&&Number(Le.num_songs)&&/^(default|once_per_hour)$/.test(Le.type||"default")),P=[];if(g.some(Le=>(Le.type||"default")==="defau\
lt"&&!(Le.schedule_items||[]).length))return[];g.forEach(Le=>(Le.schedule_items||[]).forEach(qe=>{let Fe=Mt(qe.start_time),Ze=Mt(qe.end_time);jt(qe,l)&&P.push(Ze>Fe?[Fe,Ze+1]:[Fe,1440]),Ze<=Fe&&jt(qe,l-1)&&P.push([0,Ze+1])}));
let G=[],ne=0;return P.sort((Le,qe)=>Le[0]-qe[0]).forEach(([Le,qe])=>{Le-ne>3&&G.push([ne,Le]),ne=Math.max(ne,qe)}),1440-ne>3&&G.push([ne,1440]),G}let H=n=>n.some(([l,g])=>g-l>1435)?"en todo el día":Xa(n.slice(0,4).map(
([l,g])=>"de "+Xe(l)+" a "+Xe(g)));function ve(n,l,g){let P=kt(Ja(e.zona()).d),G=A.filter(Le=>Le!==n||l).map(Le=>Le===n?{...n,...l}:Le),ne=[];for(let Le=0;Le<8&&!ne.length;Le++){let qe=ze(A,P+Le);ne=ze(G,P+Le).filter(([Fe,
Ze])=>!qe.some(([ua,Ie])=>ua<=Fe&&Ie>=Ze))}return ne.length?new Promise(Le=>{T("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{d(),Le(g())}],["Dejarla como está",()=>{d(),Le(!1)},"fuerte"]]),a("hoja\
-c").firstChild.textContent=lt("Con ese cambio no suena nada "+H(ne))}):g()}let Re=(n,l)=>{let g=()=>Se(async()=>(await u("playlist/"+n.id,{method:"PUT",json:{is_enabled:l}}),e.hizo("lista",(l?"Encendió":"Apagó")+" la \
lista «"+n.name+"»",{lista:n.name,si:l}),l?"«"+n.name+"» ya entra en la radio.":"«"+n.name+"» ya no suena."));if(l&&!Number(n.num_songs)){de("Primero agrégale canciones.",!0);return}l?g():ve(n,{is_enabled:!1},g)},
$=n=>{let l=c("button","cb-emi-sw");return l.setAttribute("role","switch"),l.setAttribute("aria-checked",String(!!n.is_enabled)),l.setAttribute("aria-label","«"+n.name+"» encendida"),l.append(c("i")),l.disabled=re,l.onclick=
()=>Re(n,!n.is_enabled),l},ye=0,be=null,xe=60,Ne=()=>!a("el").hidden,na=()=>A.find(n=>n.id===ye),Ye=null;a("el-des").onclick=()=>{let n=Ye;n&&Se(async()=>(await C(n.l,[n.x],!0),e.hizo("agrego","Devolvió «"+n.x.t+"» a l\
a lista «"+n.l.name+"»",{t:n.x.t,lista:n.l.name}),"«"+n.x.t+"» está otra vez en esta lista."))};function ia(n,l){let g=a("el-dice");f(g,n),g.dataset.tono=l?"mal":"bien",Ye=null,a("el-des").hidden=!0}function Ee(n){ye=
n,be=null,xe=60,ia(""),a("el").hidden=!1,j(!0),S.abrir(i),a("el-c").scrollTop=0,Q(),a("el-x").focus({preventScroll:!0}),ue().then(Q,()=>{})}function i(){a("el").hidden||(a("el").hidden=!0,ye=0,Ye=null,a("el-des").hidden=
!0,N(),j(!1),S.cerrar(i),pa())}let R=(n,l,g)=>ve(n,{schedule_items:l},()=>Se(async()=>{let P={schedule_items:l.map(ne=>({...ne,start_date:ne.start_date||null,end_date:ne.end_date||null,days:(ne.days||[]).map(Number)}))};
if(l.length||(P.backend_options=(n.backend_options||[]).filter(ne=>ne!=="interrupt")),await u("playlist/"+n.id,{method:"PUT",json:P}),((await u("playlist/"+n.id)).schedule_items||[]).length!==l.length)throw Be("La radio \
no guardó las horas. Intenta otra vez.");return e.hizo("horario","Cambió las horas de «"+n.name+"»: "+(l.length?Xa(l.map(me)):"todo el día"),{lista:n.name}),g}));async function C(n,l,g){let P=new Map;l.filter(G=>!G.
deCarpeta.includes(n.id)).forEach(G=>{let ne=G.l.filter(qe=>qe!==n.id&&!G.deCarpeta.includes(qe)).concat(g?[n.id]:[]),Le=ne.sort().join();P.has(Le)||P.set(Le,{q:ne,f:[]}),P.get(Le).f.push(G)});for(let{q:G,f:ne}of P.values())
await We({do:"playlist",files:ne.map(Le=>Le.path),playlists:G}),ne.forEach(Le=>{Le.l=G.concat(Le.deCarpeta.filter(qe=>!G.includes(qe)))})}function Q(){let n=na();if(!n||a("el").hidden){!n&&Ne()&&i();return}let l=a("el-c"),
g=l.scrollTop,P=n.schedule_items||[];f(a("el-t"),n.name),l.textContent="";let G=c("p","cb-el-a");G.append(c("span","",n.is_enabled?"Encendida: entra en la radio":"Apagada: no suena"),$(n)),l.append(G);let ne=c("div","cb-\
el-s");ne.append(c("h3","","Ponerla ahora por un rato"));let Le=c("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([ge,Ve])=>{let sa=h(Ve,()=>aa(n,ge));sa.disabled=re||!Number(n.num_songs),Le.append(sa)}),ne.
append(Le),n.is_jingle||l.append(ne);let qe=c("div","cb-el-s");if(qe.append(c("h3","","Cuándo suena")),n.type!=="default")qe.append(c("p","cb-nota",lt("Suena "+fe(n))));else{let ge=c("div","cb-tres cb-dos-t");if([["Todo\
 el día",()=>{P.length?T("¿Que suene todo el día?","<p>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",d],["Sí",()=>{d(),be=null,R(n,[],"Ahora suena todo el día.")},"fuerte"]]):(be=null,Q())},!P.
length&&!be],["A ciertas horas",()=>{P.length||(be=be||Ce(),Q())},!!P.length||!!be]].forEach(([Ve,sa,La])=>{let Na=h(Ve,sa,"");Na.setAttribute("aria-pressed",String(La)),ge.append(Na)}),qe.append(ge),P.length){let Ve=c("\
ul","cb-el-h");P.forEach((sa,La)=>{let Na=c("li"),it=c("button","cb-redondo");it.innerHTML=s.quitar,it.setAttribute("aria-label","Quitar "+me(sa)),it.disabled=re,it.onclick=()=>{P.length===1?T("Es su única hora","<p>Si \
la quitas, la lista suena todo el día. También puedes apagarla.</p>",[["Dejarla",d],["Que suene todo el día",()=>{d(),R(n,[],"Ahora suena todo el día.")}]]):R(n,P.filter((pt,_t)=>_t!==La),"Listo: ya no suena a esa ho\
ra.")};let et=me(sa);Na.append(c("span","",et.charAt(0).toUpperCase()+et.slice(1)),it),Ve.append(Na)}),qe.append(Ve)}be?qe.append(He(n,P)):P.length&&qe.append(h("Agregar otras horas",()=>{be=Ce(),Q()}))}l.append(qe);let Fe=q?
q.filter(ge=>ge.l.includes(n.id)):null,Ze=c("div","cb-el-s");Ze.append(c("h3","","Canciones"+(Fe?" ("+Fe.length+")":"")));let ua=c("div","cb-dos"),Ie=h("",()=>y(n)),Ae=h("",()=>je(n.id));Ie.innerHTML=s.mas+"Agregar",Ae.innerHTML=
Pn.sube+"Subir de mi equipo",ua.append(Ie,Ae),Ze.append(ua);let Ge=c("ul","cb-el-m");Fe?Fe.length?Fe.slice(0,xe).forEach(ge=>{let Ve=c("button","cb-redondo");Ve.innerHTML=s.quitar,Ve.setAttribute("aria-label","Quitar «"+
ge.t+"» de la lista"),Ve.disabled=re||ge.deCarpeta.includes(n.id),Ve.onclick=()=>Se(async()=>(await C(n,[ge],!1),e.hizo("quito","Quitó «"+ge.t+"» de la lista «"+n.name+"»",{t:ge.t,lista:n.name}),"«"+ge.t+"» ya no \
está en esta lista. Sigue guardada en la radio.")).then(sa=>{sa&&ye===n.id&&(Ye={l:n,x:ge},a("el-des").hidden=!1)}),Ge.append(B(ge,Ve))}):Ge.append(c("li","cb-vacio","Todavía no tiene canciones.")):Ge.append(c("li","cb\
-vacio","Trayendo sus canciones…")),Ze.append(Ge),Fe&&Fe.length>xe&&Ze.append(h("Ver más",()=>{xe+=100,Q()})),l.append(Ze);let da=c("p","cb-el-f"),ga=h("Cambiar el nombre",()=>oa(n),"cb-enlace"),ce=h("Borrar la lista",
()=>t(n),"cb-enlace");da.append(ga,ce),l.append(da),l.scrollTop=g}let Ce=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});function He(n,l){let g=c("div","cb-el-n"),P=c("div","cb-dias");P.setAttribute("role","group"),P.setAttribute(
"aria-label","Qué días"),mt.forEach((Ae,Ge)=>{let da=h(Ae.slice(0,2).replace(/^./,ga=>ga.toUpperCase()),()=>{be.d=be.d.includes(Ge+1)?be.d.filter(ga=>ga!==Ge+1):be.d.concat([Ge+1]),da.setAttribute("aria-pressed",String(
be.d.includes(Ge+1))),Ie()},"");da.setAttribute("aria-pressed",String(be.d.includes(Ge+1))),da.setAttribute("aria-label",Ae),P.append(da)});let G=c("div","cb-dos"),ne=(Ae,Ge)=>{let da=c("label","",Ae),ga=c("input");return ga.
type="time",ga.value=be[Ge],ga.oninput=ga.onchange=()=>{be[Ge]=ga.value,Ie()},da.append(ga),da};G.append(ne("Empieza","de"),ne("Termina","a"));let Le=Ae=>{let[Ge,da]=String(Ae||"").split(":").map(Number);return isNaN(Ge)||
isNaN(da)?null:Ge*100+da},qe=()=>({start_time:Le(be.de),end_time:Le(be.a),start_date:null,end_date:null,days:be.d.length===7?[]:be.d.slice().sort()}),Fe=c("p","cb-frase"),Ze=c("div","cb-dos"),ua=h("Guardar",()=>{let Ae=qe();
R(n,l.concat([Ae]),lt("Listo: suena "+me(Ae))).then(Ge=>{Ge&&(be=null,Q())})},"cb-fuerte"),Ie=()=>{let Ae=qe(),Ge=be.d.length?Ae.start_time==null||Ae.end_time==null?"Elige las dos horas.":Ae.start_time===Ae.end_time?"Emp\
ieza y termina a la misma hora.":"":"Elige al menos un día.";f(Fe,Ge||lt("Suena "+me(Ae)+(Ae.end_time<Ae.start_time?" del día siguiente":""))+" Si a esa hora ya suena otra, se turnan."),Fe.dataset.tono=Ge?"ojo":"",ua.disabled=
re||!!Ge};return Ze.append(h("Cancelar",()=>{be=null,Q()}),ua),g.append(P,G,Fe,Ze),Ie(),g}function $e(n,l,g){T(n,'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',[["Cancelar",d],
["Guardar",()=>{let G=a("nuevo").value.trim();G&&(d(),g(G))},"fuerte"]]);let P=a("nuevo");P.value=l,P.focus({preventScroll:!0})}let oa=n=>$e("Cambiar el nombre",n.name,l=>Se(async()=>(await u("playlist/"+n.id,{method:"PU\
T",json:{name:l}}),e.hizo("lista","La lista «"+n.name+"» ahora se llama «"+l+"»",{lista:l}),"Ahora se llama «"+l+"»."))),ra=()=>$e("Crear una lista","",n=>Se(async()=>{let l=await u("playlists",{method:"POST",json:{
name:n,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!0,backend_options:[],schedule_items:[]}});e.hizo("l\
ista","Creó la lista «"+n+"»",{lista:n}),await _(!0);let g=A.find(P=>l&&P.id===l.id)||A.filter(P=>P.name===n).pop();return g&&Ee(g.id),"«"+n+"» está creada y apagada. Agrégale canciones y enciéndela."})),t=n=>{T(
"¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, borrarla",()=>{d(),ve(n,null,()=>Se(async()=>(await u("playlist/"+n.id,{method:"DELETE"}),e.hizo(
"borro","Borró la lista «"+n.name+"»",{lista:n.name}),q=null,i(),"La lista «"+n.name+"» se borró.")))}],["No borrarla",d,"fuerte"]]),a("hoja-c").firstChild.textContent="Se borra «"+n.name+"»"+(Number(n.num_songs)?
", con "+nt(Number(n.num_songs)):"")+" y sus horas."},m=!1,O=0,Y="",ee=0,ie=new Set,p=80,k=!1,V=!1;function r(n,l){let g=a("eb-dice");f(g,n),g.dataset.tono=l?"mal":"bien"}function y(n,l,g){m=!0,k=!!l,V=!!g,O=n?n.id:0,Y="",
ee=0,ie.clear(),p=80,a("eb-q").value="",f(a("eb-t"),n?"Agregar a «"+n.name+"»":k?"Almacén de música":"Poner otra"),r(""),a("eb").hidden=!1,j(!0),S.abrir(D),K(),a("eb-l").scrollTop=0,(e.movil?a("eb-x"):a("eb-q")).focus(
{preventScroll:!0}),ue(!n).then(K,P=>{P.cerrada?(D(),e.entrar()):r("No se pudieron traer las canciones. Revisa el internet.",!0)})}function D(){a("eb").hidden||(a("eb").hidden=!0,m=!1,N(),j(!1),S.cerrar(D))}function B(n,...l){
let g=c("li"),P=c("button","cb-redondo cb-oir"),G=Z(n),ne=c("span","cb-emi-c");return P.innerHTML=G?s.pausa:s.play,G&&P.classList.add("on"),P.setAttribute("aria-label",(G?"Parar «":"Oír solo tú «")+n.t+"»"),P.onclick=
()=>ae(n),ne.append(c("b","",n.t),c("small","",[n.a,Ht(n.s)].filter(Boolean).join(" · "))),g.append(P,ne,...l),g}function K(){if(!m)return;let n=a("eb-l"),l=a("eb-g"),g=n.scrollTop;if(l.textContent=n.textContent="",!q){
n.append(c("li","cb-vacio","Trayendo las canciones de la radio…"));return}let P=A.find(Ae=>Ae.id===O),G=k?q.filter(Ae=>!Ae.path.startsWith(kr)):q,ne=Ae=>G.filter(Ge=>Ge.l.includes(Ae)).length;[["","Todas",G.length]].concat(
k?[["nuevas","Últimas",Math.min(40,G.length)],["sueltas","Sin lista",G.filter(Ae=>!Ae.l.length).length]].filter(Ae=>Ae[2]):[]).concat(x().filter(Ae=>Ae.id!==O).map(Ae=>[Ae.id,Ae.name,ne(Ae.id)]).filter(Ae=>Ae[2])).forEach(
([Ae,Ge,da])=>{let ga=h(Ge+" "+da,()=>{Y=Ae,p=80,n.scrollTop=0,K()},"");ga.setAttribute("aria-pressed",String(Y===Ae)),l.append(ga)});let Le=Yt(a("eb-q").value).split(/\s+/).filter(Boolean),qe=Y==="nuevas"?G.slice().sort(
(Ae,Ge)=>Ge.en-Ae.en||Ge.id-Ae.id).slice(0,40):G,Fe=qe.filter(Ae=>(!Y||Y==="nuevas"||(Y==="sueltas"?!Ae.l.length:Ae.l.includes(Y)))&&Le.every(Ge=>Ae.q.includes(Ge)));if(Fe.slice(0,p).forEach(Ae=>{if(V){let ge=ie.has(Ae.id),
Ve=c("button","cb-redondo cb-emi-mar cb-emi-fuera");Ve.innerHTML=ge?s.bote:"",Ve.setAttribute("aria-pressed",String(ge)),Ve.setAttribute("aria-label",(ge?"No eliminar":"Elegir")+" «"+Ae.t+"»"),Ve.onclick=()=>{ge?ie.delete(
Ae.id):ie.add(Ae.id),K()},n.append(B(Ae,Ve));return}if(P){let ge=Ae.l.includes(P.id),Ve=ie.has(Ae.id),sa=c("button","cb-redondo cb-emi-mar");sa.innerHTML=ge||Ve?s.bien:s.mas,sa.disabled=ge,sa.setAttribute("aria-pressed",
String(ge||Ve)),sa.setAttribute("aria-label",ge?"Ya está en la lista":(Ve?"Quitar":"Agregar")+" «"+Ae.t+"»"),sa.onclick=()=>{Ve?ie.delete(Ae.id):ie.add(Ae.id),K()},n.append(B(Ae,sa));return}let Ge=ee===Ae.id,da=B(Ae),
ga=da.children[1],ce=h("",()=>{ee=Ge?0:Ae.id,K()},"cb-emi-c");if(ce.append(...ga.childNodes),ce.setAttribute("aria-expanded",String(Ge)),ga.replaceWith(ce),n.append(da),Ge){let ge=c("div","cb-emi-o"),Ve=h("Que siga",()=>J(
Ae),"cb-fuerte"),sa=h("Ponerla ya",()=>we(Ae));if(Ve.disabled=sa.disabled=re,ge.append(Ve),pe()||ge.append(sa),da.append(ge),da.dataset.elegida="true",k){let La=c("div","cb-emi-mas"),Na=h("Cambiar el nombre",()=>Pa(Ae)),
it=Ba(Ae,"Descargar","cb-suave"),et=h("",()=>Ua([Ae]),"cb-suave cb-emi-borra");et.innerHTML=s.bote+"Eliminar de la radio",Na.disabled=et.disabled=re,La.append(Na,it,et),da.append(La)}}}),Fe.length>p){let Ae=c("li");Ae.append(
h("Ver más",()=>{p+=100,K()})),n.append(Ae)}Fe.length||n.append(c("li","cb-vacio","No hay ninguna con ese nombre.")),n.scrollTop=g;let Ze=ie.size,ua=a("eb-ok"),Ie=a("eb-var");f(ua,P&&Ze?"Agregar "+Ze:V&&Ze?"Eliminar "+Ze:
"Listo"),ua.classList.toggle("cb-peligro",V&&Ze>0),Ie.hidden=!k,Ie.setAttribute("aria-pressed",String(V)),f(Ie,V?"Dejar de elegir":"Elegir varias"),V?r(Ze?"":"Marca las que quieras eliminar."):k?a("eb-dice").textContent||
r("Toca una para ver qué puedes hacer."):P?r(Ze?"":"Toca el + de las que quieras."):a("eb-dice").textContent||r("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{p=80,a("eb-l").scrollTop=0,K()},a("eb-x").onclick=
D,a("eb-var").onclick=()=>{V=!V,ie.clear(),ee=0,r(""),K()},a("eb-ok").onclick=()=>{if(V&&ie.size){Ua([...ie].map(g=>q.find(P=>P.id===g)).filter(Boolean));return}let n=A.find(g=>g.id===O),l=[...ie].map(g=>q.find(P=>P.id===
g)).filter(Boolean);D(),n&&l.length&&Se(async()=>(await C(n,l,!0),e.hizo("lista","Agregó "+nt(l.length)+" a la lista «"+n.name+"»",{lista:n.name,n:l.length}),l.length===1?"«"+l[0].t+"» ya está en la lista.":"Se agr\
egaron "+nt(l.length)+"."))};let Z=n=>e.oir().es("c"+n.id)&&e.oir().suena();function N(){let n=e.oir(),l=n.va();l&&l.k[0]==="c"&&n.parar()}function ae(n){let l=e.oir();if(Z(n)){l.parar();return}l.tocar({k:"c"+n.id,t:n.t,
a:n.a,u:"/api/station/"+e.CFG.shortcode+"/file/"+n.id+"/play",s:n.s})}let oe=0;function Me(n,l){let g=new Map;return n&&l.filter(P=>P.l.includes(n.id)).forEach(P=>{let G=P.path.split("/").slice(0,-1).join("/");G&&g.set(G,
(g.get(G)||0)+1)}),[...g].sort((P,G)=>G[1]-P[1]).map(P=>P[0])[0]||el}function je(n){oe=n||0,a("emi-file").value="",a("emi-file").click()}let _e=n=>{y(null,!0,n),A.length||_(!0)};async function Te(n,l,g,P){if(!A.length){if(de(
"Mirando tus listas…"),await _(!0),e.faltar(""),I==="cerrada"){e.entrar();return}if(!A.length){de("No se pudo mirar la radio. Revisa el internet e intenta otra vez.",!0);return}}if(e.yo().fase!=="lista"&&!Je){T(e.yo().
fase==="graba"?"Estás grabando":"Estás al aire","<p>Subir música usa tu internet, y tu voz se puede cortar. Es mejor hacerlo cuando termines.</p>",[["Cuando termine",d,"",!0],["Subirla ahora",()=>{Je=!0,d(),Te(n,l,g,P)}]]);
return}Je=!1;let G=x().filter(qe=>!qe.is_jingle).sort((qe,Fe)=>Fe.is_enabled-qe.is_enabled);T(n,'<p></p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",d],[g,()=>{let qe=Number(a("aqui").value)||0;d(),P(
qe)},"fuerte"]]),a("hoja-c").firstChild.textContent=l;let ne=a("aqui");G.forEach(qe=>{let Fe=c("option","",qe.name+(qe.is_enabled?"":" (apagada)"));Fe.value=qe.id,ne.append(Fe)});let Le=c("option","","Ninguna por ahora");
Le.value=0,ne.append(Le)}let Je=!1,Qe=()=>Te("Añadir música a la radio","Queda guardada en la radio. Elige a qué lista va: así se sabe cuándo suena. Puedes añadir varias a la vez.","Elegir las canciones",je),fa=(n,l)=>Te(
n.length===1?"Guardarla en la radio":"Guardarlas en la radio","Queda"+(n.length===1?"":"n")+" en el almacén de la radio, para usarla"+(n.length===1?"":"s")+" cuando quieras y desde cualquier equipo. Elige a qué lista va"+
(n.length===1?"":"n")+".","Guardar",g=>Ra(n,g).then(l));a("emi-file").onchange=()=>{let n=[...a("emi-file").files];n.length&&Ra(n,oe)};let ya=0;async function Ra(n,l){let g=new Map,P=n.filter(ne=>(/^audio\//.test(ne.type)||
nl.test(ne.name))&&ne.size<314572800),G=A.find(ne=>ne.id===l);return P.length?(ya++,await Se(async()=>{let ne=Me(G,await ue()),Le=Object.assign([],{nombres:new Set}),qe=[];for(let[Ze,ua]of P.entries()){let Ie=P.length>1?
" ("+(Ze+1)+" de "+P.length+")":"",Ae=ua.name.lastIndexOf("."),Ge=ua.name.slice(0,Ae).normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",da=ua.name.slice(Ae).toLowerCase(),ga="Subiendo «"+Ge.slice(
0,60)+"»"+Ie,ce=$t(Ge)+da;for(let ge=2;q.some(Ve=>Ve.path===ne+"/"+ce)||Le.nombres.has(ce);ge++)ce=$t(Ge)+"-"+ge+da;Le.nombres.add(ce),de(ga+"…");try{await e.enviar(ua,ne,ce,(La,Na)=>de(Na||ga+"… "+Math.round(La*100)+
" %"));let ge=null;for(let La=0;La<6&&!ge;La++)La&&await jo(700*La),ge=await e.buscar(ne,ce);if(!ge)throw new Error("no aparece");let Ve=String(ge.media.title||""),sa=Ge.split(/\s+[-–]\s+/);(!Ve||$t(Ve.replace(/\.\w{2,5}$/,
""))===ce.slice(0,-da.length))&&await u("file/"+ge.media.id,{method:"PUT",json:sa.length>1?{title:sa.slice(1).join(" - "),artist:sa[0]}:{title:Ge}}).catch(()=>{}),Le.push(ge.media.id),g.set(ua,ge.media.id)}catch(ge){if(ge.
cerrada)throw ge;qe.push(ua.name)}}if(!Le.length)throw Be("No se pudo subir. Revisa el internet e intenta otra vez.");let Fe=(await ue(!0)).filter(Ze=>Le.includes(Ze.id));return g.forEach((Ze,ua)=>g.set(ua,Fe.find(Ie=>Ie.
id===Ze))),G&&await C(G,Fe,!0),e.mesa().refrescar(),e.hizo("subio","Subió "+nt(Le.length)+(G?" a la lista «"+G.name+"»":""),{n:Le.length,lista:G?G.name:""}),(Le.length===1?"«"+(Fe[0]?Fe[0].t:"La canción")+"» ya está\
 en la radio":"Ya están en la radio "+nt(Le.length))+(G?", en «"+G.name+"»."+(G.is_enabled?"":" Esa lista está apagada: enciéndela para que suene."):".")+(qe.length?" No se pudo con "+nt(qe.length)+".":"")}),ya--,g):
(de("Eso no es música que la radio pueda tocar. Prueba con un MP3.",!0),g)}let Ba=(n,l,g)=>{let P=c("a",g||"cb-enlace",l);return P.href="/api/station/"+e.CFG.shortcode+"/file/"+n.id+"/play",P.download=($t(n.t)||"cancion")+
(/\.\w{2,5}$/.exec(n.path)||[".mp3"])[0],P};function Pa(n){T("Cambiar el nombre",'<label>Canción<input id="cb-nuevo" type="text" maxlength="120" autocomplete="off"></label><label>Quién la canta<input id="cb-nuevo2" type=\
"text" maxlength="120" autocomplete="off"></label>',[["Cancelar",d],["Guardar",()=>{let l=a("nuevo").value.trim(),g=a("nuevo2").value.trim();l&&(d(),Se(async()=>(await u("file/"+n.id,{method:"PUT",json:{title:l,artist:g}}),
await ue(!0),e.mesa().renombrar(n.id,l),"Ahora se llama «"+l+"».")))},"fuerte"]]),a("nuevo").value=n.t,a("nuevo2").value=n.a,a("nuevo").focus({preventScroll:!0})}function Ua(n){if(!n.length||re)return;if(!A.length){de(
"Espera un momento: se está mirando la radio.",!0);return}let l=new Set(n.map(ce=>ce.id)),g=n.length===1?n[0]:null,P=q.filter(ce=>!l.has(ce.id)),G=(ce,ge)=>Yt(ce.t)===Yt(ge.t)&&Yt(ce.a)===Yt(ge.a),ne=ce=>P.some(ge=>G(ge,
ce)),Le=new Set(A.filter(ce=>ce.is_enabled&&!ce.is_jingle).map(ce=>ce.id));if(!P.some(ce=>ce.l.some(ge=>Le.has(ge)))){T("No se puede eliminar","<p>La radio se quedaría sin música y en silencio. Añade otra primero.</p>",
[["Entendido",d,"fuerte"]]);return}let qe=se(),Fe=A.filter(ce=>n.some(ge=>ge.l.includes(ce.id))),Ze=Fe.filter(ce=>!P.some(ge=>ge.l.includes(ce.id))),ua=ce=>Xa(ce.map(ge=>"«"+ge.name+"»")),Ie=e.mesa().cancion(),Ae=g?"No\
, dejarla":"No, dejarlas",Ge=[g?"Se borra del almacén de la radio, no solo de una lista.":"Se borran del almacén de la radio, no solo de una lista: "+Xa(n.slice(0,5).map(ce=>"«"+ce.t+"»").concat(n.length>5?[n.length-
5+" más"]:[]))+".",Fe.length?(g?"Ya no sonará en ":"Ya no sonarán en ")+ua(Fe)+".":"",Ze.length?(Ze.length===1?"La lista ":"Las listas ")+ua(Ze)+(Ze.length===1?" se queda vacía.":" se quedan vacías."):"",Ie&&l.has(Ie.
id)?"«"+Ie.t+"» está sonando en tu Cabina: se corta.":qe&&!pe()&&n.some(ce=>G(qe,ce)&&!ne(ce))?"«"+qe.t+"» está sonando ahora en la radio: termina, y no vuelve a sonar.":"",g&&ne(g)?"Hay otra con el mismo nombre en\
 la radio: esa se queda.":""].filter(Boolean),da=(ce,ge)=>{let Ve=a("hoja-c");Ve.prepend(...ce.map(sa=>c("p","",sa))),ge&&Ve.append(ge)},ga=()=>{a("seguro").checked&&(d(),Se(async()=>{let ce=0;for(let ge of n){if(n.length>
1&&de("Eliminando "+(ce+1)+" de "+n.length+"…"),!ne(ge))for(let Ve of F.filter(sa=>sa.id&&!sa.va&&G(sa,ge)))await u("queue/"+Ve.id,{method:"DELETE"}).catch(()=>{});try{await u("file/"+ge.id,{method:"DELETE"})}catch(Ve){
if(Ve.estado!==404)throw ce&&(q=null,e.mesa().olvidar(n.slice(0,ce).map(sa=>sa.id)),ie.clear(),ue().then(K,()=>{})),Ve}ce++}return e.mesa().olvidar([...l]),ie.clear(),V=!1,ee=0,await ue(!0),e.hizo("borro","Eliminó "+(g?
"«"+g.t+"»":nt(n.length))+" de la radio para siempre",{t:g?g.t:"",n:n.length}),g?"«"+g.t+"» ya no está en la radio.":"Se eliminaron "+nt(n.length)+" de la radio."}))};T(g?"¿Eliminar «"+g.t+"» de la radio?":"¿Elim\
inar "+nt(n.length)+" de la radio?","",[[Ae,d,"fuerte",!0],["Seguir",()=>{T("Se elimina"+(g?"":"n")+" para siempre",'<label class="cb-si cb-seguro"><input type="checkbox" id="cb-seguro"><span>Sí, sé que no se puede'+(g?
"":"n")+" recuperar</span></label>",[[Ae,d,"fuerte",!0],["Eliminar para siempre",ga]]),da([g?"«"+g.t+"» desaparece de la radio y nadie la puede recuperar, ni tú. Si después la quieres, hay que subirla otra vez.":"Esa\
s "+nt(n.length)+" desaparecen de la radio y nadie las puede recuperar, ni tú. Si después las quieres, hay que subirlas otra vez."]);let ce=a("hoja-b").lastChild;ce.classList.add("cb-peligro"),ce.disabled=!0,a("seguro").
onchange=ge=>{ce.disabled=!ge.target.checked}}]]),da(Ge,g?Ba(g,"Guardar antes una copia en este equipo"):null)}function za(){if(e.yo().fase!=="lista"){T("Estás al aire","<p>Para reiniciar la radio, termina primero tu pr\
ograma.</p>",[["Entendido",d,"fuerte"]]);return}let n=pe();T("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 20 segundos y vuelve sola con su programación.</p>"+(n?"\
<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",d,"",!0],["Sí, reiniciarla",()=>{d(),Se(async()=>{De("Reiniciando la radio…"),await u("restart",{method:"POST"}),
e.hizo("reinicio","Reinició la radio"),await jo(4e3);for(let l=0;l<12;l++){let g=await u("status").catch(()=>null);if(g&&g.backendRunning&&g.frontendRunning)return"La radio ya volvió. Dale unos segundos y debe sonar.";
await jo(2500)}throw Be("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let ct=()=>!a("el").hidden||!a("eb").hidden,Ga=n=>{let l=Ja(e.zona(),new Date(n*1e3));return Gt(Math.floor(l.m/60),
l.m%60)};function Ha(){let n=se(),l=pe(),g=Date.now()/1e3;f(a("emi-t"),l==="yo"?"Tú, en vivo":n?n.t:"Mirando qué suena…"),f(a("emi-a"),l==="yo"?"La programación espera a que termines":n?[n.a,l?"en vivo":n.de?"de «"+
n.de+"»":""].filter(Boolean).join(" · "):"");let P=n&&!l?n.s:0,G=P?Math.max(0,Math.min(P,g-n.en)):0,ne=a("emi-pr");ne.parentNode.hidden=!P,ne.style.transform=`scaleX(${P?G/P:0})`,f(a("emi-r1"),P?Ht(G):""),f(a("emi-r2"),
P?Ht(P):""),a("emi-r1").parentNode.hidden=!P;let Le=a("emi-vivo");Le.hidden=!l,l&&f(Le,l==="yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu programa, usa «Música».":"Está transmitiendo "+l+".\
 Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!l;let qe=e.oyentes();a("emi-n").hidden=!qe,f(a("emi-n"),qe),a("emi-salta").disabled=a("emi-pon").disabled=re||I!=="lista",Qa()}function Qa(){let n=e.oir(),
l=a("emi-oye"),g=n.radio()&&n.suena(),P=pe()==="yo",G=String(g);l.hidden=!n.hayRadio()||e.yo().fase==="graba"||e.yo().fase==="conectando",l.dataset.va!==G&&(l.dataset.va=G,l.setAttribute("aria-pressed",G),l.firstChild.innerHTML=
g?s.pausa:s.play),f(l.querySelector("b"),g?"Dejar de escuchar":P?"Oír cómo sale":"Escuchar la radio"),f(l.querySelector("small"),g?n.comoVa()||(P?"Así te oyen, entre 20 segundos y un minuto detrás":"Lo que cambies aq\
uí lo oyes unos segundos después"):P?"Tu programa, como lo oyen todos":"Como la oyen todos ahora mismo"),a("emi-vol").hidden=!g||e.sinVolumen}let Aa="";function Wa(){Qa();let n=e.oir().va(),l=n?n.k+n.pausa:"";l!==Aa&&(Aa=
l,K(),Q())}a("emi-oye").onclick=()=>e.escuchar();{let n=a("emi-vol").querySelector("input");n.value=e.O.volRadio==null?100:e.O.volRadio,n.oninput=()=>e.oir().volumen(Number(n.value))}function pa(){let n=a("emi-dice"),l=a(
"p-radio");if(l.dataset.e=I==="cargando"&&A.length?"lista":I,n.textContent="",I==="cerrada"){n.append(c("p","cb-aviso","Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí."));let P=c("a","\
cb-fuerte","Entrar al panel");P.href="/login",P.target="_blank",P.rel="noopener",n.append(P,h("Ya entré",()=>{I="nada",_(!0)}))}else if(I==="error")n.append(c("p","cb-aviso","No se pudo hablar con la radio. Revisa el in\
ternet."),h("Intentar otra vez",()=>{I="nada",_(!0)}));else if(I==="cargando"&&!A.length)n.append(c("p","cb-aviso","Mirando cómo está la radio…"));else if(te){let P=c("p","cb-aviso",te.t);P.dataset.tono=te.mal?"mal":
"bien",n.append(P)}else if(M){let P=c("p","cb-aviso","La radio está apagada: no suena.");P.dataset.tono="mal",n.append(P,h("Encenderla",za,"cb-fuerte"))}let g=q&&q.filter(P=>!P.path.startsWith(kr)).length;a("emi-cu").hidden=
!g,f(a("emi-cu"),g?nt(g):""),Ha(),(I==="lista"||A.length)&&(Sa(),ca(),xa()),Q(),K()}function Sa(){let n=a("emi-cola");if(n.textContent="",!F.length){n.append(c("li","cb-vacio","La radio está eligiendo lo que sigue."));return}
let l=pe();F.forEach(g=>{let P=c("li"),G=c("span","cb-emi-c");if(G.append(c("b","",g.t),c("small","",[g.a,g.de?"«"+g.de+"»":g.pedida?"la pidió un oyente":"la pusiste tú"].filter(Boolean).join(" · "))),P.append(c("ti\
me","",g.va?"Enseguida":g.en&&!l?Ga(g.en):"Después"),G),!g.va&&g.id){let ne=c("button","cb-redondo");ne.innerHTML=s.quitar,ne.disabled=re,ne.setAttribute("aria-label","Quitar «"+g.t+"»"),ne.onclick=()=>Ke(g),P.append(
ne)}n.append(P)})}function ca(){let n=Ja(e.zona()),l=a("emi-dias"),g=a("emi-prog");if(l.dataset.de!==n.d+le){l.dataset.de=n.d+le,l.textContent="";for(let Ie=0;Ie<7;Ie++){let Ae=yt(n.d,Ie),Ge=h(Ie===0?"Hoy":Ie===1?"Mañana":
mt[xt(Ae)-1].replace(/^./,da=>da.toUpperCase()),()=>{le=Ie,ca()},"");Ge.setAttribute("aria-pressed",String(Ie===le)),l.append(Ge)}}let P=kt(n.d)+le,G=[];A.filter(Ie=>Ie.is_enabled&&!Ie.is_jingle&&Number(Ie.num_songs)).forEach(
Ie=>(Ie.schedule_items||[]).forEach(Ae=>{let Ge=Mt(Ae.start_time),da=Mt(Ae.end_time);jt(Ae,P)&&G.push({l:Ie,p:Ge,q:da,x:Ae}),da<Ge&&da>0&&jt(Ae,P-1)&&G.push({l:Ie,p:0,q:da,x:Ae,sigue:!0})})),G.sort((Ie,Ae)=>Ie.p-Ae.p||Ie.
q-Ae.q),g.textContent="";let ne=G.length;if(le===0)for(let Ie=G.length-1;Ie>=0;Ie--)G[Ie].q>G[Ie].p&&n.m>=G[Ie].q+1&&G.splice(Ie,1);G.forEach(({l:Ie,p:Ae,q:Ge,x:da,sigue:ga})=>{let ce=L(Ie),ge=le===0&&n.m>=Ae&&(n.m<Ge||Ge<
Ae),Ve=h("",()=>ce?e.misProgramas():Ee(Ie.id),"cb-emi-p"),sa=c("span","cb-emi-c");sa.append(c("b","",Ie.name),c("small","",(ce?"Tu programa":ga?"Sigue desde anoche, hasta las "+ea(Mn(Ge)):"Hasta las "+ea(da.end_time))+(ge?
" · ahora":""))),Ve.append(c("time","",ga?"12:00 a. m.":Qt(da.start_time)),sa),Ve.insertAdjacentHTML("beforeend",Pn.ve);let La=c("li");ge&&(La.dataset.ya="true"),La.append(Ve),g.append(La)}),G.length||g.append(c("li","c\
b-vacio",ne?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let Le=x().filter(Ie=>Ie.is_enabled&&Number(Ie.num_songs)&&!(Ie.schedule_items||[]).length),qe=Le.filter(Ie=>Ie.type==="defaul\
t"&&!Ie.is_jingle).map(Ie=>"«"+Ie.name+"»"),Fe=Le.filter(Ie=>Ie.type!=="default"||Ie.is_jingle).map(Ie=>"«"+Ie.name+"» "+fe(Ie)),Ze=ze(A,P),ua=a("emi-resto");ua.dataset.tono=Ze.length?"ojo":"",f(ua,[Ze.length?lt("No \
hay ninguna lista "+H(Ze))+" La radio se queda en silencio.":qe.length?(ne?"El resto del día ":"Todo el día ")+(qe.length>1?"se mezclan ":"suena ")+Xa(qe)+".":"",Fe.length?lt((Ze.length||qe.length?"También ":"Entre ca\
nciones ")+(Fe.length>1?"suenan ":"suena ")+Xa(Fe)):""].filter(Boolean).join(" "))}function xa(){let n=a("emi-l");n.textContent="",x().sort((l,g)=>Number(g.is_enabled)-Number(l.is_enabled)||l.name.localeCompare(g.name,"e\
s")).forEach(l=>{let g=c("li"),P=h("",()=>Ee(l.id),"cb-emi-n"),G=fe(l);P.append(c("b","",l.name),c("small","",[nt(Number(l.num_songs)||0),l.total_length?zt(l.total_length):"",l.is_enabled?G:"apagada"].filter(Boolean).join(
" · "))),g.dataset.si=String(!!l.is_enabled),g.append(P,$(l)),n.append(g)})}a("emi-salta").onclick=Oe,a("emi-pon").onclick=()=>y(),a("emi-nueva").onclick=ra,a("emi-sube").onclick=Qe,a("emi-guar").onclick=()=>_e(),a("emi\
-reinicia").onclick=za,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=i,["el","eb"].forEach(n=>a(n).addEventListener("click",l=>{l.target===a(n)&&(n==="el"?i:D)()})),setInterval(()=>{document.
hidden||!e.seVe()||(Ha(),Date.now()-X>12e3&&I==="lista"&&!re&&!ct()&&(X=Date.now(),_(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&I==="cerrada"&&e.seVe()&&(I="nada",_(!0))});
let Fa=n=>Math.floor(Date.parse(n)/1e3)||null,ot=n=>new Date(n*1e3).toISOString();async function v(n,l){if(n==="historial")return tt(await u("history?start="+encodeURIComponent(ot(Number(l.desde)||0))+"&end="+encodeURIComponent(
ot(Number(l.hasta)||Date.now()/1e3)))).map(g=>Object.assign(W(g.song),{cuando:g.played_at,dura:g.duration||0,lista:g.playlist||"",locutor:g.streamer||"",antes:g.listeners_start||0,despues:g.listeners_end||0}));if(n==="tr\
ansmisiones"){let[g,P]=await Promise.all([u("streamers/broadcasts?per_page=300"),u("files?searchPhrase=10_Programas").catch(()=>[])]),G=new Map(tt(P).map(ne=>[String(ne.path).split("/").pop(),ne]));return tt(g).map(ne=>{
let Le=Fa(ne.timestampStart),qe=ne.recording&&G.get(ne.recording.path.split("/").pop()),Fe=qe&&!/^stream[\s_]+\d/i.test(qe.title||"")?W(qe):null;return{id:ne.id,desde:Le,hasta:ne.timestampEnd?Fa(ne.timestampEnd):null,t:Fe?
Fe.t:"",a:Fe?Fe.a:"",s:ne.streamer&&ne.streamer.display_name||"",archivo:qe?qe.id:null,programa:null}})}if(n==="oir"&&Number(l.archivo))return e.oirPrograma(Number(l.archivo));throw Object.assign(new Error("no"),{motivo:"\
no"})}return{oido:Wa,sube:()=>ya>0,almacen:{subir:Qe,guardar:fa,ver:_e},abrir:()=>{le=0,I!=="lista"||Date.now()-X>4e3?_(!0):pa()},trae:v,abierta:ct,tecla:n=>n.key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(i(),!0):(D(),
!0),_:()=>({e:I,cola:F,listas:A.map(n=>({id:n.id,n:n.name,si:n.is_enabled,h:(n.schedule_items||[]).length,c:n.num_songs,o:n.backend_options})),todas:q?q.length:0,aviso:te,ocupado:re,una:ye})}}var zr=e=>{e=Math.max(0,Math.floor(e||0));let a=Math.floor(e/3600),s=Math.floor(e/60)%60;return(a?a+":"+String(s).padStart(2,"0"):s)+":"+String(e%60).padStart(2,"0")},xr=e=>`
        <div class="cb-oye" id="cb-oye" role="group" aria-label="Lo que estás escuchando" hidden>
          <button type="button" class="cb-redondo" id="cb-oye-va" aria-label="Pausar">${e.pausa}</button>
          <p><b id="cb-oye-t"></b><small id="cb-oye-s"></small></p>
          <button type="button" class="cb-redondo" id="cb-oye-x" aria-label="Dejar de escuchar">${e.quitar}</button>
        </div>`;function Dr(e){let{$:a,I:s,O:T,recordar:d,CFG:j,limpiarTitulo:S}=e,u=(pe,se)=>{pe.textContent!==se&&(pe.textContent=se)},b=null,f=null,c="",h=!1,I=0,F=e.radio?e.radio(()=>{f&&f.radio&&We()}):null;function A(){
if(b)return b;b=new Audio,b.preload="auto",b.setAttribute("playsinline","");let pe=se=>()=>{f&&!f.radio&&b.getAttribute("src")&&se()};return["play","playing","pause","waiting","loadedmetadata","seeked"].forEach(se=>b.addEventListener(
se,pe(We))),b.addEventListener("pause",pe(L)),b.addEventListener("timeupdate",pe(()=>{Date.now()-I>5e3&&(I=Date.now(),L(),de())})),b.addEventListener("ended",pe(()=>{let se=f;w(se.k),te(),se.acaba&&se.acaba()})),b.addEventListener(
"error",pe(()=>{let se=f;te(),se.falla&&se.falla()})),b}let q=()=>!!f&&(f.radio?F.sonando():!!b&&!b.paused&&!b.ended);function M(pe){if(f&&f.k===pe.k){le();return}te(),f=Object.assign({},pe),e.calla(),e.sesion();let se=A(),
ke=pe.sigue&&T.oidos&&T.oidos[pe.k];e.audifonos.por(se),se.volume=(T.volOido==null?100:T.volOido)/100,se.src=pe.u,I=Date.now(),ke&&ke.s<(pe.s||1e9)-20&&se.addEventListener("loadedmetadata",()=>{f&&f.k===pe.k&&ke.s<se.duration-
10&&(se.currentTime=ke.s)},{once:!0});let J=se.play();J&&J.catch(()=>We()),We()}function le(){if(f){if(f.radio)F.sonando()?F.pause():re();else if(b.paused){e.calla(),e.sesion();let pe=b.play();pe&&pe.catch(()=>We())}else
b.pause();We()}}function te(){let pe=f;if(pe){if(pe.radio||L(),f=null,pe.radio)F.pause();else{b.pause(),b.removeAttribute("src");try{b.load()}catch{}}e.sesion(),We()}}function U(pe){if(!f||f.radio)return;let se=isFinite(
b.duration)&&b.duration?b.duration:f.s||0;b.currentTime=Math.max(0,se?Math.min(pe,se-.5):pe),We()}function X(){if(F){if(f&&f.radio){le();return}te(),f={k:"radio",radio:!0},e.calla(),re(),We()}}function re(){e.sesion();let pe=F.
audio();e.audifonos.por(pe),W(),F.play()}function W(pe){pe!=null&&(T.volRadio=pe,d()),F&&(F.audio().volume=(T.volRadio==null?100:T.volRadio)/100)}let w=pe=>{T.oidos&&T.oidos[pe]&&(delete T.oidos[pe],d())};function L(){if(!f||
!f.sigue||!(b.duration>0))return;let pe=Math.floor(b.currentTime);if(pe<90||pe>b.duration-30){pe>b.duration-30&&w(f.k);return}let se=T.oidos=T.oidos||{};se[f.k]={s:pe,en:Date.now()},Object.keys(se).sort((ke,J)=>se[J].en-
se[ke].en).slice(20).forEach(ke=>delete se[ke]),d()}let x=()=>{let pe=e.np(),se=pe&&pe.now_playing&&pe.now_playing.song;return{t:S(se&&se.title)||j.station,a:S(se&&se.artist),foto:se&&se.art}},_=(pe,se)=>["play","pause",
"stop","seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(ke=>{try{pe.setActionHandler(ke,se[ke]||null)}catch{}});function ue(){let pe=navigator.mediaSession;if(!pe)return;if(!f||e.yo().fase!=="li\
sta"){if(h&&(h=!1,c="",e.yo().fase==="lista")){_(pe,{});try{pe.metadata=null,pe.playbackState="none",pe.setPositionState&&pe.setPositionState()}catch{}}return}let se=f.radio?x():f,ke=[f.k,se.t,se.a,se.foto].join("|");if(h=
!0,ke!==c){c=ke;try{let Oe=se.foto||j.logo;pe.metadata=new MediaMetadata({title:se.t,artist:se.a||j.station,album:f.radio?"En vivo":"Cabina · Avivando el Fuego",artwork:[96,192,512].map(Ke=>({src:Oe,sizes:Ke+"x"+Ke}))})}catch{}
let J=()=>{q()||le()},we=()=>{q()&&le()};if(_(pe,f.radio?{play:J,pause:we,stop:we}:{play:J,pause:we,stop:te,seekbackward:Oe=>U(b.currentTime-(Oe&&Oe.seekOffset||15)),seekforward:Oe=>U(b.currentTime+(Oe&&Oe.seekOffset||15)),
seekto:Oe=>{Oe&&Oe.seekTime!=null&&U(Oe.seekTime)}}),f.radio&&pe.setPositionState)try{pe.setPositionState()}catch{}}try{pe.playbackState=q()?"playing":"paused"}catch{}de()}function de(){let pe=navigator.mediaSession;if(!(!h||
!f||f.radio||!pe||!pe.setPositionState||!(b.duration>0)||!isFinite(b.duration)))try{pe.setPositionState({duration:b.duration,position:Math.min(b.currentTime,b.duration),playbackRate:b.playbackRate||1})}catch{}}let Se={connecting:"\
Conectando…",buffering:"Cargando…",reconnecting:"Se cortó. Vuelve sola…",offline:"Sin internet. Vuelve sola.",tap:"Toca para seguir",paused:"En pausa",idle:"En pausa"},Be=()=>F&&Se[F.estado()]||"";function De(){ue();
let pe=a("oye"),se=!f||f.radio&&e.conBoton();if(pe.hidden!==se&&(pe.hidden=se),se)return;let ke=q(),J=a("oye-va"),we=/^(aire|volviendo)$/.test(e.yo().fase);if(J.dataset.va!==String(ke)&&(J.dataset.va=String(ke),J.innerHTML=
ke?s.pausa:s.play,J.setAttribute("aria-label",ke?"Pausar":"Seguir escuchando")),f.radio){let Ke=x();u(a("oye-t"),we?"Así sale tu programa":"La radio"),u(a("oye-s"),Be()||(we?"Entre 20 segundos y un minuto detrás":"«"+
Ke.t+"»"));return}let Oe=isFinite(b.duration)&&b.duration?b.duration:f.s||0;u(a("oye-t"),f.t),u(a("oye-s"),(ke&&b.readyState<2?"Cargando…":zr(b.currentTime)+(Oe?" de "+zr(Oe):""))+" · solo tú")}function We(){De(),e.
cambia()}return a("oye-va").onclick=le,a("oye-x").onclick=te,setInterval(()=>{(f||h)&&De()},500),window.addEventListener("pagehide",()=>{f&&!f.radio&&L()}),{tocar:M,alternar:le,parar:te,ir:U,oirRadio:X,volumen:W,comoVa:Be,
suena:q,pintar:De,activo:()=>!!f,es:pe=>!!f&&f.k===pe,radio:()=>!!f&&!!f.radio,hayRadio:()=>!!F,va:()=>f&&!f.radio?{k:f.k,pausa:b.paused,en:b.currentTime,dura:isFinite(b.duration)&&b.duration?b.duration:f.s||0}:null,_:()=>({
k:f?f.k:"",suena:q(),estado:F?F.estado():"",en:f?(f.radio?F.audio():b).currentTime:0,dicho:c,mio:h,volumen:f&&!f.radio?b.volume:F&&f?F.audio().volume:null})}}var Zt="audio/webm;codecs=opus",Pr=[1e3,2e3,4e3,8e3,15e3],il=600*1e3,_r=1600,rl=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,la={mic:'<\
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
.500"/><path d="M12 7.300V12l3.200 2"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" \
r="1.900"/></svg>'},Or=e=>{e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),s=Math.floor(e/60)%60,T=e%60;return(a?a+":":"")+String(s).padStart(2,"0")+":"+String(T).padStart(2,"0")},sl=e=>(e/1048576<10?(e/1048576).toFixed(
1).replace(".",","):Math.round(e/1048576))+" MB",ll=(e,a)=>`
<div id="cb" data-fase="lista" data-vista="mic" data-para="vivo">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${a.shortcode}" aria-label="Volver a la radio">${la.atras}</a>
    <nav class="cb-espacios" aria-label="Espacios"><button type="button" data-espacio="mic" aria-current="page">Cabina</button><button type="button" data-espacio="radio">La radio</button><button type="button" data-espaci\
o="reportes">Reportes</button></nav>
    <div class="cb-marca">${e}<h1>Cabina</h1><span class="cb-vivito" aria-hidden="true"><i></i><b id="cb-vivito"></b></span></div>
    <span class="cb-hora" id="cb-hora"></span>
    <button class="cb-pastilla" type="button" data-hoja="ayuda" aria-label="Ayuda"><span>Ayuda</span><b>?</b></button>
  </header>
  <div class="cb-cuerpo">
    <div class="cb-izq">
    <section class="cb-frente" aria-label="Estado y micrófono">${Ki(la)}
      <div class="cb-estado">
        <p class="cb-luz" role="status"><i></i><b id="cb-luz">Fuera del aire</b></p>
        <p class="cb-reloj" id="cb-reloj" hidden>00:00</p>
        <p class="cb-suena" id="cb-suena">Buscando la emisora…</p>
        <p class="cb-datos"><span id="cb-oyentes" hidden></span><span id="cb-senal" hidden></span></p>
        <button type="button" class="cb-escucha" id="cb-escucha" aria-pressed="false" hidden><i>${la.play}</i><span>Escuchar la radio</span></button>
      </div>
      <div class="cb-brasa">
        <canvas id="cb-fuego" aria-hidden="true"></canvas>
        <button id="cb-mic" type="button"><span class="cb-i"></span><b>Probar micrófono</b></button>
      </div>
      <p class="cb-dice" id="cb-dice" role="status">Toca el micrófono para probarlo. Esto todavía no sale al aire.</p>
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${yr(la)}${Pi(la)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${la.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${la.atras}</button>
      <div class="cb-a-dos">${wr(la)}${si(la)}</div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${ro}${Er}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-otra-on" aria-label="Otra página al aire. Quitar su sonido" hidden>Otra página${la.quitar}</button><button type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden\
="true"></i><span></span></button></div>${er(la)}${gi(la)}${xr(la)}
        <div class="cb-mando">${so}${ar}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${la.mic}Micrófono</button>
          <button type="button" data-ver="musica">${la.nota}Música</button>
          <button type="button" data-ver="sonidos">${la.efecto}Sonidos</button>
          <button type="button" data-ver="guion">${la.hojita}Guion</button>
          <button type="button" data-ver="mensajes" id="cb-ver-mens">${la.globo}Mensajes<em class="cb-cuantos" hidden></em></button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${la.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
    <div class="cb-centro">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-centro="musica" aria-pressed="true">${la.nota}Música</button><button type="button" data-centro="guion" aria-pressed="false">${la.
hojita}Guion</button></div>
${yi(la)}
${Vi()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${la.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${la.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${wi(la)}
${zi(la)}
${Bi()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${la.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${la.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${la.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${la.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>${Ri}
      </section>
    </div>
    <div class="cb-espacio">${jr(la)}
${Ui()}
    </div>
  </div>
${Ei(la)}${li(la)}${tr(la)}${Sr(la)}${qr(la)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,cl=e=>Ka?`<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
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
    <li>No cierres la ventana de la Cabina: eso sí termina la transmisión.</li></ul>`,ul=(e,a)=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    ${Ka?"<li>En Safari puedes salir de la página mientras grabas: no se detiene. Si otra aplicación usa el sonido, se pone en pausa sola.</li>":a?"<li>Si sales de la página, la grabación se pone en pausa sola.</li>":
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
    ${cl(a)}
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
</dd></dl>`]});function Rr({CFG:e,letras:a,donde:s,limpiarTitulo:T,movil:d,radio:j}){let S=document.getElementById("webdj-original");S&&(S.hidden=!0);let u=document.getElementById("footer");u&&(u.hidden=!0);let b=document.
createElement("div");b.innerHTML=ll(a,e).trim(),s.insertAdjacentElement("afterbegin",b.firstChild);let f=document.getElementById("cb"),c=o=>document.getElementById("cb-"+o),h={usuario:"",microfono:"",modo:"voz",kbps:128,
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{h=Object.assign(h,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in h&&(d?h.microfono=h.mic:h.mic&&h.vol>130&&(h.vol=100),delete h.mic);let I=()=>{let o={};
return Object.keys(h).forEach(E=>{o[E]=JSON.stringify(h[E])}),o},F=o=>{try{return JSON.parse(o||"{}")||{}}catch{return{}}},A=I();function q(){let o={};try{o=F(localStorage.getItem("af:cabina"))}catch{}let E=I();Object.keys(
E).forEach(z=>{E[z]!==A[z]&&(o[z]=h[z])}),A=E;try{localStorage.setItem("af:cabina",JSON.stringify(o))}catch{}}window.addEventListener("storage",o=>{if(o.key!=="af:cabina")return;let E=F(o.newValue);["emisiones","reciente\
s","oidos"].forEach(z=>{z in E&&JSON.stringify(h[z])===A[z]&&(h[z]=E[z],A[z]=JSON.stringify(E[z]))})});let M="lista",le=!1,te=!1,U=!1,X=0,re=0,W=null,w=null,L=null,x=!1,_=0,ue=0,de=0,Se=0,Be=0,De=!1,We=0,pe=!1,se=null,ke=null,
J=!1,we=null,Oe=null,Ke=null,aa=null,ea=!1,Xe=-99,me="",fe=null,ze,H,ve,Re,$,ye,be,xe,Ne,na,Ye,ia,Ee,i,R=d||Ka||/^Linux (arm|aarch)/i.test(navigator.platform)&&!/CrOS/.test(navigator.userAgent),C=null,Q=null,Ce=null,He=0,
$e=0,oa=!1,ra,t=h.microfono||"",m=0,O=0,Y=!1,ee=!1,ie="",p=0,k=new Set,V=new Float32Array(1024);function r(){let o=navigator.audioSession;if(!o)return;let E=C||He?"play-and-record":M!=="lista"||Ma.activo()||Zo()?"playbac\
k":"auto";if(o.type!==E)try{o.type=E}catch{}}function y(){if(r(),!fe){fe=new(window.AudioContext||window.webkitAudioContext);let o=ta=>{let ha=fe.createGain();return ha.gain.value=ta,ha},E=()=>{let ta=fe.createDynamicsCompressor();
return ta.threshold.value=-3,ta.knee.value=0,ta.ratio.value=20,ta.attack.value=.002,ta.release.value=.2,ta};ze=o(1),H=o(1),ve=o(0),$=E(),ye=fe.createMediaStreamDestination();try{ye.channelCount=2}catch{}ze.connect(H),H.connect(
$),$.connect(ye),be=o(h.vol/100),Ye=o(1),xe=fe.createBiquadFilter(),xe.type="highpass",xe.frequency.value=80,Ne=fe.createDynamicsCompressor(),Ne.threshold.value=-26,Ne.knee.value=14,Ne.ratio.value=3,Ne.attack.value=.005,
Ne.release.value=.25,ia=fe.createAnalyser(),ia.fftSize=1024,i=fe.createAnalyser(),i.fftSize=256,i.smoothingTimeConstant=.72,be.connect(ia),be.connect(i);let z=ba.conectar({ctx:fe,G:o,maestro:ze});na=z.entra,z.sale.connect(
Ye),Ye.connect(ze);let he=w=qa.conectar({ctx:fe,voz:z.oreja,G:o,limitador:E});z.oreja.connect(ve),Re=o(1),Re.connect(he),z.sonidos.connect(Re);let Pe=o(1);Pe.connect(Re),aa={ctx:fe,bus:H,casa:he,maestro:ze,intimo:ve,musica:Pe,
G:o,limitador:E},$a.preparar(),D(),Ee=fe.createAnalyser(),Ee.fftSize=512,$.connect(Ee),va.conectar({ctx:fe,maestro:ze,casa:Pe,G:o});let Ue=fe.createConstantSource();Ue.offset.value=0,Ue.connect(ze),Ue.start(),setTimeout(
ba.son.preparar,d?600:1500)}return fe.state!=="running"&&fe.resume().catch(()=>{}),fe}function D(){if(fe){try{be.disconnect(xe)}catch{}try{be.disconnect(na)}catch{}xe.disconnect(),Ne.disconnect(),h.modo==="mesa"?be.connect(
na):(be.connect(xe),xe.connect(Ne),Ne.connect(na))}}let B=()=>(h.modo!=="mesa"||Ea.dentro().length>0)&&!qa.sinEco(),K=(o,E,z=.02)=>{fe&&o.gain.setTargetAtTime(E,fe.currentTime,z)};function Z(o){if(Ce)return Ce;let E,z=Ce=
new Promise(he=>{E=he});return N(o,z).then(E,()=>E(!1)),z}async function N(o,E){let z=()=>{Ce===E&&(Ce=null)};if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return _a("Este navegador no deja usar el mic\
rófono. Abre esta página en Chrome o en Safari.","mal"),z(),!1;He++,r(),y(),ka(),!Y&&!o&&_a("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let he=setTimeout(()=>{z(),ka(),_a("El nave\
gador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),Pe=h.modo!=="mesa",Ue={echoCancellation:B()&&(d||"all"),noiseSuppression:Pe,autoGainControl:Pe,
channelCount:{ideal:Pe?1:2}},ta=async()=>{try{return await navigator.mediaDevices.getUserMedia({audio:Ue})}catch(ma){if(Ue.echoCancellation!=="all"||/NotAllowed|Security|NotFound|Overconstrained/.test(ma.name))throw ma;return Ue.
echoCancellation=!0,navigator.mediaDevices.getUserMedia({audio:Ue})}};await ya();let ha=Ra();ha?Ue.deviceId={exact:ha.id}:t&&(Ue.deviceId={exact:t});try{let ma;try{ma=await ta()}catch(Za){if(!Ue.deviceId||!/NotFound|Overconstrained/.
test(Za.name))throw Za;t="",delete Ue.deviceId,ma=await ta()}!d&&!Ue.deviceId&&(await ya(),ha=Ra(),ha&&Je(ma.getAudioTracks()[0].label)!==ha.n&&(ma.getTracks().forEach(Za=>Za.stop()),Ue.deviceId={exact:ha.id},ma=await ta()));
let wa=Pa();ae(),C=ma,Q=fe.createMediaStreamSource(ma),Q.connect(be),ra=fe.createAnalyser(),ra.fftSize=1024,Q.connect(ra),m=Date.now(),O=0;let Oa=ma.getAudioTracks()[0];return M==="lista"&&(oe=null),Oa.addEventListener("\
ended",()=>{C===ma&&($e=Date.now(),M!=="lista"&&!d&&!oe&&(oe={id:ha&&ha.id||t,n:Pa()}),ae(),qa.cerrado(),_a("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),ka(),M==="graba"&&!x&&Ta.corte(),M!=="list\
a"&&Me())}),Qa=Date.now(),Ha=-99,wa!==Pa()&&(oa=!1),await Ba(),!0}catch(ma){let wa=ma&&ma.name;return _a(wa==="NotAllowedError"||wa==="SecurityError"?d?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la di\
rección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":wa==="NotFoundError"?"No encuentro nin\
gún micrófono. Conecta uno y vuelve a tocar.":wa==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","ma\
l"),!1}finally{clearTimeout(he),z(),He--,ka()}}function ae(){if(Q){try{Q.disconnect()}catch{}Q=null}if(C){let o=C;C=null,o.getTracks().forEach(E=>E.stop())}r()}let oe=null;function Me(){setTimeout(async()=>{if(R&&document.
hidden)return Me();if(!(C||M==="lista")){if(oe&&(await ya(),!Qe.some(o=>je(o)||!o.raro)))return c("falta").hidden&&vt("Se soltó tu micrófono y nadie te oye. Conéctalo: vuelve solo."),Me();await Z()?_e():Me()}},2500)}let je=o=>!!oe&&
(o.id===oe.id||o.n===oe.n);function _e(){if(!oe||!C)return;let o=Pa(),E=M==="graba";o===oe.n?(oe=null,vt("Volvió tu micrófono."+(E?" Toca «Seguir» cuando quieras.":x?"":" Ya te oyen otra vez."),!0)):oe.dicho||(oe.dicho=
!0,vt("Se soltó «"+oe.n+"». Mientras vuelve, "+(E?"puedes seguir con":"te oyen por")+" «"+o+"»."))}function Te(){if(!oe||M==="lista"||Ce)return;let o=Qe.find(je);!o||C&&Pa()===o.n||(t=o.id,Z(!0).then(E=>{E&&_e()}))}
let Je=o=>o.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),Qe=[],fa=0;async function ya(){let o=[];try{o=await navigator.
mediaDevices.enumerateDevices()}catch{}qa.leer(o),o=o.filter(z=>z.kind==="audioinput"&&z.label);let E=o.find(z=>z.deviceId==="default");Qe=o.filter(z=>z.deviceId&&!/^(default|communications)$/.test(z.deviceId)).map(z=>({
id:z.deviceId,n:Je(z.label),raro:rl.test(z.label),equipo:!!E&&E.label.endsWith(z.label)})),Qe.sort((z,he)=>z.raro-he.raro||he.equipo-z.equipo)}let Ra=()=>Qe.find(o=>o.id===t)||(d?null:Qe[0])||null;async function Ba(){if(await ya(),
!Qe.length)return;let o=c("cual");o.textContent="";let E=(he,Pe)=>{let Ue=document.createElement("option");Ue.value=he,Ue.textContent=Pe,o.appendChild(Ue)};d&&E("","El de este equipo"),Qe.forEach(he=>E(he.id,he.n+(he.equipo?
" (el de este equipo)":he.raro?" · programa, no micrófono":"")));let z=C&&!d&&Qe.find(he=>he.n===Pa());o.value=(z||Ra()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.
addEventListener("devicechange",()=>{wn=!1,qa.antes(),clearTimeout(fa),fa=setTimeout(async()=>{await ya(),await Ba(),qa.cambio(),Te()},250)});let Pa=()=>C?Je(C.getAudioTracks()[0].label):"",Ua=!1,za=(o,E)=>{ie=o,Ua=!!E,p=
Date.now()+7e3,_a(o,"ojo")};async function ct(){if(Y||d||M!=="lista")return;Y=!0;let o=Pa(),E=t;k.add(o),_a(`«${o}» no da sonido. Pruebo otro micrófono…`,"ojo");let z=new Set([o]);for(let{id:he,n:Pe}of Qe.slice())if(!(z.
has(Pe)||!C||M!=="lista")&&(z.add(Pe),t=he,!!await Z())){for(let Ue=0;Ue<14&&!O;Ue++)await new Promise(ta=>setTimeout(ta,100));if(O){Y=!1,za(`«${o}» no da sonido, así que puse «${Pe}». Habla para probarlo.`),qa.abierto();
return}k.add(Pe)}C&&M==="lista"&&(t=E,await Z()),Y=!1,ee=!0}let Ga=0,Ha=-99,Qa=0,Aa=0,Wa=0,pa=0,Sa=0,ca=()=>{ia.getFloatTimeDomainData(V);let o=0,E=0;for(let z of V){o+=z*z;let he=Math.abs(z);he>E&&(E=he)}return E>.985&&
(Aa=Date.now()),10*Math.log10(o/V.length+1e-10)};function xa(o){if(!(!C||fe.state!=="running")){ra.getFloatTimeDomainData(V);for(let E of V)if(E>1e-5||E<-1e-5){!O&&h.microfono!==t&&(h.microfono=t,q()),O=o;return}}}let Fa=Ka?
!dn():!R;function ot(){if(!C||x||fe.state!=="running")return!1;let o=C.getAudioTracks()[0],E=Date.now()-Math.max(O,m);return E<(document.hidden?400:700)||Fa&&!o.muted&&o.readyState==="live"&&E<(R?8e3:2e4)}let v=0;setInterval(
n,100);function n(){if(!fe)return;let o=v=Date.now();M!=="lista"&&fe.state!=="running"&&o-Ga>1200&&(Ga=o,qa.revisar(),fe.resume().catch(()=>{}),_a("El sonido se detuvo. Lo estoy encendiendo otra vez…","mal"));let E=M===
"graba",z=E&&Ta.enPausa(),he=ea=Ea.medir(),Pe=Ea.privado(),Ue=M==="lista"?"":Ea.nombres(),ta=[M,x,!!C,z].join();if(ta!==me&&(me=ta,Ea.cambio()),he&&!L&&$a.habla(),!C){Xe=-99,va.nivelar(he),at.nivelar(he),ba.son.nivelar(he),
ht.voz(!1),f.style.setProperty("--n",0),E&&!Ce&&_a(z?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abrir tu micrófono.","ojo");return}let ha=Xe=ca();xa(o);let ma=o-Math.max(O,m);E&&R&&
!x&&!z&&!Ce&&O&&ma>2e3&&Ta.corte(),!O&&ma>1500&&!ee&&!Y&&!d&&M==="lista"&&ct(),Ha=Math.max(Ha-1.1,ha),ha>-52&&(Qa=o),ha>-38&&(Wa=o,oa=!0);let wa=!x&&o-Wa<900;(wa||at.suena())&&!L&&$a.habla(),va.nivelar(wa||he),at.nivelar(
wa||he),ba.son.nivelar(wa||he),ht.voz(!x&&ha>-38),qa.vigilar(o),f.style.setProperty("--n",Math.max(0,Math.min(1,(ha+58)/46)).toFixed(2));let Oa=String(x&&M!=="lista"&&o-Wa<700);f.dataset.habla!==Oa&&(f.dataset.habla=Oa);
let Za=x&&M==="aire"&&qe<.01&&!va.cancion()&&!va.separador()&&!ba.son.suenan()&&!at.suena();Za||(Sa=o),!(Ae||Ce||Y||o-pa<700)&&(pa=o,z?_a("En pausa: no se está grabando nada.","ojo"):x?_a(o<p&&Ua?ie:Pe?E?"Hablan entre u\
stedes: no se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":Ue?"Tu micrófono está cerrado. Se oye a "+Ue+(va.cancion()?" y la música.":"."):at.suena()?"Micrófono cerrado: se oye la otra página"+
(va.cancion()?" y la música.":"."):va.cancion()?"Micrófono cerrado: solo se oye la música.":ba.son.fondo()&&ba.son.suenan()?"Micrófono cerrado: solo se oye el fondo.":Za?"Micrófono cerrado y sin música: la radio está\
 en silencio.":E?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyentes no te escuchan.",o-Sa>4e3&&!Ue&&!Pe?"mal":"ojo"):ma>2500&&!(d&&O)?_a(O?"No entra nada por el micrófono. Si no estás en silencio,\
 mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):o<p&&(Ua||!oa)?
_a(ie,"ojo"):o-Qa>3500?_a(M==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):o-Aa<1800?_a("Muy fue\
rte: aléjate un poco o baja el volumen del micrófono.","ojo"):Ha<-34?_a("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):M==="volviendo"?_a("Tu micrófono está listo: en cuanto vuelva la conexión te o\
yen.","ojo"):_a(M==="aire"?"Te están oyendo bien.":E?"Se está grabando bien.":Ta.para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))}let l=c("fuego"),
g=l.getContext("2d"),P=new Uint8Array(128),G=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,ne=0,Le=0,qe=0,Fe=c("nivel"),Ze=new Float32Array(72);function ua(){let o=l.clientWidth||260,E=Math.min(
window.devicePixelRatio||1,2);ne=o,l.width=l.height=Math.round(o*E),g.setTransform(E,0,0,E,0,0)}function Ie(o){if(requestAnimationFrame(Ie),document.hidden||o-Le<32)return;Le=o,(!ne||l.clientWidth!==ne)&&ua();let E=ne/2,
z=ne*.315,he=!!(fe&&C),Pe=M==="aire";he&&i.getByteFrequencyData(P),g.clearRect(0,0,ne,ne),g.lineCap="round";for(let Ue=0;Ue<72;Ue++){let ta=Math.abs((Ue+36)%72-36)/36,ha=he?Math.pow(P[2+Math.floor(ta*58)]/255,1.5):0,ma=G?
.05:.05+.035*Math.sin(o/700+Ue*.7);Ze[Ue]+=(Math.max(ha,ma)-Ze[Ue])*.38;let wa=Ue/72*Math.PI*2+Math.PI/2,Oa=3+Ze[Ue]*ne*.15,Za=Math.cos(wa),Ct=Math.sin(wa);g.strokeStyle=x?"rgba(180,160,200,.35)":`hsla(${8+Ze[Ue]*42},100\
%,${46+Ze[Ue]*24}%,${he?.95:.4})`,g.lineWidth=ne*.0135,g.beginPath(),g.moveTo(E+Za*z,E+Ct*z),g.lineTo(E+Za*(z+Oa),E+Ct*(z+Oa)),g.stroke()}if(fe){Ee.getFloatTimeDomainData(V);let Ue=0;for(let ta=0;ta<512;ta++){let ha=Math.
abs(V[ta]);ha>Ue&&(Ue=ha)}qe=Math.max(Ue,qe*.9),Fe.style.transform=`scaleX(${Math.min(1,Math.pow(qe,.6)).toFixed(3)})`}if(Pe||M==="graba"&&!Ta.enPausa()){let Ue=.5+.5*Math.sin(o/420);g.strokeStyle=`rgba(${Pe?"255,70,20":
"251,238,214"},${.25+Ue*.35})`,g.lineWidth=2,g.beginPath(),g.arc(E,E,z-5,0,7),g.stroke()}}requestAnimationFrame(Ie);let Ae=null,Ge=null,da=o=>f.querySelectorAll("[data-grabarme]").forEach(E=>Da(E,o));function ga(){if(Ae||
M!=="lista")return;if(Ge){Ge.pause(),Ge=null,ka();return}if(!C||!window.MediaRecorder)return;let o=MediaRecorder.isTypeSupported(Zt)?Zt:"",E=new MediaRecorder(ye.stream,o?{mimeType:o}:{}),z=[];Ae=E;let he=6,Pe=()=>{Ae!==
E||E.state==="inactive"||(da(he?"Habla ahora… "+he:"Un momento…"),_a("Grabando tu prueba. Solo la oyes tú.","bien"),he-- >0?setTimeout(Pe,1e3):E.stop())};E.ondataavailable=Ue=>{Ue.data.size&&z.push(Ue.data)},E.onstop=
()=>{if(Ae=null,E.callada||M!=="lista"){ka();return}let Ue=URL.createObjectURL(new Blob(z,{type:E.mimeType})),ta=new Audio(Ue);Ge=ta,qa.por(ta),ta.onended=ta.onpause=()=>{URL.revokeObjectURL(Ue),Ge===ta&&(Ge=null),ka()},
ta.play().catch(()=>{Ge=null,ka()}),ka()},E.start(),Pe()}let ce=()=>{if(Ae){Ae.callada=!0;try{Ae.stop()}catch{}}Ge&&Ge.pause()},ge=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"\
/",Ve=(o,E)=>JSON.stringify({type:"hello",data:{mime:Zt,user:o.u,password:o.p,audio:{channels:2,bitrate:E}}});function sa(o,E){let z=String(o&&o.reason||"");return/auth/i.test(z)?{clave:!0,t:"La emisora no aceptó esa cla\
ve. Recuerda: la de locutor no es la del panel."}:/hello/i.test(z)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(z)?{t:"Ya hay alguien al aire. Espera a que termine y v\
uelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:E?"La emisora cortó la conexión"+(z?" («"+z+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vue\
lve a intentar."}}let La=()=>{let o=c("usuario").value.trim(),E=c("clave").value;return o&&E?{u:o,p:E}:null};function Na(){let o=La();if(!o)return Nt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);
let E=c("comprobar");return E.disabled=!0,E.textContent="Comprobando…",Nt(""),new Promise(z=>{let he=!1,Pe=!1,Ue=0,ta=(ma,wa,Oa)=>{Pe||(Pe=!0,clearTimeout(Ue),E.disabled=!1,E.textContent="Comprobar la clave",J=ma,Nt(wa,
Oa),ma&&it(o),ka(),z(ma))},ha;try{ha=new WebSocket(ge(),"webcast")}catch{ta(!1,"No se pudo llegar a la emisora.","mal");return}Ue=setTimeout(()=>{try{ha.close()}catch{}ta(!1,"La emisora no contesta. Vuelve a intentar.","\
mal")},9e3),ha.onopen=()=>{he=!0,ha.send(Ve(o,128)),setTimeout(()=>{ha.readyState===1&&(ta(!0,"Clave correcta. No salió nada al aire.","bien"),ha.close(1e3))},_r)},ha.onclose=ma=>{let wa=sa(ma,he);ta(!1,wa.t,"mal")}})}function it(o){
if(h.usuario=o.u,q(),J=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:o.u,password:o.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}let et=!1,
pt=0;async function _t(){let o=pt;if(pt=Date.now(),!(pt-o<600)){if(M==="graba")return Ta.terminar();if(M==="lista"&&Ta.para()==="grabar")return ce(),Ta.empezar();if(M!=="lista")return Po();if(!et){et=!0;try{await Fr()}finally{
et=!1}}}}async function Fr(){if(st(""),ni.enOtra())return ni.avisarOtra();if(!window.MediaRecorder||!MediaRecorder.isTypeSupported(Zt))return st(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o má\
s nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(y(),!c("titulo").value.trim())return st("Ponle nombre a tu programa.","titulo");if(!La())return st(
"Falta tu clave de locutor.",c("usuario").value.trim()?"clave":"usuario");Ma.parar(),$a.sostener();let o=E=>($a.soltar(),st(E));if(!C){if(!await Z())return o("Primero hay que abrir el micrófono.");qa.abierto()}if(ce(),we&&
we.live&&we.live.is_live&&(await Rt(),we&&we.live&&we.live.is_live))return o("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");ut(te),oa||x?Rn():xo()}function _n(){ut(!1),te&&C&&(ae(),
qa.cerrado())}function xo(o=Rn,E="Salir así"){let z=0,he=Ue=>()=>{clearInterval(z),Ia(),Ue()},Pe=()=>{o===Rn&&$a.soltar()};gt("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola\
.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",he(()=>{Pe(),st("Elige otro micrófono y habla para probarlo.","cual")}),"",!0],[E,he(o)]]),z=setInterval(()=>{c("hoja").hidden?(clearInterval(
z),Pe()):oa&&he(o)()},150)}let On=0;function Rn(){let o=x?5:3;M="conectando",va.cerrar(),Ya("mic"),ka(),window.scrollTo(0,0);let E=()=>gt("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${o+1}</p><p>${x?"<b>Entra\
s con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(x?[["Abrir mi micrófono",()=>{te=!1,ut(!1),E()}]]:[]).concat([["Todavía \
no",()=>{Date.now()-pt<600||(clearTimeout(On),$a.soltar(),M="lista",_n(),Ia(),ka())}]]));E();let z=()=>{let he=c("cuenta");if(he&&(he.textContent=o),o-- >0){On=setTimeout(z,1e3);return}on=c("mic"),Ia(),ke=La(),_=0,ue=0,de=
0,Be=0,De=!1,en(),mn()};z()}function mn(){clearTimeout(Se),Se=0;let o=Number(h.kbps)||128,E={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1,dado:0,ido:0,idoEn:0};se=E,ka();try{E.ws=new WebSocket(ge(),"webcast")}catch{return bn(
E,null)}let z=setTimeout(()=>{if(!E.abierto){try{E.ws.close()}catch{}bn(E,null)}},12e3);E.ws.onopen=()=>{if(clearTimeout(z),E.abierto=!0,se!==E){E.ws.close(1e3);return}E.ws.send(Ve(ke,o)),E.rec=new MediaRecorder(ye.stream,
{mimeType:Zt,audioBitsPerSecond:o*1e3}),E.rec.ondataavailable=he=>{he.data.size&&E.ws.readyState===1&&(E.dado+=he.data.size,E.ws.send(he.data))},E.rec.start(1e3),setTimeout(()=>{se===E&&E.ws.readyState===1&&$r(E)},_r)},E.
ws.onclose=he=>{clearTimeout(z),bn(E,he)}}function $r(o){o.seguro=!0;let E=M==="volviendo";if(M="aire",de=0,en(),_||(_=Date.now()),$a.sosteniendo()||$a.sostener(),it(ke),Nt(""),Ro(),!E){Zr(),No(),h.emisiones=[{en:Date.now(),
t:h.titulo,h:h.habla}].concat(h.emisiones||[]).slice(0,80),q();try{history.pushState({afCabina:1},"")}catch{}}In(),va.alDia(),ka(),setTimeout(Rt,4e3),ba.son.alistarFondo(),document.hidden&&!L&&(L={en:Date.now(),reloj:fe.
currentTime,cayo:!1},$a.sale())}function bn(o,E){if(o.fin)return;if(o.fin=!0,o.rec&&o.rec.state!=="inactive")try{o.rec.stop()}catch{}if(se!==o||(se=null,le))return;let z=sa(E,o.abierto);if(!_||z.clave){hn(!!_?z.t:""),z.clave&&
(J=!1,Nt(z.t,"mal")),st(z.t,z.clave?"clave":"");return}if(L&&(L.cayo=!0),M="volviendo",De=!1,en(),de||(de=Date.now(),ue=0),Date.now()-de>il&&!L){hn("Se perdió la conexión y no se pudo volver.");return}Se=setTimeout(mn,
Pr[Math.min(ue++,Pr.length-1)]),ka()}window.addEventListener("online",()=>{M==="volviendo"&&!se&&!le&&(clearTimeout(Se),mn()),Ea.mira()});let Do=0;function Gr(){let o=Date.now(),E=o-Do>3e3,z=se;if(Do=o,M!=="aire"||!z||!z.
ws)return;let he=z.ws.bufferedAmount,Pe=z.dado-he;if(E||!z.idoEn||Pe>z.ido||!he)z.ido=Pe,z.idoEn=o;else if(o-z.idoEn>(window.AF_ATASCO||2e4)){try{z.ws.close()}catch{}bn(z,null)}}function Qr(){clearTimeout(Se),Se=0;let o=se;
if(se=null,le=!0,de=0,M="volviendo",De=!1,en(),o){if(o.fin=!0,o.rec&&o.rec.state!=="inactive")try{o.rec.stop()}catch{}try{o.ws.close(1e3)}catch{}}ka()}function Wr(){le=!1,ue=0,ut(!0),mn()}function Po(){if(M==="conectando"){
c("hoja").hidden||Ia(),hn("");return}gt("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Ia,"",!0],["Sí, terminar",()=>{Ia(),K(H,0,.25),setTimeout(()=>{hn("fin"),K(H,1)},
900)},"fuerte"]])}function hn(o){St.porque(o==="fin"?"":o),Ea.privado()&&Ea.secreto(!1),clearTimeout(Se),clearTimeout(On),Se=0;let E=_?(Date.now()-_)/1e3:0,z=se;if(se=null,ke=null,E&&h.emisiones&&h.emisiones[0]&&(h.emisiones[0].
fin=Date.now(),q()),z){if(z.fin=!0,z.rec&&z.rec.state!=="inactive")try{z.rec.stop()}catch{}try{z.ws.close(1e3)}catch{}}le=!1,$a.soltar(),M="lista",_=0,E&&(te=!1),_n(),E&&(va.callar(),ba.acabo(),at.quitar()),Oe&&(Oe.release().
catch(()=>{}),Oe=null);let he=Xr();try{history.state&&history.state.afCabina&&history.back()}catch{}ka(),Rt(),E&&he.then(Pe=>{Ke=Pe,gt(o==="fin"?"Programa terminado":"Se cortó el programa",`<p>${o==="fin"?"Gracias por s\
ervir. La radio ya sigue con su programación.":o}${E>15?" Lo que salió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Or(E)}</dd>${Be?`<dt>Máximo de oyentes</dt><dd>${Be}<\
/dd>`:""}${Pe?`<dt>Tu copia</dt><dd>${sl(Pe.peso)}</dd>`:""}</dl>`,(Pe?[["Descargar la copia",()=>{let Ue=document.createElement("a");Ue.href=Pe.url,Ue.download=Pe.nombre,document.body.appendChild(Ue),Ue.click(),Ue.remove()},
"queda"]]:[]).concat([["Ver mis programas",()=>{Ia(),rt.abrir()}]],E>15?[["Ver el reporte",Jr]]:[],[["Listo",Ia,"fuerte"]]))})}function Jr(){Ia();let o=St.reporte();Ya("reportes"),o.then(E=>{E&&f.dataset.vista==="reporte\
s"&&ht.irA("reportes","/"+E)})}let Ot=null,_o="",Xt=0,Oo=o=>{_o=o.title+"|"+o.artist,Xt=0,se&&se.ws&&se.ws.readyState===1&&se.ws.send(JSON.stringify({type:"metadata",data:o}))};function Ro(){let o=c("titulo").value.trim(),
E=c("habla").value.trim();h.titulo=o,h.habla=E,q(),Ot={title:o||"En vivo",artist:E||e.station},Oo(Ot)}function Yr(){if(M!=="aire"||!Ot)return;let o=h.anuncia!==!1&&x&&va.cancion(),E=o?{title:o.t,artist:o.f?e.station:o.a||
e.station}:Ot;E.title+"|"+E.artist===_o?Xt=0:Xt?Date.now()-Xt>1400&&Oo(E):Xt=Date.now()}function No(){let o=c("titulo").value.trim(),E=c("habla").value.trim();o&&(h.recientes=[{t:o,h:E}].concat((h.recientes||[]).filter(z=>z.
t!==o)).slice(0,5),q(),vn())}function vn(){let o=c("recientes"),E=(h.recientes||[]).filter(z=>z.t!==c("titulo").value.trim());o.textContent="",o.hidden=!E.length||M!=="lista",E.forEach(z=>{let he=document.createElement("\
button");he.type="button",he.textContent=z.t,he.onclick=()=>{c("titulo").value=z.t,c("habla").value=z.h||"",h.titulo=z.t,h.habla=z.h||"",q(),vn()},o.appendChild(he)})}let gn=null;function Zr(){if(h.copia)try{let o=new MediaRecorder(
ye.stream,{mimeType:Zt,audioBitsPerSecond:128e3}),E=[];o.ondataavailable=z=>{z.data.size&&E.push(z.data)},o.start(5e3),gn={r:o,partes:E,t:c("titulo").value.trim(),d:new Date}}catch{gn=null}}function Xr(){let o=gn;return gn=
null,o?(Ke&&(URL.revokeObjectURL(Ke.url),Ke=null),new Promise(E=>{let z=()=>{let he=new Blob(o.partes,{type:"audio/webm"}),Pe=o.d,Ue=ta=>String(ta).padStart(2,"0");E(he.size?{url:URL.createObjectURL(he),peso:he.size,nombre:(o.
t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+Pe.getFullYear()+"-"+Ue(Pe.getMonth()+1)+"-"+Ue(Pe.getDate())+" "+Ue(Pe.getHours())+"."+Ue(Pe.getMinutes())+".webm"}:null)};if(o.r.state==="inactive")z();else{o.r.onstop=
z;try{o.r.stop()}catch{z()}}})):Promise.resolve(null)}let Io=0,Vo=0,Kt=0,en=()=>{We=0,pe=!1},Bo=()=>{M==="aire"&&++We>=(De?3:9)&&(De=!1,pe=!0,an())},Uo=()=>!!Kt&&Date.now()-Kt>2e4,Nn=()=>we&&we.listeners&&we.listeners.current||
0,Ho=()=>Math.max(0,Nn()-(Uo()?1:0)),Fo=()=>{let o=Nn(),E=Uo()&&o>0;return o===1?E?"1 oyente: tú":"1 oyente":o+" oyentes"+(E?", contigo":"")};function Rt(){return clearTimeout(Io),fetch("/api/nowplaying/"+e.shortcode,{cache:"\
no-store",signal:window.AbortSignal&&AbortSignal.timeout?AbortSignal.timeout(9e3):void 0}).then(o=>o.ok?o.json():Promise.reject()).then(o=>{we=o,Vo=Date.now();let E=!!(o.live&&o.live.is_live);M==="aire"&&(Be=Math.max(Be,
Ho()),E?(De=!0,en()):Bo()),c("oyentes").innerHTML=la.gente+" "+Fo(),c("oyentes").hidden=!1,an()}).catch(()=>{we=null,Bo(),an()}).then(()=>{Io=setTimeout(Rt,M==="aire"&&(!De||We)?4e3:12e3)})}function an(){let o=we&&we.now_playing&&
we.now_playing.song,E=c("suena");if(M==="graba")E.textContent="La radio sigue con lo suyo: esto no sale al aire.";else if(M==="aire")E.textContent=De?Fa?d||Ka?"Estás en toda la radio. Puedes leer en otra aplicación: sigu\
es al aire.":"La emisora confirma: estás en toda la radio. Puedes mirar otras páginas.":"Estás en toda la radio. Si sales de aquí, tu música sigue.":pe?"No puedo confirmar que te oigan. Revisa tu internet: si se cor\
ta, vuelvo a entrar sola.":"Entrando… los oyentes te oirán en unos segundos.";else if(M==="volviendo")E.textContent=le?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sol\
a…";else if(M==="conectando")E.textContent="Entrando a la emisora…";else if(!we)E.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(we.live&&
we.live.is_live)E.textContent="Ahora mismo hay alguien al aire: "+(T(o&&o.title)||"programa en vivo");else{let z=Math.round((we.now_playing&&we.now_playing.remaining||0)-(Date.now()-Vo)/1e3);Da(E,"En la radio suena "+(T(
o&&o.title)||"la programación")+(z>0?" · le quedan "+Math.floor(z/60)+":"+String(z%60).padStart(2,"0"):""))}}async function In(){try{navigator.wakeLock&&M!=="lista"&&!Oe&&(Oe=await navigator.wakeLock.request("screen"),
Oe.addEventListener("release",()=>{Oe=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(M==="graba"&&Ta[document.hidden?"sale":"vuelve"](),document.hidden){(M==="aire"||M==="volviendo")&&fe&&(L={en:Date.
now(),reloj:fe.currentTime,cayo:!1},$a.sale());return}let o=L;L=null,In(),fe&&fe.state!=="running"&&fe.resume().catch(()=>{}),M==="lista"?Rt():o&&Kr(o)});let $o=o=>o<60?Math.round(o)+" segundos":Math.floor(o/60)+" min "+
Math.round(o%60)+" s";function Go(){C&&!x&&setTimeout(()=>{M!=="lista"&&C&&!x&&!Ce&&!document.hidden&&(R?Date.now()-O>1200||C.getAudioTracks()[0].muted:!ot())&&Z(!0)},1300)}function Kr(o){let E=(Date.now()-o.en)/1e3,z=$a.
vuelve()||{canciones:[],nada:0},he=E-(fe.currentTime-o.reloj),Pe=z.canciones,Ue="la radio siguió con su programación.",ta=Ka&&!x&&z.sinVoz>3e3?dn()?" Tu voz se cortó al salir: para que siga, abre la Cabina en Safari, n\
o desde su ícono.":" Tu voz se cortó "+$o(z.sinVoz/1e3)+": otra aplicación usó el sonido, o no abriste la Cabina en Safari.":"";if(Go(),z.cedida){vt("Volviste al aire"+(ba.son.fondo()?" con un fondo suave":"")+". Mie\
ntras no estabas, "+Ue+" Abre tu micrófono para hablar.",!0);return}if(o.cayo){vt((M==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+Ue,!0);return}if(he>7){vt("Sigu\
es al aire. Tu teléfono detuvo la Cabina "+$o(he)+" y en ese rato "+Ue+ta,!0);return}E<3||!d&&!Pe.length&&!z.fondo&&!o.cerro||vt("Sigues al aire. "+(Pe.length?"Mientras no estabas siguió tu música: «"+Pe[Pe.length-1]+
"».":z.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":ta?"":"Nada se cortó.")+(x?" Tu micrófono está cerrado.":ta),!0)}window.addEventListener("beforeunload",o=>{(M==="aire"||M==="volviendo"||
M==="graba"||Ta.subiendo()||At.sube()||Ea.dentro().length)&&(o.preventDefault(),o.returnValue="")}),window.addEventListener("popstate",()=>{if(!Vn.atras()&&(M==="aire"||M==="volviendo")){try{history.pushState({afCabina:1},
"")}catch{}Po()}});let Vn=Fi(),Bn=o=>document.documentElement.classList.toggle("cb-tapado",o||!c("hoja").hidden||va.abierta()||Ta.abierta()||rt.abierta()||Ea.abierta()||At.abierta()),yn=(o,E)=>St.anota(o,E),va=Si({anota:yn,
$:c,I:la,CFG:e,O:h,recordar:q,motor:y,limpiarTitulo:T,movil:d,tapar:Bn,atras:Vn,almacen:()=>At.almacen,ver:o=>Ya(o),alAire:()=>M!=="lista",hablaLuego:()=>U&&Jn(),sinFonos:()=>M!=="lista"&&!!C&&!x&&!qa.oye(),sinMusica:()=>os(),
empieza:()=>{ba.son.pararFondo(),M==="lista"&&Ma.parar(),setTimeout($n,60)},oir:()=>Ma,cerrada:()=>gt("Se cerró tu sesión del panel","<p>Por eso no suena la música de la radio. Ábrela, entra como siempre y vuelve aquí:\
 "+(M==="graba"?"tu grabación":"tu programa")+" sigue.</p><p>Mientras tanto puedes poner música <b>de este equipo</b>.</p>",[["Ahora no",Ia,"",!0],["Abrir el panel",()=>{window.open("/login","_blank","noopener"),Ia()},
"fuerte"]])}),Un=o=>{try{navigator.vibrate&&navigator.vibrate(o)}catch{}},qa=_i({$:c,O:h,recordar:q,motor:y,suave:K,hoja:gt,cerrarHoja:Ia,abrirMic:Z,avisar:o=>za(o,!0),pintar:()=>ka(),yo:()=>({fase:M,mudo:x,flujo:C,crudo:ra,
senal:O,mics:Qe,ocupado:!!Ae||!!Ce||Y})}),ba=xi({anota:yn,$:c,O:h,recordar:q,motor:y,movil:d,mesa:()=>va,pintar:()=>ka(),yo:()=>({aire:M!=="lista",graba:M==="graba",abierto:!!C,oye:qa.oye()})}),$a=Oi({movil:R,foto:e.logo,
otraVez:()=>$n(),mirar:()=>{Date.now()-v>150?n():(xa(Date.now()),ea=Ea.medir())},mesa:()=>va,pausar:()=>Ta.alternar(),son:()=>ba.son,sinPrueba:()=>ba.dejarPrueba(),ceder:Qr,retomar:Wr,yo:()=>({aire:M==="aire"||M==="volvi\
endo",graba:M==="graba",pausa:M==="graba"&&Ta.enPausa(),mudo:x,abierto:!R&&!x&&(!!C||Date.now()-$e<1e4),parado:!!fe&&fe.state!=="running",voz:ot()||Ea.acompanan(),habla:Math.max(C&&!x?Wa:0,at.cuando(),Ea.cuando()),otra:at.
puesta(),suena:!!va.cancion()||!!va.separador()||ba.son.suenan()>0||at.suena(),cancion:va.cancion()})}),at=pi({$:c,O:h,movil:d,motor:y,piezas:()=>aa,avisar:o=>za(o,!0),pintar:()=>ka(),anota:yn}),Hn=window.AF_WEB||e.webOrigin,
ht=Hi({$:c,web:Hn,ver:o=>Ya(o),seVe:o=>(window.innerWidth<900||Qn()?f.dataset.vista:o==="guion"?f.dataset.centro:f.dataset.derecha)===o,sinLeer:es,hola:o=>{o==="mensajes"&&Ea.mira()},pantalla:o=>{f.dataset.pantalla=String(
o),En()},trae:(o,E)=>At.trae(o,E),yo:()=>{let o=va.cancion(),E=va.queda();return{alAire:M==="aire"||M==="volviendo",desde:_||null,microfono:C?x?"cerrado":"abierto":"apagado",cancion:o?o.t:null,quedan:o&&E?Math.round(E):null}}});
function es(o){Fn=o,f.querySelectorAll(".cb-cuantos").forEach(E=>{E.hidden=!o,Da(E,o>99?"99+":String(o))}),c("ver-mens").setAttribute("aria-label",o?"Mensajes, "+o+" sin leer":"Mensajes"),ei()}let Fn=0,tn={$:c,I:la,CFG:e,
O:h,recordar:q,motor:y,movil:d,limpiarTitulo:T,hoja:gt,cerrarHoja:Ia,tapar:Bn,atras:Vn,faltar:o=>st(o),contarle:(o,E)=>vt(o,!!E),pintar:()=>ka(),mesa:()=>va,efectos:()=>ba,audifonos:qa,casa:()=>w,oir:()=>Ma,escuchar:()=>Jo(),
sinVolumen:Ka},rt=di(Object.assign({hizo:(...o)=>St.hizo(...o),grabadora:()=>Ta,zona:()=>we&&we.station&&we.station.timezone||"America/Chicago",aire:()=>M!=="lista"&&M!=="graba",grabar:()=>{Ya("mic"),Ta.elegir("grabar"),
window.scrollTo(0,0)}},tn)),Qo=!1,Ta=nr(Object.assign({pronto:o=>{Qo=o,o&&Ma.parar(),Ea.cambio()},guardada:o=>St.guardada(o),programas:()=>rt,abrirMic:o=>Z(o),voz:o=>ut(o),habla:()=>{te=!1},despierta:()=>In(),sigueFuera:()=>Fa,
esperarVoz:o=>xo(o,"Grabar así"),nodo:()=>$,chorro:()=>ye.stream,yo:()=>({aire:M==="aire"||M==="volviendo",mudo:x,callado:te,flujo:C,oida:oa,conSenal:O}),fase:o=>{o==="lista"&&Ea.privado()&&Ea.secreto(!1),M=o,pa=0,o==="\
graba"?Fa&&$a.sostener():o==="lista"&&($a.soltar(),at.quitar()),o==="graba"&&Ya("mic"),Ea.cambio()},suelta:()=>{te=!1,_n(),Oe&&(Oe.release().catch(()=>{}),Oe=null)}},tn)),Ea=Ar(Object.assign({cb:f,web:Hn,correo:(...o)=>ht.
correo(...o),nodos:()=>aa,anota:yn,hizo:(...o)=>St.hizo(...o),silenciar:o=>ut(o),aMensajes:()=>Ya("mensajes"),yo:()=>({fase:M,mudo:x,flujo:C,pausa:M==="graba"&&Ta.enPausa(),pronto:M==="conectando"?"aire":Qo?"graba":"",titulo:h.
titulo||"",habla:(h.habla||"").trim(),nivel:Xe,hace:M==="graba"?Math.round(Ta.dura()*1e3):_?Date.now()-_:null}),ecoDe:()=>{if(!C||Ce||!B())return;C.getAudioTracks()[0].getSettings().echoCancellation===!1&&Z(!0)},timbre:()=>{
Un([90,60,90]),!(!fe||fe.state!=="running"||M!=="lista"&&!qa.oye())&&[[784,0],[1047,.16]].forEach(([o,E])=>{let z=fe.createOscillator(),he=fe.createGain(),Pe=fe.currentTime+E;z.frequency.value=o,he.gain.setValueAtTime(0,
Pe),he.gain.linearRampToValueAtTime(.16,Pe+.015),he.gain.exponentialRampToValueAtTime(.001,Pe+.5),z.connect(he),he.connect(w),z.start(Pe),z.stop(Pe+.55)})},hablan:o=>c("inv-on").toggleAttribute("data-habla",o.length>0)},
tn)),St=Cr({movil:d,correo:(...o)=>ht.correo(...o),empieza:()=>Ea.empieza(),cuentas:()=>Ea.cuentas(),mira:()=>({fase:M,desde:_,cedida:le,flujo:!!C,mudo:x,pausa:M==="graba"&&Ta.enPausa(),fuera:!Fa&&!!L,cancion:va.cancion(),
fondo:ba.son.suenan()?ba.son.fondo():null,efecto:ba.activa()==="natural"?"":ba.nombre(),titulo:Ot&&M!=="graba"?Ot.title:h.titulo,habla:h.habla,habla1:!!C&&!x&&Date.now()-Wa<900,suena:!!va.cancion()||!!ba.son.fondo()&&ba.
son.suenan()>0||at.suena(),ellos:ea,oyentes:we&&we.listeners?Ho():null})}),At=Lr(Object.assign({pide:rt.pide,enviar:rt.enviar,buscar:rt.buscar,entrar:rt.entrar,misProgramas:o=>rt.abrir(o),oirPrograma:rt.oirlo,aReportes:()=>Ya(
"reportes"),hizo:(...o)=>St.hizo(...o),zona:()=>we&&we.station&&we.station.timezone||"America/Chicago",np:()=>we,oyentes:()=>Nn()?Fo():"",yo:()=>({fase:M}),seVe:()=>f.dataset.vista==="radio"},tn)),wn=!1,Wo=()=>M==="aire"||
M==="volviendo",Ma=Dr(Object.assign({radio:j,sesion:()=>r(),np:()=>we,yo:()=>({fase:M}),conBoton:()=>f.dataset.pantalla!=="true"&&(window.innerWidth>=900||["mic","radio"].includes(f.dataset.vista)),calla:()=>{M==="lista"&&
(va.pausar(),ba.son.pararFondo())},cambia:()=>{!Ma.radio()||!Ma.suena()?Kt=0:Kt||(Kt=Date.now()),va.oido(),rt.oido(),At.oido(),Yo()}},tn));function Jo(){if(Ma.radio()&&Ma.suena()){Ma.parar();return}if(M==="lista"||!C||x||
qa.oye()||wn){Ma.oirRadio();return}gt("¿Tienes puestos tus audífonos?","<p>Tu micrófono está abierto. Si la radio suena por los parlantes, el micrófono la recoge y tu programa se oye repetido.</p>",[["Ahora no",Ia],
["Silenciarme y escuchar",()=>{Ia(),ut(!0),Ma.oirRadio()}],["Sí, los tengo",()=>{Ia(),wn=!0,Ma.oirRadio()},"fuerte"]])}function Yo(){let o=c("escucha"),E=Ma.radio()&&Ma.suena(),z=Wo(),he=String(E);o.hidden=!Ma.hayRadio()||
M==="graba"||M==="conectando"||!!Ma.va(),o.dataset.va!==he&&(o.dataset.va=he,o.setAttribute("aria-pressed",he),o.firstChild.innerHTML=E?la.pausa:la.play),Da(o.lastChild,E?Ma.comoVa()||"Dejar de escuchar":z?"Oír cómo sale":
"Escuchar la radio");let Pe=z&&E&&!Ma.comoVa();Re&&Re.calla!==Pe&&(Re.calla=Pe,K(Re,Pe?0:1,.12))}function Zo(){if(M!=="lista")return null;let o=Ta.oyendo(),E=va.cancion();if(o)return{t:o.t,a:"Tu grabación",alterna:o.alterna};
if(E)return{t:E.t,a:E.a,foto:E.art,alterna:va.alternar,otra:va.otra};let z=ba.son.suenan()?ba.son.fondo():null;return z?{t:z.n,a:"Fondo",alterna:()=>ba.son.pararFondo()}:null}function $n(){M==="lista"&&(r(),$a.deAqui(Zo(),
Ma.activo()))}c("escucha").onclick=()=>Jo();let Da=(o,E)=>{o.textContent!==E&&(o.textContent=E)};function _a(o,E){let z=c("dice");Da(z,o),z.dataset.tono=E||""}function Nt(o,E){let z=c("entrada-dice");z.hidden=!o,Da(z,o),
z.dataset.tono=E||""}let as={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},Xo={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},Gn="efectos";function Ya(o){o==="sonidos"?
o=Gn:Xo[o]==="sonidos"&&(Gn=o);let E=Xo[o]||o;o==="guion"||o==="musica"?nn("centro",o):(o==="mensajes"||E==="sonidos")&&nn("derecha",o==="mensajes"?o:"sonidos"),f.dataset.vista!==o&&(f.dataset.vista=o,f.querySelectorAll(
"[data-ver]").forEach(z=>{z.dataset.ver===E?z.setAttribute("aria-current","page"):z.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),f.querySelectorAll(".cb-lados button").forEach(z=>z.setAttribute(
"aria-pressed",String(z.dataset.lado===Gn))),f.querySelectorAll("[data-espacio]").forEach(z=>{z.dataset.espacio===(Qn()?o:"mic")?z.setAttribute("aria-current","page"):z.removeAttribute("aria-current")}),o==="separadores"&&
va.precargar(),o==="efectos"&&(y(),ba.son.preparar()),o==="radio"&&At.abrir(),Wn(),Ma.pintar()}function nn(o,E){f.dataset[o]=E,f.querySelectorAll("[data-"+o+"]").forEach(z=>{z!==f&&z.setAttribute("aria-pressed",String(z.
dataset[o]===E))}),Wn()}function Qn(){return f.dataset.vista==="radio"||f.dataset.vista==="reportes"}let Wn=()=>{ht.mostrar(window.innerWidth<900||Qn()?[f.dataset.vista]:[f.dataset.centro,f.dataset.derecha]),En()};function En(){
let o=window.visualViewport,E=window.innerHeight,z=window.innerWidth<900&&!!o&&o.scale<1.1&&E-o.height>130&&["guion","mensajes","reportes"].includes(f.dataset.vista);f.dataset.teclado=String(z);let he=z?o.offsetTop:f.querySelector(
".cb-alto").getBoundingClientRect().bottom+window.scrollY,Pe=z?E-o.offsetTop-o.height:E-f.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;f.style.setProperty("--arriba",Math.round(f.dataset.pantalla==="\
true"&&!z?0:he)+"px"),f.style.setProperty("--abajo",Math.round(Math.max(0,Pe))+"px")}function st(o,E){let z=c("falta");if(z.hidden=!o,z.dataset.bien="false",Da(z,o),E){Ya(window.innerWidth<900?as[E]:"mic");let he=c(E);he.
scrollIntoView({block:"center",behavior:G?"auto":"smooth"}),setTimeout(()=>he.focus({preventScroll:!0}),G?0:350)}}let Ko=0;function vt(o,E){st(o),c("falta").dataset.bien=String(E),clearTimeout(Ko),Ko=setTimeout(()=>{c("f\
alta").textContent===o&&st("")},E?8e3:25e3)}let on=null;function gt(o,E,z){let he=null;c("hoja").hidden&&(on=document.activeElement),c("hoja-t").textContent=o,c("hoja-c").innerHTML=E;let Pe=c("hoja-b");Pe.textContent="",
(z||[["Entendido",Ia,"fuerte"]]).forEach(([Ue,ta,ha,ma])=>{let wa=document.createElement("button");ma&&(he=wa),wa.type="button",wa.textContent=Ue,wa.className=ha==="fuerte"?"cb-fuerte":"cb-suave",wa.onclick=ta,Pe.appendChild(
wa)}),c("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),(he||Pe.lastChild).focus({preventScroll:!0})}function Ia(){c("hoja").hidden=!0,Bn(!1),on&&on.focus&&on.focus({preventScroll:!0})}function ka(){
r();let o=M==="aire",E=o||M==="volviendo",z=M==="graba",he=z&&Ta.enPausa(),Pe=Ta.para()==="grabar";f.dataset.fase!==M&&(f.dataset.fase=M,va.alDia()),f.dataset.pausa=String(he),c("para").hidden=M!=="lista",f.dataset.mic=C?
x?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",E),Da(c("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:he?"En pausa":"Grabando"}[M]),
c("reloj").hidden=!E&&!z;let Ue=c("mic");Ue.querySelector(".cb-i").innerHTML=(C?x:te)?la.micno:la.mic;let ta=Ce?"Abriendo…":C?E||z?x?"Hablar":"Silenciar":"Cerrar":oe&&M!=="lista"?"Buscando tu micrófono…":te||M!=="li\
sta"?"Abrir micrófono":"Probar micrófono";Da(Ue.querySelector("b"),ta),c("prueba").hidden=!C||M!=="lista"||Pe,c("listos").hidden=M!=="lista"||Pe,Da(c("m-donde"),E?"Sale al aire":z?"Queda en tu grabación":"Fuera del ai\
re solo la oyes tú"),c("m-donde").classList.toggle("cb-sale",E||z),Ae||da(Ge?"Parar la prueba":"Grabar 6 segundos y oírme");let ha=c("aire");ha.classList.toggle("cb-fin",M!=="lista"),Da(ha.querySelector("b"),M==="lista"?
Pe?"Empezar a grabar":"Salir al aire":M==="conectando"?"Cancelar":"Terminar"),Da(ha.querySelector("small"),M==="lista"?Pe?"No sale al aire":"Te escucharán en toda la radio":M==="conectando"?"Todavía no te oyen":z?"Para\
 oírla y guardarla":"La radio sigue con su programación"),c("cambiar").hidden=!o,c("p-entrada").hidden=E,c("entrada-bien").hidden=!J,["kbps","copia"].forEach(Oa=>{c(Oa).disabled=E}),f.querySelectorAll("[data-modo]").forEach(
Oa=>Oa.setAttribute("aria-pressed",String(Oa.dataset.modo===h.modo))),vn(),an(),qa.pintar(),ba.pintar(),Yo(),Ma.pintar(),rn(),ei();let ma=c("titulo").value.trim(),wa=c("habla").value.trim();Da(c("a-prog"),ma?[ma,wa].filter(
Boolean).join(" · "):"Nombre, quién habla y tu clave"),ht.estado()}let ei=()=>{let o=Ea.esperan(),E=(o.length?o[0].nombre+" quiere entrar · ":"")+(Fn?"("+Fn+") ":"")+(M==="aire"||M==="volviendo"?"● AL AIRE · Cabina":
M==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==E&&(document.title=E)};function rn(){let o=ns(),E=o!=null&&o<=10;if(E){if(re||(re=Date.now(),Un([60,80,60])),o<=3.6&&is(o),X&&Date.
now()>=X){ai();return}}else re&&(re=0,ti());f.querySelectorAll("[data-abre]").forEach(Va=>{Va.hidden=!E,E&&Da(Va.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(o)))});let z=M==="graba",he=M==="aire"||M==="vo\
lviendo"||z,Pe=va.queda(),Ue=x&&(Pe>0||!!va.cancion()),ta=x?"":C?!O&&Date.now()-m>2500?"nada":"":Ce?"":"sin";f.querySelectorAll("[data-llave]").forEach(Va=>{Va.hidden=!he;let Lt=String(x);Va.dataset.cerrado!==Lt&&(Va.dataset.
cerrado=Lt,Va.firstChild.innerHTML=x?la.micno:la.mic);let Zn=Ea.privado();Va.toggleAttribute("data-nadie",!!ta&&!Zn),Da(Va.querySelector("b"),Zn?"Hablan en privado":x?"Micrófono cerrado":ta==="sin"?"Sin micrófono":ta?"\
No entra tu voz":z?"Tu voz se graba":"Te oyen"),Da(Va.querySelector("small"),Zn?"Toca para volver al programa":x?"Toca para hablar":ta==="sin"?"Conéctalo: vuelve solo":ta?"Revisa tu micrófono":"Toca para silenciar tu v\
oz")});let ha=c("alfin"),ma=c("voz-on"),wa=ba.activa();if(ma.hidden=wa==="natural"||wa==="locutor",ha.hidden=!he||!x||E||!(Ue||U),ha.setAttribute("aria-pressed",String(U)),Da(ha,(U?"Hablas al terminar":"Hablar al termina\
r")+(ma.hidden?" la canción":"")+(U&&Pe?" · "+Math.floor(Pe/60)+":"+String(Math.floor(Pe%60)).padStart(2,"0"):"")),!ma.hidden){let Va=ba.nombre(),Lt=/^voz/i.test(Va)?Va:"Voz: "+Va;ma.dataset.t!==Lt&&(ma.dataset.t=Lt,ma.
innerHTML=Lt+la.quitar,ma.setAttribute("aria-label",Lt+". Quitar el efecto"))}let Oa=c("son-on"),Za=ba.son.fondo();if(Oa.hidden=!Za&&!ba.son.largo(),!Oa.hidden){let Va=Za?"Fondo: "+Za.n:"Parar sonidos";Oa.dataset.t!==Va&&
(Oa.dataset.t=Va,Oa.innerHTML=Va+la.quitar,Oa.setAttribute("aria-label",Za?Va+". Quitar":Va))}let Ct=c("inv-on"),It=Ea.dentro();Ct.hidden=!It.length||f.dataset.vista==="mic"||window.innerWidth>=900,Ct.hidden||(Da(Ct.firstChild,
Array.from(It[0].nombre)[0].toUpperCase()),Da(Ct.lastChild,It.length>1?It[0].nombre+" y "+(It.length-1)+" más":It[0].nombre));let rs=+!c("llega").hidden+ +!c("secreto").hidden;c("otra-on").hidden=!at.puesta(),c("chips").
hidden=ha.hidden&&ma.hidden&&Oa.hidden&&Ct.hidden&&!at.puesta(),f.dataset.extra=rs?"3":String(Math.min(3,(E?2:+!c("chips").hidden)+ +!c("mini").hidden+ +!c("oye").hidden))}setInterval(()=>{St.tic(),Gr(),rn(),$a.rotular(),
$n(),ht.estado();let o=new Date;if(Da(c("hora"),(o.getHours()%12||12)+":"+String(o.getMinutes()).padStart(2,"0")+(o.getHours()<12?" a. m.":" p. m.")),Yr(),M==="lista"&&(an(),ts()),_||M==="graba"){let he=Or(_?(Date.now()-
_)/1e3:Ta.dura());Da(c("reloj"),he),Da(c("vivito"),he),_||Ta.pintar()}let E=c("senal"),z=se&&se.ws?se.ws.bufferedAmount:0;if(E.hidden=M!=="aire",M==="aire"){let he=z>h.kbps*125*4;Da(E,pe?"Sin confirmar":he?"Internet lent\
o: puede cortarse":"Conexión buena"),E.dataset.tono=he||pe?"mal":"bien"}},500);function ts(){let o=!!c("clave").value;try{o=o||c("clave").matches(":-webkit-autofill")}catch{}let E={mic:!!C&&oa||te,titulo:!!c("titulo").value.
trim(),clave:J||o&&!!c("usuario").value.trim()};f.querySelectorAll("[data-ir]").forEach(z=>{let he=String(E[z.dataset.ir]);z.dataset.si!==he&&(z.dataset.si=he,z.setAttribute("aria-label",z.textContent+(E[z.dataset.ir]?":\
 listo":": falta")))})}function ut(o){if(!o&&Ea.privado()&&(Ea.secreto(!1),!x))return;U=!1,X=re=0,ti(),x=o,o||(m=Date.now()),fe&&K(Ye,o?0:1,.012);let E=!o&&Wo()&&!!C&&Ma.radio()&&Ma.suena()&&!qa.oye()&&!wn;E&&Ma.parar(),
pa=0,va.alDia(),ka(),!o&&R&&Go(),E&&za("Quité la radio para que no se metiera por tu micrófono. Con audífonos puedes volver a ponerla.",!0)}let Jn=()=>!document.hidden||qa.oye(),ns=()=>{if(!U||!x||!Jn())return null;if(X)
return Math.max(0,(X-Date.now())/1e3);let o=va.queda();return o>0?o:null};function ai(){ut(!1),za(M==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),Un([220])}function os(){
if(U){if(!Jn()){U=!1,L&&(L.cerro=!0),rn();return}re&&Date.now()-re>3500?ai():(X=Date.now()+5e3,re=re||Date.now(),rn())}}function ti(){if(W){try{W.disconnect()}catch{}W=null}}function is(o){W||!w||!qa.oye()||(W=fe.createGain(),
W.gain.value=.14,W.connect(w),[3,2,1].forEach(E=>{let z=fe.currentTime+o-E;if(z<fe.currentTime)return;let he=fe.createOscillator(),Pe=fe.createGain();he.frequency.value=E>1?880:1320,Pe.gain.setValueAtTime(0,z),Pe.gain.linearRampToValueAtTime(
1,z+.01),Pe.gain.exponentialRampToValueAtTime(.001,z+.16),he.connect(Pe),Pe.connect(W),he.start(z),he.stop(z+.18)}))}f.querySelectorAll("[data-abre-ya]").forEach(o=>{o.onclick=()=>ut(!1)}),f.querySelectorAll("[data-abre-\
no]").forEach(o=>{o.onclick=()=>{ut(!0),za("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let Yn=()=>{C?ut(!x):c("mic").click()};if(f.querySelectorAll("[data-llave]").forEach(o=>{o.onclick=Yn}),c("inv-on").
onclick=()=>Ya("mic"),f.querySelectorAll("[data-espacio]").forEach(o=>{o.onclick=()=>Ya(o.dataset.espacio)}),c("alfin").onclick=()=>{U=!U,va.alDia(),rn()},c("otra-on").onclick=()=>at.quitar(),c("voz-on").onclick=()=>ba.quitar(),
c("son-on").onclick=()=>{ba.son.largo()&&!ba.son.fondo()?ba.son.pararTodo():ba.son.pararFondo()},c("e-probar").onclick=()=>ga(),c("mic").onclick=async()=>{if(!C){await Z()&&(te=!1,M==="graba"&&ut(!1),ka(),_a("Habla para \
probar: el fuego se mueve con tu voz.","bien"),qa.abierto());return}if(M==="lista"){ae(),qa.cerrado(),te=!0,_a("Micrófono cerrado: si sales así, no te oyen."),ka();return}Yn()},c("aire").onclick=_t,c("grabarme").onclick=
ga,c("entrada").addEventListener("submit",o=>{o.preventDefault(),Na()}),c("ver").onclick=o=>{let E=c("clave"),z=E.type==="password";E.type=z?"text":"password",o.currentTarget.setAttribute("aria-pressed",String(z)),o.currentTarget.
setAttribute("aria-label",z?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(o=>c(o).addEventListener("input",()=>{J=!1,c("entrada-bien").hidden=!0,Nt(o==="usuario"&&/@/.test(c("usuario").value)?"Ese p\
arece el usuario del panel. Aquí va el de locutor.":"","ojo"),st("")})),c("titulo").addEventListener("input",()=>{h.titulo=c("titulo").value,q(),st(""),vn()}),c("habla").addEventListener("input",()=>{h.habla=c("habla").
value,q()}),c("cambiar").onclick=()=>{Ro(),No(),h.emisiones&&h.emisiones[0]&&(Object.assign(h.emisiones[0],{t:h.titulo,h:h.habla}),q());let o=c("cambiar");o.textContent="Cambiado",setTimeout(()=>{o.textContent="Cambiar l\
o que ven los oyentes"},1800)},c("cual").onchange=o=>{t=o.target.value,oe=null,p=0,ee=k.has(o.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),C&&Z()},f.querySelectorAll(
"[data-modo]").forEach(o=>{o.onclick=()=>{h.modo=o.dataset.modo,q(),D(),ka(),C&&Z()}}),c("vol").oninput=o=>{h.vol=Number(o.target.value),q(),fe&&K(be,h.vol/100)},c("kbps").onchange=o=>{h.kbps=Number(o.target.value),q()},
c("copia").onchange=o=>{h.copia=o.target.checked,q()},c("anuncia").onchange=o=>{h.anuncia=o.target.checked,q()},f.querySelectorAll("[data-ver]").forEach(o=>{o.onclick=()=>Ya(o.dataset.ver)}),f.querySelectorAll(".cb-lados\
 button").forEach(o=>{o.onclick=()=>Ya(o.dataset.lado)}),["centro","derecha"].forEach(o=>f.querySelectorAll(".cb-pest [data-"+o+"]").forEach(E=>{E.onclick=()=>nn(o,E.dataset[o])})),f.querySelector(".cb-alto a").addEventListener(
"click",o=>{window.innerWidth<900&&["programa","radio","reportes"].includes(f.dataset.vista)&&(o.preventDefault(),Ya("mic"))}),window.ResizeObserver){let o=new ResizeObserver(En),E=f.querySelector(".cb-izq");o.observe(f.
querySelector(".cb-barra")),o.observe(f.querySelector(".cb-alto")),new ResizeObserver(()=>f.style.setProperty("--izq",E.offsetHeight+"px")).observe(E)}window.addEventListener("resize",Wn),window.visualViewport&&["resize",
"scroll"].forEach(o=>window.visualViewport.addEventListener(o,En)),f.querySelectorAll("[data-ir]").forEach(o=>{o.onclick=()=>{o.dataset.ir==="mic"?(Ya("mic"),C||c("mic").click()):st("",o.dataset.ir)}}),f.addEventListener(
"click",o=>{let E=o.target.closest("[data-hoja]");if(E){let[z,he]=ul(e,d)[E.dataset.hoja];gt(z,he)}else o.target.id==="cb-hoja"&&M!=="conectando"&&Ia()}),document.addEventListener("keydown",o=>{if(o.key==="Escape"&&!c("h\
oja").hidden&&M!=="conectando"){Ia();return}if(o.key==="Tab"&&!c("hoja").hidden){let he=[...c("hoja").querySelectorAll("button, a[href], input, select, textarea")].filter(Ue=>!Ue.disabled&&Ue.offsetParent),Pe=he.indexOf(
document.activeElement);if(!he.length)return;(Pe<0||Pe===(o.shiftKey?0:he.length-1))&&(o.preventDefault(),he[o.shiftKey?he.length-1:0].focus());return}if(c("hoja").hidden&&(Ta.tecla(o)||rt.tecla(o)||Ea.tecla(o)||At.tecla(
o))||Ta.abierta()||rt.abierta()||Ea.abierta()||At.abierta())return;let E=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!=="range",z=!o.ctrlKey&&!o.metaKey&&!o.altKey&&!E&&c(
"hoja").hidden;if((o.key==="m"||o.key==="M")&&z&&!o.repeat&&C&&M!=="lista"){Yn();return}if((o.key==="p"||o.key==="P")&&z&&!o.repeat&&M==="graba"){Ta.alternar();return}if((o.key==="e"||o.key==="E")&&z&&C){ba.tecla(!0);return}
if(o.shiftKey&&z&&!o.repeat&&!va.abierta()&&/^Digit[1-9]$/.test(o.code)){o.preventDefault(),ba.son.favorito(Number(o.code.slice(5))-1);return}!o.ctrlKey&&!o.metaKey&&!o.altKey&&c("hoja").hidden&&(va.abierta()||!E)&&va.tecla(
o)||va.abierta()||(o.key==="o"||o.key==="O")&&!o.ctrlKey&&!o.metaKey&&!o.altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&c("hoja").hidden&&qa.alternar()}),document.addEventListener("keyup",o=>{
(o.key==="e"||o.key==="E")&&ba.tecla(!1)}),window.addEventListener("blur",()=>ba.tecla(!1)),Ba(),c("titulo").value=h.titulo||"",c("habla").value=h.habla||"",c("vol").value=h.vol,c("kbps").value=String(h.kbps),c("copia").
checked=h.copia!==!1,c("anuncia").checked=h.anuncia!==!1,h.usuario&&(c("usuario").value=h.usuario,c("usuario").autocomplete="username",c("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.
hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&_a("Estás en la dirección antigua. Mejor abre la cabina en "+e.officialHost+".","ojo");let ni=Ni({$:c,WEB:Hn,hoja:gt,cerrarHoja:Ia,avisar:o=>vt(o,!0),alAire:()=>M===
"aire"||M==="volviendo"});Ka&&dn()&&vt("La abriste desde su ícono. Para seguir hablando mientras usas otras aplicaciones, ábrela en Safari.",!0),nn("centro","musica"),nn("derecha","sonidos"),ka(),Rt(),setTimeout(()=>{ht.
abrir("mensajes"),Ea.mira()},1200),window.__afCabina={fase:()=>M,mudo:()=>x,confirmada:()=>De,nivel:()=>Ha,sale:()=>qe,mesa:()=>va._(),efectos:()=>ba._(),parar:()=>ba.son.pararTodo(.1),audifonos:()=>qa._(),ausencia:()=>$a.
_(),marcos:()=>ht._(),grabadora:()=>Ta._(),programas:()=>rt._(),invitados:()=>Ea._(),diario:()=>St._(),radio:()=>At._(),oir:()=>Ma._(),directo:()=>Re?Re.gain.value:null,opciones:()=>Object.assign({},h)}}var qo="af:escribenos",Lo="af:escribenos:mas";var Nr=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],dl="Escribe tu respuesta",fl={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},Ir='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',pl='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',ml='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',bl='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',hl=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${bl}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${Nr.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${Ir}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${ml}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function Vr(e){let a=document.documentElement,s={},T=$=>{try{return localStorage.getItem($)||s[$]||""}catch{return s[$]||""}},d=($,ye)=>{s[$]=ye;try{ye?localStorage.setItem($,ye):localStorage.removeItem($)}catch{}},
j=T(qo),S={};try{S=JSON.parse(T(Lo)||"{}")||{}}catch{}let u=$=>{Object.assign(S,$),d(Lo,JSON.stringify(S))},b=null,f=!1,c="saludo",h={},I=new Map,F=0,A=new Set,q=0,M=!1,le=!1,te=600,U=!0,X={},re=!1,W=null,w=$=>b.querySelector(
$),L=()=>window.innerWidth<760;function x($,ye,be){let xe=new AbortController,Ne=setTimeout(()=>xe.abort(),15e3),na={};return j&&(na["X-Conversacion"]=j),ye&&(na["Content-Type"]="application/json"),fetch(e.api+(be||""),{
method:$,mode:"cors",credentials:"omit",cache:"no-store",headers:na,body:ye?JSON.stringify(ye):void 0,signal:xe.signal}).then(Ye=>(Ye.status===204?Promise.resolve({}):Ye.json().catch(()=>({}))).then(ia=>{if(!Ye.ok){let Ee=new Error(
ia.message||"No se pudo. Prueba otra vez en un momento.");throw Ee.suyo=!0,Ee}return ia})).finally(()=>clearTimeout(Ne))}let _=()=>{let $=0;return I.forEach(ye=>{$=Math.max($,ye.id)}),$},ue=()=>{let $=0;return I.forEach(
ye=>{!ye.mio&&ye.id>(S.visto||0)&&$++}),$};function de($,ye){ye&&(I=new Map);let be=ue();if(($.mensajes||[]).forEach(xe=>I.set(xe.id,xe)),F=$.vistoHasta||0,A=new Set($.atendidos||[]),$.maximo&&(te=$.maximo),U=$.abierto!==
!1,b){w(".af-c-saludo").textContent=$.saludo||"";let xe=w(".af-c-preg"),Ne=xe.hidden?"":xe.querySelector("span").textContent;xe.hidden=!$.pregunta||!U,xe.querySelector("span").textContent=$.pregunta||"",!$.pregunta&&c===
"opinion"&&Oe("saludo"),$.pregunta&&$.pregunta!==Ne&&f&&se(),!S.nombre&&$.nombre&&u({nombre:$.nombre,lugar:$.lugar||""}),ke()}ue()>be&&!f&&e.aviso("Te contestaron en la radio"),J()}function Se($){if(clearTimeout(q),M||document.
hidden)return Be();M=!0;let ye=_();x("GET",null,!$&&ye?"?desde="+ye:"").then(be=>{de(be,$),f&&We("")},be=>{f&&$&&!I.size&&We(navigator.onLine===!1?"Este equipo está sin internet.":be.suyo?be.message:"No se pudo abrir la\
 conversación. Seguimos intentando.")}).then(()=>{M=!1,Be()})}function Be(){if(clearTimeout(q),document.hidden)return;let $=f?6e3:j&&Date.now()-(S.escribio||0)<108e5?3e4:0;$&&(q=setTimeout(Se,$))}let De=$=>{let ye=new Date(
$),be=ye.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return ye.toDateString()===new Date().toDateString()?be:ye.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+be},We=$=>{let ye=w(".af-c-\
mal");ye.hidden=!$,ye.textContent=$||""},pe=()=>{let $=w(".af-c-lista");return $.scrollHeight-$.scrollTop-$.clientHeight<60},se=()=>{let $=w(".af-c-lista");$.scrollTop=$.scrollHeight};function ke(){let $=pe(),ye=w(".af-c\
-mens"),be=[...I.values()].sort((Ne,na)=>Ne.id-na.id),xe=JSON.stringify([be.map(Ne=>Ne.id),F,[...A],X]);if(w(".af-c-fuera").hidden=!be.length,w(".af-c-pie").hidden=!U,ye.dataset.huella!==xe){ye.dataset.huella=xe,ye.textContent=
"";for(let Ne of be){let na=document.createElement("div"),Ye=document.createElement("p"),ia=document.createElement("small");if(na.className="af-c-m "+(Ne.mio?"mio":"suyo"),Ye.textContent=Ne.texto,ia.textContent=Ne.mio?[fl[Ne.
tipo]||"",De(Ne.cuando),A.has(Ne.id)?"Atendido":Ne.id<=F?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+De(Ne.cuando),na.append(Ye,ia),ye.append(na),X[Ne.id]){let Ee=document.createElement("p");Ee.className=
"af-c-urge",/988/.test(X[Ne.id])?Ee.innerHTML=Ir:Ee.textContent=X[Ne.id],ye.append(Ee)}}$&&se()}}function J(){let $=document.getElementById("af-escribe"),ye=f?0:ue();if(!$)return;$.classList.toggle("af-nuevo",!!ye);let be=$.
querySelector("small"),xe=ye?"Te contestaron. Toca para leer":"Saluda o pide oración";be.textContent!==xe&&(be.textContent=xe)}function we(){let $=document.getElementById("af-envivo"),ye=a.classList.contains("af-envivo")&&
$&&!$.hidden?[$.querySelector("b"),$.querySelector("span")].map(Ne=>Ne?Ne.textContent.trim():"").filter(Boolean).join(" · "):"",be=ye?"En vivo: "+ye:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",xe=document.
getElementById("af-c-sub");xe.textContent!==be&&(xe.textContent=be),b.classList.toggle("af-c-suena",e.sonando())}function Oe($){c=$,b.querySelectorAll("[data-tipo]").forEach(be=>be.setAttribute("aria-pressed",String(be.dataset.
tipo===$)));let ye=Nr.find(be=>be[0]===$);w("textarea").placeholder=ye?ye[2]:dl,w(".af-c-pie > .af-c-urge").hidden=$!=="oracion",w("select").value=h[$]||($==="oracion"?"no":"nombre"),w(".af-c-preg").classList.toggle("on",
$==="opinion"),pe()&&requestAnimationFrame(se)}function Ke(){let $=S.sabe&&!re;w(".af-c-quien").hidden=!!$,w(".af-c-soy").hidden=!$,w(".af-c-soy span").textContent=[S.nombre,S.lugar].filter(Boolean).join(" · ")||"Escrib\
es sin nombre",w(".af-c-soy button").textContent=S.nombre?"Cambiar":"Poner mi nombre",w("[name=nombre]").value=S.nombre||"",w("[name=lugar]").value=S.lugar||""}function aa(){let $=w("textarea");$.style.height="auto",$.style.
height=Math.min($.scrollHeight,132)+"px";let ye=$.value.length,be=w(".af-c-van");be.hidden=ye<te-100,be.textContent=ye>te?"Te pasaste por "+(ye-te)+" letras.":"Te quedan "+(te-ye)+" letras.",be.classList.toggle("mucho",ye>
te)}function ea(){let $=window.visualViewport;if(!$||!f)return;let ye=L()&&window.innerHeight-$.height>130&&$.scale<1.1;b.classList.toggle("af-c-teclado",ye),b.style.setProperty("--abajo",ye?Math.max(0,window.innerHeight-
$.height-$.offsetTop)+"px":"0px"),b.style.setProperty("--alto",ye?Math.round($.height-6)+"px":""),ye&&se()}function Xe(){let $=w("textarea"),ye=$.value.trim();if(le)return;if(!ye){We("Escribe algo primero."),$.focus();return}
if(ye.length>te)return;if(!j){let Ne=crypto.getRandomValues(new Uint8Array(32));j=btoa(String.fromCharCode(...Ne)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),d(qo,j)}let be=w("[name=nombre]").value.trim(),xe=w(
"[name=lugar]").value.trim();le=!0,b.classList.add("af-c-manda"),We(""),x("POST",{texto:ye,tipo:c,nombre:be,lugar:xe,lectura:w("select").value,web:w(".af-c-web").value}).then(Ne=>{Ne.mensaje&&(I.set(Ne.mensaje.id,Object.
assign({mio:!0,tipo:c,texto:ye,cuando:new Date().toISOString()},Ne.mensaje)),Ne.ayuda&&(X[Ne.mensaje.id]=Ne.ayuda)),$.value="",u({escribio:Date.now(),nombre:be,lugar:xe,sabe:!0}),re=!1,Ke(),aa(),c==="opinion"&&Oe("saludo"),
ke(),se()},Ne=>We(Ne.suyo?Ne.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{le=!1,b.classList.remove(
"af-c-manda"),Be()})}function me($){let ye=w(".af-c-fuera");if($==="pide"){ye.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No<\
/button>',se();return}let be=()=>{ye.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if($==="no")return be();x("DELETE").then(()=>{j="",d(qo,""),S={},d(Lo,""),I=new Map,X={},be(),Ke(),
ke(),J(),e.aviso("Tu conversación se borró")},xe=>{be(),We(xe.suyo?xe.message:"No se pudo borrar. Prueba otra vez.")})}function fe(){let $=document.createElement("div");$.innerHTML=hl,b=$.firstElementChild,document.body.
append(b);let ye=document.createElement("div");ye.id="af-c-sombra",ye.onclick=H,b.before(ye),b.addEventListener("click",be=>{let xe=be.target.closest("button");xe&&(xe.classList.contains("af-c-x")?H():xe.classList.contains(
"af-c-radio")?(e.tocar(),setTimeout(we,300)):xe.dataset.tipo?(Oe(xe.dataset.tipo),L()||w("textarea").focus()):xe.dataset.borra?me(xe.dataset.borra):xe.parentNode.classList.contains("af-c-preg")?(Oe("opinion"),w("textarea").
focus()):xe.parentNode.classList.contains("af-c-soy")&&(re=!0,Ke(),w("[name=nombre]").focus()))}),w("form").addEventListener("submit",be=>{be.preventDefault(),Xe()}),w("textarea").addEventListener("input",()=>{aa(),We("")}),
w("textarea").addEventListener("keydown",be=>{be.key==="Enter"&&!be.shiftKey&&!be.isComposing&&!L()&&(be.preventDefault(),Xe())}),w("select").addEventListener("change",()=>{h[c]=w("select").value}),b.addEventListener("ke\
ydown",be=>{be.key==="Escape"&&(be.stopPropagation(),H())}),window.visualViewport&&["resize","scroll"].forEach(be=>window.visualViewport.addEventListener(be,ea)),Oe("saludo"),Ke()}function ze(){if(f)return;b||fe(),W=document.
activeElement,f=!0;let $=document.getElementById("af-toast");$&&$.classList.remove("show"),b.hidden=!1,a.classList.add("af-chat-abierto"),we(),ke(),se(),J(),ea(),L()?b.querySelector(".af-c-x").focus({preventScroll:!0}):w(
"textarea").focus(),ve(),Se(!0)}function H(){f&&(ve(),f=!1,b.hidden=!0,a.classList.remove("af-chat-abierto"),J(),Be(),W&&W.focus&&W.focus({preventScroll:!0}))}function ve(){let $=_();$>(S.visto||0)&&u({visto:$})}function Re(){
if(document.getElementById("af-escribe"))return;let $=document.querySelector(".public-page .radio-control-play-button");if(!$)return;let ye=document.createElement("button");ye.id="af-escribe",ye.type="button",ye.innerHTML=
pl+'<span><b>Escríbenos</b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>',ye.onclick=ze,$.after(ye),J()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(
q);return}(f||j&&Date.now()-(S.escribio||0)<108e5)&&Se()}),setInterval(()=>{f&&(we(),ve())},1e3),j&&Se(!0),{poner:Re,abrir:ze,cerrar:H,abierta:()=>f,ocupado:()=>f||!!(b&&w("textarea").value.trim())}}var zo="af:oyente",vl="af:escribenos";var Br="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",Ur=e=>{let a=new Uint8Array(e);return(window.crypto||window.msCrypto).getRandomValues(a),Array.from(a,s=>Br[s%Br.length]).join("")};function gl(e,a){let s=/iPad/.
test(e)||/Macintosh/.test(e)&&a>1,T=/Android/.test(e);return{tipo:s||T&&!/Mobile/.test(e)?"tableta":T||/iPhone|iPod/.test(e)?"telefono":"computadora",sistema:s?"iPad":/iPhone|iPod/.test(e)?"iPhone":T?"Android":/CrOS/.test(
e)?"ChromeOS":/Windows/.test(e)?"Windows":/Macintosh/.test(e)?"Mac":/Linux/.test(e)?"Linux":""}}function Hr(e){let a={},s=U=>{try{return localStorage.getItem(U)||a[U]||""}catch{return a[U]||""}},T=s(zo),d="",j="",S=0,u=0,
b=0,f=0,c=!1,h=!navigator.webdriver&&!!window.fetch,I=0;/^[A-Za-z0-9_-]{32}$/.test(T)||(T="");let F=()=>{if(!T){T=Ur(32),a[zo]=T;try{localStorage.setItem(zo,T)}catch{}}return T},A=gl(navigator.userAgent,navigator.maxTouchPoints||
0),q="";try{q=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}function M(U,X){b=Date.now();let re={aparato:F(),rato:j,s:Math.round(S),zona:q,tipo:A.tipo,sistema:A.sistema,en:e.en(),fin:!!U};d&&(re.pase=d);let W=!X&&
!c?s(vl):"",w={"Content-Type":"text/plain"};W&&(w["X-Conversacion"]=W);let L=j;try{fetch(e.api,{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",keepalive:!W,headers:w,body:JSON.stringify(re)}).then(x=>{x.ok?
(I++,W&&L===j&&(c=!0)):(x.status===404||x.status===403)&&(h=!1)},()=>{})}catch{}}function le(U){j&&b&&M(!0,U),j="",S=b=f=0,c=!1}function te(){if(!h)return;let U=Date.now();e.suena()?(j?S+=Math.min(6e4*1.5,U-u)/1e3:(j=Ur(
16),S=0),f=0,(b?U-b>=6e4:S>=4)&&M()):j&&(f||(f=U),(!e.quiere()||U-f>9e4)&&le()),u=U}return setInterval(te,1e3),window.addEventListener("pagehide",()=>{h&&(te(),le(!0))}),{pase:U=>{let X=typeof U=="string"&&U.length<=200?
U:"";X&&X!==d&&(d=X,j&&b&&M())},_:()=>({rato:j,s:S,mando:b,mandados:I,conto:c,sirve:h,pase:!!d,aparato:A,zona:q})}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="39";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var p="";try{var k=location.ancestorOrigins;k&&k.length&&(p=k[0])}catch{}if(!p)try{p=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(p)?p:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(p){p.preventDefault(),window.__afInstallPrompt=
p;var k=document.getElementById("af-cta-install");k&&k.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),T=/[?&]afforce=1/.test(location.search),d=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);d&&document.documentElement.classList.add("af-account");var j="Vol\
vemos en un momento";d||(function(){var p=window.vueComponent;function k(V){return typeof V!="function"?V:function(r,y){try{y.locale="es_ES",y.localeShort="es",y.localeWithDashes="es-US";var D=y.componentProps&&y.componentProps.
player;D&&!D.offlineText&&(D.offlineText=j)}catch{}return V.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return p},set:function(V){p=k(V)}}),p&&(window.vueComponent=
p)}catch{}})();var S=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),u=S&&/[?&]original=1/.test(location.search),b=S&&!u,f=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),c=!d&&/^(embed|history|embed-requests)$/.test(f),h=!d&&/^(podcasts?|ondemand)(\/|$)/.test(f);if(c?document.documentElement.classList.add("af-widget"):h?document.documentElement.classList.add("af-segunda"):!d&&!S&&
document.documentElement.classList.add("af-radio"),f==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(b){document.documentElement.classList.add("af-cabina");var I=function(){var p=document.
getElementById("webdj");return p&&(p.id="webdj-original",p.hidden=!0),!!p};if(!I()){var F=new MutationObserver(function(){I()&&F.disconnect()});F.observe(document.documentElement,{childList:!0,subtree:!0})}}var A=(function(){
try{return window.self!==window.top}catch{return!0}})();A&&document.documentElement.classList.add("af-embedded");var q=!A&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);q&&document.documentElement.classList.add("af-standalone");var M=!1,le=null,te="";if(A){window.addEventListener("message",function(p){if(!(p.source!==window.parent||p.origin!==e.webOrigin)){var k=p.data;k&&k.af==="we\
b"&&k.tipo==="hola"?M=!0:k&&k.af==="web"&&k.tipo==="pase"&&(te=k.pase,le&&le.pase(te))}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function U(p){if(!M)return!1;try{return window.parent.
postMessage({af:"radio",tipo:"ir",ruta:p},e.webOrigin),!0}catch{return!1}}function X(p){try{window.open(p,"_blank","noopener")}catch{}}(function(){var p=document.querySelector('meta[name="theme-color"]');p||(p=document.createElement(
"meta"),p.name="theme-color",document.head.appendChild(p)),p.content=e.themeColor,d||(document.title=S?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var re=(function(){var p,k,V,r,y=0,
D=!1,B=0,K=0,Z,N,ae,oe,Me,je=[],_e=0,Te=.75,Je=.75,Qe=12,fa=new Float32Array(Qe*3),ya=1e3/30,Ra=!1,Ba="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Pa=["precision highp float\
;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Qe+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*4375\
8.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float f\
bm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float\
 m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Qe+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));",
" float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0\
.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col\
=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.1\
6),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.\
8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function Ua(pa,Sa){var ca=k.createShader(pa);return k.shaderSource(ca,Sa),k.compileShader(ca),k.getShaderParameter(ca,k.COMPILE_STATUS)?ca:(console.warn("[af13]",k.getShaderInfoLog(ca)),null)}function za(){var pa=Ua(k.
VERTEX_SHADER,Ba),Sa=Ua(k.FRAGMENT_SHADER,Pa);if(!pa||!Sa||(V=k.createProgram(),k.attachShader(V,pa),k.attachShader(V,Sa),k.linkProgram(V),!k.getProgramParameter(V,k.LINK_STATUS)))return!1;k.useProgram(V);var ca=k.createBuffer();
k.bindBuffer(k.ARRAY_BUFFER,ca),k.bufferData(k.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),k.STATIC_DRAW);var xa=k.getAttribLocation(V,"p");return k.enableVertexAttribArray(xa),k.vertexAttribPointer(xa,2,k.FLOAT,
!1,0,0),Z=k.getUniformLocation(V,"uTime"),N=k.getUniformLocation(V,"uTrail"),ae=k.getUniformLocation(V,"uAspect"),oe=k.getUniformLocation(V,"uBoost"),r=k.createTexture(),k.bindTexture(k.TEXTURE_2D,r),k.texImage2D(k.TEXTURE_2D,
0,k.RGBA,k.RGBA,k.UNSIGNED_BYTE,ii()),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_S,k.CLAMP_TO_EDGE),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_T,k.CLAMP_TO_EDGE),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_MIN_FILTER,k.LINEAR),
k.texParameteri(k.TEXTURE_2D,k.TEXTURE_MAG_FILTER,k.LINEAR),k.uniform1i(k.getUniformLocation(V,"uMask"),0),k.enable(k.BLEND),k.blendFunc(k.SRC_ALPHA,k.ONE_MINUS_SRC_ALPHA),!0}function ct(pa){if(Me=pa,p=document.createElement(
"canvas"),p.id="af-firetext-canvas",k=p.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!k||!za())return k=null,!1;pa.appendChild(p),Ga(),window.addEventListener("resize",Ga,{passive:!0}),p.addEventListener(
"webglcontextlost",function(ca){ca.preventDefault(),Ra=!0,Aa(),Me.classList.remove("af-arde")}),p.addEventListener("webglcontextrestored",function(){Ra=!1,za()&&(Ga(),a?Wa():document.hidden||Qa())});function Sa(ca,xa){var Fa=Me.
getBoundingClientRect(),ot=(ca-Fa.left)/Fa.width,v=1-(xa-Fa.top)/Fa.height;ot<-.1||ot>1.1||v<-.1||v>1.1||(je.unshift({x:ot,y:v,s:1}),je.length>Qe&&(je.length=Qe),_e=performance.now())}return window.addEventListener("poin\
termove",function(ca){Sa(ca.clientX,ca.clientY)},{passive:!0}),window.addEventListener("touchmove",function(ca){var xa=ca.touches[0];xa&&Sa(xa.clientX,xa.clientY)},{passive:!0}),!0}function Ga(){if(p){var pa=Math.min(window.
devicePixelRatio||1,s?3:2),Sa=p.clientWidth||700,ca=p.clientHeight||350;p.width=Math.round(Sa*pa),p.height=Math.round(ca*pa),k.viewport(0,0,p.width,p.height),ae&&(k.useProgram(V),k.uniform1f(ae,Sa/ca))}}function Ha(pa){if(D&&
(T?y=setTimeout(function(){Ha(performance.now())},50):y=requestAnimationFrame(Ha),!(!T&&pa-K<ya))){K=pa,B||(B=pa);var Sa=(pa-B)/1e3;Te+=(Je-Te)*.06,pa-_e>2200&&(je.unshift({x:.5+.38*Math.sin(Sa*.5),y:.62+.18*Math.sin(Sa*
.33+1.7),s:.6}),je.length>Qe&&(je.length=Qe));for(var ca=0;ca<Qe;ca++){var xa=je[ca];xa?(xa.s*=.945,fa[ca*3]=xa.x,fa[ca*3+1]=xa.y,fa[ca*3+2]=xa.s):fa[ca*3+2]=0}k.uniform1f(Z,Sa),k.uniform1f(oe,Te),k.uniform3fv(N,fa),k.drawArrays(
k.TRIANGLE_STRIP,0,4),Me.classList.add("af-arde")}}function Qa(){D||!k||Ra||(D=!0,K=0,T?y=setTimeout(function(){Ha(performance.now())},30):y=requestAnimationFrame(Ha))}function Aa(){T||(D=!1,y&&(cancelAnimationFrame(y),clearTimeout(
y)),y=0)}function Wa(){!k||Ra||(k.uniform1f(Z,6),k.uniform1f(oe,.9),fa[0]=.5,fa[1]=.6,fa[2]=.9,k.uniform3fv(N,fa),k.drawArrays(k.TRIANGLE_STRIP,0,4),Me.classList.add("af-arde"))}return{mount:function(pa){pa.setAttribute(
"role","img"),pa.setAttribute("aria-label","Avivando el Fuego"),pa.innerHTML=Xn("grande");var Sa=!1;try{Sa=ct(pa)}catch{}Sa&&(a?Wa():Qa())},play:function(){a||Qa()},pause:Aa,setIntensity:function(pa){Je=.55+Math.max(0,Math.
min(1,pa))*.75}}})(),W=(function(){var p=28,k=[],V,r=0,y=!1,D=0;function B(Z){V=document.createElement("div"),V.id="af-viz";for(var N=0;N<p;N++){var ae=document.createElement("span");ae.className="af-viz-bar",V.appendChild(
ae),k.push(ae)}Z.appendChild(V)}function K(){if(y){var Z=0;D+=.06;for(var N=0;N<p;N++){var ae=.45+.4*Math.sin(D+N*.5)*Math.sin(D*.7+N);ae=.15+Math.abs(ae)*.85,k[N].style.transform="scaleY("+ae.toFixed(3)+")",Z+=ae}re.setIntensity(
Z/p||0),T?r=setTimeout(K,90):r=requestAnimationFrame(K)}}return{mount:function(Z){B(Z)},play:function(){y||(y=!0,K())},pause:function(){T||(y=!1,r&&(cancelAnimationFrame(r),clearTimeout(r)),r=0)}}})();function w(p){var k=document.
createElement("div");return k.innerHTML=p.trim(),k.firstChild}var L='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="\
M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',x='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hi\
dden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stro\
ke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',ue='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strok\
e-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r=\
"1"/></svg>',de='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg\
>',Se='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id=\
"af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+ue+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+L+'<span>Minister\
io</span></a><button id="af-cta-share" type="button">'+x+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+_+"<span>Instalar app</span></button></div></header>",Be='<div id="af-np" class="af-ove\
rlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><di\
v id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',De='<div id="af-inst" class="af-overlay"><div class="af-shee\
t af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-ta\
bs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>A\
bre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div>\
<div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li>\
<li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li\
><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',We='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar\
">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button cla\
ss="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel\
" type="button" hidden>Quitar el temporizador</button></div></div>',pe='<div id="af-toast" role="status" aria-live="polite"></div>',se='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del minist\
erio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministr\
y" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+L+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></secti\
on>',ke=(function(){var p=[1e3,2e3,4e3,8e3,15e3,3e4],k=12e3,V=15e3,r=2e4,y="/listen/"+e.shortcode+"/",D="/hls/"+e.shortcode+"/",B={normal:[["mp3",y+"radio.mp3"],["hls",D+"aac_hifi.m3u8"],["aac",y+"ligero.aac"]],ligero:[[
"aac",y+"ligero.aac"],["hls",D+"aac_lofi.m3u8"],["mp3",y+"radio.mp3"]]},K=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,Z={},N=0;(function(){try{var ce=JSON.parse(localStorage.
getItem("af:senal")||"null");ce&&ce.ua===navigator.userAgent&&ce.no.forEach(function(ge){Z[ge]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(Z.mp3=2)})();var ae=null,oe=!1,Me="idle",je=0,_e=0,Te=0,Je=0,Qe=0,fa=0,
ya=0,Ra=-1,Ba=0,Pa=za(),Ua=[];function za(){try{var ce=localStorage.getItem("af:calidad");if(ce==="normal"||ce==="ligero")return ce}catch{}var ge=navigator.connection;return ge&&(ge.saveData||/(^|-)(2g|3g)$/.test(String(
ge.effectiveType||"")))?"ligero":"normal"}function ct(){for(var ce=[],ge=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),Ve=0;Ve<ge.length;Ve++)ge[Ve]&&ce.indexOf(
ge[Ve])<0&&ce.push(ge[Ve]);return ce}function Ga(){for(var ce=B[Pa],ge=0;ge<ce.length;ge++)if(!Z[ce[ge][0]])return ce[ge];return Z={},ce[0]}function Ha(ce){if(oe){Z[Ga()[0]]=ce;for(var ge=0,Ve=B[Pa];ge<Ve.length;ge++)if(!Z[Ve[ge][0]]){
ca();return}g()}}function Qa(){var ce=ct(),ge=Ga(),Ve=ce[_e%ce.length]+ge[1];return ge[0]==="hls"?Ve:Ve+"?af="+Date.now()}function Aa(ce){Me!==ce&&(Me=ce,Wa())}function Wa(){for(var ce=0;ce<Ua.length;ce++)try{Ua[ce](Me)}catch{}}
function pa(){return p[Math.min(Math.max(je,1)-1,p.length-1)]}function Sa(){return ae||(ae=new Audio,ae.preload="none",ae.setAttribute("playsinline",""),ae.addEventListener("playing",xa),ae.addEventListener("timeupdate",
ot),ae.addEventListener("waiting",n),ae.addEventListener("stalled",n),ae.addEventListener("progress",function(){!N&&ae.readyState===0&&(N=setTimeout(function(){ae.readyState===0&&Ha(2)},K))}),ae.addEventListener("error",
function(){ae.getAttribute("src")&&(oe&&Ga()[0]==="hls"?Ha(1):g())}),ae.addEventListener("ended",function(){g()}),ae.addEventListener("pause",P),Fe(),ae)}function ca(){if(clearTimeout(Te),clearTimeout(Je),clearTimeout(N),
Te=N=0,!!oe){if(Sa(),navigator.onLine===!1){Aa("offline");return}Aa(je?"reconnecting":"connecting"),Ba=Date.now()+1500;try{ae.pause()}catch{}ae.src=Qa(),ya=Date.now(),Ra=-1;var ce=null;try{ce=ae.play()}catch{}ce&&ce.catch&&
ce.catch(function(ge){if(oe){var Ve=ge&&ge.name;if(Ve!=="AbortError"){if(Ve==="NotAllowedError"){Aa("tap");return}g()}}}),Je=setTimeout(g,V),l()}}function xa(){clearTimeout(Je),ya=Date.now(),Aa("playing"),Fa(),clearTimeout(
Qe),je&&(Qe=setTimeout(function(){je=0,Wa()},r))}function Fa(){var ce=[];for(var ge in Z)Z[ge]===2&&ce.push(ge);try{ce.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:ce}))}catch{}}function ot(){
var ce=ae.currentTime;ce!==Ra&&(Ra=ce,ya=Date.now(),oe&&(Me==="buffering"||Me==="reconnecting"||Me==="connecting")&&!ae.paused&&Aa("playing"))}var v=0;function n(){v||!oe||Me!=="playing"||ae.readyState>2||(v=setTimeout(function(){
v=0,oe&&Me==="playing"&&ae.readyState<3&&Aa("buffering")},450))}function l(){clearInterval(fa),fa=setInterval(function(){if(!oe){clearInterval(fa),fa=0;return}(Me==="playing"||Me==="buffering")&&Date.now()-ya>k&&g()},2e3)}
function g(){if(oe&&!(Me==="reconnecting"&&Te)){clearTimeout(Je),clearTimeout(Qe),clearTimeout(N);for(var ce in Z)Z[ce]===1&&delete Z[ce];if(je++,_e++,navigator.onLine===!1){Aa("offline");return}Aa("reconnecting"),Te=setTimeout(
ca,pa())}}function P(){!oe||Date.now()<Ba||Me==="reconnecting"&&Te||(clearTimeout(Je),je++,Aa("reconnecting"),Te=setTimeout(ca,je<=1?1500:pa()))}function G(){oe=!0,je=0,_e=0,Sa(),ca(),da||(we.manejar(),we.actualizar())}function ne(){
if(oe=!1,clearTimeout(Te),clearTimeout(Je),clearTimeout(Qe),clearTimeout(N),clearInterval(fa),Te=Je=Qe=fa=0,ae){Ba=Date.now()+1500;try{ae.pause()}catch{}ae.removeAttribute("src");try{ae.load()}catch{}}Aa(ae?"paused":"idl\
e")}function Le(){oe&&Me!=="tap"?ne():G()}function qe(ce){if(!(ce!=="normal"&&ce!=="ligero")){try{localStorage.setItem("af:calidad",ce)}catch{}ce!==Pa&&(Pa=ce,_e=0,oe&&(je=0,ca()),Wa())}}function Fe(){if(!(!ae||da)){var ce=document.
querySelector('.radio-control-volume-slider input[type="range"]');if(ce){var ge=Number(ce.value)/(Number(ce.max)||100);isFinite(ge)&&(ae.volume=Math.max(0,Math.min(1,ge)))}var Ve=document.querySelector(".radio-control-vo\
lume button");if(Ve){var sa=String(Ve.getAttribute("aria-label")||Ve.getAttribute("title")||"").toLowerCase();ae.muted=!!sa&&!/^(silenciar|mute)/.test(sa)}}}function Ze(ce){var ge=ce.closest&&ce.closest(".dropdown");if(ge){
var Ve=ge.querySelector(".dropdown-toggle"),sa=ge.querySelector(".dropdown-menu");Ve&&(Ve.classList.remove("show"),Ve.setAttribute("aria-expanded","false")),sa&&sa.classList.remove("show")}}var ua={connecting:"Conectando\
 con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Ie(){var ce=document.documentElement,ge=oe&&Me!==
"tap";ce.classList.toggle("af-sonando",ge),ce.classList.toggle("af-ocupado",ge&&Me!=="playing");var Ve=document.querySelector(".radio-control-play-button");if(Ve){var sa=ge?"Pausar la radio":"Escuchar la radio",La=ge?Me===
"playing"?"Detener":Me==="offline"?"Sin internet":Me==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";Ve.getAttribute("data-af")!==La&&Ve.setAttribute("data-af",La),Ve.getAttribute("aria-label")!==sa&&(Ve.setAttribute(
"aria-label",sa),Ve.setAttribute("title",sa))}var Na=document.getElementById("af-estado"),it=document.querySelector(".radio-controls");if(!Na&&it&&(Na=w('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),it.
insertAdjacentElement("afterend",Na)),Na){var et=oe?Me==="reconnecting"?je>2?"Se cortó la señal · reconectando sola (intento "+je+")…":"Se cortó la señal · volviendo a conectar…":ua[Me]||"":"";Na.textContent!==
et&&(Na.textContent=et),Na.hidden=!et}var pt=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(pt&&pt.firstChild&&pt.firstChild.nodeType===3){var _t=Pa==="ligero"?"Ahorra datos":"Calidad normal";
pt.firstChild.nodeValue!==_t&&(pt.firstChild.nodeValue=_t)}}function Ae(){document.addEventListener("click",function(ce){var ge=ce.target;if(!(!ge||!ge.closest)){if(ge.closest(".radio-control-play-button")){ce.preventDefault(),
ce.stopImmediatePropagation(),Le();return}var Ve=ge.closest(".radio-control-select-stream .dropdown-item");if(Ve){ce.preventDefault(),ce.stopImmediatePropagation(),qe(/ahorra|ligero|64\s?kbps|\.aac/i.test(Ve.textContent||
"")?"ligero":"normal"),Ze(Ve),Ie();return}ge.closest(".radio-control-volume button")&&setTimeout(Fe,0)}},!0),document.addEventListener("input",function(ce){ce.target&&ce.target.closest&&ce.target.closest(".radio-control-\
volume-slider")&&Fe()},!0),Ge(),Ua.push(function(){Ie(),we.actualizar()})}function Ge(){window.addEventListener("online",function(){oe&&Me!=="playing"&&(je=Math.max(je,1),ca())}),window.addEventListener("offline",function(){
oe&&Me!=="playing"&&(clearTimeout(Te),Te=0,Aa("offline"))});function ce(){document.hidden||!oe||(Me==="reconnecting"||Me==="offline"||ae&&ae.paused&&Me!=="tap"||(Me==="playing"||Me==="buffering")&&Date.now()-ya>k)&&(je=Math.
max(je,1),ca())}document.addEventListener("visibilitychange",ce),window.addEventListener("pageshow",ce),window.addEventListener("focus",ce)}var da=!1;function ga(ce){return da=!0,Ge(),Ua.push(ce),{play:G,pause:ne,audio:Sa,
sonando:function(){return oe&&Me!=="tap"},estado:function(){return Me}}}return{instalar:Ae,prestar:ga,play:G,pause:ne,toggle:Le,pintar:Ie,ponerCalidad:qe,estado:function(){return Me},sonando:function(){return oe&&Me!=="t\
ap"},calidad:function(){return Pa},_audio:function(){return ae},_intento:function(){return je},_forma:function(){return Ga()[0]}}})();function J(p){return String(p||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var we=(function(){var p="mediaSession"in navigator?navigator.mediaSession:null,k="",V=null,r=0;function y(){if(!p)return;function Z(N,ae){
try{p.setActionHandler(N,ae)}catch{}}Z("play",function(){ke.play()}),Z("pause",function(){ke.pause()}),Z("stop",function(){ke.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(N){
Z(N,null)})}function D(){var Z=fe();return V&&(!Z.title||V.at>Date.now()-3e4)&&(Z={title:V.title||Z.title,artist:V.artist||Z.artist,art:V.art||Z.art}),Z}function B(){if(p){var Z=D(),N=J(Z.title)||e.station,ae=J(Z.artist)||
(Z.title?e.station:e.tagline),oe=Z.art||e.logo,Me=N+"|"+ae+"|"+oe,je=p.metadata,_e=!!je&&je.title===N&&je.artist===ae&&!!je.artwork&&je.artwork.length===6;if((Me!==k||!_e)&&typeof window.MediaMetadata=="function")try{p.metadata=
new window.MediaMetadata({title:N,artist:ae,album:e.station,artwork:[96,128,192,256,384,512].map(function(Te){return{src:oe,sizes:Te+"x"+Te}})}),k=Me}catch{}try{p.playbackState=ke.sonando()?"playing":ke.estado()==="idle"?
"none":"paused"}catch{}clearTimeout(r),ke.sonando()&&(r=setTimeout(K,2e4))}}function K(){!window.fetch||!ke.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(Z){return Z.json()}).then(function(Z){
var N=Z&&Z.now_playing&&Z.now_playing.song;N&&(V={title:N.title||N.text||"",artist:N.artist||"",art:N.art||"",at:Date.now()})}).catch(function(){}).then(B)}return{manejar:y,actualizar:B,consultar:K}})();!d&&!S&&ke.instalar(),
window.__afRadio=ke;function Oe(){var p=navigator.userAgent;return/iPhone|iPad|iPod/i.test(p)?"ios":/Android/i.test(p)?"android":"desktop"}var Ke='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="\
2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',aa=(function(){var p=0;function k(Z){var N=String(Z.
title||Z.name||"").trim();return Z.type==="streamer"?/@/.test(N)||!N?"Programa en vivo":N:/^pr[eé]dicas programadas/i.test(N)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(N)?"Adoración y ministración":
/^alabanza y coros/i.test(N)?"Alabanza y coros":N}function V(Z){return new Date(Z).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function r(Z){var N=new Date(Z),ae=new Date,
oe=new Date(Date.now()+864e5);return N.toDateString()===ae.toDateString()?"Hoy":N.toDateString()===oe.toDateString()?"Mañana":N.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(Me){return Me.toUpperCase()})}
function y(Z){var N=[];return Z.slice().sort(function(ae,oe){return ae.start_timestamp-oe.start_timestamp}).forEach(function(ae){var oe=ae.start_timestamp*1e3,Me=Math.ceil(ae.end_timestamp/300)*3e5,je=k(ae),_e=N[N.length-
1];if(_e&&_e.n===je&&oe<=_e.f+6e4){_e.f=Math.max(_e.f,Me);return}N.push({n:je,a:oe,f:Me,vivo:ae.type==="streamer"})}),N}function D(Z){var N=document.getElementById("af-prog-lista"),ae=Date.now(),oe="";N&&(N.textContent="",
y(Z).filter(function(Me){return Me.f>ae}).forEach(function(Me){var je=Me.a<=ae+6e4,_e=je?"Ahora":r(Me.a);if(_e!==oe){var Te=document.createElement("li");Te.className="af-dia",Te.textContent=_e,N.appendChild(Te),oe=_e}var Je=document.
createElement("li"),Qe=document.createElement("b"),fa=document.createElement("span");if(Je.className="af-bloque"+(je?" on":"")+(Me.vivo?" vivo":""),Qe.textContent=Me.n,fa.textContent=(je?"Hasta las ":V(Me.a)+" a ")+V(Me.
f),Je.appendChild(Qe),Je.appendChild(fa),je){var ya=document.createElement("i");ya.style.width=Math.min(100,Math.max(3,(ae-Me.a)/(Me.f-Me.a)*100))+"%",Je.appendChild(ya)}N.appendChild(Je)}),N.children.length||B("Música c\
ristiana las 24 horas."))}function B(Z){var N=document.getElementById("af-prog-lista");if(N){N.textContent="";var ae=document.createElement("li");ae.className="af-dia",ae.textContent=Z,N.appendChild(ae)}}function K(){ve(
"af-prog"),!(Date.now()-p<6e4)&&(p||B("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(Z){return Z.ok?Z.json():Promise.reject()}).then(function(Z){p=
Date.now(),D(Z)}).catch(function(){p=0,B("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:K}})(),ea='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button clas\
s="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',Xe=null;function me(){if(!(d||u||document.
getElementById("af-hero"))){var p=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(c){H(),setInterval(function(){ke.pintar(),we.actualizar()},1500);return}if(b){Rr({CFG:e,letras:Xn(
"chico"),donde:p,limpiarTitulo:J,movil:s,radio:ke.prestar});return}p.insertAdjacentElement("afterbegin",w(Se)),document.body.appendChild(w(ea)),h&&document.getElementById("af-hero").appendChild(w('<a id="af-volver" href=\
"/public/'+e.shortcode+'">Volver a la radio</a>')),document.body.appendChild(w(Be)),document.body.appendChild(w(De)),document.body.appendChild(w(We)),document.body.appendChild(w(pe)),A||document.body.appendChild(w(se)),re.
mount(document.getElementById("af-firetext")),W.mount(document.getElementById("af-viz-mount")),a||W.play();var k=Oe(),V=document.querySelector('.af-tab[data-tab="'+k+'"]'),r=document.querySelector('.af-pane[data-pane="'+
k+'"]');if(V&&V.classList.add("active"),r&&r.classList.add("active"),Xe=Vr({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:Ye,sonando:function(){return ke.sonando()},tocar:function(){ke.toggle()}}),le=Hr(
{api:(window.AF_WEB||e.webOrigin)+"/api/radio/escucha",quiere:function(){return ke.sonando()},suena:function(){return ke.estado()==="playing"},en:function(){return/\bAvivandoApp\b/.test(navigator.userAgent)?"app":M?"web":
"radio"}}),te&&le.pase(te),ye(),H(),ie(),!A&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}be.open()}if(location.hash===
"#escribenos"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Xe.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}
aa.abrir()}if(!A&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}q||ve("af-inst")}}}function fe(){function p(r){var y=document.querySelector(r);return y?(y.
innerText||"").trim():""}var k=document.querySelector("img.album_art"),V=p(".now-playing-title");return V===j&&(V=""),{title:V,artist:p(".now-playing-artist"),art:k?k.src:""}}function ze(){var p=fe();document.getElementById(
"af-np-art").src=p.art||"",document.getElementById("af-np-title").textContent=p.title||"—",document.getElementById("af-np-artist").textContent=p.artist||""}function H(){we.manejar(),we.actualizar(),ke.pintar()}function ve(p){
var k=document.getElementById(p);k&&(p==="af-np"&&(ze(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(ze,1500)),k.classList.add("show"),document.body.style.overflow="hidden")}function Re(p){var k=document.
getElementById(p);k&&(k.classList.remove("show"),document.body.style.overflow="",p==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function $(){window.__afInstallPrompt&&(window.__afInstallPrompt.
prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),ve("af-inst")}function ye(){document.addEventListener("click",function(p){var k=p.target.closest&&p.target.closest("a.album-ar\
t");if(k){p.preventDefault(),ve("af-np");return}if(p.target.closest&&p.target.closest("#af-cta-install")){if(p.preventDefault(),A){X(e.radioUrl+"#instalar");return}$();return}if(p.target.closest&&p.target.closest("#af-ct\
a-share")){p.preventDefault(),Ee();return}if(p.target.closest&&p.target.closest("#af-cta-games")){if(p.preventDefault(),U(e.webGames))return;if(A){X(e.radioUrl+"#juegos");return}be.open();return}if(p.target.closest&&p.target.
closest("#af-cta-ministry")&&U(e.webMinistry)){p.preventDefault();return}if(p.target.closest&&p.target.closest("#af-games-x")){p.preventDefault(),be.close(!0);return}if(p.target.closest&&p.target.closest("#af-games-play")){
p.preventDefault();var V=document.querySelector(".radio-control-play-button");V&&V.click(),setTimeout(be.sync,250);return}if(p.target.closest&&p.target.closest("#af-prog-chip")){p.preventDefault(),aa.abrir();return}if(p.
target.closest&&p.target.closest("#af-timer-chip")){p.preventDefault();var r=document.getElementById("af-timer-cancel");r&&(r.hidden=!Ce.end),ve("af-timer");return}var y=p.target.closest&&p.target.closest(".af-opt");if(y){
Y(parseInt(y.getAttribute("data-min"),10));return}if(p.target.closest&&p.target.closest("#af-timer-cancel")){ee(!1);return}var D=p.target.getAttribute&&p.target.getAttribute("data-close");if(D){Re(D);return}if(p.target.classList&&
p.target.classList.contains("af-overlay")){Re(p.target.id);return}var B=p.target.getAttribute&&p.target.getAttribute("data-tab");if(B){document.querySelectorAll(".af-tab").forEach(function(Z){Z.classList.remove("active")}),
document.querySelectorAll(".af-pane").forEach(function(Z){Z.classList.remove("active")}),p.target.classList.add("active");var K=document.querySelector('.af-pane[data-pane="'+B+'"]');K&&K.classList.add("active")}}),document.
addEventListener("keydown",function(p){p.key==="Escape"&&(Re("af-np"),Re("af-inst"),Re("af-timer"))})}var be=(function(){var p=null,k=!1,V=0;function r(){if(p){var B=He(),K=document.getElementById("af-games-play");K&&(K.
classList.toggle("on",B),K.setAttribute("aria-label",B?"Pausar la radio":"Seguir la radio"));var Z=fe(),N=document.getElementById("af-games-np");N&&(N.querySelector("span").textContent=B?"La radio sigue sonando":"La radi\
o está en pausa",N.querySelector("b").textContent=Z.title?Z.title+(Z.artist?" · "+Z.artist:""):"")}}function y(){if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(p=p||document.getElementById(
"af-games"),!(!p||k)){var B=document.getElementById("af-games-frame");if(!B.firstChild){var K=document.createElement("iframe");K.src=e.gamesUrl,K.title="Juegos del ministerio",K.setAttribute("allow","fullscreen; autoplay\
; gamepad; screen-wake-lock; clipboard-write"),K.setAttribute("allowfullscreen",""),B.appendChild(K)}p.hidden=!1,k=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}r(),
clearInterval(V),V=setInterval(r,2e3)}}function D(B){if(!(!p||!k)&&(p.hidden=!0,k=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(V),V=0,B))try{history.state&&history.state.afGames&&history.back()}catch{}}
return window.addEventListener("popstate",function(){k&&D(!1)}),{open:y,close:D,sync:r}})(),xe=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function Ne(){
for(var p=document.querySelectorAll(".radio-control-select-stream"),k=0;k<p.length;k++)for(var V=document.createTreeWalker(p[k],NodeFilter.SHOW_TEXT,null),r;r=V.nextNode();){var y=(r.nodeValue||"").trim();if(y){for(var D=0;D<
xe.length;D++)if(xe[D][0].test(y)){y!==xe[D][1]&&(r.nodeValue=xe[D][1]);break}}}}var na=0;function Ye(p){var k=document.getElementById("af-toast");k&&(k.textContent=p,k.classList.add("show"),clearTimeout(na),na=setTimeout(
function(){k.classList.remove("show")},3400))}function ia(){var p=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){Ye("Enl\
ace copiado: "+p)},function(){Ye("Comparte: "+p)}):Ye("Comparte: "+p)}function Ee(){var p={title:e.station,text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(p).catch(
function(k){(!k||k.name!=="AbortError")&&ia()});return}ia()}function i(){Xe&&Xe.poner();var p=document.querySelector(".public-page .card .card-body.buttons");if(p){document.getElementById("af-next")||(p.insertAdjacentElement(
"afterbegin",w('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),R="",C()),document.getElementById("af-timer-chip")||(p.appendChild(w('<button id="af-timer-chip" type="button">'+de+"<span>Temporizador</s\
pan></button>")),m()),document.getElementById("af-prog-chip")||p.appendChild(w('<button id="af-prog-chip" type="button">'+Ke+"<span>Programación</span></button>"));var k=p.querySelector('a:not([href$=".pls"]) span');k&&
k.textContent!=="Historial"&&(k.textContent="Historial")}}var R="";function C(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(p){return p.json()}).then(function(p){
Q.poner(p);var k=p&&!(p.live&&p.live.is_live)&&p.playing_next&&p.playing_next.song,V=document.getElementById("af-next");if(V){var r=k?k.title?k.title+(k.artist?" · "+k.artist:""):k.text||"":"";r&&r!==R&&(V.querySelector(
"b").textContent=r,R=r),V.hidden=!r}}).catch(function(){})}var Q=(function(){var p="";function k(V){var r=V&&V.live&&V.live.is_live,y=r&&V.now_playing&&V.now_playing.song||{},D=r&&!/@/.test(V.live.streamer_name||"")?J(V.
live.streamer_name):"",B=r?J(y.title):"",K=r?J(y.artist):"";(/^en vivo\b/i.test(B)||B===e.station)&&(B="");var Z=r?"v|"+D+"|"+B+"|"+K:"";if(Z!==p){p=Z,document.documentElement.classList.toggle("af-envivo",!!r);var N=document.
querySelector("#af-live b"),ae=document.getElementById("af-envivo"),oe=document.querySelector(".af-np-live b");if(N&&(N.textContent=r?"EN VIVO AHORA":"AL AIRE · 24/7"),oe&&(oe.textContent=r?"EN VIVO AHORA":"AL AIRE"),ae&&
(ae.textContent="",ae.hidden=!r,r)){var Me=document.createElement("b");Me.textContent=B||"Estamos en vivo",ae.appendChild(Me);var je=K||D;if(je){var _e=document.createElement("span");_e.textContent="con "+je,ae.appendChild(
_e)}}document.title=r?"● En vivo: "+(B||D||K||e.station):e.title}}return{poner:k}})();(function(){if(d||S||!window.fetch)return;var p=Date.now(),k=!1;function V(){return!ke.sonando()&&!(Xe&&Xe.ocupado())&&!document.querySelector(
".af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function r(){k&&V()&&!document.hidden&&(k=!1,location.reload())}function y(D){if(!document.hidden){if(k){r();return}Date.now()-p<D||(p=Date.
now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(B){return B.ok?B.text():""}).then(function(B){var K=/__afVersion\s*=\s*["']([^"']+)["']/.exec(B);K&&K[1]!==window.__afVersion&&(k=!0,r())}).
catch(function(){}))}}document.addEventListener("visibilitychange",function(){y(20*6e4)}),window.addEventListener("pageshow",function(D){y(D.persisted?6e4:20*6e4)}),window.__afMirarVersion=y})();var Ce={end:0,iv:0};function He(){
return ke.sonando()}function $e(){for(var p=document.querySelectorAll("audio"),k=0;k<p.length;k++){var V=p[k];if(V.getAttribute("src")){var r=!V.paused;try{V.pause()}catch{}V.removeAttribute("src");try{V.load()}catch{}r&&
!ke.sonando()&&ke.play()}}}function oa(){ke.sonando()&&ke.pause()}function ra(p){return(p<10?"0":"")+p}function t(p){return p<60?p+" min":Math.floor(p/60)+" h"+(p%60?" "+p%60:"")}function m(){var p=document.getElementById(
"af-timer-chip");if(p){var k=p.querySelector("span"),V=Ce.end-Date.now();if(!Ce.end||V<=0){k.textContent="Temporizador",p.classList.remove("on"),p.setAttribute("aria-label","Temporizador para apagar la radio");return}var r=Math.
floor(V/6e4),y=Math.floor(V%6e4/1e3);k.textContent="Se apaga en "+r+":"+ra(y),p.classList.add("on"),p.setAttribute("aria-label","La radio se apaga en "+(r+1)+" minutos. Toca para cambiarlo")}}function O(){if(Ce.end&&Date.
now()>=Ce.end){ee(!0),oa(),Ye("La radio se apagó. ¡Que descanses!");return}m()}function Y(p){p&&(Ce.end=Date.now()+p*6e4,clearInterval(Ce.iv),Ce.iv=setInterval(O,1e3),m(),Re("af-timer"),Ye("La radio se apagará en "+t(
p)+"."))}function ee(p){Ce.end=0,clearInterval(Ce.iv),Ce.iv=0,m(),p||(Re("af-timer"),Ye("Temporizador quitado."))}function ie(){Ne(),i();var p=!1,k=new MutationObserver(function(){p||(p=!0,setTimeout(function(){p=!1,Ne(),
i(),$e(),ke.pintar(),we.actualizar()},60))});k.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(C,3e4),window.addEventListener("pageshow",O),window.addEventListener(
"focus",O)}document.addEventListener("visibilitychange",function(){d||S||(document.hidden?(re.pause(),W.pause()):(re.play(),a||W.play(),C(),O()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoa\
ded",me):me()})();})();