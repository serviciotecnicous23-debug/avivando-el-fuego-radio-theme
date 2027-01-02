/* AVIVANDO EL FUEGO · Radio · v36 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var no=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function oo(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let r of no)a.save(),a.translate(
r.x,r.y),a.scale(r.e,r.e),a.fill(new Path2D(r.d)),a.restore();return e}function mn(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+no.map(r=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+r.x+" "+r.y+") scale("+r.e+')" d="'+r.d+'"/>').join("")+"</svg>"}var Pt="Programado desde la Cabina",bn=Pt+" (sin terminar)",qt="10_Programas",$r={programa:qt+"/Grabados",jingle:qt+"/Jingles"},Ft=1572864,ct=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],so=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Gr=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],lo=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,co=e=>`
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
  </div></div>`,at=e=>String(e).padStart(2,"0"),ht=e=>Array.isArray(e)?e:e&&e.rows||[],hn=e=>new Promise(a=>setTimeout(a,e)),Qr=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",wn=(e,a)=>(e%12||12)+":"+at(a)+(e<12?" a. m.":" p. m."),uo=e=>wn(Math.floor(e/100),e%100),Wt=e=>Math.floor(e/100)*60+e%100,ro=e=>Math.floor(e/60)*100+e%60,vn=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",io=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+at(e%60)),vt=e=>e.replace(/\.?$/,"."),lt=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1],Wr=(e,a,r)=>e+"-"+at(a)+"-"+at(r),yt=e=>{let[a,r,S]=e.split("-").map(Number);return new Date(Date.UTC(a,r-1,S))},tt=(e,a)=>{let r=yt(e);return r.setUTCDate(r.getUTCDate()+a),Wr(r.getUTCFullYear(),
r.getUTCMonth()+1,r.getUTCDate())},zt=e=>(yt(e).getUTCDay()+6)%7+1,$t=(e,a)=>e===a?"hoy":e===tt(a,1)?"mañana":"el "+ct[zt(e)-1]+" "+Gt(e,a),Gt=(e,a)=>{let[r,S,l]=e.split("-").map(Number);return l+" de "+so[S-1]+(a&&Math.
abs(yt(a)-yt(e))>26e9?" de "+r:"")};function Ba(e,a=new Date){let r={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).
formatToParts(a).forEach(S=>{r[S.type]=S.value})}catch{return Ba("",a)}return{d:r.year+"-"+r.month+"-"+r.day,m:Number(r.hour)%24*60+Number(r.minute)}}var Qt=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function En(e){
let a=Qt.exec(e||"");return a?"En vivo del "+Number(a[3])+" de "+so[Number(a[2])-1]+", "+wn(Number(a[4]),Number(a[5])):""}function fo(e,a){let r=Wt(e.start_time),S=a.m<r?a.d:tt(a.d,1);e.start_date&&e.start_date>S&&(S=e.start_date);
for(let l=0;l<8;l++,S=tt(S,1)){if(e.end_date&&S>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(zt(S)))return{d:S,m:r}}return null}var Ua=e=>!!e.start_date&&e.start_date===e.end_date;function Lt(e,a){
let r=uo(e.start_time),S=(e.days||[]).map(Number).sort();if(Ua(e)){let l=$t(e.start_date,a).replace(/^el /,"");return l.charAt(0).toUpperCase()+l.slice(1)+", "+r}return(!S.length||S.length===7?"Cada día":S.join("")==="1\
2345"?"De lunes a viernes":"Cada "+lt(S.map(l=>ct[l-1])))+", "+r}var Rt=e=>Math.round(yt(e)/864e5),po=e=>new Date(e*864e5).toISOString().slice(0,10),Jt=e=>(e+3)%7+1,Dt=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,
5,6,7],yn=(e,a)=>(!e.start_date||a>=Rt(e.start_date))&&(!e.end_date||a<=Rt(e.end_date))&&Dt(e).includes(Jt(a));function gt(e,a,r,S,l){let j=Wt(e.start_time),E=Wt(r.start_time),c=Math.max(1,a/60-2),p=Math.max(1,S/60-2),u=Rt(
l.d),T=new Set;for(let C=u-1;C<u+400;C++)if(yn(e,C))for(let m=-1;m<2;m++){let W=m*1440+E-j;(W>=0?W<c:-W<p)&&yn(r,C+m)&&((C-u)*1440+j>l.m||(C+m-u)*1440+E>l.m)&&T.add(C)}return[...T]}function gn(e,a,r,S){if(!a.length)return[
e];if(Ua(e))return[];if(!Ua(r)){let j=a.map(Jt),E=Dt(e).filter(c=>!j.includes(c));return E.length?[{...e,days:E}]:[]}let l=[e];for(let j of a){let E=l.pop(),c=po(j);if(l.push({...E,end_date:tt(c,-1)}),E.end_date&&E.end_date<=
c)break;l.push({...E,id:void 0,start_date:tt(c,1)})}return l=l.filter(j=>fo(j,S)),l.length&&(l[0].id=e.id),l}function mo(e){let{$:a,I:r,O:S,recordar:l}=e,j="/api/station/"+e.CFG.shortcode+"/",E=(n,f)=>{n.textContent!==f&&
(n.textContent=f)},c=(n,f,g)=>{let z=document.createElement(n);return f&&(z.className=f),g!=null&&(z.textContent=g),n==="button"&&(z.type="button"),z},p="nada",u=[],T=[],C="",m="",W="",L=null,H=null,de=0,se=40;async function re(){
let n=await fetch("/profile",{credentials:"same-origin"}),f=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await n.text());if(!f)throw Object.assign(new Error("sesión"),{cerrada:!0});return W=f[1]}async function V(n,f={},g){let z={
Accept:"application/json"},O=!!f.method,J=f.cuerpo;f.json&&(z["Content-Type"]="application/json",J=JSON.stringify(f.json)),O&&(z["X-API-CSRF"]=W||await re());let k=await fetch(j+n,{method:f.method||"GET",headers:z,body:J,
cache:"no-store"});if(k.status===401||k.status===403){if(O&&!g)return W="",V(n,f,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!k.ok){let F=await k.json().catch(()=>null);throw Object.assign(new Error(F&&
(F.formatted_message||F.message)||String(k.status)),{estado:k.status})}return f.crudo?k:k.status===204?null:k.json().catch(()=>null)}async function Y(n,f,g,z){let O=Math.max(1,Math.ceil(n.size/Ft)),J="cabina-"+Date.now().
toString(36)+"-"+n.size,k=1,F=0,B=0;for(;k<=O;){let Se=n.slice((k-1)*Ft,Math.min(n.size,k*Ft)),oe=new FormData,me={currentDirectory:f,flowChunkNumber:k,flowChunkSize:Ft,flowCurrentChunkSize:Se.size,flowTotalSize:n.size,flowTotalChunks:O,
flowIdentifier:J,flowFilename:g,flowRelativePath:g};Object.keys(me).forEach(ue=>oe.append(ue,me[ue])),oe.append("file_data",Se,g);try{let ue=await V("files/upload",{method:"POST",cuerpo:oe,crudo:!0});if(k===O){if(ue.status===
204){if(++B>2)throw Object.assign(new Error("faltan partes"),{fijo:!0});k=1;continue}let Ie=await ue.json().catch(()=>null);if(!Ie||Ie.success===!1)throw Object.assign(new Error(Ie&&Ie.message||"la radio no lo aceptó"),
{fijo:!0})}z(k++/O),F=0}catch(ue){if(ue.cerrada||ue.fijo||navigator.onLine!==!1&&++F>5)throw ue;if(navigator.onLine===!1){z((k-1)/O,"Sin internet: sigo en cuanto vuelva…");let Ie=Date.now();for(;navigator.onLine===!1;){
if(Date.now()-Ie>9e5)throw ue;await hn(1e3)}}else await hn(1200*F)}}}let y=async(n,f)=>ht(await V("files/list?currentDirectory="+encodeURIComponent(n)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(g=>String(
g.path).split("/").pop()===f&&g.media&&g.media.id);async function v({blob:n,tipo:f,titulo:g,artista:z,creada:O,ext:J,segundos:k,alir:F}){let B=new Date(O),Se=""+B.getFullYear()+at(B.getMonth()+1)+at(B.getDate())+"-"+at(B.
getHours())+at(B.getMinutes())+at(B.getSeconds())+"_"+Qr(g)+"."+J,oe=$r[f];await Y(n,oe,Se,F),F(1,"Comprobando que llegó entera…");let me=null;for(let ue=0;ue<7&&!me;ue++)ue&&await hn(900*ue),me=await y(oe,Se).catch(Ie=>{
if(Ie.cerrada)throw Ie;return null});if(!me)throw new Error("no aparece en la radio");if(me.size&&Math.abs(me.size-n.size)>4096&&Math.abs((me.media.length||0)-k)>3)throw new Error("llegó incompleta");return me.media.title!==
g&&await V("file/"+me.media.id,{method:"PUT",json:z?{title:g,artist:z}:{title:g}}).catch(()=>{}),p="nada",e.mesa().refrescar(),{id:me.media.id,t:g,s:k,tipo:f,listas:[]}}let M=n=>n.description===Pt,Z=(n,f)=>!n.end_date||n.
end_date>=f,le=()=>Ba(e.zona()).d,Ee=n=>(S.emisiones||[]).find(f=>n>f.en-24e4&&n<Math.max(f.en+24e4,f.fin||0));function ce(n,f){let g=[],z=new Map,O=k=>!k||!k.title||Qt.test(k.title),J=(k,F)=>{let B=O(k)&&F&&Ee(F);return O(
k)?B&&B.t?B.t+(F-B.en>24e4?" (sigue)":""):"":k.title};return ht(f).forEach(k=>{let F=k.recording,B=Date.parse(k.timestampStart),Se=k.timestampEnd?Date.parse(k.timestampEnd):0,oe=Se?(Se-B)/1e3:0;if(!F){(!Se||Date.now()-Se<
6e5)&&g.push({k:"b"+k.id,tipo:"vivo",t:Se?"Tu programa de hace un momento":"En vivo ahora",en:B,s:oe,espera:Se?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let me=j+
"streamer/"+k.streamer.id+"/broadcast/"+k.id;z.set(F.path.split("/").pop(),g.push({k:"b"+k.id,tipo:"vivo",en:B,s:oe,b:k.id,dj:k.streamer.id,peso:F.size,listas:[],t:J(null,B),toca:me+"/download",ruta:F.path})-1)}),ht(n).forEach(
k=>{let F=String(k.path||""),B=F.split("/");if(B[0].toLowerCase()!==qt.toLowerCase())return;let Se=B[B.length-1],oe=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(Se),me=/^jingles$/i.test(B[1])?"jingle":/^en_vivo$/i.test(B[1])?
"vivo":"programa",ue=z.get(Se),Ie=ue==null?null:g[ue],Fe=Ie||{k:"m"+k.id,tipo:me,en:oe?new Date(+oe[1],oe[2]-1,+oe[3],+oe[4],+oe[5]).getTime():(k.uploaded_at||k.mtime||0)*1e3};Ie||g.push(Fe),Object.assign(Fe,{id:k.id,s:k.
length||Fe.s||0,ruta:F,a:k.artist||"",crudo:Fe.tipo==="vivo"&&O(k),t:J(k,Fe.en)||Fe.t,toca:j+"file/"+k.id+"/play",listas:(k.playlists||[]).filter(Ke=>!Ke.folder).map(Ke=>Ke.id),deCarpeta:(k.playlists||[]).filter(Ke=>Ke.folder).
map(Ke=>Ke.id)})}),g.forEach(k=>{let F=Ba(e.zona(),new Date(k.en));k.dia=F.d,k.min=F.m,k.t||(k.t=k.tipo==="vivo"?"En vivo del "+Gt(F.d,le()):"Grabación del "+Gt(F.d,le()),k.sinNombre=!0)}),g.sort((k,F)=>F.en-k.en)}async function X(){
for(let n of u.slice()){let f=n.id&&n.crudo&&Ee(n.en);if(!(!f||!f.t)){n.crudo=!1;try{await V("file/"+n.id,{method:"PUT",json:{title:n.t,artist:f.h||e.CFG.station}}),f.ok=1,l()}catch{}}}}let Pe=n=>T.filter(f=>f.is_enabled&&
M(f)&&(n.listas||[]).includes(f.id)),qe=()=>T.find(n=>n.is_enabled&&n.is_jingle&&/separador|jingle/i.test(n.name))||T.find(n=>n.is_enabled&&n.is_jingle);async function Re(n){if(p==="cargando")return H;let f=p;return p="c\
argando",(!n||f!=="lista")&&i(),H=(async()=>{try{let[g,z,O]=await Promise.all([V("files?searchPhrase="+qt),V("streamers/broadcasts?per_page=200"),V("playlists")]);T=ht(O),u=ce(g,z),p="lista",ye(),X()}catch(g){p=n&&f==="l\
ista"&&!g.cerrada?"lista":g.cerrada?"cerrada":"error"}i()})(),H}function Ne(n){let f=Ba(e.zona()),g=[];return Pe(n).forEach(z=>(z.schedule_items||[]).filter(O=>Z(O,f.d)).forEach(O=>{let J=Lt(O,f.d),k=!Ua(O)&&g.find(F=>F.
l===z&&F.t===J);k?k.xs.push(O):g.push({l:z,t:J,xs:[O],no:""})})),g.forEach(z=>{let O=z.xs[0],J=[],k=Math.max(...z.xs.map(F=>F.start_date?Rt(F.start_date):0));if(!Ua(O))for(let F=Rt(f.d)+(f.m>=Wt(O.start_time)?1:0);F<k&&J.
length<3;F++)Dt(O).includes(Jt(F))&&!z.xs.some(B=>yn(B,F))&&J.push($t(po(F),f.d));J.length&&(z.no=", menos "+lt(J))}),g}function ye(){if(je)return;let n=tt(le(),-1);T.filter(f=>f.description===bn||M(f)&&(f.num_songs===0||
Array.isArray(f.schedule_items)&&f.schedule_items.every(g=>g.end_date&&g.end_date<n))).forEach(f=>{T=T.filter(g=>g!==f),V("playlist/"+f.id,{method:"DELETE"}).catch(()=>{})})}let je=0,Ve=(n,f)=>({name:n,description:bn,type:"\
default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:["interrupt","single_track"],schedule_items:f}),ee=n=>n.map(
({id:f,start_time:g,end_time:z,start_date:O,end_date:J,days:k})=>({...f?{id:f}:{},start_time:g,end_time:z,start_date:O||null,end_date:J||null,days:(k||[]).map(Number),loop_once:!1}));async function ze(n,f){je++;try{if(!n.
id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y vuelve a intentar.");if(n.sinNombre||n.crudo){let k=Ee(n.en);await V("file/"+n.id,{method:"PUT",json:{title:n.t,artist:n.a&&!Qt.test(n.a)?n.
a:k&&k.h||e.CFG.station}}),n.sinNombre=n.crudo=!1}let g=Pe(n)[0],z=Ba(e.zona());if(g){let k=await V("playlist/"+g.id),F=(k.schedule_items||[]).flatMap(B=>gn(B,gt(B,n.s,f,n.s,z),f,z)).concat([f]);await V("playlist/"+g.id,
{method:"PUT",json:{schedule_items:ee(F),backend_options:["interrupt","single_track"],is_enabled:!0}}),await be(g.id,F.length);return}let O=await V("playlists",{method:"POST",json:Ve(n.t,ee([f]))}),J=O&&(O.id||O.data&&O.
data.id);if(!J){let k=ht(await V("playlists")).filter(F=>F.description===bn&&F.name===n.t&&!Number(F.num_songs)).pop();J=k&&k.id}if(!J)throw new Error("La radio no creó el horario.");try{await be(J,1),await V("file/"+n.
id,{method:"PUT",json:{playlists:n.listas.concat([J])}}),await V("playlist/"+J,{method:"PUT",json:{is_enabled:!0,description:Pt}});let k=await be(J,1);if(!k.is_enabled||!Number(k.num_songs))throw new Error("La radio no g\
uardó el horario.")}catch(k){throw await V("playlist/"+J,{method:"DELETE"}).catch(()=>{}),k}}finally{je--}}async function be(n,f){let g=await V("playlist/"+n);if((g.schedule_items||[]).length<f)throw new Error("La radio\
 no guardó la hora.");return g}async function N(n,f){je++;try{let g=await V("playlist/"+n.id),z=f(g.schedule_items||[]);z.length?await V("playlist/"+n.id,{method:"PUT",json:{schedule_items:ee(z)}}):await V("playlist/"+n.
id,{method:"DELETE"})}catch(g){if(g.estado!==404)throw g}finally{je--}}async function K(n,f){let g=qe()||await V("playlists").then(O=>(T=ht(O),qe()));if(!g)throw new Error("No encuentro la lista de separadores.");let z=(n.
listas||[]).filter(O=>O!==g.id);f&&z.push(g.id),await V("file/"+n.id,{method:"PUT",json:{playlists:z}}),n.listas=z}let U=null,he="semana",Me=[6],ke=!1,ve=null;function He(n){U=n;let f=Ba(e.zona());ve=null,ke=!1,he="seman\
a",Me=[zt(f.d)],a("ponle-f").min=f.d,a("ponle-f").value=tt(f.d,1),a("ponle-h").value||(a("ponle-h").value="19:00"),a("ponle-nl").hidden=!n.sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=n.t,a("ponle").hidden=
!1,e.tapar(!0),e.atras.abrir(Ge),$(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus({preventScroll:!0})}function Ge(){a("ponle").hidden||(a("ponle").hidden=!0,U=null,e.tapar(!1),e.atras.cerrar(Ge))}
function aa(){let[n,f]=(a("ponle-h").value||"").split(":").map(Number),g=a("ponle-f").value;if(isNaN(n)||isNaN(f))return{falta:"Elige la hora."};if(he==="vez"&&!g)return{falta:"Elige el día."};if(he==="semana"&&!Me.length)
return{falta:"Elige al menos un día de la semana."};let z=Ba(e.zona()),O=n*60+f,J=Math.min(1435,Math.max(5,Math.ceil((U.s/60+1)/5)*5)),k={start_time:ro(O),end_time:ro((O+J)%1440),start_date:null,end_date:null,days:he===
"semana"?Me.slice().sort():[]};if(he==="vez"){if(g<z.d||g===z.d&&O<=z.m)return{falta:"Esa hora ya pasó. Elige otra."};k.start_date=k.end_date=g}else(z.m-O+1440)%1440<=J&&(k.start_date=z.m>=O?tt(z.d,1):z.d);return{x:k}}function $(){
if(!U)return;let n=le(),f=a("ponle-ya"),g=Ne(U);E(a("ponle-n"),"«"+U.t+"» · "+vn(U.s)),f.textContent="",f.hidden=!g.length,g.forEach(oe=>{let me=c("li"),ue=c("button","cb-redondo"),Ie=oe.xs.map(Fe=>Fe.id);ue.innerHTML=
r.quitar,ue.setAttribute("aria-label","Quitar "+oe.t),ue.disabled=ke,ue.onclick=()=>ge(async()=>(await N(oe.l,Fe=>Fe.filter(Ke=>!Ie.includes(Ke.id))),"Listo: ya no sale a esa hora.")),me.append(c("span","",oe.t+oe.no),ue),
f.appendChild(me)}),a("ponle").querySelectorAll("[data-cada]").forEach(oe=>oe.setAttribute("aria-pressed",String(oe.dataset.cada===he))),a("ponle-fl").hidden=he!=="vez",a("ponle-d").hidden=he!=="semana",a("ponle-d").querySelectorAll(
"button").forEach(oe=>oe.setAttribute("aria-pressed",String(Me.includes(Number(oe.dataset.d)))));let z=aa(),O=a("ponle-dice"),J=a("ponle-si");if(J.disabled=ke||!!z.falta,E(J,ke?"Guardando…":ve?z.x&&Ua(z.x)&&!Ua(ve[0].y[0])?
"Cambiar ese día":"Cambiarlo por este":g.length?"Agregar esta hora":"Programar"),ke)return;if(ve){E(O,ne(z.x)),O.dataset.tono="ojo";return}if(O.dataset.tono=z.falta?"ojo":"",z.falta){E(O,z.falta);return}let k=Ba(e.zona()),
F=fo(z.x,k),B=new Date().getTimezoneOffset()!==te()?", hora de la radio":"",Se=he==="vez"?$t(z.x.start_date,k.d):he==="dia"?"todos los días":z.x.days.join("")==="12345"?"de lunes a viernes":"cada "+lt(z.x.days.map(oe=>ct[oe-
1]));E(O,vt("Sale "+Se+" a las "+uo(z.x.start_time)+B)+(he!=="vez"&&F?" La próxima: "+$t(F.d,k.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function fe(n,f){let g=Ba(e.zona()),z=[];for(let O of T){
if(!O.is_enabled||!M(O)||(n.listas||[]).includes(O.id))continue;let J=(u.find(F=>(F.listas||[]).includes(O.id))||{}).s||Number(O.total_length)||3600,k=(O.schedule_items||[]).filter(F=>Z(F,g.d)&&gt(F,J,f,n.s,g).length);k.
length&&z.push({l:O,s:J,y:k})}return z}function ne(n){let f=Ba(e.zona()),g=B=>B.replace(/^./,Se=>Se.toLowerCase()),z="«"+ve[0].l.name+"»",{s:O,y:J}=ve[0];if(ve.length>1)return"A esa hora ya salen "+lt(ve.map(B=>"«"+B.
l.name+"»"))+". Si lo cambias, "+(Ua(n)?"ese día sale este en su lugar.":"este ocupa su lugar.");if(Ua(J[0]))return z+" ya está para "+vt(g(Lt(J[0],f.d)))+" Si lo cambias, no sale.";if(Ua(n))return"A esa hora ya sale "+
z+". Si lo cambias, ese día sale este y después "+z+" sigue como siempre.";let k=[...new Set(J.flatMap(B=>gt(B,O,n,U.s,f).map(Jt)))].sort(),F=ve[0].l.schedule_items.some(B=>Z(B,f.d)&&gn(B,gt(B,O,n,U.s,f),n,f).length);return"\
A esa hora ya sale "+z+", "+vt(g(Lt(J[0],f.d)))+" Si lo cambias, "+(F?"ya no sale a esa hora"+(k.length>6?"":" los "+lt(k.map(B=>ct[B-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function te(){let n=new Date,f=Ba(e.
zona(),n),g=yt(f.d).getTime()+f.m*6e4;return Math.round((Math.floor(n/6e4)*6e4-g)/6e4)}async function ge(n){ke=!0,$();let f="",g=!1;try{f=await n()}catch(O){g=!0,O.cerrada?(Je(),f="Entra al panel de la radio y vuelve a i\
ntentar."):f=/^(La radio|No encuentro)/.test(O.message)?O.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let z=U&&U.k;return await Re(!0),ke=!1,ve=null,z&&(U=u.find(O=>O.k===z)||U),$(),U&&
(E(a("ponle-dice"),f),a("ponle-dice").dataset.tono=g?"mal":"bien"),!g}function s(){let n=aa();if(n.falta||!U)return;let f=U,g=n.x,z=Ba(e.zona()),O=Pe(f).flatMap(B=>B.schedule_items||[]).filter(B=>Z(B,z.d)&&gt(B,f.s,g,f.s,
z).length),J=O.length>0&&(Ua(g)||Dt(g).every(B=>O.some(Se=>!Ua(Se)&&Dt(Se).includes(B))));if(!ve){let B=fe(f,g);if(B.length){ve=B,$();return}if(J){E(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.
tono="ojo";return}}let k=ve||[],F=a("ponle-nn").value.trim();f.sinNombre&&F&&(f.t=F),ge(async()=>{J||await ze(f,g);for(let{l:B,s:Se}of k)await N(B,oe=>oe.flatMap(me=>gn(me,gt(me,Se,g,f.s,z),g,z)));return vt("Listo. "+Lt(
g,le()))}).then(B=>{B&&(Ge(),Te(vt("«"+f.t+"» quedó programado: "+Lt(g,le()).replace(/^./,Se=>Se.toLowerCase()))))})}ct.forEach((n,f)=>{let g=c("button","",n.slice(0,2).replace(/^./,z=>z.toUpperCase()));g.dataset.d=f+
1,g.setAttribute("aria-label",n),g.onclick=()=>{Me=Me.includes(f+1)?Me.filter(z=>z!==f+1):Me.concat([f+1]),ve=null,$()},a("ponle-d").appendChild(g)}),a("ponle").querySelectorAll("[data-cada]").forEach(n=>{n.onclick=()=>{
he=n.dataset.cada,ve=null,$()}}),["ponle-f","ponle-h"].forEach(n=>{a(n).oninput=a(n).onchange=()=>{ve=null,$()}}),a("ponle-no").onclick=Ge,a("ponle-si").onclick=s,a("ponle").addEventListener("click",n=>{n.target.id==="cb\
-ponle"&&Ge()});let q=null;function I(){let n=q;if(n){q=null,clearInterval(n.t),n.a.pause();try{n.g.disconnect()}catch{}n.a.removeAttribute("src"),i()}}function w(n){if(q&&q.k===n.k){q.a.paused?q.a.play().catch(()=>{}):q.
a.pause(),i();return}I();let f=e.motor(),g=new Audio,z=f.createGain();f.createMediaElementSource(g).connect(z),z.connect(e.casa()),g.src=n.toca;let O=q={k:n.k,a:g,g:z,t:0,s:n.s};g.onended=I,g.onplay=g.onpause=()=>{q===O&&
i()},g.onerror=()=>{q===O&&(I(),V("playlists").then(()=>Te("No se pudo oír «"+n.t+"». Intenta otra vez.",!0),J=>{J.cerrada&&(p="cerrada",i())}))},O.t=setInterval(Ae,250),g.play().catch(()=>{}),i()}let pe=!1,Ae=()=>{if(!q)
return;let n=a("mis-l").querySelector(".cb-mi-oye");if(!n)return;let f=isFinite(q.a.duration)&&q.a.duration?q.a.duration:q.s||1;pe||(n.querySelector("input").value=Math.round(q.a.currentTime/f*1e3)),E(n.querySelector("sm\
all"),io(q.a.currentTime)+" de "+io(f))};function Te(n,f){L={t:n,mal:f},clearTimeout(de),de=setTimeout(()=>{L=null,i()},9e3),i(),a("mis").hidden&&e.contarle(n,!f)}function Je(){e.hoja("Entra al panel de la radio","<p>Tu \
sesión del panel está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noop\
ener"),e.cerrarHoja()},"fuerte"]])}function Qe(n){n&&(m=n,C=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(We),a("mis-x").focus({preventScroll:!0})),se=40,e.grabadora().refrescar(),Re(p==="lista"&&!n),
n&&p!=="lista"&&(a("mis-l").scrollTop=0)}function We(){a("mis").hidden||(I(),a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(We))}let o=(n,f,g)=>{let z=c("button",g||"cb-suave",n);return z.onclick=f,z},_=n=>[n.sinNombre?"":
n.tipo==="vivo"?"En vivo":n.tipo==="jingle"?"Jingle":"Grabado",(n.dia===le()?"hoy, ":n.sinNombre?ct[zt(n.dia)-1]+", ":ct[zt(n.dia)-1]+" "+Gt(n.dia,le())+", ")+wn(Math.floor(n.min/60),n.min%60),n.s?vn(n.s):""].filter(Boolean).
join(" · ");function ae(n){let f=c("li"),g=c("div","cb-mi"),z=q&&q.k===n.k,O=c("button","cb-mi-t");if(f.dataset.k=n.k,f.dataset.tipo=n.tipo,O.append(c("b","",n.t),c("small","",_(n))),n.espera)return f.classList.add("cb-\
espera"),O.append(c("small","",n.espera)),O.disabled=!0,g.append(O),f.append(g),f;let J=c("button","cb-redondo cb-oir"),k=c("button","cb-redondo cb-mi-m"),F=m===n.k,B=()=>{m=F?"":n.k,i()};if(J.innerHTML=z&&!q.a.paused?r.
pausa:r.play,J.setAttribute("aria-label",(z&&!q.a.paused?"Pausar «":"Oír «")+n.t+"»"),J.onclick=()=>w(n),O.setAttribute("aria-expanded",String(F)),O.onclick=B,k.innerHTML=r.puntos,k.setAttribute("aria-label","Más opc\
iones de «"+n.t+"»"),k.setAttribute("aria-expanded",String(F)),k.onclick=B,g.append(J,O,k),f.append(g),z){let oe=c("div","cb-mi-oye"),me=c("input");me.type="range",me.min=0,me.max=1e3,me.value=0,me.setAttribute("aria-l\
abel","Por dónde va"),me.oninput=()=>{pe=!0},me.onchange=()=>{pe=!1;let ue=q&&isFinite(q.a.duration)?q.a.duration:n.s;q&&(q.a.currentTime=me.value/1e3*ue)},oe.append(me,c("small","","0:00")),f.append(oe)}let Se=c("div",
"cb-mi-f");if(n.tipo==="jingle"){let oe=qe(),me=!!oe&&(n.listas.includes(oe.id)||(n.deCarpeta||[]).includes(oe.id)),ue=o("Suena entre canciones",()=>x(ue,async()=>(await K(n,!me),me?"«"+n.t+"» ya no suena entre cancione\
s.":"«"+n.t+"» va a sonar entre canciones."))),Ie=e.mesa().tieneSep(n.id),Fe=o("En mis separadores",()=>{if(Ie)e.mesa().quitarSep(n.id);else if(!e.mesa().ponerSep({id:n.id,t:n.t,a:"Tuyo",s:Math.round(n.s),k:""})){Te("Y\
a tienes 12 separadores a mano. Quita uno para poner este.",!0);return}i()});ue.setAttribute("aria-pressed",String(me)),Fe.setAttribute("aria-pressed",String(Ie)),Se.append(ue,Fe)}else{let oe=Ne(n),me=o("",()=>He(n));me.
innerHTML=r.hora,me.append(c("span","",oe.length?lt(oe.slice(0,2).map((ue,Ie)=>Ie?ue.t.toLowerCase():ue.t))+(oe.length>2?" y más":""):"Programar")),me.setAttribute("aria-label",oe.length?"Cambiar el horario de «"+n.t+"\
»":"Programar «"+n.t+"»"),me.setAttribute("aria-pressed",String(!!oe.length)),Se.append(me)}if(f.append(Se),F){let oe=c("div","cb-mi-mas"),me=n.id?{id:n.id,t:n.t,a:n.a&&!Qt.test(n.a)?n.a:n.tipo==="vivo"?"En vivo":"",s:n.
s}:null;me&&oe.append(o("Cambiar el nombre",()=>R(n)),o("Poner en mi fila",()=>{e.mesa().meter(me),Te("«"+n.t+"» está en tu fila de música.")}));let ue=c("a","cb-suave","Descargar");ue.href=n.toca,ue.download=n.t.replace(
/[\\/:*?"<>|]+/g," ").trim()+"."+(n.ruta.split(".").pop()||"mp3"),oe.append(ue,o("Borrar",()=>G(n))),f.append(oe)}return f}function d(n){let f=c("li","cb-local"),g=c("div","cb-mi"),z=c("button","cb-mi-t"),O=n.trabajo;if(z.
append(c("b","",n.t),c("small","",O?O.t:"Solo en este equipo · "+vn(n.s)+(n.cortada?" · se cerró la página mientras grababas":""))),z.onclick=()=>e.grabadora().abrir(n.id),g.append(z,o(O&&!O.mal?"Ver":"Abrir",z.onclick,
"cb-fuerte")),f.append(g),O&&!O.mal){let J=c("i","cb-progreso"),k=c("b");k.style.transform=`scaleX(${O.n||0})`,J.append(k),f.append(J)}return f}async function x(n,f){n.disabled=!0;try{let g=await f();await Re(!0),Te(g)}catch(g){
n.disabled=!1,g.cerrada?Je():Te("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function R(n){e.hoja("Cambiar el nombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><\
p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let g=a("nuevo").value.trim();g&&(e.cerrarHoja(),x({},async()=>{await V("file/"+n.id,{method:"PUT",json:{title:g}});
for(let z of Pe(n))await V("playlist/"+z.id,{method:"PUT",json:{name:g}});return e.mesa().renombrar(n.id,g),"Ahora se llama «"+g+"»."}))},"fuerte"]]);let f=a("nuevo");f.value=n.t,f.focus({preventScroll:!0}),f.select(),
f.onkeydown=g=>{g.key==="Enter"&&a("hoja-b").lastChild.click()}}function G(n){let f=Ne(n),g=c("p","","Se borra de la radio y no se puede recuperar."+(f.length?vt(" También deja de salir: "+lt(f.map(z=>z.t.toLowerCase()))):
""));e.hoja("¿Borrar «"+n.t+"»?",g.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),q&&q.k===n.k&&I(),x({},async()=>{for(let z of Pe(n))await V("playlist/"+z.id,{method:"DELETE"});return n.id&&await V("file/"+n.id,{method:"\
DELETE"}),n.b&&await V("streamer/"+n.dj+"/broadcast/"+n.b,{method:"DELETE"}),n.id&&e.mesa().olvidar(n.id),m="","«"+n.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function i(){let n=e.grabadora()?e.grabadora().
piezas():[],f=a("a-mis-t"),g=n.find(ue=>ue.trabajo&&!ue.trabajo.mal);if(E(f,g?g.trabajo.t:n.length?n.length===1?"Tienes una grabación sin guardar":"Tienes "+n.length+" grabaciones sin guardar":"Los que ya salieron y los\
 que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=g?"sube":String(!!n.length),a("mis").hidden)return;let z=a("mis-l"),O=a("mis-f"),J=a("mis-dice"),k=z.scrollTop,F=p==="lista"||p==="cargando"&&u.length,B=document.
activeElement&&z.contains(document.activeElement)?[document.activeElement.closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),J.textContent="",L){let ue=c(
"p","cb-aviso",L.t);ue.dataset.tono=L.mal?"mal":"bien",J.append(ue)}if(!F)if(J.append(c("p","",p==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":p==="err\
or"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo tus programas de la radio…")),p==="cerrada"){let ue=c("a","cb-fuerte","Entrar al panel");ue.href="/login",ue.target="_blank",ue.rel="no\
opener",J.append(ue,o("Ya entré",()=>Re()))}else p==="error"&&J.append(o("Intentar otra vez",()=>Re()));let Se=ue=>Ne(ue).length>0||ue.tipo==="jingle"&&qe()&&(ue.listas||[]).includes(qe().id),oe=(ue,Ie)=>!Ie||(Ie==="hor\
a"?Se(ue):ue.tipo===Ie),me=F?u.filter(ue=>oe(ue,C)):[];if(O.textContent="",O.hidden=!F||!u.length,Gr.forEach(([ue,Ie])=>{let Fe=u.filter(la=>oe(la,ue)).length;if(ue&&!Fe&&C!==ue)return;let Ke=o(Ie+" "+Fe,()=>{C=ue,se=40,
z.scrollTop=0,i()},"");Ke.setAttribute("aria-pressed",String(C===ue)),O.append(Ke)}),z.textContent="",C||n.forEach(ue=>z.append(d(ue))),me.slice(0,se).forEach(ue=>z.append(ae(ue))),me.length>se){let ue=c("li");ue.append(
o("Ver más",()=>{se+=40,i()})),z.append(ue)}if(F&&!me.length&&!n.length&&z.append(c("li","cb-vacio",C?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que g\
rabes también.")),E(a("mis-cuenta"),F?"Están en la radio, en la carpeta «"+qt+"»":""),z.scrollTop=k,Ae(),B){let ue=[...z.children].find(Fe=>Fe.dataset.k===B[0]),Ie=ue&&[...ue.querySelectorAll("button")].find(Fe=>Fe.className===
B[1]);Ie&&Ie.focus({preventScroll:!0})}}a("a-mis").onclick=a("para-mis").onclick=()=>Qe(),a("mis-x").onclick=We,a("mis").addEventListener("click",n=>{n.target.id==="cb-mis"&&We()}),a("mis-graba").onclick=()=>{We(),e.grabar()},
document.addEventListener("visibilitychange",()=>{!document.hidden&&!a("mis").hidden&&p==="cerrada"&&Re()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&p==="lista"&&u.some(n=>n.espera)&&a("ponle").hidden&&!q&&Re(
!0)},2e4),setTimeout(()=>{(S.emisiones||[]).some(n=>n.t&&!n.ok&&Date.now()-n.en>9e5&&Date.now()-n.en<3*864e5)&&p==="nada"&&Re(!0)},8e3);function b(n,f,g,z){let O="«"+f.titulo+"» quedó guardado en la radio."+(z||"");g?
(Qe("m"+n.id),Re().then(()=>Te(O,!!z))):(e.contarle(O,!z),a("mis").hidden||Re(!0))}return{abrir:Qe,cerrar:We,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:v,entreCanciones:K,guardado:b,entrar:Je,pintar:i,tecla:n=>n.
key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(We(),!0):(Ge(),!0),_:()=>({estado:p,items:u.map(n=>({k:n.k,tipo:n.tipo,t:n.t,id:n.id||null,s:Math.round(n.s),horas:Pe(n).length})),filtro:C,oye:q?q.k:""})}}var Tn=1.4,bo=3,_t=12,ut=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),ho=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
Sn=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Jr=e=>e.charAt(0).toUpperCase()+e.slice(1),Xr=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],vo=e=>Jr(Xr.reduce((a,[r,S])=>a.replace(r,S),e)),go=e=>e+(e===1?" canción":" canciones"),An=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],Yr=e=>{let a=An.find(([r])=>r.test(e));
return a?a[1]:e},Mn='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',kn='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',yo=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,wo=e=>`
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
    </section>`,Eo=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,To=e=>`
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
    <div class="cb-bib-aire">${Mn}${kn}</div>
  </div></div>`;function So(e){let{$:a,I:r,CFG:S,O:l,recordar:j,motor:E,limpiarTitulo:c,movil:p}=e,u="/api/station/"+S.shortcode+"/",T=h=>h.f?h.u||(h.u=URL.createObjectURL(h.f)):u+"file/"+h.id+"/play",C=(h,P,Q)=>{let we=document.
createElement(h);return P&&(we.className=P),Q!=null&&(we.textContent=Q),h==="button"&&(we.type="button"),we},m=(h,P)=>{h.textContent!==P&&(h.textContent=P)},W=null,L,H,de,se,re,V,Y,y=null,v=!1,M=!1,Z=1,le=0,Ee=0,ce=(l.fila||
[]).slice(),X=ce.length?0:-1,Pe=(h,P)=>(h==null?P:h)/100,qe=(h,P,Q)=>{let we=W.currentTime,Oe=h.gain,Ce=Oe.value;Oe.cancelScheduledValues(we),Oe.setValueAtTime(Ce,we),Oe.linearRampToValueAtTime(P,we+Q)};function Re(h){W=
h.ctx,L=h.G(Pe(l.volMus,60)),H=h.G(1),de=h.G(Pe(l.volSep,80)),L.connect(H),[H,de].forEach(Q=>{Q.connect(h.maestro),Q.connect(h.casa)});let P=(Q,we)=>{let Oe=new Audio,Ce=h.G(we);Oe.preload="auto",W.createMediaElementSource(
Oe).connect(Ce),Ce.connect(Q);try{Oe.load()}catch{}return{a:Oe,g:Ce,m:null,src:"",t:0,espera:!1}};se=P(L,0),re=P(L,0),V=P(de,1),Y=P(h.casa,1),[se,re].forEach(Q=>{Q.a.addEventListener("timeupdate",()=>{Q===y&&!Q.a.loop&&!Q.
a.paused&&!v&&Ne()&&Q.a.duration>20&&Q.a.duration-Q.a.currentTime<Tn+.8&&je(X+1)}),Q.a.addEventListener("ended",()=>{Q===y&&K()}),Q.a.addEventListener("error",()=>{Q===y&&Q.src&&Q.m&&U(Q)}),["playing","pause","waiting"].
forEach(we=>Q.a.addEventListener(we,()=>{Q===y&&(Q.espera=we==="waiting",We())}))}),V.a.addEventListener("ended",()=>{le=0,i()}),V.a.addEventListener("error",()=>{!le||!V.src||(le=0,i(),Fe())}),Y.a.addEventListener("ende\
d",()=>Pa())}let Ne=()=>l.sola!==!1&&!!ce[X+1]&&!e.hablaLuego(),ye=()=>!!(y&&y.m&&!y.a.paused&&!y.a.ended);function je(h){let P=ce[h];if(!P)return;E(),Pa(),e.empieza();let Q=y===se?re:se,we=y,Oe=ye();clearTimeout(Q.t),v=
M=!1,we&&(clearTimeout(we.t),qe(we.g,0,Oe?Tn:.04),we.t=setTimeout(()=>{we.a.pause(),we.m=null,ze()},Oe?Tn*1e3+80:60)),y=Q,X=h,Q.m=P,Q.espera=!0;let Ce=T(P);Q.src!==Ce||Q.a.error?(Q.src=Ce,Q.a.src=Ce):Q.a.currentTime>.2&&
(Q.a.currentTime=0),Q.a.loop=Ve(),qe(Q.g,1,Oe?.5:.05);let Be=Q.a.play();Be&&Be.catch(()=>{Q===y&&We()}),o(),we||setTimeout(ze,1500)}let Ve=()=>!!l.repite&&!e.hablaLuego();function ee(){y&&(y.a.loop=Ve()),We()}function ze(){
if(!W||!y)return;let h=y===se?re:se,P=ce[X+1];if(!P||!h.a.paused)return;let Q=T(P);h.src!==Q&&(h.src=Q,h.a.src=Q)}function be(){if(ye()&&!v){let h=y;clearTimeout(h.t),qe(h.g,0,.12),h.t=setTimeout(()=>h.a.pause(),140);return}
if(y&&y.m&&y.m===ce[X]&&!y.a.ended&&!y.a.error){E(),e.empieza(),clearTimeout(y.t),v=!1,qe(y.g,1,.15);let h=y.a.play();h&&h.catch(()=>{}),We();return}je(Math.max(X,0))}function N(){if(!ye()||v)return;let h=y;v=!0,clearTimeout(
h.t),qe(h.g,0,bo),h.t=setTimeout(()=>{h.a.pause(),h.m=null,v=!1,ce[X+1]&&X++,o(),e.sinMusica()},bo*1e3+60),We()}function K(){if(Ne()){je(X+1);return}y.m=null,ce[X+1]?X++:M=!0,o(),e.sinMusica()}function U(h){let P=h.m;if(h.
m=null,h.src="",he="«"+P.t+"» no se pudo tocar.",Me=Date.now()+6e3,P.id&&Fe(),o(),e.hablaLuego()){e.sinMusica();return}l.sola!==!1&&ce[X+1]&&g.e!=="cerrada"&&setTimeout(()=>{!ye()&&ce[X+1]&&je(X+1)},900)}let he="",Me=0;
function ke(){if(Pa(),ye()){clearTimeout(y.t),v=!1,qe(y.g,0,.2);let h=y;h.t=setTimeout(()=>h.a.pause(),230)}le&&(le=0,V.a.pause(),i())}let ve=!1,He=!1;function Ge(h){if(He=h,!W)return;let P=Math.min(h&&l.baja!==!1?.18:1,
le?.3:1,ve?.3:1);P!==Z&&(H.gain.setTargetAtTime(P,W.currentTime,P<Z?ve?.03:.09:.5),Z=P);let Q=Pe(l.volSep,80)*(h&&l.baja!==!1?.5:1);Q!==aa&&(de.gain.setTargetAtTime(Q,W.currentTime,.1),aa=Q)}let aa=-1,$=h=>{ve!==h&&(ve=h,
Ge(He))};function fe(){if(!ye()||v)return;let h=y;v=!0,clearTimeout(h.t),qe(h.g,0,1.3),h.t=setTimeout(()=>{h.a.pause(),v=!1,We(),e.sinMusica()},1360),We()}function ne(){if(!ye()||v)return!1;let h=y,P=h.a,Q=performance.now(),
we=1500;v=!0,clearTimeout(h.t);let Oe=ia=>{P.preservesPitch=P.webkitPreservesPitch=P.mozPreservesPitch=ia};Oe(!1);let Ce=W.currentTime,Be=h.g.gain;Be.cancelScheduledValues(Ce),Be.setValueAtTime(Be.value,Ce),Be.setValueAtTime(
1,Ce+we/1e3-.35),Be.linearRampToValueAtTime(0,Ce+we/1e3);let ea=setInterval(()=>{let ia=(performance.now()-Q)/we;if(ia<1&&y===h&&v){try{P.playbackRate=Math.max(.07,Math.pow(1-ia,1.25))}catch{}return}clearInterval(ea);try{
P.playbackRate=1}catch{}Oe(!0),!(ia<1)&&(P.pause(),h.m=null,v=!1,ce[X+1]&&X++,o(),e.sinMusica())},16);return We(),!0}function te(){let h=ce[X];return ye()&&!v?h:!h||M||h.id&&g.e==="cerrada"?null:(be(),h)}let ge=()=>{ce[X+
1]&&je(X+1)},s=()=>{l.fila=ce.filter(h=>h.id).slice(0,80).map(({id:h,t:P,a:Q,s:we,art:Oe})=>({id:h,t:P,a:Q,s:we,art:Oe})),j()};function q(h){ce.push(h),X<0?X=0:M&&!ye()&&(X=ce.length-1,M=!1),s(),ze(),o()}function I(h){for(let P of h){
if(P.type&&!/^(audio|video)\//.test(P.type))continue;let Q={f:P,t:c(P.name.replace(/\.[^.]+$/,""))||P.name,a:"De este equipo",s:0},we=new Audio;we.preload="metadata",we.onloadedmetadata=()=>{isFinite(we.duration)&&(Q.s=we.
duration,o()),we.removeAttribute("src")},we.src=T(Q),q(Q)}}function w(h){let P=ce[h];if(P){if(y&&y.m===P){let Q=y;clearTimeout(Q.t),v=!1,qe(Q.g,0,.3),Q.m=null,Q.t=setTimeout(()=>{Q.a.pause(),ye()||e.sinMusica()},320)}ce.
splice(h,1),P.u&&setTimeout(()=>URL.revokeObjectURL(P.u),800),(h<X||X>=ce.length)&&(X=ce.length?Math.max(X-1,0):-1),s(),o()}}function pe(h,P){if(P<0||P>=ce.length||P===h)return;let Q=ce[X],[we]=ce.splice(h,1);ce.splice(P,
0,we),X=ce.indexOf(Q),s(),ze(),Qe()}let Ae=h=>pe(h,h<X?X:X+1),Te=!1;function Je(h,P,Q){if(h.button)return;h.preventDefault();let we=h.currentTarget,Oe=[...a("lista").children],Ce=Oe.length>1?Math.abs(Oe[1].offsetTop-Oe[0].
offsetTop):P.offsetHeight,Be=h.clientY,ea=Q;Te=!0;try{we.setPointerCapture(h.pointerId)}catch{}P.classList.add("cb-lleva");let ia=xa=>{let Ma=xa.clientY-Be;P.style.transform=`translateY(${Ma}px)`,ea=Math.max(0,Math.min(Oe.
length-1,Q+Math.round(Ma/Ce))),Oe.forEach((xe,_e)=>{xe!==P&&(xe.style.transform=_e>Q&&_e<=ea?`translateY(${-Ce}px)`:_e<Q&&_e>=ea?`translateY(${Ce}px)`:"")})},wa=()=>{we.removeEventListener("pointermove",ia),Te=!1,ea!==Q?
pe(Q,ea):Qe()};we.addEventListener("pointermove",ia),we.addEventListener("pointerup",wa,{once:!0}),we.addEventListener("pointercancel",wa,{once:!0})}function Qe(){if(Te)return;let h=a("lista");h.textContent="",ce.forEach(
(Q,we)=>{let Oe=C("li",we===X?"on":we<X?"ya":""),Ce=C("button","cb-mango"),Be=C("button","cb-cancion"),ea=C("button","cb-x"),ia=C("span"),wa=we===X?"Ahora":we===X+1?"Sigue":"";Ce.innerHTML=r.mango,Ce.setAttribute("aria-l\
abel","Mover «"+Q.t+"»: arrastra, o usa las flechas"),Ce.onpointerdown=Ma=>Je(Ma,Oe,we),Ce.onkeydown=Ma=>{let xe=Ma.key==="ArrowUp"?-1:Ma.key==="ArrowDown"?1:0;if(!xe)return;Ma.preventDefault(),pe(we,we+xe);let _e=h.children[Math.
max(0,Math.min(ce.length-1,we+xe))];_e&&_e.firstChild.focus()};let xa=C("small","",[Q.a,Q.s?ut(Q.s):""].filter(Boolean).join(" · "));if(wa&&xa.prepend(C("em","",wa)),ia.append(C("b","",Q.t),xa),Be.append(ia),Be.setAttribute(
"aria-label","Tocar ya «"+Q.t+"»"),Be.onclick=()=>je(we),ea.innerHTML=r.quitar,ea.setAttribute("aria-label","Quitar «"+Q.t+"» de la fila"),ea.onclick=()=>w(we),Oe.append(Ce,Be),!wa&&ce.length>2){let Ma=C("button","cb\
-luego-b","Que siga");Ma.setAttribute("aria-label","Que «"+Q.t+"» sea la que sigue"),Ma.onclick=()=>Ae(we),Oe.append(Ma)}Oe.append(ea),h.appendChild(Oe)});let P=ce.reduce((Q,we)=>Q+(we.s||0),0);a("m-cabeza").hidden=!ce.
length,m(a("m-total"),go(ce.length)+(P?" · "+ho(P):""))}function We(){let h=ce[X],P=ye(),Q=ce[X+1];if(a("mini").hidden=!h||!(P||e.alAire()),a("plato").hidden=!h,a("m-vacia").hidden=!!h,!h)return;m(a("m-que"),h.t),m(a("m\
-quien"),Date.now()<Me?he:P&&y.espera?"Cargando…":v?"Bajando…":h.a||"De la radio");let we=a("m-foto"),Oe=h.art||"/static/img/generic_song.jpg";we.dataset.de!==Oe&&(we.dataset.de=Oe,we.src=Oe);let Ce=a("m-play"),Be=P&&
!v;Ce.dataset.va!==String(Be)&&(Ce.dataset.va=String(Be),Ce.firstChild.innerHTML=Be?r.pausa:r.play,m(Ce.lastChild,Be?"Pausa":"Tocar")),a("m-sigue").disabled=!ce[X+1],a("m-parar").disabled=!Be,a("m-repite").setAttribute("\
aria-pressed",String(!!l.repite));let ea=e.hablaLuego()?"Al terminar se abre tu micrófono":l.repite?"Se repite hasta que la pares":Q?l.sola===!1?"Al terminar se detiene. Después: "+Q.t:"Sigue: "+Q.t:"No hay otra despué\
s";m(a("m-luego"),ea);let ia=a("mini-play");ia.dataset.va!==String(Be)&&(ia.dataset.va=String(Be),ia.innerHTML=Be?r.pausa:r.play,ia.setAttribute("aria-label",Be?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=
!Q,m(a("mini-que"),h.t),ae=ea,x()}let o=()=>{Qe(),We()},_=!1,ae="",d=()=>ye()&&isFinite(y.a.duration)?Math.max(0,y.a.duration-y.a.currentTime):0;function x(){let h=ce[X];if(h){let P=y&&y.m===h?y.a:null,Q=P&&isFinite(P.duration)&&
P.duration?P.duration:h.s||0,we=P?P.currentTime:0,Oe=a("m-avance");_||(Oe.value=Q?Math.round(we/Q*1e3):0,m(a("m-va"),ut(we)),m(a("m-falta"),"-"+ut(Q-we))),Oe.disabled=!P,m(a("mini-luego"),(ye()?"Quedan "+ut(Q-we):"En pau\
sa")+" · "+ae),a("m-falta").dataset.tono=ye()&&!l.repite&&Q-we<20?"ojo":""}if(le){let P=a("pads").querySelector("[aria-pressed=true]"),Q=V.a;P&&Q.duration&&(P.querySelector("i").style.transform=`scaleX(${Q.currentTime/Q.
duration})`,m(P.querySelector("small"),"Quedan "+Math.ceil(Q.duration-Q.currentTime)+" s"))}}setInterval(x,250);let R=new Map,G=()=>(l.sep||[]).slice(0,_t);function i(){let h=a("pads"),P=G();h.textContent="",P.forEach((Q,we)=>{
let Oe=C("button","cb-pad");Oe.dataset.k=Q.k||"",Oe.setAttribute("aria-pressed",String(le===Q.id)),Oe.append(C("i"),C("b","",Q.t),C("small","",[Q.a,Q.s?Math.round(Q.s)+" s":""].filter(Boolean).join(" · "))),we<9&&!p&&Oe.
append(C("kbd","",String(we+1))),Oe.onclick=()=>b(Q),h.appendChild(Oe)}),a("s-volumen").hidden=!P.length,m(a("s-nota"),P.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":g.e==="cerrada"?"Ent\
ra al panel en este navegador para traer los separadores de la radio.":g.e==="lista"?"Elige los que quieras tener a mano.":g.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separ\
adores de la radio…")}function b(h){if(E(),clearTimeout(V.t),le===h.id){le=0,qe(V.g,0,.25),V.t=setTimeout(()=>V.a.pause(),270),i();return}e.anota("separador",{t:h.t}),le=h.id,V.g.gain.cancelScheduledValues(0),V.g.gain.
value=1,V.src=R.get(h.id)||T(h),V.a.src=V.src;let P=V.a.play();P&&P.catch(()=>{}),i(),setTimeout(f,400)}let n=!1;async function f(){if(!(n||g.e!=="lista")){n=!0;for(let h of G())if(!R.has(h.id))try{let P=await fetch(T(h));
P.ok&&R.set(h.id,URL.createObjectURL(await P.blob()))}catch{}n=!1}}let g={e:"nada",todas:[],grupos:[],p:null},z=async h=>{let P=await fetch(u+h,{headers:{Accept:"application/json"}});if(P.status===401||P.status===403)throw Object.
assign(new Error("sesión"),{cerrada:!0});if(!P.ok)throw new Error(String(P.status));return P.json()},O=h=>{let P=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(h||"");if(!P)return{t:c(h)||"Separador",a:"",k:""};let Q=Sn(P[2]);return{
t:vo(P[3]),a:vo(P[1]),k:/fuego/.test(Q)?"fuego":/adorac/.test(Q)?"adoracion":/alabanza/.test(Q)?"alabanza":""}};function J(){return g.e==="cargando"||g.e==="lista"?g.p:(g.e="cargando",Ue(),g.p=Promise.all([z("files"),z("\
playlists").catch(()=>[])]).then(([h,P])=>{let Q=new Set(P.filter(Ce=>Ce.is_enabled&&Ce.description!==Pt).map(Ce=>Ce.id)),we=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});g.todas=(Array.isArray(h)?h:h.rows||[]).
map(Ce=>{let Be=[...new Set((Ce.playlists||[]).filter(xe=>!Q.size||Q.has(xe.id)).map(xe=>Yr(xe.name)).concat(/^10_programas\//i.test(Ce.path||"")?["Mis grabaciones"]:[]))],ea=/^10_programas\//i.test(Ce.path||""),ia=ea&&(En(
Ce.title)||Ce.title),wa=Be.includes("Separadores")?O(Ce.title):null,xa=ia||(wa?wa.t:c(Ce.title))||String(Ce.path||"").split("/").pop().replace(/\.[^.]+$/,""),Ma=ia?En(Ce.title)?"En vivo":Ce.artist||"Tuyo":wa?wa.a:c(Ce.artist)||
"";return{id:Ce.id,t:xa,a:Ma,s:Ce.length||0,art:Ce.art?String(Ce.art).replace(/^https?:\/\/[^/]+/,""):"",g:Be,k:wa?wa.k:"",n:wa?Ce.artist||"":xa,q:Sn([xa,Ma,Ce.title,Ce.artist,Ce.album].concat(Be).join(" "))}}).sort((Ce,Be)=>we.
compare(Ce.n,Be.n));let Oe=new Map;g.todas.forEach(Ce=>Ce.g.forEach(Be=>Oe.set(Be,(Oe.get(Be)||0)+1))),g.grupos=An.map(Ce=>Ce[1]).filter(Ce=>Oe.has(Ce)).concat([...Oe.keys()].filter(Ce=>!An.some(Be=>Be[1]===Ce))).map(Ce=>[
Ce,Oe.get(Ce)]),g.e="lista",l.sep||(l.sep=g.todas.filter(Ce=>Ce.g.includes("Separadores")).slice(0,8).map(la),j())}).catch(h=>{g.e=h.cerrada?"cerrada":"error"}).then(()=>{Ue(),i()}))}let k=h=>q({id:h.id,t:h.t,a:h.a,s:h.s}),
F=h=>G().some(P=>P.id===h),B=()=>G().length<_t,Se=h=>{l.sep=G().filter(P=>P.id!==h),j(),i()};function oe(h){return!l.sep&&g.e!=="error"&&g.e!=="cerrada"?(Promise.resolve(J()).then(()=>{l.sep=l.sep||[],oe(h)}),!0):F(h.id)?
!0:B()?(l.sep=G().concat([la(h)]),j(),i(),f(),!0):!1}let me=()=>{g.e==="lista"&&(g.e="nada",J())};function ue(h,P){[...ce,...G()].forEach(Q=>{Q.id===h&&(Q.t=P)}),s(),o(),i(),me()}function Ie(h){Se(h);for(let P=ce.length-
1;P>=0;P--)ce[P].id===h&&w(P);me()}function Fe(){z("playlists").catch(h=>{h.cerrada&&(g.e="cerrada",i(),e.alAire()||ja("fila"))})}let Ke=()=>{(g.e==="cerrada"||g.e==="error")&&(g.e="nada",J())};document.addEventListener(
"visibilitychange",()=>{!document.hidden&&g.e==="cerrada"&&Ke()});let la=({id:h,t:P,a:Q,s:we,k:Oe})=>({id:h,t:P,a:Q,s:we,k:Oe}),za=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{
return!1}},Ca="fila",Sa="",sa="",qa=80,Na=null;function ja(h){Ca=h,Sa=h==="sep"?"Separadores":"",sa="",qa=80,a("busca").value="",a("bib").hidden&&(Na=za()?document.activeElement:null),m(a("bib-t"),h==="sep"?"Elige tus se\
paradores":"Canciones de la radio"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}Ke(),J(),Ue(),a(p?"bib-x":"busca").focus({preventScroll:!0})}let Da=0;function Aa(h){
if(!a("bib").hidden&&(Pa(),a("bib").hidden=!0,e.tapar(!1),Na?Na.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!h))try{history.state&&history.state.afBib&&(Da++,history.back())}catch{}}let Ya=()=>Da?
(Da--,!0):a("bib").hidden?!1:(Aa(!0),!0),ba=h=>Ca==="sep"?G().some(P=>P.id===h.id):ce.some(P=>P.id===h.id);function Fa(h,P){let Q=ba(P);h.classList.toggle("on",Q);let we=h.querySelector(".cb-signo");we.innerHTML=Q?r.bien:
r.mas,h.querySelector(".cb-cancion").setAttribute("aria-label",(Ca==="sep"?Q?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+P.t+"»")}function oa(h){let P=C("li"),Q=C("button","cb-redondo cb-oir"),we=C("button","cb-cancio\
n"),Oe=C("span");return P.dataset.id=h.id,Q.innerHTML=Ee===h.id?r.pausa:r.play,Q.setAttribute("aria-label","Oír antes «"+h.t+"», solo tú"),Q.onclick=()=>$a(h),Oe.append(C("b","",h.t),C("small","",[h.a,ut(h.s)].filter(
Boolean).join(" · "))),we.append(Oe,C("i","cb-signo")),we.onclick=()=>{if(Ca==="fila")q({id:h.id,t:h.t,a:h.a,s:h.s,art:h.art});else if(ba(h))l.sep=G().filter(Ce=>Ce.id!==h.id),j(),i();else if(G().length>=_t){m(a("bib-cu\
enta"),`Caben ${_t}: quita uno para poner otro.`);return}else l.sep=G().concat([la(h)]),j(),i(),f();Fa(P,h),ra()},P.append(Q,we),Fa(P,h),P}function ra(){let h=ce.length,P=ce.reduce((Q,we)=>Q+(we.s||0),0);m(a("bib-cuenta"),
g.e!=="lista"?"":Ca==="sep"?G().length+" de "+_t+" a mano":h?"En tu fila: "+go(h)+" · "+ho(P):"Toca una canción para agregarla")}function Ue(){if(a("bib").hidden)return;let h=a("canciones"),P=a("bib-dice"),Q=a("grupos"),
we=g.e==="lista";if(h.textContent="",P.textContent="",Q.textContent="",a("busca").disabled=!we,ra(),!we){let Be=C("p","",g.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este n\
avegador. La cabina queda abierta: al volver, aparecen aquí.":g.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(P.appendChild(Be),g.e==="cerra\
da"){let ea=C("a","cb-fuerte","Entrar al panel");ea.href="/login",ea.target="_blank",ea.rel="noopener",P.appendChild(ea)}if(g.e!=="cargando"){let ea=C("button","cb-suave",g.e==="cerrada"?"Ya entré":"Intentar otra vez");
ea.onclick=()=>{Ke()},P.appendChild(ea)}return}[["",g.todas.length]].concat(g.grupos).forEach(([Be,ea])=>{let ia=C("button","",(Be||"Todas")+" "+ea);ia.setAttribute("aria-pressed",String(Be===Sa)),ia.onclick=()=>{Sa=Be,qa=
80,Ue(),h.scrollTop=0},Q.appendChild(ia)});let Oe=Sn(sa).split(/\s+/).filter(Boolean),Ce=g.todas.filter(Be=>(!Sa||Be.g.includes(Sa))&&Oe.every(ea=>Be.q.includes(ea)));Ce.length||P.appendChild(C("p","",sa?`No encuentro «${sa}\
»${Sa?" en "+Sa:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),Ce.slice(0,qa).forEach(Be=>h.appendChild(oa(Be))),h.dataset.hay=String(Ce.length>qa)}a("canciones").addEventListener("scroll",h=>{let P=h.currentTarget;
if(P.dataset.hay==="true"&&P.scrollTop+P.clientHeight>P.scrollHeight-500){let Q=P.scrollTop;qa+=80,Ue(),P.scrollTop=Q}},{passive:!0});function va(){a("canciones").querySelectorAll("li").forEach(h=>{let P=Number(h.dataset.
id)===Ee;h.firstChild.innerHTML=P?r.pausa:r.play,h.firstChild.classList.toggle("on",P)})}function $a(h){if(E(),Ee===h.id){Pa();return}Ee=h.id,Y.src=T(h),Y.a.src=Y.src;let P=Y.a.play();P&&P.catch(()=>{}),va(),m(a("bib-cue\
nta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+h.t+"». Esto no sale al aire.")}function Pa(){Ee&&(Ee=0,Y.a.pause(),va(),ra())}a("m-vol").value=l.volMus==null?60:l.volMus,
a("s-vol").value=l.volSep==null?80:l.volSep,a("m-baja").checked=l.baja!==!1,a("m-sola").checked=l.sola!==!1,a("m-play").onclick=be,a("m-sigue").onclick=()=>je(X+1),a("m-parar").onclick=N,a("m-repite").onclick=()=>{l.repite=
!l.repite,j(),ee()},a("mini-play").onclick=be,a("mini-otra").onclick=()=>je(X+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=h=>{l.volMus=Number(h.target.value),j(),W&&L.gain.setTargetAtTime(l.volMus/100,
W.currentTime,.03)},a("s-vol").oninput=h=>{l.volSep=Number(h.target.value),j()},a("m-baja").onchange=h=>{l.baja=h.target.checked,j()},a("m-sola").onchange=h=>{l.sola=h.target.checked,j(),We()},a("m-avance").oninput=h=>{let P=y&&
y.a;if(!P||!isFinite(P.duration))return;_=!0;let Q=Number(h.target.value)/1e3*P.duration;m(a("m-va"),ut(Q)),m(a("m-falta"),"-"+ut(P.duration-Q))},a("m-avance").onchange=h=>{let P=y&&y.a;_=!1,P&&isFinite(P.duration)&&(P.currentTime=
Math.min(Number(h.target.value)/1e3*P.duration,P.duration-1))},a("m-vaciar").onclick=()=>{let h=ye()?y.m:null;for(let P=ce.length-1;P>=0;P--)ce[P]!==h&&w(P);h||(X=-1,o())},a("m-radio").onclick=()=>ja("fila"),a("s-elige").
onclick=()=>ja("sep"),a("archivos").onchange=h=>{I(h.target.files),h.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>Aa(),a("bib").addEventListener("click",h=>{h.target.id==="cb-bib"&&Aa()});let Ra=0;a("bu\
sca").oninput=h=>{clearTimeout(Ra);let P=h.target.value.trim();Ra=setTimeout(()=>{sa=P,qa=80,Ue(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=h=>{h.key==="Enter"&&h.target.blur()},a("m-foto").onerror=h=>{let P=h.
target;P.src.indexOf("generic_song")<0&&(P.src="/static/img/generic_song.jpg")};function ot(h){if(!a("bib").hidden)return h.key==="Escape"?(Aa(),!0):!1;if(h.key===" "&&ce.length&&!za())return h.preventDefault(),document.
activeElement&&document.activeElement.blur(),be(),!0;let P=/^[1-9]$/.test(h.key)?G()[Number(h.key)-1]:null;return P?(b(P),!0):!1}return o(),i(),setTimeout(J,700),{conectar:Re,nivelar:Ge,agachar:$,hacerSitio:fe,frenar:ne,
seguirla:te,otra:ge,alternar:be,callar:ke,alDia:ee,queda:d,precargar:f,tecla:ot,atras:Ya,cerrar:Aa,abierta:()=>!a("bib").hidden,meter:k,ponerSep:oe,quitarSep:Se,tieneSep:F,hayHueco:B,refrescar:me,renombrar:ue,olvidar:Ie,
cancion:()=>ye()&&!v?y.m:null,separador:()=>le,_:()=>({lista:ce.map(h=>h.t),i:X,suena:ye(),bib:g.e,todas:g.todas.length,va:y?y.a.currentTime:0,nivel:Z,guardados:R.size,plato:y===se?"A":y===re?"B":""})}}var ko="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",Ot=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Co=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Ao={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},Zr=[["platillo","Platillo","",{}]],Mo=([e,a,r,S],l)=>Object.assign({id:e,
n:a,d:r,g:l},l==="fondos"?{fondo:!0}:{},S),Xt=Object.keys(Ao).flatMap(e=>Ao[e].map(a=>Mo(a,e))).concat(Zr.map(e=>Mo(e,"")));var jn='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',Kr='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',Cn=12,ei=30*1048576,jo=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${jn}Favoritos</button>${Ot.map(([a,r,S])=>`<button type="button" \
data-grupo="${a}" data-k="${S}" aria-pressed="false">${r}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${jn}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${Kr}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function xo(e){let{$:a,O:r,recordar:S,motor:l,movil:j}=e,
E=window.AF_SONIDOS||ko,c=null,p,u,T,C,m,W=!1,L="",H=!1,de=[],se=null,re=0,V=new Map,Y=new Map,y=new Set,v=new Map,M=new Set,Z=()=>r.favs||Co,le=new Map(Xt.map(d=>[d.id,d])),Ee=d=>le.get(d)||de.find(x=>x.id===d),ce=(d,x,R)=>{
let G=c.currentTime,i=d.gain,b=i.value;i.cancelScheduledValues(G),i.setValueAtTime(b,G),i.linearRampToValueAtTime(x,G+R)},X=d=>Math.pow(d/80,1.5),Pe=()=>X(r.volSon==null?80:r.volSon),qe=()=>.55*X(r.volFon==null?80:r.volFon);
function Re(d,x){c=d.ctx,p=d.G,m=x,u=p(Pe()),T=p(qe()),C=p(1),u.connect(m),T.connect(C),C.connect(m);let R=p(1);return u.connect(R),C.connect(R),R}let Ne=d=>new Promise((x,R)=>{let G=c.decodeAudioData(d,x,R);G&&G.then&&G.
then(x,R)});async function ye(d){if(d.mio)return d.blob.arrayBuffer();let x=E+(d.archivo||d.id)+".mp3",R=null;try{R=await caches.open("af-sonidos");let i=await R.match(x);if(i)return i.arrayBuffer()}catch{}let G=await fetch(
x,{credentials:"omit"});if(!G.ok)throw new Error(String(G.status));return R&&R.put(x,G.clone()).catch(()=>{}),G.arrayBuffer()}function je(d){if(V.has(d)){let G=V.get(d);return V.delete(d),V.set(d,G),Promise.resolve(G)}if(Y.
has(d))return Y.get(d);let x=Ee(d),R=ye(x).then(Ne).then(G=>{Y.delete(d),M.delete(d),V.set(d,G);let i=j?26:70;if(x.fondo)for(let b of V.keys())b!==d&&Ee(b)&&Ee(b).fondo&&!v.has(b)&&V.delete(b);for(let b of V.keys()){if(V.
size<=i)break;!v.has(b)&&!Z().includes(b)&&V.delete(b)}return G},G=>{throw Y.delete(d),G});return Y.set(d,R),R}let Ve=0;function ee(){if(!c||Ve)return;let d=Z().concat($().map(x=>x.id),j?[]:Xt.map(x=>x.id)).find(x=>{let R=Ee(
x);return R&&!R.fondo&&!V.has(x)&&!M.has(x)});d&&(Ve=1,je(d).catch(()=>{M.add(d)}).then(()=>{Ve=0,setTimeout(ee,30)}))}async function ze(d){let x=Ee(d);if(x){if(l(),v.has(d)){x.remate&&!v.get(d).cae?U(d):K(d);return}if(y.
delete(d)){w(d);return}if(x.frena&&e.frenar&&!W&&e.frenar()){pe(d,1.5);return}if(!V.has(d)){y.add(d),M.delete(d),w(d);let R=Date.now();try{await je(d)}catch{let i=y.delete(d);M.add(d),w(d),i&&I("«"+x.n+"» no se pudo baj\
ar. Revisa tu internet y tócalo otra vez.","mal");return}if(!y.delete(d))return;if(Date.now()-R>(x.fondo?9e3:2500)){w(d),I("«"+x.n+"» ya está listo. Tócalo otra vez.");return}}be(x,V.get(d)),x.remate&&je(x.remate).catch(
()=>{})}}function be(d,x){!W&&!d.fondo&&e.anota("sonido",{t:d.n,g:d.mio?"Los míos":(Ot.find(b=>b[0]===d.g)||[])[1]});let R=c.createBufferSource(),G=p(d.fondo?0:d.gana||1),i={n:R,g:G,s:d,t:0};if(R.buffer=x,R.connect(G),G.
connect(d.fondo?T:u),d.vuelta||d.fondo){let[b,n]=d.vuelta||[0,x.duration];R.loop=!0,R.loopStart=b,R.loopEnd=n}if(d.fondo){for(let[b,n]of v)n.s.fondo&&K(b,1.4);W||(e.calla(),r.ultFon=d.id,S()),ce(G,d.gana||1,.9),R.start(0,
d.vuelta?d.vuelta[0]:0)}else R.start(),R.loop||(i.t=setTimeout(()=>N(d.id,i),x.duration*1e3),i.cola=setTimeout(()=>{i.cae=!0,Me()},Math.max(150,(x.duration-Math.min(1.2,x.duration*.3))*1e3)));v.set(d.id,i),i.desde=Date.now(),
i.dura=R.loop?0:x.duration,Me(),w(d.id),e.pintar()}let N=(d,x)=>{if(v.get(d)===x){v.delete(d);try{x.g.disconnect()}catch{}Me(),w(d),e.pintar()}};function K(d,x){let R=v.get(d);if(!R)return;clearTimeout(R.t),clearTimeout(
R.cola);let G=x||(R.s.fondo?1.6:.16);ce(R.g,0,G),v.delete(d),setTimeout(()=>{try{R.n.stop(),R.g.disconnect()}catch{}},G*1e3+60),Me(),w(d),e.pintar()}function U(d){let x=Ee(d).remate;K(d,.12),je(x).then(R=>be(Object.assign(
{},Ee(x),{id:d}),R)).catch(()=>{})}let he=d=>{y.clear();for(let x of[...v.keys()])K(x,d);te()},Me=()=>e.agachar(!W&&[...v.values()].some(d=>!d.s.fondo&&!d.cae));function ke(d){if(!c)return;let x=(d?.42:1)*([...v.values()].
some(R=>!R.s.fondo&&!R.cae)?.5:1);x!==se&&(C.gain.setTargetAtTime(x,c.currentTime,se==null||x<se?.12:.6),se=x)}let ve=()=>{for(let d of v.values())if(d.s.fondo)return d.s;return null},He=()=>Ee(r.ultFon)&&Ee(r.ultFon).fondo?
r.ultFon:"fondo-oracion";async function Ge(){if(!ve()){let d=He(),x=await je(d);ve()||be(Ee(d),x)}return ve()}let aa=d=>{let x=ve();x&&K(x.id,d||1.6)};function $(){return L==="favoritos"?Z().map(Ee).filter(Boolean):L==="\
mios"?de:Xt.filter(d=>d.g===L)}let fe=d=>d.mio?"mio":(Ot.find(x=>x[0]===d.g)||[])[2],ne=d=>y.has(d.id)?"Cargando…":M.has(d.id)?"No se pudo bajar":v.has(d.id)&&d.remate&&!v.get(d.id).cae?"Toca: platillo":v.has(d.id)&&d.
fondo?"Sonando":d.d||"";function te(){let d=a("sonidos"),x=$(),R=Z();d.textContent="",d.dataset.elige=String(H),x.forEach((i,b)=>{let n=document.createElement("button"),f=(z,O)=>{let J=document.createElement(z);return O&&
(J.textContent=O),n.append(J),J};n.type="button",n.className="cb-pad",n.dataset.sonido=i.id,n.dataset.k=fe(i),i.fondo&&(n.dataset.fondo=""),f("i"),f("b",i.n),f("small");let g=f("em");if(g.innerHTML=jn,g.hidden=!R.includes(
i.id)||L==="favoritos",L==="favoritos"&&!j&&b<9&&!H&&f("kbd","⇧"+(b+1)),n.onclick=()=>H?Te(i.id):ze(i.id),d.append(n),H&&i.mio){let z=document.createElement("div");z.className="cb-mio",z.innerHTML='<input type="text" m\
axlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[O,J]=z.querySelectorAll("input");O.value=
i.n,J.checked=!!i.fondo,O.onchange=()=>{i.n=O.value.trim()||i.n,Qe(i)},J.onchange=()=>{K(i.id),i.fondo=J.checked,Qe(i)},z.lastChild.onclick=()=>We(i),d.append(z)}w(i.id)});let G=L==="mios"&&!de.length?"Aquí van los tuyos\
: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":L==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":H?"Toca los que quieras ten\
er a mano. Hasta "+Cn+".":L==="favoritos"&&!x.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(s),q(G),a("son-elige").setAttribute("aria-pressed",String(H)),a("son-elige").lastChild.textContent=
H?"Listo":L==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.grupo===L)))}let ge="",s=0,q=d=>{ge=d;let x=a("son-nota");
x.dataset.tono="",x.textContent=d,x.hidden=!d},I=(d,x)=>{let R=a("son-nota");R.hidden=!1,R.dataset.tono=x||"",R.textContent=d,clearTimeout(s),s=setTimeout(()=>q(ge),6e3)};function w(d){let x=a("sonidos").querySelector('[\
data-sonido="'+d+'"]'),R=Ee(d);if(!x||!R)return;let G=v.get(d),i=x.firstChild;if(x.setAttribute("aria-pressed",String(!!G)),x.toggleAttribute("data-espera",y.has(d)),x.toggleAttribute("data-sigue",!!G&&!G.dura),x.querySelector(
"small").textContent=ne(R),i.style.transition="none",i.style.transform="",G&&G.dura){let b=(Date.now()-G.desde)/1e3;i.style.transform=`scaleX(${Math.min(1,b/G.dura)})`,i.offsetWidth,i.style.transition="transform "+Math.max(
0,G.dura-b)+"s linear",i.style.transform="scaleX(1)"}}let pe=(d,x)=>{let R=a("sonidos").querySelector('[data-sonido="'+d+'"]');R&&(R.setAttribute("aria-pressed","true"),setTimeout(()=>w(d),x*1e3))},Ae=d=>{L=d,r.grupoSon=
d,S(),te(),ee()};function Te(d){let x=Z().slice(),R=x.indexOf(d);if(R>=0)x.splice(R,1);else if(x.length>=Cn){I("Ya tienes "+Cn+". Quita uno para poner otro.","ojo");return}else x.push(d);r.favs=x,S();let G=a("sonidos").scrollTop;
te(),a("sonidos").scrollTop=G}let Je=(d,x)=>new Promise((R,G)=>{let i=indexedDB.open("af-cabina",1);i.onupgradeneeded=()=>i.result.createObjectStore("sonidos",{keyPath:"id"}),i.onerror=()=>G(i.error),i.onsuccess=()=>{let b=i.
result,n=b.transaction("sonidos",d),f=x(n.objectStore("sonidos"));n.oncomplete=()=>{b.close(),R(f&&f.result)},n.onabort=n.onerror=()=>{b.close(),G(n.error)}}}),Qe=({id:d,n:x,d:R,fondo:G,gana:i,blob:b,cuando:n})=>Je("read\
write",f=>f.put({id:d,n:x,d:R,fondo:G,gana:i,blob:b,cuando:n,mio:!0})).catch(()=>I("No se pudo guardar en este equipo.","mal"));async function We(d){K(d.id),de=de.filter(x=>x!==d),V.delete(d.id),r.favs&&(r.favs=r.favs.filter(
x=>x!==d.id),S()),te(),await Je("readwrite",x=>x.delete(d.id)).catch(()=>{})}function o(d){let x=d.getChannelData(0),R=d.numberOfChannels>1?d.getChannelData(1):x,G=Math.round(d.sampleRate*.4),i=0,b=0;for(let n=0;n<x.length;n+=
G>>1){let f=0,g=Math.min(x.length,n+G);for(let z=n;z<g;z++){let O=x[z],J=R[z];f+=O*O+J*J;let k=Math.max(Math.abs(O),Math.abs(J));k>b&&(b=k)}i=Math.max(i,f/(2*G))}return Math.min(6,.26/(Math.sqrt(i)+1e-6),1.3/(b+1e-6))}async function _(d){
l();let x=0,R=null;for(let G of d){if(G.size>ei){I("«"+G.name+"» pesa demasiado: hasta 30 MB.","mal");continue}I("Preparando «"+G.name+"»…");try{let i=await Ne(await G.arrayBuffer()),b="mio-"+Date.now().toString(36)+
x,n=(G.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);R={id:b,n:n.charAt(0).toUpperCase()+n.slice(1),d:i.duration<60?Math.max(1,Math.round(i.duration))+" s":Math.round(
i.duration/60)+" min",fondo:i.duration>45,gana:o(i),blob:G,cuando:Date.now(),mio:!0},await Qe(R),de.push(R),V.set(b,i),x++}catch{I("«"+G.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}x&&(L="\
mios",r.grupoSon=L,S(),te(),ae(),I(x===1?"«"+R.n+"» quedó en «Míos».":x+" sonidos quedaron en «Míos»."))}Je("readonly",d=>d.getAll()).then(d=>{de=(d||[]).sort((x,R)=>x.cuando-R.cuando),te()}).catch(()=>{});function ae(){
let d=a("son-g"),x=d.querySelector("[aria-pressed=true]");x&&d.scrollTo({left:x.offsetLeft-d.offsetLeft-(d.clientWidth-x.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(d=>{
d.onclick=()=>{Ae(d.dataset.grupo),ae()}}),a("son-elige").onclick=()=>{H=!H,te()},a("son-mas").querySelector("input").onchange=d=>{let x=[...d.target.files];d.target.value="",x.length&&_(x)},a("e-vol").value=r.volSon==null?
80:r.volSon,a("e-vol").oninput=d=>{r.volSon=Number(d.target.value),S(),c&&u.gain.setTargetAtTime(Pe(),c.currentTime,.03)},a("e-fon").value=r.volFon==null?80:r.volFon,a("e-fon").oninput=d=>{r.volFon=Number(d.target.value),
S(),c&&T.gain.setTargetAtTime(qe(),c.currentTime,.03)},L=["favoritos",...Ot.map(d=>d[0])].includes(r.grupoSon)?r.grupoSon:"favoritos",te(),{conectar:Re,preparar:ee,tocar:ze,parar:K,pararTodo:he,pararFondo:aa,nivelar:ke,fondo:ve,
acompana:Ge,alistarFondo:()=>je(He()).catch(()=>{}),suenan:()=>v.size,largo:()=>[...v.values()].some(d=>!d.dura||d.dura>2.5),probar:d=>{W=d,he(.05)},favorito:d=>{let x=Z()[d];x&&ze(x)},_:()=>({vivos:[...v.keys()],hechos:V.
size,pide:[...y],fallo:[...M],grupo:L,favs:Z(),mios:de.map(d=>({id:d.id,n:d.n,gana:d.gana,fondo:d.fondo})),fondo:(ve()||{}).id||"",volumen:u?u.gain.value:0,baja:C?C.gain.value:1})}}var qo=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],ai=["Suave","Normal","Fuerte"],zo=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${jo(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${qo.map(([a,r,S])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${r}</b><small>${S}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${ai.map((a,r)=>`<button type="button" data-fuerza="${r}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,ti=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,xn=new WeakMap;async function Lo(e){if(!xn.has(e)){let a=URL.createObjectURL(new Blob([ti],{type:"text/javas\
cript"}));xn.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await xn.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function ni(e,a){let r=Math.
round(a*e.sampleRate),S=e.createBuffer(2,r,e.sampleRate);for(let l=0;l<2;l++){let j=S.getChannelData(l),E=0;for(let c=0;c<r;c++){let p=c/r,u=.5*Math.pow(1-p,1.5)+.05;E+=(Math.random()*2-1-E)*u,j[c]=E/Math.sqrt(u)*Math.pow(
10,-3*p)*Math.min(1,c/500)}}return S}function oi(e){let a=e.sampleRate*3,r=e.createBuffer(1,a,e.sampleRate),S=r.getChannelData(0);for(let l=0;l<a;l++)S[l]=(Math.random()*2-1)*.1;for(let l=0;l<46;l++){let j=Math.floor(Math.
random()*(a-300)),E=Math.pow(Math.random(),3)*1.6+.25;for(let c=0;c<120;c++)S[j+c]+=(Math.random()*2-1)*E*Math.exp(-c/16)}return r}var ri=e=>{let a=new Float32Array(1025);for(let r=0;r<1025;r++)a[r]=Math.tanh(e*(r/512-1))/
Math.tanh(e);return a};function ii(e,a,r,S){let l=L=>{let H=e.createGain();return H.gain.value=L,H},j=l(1),E=l(1),c=[],p=(L,H,de,se)=>{let re=e.createBiquadFilter();return re.type=L,re.frequency.value=H,de!=null&&(re.Q.value=
de),se!=null&&(re.gain.value=se),re},u=(...L)=>{L.reduce((H,de)=>(H.connect(de),de))},T=(L,H)=>{let de=e.createDynamicsCompressor();return de.threshold.value=L,de.knee.value=10,de.ratio.value=H,de.attack.value=.004,de.release.
value=.16,de},C=L=>{let H=e.createWaveShaper();return H.curve=ri(L),H.oversample="2x",H},m=!1,W=.06;if(a==="locutor")u(j,p("lowshelf",160,null,[3,5,7][r]),p("peaking",390,1,[-2,-3,-4][r]),p("peaking",3300,.9,[2.5,4,5.5][r]),
p("highshelf",9500,null,[1,2,3][r]),T(-30,4),l([.8,.72,.64][r]),E);else if(a==="templo"){m=!0,W=3.2;let L=e.createDelay(.1),H=e.createConvolver();L.delayTime.value=.022,H.buffer=ni(e,3),u(j,L,p("highpass",220),p("lowpass",
5200),H,l([.45,.85,1.5][r]),E)}else if(a==="eco"){m=!0,W=4;let L=e.createDelay(1),H=l([.3,.42,.55][r]),de=p("lowpass",3200),se=p("highpass",240);L.delayTime.value=.33,u(j,de,se,L,l([.34,.5,.68][r]),E),L.connect(H),H.connect(
de)}else if(a==="telefono")u(j,p("highpass",430),p("highpass",430),p("lowpass",3e3),p("lowpass",3e3),p("peaking",1700,1,5),T(-26,6),l([1.4,2.2,3.4][r]),C([1.2,2,3.2][r]),l([.66,.39,.26][r]),E);else if(a==="antigua"){let L=e.
createDelay(.05),H=e.createOscillator(),de=l(5e-4),se=e.createBufferSource(),re=l([.1,.17,.28][r]),V=p("highpass",520);L.delayTime.value=.008,H.frequency.value=.9,H.connect(de),de.connect(L.delayTime),H.start(),se.buffer=
oi(e),se.loop=!0,se.start(),u(j,T(-28,5),l([1.8,2.8,4.4][r]),C([1.6,2.6,4][r]),L,V,p("highpass",520),p("lowpass",2500),p("lowpass",2500),p("peaking",1150,1.1,4),l([.56,.4,.31][r]),E),se.connect(re),re.connect(V),c.push(H,
se)}else a==="profunda"&&(S.parameters.get("r").value=[.87,.8,.73][r],u(j,S,p("lowshelf",170,null,3),p("peaking",2600,.8,3),l(.8),E),W=.08);return{e:j,s:E,seco:m,cola:W,quitar:()=>{c.forEach(L=>{try{L.stop()}catch{}});try{
E.disconnect(),a==="profunda"&&S.disconnect()}catch{}}}}function Do({anota:e,$:a,O:r,recordar:S,motor:l,pintar:j,yo:E,movil:c,mesa:p}){let u=null,T,C,m,W,L,H=!1,de=0,se=!1,re={id:r.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},V={id:"natural",rama:null,grave:null},Y=()=>H?V:re,y=xo({$:a,O:r,recordar:S,motor:l,movil:c,pintar:j,agachar:ee=>p().agachar(ee),frenar:()=>p().frenar(),calla:()=>p().hacerSitio(),anota:e}),v=(ee,ze)=>a("p-vo\
z").querySelectorAll(ee).forEach(ze),M=ee=>{let ze=(r.fuerza||{})[ee];return ze==null?1:ze},Z=(ee,ze,be)=>{let N=u.currentTime,K=ee.gain,U=K.value;K.cancelScheduledValues(N),K.setValueAtTime(U,N),K.linearRampToValueAtTime(
ze,N+be)};function le(ee){u=ee.ctx,T=ee.G,C=T(1),re.seco=T(1),re.sale=T(1),m=T(1),W=T(1),L=T(1),V.seco=T(1),V.sale=T(0),C.connect(re.seco),re.seco.connect(re.sale),re.sale.connect(W),W.connect(L),V.seco.connect(V.sale),V.
sale.connect(L),m.connect(ee.maestro);let ze=y.conectar(ee,m);return u.audioWorklet?Lo(u).then(be=>{re.grave=be,re.id==="profunda"&&ce(re)}).catch(Ee):Ee(),re.id!=="natural"&&ce(re),{entra:C,sale:re.sale,oreja:L,sonidos:ze}}
let Ee=()=>{se=!0,v("[data-voz=profunda]",ee=>{ee.hidden=!0}),Y().id==="profunda"&&X("natural")};function ce(ee){if(!u)return;let ze=ee.rama;if(ee.rama=null,ze)try{Z(ze.e,0,.03),ze.seco||Z(ze.s,0,.03),setTimeout(()=>{(!ee.
rama||ee.rama.id!=="profunda"||ze.id!=="profunda")&&ze.quitar();try{C.disconnect(ze.e)}catch{}},ze.cola*1e3+60)}catch{}if(ee.id!=="natural"&&(ee.id!=="profunda"||ee.grave)){if(ze&&ze.id==="profunda"&&ee.id==="profunda"){
ee.rama=ze,ee.grave.parameters.get("r").value=[.87,.8,.73][M(ee.id)],Z(ze.e,1,.03),Z(ze.s,1,.03);return}ee.rama=ii(u,ee.id,M(ee.id),ee.grave),ee.rama.id=ee.id,ee.rama.e.gain.value=0,C.connect(ee.rama.e),ee.rama.s.connect(
ee.sale),Z(ee.rama.e,1,.03)}Z(ee.seco,!ee.rama||ee.rama.seco?1:0,.03)}function X(ee){let ze=Y();ee===ze.id||ee==="profunda"&&se||(ze.id=ee,H||(r.voz=ee,S()),ce(ze),je(),j())}function Pe(ee){if(ee!==H){if(l(),clearTimeout(
de),y.probar(ee),H=ee,ee)V.id=re.id,C.connect(V.seco),!V.grave&&!se&&Lo(u).then(ze=>{V.grave=ze,H&&V.id==="profunda"&&ce(V)}).catch(()=>{}),ce(V),Z(m,0,.01);else{V.id="natural",ce(V);try{C.disconnect(V.seco)}catch{}de=setTimeout(
()=>Z(m,1,.03),260)}Z(V.sale,ee?1:0,.04),Z(W,ee?0:1,.04),je(),j()}}let qe=()=>{let ee=V.id;Pe(!1),X(ee)};function Re(ee,ze){let be=0,N=0,K="",U=!1,he=0,Me=0;ee.addEventListener("pointerdown",ve=>{ve.button||(l(),K=Y().id,
U=!1,N=performance.now(),he=ve.clientX,Me=ve.clientY,clearTimeout(be),be=setTimeout(()=>{U=!0,X(ze)},ve.pointerType==="mouse"?0:80))});let ke=ve=>{if(!N)return;clearTimeout(be);let He=performance.now()-N>450;N=0,ve.type===
"pointercancel"?U&&X(K):X(He?K:K===ze?"natural":ze)};ee.addEventListener("pointermove",ve=>{N&&performance.now()-N<350&&Math.hypot(ve.clientX-he,ve.clientY-Me)>14&&ke({type:"pointercancel"})}),ee.addEventListener("pointe\
rup",ke),ee.addEventListener("pointercancel",ke),ee.addEventListener("contextmenu",ve=>ve.preventDefault()),ee.addEventListener("click",ve=>{ve.detail===0&&(l(),X(Y().id===ze?"natural":ze))})}let Ne="";function ye(ee){if(ee){
if(Ne)return;Ne=Y().id==="eco"?"natural":Y().id,l(),X("eco")}else Ne&&(X(Ne),Ne="")}function je(){let ee=E(),ze=Y();v("[data-voz]",ve=>ve.setAttribute("aria-pressed",String(ve.dataset.voz===ze.id))),a("fuerza").hidden=ze.
id==="natural",v("[data-fuerza]",ve=>ve.setAttribute("aria-pressed",String(Number(ve.dataset.fuerza)===M(ze.id))));let be=a("e-prueba"),N=a("e-sacar"),K=H?ee.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en\
 mis audífonos»":ee.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los oyentes, no",U=ee.graba?"Ponerlo":"Sacar al aire",he=U+": "+Ve(V.id);be.hidden=!ee.aire,be.firstChild.checked=H,be.dataset.si=String(H),a(
"p-efectos").dataset.prueba=a("p-voz").dataset.prueba=String(H),be.querySelector("small").textContent!==K&&(be.querySelector("small").textContent=K),N.hidden=!H||V.id===re.id,N.setAttribute("aria-label",he),N.textContent!==
U&&(N.textContent=U);let Me="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(ee.aire||ee.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),ke=a("e-dice");ke.textContent!==Me&&(ke.textContent=
Me),a("e-probar").hidden=ee.aire||!ee.abierto}v("[data-voz]",ee=>{ee.dataset.voz==="natural"?ee.onclick=()=>X("natural"):Re(ee,ee.dataset.voz)}),v("[data-fuerza]",ee=>{ee.onclick=()=>{r.fuerza=Object.assign({},r.fuerza,{
[Y().id]:Number(ee.dataset.fuerza)}),S(),ce(Y()),je()}}),a("e-prueba").firstChild.onchange=ee=>Pe(ee.target.checked),a("e-sacar").onclick=qe;function Ve(ee){return(qo.find(ze=>ze[0]===ee)||[])[1]}return je(),{conectar:le,
son:y,dejarPrueba:()=>{H&&Pe(!1)},tecla:ye,pintar:je,voz:X,activa:()=>re.id,nombre:()=>Ve(re.id),quitar:()=>{Pe(!1),X("natural")},acabo:()=>{Pe(!1),y.pararTodo(.3),re.id!=="locutor"&&X("natural")},_:()=>({activa:Y().id,enAire:re.
id,prueba:H,nivel:M(Y().id),son:y._(),grave:!!re.grave,aire:m?m.gain.value:1})}}var si=[1875,2344,2812],Ln=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,li=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Po=e=>new Promise(a=>setTimeout(a,e)),Ro=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function ci(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),r=a?a[1]:e,S=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+r:(Ln.test(r)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(r)?"Parlantes":r)+(S?" · "+S:"")}function _o({$:e,O:a,recordar:r,motor:S,suave:l,hoja:j,cerrarHoja:E,avisar:c,pintar:p,abrirMic:u,yo:T}){let C=null,m=null,W=null,L=null,H=!1,de=!1,se=!1,re="",V="",Y="",y=0,v=[],M=()=>a.
volOido==null?100:a.volOido,Z=(w,pe)=>{w.textContent!==pe&&(w.textContent=pe)};function le(w){C=w.ctx,m=w.G(1),W=w.G(0),L=w.G(M()/100);let pe=w.limitador();return w.voz.connect(W),W.connect(m),m.connect(pe),pe.connect(L),
L.connect(C.destination),qe(),m}function Ee(w){w=w.filter(Ae=>Ae.kind==="audiooutput"&&Ae.label);let pe=w.find(Ae=>Ae.deviceId==="default");v=w.filter(Ae=>Ae.deviceId&&!/^(default|communications)$/.test(Ae.deviceId)).map(
Ae=>({id:Ae.deviceId,t:Ae.label,n:ci(Ae.label),base:!!pe&&pe.label.endsWith(Ae.label)})),qe()}let ce=()=>v.find(w=>w.id===a.salida)||v.find(w=>w.base)||{id:"",t:"",n:""},X=()=>v.length>1&&!!(C&&C.setSinkId),Pe=()=>[a.salida||
""].concat(T().mics.map(w=>w.id),v.map(w=>w.id)).join("|");async function qe(){if(!C||!C.setSinkId)return;let w=v.some(pe=>pe.id===a.salida)?a.salida:"";if(C.sinkId!==w){try{await C.setSinkId(w)}catch{if(w)try{await C.setSinkId(
"")}catch{}}C.state!=="running"&&C.resume().catch(()=>{})}}let Re=w=>{w.setSinkId&&v.some(pe=>pe.id===a.salida)&&w.setSinkId(a.salida).catch(()=>{})};function Ne(w,pe){let Ae=(Je,Qe)=>{let We=document.createElement("opti\
on");We.value=Je,We.textContent=Qe,w.appendChild(We)},Te=v.find(Je=>Je.base);Ae("",Te?Te.n+" (la de este equipo)":"La de este equipo"),v.forEach(Je=>{Je!==Te&&Ae(Je.id,Je.n)}),w.value=v.some(Je=>Je.id===a.salida&&Je!==Te)?
a.salida:"",w.onchange=async()=>{a.salida=w.value,r(),re="",H&&l(W,0,.005),await qe(),pe()}}let ye=()=>{let w=T().flujo;return!!w&&w.getAudioTracks()[0].getSettings().echoCancellation===!0},je=()=>de||H||!!a.oirme&&!se,Ve=()=>{
T().flujo&&a.modo!=="mesa"&&!ye()&&!je()&&u(!0)};async function ee(w){if(de||T().ocupado)return;if(H){a.oirme=!1,r(),be();return}a.oirme=!0,r(),de=!0,se=!1,S(),p();let pe="";try{if((!T().flujo||ye())&&!await u(!!T().flujo))
return;pe=T().fase==="lista"?await N():re===Pe()||Ln.test(ce().t)?"bien":"aire"}finally{de=!1,p()}pe==="bien"?ze():pe==="bocina"?(se=!0,Ve(),w?c("Eso suena por la bocina. Conecta tus audífonos para oírte."):K("bocina")):
pe==="aire"?K("aire"):w||c("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function ze(){T().flujo&&(H=!0,se=!1,re=Pe(),Ge=ve=ne=fe=0,ke.length=0,l(W,1,.04),p(),setTimeout(
p,1600))}function be(){H=!1,W&&l(W,0,.008),p(),T().fase==="lista"&&Ve()}async function N(){for(let ae=0;ae<12&&!T().senal;ae++)await Po(100);if(!T().senal)return"sordo";let w=T().crudo,pe=new Float32Array(w.frequencyBinCount),
Ae=C.sampleRate/w.fftSize,Te=si.map(ae=>Math.round(ae/Ae)),Je=C.currentTime+.14,Qe=[];w.smoothingTimeConstant=0,Te.forEach((ae,d)=>{let x=C.createOscillator(),R=C.createGain(),G=Je+d*.17;x.frequency.value=ae*Ae,R.gain.setValueAtTime(
0,G),R.gain.linearRampToValueAtTime(.13,G+.012),R.gain.setValueAtTime(.13,G+.09),R.gain.exponentialRampToValueAtTime(4e-4,G+.27),x.connect(R),R.connect(C.destination),x.start(G),x.stop(G+.3)});for(let ae=performance.now()+
1250;performance.now()<ae;await Po(15))w.getFloatFrequencyData(pe),Qe.push({t:C.currentTime,nota:Te.map(d=>Math.max(pe[d-1],pe[d],pe[d+1])),lado:Te.map(d=>Math.max(pe[d-5],pe[d+5]))});if(Qe.length<20)return"sordo";let We=ae=>ae.
sort((d,x)=>d-x)[ae.length>>1],o=a.fuga&&a.fuga.con===Pe()?Math.min(-40,a.fuga.db+8):-66,_=0;y=-99;for(let ae=0;ae<.6;ae+=.015){let d=Te.map((x,R)=>{let G=Je+R*.17+ae,i=Qe.filter(f=>f.t>=G+.02&&f.t<=G+.1),b=Qe.filter(f=>f.
t>=G-.075&&f.t<=G-.01);if(!i.length||!b.length)return 0;let n=We(i.map(f=>f.nota[R]));return n>o&&n-We(i.map(f=>f.lado[R]))>8&&n-We(b.map(f=>f.nota[R]))>8?n:0}).filter(Boolean);d.length>_&&(_=d.length,y=Math.min(...d),Y=
_+" de 3, "+Math.round(y)+" dB, "+Math.round(ae*1e3)+" ms")}return _||(Y="ninguno"),_>1?"bocina":"bien"}function K(w){let pe=()=>{E(),a.oirme=!1,r()},Ae=()=>{E(),H&&(H=!1,l(W,0,.008)),ee()},Te=()=>{E(),se=!1,ye()?u(!0).then(
ze):ze()},[Je,Qe,We]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y prueba otra vez.</p\
>",[["Ahora no",pe],["Sí, son audífonos",()=>{a.fuga={con:Pe(),db:Math.round(y)},r(),Te()}],["Probar otra vez",Ae,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",T().fase==="graba"?"<p>Estás grabando. Si tu voz sa\
le por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{pe(),Ve()}],["Sí, oírme",Te,"fuerte"]]],nada:["Si no te oyes",
'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(T().fase==="lista"?"<li>Toca «Probar»: suenan tres \
toques suaves.</li>":"")+"</ul>",T().fase==="lista"?[["Cerrar",E],["Probar",Ae,"fuerte"]]:[["Entendido",E,"fuerte"]]]}[w];j(Je,Qe+(X()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-nota">¿\
Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),We),e("salida")&&Ne(e("salida"),()=>{(w!=="aire"||Ln.test(ce().t))&&Ae()})}function U(){V||(V=Pe()),H&&l(W,0,.005)}function he(){let w=V!==Pe();
if(V="",qe(),!w){H&&l(W,1,.05);return}let pe=H;H=!1,re="",se=!1,p(),T().fase==="lista"?a.oirme&&T().flujo&&setTimeout(()=>{!H&&a.oirme&&ee(!0)},700):pe&&(c("Cambiaron tus audífonos. Cuando los tengas puestos, toca «Oírme\
»."),se=!0,Ve())}let Me=new Float32Array(512),ke=[],ve=0,He=0,Ge=0,aa=0,$=0,fe=0,ne=0;function te(w){if(!H){ke.length=0;return}let pe=T().crudo;pe.smoothingTimeConstant=0,pe.getFloatFrequencyData(Me);let Ae=8,Te=1e-12,Je=0;
for(let o=8;o<420;o++)Te+=Math.pow(10,Me[o]/10),Me[o]>Me[Ae]&&(Ae=o);let Qe=10*Math.log10(Te);if(Ge){if(w-Ge>150&&($=Math.min($,Qe)),w-Ge<560)return;if(Ge=0,ke.length=0,ve=-30,$>aa-10){fe=w+Math.min(9e4,4e3*Math.pow(3,ne++)),
l(W,1,.05);return}H=!1,se=!0,re="",p(),c("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Ve();return}ke.push(Qe),ke.length>12&&ke.shift(),aa=ke.reduce((o,_)=>o+_,0)/ke.length;for(let o=Ae-2;o<=
Ae+2;o++)Je+=Math.pow(10,Me[o]/10);ve=Me[Ae]>-34&&Je>.8*Te&&Math.abs(Ae-He)<2?ve+1:Math.min(ve,0),He=Ae;let We=w>fe&&ke.length===12&&aa>-42&&Math.max(...ke)-Math.min(...ke)<8;(ve>=4||We)&&(We||(aa=Qe),Ge=w,$=0,l(W,0,.004))}
let ge=()=>li.test(ce().t)||!!C&&(C.baseLatency||0)+(C.outputLatency||0)>.15;function s(){let w=e("oirme"),pe=T();w.setAttribute("aria-checked",String(H)),w.dataset.prueba=String(de),Z(w.querySelector("b"),de?"Un momento\
…":H?"Te estás oyendo":"Oírme en mis audífonos"),Z(w.querySelector("small"),de?pe.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":H?pe.mudo?pe.fase==="graba"?"Solo tú: tu voz no se graba":"Sol\
o tú: los oyentes no te escuchan":ge()?"Sin cable te llega un poco tarde":pe.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),e("oidos-mas").hidden=!H&&M()===100,e("\
oido-no").hidden=!H}e("oirme").onclick=()=>ee(),e("oido-no").onclick=()=>K("nada"),e("voido").value=M(),e("voido").oninput=w=>{a.volOido=Number(w.target.value),r(),L&&l(L,a.volOido/100,.03)};let q=null,I=null;return{conectar:le,
leer:Ee,por:Re,oye:()=>H,sinEco:je,alternar:ee,antes:U,cambio:he,vigilar:te,pintar:s,revisar:qe,abierto:()=>{a.oirme&&!H&&T().fase==="lista"&&ee(!0)},cerrado:()=>{H=!1,W&&l(W,0,.008)},_:()=>{m&&!q&&(q=C.createAnalyser(),
q.fftSize=2048,L.connect(q),I=new Float32Array(2048));let w=0;if(q){q.getFloatTimeDomainData(I);for(let pe of I)w=Math.max(w,Math.abs(pe))}return{si:H,probando:de,bocina:se,eco:ye(),oye:w,medida:Y,sale:ce().n,salidas:v.map(
pe=>pe.n)}}}}function ui(){let a=new DataView(new ArrayBuffer(160044)),r=(S,l)=>{for(let j=0;j<l.length;j++)a.setUint8(S+j,l.charCodeAt(j))};r(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),r(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),r(36,"data"),a.setUint32(40,8e4*2,!0);for(let S=0;S<8e4;S++)a.setInt16(44+S*2,Math.round(Math.random()*
2-1),!0);return new Blob([a.buffer],{type:"audio/wav"})}function Oo(e){let a=null,r=!1,S=null,l=0,j=0,E=0,c=null,p="",u=!1;function T(){a||(a=new Audio(URL.createObjectURL(ui())),a.loop=!0,a.addEventListener("pause",()=>{
r&&setTimeout(()=>{r&&a.paused&&a.play().catch(()=>{})},250)})),r=!0,a.play().catch(()=>{}),m()}function C(){r=!1,a&&a.pause(),L(),c=null,u=!1,p="";let Y=navigator.mediaSession;if(Y)try{Y.metadata=null,Y.playbackState="n\
one",["play","pause","nexttrack"].forEach(y=>Y.setActionHandler(y,null))}catch{}}function m(){let Y=navigator.mediaSession;if(!Y||!r)return;let y=e.yo(),v=y.cancion?"Suena «"+y.cancion.t+"»":y.mudo?"Micrófono cerrado":
"Tu micrófono está abierto";if(v!==p){p=v;try{Y.metadata=new MediaMetadata({title:"Estás al aire",artist:v,album:"Avivando el Fuego Radio",artwork:[{src:y.cancion&&y.cancion.art||e.foto}]}),Y.playbackState="playing",Y.
setActionHandler("play",()=>e.mesa().alternar()),Y.setActionHandler("pause",()=>{e.mesa().alternar(),a.play().catch(()=>{})}),Y.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function W(){try{let Y=URL.createObjectURL(
new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),y=new Worker(Y);y.onmessage=de,S=()=>{y.terminate(),URL.revokeObjectURL(Y)}}catch{let y=setInterval(de,200);S=()=>clearInterval(y)}}let L=()=>{
S&&(S(),S=null)};function H(){c={en:Date.now(),nada:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},l=0,E=Date.now(),u=!1,S||W()}function de(){let Y=Date.now(),y=e.yo();if(!c||!y.aire){L();return}e.mirar(),m();let v=Math.min(
Y-E,2e3);if(E=Y,!c.cedida){if(y.suena||y.voz){l=0,c.fondoEn&&!y.voz&&e.son().fondo()&&Y-c.fondoEn>(window.AF_RATO||18e4)&&(c.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}c.nada+=v,l=l||Y,Y-l>(e.movil?100:1500)&&Y>j&&
se(Y)}}function se(Y){j=Y+4e3,e.sinPrueba();let y=c.canciones.length<40&&e.mesa().seguirla();if(y){c.canciones[c.canciones.length-1]!==y.t&&c.canciones.push(y.t),j=Y+1500;return}let v=c;e.son().acompana().then(M=>{c!==v||
!M||(c.fondo=M.n,c.fondoEn=c.fondoEn||Date.now())},()=>{c===v&&!c.cedida&&e.yo().aire&&(c.cedida=!0,e.ceder())})}function re(){L();let Y=c;if(c=null,!Y)return null;if(Y.cedida){let y=()=>{u=!!e.son().fondo(),e.retomar()};
e.son().acompana().then(y,y)}else u=!!Y.fondo&&!!e.son().fondo();return Y}function V(){u&&(u=!1,e.son().pararFondo(5))}return{sostener:T,soltar:C,rotular:m,sale:H,vuelve:re,habla:V,_:()=>({puesto:r,suena:!!a&&!a.paused,r:c,
sueltaFondo:u,dicho:p})}}var Io={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},qn=["guion","mensajes","reportes"],zn=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${Io[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,No=()=>zn("guion","Abriendo tu guion…"),Vo=()=>zn("mensajes","Abr\
iendo los mensajes…"),Bo=()=>zn("reportes","Abriendo tus reportes…");function Uo(e){let{$:a}=e,r={guion:null,mensajes:null,reportes:null},S=!1,l=!1,j=0,E=0,c=0,p="",u=0,T={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function C(y){let v=r[y];if(v&&!v.fallo)return;let M=a("p-"+y),Z=M.querySelector(".cb-marco-dice");v&&v.f.remove();let le=document.createElement("iframe"),Ee=r[y]={f:le,hola:!1,fallo:!1,t:0};le.title=Io[y],
le.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",le.src=e.web+"/cabina/"+y+"?incrustado=cabina",Z.hidden=!1,Z.firstChild.textContent="Abriendo "+T[y]+"…",Z.lastChild.hidden=!0;let ce=()=>{Ee.hola||
r[y]!==Ee||(Ee.fallo=!0,Z.hidden=!1,Z.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+T[y]+".",Z.lastChild.hidden=!1)};Ee.t=setTimeout(()=>{Ee.cargo||ce()},15e3),le.onload=
()=>{fetch(le.src,{mode:"no-cors",credentials:"omit"}).then(()=>{Ee.cargo=!0,Ee.fallo=!1,Z.hidden=!0,y==="mensajes"&&setTimeout(()=>{r[y]===Ee&&!Ee.hola&&(Ee.sinHola=!0,de())},2500)},()=>{clearTimeout(Ee.t),ce()})},M.append(
le)}let m=(y,v)=>{let M=r[y];if(M&&(M.hola||v.tipo==="guarda"))try{M.f.contentWindow.postMessage(Object.assign({af:"cabina"},v),e.web)}catch{}};window.addEventListener("message",y=>{if(y.origin!==e.web||!y.data)return;let v=y.
data.af,M=r[v];if(!M||y.source!==M.f.contentWindow)return;let Z=y.data;if(Z.tipo==="hola")M.hola=!0,M.fallo=!1,clearTimeout(M.t),a("p-"+v).querySelector(".cb-marco-dice").hidden=!0,m(v,{tipo:"hola"}),m(v,se()),m(v,{tipo:"\
visible",si:e.seVe(v)}),v==="mensajes"&&de();else if(v==="mensajes"&&Z.tipo==="guardado"){let le=W.get(Z.id);if(!le)return;W.delete(Z.id),clearTimeout(le.t),Z.ok?le.si(Z.datos):le.no({motivo:Z.motivo||"no"})}else v==="re\
portes"&&Z.tipo==="pide"?e.trae(String(Z.que||""),Z.datos||{}).then(le=>m(v,{tipo:"trae",id:Z.id,ok:!0,datos:le}),le=>m(v,{tipo:"trae",id:Z.id,ok:!1,motivo:le&&le.cerrada?"cerrada":le&&le.motivo||(navigator.onLine===!1?"\
red":"no")})):v==="guion"&&Z.tipo==="voz"?(S=!!Z.quiero,S&&m(v,{tipo:"voz",hablando:l})):v==="guion"&&Z.tipo==="pantalla"?e.pantalla(!!Z.completa):v==="mensajes"&&Z.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(
Z.cuantos)||0))):v==="mensajes"&&Z.tipo==="ir"&&Z.parte==="guion"&&(C("guion"),e.ver("guion"))}),qn.forEach(y=>{a("p-"+y).querySelector("[data-otra-vez]").onclick=()=>C(y)});let W=new Map,L=0;function H(y,v,M){return C("\
mensajes"),new Promise((Z,le)=>{let Ee=++L,ce={si:Z,no:le,que:y,datos:v,ida:!1};W.set(Ee,ce),de(),ce.t=setTimeout(()=>{W.delete(Ee);let X=r.mensajes;le({motivo:X&&X.cargo&&!X.hola?"sesion":"red"})},M||25e3)})}function de(){
let y=r.mensajes;y&&(y.hola||y.sinHola)&&W.forEach((v,M)=>{v.ida||(v.ida=!0,m("mensajes",{tipo:"guarda",id:M,que:v.que,datos:v.datos}))})}let se=()=>Object.assign({tipo:"estado"},e.yo());function re(){if(!r.guion&&!r.mensajes&&
!r.reportes)return;let y=e.yo(),v=[y.alAire,y.desde,y.microfono,y.cancion].join("|"),M=Date.now();if(v===p&&!(y.cancion&&M-u>5e3))return;p=v,u=M;let Z=se();qn.forEach(le=>m(le,Z))}function V(y){if(!S)return;let v=Date.now();
y?(j=j||v,E=v):l||(j=0);let M=l;!l&&j&&v-j>=150?l=!0:l&&v-E>=700&&(l=!1,j=0),(l!==M||l&&v-c>1e3)&&(c=v,m("guion",{tipo:"voz",hablando:l}))}function Y(y){for(let v of qn){let M=y.includes(v),Z=a("p-"+v);M&&C(v),Z.dataset.
si!==String(M)&&(Z.dataset.si=String(M),Z.setAttribute("aria-hidden",String(!M)),m(v,{tipo:"visible",si:M}))}}return{abrir:C,mostrar:Y,estado:re,voz:V,correo:H,sesion:()=>{let y=r.mensajes;return!!(y&&y.hola)},_:()=>({guion:!!r.
guion,mensajes:!!r.mensajes,reportes:!!(r.reportes&&r.reportes.hola),cartas:W.size,holaG:!!(r.guion&&r.guion.hola),holaM:!!(r.mensajes&&r.mensajes.hola),habla:l,quiereVoz:S})}}function Ho(){let e=[],a=!1,r=0,S=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(l){e.push(l),S()},cerrar(l){let j=e.lastIndexOf(l);j<0||(e.splice(j,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let E=!1;try{E=history.state&&history.state.af}catch{}E&&(r++,setTimeout(()=>{r=0},700),history.back())},0))},atras(){if(r)return r--,!0;if(!e.length)return a=!1,!1;a=!1;let l=e.pop();return l()===!1&&e.push(l),e.length&&
S(),!0},hay:()=>e.length}}var Zt={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},Wa=(e,a)=>e==="ogg"?.02:Zt[e].cuadro/a;async function Pn(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(Go(a,e))).supported)return a}catch{}return null}var Go=(e,a)=>({codec:Zt[e].codec,sampleRate:a,numberOfChannels:2,bitrate:Zt[e].
kbps*1e3});function Rn(e,a,r,S){let l=0,j=new AudioEncoder({error:S,output:(E,c)=>{let p=c&&c.decoderConfig&&c.decoderConfig.description,u=new Uint8Array(E.byteLength);E.copyTo(u),r(u,p?new Uint8Array(p.buffer?p.buffer.slice(
p.byteOffset,p.byteOffset+p.byteLength):p.slice(0)):null)}});return j.configure(Go(e,a)),{poner(E){let c=E.length/2,p=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:c,timestamp:Math.round(
l/a*1e6),data:E});l+=c,j.encode(p),p.close()},cola:()=>j.encodeQueueSize,turno:()=>new Promise(E=>{j.addEventListener("dequeue",E,{once:!0}),setTimeout(E,400)}),acabar:()=>j.flush().then(()=>{try{j.close()}catch{}}),cerrar:()=>{
try{j.close()}catch{}}}}function Fo(e){let a=Math.tan(Math.PI*1681.974450955533/e),r=.7071752369554196,S=Math.pow(10,3.999843853973347/20),l=Math.pow(S,.4996667741545416),j=1+a/r+a*a,E=[(S+l*a/r+a*a)/j,2*(a*a-S)/j,(S-l*a/
r+a*a)/j,2*(a*a-1)/j,(1-a/r+a*a)/j];a=Math.tan(Math.PI*38.13547087602444/e);let c=.5003270373238773,p=1+a/c+a*a,u=[1,-2,1,2*(a*a-1)/p,(1-a/c+a*a)/p],T=new Float64Array(4);return C=>{let m=E[0]*C+T[0];return T[0]=E[1]*C-E[3]*
m+T[1],T[1]=E[2]*C-E[4]*m,C=m,m=u[0]*C+T[2],T[2]=u[1]*C-u[3]*m+T[3],T[3]=u[2]*C-u[4]*m,m}}function _n(e,a){let r=Fo(a),S=Fo(a),l=Wa(e,a)*a,j=0,E=0,c=0,p=l,u=0,T={pico:[],fuerza:[],ahora:0,poner(C){let m=C.length/2;for(let W=0;W<
m;W++){let L=C[W],H=C[m+W],de=Math.max(L<0?-L:L,H<0?-H:H);de>j&&(j=de);let se=r(L),re=S(H);E+=se*se+re*re,c++,u++,u>=p&&(T.pico.push(di(j)),T.fuerza.push(E/c),T.ahora=j,j=E=c=0,p+=l)}}};return T}var di=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),On=e=>e?(e-255)/3:-90;function In(e,a,r=0,S=e.length){let l=Math.max(1,Math.round(.4/a)),j=Math.max(1,Math.round(.1/a)),E=[],c=m=>-.691+10*Math.log10(m||1e-12);if(S-r<l){
let m=0;for(let W=r;W<S;W++)m+=e[W];return c(m/Math.max(1,S-r))}for(let m=r;m+l<=S;m+=j){let W=0;for(let L=0;L<l;L++)W+=e[m+L];E.push(W/l)}let p=m=>m.reduce((W,L)=>W+L,0)/m.length,u=E.filter(m=>c(m)>-70);if(!u.length)return-90;
let T=c(p(u))-10,C=u.filter(m=>c(m)>T);return c(p(C.length?C:u))}function Qo(e,a){let r=0;for(let c of e)c>r&&(r=c);if(On(r)<-50)return[0,e.length];let S=Math.max(117,r-114),l=c=>e[c]>S&&(e[c+1]>S||e[c-1]>S),j=0,E=e.length-
1;for(;j<E&&!l(j);)j++;for(;E>j&&!l(E);)E--;return[Math.max(0,j-Math.round(.12/a)),Math.min(e.length,E+1+Math.round(.35/a))]}function fi(e,a){let r=Math.round(e*.005),S=1-Math.exp(-1/(e*.12)),l=new Float32Array(r),j=new Float32Array(
r),E=new Float32Array(r).fill(1),c=new Float32Array(r).fill(1),p=0,u=r,T=1,C=1,m=-1,W=0;return(L,H,de,se,re,V)=>{for(let Y=0;Y<de;Y++){let y=Math.max(Math.abs(L[Y]),Math.abs(H[Y])),v=y>a?a/y:1;if(c[p]=v,v<=C)C=v,m=W+r;else if(W>=
m){C=1;for(let Z=0;Z<r;Z++)c[Z]<C&&(C=c[Z]);m=C<1?W+1:W+r}T=C<T?C:T+(C-T)*S,u+=T-E[p],E[p]=T;let M=u/r;se[V+Y]=l[p]*M,re[V+Y]=j[p]*M,l[p]=L[Y],j[p]=H[Y],p=(p+1)%r,W++}}}async function Wo({f:e,hz:a,desc:r,tramos:S,gana:l,
cuadros:j,alir:E,sigue:c}){e==="ogg"&&(a=48e3);let p=Math.round(Wa(e,a)*a),u=Wa(e,a)*1e6,T=Math.round(a*.005),C=Math.round(a*.008),m=fi(a,.89),W={datos:[],tam:[],desc:r},L=[],H=0,de=0,se=[],re=null,V=0,Y=T,y=0,v=0,M=0;for(let[
X,Pe]of S){let qe=Math.min(X,2);L.push({d:(H+qe)*p,h:(H+qe+Pe-X)*p}),H+=qe+Pe-X,de+=(Pe-X)*p}let Z=X=>{re=re||X},le=Rn(e,a,(X,Pe)=>{W.tam.push(X.length),se.push(X),Pe&&(W.desc=Pe),e==="m4a"&&se.length>1500&&(W.datos.push(
new Blob(se)),se=[])},Z),Ee=(X,Pe,qe)=>{let Re=new Float32Array(qe),Ne=new Float32Array(qe);m(X,Pe,qe,Re,Ne,0);let ye=Math.min(Y,qe),je=Math.min(qe-ye,de-V);if(Y-=ye,je<=0)return;let Ve=new Float32Array(je*2);Ve.set(Re.subarray(
ye,ye+je)),Ve.set(Ne.subarray(ye,ye+je),je),V+=je,le.poner(Ve)},ce=new AudioDecoder({error:Z,output:X=>{try{let Pe=X.numberOfFrames,qe=Math.round(X.timestamp*a/1e6),Re=new Float32Array(Pe),Ne=new Float32Array(Pe);for(X.copyTo(
Re,{planeIndex:0,format:"f32-planar"}),X.copyTo(Ne,{planeIndex:X.numberOfChannels>1?1:0,format:"f32-planar"});y<L.length&&L[y].h<=qe;)y++;for(let ye=y;ye<L.length&&L[ye].d<qe+Pe;ye++){let je=L[ye],Ve=Math.max(0,je.d-qe),
ee=Math.min(Pe,je.h-qe),ze=je.h-je.d;if(!(ee<=Ve)){for(let be=Ve;be<ee;be++){let N=qe+be-je.d,K=N<C||ze-N<=C?Math.min(1,(N+1)/C,(ze-N)/C)*l:l;Re[be]*=K,Ne[be]*=K}Ee(Re.subarray(Ve,ee),Ne.subarray(Ve,ee),ee-Ve)}}}catch(Pe){
Z(Pe)}finally{X.close()}}});ce.configure({codec:Zt[e].codec,sampleRate:a,numberOfChannels:2,...r?{description:r}:{}});for(let[X,Pe]of S)for await(let qe of j(X-Math.min(X,2),Pe)){if(re||c&&!c())break;for(ce.decode(new EncodedAudioChunk(
{type:"key",timestamp:Math.round(M*u),duration:Math.round(u),data:qe})),M++,ce.decodeQueueSize>40&&await new Promise(Re=>{ce.addEventListener("dequeue",Re,{once:!0}),setTimeout(Re,400)});le.cola()>40&&!re;)await le.turno();
E&&performance.now()-v>120&&(v=performance.now(),E(M/H),await new Promise(Re=>setTimeout(Re)))}if(!re)try{await ce.flush()}catch(X){Z(X)}try{ce.close()}catch{}if(re||c&&!c())throw le.cerrar(),re||new Error("parado");for(;V<
de;)Ee(new Float32Array(1024),new Float32Array(1024),1024);if(await le.acabar(),re)throw re;return W.datos=W.datos.concat(se),W}var Xa=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),Jo=e=>new TextEncoder().encode(e),Ja=(...e)=>Uint8Array.
from(e),wt=(...e)=>{let a=new Uint8Array(e.length*2),r=new DataView(a.buffer);return e.forEach((S,l)=>r.setUint16(l*2,S)),a},da=(...e)=>Dn(e),Dn=e=>{let a=new Uint8Array(e.length*4),r=new DataView(a.buffer);for(let S=0;S<
e.length;S++)r.setUint32(S*4,e[S]);return a},nt=(...e)=>{let a=new Uint8Array(e.reduce((S,l)=>S+l.length,0)),r=0;for(let S of e)a.set(S,r),r+=S.length;return a},ca=(e,...a)=>{let r=nt(...a);return nt(da(r.length+8),Xa(e),
r)},$o=[65536,0,0,0,65536,0,0,0,1073741824],Yt=48;function Nn({hz:e,desc:a,tam:r,partes:S,d:l={}}){let j=r.length,E=j*1024/e,c=Math.round(E*1e3),p=r.reduce((Y,y)=>Y+y,0),u=Math.round(p*8/Math.max(E,.1)),T=(Y,y)=>nt(Ja(Y,
128,128,128,y.length),y),C=ca("esds",da(0),T(3,nt(wt(1),Ja(0),T(4,nt(Ja(64,21,0,0,0),da(Math.round(u*1.3),u),T(5,a))),T(6,Ja(2))))),m=Math.ceil(j/Yt),W=j%Yt,L=[];m-(W?1:0)>0&&L.push(1,Yt,1),W&&L.push(m,W,1);let H=(Y,y)=>y?
ca(Y,ca("data",da(1,0),Jo(y))):Ja(),de=ca("udta",ca("meta",da(0),ca("hdlr",da(0,0),Xa("mdirappl"),da(0,0),Ja(0)),ca("ilst",H("©nam",l.titulo),H("©ART",l.artista),H("©alb",l.album),H("©day",l.fecha)))),se=Y=>{let y=new Array(
m),v=Y;for(let M=0,Z=0;M<m;M++){y[M]=v;for(let le=0;le<Yt&&Z<j;le++)v+=r[Z++]}return ca("moov",ca("mvhd",da(0,0,0,1e3,c,65536),wt(256,0),da(0,0,...$o,0,0,0,0,0,0,2)),ca("trak",ca("tkhd",da(7,0,0,1,0,c,0,0),wt(0,0,256,0),
da(...$o,0,0)),ca("mdia",ca("mdhd",da(0,0,0,e,j*1024),wt(21956,0)),ca("hdlr",da(0,0),Xa("soun"),da(0,0,0),Xa("Sonido\0")),ca("minf",ca("smhd",da(0,0)),ca("dinf",ca("dref",da(0,1),ca("url ",da(1)))),ca("stbl",ca("stsd",da(
0,1),ca("mp4a",Ja(0,0,0,0,0,0),wt(1),da(0,0),wt(2,16,0,0),da(e*65536),C)),ca("stts",da(0,1,j,1024)),ca("stsc",da(0,L.length/3,...L)),ca("stsz",da(0,0,j),Dn(r)),ca("stco",da(0,m),Dn(y)))))),de)},re=ca("ftyp",Xa("M4A "),da(
0),Xa("M4A mp42isom")),V=re.length+se(0).length+8;return new Blob([re,se(V),da(p+8),Xa("mdat"),...S],{type:"audio/mp4"})}var pi=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let r=a<<24;for(let S=0;S<8;S++)r=r&
2147483648?r<<1^79764919:r<<1;e[a]=r>>>0}return e})();function Vn({hz:e,desc:a,cuadros:r,d:S={}}){let l=(Date.now()&2147483647)>>>0,j=[],E=0,c=(H,de,se)=>{let re=[];for(let M of se){let Z=M.length;for(;Z>=255;)re.push(255),
Z-=255;re.push(Z)}let V=new Uint8Array(27+re.length+se.reduce((M,Z)=>M+Z.length,0)),Y=new DataView(V.buffer);V.set(Xa("OggS")),V[5]=H,Y.setUint32(6,de>>>0,!0),Y.setUint32(10,Math.floor(de/4294967296),!0),Y.setUint32(14,l,
!0),Y.setUint32(18,E++,!0),V[26]=re.length,V.set(re,27);let y=27+re.length;for(let M of se)V.set(M,y),y+=M.length;let v=0;for(let M=0;M<V.length;M++)v=(v<<8^pi[(v>>>24^V[M])&255])>>>0;Y.setUint32(22,v,!0),j.push(V)},p=H=>Ja(
H&255,H>>8&255,H>>16&255,H>>24&255),u=a&&a.length>=19?a[10]|a[11]<<8:312,T=H=>{let de=Jo(H);return nt(p(de.length),de)},C=[["TITLE",S.titulo],["ARTIST",S.artista],["ALBUM",S.album],["DATE",S.fecha]].filter(H=>H[1]).map(H=>T(
H[0]+"="+H[1]));c(2,0,[nt(Xa("OpusHead"),Ja(1,2,u&255,u>>8),p(e),Ja(0,0,0))]),c(0,0,[nt(Xa("OpusTags"),T("Cabina"),p(C.length),...C)]);let m=[],W=0,L=0;return r.forEach((H,de)=>{let se=Math.floor(H.length/255)+1;(W+se>250||
m.length>=50)&&(c(0,L*960,m),m=[],W=0),m.push(H),W+=se,L++,de===r.length-1&&c(4,L*960,m)}),new Blob(j,{type:"audio/ogg"})}var mi=3,Xo=90,bi=3*3600,hi=-14,vi=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,Zo=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,Ko=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,er='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',ar=e=>`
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
  </div></div>`;function gi(){let e={piezas:new Map,trozos:new Map},a=null,r=!1,S=()=>a||(a=new Promise((E,c)=>{let p=indexedDB.open("af-grabaciones",1);p.onerror=()=>c(p.error),p.onblocked=()=>c(new Error("ocupada")),p.
onupgradeneeded=()=>{p.result.createObjectStore("piezas",{keyPath:"id"}),p.result.createObjectStore("trozos",{keyPath:["id","k"]})},p.onsuccess=()=>{let u=p.result;u.onclose=()=>{a=null},u.onversionchange=()=>{u.close(),
a=null},E(u)}}).catch(E=>{throw a=null,E})),l=async(E,c,p)=>{let u=await S();return new Promise((T,C)=>{let m=u.transaction(E,c),W=p(m);m.oncomplete=()=>T(W&&W.result),m.onabort=m.onerror=()=>C(m.error||new Error("no se \
guardó"))})},j=E=>IDBKeyRange.bound([E,0],[E,1e9]);return{sinDisco:()=>r,pieza:E=>(r?Promise.resolve(e.piezas.set(E.id,E)):l(["piezas"],"readwrite",c=>c.objectStore("piezas").put(E))).catch(c=>{throw r=!0,e.piezas.set(E.
id,E),c}),trozo:(E,c)=>r?(e.trozos.set(E.id+":"+E.k,E),Promise.resolve()):l(["piezas","trozos"],"readwrite",p=>(p.objectStore("trozos").put(E),p.objectStore("piezas").put(c))),enMemoria(E){e.trozos.set(E.id+":"+E.k,E)},async piezas(){
let E=[];try{E=await l(["piezas"],"readonly",c=>c.objectStore("piezas").getAll())}catch{}return E.filter(c=>!e.piezas.has(c.id)).concat([...e.piezas.values()])},async trozos(E){let c=[];try{c=await l(["trozos"],"readonly",
u=>u.objectStore("trozos").getAll(j(E)))}catch{}let p=[...e.trozos.values()].filter(u=>u.id===E&&!c.some(T=>T.k===u.k));return c.concat(p).sort((u,T)=>u.k-T.k)},async borrar(E){e.piezas.delete(E),[...e.trozos.keys()].forEach(
c=>{c.indexOf(E+":")===0&&e.trozos.delete(c)});try{await l(["piezas","trozos"],"readwrite",c=>(c.objectStore("trozos").delete(j(E)),c.objectStore("piezas").delete(E)))}catch{}}}}var It=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),r=Math.floor(e/60)%60;return(a?a+":"+String(r).padStart(2,"0"):r)+":"+String(e%60).padStart(2,"0")},Nt=e=>e.reduce((a,[r,S])=>a+S-r,0);function Bn(e,a,r){let S=[],l=0;for(let[j,E]of e){let c=Math.max(a-l,0),
p=Math.min(r-l,E-j);p>c&&S.push([j+c,j+p]),l+=E-j}return S}var Yo=e=>e.reduce((a,[r,S])=>{let l=a[a.length-1];return S>r&&(l&&l[1]===r?l[1]=S:a.push([r,S])),a},[]);function tr(e){let{$:a,I:r,O:S,recordar:l}=e,j=gi(),E=(o,_)=>{
o.textContent!==_&&(o.textContent=_)},c=null,p="vivo",u=null,T=[],C=new WeakSet,m=!1;async function W(){if(!(m||c)){m=!0;try{await L()}finally{m=!1}}}async function L(){e.faltar("");let o=await H();if(!o)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let _=e.yo();if(!_.flujo&&!_.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?de(o):e.esperarVoz(
()=>de(o))}async function H(){let o=e.motor(),_=await Pn(o.sampleRate);if(_)return{ctx:o,f:_,hz:o.sampleRate};let ae=await Pn(48e3);if(!ae)return null;try{return u=u||new AudioContext({sampleRate:48e3}),{ctx:u,f:ae,hz:48e3,
puente:!0}}catch{return null}}function de(o){let _=3,ae=0;e.mesa().cerrar();let d=()=>{clearTimeout(ae),e.pronto(!1),e.cerrarHoja()},x=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cu\
enta">3</p><p>Esto <b>no sale al aire</b>. '+(x?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(x?[["Abri\
r mi micrófono",()=>{d(),e.habla(),W()}]]:[]).concat([["Todavía no",d]]));let R=()=>{if(a("hoja").hidden){e.pronto(!1);return}let G=a("cuenta");G&&(G.textContent=_),_-- >0?ae=setTimeout(R,1e3):(d(),se(o))};R()}async function se({
ctx:o,f:_,hz:ae,puente:d}){let x=new Date;e.faltar(""),e.motor(),d&&o.resume().catch(()=>{});try{if(!C.has(o)){let G=URL.createObjectURL(new Blob([vi],{type:"text/javascript"}));await o.audioWorklet.addModule(G),URL.revokeObjectURL(
G),C.add(o)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let R=c={p:{id:"g"+x.getTime().toString(36),creada:x.getTime(),late:Date.now(),estado:"graba",
f:_,hz:ae,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};R.mide=_n(_,ae),R.cada=Math.round(mi/Wa(_,ae)),V(R),R.nodo=
new AudioWorkletNode(o,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),R.nodo.port.onmessage=G=>{if(G.data==="fin"){R.fin&&R.fin();return}if(!R.
cerrado){R.mide.poner(G.data);try{R.com.poner(G.data)}catch(i){Y(R,i)}}},R.nada=o.createGain(),R.nada.gain.value=0,R.de=d?o.createMediaStreamSource(e.chorro()):e.nodo(),R.de.connect(R.nodo),R.nodo.connect(R.nada),R.nada.
connect(o.destination),e.fase("graba"),R.nodo.port.postMessage(1),e.atras.abrir(re),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),j.pieza(R.p).catch(()=>y(R)),e.despierta(),e.pintar()}
let re=()=>(X(),!1),V=o=>{o.com=Rn(o.p.f,o.p.hz,(_,ae)=>{ae&&!o.p.desc&&(o.p.desc=ae),o.tam.push(_.length),o.buf.push(_),o.buf.length>=o.cada&&v(o)},_=>Y(o,_))};function Y(o,_){o.mal||c!==o||(o.mal=String(_&&_.message||_),
Z().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function y(o){o.avisado||(o.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigue, \
pero no cierres la página hasta guardarla en la radio."))}function v(o){let _=o.buf.length;if(!_)return o.cola;for(;o.mide.pico.length<o.van+_;)o.mide.pico.push(0),o.mide.fuerza.push(0);let ae=o.van,d={id:o.p.id,k:o.k++,
d:ae,b:new Blob(o.buf),tam:Uint16Array.from(o.tam.slice(ae,ae+_)),pico:Uint8Array.from(o.mide.pico.slice(ae,ae+_)),fuerza:Float32Array.from(o.mide.fuerza.slice(ae,ae+_))};o.buf=[],o.van+=_,o.p.n=o.van,o.p.late=Date.now(),
o.lista||(o.p.tramos[o.p.tramos.length-1][1]=o.van);let x=Object.assign({},o.p,{tramos:o.p.tramos.map(R=>R.slice())});return o.cola=o.cola.then(()=>j.trozo(d,x)).catch(()=>{j.enMemoria(d),y(o)}),o.cola}let M=()=>{if(!c)return 0;
let o=c.p.tramos,_=c.pausa?0:c.mide.pico.length-o[o.length-1][1];return(Nt(o)+Math.max(0,_))*Wa(c.p.f,c.p.hz)};async function Z(){let o=c;if(o){if(o.pausa){for(;c===o&&!o.lista;)await new Promise(_=>setTimeout(_,40));return}
o.pausa=!0,o.cancion=!!e.mesa().cancion(),o.cancion&&e.mesa().alternar(),e.pintar(),Qe(),await new Promise(_=>{o.fin=_,o.nodo.port.postMessage(0),setTimeout(_,400)}),o.fin=null,o.cerrado=!0;try{await o.com.acabar()}catch{}
o.mide.pico.length=o.mide.fuerza.length=Math.min(o.mide.pico.length,o.tam.length),v(o),o.p.tramos[o.p.tramos.length-1][1]=o.van,o.p.tramos=Yo(o.p.tramos),o.p.tramos.length||(o.p.tramos=[[0,0]]),o.quitado=[],await o.cola,
o.lista=!0,Qe(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}async function le(){let o=c;if(!o||!o.pausa||!o.lista)return;je(),e.faltar("");let _=e.yo();if(!_.mudo&&(!_.flujo||Date.now()-
_.conSenal>1500)&&!await e.abrirMic(!0))return c!==o?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(c!==o)return;let ae=o.tam.
length,d=o.mide=_n(o.p.f,o.p.hz);d.pico=new Array(ae).fill(0),d.fuerza=new Array(ae).fill(0),V(o),o.p.tramos.push([ae,ae]),o.pausa=o.lista=o.cerrado=!1,o.mal="",o.quitado=[],e.motor(),o.nodo.port.postMessage(1),o.cancion&&
!e.mesa().cancion()&&e.mesa().alternar(),o.cancion=!1,e.despierta(),e.pintar(),Qe()}function Ee(o){let _=c;if(!_||!_.lista)return;je();let ae=Math.round(o/Wa(_.p.f,_.p.hz)),d=_.p.tramos,x=Nt(d);_.quitado.push(d),_.p.tramos=
Bn(d,0,Math.max(0,x-ae)),_.p.tramos.length||(_.p.tramos=[[0,0]]),j.pieza(Object.assign({},_.p)).catch(()=>{}),Qe(),e.pintar()}function ce(){let o=c;!o||!o.quitado.length||(je(),o.p.tramos=o.quitado.pop(),j.pieza(Object.assign(
{},o.p)).catch(()=>{}),Qe(),e.pintar())}async function X(){let o=c;if(!o||(await Z(),c!==o))return;let _=M();if(_>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${It(_)}</b>. Ya está guardada en este equipo.</p>`,
[["Seguir grabando",()=>{e.cerrarHoja(),le()}],["Sí, terminar",()=>{e.cerrarHoja(),Pe(o)},"fuerte"]]);return}Pe(o)}async function Pe(o){je(),c=null,e.atras.cerrar(re);try{o.de.disconnect(o.nodo),o.nodo.disconnect(),o.nada.
disconnect()}catch{}o.com.cerrar();let _=Nt(o.p.tramos)*Wa(o.p.f,o.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),Qe(),_<.5){await j.borrar(o.p.id),e.contarle("No quedó nada grabado.");
return}o.p.estado="lista",o.p.tipo=_<=Xo?"jingle":"programa",await j.pieza(o.p).catch(()=>{}),await Te(),aa(o.p)}function qe(){!c||c.pausa||!e.movil||(c.sola=!0,Z())}function Re(){!c||!c.sola||(c.sola=!1,e.contarle("La g\
rabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».",!0))}function Ne(){!c||c.pausa||(Z(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo \
y toca «Seguir grabando»."))}let ye=null;function je(){let o=ye;if(o){ye=null,clearInterval(o.t),o.a.pause();try{o.g.disconnect(),o.l.disconnect()}catch{}URL.revokeObjectURL(o.u),Qe()}}function Ve(o,_,ae,d,x){je();let R=e.
motor(),G=new Audio(URL.createObjectURL(o)),i=R.createGain(),b=R.createDynamicsCompressor();b.threshold.value=-2,b.knee.value=0,b.ratio.value=20,b.attack.value=.002,b.release.value=.1,i.gain.value=Math.pow(10,(d||0)/20),
R.createMediaElementSource(G).connect(i),i.connect(b),b.connect(e.casa());let n=ye={a:G,g:i,l:b,u:G.src,t:0},f=()=>{ye===n&&(je(),x&&x(null))};return G.onended=G.onerror=f,G.onloadedmetadata=()=>{_>0&&(G.currentTime=_)},
n.t=setInterval(()=>{ye===n&&(G.currentTime>=ae-.02&&G.currentTime>_?f():x&&x(G.currentTime))},40),G.play().catch(f),Qe(),n}async function ee(o){let _=await j.trozos(o.id);if(!_.length&&o.n>0&&(await new Promise(O=>setTimeout(
O,400)),_=await j.trozos(o.id),!_.length))throw new Error("no se pudo leer");let ae=[],d=[],x=[],R=[];for(let O of _){R.push(ae.length);for(let J=0;J<O.tam.length;J++)ae.push(O.tam[J]),d.push(O.pico[J]),x.push(O.fuerza[J])}
let G=Yo(o.tramos.map(([O,J])=>[Math.min(O,ae.length),Math.min(J,ae.length)]));!G.length&&ae.length&&(G=o.tramos=[[0,ae.length]]);let i=O=>[].concat(...G.map(([J,k])=>O.slice(J,k))),b=-1,n=null,f=null;async function*g(O,J){
let k=Math.max(0,R.findIndex((F,B)=>O<(B+1<R.length?R[B+1]:ae.length)));for(let F=O;F<J;F++){for(;k+1<R.length&&F>=R[k+1];)k++;if(b!==k){n=new Uint8Array(await _[k].b.arrayBuffer()),f=[0];for(let Se of _[k].tam)f.push(f[f.
length-1]+Se);b=k}let B=F-R[k];yield n.subarray(f[B],f[B+1])}}function z(O){let J=[];for(let[k,F]of O)_.forEach((B,Se)=>{let oe=Math.max(k,R[Se]),me=Math.min(F,R[Se]+B.tam.length);if(me<=oe)return;let ue=0,Ie=0;for(let Fe=0;Fe<
me-R[Se];Fe++)Fe<oe-R[Se]&&(ue+=B.tam[Fe]),Ie+=B.tam[Fe];J.push(B.b.slice(ue,Ie))});return J}return{p:o,tam:ae,tramos:G,pico:i(d),fuerza:i(x),cuadros:g,partes:z,seg:Wa(o.f,o.hz)}}let ze=o=>({titulo:o.titulo||K(o),artista:o.
tipo==="programa"&&S.habla||"Avivando el Fuego Radio",album:o.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(o.creada-new Date(o.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function be(o,_,ae){
let{f:d,hz:x,desc:R}=o.p;if(d==="m4a")return Nn({hz:x,desc:R,tam:[].concat(..._.map(([i,b])=>o.tam.slice(i,b))),partes:o.partes(_),d:ae});let G=[];for(let[i,b]of _)for await(let n of o.cuadros(i,b))G.push(n.slice());return Vn(
{hz:x,desc:R,cuadros:G,d:ae})}async function N(o,_,ae,d,x){let R=Bn(o.tramos,_,ae),G=ze(o.p),{f:i,hz:b,desc:n}=o.p;if(Math.abs(d)<1.2)return be(o,R,G);let f=await Wo({f:i,hz:b,desc:n,tramos:R,gana:Math.pow(10,d/20),cuadros:o.
cuadros,alir:x});return i==="m4a"?Nn({hz:b,desc:f.desc||n,tam:f.tam,partes:f.datos,d:G}):Vn({hz:b,desc:f.desc||n,cuadros:f.datos,d:G})}let K=o=>{let _=new Date(o.creada),ae=_.toLocaleDateString("es-US",{day:"numeric",month:"\
long"});return o.tipo==="jingle"?"Jingle del "+ae+", "+_.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):S.titulo&&S.titulo.trim()||"Programa del "+ae},U=null,he=0,Me=0,ke=0,ve=new Map,
He=null,Ge=0;a("ficha").addEventListener("click",o=>{Date.now()-Ge<450&&(Ge=Date.now(),o.stopPropagation(),o.preventDefault())},!0);async function aa(o){o.tipo||(o.tipo=Nt(o.tramos)*Wa(o.f,o.hz)<=Xo?"jingle":"programa");
let _;try{_=await ee(o)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(U=_,He=null,!U.pico.length){U=null,e.contarle("Esa graba\
ción está vacía."),await j.borrar(o.id),Te();return}o.silencio==null&&(o.silencio=!0),o.pareja==null&&(o.pareja=!0),o.mano==null&&(o.mano=!0),ke=0,o.corte?[he,Me]=o.corte:$(),a("f-nombre").value=o.titulo||K(o),a("fich\
a").hidden=!1,Ge=Date.now(),e.tapar(!0),e.atras.abrir(ne),a("f-cuerpo").scrollTop=0,te(),requestAnimationFrame(ge),a("f-x").focus({preventScroll:!0})}let $=()=>{[he,Me]=U.p.silencio?Qo(U.pico,U.seg):[0,U.pico.length]},fe=()=>{
if(!U.p.pareja)return 0;let o=In(U.fuerza,U.seg,he,Me);return o<-60?0:Math.max(-12,Math.min(18,hi-o))};function ne(){if(!a("ficha").hidden){if(je(),U){U.p.titulo=a("f-nombre").value.trim();let o=ve.get(U.p.id);(!o||o.mal)&&
j.pieza(U.p).catch(()=>{})}U=null,He=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(ne)}}function te(){if(!U)return;let o=U.p,_=ve.get(o.id),ae=(Me-he)*U.seg;E(a("f-dura")," de "+It(ae)),E(a("f-va"),It(Math.max(0,ke-
he)*U.seg)),a("f-silen").checked=o.silencio,a("f-pareja").checked=o.pareja,a("f-suena").checked=!!o.suena,a("f-mano").checked=!!o.mano,a("f-jingle").hidden=o.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),
a("ficha").querySelectorAll("[data-tipo]").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.tipo===o.tipo))),a("f-oye").innerHTML=ye?r.pausa:r.play;let d=U.pico.length;[["f-de",he],["f-a",Me]].forEach(([i,b])=>{
let n=a(i);n.style.left=b/d*100+"%",n.setAttribute("aria-valuemin",0),n.setAttribute("aria-valuemax",Math.round(d*U.seg)),n.setAttribute("aria-valuenow",Math.round(b*U.seg)),n.setAttribute("aria-valuetext",It(b*U.seg))}),
a("f-aqui").style.left=Math.max(he,ke)/d*100+"%";let x=!!_&&!_.mal;a("f-cuerpo").dataset.ocupada=String(x);let R=a("f-guarda");R.disabled=x,E(R,x?"Guardando…":_?"Intentar otra vez":"Guardar en la radio");let G=a("f-dic\
e");G.hidden=!_,_&&(E(G,_.t),G.dataset.tono=_.mal?"mal":""),a("f-prog").hidden=!x,x&&(a("f-prog").firstChild.style.transform=`scaleX(${_.n||0})`)}function ge(){if(!U)return;let o=a("f-pinta"),_=o.clientWidth,ae=o.clientHeight,
d=Math.min(window.devicePixelRatio||1,2),x=o.getContext("2d");o.width=_*d,o.height=ae*d,x.setTransform(d,0,0,d,0,0);let R=U.pico.length,G=Math.max(1,Math.floor(_/4)),i=R/G;for(let b=0;b<G;b++){let n=0;for(let z=Math.floor(
b*i);z<Math.max(Math.floor(b*i)+1,Math.floor((b+1)*i))&&z<R;z++)U.pico[z]>n&&(n=U.pico[z]);let f=Math.max(2,Math.pow(Math.max(0,(On(n)+48)/48),1.3)*(ae-8)),g=(b+.5)*i;x.fillStyle=g>=he&&g<=Me?"#ffb347":"rgba(251,238,214,\
.2)",x.fillRect(b*4+.5,(ae-f)/2,3,f)}}let s=()=>{U.p.corte=[he,Me],ke=Math.max(he,Math.min(Me,ke)),te(),ge()};function q(o,_){let ae=Math.max(1,Math.round(.4/U.seg));_=Math.round(Math.max(0,Math.min(U.pico.length,_))),o===
"f-de"?he=Math.min(_,Me-ae):Me=Math.max(_,he+ae),he=Math.max(0,he),je(),s()}["f-de","f-a"].forEach(o=>{let _=a(o);_.addEventListener("pointerdown",ae=>{if(!U||ae.button)return;ae.preventDefault(),_.focus({preventScroll:!0});
try{_.setPointerCapture(ae.pointerId)}catch{}let d=a("f-onda").getBoundingClientRect(),x=G=>q(o,(G.clientX-d.left)/d.width*U.pico.length),R=()=>{_.removeEventListener("pointermove",x)};_.addEventListener("pointermove",x),
_.addEventListener("pointerup",R,{once:!0}),_.addEventListener("pointercancel",R,{once:!0})}),_.addEventListener("keydown",ae=>{let d={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[ae.key];!U||!d||(ae.preventDefault(),
q(o,(o==="f-de"?he:Me)+d/U.seg))})}),a("f-onda").addEventListener("click",o=>{if(!U||o.target.closest(".cb-tope"))return;let _=a("f-onda").getBoundingClientRect();ke=Math.max(he,Math.min(Me,(o.clientX-_.left)/_.width*U.pico.
length));let ae=!!ye;je(),te(),ae&&I()});async function I(){if(!U)return;if(ye){je(),te();return}let o=U;He||(He=await be(o,o.tramos,{})),U===o&&((ke<he||ke>=Me-2)&&(ke=he),Ve(He,ke*o.seg,Me*o.seg,fe(),_=>{U===o&&(ke=_==
null?he:_/o.seg,te())}),te())}a("f-oye").onclick=I,a("f-desde").onclick=()=>U&&q("f-de",ke),a("f-hasta").onclick=()=>U&&q("f-a",ke),a("f-silen").onchange=o=>{U.p.silencio=o.target.checked,je(),$(),s(),o.target.checked&&(U.
p.corte=null)},a("f-pareja").onchange=o=>{U.p.pareja=o.target.checked,je(),te()},a("f-suena").onchange=o=>{U.p.suena=o.target.checked},a("f-mano").onchange=o=>{U.p.mano=o.target.checked},a("ficha").querySelectorAll("[dat\
a-tipo]").forEach(o=>{o.onclick=()=>{let _=a("f-nombre"),ae=K(U.p);U.p.tipo=o.dataset.tipo,(!_.value.trim()||_.value===ae)&&(_.value=K(U.p)),te()}}),a("f-nombre").oninput=o=>{U&&(U.p.titulo=o.target.value.trim())},a("f-x").
onclick=()=>ne(),window.addEventListener("resize",()=>{U&&ge()}),a("f-guarda").onclick=()=>{U.p.titulo=a("f-nombre").value.trim()||K(U.p),pe(U,he,Me,fe())},a("f-baja").onclick=async()=>{let o=U,_=fe(),ae=he,d=Me;U.p.titulo=
a("f-nombre").value.trim()||K(U.p),E(a("f-baja"),"Preparando…");try{let x=await N(o,ae,d,_),R=document.createElement("a");R.href=URL.createObjectURL(x),R.download=o.p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+(o.p.f===
"m4a"?".m4a":".ogg"),document.body.appendChild(R),R.click(),R.remove(),setTimeout(()=>URL.revokeObjectURL(R.href),6e4)}catch{e.contarle("No se pudo preparar el archivo. Intenta otra vez.")}E(a("f-baja"),"Descargar")};let w=(o,_)=>e.
hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),U&&U.p.id===o.id){let ae=j;ne(),await ae.borrar(o.id)}else await j.borrar(
o.id);await Te(),_&&_()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>w(U.p),a("f-otra").onclick=()=>w(U.p,()=>{Je("grabar"),W()});async function pe(o,_,ae,d){let x=o.p;if(ve.has(x.id)&&!ve.get(x.id).mal)
return;let R={t:"Preparando el sonido…",n:0,mal:!1};ve.set(x.id,R),j.pieza(x).catch(()=>{}),je();let G="",i=(b,n)=>{R.t=b,R.n=n,U&&U.p.id===x.id&&te(),e.programas().pintar()};i(R.t,0);try{R.blob||(R.blob=await N(o,_,ae,
d,z=>i("Preparando el sonido… "+Math.round(z*100)+" %",z*.3)));let b=e.programas(),n=(ae-_)*o.seg,f=await b.subir({blob:R.blob,tipo:x.tipo,titulo:x.titulo,artista:ze(x).artista,creada:x.creada,ext:x.f,segundos:n,alir:(z,O)=>i(
O||"Subiendo a la radio… "+Math.round(z*100)+" %",.3+z*.7)});e.guardada({creada:x.creada,id:f.id,s:n}),x.tipo==="jingle"&&(x.suena&&await b.entreCanciones(f,!0).catch(()=>{G=" Falta ponerlo entre canciones: toca «Suena\
 entre canciones»."}),x.mano&&e.mesa().ponerSep({id:f.id,t:x.titulo,a:"Tuyo",s:Math.round(n),k:""}));let g=U&&U.p.id===x.id;g&&ne(),await j.borrar(x.id),ve.delete(x.id),await Te(),b.guardado(f,x,g&&!e.yo().aire,G)}catch(b){
R.mal=!0,i(b&&b.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a salvo aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación s\
igue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),b&&b.cerrada&&e.programas().entrar()}}let Ae=0;async function Te(){let o=await j.piezas(),_=Date.now(),ae=!1;for(let d of o)
if(d.estado==="graba"&&!(c&&c.p.id===d.id)){if(_-d.late<2e4){clearTimeout(Ae),Ae=setTimeout(Te,21e3);continue}d.estado="lista",d.cortada=ae=!0,await j.pieza(d).catch(()=>{})}return ae&&e.contarle("La página se cerró mien\
tras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),T=o.filter(d=>d.estado==="lista").sort((d,x)=>x.creada-d.creada),e.programas().pintar(),Qe(),T}function Je(o){p=o,document.getElementById("cb").
dataset.para=o,a("para").querySelectorAll("[data-para]").forEach(_=>_.setAttribute("aria-pressed",String(_.dataset.para===o))),e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(o=>{o.onclick=()=>Je(
o.dataset.para)});function Qe(){let o=c,_=a("g-pausa");if(_.hidden=!o,a("pausa").hidden=!o||!o.pausa||!o.lista,!o)return;let ae=String(o.pausa);_.dataset.cerrado!==ae&&(_.dataset.cerrado=ae,_.firstChild.innerHTML=o.pausa?
r.punto:r.pausa),E(_.querySelector("b"),o.pausa?"Seguir":"Grabando"),E(_.querySelector("small"),o.pausa?"Llevas "+It(Math.floor(M())):"Toca para pausar"),_.disabled=o.pausa&&!o.lista,a("g-dev").hidden=!o.quitado.length;let d=a(
"g-oir");d.dataset.va!==String(!!ye)&&(d.dataset.va=String(!!ye),d.innerHTML=(ye?r.pausa:r.play)+(ye?"Parar":"Oír el final"))}a("g-pausa").onclick=()=>We(),a("g-dev").onclick=ce,a("pausa").querySelectorAll("[data-quita]").
forEach(o=>{o.onclick=()=>Ee(Number(o.dataset.quita))}),a("g-oir").onclick=async()=>{let o=c;if(!o||!o.lista)return;if(ye){je();return}let _=await ee(o.p),ae=_.pico.length,d=Math.max(0,ae-Math.round(8/_.seg)),x=await be(
_,Bn(_.tramos,d,ae),{});c===o&&o.pausa&&Ve(x,0,1e9,0)},setInterval(()=>{if(c&&!c.pausa&&M()>bi){let o=c;e.contarle("Llegaste a tres horas: la grabación se cerró sola. Está a salvo.",!0),Z().then(()=>{c===o&&Pe(o)})}c&&
c.lista&&Date.now()-c.latio>8e3&&(c.latio=c.p.late=Date.now(),j.pieza(Object.assign({},c.p)).catch(()=>{}))},1e3),Te(),Qe();let We=()=>c&&c.pausa?le():Z();return{empezar:W,terminar:X,alternar:We,sale:qe,vuelve:Re,corte:Ne,
refrescar:Te,dura:M,abrir:o=>{let _=T.find(ae=>ae.id===o);_&&aa(_)},borrar:w,para:()=>p,elegir:Je,graba:()=>!!c,enPausa:()=>!!c&&c.pausa,abierta:()=>!a("ficha").hidden,subiendo:()=>[...ve.values()].some(o=>!o.mal),tecla:o=>o.
key!=="Escape"||a("ficha").hidden?!1:(ne(),!0),piezas:()=>T.map(o=>({id:o.id,t:o.titulo||K(o),creada:o.creada,s:(o.corte?o.corte[1]-o.corte[0]:Nt(o.tramos))*Wa(o.f,o.hz),cortada:!!o.cortada,trabajo:ve.get(o.id)||null})),
pintar:Qe,_:()=>({para:p,va:c&&{f:c.p.f,hz:c.p.hz,n:c.tam.length,pausa:c.pausa,lista:c.lista,tramos:c.p.tramos,mal:c.mal},z:U&&{a:he,b:Me,n:U.pico.length,gana:fe(),volumen:In(U.fuerza,U.seg,he,Me)},piezas:T.length,sinDisco:j.
sinDisco()})}}var nr=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var en=40,Et=48e3,Un=24e3,sr={codec:"opus",sampleRate:Et,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:en*1e3}},or=null,lr=()=>or||(or=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(sr),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:Et,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),cr=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},ur=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},Kt=256;function dr(e,a){let r=e/a;if(r===1)return p=>p;let S=Math.min(1,a/e)*.9,l=Math.ceil(10/S),j=new Float32Array(2*l*(Kt+1));for(let p=0;p<=Kt;p++)for(let u=0;u<2*l;u++){let T=u-
l+1-p/Kt,C=Math.PI*S*T;j[p*2*l+u]=Math.abs(T)<l?S*(C?Math.sin(C)/C:1)*(.5+.5*Math.cos(Math.PI*T/l)):0}let E=new Float32Array(l-1),c=l-1;return p=>{let u=new Float32Array(E.length+p.length);u.set(E),u.set(p,E.length);let T=new Float32Array(
Math.max(0,Math.ceil((u.length-l-c)/r)));for(let W=0;W<T.length;W++){let L=c+W*r,H=Math.floor(L),de=Math.round((L-H)*Kt)*2*l,se=H-l+1,re=0;for(let V=0;V<2*l;V++)re+=u[se+V]*j[de+V];T[W]=re}let C=c+T.length*r,m=Math.floor(
C)-l+1;return E=u.slice(m),c=C-m,T}}var fr=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),wi=[-1,-1,-1,-1,2,4,6,8];function pr(e,a){let r=fr[e.i],S=(r>>3)+(a&4?r:0)+(a&2?r>>1:0)+(a&1?r>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-S:S))),e.i=Math.max(0,Math.min(88,e.i+wi[a&7]))}function Ei(e,a){let r=new Uint8Array(3+Math.ceil(e.length/2));new DataView(r.buffer).setInt16(0,a.v,!0),r[2]=a.i;for(let S=0;S<e.length;S++){
let l=fr[a.i],j=Math.max(-32768,Math.min(32767,Math.round(e[S]*32767)))-a.v,E=0;j<0&&(E=8,j=-j),j>=l&&(E|=4,j-=l),j>=l>>1&&(E|=2,j-=l>>1),j>=l>>2&&(E|=1),pr(a,E),r[3+(S>>1)]|=S&1?E<<4:E}return r}function Ti(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},r=new Float32Array((e.length-3)*2);for(let S=0;S<r.length;S++){let l=e[3+(S>>1)];pr(a,S&1?l>>4:l&15),r[S]=a.v/32768}return r}var rr=null,ir=null,mr=e=>(ir!==
e&&(ir=e,rr=e.audioWorklet.addModule(URL.createObjectURL(new Blob([nr],{type:"text/javascript"})))),rr);async function br(e,a,r){await mr(e);let S=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),l={v:0,i:0},j=!1,E=!1,c=null,p=!1,u=0,T=null,C=new Float32Array(0),m=()=>{T=dr(e.sampleRate,E&&!p?Et:Un),C=new Float32Array(0)};return S.port.onmessage=({data:W})=>{if(!j||!T)return;let L=E&&!p,H=(L?Et:Un)*en/1e3,
de=T(W),se=new Float32Array(C.length+de.length);se.set(C),se.set(de,C.length);let re=0;for(;re+H<=se.length;re+=H){let V=se.slice(re,re+H);if(!L){r({opus:!1,datos:Ei(V,l)});continue}(!c||c.state!=="configured")&&(c=new AudioEncoder(
{output:y=>{let v=new Uint8Array(y.byteLength);y.copyTo(v),j&&r({opus:!0,datos:v})},error:()=>{p=!0,m()}}),c.configure(sr));let Y=new AudioData({format:"f32-planar",sampleRate:Et,numberOfFrames:H,numberOfChannels:1,timestamp:u+=
en*1e3,data:V});c.encode(Y),Y.close()}C=se.slice(re)},a.connect(S),S.connect(e.destination),{pon(W,L){W===j&&L===E||(E=L,j=W,W&&m(),S.port.postMessage(W))},quita(){j=!1,S.port.onmessage=null;try{a.disconnect(S)}catch{}S.
disconnect(),c&&c.state!=="closed"&&c.close()}}}async function hr(e,a){await mr(e);let r=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),S={},l=null,j=0;r.connect(a);let E=(c,p)=>{let u=(S[p]||
(S[p]=dr(p,e.sampleRate)))(c);r.port.postMessage(u,[u.buffer])};return{llega(c){if(!c.opus)return E(Ti(c.datos),Un);typeof AudioDecoder=="function"&&((!l||l.state!=="configured")&&(l=new AudioDecoder({output:p=>{let u=new Float32Array(
p.numberOfFrames),T=p.sampleRate;p.copyTo(u,{planeIndex:0,format:"f32-planar"}),p.close(),E(u,T)},error:()=>{}}),l.configure({codec:"opus",sampleRate:Et,numberOfChannels:1})),l.decode(new EncodedAudioChunk({type:"key",timestamp:j+=
en*1e3,data:c.datos})))},quita(){r.disconnect(),l&&l.state!=="closed"&&l.close()}}}var Si={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},Ai=1500,Mi=12e3;function ki(e,a){let r=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!r)return e;let S=r[1],
l=new RegExp("a=fmtp:"+S+" ([^\\r\\n]*)"),j=l.exec(e),E={};(j&&j[1]||"").split(";").forEach(p=>{let[u,T]=p.trim().split("=");u&&(E[u]=T)}),Object.assign(E,a);let c="a=fmtp:"+S+" "+Object.keys(E).map(p=>p+"="+E[p]).join("\
;");return j?e.replace(l,c):e.replace(new RegExp("(a=rtpmap:"+S+" [^\\r\\n]*)"),`$1\r
`+c)}var Ci={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function vr(e){let a=new Map,r=null,S=null,l=!1,j=0,E=0,c=0,p=!0,u=0,T=!1,C=!1,m=null,W="",L=0,H=Array.from(crypto.getRandomValues(new Uint8Array(8)),s=>s.toString(
16).padStart(2,"0")).join(""),de=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",se=s=>{S&&S.readyState===1&&S.send(JSON.stringify(s))},re=(s,q)=>se({t:"r",a:s,r:q}),V=()=>[...a.values()].filter(s=>s.dentro);function Y(s){
s&&r&&s.codigo===r.codigo&&S||(r=s,T=!1,y(),s&&v(),e.cambio())}function y(){clearTimeout(c);let s=S;if(S=null,l=!1,s){s.onclose=s.onmessage=null;try{s.close()}catch{}}}async function v(s){if(clearTimeout(c),!r||(u=await lr(),
!r||S))return;let q;try{q=new WebSocket(de())}catch{return M()}S=q,q.binaryType="arraybuffer",E=Date.now(),q.onopen=()=>se({t:"hola",soy:"cabina",codigo:r.codigo,llave:r.llave,equipo:H,toma:!!s,dentro:V().map(I=>I.id)}),
q.onmessage=({data:I})=>{if(E=Date.now(),S!==q||I===".")return;if(typeof I!="string"){aa(new Uint8Array(I));return}let w;try{w=JSON.parse(I)}catch{return}Z(w)},q.onclose=I=>{S===q&&(S=null,l=!1,!T&&r&&M(I.code===1012?250:
0),e.cambio())}}let M=s=>{clearTimeout(c),c=setTimeout(v,s||Math.min(15e3,500*Math.pow(1.8,j++)))};function Z(s){if(s.t==="hola")l=!0,j=0,p=s.pagina,X(!0),Ee="",V().forEach(q=>{q.dicho=""}),e.cambio();else if(s.t==="gent\
e")Pe(s.gente);else if(s.t==="salio")ye(s.id,"se fue");else if(s.t==="pagina")p=s.si;else if(s.t==="r"){let q=a.get(s.de);q&&ve(q,s.r||{})}else s.t==="no"&&(s.porque==="hay-otra"||s.porque==="otra"?(T=!0,s.porque==="otra"&&
[...a.keys()].forEach(q=>ye(q,""))):(r=null,e.vencida()),e.cambio())}let le=null,Ee="",ce=()=>V().length>0||e.yo().fase!=="lista";function X(s){let q=ce();(s||q!==le)&&(le=q,se({t:"ocupada",si:q}))}function Pe(s){let q=new Set(
s.map(I=>I.id));s.forEach(I=>{let w=a.get(I.id),pe=!w;w||(w={id:I.id,desde:Date.now(),dentro:!1,aire:!0,vol:100,mic:!0,mano:!1,pantalla:!0,camara:!1,n:I.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,
ms:0},a.set(I.id,w)),Object.assign(w,{n:I.n,nombre:I.nombre,aparato:I.aparato,r:I.r,ausente:0}),I.dentro&&!w.dentro?Re(w):pe&&e.llego(w)}),a.forEach(I=>{q.has(I.id)||(I.dentro?I.ausente||(I.ausente=Date.now()):a.delete(I.
id))}),e.cambio()}function qe(s){let q=a.get(s);if(!(!q||q.dentro)){if(V().length>=4){e.lleno();return}se({t:"deja",id:s}),Re(q),e.cambio()}}function Re(s){s.dentro=!0,s.sin=Date.now(),e.motor(),je(s),X(),e.anota("invita\
do",{id:s.id,n:s.nombre,si:!0}),!s.pc&&(U(s),$())}function Ne(s){se({t:"saca",id:s}),ye(s,"")}function ye(s,q){let I=a.get(s);if(I){if(a.delete(s),N(I),I.dentro){e.anota("invitado",{id:I.id,n:I.nombre,si:!1}),e.anota("in\
vitado-habla",{id:I.id,n:I.nombre,s:Math.round(I.hablo/1e3)}),I.dentro=!1,q&&e.seFue(I);let w=I.son;w&&(w.suave(w.vol,0,.05),setTimeout(()=>{[w.entra,w.grave,w.pareja,w.vol,w.puerta,w.fuera,w.mezcla,w.limite].forEach(pe=>{
try{pe.disconnect()}catch{}}),a.forEach(pe=>{if(pe.son)try{w.vol.disconnect(pe.son.mezcla)}catch{}}),Ge(I);try{e.nodos().maestro.disconnect(w.fuera)}catch{}try{e.nodos().intimo.disconnect(w.mezcla)}catch{}w.velo&&(w.velo.
srcObject=null)},300))}!V().length&&C&&e.solo(),X(),$(),e.cambio()}}function je(s){if(s.son)return;let q=e.nodos(),{ctx:I}=q,w=s.son={entra:q.G(1),grave:I.createBiquadFilter(),pareja:I.createDynamicsCompressor(),vol:q.G(
s.vol/100),puerta:q.G(0),fuera:q.G(1),mezcla:q.G(1),limite:q.limitador(),mide:I.createAnalyser(),porPagina:q.G(1),porDirecto:q.G(1),suave:(pe,Ae,Te=.03)=>pe.gain.setTargetAtTime(Ae,I.currentTime,Te)};w.grave.type="highpa\
ss",w.grave.frequency.value=80,w.pareja.threshold.value=-26,w.pareja.knee.value=14,w.pareja.ratio.value=3,w.pareja.attack.value=.005,w.pareja.release.value=.25,w.mide.fftSize=1024,w.porDirecto.connect(w.entra),w.porPagina.
connect(w.entra),w.entra.connect(w.grave),w.grave.connect(w.pareja),w.pareja.connect(w.vol),w.vol.connect(w.mide),w.vol.connect(w.puerta),w.puerta.connect(q.bus),w.vol.connect(q.casa),q.maestro.connect(w.fuera),w.fuera.connect(
w.mezcla),q.intimo.connect(w.mezcla),w.mezcla.connect(w.limite),a.forEach(pe=>{pe!==s&&pe.son&&pe.dentro&&(w.vol.connect(pe.son.mezcla),pe.son.vol.connect(w.mezcla))}),w.sale=I.createMediaStreamDestination(),w.limite.connect(
w.sale),Ve()}function Ve(){let s=e.nodos(),q=e.yo();s&&(V().forEach(I=>{let w=I.son;w&&(w.suave(w.puerta,I.aire&&!C?1:0,.015),w.suave(w.fuera,C?.3:1,.2))}),s.intimo.gain.setTargetAtTime(C||q.fase==="lista"&&q.mudo?1:0,s.
ctx.currentTime,.015),s.musica.gain.setTargetAtTime(C?.3:1,s.ctx.currentTime,.2))}function ee(s){C!==s&&(C=s,Ve(),e.anota("privado",{si:s}),$(),e.cambio())}function ze(s,q){let I=a.get(s);!I||I.aire===q||(I.aire=q,Ve(),e.
anota("invitado-mic",{id:s,n:I.nombre,si:q}),$(),e.cambio())}function be(s,q){let I=a.get(s);I&&(I.vol=q,I.son&&I.son.suave(I.son.vol,q/100))}function N(s){let q=s.pc;if(s.pc=null,s.directo=!1,clearTimeout(s.reloj),q){q.
onconnectionstatechange=q.ontrack=q.onicecandidate=null;try{q.close()}catch{}}if(s.src){try{s.src.disconnect()}catch{}s.src=null}s.cuadros=null,K(s)}function K(s){let q=s.camara&&s.cuadros||null;s.imagen!==q&&(s.imagen=q,
e.cambio())}function U(s){if(N(s),!s.dentro||!l)return;let q=s.intentos=s.intentos%9e3+1,I=s.son,w;try{w=new RTCPeerConnection(Si)}catch{return}s.pc=w,s.intento=q,s.espera=[],s.lista=!1,s.naciste=Date.now(),w.onicecandidate=
Te=>{Te.candidate&&s.pc===w&&re(s.id,{k:"camino",n:q,c:Te.candidate.toJSON()})},w.ontrack=({track:Te})=>{let Je=new MediaStream([Te]);if(Te.kind==="audio"){if(I.velo||(I.velo=new Audio,I.velo.muted=!0),I.velo.srcObject=Je,
I.velo.play().catch(()=>{}),s.src)try{s.src.disconnect()}catch{}s.src=e.nodos().ctx.createMediaStreamSource(Je),s.src.connect(I.porDirecto)}else s.cuadros=Je,K(s)},w.onconnectionstatechange=()=>{if(s.pc!==w)return;let Te=w.
connectionState;Te==="connected"?(clearTimeout(s.reloj),s.falla=0,ke(s,!0)):Te==="disconnected"?(ke(s,!1),clearTimeout(s.reloj),s.reloj=setTimeout(()=>{s.pc===w&&w.connectionState!=="connected"&&U(s)},2500)):Te==="failed"&&
(ke(s,!1),he(s))};let pe=w.addTransceiver(I.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[I.sale.stream]}),Ae=w.addTransceiver("video",{direction:"sendrecv"});s.video=Ae.sender,m&&Ae.sender.replaceTrack(
m.getVideoTracks()[0]).catch(()=>{}),w.createOffer().then(Te=>w.setLocalDescription(Te)).then(()=>{s.pc===w&&re(s.id,{k:"oferta",n:q,sdp:ki(w.localDescription.sdp,Ci)})}).catch(()=>he(s)),Me(pe.sender,128e3,"high"),Me(Ae.
sender,45e4,"low"),clearTimeout(s.reloj),s.reloj=setTimeout(()=>{s.pc===w&&w.connectionState!=="connected"&&he(s)},Mi)}function he(s){clearTimeout(s.reloj),s.falla=(s.falla||0)+1,s.reloj=setTimeout(()=>{a.get(s.id)===s&&
s.dentro&&!s.directo&&U(s)},Math.min(6e4,1e3*Math.pow(2,s.falla)))}async function Me(s,q,I){try{let w=s.getParameters();(!w.encodings||!w.encodings.length)&&(w.encodings=[{}]),Object.assign(w.encodings[0],{maxBitrate:q,priority:I,
networkPriority:I}),await s.setParameters(w)}catch{}}function ke(s,q){s.directo!==q&&(s.sin=Date.now()),s.directo=q;let I=s.son;I&&I.suave(I.porPagina,q?0:1,.04),He(s),e.cambio()}function ve(s,q){if(q.k==="respuesta"&&s.
pc&&q.n===s.intento&&s.pc.signalingState==="have-local-offer"){let I=s.pc;I.setRemoteDescription({type:"answer",sdp:String(q.sdp)}).then(()=>{s.lista=!0,s.espera.splice(0).forEach(w=>I.addIceCandidate(w).catch(()=>{}))}).
catch(()=>he(s))}else if(q.k==="camino"&&s.pc&&q.n===s.intento)s.lista?s.pc.addIceCandidate(q.c).catch(()=>{}):s.espera.length<60&&s.espera.push(q.c);else if(q.k==="otra")s.dentro&&Date.now()-(s.naciste||0)>2e3&&U(s);else if(q.
k==="soy")s.mic=q.mic!==!1,s.mano=!!q.mano,s.camara=!!q.camara,K(s),s.dicho="";else if(q.k==="mic")s.mic=!!q.si;else if(q.k==="mano")s.mano=!!q.si,s.mano&&e.mano(s);else if(q.k==="camara")s.camara=!!q.si,K(s);else if(q.k===
"pantalla")s.pantalla=!!q.si;else return;e.cambio()}function He(s){let q=s.dentro&&!s.directo&&Date.now()-s.sin>Ai&&l&&p&&s.r>0&&u>0;s.porPagina=q,q&&!s.toma&&(s.toma=1,br(e.nodos().ctx,s.son.limite,({opus:I,datos:w})=>{
S&&S.readyState===1&&S.bufferedAmount<12e3&&S.send(cr({opus:I,n:s.n,cuenta:s.cuenta=(s.cuenta||0)+1,datos:w}))}).then(I=>{s.toma=I,He(s)},()=>{s.toma=null})),s.toma&&s.toma.pon&&s.toma.pon(!!q,u===2&&s.r===2)}function Ge(s){
s.toma&&s.toma.quita&&s.toma.quita(),s.suelta&&s.suelta.quita&&s.suelta.quita(),s.toma=s.suelta=null}function aa(s){let q=ur(s);if(!q)return;let I=null;a.forEach(w=>{w.n===q.n&&w.dentro&&(I=w)}),!(!I||!I.son)&&(I.trozos=
(I.trozos||0)+1,I.trozoEn=Date.now(),I.suelta?I.suelta.llega&&I.suelta.llega(q):(I.suelta=1,hr(e.nodos().ctx,I.son.porPagina).then(w=>{I.suelta=w},()=>{I.suelta=null})))}function $(){if(!l)return;let s=e.yo(),q=V(),I=s.fase===
"aire"||s.fase==="volviendo"?"aire":s.fase==="graba"?"graba":"lista";q.forEach(w=>{let pe={k:"estado",r:u,fase:I,pausa:!!s.pausa,pronto:s.pronto||"",corte:s.fase==="volviendo",privado:C&&I!=="lista",titulo:s.titulo,tu:w.
aire&&!C,yo:{nombre:s.habla||"",micro:!!s.flujo&&(!s.mudo||C||I==="lista"),camara:!!m},gente:q.filter(Te=>Te!==w).map(Te=>({id:Te.id,nombre:Te.nombre,micro:Te.mic&&Te.aire}))},Ae=JSON.stringify(pe);Ae!==w.dicho&&(w.dicho=
Ae,re(w.id,Object.assign(pe,{hace:s.hace})))})}let fe=new Float32Array(1024);function ne(){let s=Date.now(),q=!1;if(a.forEach(I=>{if(!I.dentro||!I.son)return;I.son.mide.getFloatTimeDomainData(fe);let w=0;for(let Ae of fe)
w+=Ae*Ae;I.db=10*Math.log10(w/fe.length+1e-10),I.db>-40&&(s-I.habla<500&&(I.hablo+=Math.min(200,s-I.habla)),I.habla=s),s-I.habla<900&&I.aire&&!C&&(q=!0)}),s-L>220&&a.size){L=s;let I=e.yo(),w=V().filter(Ae=>s-Ae.habla<350).
map(Ae=>Ae.id);I.nivel>-40&&(!I.mudo||C||I.fase==="lista")&&w.push("yo");let pe=w.join();pe!==W&&(W=pe,V().forEach(Ae=>re(Ae.id,{k:"hablan",l:w.filter(Te=>Te!==Ae.id)})),e.hablan(w))}return q}setInterval(()=>{if(S&&S.readyState===
1)if(Date.now()-E>24e3)try{S.close()}catch{}else Date.now()-E>9e3&&S.send(".");a.size&&(X(),$(),Ve(),a.forEach(s=>{s.dentro&&(He(s),s.ausente&&!s.directo&&Date.now()-s.ausente>45e3?ye(s.id,"se cortó"):!s.pc&&!s.reloj&&l&&
U(s),s.directo&&s.pc&&Date.now()-(s.midio||0)>3e3&&(s.midio=Date.now(),te(s)))}))},500);function te(s){s.pc.getStats().then(q=>{let I=0,w=0;q.forEach(pe=>{if(pe.type==="candidate-pair"&&pe.nominated&&pe.currentRoundTripTime&&
(I=pe.currentRoundTripTime/2),pe.type==="inbound-rtp"&&pe.kind==="audio"&&pe.jitterBufferEmittedCount&&(w=pe.jitterBufferDelay/pe.jitterBufferEmittedCount),pe.type==="inbound-rtp"&&pe.kind==="audio"){let Ae=pe.packetsLost||
0,Te=(pe.packetsReceived||0)+Ae;s.cuentas&&Te>s.cuentas.t&&(s.pierde=(Ae-s.cuentas.p)/(Te-s.cuentas.t)),s.cuentas={p:Ae,t:Te}}}),s.ms=Math.round((I+w)*1e3)}).catch(()=>{})}async function ge(s){return s?(m=await navigator.
mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),m.getVideoTracks()[0].onended=()=>ge(!1)):(m&&m.getTracks().forEach(q=>q.stop()),m=null),V().forEach(
q=>{q.video&&q.video.replaceTrack(m?m.getVideoTracks()[0]:null).catch(()=>{})}),$(),e.cambio(),!0}return{pon:Y,deja:qe,saca:Ne,aire:ze,volumen:be,ponPrivado:ee,ponCamara:ge,medir:ne,traer:()=>{T=!1,y(),v(!0),e.cambio()},
baja:s=>{let q=a.get(s);q&&(q.mano=!1,re(s,{k:"mano",si:!1}),e.cambio())},recado:(s,q)=>(s?[s]:V().map(I=>I.id)).forEach(I=>re(I,{k:"recado",x:q})),cambio:()=>{Ve(),$(),X()},cuentas:()=>{V().forEach(s=>{e.anota("invitado\
-habla",{id:s.id,n:s.nombre,s:Math.round(s.hablo/1e3)}),s.hablo=0})},empieza:()=>{V().forEach(s=>{s.hablo=0,e.anota("invitado",{id:s.id,n:s.nombre,si:!0}),s.aire||e.anota("invitado-mic",{id:s.id,n:s.nombre,si:!1})}),C&&e.
anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:V,privado:()=>C,camara:()=>m,invitacion:()=>r,estado:()=>({puesta:l,otra:T,pagina:p,misabe:u}),_:()=>({puesta:l,otra:T,pagina:p,misabe:u,privado:C,equipo:H,gente:[
...a.values()].map(s=>({id:s.id,n:s.n,nombre:s.nombre,r:s.r,dentro:s.dentro,directo:s.directo,porPagina:!!s.porPagina,trozos:s.trozos||0,db:Math.round(s.db),ms:s.ms,aire:s.aire,mic:s.mic,mano:s.mano,imagen:!!s.imagen,estado:s.
pc&&s.pc.connectionState}))})}}var ji=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],xi=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Li=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],an=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,qi=an('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),zi=an('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),Di=an('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),Pi=an('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),yr=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${Pi}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${zi}<span>Que te vean</\
span></button></div>
      </section>`,wr=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${qi}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,Er=`
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" d\
ata-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`,Tr=e=>`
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
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${Li.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,gr=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function Sr(e){let{$:a,I:r,hoja:S,cerrarHoja:l,tapar:j,atras:E,motor:c}=e,p=(N,K)=>{N.textContent!==K&&(N.textContent=K)},u="",T=!1,
C=null,m=!1,W=new Set,L=vr({web:e.web,motor:c,nodos:e.nodos,yo:e.yo,anota:e.anota,solo:()=>M(!1),cambio:()=>Ne(),hablan:N=>ze(N),llego:N=>{e.timbre(),!e.yo().flujo&&!L.dentro().length&&c(),Ne()},lleno:()=>e.contarle("Ya \
hay cuatro invitados. Saca a uno para que entre otro."),seFue:N=>e.contarle(N.nombre+" salió del programa.",!0),mano:N=>{e.timbre(),e.contarle(N.nombre+" pide la palabra.",!0)},vencida:()=>e.contarle("El enlace de tus i\
nvitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),H=()=>e.correo("invitacion",{ver:!0},6e4).then(N=>{N&&N.codigo&&L.pon(N)},()=>{});async function de(N){if(!T){T=!0,se("Preparando tu enlace…");try{L.
pon(await e.correo("invitacion",N?{cambiar:!0}:{},9e3)),T=!1,se(),N&&e.hizo("invito","Cambió el enlace de los invitados")}catch(K){T=!1,se(K&&K.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del mi\
nisterio en «Mensajes».":K&&K.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",K&&/sesion|no/.test(
K.motivo)?"sesion":"red")}}}function se(N,K){let U=L.invitacion(),he=!!U&&!N,Me=a("invita-e"),ke=a("invita-c"),ve=a("invita-o"),He=a("invita-n"),Ge=a("invita-w");Me.dataset.tono=K?"mal":he?"bien":"";let aa=N||(he?U.enlace.
replace(/^https?:\/\//,""):"");if(Me.textContent!==aa&&(Me.textContent=aa,he)){let te=aa.indexOf("/")+1;Me.textContent=aa.slice(0,te),Me.append(document.createElement("wbr"),aa.slice(te))}if(ke.disabled=!he&&!K,Ge.hidden=
!he,a("invita-b").dataset.uno=String(!he),p(ke,K==="sesion"?"Ir a «Mensajes»":K?"Intentar otra vez":"Copiar el enlace"),ke.dataset.falla=K||"",ve.hidden=!he||!navigator.share,He.hidden=!he,!he)return;let $="Te invito a\
 hablar conmigo en la Radio Avivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+U.enlace;Ge.href="https://wa.me/?text="+encodeURIComponent($),Ge.onclick=()=>e.hizo("invito","Mandó el enlace para un invitado"),
ve.onclick=()=>navigator.share({text:$}).catch(()=>{});let fe=new Date(U.vence);He.textContent="Sirve hasta el "+ji[fe.getDay()]+" "+fe.getDate()+" de "+xi[fe.getMonth()]+". ";let ne=document.createElement("button");ne.type=
"button",ne.className="cb-enlace",ne.textContent="Cambiar el enlace",ne.onclick=re,He.append(ne)}let re=()=>S("¿Cambiar el enlace?","<p>El de ahora deja de servir: quien lo tenga ya no podrá entrar. Los que están contig\
o se quedan.</p>",[["Dejarlo así",l],["Sí, cambiarlo",()=>{l(),de(!0)},"fuerte"]]);function V(){a("invita").hidden&&(a("invita").hidden=!1,j(!0),E.abrir(Y),se(),a("invita-x").focus({preventScroll:!0}),L.invitacion()?L.
invitacion().vence-Date.now()<864e5&&!L.dentro().length&&de(!0):de())}function Y(){a("invita").hidden||(a("invita").hidden=!0,E.cerrar(Y),j(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=V,a("invita-x").onclick=
Y,a("invita-c").onclick=async()=>{let N=a("invita-c"),K=N.dataset.falla;if(K==="sesion"){Y(),e.aMensajes();return}if(K){de();return}let U=L.invitacion().enlace,he=!0;try{await navigator.clipboard.writeText(U)}catch{let ke=document.
createElement("textarea");ke.value=U,ke.style.cssText="position:fixed;opacity:0",a("invita").append(ke),ke.select();try{he=document.execCommand("copy")}catch{he=!1}ke.remove()}p(N,he?"Copiado":"No se pudo copiar"),he&&e.
hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>p(N,"Copiar el enlace"),1800)};let y=()=>L.gente().filter(N=>!N.dentro&&!W.has(N.id));function v(N){c();let K=L.gente().find(he=>he.id===N);if(!K)return;L.
deja(N);let U=e.yo();U.flujo?(e.ecoDe(),m?e.contarle(K.nombre+" ya está contigo.",!0):(m=!0,e.contarle((U.fase==="aire"||U.fase==="graba"?K.nombre+" ya está en el programa.":K.nombre+" ya está contigo. Pueden hablar: n\
adie más los oye.")+" Con audífonos se oyen mejor.",!0))):e.contarle(K.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let N=y()[0];N&&v(N.id)},a("llega-no").onclick=()=>{
let N=y()[0];N&&(W.add(N.id),Ne(),e.contarle(N.nombre+" sigue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function M(N){if(N!==L.privado())if(N)C=e.yo().mudo,L.ponPrivado(!0),e.silenciar(!0);else{let K=C;
C=null,L.ponPrivado(!1),e.silenciar(!!K)}}a("inv-priv").onclick=()=>M(!L.privado()),a("secreto-no").onclick=()=>M(!1),a("inv-cam").onclick=async()=>{let N=a("inv-cam");N.disabled=!0;try{await L.ponCamara(!L.camara())}catch(K){
e.contarle(K&&/NotAllowed|Security/.test(K.name)?"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}N.disabled=!1,Ne()};function Z(N){u=N,a("uno").hidden=
!1,j(!0),E.abrir(le),X(),a("uno-x").focus({preventScroll:!0})}function le(){a("uno").hidden||(u="",a("uno").hidden=!0,E.cerrar(le),j(!1))}let Ee=N=>{let K=e.yo(),U=K.fase==="aire"||K.fase==="volviendo"||K.fase==="graba";
return{va:U,graba:K.fase==="graba",sale:U&&N.aire&&!L.privado()}};function ce(N){let K=Ee(N);return!N.directo&&!N.porPagina?"Conectando el sonido…":!N.pantalla&&N.aparato==="telefono"?"Salió de la página un momento":
N.mic?N.aire?L.privado()?"Solo lo oyes tú":K.sale?K.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":K.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono cerrado"}function X(){if(!u)
return;let N=L.gente().find(ve=>ve.id===u);if(!N||!N.dentro){le();return}p(a("uno-i"),Pe(N.nombre)),p(a("uno-t"),N.nombre);let K=N.directo?N.pierde>.06?"Su internet está fallando: puede oírse cortado.":N.ms>350?"Su int\
ernet va lento: su voz llega un poco tarde.":"La conexión va bien.":N.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";p(a("uno-d"),ce(N)+". "+K);let U=a("uno-v");document.activeElement!==U&&(U.
value=N.vol);let he=a("uno-m"),Me=N.aire?"Cerrar su micrófono":"Abrir su micrófono",ke=N.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(he.dataset.t!==Me){he.dataset.t=Me,he.textContent=Me;let ve=document.createElement(
"small");ve.textContent=ke,he.append(ve)}he.setAttribute("aria-pressed",String(!N.aire))}a("uno-x").onclick=le,a("uno-v").oninput=N=>L.volumen(u,Number(N.target.value)),a("uno-m").onclick=()=>{let N=L.gente().find(K=>K.id===
u);N&&L.aire(u,!N.aire),X()},a("uno-a").onclick=N=>{let K=N.target.closest("button");if(!K||K.dataset.si)return;let U=K.textContent;L.recado(u,U),K.dataset.si="true",K.textContent="Enviado",setTimeout(()=>{K.textContent=
U,delete K.dataset.si},1600)},a("uno-s").onclick=()=>{let N=u,K=L.gente().find(U=>U.id===N);K&&(le(),S("¿Sacar del programa?","<p></p>",[["Dejarlo",l],["Sí, sacar",()=>{l(),L.saca(N)},"fuerte"]]),a("hoja-c").firstChild.
textContent="Se le va a cerrar la conversación a "+K.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let Pe=N=>(Array.from((N||"").trim())[0]||"·").toUpperCase(),qe=new Map,Re=0,Ne=()=>{if(Re)return;Re=
1;let N=()=>{Re&&(Re=0,je())};document.hidden||requestAnimationFrame(N),setTimeout(N,document.hidden?30:250)};function ye(N){let K=document.createElement("li");K.innerHTML=`<button type="button" class="cb-inv-c"><i class\
="cb-cara" aria-hidden="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${Di}</em><button type="button" class="cb-redondo cb-\
inv-m"></button><div hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[U,he,Me,ke]=K.children,[ve,He]=ke.children;return U.onclick=()=>{N.dentro&&
Z(N.id)},he.onclick=()=>L.baja(N.id),Me.onclick=()=>L.aire(N.id,!N.aire),ve.onclick=()=>v(N.id),He.onclick=()=>L.saca(N.id),{li:K,cuerpo:U,mano:he,mic:Me,espera:ke,video:U.children[1],cara:U.children[0],b:U.querySelector(
"b"),s:U.querySelector("small")}}function je(){let N=L.gente(),K=e.yo(),U=K.fase==="aire"||K.fase==="volviendo"||K.fase==="graba",he=L.dentro(),Me=L.estado(),ke=L.privado();W.forEach(ne=>{N.some(te=>te.id===ne)||W.delete(
ne)}),a("inv").hidden=!N.length,e.cb.dataset.invitados=String(he.length);let ve=a("inv-l");ve.dataset.n=String(N.length),qe.forEach((ne,te)=>{N.some(ge=>ge.id===te)||(ne.li.remove(),qe.delete(te))}),N.sort((ne,te)=>te.dentro-
ne.dentro||ne.n-te.n).forEach((ne,te)=>{let ge=qe.get(ne.id);ge||(ge=ye(ne),qe.set(ne.id,ge)),ve.children[te]!==ge.li&&ve.insertBefore(ge.li,ve.children[te]||null),p(ge.b,ne.nombre),p(ge.cara,Pe(ne.nombre)),p(ge.s,ne.dentro?
ce(ne):"Quiere entrar"),ge.li.dataset.dentro=String(ne.dentro),ge.li.dataset.sale=String(ne.dentro&&Ee(ne).sale),ge.li.dataset.mal=String(ne.dentro&&(!ne.directo&&!ne.porPagina||ne.directo&&ne.pierde>.06)),ge.espera.hidden=
ne.dentro,ge.mic.hidden=!ne.dentro,ge.mano.hidden=!ne.mano;let s=String(ne.aire);ge.mic.dataset.si!==s&&(ge.mic.dataset.si=s,ge.mic.innerHTML=ne.aire?r.mic:r.micno),ge.mic.setAttribute("aria-label",(ne.aire?"Cerrar el mi\
crófono de ":"Abrir el micrófono de ")+ne.nombre),ge.cuerpo.setAttribute("aria-label",ne.nombre+". "+ge.s.textContent),ge.cuerpo.disabled=!ne.dentro;let q=ne.dentro&&ne.imagen;ge.li.dataset.video=String(!!q),ge.video.hidden=
!q,ge.cara.hidden=!!q,ge.video.srcObject!==(q||null)&&(ge.video.srcObject=q||null,q&&ge.video.play().catch(()=>{}))});let He=a("inv-priv");He.hidden=!U||!he.length||ke,a("inv-cam").hidden=!he.length,a("inv-cam").setAttribute(
"aria-pressed",String(!!L.camara())),p(a("inv-cam").querySelector("span"),L.camara()?"Apagar tu cámara":"Que te vean");let Ge=y(),aa=a("llega");aa.hidden=!Ge.length||Me.otra,Ge.length&&p(aa.firstChild,Ge.length>1?Ge[0].
nombre+" y "+(Ge.length-1)+" más quieren entrar":Ge[0].nombre+" quiere entrar"),a("secreto").hidden=!ke,ke&&p(a("secreto").firstChild,K.fase==="graba"?"Solo entre ustedes: no se graba lo que dicen":"Solo entre ustedes: \
los oyentes no los oyen");let $=a("a-inv-t"),fe=L.invitacion();p($,Me.otra?"Te esperan en tu otra Cabina abierta":he.length?"Está contigo "+gr(he.map(ne=>ne.nombre)):fe?"Tu enlace está listo. Nadie ha llegado todavía":
"Hablan juntos, cada uno desde donde esté"),X(),e.pintar(),Me.otra&&!Ve&&a("invita").hidden&&ee()}let Ve=!1;function ee(){Ve=!0,!(e.yo().fase!=="lista"||!document.hasFocus())&&S("Tus invitados están en otra pantalla","\
<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",l],["Traerlos aquí",()=>{l(),Ve=!1,L.traer()},"fuerte"]])}let ze=N=>{qe.forEach((U,he)=>U.li.toggleAttribute(
"data-habla",N.includes(he)));let K=L.dentro().filter(U=>N.includes(U.id)).map(U=>U.nombre);e.hablan(K)},be=N=>N.key!=="Escape"?!1:a("uno").hidden?a("invita").hidden?!1:(Y(),!0):(le(),!0);return["uno","invita"].forEach(N=>a(
N).addEventListener("click",K=>{K.target===a(N)&&(N==="uno"?le:Y)()})),Ne(),{mira:H,medir:L.medir,cambio:()=>{L.cambio(),Ne()},empieza:()=>{W.clear(),L.empieza()},cuentas:L.cuentas,privado:L.privado,secreto:M,tecla:be,dentro:L.
dentro,esperan:y,acompanan:()=>!L.privado()&&L.dentro().some(N=>N.aire&&Date.now()-N.habla<6e3),nombres:()=>gr(L.dentro().filter(N=>N.aire).map(N=>N.nombre)),abierta:()=>!a("invita").hidden||!a("uno").hidden,abrir:V,juntos:L,
_:()=>Object.assign(L._(),{invitacion:!!L.invitacion(),esperan:y().length})}}var Hn={hechos:4e3,oyentes:2e3,minutos:720},Ar=7*864e5;function Ri(){let e={programas:new Map,hechos:new Map},a=null,r=()=>a||(a=new Promise((l,j)=>{let E=indexedDB.open("af-diario",1);E.onerror=()=>j(E.error),E.onupgradeneeded=
()=>{["programas","hechos"].forEach(c=>E.result.createObjectStore(c,{keyPath:"clave"}))},E.onsuccess=()=>{let c=E.result;c.onclose=()=>{a=null},c.onversionchange=()=>{c.close(),a=null},l(c)}}).catch(l=>{throw a=null,l})),
S=async(l,j,E)=>{let c=await r();return new Promise((p,u)=>{let T=c.transaction([l],j),C=E(T.objectStore(l));T.oncomplete=()=>p(C&&C.result),T.onabort=T.onerror=()=>u(T.error)})};return{pon:(l,j)=>S(l,"readwrite",E=>E.put(
j)).catch(()=>{e[l].set(j.clave,j)}),quita:(l,j)=>(e[l].delete(j),S(l,"readwrite",E=>E.delete(j)).catch(()=>{})),todos:async l=>{let j=[];try{j=await S(l,"readonly",E=>E.getAll())}catch{}return j.concat([...e[l].values()])}}}
var Mr=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),Ha=e=>String(e||"").slice(0,160);function kr(e){let a=Ri(),r=null,S=null,l=0,j=0,E=0,c=0,p="",u=!1,T=()=>Date.now()-
r.empezo;function C(v,M){!r||r.hechos.length>=Hn.hechos||r.hechos.push(M?[T(),v,M]:[T(),v])}let m=v=>({clave:v.clave,tipo:v.tipo,titulo:v.titulo,habla:v.habla,empezo:v.empezo,termino:v.termino,hechos:v.hechos,oyentes:v.oyentes,
minutos:Array.from(v.minutos,M=>(M||[0,0,0]).map(Z=>Math.min(60,Math.round(Z)))),aparato:v.aparato,grabacion:v.grabacion}),W=()=>{r&&(j=Date.now(),r.late=j,a.pon("programas",r))};async function L(v){E=Date.now();try{return await e.
correo("programa",m(v)),v.enviado=v.termino?v.termino:0,v.falla=0,!0}catch(M){return M&&M.motivo==="no"&&(v.falla=(v.falla||0)+1),!1}}function H(v,M){r={clave:Mr(),tipo:M,titulo:Ha(v.titulo),habla:Ha(v.habla),empezo:v.desde||
Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},S={mic:!0,cancion:"",fondo:"",efecto:"",titulo:r.titulo+"|"+r.habla,caida:0,fuera:0,
pausa:!1},p="",l=Date.now(),c=E=0,C("sale"),e.empieza(),W()}function de(){let v=r;if(e.cuentas(),se(Object.assign(e.mira(),{cancion:null,fondo:null,fase:v.tipo==="vivo"?"aire":"graba",pausa:!1})),C("termina",p?{porque:Ha(
p)}:null),v.termino=Date.now(),r=null,v.late=v.termino,v.termino-v.empezo<3e3){a.quita("programas",v.clave);return}a.pon("programas",v),L(v).then(()=>a.pon("programas",v))}function se(v){let M=S,Z=Date.now(),le=v.flujo&&
!v.mudo;le!==M.mic&&(M.mic=le,C("mic",{si:le}));let Ee=v.cancion,ce=Ee?(Ee.id||"")+"|"+Ee.t:"";if(ce!==M.cancion&&(M.cancion&&!ce&&C("cancion-fin"),M.cancion=ce,Ee)){let qe={t:Ha(Ee.t)};Ee.a&&(qe.a=Ha(Ee.a)),Ee.id&&!Ee.f&&
(qe.id=String(Ee.id).slice(0,40)),Ee.s&&(qe.s=Math.round(Ee.s)),C("cancion",qe)}let X=v.fondo?v.fondo.n:"";X!==M.fondo&&(M.fondo=X,X?C("fondo",{t:Ha(X)}):C("fondo-fin")),v.efecto!==M.efecto&&(M.efecto=v.efecto,C("voz",v.
efecto?{t:Ha(v.efecto)}:{}));let Pe=Ha(v.titulo)+"|"+Ha(v.habla);if(Pe!==M.titulo&&(M.titulo=Pe,r.titulo=Ha(v.titulo),r.habla=Ha(v.habla),C("titulo",{t:r.titulo,h:r.habla})),v.fase==="volviendo"&&!M.caida)M.caida=Z,M.cedio=
v.cedida,C(v.cedida?"cede":"corte");else if(v.fase==="aire"&&M.caida){let qe=Math.round((Z-M.caida)/1e3);M.caida=0,M.cedio?C("retoma"):C("vuelve",{s:qe})}v.fuera&&!M.fuera?(M.fuera=Z,C("fuera")):!v.fuera&&M.fuera&&(C("de\
ntro",{s:Math.round((Z-M.fuera)/1e3)}),M.fuera=0),v.pausa!==M.pausa&&(M.pausa=v.pausa,C(v.pausa?"pausa":"sigue"))}function re(){let v=Date.now(),M=e.mira(),Z=M.fase==="aire"||M.fase==="volviendo";if(!r)if(M.fase==="aire"||
M.fase==="graba")H(M,M.fase==="graba"?"grabado":"vivo");else return;if(r.tipo==="vivo"?!Z:M.fase!=="graba"){de();return}se(M);let le=Math.min(3e3,v-l)/1e3,Ee=Math.floor(T()/6e4);if(l=v,Ee>=0&&Ee<Hn.minutos&&!M.pausa&&M.fase!==
"volviendo"){let ce=r.minutos[Ee]||(r.minutos[Ee]=[0,0,0]);M.habla1&&(ce[0]+=le),M.suena&&(ce[1]+=le),M.ellos&&(ce[2]+=le)}r.tipo==="vivo"&&M.oyentes!=null&&v-c>3e4&&r.oyentes.length<Hn.oyentes&&(c=v,r.oyentes.push([T(),
M.oyentes])),v-j>5e3&&W(),v-E>(E?6e4:4e3)&&T()>4e3&&L(r)}let V=0;function Y(v,M,Z){a.pon("hechos",{clave:Mr(),cuando:Date.now(),que:v,texto:Ha(M),datos:Z||{}}),clearTimeout(V),V=setTimeout(y,2500)}async function y(){if(!u){
u=!0;try{let v=await a.todos("hechos");for(let M=0;M<v.length;M+=100){let Z=v.slice(M,M+100);try{await e.correo("hechos",{hechos:Z})}catch(le){if(!le||le.motivo!=="no"||Date.now()-Z[0].cuando<Ar)break}for(let le of Z)await a.
quita("hechos",le.clave)}for(let M of await a.todos("programas")){if(r&&M.clave===r.clave)continue;if(!M.termino){if(Date.now()-M.late<12e4)continue;if(M.termino=M.late,M.hechos.push([M.termino-M.empezo,"termina",{porque:"\
Se cerró la página"}]),M.termino-M.empezo<3e3){await a.quita("programas",M.clave);continue}await a.pon("programas",M)}if(M.enviado){Date.now()-M.termino>Ar&&await a.quita("programas",M.clave);continue}if(M.falla>4)continue;
let Z=await L(M);if(await a.pon("programas",M),!Z)break}}finally{u=!1}}}return setTimeout(y,15e3),setInterval(y,5*6e4),window.addEventListener("online",()=>setTimeout(y,4e3)),window.addEventListener("pagehide",W),{tic:re,
anota:C,hizo:Y,porque:v=>{p=v},clave:()=>r?r.clave:"",async guardada({creada:v,id:M,s:Z}){let le=(await a.todos("programas")).filter(Ee=>Ee.tipo==="grabado"&&Math.abs(Ee.empezo-v)<2e4).sort((Ee,ce)=>Math.abs(Ee.empezo-v)-
Math.abs(ce.empezo-v))[0];le&&(le.grabacion={id:M,s:Math.round(Z)},await L(le),await a.pon("programas",le))},_:()=>({programa:r&&m(r),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:y})}}var Tt="audio/webm;codecs=opus",Cr=[1e3,2e3,4e3,8e3,15e3],_i=600*1e3,jr=1600,Oi=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,Ze={mic:'<\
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
V12l3.200 2"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},xr=e=>{
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),r=Math.floor(e/60)%60,S=e%60;return(a?a+":":"")+String(r).padStart(2,"0")+":"+String(S).padStart(2,"0")},Ii=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
round(e/1048576))+" MB",Ni=(e,a)=>`
<div id="cb" data-fase="lista" data-vista="mic" data-para="vivo">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${a.shortcode}" aria-label="Volver a la radio">${Ze.atras}</a>
    <nav class="cb-espacios" aria-label="Espacios"><button type="button" data-espacio="mic" aria-current="page">Cabina</button><button type="button" data-espacio="radio">La radio</button><button type="button" data-espaci\
o="reportes">Reportes</button></nav>
    <div class="cb-marca">${e}<h1>Cabina</h1><span class="cb-vivito" aria-hidden="true"><i></i><b id="cb-vivito"></b></span></div>
    <span class="cb-hora" id="cb-hora"></span>
    <button class="cb-pastilla" type="button" data-hoja="ayuda" aria-label="Ayuda"><span>Ayuda</span><b>?</b></button>
  </header>
  <div class="cb-cuerpo">
    <div class="cb-izq">
    <section class="cb-frente" aria-label="Estado y micrófono">${Zo(Ze)}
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${yr(Ze)}${Ro(Ze)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${Ze.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${Ze.atras}</button>${wr(
Ze)}${lo(Ze)}
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${Mn}${Er}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden="true"></i><span></span></button></div>${Ko(Ze)}${yo(Ze)}
        <div class="cb-mando">${kn}${er}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${Ze.mic}Micrófono</button>
          <button type="button" data-ver="musica">${Ze.nota}Música</button>
          <button type="button" data-ver="sonidos">${Ze.efecto}Sonidos</button>
          <button type="button" data-ver="guion">${Ze.hojita}Guion</button>
          <button type="button" data-ver="mensajes" id="cb-ver-mens">${Ze.globo}Mensajes<em class="cb-cuantos" hidden></em></button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${Ze.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
    <div class="cb-centro">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-centro="musica" aria-pressed="true">${Ze.nota}Música</button><button type="button" data-centro="guion" aria-pressed="false">${Ze.
hojita}Guion</button></div>
${wo(Ze)}
${No()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${Ze.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${Ze.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${Eo(Ze)}
${zo(Ze)}
${Vo()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${Ze.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${Ze.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${Ze.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${Ze.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
    <div class="cb-espacio">
${Bo()}
    </div>
  </div>
${To(Ze)}${co(Ze)}${ar(Ze)}${Tr(Ze)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Vi=e=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
</dd></dl>`]});function Lr({CFG:e,letras:a,donde:r,limpiarTitulo:S,movil:l}){let j=document.getElementById("webdj-original");j&&(j.hidden=!0);let E=document.getElementById("footer");E&&(E.hidden=!0);let c=document.createElement(
"div");c.innerHTML=Ni(a,e).trim(),r.insertAdjacentElement("afterbegin",c.firstChild);let p=document.getElementById("cb"),u=t=>document.getElementById("cb-"+t),T={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{T=Object.assign(T,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in T&&(l?T.microfono=T.mic:T.mic&&T.vol>130&&(T.vol=100),delete T.mic);let C=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(T))}catch{}},m="lista",W=!1,L=!1,H=!1,de=0,se=0,re=null,V=null,Y=null,y=!1,v=0,M=0,Z=0,le=0,Ee=0,ce=!1,X=null,Pe=null,qe=!1,Re=null,Ne=null,ye=null,je=null,Ve=!1,ee=-99,ze="",be=null,N,K,U,he,Me,
ke,ve,He,Ge,aa,$,fe,ne,te=null,ge=null,s=!1,q=!1,I,w=T.microfono||"",pe=0,Ae=0,Te=!1,Je=!1,Qe="",We=0,o=new Set,_=new Float32Array(1024);function ae(){if(!be){be=new(window.AudioContext||window.webkitAudioContext);let t=$e=>{
let Ye=be.createGain();return Ye.gain.value=$e,Ye},A=()=>{let $e=be.createDynamicsCompressor();return $e.threshold.value=-3,$e.knee.value=0,$e.ratio.value=20,$e.attack.value=.002,$e.release.value=.2,$e};N=t(1),K=t(1),U=t(
0),he=A(),Me=be.createMediaStreamDestination();try{Me.channelCount=2}catch{}N.connect(K),K.connect(he),he.connect(Me),ke=t(T.vol/100),aa=t(1),ve=be.createBiquadFilter(),ve.type="highpass",ve.frequency.value=80,He=be.createDynamicsCompressor(),
He.threshold.value=-26,He.knee.value=14,He.ratio.value=3,He.attack.value=.005,He.release.value=.25,$=be.createAnalyser(),$.fftSize=1024,ne=be.createAnalyser(),ne.fftSize=256,ne.smoothingTimeConstant=.72,ke.connect($),ke.
connect(ne);let D=ta.conectar({ctx:be,G:t,maestro:N});Ge=D.entra,D.sale.connect(aa),aa.connect(N);let ie=V=ha.conectar({ctx:be,voz:D.oreja,G:t,limitador:A});D.sonidos.connect(ie),D.oreja.connect(U);let Le=t(1);Le.connect(
ie),je={ctx:be,bus:K,casa:ie,maestro:N,intimo:U,musica:Le,G:t,limitador:A},d(),fe=be.createAnalyser(),fe.fftSize=512,he.connect(fe),na.conectar({ctx:be,maestro:N,casa:Le,G:t});let De=be.createConstantSource();De.offset.value=
0,De.connect(N),De.start(),setTimeout(ta.son.preparar,l?600:1500)}return be.state!=="running"&&be.resume().catch(()=>{}),be}function d(){if(be){try{ke.disconnect(ve)}catch{}try{ke.disconnect(Ge)}catch{}ve.disconnect(),He.
disconnect(),T.modo==="mesa"?ke.connect(Ge):(ke.connect(ve),ve.connect(He),He.connect(Ge))}}let x=()=>(T.modo!=="mesa"||ua.dentro().length>0)&&!ha.sinEco(),R=(t,A,D=.02)=>{be&&t.gain.setTargetAtTime(A,be.currentTime,D)};
async function G(t){if(s)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return ya("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;s=!0,ae(),pa(),
!Te&&!t&&ya("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let A=setTimeout(()=>{s=!1,pa(),ya("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del to\
do, vuelve a abrirlo y entra otra vez.","mal")},9e3),D=T.modo!=="mesa",ie={echoCancellation:x(),noiseSuppression:D,autoGainControl:D,channelCount:{ideal:D?1:2}};await z();let Le=O();Le?ie.deviceId={exact:Le.id}:w&&(ie.deviceId=
{exact:w});try{let De;try{De=await navigator.mediaDevices.getUserMedia({audio:ie})}catch(ma){if(!ie.deviceId||!/NotFound|Overconstrained/.test(ma.name))throw ma;w="",delete ie.deviceId,De=await navigator.mediaDevices.getUserMedia(
{audio:ie})}!l&&!ie.deviceId&&(await z(),Le=O(),Le&&n(De.getAudioTracks()[0].label)!==Le.n&&(De.getTracks().forEach(ma=>ma.stop()),De=await navigator.mediaDevices.getUserMedia({audio:Object.assign(ie,{deviceId:{exact:Le.
id}})})));let $e=k();return i(),te=De,ge=be.createMediaStreamSource(De),ge.connect(ke),I=be.createAnalyser(),I.fftSize=1024,ge.connect(I),pe=Date.now(),Ae=0,De.getAudioTracks()[0].addEventListener("ended",()=>{te===De&&(i(),
ha.cerrado(),ya("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),pa(),m==="graba"&&!y&&fa.corte(),m!=="lista"&&b())}),ue=Date.now(),me=-99,$e!==k()&&(q=!1),await J(),!0}catch(De){let $e=De&&De.name;return ya(
$e==="NotAllowedError"||$e==="SecurityError"?l?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono jun\
to a la dirección de la página, permite el micrófono y vuelve a intentar.":$e==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":$e==="NotReadableError"?"Otro programa está usando el mi\
crófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(A),s=!1,pa()}}function i(){if(ge){try{ge.disconnect()}catch{}ge=null}if(te){let t=te;
te=null,t.getTracks().forEach(A=>A.stop())}}function b(){setTimeout(()=>{!te&&m!=="lista"&&G().then(t=>{t||b()})},2500)}let n=t=>t.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,
"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),f=[],g=0;async function z(){let t=[];try{t=await navigator.mediaDevices.enumerateDevices()}catch{}ha.leer(t),t=t.filter(D=>D.kind==="audioinput"&&D.label);let A=t.
find(D=>D.deviceId==="default");f=t.filter(D=>D.deviceId&&!/^(default|communications)$/.test(D.deviceId)).map(D=>({id:D.deviceId,n:n(D.label),raro:Oi.test(D.label),equipo:!!A&&A.label.endsWith(D.label)})),f.sort((D,ie)=>D.
raro-ie.raro||ie.equipo-D.equipo)}let O=()=>f.find(t=>t.id===w)||(l?null:f[0])||null;async function J(){if(await z(),!f.length)return;let t=u("cual");t.textContent="";let A=(ie,Le)=>{let De=document.createElement("option");
De.value=ie,De.textContent=Le,t.appendChild(De)};l&&A("","El de este equipo"),f.forEach(ie=>A(ie.id,ie.n+(ie.equipo?" (el de este equipo)":ie.raro?" · programa, no micrófono":"")));let D=te&&!l&&f.find(ie=>ie.n===k());
t.value=(D||O()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{ha.antes(),clearTimeout(g),g=setTimeout(async()=>{await z(),await J(),
ha.cambio()},250)});let k=()=>te?n(te.getAudioTracks()[0].label):"",F=!1,B=(t,A)=>{Qe=t,F=!!A,We=Date.now()+7e3,ya(t,"ojo")};async function Se(){if(Te||l||m!=="lista")return;Te=!0;let t=k(),A=w;o.add(t),ya(`«${t}» no da\
 sonido. Pruebo otro micrófono…`,"ojo");let D=new Set([t]);for(let{id:ie,n:Le}of f.slice())if(!(D.has(Le)||!te||m!=="lista")&&(D.add(Le),w=ie,!!await G())){for(let De=0;De<14&&!Ae;De++)await new Promise($e=>setTimeout(
$e,100));if(Ae){Te=!1,B(`«${t}» no da sonido, así que puse «${Le}». Habla para probarlo.`),ha.abierto();return}o.add(Le)}te&&m==="lista"&&(w=A,await G()),Te=!1,Je=!0}let oe=0,me=-99,ue=0,Ie=0,Fe=0,Ke=0,la=0,za=()=>{
$.getFloatTimeDomainData(_);let t=0,A=0;for(let D of _){t+=D*D;let ie=Math.abs(D);ie>A&&(A=ie)}return A>.985&&(Ie=Date.now()),10*Math.log10(t/_.length+1e-10)};function Ca(t){if(te){I.getFloatTimeDomainData(_);for(let A of _)
if(A>1e-5||A<-1e-5){!Ae&&T.microfono!==w&&(T.microfono=w,C()),Ae=t;return}}}setInterval(()=>{if(!be)return;let t=Date.now();m!=="lista"&&be.state!=="running"&&t-oe>1200&&(oe=t,ha.revisar(),be.resume().catch(()=>{}),ya("E\
l sonido se detuvo. Lo estoy encendiendo otra vez…","mal"));let A=m==="graba",D=A&&fa.enPausa(),ie=Ve=ua.medir(),Le=ua.privado(),De=m==="lista"?"":ua.nombres(),$e=[m,y,!!te,D].join();if($e!==ze&&(ze=$e,ua.cambio()),ie&&
!Y&&Za.habla(),!te){ee=-99,na.nivelar(ie),ta.son.nivelar(ie),Ka.voz(!1),p.style.setProperty("--n",0),A&&!s&&ya(D?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abrir tu micrófono.","o\
jo");return}let Ye=ee=za();Ca(t);let ma=t-Math.max(Ae,pe);A&&l&&!y&&!D&&!s&&Ae&&ma>2e3&&fa.corte(),!Ae&&ma>1500&&!Je&&!Te&&!l&&m==="lista"&&Se(),me=Math.max(me-1.1,Ye),Ye>-52&&(ue=t),Ye>-38&&(Fe=t,q=!0);let Ta=!y&&t-Fe<900;
Ta&&!Y&&Za.habla(),na.nivelar(Ta||ie),ta.son.nivelar(Ta||ie),Ka.voz(!y&&Ye>-38),ha.vigilar(t),p.style.setProperty("--n",Math.max(0,Math.min(1,(Ye+58)/46)).toFixed(2));let La=String(y&&m!=="lista"&&t-Fe<700);p.dataset.habla!==
La&&(p.dataset.habla=La);let Qa=y&&m==="aire"&&Aa<.01&&!na.cancion()&&!na.separador()&&!ta.son.suenan();Qa||(la=t),!(ra||s||Te||t-Ke<700)&&(Ke=t,D?ya("En pausa: no se está grabando nada.","ojo"):y?ya(t<We&&F?Qe:Le?A?"Ha\
blan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":De?"Tu micrófono está cerrado. Se oye a "+De+(na.cancion()?" y la música.":"."):na.cancion()?"Micrófono cerrado: solo se \
oye la música.":ta.son.fondo()?"Micrófono cerrado: solo se oye el fondo.":Qa?"Micrófono cerrado y sin música: la radio está en silencio.":A?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyentes n\
o te escuchan.",t-la>4e3&&!De&&!Le?"mal":"ojo"):ma>2500&&!(l&&Ae)?ya(Ae?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tien\
e un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):t<We&&(F||!q)?ya(Qe,"ojo"):t-ue>3500?ya(m==="lista"?"Habla para probarlo: todavía no te oigo. Si ya est\
ás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):t-Ie<1800?ya("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):me<-34?ya("Se oye bajito. \
Acércate o sube el volumen del micrófono.","ojo"):m==="volviendo"?ya("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):ya(m==="aire"?"Te están oyendo bien.":A?"Se está grabando bien.":fa.para()===
"grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let Sa=u("fuego"),sa=Sa.getContext("2d"),qa=new Uint8Array(128),Na=window.matchMedia&&matchMedia("(pref\
ers-reduced-motion: reduce)").matches,ja=0,Da=0,Aa=0,Ya=u("nivel"),ba=new Float32Array(72);function Fa(){let t=Sa.clientWidth||260,A=Math.min(window.devicePixelRatio||1,2);ja=t,Sa.width=Sa.height=Math.round(t*A),sa.setTransform(
A,0,0,A,0,0)}function oa(t){if(requestAnimationFrame(oa),document.hidden||t-Da<32)return;Da=t,(!ja||Sa.clientWidth!==ja)&&Fa();let A=ja/2,D=ja*.315,ie=!!(be&&te),Le=m==="aire";ie&&ne.getByteFrequencyData(qa),sa.clearRect(
0,0,ja,ja),sa.lineCap="round";for(let De=0;De<72;De++){let $e=Math.abs((De+36)%72-36)/36,Ye=ie?Math.pow(qa[2+Math.floor($e*58)]/255,1.5):0,ma=Na?.05:.05+.035*Math.sin(t/700+De*.7);ba[De]+=(Math.max(Ye,ma)-ba[De])*.38;let Ta=De/
72*Math.PI*2+Math.PI/2,La=3+ba[De]*ja*.15,Qa=Math.cos(Ta),et=Math.sin(Ta);sa.strokeStyle=y?"rgba(180,160,200,.35)":`hsla(${8+ba[De]*42},100%,${46+ba[De]*24}%,${ie?.95:.4})`,sa.lineWidth=ja*.0135,sa.beginPath(),sa.moveTo(
A+Qa*D,A+et*D),sa.lineTo(A+Qa*(D+La),A+et*(D+La)),sa.stroke()}if(be){fe.getFloatTimeDomainData(_);let De=0;for(let $e=0;$e<512;$e++){let Ye=Math.abs(_[$e]);Ye>De&&(De=Ye)}Aa=Math.max(De,Aa*.9),Ya.style.transform=`scaleX(${Math.
min(1,Math.pow(Aa,.6)).toFixed(3)})`}if(Le||m==="graba"&&!fa.enPausa()){let De=.5+.5*Math.sin(t/420);sa.strokeStyle=`rgba(${Le?"255,70,20":"251,238,214"},${.25+De*.35})`,sa.lineWidth=2,sa.beginPath(),sa.arc(A,A,D-5,0,7),
sa.stroke()}}requestAnimationFrame(oa);let ra=null,Ue=null,va=t=>p.querySelectorAll("[data-grabarme]").forEach(A=>ga(A,t));function $a(){if(ra||m!=="lista")return;if(Ue){Ue.pause(),Ue=null,pa();return}if(!te||!window.MediaRecorder)
return;let t=MediaRecorder.isTypeSupported(Tt)?Tt:"",A=new MediaRecorder(Me.stream,t?{mimeType:t}:{}),D=[];ra=A;let ie=6,Le=()=>{va(ie?"Habla ahora… "+ie:"Un momento…"),ya("Grabando tu prueba. Solo la oyes tú.","bie\
n"),ie-- >0?setTimeout(Le,1e3):A.stop()};A.ondataavailable=De=>{De.data.size&&D.push(De.data)},A.onstop=()=>{ra=null;let De=URL.createObjectURL(new Blob(D,{type:A.mimeType})),$e=new Audio(De);Ue=$e,ha.por($e),$e.onended=
$e.onpause=()=>{URL.revokeObjectURL(De),Ue===$e&&(Ue=null),pa()},$e.play().catch(()=>{Ue=null,pa()}),pa()},A.start(),Le()}let Pa=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",
Ra=(t,A)=>JSON.stringify({type:"hello",data:{mime:Tt,user:t.u,password:t.p,audio:{channels:2,bitrate:A}}});function ot(t,A){let D=String(t&&t.reason||"");return/auth/i.test(D)?{clave:!0,t:"La emisora no aceptó esa clave.\
 Recuerda: la de locutor no es la del panel."}:/hello/i.test(D)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(D)?{t:"Ya hay alguien al aire. Espera a que termine y vuel\
ve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:A?"La emisora cortó la conexión"+(D?" («"+D+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve\
 a intentar."}}let h=()=>{let t=u("usuario").value.trim(),A=u("clave").value;return t&&A?{u:t,p:A}:null};function P(){let t=h();if(!t)return bt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let A=u(
"comprobar");return A.disabled=!0,A.textContent="Comprobando…",bt(""),new Promise(D=>{let ie=!1,Le=!1,De=0,$e=(ma,Ta,La)=>{Le||(Le=!0,clearTimeout(De),A.disabled=!1,A.textContent="Comprobar la clave",qe=ma,bt(Ta,La),ma&&
Q(t),pa(),D(ma))},Ye;try{Ye=new WebSocket(Pa(),"webcast")}catch{$e(!1,"No se pudo llegar a la emisora.","mal");return}De=setTimeout(()=>{try{Ye.close()}catch{}$e(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),
Ye.onopen=()=>{ie=!0,Ye.send(Ra(t,128)),setTimeout(()=>{Ye.readyState===1&&($e(!0,"Clave correcta. No salió nada al aire.","bien"),Ye.close(1e3))},jr)},Ye.onclose=ma=>{let Ta=ot(ma,ie);$e(!1,Ta.t,"mal")}})}function Q(t){
if(T.usuario=t.u,C(),qe=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:t.u,password:t.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}
async function we(){if(m==="graba")return fa.terminar();if(m==="lista"&&fa.para()==="grabar")return fa.empezar();if(m!=="lista")return _e();if(Ia(""),!window.MediaRecorder||!MediaRecorder.isTypeSupported(Tt))return Ia(/iPhone|iPad/.
test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(ae(),!u("titulo").value.trim())return Ia(
"Ponle nombre a tu programa.","titulo");if(!h())return Ia("Falta tu clave de locutor.",u("usuario").value.trim()?"clave":"usuario");Za.sostener();let t=A=>(Za.soltar(),Ia(A));if(!te){if(!await G())return t("Primero hay q\
ue abrir el micrófono.");ha.abierto()}if(Ue&&Ue.pause(),Re&&Re.live&&Re.live.is_live&&(await ft(),Re&&Re.live&&Re.live.is_live))return t("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar\
.");Ga(L),q||y?ea():Ce()}function Oe(){Ga(!1),L&&te&&(i(),ha.cerrado())}function Ce(t=ea,A="Salir así"){let D=0,ie=Le=>()=>{clearInterval(D),Va(),Le()};it("Di unas palabras","<p>Todavía no entra tu voz por el micrófono.\
 En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",ie(()=>Ia("Elige otro micrófono y habla para probarlo.","cual"))],[A,ie(t)]]),D=setInterval(()=>{u("hoja").hidden?
clearInterval(D):q&&ie(t)()},150)}let Be=0;function ea(){let t=y?5:3;m="conectando",na.cerrar(),Oa("mic"),pa(),window.scrollTo(0,0);let A=()=>it("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${t+1}</p><p>${y?"<\
b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(y?[["Abrir mi micrófono",()=>{L=!1,Ga(!1),A()}]]:[]).concat([["To\
davía no",()=>{clearTimeout(Be),Za.soltar(),m="lista",Oe(),Va(),pa()}]]));A();let D=()=>{let ie=u("cuenta");if(ie&&(ie.textContent=t),t-- >0){Be=setTimeout(D,1e3);return}jt=u("mic"),Va(),Pe=h(),v=0,M=0,Z=0,Ee=0,ce=!1,ia()};
D()}function ia(){clearTimeout(le),le=0;let t=Number(T.kbps)||128,A={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};X=A,pa();try{A.ws=new WebSocket(Pa(),"webcast")}catch{return xa(A,null)}let D=setTimeout(()=>{if(!A.abierto){
try{A.ws.close()}catch{}xa(A,null)}},12e3);A.ws.onopen=()=>{if(clearTimeout(D),A.abierto=!0,X!==A){A.ws.close(1e3);return}A.ws.send(Ra(Pe,t)),A.rec=new MediaRecorder(Me.stream,{mimeType:Tt,audioBitsPerSecond:t*1e3}),A.rec.
ondataavailable=ie=>{ie.data.size&&A.ws.readyState===1&&A.ws.send(ie.data)},A.rec.start(1e3),setTimeout(()=>{X===A&&A.ws.readyState===1&&wa(A)},jr)},A.ws.onclose=ie=>{clearTimeout(D),xa(A,ie)}}function wa(t){t.seguro=!0;
let A=m==="volviendo";if(m="aire",Z=0,v||(v=Date.now()),Q(Pe),bt(""),dt(),!A){Pr(),Mt(),T.emisiones=[{en:Date.now(),t:T.titulo,h:T.habla}].concat(T.emisiones||[]).slice(0,80),C();try{history.pushState({afCabina:1},"")}catch{}}
tn(),na.alDia(),pa(),setTimeout(ft,4e3),ta.son.alistarFondo()}function xa(t,A){if(t.fin)return;if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}if(X!==t||(X=null,W))return;let D=ot(A,t.abierto);if(!v||
D.clave){Xe(!!v?D.t:""),D.clave&&(qe=!1,bt(D.t,"mal")),Ia(D.t,D.clave?"clave":"");return}if(Y&&(Y.cayo=!0),m="volviendo",ce=!1,Z||(Z=Date.now(),M=0),Date.now()-Z>_i&&!Y){Xe("Se perdió la conexión y no se pudo volver.");
return}le=setTimeout(ia,Cr[Math.min(M++,Cr.length-1)]),pa()}window.addEventListener("online",()=>{m==="volviendo"&&!X&&!W&&(clearTimeout(le),ia())});function Ma(){clearTimeout(le),le=0;let t=X;if(X=null,W=!0,Z=0,m="volvi\
endo",ce=!1,t){if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}try{t.ws.close(1e3)}catch{}}pa()}function xe(){W=!1,M=0,Ga(!0),ia()}function _e(){if(m==="conectando"){Xe("");return}it("¿Terminar la tra\
nsmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Va],["Sí, terminar",()=>{Va(),R(K,0,.25),setTimeout(()=>{Xe("fin"),R(K,1)},900)},"fuerte"]])}function Xe(t){mt.porque(t==="fin"?"":t),ua.
privado()&&ua.secreto(!1),clearTimeout(le),clearTimeout(Be),le=0;let A=v?(Date.now()-v)/1e3:0,D=X;if(X=null,Pe=null,A&&T.emisiones&&T.emisiones[0]&&(T.emisiones[0].fin=Date.now(),C()),D){if(D.fin=!0,D.rec&&D.rec.state!==
"inactive")try{D.rec.stop()}catch{}try{D.ws.close(1e3)}catch{}}W=!1,Za.soltar(),m="lista",v=0,A&&(L=!1),Oe(),A&&(na.callar(),ta.acabo()),Ne&&(Ne.release().catch(()=>{}),Ne=null);let ie=Rr();try{history.state&&history.state.
afCabina&&history.back()}catch{}pa(),ft(),A&&ie.then(Le=>{ye=Le,it(t==="fin"?"Programa terminado":"Se cortó el programa",`<p>${t==="fin"?"Gracias por servir. La radio ya sigue con su programación.":t}${A>15?" Lo que sa\
lió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${xr(A)}</dd>${Ee?`<dt>Máximo de oyentes</dt><dd>${Ee}</dd>`:""}${Le?`<dt>Tu copia</dt><dd>${Ii(Le.peso)}</dd>`:""}</dl>`,(Le?
[["Descargar la copia",()=>{let De=document.createElement("a");De.href=Le.url,De.download=Le.nombre,document.body.appendChild(De),De.click(),De.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{Va(),pt.abrir()}],
["Listo",Va,"fuerte"]]))})}let Ea=null,St="",_a=0,At=t=>{St=t.title+"|"+t.artist,_a=0,X&&X.ws&&X.ws.readyState===1&&X.ws.send(JSON.stringify({type:"metadata",data:t}))};function dt(){let t=u("titulo").value.trim(),A=u("h\
abla").value.trim();T.titulo=t,T.habla=A,C(),Ea={title:t||"En vivo",artist:A||e.station},At(Ea)}function rt(){if(m!=="aire"||!Ea)return;let t=T.anuncia!==!1&&y&&na.cancion(),A=t?{title:t.t,artist:t.f?e.station:t.a||e.station}:
Ea;A.title+"|"+A.artist===St?_a=0:_a?Date.now()-_a>1400&&At(A):_a=Date.now()}function Mt(){let t=u("titulo").value.trim(),A=u("habla").value.trim();t&&(T.recientes=[{t,h:A}].concat((T.recientes||[]).filter(D=>D.t!==t)).slice(
0,5),C(),Vt())}function Vt(){let t=u("recientes"),A=(T.recientes||[]).filter(D=>D.t!==u("titulo").value.trim());t.textContent="",t.hidden=!A.length||m!=="lista",A.forEach(D=>{let ie=document.createElement("button");ie.type=
"button",ie.textContent=D.t,ie.onclick=()=>{u("titulo").value=D.t,u("habla").value=D.h||"",T.titulo=D.t,T.habla=D.h||"",C(),Vt()},t.appendChild(ie)})}let Bt=null;function Pr(){if(T.copia)try{let t=new MediaRecorder(Me.stream,
{mimeType:Tt,audioBitsPerSecond:128e3}),A=[];t.ondataavailable=D=>{D.data.size&&A.push(D.data)},t.start(5e3),Bt={r:t,partes:A,t:u("titulo").value.trim(),d:new Date}}catch{Bt=null}}function Rr(){let t=Bt;return Bt=null,t?
(ye&&(URL.revokeObjectURL(ye.url),ye=null),new Promise(A=>{let D=()=>{let ie=new Blob(t.partes,{type:"audio/webm"}),Le=t.d,De=$e=>String($e).padStart(2,"0");A(ie.size?{url:URL.createObjectURL(ie),peso:ie.size,nombre:(t.t||
"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+Le.getFullYear()+"-"+De(Le.getMonth()+1)+"-"+De(Le.getDate())+" "+De(Le.getHours())+"."+De(Le.getMinutes())+".webm"}:null)};if(t.r.state==="inactive")D();else{t.r.onstop=
D;try{t.r.stop()}catch{D()}}})):Promise.resolve(null)}let Gn=0,Qn=0;function ft(){return clearTimeout(Gn),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(t=>t.ok?t.json():Promise.reject()).then(t=>{Re=t,Qn=
Date.now();let A=t.listeners&&t.listeners.current||0,D=!!(t.live&&t.live.is_live);m==="aire"&&(Ee=Math.max(Ee,A),D&&(ce=!0)),u("oyentes").innerHTML=Ze.gente+" "+A+(A===1?" oyente":" oyentes"),u("oyentes").hidden=!1,Ut()}).
catch(()=>{Re=null,Ut()}).then(()=>{Gn=setTimeout(ft,m==="aire"&&!ce?4e3:12e3)})}function Ut(){let t=Re&&Re.now_playing&&Re.now_playing.song,A=u("suena");if(m==="graba")A.textContent="La radio sigue con lo suyo: esto no \
sale al aire.";else if(m==="aire")A.textContent=ce?l?"Estás en toda la radio. Si sales de aquí, tu música sigue.":"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(m===
"volviendo")A.textContent=W?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(m==="conectando")A.textContent="Entrando a la emisora…";else if(!Re)A.textContent=
navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(Re.live&&Re.live.is_live)A.textContent="Ahora mismo hay alguien al aire: "+(S(t&&t.title)||"programa en v\
ivo");else{let D=Math.round((Re.now_playing&&Re.now_playing.remaining||0)-(Date.now()-Qn)/1e3);ga(A,"En la radio suena "+(S(t&&t.title)||"la programación")+(D>0?" · le quedan "+Math.floor(D/60)+":"+String(D%60).padStart(
2,"0"):""))}}async function tn(){try{navigator.wakeLock&&m!=="lista"&&!Ne&&(Ne=await navigator.wakeLock.request("screen"),Ne.addEventListener("release",()=>{Ne=null}))}catch{}}document.addEventListener("visibilitychange",
()=>{if(m==="graba"&&fa[document.hidden?"sale":"vuelve"](),document.hidden){(m==="aire"||m==="volviendo")&&be&&(Y={en:Date.now(),reloj:be.currentTime,cayo:!1},Za.sale());return}let t=Y;Y=null,tn(),be&&be.state!=="running"&&
be.resume().catch(()=>{}),m==="lista"?ft():t&&Or(t)});let _r=t=>t<60?Math.round(t)+" segundos":Math.floor(t/60)+" min "+Math.round(t%60)+" s";function Or(t){let A=(Date.now()-t.en)/1e3,D=Za.vuelve()||{canciones:[],nada:0},
ie=A-(be.currentTime-t.reloj),Le=D.canciones,De="la radio siguió con su programación.";if(te&&!y&&setTimeout(()=>{m!=="lista"&&te&&!document.hidden&&Date.now()-Ae>1200&&G(!0)},1300),D.cedida){Ct("Volviste al aire"+(ta.
son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+De+" Abre tu micrófono para hablar.",!0);return}if(t.cayo){Ct((m==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un \
momento y "+De,!0);return}if(ie>7){Ct("Sigues al aire. Tu teléfono detuvo la Cabina "+_r(ie)+" y en ese rato "+De,!0);return}A<3||!l&&!Le.length&&!D.fondo&&!t.cerro||Ct("Sigues al aire. "+(Le.length?"Mientras no estabas\
 siguió tu música: «"+Le[Le.length-1]+"».":D.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":"Nada se cortó.")+(y?" Tu micrófono está cerrado.":""),!0)}window.addEventListener("beforeunload",
t=>{(m==="aire"||m==="volviendo"||m==="graba"||fa.subiendo()||ua.dentro().length)&&(t.preventDefault(),t.returnValue="")}),window.addEventListener("popstate",()=>{if(!(na.atras()||Wn.atras())&&(m==="aire"||m==="volviendo")){
try{history.pushState({afCabina:1},"")}catch{}_e()}});let Wn=Ho(),nn=t=>document.documentElement.classList.toggle("cb-tapado",t||!u("hoja").hidden||na.abierta()||fa.abierta()||pt.abierta()||ua.abierta()),on=(t,A)=>mt.anota(
t,A),na=So({anota:on,$:u,I:Ze,CFG:e,O:T,recordar:C,motor:ae,limpiarTitulo:S,movil:l,tapar:nn,ver:t=>Oa(t),alAire:()=>m!=="lista",hablaLuego:()=>H&&fn(),sinFonos:()=>m!=="lista"&&!!te&&!y&&!ha.oye(),sinMusica:()=>Ur(),empieza:()=>ta.
son.pararFondo()}),rn=t=>{try{navigator.vibrate&&navigator.vibrate(t)}catch{}},ha=_o({$:u,O:T,recordar:C,motor:ae,suave:R,hoja:it,cerrarHoja:Va,abrirMic:G,avisar:t=>B(t,!0),pintar:()=>pa(),yo:()=>({fase:m,mudo:y,flujo:te,
crudo:I,senal:Ae,mics:f,ocupado:!!ra||s||Te})}),ta=Do({anota:on,$:u,O:T,recordar:C,motor:ae,movil:l,mesa:()=>na,pintar:()=>pa(),yo:()=>({aire:m!=="lista",graba:m==="graba",abierto:!!te,oye:ha.oye()})}),Za=Oo({movil:l,foto:e.
logo,mirar:()=>{Ca(Date.now()),Ve=ua.medir()},mesa:()=>na,son:()=>ta.son,sinPrueba:()=>ta.dejarPrueba(),ceder:Ma,retomar:xe,yo:()=>({aire:m==="aire"||m==="volviendo",mudo:y,voz:!!te&&!y&&be.state==="running"&&Date.now()-
Ae<(document.hidden?400:700)||ua.acompanan(),suena:!!na.cancion()||!!na.separador()||ta.son.suenan()>0,cancion:na.cancion()})}),Jn=window.AF_WEB||e.webOrigin,Ka=Uo({$:u,web:Jn,ver:t=>Oa(t),seVe:t=>(window.innerWidth<900||
un()?p.dataset.vista:t==="guion"?p.dataset.centro:p.dataset.derecha)===t,sinLeer:Ir,pantalla:t=>{p.dataset.pantalla=String(t),Ht()},trae:()=>Promise.reject({motivo:"no"}),yo:()=>{let t=na.cancion(),A=na.queda();return{alAire:m===
"aire"||m==="volviendo",desde:v||null,microfono:te?y?"cerrado":"abierto":"apagado",cancion:t?t.t:null,quedan:t&&A?Math.round(A):null}}});function Ir(t){sn=t,p.querySelectorAll(".cb-cuantos").forEach(A=>{A.hidden=!t,ga(A,
t>99?"99+":String(t))}),u("ver-mens").setAttribute("aria-label",t?"Mensajes, "+t+" sin leer":"Mensajes"),Kn()}let sn=0,ln={$:u,I:Ze,CFG:e,O:T,recordar:C,motor:ae,movil:l,limpiarTitulo:S,hoja:it,cerrarHoja:Va,tapar:nn,atras:Wn,
faltar:t=>Ia(t),contarle:(t,A)=>Ct(t,!!A),pintar:()=>pa(),mesa:()=>na,efectos:()=>ta,audifonos:ha,casa:()=>V},pt=mo(Object.assign({grabadora:()=>fa,zona:()=>Re&&Re.station&&Re.station.timezone||"America/Chicago",aire:()=>m!==
"lista"&&m!=="graba",grabar:()=>{Oa("mic"),fa.elegir("grabar"),window.scrollTo(0,0)}},ln)),Xn=!1,fa=tr(Object.assign({pronto:t=>{Xn=t,ua.cambio()},guardada:t=>mt.guardada(t),programas:()=>pt,abrirMic:t=>G(t),voz:t=>Ga(t),
habla:()=>{L=!1},despierta:()=>tn(),esperarVoz:t=>Ce(t,"Grabar así"),nodo:()=>he,chorro:()=>Me.stream,yo:()=>({aire:m==="aire"||m==="volviendo",mudo:y,callado:L,flujo:te,oida:q,conSenal:Ae}),fase:t=>{t==="lista"&&ua.privado()&&
ua.secreto(!1),m=t,Ke=0,t==="graba"&&Oa("mic"),ua.cambio()},suelta:()=>{L=!1,Oe(),Ne&&(Ne.release().catch(()=>{}),Ne=null)}},ln)),ua=Sr(Object.assign({cb:p,web:Jn,correo:(...t)=>Ka.correo(...t),nodos:()=>je,anota:on,hizo:(...t)=>mt.
hizo(...t),silenciar:t=>Ga(t),aMensajes:()=>Oa("mensajes"),yo:()=>({fase:m,mudo:y,flujo:te,pausa:m==="graba"&&fa.enPausa(),pronto:m==="conectando"?"aire":Xn?"graba":"",titulo:T.titulo||"",habla:(T.habla||"").trim(),nivel:ee,
hace:m==="graba"?Math.round(fa.dura()*1e3):v?Date.now()-v:null}),ecoDe:()=>{if(!te||s||!x())return;te.getAudioTracks()[0].getSettings().echoCancellation===!1&&G(!0)},timbre:()=>{rn([90,60,90]),!(!be||be.state!=="running"||
m!=="lista"&&!ha.oye())&&[[784,0],[1047,.16]].forEach(([t,A])=>{let D=be.createOscillator(),ie=be.createGain(),Le=be.currentTime+A;D.frequency.value=t,ie.gain.setValueAtTime(0,Le),ie.gain.linearRampToValueAtTime(.16,Le+.015),
ie.gain.exponentialRampToValueAtTime(.001,Le+.5),D.connect(ie),ie.connect(V),D.start(Le),D.stop(Le+.55)})},hablan:t=>u("inv-on").toggleAttribute("data-habla",t.length>0)},ln)),mt=kr({movil:l,correo:(...t)=>Ka.correo(...t),
empieza:()=>ua.empieza(),cuentas:()=>ua.cuentas(),mira:()=>({fase:m,desde:v,cedida:W,flujo:!!te,mudo:y,pausa:m==="graba"&&fa.enPausa(),fuera:!!Y,cancion:na.cancion(),fondo:ta.son.fondo(),efecto:ta.activa()==="natural"?"":
ta.nombre(),titulo:Ea&&m!=="graba"?Ea.title:T.titulo,habla:T.habla,habla1:!!te&&!y&&Date.now()-Fe<900,suena:!!na.cancion()||!!ta.son.fondo(),ellos:Ve,oyentes:Re&&Re.listeners?Re.listeners.current||0:null})}),ga=(t,A)=>{t.
textContent!==A&&(t.textContent=A)};function ya(t,A){let D=u("dice");ga(D,t),D.dataset.tono=A||""}function bt(t,A){let D=u("entrada-dice");D.hidden=!t,ga(D,t),D.dataset.tono=A||""}let Nr={mic:"mic",cual:"mic",titulo:"pro\
grama",clave:"programa",usuario:"programa"},Yn={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},cn="efectos";function Oa(t){t==="sonidos"?t=cn:Yn[t]==="sonidos"&&(cn=t);let A=Yn[t]||t;t==="guion"||t===
"musica"?kt("centro",t):(t==="mensajes"||A==="sonidos")&&kt("derecha",t==="mensajes"?t:"sonidos"),p.dataset.vista!==t&&(p.dataset.vista=t,p.querySelectorAll("[data-ver]").forEach(D=>{D.dataset.ver===A?D.setAttribute("ari\
a-current","page"):D.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),p.querySelectorAll(".cb-lados button").forEach(D=>D.setAttribute("aria-pressed",String(D.dataset.lado===cn))),p.querySelectorAll(
"[data-espacio]").forEach(D=>{D.dataset.espacio===(un()?t:"mic")?D.setAttribute("aria-current","page"):D.removeAttribute("aria-current")}),t==="separadores"&&na.precargar(),t==="efectos"&&(ae(),ta.son.preparar()),dn()}function kt(t,A){
p.dataset[t]=A,p.querySelectorAll("[data-"+t+"]").forEach(D=>{D!==p&&D.setAttribute("aria-pressed",String(D.dataset[t]===A))}),dn()}function un(){return p.dataset.vista==="radio"||p.dataset.vista==="reportes"}let dn=()=>{
Ka.mostrar(window.innerWidth<900||un()?[p.dataset.vista]:[p.dataset.centro,p.dataset.derecha]),Ht()};function Ht(){let t=window.visualViewport,A=window.innerHeight,D=window.innerWidth<900&&!!t&&t.scale<1.1&&A-t.height>130&&
["guion","mensajes","reportes"].includes(p.dataset.vista);p.dataset.teclado=String(D);let ie=D?t.offsetTop:p.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,Le=D?A-t.offsetTop-t.height:A-p.querySelector(
".cb-mando").parentNode.getBoundingClientRect().top;p.style.setProperty("--arriba",Math.round(p.dataset.pantalla==="true"&&!D?0:ie)+"px"),p.style.setProperty("--abajo",Math.round(Math.max(0,Le))+"px")}function Ia(t,A){let D=u(
"falta");if(D.hidden=!t,D.dataset.bien="false",ga(D,t),A){Oa(Nr[A]);let ie=u(A);ie.scrollIntoView({block:"center",behavior:Na?"auto":"smooth"}),setTimeout(()=>ie.focus({preventScroll:!0}),Na?0:350)}}let Zn=0;function Ct(t,A){
Ia(t),u("falta").dataset.bien=String(A),clearTimeout(Zn),Zn=setTimeout(()=>{u("falta").textContent===t&&Ia("")},A?8e3:25e3)}let jt=null;function it(t,A,D){u("hoja").hidden&&(jt=document.activeElement),u("hoja-t").textContent=
t,u("hoja-c").innerHTML=A;let ie=u("hoja-b");ie.textContent="",(D||[["Entendido",Va,"fuerte"]]).forEach(([Le,De,$e])=>{let Ye=document.createElement("button");Ye.type="button",Ye.textContent=Le,Ye.className=$e==="fuerte"?
"cb-fuerte":"cb-suave",Ye.onclick=De,ie.appendChild(Ye)}),u("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),ie.lastChild.focus({preventScroll:!0})}function Va(){u("hoja").hidden=!0,nn(!1),jt&&jt.focus&&
jt.focus({preventScroll:!0})}function pa(){let t=m==="aire",A=t||m==="volviendo",D=m==="graba",ie=D&&fa.enPausa(),Le=fa.para()==="grabar";p.dataset.fase=m,p.dataset.pausa=String(ie),u("para").hidden=m!=="lista",p.dataset.
mic=te?y?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",A),ga(u("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:ie?"En pausa":"Graband\
o"}[m]),u("reloj").hidden=!A&&!D;let De=u("mic");De.querySelector(".cb-i").innerHTML=(te?y:L)?Ze.micno:Ze.mic;let $e=s?"Abriendo…":te?A||D?y?"Hablar":"Silenciar":"Cerrar":L||D?"Abrir micrófono":"Probar micrófono";ga(
De.querySelector("b"),$e),u("prueba").hidden=!te||m!=="lista"||Le,u("listos").hidden=m!=="lista"||Le,ga(u("m-donde"),A?"Sale al aire":D?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),u("m-donde").classList.toggle(
"cb-sale",A||D),ra||va(Ue?"Parar la prueba":"Grabar 6 segundos y oírme");let Ye=u("aire");Ye.classList.toggle("cb-fin",m!=="lista"),ga(Ye.querySelector("b"),m==="lista"?Le?"Empezar a grabar":"Salir al aire":m==="conecta\
ndo"?"Cancelar":"Terminar"),ga(Ye.querySelector("small"),m==="lista"?Le?"No sale al aire":"Te escucharán en toda la radio":m==="conectando"?"Todavía no te oyen":D?"Para oírla y guardarla":"La radio sigue con su progra\
mación"),u("cambiar").hidden=!t,u("p-entrada").hidden=A,u("entrada-bien").hidden=!qe,["kbps","copia"].forEach(La=>{u(La).disabled=A}),p.querySelectorAll("[data-modo]").forEach(La=>La.setAttribute("aria-pressed",String(La.
dataset.modo===T.modo))),Vt(),Ut(),ha.pintar(),ta.pintar(),xt(),Kn();let ma=u("titulo").value.trim(),Ta=u("habla").value.trim();ga(u("a-prog"),ma?[ma,Ta].filter(Boolean).join(" · "):"Nombre, quién habla y tu clave"),Ka.
estado()}let Kn=()=>{let t=ua.esperan(),A=(t.length?t[0].nombre+" quiere entrar · ":"")+(sn?"("+sn+") ":"")+(m==="aire"||m==="volviendo"?"● AL AIRE · Cabina":m==="graba"?"● Grabando · Cabina":"Cabina · Avivando el\
 Fuego Radio");document.title!==A&&(document.title=A)};function xt(){let t=Br(),A=t!=null&&t<=10;if(A){if(se||(se=Date.now(),rn([60,80,60])),t<=3.6&&Hr(t),de&&Date.now()>=de){eo();return}}else se&&(se=0,ao());p.querySelectorAll(
"[data-abre]").forEach(ka=>{ka.hidden=!A,A&&ga(ka.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(t)))});let D=m==="graba",ie=m==="aire"||m==="volviendo"||D,Le=na.queda(),De=y&&(Le>0||!!na.cancion());p.querySelectorAll(
"[data-llave]").forEach(ka=>{ka.hidden=!ie;let st=String(y);ka.dataset.cerrado!==st&&(ka.dataset.cerrado=st,ka.firstChild.innerHTML=y?Ze.micno:Ze.mic);let to=ua.privado();ga(ka.querySelector("b"),to?"Hablan en privado":y?
"Micrófono cerrado":D?"Tu voz se graba":"Te oyen"),ga(ka.querySelector("small"),to?"Toca para volver al programa":y?"Toca para hablar":"Toca para silenciar tu voz")});let $e=u("alfin"),Ye=u("voz-on"),ma=ta.activa();if(Ye.
hidden=ma==="natural"||ma==="locutor",$e.hidden=!ie||!y||A||!(De||H),$e.setAttribute("aria-pressed",String(H)),ga($e,(H?"Hablas al terminar":"Hablar al terminar")+(Ye.hidden?" la canción":"")+(H&&Le?" · "+Math.floor(Le/
60)+":"+String(Math.floor(Le%60)).padStart(2,"0"):"")),!Ye.hidden){let ka=ta.nombre(),st=/^voz/i.test(ka)?ka:"Voz: "+ka;Ye.dataset.t!==st&&(Ye.dataset.t=st,Ye.innerHTML=st+Ze.quitar,Ye.setAttribute("aria-label",st+". Qui\
tar el efecto"))}let Ta=u("son-on"),La=ta.son.fondo();if(Ta.hidden=!La&&!ta.son.largo(),!Ta.hidden){let ka=La?"Fondo: "+La.n:"Parar sonidos";Ta.dataset.t!==ka&&(Ta.dataset.t=ka,Ta.innerHTML=ka+Ze.quitar,Ta.setAttribute("\
aria-label",La?ka+". Quitar":ka))}let Qa=u("inv-on"),et=ua.dentro();Qa.hidden=!et.length||p.dataset.vista==="mic"||window.innerWidth>=900,Qa.hidden||(ga(Qa.firstChild,Array.from(et[0].nombre)[0].toUpperCase()),ga(Qa.lastChild,
et.length>1?et[0].nombre+" y "+(et.length-1)+" más":et[0].nombre));let Fr=+!u("llega").hidden+ +!u("secreto").hidden;u("chips").hidden=$e.hidden&&Ye.hidden&&Ta.hidden&&Qa.hidden,p.dataset.extra=Fr?"3":String(Math.min(2,
(A?2:+!u("chips").hidden)+ +!u("mini").hidden))}setInterval(()=>{mt.tic(),xt(),Ka.estado();let t=new Date;if(ga(u("hora"),(t.getHours()%12||12)+":"+String(t.getMinutes()).padStart(2,"0")+(t.getHours()<12?" a. m.":" p. m.")),
rt(),m==="lista"&&(Ut(),Vr()),v||m==="graba"){let ie=xr(v?(Date.now()-v)/1e3:fa.dura());ga(u("reloj"),ie),ga(u("vivito"),ie),v||fa.pintar()}let A=u("senal"),D=X&&X.ws?X.ws.bufferedAmount:0;if(A.hidden=m!=="aire",m==="air\
e"){let ie=D>T.kbps*125*4;ga(A,ie?"Internet lento: puede cortarse":"Conexión buena"),A.dataset.tono=ie?"mal":"bien"}},500);function Vr(){let t=!!u("clave").value;try{t=t||u("clave").matches(":-webkit-autofill")}catch{}let A={
mic:!!te&&q||L,titulo:!!u("titulo").value.trim(),clave:qe||t&&!!u("usuario").value.trim()};p.querySelectorAll("[data-ir]").forEach(D=>{let ie=String(A[D.dataset.ir]);D.dataset.si!==ie&&(D.dataset.si=ie,D.setAttribute("ar\
ia-label",D.textContent+(A[D.dataset.ir]?": listo":": falta")))})}function Ga(t){!t&&ua.privado()&&(ua.secreto(!1),!y)||(H=!1,de=se=0,ao(),y=t,be&&R(aa,t?0:1,.012),Ke=0,na.alDia(),pa())}let fn=()=>!document.hidden||ha.oye(),
Br=()=>{if(!H||!y||!fn())return null;if(de)return Math.max(0,(de-Date.now())/1e3);let t=na.queda();return t>0?t:null};function eo(){Ga(!1),B(m==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono es\
tá abierto: ya te oyen.",!0),rn([220])}function Ur(){if(H){if(!fn()){H=!1,Y&&(Y.cerro=!0),xt();return}se&&Date.now()-se>3500?eo():(de=Date.now()+5e3,se=se||Date.now(),xt())}}function ao(){if(re){try{re.disconnect()}catch{}
re=null}}function Hr(t){re||!V||!ha.oye()||(re=be.createGain(),re.gain.value=.14,re.connect(V),[3,2,1].forEach(A=>{let D=be.currentTime+t-A;if(D<be.currentTime)return;let ie=be.createOscillator(),Le=be.createGain();ie.frequency.
value=A>1?880:1320,Le.gain.setValueAtTime(0,D),Le.gain.linearRampToValueAtTime(1,D+.01),Le.gain.exponentialRampToValueAtTime(.001,D+.16),ie.connect(Le),Le.connect(re),ie.start(D),ie.stop(D+.18)}))}p.querySelectorAll("[da\
ta-abre-ya]").forEach(t=>{t.onclick=()=>Ga(!1)}),p.querySelectorAll("[data-abre-no]").forEach(t=>{t.onclick=()=>{Ga(!0),B("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let pn=()=>{te?Ga(!y):u("mic").click()};
if(p.querySelectorAll("[data-llave]").forEach(t=>{t.onclick=pn}),u("inv-on").onclick=()=>Oa("mic"),p.querySelectorAll("[data-espacio]").forEach(t=>{t.onclick=()=>Oa(t.dataset.espacio)}),u("alfin").onclick=()=>{H=!H,na.alDia(),
xt()},u("voz-on").onclick=()=>ta.quitar(),u("son-on").onclick=()=>{ta.son.largo()&&!ta.son.fondo()?ta.son.pararTodo():ta.son.pararFondo()},u("e-probar").onclick=()=>$a(),u("mic").onclick=async()=>{if(!te){await G()&&(L=!1,
m==="graba"&&Ga(!1),pa(),ya("Habla para probar: el fuego se mueve con tu voz.","bien"),ha.abierto());return}if(m==="lista"){i(),ha.cerrado(),L=!0,ya("Micrófono cerrado: si sales así, no te oyen."),pa();return}pn()},u("\
aire").onclick=we,u("grabarme").onclick=$a,u("entrada").addEventListener("submit",t=>{t.preventDefault(),P()}),u("ver").onclick=t=>{let A=u("clave"),D=A.type==="password";A.type=D?"text":"password",t.currentTarget.setAttribute(
"aria-pressed",String(D)),t.currentTarget.setAttribute("aria-label",D?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(t=>u(t).addEventListener("input",()=>{qe=!1,u("entrada-bien").hidden=!0,bt(t==="us\
uario"&&/@/.test(u("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),Ia("")})),u("titulo").addEventListener("input",()=>{T.titulo=u("titulo").value,C(),Ia(""),Vt()}),u("habla").addEventListener(
"input",()=>{T.habla=u("habla").value,C()}),u("cambiar").onclick=()=>{dt(),Mt(),T.emisiones&&T.emisiones[0]&&(Object.assign(T.emisiones[0],{t:T.titulo,h:T.habla}),C());let t=u("cambiar");t.textContent="Cambiado",setTimeout(
()=>{t.textContent="Cambiar lo que ven los oyentes"},1800)},u("cual").onchange=t=>{w=t.target.value,We=0,Je=o.has(t.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),
te&&G()},p.querySelectorAll("[data-modo]").forEach(t=>{t.onclick=()=>{T.modo=t.dataset.modo,C(),d(),pa(),te&&G()}}),u("vol").oninput=t=>{T.vol=Number(t.target.value),C(),be&&R(ke,T.vol/100)},u("kbps").onchange=t=>{T.kbps=
Number(t.target.value),C()},u("copia").onchange=t=>{T.copia=t.target.checked,C()},u("anuncia").onchange=t=>{T.anuncia=t.target.checked,C()},p.querySelectorAll("[data-ver]").forEach(t=>{t.onclick=()=>Oa(t.dataset.ver)}),p.
querySelectorAll(".cb-lados button").forEach(t=>{t.onclick=()=>Oa(t.dataset.lado)}),["centro","derecha"].forEach(t=>p.querySelectorAll(".cb-pest [data-"+t+"]").forEach(A=>{A.onclick=()=>kt(t,A.dataset[t])})),p.querySelector(
".cb-alto a").addEventListener("click",t=>{window.innerWidth<900&&["programa","radio","reportes"].includes(p.dataset.vista)&&(t.preventDefault(),Oa("mic"))}),window.ResizeObserver){let t=new ResizeObserver(Ht);t.observe(
p.querySelector(".cb-barra")),t.observe(p.querySelector(".cb-alto"))}window.addEventListener("resize",dn),window.visualViewport&&["resize","scroll"].forEach(t=>window.visualViewport.addEventListener(t,Ht)),p.querySelectorAll(
"[data-ir]").forEach(t=>{t.onclick=()=>{t.dataset.ir==="mic"?(Oa("mic"),te||u("mic").click()):Ia("",t.dataset.ir)}}),p.addEventListener("click",t=>{let A=t.target.closest("[data-hoja]");if(A){let[D,ie]=Vi(e)[A.dataset.hoja];
it(D,ie)}else t.target.id==="cb-hoja"&&m!=="conectando"&&Va()}),document.addEventListener("keydown",t=>{if(t.key==="Escape"&&!u("hoja").hidden&&m!=="conectando"){Va();return}if(u("hoja").hidden&&(fa.tecla(t)||pt.tecla(t)||
ua.tecla(t))||fa.abierta()||pt.abierta()||ua.abierta())return;let A=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!=="range",D=!t.ctrlKey&&!t.metaKey&&!t.altKey&&!A&&u("hoj\
a").hidden;if((t.key==="m"||t.key==="M")&&D&&!t.repeat&&te&&m!=="lista"){pn();return}if((t.key==="p"||t.key==="P")&&D&&!t.repeat&&m==="graba"){fa.alternar();return}if((t.key==="e"||t.key==="E")&&D&&te){ta.tecla(!0);return}
if(t.shiftKey&&D&&!t.repeat&&!na.abierta()&&/^Digit[1-9]$/.test(t.code)){t.preventDefault(),ta.son.favorito(Number(t.code.slice(5))-1);return}!t.ctrlKey&&!t.metaKey&&!t.altKey&&u("hoja").hidden&&(na.abierta()||!A)&&na.tecla(
t)||na.abierta()||(t.key==="o"||t.key==="O")&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&u("hoja").hidden&&ha.alternar()}),document.addEventListener("keyup",t=>{
(t.key==="e"||t.key==="E")&&ta.tecla(!1)}),window.addEventListener("blur",()=>ta.tecla(!1)),J(),u("titulo").value=T.titulo||"",u("habla").value=T.habla||"",u("vol").value=T.vol,u("kbps").value=String(T.kbps),u("copia").checked=
T.copia!==!1,u("anuncia").checked=T.anuncia!==!1,T.usuario&&(u("usuario").value=T.usuario,u("usuario").autocomplete="username",u("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==
e.officialHost&&/sslip\.io$/.test(location.hostname)&&ya("Estás en la dirección antigua. Mejor abre la cabina en "+e.officialHost+".","ojo"),kt("centro","musica"),kt("derecha","sonidos"),pa(),ft(),setTimeout(()=>{Ka.abrir(
"mensajes"),ua.mira()},1200),window.__afCabina={fase:()=>m,mudo:()=>y,confirmada:()=>ce,nivel:()=>me,sale:()=>Aa,mesa:()=>na._(),efectos:()=>ta._(),parar:()=>ta.son.pararTodo(.1),audifonos:()=>ha._(),ausencia:()=>Za._(),
marcos:()=>Ka._(),grabadora:()=>fa._(),programas:()=>pt._(),invitados:()=>ua._(),diario:()=>mt._(),opciones:()=>Object.assign({},T)}}var Fn="af:escribenos",$n="af:escribenos:mas";var qr=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],Bi="Escribe tu respuesta",Ui={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},zr='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',Hi='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',Fi='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',$i='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',Gi=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${$i}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${qr.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${zr}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${Fi}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function Dr(e){let a=document.documentElement,r={},S=$=>{try{return localStorage.getItem($)||r[$]||""}catch{return r[$]||""}},l=($,fe)=>{r[$]=fe;try{fe?localStorage.setItem($,fe):localStorage.removeItem($)}catch{}},
j=S(Fn),E={};try{E=JSON.parse(S($n)||"{}")||{}}catch{}let c=$=>{Object.assign(E,$),l($n,JSON.stringify(E))},p=null,u=!1,T="saludo",C={},m=new Map,W=0,L=new Set,H=0,de=!1,se=!1,re=600,V=!0,Y={},y=!1,v=null,M=$=>p.querySelector(
$),Z=()=>window.innerWidth<760;function le($,fe,ne){let te=new AbortController,ge=setTimeout(()=>te.abort(),15e3),s={};return j&&(s["X-Conversacion"]=j),fe&&(s["Content-Type"]="application/json"),fetch(e.api+(ne||""),{method:$,
mode:"cors",credentials:"omit",cache:"no-store",headers:s,body:fe?JSON.stringify(fe):void 0,signal:te.signal}).then(q=>(q.status===204?Promise.resolve({}):q.json().catch(()=>({}))).then(I=>{if(!q.ok){let w=new Error(I.message||
"No se pudo. Prueba otra vez en un momento.");throw w.suyo=!0,w}return I})).finally(()=>clearTimeout(ge))}let Ee=()=>{let $=0;return m.forEach(fe=>{$=Math.max($,fe.id)}),$},ce=()=>{let $=0;return m.forEach(fe=>{!fe.mio&&
fe.id>(E.visto||0)&&$++}),$};function X($,fe){fe&&(m=new Map);let ne=ce();if(($.mensajes||[]).forEach(te=>m.set(te.id,te)),W=$.vistoHasta||0,L=new Set($.atendidos||[]),$.maximo&&(re=$.maximo),V=$.abierto!==!1,p){M(".af-c\
-saludo").textContent=$.saludo||"";let te=M(".af-c-preg"),ge=te.hidden?"":te.querySelector("span").textContent;te.hidden=!$.pregunta||!V,te.querySelector("span").textContent=$.pregunta||"",!$.pregunta&&T==="opinion"&&be(
"saludo"),$.pregunta&&$.pregunta!==ge&&u&&je(),!E.nombre&&$.nombre&&c({nombre:$.nombre,lugar:$.lugar||""}),Ve()}ce()>ne&&!u&&e.aviso("Te contestaron en la radio"),ee()}function Pe($){if(clearTimeout(H),de||document.hidden)
return qe();de=!0;let fe=Ee();le("GET",null,!$&&fe?"?desde="+fe:"").then(ne=>{X(ne,$),u&&Ne("")},ne=>{u&&$&&!m.size&&Ne(navigator.onLine===!1?"Este equipo está sin internet.":ne.suyo?ne.message:"No se pudo abrir la conv\
ersación. Seguimos intentando.")}).then(()=>{de=!1,qe()})}function qe(){if(clearTimeout(H),document.hidden)return;let $=u?6e3:j&&Date.now()-(E.escribio||0)<108e5?3e4:0;$&&(H=setTimeout(Pe,$))}let Re=$=>{let fe=new Date(
$),ne=fe.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return fe.toDateString()===new Date().toDateString()?ne:fe.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+ne},Ne=$=>{let fe=M(".af-c-\
mal");fe.hidden=!$,fe.textContent=$||""},ye=()=>{let $=M(".af-c-lista");return $.scrollHeight-$.scrollTop-$.clientHeight<60},je=()=>{let $=M(".af-c-lista");$.scrollTop=$.scrollHeight};function Ve(){let $=ye(),fe=M(".af-c\
-mens"),ne=[...m.values()].sort((ge,s)=>ge.id-s.id),te=JSON.stringify([ne.map(ge=>ge.id),W,[...L],Y]);if(M(".af-c-fuera").hidden=!ne.length,M(".af-c-pie").hidden=!V,fe.dataset.huella!==te){fe.dataset.huella=te,fe.textContent=
"";for(let ge of ne){let s=document.createElement("div"),q=document.createElement("p"),I=document.createElement("small");if(s.className="af-c-m "+(ge.mio?"mio":"suyo"),q.textContent=ge.texto,I.textContent=ge.mio?[Ui[ge.tipo]||
"",Re(ge.cuando),L.has(ge.id)?"Atendido":ge.id<=W?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+Re(ge.cuando),s.append(q,I),fe.append(s),Y[ge.id]){let w=document.createElement("p");w.className="af-c-urge",
/988/.test(Y[ge.id])?w.innerHTML=zr:w.textContent=Y[ge.id],fe.append(w)}}$&&je()}}function ee(){let $=document.getElementById("af-escribe"),fe=u?0:ce();if(!$)return;$.classList.toggle("af-nuevo",!!fe);let ne=$.querySelector(
"small"),te=fe?"Te contestaron. Toca para leer":"Saluda o pide oración";ne.textContent!==te&&(ne.textContent=te)}function ze(){let $=document.getElementById("af-envivo"),fe=a.classList.contains("af-envivo")&&$&&!$.hidden?
[$.querySelector("b"),$.querySelector("span")].map(ge=>ge?ge.textContent.trim():"").filter(Boolean).join(" · "):"",ne=fe?"En vivo: "+fe:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",te=document.getElementById(
"af-c-sub");te.textContent!==ne&&(te.textContent=ne),p.classList.toggle("af-c-suena",e.sonando())}function be($){T=$,p.querySelectorAll("[data-tipo]").forEach(ne=>ne.setAttribute("aria-pressed",String(ne.dataset.tipo===$)));
let fe=qr.find(ne=>ne[0]===$);M("textarea").placeholder=fe?fe[2]:Bi,M(".af-c-pie > .af-c-urge").hidden=$!=="oracion",M("select").value=C[$]||($==="oracion"?"no":"nombre"),M(".af-c-preg").classList.toggle("on",$==="opinio\
n"),ye()&&requestAnimationFrame(je)}function N(){let $=E.sabe&&!y;M(".af-c-quien").hidden=!!$,M(".af-c-soy").hidden=!$,M(".af-c-soy span").textContent=[E.nombre,E.lugar].filter(Boolean).join(" · ")||"Escribes sin nombre",
M(".af-c-soy button").textContent=E.nombre?"Cambiar":"Poner mi nombre",M("[name=nombre]").value=E.nombre||"",M("[name=lugar]").value=E.lugar||""}function K(){let $=M("textarea");$.style.height="auto",$.style.height=Math.
min($.scrollHeight,132)+"px";let fe=$.value.length,ne=M(".af-c-van");ne.hidden=fe<re-100,ne.textContent=fe>re?"Te pasaste por "+(fe-re)+" letras.":"Te quedan "+(re-fe)+" letras.",ne.classList.toggle("mucho",fe>re)}function U(){
let $=window.visualViewport;if(!$||!u)return;let fe=Z()&&window.innerHeight-$.height>130&&$.scale<1.1;p.classList.toggle("af-c-teclado",fe),p.style.setProperty("--abajo",fe?Math.max(0,window.innerHeight-$.height-$.offsetTop)+
"px":"0px"),p.style.setProperty("--alto",fe?Math.round($.height-6)+"px":""),fe&&je()}function he(){let $=M("textarea"),fe=$.value.trim();if(se)return;if(!fe){Ne("Escribe algo primero."),$.focus();return}if(fe.length>re)return;
if(!j){let ge=crypto.getRandomValues(new Uint8Array(32));j=btoa(String.fromCharCode(...ge)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),l(Fn,j)}let ne=M("[name=nombre]").value.trim(),te=M("[name=lugar]").value.
trim();se=!0,p.classList.add("af-c-manda"),Ne(""),le("POST",{texto:fe,tipo:T,nombre:ne,lugar:te,lectura:M("select").value,web:M(".af-c-web").value}).then(ge=>{ge.mensaje&&(m.set(ge.mensaje.id,Object.assign({mio:!0,tipo:T,
texto:fe,cuando:new Date().toISOString()},ge.mensaje)),ge.ayuda&&(Y[ge.mensaje.id]=ge.ayuda)),$.value="",c({escribio:Date.now(),nombre:ne,lugar:te,sabe:!0}),y=!1,N(),K(),T==="opinion"&&be("saludo"),Ve(),je()},ge=>Ne(ge.suyo?
ge.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{se=!1,p.classList.remove("af-c-manda"),qe()})}function Me($){
let fe=M(".af-c-fuera");if($==="pide"){fe.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',je();return}let ne=()=>{
fe.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if($==="no")return ne();le("DELETE").then(()=>{j="",l(Fn,""),E={},l($n,""),m=new Map,Y={},ne(),N(),Ve(),ee(),e.aviso("Tu conversaci\
ón se borró")},te=>{ne(),Ne(te.suyo?te.message:"No se pudo borrar. Prueba otra vez.")})}function ke(){let $=document.createElement("div");$.innerHTML=Gi,p=$.firstElementChild,document.body.append(p);let fe=document.createElement(
"div");fe.id="af-c-sombra",fe.onclick=He,p.before(fe),p.addEventListener("click",ne=>{let te=ne.target.closest("button");te&&(te.classList.contains("af-c-x")?He():te.classList.contains("af-c-radio")?(e.tocar(),setTimeout(
ze,300)):te.dataset.tipo?(be(te.dataset.tipo),Z()||M("textarea").focus()):te.dataset.borra?Me(te.dataset.borra):te.parentNode.classList.contains("af-c-preg")?(be("opinion"),M("textarea").focus()):te.parentNode.classList.
contains("af-c-soy")&&(y=!0,N(),M("[name=nombre]").focus()))}),M("form").addEventListener("submit",ne=>{ne.preventDefault(),he()}),M("textarea").addEventListener("input",()=>{K(),Ne("")}),M("textarea").addEventListener("\
keydown",ne=>{ne.key==="Enter"&&!ne.shiftKey&&!ne.isComposing&&!Z()&&(ne.preventDefault(),he())}),M("select").addEventListener("change",()=>{C[T]=M("select").value}),p.addEventListener("keydown",ne=>{ne.key==="Escape"&&(ne.
stopPropagation(),He())}),window.visualViewport&&["resize","scroll"].forEach(ne=>window.visualViewport.addEventListener(ne,U)),be("saludo"),N()}function ve(){if(u)return;p||ke(),v=document.activeElement,u=!0;let $=document.
getElementById("af-toast");$&&$.classList.remove("show"),p.hidden=!1,a.classList.add("af-chat-abierto"),ze(),Ve(),je(),ee(),U(),Z()?p.querySelector(".af-c-x").focus({preventScroll:!0}):M("textarea").focus(),Ge(),Pe(!0)}function He(){
u&&(Ge(),u=!1,p.hidden=!0,a.classList.remove("af-chat-abierto"),ee(),qe(),v&&v.focus&&v.focus({preventScroll:!0}))}function Ge(){let $=Ee();$>(E.visto||0)&&c({visto:$})}function aa(){if(document.getElementById("af-escrib\
e"))return;let $=document.querySelector(".public-page .radio-control-play-button");if(!$)return;let fe=document.createElement("button");fe.id="af-escribe",fe.type="button",fe.innerHTML=Hi+'<span><b>Escríbenos</b><small>S\
aluda o pide oración</small></span><i aria-hidden="true"></i>',fe.onclick=ve,$.after(fe),ee()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(H);return}(u||j&&Date.now()-(E.escribio||
0)<108e5)&&Pe()}),setInterval(()=>{u&&(ze(),Ge())},1e3),j&&Pe(!0),{poner:aa,abrir:ve,cerrar:He,abierta:()=>u,ocupado:()=>u||!!(p&&M("textarea").value.trim())}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="36";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var i="";try{var b=location.ancestorOrigins;b&&b.length&&(i=b[0])}catch{}if(!i)try{i=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(i)?i:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(i){i.preventDefault(),window.__afInstallPrompt=
i;var b=document.getElementById("af-cta-install");b&&b.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),S=/[?&]afforce=1/.test(location.search),l=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);l&&document.documentElement.classList.add("af-account");var j="Vol\
vemos en un momento";l||(function(){var i=window.vueComponent;function b(n){return typeof n!="function"?n:function(f,g){try{g.locale="es_ES",g.localeShort="es",g.localeWithDashes="es-US";var z=g.componentProps&&g.componentProps.
player;z&&!z.offlineText&&(z.offlineText=j)}catch{}return n.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return i},set:function(n){i=b(n)}}),i&&(window.vueComponent=
i)}catch{}})();var E=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),c=E&&/[?&]original=1/.test(location.search),p=E&&!c,u=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),T=!l&&/^(embed|history|embed-requests)$/.test(u),C=!l&&/^(podcasts?|ondemand)(\/|$)/.test(u);if(T?document.documentElement.classList.add("af-widget"):C?document.documentElement.classList.add("af-segunda"):!l&&!E&&
document.documentElement.classList.add("af-radio"),u==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(p){document.documentElement.classList.add("af-cabina");var m=function(){var i=document.
getElementById("webdj");return i&&(i.id="webdj-original",i.hidden=!0),!!i};if(!m()){var W=new MutationObserver(function(){m()&&W.disconnect()});W.observe(document.documentElement,{childList:!0,subtree:!0})}}var L=(function(){
try{return window.self!==window.top}catch{return!0}})();L&&document.documentElement.classList.add("af-embedded");var H=!L&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);H&&document.documentElement.classList.add("af-standalone");var de=!1;if(L){window.addEventListener("message",function(i){if(!(i.source!==window.parent||i.origin!==e.webOrigin)){var b=i.data;b&&b.af==="web"&&b.tipo===
"hola"&&(de=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function se(i){if(!de)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:i},e.webOrigin),!0}catch{return!1}}
function re(i){try{window.open(i,"_blank","noopener")}catch{}}(function(){var i=document.querySelector('meta[name="theme-color"]');i||(i=document.createElement("meta"),i.name="theme-color",document.head.appendChild(i)),i.
content=e.themeColor,l||(document.title=E?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var V=(function(){var i,b,n,f,g=0,z=!1,O=0,J=0,k,F,B,Se,oe,me=[],ue=0,Ie=.75,Fe=.75,Ke=12,la=new Float32Array(
Ke*3),za=1e3/30,Ca=!1,Sa="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",sa=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uni\
form float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Ke+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);",
" float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*\
=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Ke+";i++){vec3 p=uTrail[i];vec2 d\
=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.\
44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lic\
k*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec\
3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep\
(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(\
col,alpha);","}"].join(`
`);function qa(oa,ra){var Ue=b.createShader(oa);return b.shaderSource(Ue,ra),b.compileShader(Ue),b.getShaderParameter(Ue,b.COMPILE_STATUS)?Ue:(console.warn("[af13]",b.getShaderInfoLog(Ue)),null)}function Na(){var oa=qa(b.
VERTEX_SHADER,Sa),ra=qa(b.FRAGMENT_SHADER,sa);if(!oa||!ra||(n=b.createProgram(),b.attachShader(n,oa),b.attachShader(n,ra),b.linkProgram(n),!b.getProgramParameter(n,b.LINK_STATUS)))return!1;b.useProgram(n);var Ue=b.createBuffer();
b.bindBuffer(b.ARRAY_BUFFER,Ue),b.bufferData(b.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),b.STATIC_DRAW);var va=b.getAttribLocation(n,"p");return b.enableVertexAttribArray(va),b.vertexAttribPointer(va,2,b.FLOAT,
!1,0,0),k=b.getUniformLocation(n,"uTime"),F=b.getUniformLocation(n,"uTrail"),B=b.getUniformLocation(n,"uAspect"),Se=b.getUniformLocation(n,"uBoost"),f=b.createTexture(),b.bindTexture(b.TEXTURE_2D,f),b.texImage2D(b.TEXTURE_2D,
0,b.RGBA,b.RGBA,b.UNSIGNED_BYTE,oo()),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),
b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.uniform1i(b.getUniformLocation(n,"uMask"),0),b.enable(b.BLEND),b.blendFunc(b.SRC_ALPHA,b.ONE_MINUS_SRC_ALPHA),!0}function ja(oa){if(oe=oa,i=document.createElement(
"canvas"),i.id="af-firetext-canvas",b=i.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!b||!Na())return b=null,!1;oa.appendChild(i),Da(),window.addEventListener("resize",Da,{passive:!0}),i.addEventListener(
"webglcontextlost",function(Ue){Ue.preventDefault(),Ca=!0,ba(),oe.classList.remove("af-arde")}),i.addEventListener("webglcontextrestored",function(){Ca=!1,Na()&&(Da(),a?Fa():document.hidden||Ya())});function ra(Ue,va){var $a=oe.
getBoundingClientRect(),Pa=(Ue-$a.left)/$a.width,Ra=1-(va-$a.top)/$a.height;Pa<-.1||Pa>1.1||Ra<-.1||Ra>1.1||(me.unshift({x:Pa,y:Ra,s:1}),me.length>Ke&&(me.length=Ke),ue=performance.now())}return window.addEventListener("\
pointermove",function(Ue){ra(Ue.clientX,Ue.clientY)},{passive:!0}),window.addEventListener("touchmove",function(Ue){var va=Ue.touches[0];va&&ra(va.clientX,va.clientY)},{passive:!0}),!0}function Da(){if(i){var oa=Math.min(
window.devicePixelRatio||1,r?3:2),ra=i.clientWidth||700,Ue=i.clientHeight||350;i.width=Math.round(ra*oa),i.height=Math.round(Ue*oa),b.viewport(0,0,i.width,i.height),B&&(b.useProgram(n),b.uniform1f(B,ra/Ue))}}function Aa(oa){
if(z&&(S?g=setTimeout(function(){Aa(performance.now())},50):g=requestAnimationFrame(Aa),!(!S&&oa-J<za))){J=oa,O||(O=oa);var ra=(oa-O)/1e3;Ie+=(Fe-Ie)*.06,oa-ue>2200&&(me.unshift({x:.5+.38*Math.sin(ra*.5),y:.62+.18*Math.sin(
ra*.33+1.7),s:.6}),me.length>Ke&&(me.length=Ke));for(var Ue=0;Ue<Ke;Ue++){var va=me[Ue];va?(va.s*=.945,la[Ue*3]=va.x,la[Ue*3+1]=va.y,la[Ue*3+2]=va.s):la[Ue*3+2]=0}b.uniform1f(k,ra),b.uniform1f(Se,Ie),b.uniform3fv(F,la),b.
drawArrays(b.TRIANGLE_STRIP,0,4),oe.classList.add("af-arde")}}function Ya(){z||!b||Ca||(z=!0,J=0,S?g=setTimeout(function(){Aa(performance.now())},30):g=requestAnimationFrame(Aa))}function ba(){S||(z=!1,g&&(cancelAnimationFrame(
g),clearTimeout(g)),g=0)}function Fa(){!b||Ca||(b.uniform1f(k,6),b.uniform1f(Se,.9),la[0]=.5,la[1]=.6,la[2]=.9,b.uniform3fv(F,la),b.drawArrays(b.TRIANGLE_STRIP,0,4),oe.classList.add("af-arde"))}return{mount:function(oa){
oa.setAttribute("role","img"),oa.setAttribute("aria-label","Avivando el Fuego"),oa.innerHTML=mn("grande");var ra=!1;try{ra=ja(oa)}catch{}ra&&(a?Fa():Ya())},play:function(){a||Ya()},pause:ba,setIntensity:function(oa){Fe=.55+
Math.max(0,Math.min(1,oa))*.75}}})(),Y=(function(){var i=28,b=[],n,f=0,g=!1,z=0;function O(k){n=document.createElement("div"),n.id="af-viz";for(var F=0;F<i;F++){var B=document.createElement("span");B.className="af-viz-ba\
r",n.appendChild(B),b.push(B)}k.appendChild(n)}function J(){if(g){var k=0;z+=.06;for(var F=0;F<i;F++){var B=.45+.4*Math.sin(z+F*.5)*Math.sin(z*.7+F);B=.15+Math.abs(B)*.85,b[F].style.transform="scaleY("+B.toFixed(3)+")",k+=
B}V.setIntensity(k/i||0),S?f=setTimeout(J,90):f=requestAnimationFrame(J)}}return{mount:function(k){O(k)},play:function(){g||(g=!0,J())},pause:function(){S||(g=!1,f&&(cancelAnimationFrame(f),clearTimeout(f)),f=0)}}})();function y(i){
var b=document.createElement("div");return b.innerHTML=i.trim(),b.firstChild}var v='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="\
true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',M='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin=\
"round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Z='<svg viewBox="0 0 24 24" fill="none" stroke="cur\
rentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',le='<svg viewBox="0 0 24 24" fill="none" stroke="curr\
entColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="1\
8" cy="13.5" r="1"/></svg>',Ee='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9\
.8 9.8z"/></svg>',ce='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidd\
en></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+le+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+v+
'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+M+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+Z+"<span>Instalar app</span></button></div></header>",X='<div id="af-np"\
 class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-a\
rtist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',Pe='<div id="af-inst" class="af-overlay"><div \
class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p>\
<div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="\
ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</\
li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla p\
rincipal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor co\
n flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',qe='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria\
-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</butt\
on><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="a\
f-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',Re='<div id="af-toast" role="status" aria-live="polite"></div>',Ne='<section id="af-games" role="dialog" aria-modal="true" aria-label="Jue\
gos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af\
-games-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+v+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"\
></div></section>',ye=(function(){var i=[1e3,2e3,4e3,8e3,15e3,3e4],b=12e3,n=15e3,f=2e4,g="/listen/"+e.shortcode+"/",z="/hls/"+e.shortcode+"/",O={normal:[["mp3",g+"radio.mp3"],["hls",z+"aac_hifi.m3u8"],["aac",g+"ligero.aa\
c"]],ligero:[["aac",g+"ligero.aac"],["hls",z+"aac_lofi.m3u8"],["mp3",g+"radio.mp3"]]},J=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,k={},F=0;(function(){try{var xe=JSON.parse(
localStorage.getItem("af:senal")||"null");xe&&xe.ua===navigator.userAgent&&xe.no.forEach(function(_e){k[_e]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(k.mp3=2)})();var B=null,Se=!1,oe="idle",me=0,ue=0,Ie=0,Fe=0,
Ke=0,la=0,za=0,Ca=-1,Sa=0,sa=Na(),qa=[];function Na(){try{var xe=localStorage.getItem("af:calidad");if(xe==="normal"||xe==="ligero")return xe}catch{}var _e=navigator.connection;return _e&&(_e.saveData||/(^|-)(2g|3g)$/.test(
String(_e.effectiveType||"")))?"ligero":"normal"}function ja(){for(var xe=[],_e=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),Xe=0;Xe<_e.length;Xe++)_e[Xe]&&xe.
indexOf(_e[Xe])<0&&xe.push(_e[Xe]);return xe}function Da(){for(var xe=O[sa],_e=0;_e<xe.length;_e++)if(!k[xe[_e][0]])return xe[_e];return k={},xe[0]}function Aa(xe){if(Se){k[Da()[0]]=xe;for(var _e=0,Xe=O[sa];_e<Xe.length;_e++)
if(!k[Xe[_e][0]]){Ue();return}P()}}function Ya(){var xe=ja(),_e=Da(),Xe=xe[ue%xe.length]+_e[1];return _e[0]==="hls"?Xe:Xe+"?af="+Date.now()}function ba(xe){oe!==xe&&(oe=xe,Fa())}function Fa(){for(var xe=0;xe<qa.length;xe++)
try{qa[xe](oe)}catch{}}function oa(){return i[Math.min(Math.max(me,1)-1,i.length-1)]}function ra(){return B||(B=new Audio,B.preload="none",B.setAttribute("playsinline",""),B.addEventListener("playing",va),B.addEventListener(
"timeupdate",Pa),B.addEventListener("waiting",ot),B.addEventListener("stalled",ot),B.addEventListener("progress",function(){!F&&B.readyState===0&&(F=setTimeout(function(){B.readyState===0&&Aa(2)},J))}),B.addEventListener(
"error",function(){B.getAttribute("src")&&(Se&&Da()[0]==="hls"?Aa(1):P())}),B.addEventListener("ended",function(){P()}),B.addEventListener("pause",Q),ea(),B)}function Ue(){if(clearTimeout(Ie),clearTimeout(Fe),clearTimeout(
F),Ie=F=0,!!Se){if(ra(),navigator.onLine===!1){ba("offline");return}ba(me?"reconnecting":"connecting"),Sa=Date.now()+1500;try{B.pause()}catch{}B.src=Ya(),za=Date.now(),Ca=-1;var xe=null;try{xe=B.play()}catch{}xe&&xe.catch&&
xe.catch(function(_e){if(Se){var Xe=_e&&_e.name;if(Xe!=="AbortError"){if(Xe==="NotAllowedError"){ba("tap");return}P()}}}),Fe=setTimeout(P,n),h()}}function va(){clearTimeout(Fe),za=Date.now(),ba("playing"),$a(),clearTimeout(
Ke),me&&(Ke=setTimeout(function(){me=0,Fa()},f))}function $a(){var xe=[];for(var _e in k)k[_e]===2&&xe.push(_e);try{xe.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:xe}))}catch{}}function Pa(){
var xe=B.currentTime;xe!==Ca&&(Ca=xe,za=Date.now(),Se&&(oe==="buffering"||oe==="reconnecting"||oe==="connecting")&&!B.paused&&ba("playing"))}var Ra=0;function ot(){Ra||!Se||oe!=="playing"||B.readyState>2||(Ra=setTimeout(
function(){Ra=0,Se&&oe==="playing"&&B.readyState<3&&ba("buffering")},450))}function h(){clearInterval(la),la=setInterval(function(){if(!Se){clearInterval(la),la=0;return}(oe==="playing"||oe==="buffering")&&Date.now()-za>
b&&P()},2e3)}function P(){if(Se&&!(oe==="reconnecting"&&Ie)){clearTimeout(Fe),clearTimeout(Ke),clearTimeout(F);for(var xe in k)k[xe]===1&&delete k[xe];if(me++,ue++,navigator.onLine===!1){ba("offline");return}ba("reconnec\
ting"),Ie=setTimeout(Ue,oa())}}function Q(){!Se||Date.now()<Sa||oe==="reconnecting"&&Ie||(clearTimeout(Fe),me++,ba("reconnecting"),Ie=setTimeout(Ue,me<=1?1500:oa()))}function we(){Se=!0,me=0,ue=0,ra(),Ue(),Ve.manejar(),Ve.
actualizar()}function Oe(){if(Se=!1,clearTimeout(Ie),clearTimeout(Fe),clearTimeout(Ke),clearTimeout(F),clearInterval(la),Ie=Fe=Ke=la=0,B){Sa=Date.now()+1500;try{B.pause()}catch{}B.removeAttribute("src");try{B.load()}catch{}}
ba(B?"paused":"idle")}function Ce(){Se&&oe!=="tap"?Oe():we()}function Be(xe){if(!(xe!=="normal"&&xe!=="ligero")){try{localStorage.setItem("af:calidad",xe)}catch{}xe!==sa&&(sa=xe,ue=0,Se&&(me=0,Ue()),Fa())}}function ea(){
if(B){var xe=document.querySelector('.radio-control-volume-slider input[type="range"]');if(xe){var _e=Number(xe.value)/(Number(xe.max)||100);isFinite(_e)&&(B.volume=Math.max(0,Math.min(1,_e)))}var Xe=document.querySelector(
".radio-control-volume button");if(Xe){var Ea=String(Xe.getAttribute("aria-label")||Xe.getAttribute("title")||"").toLowerCase();B.muted=!!Ea&&!/^(silenciar|mute)/.test(Ea)}}}function ia(xe){var _e=xe.closest&&xe.closest(
".dropdown");if(_e){var Xe=_e.querySelector(".dropdown-toggle"),Ea=_e.querySelector(".dropdown-menu");Xe&&(Xe.classList.remove("show"),Xe.setAttribute("aria-expanded","false")),Ea&&Ea.classList.remove("show")}}var wa={connecting:"\
Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function xa(){var xe=document.documentElement,_e=Se&&
oe!=="tap";xe.classList.toggle("af-sonando",_e),xe.classList.toggle("af-ocupado",_e&&oe!=="playing");var Xe=document.querySelector(".radio-control-play-button");if(Xe){var Ea=_e?"Pausar la radio":"Escuchar la radio",St=_e?
oe==="playing"?"Detener":oe==="offline"?"Sin internet":oe==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";Xe.getAttribute("data-af")!==St&&Xe.setAttribute("data-af",St),Xe.getAttribute("aria-label")!==Ea&&(Xe.
setAttribute("aria-label",Ea),Xe.setAttribute("title",Ea))}var _a=document.getElementById("af-estado"),At=document.querySelector(".radio-controls");if(!_a&&At&&(_a=y('<p id="af-estado" role="status" aria-live="polite" hi\
dden></p>'),At.insertAdjacentElement("afterend",_a)),_a){var dt=Se?oe==="reconnecting"?me>2?"Se cortó la señal · reconectando sola (intento "+me+")…":"Se cortó la señal · volviendo a conectar…":wa[oe]||"":"";_a.
textContent!==dt&&(_a.textContent=dt),_a.hidden=!dt}var rt=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(rt&&rt.firstChild&&rt.firstChild.nodeType===3){var Mt=sa==="ligero"?"Ahorra datos":"Ca\
lidad normal";rt.firstChild.nodeValue!==Mt&&(rt.firstChild.nodeValue=Mt)}}function Ma(){document.addEventListener("click",function(_e){var Xe=_e.target;if(!(!Xe||!Xe.closest)){if(Xe.closest(".radio-control-play-button")){
_e.preventDefault(),_e.stopImmediatePropagation(),Ce();return}var Ea=Xe.closest(".radio-control-select-stream .dropdown-item");if(Ea){_e.preventDefault(),_e.stopImmediatePropagation(),Be(/ahorra|ligero|64\s?kbps|\.aac/i.
test(Ea.textContent||"")?"ligero":"normal"),ia(Ea),xa();return}Xe.closest(".radio-control-volume button")&&setTimeout(ea,0)}},!0),document.addEventListener("input",function(_e){_e.target&&_e.target.closest&&_e.target.closest(
".radio-control-volume-slider")&&ea()},!0),window.addEventListener("online",function(){Se&&oe!=="playing"&&(me=Math.max(me,1),Ue())}),window.addEventListener("offline",function(){Se&&oe!=="playing"&&(clearTimeout(Ie),Ie=
0,ba("offline"))});function xe(){document.hidden||!Se||(oe==="reconnecting"||oe==="offline"||B&&B.paused&&oe!=="tap"||(oe==="playing"||oe==="buffering")&&Date.now()-za>b)&&(me=Math.max(me,1),Ue())}document.addEventListener(
"visibilitychange",xe),window.addEventListener("pageshow",xe),window.addEventListener("focus",xe),qa.push(function(){xa(),Ve.actualizar()})}return{instalar:Ma,play:we,pause:Oe,toggle:Ce,pintar:xa,ponerCalidad:Be,estado:function(){
return oe},sonando:function(){return Se&&oe!=="tap"},calidad:function(){return sa},_audio:function(){return B},_intento:function(){return me},_forma:function(){return Da()[0]}}})();function je(i){return String(i||"").replace(
/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi," ").replace(/\s{2,}/g," ").replace(
/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var Ve=(function(){var i="mediaSession"in navigator?navigator.mediaSession:null,b="",n=null,f=0;function g(){if(!i)return;function k(F,B){try{i.setActionHandler(F,B)}catch{}}
k("play",function(){ye.play()}),k("pause",function(){ye.pause()}),k("stop",function(){ye.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(F){k(F,null)})}function z(){var k=he();
return n&&(!k.title||n.at>Date.now()-3e4)&&(k={title:n.title||k.title,artist:n.artist||k.artist,art:n.art||k.art}),k}function O(){if(i){var k=z(),F=je(k.title)||e.station,B=je(k.artist)||(k.title?e.station:e.tagline),Se=k.
art||e.logo,oe=F+"|"+B+"|"+Se,me=i.metadata,ue=!!me&&me.title===F&&me.artist===B&&!!me.artwork&&me.artwork.length===6;if((oe!==b||!ue)&&typeof window.MediaMetadata=="function")try{i.metadata=new window.MediaMetadata({title:F,
artist:B,album:e.station,artwork:[96,128,192,256,384,512].map(function(Ie){return{src:Se,sizes:Ie+"x"+Ie}})}),b=oe}catch{}try{i.playbackState=ye.sonando()?"playing":ye.estado()==="idle"?"none":"paused"}catch{}clearTimeout(
f),ye.sonando()&&(f=setTimeout(J,2e4))}}function J(){!window.fetch||!ye.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(k){return k.json()}).then(function(k){var F=k&&k.now_playing&&k.now_playing.
song;F&&(n={title:F.title||F.text||"",artist:F.artist||"",art:F.art||"",at:Date.now()})}).catch(function(){}).then(O)}return{manejar:g,actualizar:O,consultar:J}})();!l&&!E&&ye.instalar(),window.__afRadio=ye;function ee(){
var i=navigator.userAgent;return/iPhone|iPad|iPod/i.test(i)?"ios":/Android/i.test(i)?"android":"desktop"}var ze='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-l\
inejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',be=(function(){var i=0;function b(k){var F=String(k.title||k.name||"").trim();return k.
type==="streamer"?/@/.test(F)||!F?"Programa en vivo":F:/^pr[eé]dicas programadas/i.test(F)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(F)?"Adoración y ministración":/^alabanza y coros/i.test(F)?"A\
labanza y coros":F}function n(k){return new Date(k).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function f(k){var F=new Date(k),B=new Date,Se=new Date(Date.now()+
864e5);return F.toDateString()===B.toDateString()?"Hoy":F.toDateString()===Se.toDateString()?"Mañana":F.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(oe){return oe.toUpperCase()})}function g(k){var F=[];
return k.slice().sort(function(B,Se){return B.start_timestamp-Se.start_timestamp}).forEach(function(B){var Se=B.start_timestamp*1e3,oe=Math.ceil(B.end_timestamp/300)*3e5,me=b(B),ue=F[F.length-1];if(ue&&ue.n===me&&Se<=ue.
f+6e4){ue.f=Math.max(ue.f,oe);return}F.push({n:me,a:Se,f:oe,vivo:B.type==="streamer"})}),F}function z(k){var F=document.getElementById("af-prog-lista"),B=Date.now(),Se="";F&&(F.textContent="",g(k).filter(function(oe){return oe.
f>B}).forEach(function(oe){var me=oe.a<=B+6e4,ue=me?"Ahora":f(oe.a);if(ue!==Se){var Ie=document.createElement("li");Ie.className="af-dia",Ie.textContent=ue,F.appendChild(Ie),Se=ue}var Fe=document.createElement("li"),Ke=document.
createElement("b"),la=document.createElement("span");if(Fe.className="af-bloque"+(me?" on":"")+(oe.vivo?" vivo":""),Ke.textContent=oe.n,la.textContent=(me?"Hasta las ":n(oe.a)+" a ")+n(oe.f),Fe.appendChild(Ke),Fe.appendChild(
la),me){var za=document.createElement("i");za.style.width=Math.min(100,Math.max(3,(B-oe.a)/(oe.f-oe.a)*100))+"%",Fe.appendChild(za)}F.appendChild(Fe)}),F.children.length||O("Música cristiana las 24 horas."))}function O(k){
var F=document.getElementById("af-prog-lista");if(F){F.textContent="";var B=document.createElement("li");B.className="af-dia",B.textContent=k,F.appendChild(B)}}function J(){ve("af-prog"),!(Date.now()-i<6e4)&&(i||O("Busca\
ndo la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(k){return k.ok?k.json():Promise.reject()}).then(function(k){i=Date.now(),z(k)}).catch(function(){i=0,O("No\
 se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:J}})(),N='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cer\
rar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',K=null;function U(){if(!(l||c||document.getElementById("af-hero"))){var i=document.
querySelector("main")||document.querySelector(".public-page")||document.body;if(T){ke(),setInterval(function(){ye.pintar(),Ve.actualizar()},1500);return}if(p){Lr({CFG:e,letras:mn("chico"),donde:i,limpiarTitulo:je,movil:r});
return}i.insertAdjacentElement("afterbegin",y(ce)),document.body.appendChild(y(N)),C&&document.getElementById("af-hero").appendChild(y('<a id="af-volver" href="/public/'+e.shortcode+'">Volver a la radio</a>')),document.body.
appendChild(y(X)),document.body.appendChild(y(Pe)),document.body.appendChild(y(qe)),document.body.appendChild(y(Re)),L||document.body.appendChild(y(Ne)),V.mount(document.getElementById("af-firetext")),Y.mount(document.getElementById(
"af-viz-mount")),a||Y.play();var b=ee(),n=document.querySelector('.af-tab[data-tab="'+b+'"]'),f=document.querySelector('.af-pane[data-pane="'+b+'"]');if(n&&n.classList.add("active"),f&&f.classList.add("active"),K=Dr({api:(window.
AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:ge,sonando:function(){return ye.sonando()},tocar:function(){ye.toggle()}}),aa(),ke(),G(),!L&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(
history.state,"",location.pathname+location.search)}catch{}$.open()}if(location.hash==="#escribenos"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}K.abrir()}if(location.hash==="#pro\
gramacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}be.abrir()}if(!L&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}
H||ve("af-inst")}}}function he(){function i(f){var g=document.querySelector(f);return g?(g.innerText||"").trim():""}var b=document.querySelector("img.album_art"),n=i(".now-playing-title");return n===j&&(n=""),{title:n,artist:i(
".now-playing-artist"),art:b?b.src:""}}function Me(){var i=he();document.getElementById("af-np-art").src=i.art||"",document.getElementById("af-np-title").textContent=i.title||"—",document.getElementById("af-np-artist").
textContent=i.artist||""}function ke(){Ve.manejar(),Ve.actualizar(),ye.pintar()}function ve(i){var b=document.getElementById(i);b&&(i==="af-np"&&(Me(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(
Me,1500)),b.classList.add("show"),document.body.style.overflow="hidden")}function He(i){var b=document.getElementById(i);b&&(b.classList.remove("show"),document.body.style.overflow="",i==="af-np"&&window.__afNPT&&(clearInterval(
window.__afNPT),window.__afNPT=null))}function Ge(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),ve("af-inst")}function aa(){
document.addEventListener("click",function(i){var b=i.target.closest&&i.target.closest("a.album-art");if(b){i.preventDefault(),ve("af-np");return}if(i.target.closest&&i.target.closest("#af-cta-install")){if(i.preventDefault(),
L){re(e.radioUrl+"#instalar");return}Ge();return}if(i.target.closest&&i.target.closest("#af-cta-share")){i.preventDefault(),q();return}if(i.target.closest&&i.target.closest("#af-cta-games")){if(i.preventDefault(),se(e.webGames))
return;if(L){re(e.radioUrl+"#juegos");return}$.open();return}if(i.target.closest&&i.target.closest("#af-cta-ministry")&&se(e.webMinistry)){i.preventDefault();return}if(i.target.closest&&i.target.closest("#af-games-x")){i.
preventDefault(),$.close(!0);return}if(i.target.closest&&i.target.closest("#af-games-play")){i.preventDefault();var n=document.querySelector(".radio-control-play-button");n&&n.click(),setTimeout($.sync,250);return}if(i.target.
closest&&i.target.closest("#af-prog-chip")){i.preventDefault(),be.abrir();return}if(i.target.closest&&i.target.closest("#af-timer-chip")){i.preventDefault();var f=document.getElementById("af-timer-cancel");f&&(f.hidden=!Te.
end),ve("af-timer");return}var g=i.target.closest&&i.target.closest(".af-opt");if(g){x(parseInt(g.getAttribute("data-min"),10));return}if(i.target.closest&&i.target.closest("#af-timer-cancel")){R(!1);return}var z=i.target.
getAttribute&&i.target.getAttribute("data-close");if(z){He(z);return}if(i.target.classList&&i.target.classList.contains("af-overlay")){He(i.target.id);return}var O=i.target.getAttribute&&i.target.getAttribute("data-tab");
if(O){document.querySelectorAll(".af-tab").forEach(function(k){k.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(k){k.classList.remove("active")}),i.target.classList.add("active");var J=document.
querySelector('.af-pane[data-pane="'+O+'"]');J&&J.classList.add("active")}}),document.addEventListener("keydown",function(i){i.key==="Escape"&&(He("af-np"),He("af-inst"),He("af-timer"))})}var $=(function(){var i=null,b=!1,
n=0;function f(){if(i){var O=Je(),J=document.getElementById("af-games-play");J&&(J.classList.toggle("on",O),J.setAttribute("aria-label",O?"Pausar la radio":"Seguir la radio"));var k=he(),F=document.getElementById("af-gam\
es-np");F&&(F.querySelector("span").textContent=O?"La radio sigue sonando":"La radio está en pausa",F.querySelector("b").textContent=k.title?k.title+(k.artist?" · "+k.artist:""):"")}}function g(){if(location.hostname!==
e.officialHost){location.href=e.radioUrl+"#juegos";return}if(i=i||document.getElementById("af-games"),!(!i||b)){var O=document.getElementById("af-games-frame");if(!O.firstChild){var J=document.createElement("iframe");J.src=
e.gamesUrl,J.title="Juegos del ministerio",J.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),J.setAttribute("allowfullscreen",""),O.appendChild(J)}i.hidden=!1,b=!0,document.documentElement.
classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}f(),clearInterval(n),n=setInterval(f,2e3)}}function z(O){if(!(!i||!b)&&(i.hidden=!0,b=!1,document.documentElement.classList.remove("af-games-ope\
n"),clearInterval(n),n=0,O))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){b&&z(!1)}),{open:g,close:z,sync:f}})(),fe=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function ne(){for(var i=document.querySelectorAll(".radio-control-select-stream"),b=0;b<i.length;b++)for(var n=document.createTreeWalker(
i[b],NodeFilter.SHOW_TEXT,null),f;f=n.nextNode();){var g=(f.nodeValue||"").trim();if(g){for(var z=0;z<fe.length;z++)if(fe[z][0].test(g)){g!==fe[z][1]&&(f.nodeValue=fe[z][1]);break}}}}var te=0;function ge(i){var b=document.
getElementById("af-toast");b&&(b.textContent=i,b.classList.add("show"),clearTimeout(te),te=setTimeout(function(){b.classList.remove("show")},3400))}function s(){var i=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&
navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){ge("Enlace copiado: "+i)},function(){ge("Comparte: "+i)}):ge("Comparte: "+i)}function q(){var i={title:e.station,text:"Escucha "+e.station+
" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(i).catch(function(b){(!b||b.name!=="AbortError")&&s()});return}s()}function I(){K&&K.poner();var i=document.querySelector(".public-page .card \
.card-body.buttons");if(i){document.getElementById("af-next")||(i.insertAdjacentElement("afterbegin",y('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),w="",pe()),document.getElementById("af-timer-chip")||
(i.appendChild(y('<button id="af-timer-chip" type="button">'+Ee+"<span>Temporizador</span></button>")),ae()),document.getElementById("af-prog-chip")||i.appendChild(y('<button id="af-prog-chip" type="button">'+ze+"<span>P\
rogramación</span></button>"));var b=i.querySelector('a:not([href$=".pls"]) span');b&&b.textContent!=="Historial"&&(b.textContent="Historial")}}var w="";function pe(){document.hidden||!window.fetch||fetch("/api/nowplayi\
ng/"+e.shortcode,{cache:"no-store"}).then(function(i){return i.json()}).then(function(i){Ae.poner(i);var b=i&&!(i.live&&i.live.is_live)&&i.playing_next&&i.playing_next.song,n=document.getElementById("af-next");if(n){var f=b?
b.title?b.title+(b.artist?" · "+b.artist:""):b.text||"":"";f&&f!==w&&(n.querySelector("b").textContent=f,w=f),n.hidden=!f}}).catch(function(){})}var Ae=(function(){var i="";function b(n){var f=n&&n.live&&n.live.is_live,
g=f&&n.now_playing&&n.now_playing.song||{},z=f&&!/@/.test(n.live.streamer_name||"")?je(n.live.streamer_name):"",O=f?je(g.title):"",J=f?je(g.artist):"";(/^en vivo\b/i.test(O)||O===e.station)&&(O="");var k=f?"v|"+z+"|"+O+"\
|"+J:"";if(k!==i){i=k,document.documentElement.classList.toggle("af-envivo",!!f);var F=document.querySelector("#af-live b"),B=document.getElementById("af-envivo"),Se=document.querySelector(".af-np-live b");if(F&&(F.textContent=
f?"EN VIVO AHORA":"AL AIRE · 24/7"),Se&&(Se.textContent=f?"EN VIVO AHORA":"AL AIRE"),B&&(B.textContent="",B.hidden=!f,f)){var oe=document.createElement("b");oe.textContent=O||"Estamos en vivo",B.appendChild(oe);var me=J||
z;if(me){var ue=document.createElement("span");ue.textContent="con "+me,B.appendChild(ue)}}document.title=f?"● En vivo: "+(O||z||J||e.station):e.title}}return{poner:b}})();(function(){if(l||E||!window.fetch)return;var i=Date.
now(),b=!1;function n(){return!ye.sonando()&&!(K&&K.ocupado())&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function f(){b&&n()&&!document.hidden&&(b=!1,location.
reload())}function g(z){if(!document.hidden){if(b){f();return}Date.now()-i<z||(i=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(O){return O.ok?O.text():""}).then(function(O){var J=/__afVersion\s*=\s*["']([^"']+)["']/.
exec(O);J&&J[1]!==window.__afVersion&&(b=!0,f())}).catch(function(){}))}}document.addEventListener("visibilitychange",function(){g(20*6e4)}),window.addEventListener("pageshow",function(z){g(z.persisted?6e4:20*6e4)}),window.
__afMirarVersion=g})();var Te={end:0,iv:0};function Je(){return ye.sonando()}function Qe(){for(var i=document.querySelectorAll("audio"),b=0;b<i.length;b++){var n=i[b];if(n.getAttribute("src")){var f=!n.paused;try{n.pause()}catch{}
n.removeAttribute("src");try{n.load()}catch{}f&&!ye.sonando()&&ye.play()}}}function We(){ye.sonando()&&ye.pause()}function o(i){return(i<10?"0":"")+i}function _(i){return i<60?i+" min":Math.floor(i/60)+" h"+(i%60?" "+i%60:
"")}function ae(){var i=document.getElementById("af-timer-chip");if(i){var b=i.querySelector("span"),n=Te.end-Date.now();if(!Te.end||n<=0){b.textContent="Temporizador",i.classList.remove("on"),i.setAttribute("aria-label",
"Temporizador para apagar la radio");return}var f=Math.floor(n/6e4),g=Math.floor(n%6e4/1e3);b.textContent="Se apaga en "+f+":"+o(g),i.classList.add("on"),i.setAttribute("aria-label","La radio se apaga en "+(f+1)+" minuto\
s. Toca para cambiarlo")}}function d(){if(Te.end&&Date.now()>=Te.end){R(!0),We(),ge("La radio se apagó. ¡Que descanses!");return}ae()}function x(i){i&&(Te.end=Date.now()+i*6e4,clearInterval(Te.iv),Te.iv=setInterval(d,1e3),
ae(),He("af-timer"),ge("La radio se apagará en "+_(i)+"."))}function R(i){Te.end=0,clearInterval(Te.iv),Te.iv=0,ae(),i||(He("af-timer"),ge("Temporizador quitado."))}function G(){ne(),I();var i=!1,b=new MutationObserver(
function(){i||(i=!0,setTimeout(function(){i=!1,ne(),I(),Qe(),ye.pintar(),Ve.actualizar()},60))});b.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(pe,
3e4),window.addEventListener("pageshow",d),window.addEventListener("focus",d)}document.addEventListener("visibilitychange",function(){l||E||(document.hidden?(V.pause(),Y.pause()):(V.play(),a||Y.play(),pe(),d()))}),document.
readyState==="loading"?document.addEventListener("DOMContentLoaded",U):U()})();})();